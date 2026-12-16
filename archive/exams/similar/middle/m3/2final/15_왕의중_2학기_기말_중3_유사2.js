window.examTitle = "15_왕의중_2학기_기말_중3_유사2";
window.examDisplayTitle = "2015 왕의중 2학기 기말고사 중3 수학 유사2";
window.examMeta = {
  "stem": "15_왕의중_2학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2final/15_왕의중_2학기_기말_중3_수학.js",
  "examFolder": "2final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100,
  "ans_seq": [
    5,
    5,
    2,
    4,
    5,
    4,
    1,
    3,
    3,
    2,
    1,
    1,
    2,
    4,
    5,
    2,
    3,
    4,
    1,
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비의 뜻과 닮음",
    "category": "삼각비",
    "tags": [
      "삼각비",
      "여각",
      "직각삼각형",
      "피타고라스 정리"
    ],
    "content": "<p>그림과 같이 $\\angle\\mathrm{A}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 변 $\\mathrm{AC}$ 위의 점 $\\mathrm{D}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{E}$라 하고, $\\angle\\mathrm{CDE}=x$라 하자. $\\overline{\\mathrm{BC}}=25$, $\\sin x = \\dfrac{7}{25}$일 때, $\\tan\\mathrm{B}$의 값은?</p>",
    "choices": [
      "$\\dfrac{24}{7}$",
      "$\\dfrac{25}{24}$",
      "$\\dfrac{24}{25}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{7}{24}$"
    ],
    "answer": "⑤",
    "solution": "<p>$\\triangle\\mathrm{CDE}$와 $\\triangle\\mathrm{CBA}$에서 $\\angle\\mathrm{CED}=\\angle\\mathrm{CAB}=90^\\circ$이고 $\\angle\\mathrm{C}$가 공통이므로 $\\angle\\mathrm{CDE}=\\angle\\mathrm{B}=x$이다.</p><p>$\\sin\\mathrm{B}=\\sin x=\\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}}=\\dfrac{7}{25}$이고 $\\overline{\\mathrm{BC}}=25$이므로 $\\overline{\\mathrm{AC}}=7$이다.</p><p>피타고라스 정리에 의해 $\\overline{\\mathrm{AB}}=\\sqrt{25^2-7^2}=\\sqrt{576}=24$이므로 $\\tan\\mathrm{B}=\\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}}=\\dfrac{7}{24}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "닮음과 여각을 이용해 sin x에서 tan B로 전환하는 기본 발전 문항",
    "primaryMethod": "직각삼각형의 닮음과 삼각비 정의",
    "decisiveStep": "∠CDE=∠B임을 파악하고 피타고라스 정리로 AB 구하기",
    "crossConceptKeys": [
      "M3-05-TRIG_RATIO"
    ],
    "conditionKeys": [
      "수직",
      "삼각비 값"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q01-problem.svg",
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각의 삼각비",
    "category": "삼각비",
    "tags": [
      "특수각",
      "내각의 비",
      "삼각비 계산"
    ],
    "content": "<p>$\\angle\\mathrm{A}:\\angle\\mathrm{B}:\\angle\\mathrm{C}=3:2:1$인 $\\triangle\\mathrm{ABC}$에 대하여 $(\\cos\\mathrm{B}-\\sin\\mathrm{C})^2+\\tan\\mathrm{B}\\cdot\\tan\\mathrm{C}$의 값은?</p>",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "<p>삼각형의 내각의 합은 $180^\\circ$이므로 $\\angle\\mathrm{A}=180^\\circ\\times\\dfrac{3}{6}=90^\\circ$, $\\angle\\mathrm{B}=180^\\circ\\times\\dfrac{2}{6}=60^\\circ$, $\\angle\\mathrm{C}=180^\\circ\\times\\dfrac{1}{6}=30^\\circ$이다.</p><p>$\\cos 60^\\circ=\\dfrac{1}{2}$, $\\sin 30^\\circ=\\dfrac{1}{2}$, $\\tan 60^\\circ=\\sqrt{3}$, $\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$이므로</p><p>$(\\cos\\mathrm{B}-\\sin\\mathrm{C})^2+\\tan\\mathrm{B}\\cdot\\tan\\mathrm{C}=\\left(\\dfrac{1}{2}-\\dfrac{1}{2}\\right)^2+\\sqrt{3}\\cdot\\dfrac{\\sqrt{3}}{3}=0+1=1$이다.</p>",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "내각의 비에서 특수각을 구한 뒤 이차식 값을 계산하는 문항",
    "primaryMethod": "비례배분과 특수각의 삼각비",
    "decisiveStep": "각의 크기를 구해 특수각 삼각비 대입",
    "crossConceptKeys": [],
    "conditionKeys": [
      "내각의 비"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "사분원과 삼각비의 크기",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비 대소",
      "옳은 것 고르기"
    ],
    "content": "<p>그림과 같이 중심이 $\\mathrm{O}$이고 반지름의 길이가 $1$인 사분원에서 $\\angle\\mathrm{AOB}=x$ ($0^\\circ<x<90^\\circ$)라 하자. 점 $\\mathrm{A}$에서 $\\overline{\\mathrm{OB}}$에 내린 수선의 발을 $\\mathrm{H}$, 점 $\\mathrm{B}$에서의 접선과 $\\overline{\\mathrm{OA}}$의 연장선의 교점을 $\\mathrm{T}$라 할 때, 다음 중 항상 옳은 것은?</p>",
    "choices": [
      "$\\sin x = \\overline{\\mathrm{OH}}$이다.",
      "$45^\\circ<x<90^\\circ$일 때, $\\overline{\\mathrm{OH}}<\\overline{\\mathrm{AH}}<\\overline{\\mathrm{BT}}$이다.",
      "$\\cos x = \\overline{\\mathrm{BT}}$이다.",
      "$0^\\circ<x<45^\\circ$일 때, $\\overline{\\mathrm{AH}}>\\overline{\\mathrm{OH}}$이다.",
      "$x$의 값이 $0^\\circ$에서 $90^\\circ$로 커지면 $\\overline{\\mathrm{OH}}$의 길이는 점점 길어진다."
    ],
    "answer": "②",
    "solution": "<p>반지름의 길이가 $1$인 사분원에서 $\\sin x=\\overline{\\mathrm{AH}}$, $\\cos x=\\overline{\\mathrm{OH}}$, $\\tan x=\\overline{\\mathrm{BT}}$이다.</p><p>$45^\\circ<x<90^\\circ$일 때 $\\cos x<\\sin x<1<\\tan x$이므로 $\\overline{\\mathrm{OH}}<\\overline{\\mathrm{AH}}<\\overline{\\mathrm{BT}}$가 성립한다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "사분원 선분 대응과 구간별 대소 비교를 옳은 것 고르기로 전환",
    "primaryMethod": "사분원에서의 삼각비 정의",
    "decisiveStep": "선분 대응 후 45°~90° 구간 대소 비교",
    "crossConceptKeys": [],
    "conditionKeys": [
      "사분원",
      "각의 범위"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q03-problem.svg",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각비의 대소 관계",
    "category": "삼각비",
    "tags": [
      "삼각비 대소",
      "작은 것부터 나열"
    ],
    "content": "<p>&lt;보기&gt;의 삼각비의 값을 <strong>작은 것부터</strong> 차례로 나열한 것은?</p><div class='box'><p>㉠ $\\cos 75^\\circ$ &nbsp;&nbsp; ㉡ $\\sin 30^\\circ$ &nbsp;&nbsp; ㉢ $\\cos 45^\\circ$<br>㉣ $\\tan 45^\\circ$ &nbsp;&nbsp; ㉤ $\\sin 85^\\circ$</p></div>",
    "choices": [
      "㉠ - ㉡ - ㉢ - ㉣ - ㉤",
      "㉡ - ㉠ - ㉢ - ㉤ - ㉣",
      "㉣ - ㉤ - ㉢ - ㉡ - ㉠",
      "㉠ - ㉡ - ㉢ - ㉤ - ㉣",
      "㉠ - ㉢ - ㉡ - ㉤ - ㉣"
    ],
    "answer": "④",
    "solution": "<p>$\\cos 75^\\circ=\\sin 15^\\circ$이고 $0^\\circ<15^\\circ<30^\\circ<45^\\circ<85^\\circ<90^\\circ$이므로 $\\sin 15^\\circ<\\sin 30^\\circ<\\sin 45^\\circ<\\sin 85^\\circ<\\sin 90^\\circ=1$이다.</p><p>이때 $\\cos 45^\\circ=\\sin 45^\\circ$이고 $\\tan 45^\\circ=1$이므로 $\\cos 75^\\circ<\\sin 30^\\circ<\\cos 45^\\circ<\\sin 85^\\circ<\\tan 45^\\circ$이다.</p><p>따라서 작은 것부터 나열하면 ㉠ - ㉡ - ㉢ - ㉤ - ㉣이다.</p>",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "작은 것부터 나열로 방향을 바꾸고 sin 85°와 tan 45° 경계 비교 포함",
    "primaryMethod": "여각 관계와 사인·탄젠트 단조성",
    "decisiveStep": "cos을 sin으로 통일 후 1과의 대소 비교",
    "crossConceptKeys": [],
    "conditionKeys": [
      "예각 삼각비"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "직각삼각형을 이용한 변의 길이",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비 활용",
      "수선",
      "역추론"
    ],
    "content": "<p>그림의 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}=4$, $\\overline{\\mathrm{BC}}=\\sqrt{37}$, $\\angle\\mathrm{A}=60^\\circ$이고 $\\overline{\\mathrm{AB}}>3$일 때, $\\overline{\\mathrm{AB}}$의 길이는?</p>",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "<p>점 $\\mathrm{C}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{AH}}=4\\cos 60^\\circ=2$, $\\overline{\\mathrm{CH}}=4\\sin 60^\\circ=2\\sqrt{3}$이다.</p><p>$\\overline{\\mathrm{AB}}=x$ ($x>3$)라 두면 $\\overline{\\mathrm{BH}}=x-2$이므로 직각삼각형 $\\mathrm{CBH}$에서 $(x-2)^2+(2\\sqrt{3})^2=(\\sqrt{37})^2$이다.</p><p>$(x-2)^2=37-12=25$이고 $x>3$이므로 $x-2=5$, 따라서 $\\overline{\\mathrm{AB}}=7$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.85,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "수선을 내려 이변의 길이를 역산하는 발전 문항",
    "primaryMethod": "수선 내리기와 피타고라스 정리",
    "decisiveStep": "AH, CH를 구하고 BH=x-2로 식 세우기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "특수각 60도",
      "변의 길이 조건"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q05-problem.svg",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO_APPLICATION"
    ],
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "높이가 주어진 삼각형의 넓이",
    "category": "삼각비의 활용",
    "tags": [
      "삼각비 활용",
      "넓이",
      "특수각"
    ],
    "content": "<p>그림의 $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{B}=60^\\circ$, $\\angle\\mathrm{C}=45^\\circ$이고 꼭짓점 $\\mathrm{A}$에서 변 $\\mathrm{BC}$에 내린 수선의 발을 $\\mathrm{H}$라 하자. $\\overline{\\mathrm{AH}}=6$일 때, $\\triangle\\mathrm{ABC}$의 넓이는?</p>",
    "choices": [
      "$18-6\\sqrt{3}$",
      "$12+6\\sqrt{3}$",
      "$18+3\\sqrt{3}$",
      "$18+6\\sqrt{3}$",
      "$36+12\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "<p>직각삼각형 $\\mathrm{ABH}$에서 $\\overline{\\mathrm{BH}}=\\dfrac{\\overline{\\mathrm{AH}}}{\\tan 60^\\circ}=\\dfrac{6}{\\sqrt{3}}=2\\sqrt{3}$이다.</p><p>직각삼각형 $\\mathrm{ACH}$에서 $\\overline{\\mathrm{CH}}=\\dfrac{\\overline{\\mathrm{AH}}}{\\tan 45^\\circ}=6$이므로 $\\overline{\\mathrm{BC}}=6+2\\sqrt{3}$이다.</p><p>따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2}\\times(6+2\\sqrt{3})\\times 6=18+6\\sqrt{3}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "높이 AH에서 밑변과 넓이를 구하는 역방향 전환 문항",
    "primaryMethod": "특수각 삼각비와 삼각형 넓이",
    "decisiveStep": "BH와 CH를 각각 구해 밑변 BC 합산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "높이",
      "특수각 60도와 45도"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q06-problem.svg",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO_APPLICATION"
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "사각형의 넓이",
    "category": "삼각비의 활용",
    "tags": [
      "사각형 넓이",
      "대각선",
      "역추론"
    ],
    "content": "<p>그림과 같이 두 대각선의 길이가 각각 $8\\text{ cm}$, $x\\text{ cm}$이고 두 대각선이 이루는 예각의 크기가 $60^\\circ$인 사각형 $\\mathrm{ABCD}$의 넓이가 $24\\sqrt{3}\\text{ cm}^2$일 때, $x$의 값은?</p>",
    "choices": [
      "$12$",
      "$6\\sqrt{3}$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "①",
    "solution": "<p>두 대각선의 길이가 $8\\text{ cm}$, $x\\text{ cm}$이고 끼인각의 크기가 $60^\\circ$인 사각형의 넓이는 $\\dfrac{1}{2}\\times 8\\times x\\times\\sin 60^\\circ$이다.</p><p>$\\dfrac{1}{2}\\times 8\\times x\\times\\dfrac{\\sqrt{3}}{2}=2\\sqrt{3}x=24\\sqrt{3}$이므로 $x=12$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "사각형 넓이가 주어졌을 때 대각선 길이를 역추론하는 문항",
    "primaryMethod": "대각선과 끼인각을 이용한 사각형 넓이",
    "decisiveStep": "넓이 공식에 대입해 x 풀기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "넓이",
      "두 대각선 교각"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q07-problem.svg",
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "현의 수직이등분선",
    "category": "원과 직선",
    "tags": [
      "현의 길이",
      "반지름",
      "활꼴 높이"
    ],
    "content": "<p>그림과 같이 반지름의 길이가 $13\\text{ cm}$인 원 $\\mathrm{O}$에서 중심 $\\mathrm{O}$로부터 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하고, 반직선 $\\mathrm{OM}$이 원과 만나는 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}}=24\\text{ cm}$일 때, $\\overline{\\mathrm{CM}}$의 길이는?</p>",
    "choices": [
      "$5\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$10\\text{ cm}$",
      "$18\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "<p>원의 중심에서 현에 내린 수선은 그 현을 이등분하므로 $\\overline{\\mathrm{AM}}=\\dfrac{1}{2}\\overline{\\mathrm{AB}}=12\\text{ cm}$이다.</p><p>직각삼각형 $\\mathrm{OAM}$에서 $\\overline{\\mathrm{OA}}=13\\text{ cm}$이므로 $\\overline{\\mathrm{OM}}=\\sqrt{13^2-12^2}=\\sqrt{25}=5\\text{ cm}$이다.</p><p>점 $\\mathrm{M}$은 선분 $\\mathrm{OC}$ 위에 있으므로 $\\overline{\\mathrm{CM}}=\\overline{\\mathrm{OC}}-\\overline{\\mathrm{OM}}=13-5=8\\text{ cm}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "반지름과 현의 길이가 주어졌을 때 활꼴 높이를 구하는 역방향 문항",
    "primaryMethod": "현의 수직이등분과 피타고라스 정리",
    "decisiveStep": "AM=12에서 OM=5를 구한 뒤 r-OM 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "수선",
      "반지름"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q08-problem.svg",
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원의 현과 접선의 성질",
    "category": "원과 직선",
    "tags": [
      "원의 성질",
      "참거짓",
      "옳은 것 고르기"
    ],
    "content": "<p>원의 현과 접선에 대한 다음 설명 중 <strong>항상 옳은</strong> 것은?</p>",
    "choices": [
      "원에 외접하는 사각형은 마주 보는 두 내각의 크기의 합이 항상 $180^\\circ$이다.",
      "한 원에서 현의 길이는 그 현에 대한 중심각의 크기에 정비례한다.",
      "한 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 서로 같다.",
      "원 밖의 한 점에서 원에 그은 두 접선의 길이의 합은 원의 지름과 항상 같다.",
      "원의 중심에서 현에 내린 수선은 그 현을 이등분하지만 현의 수직이등분선은 원의 중심을 지나지 않는다."
    ],
    "answer": "③",
    "solution": "<p>한 원에서 중심으로부터 같은 거리에 있는 두 현은 중심에서 수선을 내렸을 때 합동인 직각삼각형을 이루므로 길이가 서로 같다.</p><p>외접사각형은 마주 보는 대변의 길이의 합이 같고, 현의 길이는 중심각에 정비례하지 않으며, 현의 수직이등분선은 항상 원의 중심을 지난다.</p>",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "거짓 명제 4개와 참 명제 1개로 재구성한 개념 판별 문항",
    "primaryMethod": "현과 접선의 기본 성질 판별",
    "decisiveStep": "정비례·외접사각형 각의 합 등 대표 오개념 배제",
    "crossConceptKeys": [],
    "conditionKeys": [
      "현",
      "외접사각형"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원주각과 내접사각형 성질",
    "category": "원주각",
    "tags": [
      "원주각",
      "내접사각형",
      "옳지 않은 것"
    ],
    "content": "<p>원주각과 원에 내접하는 사각형에 대한 다음 설명 중 <strong>옳지 않은</strong> 것은?</p>",
    "choices": [
      "반원에 대한 원주각의 크기는 $90^\\circ$이다.",
      "원에 내접하는 사각형 $\\mathrm{ABCD}$에서는 $\\overline{\\mathrm{AB}}+\\overline{\\mathrm{CD}}=\\overline{\\mathrm{AD}}+\\overline{\\mathrm{BC}}$가 항상 성립한다.",
      "원에 내접하는 사각형의 한 외각의 크기는 그 내대각의 크기와 같다.",
      "한 호에 대한 원주각의 크기는 그 호에 대한 중심각의 크기의 $\\dfrac{1}{2}$이다.",
      "한 원 위의 네 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}$에 대하여 점 $\\mathrm{C}, \\mathrm{D}$가 직선 $\\mathrm{AB}$에 대하여 같은 쪽에 있으면 $\\angle\\mathrm{ACB}=\\angle\\mathrm{ADB}$이다."
    ],
    "answer": "②",
    "solution": "<p>$\\overline{\\mathrm{AB}}+\\overline{\\mathrm{CD}}=\\overline{\\mathrm{AD}}+\\overline{\\mathrm{BC}}$는 원에 <strong>외접</strong>하는 사각형의 성질이며, 원에 내접하는 직사각형(가로 $1$, 세로 $2$)의 경우 두 대변의 합이 $2$와 $4$로 다르다.</p>",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "텍스트 기반 성질 판별로 전환하고 내접·외접 혼동 오개념 점검",
    "primaryMethod": "내접사각형과 외접사각형 성질 구분",
    "decisiveStep": "직사각형 반례로 대변 합 성질이 거짓임을 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "내접사각형"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원에 외접하는 사각형",
    "category": "원과 직선",
    "tags": [
      "외접사각형",
      "연립일차방정식"
    ],
    "content": "<p>그림에서 $\\square\\mathrm{ABCD}$는 원에 외접하고 $\\overline{\\mathrm{AB}}=9\\text{ cm}$, $\\overline{\\mathrm{CD}}=13\\text{ cm}$이다. $\\overline{\\mathrm{AD}}-\\overline{\\mathrm{BC}}=4\\text{ cm}$일 때, $\\overline{\\mathrm{AD}}$의 길이는?</p>",
    "choices": [
      "$13\\text{ cm}$",
      "$15\\text{ cm}$",
      "$17\\text{ cm}$",
      "$18\\text{ cm}$",
      "$22\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "<p>원에 외접하는 사각형은 마주 보는 두 쌍의 대변의 길이의 합이 같으므로 $\\overline{\\mathrm{AD}}+\\overline{\\mathrm{BC}}=\\overline{\\mathrm{AB}}+\\overline{\\mathrm{CD}}=9+13=22\\text{ cm}$이다.</p><p>$\\overline{\\mathrm{AD}}-\\overline{\\mathrm{BC}}=4\\text{ cm}$와 연립하여 두 식을 변끼리 더하면 $2\\overline{\\mathrm{AD}}=26$이므로 $\\overline{\\mathrm{AD}}=13\\text{ cm}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "비례 조건을 차 조건과 연립방정식으로 구조 변형한 문항",
    "primaryMethod": "외접사각형 대변의 합 성질",
    "decisiveStep": "합 22와 차 4를 연립하여 AD 구하기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "외접사각형",
      "변의 차"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q11-problem.svg",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "중심각과 원주각",
    "category": "원주각",
    "tags": [
      "원주각",
      "중심각",
      "둔각 원주각"
    ],
    "content": "<p>그림과 같이 원 $\\mathrm{O}$ 위의 세 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$에 대하여 점 $\\mathrm{A}$가 작은 호 $\\mathrm{BC}$ 위에 있고 $\\angle\\mathrm{BAC}=115^\\circ$일 때, 작은 호 $\\mathrm{BC}$에 대한 중심각 $\\angle\\mathrm{BOC}$의 크기는?</p>",
    "choices": [
      "$130^\\circ$",
      "$115^\\circ$",
      "$90^\\circ$",
      "$65^\\circ$",
      "$57.5^\\circ$"
    ],
    "answer": "①",
    "solution": "<p>점 $\\mathrm{A}$가 작은 호 $\\mathrm{BC}$ 위에 있으므로 $\\angle\\mathrm{BAC}$는 큰 호 $\\mathrm{BC}$에 대한 원주각이다.</p><p>따라서 큰 호 $\\mathrm{BC}$에 대한 중심각의 크기는 $2\\times 115^\\circ=230^\\circ$이고, 작은 호 $\\mathrm{BC}$에 대한 중심각 $\\angle\\mathrm{BOC}$의 크기는 $360^\\circ-230^\\circ=130^\\circ$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "둔각 원주각에서 작은 호의 중심각을 역산하는 문항",
    "primaryMethod": "큰 호의 원주각과 중심각 관계",
    "decisiveStep": "230°를 구한 뒤 360°에서 빼기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "둔각 원주각"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q12-problem.svg",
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "호의 길이와 원주각",
    "category": "원주각",
    "tags": [
      "호의 길이",
      "원주각",
      "역추론"
    ],
    "content": "<p>그림과 같이 원 위의 두 현 $\\mathrm{AC}$와 $\\mathrm{BD}$의 교점을 $\\mathrm{P}$라 하자. $\\overset{\\frown}{\\mathrm{AB}}$의 길이가 원둘레의 $\\dfrac{1}{4}$이고 $\\angle\\mathrm{APB}=65^\\circ$일 때, $\\overset{\\frown}{\\mathrm{CD}}$의 길이는 원둘레의 $\\dfrac{1}{k}$이다. 자연수 $k$의 값은?</p>",
    "choices": [
      "$6$",
      "$9$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": "②",
    "solution": "<p>$\\overset{\\frown}{\\mathrm{AB}}$의 길이가 원둘레의 $\\dfrac{1}{4}$이므로 $\\overset{\\frown}{\\mathrm{AB}}$에 대한 원주각 $\\angle\\mathrm{ADB}=180^\\circ\\times\\dfrac{1}{4}=45^\\circ$이다.</p><p>$\\triangle\\mathrm{APD}$의 외각 성질에 의해 $\\angle\\mathrm{APB}=\\angle\\mathrm{ADB}+\\angle\\mathrm{DAC}$이므로 $65^\\circ=45^\\circ+\\angle\\mathrm{DAC}$, 즉 $\\angle\\mathrm{DAC}=20^\\circ$이다.</p><p>$\\overset{\\frown}{\\mathrm{CD}}$에 대한 원주각이 $20^\\circ$이므로 원둘레에 대한 비율은 $\\dfrac{20^\\circ}{180^\\circ}=\\dfrac{1}{9}$이고, 따라서 $k=9$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.85,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "교각과 한 호의 비율이 주어질 때 다른 호의 비율 k를 역추론",
    "primaryMethod": "호의 길이 비율과 삼각형 외각",
    "decisiveStep": "∠ADB=45°에서 ∠DAC=20° 역산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "호의 비율",
      "교각"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q13-problem.svg",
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "접선과 현이 이루는 각",
    "category": "원주각",
    "tags": [
      "접선과 현",
      "내접사각형",
      "지름"
    ],
    "content": "<p>그림과 같이 네 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}$가 원 위에 있고 직선 $\\mathrm{AT}$는 점 $\\mathrm{A}$에서의 접선, $\\overline{\\mathrm{CD}}$는 원의 지름이다. $\\angle\\mathrm{ABC}=118^\\circ$일 때, 예각 $\\angle\\mathrm{DAT}$의 크기는? (단, 점 $\\mathrm{T}$는 직선 $\\mathrm{AD}$에 대하여 점 $\\mathrm{C}$와 반대쪽에 있다.)</p>",
    "choices": [
      "$56^\\circ$",
      "$42^\\circ$",
      "$32^\\circ$",
      "$28^\\circ$",
      "$22^\\circ$"
    ],
    "answer": "④",
    "solution": "<p>$\\square\\mathrm{ABCD}$가 원에 내접하므로 $\\angle\\mathrm{ADC}=180^\\circ-\\angle\\mathrm{ABC}=180^\\circ-118^\\circ=62^\\circ$이다.</p><p>$\\overline{\\mathrm{CD}}$가 원의 지름이므로 $\\angle\\mathrm{CAD}=90^\\circ$이고, 직각삼각형 $\\mathrm{ACD}$에서 $\\angle\\mathrm{ACD}=90^\\circ-62^\\circ=28^\\circ$이다.</p><p>접선과 현이 이루는 각의 성질에 의해 $\\angle\\mathrm{DAT}=\\angle\\mathrm{ACD}=28^\\circ$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "목표 각을 접선-현의 각 ∠DAT로 전환한 문항",
    "primaryMethod": "내접사각형 대각과 접선-현의 각",
    "decisiveStep": "∠ADC→∠ACD→∠DAT 순으로 연결",
    "crossConceptKeys": [],
    "conditionKeys": [
      "지름",
      "접선",
      "내접사각형"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q14-problem.svg",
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "접선과 현이 이루는 각과 이등변삼각형",
    "category": "원주각",
    "tags": [
      "접선과 현",
      "이등변삼각형",
      "역추론"
    ],
    "content": "<p>그림과 같이 세 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$가 원 위에 있고 직선 $\\mathrm{AT}$는 점 $\\mathrm{A}$에서의 접선이다. $\\overset{\\frown}{\\mathrm{AC}}=\\overset{\\frown}{\\mathrm{BC}}$이고 $\\angle\\mathrm{C}=76^\\circ$일 때, 예각 $\\angle\\mathrm{CAT}$의 크기는? (단, 점 $\\mathrm{T}$는 직선 $\\mathrm{AC}$에 대하여 점 $\\mathrm{B}$와 반대쪽에 있다.)</p>",
    "choices": [
      "$24^\\circ$",
      "$32^\\circ$",
      "$38^\\circ$",
      "$48^\\circ$",
      "$52^\\circ$"
    ],
    "answer": "⑤",
    "solution": "<p>$\\overset{\\frown}{\\mathrm{AC}}=\\overset{\\frown}{\\mathrm{BC}}$이므로 $\\overline{\\mathrm{AC}}=\\overline{\\mathrm{BC}}$가 되어 $\\triangle\\mathrm{ABC}$는 이등변삼각형이다.</p><p>$\\angle\\mathrm{C}=76^\\circ$이므로 $\\angle\\mathrm{ABC}=\\dfrac{180^\\circ-76^\\circ}{2}=52^\\circ$이다.</p><p>접선과 현이 이루는 각의 성질에 의해 $\\angle\\mathrm{CAT}=\\angle\\mathrm{ABC}=52^\\circ$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "꼭지각 ∠C가 주어지고 접선-현의 각을 역산하는 문항",
    "primaryMethod": "이등변삼각형과 접선-현의 각",
    "decisiveStep": "∠ABC를 구해 접선각 ∠CAT와 같음을 이용",
    "crossConceptKeys": [],
    "conditionKeys": [
      "같은 호",
      "접선"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q15-problem.svg",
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "네 점이 한 원 위에 있을 조건",
    "category": "원주각",
    "tags": [
      "공점원 조건",
      "원주각",
      "내접사각형"
    ],
    "content": "<p>다음 &lt;보기&gt; 중 네 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}$가 항상 한 원 위에 있는 것을 모두 고른 것은?</p><div class='box'><p>(가) 점 $\\mathrm{C}, \\mathrm{D}$가 직선 $\\mathrm{AB}$에 대하여 같은 쪽에 있고, 두 선분 $\\mathrm{AC}, \\mathrm{BD}$의 교점 $\\mathrm{P}$에 대하여 $\\angle\\mathrm{BPC}=75^\\circ$, $\\angle\\mathrm{DBC}=35^\\circ$, $\\angle\\mathrm{ADB}=70^\\circ$이다.<br>(나) 볼록사각형 $\\mathrm{ABCD}$에서 $\\angle\\mathrm{A}=72^\\circ$이고 $\\angle\\mathrm{C}$의 외각의 크기가 $72^\\circ$이다.<br>(다) 점 $\\mathrm{C}, \\mathrm{D}$가 직선 $\\mathrm{AB}$에 대하여 같은 쪽에 있고, $\\angle\\mathrm{ACB}=48^\\circ$, $\\angle\\mathrm{BDA}=52^\\circ$이다.<br>(라) 볼록사각형 $\\mathrm{ABCD}$에서 $\\angle\\mathrm{B}=95^\\circ$, $\\angle\\mathrm{D}=95^\\circ$이다.</p></div>",
    "choices": [
      "(가), (나), (다)",
      "(가), (나)",
      "(나), (다)",
      "(가), (라)",
      "(가), (나), (다), (라)"
    ],
    "answer": "②",
    "solution": "<p>(가) $\\triangle\\mathrm{PBC}$에서 $\\angle\\mathrm{ACB}=\\angle\\mathrm{PCB}=180^\\circ-75^\\circ-35^\\circ=70^\\circ$이므로 $\\angle\\mathrm{ACB}=\\angle\\mathrm{ADB}=70^\\circ$가 되어 한 원 위에 있다.</p><p>(나) $\\angle\\mathrm{C}$의 외각이 $72^\\circ$이므로 $\\angle\\mathrm{A}=\\angle\\mathrm{C}\\text{의 외각}$(또는 $\\angle\\mathrm{A}+\\angle\\mathrm{C}=72^\\circ+108^\\circ=180^\\circ$)이 성립해 한 원 위에 있다.</p><p>(다) $\\angle\\mathrm{ACB}\\ne\\angle\\mathrm{BDA}$이고, (라) $\\angle\\mathrm{B}+\\angle\\mathrm{D}=190^\\circ\\ne 180^\\circ$이므로 한 원 위에 있지 않다.</p>",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "거짓 조건 (다), (라)를 섞어 4개 조건을 텍스트로 판별하게 발전",
    "primaryMethod": "원주각과 내접사각형 판별 조건",
    "decisiveStep": "삼각형 내각합으로 ∠ACB를 구해 ∠ADB와 비교",
    "crossConceptKeys": [],
    "conditionKeys": [
      "같은 쪽 두 점",
      "볼록사각형"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-078",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "내접사각형과 연장선 교각",
    "category": "원주각",
    "tags": [
      "내접사각형",
      "외각",
      "비례 관계",
      "연립"
    ],
    "content": "<p>그림과 같이 원에 내접하는 사각형 $\\mathrm{ABCD}$에서 두 변 $\\mathrm{AB}, \\mathrm{DC}$의 연장선의 교점을 $\\mathrm{P}$, 두 변 $\\mathrm{AD}, \\mathrm{BC}$의 연장선의 교점을 $\\mathrm{Q}$라 하자. 각 직선 위의 점은 $A,B,P$ 순, $D,C,P$ 순, $A,D,Q$ 순, $B,C,Q$ 순이다. $\\angle\\mathrm{APD}=24^\\circ$이고 $\\angle\\mathrm{BCD}:\\angle\\mathrm{AQB}=2:1$일 때, $\\angle\\mathrm{A}$의 크기는?</p>",
    "choices": [
      "$38^\\circ$",
      "$40^\\circ$",
      "$44^\\circ$",
      "$48^\\circ$",
      "$68^\\circ$"
    ],
    "answer": "③",
    "solution": "<p>$\\angle\\mathrm{A}=x$라 하면 원에 내접하는 사각형의 성질에 의해 $\\angle\\mathrm{BCD}=180^\\circ-x$이다.</p><p>$\\triangle\\mathrm{PAD}$에서 $\\angle\\mathrm{ADC}=180^\\circ-x-24^\\circ=156^\\circ-x$이므로 $\\angle\\mathrm{ABC}=180^\\circ-\\angle\\mathrm{ADC}=x+24^\\circ$이다.</p><p>$\\triangle\\mathrm{QAB}$에서 $\\angle\\mathrm{Q}=180^\\circ-x-(x+24^\\circ)=156^\\circ-2x$이다.</p><p>$\\angle\\mathrm{BCD}:\\angle\\mathrm{Q}=2:1$이므로 $180^\\circ-x=2(156^\\circ-2x)=312^\\circ-4x$, $3x=132^\\circ$에서 $\\angle\\mathrm{A}=44^\\circ$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.85,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 연장선 교각 중 하나와 내각의 비가 주어져 ∠A를 역산하는 심화 문항",
    "primaryMethod": "내접사각형 대각·외각과 방정식",
    "decisiveStep": "∠ABC와 ∠Q를 x로 표현해 비례식 풀기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "연장선 교점",
      "각의 비"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q17-problem.svg",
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원과 비례 (두 현의 교점)",
    "category": "원과 비례",
    "tags": [
      "두 현의 교점",
      "이차방정식"
    ],
    "content": "<p>원의 두 현 $\\mathrm{AB}$와 $\\mathrm{CD}$의 교점을 $\\mathrm{P}$라 하자. $\\overline{\\mathrm{AP}}=9\\text{ cm}$, $\\overline{\\mathrm{BP}}=4\\text{ cm}$이고 $\\overline{\\mathrm{CP}}-\\overline{\\mathrm{DP}}=9\\text{ cm}$일 때, 현 $\\mathrm{CD}$의 길이는?</p>",
    "choices": [
      "$9\\text{ cm}$",
      "$12\\text{ cm}$",
      "$13\\text{ cm}$",
      "$15\\text{ cm}$",
      "$18\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "<p>원의 두 현이 한 점 $\\mathrm{P}$에서 만날 때 $\\overline{\\mathrm{AP}}\\cdot\\overline{\\mathrm{BP}}=\\overline{\\mathrm{CP}}\\cdot\\overline{\\mathrm{DP}}$가 성립한다.</p><p>$\\overline{\\mathrm{DP}}=t$ ($t>0$)라 두면 $\\overline{\\mathrm{CP}}=t+9$이므로 $t(t+9)=9\\times 4=36$이다.</p><p>$t^2+9t-36=(t+12)(t-3)=0$에서 $t=3$이므로 $\\overline{\\mathrm{DP}}=3\\text{ cm}$, $\\overline{\\mathrm{CP}}=12\\text{ cm}$이고 $\\overline{\\mathrm{CD}}=3+12=15\\text{ cm}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 선분의 차 조건을 결합해 이차방정식으로 현의 전체 길이를 구하는 문항",
    "primaryMethod": "원에서의 비례 관계와 이차방정식",
    "decisiveStep": "DP=t로 두고 t(t+9)=36 풀기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "두 현의 교점",
      "선분의 차"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q18-problem.svg",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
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
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "수직인 두 현과 사각형 넓이",
    "category": "원과 비례",
    "tags": [
      "직교 대각선",
      "피타고라스 정리",
      "원과 비례",
      "넓이"
    ],
    "content": "<p>그림과 같이 원에 내접하는 사각형 $\\mathrm{ABCD}$의 두 대각선 $\\mathrm{AC}, \\mathrm{BD}$가 점 $\\mathrm{P}$에서 수직으로 만난다. $\\overline{\\mathrm{AB}}=15\\text{ cm}$, $\\overline{\\mathrm{AP}}=12\\text{ cm}$, $\\overline{\\mathrm{CD}}=5\\text{ cm}$일 때, $\\square\\mathrm{ABCD}$의 넓이는?</p>",
    "choices": [
      "$\\dfrac{195}{2}\\text{ cm}^2$",
      "$90\\text{ cm}^2$",
      "$\\dfrac{165}{2}\\text{ cm}^2$",
      "$78\\text{ cm}^2$",
      "$60\\text{ cm}^2$"
    ],
    "answer": "①",
    "solution": "<p>직각삼각형 $\\mathrm{ABP}$에서 $\\overline{\\mathrm{BP}}=\\sqrt{15^2-12^2}=9\\text{ cm}$이다.</p><p>두 현 $\\mathrm{AC}, \\mathrm{BD}$의 교점 $\\mathrm{P}$에서 $\\overline{\\mathrm{AP}}\\cdot\\overline{\\mathrm{CP}}=\\overline{\\mathrm{BP}}\\cdot\\overline{\\mathrm{DP}}$이므로 $12\\overline{\\mathrm{CP}}=9\\overline{\\mathrm{DP}}$, 즉 $\\overline{\\mathrm{DP}}=\\dfrac{4}{3}\\overline{\\mathrm{CP}}$이다.</p><p>직각삼각형 $\\mathrm{CPD}$에서 $\\overline{\\mathrm{CP}}^2+\\left(\\dfrac{4}{3}\\overline{\\mathrm{CP}}\\right)^2=5^2$이므로 $\\dfrac{25}{9}\\overline{\\mathrm{CP}}^2=25$, $\\overline{\\mathrm{CP}}=3\\text{ cm}$, $\\overline{\\mathrm{DP}}=4\\text{ cm}$이다.</p><p>따라서 $\\overline{\\mathrm{AC}}=15\\text{ cm}$, $\\overline{\\mathrm{BD}}=13\\text{ cm}$이고 두 대각선이 직교하므로 넓이는 $\\dfrac{1}{2}\\times 15\\times 13=\\dfrac{195}{2}\\text{ cm}^2$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.85,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "피타고라스 정리와 원과 비례를 연립해 두 대각선 길이와 넓이를 구하는 심화 문항",
    "primaryMethod": "직각삼각형 닮음·비례와 직교 사각형 넓이",
    "decisiveStep": "BP=9 구한 뒤 CP:DP=3:4로 CP, DP 결정",
    "crossConceptKeys": [
      "M3-06-CIRCLE_LINE"
    ],
    "conditionKeys": [
      "직교 대각선",
      "피타고라스"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q19-problem.svg",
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "원주각 닮음과 선분 길이 역산",
    "category": "원과 비례",
    "tags": [
      "원주각 닮음",
      "이차방정식",
      "역추론"
    ],
    "content": "<p>그림의 원에서 $\\overset{\\frown}{\\mathrm{AM}}=\\overset{\\frown}{\\mathrm{BM}}$이고 두 현 $\\mathrm{AB}, \\mathrm{MQ}$의 교점을 $\\mathrm{P}$라 하자. $\\overline{\\mathrm{BM}}=6\\text{ cm}$, $\\overline{\\mathrm{PQ}}=5\\text{ cm}$일 때, $\\overline{\\mathrm{PM}}$의 길이는?</p>",
    "choices": [
      "$2\\text{ cm}$",
      "$3\\text{ cm}$",
      "$4\\text{ cm}$",
      "$2\\sqrt{6}\\text{ cm}$",
      "$5\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "<p>$\\overset{\\frown}{\\mathrm{AM}}=\\overset{\\frown}{\\mathrm{BM}}$이므로 $\\angle\\mathrm{BAM}=\\angle\\mathrm{BQM}=\\angle\\mathrm{PBM}$이다.</p><p>$\\triangle\\mathrm{PMB}$와 $\\triangle\\mathrm{BMQ}$에서 $\\angle\\mathrm{M}$이 공통이고 $\\angle\\mathrm{PBM}=\\angle\\mathrm{BQM}$이므로 $\\triangle\\mathrm{PMB}\\sim\\triangle\\mathrm{BMQ}$ (AA 닮음)이다.</p><p>따라서 $\\overline{\\mathrm{PM}}:\\overline{\\mathrm{BM}}=\\overline{\\mathrm{BM}}:\\overline{\\mathrm{MQ}}$, 즉 $\\overline{\\mathrm{BM}}^2=\\overline{\\mathrm{PM}}\\cdot\\overline{\\mathrm{MQ}}$이다.</p><p>$\\overline{\\mathrm{PM}}=x$ ($x>0$)라 두면 $x(x+5)=6^2=36$, $x^2+5x-36=(x+9)(x-4)=0$이므로 $\\overline{\\mathrm{PM}}=4\\text{ cm}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": 0.85,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "BM이 주어지고 PM을 이차방정식으로 역산하는 심화 발전 문항",
    "primaryMethod": "삼각형 AA 닮음과 이차방정식",
    "decisiveStep": "△PMB∽△BMQ에서 BM²=PM·MQ 도출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "호의 이등분",
      "현의 교점"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q20-problem.svg",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-074",
    "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
    "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "삼각비를 이용한 직각삼각형 변 역산",
    "category": "삼각비",
    "tags": [
      "서술형",
      "삼각비",
      "역추론"
    ],
    "content": "<p>[서술형 1] 그림과 같이 $\\angle\\mathrm{C}=90^\\circ$, $\\angle\\mathrm{A}=30^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 변 $\\mathrm{AC}$ 위의 점 $\\mathrm{D}$에 대하여 $\\angle\\mathrm{DBC}=45^\\circ$이고 $\\overline{\\mathrm{AD}}=6(\\sqrt{3}-1)\\text{ cm}$일 때, 다음 물음에 답하여라. [총 4점]</p><p>(1) $\\overline{\\mathrm{BC}}$의 길이를 구하는 과정을 서술하시오. (2점)<br>(2) $\\overline{\\mathrm{AB}}$의 길이를 구하시오. (2점)</p>",
    "choices": [],
    "answer": "(1) $6\\text{ cm}$, (2) $12\\text{ cm}$",
    "solution": "<p>(1) $\\overline{\\mathrm{BC}}=x\\text{ cm}$라 하면 직각삼각형 $\\mathrm{DBC}$에서 $\\overline{\\mathrm{CD}}=\\overline{\\mathrm{BC}}\\tan 45^\\circ=x\\text{ cm}$이고, 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}=\\dfrac{\\overline{\\mathrm{BC}}}{\\tan 30^\\circ}=\\sqrt{3}x\\text{ cm}$이다.</p><p>따라서 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{AC}}-\\overline{\\mathrm{CD}}=(\\sqrt{3}-1)x=6(\\sqrt{3}-1)$이므로 $\\overline{\\mathrm{BC}}=6\\text{ cm}$이다.</p><p>(2) 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}}=\\dfrac{\\overline{\\mathrm{BC}}}{\\sin 30^\\circ}=\\dfrac{6}{\\frac{1}{2}}=12\\text{ cm}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "AD가 주어졌을 때 BC와 AB를 역추론하는 서술형 문항",
    "primaryMethod": "특수각 탄젠트·사인 활용",
    "decisiveStep": "BC=x로 두고 AC-CD=AD 방정식 풀기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "특수각 30도, 45도"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q21-problem.svg",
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "예각삼각형의 수선과 넓이",
    "category": "삼각비의 활용",
    "tags": [
      "서술형",
      "수선",
      "삼각형 넓이"
    ],
    "content": "<p>[서술형 2] 그림의 $\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{B}=60^\\circ$, $\\angle\\mathrm{C}=75^\\circ$이고 $\\overline{\\mathrm{BC}}=8\\text{ cm}$일 때, 다음 물음에 답하여라. [총 4점]</p><p>(1) 꼭짓점 $\\mathrm{C}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{CH}}$와 $\\overline{\\mathrm{AB}}$의 길이를 각각 구하시오. (2점)<br>(2) $\\triangle\\mathrm{ABC}$의 넓이를 구하시오. (2점)</p>",
    "choices": [],
    "answer": "(1) $\\overline{\\mathrm{CH}}=4\\sqrt{3}\\text{ cm}$, $\\overline{\\mathrm{AB}}=(4+4\\sqrt{3})\\text{ cm}$, (2) $(24+8\\sqrt{3})\\text{ cm}^2$",
    "solution": "<p>(1) 직각삼각형 $\\mathrm{BCH}$에서 $\\overline{\\mathrm{BH}}=8\\cos 60^\\circ=4\\text{ cm}$, $\\overline{\\mathrm{CH}}=8\\sin 60^\\circ=4\\sqrt{3}\\text{ cm}$이다.</p><p>한편 $\\angle\\mathrm{A}=180^\\circ-(60^\\circ+75^\\circ)=45^\\circ$이므로 직각삼각형 $\\mathrm{ACH}$는 직각이등변삼각형이 되어 $\\overline{\\mathrm{AH}}=\\overline{\\mathrm{CH}}=4\\sqrt{3}\\text{ cm}$이다.</p><p>따라서 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BH}}+\\overline{\\mathrm{AH}}=(4+4\\sqrt{3})\\text{ cm}$이다.</p><p>(2) $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2}\\times(4+4\\sqrt{3})\\times 4\\sqrt{3}=(24+8\\sqrt{3})\\text{ cm}^2$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.85,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "각도 조합을 60°·75°로 바꾸고 수선 CH를 안내해 넓이를 구하는 문항",
    "primaryMethod": "수선 분할과 특수각 삼각비",
    "decisiveStep": "∠A=45°를 구해 CH, BH, AH 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "특수각 60도, 75도"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q22-problem.svg",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-05",
      "M3-05-TRIG_RATIO_APPLICATION"
    ],
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "삼각형의 내접원과 접선 길이",
    "category": "원과 직선",
    "tags": [
      "서술형",
      "내접원",
      "둘레"
    ],
    "content": "<p>[서술형 3] 그림과 같이 원 $\\mathrm{O}$가 $\\triangle\\mathrm{ABC}$에 내접하고, 세 점 $\\mathrm{D}, \\mathrm{E}, \\mathrm{F}$는 각각 변 $\\mathrm{AB}, \\mathrm{BC}, \\mathrm{CA}$ 위의 접점이다. $\\overline{\\mathrm{AD}}=4\\text{ cm}$, $\\overline{\\mathrm{BE}}=6\\text{ cm}$이고 $\\triangle\\mathrm{ABC}$의 둘레의 길이가 $26\\text{ cm}$일 때, 다음 물음에 답하여라. [총 4점]</p><p>(1) $\\overline{\\mathrm{CF}}$의 길이를 구하시오. (2점)<br>(2) 변 $\\mathrm{AC}$의 길이를 구하시오. (2점)</p>",
    "choices": [],
    "answer": "(1) $3\\text{ cm}$, (2) $7\\text{ cm}$",
    "solution": "<p>(1) 원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{AF}}=\\overline{\\mathrm{AD}}=4\\text{ cm}$, $\\overline{\\mathrm{BD}}=\\overline{\\mathrm{BE}}=6\\text{ cm}$, $\\overline{\\mathrm{CE}}=\\overline{\\mathrm{CF}}=x\\text{ cm}$라 둘 수 있다.</p><p>$\\triangle\\mathrm{ABC}$의 둘레의 길이가 $26\\text{ cm}$이므로 $2(4+6+x)=26$, $10+x=13$에서 $\\overline{\\mathrm{CF}}=x=3\\text{ cm}$이다.</p><p>(2) $\\overline{\\mathrm{AC}}=\\overline{\\mathrm{AF}}+\\overline{\\mathrm{CF}}=4+3=7\\text{ cm}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "둘레와 두 접선 길이가 주어지고 나머지 접선과 변을 구하는 역방향 문항",
    "primaryMethod": "접선 길이의 합과 둘레",
    "decisiveStep": "둘레의 절반에서 AD+BE 빼기",
    "crossConceptKeys": [],
    "conditionKeys": [
      "내접원",
      "둘레"
    ],
    "integrationPattern": "SINGLE_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q23-problem.svg",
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": 24,
    "displayNo": 24,
    "sourceOrdinal": 24,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "원의 할선과 이차방정식",
    "category": "원과 비례",
    "tags": [
      "서술형",
      "할선",
      "이차방정식"
    ],
    "content": "<p>[서술형 4] 그림에서 점 $\\mathrm{P}$는 현 $\\mathrm{AB}$와 현 $\\mathrm{CD}$의 연장선의 교점이고 점 $\\mathrm{A}$는 선분 $\\mathrm{PB}$ 위에, 점 $\\mathrm{C}$는 선분 $\\mathrm{PD}$ 위에 있다. $\\overline{\\mathrm{PA}}=4\\text{ cm}$, $\\overline{\\mathrm{AB}}=11\\text{ cm}$이고 $\\overline{\\mathrm{CD}}=\\overline{\\mathrm{PC}}+2\\text{ cm}$일 때, 다음 물음에 답하여라. [총 4점]</p><p>(1) $\\overline{\\mathrm{PC}}=x\\text{ cm}$라 할 때, $x$에 관한 이차방정식을 세우시오. (2점)<br>(2) $\\overline{\\mathrm{PD}}$의 길이를 구하시오. (2점)</p>",
    "choices": [],
    "answer": "(1) $x^2+x-30=0$ (또는 $2x^2+2x-60=0$), (2) $12\\text{ cm}$",
    "solution": "<p>(1) $\\overline{\\mathrm{PB}}=\\overline{\\mathrm{PA}}+\\overline{\\mathrm{AB}}=4+11=15\\text{ cm}$이고, $\\overline{\\mathrm{PC}}=x\\text{ cm}$이면 $\\overline{\\mathrm{CD}}=x+2\\text{ cm}$이므로 $\\overline{\\mathrm{PD}}=2x+2\\text{ cm}$이다.</p><p>할선의 성질에 의해 $\\overline{\\mathrm{PA}}\\cdot\\overline{\\mathrm{PB}}=\\overline{\\mathrm{PC}}\\cdot\\overline{\\mathrm{PD}}$이므로 $4\\times 15=x(2x+2)$, 즉 $2x^2+2x-60=0$ ($x^2+x-30=0$)이다.</p><p>(2) $(x+6)(x-5)=0$이고 $x>0$이므로 $x=5$이다. 따라서 $\\overline{\\mathrm{PD}}=2\\times 5+2=12\\text{ cm}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.85,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "할선 비례식에 선분 관계식을 결합해 이차방정식을 세우는 문항",
    "primaryMethod": "할선의 비례와 이차방정식",
    "decisiveStep": "PB=15, PD=2x+2로 할선 공식 적용",
    "crossConceptKeys": [],
    "conditionKeys": [
      "할선",
      "선분 관계식"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q24-problem.svg",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": 25,
    "displayNo": 25,
    "sourceOrdinal": 25,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "직각삼각형 내접원의 반지름 역추론",
    "category": "원과 직선",
    "tags": [
      "서술형",
      "내접원",
      "직각삼각형",
      "피타고라스"
    ],
    "content": "<p>[서술형 5] 그림과 같이 $\\angle\\mathrm{C}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에 원 $\\mathrm{O}$가 내접하고, 세 점 $\\mathrm{P}, \\mathrm{Q}, \\mathrm{R}$은 각각 변 $\\mathrm{AB}, \\mathrm{BC}, \\mathrm{CA}$ 위의 접점이다. $\\overline{\\mathrm{AP}}=12\\text{ cm}$, $\\overline{\\mathrm{BP}}=5\\text{ cm}$일 때, 다음 물음에 답하여라. [총 4점]</p><p>(1) 내접원 $\\mathrm{O}$의 반지름의 길이를 $r\\text{ cm}$라 할 때, $r$에 관한 이차방정식을 세우시오. (2점)<br>(2) 내접원 $\\mathrm{O}$의 반지름의 길이 $r$을 구하시오. (2점)</p>",
    "choices": [],
    "answer": "(1) $r^2+17r-60=0$ (또는 $(12+r)^2+(5+r)^2=17^2$), (2) $3\\text{ cm}$",
    "solution": "<p>(1) $\\overline{\\mathrm{AR}}=\\overline{\\mathrm{AP}}=12\\text{ cm}$, $\\overline{\\mathrm{BQ}}=\\overline{\\mathrm{BP}}=5\\text{ cm}$이고 $\\angle\\mathrm{C}=90^\\circ$이므로 $\\overline{\\mathrm{CR}}=\\overline{\\mathrm{CQ}}=r\\text{ cm}$이다.</p><p>따라서 $\\overline{\\mathrm{AB}}=17\\text{ cm}$, $\\overline{\\mathrm{AC}}=(12+r)\\text{ cm}$, $\\overline{\\mathrm{BC}}=(5+r)\\text{ cm}$이고 피타고라스 정리에 의해 $(12+r)^2+(5+r)^2=17^2$, 정리하면 $2r^2+34r-120=0$, 즉 $r^2+17r-60=0$이다.</p><p>(2) $(r+20)(r-3)=0$이고 $r>0$이므로 $r=3\\text{ cm}$이다.</p>",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "15_왕의중_2학기_기말_중3_유사2_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.85,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "빗변의 접점 분할 길이가 주어지고 내접원 반지름 r을 역추론하는 심화 서술형",
    "primaryMethod": "내접원 접선 길이와 피타고라스 정리",
    "decisiveStep": "CR=CQ=r을 이용해 세 변을 r로 표현",
    "crossConceptKeys": [],
    "conditionKeys": [
      "직각삼각형",
      "내접원 접점"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/15_왕의중_2학기_기말_중3_유사2/q25-problem.svg",
    "choiceTableUsed": "M3-RPM-2015",
    "sourceUnitKeys": [
      "M3-06",
      "M3-06-CIRCLE_LINE"
    ],
    "rpmPrimaryRecordId": "M3-RPM-072",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH"
  }
];
