window.examTitle = "21_금당중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2021 금당중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "21_금당중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/21_금당중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100,
  "ans_seq": [
    2,
    1,
    3,
    1,
    2,
    2,
    4,
    3,
    5,
    5,
    1,
    1,
    3,
    4,
    4,
    2,
    3,
    1,
    4,
    5,
    2,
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
      "원주각과 중심각"
    ],
    "content": "그림과 같이 원 $O$ 위의 세 점 $A$, $B$, $P$에 대하여 점 $P$가 큰 호 $AB$ 위에 있고 원주각 $\\angle APB = 68^\\circ$일 때, 같은 호 $AB$에 대한 중심각 $\\angle AOB$의 크기는? [3점]",
    "choices": [
      "$112^\\circ$",
      "$136^\\circ$",
      "$140^\\circ$",
      "$146^\\circ$",
      "$156^\\circ$"
    ],
    "answer": "②",
    "solution": "한 원에서 같은 호에 대한 중심각의 크기는 원주각의 크기의 $2$배이므로\n$$\\angle AOB = 2\\angle APB = 2 \\times 68^\\circ = 136^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각이 주어졌을 때 같은 호에 대한 중심각을 구하는 역할 전환 문항",
    "primaryMethod": "중심각 = 2 × 원주각 관계를 적용해 136°를 구한다.",
    "decisiveStep": "∠AOB = 2 × 68° = 136°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q01-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_01"
    },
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
      "둔각 원주각",
      "중심각과 원주각"
    ],
    "content": "그림과 같이 원 $O$ 위의 세 점 $A$, $B$, $P$에 대하여 점 $P$는 작은 호 $AB$ 위에 있고 $\\angle APB = 118^\\circ$일 때, 작은 호 $AB$에 대한 중심각 $\\angle AOB$의 크기는? [3점]",
    "choices": [
      "$124^\\circ$",
      "$118^\\circ$",
      "$108^\\circ$",
      "$96^\\circ$",
      "$62^\\circ$"
    ],
    "answer": "①",
    "solution": "$\\angle APB = 118^\\circ$는 큰 호 $AB$에 대한 원주각이므로 큰 호 $AB$에 대한 중심각의 크기는\n$$2 \\times 118^\\circ = 236^\\circ$$\n입니다. 따라서 작은 호 $AB$에 대한 중심각의 크기는\n$$\\angle AOB = 360^\\circ - 236^\\circ = 124^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각 원주각이 주어질 때 작은 호에 대한 중심각을 역산하는 문항",
    "primaryMethod": "큰 호의 중심각 2×118°=236°를 구해 360°에서 뺀다.",
    "decisiveStep": "∠AOB = 360° - 236° = 124°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q02-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_02"
    },
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "category": "원의 성질 > 원주각",
    "tags": [
      "큰 호와 작은 호의 원주각"
    ],
    "content": "그림과 같이 원 $O$ 위의 네 점 $A$, $B$, $C$, $D$가 시계 반대 방향으로 차례로 놓여 있고, 큰 호 $ABD$에 대한 원주각의 크기가 $128^\\circ$일 때, 작은 호 $AD$에 대한 원주각 $\\angle ACD$의 크기는? [4점]",
    "choices": [
      "$38^\\circ$",
      "$48^\\circ$",
      "$52^\\circ$",
      "$64^\\circ$",
      "$104^\\circ$"
    ],
    "answer": "③",
    "solution": "큰 호 $ABD$에 대한 원주각의 크기가 $128^\\circ$이므로 큰 호 $ABD$에 대한 중심각의 크기는\n$$2 \\times 128^\\circ = 256^\\circ$$\n입니다. 따라서 작은 호 $AD$에 대한 중심각의 크기는 $360^\\circ - 256^\\circ = 104^\\circ$이고, 작은 호 $AD$에 대한 원주각 $\\angle ACD$의 크기는\n$$\\angle ACD = \\dfrac{104^\\circ}{2} = 52^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 호의 원주각이 주어졌을 때 여분의 작은 호에 대한 원주각을 구하는 역산 문항",
    "primaryMethod": "큰 호 중심각 256°에서 작은 호 중심각 104°를 구해 절반을 취한다.",
    "decisiveStep": "∠ACD = (360° - 256°)/2 = 52°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q03-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_03"
    },
    "rpmPrimaryRecordId": "M3-RPM-074",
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
    "category": "원의 성질 > 원주각",
    "tags": [
      "원주각 성질 증명",
      "지름 보조선"
    ],
    "content": "그림과 같이 원 $O$의 세 점 $A,B,P$가 원 위에 있고 $\\angle APB$가 예각이며 중심 $O$가 $\\angle APB$의 내부에 있을 때, $\\angle APB = \\dfrac{1}{2}\\angle AOB$임을 설명하는 과정이다. 빈칸 (가)~(마)에 들어갈 것으로 알맞지 않은 것은? [4점]<br>점 $P$와 원의 중심 $O$를 지나는 지름 $\\overline{PQ}$를 그으면 $\\triangle OAP$에서 $\\overline{OA} = \\overline{OP}$이므로 $\\angle OAP = \\text{(가)}$이다.<br>$\\angle AOQ$는 $\\triangle OAP$의 $\\text{(나)}$이므로 $\\angle AOQ = 2\\angle APQ$이고, 같은 방법으로 $\\angle BOQ = 2\\angle BPQ$이다.<br>따라서 $\\angle AOB = \\angle AOQ + \\angle BOQ = 2(\\angle APQ + \\angle BPQ) = \\text{(다)}\\,\\angle APB$이므로 $\\angle APB = \\text{(라)}\\,\\angle AOB$이다.<br>이때 $\\angle AOB$는 호 $AB$에 대한 $\\text{(마)}$이다.",
    "choices": [
      "(라) $2$",
      "(가) $\\angle APO$",
      "(나) 외각",
      "(다) $2$",
      "(마) 중심각"
    ],
    "answer": "①",
    "solution": "$\\triangle OAP$는 $\\overline{OA} = \\overline{OP}$인 이등변삼각형이므로 $\\angle OAP = \\angle APO$((가))입니다.\n$\\angle AOQ$는 $\\triangle OAP$의 외각((나))이므로 $\\angle AOQ = \\angle OAP + \\angle APO = 2\\angle APQ$입니다.\n같은 방법으로 $\\angle BOQ = 2\\angle BPQ$이므로 $\\angle AOB = 2\\angle APB$((다))이고, 양변을 $2$로 나누면 $\\angle APB = \\dfrac{1}{2}\\angle AOB$입니다.\n따라서 (라)에 들어갈 값은 $2$가 아니라 $\\dfrac{1}{2}$이어야 하므로 알맞지 않은 것은 (라) $2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심이 원주각 내부에 있는 경우의 증명 빈칸에서 잘못된 계수를 찾는 문항",
    "primaryMethod": "∠AOB = 2∠APB의 역관계인 ∠APB = (1/2)∠AOB에서 (라)가 1/2임을 판별한다.",
    "decisiveStep": "(라)는 2가 아니라 1/2",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q04-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_04"
    },
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "content": "그림과 같이 사각형 $ABCD$가 원 $O$에 내접하고, 직선 $AT$는 점 $A$에서의 접선이다(접점 $A$ 기준 $T$는 $D$쪽에 놓여 $\\angle TAD$ 내부에 호 $AD$가 포함된다). $\\angle TAD = 64^\\circ$, $\\angle ADB = 45^\\circ$, $\\angle DBC = 33^\\circ$일 때, $\\angle BAD + \\angle BDC$의 크기는? [4점]",
    "choices": [
      "$105^\\circ$",
      "$109^\\circ$",
      "$112^\\circ$",
      "$115^\\circ$",
      "$120^\\circ$"
    ],
    "answer": "②",
    "solution": "접선 $AT$와 현 $AD$가 이루는 각 $\\angle TAD = 64^\\circ$이므로 접선과 현이 이루는 각의 성질에 의해 호 $AD$에 대한 원주각 $\\angle ABD = 64^\\circ$입니다.\n$\\triangle ABD$에서 $\\angle ADB = 45^\\circ$이므로\n$$\\angle BAD = 180^\\circ - (64^\\circ + 45^\\circ) = 71^\\circ$$\n입니다. 사각형 $ABCD$는 원 $O$에 내접하므로 마주 보는 두 내각의 크기의 합은 $180^\\circ$입니다. 따라서\n$$\\angle BCD = 180^\\circ - 71^\\circ = 109^\\circ$$\n이고, $\\triangle BCD$에서 $\\angle DBC = 33^\\circ$이므로\n$$\\angle BDC = 180^\\circ - (109^\\circ + 33^\\circ) = 38^\\circ$$\n입니다. 그러므로 $\\angle BAD + \\angle BDC = 71^\\circ + 38^\\circ = 109^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선-현의 각과 내접 사각형 대각의 합 성질을 결합해 두 각의 합을 구하는 심화 문항",
    "primaryMethod": "∠ABD=64°에서 ∠BAD=71°, 내접 사각형으로 ∠BCD=109°를 구해 ∠BDC=38°를 얻는다.",
    "decisiveStep": "∠BAD + ∠BDC = 71° + 38° = 109°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q05-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_05"
    },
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
      "네 점이 한 원 위에 있을 조건"
    ],
    "content": "그림과 같이 $A,C,P,B$가 이 순서로 볼록사각형을 이룬다. 서로 다른 두 점 $C$, $P$가 직선 $AB$에 대하여 같은 쪽에 있을 때, 네 점 $A$, $B$, $C$, $P$가 한 원 위에 있기 위한 조건으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은? [4점]<br>&lt;보기&gt;<br>ㄱ. $\\angle ACB = \\angle APB$<br>ㄴ. $\\angle PAB = \\angle CBA$<br>ㄷ. $\\angle CAB + \\angle BPC = 180^\\circ$<br>ㄹ. $\\overline{AC} + \\overline{BP} = \\overline{AB} + \\overline{CP}$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. 두 점 $C$, $P$가 직선 $AB$의 같은 쪽에 있을 때 $\\angle ACB = \\angle APB$이면 같은 선분 $AB$를 바라보는 원주각의 크기가 같으므로 네 점 $A, B, C, P$는 한 원 위에 있습니다. (참)\nㄴ. $\\angle PAB = \\angle CBA$는 네 점이 한 원 위에 있을 조건이 아닙니다. (거짓)\nㄷ. 사각형 $ACPB$에서 마주 보는 두 대각 $\\angle CAB$와 $\\angle BPC$의 합이 $180^\\circ$이면 네 점은 한 원 위에 있습니다. (참)\nㄹ. $\\overline{AC} + \\overline{BP} = \\overline{AB} + \\overline{CP}$는 네 점이 한 원 위에 있을 조건과 무관합니다. (거짓)",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 점이 한 원 위에 있을 조건을 단일 정답 보기 선택형으로 재구성한 문항",
    "primaryMethod": "같은 쪽 두 각이 같음(ㄱ)과 내접 사각형 대각 합 180°(ㄷ)를 고른다.",
    "decisiveStep": "한 원 위 조건: ㄱ, ㄷ",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q06-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_06"
    },
    "rpmPrimaryRecordId": "M3-RPM-078",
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
      "삼각형의 내접원",
      "접선과 현이 이루는 각"
    ],
    "content": "그림과 같이 원 $O$는 $\\triangle ABC$의 내접원인 동시에 $\\triangle DEF$의 외접원이다. 세 점 $D$, $E$, $F$는 각각 변 $AB$, $BC$, $CA$ 위의 접점이고 $\\angle B = 72^\\circ$, $\\angle C = 48^\\circ$일 때, $\\angle EDF - \\angle DFE$의 크기는? [4점]",
    "choices": [
      "$6^\\circ$",
      "$8^\\circ$",
      "$10^\\circ$",
      "$12^\\circ$",
      "$14^\\circ$"
    ],
    "answer": "④",
    "solution": "원 $O$의 중심 $O$와 두 접점 $D$, $E$를 이으면 $\\angle ODB = \\angle OEB = 90^\\circ$이므로 사각형 $DBEO$에서 $\\angle DOE = 180^\\circ - \\angle B = 180^\\circ - 72^\\circ = 108^\\circ$입니다.\n$\\angle DFE$는 호 $DE$에 대한 원주각이므로\n$$\\angle DFE = \\dfrac{1}{2}\\angle DOE = \\dfrac{108^\\circ}{2} = 54^\\circ$$\n입니다. 같은 방법으로 두 접점 $E$, $F$에 대하여 $\\angle EOF = 180^\\circ - \\angle C = 180^\\circ - 48^\\circ = 132^\\circ$이므로 호 $EF$에 대한 원주각\n$$\\angle EDF = \\dfrac{1}{2}\\angle EOF = \\dfrac{132^\\circ}{2} = 66^\\circ$$\n입니다. 따라서 $\\angle EDF - \\angle DFE = 66^\\circ - 54^\\circ = 12^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접 삼각형의 두 내각으로부터 내접 삼각형의 두 각의 차를 구하는 심화 문항",
    "primaryMethod": "∠DOE=180°-∠B에서 ∠DFE=54°, ∠EOF=180°-∠C에서 ∠EDF=66°를 구해 뺀다.",
    "decisiveStep": "66° - 54° = 12°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q07-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_07"
    },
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "접선과 현이 이루는 각",
      "평행선"
    ],
    "content": "그림과 같이 원 $O$ 위의 점 $A$를 지나는 접선 $TD$($T$는 $B$쪽, $D$는 $C$쪽)와 평행한 현 $BC$가 있다. $\\angle BAT = 68^\\circ$일 때, $\\angle BAC$의 크기는? [4점]",
    "choices": [
      "$34^\\circ$",
      "$38^\\circ$",
      "$44^\\circ$",
      "$48^\\circ$",
      "$56^\\circ$"
    ],
    "answer": "③",
    "solution": "$TD \\parallel BC$이므로 엇각의 성질에 의해 $\\angle ABC = \\angle BAT = 68^\\circ$입니다.\n또한 접선 $TD$와 현 $AB$가 이루는 각 $\\angle BAT$의 크기는 호 $AB$에 대한 원주각 $\\angle ACB$의 크기와 같으므로 $\\angle ACB = 68^\\circ$입니다.\n따라서 $\\triangle ABC$에서\n$$\\angle BAC = 180^\\circ - (68^\\circ + 68^\\circ) = 44^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 평행한 현이 이루는 이등변삼각형의 꼭지각을 계산하는 문항",
    "primaryMethod": "엇각 ∠ABC=68°와 접선-현 각 ∠ACB=68°로 이등변삼각형임을 확인해 ∠BAC=44°를 구한다.",
    "decisiveStep": "∠BAC = 180° - 2×68° = 44°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q08-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_08"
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
    "content": "그림과 같이 원 $O$에 내접하는 $\\triangle ABC$와 점 $A$를 지나는 접선 $TD$($T$는 $B$쪽, $D$는 $C$쪽)에 대하여 $\\angle CAD = 58^\\circ$, $\\angle BAC = 47^\\circ$일 때, $\\angle BCA$의 크기는? [3점]",
    "choices": [
      "$47^\\circ$",
      "$58^\\circ$",
      "$65^\\circ$",
      "$73^\\circ$",
      "$75^\\circ$"
    ],
    "answer": "⑤",
    "solution": "접선 $TD$와 현 $AC$가 이루는 각 $\\angle CAD$의 크기는 그 각의 내부에 있는 호 $AC$에 대한 원주각 $\\angle CBA$의 크기와 같으므로 $\\angle CBA = 58^\\circ$입니다.\n따라서 $\\triangle ABC$에서\n$$\\angle BCA = 180^\\circ - (\\angle BAC + \\angle CBA) = 180^\\circ - (47^\\circ + 58^\\circ) = 75^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 현이 이루는 각의 성질을 이용해 삼각형의 나머지 한 각을 구하는 문항",
    "primaryMethod": "∠CBA=∠CAD=58°를 구하고 삼각형 내각 합 180°에서 ∠BCA=75°를 구한다.",
    "decisiveStep": "∠BCA = 180° - 58° - 47° = 75°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q09-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_09"
    },
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "category": "통계 > 대푯값",
    "tags": [
      "대푯값의 성질",
      "평균·중앙값·최빈값"
    ],
    "content": "대푯값에 대한 다음 설명 중 옳은 것은? [3점]",
    "choices": [
      "어떤 자료에서 최빈값은 항상 $1$개만 존재한다.",
      "변량의 개수가 짝수이면 중앙값은 $2$개이다.",
      "선호도와 같이 숫자로 나타낼 수 없는 자료에서는 평균이 가장 적절한 대푯값이다.",
      "자료의 모든 변량에 똑같이 $3$을 더해도 평균은 변하지 않는다.",
      "자료에 매우 크거나 매우 작은 극단적인 값이 있을 때는 평균보다 중앙값이 자료 전체의 중심을 잘 나타낸다."
    ],
    "answer": "⑤",
    "solution": "자료에 극단적인 값이 포함되어 있으면 평균은 그 값에 크게 영향을 받지만, 중앙값은 크기 순서의 가운데 위치만 보므로 자료의 중심을 더 잘 나타냅니다. (참)\n최빈값은 자료에 따라 없을 수도 있고 $2$개 이상일 수도 있으며, 변량의 개수가 짝수이면 가운데 두 값의 평균으로 중앙값은 $1$개입니다. 숫자로 나타낼 수 없는 자료의 대푯값은 최빈값이며, 모든 변량에 $3$을 더하면 평균도 $3$만큼 커집니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균·중앙값·최빈값의 개념과 특징 중 옳은 것을 고르는 문항",
    "primaryMethod": "극단값에 대한 중앙값의 강건성 설명이 옳고 나머지 선지의 오류를 확인한다.",
    "decisiveStep": "옳은 설명: 극단값 존재 시 중앙값이 적절",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_10"
    },
    "rpmPrimaryRecordId": "M3-RPM-082",
    "problemTypeKey": null,
    "templateKey": null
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
    "category": "통계 > 대푯값",
    "tags": [
      "중앙값",
      "최빈값"
    ],
    "content": "다음 $8$개의 자료 $11$, $6$, $10$, $4$, $13$, $8$, $10$, $5$의 중앙값을 $a$, 최빈값을 $b$라 할 때, $a + b$의 값은? [3점]",
    "choices": [
      "$19$",
      "$18$",
      "$17$",
      "$16$",
      "$15$"
    ],
    "answer": "①",
    "solution": "자료를 작은 값부터 크기 순서대로 나열하면\n$$4, \\quad 5, \\quad 6, \\quad 8, \\quad 10, \\quad 10, \\quad 11, \\quad 13$$\n입니다. 변량이 $8$개(짝수)이므로 중앙값은 $4$번째 값과 $5$번째 값의 평균인\n$$a = \\dfrac{8 + 10}{2} = 9$$\n입니다. 또한 $10$이 $2$번으로 가장 많이 나타나므로 최빈값은 $b = 10$입니다.\n따라서 $a + b = 9 + 10 = 19$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정렬되지 않은 짝수 개 자료의 중앙값과 최빈값을 구하는 문항",
    "primaryMethod": "자료를 오름차순 정렬해 4,5번째 평균 9와 최빈값 10을 더한다.",
    "decisiveStep": "a = 9, b = 10 => a + b = 19",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_11"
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
    "category": "통계 > 대푯값",
    "tags": [
      "적절한 대푯값 선택"
    ],
    "content": "평균, 중앙값, 최빈값 중에서 아래에 주어진 세 자료의 특징을 가장 잘 나타낼 수 있는 대푯값을 차례대로 나열한 것은? [3점]<br>(1) 어느 신발 가게에서 한 달 동안 가장 많이 팔린 운동화 사이즈<br>(2) 어느 아파트 단지의 가구별 월 소득 (단, 일부 가구의 소득이 매우 높음)<br>(3) 우리 반 학생 $25$명의 영어 시험 점수(모든 학생의 점수를 고르게 반영하려고 한다)",
    "choices": [
      "최빈값, 중앙값, 평균",
      "최빈값, 평균, 중앙값",
      "중앙값, 최빈값, 평균",
      "평균, 중앙값, 최빈값",
      "평균, 최빈값, 중앙값"
    ],
    "answer": "①",
    "solution": "(1) 가장 많이 팔린 사이즈를 파악할 때는 도수가 가장 큰 값을 나타내는 최빈값이 알맞습니다.\n(2) 일부 극단적으로 큰 값이 있는 소득 자료에서는 평균이 왜곡될 수 있으므로 중앙값이 알맞습니다.\n(3) 시험 점수 전체의 전반적인 수준을 나타낼 때는 평균이 알맞습니다.\n따라서 차례대로 나열하면 최빈값, 중앙값, 평균입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 가지 실생활 상황 자료에 적절한 대푯값을 연결하는 문항",
    "primaryMethod": "빈도(최빈값), 극단값 포함 소득(중앙값), 전체 성적 수준(평균)을 매칭한다.",
    "decisiveStep": "최빈값, 중앙값, 평균",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_12"
    },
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
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "도수분포표의 평균과 분산"
    ],
    "content": "다음 표는 어느 카페를 이용한 고객 $10$명의 만족도 점수(단위: 점)를 조사하여 나타낸 것이다. 이 자료에 대한 설명 중 옳은 것은? [4점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">만족도 점수(점)</th><th style=\"padding:2px 4px\">$1$</th><th style=\"padding:2px 4px\">$2$</th><th style=\"padding:2px 4px\">$3$</th><th style=\"padding:2px 4px\">$4$</th><th style=\"padding:2px 4px\">합계</th></tr><tr><td style=\"padding:2px 4px\">고객 수(명)</td><td style=\"padding:2px 4px\">$1$</td><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$3$</td><td style=\"padding:2px 4px\">$4$</td><td style=\"padding:2px 4px\">$10$</td></tr></table>",
    "choices": [
      "최빈값은 $3$점이다.",
      "중앙값은 $3.5$점이다.",
      "분산은 $1$이다.",
      "평균은 $2.5$점이다.",
      "편차의 합은 $1$이다."
    ],
    "answer": "③",
    "solution": "전체 자료의 평균은\n$$\\dfrac{1\\times 1 + 2\\times 2 + 3\\times 3 + 4\\times 4}{10} = \\dfrac{30}{10} = 3\\text{ (점)}$$\n입니다. $10$개의 자료를 작은 순서대로 나열하면 $5$번째와 $6$번째 값이 모두 $3$이므로 중앙값은 $3$점이고, 가장 많은 고객($4$명)이 준 점수는 $4$점이므로 최빈값은 $4$점입니다.\n한편 평균 $3$점에 대한 편차의 제곱의 합을 이용해 분산을 구하면\n$$\\dfrac{1\\times(1-3)^2 + 2\\times(2-3)^2 + 3\\times(3-3)^2 + 4\\times(4-3)^2}{10} = \\dfrac{4 + 2 + 0 + 4}{10} = 1$$\n입니다. 편차의 합은 항상 $0$이므로 옳은 설명은 '분산은 $1$이다.'입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도수분포표에서 평균·중앙값·최빈값·분산을 모두 계산해 옳은 것을 고르는 문항",
    "primaryMethod": "평균 3, 중앙값 3, 최빈값 4, 분산 1을 계산해 옳은 선지를 찾는다.",
    "decisiveStep": "평균=3, 분산=1",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_13"
    },
    "rpmPrimaryRecordId": "M3-RPM-084",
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
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "편차의 성질"
    ],
    "content": "다음은 어느 카페에서 손님 $5$명의 음료 제조 대기 시간에 대한 편차를 조사하여 나타낸 것이다. 대기 시간의 평균이 $12$분일 때, 손님 $C$의 대기 시간은? [4점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">손님</th><th style=\"padding:2px 4px\">$A$</th><th style=\"padding:2px 4px\">$B$</th><th style=\"padding:2px 4px\">$C$</th><th style=\"padding:2px 4px\">$D$</th><th style=\"padding:2px 4px\">$E$</th></tr><tr><td style=\"padding:2px 4px\">편차(분)</td><td style=\"padding:2px 4px\">$5$</td><td style=\"padding:2px 4px\">$-4$</td><td style=\"padding:2px 4px\">$x$</td><td style=\"padding:2px 4px\">$2$</td><td style=\"padding:2px 4px\">$-1$</td></tr></table>",
    "choices": [
      "$7$분",
      "$8$분",
      "$9$분",
      "$10$분",
      "$11$분"
    ],
    "answer": "④",
    "solution": "편차의 총합은 항상 $0$이므로\n$$5 + (-4) + x + 2 + (-1) = 0 \\implies x + 2 = 0 \\implies x = -2$$\n입니다. 편차는 $($변량$)-($평균$)$이므로 손님 $C$의 대기 시간은\n$$12 + (-2) = 10\\text{ (분)}$$\n입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차 표에서 미지수를 구하고 평균을 더해 변량을 구하는 문항",
    "primaryMethod": "편차 합 0에서 x=-2를 구하고 평균 12에 더해 10분을 구한다.",
    "decisiveStep": "x = -2 => 12 + (-2) = 10분",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_14"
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
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "편차",
      "표준편차"
    ],
    "content": "어떤 자료의 $5$개 변량에 대한 편차가 다음과 같을 때, 이 자료의 표준편차는? [4점]<br>$$-3, \\quad 4, \\quad -2, \\quad 0, \\quad a$$",
    "choices": [
      "$1$",
      "$2$",
      "$\\sqrt{5}$",
      "$\\sqrt{6}$",
      "$6$"
    ],
    "answer": "④",
    "solution": "편차의 총합은 $0$이므로\n$$-3 + 4 + (-2) + 0 + a = 0 \\implies -1 + a = 0 \\implies a = 1$$\n입니다. 분산은 편차의 제곱의 평균이므로\n$$\\dfrac{(-3)^2 + 4^2 + (-2)^2 + 0^2 + 1^2}{5} = \\dfrac{9 + 16 + 4 + 0 + 1}{5} = \\dfrac{30}{5} = 6$$\n입니다. 따라서 표준편차는 $\\sqrt{6}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수가 포함된 편차 목록에서 표준편차를 구하는 문항",
    "primaryMethod": "편차 합 0에서 a=1을 구하고 분산 6의 양의 제곱근 √6을 구한다.",
    "decisiveStep": "a = 1 => 분산 = 6 => 표준편차 = √6",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_15"
    },
    "rpmPrimaryRecordId": "M3-RPM-085",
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
      "평균과 분산 비교",
      "편차"
    ],
    "content": "다음 표는 두 배구팀 $A$와 $B$가 $5$경기에서 얻은 점수를 나타낸 것이다. 두 팀의 $5$경기 총점이 $100$점으로 같을 때, &lt;보기&gt;에서 옳은 설명만을 있는 대로 고른 것은? [4점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">경기</th><th style=\"padding:2px 4px\">1경기</th><th style=\"padding:2px 4px\">2경기</th><th style=\"padding:2px 4px\">3경기</th><th style=\"padding:2px 4px\">4경기</th><th style=\"padding:2px 4px\">5경기</th></tr><tr><td style=\"padding:2px 4px\">$A$팀(점)</td><td style=\"padding:2px 4px\">$19$</td><td style=\"padding:2px 4px\">$20$</td><td style=\"padding:2px 4px\">$21$</td><td style=\"padding:2px 4px\">$20$</td><td style=\"padding:2px 4px\">$20$</td></tr><tr><td style=\"padding:2px 4px\">$B$팀(점)</td><td style=\"padding:2px 4px\">$15$</td><td style=\"padding:2px 4px\">$25$</td><td style=\"padding:2px 4px\">$18$</td><td style=\"padding:2px 4px\">$22$</td><td style=\"padding:2px 4px\">$20$</td></tr></table><br>&lt;보기&gt;<br>ㄱ. 두 팀의 점수의 평균은 같다.<br>ㄴ. $A$팀 점수에서 편차가 $0$인 경기는 $3$번이다.<br>ㄷ. $B$팀 점수가 $A$팀 점수보다 평균으로부터 더 멀리 흩어져 있다.<br>ㄹ. $B$팀 점수의 편차의 합은 $A$팀 점수의 편차의 합보다 크다.<br>ㅁ. $A$팀 점수의 분산이 $B$팀 점수의 분산보다 크다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㅁ",
      "ㄱ, ㄷ, ㄹ, ㅁ"
    ],
    "answer": "②",
    "solution": "두 팀 모두 $5$경기의 총점이 $100$점이므로 평균은 $\\dfrac{100}{5} = 20$점으로 같습니다. (ㄱ 참)\n$A$팀 점수 중 평균 $20$점과 같은 경기는 $2, 4, 5$경기로 $3$번이므로 편차가 $0$인 경기는 $3$번입니다. (ㄴ 참)\n$A$팀의 편차는 $-1, 0, 1, 0, 0$으로 분산이 $\\dfrac{2}{5} = 0.4$이고, $B$팀의 편차는 $-5, 5, -2, 2, 0$으로 분산이 $\\dfrac{58}{5} = 11.6$입니다. 따라서 $B$팀 점수가 평균으로부터 더 멀리 흩어져 있고 $B$팀의 분산이 더 큽니다. (ㄷ 참, ㅁ 거짓)\n어느 자료든 편차의 합은 항상 $0$이므로 두 팀의 편차의 합은 같습니다. (ㄹ 거짓)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 팀의 경기 점수 표를 통해 평균·편차·분산의 크기를 비교하는 문항",
    "primaryMethod": "두 팀의 평균(20)과 분산(A: 0.4, B: 11.6)을 비교해 ㄱ, ㄴ, ㄷ을 고른다.",
    "decisiveStep": "평균 20 동일, B 분산 > A 분산 => ㄱ, ㄴ, ㄷ",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_16"
    },
    "rpmPrimaryRecordId": "M3-RPM-086",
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
      "평균과 분산의 성질",
      "변량 추가 시 분산"
    ],
    "content": "세 변량 $a$, $b$, $c$의 평균이 $2$이고 분산이 $4$일 때, 다섯 개의 변량 $4$, $a$, $b$, $c$, $5$의 분산은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "세 변량 $a, b, c$의 평균이 $2$이고 분산이 $4$이므로\n$$a + b + c = 3 \\times 2 = 6, \\quad (a - 2)^2 + (b - 2)^2 + (c - 2)^2 = 3 \\times 4 = 12$$\n입니다. 다섯 변량 $4, a, b, c, 5$의 평균은\n$$\\dfrac{4 + (a + b + c) + 5}{5} = \\dfrac{4 + 6 + 5}{5} = 3$$\n입니다. 이제 평균 $3$에 대한 편차의 제곱의 합을 구하면, $a - 3 = (a - 2) - 1$이고 $(a - 2) + (b - 2) + (c - 2) = 0$이므로\n$$(a - 3)^2 + (b - 3)^2 + (c - 3)^2 = \\{(a - 2)^2 + (b - 2)^2 + (c - 2)^2\\} - 2\\{(a - 2) + (b - 2) + (c - 2)\\} + 3 \\times 1^2 = 12 - 0 + 3 = 15$$\n입니다. 여기에 $(4 - 3)^2 = 1$, $(5 - 3)^2 = 4$를 더하면 다섯 변량의 편차 제곱의 합은 $1 + 15 + 4 = 20$이므로 구하는 분산은\n$$\\dfrac{20}{5} = 4$$\n입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균이 0이 아닌 세 변량에 두 변량을 추가했을 때의 분산을 구하는 문항",
    "primaryMethod": "a+b+c=6과 ∑(a-2)^2=12를 이용해 평균 3에 대한 편차 제곱 합 20을 구하고 5로 나눈다.",
    "decisiveStep": "(1 + 15 + 4) / 5 = 4",
    "crossConceptKeys": [
      "M3-02-POLY_MULT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_17"
    },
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
      "분산과 표준편차의 성질"
    ],
    "content": "산포도에 대한 다음 설명 중 옳지 않은 것은? [4점]",
    "choices": [
      "두 자료의 평균이 같으면 표준편차도 항상 같다.",
      "분산은 편차의 제곱의 평균이다.",
      "표준편차는 분산의 음이 아닌 제곱근이다.",
      "자료가 평균 주위에 고르게 모여 있을수록 표준편차는 작아진다.",
      "편차의 절댓값이 클수록 그 변량은 평균에서 멀리 떨어져 있다."
    ],
    "answer": "①",
    "solution": "평균이 같더라도 각 변량이 평균으로부터 흩어진 정도(산포도)가 다를 수 있으므로, 평균이 같다고 해서 표준편차가 항상 같은 것은 아닙니다. (거짓)\n분산은 편차의 제곱의 평균이고 표준편차는 분산의 음이 아닌 제곱근이며, 자료가 평균 주위에 모여 있을수록 표준편차는 작아집니다. 또한 편차의 절댓값이 클수록 평균에서 멀리 떨어져 있습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산포도의 기본 개념 중 옳지 않은 설명을 고르는 문항",
    "primaryMethod": "평균(중심)과 표준편차(흩어진 정도)는 독립적인 개념임을 판별한다.",
    "decisiveStep": "옳지 않은 설명: 평균이 같으면 표준편차도 항상 같다",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_18"
    },
    "rpmPrimaryRecordId": "M3-RPM-086",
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
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "산포도 비교",
      "표준편차와 분산"
    ],
    "content": "다음 표는 어느 무선 이어폰의 음질, 착용감, 배터리 지속 시간에 대한 고객 $5$명의 만족도 점수(세 항목의 평균은 모두 $7$점으로 같음)를 나타낸 것이다. 표를 보고 나눈 세 학생의 대화 중 옳은 설명을 한 학생을 모두 고른 것은? [4점]<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th style=\"padding:2px 4px\">항목</th><th style=\"padding:2px 4px\">1번 고객</th><th style=\"padding:2px 4px\">2번 고객</th><th style=\"padding:2px 4px\">3번 고객</th><th style=\"padding:2px 4px\">4번 고객</th><th style=\"padding:2px 4px\">5번 고객</th></tr><tr><td style=\"padding:2px 4px\">음질(점)</td><td style=\"padding:2px 4px\">$5$</td><td style=\"padding:2px 4px\">$7$</td><td style=\"padding:2px 4px\">$8$</td><td style=\"padding:2px 4px\">$6$</td><td style=\"padding:2px 4px\">$9$</td></tr><tr><td style=\"padding:2px 4px\">착용감(점)</td><td style=\"padding:2px 4px\">$7$</td><td style=\"padding:2px 4px\">$7$</td><td style=\"padding:2px 4px\">$7$</td><td style=\"padding:2px 4px\">$7$</td><td style=\"padding:2px 4px\">$7$</td></tr><tr><td style=\"padding:2px 4px\">배터리(점)</td><td style=\"padding:2px 4px\">$3$</td><td style=\"padding:2px 4px\">$10$</td><td style=\"padding:2px 4px\">$6$</td><td style=\"padding:2px 4px\">$9$</td><td style=\"padding:2px 4px\">$7$</td></tr></table><br>- 민서: 착용감 점수의 표준편차는 $0$점이다.<br>- 도윤: 세 항목 중 점수가 가장 고른 것은 음질이다.<br>- 서아: 배터리 지속 시간 점수의 분산은 $6$이다.",
    "choices": [
      "민서",
      "도윤",
      "민서, 도윤",
      "민서, 서아",
      "도윤, 서아"
    ],
    "answer": "④",
    "solution": "착용감 점수는 $5$명 모두 평균 $7$점과 같으므로 편차가 모두 $0$입니다. 따라서 분산과 표준편차는 모두 $0$점이므로 민서의 설명은 옳습니다.\n음질의 편차는 $-2, 0, 1, -1, 2$이므로 분산은 $\\dfrac{4 + 0 + 1 + 1 + 4}{5} = 2$이고, 착용감의 분산은 $0$이므로 가장 고른 항목은 음질이 아니라 착용감입니다. 따라서 도윤의 설명은 옳지 않습니다.\n배터리 지속 시간의 편차는 $-4, 3, -1, 2, 0$이므로 분산은 $\\dfrac{16 + 9 + 1 + 4 + 0}{5} = \\dfrac{30}{5} = 6$입니다. 따라서 서아의 설명은 옳습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 항목의 만족도 표에서 표준편차 0과 분산 계산을 검증하는 대화형 문항",
    "primaryMethod": "착용감 표준편차 0(민서 참), 배터리 분산 6(서아 참)을 계산으로 확인한다.",
    "decisiveStep": "옳은 학생: 민서, 서아",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_19"
    },
    "rpmPrimaryRecordId": "M3-RPM-086",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
      "상관관계의 유무"
    ],
    "content": "다음 중 두 변량 사이에 대체로 상관관계가 없는 것은? [3점]",
    "choices": [
      "운동 시간과 소모된 칼로리",
      "자동차의 속력과 제동 거리",
      "여름철 기온과 냉방 전력 사용량",
      "산의 높이와 그 지점의 기온",
      "학생의 생일 날짜와 수학 시험 점수"
    ],
    "answer": "⑤",
    "solution": "운동 시간과 소모 칼로리, 자동차의 속력과 제동 거리, 여름철 기온과 냉방 전력 사용량은 한 변량이 커질수록 다른 변량도 커지는 양의 상관관계이고, 산의 높이와 그 지점의 기온은 음의 상관관계입니다.\n학생의 생일 날짜와 수학 시험 점수 사이에는 뚜렷한 경향성이 없으므로 상관관계가 없습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 두 변량 중 상관관계가 없는 경우를 고르는 문항",
    "primaryMethod": "양·음의 상관관계가 있는 네 경우를 제외하고 무관한 두 변량을 고른다.",
    "decisiveStep": "상관관계 없음: 생일 날짜와 수학 점수",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_20"
    },
    "rpmPrimaryRecordId": "M3-RPM-092",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
      "산점도",
      "강한 양의 상관관계"
    ],
    "content": "다음 중 두 변량 $x$, $y$의 순서쌍 $(x, y)$를 좌표평면 위에 나타낸 산점도에서 양의 상관관계가 가장 강한 자료는? [3점]",
    "choices": [
      "$(1, 1), (2, 5), (3, 2), (4, 7)$",
      "$(1, 2), (2, 4), (3, 6), (4, 8)$",
      "$(1, 8), (2, 6), (3, 4), (4, 2)$",
      "$(1, 4), (2, 2), (3, 5), (4, 3)$",
      "$(1, 7), (2, 3), (3, 6), (4, 1)$"
    ],
    "answer": "②",
    "solution": "$x$의 값이 커질수록 $y$의 값도 커지며 점들이 하나의 직선 위에 가까이 모여 있을수록 양의 상관관계가 강합니다.\n$(1, 2), (2, 4), (3, 6), (4, 8)$은 모두 직선 $y = 2x$ 위에 정확히 놓여 있으므로 양의 상관관계가 가장 강합니다.\n(나머지는 직선에서 흩어져 있거나 음의 상관관계 또는 상관관계가 없는 분포입니다.)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표 순서쌍 자료에서 양의 상관관계가 가장 강한 것을 판별하는 문항",
    "primaryMethod": "x가 증가할 때 y가 일정하게 증가하며 직선 y=2x 위에 놓인 자료를 고른다.",
    "decisiveStep": "직선 y=2x 위의 (1,2),(2,4),(3,6),(4,8)",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_21"
    },
    "rpmPrimaryRecordId": "M3-RPM-090",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "STATISTICS_CORRELATION",
    "category": "통계 > 상관관계",
    "tags": [
      "산점도 해석",
      "대푯값과 비율"
    ],
    "content": "다음은 어느 반 학생 $10$명의 수학 점수($x$점)와 과학 점수($y$점)를 순서쌍 $(x, y)$로 나타낸 산점도의 자료이다. 이 자료에 대한 설명 중 옳은 것은? [4점]<br>$(40, 50), (50, 40), (50, 70)$<br>$(60, 60), (60, 80), (70, 70)$<br>$(70, 90), (80, 60), (80, 90)$<br>$(90, 80)$<br>그림의 왼쪽 아래 축 교점은 두 점수가 모두 30점인 위치이다.",
    "choices": [
      "과학 점수의 중앙값은 $65$점이다.",
      "두 과목 모두 $70$점 이상인 학생은 전체의 $30\\%$이다.",
      "수학 점수가 과학 점수보다 높은 학생은 $4$명이다.",
      "과학 점수의 최빈값은 $70$점 하나뿐이다.",
      "두 과목 점수의 차가 $20$점 이상인 학생은 전체의 $40\\%$이다."
    ],
    "answer": "⑤",
    "solution": "두 과목 점수의 차가 $20$점 이상인 학생($|x - y| \\ge 20$)은 $(50, 70)$, $(60, 80)$, $(70, 90)$, $(80, 60)$의 $4$명이므로 전체 $10$명의 $\\dfrac{4}{10} \\times 100\\% = 40\\%$입니다. (참)\n과학 점수를 작은 순서대로 나열하면 $40, 50, 60, 60, 70, 70, 80, 80, 90, 90$이므로 중앙값은 $70$점이고 최빈값은 $60, 70, 80, 90$으로 $4$개입니다. 두 과목 모두 $70$점 이상인 학생은 $(70, 70), (70, 90), (80, 90), (90, 80)$의 $4$명($40\\%$)이고, 수학 점수가 과학 점수보다 높은 학생은 $(50, 40), (80, 60), (90, 80)$의 $3$명입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "10명의 두 과목 산점도 자료에서 중앙값·최빈값·조건 비율을 종합 판별하는 문항",
    "primaryMethod": "|x-y|>=20인 4명을 세어 40%임을 확인하고 나머지 선지의 수치 오류를 검증한다.",
    "decisiveStep": "|x-y|>=20: 4명/10명 = 40%",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q22-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_22"
    },
    "rpmPrimaryRecordId": "M3-RPM-088",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 8,
    "score": 8,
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
      "정다각형과 원주각",
      "중심각과 내각"
    ],
    "content": "[서술형 1] 그림과 같이 원 $O$에 내접하는 정육각형 $ABCDEF$에서 두 대각선 $\\overline{AC}$와 $\\overline{AD}$가 이루는 각 $\\angle CAD$의 크기를 다음 두 가지 방법으로 각각 구하시오. (각각의 풀이 과정을 쓰시오.) [8점, 각 4점]<br>(1) 원의 중심각과 원주각의 성질을 이용하는 방법<br>(2) 정육각형의 한 내각과 길이가 같은 호에 대한 원주각의 성질을 이용하는 방법",
    "choices": [],
    "answer": "(1) $30^\\circ$ (2) $30^\\circ$",
    "solution": "(1) 정육각형의 한 변 $CD$에 대한 중심각 $\\angle COD$의 크기는 $\\dfrac{360^\\circ}{6} = 60^\\circ$입니다. $\\angle CAD$는 호 $CD$에 대한 원주각이므로 $\\angle CAD = \\dfrac{1}{2}\\angle COD = \\dfrac{60^\\circ}{2} = 30^\\circ$입니다.\n(2) 정육각형의 한 내각 $\\angle BAF$의 크기는 $\\dfrac{(6 - 2) \\times 180^\\circ}{6} = 120^\\circ$입니다. 정육각형에서 네 변의 길이 $\\overline{BC} = \\overline{CD} = \\overline{DE} = \\overline{EF}$가 같으므로 네 호의 길이도 같고, 각 호에 대한 원주각의 크기는 모두 같아 $\\angle BAC = \\angle CAD = \\angle DAE = \\angle EAF$입니다. 네 각의 합이 $\\angle BAF = 120^\\circ$이므로 $4\\angle CAD = 120^\\circ$에서 $\\angle CAD = 30^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_금당중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접 정다각형을 정오각형에서 정육각형으로 발전시켜 두 가지 방법으로 원주각을 유도하는 서술형",
    "primaryMethod": "(1) 중심각 60°의 절반 30°, (2) 정육각형 한 내각 120°의 4등분 30°로 각각 구한다.",
    "decisiveStep": "두 방법 모두 ∠CAD = 30°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "image": "assets/images/21_금당중_2학기_기말_중3_유사2/q23-problem.svg",
    "sourceHold": {
      "status": "PENDING_SVG",
      "uid": "PENDING_21_GD_2F_U2_23"
    },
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
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 대푯값과 산포도",
    "tags": [
      "중앙값",
      "최빈값",
      "분산",
      "표준편차"
    ],
    "content": "[서술형 2] 다음 자료에 대하여 물음에 답하시오. [6점]<br>$$9, \\quad 12, \\quad 8, \\quad 10, \\quad 5, \\quad 10, \\quad 9$$<br>(1) 중앙값과 최빈값을 각각 구하시오. (각 1점)<br>(2) 분산과 표준편차를 각각 구하시오. (각 2점)",
    "choices": [],
    "answer": "(1) 중앙값: $9$, 최빈값: $9, 10$ (2) 분산: $4$, 표준편차: $2$",
    "solution": "(1) 자료를 작은 값부터 순서대로 나열하면 $5, 8, 9, 9, 10, 10, 12$입니다. 변량이 $7$개(홀수)이므로 중앙값은 $4$번째 값인 $9$이고, 가장 많이 나타난 값은 $9$와 $10$(각 $2$번)이므로 최빈값은 $9, 10$입니다.\n(2) 자료의 평균은 $\\dfrac{5 + 8 + 9 + 9 + 10 + 10 + 12}{7} = \\dfrac{63}{7} = 9$입니다. 평균 $9$에 대한 각 변량의 편차는 $-4, -1, 0, 0, 1, 1, 3$이므로 분산은\n$$\\dfrac{(-4)^2 + (-1)^2 + 0^2 + 0^2 + 1^2 + 1^2 + 3^2}{7} = \\dfrac{16 + 1 + 0 + 0 + 1 + 1 + 9}{7} = \\dfrac{28}{7} = 4$$\n이고, 표준편차는 $\\sqrt{4} = 2$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 개 자료의 중앙값·최빈값·분산·표준편차를 모두 구하는 서술형",
    "primaryMethod": "정렬 후 중앙값 9, 최빈값 9·10을 구하고 평균 9로 분산 4, 표준편차 2를 구한다.",
    "decisiveStep": "중앙값 9, 최빈값 9·10, 분산 4, 표준편차 2",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_24"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_DISPERSION",
    "category": "통계 > 산포도",
    "tags": [
      "분산",
      "이차방정식"
    ],
    "content": "[서술형 3] 다음 $5$개의 변량으로 이루어진 자료의 분산이 $8$일 때, 양수 $a$의 값을 구하시오. (풀이 과정을 반드시 쓰시오.) [6점]<br>$$a, \\quad a + 3, \\quad 2a + 2, \\quad a + 1, \\quad 4$$",
    "choices": [],
    "answer": "$5$",
    "solution": "자료의 평균을 구하면\n$$\\dfrac{a + (a + 3) + (2a + 2) + (a + 1) + 4}{5} = \\dfrac{5a + 10}{5} = a + 2$$\n입니다. 평균 $a + 2$에 대한 각 변량의 편차는 순서대로\n$$-2, \\quad 1, \\quad a, \\quad -1, \\quad 2 - a$$\n입니다. 분산이 $8$이므로 편차의 제곱의 평균을 세우면\n$$\\dfrac{(-2)^2 + 1^2 + a^2 + (-1)^2 + (2 - a)^2}{5} = 8$$\n입니다. 양변에 $5$를 곱하고 정리하면\n$$4 + 1 + a^2 + 1 + (4 - 4a + a^2) = 40 \\implies 2a^2 - 4a + 10 = 40$$\n이므로 $2a^2 - 4a - 30 = 0$, 즉 $a^2 - 2a - 15 = 0$입니다.\n인수분해하면 $(a - 5)(a + 3) = 0$이고 $a$는 양수이므로 $a = 5$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 a를 포함한 다섯 변량의 분산 조건으로 이차방정식을 풀어 a를 구하는 서술형",
    "primaryMethod": "평균 a+2를 구해 편차 제곱의 평균=8 방정식 a^2-2a-15=0을 풀어 양수 a=5를 구한다.",
    "decisiveStep": "a^2 - 2a - 15 = 0 => a = 5",
    "crossConceptKeys": [
      "M3-03-QUAD_EQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONVERGENT",
    "sourceHold": {
      "status": "READY",
      "uid": "PENDING_21_GD_2F_U2_25"
    },
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  }
];
