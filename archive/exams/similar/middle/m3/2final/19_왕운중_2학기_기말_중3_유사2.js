window.examTitle = "19_왕운중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2019 왕운중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "19_왕운중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/19_왕운중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100,
  "ans_seq": [
    2,
    4,
    4,
    2,
    4,
    3,
    5,
    2,
    1,
    5,
    5,
    4,
    5,
    1,
    3,
    3,
    2,
    3,
    1,
    1
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "한 삼각비 값으로 다른 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스 정리"
    ],
    "content": "$\\angle B = 90^\\circ$인 직각삼각형 $ABC$에서 $\\tan A = \\dfrac{\\sqrt{7}}{3}$일 때, $\\sin A \\times \\cos A$의 값은? (단, $0^\\circ < A < 90^\\circ$) (3점)",
    "choices": [
      "$\\dfrac{7}{16}$",
      "$\\dfrac{3\\sqrt{7}}{16}$",
      "$\\dfrac{\\sqrt{7}}{4}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{3\\sqrt{7}}{8}$"
    ],
    "answer": "②",
    "solution": "$\\angle B = 90^\\circ$인 직각삼각형 $ABC$에서 $\\tan A = \\dfrac{\\overline{BC}}{\\overline{AB}} = \\dfrac{\\sqrt{7}}{3}$이므로 $\\overline{AB} = 3k$, $\\overline{BC} = \\sqrt{7}k$ ($k > 0$)로 두면 피타고라스 정리에 의해\n$\\overline{AC} = \\sqrt{(3k)^2 + (\\sqrt{7}k)^2} = \\sqrt{16k^2} = 4k$입니다.\n따라서 $\\sin A = \\dfrac{\\overline{BC}}{\\overline{AC}} = \\dfrac{\\sqrt{7}}{4}$, $\\cos A = \\dfrac{\\overline{AB}}{\\overline{AC}} = \\dfrac{3}{4}$이므로\n$\\sin A \\times \\cos A = \\dfrac{\\sqrt{7}}{4} \\times \\dfrac{3}{4} = \\dfrac{3\\sqrt{7}}{16}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 값으로 빗변을 구해 사인과 코사인의 곱을 계산하는 기본 1단계 문항이다.",
    "primaryMethod": "$\\tan A$의 비로 두 변을 두고 피타고라스 정리로 빗변을 구한 뒤 $\\sin A \\times \\cos A$를 계산한다.",
    "decisiveStep": "빗변 $\\overline{AC} = 4k$를 구해 $\\sin A$와 $\\cos A$를 확정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
    ],
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사분원에서 임의 예각의 삼각비 값 판별",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 선분 $OC$와 호의 교점을 $A$라 하자. $\\angle AOB = 42^\\circ$, $\\overline{AB} = 0.67$, $\\overline{OB} = 0.74$, $\\overline{CD} = 0.90$일 때, 다음 중 옳은 것은? (단, 길이와 삼각비는 소수 셋째 자리에서 반올림한 값으로 비교하며, $\\overline{AB} \\perp \\overline{OD}$, $\\overline{CD} \\perp \\overline{OD}$) (3점)",
    "choices": [
      "$\\sin 42^\\circ = 0.74$",
      "$\\cos 42^\\circ = 0.67$",
      "$\\tan 42^\\circ = 1.11$",
      "$\\cos 48^\\circ = 0.67$",
      "$\\sin 48^\\circ = 0.90$"
    ],
    "answer": "④",
    "solution": "반지름의 길이가 $1$인 사분원에서 $\\overline{OA} = \\overline{OD} = 1$이고 $\\angle OAB = 90^\\circ - 42^\\circ = 48^\\circ$입니다.\n$\\sin 42^\\circ = \\dfrac{\\overline{AB}}{\\overline{OA}} \\approx 0.67$, $\\cos 42^\\circ = \\dfrac{\\overline{OB}}{\\overline{OA}} \\approx 0.74$, $\\tan 42^\\circ = \\dfrac{\\overline{CD}}{\\overline{OD}} \\approx 0.90$입니다.\n여각 $48^\\circ$에 대해 $\\sin 48^\\circ = \\dfrac{\\overline{OB}}{\\overline{OA}} \\approx 0.74$, $\\cos 48^\\circ = \\dfrac{\\overline{AB}}{\\overline{OA}} \\approx 0.67$이므로 옳은 것은 $\\cos 48^\\circ \\approx 0.67$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단위 사분원의 선분 길이와 여각의 삼각비 정의를 대응시켜 참인 등식을 고르는 문항이다.",
    "primaryMethod": "단위 사분원에서 $\\sin, \\cos, \\tan$에 대응하는 선분을 각각 대조한다.",
    "decisiveStep": "$\\angle OAB = 48^\\circ$에서 $\\cos 48^\\circ = \\overline{AB}$임을 확인한다.",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q02-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
    ],
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 도형 연장선으로 22.5도 삼각비 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "이등변삼각형"
    ],
    "content": "아래 그림과 같이 $\\angle D = 90^\\circ$, $\\angle ACD = 45^\\circ$인 직각삼각형 $ACD$에서 변 $DC$의 연장선 위에 $\\overline{BC} = \\overline{AC}$가 되도록 점 $B$를 잡을 때, $\\tan 22.5^\\circ$의 값은? (4점)",
    "choices": [
      "$\\sqrt{2} + 1$",
      "$\\dfrac{\\sqrt{2}+1}{2}$",
      "$2 - \\sqrt{2}$",
      "$\\sqrt{2} - 1$",
      "$\\dfrac{\\sqrt{2}-1}{2}$"
    ],
    "answer": "④",
    "solution": "$\\overline{AD} = 1$이라 두면 $\\angle D = 90^\\circ$, $\\angle ACD = 45^\\circ$인 직각이등변삼각형 $ACD$에서 $\\overline{CD} = 1$, $\\overline{AC} = \\sqrt{2}$입니다.\n$\\overline{BC} = \\overline{AC} = \\sqrt{2}$이고 외각의 성질에 의해 $\\angle ABC = \\dfrac{1}{2}\\angle ACD = 22.5^\\circ$입니다.\n직각삼각형 $ABD$에서 $\\overline{BD} = \\overline{BC} + \\overline{CD} = \\sqrt{2} + 1$이므로\n$\\tan 22.5^\\circ = \\dfrac{\\overline{AD}}{\\overline{BD}} = \\dfrac{1}{\\sqrt{2}+1} = \\sqrt{2} - 1$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45도 특수각에서 이등변삼각형을 이어 붙여 22.5도의 탄젠트 값을 유도하는 문항이다.",
    "primaryMethod": "$\\overline{AD}=1$로 두고 $\\overline{AC}=\\overline{BC}=\\sqrt{2}$를 구해 $\\overline{BD}$의 길이를 계산한다.",
    "decisiveStep": "$\\dfrac{1}{\\sqrt{2}+1}$을 유리화하여 $\\sqrt{2}-1$을 얻는다.",
    "crossConceptKeys": [
      "CC_ISOSCELES_EXTERIOR_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q03-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
    ],
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 닮음과 빗변 수선에서의 삼각비",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "직각삼각형 닮음"
    ],
    "content": "그림과 같이 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AB} = 8$, $\\overline{BC} = 10$이고 $\\overline{AH} \\perp \\overline{BC}$일 때, $\\angle BAH = x$, $\\angle CAH = y$라 하자. $\\cos x + \\tan y$의 값은? (4점)",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$\\dfrac{27}{20}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{29}{20}$",
      "$\\dfrac{31}{20}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $ABC$에서 피타고라스 정리에 의해 $\\overline{AC} = \\sqrt{10^2 - 8^2} = \\sqrt{36} = 6$입니다.\n$\\overline{AH} \\perp \\overline{BC}$이므로 $\\angle BAH + \\angle B = 90^\\circ$, $\\angle C + \\angle B = 90^\\circ$에서 $x = \\angle C$이고, 마찬가지로 $y = \\angle B$입니다.\n따라서 $\\cos x = \\cos C = \\dfrac{\\overline{AC}}{\\overline{BC}} = \\dfrac{6}{10} = \\dfrac{3}{5}$, $\\tan y = \\tan B = \\dfrac{\\overline{AC}}{\\overline{AB}} = \\dfrac{6}{8} = \\dfrac{3}{4}$이므로\n$\\cos x + \\tan y = \\dfrac{3}{5} + \\dfrac{3}{4} = \\dfrac{27}{20}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변과 한 변이 주어진 상태에서 나머지 변을 구하고 닮은 직각삼각형의 각으로 삼각비를 계산한다.",
    "primaryMethod": "$\\overline{AC}=6$을 구한 뒤 $x=\\angle C$, $y=\\angle B$로 옮겨 삼각비를 구한다.",
    "decisiveStep": "$\\cos x = \\dfrac{3}{5}$와 $\\tan y = \\dfrac{3}{4}$을 합한다.",
    "crossConceptKeys": [
      "CC_RIGHT_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q04-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
    ],
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "중점과 빗변 수선 연계를 통한 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "삼각형 닮음"
    ],
    "content": "그림과 같이 $\\angle B = 90^\\circ$인 직각삼각형 $ABC$에서 변 $BC$의 중점을 $D$, 점 $D$에서 빗변 $AC$에 내린 수선의 발을 $E$라 하자. $\\overline{DE} = 18\\text{ cm}$, $\\overline{EC} = 24\\text{ cm}$일 때, $\\sin(\\angle BAD)$의 값은? (5점)",
    "choices": [
      "$\\dfrac{3\\sqrt{13}}{13}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2\\sqrt{13}}{13}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $DEC$에서 피타고라스 정리에 의해 $\\overline{DC} = \\sqrt{18^2 + 24^2} = 30\\text{ cm}$입니다.\n점 $D$는 $\\overline{BC}$의 중점이므로 $\\overline{BD} = \\overline{DC} = 30\\text{ cm}$, $\\overline{BC} = 60\\text{ cm}$입니다.\n$\\triangle DEC$와 $\\triangle ABC$에서 $\\angle DEC = \\angle B = 90^\\circ$이고 $\\angle C$가 공통이므로 $\\triangle DEC \\sim \\triangle ABC$ ($AA$ 닮음)입니다.\n따라서 $\\dfrac{\\overline{AB}}{\\overline{BC}} = \\dfrac{\\overline{DE}}{\\overline{EC}} = \\dfrac{18}{24} = \\dfrac{3}{4}$이므로 $\\overline{AB} = 60 \\times \\dfrac{3}{4} = 45\\text{ cm}$입니다.\n직각삼각형 $ABD$에서 $\\overline{AD} = \\sqrt{45^2 + 30^2} = 15\\sqrt{3^2 + 2^2} = 15\\sqrt{13}\\text{ cm}$이므로\n$\\sin(\\angle BAD) = \\dfrac{\\overline{BD}}{\\overline{AD}} = \\dfrac{30}{15\\sqrt{13}} = \\dfrac{2\\sqrt{13}}{13}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "작은 직각삼각형 DEC의 두 변에서 중점 조건과 AA 닮음을 거쳐 ABD의 사인 값을 구하는 다단계 문항이다.",
    "primaryMethod": "$\\triangle DEC$에서 $\\overline{DC}=30$을 구하고 닮음으로 $\\overline{AB}=45$를 찾은 뒤 $\\triangle ABD$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{AD} = 15\\sqrt{13}$을 구해 $\\sin(\\angle BAD)$를 유리화한다.",
    "crossConceptKeys": [
      "CC_AA_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q05-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
    ],
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "삼각비 활용(등대 높이가 주어졌을 때 거리 역산)",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비의 활용",
      "특수각"
    ],
    "content": "그림과 같이 배가 등대를 향하여 일직선으로 다가가고 있다. 높이가 $30\\text{ m}$인 등대의 꼭대기를 두 지점 $A, B$에서 올려다본 각의 크기가 각각 $30^\\circ$, $60^\\circ$일 때, 두 지점 $A, B$ 사이의 거리는? (4점)",
    "choices": [
      "$10\\sqrt{3}\\text{ m}$",
      "$30(\\sqrt{3}-1)\\text{ m}$",
      "$20\\sqrt{3}\\text{ m}$",
      "$30\\sqrt{3}\\text{ m}$",
      "$40\\sqrt{3}\\text{ m}$"
    ],
    "answer": "③",
    "solution": "등대의 꼭대기를 $C$, 등대의 밑면을 $H$라 하면 $\\triangle CHB$와 $\\triangle CHA$는 모두 $\\angle H = 90^\\circ$인 직각삼각형입니다.\n$\\overline{CH} = 30\\text{ m}$이므로 $\\overline{BH} = \\dfrac{30}{\\tan 60^\\circ} = \\dfrac{30}{\\sqrt{3}} = 10\\sqrt{3}\\text{ m}$, $\\overline{AH} = \\dfrac{30}{\\tan 30^\\circ} = 30\\sqrt{3}\\text{ m}$입니다.\n따라서 두 지점 $A, B$ 사이의 거리는 $\\overline{AB} = \\overline{AH} - \\overline{BH} = 30\\sqrt{3} - 10\\sqrt{3} = 20\\sqrt{3}\\text{ m}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "높이가 주어졌을 때 두 특수각의 탄젠트로 각 지점까지의 거리를 구해 차를 계산하는 문항이다.",
    "primaryMethod": "$\\overline{AH}$와 $\\overline{BH}$를 각각 $\\tan 30^\\circ$, $\\tan 60^\\circ$로 구해 뺀다.",
    "decisiveStep": "$30\\sqrt{3} - 10\\sqrt{3} = 20\\sqrt{3}$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q06-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-TRIG_APP"
    ],
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "정사면체의 높이와 밑면 각의 삼각비",
    "category": "삼각비",
    "tags": [
      "정사면체",
      "피타고라스 정리",
      "삼각비"
    ],
    "content": "그림과 같이 정사면체 $A\\text{-}BCD$의 꼭짓점 $A$에서 밑면 $BCD$에 내린 수선의 발을 $H$라 하자. $\\angle ADH = x$라고 할 때, $\\sin x + \\cos x$의 값은? (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{6}-\\sqrt{3}}{3}$",
      "$\\dfrac{\\sqrt{6}}{3}$",
      "$\\dfrac{2\\sqrt{3}}{3}$",
      "$\\dfrac{\\sqrt{6}+\\sqrt{2}}{3}$",
      "$\\dfrac{\\sqrt{6}+\\sqrt{3}}{3}$"
    ],
    "answer": "⑤",
    "solution": "정사면체의 한 모서리의 길이를 $a$라 하면 점 $H$는 정삼각형 $BCD$의 무게중심이므로 $\\overline{DH} = \\dfrac{2}{3} \\times \\dfrac{\\sqrt{3}}{2}a = \\dfrac{\\sqrt{3}}{3}a$입니다.\n직각삼각형 $ADH$에서 피타고라스 정리에 의해 $\\overline{AH} = \\sqrt{a^2 - \\left(\\dfrac{\\sqrt{3}}{3}a\\right)^2} = \\sqrt{\\dfrac{2}{3}a^2} = \\dfrac{\\sqrt{6}}{3}a$입니다.\n따라서 $\\sin x = \\dfrac{\\overline{AH}}{\\overline{AD}} = \\dfrac{\\sqrt{6}}{3}$, $\\cos x = \\dfrac{\\overline{DH}}{\\overline{AD}} = \\dfrac{\\sqrt{3}}{3}$이므로\n$\\sin x + \\cos x = \\dfrac{\\sqrt{6}+\\sqrt{3}}{3}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사면체의 무게중심 성질로 두 삼각비의 합을 구하는 표준 입체도형 문항이다.",
    "primaryMethod": "무게중심 비 $2:1$로 $\\overline{DH}$를 잡고 피타고라스 정리로 $\\overline{AH}$를 구한다.",
    "decisiveStep": "$\\sin x = \\dfrac{\\sqrt{6}}{3}$, $\\cos x = \\dfrac{\\sqrt{3}}{3}$을 더한다.",
    "crossConceptKeys": [
      "CC_CENTROID_EQUILATERAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q07-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
    ],
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "등변사다리꼴의 넓이와 대각선 길이로 끼인각 역산",
    "category": "삼각비의 활용",
    "tags": [
      "사각형의 넓이",
      "등변사다리꼴"
    ],
    "content": "그림과 같은 등변사다리꼴 $ABCD$에서 두 대각선의 길이가 모두 $6\\text{ cm}$이고, $\\square ABCD$의 넓이가 $9\\sqrt{2}\\text{ cm}^2$일 때, 두 대각선이 이루는 예각의 크기는? (3점)",
    "choices": [
      "$30^\\circ$",
      "$45^\\circ$",
      "$50^\\circ$",
      "$60^\\circ$",
      "$75^\\circ$"
    ],
    "answer": "②",
    "solution": "등변사다리꼴의 두 대각선의 길이는 모두 $6\\text{ cm}$로 같고, 두 대각선이 이루는 예각의 크기를 $\\theta$라 하면\n$\\square ABCD = \\dfrac{1}{2} \\times 6 \\times 6 \\times \\sin\\theta = 18\\sin\\theta$입니다.\n넓이가 $9\\sqrt{2}\\text{ cm}^2$이므로 $18\\sin\\theta = 9\\sqrt{2}$, 즉 $\\sin\\theta = \\dfrac{\\sqrt{2}}{2}$입니다.\n$\\theta$는 예각이므로 $\\theta = 45^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 길이와 넓이가 주어졌을 때 사인 값을 통해 끼인각을 역산하는 문항이다.",
    "primaryMethod": "사각형 넓이 공식 $\\dfrac{1}{2}ab\\sin\\theta$에 대입해 $\\sin\\theta$를 구한다.",
    "decisiveStep": "$\\sin\\theta = \\dfrac{\\sqrt{2}}{2}$에서 예각 $\\theta = 45^\\circ$를 결정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q08-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-TRIG_APP"
    ],
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "정사각형 내 두 중점이 이루는 각의 탄젠트",
    "category": "삼각비의 활용",
    "tags": [
      "삼각형의 넓이",
      "정사각형",
      "삼각비"
    ],
    "content": "그림의 정사각형 $ABCD$에서 $\\overline{AD}$, $\\overline{DC}$의 중점을 각각 $M, N$이라 하고 $\\angle MBN = x$라 할 때, $\\tan x$의 값은? (5점)",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "①",
    "solution": "정사각형 $ABCD$의 한 변의 길이를 $2$라 하면 $\\overline{AM} = \\overline{MD} = \\overline{DN} = \\overline{NC} = 1$입니다.\n직각삼각형 $ABM$, $BCN$, $MDN$에서 $\\overline{BM} = \\overline{BN} = \\sqrt{2^2 + 1^2} = \\sqrt{5}$, $\\overline{MN} = \\sqrt{1^2 + 1^2} = \\sqrt{2}$입니다.\n$\\triangle BMN$의 넓이는 정사각형 $ABCD$에서 세 직각삼각형의 넓이를 뺀 값과 같으므로\n$\\triangle BMN = 2^2 - \\left(\\dfrac{1}{2}\\times 2\\times 1 + \\dfrac{1}{2}\\times 2\\times 1 + \\dfrac{1}{2}\\times 1\\times 1\\right) = 4 - \\dfrac{5}{2} = \\dfrac{3}{2}$입니다.\n한편 $\\triangle BMN = \\dfrac{1}{2} \\times \\sqrt{5} \\times \\sqrt{5} \\times \\sin x = \\dfrac{5}{2}\\sin x$이므로 $\\sin x = \\dfrac{3}{5}$입니다.\n$0^\\circ < x < 90^\\circ$이므로 $\\cos x = \\sqrt{1 - \\left(\\dfrac{3}{5}\\right)^2} = \\dfrac{4}{5}$이고, 따라서 $\\tan x = \\dfrac{\\sin x}{\\cos x} = \\dfrac{3}{4}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 등식으로 sin x를 구한 뒤 탄젠트 값까지 변환해 구하는 문항이다.",
    "primaryMethod": "여집합 넓이로 $\\triangle BMN$의 넓이를 구해 $\\sin x = \\dfrac{3}{5}$를 찾고 $\\tan x$로 바꾼다.",
    "decisiveStep": "$\\sin x = \\dfrac{3}{5}$에서 직각삼각형 비 $3:4:5$로 $\\tan x = \\dfrac{3}{4}$을 얻는다.",
    "crossConceptKeys": [
      "CC_COMPLEMENT_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q09-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-TRIG_APP"
    ],
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각이등변삼각형과 중점·내분점 삼각형의 넓이",
    "category": "삼각비의 활용",
    "tags": [
      "삼각형의 넓이",
      "둔각삼각형",
      "선분의 비"
    ],
    "content": "삼각형 $ABC$에서 $\\overline{AB} = \\overline{AC} = 12\\text{ cm}$, $\\angle BAC = 120^\\circ$이다. 점 $M$은 $\\overline{BC}$의 중점이고, 점 $D$는 $\\overline{AB}$ 위의 점으로 $\\overline{AD}:\\overline{DB} = 1:2$일 때, $\\triangle ADM$의 넓이는? (5점)",
    "choices": [
      "$18\\sqrt{3}\\text{ cm}^2$",
      "$15\\sqrt{3}\\text{ cm}^2$",
      "$12\\sqrt{3}\\text{ cm}^2$",
      "$9\\sqrt{3}\\text{ cm}^2$",
      "$6\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "⑤",
    "solution": "둔각삼각형 $ABC$의 넓이는 $\\triangle ABC = \\dfrac{1}{2} \\times 12 \\times 12 \\times \\sin(180^\\circ - 120^\\circ) = 72 \\times \\dfrac{\\sqrt{3}}{2} = 36\\sqrt{3}\\text{ cm}^2$입니다.\n점 $M$이 $\\overline{BC}$의 중점이므로 $\\triangle ABM = \\dfrac{1}{2}\\triangle ABC = 18\\sqrt{3}\\text{ cm}^2$입니다.\n점 $D$가 $\\overline{AB}$를 $1:2$로 나누므로 $\\overline{AD}:\\overline{AB} = 1:3$이고, 따라서 $\\triangle ADM = \\dfrac{1}{3}\\triangle ABM = \\dfrac{1}{3} \\times 18\\sqrt{3} = 6\\sqrt{3}\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림 없이 둔각삼각형 넓이 공식과 중점·내분점 넓이 비를 연속 적용하는 복합 문항이다.",
    "primaryMethod": "둔각삼각형 넓이 공식으로 $\\triangle ABC$를 구하고 밑변의 비 $\\dfrac{1}{2}$, $\\dfrac{1}{3}$을 차례로 곱한다.",
    "decisiveStep": "$\\triangle ABM = 18\\sqrt{3}$에서 $\\overline{AD}:\\overline{AB}=1:3$을 적용한다.",
    "crossConceptKeys": [
      "CC_AREA_RATIO_MEDIAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-TRIG_APP"
    ],
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "기구의 높이가 주어졌을 때 두 관측 지점 사이 거리",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비의 활용",
      "특수각"
    ],
    "content": "그림과 같이 지면 위의 두 지점 $A, B$ 사이의 상공에 떠 있는 기구까지의 높이가 $60\\text{ m}$이다. 두 지점 $A, B$에서 기구를 올려다본 각의 크기가 각각 $45^\\circ$, $60^\\circ$일 때, 두 지점 $A, B$ 사이의 거리는? (5점)",
    "choices": [
      "$20(3-\\sqrt{3})\\text{ m}$",
      "$60(\\sqrt{3}-1)\\text{ m}$",
      "$60\\text{ m}$",
      "$80\\text{ m}$",
      "$20(3+\\sqrt{3})\\text{ m}$"
    ],
    "answer": "⑤",
    "solution": "기구에서 지면에 내린 수선의 발을 $H$라 하면 $\\overline{PH} = 60\\text{ m}$이고, 점 $H$는 선분 $AB$ 위에 있습니다.\n직각삼각형 $PAH$에서 $\\overline{AH} = \\dfrac{60}{\\tan 45^\\circ} = 60\\text{ m}$, 직각삼각형 $PBH$에서 $\\overline{BH} = \\dfrac{60}{\\tan 60^\\circ} = \\dfrac{60}{\\sqrt{3}} = 20\\sqrt{3}\\text{ m}$입니다.\n따라서 두 지점 $A, B$ 사이의 거리는 $\\overline{AB} = \\overline{AH} + \\overline{BH} = 60 + 20\\sqrt{3} = 20(3+\\sqrt{3})\\text{ m}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지점 사이에 기구가 있을 때 높이로부터 두 밑변의 합을 역산하는 문항이다.",
    "primaryMethod": "$\\overline{AH}$와 $\\overline{BH}$를 탄젠트로 각각 구해 더한다.",
    "decisiveStep": "$60 + 20\\sqrt{3} = 20(3+\\sqrt{3})$으로 묶는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q11-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-TRIG_APP"
    ],
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "중심각·호·현의 비례 관계 참·거짓 판별",
    "category": "원의 성질",
    "tags": [
      "중심각",
      "호",
      "현"
    ],
    "content": "그림과 같은 원 $O$에서 $\\angle AOB = \\angle BOC$이고 $\\angle DOE = 2\\angle AOB$일 때, 다음 중 옳은 것은? (단, 점 $A, B, C$는 원 위에 이 순서대로 있다.) (3점)",
    "choices": [
      "$\\overline{DE} = 2\\overline{AB}$",
      "$\\overset{\\frown}{DE} = \\overset{\\frown}{AB}$",
      "$\\triangle ODE = 2\\triangle OAB$",
      "$\\overset{\\frown}{AC} = \\overset{\\frown}{DE}$",
      "$\\overline{AC} = \\overline{AB} + \\overline{BC}$"
    ],
    "answer": "④",
    "solution": "한 원에서 호의 길이는 중심각의 크기에 정비례하지만 현의 길이와 삼각형의 넓이는 중심각의 크기에 정비례하지 않습니다.\n$\\angle AOC = \\angle AOB + \\angle BOC = 2\\angle AOB = \\angle DOE$이므로 $\\overset{\\frown}{AC} = \\overset{\\frown}{DE}$는 항상 성립합니다.\n반면 $\\overline{DE} = \\overline{AC} < \\overline{AB} + \\overline{BC} = 2\\overline{AB}$이고 $\\triangle ODE$의 넓이 역시 $2\\triangle OAB$와 같지 않으므로 옳은 것은 $\\overset{\\frown}{AC} = \\overset{\\frown}{DE}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각이 2배일 때 호의 길이만 정비례하고 현과 넓이는 정비례하지 않음을 판별하는 문항이다.",
    "primaryMethod": "$\\angle AOC = \\angle DOE$이므로 호의 길이가 같음을 확인한다.",
    "decisiveStep": "현의 길이와 삼각형 넓이 선지를 소거하고 호의 등식을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q12-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-07",
      "M3-07-CHORD"
    ],
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "지름과 같은 길이의 두 호에서 원주각 계산",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "지름",
      "호의 길이"
    ],
    "content": "그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\overset{\\frown}{AC} = \\overset{\\frown}{CD}$이다. 점 $A, C, D, B$가 반원 위에 이 순서대로 있고 $\\angle DAB = 34^\\circ$일 때, $\\angle ABC$의 크기는? (4점)",
    "choices": [
      "$68^\\circ$",
      "$62^\\circ$",
      "$56^\\circ$",
      "$34^\\circ$",
      "$28^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\angle DAB = 34^\\circ$는 호 $BD$에 대한 원주각이므로 호 $BD$에 대한 중심각은 $2 \\times 34^\\circ = 68^\\circ$입니다.\n$\\overline{AB}$가 원 $O$의 지름이므로 반원 $AB$에 대한 중심각은 $180^\\circ$이고, 호 $AC$와 호 $CD$에 대한 중심각의 합은 $180^\\circ - 68^\\circ = 112^\\circ$입니다.\n$\\overset{\\frown}{AC} = \\overset{\\frown}{CD}$이므로 호 $AC$에 대한 중심각은 $\\dfrac{112^\\circ}{2} = 56^\\circ$이고, 따라서 $\\angle ABC = \\dfrac{1}{2} \\times 56^\\circ = 28^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원의 중심각 180도에서 원주각과 호의 길이 같음 조건을 연결해 각을 구하는 문항이다.",
    "primaryMethod": "$\\angle DAB$로 $\\overset{\\frown}{BD}$의 중심각을 구한 뒤 반원에서 빼고 $2$로 나눈다.",
    "decisiveStep": "호 $AC$의 중심각 $56^\\circ$의 절반으로 $\\angle ABC = 28^\\circ$를 구한다.",
    "crossConceptKeys": [
      "CC_SEMICIRCLE_180"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q13-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-INSCRIBED"
    ],
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 모양 접시 넓이가 주어졌을 때 현의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "현의 수직이등분선",
      "피타고라스 정리"
    ],
    "content": "그림은 넓이가 $100\\pi\\text{ cm}^2$인 원 모양 접시의 일부분이다. $\\overline{AB} \\perp \\overline{CM}$이고 $\\overline{AM} = \\overline{BM}$, $\\overline{CM} = 2\\text{ cm}$일 때, $\\overline{AB}$의 길이는? (4점)",
    "choices": [
      "$12\\text{ cm}$",
      "$10\\text{ cm}$",
      "$8\\text{ cm}$",
      "$6\\text{ cm}$",
      "$4\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "원래 원의 반지름의 길이를 $r\\text{ cm}$라 하면 $\\pi r^2 = 100\\pi$이므로 $r = 10\\text{ cm}$입니다.\n원의 중심을 $O$라 하면 $\\overline{AB} \\perp \\overline{CM}$이고 $\\overline{AM} = \\overline{BM}$이므로 선분 $CM$의 연장선은 중심 $O$를 지납니다.\n따라서 $\\overline{OM} = 10 - 2 = 8\\text{ cm}$이고 직각삼각형 $OAM$에서 $\\overline{AM} = \\sqrt{10^2 - 8^2} = \\sqrt{36} = 6\\text{ cm}$이므로 $\\overline{AB} = 2\\overline{AM} = 12\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이로부터 반지름을 먼저 찾고 현의 수직이등분선과 피타고라스 정리로 현의 길이를 구하는 문항이다.",
    "primaryMethod": "$\\pi r^2 = 100\\pi$에서 $r=10$을 얻고 $\\overline{OM}=8$을 이용해 $\\overline{AM}$을 구한다.",
    "decisiveStep": "$\\overline{AB} = 2\\overline{AM} = 12$를 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_CHORD"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q14-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-07",
      "M3-07-CHORD"
    ],
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "지름의 원주각과 호의 길이로 원둘레 구하기",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "호의 길이"
    ],
    "content": "그림과 같이 $\\overline{AB}$는 원 $O$의 지름이고 점 $P, C$는 지름 $AB$를 기준으로 서로 반대쪽 호 위에 있다. $\\angle BPC = 36^\\circ$, $\\overset{\\frown}{AC} = 9\\pi\\text{ cm}$일 때, 원 $O$의 둘레의 길이는? (3점)",
    "choices": [
      "$24\\pi\\text{ cm}$",
      "$27\\pi\\text{ cm}$",
      "$30\\pi\\text{ cm}$",
      "$36\\pi\\text{ cm}$",
      "$45\\pi\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "$\\angle BPC = 36^\\circ$는 호 $BC$에 대한 원주각이므로 호 $BC$에 대한 중심각은 $\\angle BOC = 2 \\times 36^\\circ = 72^\\circ$입니다.\n$\\overline{AB}$가 원 $O$의 지름이므로 호 $AC$에 대한 중심각은 $\\angle AOC = 180^\\circ - 72^\\circ = 108^\\circ$입니다.\n호의 길이는 중심각의 크기에 정비례하므로 원 $O$의 둘레의 길이를 $l$이라 하면 $108^\\circ : 360^\\circ = 9\\pi : l$, 즉 $\\dfrac{3}{10} = \\dfrac{9\\pi}{l}$에서 $l = 30\\pi\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각으로 나머지 호의 중심각을 구해 원 전체 둘레를 비례식으로 구하는 문항이다.",
    "primaryMethod": "$\\angle BOC = 72^\\circ$에서 $\\angle AOC = 108^\\circ$를 구해 둘레와 비례식을 세운다.",
    "decisiveStep": "$108:360 = 9\\pi : l$을 풀어 $l = 30\\pi$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q15-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-INSCRIBED"
    ],
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 밖의 한 점에서 그은 접선과 삼각형 둘레 역산",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "삼각형 둘레"
    ],
    "content": "그림에서 $\\overline{PA}, \\overline{PB}, \\overline{CD}$는 원 $O$의 접선이고 세 점 $A, B, E$는 원 $O$의 접점이다. 점 $C,D$는 각각 선분 $PA,PB$ 위에 있고 점 $E$는 선분 $CD$ 위에 있다. $\\overline{PA} = 14\\text{ cm}$, $\\overline{PC} = 9\\text{ cm}$, $\\overline{CD} = 8\\text{ cm}$일 때, $\\overline{PD}$의 길이는? (4점)",
    "choices": [
      "$9\\text{ cm}$",
      "$10\\text{ cm}$",
      "$11\\text{ cm}$",
      "$12\\text{ cm}$",
      "$13\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{CA} = \\overline{CE}$, $\\overline{DB} = \\overline{DE}$, $\\overline{PA} = \\overline{PB} = 14\\text{ cm}$입니다.\n따라서 $\\triangle PCD$의 둘레의 길이는\n$\\overline{PC} + \\overline{CD} + \\overline{PD} = (\\overline{PC} + \\overline{CE}) + (\\overline{DE} + \\overline{PD}) = \\overline{PA} + \\overline{PB} = 28\\text{ cm}$입니다.\n$\\overline{PC} = 9\\text{ cm}$, $\\overline{CD} = 8\\text{ cm}$이므로 $\\overline{PD} = 28 - 9 - 8 = 11\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이 PA로부터 삼각형 PCD 둘레를 구해 한 변 PD를 역산하는 문항이다.",
    "primaryMethod": "$\\triangle PCD$의 둘레가 $2\\overline{PA} = 28$임을 이용해 $\\overline{PD}$를 구한다.",
    "decisiveStep": "$28 - 9 - 8 = 11$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q16-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-07",
      "M3-07-TANGENT"
    ],
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원에 내접하는 사각형과 두 연장선 교각",
    "category": "원의 성질",
    "tags": [
      "내접사각형",
      "외각"
    ],
    "content": "그림에서 사각형 $ABCD$가 원에 내접하고, 두 직선 $AB, DC$의 교점을 $P$, 두 직선 $BC, AD$의 교점을 $Q$라 하자. 점들은 각 직선 위에서 $A,B,P$ 순, $D,C,P$ 순, $B,C,Q$ 순, $A,D,Q$ 순으로 놓여 있다. $\\angle APD = 26^\\circ$, $\\angle BAD = 58^\\circ$일 때, $\\angle AQB$의 크기는? (4점)",
    "choices": [
      "$32^\\circ$",
      "$38^\\circ$",
      "$42^\\circ$",
      "$48^\\circ$",
      "$58^\\circ$"
    ],
    "answer": "②",
    "solution": "삼각형 $PAD$에서 $\\angle BAD = 58^\\circ$, $\\angle APD = 26^\\circ$이므로 $\\angle ADC = 180^\\circ - (58^\\circ + 26^\\circ) = 96^\\circ$입니다.\n사각형 $ABCD$가 원에 내접하므로 대각의 합이 $180^\\circ$가 되어 $\\angle ABC = 180^\\circ - 96^\\circ = 84^\\circ$입니다.\n삼각형 $QAB$에서 $\\angle QAB = 58^\\circ$, $\\angle QBA = 84^\\circ$이므로 $\\angle AQB = 180^\\circ - (58^\\circ + 84^\\circ) = 38^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 성질과 두 삼각형의 내각 합을 결합해 반대쪽 교각을 구하는 문항이다.",
    "primaryMethod": "$\\triangle PAD$에서 $\\angle ADC=96^\\circ$를 구하고 대각 성질로 $\\angle ABC=84^\\circ$를 찾는다.",
    "decisiveStep": "$\\triangle QAB$에서 $180^\\circ - (58^\\circ + 84^\\circ) = 38^\\circ$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q17-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-CYCLIC"
    ],
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원에 외접하는 직각사다리꼴과 색칠한 부분의 넓이",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "피타고라스 정리",
      "사다리꼴 넓이"
    ],
    "content": "그림과 같이 지름이 $\\overline{AB}$인 반원의 호 $AB$ 위의 한 점 $T$를 지나는 접선이 지름의 양 끝점 $A, B$에서 그은 접선과 만나는 점을 각각 $D, C$라 하자. $\\overline{AD} = 4\\text{ cm}$, $\\overline{BC} = 9\\text{ cm}$일 때, 사다리꼴 $ABCD$에서 반원을 제외한 부분의 넓이는? (5점)",
    "choices": [
      "$(72 - 18\\pi)\\text{ cm}^2$",
      "$(75 - 18\\pi)\\text{ cm}^2$",
      "$(78 - 18\\pi)\\text{ cm}^2$",
      "$(78 - 9\\pi)\\text{ cm}^2$",
      "$(78 - 6\\pi)\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "점 $D, C$에서 반원에 그은 두 접선의 길이는 각각 같으므로 $\\overline{DT} = \\overline{AD} = 4\\text{ cm}$, $\\overline{CT} = \\overline{BC} = 9\\text{ cm}$이고 $\\overline{CD} = 4 + 9 = 13\\text{ cm}$입니다.\n점 $D$에서 $\\overline{BC}$에 내린 수선의 발을 $H$라 하면 $\\overline{CH} = 9 - 4 = 5\\text{ cm}$이므로 직각삼각형 $DHC$에서 $\\overline{DH} = \\sqrt{13^2 - 5^2} = 12\\text{ cm}$입니다.\n따라서 지름 $\\overline{AB} = 12\\text{ cm}$(반지름 $6\\text{ cm}$)이므로\n(사다리꼴 $ABCD$의 넓이) $= \\dfrac{1}{2} \\times (4 + 9) \\times 12 = 78\\text{ cm}^2$, (반원의 넓이) $= \\dfrac{1}{2} \\times \\pi \\times 6^2 = 18\\pi\\text{ cm}^2$입니다.\n구하는 색칠한 부분의 넓이는 $(78 - 18\\pi)\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이 합으로 빗변을 구하고 수선을 내려 반원의 지름을 찾은 뒤 넓이 차를 구하는 문항이다.",
    "primaryMethod": "$\\overline{CD} = 13$과 $\\overline{CH} = 5$로 지름 $\\overline{AB} = 12$를 구한다.",
    "decisiveStep": "사다리꼴 넓이 $78$에서 반원 넓이 $18\\pi$를 뺀다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_TRAPEZOID"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q18-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-07",
      "M3-07-TANGENT"
    ],
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원 내부 두 현의 교각과 호의 길이 역산",
    "category": "원의 성질",
    "tags": [
      "두 현의 교각",
      "호의 길이"
    ],
    "content": "그림과 같이 반지름의 길이가 $9\\text{ cm}$인 원에서 두 현 $\\overline{AB}, \\overline{CD}$가 점 $P$에서 만나고 $\\angle APC = 40^\\circ$, $\\overset{\\frown}{AC} = \\dfrac{5}{3}\\pi\\text{ cm}$일 때, $\\overset{\\frown}{BD}$의 길이는? (4점)",
    "choices": [
      "$\\dfrac{7}{3}\\pi\\text{ cm}$",
      "$2\\pi\\text{ cm}$",
      "$\\dfrac{5}{3}\\pi\\text{ cm}$",
      "$\\dfrac{4}{3}\\pi\\text{ cm}$",
      "$1\\pi\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "원의 반지름의 길이가 $9\\text{ cm}$이므로 원둘레의 길이는 $2\\pi \\times 9 = 18\\pi\\text{ cm}$입니다.\n원 내부에서 두 현이 이루는 각 $\\angle APC = 40^\\circ$는 호 $AC$와 호 $BD$에 대한 원주각의 합과 같으므로 두 호에 대한 중심각의 합은 $2 \\times 40^\\circ = 80^\\circ$입니다.\n따라서 $\\overset{\\frown}{AC} + \\overset{\\frown}{BD} = 18\\pi \\times \\dfrac{80^\\circ}{360^\\circ} = 4\\pi\\text{ cm}$이고, $\\overset{\\frown}{AC} = \\dfrac{5}{3}\\pi\\text{ cm}$이므로 $\\overset{\\frown}{BD} = 4\\pi - \\dfrac{5}{3}\\pi = \\dfrac{7}{3}\\pi\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 내부 두 현의 교각으로부터 두 호의 합을 역산해 나머지 호의 길이를 구하는 문항이다.",
    "primaryMethod": "교각 $40^\\circ$에서 두 호의 중심각 합 $80^\\circ$를 구해 전체 호의 합 $4\\pi$를 구한다.",
    "decisiveStep": "$4\\pi - \\dfrac{5}{3}\\pi = \\dfrac{7}{3}\\pi$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q19-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-CHORD_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원과 비례(두 현의 길이 합과 곱으로 선분 구하기)",
    "category": "원의 성질",
    "tags": [
      "원과 비례",
      "이차방정식"
    ],
    "content": "그림과 같이 두 현 $\\overline{AB}, \\overline{CD}$는 원 내부의 점 $P$에서 만난다. $\\overline{AP} = 4\\text{ cm}$, $\\overline{BP} = 12\\text{ cm}$, $\\overline{CD} = 14\\text{ cm}$이고 $\\overline{CP} < \\overline{DP}$일 때, $\\overline{DP}$의 길이는? (4점)",
    "choices": [
      "$8\\text{ cm}$",
      "$9\\text{ cm}$",
      "$10\\text{ cm}$",
      "$11\\text{ cm}$",
      "$12\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "원 내부에서 두 현이 점 $P$에서 만나므로 $\\overline{AP} \\times \\overline{BP} = \\overline{CP} \\times \\overline{DP}$가 성립합니다.\n$\\overline{DP} = x\\text{ cm}$라 하면 $\\overline{CP} = (14 - x)\\text{ cm}$이므로 $x(14 - x) = 4 \\times 12 = 48$입니다.\n정리하면 $x^2 - 14x + 48 = 0$, $(x - 6)(x - 8) = 0$이므로 $x = 6$ 또는 $x = 8$입니다.\n$\\overline{CP} < \\overline{DP}$이므로 $\\overline{DP} = 8\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비례식 대신 현의 전체 길이를 주어 이차방정식을 세워 풀게 한 방멱 정리 문항이다.",
    "primaryMethod": "$\\overline{DP}=x$로 두고 이차방정식 $x(14-x)=48$을 푼다.",
    "decisiveStep": "두 해 $6, 8$ 중 $\\overline{CP} < \\overline{DP}$ 조건으로 $8$을 선택한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q20-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-POWER"
    ],
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "정사각뿔 단면 이등변삼각형의 삼각비",
    "category": "삼각비",
    "tags": [
      "정사각뿔",
      "삼각비",
      "피타고라스 정리"
    ],
    "content": "[서술형 1] 그림과 같이 모든 모서리의 길이가 $8\\text{ cm}$인 정사각뿔 $V\\text{-}ABCD$에서 점 $M, N$은 각각 모서리 $AB, CD$의 중점이고 $\\angle VMN = x$라 할 때, $\\sin^2 x + \\tan x$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$\\dfrac{2}{3} + \\sqrt{2}$",
    "solution": "정사각뿔의 모든 모서리의 길이가 $8\\text{ cm}$이므로 옆면 $\\triangle VAB$와 $\\triangle VCD$는 한 변의 길이가 $8\\text{ cm}$인 정삼각형입니다.\n점 $M, N$이 각각 $\\overline{AB}, \\overline{CD}$의 중점이므로 $\\overline{VM} = \\overline{VN} = \\dfrac{\\sqrt{3}}{2} \\times 8 = 4\\sqrt{3}\\text{ cm}$이고, $\\overline{MN} = \\overline{BC} = 8\\text{ cm}$입니다.\n꼭짓점 $V$에서 $\\overline{MN}$에 내린 수선의 발을 $H$라 하면 $\\triangle VMN$은 $\\overline{VM} = \\overline{VN}$인 이등변삼각형이므로 $\\overline{MH} = \\dfrac{1}{2}\\overline{MN} = 4\\text{ cm}$입니다.\n직각삼각형 $VMH$에서 피타고라스 정리에 의해 $\\overline{VH} = \\sqrt{(4\\sqrt{3})^2 - 4^2} = \\sqrt{48 - 16} = \\sqrt{32} = 4\\sqrt{2}\\text{ cm}$입니다.\n따라서 $\\sin x = \\dfrac{\\overline{VH}}{\\overline{VM}} = \\dfrac{4\\sqrt{2}}{4\\sqrt{3}} = \\dfrac{\\sqrt{6}}{3}$, $\\tan x = \\dfrac{\\overline{VH}}{\\overline{MH}} = \\dfrac{4\\sqrt{2}}{4} = \\sqrt{2}$이므로\n$\\sin^2 x + \\tan x = \\left(\\dfrac{\\sqrt{6}}{3}\\right)^2 + \\sqrt{2} = \\dfrac{2}{3} + \\sqrt{2}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각뿔의 단면 이등변삼각형을 구성해 높이와 삼각비의 제곱·합을 구하는 서술형 심화 문항이다.",
    "primaryMethod": "$\\overline{VM}=4\\sqrt{3}$, $\\overline{MH}=4$로 높이 $\\overline{VH}=4\\sqrt{2}$를 구해 $\\sin x$, $\\tan x$를 계산한다.",
    "decisiveStep": "$\\sin^2 x + \\tan x = \\dfrac{2}{3} + \\sqrt{2}$를 정리한다.",
    "crossConceptKeys": [
      "CC_EQUILATERAL_HEIGHT"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q21-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
    ],
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "이등변삼각형 외접원과 닮음·방멱 정리 연계",
    "category": "원의 성질",
    "tags": [
      "원과 비례",
      "삼각형 닮음",
      "원주각"
    ],
    "content": "[서술형 2] 그림의 원 $O$는 $\\overline{AB} = \\overline{AC} = 6$, $\\overline{BC} = 8$인 이등변삼각형 $ABC$의 외접원이고, 원 위의 점 $P$에 대하여 $\\overline{AP}$의 연장선과 $\\overline{BC}$의 연장선의 교점을 $Q$라 하자. 각 직선 위에서 점들은 $A,P,Q$ 순, $B,C,Q$ 순으로 놓여 있다. $\\overline{AP}:\\overline{PQ} = 2:1$일 때, $\\overline{CQ}$의 길이를 구하시오. [6점]",
    "choices": [],
    "answer": "$-4+\\sqrt{34}$",
    "solution": "$\\overline{AP}:\\overline{PQ} = 2:1$이므로 $\\overline{PQ} = k$ ($k > 0$)라 두면 $\\overline{AP} = 2k$, $\\overline{AQ} = 3k$입니다.\n$\\overline{AB} = \\overline{AC}$이므로 $\\angle ABC = \\angle ACB$이고, 호 $AB$에 대한 원주각이 같으므로 $\\angle APB = \\angle ACB = \\angle ABC$입니다.\n따라서 $\\triangle ABP$와 $\\triangle AQB$에서 $\\angle BAP = \\angle QAB$ (공통)이고 $\\angle APB = \\angle ABQ$이므로 $\\triangle ABP \\sim \\triangle AQB$ ($AA$ 닮음)입니다.\n닮음비에 의해 $\\overline{AB}^2 = \\overline{AP} \\times \\overline{AQ}$이므로 $6^2 = 2k \\times 3k = 6k^2$에서 $k^2 = 6$, 즉 $k = \\sqrt{6}$입니다.\n점 $Q$에서 원 $O$에 그은 두 할선에 대해 $\\overline{QC} \\times \\overline{QB} = \\overline{QP} \\times \\overline{QA}$가 성립하므로 $\\overline{CQ} = y$ ($y > 0$)라 두면\n$y(y + 8) = \\sqrt{6} \\times 3\\sqrt{6} = 18$, 즉 $y^2 + 8y - 18 = 0$입니다.\n근의 공식에 의해 $y = -4 \\pm \\sqrt{16 + 18} = -4 \\pm \\sqrt{34}$이고 $y > 0$이므로 $\\overline{CQ} = -4 + \\sqrt{34}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각으로 삼각형의 AA 닮음을 찾고 두 할선의 방멱 정리를 연속 적용해 선분 길이를 구하는 고난도 서술형 문항이다.",
    "primaryMethod": "$\\triangle ABP \\sim \\triangle AQB$로 $k=\\sqrt{6}$을 구한 뒤 $\\overline{QC}\\cdot\\overline{QB} = \\overline{QP}\\cdot\\overline{QA}$를 푼다.",
    "decisiveStep": "이차방정식 $y^2+8y-18=0$의 양수 근 $-4+\\sqrt{34}$를 구한다.",
    "crossConceptKeys": [
      "CC_AA_SIMILARITY",
      "CC_QUADRATIC_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q22-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-POWER"
    ],
    "rpmPrimaryRecordId": "M3-RPM-074",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직사각형 세 변에 내접하는 원과 접선 삼각형의 넓이",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "피타고라스 정리"
    ],
    "content": "[서술형 3] 그림과 같이 $\\overline{AB} = 12\\text{ cm}$, $\\overline{BC} = 15\\text{ cm}$인 직사각형 $ABCD$의 세 변 $AB, BC, AD$에 접하는 원 $O$가 있다. 꼭짓점 $C$에서 원 $O$에 그은 접선 중 직선 $BC$가 아닌 접선이 변 $AD$와 만나는 점을 $M$이라 할 때, $\\triangle CDM$의 넓이를 구하시오. (단, 점 $M$은 변 $AD$ 위의 점이다.) [7점]",
    "choices": [],
    "answer": "$30\\text{ cm}^2$",
    "solution": "원 $O$가 직사각형의 세 변 $AB, BC, AD$에 접하므로 원 $O$의 반지름의 길이는 $\\dfrac{1}{2}\\overline{AB} = 6\\text{ cm}$입니다.\n변 $AD, BC$ 위의 접점을 각각 $E, F$라 하고 $\\overline{CM}$과 원 $O$의 접점을 $G$라 하면 $\\overline{AE} = \\overline{BF} = 6\\text{ cm}$입니다.\n따라서 $\\overline{CF} = 15 - 6 = 9\\text{ cm}$이므로 접선의 길이에 의해 $\\overline{CG} = \\overline{CF} = 9\\text{ cm}$입니다.\n$\\overline{MD} = x\\text{ cm}$라 두면 $\\overline{AM} = 15 - x\\text{ cm}$, $\\overline{ME} = (15 - x) - 6 = 9 - x\\text{ cm}$이고 $\\overline{MG} = \\overline{ME} = 9 - x\\text{ cm}$이므로 $\\overline{CM} = 9 + (9 - x) = 18 - x\\text{ cm}$입니다.\n직각삼각형 $CDM$에서 $\\overline{CD} = 12\\text{ cm}$이므로 피타고라스 정리에 의해\n$(18 - x)^2 = x^2 + 12^2$, $324 - 36x + x^2 = x^2 + 144$, $36x = 180$에서 $x = 5\\text{ cm}$입니다.\n따라서 $\\triangle CDM$의 넓이는 $\\dfrac{1}{2} \\times 5 \\times 12 = 30\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형의 세 변에 접하는 원의 반지름과 접선 길이 성질로 직각삼각형의 변을 구하는 서술형 문항이다.",
    "primaryMethod": "반지름 $6$으로 접점까지의 거리를 잡은 뒤 $\\overline{MD}=x$로 두고 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{MD}=5$를 구해 $\\triangle CDM = \\dfrac{1}{2}\\times 5\\times 12 = 30$을 얻는다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/19_왕운중_2학기_기말_중3_유사2/q23-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-07",
      "M3-07-TANGENT"
    ],
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
