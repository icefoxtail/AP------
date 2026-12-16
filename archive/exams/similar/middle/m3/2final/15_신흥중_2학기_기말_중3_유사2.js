window.examTitle = "15_신흥중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2015 신흥중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "15_신흥중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/15_신흥중_2학기_기말_중3_수학.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    4,
    1,
    5,
    2,
    4,
    5,
    3,
    3,
    5,
    4,
    2,
    4,
    1,
    2,
    2,
    3,
    3,
    5,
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "단위 사분원에서 삼각비 선분 대응 판별",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $1$인 사분원에서 항상 옳은 것은? (단, 중심은 $O$이고 점 $B$는 선분 $OD$와 호의 교점이며 $A$는 선분 $OC$ 위에 있다.  $\\overline{OB} = \\overline{OC} = 1$, $\\overline{BA} \\perp \\overline{OC}$, $\\overline{DC} \\perp \\overline{OC}$이고 $\\angle AOB = x$, $\\angle ABO = y$이다.)",
    "choices": [
      "$\\sin x = \\overline{CD}$",
      "$\\cos x = \\overline{OC}$",
      "$\\sin y = \\overline{AB}$",
      "$\\tan y = \\dfrac{\\overline{OA}}{\\overline{AB}}$",
      "$\\tan x = \\overline{AB}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $OAB$에서 $\\overline{OB} = 1$이므로 $\\sin x = \\overline{AB}$, $\\cos x = \\overline{OA} \\neq \\overline{OC}$, $\\sin y = \\overline{OA}$이고, $\\tan y = \\dfrac{\\overline{OA}}{\\overline{AB}}$이다. 또 직각삼각형 $OCD$에서 $\\overline{OC} = 1$이므로 $\\tan x = \\overline{CD}$이다. 따라서 옳은 것은 $\\tan y = \\dfrac{\\overline{OA}}{\\overline{AB}}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름이 1인 사분원에서 기준각 x, y에 대한 삼각비 선분 대응 중 옳은 것을 고른다.",
    "primaryMethod": "$\\triangle OAB$에서 각 $y$의 대변이 $\\overline{OA}$, 밑변이 $\\overline{AB}$임을 확인한다.",
    "decisiveStep": "$\\tan y = \\frac{\\overline{OA}}{\\overline{AB}}$",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q01-problem.svg",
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
    "conceptClusterKey": "특수각 삼각비 등식의 참·거짓 판별",
    "category": "삼각비",
    "tags": [
      "특수각",
      "삼각비"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$\\cos 60^\\circ + \\sin 30^\\circ = \\tan 60^\\circ$",
      "$\\sin 30^\\circ = \\cos 60^\\circ$",
      "$\\sin^2 45^\\circ + \\cos^2 45^\\circ = 1$",
      "$\\tan 45^\\circ \\times \\sin 90^\\circ = 1$",
      "$\\cos 0^\\circ - \\sin 0^\\circ = 1$"
    ],
    "answer": "①",
    "solution": "$\\cos 60^\\circ + \\sin 30^\\circ = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$이고 $\\tan 60^\\circ = \\sqrt{3}$이므로 $1 \\neq \\sqrt{3}$이다. 나머지 네 식은 각각 $\\dfrac{1}{2}$, $\\dfrac{1}{2}+\\dfrac{1}{2}=1$, $1\\times 1=1$, $1-0=1$로 모두 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각과 0°·90°의 삼각비 값을 대입해 옳지 않은 등식을 찾는다.",
    "primaryMethod": "각 선지에 특수각 값을 대입해 좌변과 우변을 비교한다.",
    "decisiveStep": "$1 \\neq \\sqrt{3}$",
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "직각삼각형 변의 비와 삼각비 합",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "피타고라스정리"
    ],
    "content": "다음 그림과 같이 $\\angle B = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{BC} = 3\\overline{AB}$일 때, $\\cos A + \\sin C$의 값은?",
    "choices": [
      "$\\dfrac{3\\sqrt{10}}{5}$",
      "$1$",
      "$\\dfrac{3\\sqrt{10}}{10}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{\\sqrt{10}}{5}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{AB} = k$ ($k > 0$)라 하면 $\\overline{BC} = 3k$이고 피타고라스 정리에 의하여 $\\overline{AC} = \\sqrt{k^2 + (3k)^2} = \\sqrt{10}k$이다. 따라서 $\\cos A = \\dfrac{\\overline{AB}}{\\overline{AC}} = \\dfrac{1}{\\sqrt{10}} = \\dfrac{\\sqrt{10}}{10}$, $\\sin C = \\dfrac{\\overline{AB}}{\\overline{AC}} = \\dfrac{\\sqrt{10}}{10}$이므로 $\\cos A + \\sin C = \\dfrac{\\sqrt{10}}{10} + \\dfrac{\\sqrt{10}}{10} = \\dfrac{\\sqrt{10}}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 변의 길이 비로부터 빗변을 구한 뒤 두 예각의 삼각비 합을 계산한다.",
    "primaryMethod": "$\\overline{AB}=k, \\overline{BC}=3k$로 두고 $\\overline{AC}=\\sqrt{10}k$를 구한다.",
    "decisiveStep": "$\\cos A = \\sin C = \\frac{\\sqrt{10}}{10}$",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q03-problem.svg",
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
    "conceptClusterKey": "직각삼각형 닮음각 전이와 삼각비 합",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "닮음"
    ],
    "content": "다음 그림과 같이 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AB} = 15$, $\\overline{AC} = 8$이다. 점 $D,E$는 각각 두 변 $AB,BC$의 내부에 있고 $\\overline{BC} \\perp \\overline{DE}$이다. $\\angle BDE = x$일 때, $\\sin x + \\cos x$의 값은?",
    "choices": [
      "$\\dfrac{15}{17}$",
      "$\\dfrac{23}{17}$",
      "$\\dfrac{25}{17}$",
      "$\\dfrac{28}{17}$",
      "$2$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $ABC$에서 피타고라스 정리에 의하여 $\\overline{BC} = \\sqrt{15^2 + 8^2} = \\sqrt{289} = 17$이다. $\\overline{DE} \\perp \\overline{BC}$이므로 $\\triangle EBD \\sim \\triangle ABC$ (AA 닮음)이고 $x = \\angle BDE = \\angle ACB$이다. 따라서 $\\sin x = \\sin C = \\dfrac{15}{17}$, $\\cos x = \\cos C = \\dfrac{8}{17}$이므로 $\\sin x + \\cos x = \\dfrac{15}{17} + \\dfrac{8}{17} = \\dfrac{23}{17}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 빗변을 구하고 닮음각을 큰 삼각형으로 옮겨 삼각비 합을 구한다.",
    "primaryMethod": "$x = \\angle ACB$임을 확인하고 $\\overline{BC}=17$을 구해 $\\sin C + \\cos C$를 계산한다.",
    "decisiveStep": "$\\frac{15}{17} + \\frac{8}{17} = \\frac{23}{17}$",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q04-problem.svg",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 삼각비 식의 참·거짓 개수 판별",
    "category": "삼각비",
    "tags": [
      "특수각",
      "삼각비"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것은 모두 몇 개인가?<br>&lt;보기&gt;<br>ㄱ. $\\cos^2 30^\\circ + \\sin^2 45^\\circ = \\dfrac{5}{4}$<br>ㄴ. $\\tan 30^\\circ \\times \\tan 60^\\circ - \\sin 90^\\circ = 0$<br>ㄷ. $\\sin^2 45^\\circ - \\cos^2 60^\\circ = \\dfrac{1}{2}$<br>ㄹ. $(\\cos 30^\\circ + \\sin 60^\\circ)^2 = 3$<br>ㅁ. $\\sin 60^\\circ \\times \\cos 30^\\circ + \\tan 45^\\circ = \\dfrac{5}{4}$",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "④",
    "solution": "ㄱ. $\\dfrac{3}{4} + \\dfrac{1}{2} = \\dfrac{5}{4}$ (참)  ㄴ. $\\dfrac{1}{\\sqrt{3}} \\times \\sqrt{3} - 1 = 0$ (참)  ㄷ. $\\dfrac{1}{2} - \\dfrac{1}{4} = \\dfrac{1}{4} \\neq \\dfrac{1}{2}$ (거짓)  ㄹ. $\\left(\\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{3}}{2}\\right)^2 = (\\sqrt{3})^2 = 3$ (참)  ㅁ. $\\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{3}}{2} + 1 = \\dfrac{3}{4} + 1 = \\dfrac{7}{4} \\neq \\dfrac{5}{4}$ (거짓)  따라서 옳은 것은 ㄱ, ㄴ, ㄹ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개 보기 식에 특수각 삼각비 값을 대입해 참인 개수를 센다.",
    "primaryMethod": "각 보기의 제곱과 곱셈을 정확히 계산해 참·거짓을 가린다.",
    "decisiveStep": "ㄱ, ㄴ, ㄹ 참",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "22.5° 직각삼각형 변의 길이 역산",
    "category": "삼각비",
    "tags": [
      "특수각",
      "이등변삼각형"
    ],
    "content": "다음 그림과 같이 $\\angle C = 90^\\circ$인 직각삼각형 $ABC$에서 변 $BC$ 위의 점 $D$에 대하여 $\\overline{AD} = \\overline{BD}$, $\\angle B = 22.5^\\circ$이고 $\\overline{AC} = 5\\text{ cm}$일 때, $\\overline{BC}$의 길이는?",
    "choices": [
      "$(5\\sqrt{2} - 5)\\text{ cm}$",
      "$5\\text{ cm}$",
      "$5\\sqrt{2}\\text{ cm}$",
      "$10\\text{ cm}$",
      "$(5 + 5\\sqrt{2})\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{AD} = \\overline{BD}$이므로 $\\triangle ABD$는 이등변삼각형이고 $\\angle DAB = \\angle B = 22.5^\\circ$이다. $\\angle ADC$는 $\\triangle ABD$의 외각이므로 $\\angle ADC = 22.5^\\circ + 22.5^\\circ = 45^\\circ$이다. 직각삼각형 $ACD$에서 $\\angle C = 90^\\circ$이므로 $\\overline{CD} = \\overline{AC} = 5\\text{ cm}$이고 $\\overline{AD} = 5\\sqrt{2}\\text{ cm}$이다. 따라서 $\\overline{BD} = \\overline{AD} = 5\\sqrt{2}\\text{ cm}$이므로 $\\overline{BC} = \\overline{BD} + \\overline{CD} = (5 + 5\\sqrt{2})\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외각 45° 직각이등변삼각형과 이등변삼각형 조건을 결합해 밑변의 길이를 역산한다.",
    "primaryMethod": "외각 $\\angle ADC = 45^\\circ$로 $\\overline{CD}=5$, $\\overline{AD}=5\\sqrt{2}$를 구한다.",
    "decisiveStep": "$\\overline{BC} = \\overline{BD} + \\overline{CD}$",
    "crossConceptKeys": [
      "CC_ISOSCELES_RIGHT_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q06-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
    ],
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "75°·15° 직각삼각형 변의 길이 역산",
    "category": "삼각비",
    "tags": [
      "특수각",
      "이등변삼각형"
    ],
    "content": "다음 그림에서 $\\triangle ABC$는 $\\angle ABC = 90^\\circ$, $\\angle CAB = 60^\\circ$인 직각삼각형이고, 변 $BC$의 $C$ 쪽 연장선 위의 점 $D$에 대하여 $\\overline{AC} = \\overline{CD}$이다. $\\overline{BD} = (4 + 2\\sqrt{3})\\text{ cm}$일 때, $\\overline{AC}$의 길이는?",
    "choices": [
      "$2\\text{ cm}$",
      "$2\\sqrt{3}\\text{ cm}$",
      "$4\\text{ cm}$",
      "$6\\text{ cm}$",
      "$4\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "$\\overline{AB} = k\\text{ cm}$ ($k > 0$)라 하자. 직각삼각형 $ABC$에서 $\\angle CAB = 60^\\circ$이므로 $\\overline{BC} = \\sqrt{3}k\\text{ cm}$, $\\overline{AC} = 2k\\text{ cm}$이다. $\\overline{CD} = \\overline{AC} = 2k\\text{ cm}$이므로 $\\overline{BD} = \\overline{BC} + \\overline{CD} = (\\sqrt{3} + 2)k = 4 + 2\\sqrt{3}$에서 $k = 2$이다. 따라서 $\\overline{AC} = 2k = 4\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60° 직각삼각형의 변의 비와 이등변 조건을 이용해 연장선 전체 길이로부터 빗변을 역산한다.",
    "primaryMethod": "$\\overline{AB}=k$로 두어 $\\overline{BD} = (2+\\sqrt{3})k$ 방정식을 푼다.",
    "decisiveStep": "$k=2 \\implies \\overline{AC}=4$",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q07-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO"
    ],
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "conceptClusterKey": "마름모의 넓이와 둘레 역산",
    "category": "삼각비의 활용",
    "tags": [
      "마름모",
      "삼각비의넓이"
    ],
    "content": "$\\angle A = 120^\\circ$인 마름모 $ABCD$의 넓이가 $72\\sqrt{3}\\text{ cm}^2$일 때, 이 마름모의 둘레의 길이는?",
    "choices": [
      "$24\\text{ cm}$",
      "$36\\text{ cm}$",
      "$48\\text{ cm}$",
      "$72\\text{ cm}$",
      "$48\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "마름모 $ABCD$의 한 변의 길이를 $a\\text{ cm}$라 하자. $\\angle A = 120^\\circ$이므로 $\\angle B = 180^\\circ - 120^\\circ = 60^\\circ$이다. 마름모의 넓이는 $a \\times a \\times \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}a^2 = 72\\sqrt{3}$이므로 $a^2 = 144$, 즉 $a = 12\\text{ cm}$이다. 따라서 마름모의 둘레의 길이는 $4 \\times 12 = 48\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "마름모의 넓이와 내각으로부터 한 변의 길이와 둘레를 역산한다.",
    "primaryMethod": "$\\frac{\\sqrt{3}}{2}a^2 = 72\\sqrt{3}$에서 $a=12$를 구해 $4$배한다.",
    "decisiveStep": "$a = 12 \\implies 4a = 48$",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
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
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원주각 45°와 활꼴의 넓이",
    "category": "원주각",
    "tags": [
      "원주각",
      "활꼴의넓이"
    ],
    "content": "다음 그림과 같이 지름의 길이가 $12\\text{ cm}$인 원 $O$에 내접하는 $\\triangle ABC$에서 $\\angle CAB = 45^\\circ$일 때, 현 $BC$와 작은 호 $BC$로 둘러싸인 활꼴의 넓이는?",
    "choices": [
      "$(18\\pi - 18)\\text{ cm}^2$",
      "$(9\\pi - 9)\\text{ cm}^2$",
      "$(18\\pi - 36)\\text{ cm}^2$",
      "$(9\\pi - 9\\sqrt{2})\\text{ cm}^2$",
      "$(9\\pi - 18)\\text{ cm}^2$"
    ],
    "answer": "⑤",
    "solution": "원 $O$의 반지름의 길이는 $6\\text{ cm}$이고, 원주각 $\\angle CAB = 45^\\circ$에 대한 중심각은 $\\angle BOC = 2 \\times 45^\\circ = 90^\\circ$이다. 부채꼴 $OBC$의 넓이는 $\\pi \\times 6^2 \\times \\dfrac{90}{360} = 9\\pi\\text{ (cm}^2\\text{)}$이고, 직각삼각형 $OBC$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 6 = 18\\text{ (cm}^2\\text{)}$이다. 따라서 색칠한 활꼴의 넓이는 $(9\\pi - 18)\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각 45°로부터 중심각 90°를 구해 사분원에서 직각삼각형 넓이를 뺀다.",
    "primaryMethod": "$\\angle BOC = 90^\\circ$임을 구해 부채꼴에서 직각삼각형을 뺀다.",
    "decisiveStep": "$9\\pi - 18$",
    "crossConceptKeys": [
      "CC_CIRCLE_SECTOR_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q09-problem.svg",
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "경사면 그림자와 광고판 높이 역산",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비의활용",
      "경사면그림자"
    ],
    "content": "수평인 지면에 수직으로 서 있는 높이 $16\\sqrt{3}\\text{ m}$인 광고판에 지면과 $60^\\circ$의 각도로 태양 광선이 비추어 그림자가 생겼다. 지면 위 그림자의 길이가 $8\\text{ m}$이고 나머지 그림자가 지면과 $30^\\circ$의 각을 이루는 위쪽으로 높아지는 경사면을 따라 생겼을 때, 경사면 위 그림자의 길이는?",
    "choices": [
      "$2\\sqrt{3}\\text{ m}$",
      "$3\\sqrt{3}\\text{ m}$",
      "$6\\text{ m}$",
      "$4\\sqrt{3}\\text{ m}$",
      "$5\\sqrt{3}\\text{ m}$"
    ],
    "answer": "④",
    "solution": "경사면 위 그림자의 길이를 $x\\text{ m}$라 하자. 경사면이 지면과 $30^\\circ$를 이루므로 경사면 위 그림자의 수평 길이는 $x\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}x\\text{ m}$, 수직 높이는 $x\\sin 30^\\circ = \\dfrac{1}{2}x\\text{ m}$이다. 그림자 끝은 광고판으로부터 수평으로 $\\left(8 + \\dfrac{\\sqrt{3}}{2}x\\right)\\text{ m}$ 떨어져 있고 지면에서 $\\dfrac{1}{2}x\\text{ m}$ 높이에 있다. 태양 광선이 지면과 $60^\\circ$를 이루므로 $\\dfrac{1}{2}x + \\left(8 + \\dfrac{\\sqrt{3}}{2}x\\right)\\tan 60^\\circ = 16\\sqrt{3}$에서 $\\dfrac{1}{2}x + 8\\sqrt{3} + \\dfrac{3}{2}x = 16\\sqrt{3}$, 즉 $2x = 8\\sqrt{3}$이므로 $x = 4\\sqrt{3}\\text{ m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "광고판 높이가 주어졌을 때 경사면 위 그림자 길이를 미지수로 놓고 방정식을 세워 역산한다.",
    "primaryMethod": "경사면 그림자 $x$의 수평·수직 성분으로 광고판 높이 방정식 $2x + 8\\sqrt{3} = 16\\sqrt{3}$을 세운다.",
    "decisiveStep": "$2x = 8\\sqrt{3} \\implies x = 4\\sqrt{3}$",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_LINEAR_EQUATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q10-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO_APPLICATION"
    ],
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "중심거리가 같은 세 현과 둘레 역산",
    "category": "원과 직선",
    "tags": [
      "현의길이",
      "정삼각형"
    ],
    "content": "다음 그림의 원 $O$에서 $\\overline{AB} \\perp \\overline{OM}$, $\\overline{BC} \\perp \\overline{OL}$, $\\overline{AC} \\perp \\overline{ON}$이고 $\\overline{OM} = \\overline{ON} = \\overline{OL}$이다. $\\triangle ABC$의 둘레의 길이가 $42\\text{ cm}$일 때, $\\overline{BL}$의 길이는?",
    "choices": [
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$14\\text{ cm}$",
      "$21\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "한 원에서 중심으로부터 같은 거리에 있는 현의 길이는 같으므로 $\\overline{AB} = \\overline{BC} = \\overline{CA}$이고 $\\triangle ABC$는 정삼각형이다. 둘레의 길이가 $42\\text{ cm}$이므로 한 변의 길이는 $\\overline{BC} = 42 \\div 3 = 14\\text{ cm}$이다. $\\overline{OL} \\perp \\overline{BC}$이므로 점 $L$은 $\\overline{BC}$의 중점이고 $\\overline{BL} = \\dfrac{1}{2}\\overline{BC} = 7\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 둘레에서 중심거리 상등과 수선 이등분 성질을 이용해 절반 길이를 역산한다.",
    "primaryMethod": "정삼각형 한 변 $14\\text{ cm}$의 절반을 구한다.",
    "decisiveStep": "$42 \\div 3 \\div 2 = 7$",
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q11-problem.svg",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "둔각이등변삼각형 외접원과 변의 길이 역산",
    "category": "원과 직선",
    "tags": [
      "외접원",
      "피타고라스정리"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $13\\text{ cm}$인 원 $O$에 내접하는 둔각삼각형 $ABC$ ($\\angle B > 90^\\circ$)에서 $\\overline{AB} = \\overline{CB}$, $\\overline{AC} = 24\\text{ cm}$일 때, $\\overline{AB}$의 길이는?",
    "choices": [
      "$2\\sqrt{13}\\text{ cm}$",
      "$8\\sqrt{2}\\text{ cm}$",
      "$12\\text{ cm}$",
      "$4\\sqrt{13}\\text{ cm}$",
      "$16\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "점 $B$에서 $\\overline{AC}$에 내린 수선의 발을 $M$이라 하면 $\\overline{AB} = \\overline{CB}$이므로 $\\overline{AM} = \\overline{MC} = 12\\text{ cm}$이고 직선 $BM$은 원의 중심 $O$를 지난다. 직각삼각형 $OAM$에서 $\\overline{OA} = 13\\text{ cm}$, $\\overline{AM} = 12\\text{ cm}$이므로 $\\overline{OM} = \\sqrt{13^2 - 12^2} = 5\\text{ cm}$이다. $\\angle B > 90^\\circ$이므로 외심 $O$는 $\\triangle ABC$의 외부에 있어 $\\overline{BM} = \\overline{OB} - \\overline{OM} = 13 - 5 = 8\\text{ cm}$이다. 따라서 직각삼각형 $ABM$에서 $\\overline{AB} = \\sqrt{12^2 + 8^2} = \\sqrt{208} = 4\\sqrt{13}\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각삼각형의 외심 위치와 현의 수직이등분선으로부터 등변 길이를 역산한다.",
    "primaryMethod": "$\\overline{OM}=5$를 구하고 둔각이므로 $\\overline{BM} = 13 - 5 = 8$임을 파악한다.",
    "decisiveStep": "$\\overline{AB} = \\sqrt{12^2 + 8^2}$",
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q12-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "두 접선과 지름 원주각 역산",
    "category": "원과 직선",
    "tags": [
      "원의접선",
      "원주각"
    ],
    "content": "다음 그림에서 $\\overrightarrow{PA}, \\overrightarrow{PB}$는 원 $O$의 접선이고, 두 점 $A, B$는 접점이다. $\\overline{AC}$는 원 $O$의 지름이고 $\\angle APB = 68^\\circ$일 때, $\\angle BAC$의 크기는?",
    "choices": [
      "$34^\\circ$",
      "$38^\\circ$",
      "$44^\\circ$",
      "$56^\\circ$",
      "$68^\\circ$"
    ],
    "answer": "①",
    "solution": "반지름과 접선은 접점에서 수직이므로 $\\angle OAP = \\angle OBP = 90^\\circ$이다. 사각형 $AOBP$의 내각의 합에서 $\\angle AOB = 180^\\circ - 68^\\circ = 112^\\circ$이다. 호 $AB$에 대한 원주각은 $\\angle ACB = \\dfrac{1}{2}\\angle AOB = 56^\\circ$이다. $\\overline{AC}$가 지름이므로 $\\angle ABC = 90^\\circ$이고, 따라서 $\\angle BAC = 90^\\circ - 56^\\circ = 34^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선이 이루는 각으로부터 사각형 내각 합과 지름 원주각을 거꾸로 추적한다.",
    "primaryMethod": "$\\angle AOB = 180^\\circ - 68^\\circ = 112^\\circ$를 구해 원주각 $\\angle ACB = 56^\\circ$로 연결한다.",
    "decisiveStep": "$\\angle BAC = 90^\\circ - 56^\\circ$",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q13-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "HALF",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원의 접선과 직각삼각형 넓이에서 외부 길이 역산",
    "category": "원과 직선",
    "tags": [
      "원의접선",
      "피타고라스정리"
    ],
    "content": "다음 그림에서 $\\overline{PA}$는 원 $O$의 접선(점 $A$는 접점)이고 선분 $PO$가 원 $O$와 만나는 점을 $B$라 하자. $\\overline{PA} = 8\\text{ cm}$이고 $\\triangle APO$의 넓이가 $24\\text{ cm}^2$일 때, $\\overline{PB}$의 길이는?",
    "choices": [
      "$2\\text{ cm}$",
      "$4\\text{ cm}$",
      "$5\\text{ cm}$",
      "$6\\text{ cm}$",
      "$8\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "접선 $\\overline{PA}$와 반지름 $\\overline{OA}$는 접점에서 수직이므로 $\\angle PAO = 90^\\circ$이다. $\\triangle APO$의 넓이가 $\\dfrac{1}{2} \\times \\overline{PA} \\times \\overline{OA} = \\dfrac{1}{2} \\times 8 \\times \\overline{OA} = 24$이므로 원 $O$의 반지름은 $\\overline{OA} = \\overline{OB} = 6\\text{ cm}$이다. 직각삼각형 $APO$에서 피타고라스 정리에 의하여 $\\overline{PO} = \\sqrt{8^2 + 6^2} = 10\\text{ cm}$이므로 $\\overline{PB} = \\overline{PO} - \\overline{OB} = 10 - 6 = 4\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 직각삼각형의 넓이로부터 반지름을 구해 외부 선분 길이를 역산한다.",
    "primaryMethod": "삼각형 넓이에서 반지름 $6\\text{ cm}$를 구하고 $\\overline{PO} = 10\\text{ cm}$를 찾는다.",
    "decisiveStep": "$\\overline{PB} = 10 - 6 = 4$",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q14-problem.svg",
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "내접원과 잘린 삼각형 둘레에서 대변 역산",
    "category": "원과 직선",
    "tags": [
      "내접원",
      "원의접선"
    ],
    "content": "다음 그림에서 원 $O$는 $\\triangle ABC$의 내접원이고 세 점 $D, E, F$는 각각 변 $BC,CA,AB$ 위의 접점이다. 점 $S,T$는 각각 선분 $CE,CD$ 위에 있다. $\\overline{ST}$가 원 $O$에 접하고 $\\triangle CST$의 둘레의 길이가 $16\\text{ cm}$이며 $\\overline{AC} = 13\\text{ cm}$, $\\overline{BC} = 15\\text{ cm}$일 때, $\\overline{AB}$의 길이는?",
    "choices": [
      "$10\\text{ cm}$",
      "$12\\text{ cm}$",
      "$13\\text{ cm}$",
      "$14\\text{ cm}$",
      "$16\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "$\\overline{ST}$와 원 $O$의 접점을 $X$라 하면 $\\overline{SX} = \\overline{SE}$, $\\overline{TX} = \\overline{TD}$이므로 $\\triangle CST$의 둘레의 길이는 $\\overline{CS} + \\overline{CT} + \\overline{ST} = \\overline{CE} + \\overline{CD} = 2\\overline{CE}$이다. 즉 $2\\overline{CE} = 16$에서 $\\overline{CE} = \\overline{CD} = 8\\text{ cm}$이다. 또한 $\\overline{AE} = \\overline{AF} = 13 - 8 = 5\\text{ cm}$, $\\overline{BD} = \\overline{BF} = 15 - 8 = 7\\text{ cm}$이므로 $\\overline{AB} = \\overline{AF} + \\overline{BF} = 5 + 7 = 12\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "잘린 삼각형의 둘레가 두 접선 길이의 합임을 이용해 나머지 한 변을 역산한다.",
    "primaryMethod": "$\\triangle CST$ 둘레 $= 2\\overline{CE} = 16$에서 $\\overline{CE} = 8$을 구해 대변 $\\overline{AB}$를 찾는다.",
    "decisiveStep": "$\\overline{AB} = 5 + 7 = 12$",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q15-problem.svg",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "접선과 현이 이루는 각과 삼각형 외각 역산",
    "category": "원주각",
    "tags": [
      "접현각",
      "외각"
    ],
    "content": "다음 그림에서 $\\overline{PT}$는 점 $T$에서의 접선이고 할선 위에는 $P,A,B$가 이 순서로 놓여 있다. $\\angle APT = 34^\\circ$, $\\angle ATB = 62^\\circ$일 때, $\\angle BAT$의 크기는?",
    "choices": [
      "$68^\\circ$",
      "$72^\\circ$",
      "$76^\\circ$",
      "$80^\\circ$",
      "$84^\\circ$"
    ],
    "answer": "③",
    "solution": "$\\overline{PT}$가 원의 접선이므로 접현각 성질에 의하여 $\\angle ABT = \\angle ATP$이다. $\\angle ABT = y$라 하면 $\\triangle PAT$의 외각 성질에서 $\\angle BAT = \\angle APT + \\angle ATP = 34^\\circ + y$이다. $\\triangle ABT$의 내각의 합은 $180^\\circ$이므로 $(34^\\circ + y) + y + 62^\\circ = 180^\\circ$, 즉 $2y = 84^\\circ$에서 $y = 42^\\circ$이다. 따라서 $\\angle BAT = 34^\\circ + 42^\\circ = 76^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접현각과 외각 성질을 결합한 일차방정식으로 내각의 크기를 역산한다.",
    "primaryMethod": "$\\angle ATP = \\angle ABT = y$로 두고 $\\triangle ABT$ 내각의 합 방정식을 세운다.",
    "decisiveStep": "$2y + 96^\\circ = 180^\\circ \\implies y = 42^\\circ$",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q16-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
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
    "conceptClusterKey": "두 현 연장선 교점각과 중심각 역산",
    "category": "원주각",
    "tags": [
      "원주각",
      "중심각",
      "외각"
    ],
    "content": "다음 그림과 같은 원 $O$에서 두 현 $CA, DB$의 연장선의 교점을 $P$라 하자. 두 직선에서 점들은 각각 $C,A,P$ 순, $D,B,P$ 순으로 놓여 있다. $\\angle AOB = 36^\\circ$, $\\angle CPD = 26^\\circ$일 때, $\\angle COD$의 크기는?",
    "choices": [
      "$76^\\circ$",
      "$82^\\circ$",
      "$88^\\circ$",
      "$90^\\circ$",
      "$92^\\circ$"
    ],
    "answer": "③",
    "solution": "점 $A$와 $D$를 이으면 $\\angle ADB = \\dfrac{1}{2}\\angle AOB = \\dfrac{1}{2} \\times 36^\\circ = 18^\\circ$이다. $\\triangle PAD$에서 $\\angle CAD$는 $\\angle PAD$의 외각이므로 $\\angle CAD = \\angle CPD + \\angle ADB = 26^\\circ + 18^\\circ = 44^\\circ$이다. $\\angle CAD$는 호 $CD$에 대한 원주각이므로 중심각 $\\angle COD = 2 \\times 44^\\circ = 88^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부 교각과 작은 호의 중심각으로부터 큰 호의 중심각을 역산한다.",
    "primaryMethod": "$\\angle CAD = \\angle CPD + \\angle ADB = 44^\\circ$를 구해 $2$배한다.",
    "decisiveStep": "$2 \\times 44^\\circ = 88^\\circ$",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q17-problem.svg",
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
    "conceptClusterKey": "교차하는 두 현과 원주각 역산",
    "category": "원주각",
    "tags": [
      "원주각"
    ],
    "content": "다음 그림의 원에서 두 현 $AC, BD$의 교점을 $E$라 하자. $\\angle DBC = 28^\\circ$, $\\angle AEB = 74^\\circ$일 때, $\\angle ADB$의 크기는?",
    "choices": [
      "$28^\\circ$",
      "$34^\\circ$",
      "$38^\\circ$",
      "$42^\\circ$",
      "$46^\\circ$"
    ],
    "answer": "⑤",
    "solution": "같은 호 $DC$에 대한 원주각의 크기는 같으므로 $\\angle DAC = \\angle DBC = 28^\\circ$이다. $\\triangle AED$에서 $\\angle AEB$는 $\\angle AED$의 외각이므로 $\\angle AEB = \\angle DAE + \\angle ADB$, 즉 $74^\\circ = 28^\\circ + \\angle ADB$이다. 따라서 $\\angle ADB = 74^\\circ - 28^\\circ = 46^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 호의 원주각과 삼각형의 외각 성질을 역방향으로 적용해 각을 구한다.",
    "primaryMethod": "$\\angle DAE = \\angle DBC = 28^\\circ$를 외각 $\\angle AEB = 74^\\circ$에서 뺀다.",
    "decisiveStep": "$74^\\circ - 28^\\circ = 46^\\circ$",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q18-problem.svg",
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "반원 내접 두 원에서 반원의 넓이 역산",
    "category": "원과 직선",
    "tags": [
      "원의접선",
      "피타고라스정리"
    ],
    "content": "다음 그림과 같이 반원 $O$에 내접하는 왼쪽 원 $P$와 오른쪽 원 $Q$가 서로 외접하고, 원 $P$는 반원 $O$의 지름 위의 점 $O$와 호에 동시에 접한다. 원 $Q$도 지름과 호에 모두 접한다. 원 $Q$의 반지름의 길이가 $5$일 때, 반원 $O$의 넓이는?",
    "choices": [
      "$200\\pi$",
      "$250\\pi$",
      "$300\\pi$",
      "$350\\pi$",
      "$400\\pi$"
    ],
    "answer": "①",
    "solution": "반원 $O$의 반지름의 길이를 $R$이라 하자. 원 $P$의 지름이 $R$이므로 원 $P$의 반지름은 $\\dfrac{R}{2}$이다. 원 $Q$의 중심에서 $\\overline{OP}$에 내린 수선의 발을 $M$, $\\overline{QM} = x$라 하면 $\\overline{PM} = \\dfrac{R}{2} - 5$, $\\overline{PQ} = \\dfrac{R}{2} + 5$, $\\overline{OQ} = R - 5$, $\\overline{OM} = 5$이다. 직각삼각형 $PMQ$와 $OMQ$에서 피타고라스 정리에 의하여 $\\left(\\dfrac{R}{2} + 5\\right)^2 - \\left(\\dfrac{R}{2} - 5\\right)^2 = x^2 = (R - 5)^2 - 5^2$이므로 $10R = R^2 - 10R$, 즉 $R^2 = 20R$에서 $R = 20$이다. 따라서 반원 $O$의 넓이는 $\\dfrac{1}{2} \\times \\pi \\times 20^2 = 200\\pi$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "작은 원의 반지름이 주어졌을 때 공통 높이 피타고라스 연립으로 큰 반원의 반지름과 넓이를 역산한다.",
    "primaryMethod": "두 직각삼각형 $PMQ, OMQ$에서 공통 높이 $x^2$을 연립해 $10R = R^2 - 10R$을 푼다.",
    "decisiveStep": "$R = 20 \\implies \\frac{1}{2}\\pi R^2 = 200\\pi$",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q19-problem.svg",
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
    "conceptClusterKey": "회전 도형과 공원점에서 회전각 역산",
    "category": "원주각",
    "tags": [
      "내접사각형",
      "회전변환"
    ],
    "content": "다음 그림에서 $\\triangle AMN$은 $\\triangle ABC$를 점 $A$를 중심으로 하여 시계 방향으로 회전시킨 것이다. 네 점 $A, B, M, N$이 이 순서로 한 원 위에 있고 $\\angle ACB = 108^\\circ$일 때, 회전한 각 $\\angle BAM$의 크기는?",
    "choices": [
      "$36^\\circ$",
      "$40^\\circ$",
      "$42^\\circ$",
      "$48^\\circ$",
      "$54^\\circ$"
    ],
    "answer": "①",
    "solution": "회전에 의하여 $\\angle ANM = \\angle ACB = 108^\\circ$이고 $\\overline{AB} = \\overline{AM}$이다. 네 점 $A, B, M, N$이 이 순서로 한 원 위에 있고 점 $B$와 $N$은 현 $AM$의 서로 반대쪽에 있으므로 마주 보는 두 내각의 합은 $180^\\circ$이다. 따라서 $\\angle ABM = 180^\\circ - 108^\\circ = 72^\\circ$이다. $\\triangle ABM$은 $\\overline{AB} = \\overline{AM}$인 이등변삼각형이므로 $\\angle BAM = 180^\\circ - 2 \\times 72^\\circ = 36^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접사각형의 대각 성질과 회전 이등변삼각형 성질을 역방향으로 적용해 회전각을 구한다.",
    "primaryMethod": "$\\angle ABB' = 180^\\circ - 108^\\circ = 72^\\circ$를 구해 이등변삼각형 꼭지각을 구한다.",
    "decisiveStep": "$180^\\circ - 144^\\circ = 36^\\circ$",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q20-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "외접하는 세 원과 내접 큰 원에서 반지름 역산",
    "category": "원과 직선",
    "tags": [
      "서술형",
      "외접원",
      "무게중심"
    ],
    "content": "[서술형 1] 반지름의 길이가 같은 세 개의 원이 서로 외접하고 있을 때, 이 세 원을 포함하며 각각의 작은 원에 접하는 큰 원의 반지름의 길이가 $2 + \\dfrac{4\\sqrt{3}}{3}$이다. 작은 원 하나의 반지름의 길이를 구하여라. (5점)",
    "choices": [],
    "answer": "$2$",
    "solution": "작은 원 하나의 반지름의 길이를 $r$이라 하면, 세 원의 중심 $A, B, C$를 꼭짓점으로 하는 $\\triangle ABC$는 한 변의 길이가 $2r$인 정삼각형이다. 큰 원의 중심을 $O$, 반지름을 $R$이라 하면 $OA = OB = OC = R - r$이므로 $O$는 정삼각형 $ABC$의 외심이자 무게중심이다. 정삼각형의 높이는 $\\sqrt{3}r$이므로 $OA = \\dfrac{2}{3}\\sqrt{3}r$이다. 따라서 $R = r + \\dfrac{2\\sqrt{3}}{3}r = \\left(1 + \\dfrac{2\\sqrt{3}}{3}\\right)r = 2 + \\dfrac{4\\sqrt{3}}{3}$이므로 $r = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 원의 반지름이 주어졌을 때 정삼각형 외접반지름 공식을 역으로 적용해 작은 원의 반지름을 구한다.",
    "primaryMethod": "$R = \\left(1 + \\frac{2\\sqrt{3}}{3}\\right)r$ 식에 대입해 $r=2$를 구한다.",
    "decisiveStep": "$OA = \\frac{2\\sqrt{3}}{3}r$",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "대각선 분할 사각형의 넓이",
    "category": "삼각비의 활용",
    "tags": [
      "서술형",
      "사각형의넓이"
    ],
    "content": "[서술형 2] 다음 그림과 같은 $\\square ABCD$에서 $\\angle BAC = 90^\\circ$, $\\angle B = 60^\\circ$, $\\angle ACD = 45^\\circ$이고 $\\overline{AB} = 6\\text{ m}$, $\\overline{CD} = 8\\sqrt{2}\\text{ m}$일 때, $\\square ABCD$의 넓이를 구하여라. (5점)",
    "choices": [],
    "answer": "$42\\sqrt{3}\\text{ m}^2$",
    "solution": "대각선 $AC$를 기준으로 두 삼각형 $\\triangle ABC$와 $\\triangle ACD$의 넓이를 각각 구하여 더한다. 직각삼각형 $ABC$에서 $\\angle B = 60^\\circ$, $\\overline{AB} = 6\\text{ m}$이므로 $\\overline{AC} = \\overline{AB}\\tan 60^\\circ = 6\\sqrt{3}\\text{ m}$이고 $\\triangle ABC = \\dfrac{1}{2} \\times 6 \\times 6\\sqrt{3} = 18\\sqrt{3}\\text{ (m}^2\\text{)}$이다. $\\triangle ACD$에서 $\\overline{AC} = 6\\sqrt{3}\\text{ m}$, $\\overline{CD} = 8\\sqrt{2}\\text{ m}$, $\\angle ACD = 45^\\circ$이므로 $\\triangle ACD = \\dfrac{1}{2} \\times 6\\sqrt{3} \\times 8\\sqrt{2} \\times \\sin 45^\\circ = 24\\sqrt{3}\\text{ (m}^2\\text{)}$이다. 따라서 $\\square ABCD = 18\\sqrt{3} + 24\\sqrt{3} = 42\\sqrt{3}\\text{ m}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에서 대각선을 구한 뒤 45° 삼각형 넓이와 합산한다.",
    "primaryMethod": "$\\overline{AC} = 6\\sqrt{3}$을 구해 두 삼각형 넓이를 더한다.",
    "decisiveStep": "$18\\sqrt{3} + 24\\sqrt{3} = 42\\sqrt{3}$",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q22-problem.svg",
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "FULL",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "외접원 정삼각형 원주각과 수선 변의 길이",
    "category": "원주각",
    "tags": [
      "서술형",
      "원주각",
      "피타고라스정리"
    ],
    "content": "[서술형 3] 다음 그림과 같이 반지름의 길이가 $12\\text{ cm}$인 원 $O$는 $\\triangle ABC$의 외접원이다. 점 $H$는 변 $BC$ 위에 있고 $\\overline{AH} \\perp \\overline{BC}$이다. $\\overline{AB} = 12\\text{ cm}$, $\\overline{BH} = 4\\sqrt{5}\\text{ cm}$일 때, $\\overline{AC}$의 길이를 구하여라. (5점)",
    "choices": [],
    "answer": "$16\\text{ cm}$",
    "solution": "$\\overline{OA} = \\overline{OB} = \\overline{AB} = 12\\text{ cm}$이므로 $\\triangle AOB$는 정삼각형이고 $\\angle AOB = 60^\\circ$이다. 따라서 호 $AB$에 대한 원주각은 $\\angle ACB = \\dfrac{1}{2}\\angle AOB = 30^\\circ$이다. 직각삼각형 $ABH$에서 피타고라스 정리에 의하여 $\\overline{AH} = \\sqrt{12^2 - (4\\sqrt{5})^2} = \\sqrt{144 - 80} = 8\\text{ cm}$이다. 직각삼각형 $AHC$에서 $\\angle ACH = 30^\\circ$이므로 $\\overline{AC} = \\dfrac{\\overline{AH}}{\\sin 30^\\circ} = \\dfrac{8}{\\frac{1}{2}} = 16\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 같은 현으로 정삼각형을 찾아 원주각 30°를 구하고 직각삼각형에서 빗변을 구한다.",
    "primaryMethod": "$\\triangle AOB$ 정삼각형에서 $\\angle ACB = 30^\\circ$를 얻고 $\\overline{AH}=8$을 구한다.",
    "decisiveStep": "$\\overline{AC} = \\frac{8}{\\sin 30^\\circ} = 16$",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q23-problem.svg",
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": 24,
    "displayNo": 24,
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "FULL",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "접선-할선 피타고라스와 삼각형 넓이",
    "category": "원과 직선",
    "tags": [
      "서술형",
      "원의접선",
      "삼각비의넓이"
    ],
    "content": "[서술형 4] 다음 그림에서 $\\overrightarrow{PB}$는 원의 접선(점 $B$는 접점)이고 $\\angle BPC = 30^\\circ$이다. 점 $P$에서 원을 지나는 직선이 원과 만나는 두 점을 차례로 $A, C$라 할 때, $\\overline{PA} = 3\\text{ cm}$, $\\overline{AC} = 6\\text{ cm}$이면 $\\triangle PBA$의 넓이는? (5점)",
    "choices": [],
    "answer": "$\\dfrac{9\\sqrt{3}}{4}\\text{ cm}^2$",
    "solution": "원의 중심을 $O$, 현 $AC$의 중점을 $M$이라 하면 $\\overline{OM} \\perp \\overline{AC}$이고 $\\overline{AM} = 3\\text{ cm}$, $\\overline{PM} = \\overline{PA} + \\overline{AM} = 3 + 3 = 6\\text{ cm}$이다. $\\overline{OB} \\perp \\overline{PB}$이고 $\\overline{OA} = \\overline{OB}$이므로 피타고라스 정리에 의하여 $\\overline{PB}^2 = \\overline{OP}^2 - \\overline{OB}^2 = (\\overline{OM}^2 + 6^2) - (\\overline{OM}^2 + 3^2) = 27$이다. 따라서 $\\overline{PB} = 3\\sqrt{3}\\text{ cm}$이다. $\\angle BPA = 30^\\circ$이므로 $\\triangle PBA$의 넓이는 $\\dfrac{1}{2} \\times \\overline{PA} \\times \\overline{PB} \\times \\sin 30^\\circ = \\dfrac{1}{2} \\times 3 \\times 3\\sqrt{3} \\times \\dfrac{1}{2} = \\dfrac{9\\sqrt{3}}{4}\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_신흥중_2학기_기말_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 중점 수선과 접선 피타고라스 관계로 접선 길이를 구한 뒤 삼각비 넓이 공식을 적용한다.",
    "primaryMethod": "$\\overline{PB}^2 = \\overline{PM}^2 - \\overline{AM}^2 = 27$로 접선 길이를 구한다.",
    "decisiveStep": "$\\frac{1}{2} \\cdot 3 \\cdot 3\\sqrt{3} \\sin 30^\\circ$",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/15_신흥중_2학기_기말_중3_유사2/q24-problem.svg",
    "sourceHold": "2009 개정 교육과정",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-079",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD"
  }
];
