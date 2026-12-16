window.examTitle = "16_신흥중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2016 신흥중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "16_신흥중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/16_신흥중_2학기_기말_중3_수학.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100,
  "ans_seq": [
    3,
    4,
    1,
    3,
    3,
    1,
    5,
    4,
    1,
    2,
    5,
    5,
    4,
    2,
    1,
    2,
    2,
    4,
    5,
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 변의 길이와 삼각비 곱",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스정리"
    ],
    "content": "다음 그림과 같이 $\\angle B = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AB} = 8$, $\\overline{AC} = 17$일 때, $\\sin A \\cos A$의 값은?",
    "choices": [
      "$\\dfrac{60}{289}$",
      "$\\dfrac{64}{289}$",
      "$\\dfrac{120}{289}$",
      "$\\dfrac{23}{17}$",
      "$\\dfrac{120}{17}$"
    ],
    "answer": "③",
    "solution": "$\\angle B = 90^\\circ$인 직각삼각형 $ABC$에서 피타고라스 정리에 의하여 $\\overline{BC} = \\sqrt{\\overline{AC}^2 - \\overline{AB}^2} = \\sqrt{17^2 - 8^2} = \\sqrt{225} = 15$이다. 따라서 $\\sin A = \\dfrac{\\overline{BC}}{\\overline{AC}} = \\dfrac{15}{17}$, $\\cos A = \\dfrac{\\overline{AB}}{\\overline{AC}} = \\dfrac{8}{17}$이므로 $\\sin A \\cos A = \\dfrac{15}{17} \\times \\dfrac{8}{17} = \\dfrac{120}{289}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변과 한 변이 주어져 피타고라스 정리로 나머지 변을 구한 뒤 삼각비 곱을 계산한다.",
    "primaryMethod": "$\\overline{BC}=15$를 구한 뒤 $\\sin A$와 $\\cos A$를 곱한다.",
    "decisiveStep": "$\\overline{BC} = \\sqrt{17^2 - 8^2} = 15$",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q01-problem.svg",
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비 사이의 기본 관계",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "삼각비의관계"
    ],
    "content": "$\\angle B = 90^\\circ$인 직각삼각형 $ABC$에서 $\\sin A = \\dfrac{7}{25}$일 때, $\\cos A \\times \\tan A$의 값은?",
    "choices": [
      "$\\dfrac{24}{7}$",
      "$\\dfrac{24}{25}$",
      "$\\dfrac{7}{24}$",
      "$\\dfrac{7}{25}$",
      "$\\dfrac{168}{625}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $ABC$에서 $\\cos A = \\dfrac{\\overline{AB}}{\\overline{AC}}$, $\\tan A = \\dfrac{\\overline{BC}}{\\overline{AB}}$이므로 $\\cos A \\times \\tan A = \\dfrac{\\overline{AB}}{\\overline{AC}} \\times \\dfrac{\\overline{BC}}{\\overline{AB}} = \\dfrac{\\overline{BC}}{\\overline{AC}} = \\sin A$이다. 따라서 구하는 값은 $\\dfrac{7}{25}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비의 정의를 이용해 $\\cos A \\times \\tan A = \\sin A$임을 확인한다.",
    "primaryMethod": "$\\cos A \\times \\tan A = \\sin A$ 관계식을 이용한다.",
    "decisiveStep": "$\\tan A = \\dfrac{\\sin A}{\\cos A}$로 약분한다.",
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각의 삼각비 계산",
    "category": "삼각비",
    "tags": [
      "특수각",
      "삼각비"
    ],
    "content": "$\\cos 30^\\circ \\times \\tan 60^\\circ - \\sin 45^\\circ \\times \\cos 45^\\circ + \\sin 0^\\circ$의 값은?",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\tan 60^\\circ = \\sqrt{3}$, $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\sin 0^\\circ = 0$이므로 $\\cos 30^\\circ \\times \\tan 60^\\circ - \\sin 45^\\circ \\times \\cos 45^\\circ + \\sin 0^\\circ = \\dfrac{\\sqrt{3}}{2} \\times \\sqrt{3} - \\dfrac{\\sqrt{2}}{2} \\times \\dfrac{\\sqrt{2}}{2} + 0 = \\dfrac{3}{2} - \\dfrac{1}{2} = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각과 0°의 삼각비 값을 대입해 사칙연산한다.",
    "primaryMethod": "특수각 삼각비 표의 값을 대입해 곱셈과 뺄셈을 계산한다.",
    "decisiveStep": "$\\frac{3}{2} - \\frac{1}{2} = 1$",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 수선 분할과 삼각비",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "직각삼각형의닮음"
    ],
    "content": "다음 그림과 같이 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AH} \\perp \\overline{BC}$이고 $\\overline{AB} = 9$, $\\overline{AC} = 12$이다. $\\angle BAH = x$, $\\angle CAH = y$일 때, $\\cos x + \\sin y$의 값은?",
    "choices": [
      "$\\dfrac{6}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{8}{5}$",
      "$\\dfrac{9}{5}$",
      "$2$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $ABC$에서 피타고라스 정리에 의하여 $\\overline{BC} = \\sqrt{9^2 + 12^2} = \\sqrt{225} = 15$이다. $\\triangle ABH \\sim \\triangle CBA$이므로 $x = \\angle ACB$이고 $\\cos x = \\cos \\angle ACB = \\dfrac{\\overline{AC}}{\\overline{BC}} = \\dfrac{12}{15} = \\dfrac{4}{5}$이다. 또 $\\triangle ACH \\sim \\triangle BCA$이므로 $y = \\angle ABC$이고 $\\sin y = \\sin \\angle ABC = \\dfrac{\\overline{AC}}{\\overline{BC}} = \\dfrac{12}{15} = \\dfrac{4}{5}$이다. 따라서 $\\cos x + \\sin y = \\dfrac{4}{5} + \\dfrac{4}{5} = \\dfrac{8}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 수선으로 나뉜 두 닮음 삼각형에서 각을 옮겨 삼각비 합을 구한다.",
    "primaryMethod": "$x = \\angle ACB$, $y = \\angle ABC$로 각을 옮긴 뒤 큰 삼각형에서 $\\cos x, \\sin y$를 구한다.",
    "decisiveStep": "$\\overline{BC}=15$를 구하고 $\\cos x = \\sin y = \\frac{12}{15}$를 더한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q04-problem.svg",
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선 분할을 이용한 사각형의 넓이",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비의활용",
      "사각형의넓이"
    ],
    "content": "다음 그림과 같은 볼록사각형 $ABCD$에서 $\\overline{AB} = \\overline{BC} = 10\\text{ cm}$, $\\overline{AD} = \\overline{DC}$이고 $\\angle ABC = 60^\\circ$, $\\angle ADC = 90^\\circ$일 때, $\\square ABCD$의 넓이는?",
    "choices": [
      "$25\\sqrt{3}\\text{ cm}^2$",
      "$(25\\sqrt{3} + 12\\sqrt{2})\\text{ cm}^2$",
      "$(25\\sqrt{3} + 25)\\text{ cm}^2$",
      "$(25\\sqrt{3} + 50)\\text{ cm}^2$",
      "$(50\\sqrt{3} + 25)\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "대각선 $AC$를 그어 $\\square ABCD$를 $\\triangle ABC$와 $\\triangle ADC$로 나눈다. $\\overline{AB} = \\overline{BC} = 10\\text{ cm}$이고 $\\angle ABC = 60^\\circ$이므로 $\\triangle ABC$는 한 변의 길이가 $10\\text{ cm}$인 정삼각형이고 $\\overline{AC} = 10\\text{ cm}$이다. 따라서 $\\triangle ABC = \\dfrac{1}{2} \\times 10 \\times 10 \\times \\sin 60^\\circ = 25\\sqrt{3}\\text{ (cm}^2\\text{)}$이다. $\\triangle ADC$는 $\\angle ADC = 90^\\circ$, $\\overline{AD} = \\overline{DC}$인 직각이등변삼각형이므로 $\\overline{AD} = \\overline{DC} = \\dfrac{10}{\\sqrt{2}} = 5\\sqrt{2}\\text{ (cm)}$이고 $\\triangle ADC = \\dfrac{1}{2} \\times 5\\sqrt{2} \\times 5\\sqrt{2} = 25\\text{ (cm}^2\\text{)}$이다. 따라서 $\\square ABCD$의 넓이는 $(25\\sqrt{3} + 25)\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선으로 정삼각형과 직각이등변삼각형으로 분할하여 각각의 넓이를 합산한다.",
    "primaryMethod": "대각선 $AC$를 그어 정삼각형과 직각이등변삼각형의 넓이를 따로 구해 더한다.",
    "decisiveStep": "$\\overline{AC}=10$으로부터 $\\overline{AD}=\\overline{DC}=5\\sqrt{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_ISOSCELES_RIGHT_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q05-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO_APPLICATION"
    ],
    "rpmPrimaryRecordId": "M3-RPM-062",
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 수선과 변의 길이 연쇄",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "특수각"
    ],
    "content": "다음 그림과 같이 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AD} \\perp \\overline{BC}$이고 $\\angle B = 60^\\circ$, $\\overline{AC} = 6\\sqrt{3}\\text{ cm}$이다. $\\overline{AB} = x\\text{ cm}$, $\\overline{BD} = y\\text{ cm}$, $\\overline{AD} = z\\text{ cm}$일 때, $z^2 + xy$의 값은?",
    "choices": [
      "$45$",
      "$48$",
      "$54$",
      "$60$",
      "$63$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $ABC$에서 $\\angle B = 60^\\circ$, $\\overline{AC} = 6\\sqrt{3}\\text{ cm}$이므로 $x = \\overline{AB} = \\dfrac{\\overline{AC}}{\\tan 60^\\circ} = \\dfrac{6\\sqrt{3}}{\\sqrt{3}} = 6$이다. 직각삼각형 $ABD$에서 $\\angle B = 60^\\circ$이므로 $y = \\overline{BD} = \\overline{AB}\\cos 60^\\circ = 6 \\times \\dfrac{1}{2} = 3$, $z = \\overline{AD} = \\overline{AB}\\sin 60^\\circ = 6 \\times \\dfrac{\\sqrt{3}}{2} = 3\\sqrt{3}$이다. 따라서 $z^2 + xy = (3\\sqrt{3})^2 + 6 \\times 3 = 27 + 18 = 45$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 직각삼각형에서 한 변을 먼저 구한 뒤 작은 직각삼각형의 두 변을 연쇄적으로 구한다.",
    "primaryMethod": "$\\triangle ABC$에서 $x$를 구한 뒤 $\\triangle ABD$에서 $y, z$를 구한다.",
    "decisiveStep": "$x = \\frac{6\\sqrt{3}}{\\tan 60^\\circ} = 6$",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q06-problem.svg",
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "단위 사분원에서 삼각비 선분 대응",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $1$인 사분원에서 선분 $OC$와 호의 교점을 $A$라 하자. $\\angle AOB = 35^\\circ$이고 $\\overline{AB} \\approx 0.57$, $\\overline{OB} \\approx 0.82$, $\\overline{CD} \\approx 0.70$일 때, $\\cos 35^\\circ + \\tan 35^\\circ$의 근삿값을 주어진 수치로 계산하면? (단, $\\overline{AB} \\perp \\overline{OD}$, $\\overline{CD} \\perp \\overline{OD}$이고 세 점 $O, A, C$는 한 직선 위에 있다.)",
    "choices": [
      "$1.27$",
      "$1.39$",
      "$1.47$",
      "$1.50$",
      "$1.52$"
    ],
    "answer": "⑤",
    "solution": "반지름의 길이가 $1$이므로 $\\overline{OA} = \\overline{OD} = 1$이다. 직각삼각형 $OAB$에서 $\\cos 35^\\circ = \\dfrac{\\overline{OB}}{\\overline{OA}} = \\overline{OB} \\approx 0.82$이고, 직각삼각형 $ODC$에서 $\\tan 35^\\circ = \\dfrac{\\overline{CD}}{\\overline{OD}} = \\overline{CD} \\approx 0.70$이다. 따라서 $\\cos 35^\\circ + \\tan 35^\\circ \\approx 0.82 + 0.70 = 1.52$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원에서 코사인과 탄젠트에 대응하는 선분 길이를 정확히 구분해 더한다.",
    "primaryMethod": "$\\cos 35^\\circ = \\overline{OB}$, $\\tan 35^\\circ = \\overline{CD}$로 읽어 더한다.",
    "decisiveStep": "$\\overline{OA} = \\overline{OD} = 1$ 확인",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q07-problem.svg",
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선 보조선을 이용한 45°·30° 분할 역산",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비의활용",
      "보조선"
    ],
    "content": "다음 그림과 같이 $\\angle ABC = 90^\\circ$, $\\angle BAC = 45^\\circ$인 직각삼각형 $ABC$의 빗변 $AC$ 위의 점 $D$에 대하여 $\\angle DBC = 30^\\circ$이고 $\\overline{BC} = (6 + 6\\sqrt{3})\\text{ cm}$일 때, $\\overline{BD}$의 길이는?",
    "choices": [
      "$6\\text{ cm}$",
      "$6\\sqrt{2}\\text{ cm}$",
      "$6\\sqrt{3}\\text{ cm}$",
      "$12\\text{ cm}$",
      "$8\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "점 $D$에서 변 $BC$에 내린 수선의 발을 $F$라 하고 $\\overline{DF} = x\\text{ cm}$라 하자. 직각삼각형 $ABC$에서 $\\angle ABC = 90^\\circ$, $\\angle BAC = 45^\\circ$이므로 $\\angle C = 45^\\circ$이다. 직각삼각형 $DFC$에서 $\\overline{FC} = \\overline{DF} = x\\text{ cm}$이고, 직각삼각형 $BDF$에서 $\\angle DBF = 30^\\circ$이므로 $\\overline{BF} = \\dfrac{x}{\\tan 30^\\circ} = x\\sqrt{3}\\text{ cm}$이다. 따라서 $\\overline{BC} = \\overline{BF} + \\overline{FC} = x(\\sqrt{3} + 1) = 6 + 6\\sqrt{3}$이므로 $x = 6$이다. 직각삼각형 $BDF$에서 $\\overline{BD} = \\dfrac{\\overline{DF}}{\\sin 30^\\circ} = \\dfrac{6}{\\frac{1}{2}} = 12\\text{ (cm)}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선 보조선을 긋고 미지수 $x$로 $\\overline{BC}$를 나타내어 역산한다.",
    "primaryMethod": "점 $D$에서 $\\overline{BC}$에 수선 $DF$를 내려 두 특수각 직각삼각형을 $x$로 표현한다.",
    "decisiveStep": "$x(\\sqrt{3}+1) = 6(1+\\sqrt{3}) \\implies x=6$",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q08-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO_APPLICATION"
    ],
    "rpmPrimaryRecordId": "M3-RPM-065",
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "중심거리가 같은 현과 외접원 역산",
    "category": "원과 직선",
    "tags": [
      "현의길이",
      "정삼각형"
    ],
    "content": "다음 그림과 같이 넓이가 $27\\pi\\text{ cm}^2$인 원 $O$에 내접하는 $\\triangle ABC$에서 $\\overline{OD} \\perp \\overline{AB}$, $\\overline{OE} \\perp \\overline{BC}$, $\\overline{OF} \\perp \\overline{CA}$이고 $\\overline{OD} = \\overline{OE} = \\overline{OF}$일 때, $\\triangle ABC$의 둘레의 길이는?",
    "choices": [
      "$27\\text{ cm}$",
      "$18\\sqrt{3}\\text{ cm}$",
      "$36\\text{ cm}$",
      "$24\\sqrt{3}\\text{ cm}$",
      "$54\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "원 $O$의 반지름의 길이를 $R\\text{ cm}$라 하면 $\\pi R^2 = 27\\pi$이므로 $R = 3\\sqrt{3}\\text{ cm}$이다. 한 원에서 중심으로부터 같은 거리에 있는 현의 길이는 같으므로 $\\overline{AB} = \\overline{BC} = \\overline{CA}$이고 $\\triangle ABC$는 정삼각형이다. 직각삼각형 $OAD$에서 $\\angle OAD = 30^\\circ$, $\\overline{OA} = 3\\sqrt{3}\\text{ cm}$이므로 $\\overline{AD} = 3\\sqrt{3}\\cos 30^\\circ = 3\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{9}{2}\\text{ (cm)}$이다. $\\overline{OD} \\perp \\overline{AB}$이므로 $\\overline{AB} = 2\\overline{AD} = 9\\text{ cm}$이고, $\\triangle ABC$의 둘레의 길이는 $3 \\times 9 = 27\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이로부터 반지름을 구한 뒤 중심거리 상등 조건으로 정삼각형 둘레를 역산한다.",
    "primaryMethod": "외접원 반지름 $3\\sqrt{3}$에서 $\\overline{AD} = R\\cos 30^\\circ$로 한 변의 길이를 구한다.",
    "decisiveStep": "$\\overline{OD}=\\overline{OE}=\\overline{OF}$로 정삼각형 판별",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q09-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "삼각형 내접원의 접선 길이 비",
    "category": "원과 직선",
    "tags": [
      "원의접선",
      "내접원"
    ],
    "content": "다음 그림에서 $\\triangle ABC$는 원 $O$에 외접하고, 세 점 $P, Q, R$은 각각 $\\triangle ABC$의 세 변 $AB, BC, CA$와 원 $O$의 접점이다. $\\overline{AB} = 10\\text{ cm}$, $\\overline{BC} = 14\\text{ cm}$, $\\overline{CA} = 12\\text{ cm}$일 때, $\\dfrac{\\overline{AP}}{\\overline{BQ}}$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "②",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{AP} = \\overline{AR} = x$, $\\overline{BP} = \\overline{BQ} = y$, $\\overline{CQ} = \\overline{CR} = z$라 하자. 그러면 $x + y = 10$, $y + z = 14$, $z + x = 12$이다. 세 식을 모두 더하면 $2(x + y + z) = 36$이므로 $x + y + z = 18$이다. 따라서 $x = 18 - 14 = 4$, $y = 18 - 12 = 6$이므로 $\\dfrac{\\overline{AP}}{\\overline{BQ}} = \\dfrac{4}{6} = \\dfrac{2}{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 길이가 주어진 외접 삼각형에서 접선 길이 연립방정식을 풀어 비를 구한다.",
    "primaryMethod": "$x+y=10, y+z=14, z+x=12$를 더해 $x+y+z=18$을 구한다.",
    "decisiveStep": "$x=4, y=6$",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_SYSTEM_OF_EQUATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q10-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "호의 길이와 원주각·중심각 비례",
    "category": "원주각",
    "tags": [
      "원주각",
      "중심각",
      "호의길이"
    ],
    "content": "다음 그림의 원 $O$에서 $\\stackrel{\\frown}{AB} = 9\\text{ cm}$, $\\stackrel{\\frown}{CD} = 5\\text{ cm}$이고 호 $AB$에 대한 원주각 $\\angle APB = 27^\\circ$일 때, 호 $CD$에 대한 중심각 $\\angle COD$의 크기는?",
    "choices": [
      "$15^\\circ$",
      "$18^\\circ$",
      "$24^\\circ$",
      "$27^\\circ$",
      "$30^\\circ$"
    ],
    "answer": "⑤",
    "solution": "같은 호 $AB$에 대한 중심각의 크기는 원주각의 크기의 $2$배이므로 $\\angle AOB = 2 \\times 27^\\circ = 54^\\circ$이다. 한 원에서 호의 길이는 중심각의 크기에 정비례하므로 $\\angle COD = 54^\\circ \\times \\dfrac{5}{9} = 30^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각을 중심각으로 바꾼 뒤 호의 길이 비로 다른 호의 중심각을 구한다.",
    "primaryMethod": "$\\angle AOB = 2\\angle APB = 54^\\circ$를 구해 $5:9$ 비례식을 적용한다.",
    "decisiveStep": "$\\angle AOB = 54^\\circ$",
    "crossConceptKeys": [
      "CC_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q11-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "접선과 현이 이루는 각과 중심각",
    "category": "원주각",
    "tags": [
      "접현각",
      "중심각",
      "원주각"
    ],
    "content": "다음 그림에서 직선 $AT$가 원 $O$의 접선이고, 점 $A$는 그 접점이다. $\\angle x = \\angle ACB$, $\\angle y = \\angle AOB$라 할 때, $\\angle x + \\angle y = 144^\\circ$이면 $\\angle OAB$의 크기는?",
    "choices": [
      "$96^\\circ$",
      "$72^\\circ$",
      "$54^\\circ$",
      "$48^\\circ$",
      "$42^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\angle y = \\angle AOB$는 호 $AB$에 대한 중심각이고 $\\angle x = \\angle ACB$는 같은 호 $AB$에 대한 원주각이므로 $\\angle y = 2\\angle x$이다. 이를 $\\angle x + \\angle y = 144^\\circ$에 대입하면 $3\\angle x = 144^\\circ$이므로 $\\angle x = 48^\\circ$, $\\angle y = 96^\\circ$이다. $\\triangle OAB$는 $\\overline{OA} = \\overline{OB}$인 이등변삼각형이므로 $\\angle OAB = \\dfrac{180^\\circ - 96^\\circ}{2} = 42^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각과 원주각의 합의 조건으로 각을 구한 뒤 이등변삼각형의 밑각을 구한다.",
    "primaryMethod": "$\\angle y = 2\\angle x$를 대입해 $\\angle AOB = 96^\\circ$를 얻고 이등변삼각형 $\\triangle OAB$의 밑각을 구한다.",
    "decisiveStep": "$3\\angle x = 144^\\circ \\implies \\angle y = 96^\\circ$",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q12-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 내부 두 현의 교차와 이차방정식",
    "category": "원의 성질",
    "tags": [
      "원주각",
      "닮음",
      "이차방정식"
    ],
    "content": "다음 그림의 원에서 두 현 $AB, CD$가 점 $P$에서 만나고 $\\overline{AP} = 6$, $\\overline{PB} = 4$, $\\overline{CD} = 11$이다. $\\overline{CP} < \\overline{PD}$일 때, $\\overline{CP}$의 길이는?",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$\\angle APC = \\angle DPB$(맞꼭지각)이고 같은 호 $AD$에 대한 원주각으로 $\\angle ACP = \\angle DBP$이므로 $\\triangle APC \\sim \\triangle DPB$ (AA 닮음)이다. 따라서 $\\overline{AP} \\times \\overline{PB} = \\overline{CP} \\times \\overline{PD}$이다. $\\overline{CP} = x$라 하면 $\\overline{PD} = 11 - x$이므로 $x(11 - x) = 6 \\times 4 = 24$, 즉 $x^2 - 11x + 24 = 0$이다. $(x - 3)(x - 8) = 0$에서 $x = 3$ 또는 $x = 8$이고, $\\overline{CP} < \\overline{PD}$이므로 $\\overline{CP} = 3$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 내부 두 현의 닮음 비례식과 선분 길이 합 조건을 연립해 이차방정식을 푼다.",
    "primaryMethod": "$\\overline{CP}=x$, $\\overline{PD}=11-x$로 두고 $x(11-x)=24$를 푼다.",
    "decisiveStep": "$\\overline{CP}<\\overline{PD}$ 조건으로 근을 선택한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q13-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_PROPERTY"
    ],
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "내접원 반지름과 각의 이등분선 역산",
    "category": "원과 직선",
    "tags": [
      "내접원",
      "피타고라스정리",
      "각의이등분선"
    ],
    "content": "다음 그림에서 원 $O$는 $\\angle C = 90^\\circ$인 직각삼각형 $ABC$의 내접원이고, $\\angle A$의 이등분선은 원 $O$의 중심과 $\\overline{BC}$ 위의 점 $D$를 지난다. 내접원 $O$의 반지름의 길이가 $3\\text{ cm}$이고 $\\overline{BD} : \\overline{CD} = 5 : 3$일 때, $\\overline{BD}$의 길이는?",
    "choices": [
      "$6\\text{ cm}$",
      "$\\dfrac{15}{2}\\text{ cm}$",
      "$8\\text{ cm}$",
      "$\\dfrac{17}{2}\\text{ cm}$",
      "$9\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{AD}$가 $\\angle A$의 이등분선이므로 내각의 이등분선 정리에 의하여 $\\overline{AB} : \\overline{AC} = \\overline{BD} : \\overline{CD} = 5 : 3$이다. $\\overline{AB} = 5k$, $\\overline{AC} = 3k$ ($k > 0$)라 하면 직각삼각형 $ABC$에서 피타고라스 정리에 의하여 $\\overline{BC} = \\sqrt{(5k)^2 - (3k)^2} = 4k$이다. 직각삼각형 $ABC$의 내접원 반지름의 길이를 $r$라 하면 $2r = \\overline{AC} + \\overline{BC} - \\overline{AB} = 3k + 4k - 5k = 2k$이므로 $k = r = 3$이다. 따라서 $\\overline{BC} = 4 \\times 3 = 12\\text{ cm}$이고, $\\overline{BD} = 12 \\times \\dfrac{5}{5 + 3} = \\dfrac{15}{2}\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접원 반지름과 내각의 이등분선 비로부터 삼각형의 세 변과 분할 선분을 역산한다.",
    "primaryMethod": "$3k, 4k, 5k$와 내접원 반지름 공식 $2r = 3k+4k-5k$를 연결해 $k=3$을 찾는다.",
    "decisiveStep": "$r = k = 3$",
    "crossConceptKeys": [
      "CC_INSCRIBED_CIRCLE",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q14-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "정사각형 내 두 사분원과 접하는 원의 한 변 역산",
    "category": "원과 직선",
    "tags": [
      "원의접선",
      "피타고라스정리"
    ],
    "content": "다음 그림과 같이 정사각형 $ABCD$에서 $\\overline{AB}$를 반지름으로 하고 두 점 $B, C$를 각각 중심으로 하는 두 사분원을 그렸다. 원 $O$가 $\\stackrel{\\frown}{AC}$, $\\stackrel{\\frown}{BD}$, $\\overline{BC}$에 동시에 접하며 두 사분원의 내부에 있고 원 $O$의 반지름의 길이가 $3\\text{ cm}$일 때, 정사각형 $ABCD$의 한 변의 길이는?",
    "choices": [
      "$8\\text{ cm}$",
      "$9\\text{ cm}$",
      "$10\\text{ cm}$",
      "$11\\text{ cm}$",
      "$12\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "정사각형 $ABCD$의 한 변의 길이를 $a\\text{ cm}$라 하자. 원 $O$는 반지름이 $a\\text{ cm}$이고 중심이 각각 $B, C$인 두 사분원에 안쪽에서 접하므로 $\\overline{BO} = \\overline{CO} = a - 3$이다. 따라서 점 $O$는 $\\overline{BC}$의 수직이등분선 위에 있다. $\\overline{BC}$의 중점을 $M$이라 하면 $\\overline{BM} = \\dfrac{a}{2}$이고 $\\overline{OM} = 3$, $\\angle BMO = 90^\\circ$이다. 직각삼각형 $BMO$에서 피타고라스 정리에 의하여 $(a - 3)^2 = \\left(\\dfrac{a}{2}\\right)^2 + 3^2$이므로 $a^2 - 6a + 9 = \\dfrac{a^2}{4} + 9$, 즉 $\\dfrac{3}{4}a^2 - 6a = 0$이다. $a > 0$이므로 $a = 8\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접 원의 반지름이 주어졌을 때 피타고라스 방정식을 세워 정사각형의 한 변을 역산한다.",
    "primaryMethod": "$\\overline{BO} = a - 3$, $\\overline{BM} = \\frac{a}{2}$로 직각삼각형 $BMO$의 피타고라스 방정식을 세운다.",
    "decisiveStep": "$\\frac{3}{4}a^2 - 6a = 0 \\implies a = 8$",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q15-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "작은 원의 접선과 큰 원의 현 분할 길이",
    "category": "원과 직선",
    "tags": [
      "원의접선",
      "현의수직이등분선"
    ],
    "content": "그림에서 선분 $AB$는 원 $O$의 지름이다. 원 $R$은 원 $O$의 반지름 $\\overline{OB}$를 지름으로 하는 원이다. 선분 $AP$는 원 $R$의 접선(점 $P$는 접점)이고 직선 $AP$가 원 $O$와 다시 만나는 점을 $Q$라 하자. $\\overline{OA} = 9$일 때, $\\overline{PQ}$의 길이는?",
    "choices": [
      "$2\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$9\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "원 $O$의 반지름이 $\\overline{OA} = \\overline{OB} = 9$이므로 원 $R$의 반지름은 $\\overline{OR} = \\overline{RP} = \\dfrac{9}{2}$이고 $\\overline{AR} = 9 + \\dfrac{9}{2} = \\dfrac{27}{2}$이다. 직각삼각형 $ARP$에서 $\\overline{AP} = \\sqrt{\\left(\\dfrac{27}{2}\\right)^2 - \\left(\\dfrac{9}{2}\\right)^2} = \\sqrt{162} = 9\\sqrt{2}$이다. $\\theta = \\angle OAP = \\angle OAQ$라 하면 $\\cos\\theta = \\dfrac{\\overline{AP}}{\\overline{AR}} = \\dfrac{9\\sqrt{2}}{\\frac{27}{2}} = \\dfrac{2\\sqrt{2}}{3}$이다. 중심 $O$에서 현 $AQ$에 내린 수선의 발을 $M$이라 하면 $\\overline{AM} = \\overline{OA}\\cos\\theta = 9 \\times \\dfrac{2\\sqrt{2}}{3} = 6\\sqrt{2}$이므로 $\\overline{AQ} = 2\\overline{AM} = 12\\sqrt{2}$이다. 따라서 $\\overline{PQ} = \\overline{AQ} - \\overline{AP} = 12\\sqrt{2} - 9\\sqrt{2} = 3\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이와 현의 길이를 각각 구한 뒤 두 선분의 차를 구한다.",
    "primaryMethod": "$\\overline{AP} = 9\\sqrt{2}$와 $\\cos\\theta = \\frac{2\\sqrt{2}}{3}$로 $\\overline{AQ} = 12\\sqrt{2}$를 구해 뺀다.",
    "decisiveStep": "$\\overline{PQ} = \\overline{AQ} - \\overline{AP}$",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY",
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q16-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "직교하는 두 현과 호의 길이 차",
    "category": "원주각",
    "tags": [
      "원주각",
      "호의길이"
    ],
    "content": "다음 그림에서 반지름의 길이가 $15$인 원 $O$의 두 현 $AB$와 $CD$가 이루는 각은 $90^\\circ$이고 $\\stackrel{\\frown}{AD} : \\stackrel{\\frown}{CB} = 2 : 3$일 때, $\\stackrel{\\frown}{CB} - \\stackrel{\\frown}{AD}$의 값은?",
    "choices": [
      "$2\\pi$",
      "$3\\pi$",
      "$4\\pi$",
      "$5\\pi$",
      "$6\\pi$"
    ],
    "answer": "②",
    "solution": "두 현 $AB, CD$의 교점을 $E$라 하면 직각삼각형 $EBD$에서 $\\angle EBD + \\angle BDE = 90^\\circ$이다. 이 두 각은 각각 호 $AD$와 호 $CB$에 대한 원주각이므로 두 호에 대한 중심각의 합은 $2 \\times 90^\\circ = 180^\\circ$이다. 따라서 두 호의 길이의 합은 원둘레의 절반과 같으므로 $\\stackrel{\\frown}{AD} + \\stackrel{\\frown}{CB} = \\pi \\times 15 = 15\\pi$이다. $\\stackrel{\\frown}{AD} : \\stackrel{\\frown}{CB} = 2 : 3$이므로 $\\stackrel{\\frown}{AD} = 6\\pi$, $\\stackrel{\\frown}{CB} = 9\\pi$이고 $\\stackrel{\\frown}{CB} - \\stackrel{\\frown}{AD} = 9\\pi - 6\\pi = 3\\pi$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직교하는 두 현의 성질로 두 호의 합이 반원 둘레임을 확인한 뒤 비례배분한다.",
    "primaryMethod": "$\\stackrel{\\frown}{AD} + \\stackrel{\\frown}{CB} = 15\\pi$를 $2:3$으로 비례배분해 차를 구한다.",
    "decisiveStep": "중심각 합 $= 180^\\circ$",
    "crossConceptKeys": [
      "CC_CIRCLE_CIRCUMFERENCE",
      "CC_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q17-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-080",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원주각 삼각비와 외접원의 넓이 역산",
    "category": "원주각",
    "tags": [
      "원주각",
      "삼각비",
      "지름보조선"
    ],
    "content": "다음 그림과 같이 원 $O$에 내접하는 $\\triangle ABC$에서 $\\angle A$는 예각이고 $\\overline{BC} = 16$이고 $\\sin A = \\dfrac{4}{5}$일 때, 원 $O$의 넓이는?",
    "choices": [
      "$64\\pi$",
      "$81\\pi$",
      "$90\\pi$",
      "$100\\pi$",
      "$144\\pi$"
    ],
    "answer": "④",
    "solution": "원 $O$에서 점 $B$와 중심 $O$를 지나는 지름 $\\overline{BD}$를 그으면 지름에 대한 원주각은 $90^\\circ$이므로 $\\angle BCD = 90^\\circ$이고, 같은 호 $BC$에 대한 원주각의 크기는 같으므로 $\\angle A = \\angle BDC$이다. 직각삼각형 $BCD$에서 $\\sin A = \\sin \\angle BDC = \\dfrac{\\overline{BC}}{\\overline{BD}} = \\dfrac{16}{\\overline{BD}} = \\dfrac{4}{5}$이므로 지름 $\\overline{BD} = 20$이다. 따라서 원 $O$의 반지름의 길이는 $10$이고, 원 $O$의 넓이는 $\\pi \\times 10^2 = 100\\pi$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름 보조선을 그어 삼각비로부터 외접원의 지름과 넓이를 역산한다.",
    "primaryMethod": "지름 $\\overline{BD}$를 그어 $\\dfrac{16}{\\overline{BD}} = \\dfrac{4}{5}$로부터 반지름 $10$을 구한다.",
    "decisiveStep": "$\\overline{BD} = 20$",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q18-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-076",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원에 내접하는 사각형과 연장선 교점각 역산",
    "category": "원주각",
    "tags": [
      "내접사각형",
      "외각"
    ],
    "content": "다음 그림에서 사각형 $ABCD$가 원에 내접하고 두 직선 $AB, DC$의 교점을 $E$, 두 직선 $AD, BC$의 교점을 $F$라 하자. 각 직선 위의 점은 $B,A,E$ 순, $C,D,E$ 순, $A,D,F$ 순, $B,C,F$ 순이다. $\\angle ADC = 118^\\circ$, $\\angle E = 26^\\circ$일 때, $\\angle F$의 크기는?",
    "choices": [
      "$20^\\circ$",
      "$24^\\circ$",
      "$26^\\circ$",
      "$28^\\circ$",
      "$30^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\angle DAB = a$, $\\angle BCD = c$라 하자. $\\triangle EAD$에서 내각의 합은 $180^\\circ$이므로 $26^\\circ + (180^\\circ - a) + (180^\\circ - 118^\\circ) = 180^\\circ$에서 $a = 88^\\circ$이다. 원에 내접하는 사각형에서 마주 보는 두 내각의 합은 $180^\\circ$이므로 $c = 180^\\circ - 88^\\circ = 92^\\circ$이다. $\\triangle DCF$에서 $\\angle FDC = 180^\\circ - 118^\\circ = 62^\\circ$, $\\angle FCD = 180^\\circ - 92^\\circ = 88^\\circ$이므로 $\\angle F = 180^\\circ - (62^\\circ + 88^\\circ) = 30^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 대각 성질과 삼각형 내각의 합을 차례로 적용해 외부 교각을 구한다.",
    "primaryMethod": "$\\triangle EAD$에서 $\\angle DAB = 88^\\circ$를 구하고 내접사각형 성질로 $\\angle BCD = 92^\\circ$를 찾는다.",
    "decisiveStep": "$a = 88^\\circ, c = 92^\\circ$",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q19-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-077",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "수선 특수각 판별과 외접원 넓이",
    "category": "원주각",
    "tags": [
      "원주각",
      "중심각",
      "피타고라스정리"
    ],
    "content": "다음 그림에서 원 $O$에 내접하는 $\\triangle ABC$에서 점 $H$는 변 $BC$ 위에 있고 $\\overline{AH} \\perp \\overline{BC}$이고 $\\overline{AB} = 10$, $\\overline{AC} = 16$, $\\overline{BH} = 6$일 때, 원 $O$의 넓이는?",
    "choices": [
      "$64\\pi$",
      "$80\\pi$",
      "$100\\pi$",
      "$121\\pi$",
      "$128\\pi$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $ABH$에서 피타고라스 정리에 의하여 $\\overline{AH} = \\sqrt{\\overline{AB}^2 - \\overline{BH}^2} = \\sqrt{10^2 - 6^2} = 8$이다. 직각삼각형 $ACH$에서 $\\overline{AC} = 16$, $\\overline{AH} = 8$이므로 $\\sin C = \\dfrac{\\overline{AH}}{\\overline{AC}} = \\dfrac{8}{16} = \\dfrac{1}{2}$이고 $\\angle ACB = 30^\\circ$이다. 호 $AB$에 대한 중심각 $\\angle AOB$는 원주각 $\\angle ACB$의 $2$배이므로 $\\angle AOB = 60^\\circ$이다. $\\overline{OA} = \\overline{OB}$이므로 $\\triangle AOB$는 한 변의 길이가 $\\overline{AB} = 10$인 정삼각형이고 원 $O$의 반지름은 $10$이다. 따라서 원 $O$의 넓이는 $\\pi \\times 10^2 = 100\\pi$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 높이를 구한 뒤 30° 특수각을 판별해 정삼각형 중심각으로 외접원 넓이를 구한다.",
    "primaryMethod": "$\\overline{AH}=8$을 구해 $\\angle ACB = 30^\\circ$, $\\angle AOB = 60^\\circ$ 정삼각형을 도출한다.",
    "decisiveStep": "$\\triangle AOB$는 정삼각형이므로 $r = \\overline{AB} = 10$",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q20-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-075",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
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
    "layoutTag": "FULL",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선 분할을 이용한 두 지점 사이 거리 측정",
    "category": "삼각비의 활용",
    "tags": [
      "서술형",
      "삼각비의활용",
      "거리측정"
    ],
    "content": "[서술형 1] 다음 그림과 같이 연못의 가장자리에 있는 두 지점 $A, C$와 지점 $A$에서 $10\\sqrt{2}\\text{ m}$ 떨어진 지점 $B$에 대하여 $\\angle BAC = 105^\\circ$, $\\angle ABC = 45^\\circ$일 때, 다음을 구하여라. (단, 점 $H$는 꼭짓점 $A$에서 변 $BC$에 내린 수선의 발이다.)<br>(1) $\\angle CAH$의 크기 (1점)<br>(2) $\\overline{AH}$의 길이 (2점)<br>(3) $\\overline{AC}$의 길이 (2점)",
    "choices": [],
    "answer": "(1) $60^\\circ$, (2) $10\\text{ m}$, (3) $20\\text{ m}$",
    "solution": "(1) $\\triangle ABC$의 세 내각의 합은 $180^\\circ$이므로 $\\angle ACB = 180^\\circ - (105^\\circ + 45^\\circ) = 30^\\circ$이다. $\\overline{AH} \\perp \\overline{BC}$이므로 직각삼각형 $ACH$에서 $\\angle CAH = 90^\\circ - 30^\\circ = 60^\\circ$이다. (2) 직각삼각형 $ABH$에서 $\\overline{AB} = 10\\sqrt{2}\\text{ m}$, $\\angle ABH = 45^\\circ$이므로 $\\overline{AH} = \\overline{AB}\\sin 45^\\circ = 10\\sqrt{2} \\times \\dfrac{\\sqrt{2}}{2} = 10\\text{ (m)}$이다. (3) 직각삼각형 $ACH$에서 $\\angle ACB = 30^\\circ$이므로 $\\overline{AC} = \\dfrac{\\overline{AH}}{\\sin 30^\\circ} = \\dfrac{10}{\\frac{1}{2}} = 20\\text{ (m)}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선으로 45°와 30° 직각삼각형을 분리하여 높이와 거리를 순차적으로 구한다.",
    "primaryMethod": "$\\angle ACB = 30^\\circ$를 구한 뒤 $\\triangle ABH$와 $\\triangle ACH$에 삼각비를 적용한다.",
    "decisiveStep": "$\\overline{AH} = 10\\sqrt{2}\\sin 45^\\circ = 10$",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q21-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO_APPLICATION"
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
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "FULL",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "외접사각형 대변의 합과 비례배분",
    "category": "원과 직선",
    "tags": [
      "서술형",
      "외접사각형"
    ],
    "content": "[서술형 2] 다음 그림에서 $\\square ABCD$는 원 $O$에 외접하고, 네 점 $P, Q, R, S$는 그 접점이다. $\\overline{AD} = 14\\text{ cm}$, $\\overline{BC} = 22\\text{ cm}$이고 $\\overline{AB} : \\overline{CD} = 4 : 5$일 때, $\\overline{AB}$와 $\\overline{CD}$의 길이를 각각 구하여라. (7점)",
    "choices": [],
    "answer": "$\\overline{AB} = 16\\text{ cm},\\quad \\overline{CD} = 20\\text{ cm}$",
    "solution": "원에 외접하는 사각형에서 두 쌍의 대변의 길이의 합은 같으므로 $\\overline{AB} + \\overline{CD} = \\overline{AD} + \\overline{BC} = 14 + 22 = 36\\text{ (cm)}$이다. $\\overline{AB} : \\overline{CD} = 4 : 5$이므로 $\\overline{AB} = 4k$, $\\overline{CD} = 5k$ ($k > 0$)라 하면 $4k + 5k = 36$에서 $9k = 36$, $k = 4$이다. 따라서 $\\overline{AB} = 16\\text{ cm}$, $\\overline{CD} = 20\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접사각형의 대변 합 성질과 비례배분을 결합해 두 변을 구한다.",
    "primaryMethod": "$\\overline{AB} + \\overline{CD} = \\overline{AD} + \\overline{BC}$에 $4:5$ 비례배분을 적용한다.",
    "decisiveStep": "$9k = 36 \\implies k = 4$",
    "crossConceptKeys": [
      "CC_CIRCUMSCRIBED_POLYGON",
      "CC_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q22-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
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
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "FULL",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "이등변삼각형 원주각 전이와 닮음 역산",
    "category": "원주각",
    "tags": [
      "서술형",
      "원주각",
      "닮음"
    ],
    "content": "[서술형 3] 다음 그림에서 점 $E$는 두 현 $AB, CD$의 교점이고 $\\overline{AC} = \\overline{AD}$이다. $\\overline{AC}$의 길이를 지름으로 하는 원의 넓이가 $25\\pi\\text{ cm}^2$이고 $\\overline{AE} = 4\\text{ cm}$일 때, $\\overline{BE}$의 길이를 구하여라. (8점)",
    "choices": [],
    "answer": "$21\\text{ cm}$",
    "solution": "$\\overline{AC}$를 지름으로 하는 원의 반지름의 길이를 $r\\text{ cm}$라 하면 $\\pi r^2 = 25\\pi$이므로 $r = 5\\text{ cm}$이고 $\\overline{AC} = 2r = 10\\text{ cm}$이다. $\\overline{AC} = \\overline{AD}$이므로 이등변삼각형 $ACD$에서 $\\angle ACD = \\angle ADC$이고, 같은 호 $AC$에 대한 원주각이므로 $\\angle ADC = \\angle ABC$이다. 즉 $\\angle ACE = \\angle ABC$이고 $\\angle CAE = \\angle CAB$(공통)이므로 $\\triangle ACE \\sim \\triangle ABC$ (AA 닮음)이다. 따라서 $\\dfrac{\\overline{AC}}{\\overline{AB}} = \\dfrac{\\overline{AE}}{\\overline{AC}}$, 즉 $\\overline{AC}^2 = \\overline{AB} \\times \\overline{AE}$이므로 $10^2 = \\overline{AB} \\times 4$에서 $\\overline{AB} = 25\\text{ cm}$이다. 따라서 $\\overline{BE} = \\overline{AB} - \\overline{AE} = 25 - 4 = 21\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_신흥중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름 원의 넓이에서 현 AC를 구하고 이등변삼각형과 원주각 닮음으로 BE를 역산한다.",
    "primaryMethod": "$\\angle ACE = \\angle ADC = \\angle ABC$로 $\\triangle ACE \\sim \\triangle ABC$를 보인다.",
    "decisiveStep": "$\\overline{AC}^2 = \\overline{AB} \\times \\overline{AE} \\implies \\overline{AB} = 25$",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/16_신흥중_2학기_기말_중3_유사2/q23-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-074",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  }
];
