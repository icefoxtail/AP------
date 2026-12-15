window.examTitle = "20_연향중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2020 연향중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "20_연향중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/20_연향중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100,
  "ans_seq": [
    3,
    1,
    5,
    4,
    4,
    5,
    3,
    2,
    4,
    2,
    1,
    5,
    3,
    1,
    3,
    1,
    2,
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "탄젠트 값으로부터 사인·코사인 곱 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$이고 $\\tan A = \\sqrt{7}$일 때, $\\sin A \\times \\cos A$의 값은? (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{7}}{16}$",
      "$\\dfrac{\\sqrt{14}}{16}$",
      "$\\dfrac{\\sqrt{7}}{8}$",
      "$\\dfrac{\\sqrt{7}}{4}$",
      "$\\dfrac{7}{8}$"
    ],
    "answer": "③",
    "solution": "$\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\sqrt{7}$이므로 $\\overline{\\mathrm{AC}} = 1$, $\\overline{\\mathrm{BC}} = \\sqrt{7}$로 놓으면 $\\overline{\\mathrm{AB}} = \\sqrt{1^2 + (\\sqrt{7})^2} = \\sqrt{8} = 2\\sqrt{2}$이다.\n따라서 $\\sin A = \\dfrac{\\sqrt{7}}{2\\sqrt{2}}$, $\\cos A = \\dfrac{1}{2\\sqrt{2}}$이므로 $\\sin A \\times \\cos A = \\dfrac{\\sqrt{7}}{2\\sqrt{2}} \\times \\dfrac{1}{2\\sqrt{2}} = \\dfrac{\\sqrt{7}}{8}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "tan A=√7로 바꾸고 합 대신 곱 sin A × cos A를 구하게 했다.",
    "primaryMethod": "변의 비 $1 : \\sqrt{7} : 2\\sqrt{2}$를 구해 $\\sin A$와 $\\cos A$를 곱한다.",
    "decisiveStep": "$\\frac{\\sqrt{7}}{2\\sqrt{2}} \\times \\frac{1}{2\\sqrt{2}} = \\frac{\\sqrt{7}}{8}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q01-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "5-12-13 직각삼각형 수선 분할에서 옳은 삼각비 고르기",
    "category": "삼각비",
    "tags": [
      "직각삼각형 닮음",
      "5-12-13"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 꼭짓점 $\\mathrm{C}$에서 빗변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{D}$라 하자. $\\overline{\\mathrm{BD}} = 5$, $\\overline{\\mathrm{DC}} = 12$, $\\overline{\\mathrm{BC}} = 13$일 때, 다음 중 옳은 것은? (4점)",
    "choices": [
      "$\\tan A = \\dfrac{5}{12}$",
      "$\\sin A = \\dfrac{12}{13}$",
      "$\\cos A = \\dfrac{5}{13}$",
      "$\\sin B = \\dfrac{5}{13}$",
      "$\\cos B = \\dfrac{12}{13}$"
    ],
    "answer": "①",
    "solution": "$\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{CBD}$는 $\\mathrm{AA}$ 닮음이므로 $\\angle\\mathrm{A} = \\angle\\mathrm{BCD}$이다.\n직각삼각형 $\\mathrm{BCD}$에서 $\\sin A = \\sin(\\angle\\mathrm{BCD}) = \\dfrac{5}{13}$, $\\cos A = \\dfrac{12}{13}$, $\\tan A = \\dfrac{5}{12}$이고, $\\sin B = \\dfrac{12}{13}$, $\\cos B = \\dfrac{5}{13}$이다.\n따라서 옳은 것은 $\\tan A = \\dfrac{5}{12}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형으로 바꾸고 틀린 것 대신 옳은 것 고르기로 전환했다.",
    "primaryMethod": "닮음으로 $\\angle\\mathrm{A}=\\angle\\mathrm{BCD}$를 찾아 $\\triangle\\mathrm{BCD}$에서 다섯 보기를 검산한다.",
    "decisiveStep": "$\\tan A = \\tan(\\angle\\mathrm{BCD}) = \\frac{5}{12}$가 참임을 고르는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "45°와 60° 삼각형에서 수선을 이용한 변의 길이 구하기",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "변의 길이"
    ],
    "content": "다음 그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 8$, $\\angle\\mathrm{B} = 45^\\circ$, $\\angle\\mathrm{C} = 60^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (3점)",
    "choices": [
      "$\\dfrac{4\\sqrt{6}}{3}$",
      "$\\dfrac{8\\sqrt{3}}{3}$",
      "$4\\sqrt{2}$",
      "$6$",
      "$\\dfrac{8\\sqrt{6}}{3}$"
    ],
    "answer": "⑤",
    "solution": "꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{D}$라 하면 직각삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{AD}} = 8 \\sin 45^\\circ = 4\\sqrt{2}$이다.\n직각삼각형 $\\mathrm{ACD}$에서 $\\angle\\mathrm{C} = 60^\\circ$이므로 $\\overline{\\mathrm{AC}} = \\dfrac{\\overline{\\mathrm{AD}}}{\\sin 60^\\circ} = \\dfrac{4\\sqrt{2}}{\\frac{\\sqrt{3}}{2}} = \\dfrac{8\\sqrt{6}}{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠B=45°로 바꾸어 수선 AD=4√2에서 AC=8√6/3을 구하게 했다.",
    "primaryMethod": "수선 $\\mathrm{AD}=8\\sin 45^\\circ$를 구한 뒤 $\\sin 60^\\circ$로 나누어 유리화한다.",
    "decisiveStep": "$\\frac{4\\sqrt{2}}{\\sqrt{3}/2} = \\frac{8\\sqrt{6}}{3}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비의 표를 이용한 각도 역산 및 일차식 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 표"
    ],
    "content": "다음 표에 있는 각 $x^\\circ$, $y^\\circ$에 대하여 $\\cos x^\\circ \\approx 0.8090$, $\\tan y^\\circ \\approx 0.7536$일 때, $2x - y$의 값을 구하면? (3점)<br><table style=\"border-collapse: collapse; text-align: center; margin: 10px auto; border: 1px solid #333;\"><tr><th>각도</th><th>사인($\\sin$)</th><th>코사인($\\cos$)</th><th>탄젠트($\\tan$)</th></tr><tr><td>$35^\\circ$</td><td>$0.5736$</td><td>$0.8192$</td><td>$0.7002$</td></tr><tr><td>$36^\\circ$</td><td>$0.5878$</td><td>$0.8090$</td><td>$0.7265$</td></tr><tr><td>$37^\\circ$</td><td>$0.6018$</td><td>$0.7986$</td><td>$0.7536$</td></tr></table>",
    "choices": [
      "$32$",
      "$33$",
      "$34$",
      "$35$",
      "$36$"
    ],
    "answer": "④",
    "solution": "표에서 $\\cos 36^\\circ = 0.8090$이므로 $x = 36$이고, $\\tan 37^\\circ = 0.7536$이므로 $y = 37$이다.\n따라서 $2x - y = 2 \\times 36 - 37 = 72 - 37 = 35$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "35°~37° 표에서 cos, tan를 찾아 2x-y를 계산하게 했다.",
    "primaryMethod": "표에서 $x=36, y=37$을 읽어 $2x-y$에 대입한다.",
    "decisiveStep": "$72 - 37 = 35$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사분원 속 두 닮은 직각삼각형에서 삼각비 선분 대응 판별",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 뜻"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 중심은 $A$이고, $B$는 선분 $AD$ 위에, $C$는 선분 $AE$ 위에 있다. $x\\neq45$라고 하자. $\\triangle\\mathrm{ABC}$는 $\\angle\\mathrm{B} = 90^\\circ$, $\\overline{\\mathrm{AC}} = 1$, $\\angle\\mathrm{BAC} = x^\\circ$, $\\angle\\mathrm{ACB} = y^\\circ$이고, $\\triangle\\mathrm{ADE}$는 $\\angle\\mathrm{D} = 90^\\circ$, $\\overline{\\mathrm{AD}} = 1$, $\\angle\\mathrm{AED} = z^\\circ$이다. &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (5점)<br><div style=\"border:1px solid #000; padding:8px; margin:6px 0;\"><strong>&lt;보기&gt;</strong><br>ㄱ. $\\cos x^\\circ = \\overline{\\mathrm{AB}}$<br>ㄴ. $\\sin y^\\circ = \\overline{\\mathrm{BC}}$<br>ㄷ. $\\tan x^\\circ = \\overline{\\mathrm{DE}}$<br>ㄹ. $\\tan z^\\circ = \\dfrac{1}{\\overline{\\mathrm{DE}}}$<br>ㅁ. $\\cos z^\\circ = \\overline{\\mathrm{BC}}$</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄹ, ㅁ",
      "ㄱ, ㄷ, ㄹ, ㅁ",
      "ㄱ, ㄴ, ㄷ, ㄹ, ㅁ"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AC}} = 1$이므로 $\\cos x^\\circ = \\overline{\\mathrm{AB}}$, $\\sin y^\\circ = \\overline{\\mathrm{AB}}$, $\\sin x^\\circ = \\overline{\\mathrm{BC}}$이다. 따라서 ㄱ은 참, ㄴ은 거짓이다.\n$\\overline{\\mathrm{AD}} = 1$이고 $y^\\circ = z^\\circ$이므로 $\\tan x^\\circ = \\overline{\\mathrm{DE}}$, $\\tan z^\\circ = \\dfrac{\\overline{\\mathrm{AD}}}{\\overline{\\mathrm{DE}}} = \\dfrac{1}{\\overline{\\mathrm{DE}}}$, $\\cos z^\\circ = \\cos y^\\circ = \\sin x^\\circ = \\overline{\\mathrm{BC}}$이다.\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ, ㅁ이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여각과 역수 탄젠트 표현을 새로 조합해 5개 보기를 정밀 판별하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{AC}}=1$과 $\\overline{\\mathrm{AD}}=1$의 두 직각삼각형 및 여각 $x+z=90^\\circ$ 관계를 대조한다.",
    "decisiveStep": "ㄴ만 $\\overline{\\mathrm{AB}}$로 거짓이고 ㄱ, ㄷ, ㄹ, ㅁ이 참임을 고르는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "45° 직각이등변삼각형 연장으로 tan 22.5° 구하기",
    "category": "삼각비",
    "tags": [
      "특수각 연장",
      "분모의 유리화"
    ],
    "content": "그림과 같이 $\\angle BCE=90^\\circ$인 직각삼각형 $BCE$에서 점 $D$는 선분 $BC$ 위에 있다. $\\angle CDE=45^\\circ$, $\\angle CBE=22.5^\\circ$이고 $BD=DE$, $CE=2$일 때, $\\tan 22.5^\\circ$의 값은? (5점)",
    "choices": [
      "$\\sqrt{2}+1$",
      "$\\sqrt{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$2-\\sqrt{2}$",
      "$\\sqrt{2} - 1$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{DCE}$에서 $\\angle\\mathrm{CDE} = 45^\\circ$, $\\overline{\\mathrm{CE}} = 2$이므로 $\\overline{\\mathrm{DC}} = 2$, $\\overline{\\mathrm{DE}} = 2\\sqrt{2}$이다.\n$\\overline{\\mathrm{BD}} = \\overline{\\mathrm{DE}} = 2\\sqrt{2}$이므로 $\\overline{\\mathrm{BC}} = 2\\sqrt{2} + 2$이다.\n따라서 직각삼각형 $\\mathrm{BCE}$에서 $\\tan 22.5^\\circ = \\dfrac{\\overline{\\mathrm{CE}}}{\\overline{\\mathrm{BC}}} = \\dfrac{2}{2\\sqrt{2} + 2} = \\dfrac{1}{\\sqrt{2} + 1} = \\sqrt{2} - 1$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "15° 연장 문제를 22.5°·45° 연장으로 전환해 √2-1을 유도하게 했다.",
    "primaryMethod": "$45^\\circ$ 직각이등변삼각형에서 $\\overline{\\mathrm{DC}}=2, \\overline{\\mathrm{DE}}=2\\sqrt{2}$를 구하고 $\\overline{\\mathrm{BC}}$를 합쳐 유리화한다.",
    "decisiveStep": "$\\frac{2}{2\\sqrt{2}+2} = \\sqrt{2}-1$을 구하는 단계",
    "crossConceptKeys": [
      "CC_RATIONALIZATION",
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사분원 근삿값과 여각 삼각비 판별",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 값"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\angle AOP=29^\\circ$이다. $\\sin 29^\\circ \\approx 0.48$, $\\cos 29^\\circ \\approx 0.87$, $\\tan 29^\\circ \\approx 0.55$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (4점)<br><div style=\"border:1px solid #000; padding:8px; margin:6px 0;\"><strong>&lt;보기&gt;</strong><br>ㄱ. $\\sin 29^\\circ \\approx 0.48$<br>ㄴ. $\\cos 61^\\circ \\approx 0.48$<br>ㄷ. $\\tan 29^\\circ \\approx 0.87$<br>ㄹ. $\\sin 61^\\circ \\approx 0.87$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "$29^\\circ + 61^\\circ = 90^\\circ$이므로 $\\cos 61^\\circ = \\sin 29^\\circ \\approx 0.48$, $\\sin 61^\\circ = \\cos 29^\\circ \\approx 0.87$이다.\n반면 $\\tan 29^\\circ \\approx 0.55$이므로 ㄷ은 거짓이다. 따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복수 정답(2개) 형식을 <보기> 단일정답형으로 전환하고 29°·61° 여각을 판별하게 했다.",
    "primaryMethod": "여각 관계 $\\cos 61^\\circ = \\sin 29^\\circ$, $\\sin 61^\\circ = \\cos 29^\\circ$를 적용한다.",
    "decisiveStep": "ㄷ만 거짓이고 ㄱ, ㄴ, ㄹ이 참임을 고르는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "벽에 기댄 사다리의 수평 거리 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 활용",
      "거리 측정"
    ],
    "content": "그림과 같이 $25\\,\\text{m}$ 길이의 사다리를 건물 벽에 기대어 놓았더니 사다리와 지면이 이루는 각의 크기가 $38^\\circ$였다. 건물 벽 밑동에서 사다리 발끝까지의 수평 거리는? (단, 지면은 수평이고 벽은 지면에 수직이며, $\\sin 38^\\circ \\approx 0.6157$, $\\cos 38^\\circ \\approx 0.7880$, $\\tan 38^\\circ \\approx 0.7813$으로 계산한다.) (4점)",
    "choices": [
      "$15.3925\\,\\text{m}$",
      "$19.7\\,\\text{m}$",
      "$20.5\\,\\text{m}$",
      "$21.2\\,\\text{m}$",
      "$25\\,\\text{m}$"
    ],
    "answer": "②",
    "solution": "사다리 길이 $25\\,\\text{m}$는 직각삼각형의 빗변이고, 구하는 수평 거리는 $38^\\circ$의 밑변이므로\n$25 \\cos 38^\\circ = 25 \\times 0.7880 = 19.7\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "높이 대신 수평 거리를 묻도록 목표를 전환해 cos 38°를 적용하게 했다.",
    "primaryMethod": "빗변 $25\\,\\text{m}$에 $\\cos 38^\\circ$를 곱해 수평 거리를 계산한다.",
    "decisiveStep": "$25 \\times 0.7880 = 19.7\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-063",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "직각삼각형 중선 각도에서 넓이 등치로 코사인 값 구하기",
    "category": "삼각비",
    "tags": [
      "삼각형의 넓이",
      "피타고라스 정리"
    ],
    "content": "그림의 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$이고 점 $D$는 변 $AC$의 중점이다. $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{DC}} = \\overline{\\mathrm{BC}} = 2\\,\\text{cm}$이고 $\\angle\\mathrm{ABD} = x^\\circ$일 때, $\\cos x^\\circ$의 값은? (5점)",
    "choices": [
      "$\\dfrac{\\sqrt{10}}{10}$",
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{3\\sqrt{10}}{10}$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AC}} = 4\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 2\\,\\text{cm}$이므로 $\\overline{\\mathrm{AB}} = \\sqrt{4^2 + 2^2} = 2\\sqrt{5}\\,\\text{cm}$이고, 직각삼각형 $\\mathrm{BCD}$에서 $\\overline{\\mathrm{BD}} = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}\\,\\text{cm}$이다.\n$\\triangle\\mathrm{ABD}$의 넓이는 $\\dfrac{1}{2} \\times 2 \\times 2 = 2\\,\\text{cm}^2$이고, 한편 $\\dfrac{1}{2} \\times 2\\sqrt{5} \\times 2\\sqrt{2} \\times \\sin x^\\circ = 2\\sqrt{10}\\sin x^\\circ$이다.\n따라서 $\\sin x^\\circ = \\dfrac{1}{\\sqrt{10}} = \\dfrac{\\sqrt{10}}{10}$이고, $x^\\circ$는 예각이므로 $\\cos x^\\circ = \\sqrt{1 - \\left(\\dfrac{1}{\\sqrt{10}}\\right)^2} = \\dfrac{3}{\\sqrt{10}} = \\dfrac{3\\sqrt{10}}{10}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin x°를 구한 뒤 피타고라스 관계로 cos x°까지 구하도록 목표를 확장했다.",
    "primaryMethod": "넓이 등치로 $\\sin x^\\circ = \\frac{1}{\\sqrt{10}}$을 구한 뒤 $\\cos x^\\circ = \\sqrt{1-\\sin^2 x^\\circ}$를 계산한다.",
    "decisiveStep": "$\\sin x^\\circ=\\frac{1}{\\sqrt{10}}$에서 $\\cos x^\\circ = \\frac{3\\sqrt{10}}{10}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "대각선을 공유하는 둔각·예각 삼각형으로 분할한 사각형 넓이",
    "category": "삼각비",
    "tags": [
      "사각형의 넓이",
      "둔각삼각형 넓이"
    ],
    "content": "다음 $\\square\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 3\\,\\text{cm}$, $\\overline{\\mathrm{AD}} = 5\\,\\text{cm}$, $\\angle\\mathrm{BAD} = 120^\\circ$이고 $\\overline{\\mathrm{BC}} = 5\\,\\text{cm}$, $\\overline{\\mathrm{CD}} = 8\\,\\text{cm}$, $\\angle\\mathrm{BCD} = 60^\\circ$일 때, $\\square\\mathrm{ABCD}$의 넓이는? (4점)",
    "choices": [
      "$\\dfrac{65\\sqrt{3}}{4}\\,\\text{cm}^2$",
      "$\\dfrac{55\\sqrt{3}}{4}\\,\\text{cm}^2$",
      "$\\dfrac{45\\sqrt{3}}{4}\\,\\text{cm}^2$",
      "$10\\sqrt{3}\\,\\text{cm}^2$",
      "$\\dfrac{15\\sqrt{3}}{4}\\,\\text{cm}^2$"
    ],
    "answer": "②",
    "solution": "대각선 $\\mathrm{BD}$를 그어 $\\square\\mathrm{ABCD}$를 $\\triangle\\mathrm{ABD}$와 $\\triangle\\mathrm{BCD}$로 나누자.\n$\\triangle\\mathrm{ABD} = \\dfrac{1}{2} \\times 3 \\times 5 \\times \\sin(180^\\circ - 120^\\circ) = \\dfrac{15\\sqrt{3}}{4}\\,\\text{cm}^2$\n$\\triangle\\mathrm{BCD} = \\dfrac{1}{2} \\times 5 \\times 8 \\times \\sin 60^\\circ = 10\\sqrt{3}\\,\\text{cm}^2$\n따라서 $\\square\\mathrm{ABCD}$의 넓이는 $\\dfrac{15\\sqrt{3}}{4} + 10\\sqrt{3} = \\dfrac{55\\sqrt{3}}{4}\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 BD=7이 정확히 일치하는 3-5-120°와 5-8-60° 사각형으로 재구성했다.",
    "primaryMethod": "대각선 $\\mathrm{BD}$로 나누어 두 삼각형의 넓이를 합산한다.",
    "decisiveStep": "$\\frac{15\\sqrt{3}}{4} + 10\\sqrt{3} = \\frac{55\\sqrt{3}}{4}\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_QUAD_SPLIT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "135° 마름모의 넓이로부터 한 변의 길이 역산",
    "category": "삼각비",
    "tags": [
      "마름모의 넓이",
      "135°"
    ],
    "content": "그림의 마름모 $\\mathrm{ABCD}$의 넓이가 $18\\sqrt{2}\\,\\text{cm}^2$이고 $\\angle\\mathrm{BAD} = 135^\\circ$일 때, 마름모의 한 변의 길이는? (5점)",
    "choices": [
      "$6\\,\\text{cm}$",
      "$4\\sqrt{3}\\,\\text{cm}$",
      "$8\\,\\text{cm}$",
      "$6\\sqrt{2}\\,\\text{cm}$",
      "$9\\,\\text{cm}$"
    ],
    "answer": "①",
    "solution": "마름모의 한 변의 길이를 $a\\,\\text{cm}$라 하면 $\\angle\\mathrm{BAD} = 135^\\circ$이므로 마름모의 넓이는\n$a^2 \\sin(180^\\circ - 135^\\circ) = a^2 \\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}a^2 = 18\\sqrt{2}$\n따라서 $a^2 = 36$이므로 $a = 6\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "120°를 135°로 바꾸어 sin 45°를 이용한 한 변 길이 역산을 하게 했다.",
    "primaryMethod": "마름모 넓이 공식 $a^2\\sin 45^\\circ = 18\\sqrt{2}$에서 $a$를 푼다.",
    "decisiveStep": "$a^2 = 36$에서 $a = 6\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_QUAD_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-062",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 변과 끼인각 60°가 주어진 삼각형에서 수선으로 대변 구하기",
    "category": "삼각비",
    "tags": [
      "거리 측정",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 연못의 두 지점 $\\mathrm{A}$와 $\\mathrm{C}$ 사이의 거리를 구하기 위해 점 $\\mathrm{B}$를 잡았더니 $\\overline{\\mathrm{AB}} = 8\\,\\text{m}$, $\\overline{\\mathrm{BC}} = 10\\,\\text{m}$, $\\angle\\mathrm{B} = 60^\\circ$였다. 두 지점 $\\mathrm{A}$와 $\\mathrm{C}$ 사이의 거리는? (5점)",
    "choices": [
      "$4\\sqrt{3}\\,\\text{m}$",
      "$8\\,\\text{m}$",
      "$2\\sqrt{19}\\,\\text{m}$",
      "$9\\,\\text{m}$",
      "$2\\sqrt{21}\\,\\text{m}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{D}$라 하면 직각삼각형 $\\mathrm{ABD}$에서\n$\\overline{\\mathrm{AD}} = 8 \\sin 60^\\circ = 4\\sqrt{3}\\,\\text{m}$, $\\overline{\\mathrm{BD}} = 8 \\cos 60^\\circ = 4\\,\\text{m}$이다.\n따라서 $\\overline{\\mathrm{CD}} = 10 - 4 = 6\\,\\text{m}$이므로 직각삼각형 $\\mathrm{ACD}$에서\n$\\overline{\\mathrm{AC}} = \\sqrt{(4\\sqrt{3})^2 + 6^2} = \\sqrt{48 + 36} = \\sqrt{84} = 2\\sqrt{21}\\,\\text{m}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8m, 10m, 60° 수선 분할로 √84=2√21을 구하게 했다.",
    "primaryMethod": "수선 $\\mathrm{AD}=4\\sqrt{3}, \\overline{\\mathrm{BD}}=4$를 구한 뒤 $\\overline{\\mathrm{CD}}=6$과 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\sqrt{48+36} = 2\\sqrt{21}\\,\\text{m}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원 밖의 점에서 그은 두 접선의 성질과 삼각형 넓이 판별",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "RHS 합동"
    ],
    "content": "그림에서 두 점 $\\mathrm{A}$와 $\\mathrm{B}$는 점 $\\mathrm{P}$에서 반지름의 길이가 $5\\,\\text{cm}$인 원 $\\mathrm{O}$에 그은 두 접선의 접점이고 $\\overline{\\mathrm{PA}} = 12\\,\\text{cm}$, $\\overline{\\mathrm{PO}} = x\\,\\text{cm}$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (5점)<br><div style=\"border:1px solid #000; padding:8px; margin:6px 0;\"><strong>&lt;보기&gt;</strong><br>ㄱ. $x = 13$<br>ㄴ. $\\triangle\\mathrm{OPB}$의 넓이는 $30\\,\\text{cm}^2$이다.<br>ㄷ. $\\overline{\\mathrm{PA}} \\neq \\overline{\\mathrm{PB}}$<br>ㄹ. $\\triangle\\mathrm{OPB} \\equiv \\triangle\\mathrm{OPA}$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = 5\\,\\text{cm}$, $\\overline{\\mathrm{PA}} = \\overline{\\mathrm{PB}} = 12\\,\\text{cm}$이고 $\\angle\\mathrm{OAP} = \\angle\\mathrm{OBP} = 90^\\circ$이므로 $\\triangle\\mathrm{OPB} \\equiv \\triangle\\mathrm{OPA}$ ($\\mathrm{RHS}$ 합동)이다.\n$x = \\overline{\\mathrm{PO}} = \\sqrt{5^2 + 12^2} = 13\\,\\text{cm}$이고, $\\triangle\\mathrm{OPB}$의 넓이는 $\\dfrac{1}{2} \\times 5 \\times 12 = 30\\,\\text{cm}^2$이다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복수 정답(2개) 형식을 <보기> 단일정답형으로 전환하고 5-12-13 수치로 검산하게 했다.",
    "primaryMethod": "접선과 반지름 수직, $\\mathrm{RHS}$ 합동, 피타고라스 정리로 각 명제의 참거짓을 판별한다.",
    "decisiveStep": "ㄷ만 거짓이고 ㄱ, ㄴ, ㄹ이 참임을 고르는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_CONGRUENCE_RHS"
    ],
    "conditionKeys": [
      "COND_TANGENT_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "반원의 세 접선 사다리꼴에서 중심 연결 삼각형 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "반원의 접선",
      "삼각형의 넓이"
    ],
    "content": "그림과 같이 반원 $\\mathrm{O}$의 지름 $\\overline{\\mathrm{AB}}$의 양 끝 점 $\\mathrm{A}$, $\\mathrm{B}$에서 그은 접선과 반원 $\\mathrm{O}$ 위의 한 점 $\\mathrm{T}$에서 그은 접선이 만나는 점을 각각 $\\mathrm{D}$, $\\mathrm{C}$라 하자. $\\overline{\\mathrm{BC}} = 2\\,\\text{cm}$, $\\overline{\\mathrm{AD}} = 8\\,\\text{cm}$일 때, $\\triangle\\mathrm{COD}$의 넓이는? (5점)",
    "choices": [
      "$20\\,\\text{cm}^2$",
      "$16\\,\\text{cm}^2$",
      "$12\\,\\text{cm}^2$",
      "$10\\,\\text{cm}^2$",
      "$8\\,\\text{cm}^2$"
    ],
    "answer": "①",
    "solution": "접선의 성질에 의해 $\\overline{\\mathrm{DT}} = \\overline{\\mathrm{AD}} = 8\\,\\text{cm}$, $\\overline{\\mathrm{CT}} = \\overline{\\mathrm{BC}} = 2\\,\\text{cm}$이므로 $\\overline{\\mathrm{CD}} = 8 + 2 = 10\\,\\text{cm}$이다.\n점 $\\mathrm{C}$에서 $\\overline{\\mathrm{AD}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{DH}} = 8 - 2 = 6\\,\\text{cm}$이므로\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CH}} = \\sqrt{10^2 - 6^2} = 8\\,\\text{cm}$, 즉 반원 $\\mathrm{O}$의 반지름 $\\overline{\\mathrm{OT}} = 4\\,\\text{cm}$이다.\n$\\overline{\\mathrm{OT}} \\perp \\overline{\\mathrm{CD}}$이므로 $\\triangle\\mathrm{COD}$의 넓이는 $\\dfrac{1}{2} \\times \\overline{\\mathrm{CD}} \\times \\overline{\\mathrm{OT}} = \\dfrac{1}{2} \\times 10 \\times 4 = 20\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름 AB 구하기에서 한 걸음 더 나아가 △COD의 넓이(OT⊥CD)를 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{AB}}=8$에서 반지름 $\\overline{\\mathrm{OT}}=4$를 구해 밑변 $\\overline{\\mathrm{CD}}=10$, 높이 $4$인 $\\triangle\\mathrm{COD}$ 넓이를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{OT}}=4$에서 $\\triangle\\mathrm{COD} = \\frac{1}{2}\\times 10\\times 4 = 20\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "현의 수직이등분선에서 원의 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현",
      "원의 넓이"
    ],
    "content": "그림에서 반지름 $\\overline{\\mathrm{OC}}$가 현 $\\overline{\\mathrm{AB}}$와 점 $\\mathrm{M}$에서 수직으로 만나고($\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OC}}$), $\\overline{\\mathrm{BM}} = 8\\,\\text{cm}$, $\\overline{\\mathrm{CM}} = 4\\,\\text{cm}$일 때, 원 $\\mathrm{O}$의 넓이는? (5점)",
    "choices": [
      "$64\\pi\\,\\text{cm}^2$",
      "$80\\pi\\,\\text{cm}^2$",
      "$100\\pi\\,\\text{cm}^2$",
      "$120\\pi\\,\\text{cm}^2$",
      "$144\\pi\\,\\text{cm}^2$"
    ],
    "answer": "③",
    "solution": "원 $\\mathrm{O}$의 반지름을 $r\\,\\text{cm}$라 하면 $\\overline{\\mathrm{OM}} = r - 4$이다.\n직각삼각형 $\\mathrm{OBM}$에서 $r^2 = (r - 4)^2 + 8^2$이므로 $r^2 = r^2 - 8r + 16 + 64 \\implies 8r = 80 \\implies r = 10\\,\\text{cm}$이다.\n따라서 원 $\\mathrm{O}$의 넓이는 $\\pi \\times 10^2 = 100\\pi\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 둘레 대신 원의 넓이를 묻고 6-8-10 직각삼각형 수치를 적용했다.",
    "primaryMethod": "피타고라스 방정식 $r^2=(r-4)^2+8^2$으로 반지름 $10$을 구해 넓이를 계산한다.",
    "decisiveStep": "$r=10\\,\\text{cm}$에서 원 넓이 $100\\pi\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CHORD_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-067",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "두 접선이 이루는 각에서 접점 이등변삼각형 밑각 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "이등변삼각형"
    ],
    "content": "그림에서 $\\overrightarrow{\\mathrm{PA}}$, $\\overrightarrow{\\mathrm{PB}}$는 원 $\\mathrm{O}$의 접선이고 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 접점이다. $\\angle\\mathrm{P} = 72^\\circ$일 때, $\\angle\\mathrm{OAB}$의 크기는? (4점)",
    "choices": [
      "$36^\\circ$",
      "$42^\\circ$",
      "$54^\\circ$",
      "$60^\\circ$",
      "$72^\\circ$"
    ],
    "answer": "①",
    "solution": "사각형 $\\mathrm{OAPB}$에서 $\\angle\\mathrm{OAP} = \\angle\\mathrm{OBP} = 90^\\circ$이므로 $\\angle\\mathrm{AOB} = 180^\\circ - 72^\\circ = 108^\\circ$이다.\n$\\triangle\\mathrm{OAB}$는 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}}$인 이등변삼각형이므로 $\\angle\\mathrm{OAB} = \\dfrac{180^\\circ - 108^\\circ}{2} = 36^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠P=72°로 수치를 변경해 ∠OAB=36°를 구하게 했다.",
    "primaryMethod": "사각형 $\\mathrm{OAPB}$ 내각으로 $\\angle\\mathrm{AOB}=108^\\circ$를 구하고 이등변삼각형 밑각을 계산한다.",
    "decisiveStep": "$\\frac{180^\\circ-108^\\circ}{2} = 36^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_TANGENT_PERP"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-073",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "현과 접선의 기본 성질 참거짓 판별",
    "category": "원의 성질",
    "tags": [
      "원의 중심과 현",
      "원의 접선"
    ],
    "content": "다음 중 원과 직선에 대한 설명으로 항상 옳은 것은? (5점)",
    "choices": [
      "서로 다른 두 원에서 길이가 같은 두 현은 각각의 원의 중심으로부터 같은 거리에 있다.",
      "한 원에서 원의 중심으로부터 같은 거리에 있는 두 현의 길이는 같다.",
      "원의 중심에서 현에 내린 수선은 그 현을 삼등분한다.",
      "원의 접선은 접점을 지나는 지름과 평행하다.",
      "원 밖의 한 점에서 그 원에 그을 수 있는 접선은 무수히 많다."
    ],
    "answer": "②",
    "solution": "한 원에서 원의 중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로 첫 번째 설명이 옳다.\n반지름이 다른 두 원에서는 현의 길이가 같아도 중심까지의 거리가 다르며, 중심에서 현에 내린 수선은 현을 이등분하고, 접선은 지름과 수직이며, 원 밖의 한 점에서 그을 수 있는 접선은 $2$개뿐이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "틀린 것 고르기에서 옳은 것 고르기로 전환하고 4개 오개념 반례를 새로 구성했다.",
    "primaryMethod": "현의 수직이등분, 중심 거리와 현 길이, 접선의 수직, 접선 개수 성질을 대조한다.",
    "decisiveStep": "한 원 조건이 붙은 중심 거리·현 길이 동치 명제가 참임을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "삼각형 세 변에 접하는 방접원 접선 길이 구하기",
    "category": "원의 성질",
    "tags": [
      "원의 접선",
      "삼각형의 둘레"
    ],
    "content": "다음 그림에서 $\\overrightarrow{\\mathrm{AE}}$, $\\overrightarrow{\\mathrm{AF}}$, $\\overline{\\mathrm{BC}}$는 원 $\\mathrm{O}$의 세 접선이고 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 접점이다. $\\overline{\\mathrm{AB}} = 7\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 9\\,\\text{cm}$, $\\overline{\\mathrm{CA}} = 8\\,\\text{cm}$일 때, $\\overline{\\mathrm{AF}}$의 길이는? (단, 점 $\\mathrm{A, B, E}$와 점 $\\mathrm{A, C, F}$는 각각 나열된 순서로 한 직선 위에 있다.) (5점)",
    "choices": [
      "$10\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$13\\,\\text{cm}$",
      "$14\\,\\text{cm}$",
      "$16\\,\\text{cm}$"
    ],
    "answer": "②",
    "solution": "접선의 성질에 의해 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}}$, $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{CF}}$이고 $\\overline{\\mathrm{AE}} = \\overline{\\mathrm{AF}}$이므로\n$2\\overline{\\mathrm{AF}} = \\overline{\\mathrm{AE}} + \\overline{\\mathrm{AF}} = \\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}} + \\overline{\\mathrm{CA}} = 7 + 9 + 8 = 24\\,\\text{cm}$\n따라서 $\\overline{\\mathrm{AF}} = 12\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변 7, 8, 9를 주고 전체 접선 길이 AF를 구하도록 목표를 전환했다.",
    "primaryMethod": "삼각형 둘레의 합이 $2\\overline{\\mathrm{AF}}$와 같음을 이용해 $\\overline{\\mathrm{AF}}$를 구한다.",
    "decisiveStep": "$\\frac{7+9+8}{2} = 12\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT_EQUAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "8-15-17 직각삼각형 삼각비와 0°·90° 삼각비 정의 판별",
    "category": "삼각비",
    "tags": [
      "서술형",
      "8-15-17",
      "0°와 90°"
    ],
    "content": "【서술형 1】 직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AC}} = 8\\,\\text{cm}$, $\\overline{\\mathrm{BC}} = 15\\,\\text{cm}$일 때, 다음에 답하시오. (6점)<br>(1) $\\angle\\mathrm{A}$의 삼각비 $\\sin A$, $\\cos A$, $\\tan A$의 값을 각각 구하시오. (4점)<br>(2) $\\sin 0^\\circ$, $\\cos 0^\\circ$, $\\tan 90^\\circ$의 값 또는 정의 여부를 각각 쓰시오. (2점)",
    "choices": [],
    "answer": "(1) $\\sin A = \\dfrac{15}{17}$, $\\cos A = \\dfrac{8}{17}$, $\\tan A = \\dfrac{15}{8}$; (2) $\\sin 0^\\circ = 0$, $\\cos 0^\\circ = 1$, $\\tan 90^\\circ$는 정의되지 않는다.",
    "solution": "(1) 피타고라스 정리에 의해 $\\overline{\\mathrm{AB}} = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = 17\\,\\text{cm}$이다.\n따라서 $\\sin A = \\dfrac{15}{17}$, $\\cos A = \\dfrac{8}{17}$, $\\tan A = \\dfrac{15}{8}$이다.\n(2) $\\sin 0^\\circ = 0$, $\\cos 0^\\circ = 1$이고, $\\tan 90^\\circ$는 값을 정할 수 없다(정의되지 않는다).",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 삼각형에서 ∠A의 삼각비를 구하고 (2)에서 0°와 90°의 정의 여부를 묻도록 변경했다.",
    "primaryMethod": "피타고라스 정리로 빗변 $17$을 구하고 경계각 $0^\\circ, 90^\\circ$의 정의를 확인한다.",
    "decisiveStep": "$8-15-17$ 삼각비와 $\\tan 90^\\circ$ 미정의 판별 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "fullwidth",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "45° 삼각형의 넓이로부터 두 변의 길이 순차 역산",
    "category": "삼각비",
    "tags": [
      "서술형",
      "삼각형의 넓이",
      "피타고라스 정리"
    ],
    "content": "【서술형 2】 그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 8\\,\\text{cm}$, $\\angle\\mathrm{B} = 45^\\circ$이고 $\\triangle\\mathrm{ABC}$의 넓이가 $12\\,\\text{cm}^2$일 때, 다음에 답하시오. (7점)<br>(1) $\\overline{\\mathrm{AB}}$의 길이를 구하시오. (3점)<br>(2) $\\overline{\\mathrm{AC}}$의 길이를 구하시오. (4점)",
    "choices": [],
    "answer": "(1) $3\\sqrt{2}\\,\\text{cm}$; (2) $\\sqrt{34}\\,\\text{cm}$",
    "solution": "(1) 꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{D}$라 하면 $\\dfrac{1}{2} \\times 8 \\times \\overline{\\mathrm{AD}} = 12$에서 $\\overline{\\mathrm{AD}} = 3\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{B} = 45^\\circ$이므로 $\\overline{\\mathrm{AB}} = \\dfrac{3}{\\sin 45^\\circ} = 3\\sqrt{2}\\,\\text{cm}$이다.\n(2) $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{AD}} = 3\\,\\text{cm}$이므로 $\\overline{\\mathrm{CD}} = 8 - 3 = 5\\,\\text{cm}$이다.\n직각삼각형 $\\mathrm{ACD}$에서 $\\overline{\\mathrm{AC}} = \\sqrt{3^2 + 5^2} = \\sqrt{34}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60°를 45°로 바꾸어 높이 3에서 AB=3√2, AC=√34를 순차로 구하게 했다.",
    "primaryMethod": "넓이 $12$로 높이 $3$을 구한 뒤 $45^\\circ$ 직각이등변삼각형과 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}=3\\sqrt{2}\\,\\text{cm}$, $\\overline{\\mathrm{AC}}=\\sqrt{34}\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 3",
    "sourceOrdinal": 21,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "fullwidth",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "8-15-17 직각삼각형 내접원 반지름과 내심 삼각형 둘레",
    "category": "원의 성질",
    "tags": [
      "서술형",
      "직각삼각형 내접원"
    ],
    "content": "【서술형 3】 그림에서 원 $\\mathrm{O}$는 $\\angle\\mathrm{A} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고, 세 점 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$는 각각 변 $AB$, $BC$, $CA$ 위의 접점이다. $\\overline{\\mathrm{BE}} = 5\\,\\text{cm}$, $\\overline{\\mathrm{CE}} = 12\\,\\text{cm}$일 때, 다음에 답하시오. (7점)<br>(1) 원 $\\mathrm{O}$의 반지름의 길이를 구하시오. (3점)<br>(2) $\\triangle\\mathrm{OBC}$의 둘레의 길이를 구하시오. (4점)",
    "choices": [],
    "answer": "(1) $3\\,\\text{cm}$; (2) $(17 + \\sqrt{34} + 3\\sqrt{17})\\,\\text{cm}$",
    "solution": "(1) $\\overline{\\mathrm{BC}} = 5 + 12 = 17\\,\\text{cm}$이고, 원 $\\mathrm{O}$의 반지름을 $r\\,\\text{cm}$라 하면 $\\overline{\\mathrm{AB}} = r + 5$, $\\overline{\\mathrm{AC}} = r + 12$이다.\n피타고라스 정리에 의해 $(r + 5)^2 + (r + 12)^2 = 17^2$이므로\n$2r^2 + 34r + 169 = 289 \\implies r^2 + 17r - 60 = 0 \\implies (r + 20)(r - 3) = 0$\n$r > 0$이므로 원 $\\mathrm{O}$의 반지름의 길이는 $3\\,\\text{cm}$이다.\n(2) $\\overline{\\mathrm{OE}} \\perp \\overline{\\mathrm{BC}}$이고 $\\overline{\\mathrm{OE}} = 3\\,\\text{cm}$이므로\n$\\overline{\\mathrm{OB}} = \\sqrt{5^2 + 3^2} = \\sqrt{34}\\,\\text{cm}$, $\\overline{\\mathrm{OC}} = \\sqrt{12^2 + 3^2} = \\sqrt{153} = 3\\sqrt{17}\\,\\text{cm}$이다.\n따라서 $\\triangle\\mathrm{OBC}$의 둘레의 길이는 $(17 + \\sqrt{34} + 3\\sqrt{17})\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_연향중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형(BE=5, CE=12)으로 바꾸어 r=3과 △OBC 둘레를 구하게 했다.",
    "primaryMethod": "이차방정식 $(r+5)^2+(r+12)^2=17^2$으로 $r=3$을 구하고 $\\overline{\\mathrm{OB}}, \\overline{\\mathrm{OC}}$를 계산한다.",
    "decisiveStep": "$r=3\\,\\text{cm}$에서 둘레 $(17+\\sqrt{34}+3\\sqrt{17})\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_연향중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
