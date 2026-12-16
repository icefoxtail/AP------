window.examTitle = "17_신흥중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2017 신흥중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "17_신흥중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/17_신흥중_2학기_기말_중3_수학.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100,
  "ans_seq": [
    1,
    5,
    2,
    2,
    3,
    4,
    4,
    3,
    3,
    4,
    3,
    5,
    5,
    2,
    1,
    1,
    2,
    4,
    1,
    5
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
    "conceptClusterKey": "직각삼각형에서 삼각비의 값 옳지 않은 것 판별",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 $\\angle C = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AB} = 4$, $\\overline{AC} = \\sqrt{7}$일 때, 삼각비의 값으로 옳지 않은 것은? (4점)",
    "choices": [
      "$\\tan B = \\dfrac{3}{\\sqrt{7}}$",
      "$\\sin A = \\dfrac{3}{4}$",
      "$\\cos A = \\dfrac{\\sqrt{7}}{4}$",
      "$\\sin B = \\dfrac{\\sqrt{7}}{4}$",
      "$\\cos B = \\dfrac{3}{4}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $ABC$에서 피타고라스 정리에 의해 $\\overline{BC} = \\sqrt{4^2 - (\\sqrt{7})^2} = \\sqrt{16 - 7} = 3$입니다.\n따라서 $\\sin A = \\dfrac{3}{4}$, $\\cos A = \\dfrac{\\sqrt{7}}{4}$, $\\sin B = \\dfrac{\\sqrt{7}}{4}$, $\\cos B = \\dfrac{3}{4}$이고,\n$\\tan B = \\dfrac{\\overline{AC}}{\\overline{BC}} = \\dfrac{\\sqrt{7}}{3}$이므로 옳지 않은 것은 $\\tan B = \\dfrac{3}{\\sqrt{7}}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 나머지 한 변을 구한 뒤 각 예각의 삼각비 중 옳지 않은 것을 고르는 문항이다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{BC}=3$을 구하고 $\\tan B$의 분모·분자를 확인한다.",
    "decisiveStep": "$\\tan B = \\dfrac{\\sqrt{7}}{3}$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "특수각 삼각비의 곱셈과 가감 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비"
    ],
    "content": "$\\cos 30^\\circ \\times \\tan 60^\\circ - \\sin 30^\\circ \\times \\cos 60^\\circ + \\tan 45^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$",
      "$\\dfrac{9}{4}$"
    ],
    "answer": "⑤",
    "solution": "$\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\tan 60^\\circ = \\sqrt{3}$, $\\sin 30^\\circ = \\cos 60^\\circ = \\dfrac{1}{2}$, $\\tan 45^\\circ = 1$이므로\n$\\dfrac{\\sqrt{3}}{2} \\times \\sqrt{3} - \\dfrac{1}{2} \\times \\dfrac{1}{2} + 1 = \\dfrac{3}{2} - \\dfrac{1}{4} + 1 = \\dfrac{9}{4}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각의 삼각비 값을 대입해 사칙연산을 수행하는 기본 문항이다.",
    "primaryMethod": "각 특수각의 값을 대입하고 곱셈을 먼저 계산한 뒤 통분한다.",
    "decisiveStep": "$\\dfrac{3}{2} - \\dfrac{1}{4} + 1 = \\dfrac{9}{4}$를 계산한다.",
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
    "conceptClusterKey": "삼각형 수선 분할에서 특수각을 이용한 삼각비 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "특수각"
    ],
    "content": "다음 그림과 같은 $\\triangle ABC$에서 꼭짓점 $A$에서 변 $BC$에 내린 수선의 발을 $H$라 하자. $\\overline{AB} = 10\\text{ cm}$, $\\overline{AC} = 13\\text{ cm}$이고 $\\angle BAH = 60^\\circ$, $\\angle CAH = x$일 때, $\\sin x$의 값은? (4점)",
    "choices": [
      "$\\dfrac{12}{5}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{5}{13}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $ABH$에서 $\\overline{AH} = 10\\cos 60^\\circ = 10 \\times \\dfrac{1}{2} = 5\\text{ cm}$입니다.\n직각삼각형 $ACH$에서 피타고라스 정리에 의해 $\\overline{CH} = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\text{ cm}$입니다.\n따라서 $\\sin x = \\dfrac{\\overline{CH}}{\\overline{AC}} = \\dfrac{12}{13}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60도 특수각으로 수선의 길이를 구한 뒤 피타고라스 정리로 나머지 변과 사인을 구하는 문항이다.",
    "primaryMethod": "$\\overline{AH} = 10\\cos 60^\\circ = 5$를 구해 $\\triangle ACH$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{CH}=12$에서 $\\sin x = \\dfrac{12}{13}$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q03-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-SPECIAL"
    ],
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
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
    "conceptClusterKey": "단위 사분원에서 예각·여각의 삼각비 선분 판별",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 $A$는 호와 선분 $OC$의 교점이고 $B$는 선분 $OD$ 위에 있다. $\\overline{AB} \\perp \\overline{OD}$, $\\overline{CD} \\perp \\overline{OD}$이고 $\\angle AOB = x$, $\\angle OAB = y$라 할 때, 다음 중 항상 옳은 것은? (4점)",
    "choices": [
      "$\\sin x = \\overline{OB}$",
      "$\\cos y = \\overline{AB}$",
      "$\\tan x = \\overline{AB}$",
      "$\\cos x = \\overline{OD}$",
      "$\\sin y = \\overline{CD}$"
    ],
    "answer": "②",
    "solution": "반지름의 길이가 $1$인 사분원에서 $\\overline{OA} = \\overline{OD} = 1$입니다.\n직각삼각형 $OAB$에서 $\\sin x = \\overline{AB}$, $\\cos x = \\overline{OB}$, $\\sin y = \\overline{OB}$, $\\cos y = \\overline{AB}$이고, 직각삼각형 $OCD$에서 $\\tan x = \\overline{CD}$입니다.\n따라서 옳은 것은 $\\cos y = \\overline{AB}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단위 사분원에서 두 각 x, y에 대한 사인·코사인·탄젠트 선분을 판별하는 문항이다.",
    "primaryMethod": "$\\overline{OA}=1$을 이용해 $\\triangle OAB$에서 $\\cos y = \\dfrac{\\overline{AB}}{\\overline{OA}} = \\overline{AB}$임을 확인한다.",
    "decisiveStep": "나머지 선지들의 대응 선분 오류를 소거한다.",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q04-problem.svg",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사인 값으로 탄젠트와 코사인의 차 계산",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스 정리"
    ],
    "content": "$\\sin A = \\dfrac{4}{5}$일 때, $\\tan A - \\cos A$의 값은? (단, $0^\\circ < A < 90^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{7}{15}$",
      "$\\dfrac{11}{15}$",
      "$\\dfrac{13}{15}$",
      "$\\dfrac{29}{15}$"
    ],
    "answer": "③",
    "solution": "$\\angle B = 90^\\circ$인 직각삼각형 $ABC$를 그리면 $\\sin A = \\dfrac{\\overline{BC}}{\\overline{AC}} = \\dfrac{4}{5}$이므로 $\\overline{BC} = 4k$, $\\overline{AC} = 5k$ ($k > 0$)로 둘 수 있습니다.\n피타고라스 정리에 의해 $\\overline{AB} = \\sqrt{(5k)^2 - (4k)^2} = 3k$이므로 $\\cos A = \\dfrac{3}{5}$, $\\tan A = \\dfrac{4}{3}$입니다.\n따라서 $\\tan A - \\cos A = \\dfrac{4}{3} - \\dfrac{3}{5} = \\dfrac{20 - 9}{15} = \\dfrac{11}{15}$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 사인 값으로부터 직각삼각형을 구성해 탄젠트와 코사인의 차를 구하는 문항이다.",
    "primaryMethod": "변의 비 $3:4:5$로 $\\cos A = \\dfrac{3}{5}$, $\\tan A = \\dfrac{4}{3}$를 구한다.",
    "decisiveStep": "$\\dfrac{4}{3} - \\dfrac{3}{5} = \\dfrac{11}{15}$를 계산한다.",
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "삼각비의 표 판독 옳지 않은 것 고르기",
    "category": "삼각비",
    "tags": [
      "삼각비의 표"
    ],
    "content": "다음 표의 근삿값을 이용할 때 옳지 않은 것은? (3점)<br><table border=\"1\" style=\"border-collapse:collapse;text-align:center;margin:6px auto\"><tr><th>각도</th><th>사인</th><th>코사인</th><th>탄젠트</th></tr><tr><td style=\"padding:2px 5px\">1°</td><td style=\"padding:2px 5px\">0.0175</td><td style=\"padding:2px 5px\">0.9998</td><td style=\"padding:2px 5px\">0.0175</td></tr><tr><td style=\"padding:2px 5px\">2°</td><td style=\"padding:2px 5px\">0.0349</td><td style=\"padding:2px 5px\">0.9994</td><td style=\"padding:2px 5px\">0.0349</td></tr><tr><td style=\"padding:2px 5px\">61°</td><td style=\"padding:2px 5px\">0.8746</td><td style=\"padding:2px 5px\">0.4848</td><td style=\"padding:2px 5px\">1.8040</td></tr><tr><td style=\"padding:2px 5px\">62°</td><td style=\"padding:2px 5px\">0.8829</td><td style=\"padding:2px 5px\">0.4695</td><td style=\"padding:2px 5px\">1.8807</td></tr><tr><td style=\"padding:2px 5px\">63°</td><td style=\"padding:2px 5px\">0.8910</td><td style=\"padding:2px 5px\">0.4540</td><td style=\"padding:2px 5px\">1.9626</td></tr></table>",
    "choices": [
      "$\\sin 1^\\circ = 0.0175$",
      "$\\sin 61^\\circ = 0.8746$",
      "$\\cos 2^\\circ = 0.9994$",
      "$\\tan 62^\\circ = 0.4695$",
      "$\\tan 63^\\circ = 1.9626$"
    ],
    "answer": "④",
    "solution": "삼각비의 표에서 $62^\\circ$의 $\\cos$ 값은 $0.4695$이고, $\\tan 62^\\circ = 1.8807$입니다.\n따라서 옳지 않은 것은 $\\tan 62^\\circ = 0.4695$입니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비의 표에서 행과 열을 정확히 읽어 옳지 않은 값을 가려내는 문항이다.",
    "primaryMethod": "표의 각도와 삼각비 열을 대조한다.",
    "decisiveStep": "$62^\\circ$의 탄젠트 열 값이 $1.8807$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_TABLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "평행사변형과 중점 삼각형의 넓이로 변 길이 역산",
    "category": "삼각비의 활용",
    "tags": [
      "평행사변형 넓이",
      "중점"
    ],
    "content": "다음 그림의 평행사변형 $ABCD$에서 $\\overline{AB} = 8\\text{ cm}$, $\\angle B = 60^\\circ$이고 점 $M$은 변 $BC$의 중점이다. $\\triangle AMC$의 넓이가 $12\\sqrt{3}\\text{ cm}^2$일 때, $\\overline{AD}$의 길이는? (5점)",
    "choices": [
      "$6\\text{ cm}$",
      "$8\\text{ cm}$",
      "$10\\text{ cm}$",
      "$12\\text{ cm}$",
      "$16\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "평행사변형 $ABCD$에서 대각선 $AC$는 넓이를 이등분하므로 $\\triangle ABC = \\dfrac{1}{2}\\square ABCD$이고, 점 $M$이 $\\overline{BC}$의 중점이므로 $\\triangle AMC = \\dfrac{1}{2}\\triangle ABC = \\dfrac{1}{4}\\square ABCD$입니다.\n$\\triangle AMC = 12\\sqrt{3}\\text{ cm}^2$이므로 $\\square ABCD = 48\\sqrt{3}\\text{ cm}^2$입니다.\n한편 $\\square ABCD = \\overline{AB} \\times \\overline{AD} \\times \\sin 60^\\circ = 8 \\times \\overline{AD} \\times \\dfrac{\\sqrt{3}}{2} = 4\\sqrt{3}\\overline{AD}$이므로 $4\\sqrt{3}\\overline{AD} = 48\\sqrt{3}$에서 $\\overline{AD} = 12\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분 삼각형 넓이에서 평행사변형 전체 넓이를 복원하고 사인 공식으로 변의 길이를 역산하는 문항이다.",
    "primaryMethod": "$\\triangle AMC = \\dfrac{1}{4}\\square ABCD$임을 이용해 $\\square ABCD = 48\\sqrt{3}$을 구한다.",
    "decisiveStep": "$4\\sqrt{3}\\overline{AD} = 48\\sqrt{3}$에서 $\\overline{AD}=12$를 얻는다.",
    "crossConceptKeys": [
      "CC_AREA_RATIO_MEDIAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q07-problem.svg",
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
    "conceptClusterKey": "두 변과 끼인각 60도가 주어진 삼각형의 나머지 변",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비의 활용",
      "피타고라스 정리"
    ],
    "content": "다음 그림의 $\\triangle ABC$에서 $\\overline{AB} = 12\\text{ cm}$, $\\overline{BC} = 15\\text{ cm}$, $\\angle B = 60^\\circ$일 때, $\\overline{AC}$의 길이는? (4점)",
    "choices": [
      "$3\\sqrt{13}\\text{ cm}$",
      "$3\\sqrt{15}\\text{ cm}$",
      "$3\\sqrt{21}\\text{ cm}$",
      "$6\\sqrt{7}\\text{ cm}$",
      "$18\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "꼭짓점 $A$에서 변 $BC$에 내린 수선의 발을 $H$라 하면 직각삼각형 $ABH$에서\n$\\overline{BH} = 12\\cos 60^\\circ = 6\\text{ cm}$, $\\overline{AH} = 12\\sin 60^\\circ = 6\\sqrt{3}\\text{ cm}$입니다.\n따라서 $\\overline{CH} = 15 - 6 = 9\\text{ cm}$이므로 직각삼각형 $ACH$에서\n$\\overline{AC} = \\sqrt{(6\\sqrt{3})^2 + 9^2} = \\sqrt{108 + 81} = \\sqrt{189} = 3\\sqrt{21}\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선을 내려 직각삼각형을 만들고 특수각과 피타고라스 정리로 대변을 구하는 문항이다.",
    "primaryMethod": "수선 $AH$를 내려 $\\overline{BH}=6, \\overline{AH}=6\\sqrt{3}, \\overline{CH}=9$를 구한다.",
    "decisiveStep": "$\\sqrt{108+81} = 3\\sqrt{21}$을 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_ALTITUDE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q08-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-TRIG_APP"
    ],
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "둔각삼각형 외각과 수선에서의 탄젠트 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "둔각삼각형"
    ],
    "content": "다음 그림은 둔각삼각형 $ABC$의 꼭짓점 $A$에서 밑변 $BC$의 연장선에 내린 수선의 발을 $H$라 한 것이다. $\\angle ACH = 60^\\circ$이고 $\\overline{BC} = 2\\overline{CH}$일 때, $\\angle BAC = x$에 대하여 $\\tan x$의 값은? (4점)",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "$\\overline{CH} = 1$이라 두면 $\\overline{BC} = 2$이므로 $\\overline{BH} = 3$입니다.\n직각삼각형 $ACH$에서 $\\angle ACH = 60^\\circ$이므로 $\\overline{AH} = \\tan 60^\\circ = \\sqrt{3}$이고 $\\angle CAH = 30^\\circ$입니다.\n직각삼각형 $ABH$에서 $\\tan(\\angle BAH) = \\dfrac{\\overline{BH}}{\\overline{AH}} = \\dfrac{3}{\\sqrt{3}} = \\sqrt{3}$이므로 $\\angle BAH = 60^\\circ$입니다.\n따라서 $x = \\angle BAC = 60^\\circ - 30^\\circ = 30^\\circ$이므로 $\\tan x = \\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외각 60도와 변의 비 2:1을 이용해 두 직각삼각형의 각 차로 삼각비를 구하는 문항이다.",
    "primaryMethod": "$\\overline{CH}=1$로 두어 $\\angle BAH=60^\\circ, \\angle CAH=30^\\circ$를 구한다.",
    "decisiveStep": "$x = 60^\\circ - 30^\\circ = 30^\\circ$에서 $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q09-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-SPECIAL"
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
    "conceptClusterKey": "중심에서의 거리와 반지름으로 현의 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "현의 길이",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같은 원 $O$에서 중심 $O$로부터 두 현 $AB, CD$에 내린 수선의 발을 각각 $M, N$이라 하자. $\\overline{OM} = \\overline{ON} = 6\\text{ cm}$이고 원 $O$의 반지름의 길이가 $10\\text{ cm}$일 때, $\\overline{CD}$의 길이는? (3점)",
    "choices": [
      "$8\\text{ cm}$",
      "$12\\text{ cm}$",
      "$14\\text{ cm}$",
      "$16\\text{ cm}$",
      "$18\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $OAM$에서 $\\overline{OA} = 10\\text{ cm}$, $\\overline{OM} = 6\\text{ cm}$이므로 $\\overline{AM} = \\sqrt{10^2 - 6^2} = 8\\text{ cm}$입니다.\n따라서 $\\overline{AB} = 2\\overline{AM} = 16\\text{ cm}$이고, 중심에서 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{CD} = \\overline{AB} = 16\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 한 현의 길이를 구하고 등거리 현 성질을 적용하는 문항이다.",
    "primaryMethod": "$\\overline{AM}=8$을 구해 $\\overline{CD} = \\overline{AB} = 16$을 구한다.",
    "decisiveStep": "$\\overline{OM} = \\overline{ON} \\implies \\overline{AB} = \\overline{CD}$를 적용한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_CHORD"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q10-problem.svg",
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
    "conceptClusterKey": "두 현의 중심 거리 같음과 내접이등변삼각형 각 역산",
    "category": "원의 성질",
    "tags": [
      "현의 길이",
      "이등변삼각형"
    ],
    "content": "다음 그림의 원 $O$에 내접하는 $\\triangle ABC$에서 $N,M$은 각각 변 $AB,AC$ 위의 점이고 $\\overline{AB} \\perp \\overline{ON}$, $\\overline{AC} \\perp \\overline{OM}$이고 $\\overline{OM} = \\overline{ON}$이다. $\\angle MON = 116^\\circ$일 때, $\\angle C$의 크기는? (4점)",
    "choices": [
      "$48^\\circ$",
      "$54^\\circ$",
      "$58^\\circ$",
      "$62^\\circ$",
      "$64^\\circ$"
    ],
    "answer": "③",
    "solution": "사각형 $AMON$에서 $\\angle AMO = \\angle ANO = 90^\\circ$이므로 $\\angle A = 180^\\circ - 116^\\circ = 64^\\circ$입니다.\n원의 중심에서 두 현 $AB, AC$까지의 거리가 $\\overline{OM} = \\overline{ON}$으로 같으므로 $\\overline{AB} = \\overline{AC}$입니다.\n따라서 $\\triangle ABC$는 이등변삼각형이므로 $\\angle C = \\dfrac{180^\\circ - 64^\\circ}{2} = 58^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각형 내각 합으로 꼭지각 A를 먼저 구하고 등거리 현 성질로 밑각 C를 역산하는 문항이다.",
    "primaryMethod": "$\\angle A = 180^\\circ - 116^\\circ = 64^\\circ$와 $\\overline{AB}=\\overline{AC}$를 이용한다.",
    "decisiveStep": "$\\dfrac{180^\\circ - 64^\\circ}{2} = 58^\\circ$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q11-problem.svg",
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
    "conceptClusterKey": "접선 삼각형 둘레와 반지름으로 중심 거리 역산",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "피타고라스 정리"
    ],
    "content": "다음 그림에서 $\\overline{AC}, \\overline{BC}, \\overline{PQ}$는 원 $O$의 접선이고, 세 점 $A, B, R$은 접점이다. 점 $P,Q$는 각각 선분 $CA,CB$ 위에 있고 점 $R$은 선분 $PQ$ 위에 있다. $\\overline{OA} = 5\\text{ cm}$이고 $\\triangle PQC$의 둘레의 길이가 $24\\text{ cm}$일 때, $\\overline{OC}$의 길이는? (4점)",
    "choices": [
      "$5\\text{ cm}$",
      "$8\\text{ cm}$",
      "$10\\text{ cm}$",
      "$12\\text{ cm}$",
      "$13\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\triangle PQC$의 둘레의 길이는 $\\overline{AC} + \\overline{BC} = 2\\overline{AC}$와 같습니다.\n$2\\overline{AC} = 24\\text{ cm}$이므로 $\\overline{AC} = 12\\text{ cm}$이고, $\\angle OAC = 90^\\circ$이므로 직각삼각형 $OAC$에서\n$\\overline{OC} = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 둘레로부터 접선 길이를 구해 중심까지의 거리를 역산하는 문항이다.",
    "primaryMethod": "$\\overline{AC} = 12$를 구하고 직각삼각형 $OAC$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\sqrt{5^2 + 12^2} = 13$을 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q12-problem.svg",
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각사다리꼴 외접원의 넓이에서 빗변 길이 역산",
    "category": "원의 성질",
    "tags": [
      "외접사각형",
      "사다리꼴 넓이"
    ],
    "content": "그림과 같이 $\\angle C = \\angle D = 90^\\circ$인 사다리꼴 $ABCD$가 반지름의 길이가 $4\\text{ cm}$인 원 $O$에 외접한다. $\\square ABCD$의 넓이가 $72\\text{ cm}^2$일 때, $\\overline{AB}$의 길이는? (5점)",
    "choices": [
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$9\\text{ cm}$",
      "$10\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "사다리꼴 $ABCD$의 높이 $\\overline{CD}$는 원 $O$의 지름과 같으므로 $\\overline{CD} = 2 \\times 4 = 8\\text{ cm}$입니다.\n사다리꼴의 넓이가 $72\\text{ cm}^2$이므로 $\\dfrac{1}{2}(\\overline{AD} + \\overline{BC}) \\times 8 = 72$, 즉 $\\overline{AD} + \\overline{BC} = 18\\text{ cm}$입니다.\n사각형 $ABCD$가 원에 외접하므로 $\\overline{AB} + \\overline{CD} = \\overline{AD} + \\overline{BC} = 18\\text{ cm}$이고,\n따라서 $\\overline{AB} = 18 - 8 = 10\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접 직각사다리꼴의 넓이로부터 윗변+아랫변 합을 구해 빗변 AB를 역산하는 문항이다.",
    "primaryMethod": "높이 $\\overline{CD}=8$로 $\\overline{AD}+\\overline{BC}=18$을 구하고 대변 합 성질을 적용한다.",
    "decisiveStep": "$\\overline{AB} = 18 - 8 = 10$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q13-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직사각형 내접원 접선과 직각삼각형 내접원 반지름",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "내접원 반지름",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 가로, 세로의 길이가 각각 $15\\text{ cm}$, $10\\text{ cm}$인 직사각형 $ABCD$에 원 $R$이 세 변 $AD, DC, BC$에 접하고, $\\overline{AF}$는 원 $R$과 점 $E$에서 접한다(단, 점 $F$는 변 $BC$ 위의 점이다). 원 $O$가 $\\triangle ABF$에 내접할 때, 원 $O$의 반지름의 길이는? (4점)",
    "choices": [
      "$1.5\\text{ cm}$",
      "$2.5\\text{ cm}$",
      "$3\\text{ cm}$",
      "$3.5\\text{ cm}$",
      "$4\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "원 $R$의 반지름은 $\\dfrac{10}{2} = 5\\text{ cm}$이므로 변 $AD, BC$ 위의 접점은 각각 $D, C$로부터 $5\\text{ cm}$, $A, B$로부터 $10\\text{ cm}$ 떨어져 있습니다.\n$\\overline{BF} = x\\text{ cm}$라 하면 접선의 길이에 의해 $\\overline{AE} = 10\\text{ cm}$, $\\overline{EF} = (10 - x)\\text{ cm}$이므로 $\\overline{AF} = 20 - x\\text{ cm}$입니다.\n직각삼각형 $ABF$에서 $10^2 + x^2 = (20 - x)^2$, $100 = 400 - 40x$에서 $x = 7.5\\text{ cm}$, $\\overline{AF} = 12.5\\text{ cm}$입니다.\n직각삼각형 $ABF$의 내접원 $O$의 반지름의 길이는 $\\dfrac{10 + 7.5 - 12.5}{2} = 2.5\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 내 접선 길이로 직각삼각형 세 변을 구한 뒤 내접원 반지름까지 구하는 고난도 문항이다.",
    "primaryMethod": "$\\overline{AF}=20-x$로 피타고라스 정리를 풀어 $x=7.5, \\overline{AF}=12.5$를 구한다.",
    "decisiveStep": "직각삼각형 내접원 반지름 $\\dfrac{a+b-c}{2} = 2.5$를 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_TANGENT",
      "CC_INRADIUS_RIGHT_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q14-problem.svg",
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
    "conceptClusterKey": "원주각과 중심각의 합 계산",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "중심각"
    ],
    "content": "다음 그림에서 $\\overline{AQ}$는 원 $O$의 지름이고, 점 $P,Q$가 직선 $AB$의 같은 쪽에 있으며 $\\angle APB = 38^\\circ$이다. $x = \\angle AQB$, $y = \\angle AOB$라 할 때, $x + y$의 값은? (4점)",
    "choices": [
      "$114^\\circ$",
      "$120^\\circ$",
      "$128^\\circ$",
      "$142^\\circ$",
      "$152^\\circ$"
    ],
    "answer": "①",
    "solution": "호 $AB$에 대한 원주각의 크기는 같으므로 $x = \\angle AQB = \\angle APB = 38^\\circ$입니다.\n또 호 $AB$에 대한 중심각은 원주각의 $2$배이므로 $y = \\angle AOB = 2 \\times 38^\\circ = 76^\\circ$입니다.\n따라서 $x + y = 38^\\circ + 76^\\circ = 114^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 호에 대한 원주각과 중심각의 관계를 이용해 두 각의 합을 구하는 문항이다.",
    "primaryMethod": "$x = 38^\\circ$, $y = 2 \\times 38^\\circ = 76^\\circ$를 구해 더한다.",
    "decisiveStep": "$38^\\circ + 76^\\circ = 114^\\circ$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q15-problem.svg",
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원 내·외부 교각과 원주각을 이용한 외각 역산",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "두 현의 교각",
      "할선 교각"
    ],
    "content": "다음 그림에서 원 위의 네 점 $A, B, D, C$에 대하여 두 현 $AD$와 $BC$의 교점을 $E$, $\\overline{CA}$의 연장선과 $\\overline{DB}$의 연장선의 교점을 $P$라 하자. 점들은 두 직선 위에 각각 $C,A,P$ 순, $D,B,P$ 순으로 놓여 있다. $\\angle CED = 72^\\circ$, $\\angle ADB = 23^\\circ$일 때, $\\angle CPD$의 크기는? (4점)",
    "choices": [
      "$26^\\circ$",
      "$28^\\circ$",
      "$32^\\circ$",
      "$45^\\circ$",
      "$49^\\circ$"
    ],
    "answer": "①",
    "solution": "$\\angle ADB = 23^\\circ$는 호 $AB$에 대한 원주각이므로 호 $AB$에 대한 중심각은 $46^\\circ$입니다.\n$\\angle CED = 72^\\circ$는 두 현의 교각이므로 호 $AB$와 호 $CD$에 대한 중심각의 합은 $2 \\times 72^\\circ = 144^\\circ$입니다.\n따라서 호 $CD$에 대한 중심각은 $144^\\circ - 46^\\circ = 98^\\circ$이므로 $\\angle CPD = \\dfrac{1}{2}(98^\\circ - 46^\\circ) = 26^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 내부 교각과 원주각으로부터 두 호의 중심각을 구해 외부 교각을 역산하는 문항이다.",
    "primaryMethod": "$\\angle ADB=23^\\circ$에서 $\\overset{\\frown}{AB}$ 중심각 $46^\\circ$를 구하고 $\\overset{\\frown}{CD}$ 중심각 $98^\\circ$를 찾는다.",
    "decisiveStep": "$\\dfrac{1}{2}(98^\\circ - 46^\\circ) = 26^\\circ$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q16-problem.svg",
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
    "conceptClusterKey": "원에 내접하는 사각형의 두 내각의 차 계산",
    "category": "원의 성질",
    "tags": [
      "내접사각형"
    ],
    "content": "다음 그림에서 $\\square ABCD$가 원에 내접하고 $\\angle ABC = 78^\\circ$, $\\angle BCD = 66^\\circ$일 때, $\\angle ADC = x$, $\\angle BAD = y$에 대하여 $y - x$의 크기는? (4점)",
    "choices": [
      "$6^\\circ$",
      "$12^\\circ$",
      "$14^\\circ$",
      "$18^\\circ$",
      "$24^\\circ$"
    ],
    "answer": "②",
    "solution": "원에 내접하는 사각형의 대각의 크기의 합은 $180^\\circ$이므로\n$x = \\angle ADC = 180^\\circ - 78^\\circ = 102^\\circ$,\n$y = \\angle BAD = 180^\\circ - 66^\\circ = 114^\\circ$입니다.\n따라서 $y - x = 114^\\circ - 102^\\circ = 12^\\circ$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 대각의 합이 180도임을 이용해 두 대각의 차를 구하는 문항이다.",
    "primaryMethod": "$180^\\circ - 66^\\circ$와 $180^\\circ - 78^\\circ$의 차를 계산한다.",
    "decisiveStep": "$114^\\circ - 102^\\circ = 12^\\circ$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "두 현의 방멱 정리와 접선-할선 정리 연계",
    "category": "원의 성질",
    "tags": [
      "원과 비례",
      "접선과 할선"
    ],
    "content": "다음 그림에서 $\\overrightarrow{PT}$는 원의 접선(점 $T$는 접점)이고 두 현 $AB, CT$가 원 내부의 점 $Q$에서 만난다. 네 점 $P, A, Q, B$가 한 직선 위에 이 순서대로 있고 $\\overline{CQ} = 3\\text{ cm}$, $\\overline{BQ} = 6\\text{ cm}$, $\\overline{QT} = 8\\text{ cm}$, $\\overline{PT} = 2\\sqrt{6}\\text{ cm}$일 때, $\\overline{PA}$의 길이는? (4점)",
    "choices": [
      "$4\\text{ cm}$",
      "$2\\sqrt{3}\\text{ cm}$",
      "$2\\sqrt{2}\\text{ cm}$",
      "$2\\text{ cm}$",
      "$1\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "원 내부에서 두 현 $AB$와 $CT$가 점 $Q$에서 만나므로 $\\overline{AQ} \\times \\overline{BQ} = \\overline{CQ} \\times \\overline{QT}$입니다.\n$\\overline{AQ} \\times 6 = 3 \\times 8 = 24$이므로 $\\overline{AQ} = 4\\text{ cm}$이고, 따라서 $\\overline{AB} = 4 + 6 = 10\\text{ cm}$입니다.\n접선과 할선의 정리에 의해 $\\overline{PT}^2 = \\overline{PA} \\times \\overline{PB}$이므로 $\\overline{PA} = x\\text{ cm}$라 두면 $(2\\sqrt{6})^2 = x(x + 10)$, 즉 $x^2 + 10x - 24 = 0$입니다.\n$(x + 12)(x - 2) = 0$이고 $x > 0$이므로 $\\overline{PA} = 2\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 현의 방멱 정리로 AB 길이를 먼저 구하고 접선-할선 정리로 PA를 구하는 2단계 문항이다.",
    "primaryMethod": "$\\overline{AQ}=4$로 $\\overline{AB}=10$을 구한 뒤 이차방정식 $x(x+10)=24$를 푼다.",
    "decisiveStep": "양수 근 $x=2$를 선택한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q18-problem.svg",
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
    "conceptClusterKey": "공통 변에서 외접하는 내접원들의 접선 길이 연쇄",
    "category": "원의 성질",
    "tags": [
      "접선의 길이",
      "내접원"
    ],
    "content": "다음 그림과 같이 이웃한 원과 서로 외접하는 네 개의 원이 각각 삼각형 $ABC, ACD, ADE, AEF$에 내접하고 있다. $\\overline{AB} = 10\\text{ cm}$, $\\overline{BC} = 6\\text{ cm}$, $\\overline{CD} = 7\\text{ cm}$, $\\overline{DE} = 5\\text{ cm}$, $\\overline{EF} = 8\\text{ cm}$일 때, $\\overline{AF}$의 길이는? (4점)",
    "choices": [
      "$14\\text{ cm}$",
      "$13\\text{ cm}$",
      "$12\\text{ cm}$",
      "$11\\text{ cm}$",
      "$10\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "삼각형 $ABC$와 $ACD$의 내접원이 변 $AC$에서 서로 접하므로 꼭짓점 $A$에서 두 내접원에 그은 접선의 길이가 같습니다.\n따라서 $\\overline{AB} - \\overline{BC} = \\overline{AD} - \\overline{CD}$이므로 $\\overline{AD} = 10 - 6 + 7 = 11\\text{ cm}$입니다.\n마찬가지로 삼각형 $ADE$와 $AEF$의 내접원이 변 $AE$에서 서로 접하므로 $\\overline{AD} - \\overline{DE} = \\overline{AF} - \\overline{EF}$입니다.\n따라서 $\\overline{AF} = 11 - 5 + 8 = 14\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공유 변 위 같은 접점을 갖는 내접원들의 접선 길이 등식을 연쇄 적용해 끝 변의 길이를 구하는 문항이다.",
    "primaryMethod": "$\\overline{AB}-\\overline{BC}=\\overline{AD}-\\overline{CD}$로 $\\overline{AD}=11$을 구한 뒤 같은 원리로 $\\overline{AF}$를 구한다.",
    "decisiveStep": "$\\overline{AF} = 11 - 5 + 8 = 14$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q19-problem.svg",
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
    "conceptClusterKey": "삼각형 내접원의 접점까지의 거리 계산",
    "category": "원의 성질",
    "tags": [
      "내접원",
      "접선의 길이"
    ],
    "content": "다음 그림에서 원 $O$는 $\\triangle ABC$의 내접원이고 세 점 $D, E, F$는 각각 변 $AB, AC, BC$ 위의 접점이다. $\\overline{AB} = 10\\text{ cm}$, $\\overline{AC} = 6\\text{ cm}$, $\\overline{BC} = 8\\text{ cm}$일 때, $\\overline{BF}$의 길이는? (4점)",
    "choices": [
      "$2\\text{ cm}$",
      "$3\\text{ cm}$",
      "$4\\text{ cm}$",
      "$5\\text{ cm}$",
      "$6\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{BF} = x\\text{ cm}$라 두면 원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{BD} = x$, $\\overline{AD} = \\overline{AE} = 10 - x$, $\\overline{CF} = \\overline{CE} = 8 - x$입니다.\n$\\overline{AE} + \\overline{CE} = \\overline{AC}$이므로 $(10 - x) + (8 - x) = 6$, $18 - 2x = 6$에서 $x = 6\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 세 변의 길이로부터 내접원 접점까지의 접선 길이를 방정식으로 구하는 문항이다.",
    "primaryMethod": "$\\overline{BF}=x$로 두고 $(10-x)+(8-x)=6$을 푼다.",
    "decisiveStep": "$2x = 12$에서 $x=6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q20-problem.svg",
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 피타고라스 정리로 세 삼각비 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스 정리"
    ],
    "content": "[서술형 1] 다음 그림과 같이 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{BC} = 25\\text{ cm}$, $\\overline{AB} = 7\\text{ cm}$이고 $\\angle B = x$라 할 때, 다음 값을 각각 구하시오. [6점]<br>(1) $\\sin x$ (2점)<br>(2) $\\cos x$ (2점)<br>(3) $\\tan x$ (2점)",
    "choices": [],
    "answer": "(1) $\\dfrac{24}{25}$ (2) $\\dfrac{7}{25}$ (3) $\\dfrac{24}{7}$",
    "solution": "직각삼각형 $ABC$에서 빗변이 $\\overline{BC} = 25\\text{ cm}$이므로 피타고라스 정리에 의해 $\\overline{AC} = \\sqrt{25^2 - 7^2} = \\sqrt{576} = 24\\text{ cm}$입니다.\n따라서 (1) $\\sin x = \\dfrac{\\overline{AC}}{\\overline{BC}} = \\dfrac{24}{25}$, (2) $\\cos x = \\dfrac{\\overline{AB}}{\\overline{BC}} = \\dfrac{7}{25}$, (3) $\\tan x = \\dfrac{\\overline{AC}}{\\overline{AB}} = \\dfrac{24}{7}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 삼수 (7, 24, 25)로 나머지 한 변을 구해 세 삼각비를 계산하는 서술형 문항이다.",
    "primaryMethod": "$\\overline{AC} = 24$를 구한 뒤 각 삼각비 정의에 대입한다.",
    "decisiveStep": "세 분수 $\\dfrac{24}{25}, \\dfrac{7}{25}, \\dfrac{24}{7}$을 정확히 쓴다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q21-problem.svg",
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원에 내접하는 정팔각형 넓이로 외접원 반지름 역산",
    "category": "삼각비의 활용",
    "tags": [
      "정다각형의 넓이",
      "특수각"
    ],
    "content": "[서술형 2] 원에 내접하는 정팔각형의 넓이가 $50\\sqrt{2}\\text{ cm}^2$일 때, 이 원의 반지름의 길이를 구하시오. [7점]",
    "choices": [],
    "answer": "$5\\text{ cm}$",
    "solution": "원의 반지름의 길이를 $r\\text{ cm}$라 하면, 원에 내접하는 정팔각형은 꼭지각의 크기가 $\\dfrac{360^\\circ}{8} = 45^\\circ$이고 두 변의 길이가 $r\\text{ cm}$인 합동인 이등변삼각형 $8$개로 나뉩니다.\n따라서 정팔각형의 넓이는 $8 \\times \\left(\\dfrac{1}{2} \\times r \\times r \\times \\sin 45^\\circ\\right) = 4r^2 \\times \\dfrac{\\sqrt{2}}{2} = 2\\sqrt{2}r^2\\text{ cm}^2$입니다.\n넓이가 $50\\sqrt{2}\\text{ cm}^2$이므로 $2\\sqrt{2}r^2 = 50\\sqrt{2}$, $r^2 = 25$에서 $r = 5\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정팔각형을 8개의 합동 이등변삼각형으로 분할해 넓이로부터 외접원의 반지름을 역산하는 서술형 문항이다.",
    "primaryMethod": "중심각 $45^\\circ$를 이용해 넓이 $2\\sqrt{2}r^2 = 50\\sqrt{2}$ 방정식을 세운다.",
    "decisiveStep": "$r^2 = 25$에서 양수 반지름 $r=5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q22-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-TRIG_APP"
    ],
    "rpmPrimaryRecordId": "M3-RPM-075",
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
    "conceptClusterKey": "반지름 중점 수선 현의 길이로 원 반지름 구하기",
    "category": "원의 성질",
    "tags": [
      "현의 수직이등분선",
      "피타고라스 정리"
    ],
    "content": "[서술형 3] 원 $O$에서 반지름 $\\overline{OC}$의 중점 $E$를 지나고 $\\overline{OC}$에 수직인 현 $\\overline{AB}$의 길이가 $10\\sqrt{3}\\text{ cm}$일 때, 이 원의 반지름의 길이를 구하시오. [7점]",
    "choices": [],
    "answer": "$10\\text{ cm}$",
    "solution": "원 $O$의 반지름의 길이를 $r\\text{ cm}$라 하면 $\\overline{OE} = \\dfrac{1}{2}r\\text{ cm}$이고, $\\overline{OC} \\perp \\overline{AB}$이므로 $\\overline{AE} = \\dfrac{1}{2}\\overline{AB} = 5\\sqrt{3}\\text{ cm}$입니다.\n직각삼각형 $OAE$에서 피타고라스 정리에 의해 $\\overline{OA}^2 = \\overline{OE}^2 + \\overline{AE}^2$이므로\n$r^2 = \\left(\\dfrac{r}{2}\\right)^2 + (5\\sqrt{3})^2$, $\\dfrac{3}{4}r^2 = 75$, $r^2 = 100$에서 $r = 10\\text{ cm}$입니다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "17_신흥중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름의 절반과 수직 현의 절반으로 피타고라스 정리를 세워 반지름을 구하는 서술형 문항이다.",
    "primaryMethod": "$\\overline{OE} = \\dfrac{r}{2}$, $\\overline{AE} = 5\\sqrt{3}$으로 $r^2 = \\dfrac{r^2}{4} + 75$를 푼다.",
    "decisiveStep": "$\\dfrac{3}{4}r^2 = 75$에서 $r = 10$을 구한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_CHORD"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/17_신흥중_2학기_기말_중3_유사2/q23-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-07",
      "M3-07-CHORD"
    ],
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  }
];
