window.examTitle = "17_팔마중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2017 팔마중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "17_팔마중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/17_팔마중_2학기_기말_중3_수학.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    5,
    1,
    2,
    5,
    4,
    2,
    4,
    4,
    1,
    3,
    5,
    3,
    4,
    3,
    1,
    5,
    1,
    2,
    2,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "직각삼각형에서 항상 성립하지 않는 삼각비 관계 판별",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "여각"
    ],
    "content": "그림과 같이 $\\angle C = 90^\\circ$인 직각삼각형 $ABC$에 대하여 다음 중 항상 옳은 것이 아닌 것은? (4점)",
    "choices": [
      "$\\sin A = \\cos B$",
      "$\\cos A = \\sin B$",
      "$\\tan A \\times \\tan B = 1$",
      "$\\dfrac{\\sin A}{\\cos A} = \\tan A$",
      "$\\sin A = \\cos A$"
    ],
    "answer": "⑤",
    "solution": "$\\angle C = 90^\\circ$인 직각삼각형 $ABC$에서 $\\angle A + \\angle B = 90^\\circ$이므로 $\\sin A = \\cos B$, $\\cos A = \\sin B$, $\\tan A \\times \\tan B = \\dfrac{a}{b} \\times \\dfrac{b}{a} = 1$, $\\dfrac{\\sin A}{\\cos A} = \\tan A$는 항상 성립합니다.\n반면 $\\sin A = \\cos A$는 $\\angle A = 45^\\circ$일 때만 성립하므로 항상 옳은 것은 아닙니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형 두 예각의 삼각비 항등식 중 특수한 경우에만 성립하는 식을 가려내는 문항이다.",
    "primaryMethod": "일반 직각삼각형의 변 $a, b, c$로 각 등식이 항상 성립하는지 확인한다.",
    "decisiveStep": "$\\sin A = \\cos A$는 $a = b$일 때만 성립함을 확인한다.",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "삼각비 사이의 관계를 이용한 식의 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 관계"
    ],
    "content": "$\\cos A = \\dfrac{\\sqrt{5}}{3}$일 때, $\\dfrac{\\sin A}{\\tan A}$의 값은? (단, $0^\\circ < A < 90^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{5}}{3}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$1$",
      "$\\dfrac{3\\sqrt{5}}{5}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "①",
    "solution": "예각 $A$에 대하여 $\\tan A = \\dfrac{\\sin A}{\\cos A}$이므로 $\\dfrac{\\sin A}{\\tan A} = \\cos A = \\dfrac{\\sqrt{5}}{3}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비의 관계식 tan A = sin A / cos A를 변형해 바로 값을 구하는 문항이다.",
    "primaryMethod": "$\\tan A = \\dfrac{\\sin A}{\\cos A}$를 대입해 식을 간단히 한다.",
    "decisiveStep": "$\\dfrac{\\sin A}{\\tan A} = \\cos A$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "conceptClusterKey": "특수각 삼각비 등식 참·거짓 판별",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비"
    ],
    "content": "다음 중 옳은 것은? (4점)",
    "choices": [
      "$\\sin 0^\\circ + \\cos 0^\\circ = 0$",
      "$(\\sin 90^\\circ + \\cos 45^\\circ)(\\cos 0^\\circ - \\sin 45^\\circ) = \\dfrac{1}{2}$",
      "$\\tan 45^\\circ \\times \\sin 30^\\circ = \\dfrac{1}{4}$",
      "$\\cos 60^\\circ - \\sin 30^\\circ = 1$",
      "$\\tan 60^\\circ \\div \\tan 30^\\circ = 1$"
    ],
    "answer": "②",
    "solution": "$\\sin 90^\\circ = 1$, $\\cos 0^\\circ = 1$, $\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$이므로\n$(\\sin 90^\\circ + \\cos 45^\\circ)(\\cos 0^\\circ - \\sin 45^\\circ) = \\left(1 + \\dfrac{\\sqrt{2}}{2}\\right)\\left(1 - \\dfrac{\\sqrt{2}}{2}\\right) = 1 - \\dfrac{1}{2} = \\dfrac{1}{2}$ (참)입니다.\n나머지는 각각 $1, \\dfrac{1}{2}, 0, 3$이므로 옳지 않습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0도와 90도를 포함한 특수각 식의 참·거짓을 판별하는 문항이다.",
    "primaryMethod": "각 선지에 특수각의 값을 대입해 좌변과 우변을 비교한다.",
    "decisiveStep": "합차 공식 $\\left(1+\\dfrac{\\sqrt{2}}{2}\\right)\\left(1-\\dfrac{\\sqrt{2}}{2}\\right) = \\dfrac{1}{2}$을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-SPECIAL"
    ],
    "rpmPrimaryRecordId": "M3-RPM-057",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "내접원 반지름이 주어진 직각삼각형의 변 역산",
    "category": "삼각비",
    "tags": [
      "특수각",
      "내접원 반지름"
    ],
    "content": "그림과 같이 $\\angle C = 90^\\circ$인 직각삼각형 $ABC$에서 $\\angle B = 60^\\circ$이고 $I$는 $\\triangle ABC$의 내심이다. 내접원의 반지름의 길이가 $2(\\sqrt{3} - 1)\\text{ cm}$일 때, $\\overline{BC}$의 길이는? (4점)",
    "choices": [
      "$2\\text{ cm}$",
      "$2.5\\text{ cm}$",
      "$3\\text{ cm}$",
      "$2\\sqrt{3}\\text{ cm}$",
      "$4\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{BC} = a\\text{ cm}$라 하면 $\\angle B = 60^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AC} = \\sqrt{3}a\\text{ cm}$, $\\overline{AB} = 2a\\text{ cm}$입니다.\n직각삼각형의 내접원의 반지름의 길이는 $r = \\dfrac{\\overline{BC} + \\overline{AC} - \\overline{AB}}{2} = \\dfrac{a + \\sqrt{3}a - 2a}{2} = \\dfrac{\\sqrt{3} - 1}{2}a\\text{ cm}$입니다.\n따라서 $\\dfrac{\\sqrt{3} - 1}{2}a = 2(\\sqrt{3} - 1)$이므로 $a = 4\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접원 반지름으로부터 60도 특수각 직각삼각형의 한 변을 역산하는 심화 문항이다.",
    "primaryMethod": "$\\overline{BC}=a$로 두어 세 변을 $a, \\sqrt{3}a, 2a$로 나타내고 내접원 반지름 공식을 적용한다.",
    "decisiveStep": "$\\dfrac{\\sqrt{3}-1}{2}a = 2(\\sqrt{3}-1)$에서 $a=4$를 구한다.",
    "crossConceptKeys": [
      "CC_INRADIUS_RIGHT_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q04-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-SPECIAL"
    ],
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "비탈길 거리와 시간으로 속력 역산",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비의 활용",
      "속력"
    ],
    "content": "그림과 같이 수평면과 $32^\\circ$만큼 기울어진 비탈길의 $C$ 지점에서 지면까지의 높이가 $10.6\\text{ m}$이다. $A$ 지점에서 출발하여 $\\overline{AC}$를 따라 일정한 속력으로 걸어 $10$초 만에 $C$ 지점에 도착했을 때, 걸은 속력은 대략 초속 몇 $\\text{m}$인가? (단, $\\sin 32^\\circ \\approx 0.53$, $\\cos 32^\\circ \\approx 0.85$로 계산한다.) (4점)",
    "choices": [
      "초속 $1.2\\text{ m}$",
      "초속 $1.5\\text{ m}$",
      "초속 $1.8\\text{ m}$",
      "초속 $2\\text{ m}$",
      "초속 $2.5\\text{ m}$"
    ],
    "answer": "④",
    "solution": "직각삼각형에서 빗변의 길이 $\\overline{AC}$는 $\\overline{AC} = \\dfrac{10.6}{\\sin 32^\\circ} \\approx \\dfrac{10.6}{0.53} = 20\\text{ m}$입니다.\n$10$초 동안 $20\\text{ m}$를 이동했으므로 속력은 $\\dfrac{20}{10} = 2\\text{ m/s}$, 즉 초속 $2\\text{ m}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비로 비탈길 길이를 구한 뒤 시간으로 나누어 속력을 역산하는 문항이다.",
    "primaryMethod": "$\\overline{AC} = \\dfrac{11}{0.55} = 20$을 구하고 $10$초로 나눈다.",
    "decisiveStep": "속력 $= \\dfrac{20}{10} = 2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q05-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-TRIG_APP"
    ],
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "conceptClusterKey": "넓이가 주어진 이등변삼각형의 등변 길이 역산",
    "category": "삼각비의 활용",
    "tags": [
      "삼각형의 넓이",
      "이등변삼각형"
    ],
    "content": "그림과 같이 $\\overline{AB} = \\overline{AC}$인 이등변삼각형 $ABC$에 대하여 $\\angle B = 75^\\circ$이고 $\\triangle ABC$의 넓이가 $25\\text{ cm}^2$일 때, $\\overline{AB}$의 길이는? (4점)",
    "choices": [
      "$5\\text{ cm}$",
      "$10\\text{ cm}$",
      "$12\\text{ cm}$",
      "$10\\sqrt{2}\\text{ cm}$",
      "$15\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{AB} = \\overline{AC}$이므로 $\\angle C = \\angle B = 75^\\circ$이고, 꼭지각 $\\angle A = 180^\\circ - 2 \\times 75^\\circ = 30^\\circ$입니다.\n$\\overline{AB} = x\\text{ cm}$라 두면 $\\triangle ABC = \\dfrac{1}{2} \\times x \\times x \\times \\sin 30^\\circ = \\dfrac{1}{4}x^2 = 25$입니다.\n따라서 $x^2 = 100$이고 $x > 0$이므로 $\\overline{AB} = 10\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑각에서 꼭지각 30도를 찾은 뒤 넓이 공식으로 등변의 길이를 역산하는 문항이다.",
    "primaryMethod": "$\\angle A = 30^\\circ$를 구해 $\\dfrac{1}{4}x^2 = 25$를 푼다.",
    "decisiveStep": "$x^2 = 100$에서 $x = 10$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q06-problem.svg",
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
    "conceptClusterKey": "평행사변형의 두 변과 넓이로 둔각 구하기",
    "category": "삼각비의 활용",
    "tags": [
      "평행사변형의 넓이"
    ],
    "content": "그림과 같은 평행사변형 $ABCD$에서 $\\overline{AB} = 8\\text{ cm}$, $\\overline{BC} = 5\\sqrt{2}\\text{ cm}$이고 $\\square ABCD$의 넓이가 $40\\text{ cm}^2$일 때, 둔각 $\\angle A$의 크기는? (4점)",
    "choices": [
      "$105^\\circ$",
      "$120^\\circ$",
      "$130^\\circ$",
      "$135^\\circ$",
      "$150^\\circ$"
    ],
    "answer": "④",
    "solution": "평행사변형 $ABCD$에서 $\\angle A$가 둔각이므로 $\\square ABCD = \\overline{AB} \\times \\overline{BC} \\times \\sin(180^\\circ - \\angle A)$입니다.\n$8 \\times 5\\sqrt{2} \\times \\sin(180^\\circ - \\angle A) = 40$이므로 $\\sin(180^\\circ - \\angle A) = \\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$입니다.\n따라서 $180^\\circ - \\angle A = 45^\\circ$이므로 $\\angle A = 135^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행사변형 넓이 공식에서 사인 값을 역산하고 둔각 조건으로 각을 구하는 문항이다.",
    "primaryMethod": "$40\\sqrt{2}\\sin(180^\\circ - \\angle A) = 40$에서 $\\sin(180^\\circ - \\angle A) = \\dfrac{\\sqrt{2}}{2}$를 얻는다.",
    "decisiveStep": "둔각 조건에 의해 $\\angle A = 135^\\circ$를 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q07-problem.svg",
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "두 대각선이 둔각을 이루는 사각형의 넓이",
    "category": "삼각비의 활용",
    "tags": [
      "사각형의 넓이"
    ],
    "content": "그림과 같은 사각형 $ABCD$에서 $\\overline{AC} = 12\\text{ cm}$, $\\overline{BD} = 10\\text{ cm}$이고 두 대각선이 이루는 둔각의 크기가 $120^\\circ$일 때, $\\square ABCD$의 넓이는? (4점)",
    "choices": [
      "$15\\sqrt{3}\\text{ cm}^2$",
      "$30\\text{ cm}^2$",
      "$20\\sqrt{3}\\text{ cm}^2$",
      "$30\\sqrt{3}\\text{ cm}^2$",
      "$60\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "④",
    "solution": "두 대각선이 이루는 둔각의 크기가 $120^\\circ$이므로 예각의 크기는 $180^\\circ - 120^\\circ = 60^\\circ$입니다.\n따라서 $\\square ABCD = \\dfrac{1}{2} \\times 12 \\times 10 \\times \\sin 60^\\circ = 60 \\times \\dfrac{\\sqrt{3}}{2} = 30\\sqrt{3}\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각형 대각선 넓이 공식에 둔각의 보각을 대입해 넓이를 구하는 문항이다.",
    "primaryMethod": "$\\sin(180^\\circ - 120^\\circ) = \\sin 60^\\circ$을 이용해 넓이를 구한다.",
    "decisiveStep": "$60 \\times \\dfrac{\\sqrt{3}}{2} = 30\\sqrt{3}$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q08-problem.svg",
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
    "conceptClusterKey": "현의 수직이등분선과 등거리 현 성질 보기 판별",
    "category": "원의 성질",
    "tags": [
      "현의 길이",
      "현의 수직이등분선"
    ],
    "content": "그림과 같이 원 $O$의 두 현 $AB,CD$ 위에 각각 점 $M,N$이 있고 $\\overline{AB} \\perp \\overline{OM}$, $\\overline{CD} \\perp \\overline{ON}$이고 $\\overline{AM} = \\overline{DN}$이다. 다음 &lt;보기&gt; 중 항상 옳은 것만을 모두 고른 것은? (4점)<br>&lt;보기&gt;<br>(ㄱ) $\\overline{AB} = \\overline{CD}$<br>(ㄴ) $\\overline{OM} = \\overline{ON}$<br>(ㄷ) $\\overline{OM} = \\overline{AM}$<br>(ㄹ) $\\triangle OAB \\equiv \\triangle OCD$<br>(ㅁ) $\\angle AOM = \\angle OAB$",
    "choices": [
      "(ㄱ), (ㄴ), (ㄹ)",
      "(ㄱ), (ㄴ)",
      "(ㄱ), (ㄷ), (ㄹ)",
      "(ㄴ), (ㄹ), (ㅁ)",
      "(ㄱ), (ㄴ), (ㄷ), (ㄹ)"
    ],
    "answer": "①",
    "solution": "원의 중심에서 현에 내린 수선은 그 현을 이등분하므로 $\\overline{AB} = 2\\overline{AM} = 2\\overline{DN} = \\overline{CD}$입니다. ((ㄱ) 참)\n한 원에서 길이가 같은 두 현은 중심으로부터 같은 거리에 있으므로 $\\overline{OM} = \\overline{ON}$입니다. ((ㄴ) 참)\n또 세 변의 길이가 각각 같으므로 $\\triangle OAB \\equiv \\triangle OCD$ ($SSS$ 합동)입니다. ((ㄹ) 참)\n반면 $\\overline{OM} = \\overline{AM}$이나 $\\angle AOM = \\angle OAB$는 중심각이 $90^\\circ$일 때만 성립하므로 항상 옳지는 않습니다.\n따라서 옳은 것은 (ㄱ), (ㄴ), (ㄹ)입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이 같음 조건으로부터 도출되는 성질과 특수한 경우에만 성립하는 성질을 구분하는 문항이다.",
    "primaryMethod": "현의 수직이등분선과 등거리 현 성질을 적용해 참인 보기를 고른다.",
    "decisiveStep": "(ㄷ), (ㅁ)이 $\\angle AOB = 90^\\circ$일 때만 성립하는 조건임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q09-problem.svg",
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "활꼴 현의 수직이등분선과 삼각형 넓이",
    "category": "원의 성질",
    "tags": [
      "현의 수직이등분선",
      "피타고라스 정리"
    ],
    "content": "그림에서 반지름의 길이가 $13\\text{ cm}$인 원의 작은 호 $AB$ 위에 점 $P$가 있고, 점 $H$는 현 $AB$ 위에 있다. $\\overline{AH} = \\overline{BH}$, $\\overline{AB} \\perp \\overline{HP}$이고 $\\overline{HP} = 8\\text{ cm}$일 때, $\\triangle APB$의 넓이는? (4점)",
    "choices": [
      "$48\\text{ cm}^2$",
      "$72\\text{ cm}^2$",
      "$96\\text{ cm}^2$",
      "$104\\text{ cm}^2$",
      "$120\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "원의 중심을 $O$라 하면 $\\overline{HP}$의 연장선은 중심 $O$를 지나므로 $\\overline{OH} = 13 - 8 = 5\\text{ cm}$입니다.\n직각삼각형 $OAH$에서 $\\overline{AH} = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\text{ cm}$이므로 $\\overline{AB} = 2\\overline{AH} = 24\\text{ cm}$입니다.\n따라서 $\\triangle APB = \\dfrac{1}{2} \\times 24 \\times 8 = 96\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "활꼴에서 피타고라스 삼수 (5, 12, 13)로 현의 길이를 구해 삼각형 넓이를 구하는 문항이다.",
    "primaryMethod": "$\\overline{OH}=5$로 $\\overline{AH}=12$를 구해 $\\overline{AB}=24$를 찾는다.",
    "decisiveStep": "$\\dfrac{1}{2} \\times 24 \\times 8 = 96$을 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_CHORD"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q10-problem.svg",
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "삼각형 내접원과 세 번째 접선으로 만든 삼각형 둘레",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "접선의 길이"
    ],
    "content": "그림에서 원 $O$는 $\\triangle ABC$의 내접원이다. $\\overline{AB} = 11\\text{ cm}$, $\\overline{BC} = 14\\text{ cm}$, $\\overline{CA} = 9\\text{ cm}$이고 변 $AB, BC$와 각각 점 $D, E$에서 만나는 선분 $\\overline{DE}$가 원 $O$에 접하고 점 $B$와 원 $O$가 직선 $DE$의 서로 반대쪽에 있을 때, $\\triangle BDE$의 둘레의 길이는? (4점)",
    "choices": [
      "$10\\text{ cm}$",
      "$12\\text{ cm}$",
      "$14\\text{ cm}$",
      "$15\\text{ cm}$",
      "$16\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "꼭짓점 $B$에서 원 $O$에 그은 접선의 길이를 $x\\text{ cm}$라 하면 $\\overline{AB} = 11\\text{ cm}$, $\\overline{BC} = 14\\text{ cm}$, $\\overline{CA} = 9\\text{ cm}$이므로\n$(11 - x) + (14 - x) = 9$, $25 - 2x = 9$에서 $x = 8\\text{ cm}$입니다.\n선분 $DE$가 원 $O$에 접하므로 $\\triangle BDE$의 둘레의 길이는 꼭짓점 $B$에서 원 $O$에 그은 두 접선의 길이의 합과 같아 $2 \\times 8 = 16\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접원 접선 길이 성질로 꼭짓점 B에서의 접선 길이를 구해 삼각형 BDE의 둘레를 구하는 문항이다.",
    "primaryMethod": "$(11-x)+(14-x)=9$로 $x=8$을 구하고 $2x=16$을 계산한다.",
    "decisiveStep": "$\\triangle BDE$ 둘레 $= 2x = 16$임을 적용한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q11-problem.svg",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "두 접선과 중심각 120도에서 원둘레 역산",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "특수각"
    ],
    "content": "그림에서 직선 $PA, PB$는 원 $O$의 접선이고 점 $A, B$는 접점이다. $\\overline{PA} = 6\\sqrt{3}\\text{ cm}$이고 $\\angle AOB = 120^\\circ$일 때, 원 $O$의 둘레의 길이는? (4점)",
    "choices": [
      "$6\\pi\\text{ cm}$",
      "$6\\sqrt{3}\\pi\\text{ cm}$",
      "$12\\pi\\text{ cm}$",
      "$12\\sqrt{3}\\pi\\text{ cm}$",
      "$36\\pi\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "$\\\\triangle OAP$와 $\\triangle OBP$는 $RHS$ 합동이므로 $\\angle AOP = \\dfrac{1}{2}\\angle AOB = 60^\\circ$이고 $\\angle OAP = 90^\\circ$입니다.\n직각삼각형 $OAP$에서 $\\overline{OA} = \\dfrac{\\overline{PA}}{\\tan 60^\\circ} = \\dfrac{6\\sqrt{3}}{\\sqrt{3}} = 6\\text{ cm}$입니다.\n따라서 원 $O$의 둘레의 길이는 $2\\pi \\times 6 = 12\\pi\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이와 중심각 120도로 반지름을 역산하고 원둘레를 구하는 문항이다.",
    "primaryMethod": "$\\angle AOP = 60^\\circ$에서 $\\overline{OA} = \\dfrac{6\\sqrt{3}}{\\tan 60^\\circ} = 6$을 구한다.",
    "decisiveStep": "원둘레 $2\\pi \\times 6 = 12\\pi$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q12-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-07",
      "M3-07-TANGENT"
    ],
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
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
    "conceptClusterKey": "반원에서 호의 중심각과 반지름 이등변삼각형 각 역산",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "중심각",
      "이등변삼각형"
    ],
    "content": "그림에서 $\\overline{AB}$는 반원 $O$의 지름이고 반원 위에 $A,C,D,B$가 이 순서로 놓여 있다. $\\angle COD = 60^\\circ$, $\\angle ACO = 52^\\circ$일 때, $\\angle DBO$의 크기는? (4점)",
    "choices": [
      "$52^\\circ$",
      "$60^\\circ$",
      "$64^\\circ$",
      "$68^\\circ$",
      "$72^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\overline{OA} = \\overline{OC}$이므로 $\\triangle OAC$는 이등변삼각형이고 $\\angle AOC = 180^\\circ - 2 \\times 52^\\circ = 76^\\circ$입니다.\n$\\overline{AB}$가 지름이므로 $\\angle BOD = 180^\\circ - (76^\\circ + 60^\\circ) = 44^\\circ$입니다.\n$\\overline{OB} = \\overline{OD}$이므로 $\\triangle OBD$ 역시 이등변삼각형이 되어 $\\angle DBO = \\dfrac{180^\\circ - 44^\\circ}{2} = 68^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이등변삼각형 OAC와 OBD의 중심각 합이 180도임을 이용해 반대쪽 밑각을 역산하는 문항이다.",
    "primaryMethod": "$\\angle AOC=76^\\circ$에서 $\\angle BOD=44^\\circ$를 구해 밑각을 계산한다.",
    "decisiveStep": "$\\dfrac{180^\\circ - 44^\\circ}{2} = 68^\\circ$를 구한다.",
    "crossConceptKeys": [
      "CC_ISOSCELES_RADIUS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q13-problem.svg",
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원주각과 비례식을 이용한 두 호의 길이 합",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "호의 길이"
    ],
    "content": "그림에서 원의 반지름의 길이가 $6\\text{ cm}$이고, 호 $AB$, 호 $CD$에 대한 원주각의 크기가 각각 $40^\\circ$, $35^\\circ$일 때, $\\overset{\\frown}{AB} + \\overset{\\frown}{CD}$의 값은? (4점)",
    "choices": [
      "$\\dfrac{5}{2}\\pi\\text{ cm}$",
      "$4\\pi\\text{ cm}$",
      "$5\\pi\\text{ cm}$",
      "$6\\pi\\text{ cm}$",
      "$\\dfrac{15}{2}\\pi\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "호 $AB$와 호 $CD$에 대한 중심각의 크기의 합은 $2(40^\\circ + 35^\\circ) = 150^\\circ$입니다.\n원의 둘레는 $2\\pi \\times 6 = 12\\pi\\text{ cm}$이므로\n$\\overset{\\frown}{AB} + \\overset{\\frown}{CD} = 12\\pi \\times \\dfrac{150^\\circ}{360^\\circ} = 5\\pi\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원주각의 합을 중심각의 합으로 바꾸어 부채꼴 호의 길이 합을 구하는 문항이다.",
    "primaryMethod": "중심각 합 $150^\\circ$로 원둘레 $12\\pi$에 $\\dfrac{150}{360}$을 곱한다.",
    "decisiveStep": "$12\\pi \\times \\dfrac{5}{12} = 5\\pi$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q14-problem.svg",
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "두 할선의 외각과 원주각으로 중심각 구하기",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "중심각",
      "외각"
    ],
    "content": "그림의 원 $O$에서 두 현 $AD$와 $BC$의 연장선이 원 밖의 점 $E$에서 만난다(점 $E, D, A$와 점 $E, C, B$가 각각 이 순서대로 직선 위에 있다). $\\angle E = 22^\\circ$, $\\angle CBD = 31^\\circ$일 때, 호 $AB$에 대한 중심각 $\\angle AOB$의 크기는? (4점)",
    "choices": [
      "$106^\\circ$",
      "$108^\\circ$",
      "$112^\\circ$",
      "$116^\\circ$",
      "$124^\\circ$"
    ],
    "answer": "①",
    "solution": "삼각형 $EBD$의 외각의 성질에 의해 $\\angle ADB = \\angle E + \\angle EBD = 22^\\circ + 31^\\circ = 53^\\circ$입니다.\n$\\angle ADB$는 호 $AB$에 대한 원주각이므로 호 $AB$에 대한 중심각 $\\angle AOB$는 $2 \\times 53^\\circ = 106^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 외각 성질로 원주각을 구한 뒤 2배하여 중심각을 구하는 문항이다.",
    "primaryMethod": "$\\triangle EBD$의 외각 $\\angle ADB = 22^\\circ + 31^\\circ = 53^\\circ$를 구한다.",
    "decisiveStep": "$\\angle AOB = 2 \\times 53^\\circ = 106^\\circ$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q15-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-INSCRIBED"
    ],
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원 위의 네 점의 원주각과 내접사각형 각 계산",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "내접사각형"
    ],
    "content": "그림에서 네 점 $A, B, C, D$가 이 순서대로 한 원 위에 있고 $\\angle ABD = 40^\\circ$, $\\angle BCA = 28^\\circ$, $\\angle DAC = 32^\\circ$일 때, $x = \\angle BDC$, $y = \\angle ABC$에 대하여 $x + y$의 값은? (4점)",
    "choices": [
      "$128^\\circ$",
      "$136^\\circ$",
      "$140^\\circ$",
      "$148^\\circ$",
      "$152^\\circ$"
    ],
    "answer": "⑤",
    "solution": "호 $AD$에 대한 원주각이 같으므로 $\\angle ACD = \\angle ABD = 40^\\circ$이고, 호 $CD$에 대한 원주각이 같으므로 $\\angle DBC = \\angle DAC = 32^\\circ$입니다.\n따라서 $y = \\angle ABC = \\angle ABD + \\angle DBC = 40^\\circ + 32^\\circ = 72^\\circ$입니다.\n또 $\\angle BCD = 28^\\circ + 40^\\circ = 68^\\circ$이므로 $\\triangle BCD$에서 $x = \\angle BDC = 180^\\circ - (32^\\circ + 68^\\circ) = 80^\\circ$입니다.\n구하는 값은 $x + y = 80^\\circ + 72^\\circ = 152^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 호의 원주각을 옮겨 사각형의 내각과 삼각형의 내각을 함께 구하는 문항이다.",
    "primaryMethod": "같은 호의 원주각으로 $\\angle DBC=32^\\circ$, $\\angle ACD=40^\\circ$를 구해 $y=72^\\circ, x=80^\\circ$를 계산한다.",
    "decisiveStep": "$80^\\circ + 72^\\circ = 152^\\circ$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q16-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-CYCLIC"
    ],
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "네 점이 한 원 위에 있을 조건 판별(단일 정답)",
    "category": "원의 성질",
    "tags": [
      "네 점이 한 원 위에 있을 조건"
    ],
    "content": "볼록사각형 $ABCD$에서 다음 중 네 점 $A, B, C, D$가 항상 한 원 위에 있는 것은? (4점)",
    "choices": [
      "$\\angle BAC = 48^\\circ$, $\\angle BDC = 48^\\circ$ (단, 두 점 $A, D$는 직선 $BC$에 대하여 같은 쪽에 있다.)",
      "$\\angle A = 80^\\circ$, $\\angle C = 110^\\circ$",
      "$\\angle B = 75^\\circ$이고 꼭짓점 $D$에서의 외각이 $85^\\circ$",
      "$\\angle ABD = 35^\\circ$, $\\angle ACD = 40^\\circ$",
      "두 대각선 $AC, BD$의 교점 $P$에 대하여 $\\overline{PA}=3, \\overline{PC}=6, \\overline{PB}=4, \\overline{PD}=5$"
    ],
    "answer": "①",
    "solution": "두 점 $A, D$가 직선 $BC$에 대하여 같은 쪽에 있을 때 $\\angle BAC = \\angle BDC = 48^\\circ$이면 원주각의 성질의 역에 의해 네 점 $A, B, C, D$는 항상 한 원 위에 있습니다.\n나머지 보기들은 대각의 합이 $180^\\circ$가 아니거나($80^\\circ + 110^\\circ \\ne 180^\\circ$), 내대각이 다르거나($75^\\circ \\ne 85^\\circ$), 원주각이 다르거나($35^\\circ \\ne 40^\\circ$), 방멱이 같지 않아($3\\times 6 \\ne 4\\times 5$) 한 원 위에 있지 않습니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 복수정답 문항을 단일정답 객관식으로 전환해 네 점의 공원점 조건을 판별하는 문항이다.",
    "primaryMethod": "원주각의 역, 대각의 합, 내대각, 방멱 조건을 모두 대조한다.",
    "decisiveStep": "같은 쪽에서 $\\angle BAC = \\angle BDC$인 경우만 항상 참임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-CYCLIC"
    ],
    "rpmPrimaryRecordId": "M3-RPM-078",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "지름과 현의 교점에서 중심까지의 거리 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 비례"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $6\\text{ cm}$인 원 $O$의 지름 $\\overline{AB}$와 현 $\\overline{CD}$가 만나는 점을 $P$라 하자. $\\overline{CP} = 4\\text{ cm}$, $\\overline{DP} = 5\\text{ cm}$일 때, $\\overline{OP}$의 길이는? (4점)",
    "choices": [
      "$3\\text{ cm}$",
      "$4\\text{ cm}$",
      "$\\sqrt{17}\\text{ cm}$",
      "$2\\sqrt{5}\\text{ cm}$",
      "$5\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{OP} = x\\text{ cm}$ ($0 \\le x < 6$)라 두면 지름 $\\overline{AB}$ 위의 점 $P$에 의해 나누어지는 두 선분의 길이는 $(6 - x)\\text{ cm}$와 $(6 + x)\\text{ cm}$입니다.\n원 내부에서 두 현이 만나므로 $(6 - x)(6 + x) = \\overline{CP} \\times \\overline{DP}$가 성립합니다.\n$36 - x^2 = 4 \\times 5 = 20$이므로 $x^2 = 16$이고 $x > 0$이므로 $\\overline{OP} = 4\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심에서의 거리 x를 이용해 지름을 (r-x), (r+x)로 표현하고 방멱 정리를 적용하는 문항이다.",
    "primaryMethod": "합차 공식 $(6-x)(6+x) = 20$ 식을 세운다.",
    "decisiveStep": "$36 - x^2 = 20$에서 $x = 4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q18-problem.svg",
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
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "지름을 포함하는 할선과 방멱 정리로 원의 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "원과 비례",
      "원의 넓이"
    ],
    "content": "그림에서 $\\overline{CD}$는 원 $O$의 지름이고 두 할선 위에 점들이 각각 $P,A,B$ 순, $P,C,D$ 순으로 놓여 있다. $\\overline{PA} = 3$, $\\overline{AB} = 9$, $\\overline{PC} = 2$일 때, 원 $O$의 넓이는? (4점)",
    "choices": [
      "$36\\pi$",
      "$64\\pi$",
      "$81\\pi$",
      "$100\\pi$",
      "$144\\pi$"
    ],
    "answer": "②",
    "solution": "원 밖의 점 $P$에서 그은 두 할선에 대해 $\\overline{PA} \\times \\overline{PB} = \\overline{PC} \\times \\overline{PD}$가 성립합니다.\n$3 \\times (3 + 9) = 2 \\times \\overline{PD}$이므로 $\\overline{PD} = 18$입니다.\n따라서 지름 $\\overline{CD} = 18 - 2 = 16$이므로 반지름은 $8$이고, 원 $O$의 넓이는 $64\\pi$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 할선의 방멱 정리로 지름의 길이를 구해 원의 넓이를 계산하는 문항이다.",
    "primaryMethod": "$3 \\times 12 = 2 \\times \\overline{PD}$로 $\\overline{PD}=18$을 구하고 지름 $16$을 찾는다.",
    "decisiveStep": "반지름 $8$에서 넓이 $64\\pi$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q19-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "접선-현 각과 이등변삼각형 성질을 이용한 접선 길이",
    "category": "원의 성질",
    "tags": [
      "접선과 현이 이루는 각",
      "접선과 할선"
    ],
    "content": "그림에서 $\\overline{PT}$는 원의 접선(점 $T$는 접점)이고 할선 위의 점은 $P,A,B$ 순으로 놓여 있다. $\\angle APT = \\angle PBT$이다. $\\overline{AB} = 12$, $\\overline{AT} = 8$일 때, $\\overline{TP}$의 길이는? (4점)",
    "choices": [
      "$4\\sqrt{6}$",
      "$8\\sqrt{2}$",
      "$4\\sqrt{10}$",
      "$6\\sqrt{5}$",
      "$16$"
    ],
    "answer": "③",
    "solution": "접선과 현이 이루는 각의 성질에 의해 $\\angle PTA = \\angle PBT$이고, 조건에서 $\\angle APT = \\angle PBT$이므로 $\\angle APT = \\angle PTA$입니다.\n따라서 $\\triangle PAT$는 이등변삼각형이므로 $\\overline{PA} = \\overline{AT} = 8$입니다.\n접선과 할선의 정리에 의해 $\\overline{TP}^2 = \\overline{PA} \\times \\overline{PB} = 8 \\times (8 + 12) = 160$이므로 $\\overline{TP} = 4\\sqrt{10}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선-현 각으로 이등변삼각형 조건을 먼저 찾아 PA를 결정한 뒤 접선-할선 정리를 쓰는 심화 문항이다.",
    "primaryMethod": "$\\angle PTA = \\angle PBT = \\angle APT$에서 $\\overline{PA} = \\overline{AT} = 8$임을 찾는다.",
    "decisiveStep": "$\\overline{TP}^2 = 8 \\times 20 = 160$에서 $4\\sqrt{10}$을 구한다.",
    "crossConceptKeys": [
      "CC_TANGENT_CHORD_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q20-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-POWER"
    ],
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "연못 두 지점 사이의 거리와 특수각 삼각비",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비의 활용",
      "특수각"
    ],
    "content": "[서술형 1] 그림과 같이 연못의 가장자리에 있는 두 지점 $A, B$와 지점 $A$에서 $12\\text{ m}$ 떨어진 지점 $C$에 대하여 $\\angle BAC = 75^\\circ$, $\\angle ABC = 45^\\circ$이다. 꼭짓점 $A$에서 변 $BC$에 내린 수선의 발을 $H$라 할 때, 다음을 구하시오. [5점]<br>(1) $\\angle BAH$의 크기를 구하시오. (1점)<br>(2) $\\angle CAH$의 크기를 구하시오. (1점)<br>(3) $\\overline{AH}$의 길이를 구하시오. (1점)<br>(4) $\\overline{AB}$의 길이를 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $45^\\circ$ (2) $30^\\circ$ (3) $6\\sqrt{3}\\text{ m}$ (4) $6\\sqrt{6}\\text{ m}$",
    "solution": "(1) 직각삼각형 $ABH$에서 $\\angle B = 45^\\circ$이므로 $\\angle BAH = 90^\\circ - 45^\\circ = 45^\\circ$입니다.\n(2) $\\angle CAH = \\angle BAC - \\angle BAH = 75^\\circ - 45^\\circ = 30^\\circ$입니다.\n(3) 직각삼각형 $ACH$에서 $\\overline{AH} = 12\\cos 30^\\circ = 12 \\times \\dfrac{\\sqrt{3}}{2} = 6\\sqrt{3}\\text{ m}$입니다.\n(4) 직각삼각형 $ABH$에서 $\\overline{AB} = \\dfrac{\\overline{AH}}{\\cos 45^\\circ} = 6\\sqrt{3} \\times \\sqrt{2} = 6\\sqrt{6}\\text{ m}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선을 내려 75도 각을 45도와 30도로 분할한 뒤 단계적으로 변의 길이를 구하는 서술형 문항이다.",
    "primaryMethod": "직각삼각형 $ABH, ACH$에서 특수각을 차례로 적용한다.",
    "decisiveStep": "$\\overline{AH}=6\\sqrt{3}$에서 $\\overline{AB}=6\\sqrt{6}$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q21-problem.svg",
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각이 있는 외접사각형과 내접원의 넓이",
    "category": "원의 성질",
    "tags": [
      "외접사각형",
      "접선의 길이",
      "원의 넓이"
    ],
    "content": "[서술형 2] 그림과 같이 원 $O$에 외접하는 $\\square ABCD$에서 $\\overline{BC}$와 원 $O$의 접점을 $E$라 하자. $\\angle B = 90^\\circ$이고 $\\overline{AB} = 10\\text{ cm}$, $\\overline{AD} = 15\\text{ cm}$, $\\overline{CD} = 12.5\\text{ cm}$, $\\overline{CE} = 2.5\\text{ cm}$일 때, 다음을 구하시오. [5점]<br>(1) $\\overline{BE}$의 길이를 구하시오. (3점)<br>(2) 원 $O$의 넓이를 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $5\\text{ cm}$ (2) $25\\pi\\text{ cm}^2$",
    "solution": "(1) $\\square ABCD$가 원 $O$에 외접하므로 $\\overline{AB} + \\overline{CD} = \\overline{AD} + \\overline{BC}$입니다.\n$10 + 12.5 = 15 + \\overline{BC}$이므로 $\\overline{BC} = 7.5\\text{ cm}$이고, 따라서 $\\overline{BE} = 7.5 - 2.5 = 5\\text{ cm}$입니다.\n(2) $\\angle B = 90^\\circ$이고 $\\overline{AB}, \\overline{BC}$가 원 $O$에 접하므로 원 $O$의 반지름의 길이는 $\\overline{BE} = 5\\text{ cm}$와 같습니다.\n따라서 원 $O$의 넓이는 $\\pi \\times 5^2 = 25\\pi\\text{ cm}^2$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접사각형의 대변 합으로 변 길이를 구하고 직각 모서리 정사각형 성질로 반지름을 구하는 서술형 문항이다.",
    "primaryMethod": "$\\overline{BC}=12$를 구해 $\\overline{BE}=5$를 얻고 직각 모서리에서 반지름이 $5$임을 밝힌다.",
    "decisiveStep": "원의 넓이 $25\\pi$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q22-problem.svg",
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "내접사각형의 원주각과 대각 성질 단계형 서술",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "내접사각형"
    ],
    "content": "[서술형 3] 그림과 같이 $\\square ABCD$가 원에 내접하고 $\\angle BAC = 32^\\circ$, $\\angle ADB = 48^\\circ$, $\\angle BCD = 105^\\circ$일 때, $x = \\angle CAD$, $y = \\angle ABC$에 대하여 다음을 구하시오. [5점]<br>(1) $\\angle x$의 크기를 구하시오. (2점)<br>(2) $\\angle y$의 크기를 구하시오. (2점)<br>(3) $\\angle x + \\angle y$의 크기를 구하시오. (1점)",
    "choices": [],
    "answer": "(1) $43^\\circ$ (2) $100^\\circ$ (3) $143^\\circ$",
    "solution": "(1) 내접사각형에서 대각의 합이 $180^\\circ$이므로 $\\angle BAD = 180^\\circ - 105^\\circ = 75^\\circ$이고, $x = \\angle CAD = 75^\\circ - 32^\\circ = 43^\\circ$입니다.\n(2) 호 $BC$에 대한 원주각이 같으므로 $\\angle BDC = \\angle BAC = 32^\\circ$이고 $\\angle ADC = 48^\\circ + 32^\\circ = 80^\\circ$입니다. 따라서 $y = \\angle ABC = 180^\\circ - 80^\\circ = 100^\\circ$입니다.\n(3) $\\angle x + \\angle y = 43^\\circ + 100^\\circ = 143^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형 대각 성질과 원주각 이동을 단계적으로 적용해 두 각의 합을 구하는 서술형 문항이다.",
    "primaryMethod": "$\\angle BAD=75^\\circ$에서 $x=43^\\circ$를 구하고 $\\angle BDC=32^\\circ$로 $\\angle ADC=80^\\circ$를 구한다.",
    "decisiveStep": "$43^\\circ + 100^\\circ = 143^\\circ$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q23-problem.svg",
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": 24,
    "displayNo": 24,
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "중심을 지나는 할선과 접선-현 각의 크기",
    "category": "원의 성질",
    "tags": [
      "접선과 현이 이루는 각",
      "이등변삼각형"
    ],
    "content": "[서술형 4] 그림에서 직선 $PC$는 점 $T$에서 원 $O$에 접하는 접선(세 점 $P, T, C$는 이 순서대로 직선 위에 있다)이고, 할선 $PAB$는 원 $O$의 중심 $O$를 지난다(네 점 $P, A, O, B$는 이 순서대로 직선 위에 있다). $\\angle P = 34^\\circ$일 때, $\\angle BTC$의 크기를 구하시오. [5점]",
    "choices": [],
    "answer": "$62^\\circ$",
    "solution": "접선 $PT$와 반지름 $OT$는 접점 $T$에서 수직이므로 $\\angle OTP = 90^\\circ$입니다.\n직각삼각형 $POT$에서 $\\angle AOT = 90^\\circ - 34^\\circ = 56^\\circ$입니다.\n$\\overline{OA} = \\overline{OT}$이므로 $\\triangle OAT$는 이등변삼각형이고 $\\angle OAT = \\dfrac{180^\\circ - 56^\\circ}{2} = 62^\\circ$입니다.\n접선 $TC$와 현 $BT$가 이루는 각은 호 $BT$에 대한 원주각 $\\angle BAT$와 같으므로 $\\angle BTC = \\angle BAT = 62^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_팔마중_2학기_기말_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 수직 성질, 반지름 이등변삼각형, 접선-현 각 성질을 연속 적용하는 서술형 문항이다.",
    "primaryMethod": "$\\angle AOT=56^\\circ$에서 이등변삼각형 밑각 $\\angle OAT=62^\\circ$를 구한다.",
    "decisiveStep": "접선-현 각 성질로 $\\angle BTC = \\angle BAT = 62^\\circ$를 서술한다.",
    "crossConceptKeys": [
      "CC_ISOSCELES_RADIUS"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/17_팔마중_2학기_기말_중3_유사2/q24-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-08",
      "M3-08-TANGENT_CHORD"
    ],
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
  }
];
