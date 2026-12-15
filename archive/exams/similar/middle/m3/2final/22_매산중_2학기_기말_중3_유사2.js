window.examTitle = "22_매산중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2022 매산중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "22_매산중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/22_매산중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 89,
  "ans_seq": [
    3,
    2,
    1,
    5,
    1,
    2,
    5,
    2,
    3,
    1,
    4,
    1,
    3,
    5,
    2,
    4,
    5,
    3,
    4,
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "TRIG_RATIO",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "직각삼각형"
    ],
    "content": "$\\angle C = 90^\\circ$인 직각삼각형 $ABC$에서 세 변의 길이를 $\\overline{BC} = a$, $\\overline{CA} = b$, $\\overline{AB} = c$라 할 때, 다음 중 항상 성립하는 관계식이 아닌 것은? [3점]",
    "choices": [
      "$\\sin A = \\dfrac{a}{c}$",
      "$\\cos B = \\dfrac{a}{c}$",
      "$\\cos A = \\dfrac{a}{c}$",
      "$\\tan A = \\dfrac{a}{b}$",
      "$a = c\\sin A$"
    ],
    "answer": "③",
    "solution": "$\\angle C = 90^\\circ$이므로 빗변은 $\\overline{AB} = c$입니다.\n$\\angle A$를 기준으로 높이는 $a$, 밑변은 $b$이므로 $\\sin A = \\dfrac{a}{c}$, $\\cos A = \\dfrac{b}{c}$, $\\tan A = \\dfrac{a}{b}$이고 $a = c\\sin A$입니다.\n또한 $\\angle B$를 기준으로 밑변이 $a$이므로 $\\cos B = \\dfrac{a}{c}$입니다.\n따라서 옳지 않은 것은 $\\cos A = \\dfrac{a}{c}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각의 위치를 C=90°로 바꾸고 삼각비 정의의 참거짓을 판별하는 기본 문항",
    "primaryMethod": "빗변 c와 기준각 A, B에 따른 밑변·높이를 구분해 cosA = b/c임을 확인한다.",
    "decisiveStep": "cosA = b/c ≠ a/c",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_01"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q01-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "TRIG_RATIO",
    "category": "삼각비 > 삼각비의 값",
    "tags": [
      "특수각의 삼각비",
      "원뿔"
    ],
    "content": "밑면의 중심이 $O$, 꼭짓점이 $A$이고 모선 $\\overline{AB}$와 밑면의 반지름 $\\overline{OB}$가 이루는 각이 $\\angle ABO = 30^\\circ$인 원뿔이 있다. 이 원뿔의 높이 $\\overline{AO} = 6\\,\\mathrm{cm}$일 때, 밑면인 원의 둘레의 길이는? [4점] (그림은 원뿔의 축을 포함하는 단면이다.)",
    "choices": [
      "$6\\sqrt{3}\\pi\\,\\mathrm{cm}$",
      "$12\\sqrt{3}\\pi\\,\\mathrm{cm}$",
      "$24\\pi\\,\\mathrm{cm}$",
      "$36\\pi\\,\\mathrm{cm}$",
      "$108\\pi\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $ABO$에서 $\\overline{AO} = 6\\,\\mathrm{cm}$, $\\angle ABO = 30^\\circ$이므로\n$$\\tan 30^\\circ = \\dfrac{\\overline{AO}}{\\overline{OB}} \\implies \\dfrac{1}{\\sqrt{3}} = \\dfrac{6}{\\overline{OB}} \\implies \\overline{OB} = 6\\sqrt{3}\\,\\mathrm{cm}$$\n입니다. 따라서 밑면인 원의 둘레의 길이는 $2\\pi \\times 6\\sqrt{3} = 12\\sqrt{3}\\pi\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원뿔의 높이와 밑면 각도로 밑면 반지름을 구해 원주로 확장하는 문항",
    "primaryMethod": "tan30°로 반지름 OB=6√3을 구한 뒤 밑면 둘레 12√3π를 계산한다.",
    "decisiveStep": "OB = 6 / tan30° = 6√3 => 둘레 12√3π",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_02"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "TRIG_RATIO_APPLICATION",
    "category": "삼각비 > 삼각비의 활용",
    "tags": [
      "삼각비의 활용",
      "거리 구하기"
    ],
    "content": "높이가 $24\\,\\mathrm{m}$인 가로등의 꼭대기 $B$를 지면 위의 한 지점 $A$에서 올려다본 각의 크기가 $50^\\circ$이다. $\\tan 50^\\circ \\approx 1.2$로 계산할 때, 지점 $A$에서 가로등 밑부분까지의 수평 거리는? [4점]",
    "choices": [
      "$20\\,\\mathrm{m}$",
      "$18\\,\\mathrm{m}$",
      "$16\\,\\mathrm{m}$",
      "$14\\,\\mathrm{m}$",
      "$12\\,\\mathrm{m}$"
    ],
    "answer": "①",
    "solution": "지점 $A$에서 가로등 밑부분까지의 거리를 $x\\,\\mathrm{m}$라 하면\n$$\\tan 50^\\circ = \\dfrac{24}{x} \\implies 1.2 = \\dfrac{24}{x} \\implies x = \\dfrac{24}{1.2} = 20\\,\\mathrm{m}$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "높이와 올려다본 각의 탄젠트 값으로 수평 거리를 역산하는 문항",
    "primaryMethod": "tan50° = 24 / x = 1.2에서 x=20을 구한다.",
    "decisiveStep": "x = 24 / 1.2 = 20",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_03"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "TRIG_RATIO_APPLICATION",
    "category": "삼각비 > 삼각비의 활용",
    "tags": [
      "삼각비의 활용",
      "높이 구하기"
    ],
    "content": "두 빌딩 $P, Q$가 수평으로 $40\\,\\mathrm{m}$ 떨어져 있다. 빌딩 $P$의 옥상 $A$에서 빌딩 $Q$의 옥상 $B$를 올려다본 각의 크기가 $30^\\circ$이고, 빌딩 $Q$의 바닥 $C$를 내려다본 각의 크기가 $60^\\circ$일 때, 빌딩 $Q$의 높이는? [4점]",
    "choices": [
      "$\\dfrac{80\\sqrt{3}}{3}\\,\\mathrm{m}$",
      "$60\\,\\mathrm{m}$",
      "$40\\sqrt{3}\\,\\mathrm{m}$",
      "$80\\,\\mathrm{m}$",
      "$\\dfrac{160\\sqrt{3}}{3}\\,\\mathrm{m}$"
    ],
    "answer": "⑤",
    "solution": "점 $A$에서 빌딩 $Q$에 내린 수선의 발을 $H$라 하면 $\\overline{AH} = 40\\,\\mathrm{m}$입니다.\n$\\overline{BH} = 40\\tan 30^\\circ = \\dfrac{40\\sqrt{3}}{3}\\,\\mathrm{m}$이고, $\\overline{CH} = 40\\tan 60^\\circ = 40\\sqrt{3}\\,\\mathrm{m}$입니다.\n따라서 빌딩 $Q$의 높이는 $\\overline{BH} + \\overline{CH} = \\dfrac{40\\sqrt{3}}{3} + 40\\sqrt{3} = \\dfrac{160\\sqrt{3}}{3}\\,\\mathrm{m}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "올려다본 각 30°와 내려다본 각 60°의 두 직각삼각형 높이를 합해 빌딩 높이를 구하는 문항",
    "primaryMethod": "40tan30°와 40tan60°를 각각 구해 더한다.",
    "decisiveStep": "40√3/3 + 40√3 = 160√3 / 3",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_04"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "TRIG_RATIO_APPLICATION",
    "category": "삼각비 > 삼각비의 활용",
    "tags": [
      "삼각비의 활용",
      "높이와 거리"
    ],
    "content": "높이가 $18\\sqrt{3}\\,\\mathrm{m}$인 등대의 꼭대기 $A$를 해수면 위의 두 지점 $B, C$($B-C-$등대 밑 $H$ 순서로 일직선 위)에서 올려다본 각의 크기가 각각 $30^\\circ, 60^\\circ$일 때, 두 지점 $B, C$ 사이의 거리는? [5점]",
    "choices": [
      "$36\\,\\mathrm{m}$",
      "$18\\sqrt{3}\\,\\mathrm{m}$",
      "$24\\,\\mathrm{m}$",
      "$18\\,\\mathrm{m}$",
      "$12\\,\\mathrm{m}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $ACH$에서 $\\angle ACH = 60^\\circ$, $\\overline{AH} = 18\\sqrt{3}\\,\\mathrm{m}$이므로\n$$\\overline{CH} = \\dfrac{18\\sqrt{3}}{\\tan 60^\\circ} = \\dfrac{18\\sqrt{3}}{\\sqrt{3}} = 18\\,\\mathrm{m}$$\n입니다.\n직각삼각형 $ABH$에서 $\\angle ABH = 30^\\circ$이므로\n$$\\overline{BH} = \\dfrac{18\\sqrt{3}}{\\tan 30^\\circ} = 18\\sqrt{3} \\times \\sqrt{3} = 54\\,\\mathrm{m}$$\n입니다. 따라서 $\\overline{BC} = \\overline{BH} - \\overline{CH} = 54 - 18 = 36\\,\\mathrm{m}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "높이가 주어졌을 때 두 시점 사이의 거리 BC를 역산하는 고난도 문항",
    "primaryMethod": "CH = 18√3/tan60° = 18, BH = 18√3/tan30° = 54를 구해 차 BC=36을 구한다.",
    "decisiveStep": "BH - CH = 54 - 18 = 36",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_05"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "TRIG_RATIO_APPLICATION",
    "category": "삼각비 > 삼각비의 활용",
    "tags": [
      "삼각형의 넓이"
    ],
    "content": "$\\triangle ABC$에서 $\\overline{AB} = 10\\,\\mathrm{cm}$, $\\angle B = 45^\\circ$이고 $\\triangle ABC$의 넓이가 $15\\sqrt{2}\\,\\mathrm{cm}^2$일 때, $\\overline{BC}$의 길이는? [4점]",
    "choices": [
      "$3\\sqrt{2}\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$6\\sqrt{2}\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$",
      "$12\\,\\mathrm{cm}$"
    ],
    "answer": "②",
    "solution": "삼각형의 넓이 공식에 의해\n$$\\dfrac{1}{2} \\times \\overline{AB} \\times \\overline{BC} \\times \\sin 45^\\circ = 15\\sqrt{2}$$\n입니다. $\\overline{AB} = 10$, $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$를 대입하면\n$$\\dfrac{1}{2} \\times 10 \\times \\overline{BC} \\times \\dfrac{\\sqrt{2}}{2} = 15\\sqrt{2} \\implies \\dfrac{5\\sqrt{2}}{2}\\overline{BC} = 15\\sqrt{2} \\implies \\overline{BC} = 6\\,\\mathrm{cm}$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이로부터 한 변의 길이를 역산하는 문항",
    "primaryMethod": "1/2 × 10 × BC × sin45° = 15√2에서 BC=6을 구한다.",
    "decisiveStep": "(5√2/2) BC = 15√2 => BC = 6",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_06"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "TRIG_RATIO_APPLICATION",
    "category": "삼각비 > 삼각비의 활용",
    "tags": [
      "평행사변형의 넓이",
      "둔각 삼각비"
    ],
    "content": "이웃하는 두 변의 길이가 $6\\,\\mathrm{cm}$, $9\\,\\mathrm{cm}$이고 그 끼인각의 크기가 $150^\\circ$인 평행사변형 $ABCD$의 넓이는? [4점]",
    "choices": [
      "$9\\,\\mathrm{cm}^2$",
      "$13.5\\,\\mathrm{cm}^2$",
      "$18\\,\\mathrm{cm}^2$",
      "$9\\sqrt{3}+6\\,\\mathrm{cm}^2$",
      "$27\\,\\mathrm{cm}^2$"
    ],
    "answer": "⑤",
    "solution": "평행사변형의 넓이 공식에 의해\n$$6 \\times 9 \\times \\sin(180^\\circ - 150^\\circ) = 54 \\times \\sin 30^\\circ = 54 \\times \\dfrac{1}{2} = 27\\,\\mathrm{cm}^2$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각이 주어진 평행사변형의 넓이를 삼각비로 구하는 문항",
    "primaryMethod": "6 × 9 × sin(180° - 150°) = 27을 계산한다.",
    "decisiveStep": "6 × 9 × sin30° = 27",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_07"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "TRIG_RATIO_APPLICATION",
    "category": "삼각비 > 삼각비의 활용",
    "tags": [
      "마름모의 넓이",
      "정다각형 분할"
    ],
    "content": "합동인 마름모 모양의 색종이 $12$장을 각 마름모의 예각이 한 점에 모이도록 빈틈없이 겹치지 않게 이어 붙여 만든 도형이 있다. 마름모 한 변의 길이가 $4\\,\\mathrm{cm}$일 때, 이 도형에서 임의로 고른 마름모 $4$장의 넓이의 합은? [4점]",
    "choices": [
      "$16\\,\\mathrm{cm}^2$",
      "$32\\,\\mathrm{cm}^2$",
      "$32\\sqrt{3}\\,\\mathrm{cm}^2$",
      "$64\\,\\mathrm{cm}^2$",
      "$96\\,\\mathrm{cm}^2$"
    ],
    "answer": "②",
    "solution": "합동인 마름모 $12$장이 한 점 둘레를 빈틈없이 이루므로 한 점에 모인 마름모의 예각의 크기는 $\\dfrac{360^\\circ}{12} = 30^\\circ$입니다.\n마름모 $1$장의 넓이는 $4 \\times 4 \\times \\sin 30^\\circ = 16 \\times \\dfrac{1}{2} = 8\\,\\mathrm{cm}^2$입니다.\n따라서 선택한 마름모 $4$장의 넓이의 합은 $4 \\times 8 = 32\\,\\mathrm{cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합동 마름모 12장 배열로 중심각 30°를 찾고 4장의 넓이 합을 구하는 문항",
    "primaryMethod": "360°/12 = 30°로 마름모 1장 넓이 8을 구해 4장 넓이 32를 계산한다.",
    "decisiveStep": "1장 넓이 = 4^2 sin30° = 8 => 4장 = 32",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_08"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "현의 수직이등분선",
      "원의 지름"
    ],
    "content": "원 $O$에서 중심 $O$와 현 $\\overline{AB}$ 사이의 거리가 $8\\,\\mathrm{cm}$이고 현 $\\overline{AB}$의 길이가 $12\\,\\mathrm{cm}$일 때, 원 $O$의 지름의 길이는? [3점]",
    "choices": [
      "$10\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$",
      "$20\\,\\mathrm{cm}$",
      "$24\\,\\mathrm{cm}$",
      "$30\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "중심 $O$에서 현 $\\overline{AB}$에 내린 수선의 발을 $M$이라 하면 $\\overline{AM} = \\dfrac{1}{2}\\overline{AB} = 6\\,\\mathrm{cm}$입니다.\n직각삼각형 $OAM$에서 반지름의 길이는 $\\overline{OA} = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\,\\mathrm{cm}$입니다.\n따라서 원 $O$의 지름의 길이는 $2 \\times 10 = 20\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이와 거리로 반지름을 거쳐 지름을 구하는 기본 문항",
    "primaryMethod": "반현 6과 거리 8로 반지름 10을 구하고 지름 20을 계산한다.",
    "decisiveStep": "r = sqrt(8^2 + 6^2) = 10 => 지름 20",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_09"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
      "원 외접 사각형",
      "접선의 길이"
    ],
    "content": "원 $O$가 사각형 $ABCD$의 네 변 $AB, BC, CD, DA$와 각각 점 $P, Q, R, S$에서 접한다. $\\overline{AP} = 7\\,\\mathrm{cm}$, $\\overline{BP} = 4\\,\\mathrm{cm}$, $\\overline{CR} = 9\\,\\mathrm{cm}$, $\\overline{DA} = 15\\,\\mathrm{cm}$일 때, $\\overline{CD}$의 길이는? [4점]",
    "choices": [
      "$17\\,\\mathrm{cm}$",
      "$16\\,\\mathrm{cm}$",
      "$15\\,\\mathrm{cm}$",
      "$13\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{AS} = \\overline{AP} = 7\\,\\mathrm{cm}$입니다.\n$\\overline{DA} = 15\\,\\mathrm{cm}$이므로 $\\overline{DS} = 15 - 7 = 8\\,\\mathrm{cm}$이고, 따라서 $\\overline{DR} = \\overline{DS} = 8\\,\\mathrm{cm}$입니다.\n그러므로 $\\overline{CD} = \\overline{DR} + \\overline{CR} = 8 + 9 = 17\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접 사각형의 접선 길이 성질을 이용해 변 CD의 길이를 구하는 문항",
    "primaryMethod": "AS=AP=7에서 DS=DR=8을 구해 CD=8+9=17을 계산한다.",
    "decisiveStep": "DS = 15 - 7 = 8 => CD = 8 + 9 = 17",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_10"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "반원과 사다리꼴",
      "접선의 길이",
      "피타고라스 정리"
    ],
    "content": "$\\angle A = \\angle B = 90^\\circ$인 사다리꼴 $ABCD$에서 $\\overline{AB}$를 지름으로 하는 반원 $O$가 변 $CD$와 점 $P$에서 접한다. 반원 $O$의 넓이가 $18\\pi\\,\\mathrm{cm}^2$이고 $\\overline{AD} = 9\\,\\mathrm{cm}$일 때, $\\overline{BC}$의 길이는? [5점]",
    "choices": [
      "$9\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$",
      "$5\\,\\mathrm{cm}$",
      "$4\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "반원 $O$의 반지름을 $r\\,\\mathrm{cm}$라 하면 $\\dfrac{1}{2}\\pi r^2 = 18\\pi \\implies r^2 = 36 \\implies r = 6$이므로 $\\overline{AB} = 12\\,\\mathrm{cm}$입니다.\n$\\overline{BC} = x\\,\\mathrm{cm}$라 하면 접선의 길이 성질로 $\\overline{DP} = \\overline{DA} = 9$, $\\overline{CP} = \\overline{CB} = x$이므로 $\\overline{CD} = 9 + x$입니다.\n점 $C$에서 $\\overline{AD}$에 내린 수선의 발을 $H$라 하면 직각삼각형 $CHD$에서 $\\overline{CH} = 12$, $\\overline{DH} = 9 - x$이므로\n$$(9 + x)^2 = 12^2 + (9 - x)^2$$\n$$81 + 18x + x^2 = 144 + 81 - 18x + x^2 \\implies 36x = 144 \\implies x = 4\\,\\mathrm{cm}$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원의 넓이가 주어졌을 때 사다리꼴의 윗변 BC의 길이를 피타고라스 정리로 역산하는 고난도 문항",
    "primaryMethod": "반원 넓이 18π로 지름 AB=12를 구하고, (9+x)^2 = 12^2 + (9-x)^2을 풀어 x=4를 구한다.",
    "decisiveStep": "r=6, AB=12 => 36x = 144 => BC = 4",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_11"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "접선의 길이",
      "삼각형의 둘레"
    ],
    "content": "점 $P$에서 원 $O$에 그은 두 접선의 접점을 각각 $A, B$라 하고, 선분 $PA$ 위의 점 $C$에서 원 $O$에 그은 접선이 선분 $PB$와 만나는 점을 $D$, 접점을 $E$라 하자. $\\triangle PCD$의 둘레의 길이가 $32\\,\\mathrm{cm}$이고 $\\overline{CA} = 5\\,\\mathrm{cm}$일 때, $\\overline{PC}$의 길이는? [4점]",
    "choices": [
      "$11\\,\\mathrm{cm}$",
      "$10\\,\\mathrm{cm}$",
      "$9\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$",
      "$6\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "접선의 길이 성질에 의해 $\\overline{CE} = \\overline{CA}$, $\\overline{DE} = \\overline{DB}$, $\\overline{PA} = \\overline{PB}$입니다.\n따라서 $\\triangle PCD$의 둘레의 길이는\n$$\\overline{PC} + \\overline{CD} + \\overline{PD} = (\\overline{PC} + \\overline{CA}) + (\\overline{PD} + \\overline{DB}) = \\overline{PA} + \\overline{PB} = 2\\overline{PA}$$\n입니다.\n$2\\overline{PA} = 32$이므로 $\\overline{PA} = 16\\,\\mathrm{cm}$이고, $\\overline{PC} = \\overline{PA} - \\overline{CA} = 16 - 5 = 11\\,\\mathrm{cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 PCD의 둘레로부터 접선 PA와 선분 PC의 길이를 역산하는 문항",
    "primaryMethod": "△PCD 둘레 = 2PA = 32에서 PA=16을 구하고 CA=5를 빼 PC=11을 구한다.",
    "decisiveStep": "PA = 16 => PC = 16 - 5 = 11",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_12"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "CIRCLE_LINE",
    "category": "원의 성질 > 원과 직선",
    "tags": [
      "접선의 성질",
      "각의 이등분선"
    ],
    "content": "원 $O$의 외부 점 $A$에서 원 $O$에 그은 두 접선 $AD, AF$의 접점이 각각 $D, F$이고, 두 선분 $AD, AF$ 위의 점 $B, C$를 지나는 선분 $BC$가 원 $O$와 점 $E$에서 접한다. $\\angle DAF = 52^\\circ$일 때, $\\angle BOC$의 크기는? [4점]",
    "choices": [
      "$26^\\circ$",
      "$52^\\circ$",
      "$64^\\circ$",
      "$76^\\circ$",
      "$128^\\circ$"
    ],
    "answer": "③",
    "solution": "사각형 $ADOF$에서 $\\angle ADO = \\angle AFO = 90^\\circ$이므로\n$$\\angle DOF = 180^\\circ - 52^\\circ = 128^\\circ$$\n입니다.\n또한 $\\triangle OBD \\equiv \\triangle OBE$($\\text{RHS}$ 합동)이므로 $\\angle DOB = \\angle EOB$이고, 마찬가지로 $\\angle EOC = \\angle FOC$입니다.\n따라서\n$$\\angle BOC = \\angle EOB + \\angle EOC = \\dfrac{1}{2}\\angle DOF = \\dfrac{128^\\circ}{2} = 64^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합동 성질과 사각형 내각 합을 이용해 ∠BOC의 크기를 정량적으로 구하는 문항",
    "primaryMethod": "∠DOF = 180° - 52° = 128°를 구하고 합동으로 ∠BOC = 128°/2 = 64°를 구한다.",
    "decisiveStep": "∠DOF = 128° => ∠BOC = 64°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_13"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원주각과 중심각",
      "이등변삼각형"
    ],
    "content": "원 $O$의 지름 $\\overline{AB}$와 원 위의 점 $C$에 대하여 이등변삼각형 $\\triangle OAC$($\\overline{OA} = \\overline{OC}$)의 외각 $\\angle BOC = 116^\\circ$일 때, $\\angle OAC$의 크기는? [4점]",
    "choices": [
      "$29^\\circ$",
      "$32^\\circ$",
      "$40^\\circ$",
      "$52^\\circ$",
      "$58^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\angle BOC$는 호 $\\overset{\\frown}{BC}$에 대한 중심각이고 $\\angle BAC$($= \\angle OAC$)는 같은 호 $\\overset{\\frown}{BC}$에 대한 원주각이므로\n$$\\angle OAC = \\dfrac{1}{2}\\angle BOC = \\dfrac{116^\\circ}{2} = 58^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각(외각) ∠BOC가 주어졌을 때 원주각 ∠OAC를 구하는 역산형 문항",
    "primaryMethod": "같은 호 BC에 대한 원주각이 중심각 116°의 절반인 58°임을 이용한다.",
    "decisiveStep": "∠OAC = 116° / 2 = 58°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_14"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
      "지름에 대한 원주각",
      "같은 호의 원주각"
    ],
    "content": "원 $O$의 지름 $\\overline{AB}$에 대하여 두 점 $C, D$는 직선 $AB$를 기준으로 서로 반대쪽 원주 위에 있다. $\\angle ADC = 37^\\circ$일 때, $\\angle BAC$의 크기는? [4점]",
    "choices": [
      "$37^\\circ$",
      "$53^\\circ$",
      "$63^\\circ$",
      "$73^\\circ$",
      "$83^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\angle ABC$와 $\\angle ADC$는 모두 같은 호 $\\overset{\\frown}{AC}$에 대한 원주각이므로 $\\angle ABC = \\angle ADC = 37^\\circ$입니다.\n또한 $\\overline{AB}$가 원 $O$의 지름이므로 지름에 대한 원주각으로 $\\angle ACB = 90^\\circ$입니다.\n따라서 직각삼각형 $ABC$에서 $\\angle BAC = 90^\\circ - 37^\\circ = 53^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 호의 원주각과 지름의 원주각(90°)을 결합해 각을 구하는 문항",
    "primaryMethod": "∠ABC=∠ADC=37°와 ∠ACB=90°로 ∠BAC=53°를 구한다.",
    "decisiveStep": "∠ABC=37°, ∠ACB=90° => ∠BAC=53°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_15"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-076",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "content": "직선 $AT$는 원 $O$의 점 $A$에서의 접선이다. 원 위의 두 점 $B, C$($B, C$는 직선 $AT$의 같은 쪽에 있고 반직선 $AC$가 $\\angle BAT$의 외부에 있음)에 대하여 $\\angle BAT = 68^\\circ$, $\\angle CAT = 118^\\circ$일 때, $|\\angle ACB - \\angle BAC|$의 값은? [3점]",
    "choices": [
      "$12^\\circ$",
      "$14^\\circ$",
      "$16^\\circ$",
      "$18^\\circ$",
      "$20^\\circ$"
    ],
    "answer": "④",
    "solution": "접선과 현이 이루는 각의 성질에 의해 $\\angle ACB = \\angle BAT = 68^\\circ$입니다.\n또한 $\\angle BAC = \\angle CAT - \\angle BAT = 118^\\circ - 68^\\circ = 50^\\circ$입니다.\n따라서 $|\\angle ACB - \\angle BAC| = 68^\\circ - 50^\\circ = 18^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접현각 성질로 삼각형의 두 내각을 구해 차를 계산하는 문항",
    "primaryMethod": "∠ACB=68°, ∠BAC=50°를 구해 차 18°를 계산한다.",
    "decisiveStep": "68° - 50° = 18°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_16"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
      "원에 내접하는 사각형",
      "외각"
    ],
    "content": "원에 내접하는 사각형 $ABCD$에서 변 $CD$의 연장선 위에 점 $E$($C-D-E$ 순서)를 잡았다. $\\angle ABC = 108^\\circ$, $\\angle BAD = 84^\\circ$일 때, $\\angle ADE - \\angle BCD$의 값은? [3점]",
    "choices": [
      "$36^\\circ$",
      "$24^\\circ$",
      "$18^\\circ$",
      "$15^\\circ$",
      "$12^\\circ$"
    ],
    "answer": "⑤",
    "solution": "원에 내접하는 사각형에서 한 외각의 크기는 그 내대각의 크기와 같으므로 $\\angle ADE = \\angle ABC = 108^\\circ$입니다.\n또한 마주 보는 두 내각의 합은 $180^\\circ$이므로 $\\angle BCD = 180^\\circ - \\angle BAD = 180^\\circ - 84^\\circ = 96^\\circ$입니다.\n따라서 $\\angle ADE - \\angle BCD = 108^\\circ - 96^\\circ = 12^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 외각 성질과 대각 합 성질을 함께 적용하는 문항",
    "primaryMethod": "∠ADE=108°, ∠BCD=96°를 구해 차 12°를 계산한다.",
    "decisiveStep": "108° - 96° = 12°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_17"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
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
    "variationType": "ADVANCED",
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
      "중심각"
    ],
    "content": "원 $O$에 내접하는 오각형 $ABCDE$에서 $\\angle A = 118^\\circ$, $\\angle BCD = 94^\\circ$일 때, 중심각 $\\angle DOE$의 크기는? [5점]",
    "choices": [
      "$32^\\circ$",
      "$54^\\circ$",
      "$64^\\circ$",
      "$68^\\circ$",
      "$76^\\circ$"
    ],
    "answer": "③",
    "solution": "원주각 $\\angle A = 118^\\circ$가 바라보는 큰 호 $\\overset{\\frown}{BCDE}$의 중심각 크기는 $2 \\times 118^\\circ = 236^\\circ$입니다.\n원주각 $\\angle BCD = 94^\\circ$가 바라보는 호 $\\overset{\\frown}{BAED}$의 중심각 크기는 $2 \\times 94^\\circ = 188^\\circ$이므로, 나머지 호 $\\overset{\\frown}{BCD}$의 중심각 크기는 $360^\\circ - 188^\\circ = 172^\\circ$입니다.\n따라서 호 $\\overset{\\frown}{DE}$의 중심각 크기는\n$$\\angle DOE = 236^\\circ - 172^\\circ = 64^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접 오각형의 두 내각으로부터 중심각 ∠DOE를 역산하는 고난도 문항",
    "primaryMethod": "호 BCDE(236°)에서 호 BCD(172°)를 빼 중심각 ∠DOE=64°를 구한다.",
    "decisiveStep": "236° - (360° - 188°) = 64°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_18"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q18-problem.svg",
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
      "원에 내접하는 사각형의 조건"
    ],
    "content": "다음 보기 중 항상 한 원에 내접하는 사각형인 것을 모두 고른 것은? [4점]<br><div style=\"border: 1px solid #999; padding: 10px; margin: 8px 0;\">ㄱ. 정사각형<br>ㄴ. 직사각형<br>ㄷ. 마주 보는 두 내각의 크기가 각각 $90^\\circ$인 사각형<br>ㄹ. 이웃하는 두 변의 길이가 같은 평행사변형<br>ㅁ. 한 쌍의 대변이 평행한 사다리꼴</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ, ㅁ"
    ],
    "answer": "④",
    "solution": "사각형이 원에 내접하려면 마주 보는 두 내각의 크기의 합이 $180^\\circ$여야 합니다.\nㄱ(정사각형), ㄴ(직사각형), ㄷ(마주 보는 두 각이 $90^\\circ$이면 합이 $180^\\circ$)은 모두 대각의 합이 $180^\\circ$이므로 항상 원에 내접합니다.\nㄹ은 마름모이므로 일반 마름모는 내접하지 않으며, ㅁ의 일반 사다리꼴 역시 등변사다리꼴이 아니면 원에 내접하지 않습니다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각형의 내접 조건을 5개 보기(정사각형·직사각형·직각대각·마름모·사다리꼴)로 확장해 판별하는 문항",
    "primaryMethod": "마주 보는 두 내각의 합이 180°인 ㄱ, ㄴ, ㄷ을 가려낸다.",
    "decisiveStep": "대각 합 180°: ㄱ, ㄴ, ㄷ",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_19"
    },
    "rpmPrimaryRecordId": "M3-RPM-078",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원의 성질 > 원주각",
    "tags": [
      "원주각",
      "삼각형의 외각",
      "호의 길이"
    ],
    "content": "반지름의 길이가 $18\\,\\mathrm{cm}$인 원 $O$의 두 현 $\\overline{AC}, \\overline{BD}$가 원 내부의 점 $E$에서 만난다. 두 호의 길이의 합이 $\\overset{\\frown}{AD} + \\overset{\\frown}{BC} = 15\\pi\\,\\mathrm{cm}$일 때, $\\angle AED$의 크기는? [5점]",
    "choices": [
      "$37.5^\\circ$",
      "$60^\\circ$",
      "$72^\\circ$",
      "$75^\\circ$",
      "$150^\\circ$"
    ],
    "answer": "④",
    "solution": "반지름이 $18\\,\\mathrm{cm}$이므로 원 $O$의 둘레는 $36\\pi\\,\\mathrm{cm}$입니다.\n두 호 $\\overset{\\frown}{AD}, \\overset{\\frown}{BC}$의 길이 합이 $15\\pi\\,\\mathrm{cm}$이므로 두 호에 대한 중심각의 크기의 합은\n$$360^\\circ \\times \\dfrac{15\\pi}{36\\pi} = 150^\\circ$$\n입니다.\n현 $\\overline{CD}$를 그으면 호 $\\overset{\\frown}{AD}$에 대한 원주각 $\\angle ACD$와 호 $\\overset{\\frown}{BC}$에 대한 원주각 $\\angle BDC$의 합은 $\\dfrac{150^\\circ}{2} = 75^\\circ$입니다.\n$\\triangle ECD$에서 $\\angle AED$는 한 외각이므로 $\\angle AED = \\angle ACD + \\angle BDC = 75^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 호의 길이 합으로부터 원주각과 삼각형 외각 성질을 이용해 교각 ∠AED를 역산하는 문항",
    "primaryMethod": "원주 36π 대비 비율로 중심각 합 150°를 구하고, 원주각 합 및 외각 성질로 ∠AED=75°를 구한다.",
    "decisiveStep": "중심각 합 150° => ∠AED = 150°/2 = 75°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_20"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "TRIG_RATIO",
    "category": "삼각비 > 삼각비의 활용",
    "tags": [
      "삼각비",
      "삼각형의 넓이",
      "서술형"
    ],
    "content": "[서술형 1] $\\angle C = 90^\\circ$인 직각삼각형 $ABC$에서 $\\angle A = 60^\\circ$이고 $\\overline{AC} = 6\\,\\mathrm{cm}$일 때, $\\triangle ABC$의 넓이를 삼각비를 이용하여 구하는 풀이 과정과 답을 쓰시오. [4점]",
    "choices": [],
    "answer": "$18\\sqrt{3}\\,\\mathrm{cm}^2$",
    "solution": "직각삼각형 $ABC$에서 $\\angle C = 90^\\circ$, $\\angle A = 60^\\circ$, $\\overline{AC} = 6\\,\\mathrm{cm}$이므로\n$$\\tan 60^\\circ = \\dfrac{\\overline{BC}}{\\overline{AC}} \\implies \\overline{BC} = 6\\tan 60^\\circ = 6\\sqrt{3}\\,\\mathrm{cm}$$\n입니다.\n따라서 $\\triangle ABC$의 넓이는\n$$\\dfrac{1}{2} \\times \\overline{AC} \\times \\overline{BC} = \\dfrac{1}{2} \\times 6 \\times 6\\sqrt{3} = 18\\sqrt{3}\\,\\mathrm{cm}^2$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비 탄젠트로 직각삼각형의 높이를 구하고 넓이까지 연결하는 서술형 문항",
    "primaryMethod": "tan60°로 BC=6√3을 구한 뒤 넓이 18√3을 계산한다.",
    "decisiveStep": "BC = 6√3 => 넓이 = 1/2 × 6 × 6√3 = 18√3",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_21"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "TRIG_RATIO_APPLICATION",
    "category": "삼각비 > 삼각비의 활용",
    "tags": [
      "입체도형",
      "삼각뿔의 부피",
      "삼각비",
      "서술형"
    ],
    "content": "[서술형 2] 한 모서리의 길이가 $8$인 정육면체에서 꼭짓점 $A$와 모서리로 이어진 세 꼭짓점 $B, C, D$를 지나는 평면으로 잘라 만든 삼각뿔 $A-BCD$에서 꼭짓점 $A$로부터 면 $BCD$에 내린 수선의 발을 $H$라 하자. $\\angle ABH = b^\\circ$일 때, 이 삼각뿔의 부피를 $b^\\circ$의 삼각비를 이용하여 나타내는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{256\\sqrt{3}}{3}\\sin b^\\circ$",
    "solution": "정육면체의 한 모서리의 길이가 $8$이므로 $\\overline{BC}, \\overline{CD}, \\overline{DB}$는 모두 정사각형의 대각선으로 길이가 $8\\sqrt{2}$입니다.\n따라서 밑면 $\\triangle BCD$는 한 변의 길이가 $8\\sqrt{2}$인 정삼각형이므로 그 넓이는\n$$\\dfrac{\\sqrt{3}}{4} \\times (8\\sqrt{2})^2 = \\dfrac{\\sqrt{3}}{4} \\times 128 = 32\\sqrt{3}$$\n입니다.\n한편 $\\overline{AH} \\perp (\\text{면 } BCD)$이므로 $\\triangle ABH$는 $\\angle AHB = 90^\\circ$인 직각삼각형입니다.\n$\\overline{AB} = 8$, $\\angle ABH = b^\\circ$이므로 높이 $\\overline{AH} = 8\\sin b^\\circ$입니다.\n따라서 삼각뿔 $A-BCD$의 부피는\n$$\\dfrac{1}{3} \\times 32\\sqrt{3} \\times 8\\sin b^\\circ = \\dfrac{256\\sqrt{3}}{3}\\sin b^\\circ$$\n입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "22_매산중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형 밑면 넓이와 직각삼각형 ABH에서 sin b°를 이용해 삼각뿔 부피를 문자로 나타내는 고난도 서술형 문항",
    "primaryMethod": "정삼각형 BCD 넓이 32√3과 높이 AH=8sin b°를 구해 부피 (256√3/3)sin b°를 구한다.",
    "decisiveStep": "밑넓이 32√3, 높이 8sin b° => 부피 (256√3/3)sin b°",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": {
      "status": "ACTIVE",
      "uid": "PENDING_22_MS_2F_U2_22"
    },
    "image": "assets/images/22_매산중_2학기_기말_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  }
];
