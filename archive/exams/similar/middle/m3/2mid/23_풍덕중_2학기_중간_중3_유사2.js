window.examTitle = "23_풍덕중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2023 풍덕중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "23_풍덕중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/23_풍덕중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    5,
    2,
    1,
    5,
    5,
    2,
    3,
    1,
    4,
    4,
    5,
    1,
    3,
    4,
    1,
    3,
    2,
    2,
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
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 삼각비의 곱 계산",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "다음 그림과 같이 각 $\\mathrm{A}$가 공통인 두 직각삼각형에서 $\\angle\\mathrm{B}=90^\\circ$, $\\overline{\\mathrm{AB}}=8$, $\\overline{\\mathrm{BC}}=15$일 때, $\\angle\\mathrm{ACB}=x$에 대하여 $\\sin x \\times \\cos x$의 값은? (3점)",
    "choices": [
      "$\\dfrac{64}{289}$",
      "$\\dfrac{8}{25}$",
      "$\\dfrac{120}{289}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{8}{15}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = 17$이다.\n$\\angle\\mathrm{ACB}=x$이므로 $\\sin x = \\dfrac{8}{17}$, $\\cos x = \\dfrac{15}{17}$이다.\n따라서 $\\sin x \\times \\cos x = \\dfrac{8}{17} \\times \\dfrac{15}{17} = \\dfrac{120}{289}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 직각삼각형으로 수치를 바꾸고 sin x × cos x를 구하도록 변경했다.",
    "primaryMethod": "피타고라스 정리로 빗변 $17$을 구한 뒤 $\\sin x$와 $\\cos x$를 곱한다.",
    "decisiveStep": "기준각 $x=\\angle\\mathrm{ACB}$에 대한 대변 $8$과 이웃변 $15$를 구분하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_RADICAL_GEOMETRIC_APPLICATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q01-problem.svg",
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
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "탄젠트 값을 이용한 직각삼각형 두 변의 길이 곱",
    "category": "삼각비",
    "tags": [
      "삼각비와 길이",
      "피타고라스 정리"
    ],
    "content": "다음 직각삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{C}=90^\\circ$, $\\overline{\\mathrm{AC}}=4$, $\\overline{\\mathrm{BC}}=x$, $\\overline{\\mathrm{AB}}=y$)에서 $\\tan\\alpha = \\dfrac{2}{3}$일 때, $x \\times y$의 값은? (단, $\\angle\\mathrm{B}=\\alpha$) (3점)",
    "choices": [
      "$6\\sqrt{13}$",
      "$24$",
      "$12\\sqrt{5}$",
      "$8\\sqrt{13}$",
      "$12\\sqrt{13}$"
    ],
    "answer": "⑤",
    "solution": "$\\tan\\alpha = \\dfrac{4}{x} = \\dfrac{2}{3}$이므로 $2x = 12$, $x = 6$이다.\n피타고라스 정리에 의해 $y = \\sqrt{4^2 + 6^2} = \\sqrt{16 + 36} = \\sqrt{52} = 2\\sqrt{13}$이다.\n따라서 $x \\times y = 6 \\times 2\\sqrt{13} = 12\\sqrt{13}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수가 1이 아닌 탄젠트 값 2/3과 AC=4를 주어 비례식과 근호 정리를 확인한다.",
    "primaryMethod": "$\\tan\\alpha=\\frac{4}{x}=\\frac{2}{3}$에서 $x=6$을 구하고 $y=2\\sqrt{13}$을 구해 곱한다.",
    "decisiveStep": "비례식 $\\frac{4}{x}=\\frac{2}{3}$을 푸는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_APPLICATION",
      "CC_RADICAL_GEOMETRIC_APPLICATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "탄젠트 값으로 사인 값 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "예각 $A$에 대하여 $\\tan A = \\dfrac{15}{8}$일 때, $\\sin A$의 값은? (3점)",
    "choices": [
      "$\\dfrac{8}{17}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{17}{15}$",
      "$\\dfrac{15}{8}$",
      "$\\dfrac{17}{8}$"
    ],
    "answer": "②",
    "solution": "$\\tan A = \\dfrac{15}{8}$이므로 대변의 비가 $15$, 이웃한 변의 비가 $8$인 직각삼각형에서 빗변의 비는 $\\sqrt{15^2 + 8^2} = 17$이다.\n따라서 $\\sin A = \\dfrac{15}{17}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 삼각형으로 바꾸고 목표를 cos A에서 sin A로 변경했다.",
    "primaryMethod": "대변 $15$, 이웃변 $8$로 빗변 $17$을 구해 $\\sin A$를 계산한다.",
    "decisiveStep": "피타고라스 수 8-15-17을 적용하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "닮은 두 직각삼각형에서 같은 각을 찾아 cos x 구하기",
    "category": "삼각비",
    "tags": [
      "직각삼각형의 닮음",
      "삼각비의 뜻"
    ],
    "content": "다음 그림과 같이 $\\angle BAC=\\angle CAG=90^\\circ$, $\\angle\\mathrm{ACG}=\\angle\\mathrm{ABC}$인 두 직각삼각형 $\\mathrm{ABC}$, $\\mathrm{ACG}$에서 $\\overline{\\mathrm{AC}}=9$, $\\overline{\\mathrm{BC}}=15$이고 $\\angle\\mathrm{AGC}=x$라 할 때, $\\cos x$의 값은? (3점)",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "①",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{A}=90^\\circ$이므로 $\\angle\\mathrm{ABC}+\\angle\\mathrm{ACB}=90^\\circ$이다.\n$\\triangle\\mathrm{ACG}$($\\angle\\mathrm{CAG}=90^\\circ$)에서 $\\angle\\mathrm{ACG}+x=90^\\circ$이고 $\\angle\\mathrm{ACG}=\\angle\\mathrm{ABC}$이므로 $x = \\angle\\mathrm{ACB}$이다.\n따라서 $\\cos x = \\cos(\\angle\\mathrm{ACB}) = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{9}{15} = \\dfrac{3}{5}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q04-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "9-12-15 직각삼각형으로 수치를 변경했다.",
    "primaryMethod": "여각 관계로 $x=\\angle\\mathrm{ACB}$임을 밝혀 $\\triangle\\mathrm{ABC}$에서 $\\cos x$를 읽는다.",
    "decisiveStep": "$\\angle\\mathrm{AGC}=\\angle\\mathrm{ACB}$임을 여각 관계로 도출하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q04-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "예각의 삼각비 값의 변화와 범위 성질",
    "category": "삼각비",
    "tags": [
      "삼각비의 값의 변화",
      "삼각비의 대소 관계"
    ],
    "content": "$0^\\circ < x < 90^\\circ$일 때, 삼각비에 대한 설명으로 옳은 것은? (3점)",
    "choices": [
      "$\\sin x$의 값은 $1$보다 클 수 있다.",
      "$\\tan x$의 값은 항상 $1$보다 작다.",
      "$x$의 값이 커지면 $\\cos x$의 값도 커진다.",
      "$0^\\circ < x < 45^\\circ$일 때, $\\sin x > \\cos x$이다.",
      "$x=45^\\circ$일 때, $\\sin x = \\cos x$이다."
    ],
    "answer": "⑤",
    "solution": "$0^\\circ < x < 90^\\circ$에서 $x$가 커지면 $\\sin x$와 $\\tan x$는 커지고 $\\cos x$는 작아진다.\n$x=45^\\circ$일 때 $\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$이므로 옳은 설명은 '$x=45^\\circ$일 때, $\\sin x = \\cos x$이다.'이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 질문 방향을 반전했다.",
    "primaryMethod": "$0^\\circ<x<90^\\circ$에서 각 삼각비의 증감과 치역, $45^\\circ$ 기준 대소를 점검한다.",
    "decisiveStep": "$x=45^\\circ$에서 $\\sin 45^\\circ=\\cos 45^\\circ$임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_ORDER"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "연속 수선으로 나뉜 닮음 직각삼각형에서 cos x 표현 판별",
    "category": "삼각비",
    "tags": [
      "직각삼각형의 닮음",
      "삼각비의 뜻"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{A}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $D$, 점 $D$에서 $\\overline{\\mathrm{AB}}$에 내린 수선의 발을 $E$라 하자. $\\angle\\mathrm{ABC}=x$라 할 때, $\\cos x$의 값과 같지 않은 것은? (단, $x\\ne45^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{\\overline{\\mathrm{BE}}}{\\overline{\\mathrm{BD}}}$",
      "$\\dfrac{\\overline{\\mathrm{AD}}}{\\overline{\\mathrm{AC}}}$",
      "$\\dfrac{\\overline{\\mathrm{BD}}}{\\overline{\\mathrm{AB}}}$",
      "$\\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{BC}}}$",
      "$\\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{AC}}}$"
    ],
    "answer": "⑤",
    "solution": "$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{DBA} \\sim \\triangle\\mathrm{DAC} \\sim \\triangle\\mathrm{EBD}$이므로 $\\angle\\mathrm{ABC} = \\angle\\mathrm{CAD} = \\angle\\mathrm{DBE} = x$이다.\n각 직각삼각형에서 $\\cos x$를 구하면\n$\\triangle\\mathrm{ABC}$: $\\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{BC}}}$, $\\triangle\\mathrm{DBA}$: $\\dfrac{\\overline{\\mathrm{BD}}}{\\overline{\\mathrm{AB}}}$, $\\triangle\\mathrm{EBD}$: $\\dfrac{\\overline{\\mathrm{BE}}}{\\overline{\\mathrm{BD}}}$, $\\triangle\\mathrm{DAC}$: $\\dfrac{\\overline{\\mathrm{AD}}}{\\overline{\\mathrm{AC}}}$\n한편 $\\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{AC}}}$는 $\\sin x$의 값이고 $x\\ne45^\\circ$이므로 $\\cos x$와 같지 않다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q06-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin x 판별에서 cos x 판별로 목표 삼각비를 전환했다.",
    "primaryMethod": "4개의 닮은 직각삼각형에서 각 $x$의 위치를 찾고 각각의 $\\cos x$ 비를 확인한다.",
    "decisiveStep": "$\\triangle\\mathrm{DAC}$에서 $\\frac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{AC}}}=\\sin x$임을 구분하는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q06-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "반지름이 5인 사분원에서 외부 접선 길이 표현",
    "category": "삼각비",
    "tags": [
      "사분원",
      "삼각비의 뜻"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $5$인 사분원에서 점 $C$는 반직선 $OA$ 위에 있고, $B$는 반지름 $OD$ 위에 있다. $\\angle\\mathrm{AOB}=x$($\\overline{\\mathrm{AB}}\\perp\\overline{\\mathrm{OB}}$, $\\overline{\\mathrm{CD}}\\perp\\overline{\\mathrm{OD}}$)일 때, 선분의 길이를 $x$의 삼각비로 항상 바르게 나타낸 것은? (4점)",
    "choices": [
      "$\\overline{\\mathrm{AB}}=5\\cos x$",
      "$\\overline{\\mathrm{CD}}=5\\tan x$",
      "$\\overline{\\mathrm{CD}}=\\dfrac{5}{\\tan x}$",
      "$\\overline{\\mathrm{OD}}=5\\cos x$",
      "$\\overline{\\mathrm{OB}}=5\\sin x$"
    ],
    "answer": "②",
    "solution": "반지름이 $5$이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 5$이다.\n직각삼각형 $\\mathrm{OCD}$에서 $\\tan x = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{OD}}} = \\dfrac{\\overline{\\mathrm{CD}}}{5}$이므로 $\\overline{\\mathrm{CD}} = 5\\tan x$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q07-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 5로 바꾸고 외부 접선 CD의 길이 표현(5tan x)을 찾게 했다.",
    "primaryMethod": "반지름 $\\overline{\\mathrm{OD}}=5$인 직각삼각형 $\\mathrm{OCD}$에서 $\\tan x$를 적용한다.",
    "decisiveStep": "밑변 $\\overline{\\mathrm{OD}}=5$를 이용해 $\\overline{\\mathrm{CD}}=5\\tan x$를 구하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q07-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "여각의 삼각비 성질을 이용한 식의 계산",
    "category": "삼각비",
    "tags": [
      "여각의 삼각비",
      "삼각비의 관계"
    ],
    "content": "$\\dfrac{\\sin 10^\\circ}{\\cos 80^\\circ} + \\dfrac{\\cos 25^\\circ}{\\sin 65^\\circ} + \\tan 20^\\circ \\times \\tan 70^\\circ$의 값은? (4점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "예각 $A$에 대하여 $\\cos(90^\\circ - A) = \\sin A$, $\\sin(90^\\circ - A) = \\cos A$, $\\tan A \\times \\tan(90^\\circ - A) = 1$이 성립한다.\n따라서 $\\cos 80^\\circ = \\sin 10^\\circ$, $\\sin 65^\\circ = \\cos 25^\\circ$, $\\tan 20^\\circ \\times \\tan 70^\\circ = 1$이므로\n$$\\dfrac{\\sin 10^\\circ}{\\sin 10^\\circ} + \\dfrac{\\cos 25^\\circ}{\\cos 25^\\circ} + 1 = 1 + 1 + 1 = 3$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈을 덧셈으로 바꾸고 각도를 10°·25°·20°로 교체해 결과값이 3이 되도록 설계했다.",
    "primaryMethod": "합이 $90^\\circ$인 두 각의 여각 관계로 각 항이 $1$임을 확인해 더한다.",
    "decisiveStep": "세 항이 각각 $1$로 단순화됨을 파악하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "예각삼각형에서 높이를 미지수로 두고 길이 구하기",
    "category": "삼각비",
    "tags": [
      "일반 삼각형의 높이",
      "특수각의 삼각비"
    ],
    "content": "다음 그림과 같이 $\\overline{\\mathrm{BC}}=16$, $\\angle\\mathrm{ABC}=60^\\circ$, $\\angle\\mathrm{ACB}=45^\\circ$인 $\\triangle\\mathrm{ABC}$에서 꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $H$라 할 때, 높이 $\\overline{\\mathrm{AH}}$의 길이는? (4점)",
    "choices": [
      "$24-8\\sqrt{3}$",
      "$8\\sqrt{3}-8$",
      "$12-4\\sqrt{3}$",
      "$16-8\\sqrt{3}$",
      "$8-4\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AH}} = h$라 하자.\n직각삼각형 $\\mathrm{ABH}$($\\angle\\mathrm{B}=60^\\circ$)에서 $\\overline{\\mathrm{BH}} = \\dfrac{h}{\\tan 60^\\circ} = \\dfrac{h}{\\sqrt{3}}$이고,\n직각삼각형 $\\mathrm{ACH}$($\\angle\\mathrm{C}=45^\\circ$)에서 $\\overline{\\mathrm{HC}} = \\dfrac{h}{\\tan 45^\\circ} = h$이다.\n$\\overline{\\mathrm{BH}} + \\overline{\\mathrm{HC}} = 16$이므로\n$$\\dfrac{h}{\\sqrt{3}} + h = 16 \\implies h\\left(\\dfrac{1 + \\sqrt{3}}{\\sqrt{3}}\\right) = 16 \\implies h = \\dfrac{16\\sqrt{3}}{\\sqrt{3} + 1} = 8\\sqrt{3}(\\sqrt{3} - 1) = 24 - 8\\sqrt{3}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q09-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "BC=16으로 수치를 변경해 새로운 유리화 결과 24-8√3을 구하게 했다.",
    "primaryMethod": "높이 $h$로 $\\overline{\\mathrm{BH}}, \\overline{\\mathrm{HC}}$를 나타내어 합이 $16$임을 푼다.",
    "decisiveStep": "$\\left(1+\\frac{1}{\\sqrt{3}}\\right)h = 16$을 유리화하는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_RADICAL_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q09-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "사분원과 삼각비를 이용한 사다리꼴의 넓이",
    "category": "삼각비",
    "tags": [
      "사분원",
      "사다리꼴의 넓이"
    ],
    "content": "반지름의 길이가 $26$인 사분원에서 점 $A$는 호 위에 있고, 점 $B$는 $A$에서 반지름 $OC$에 내린 수선의 발이다. 점 $C$에서 그은 접선과 반직선 $OA$의 교점을 $D$라 하자. $\\angle AOC=x$이고 $\\tan x=\\dfrac{5}{12}$일 때, 사다리꼴 $ABCD$의 넓이는? (4점)",
    "choices": [
      "$\\dfrac{125}{3}$",
      "$\\dfrac{135}{4}$",
      "$\\dfrac{65}{3}$",
      "$\\dfrac{125}{6}$",
      "$20$"
    ],
    "answer": "④",
    "solution": "반지름이 $26$이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}} = 26$이다.\n직각삼각형 $\\mathrm{OAB}$에서 $\\tan x = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{OB}}} = \\dfrac{5}{12}$이므로 세 변의 길이의 비는 $5 : 12 : 13$이다.\n$\\overline{\\mathrm{OA}} = 26$이므로 $\\overline{\\mathrm{AB}} = 10$, $\\overline{\\mathrm{OB}} = 24$, 따라서 $\\overline{\\mathrm{BC}} = 26 - 24 = 2$이다.\n직각삼각형 $\\mathrm{OCD}$에서 $\\tan x = \\dfrac{\\overline{\\mathrm{CD}}}{26} = \\dfrac{5}{12}$이므로 $\\overline{\\mathrm{CD}} = \\dfrac{65}{6}$이다.\n따라서 사다리꼴 $\\mathrm{ABCD}$의 넓이는\n$$\\dfrac{1}{2} \\times \\left(10 + \\dfrac{65}{6}\\right) \\times 2 = \\dfrac{125}{6}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형과 반지름 26으로 수치를 전면 교체했다.",
    "primaryMethod": "$5:12:13$ 비로 $\\overline{\\mathrm{AB}}, \\overline{\\mathrm{OB}}$를 구한 뒤 $\\overline{\\mathrm{CD}}$를 계산해 사다리꼴 넓이를 구한다.",
    "decisiveStep": "사다리꼴의 높이 $\\overline{\\mathrm{BC}}=26-24=2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_TRAPEZOID_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q10-problem.svg",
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형에서 한 변과 두 예각을 이용한 변의 길이 표현",
    "category": "삼각비",
    "tags": [
      "삼각비로 변 표현"
    ],
    "content": "$\\angle\\mathrm{B}=90^\\circ$, $\\overline{\\mathrm{AB}}=c$, $\\angle\\mathrm{BCA}=x$, $\\angle\\mathrm{BAC}=y$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{AC}}$의 길이를 삼각비로 잘못 나타낸 것은? (4점)",
    "choices": [
      "$\\overline{\\mathrm{BC}}=c\\tan y$",
      "$\\overline{\\mathrm{AC}}=\\dfrac{c}{\\sin x}$",
      "$\\overline{\\mathrm{BC}}=\\dfrac{c}{\\tan x}$",
      "$\\overline{\\mathrm{BC}}=c\\cos y$",
      "$\\overline{\\mathrm{AC}}=\\dfrac{c}{\\cos y}$"
    ],
    "answer": "④",
    "solution": "$\\angle\\mathrm{B}=90^\\circ$, $\\overline{\\mathrm{AB}}=c$이므로\n$\\tan x = \\dfrac{c}{\\overline{\\mathrm{BC}}} \\implies \\overline{\\mathrm{BC}} = \\dfrac{c}{\\tan x}$, $\\tan y = \\dfrac{\\overline{\\mathrm{BC}}}{c} \\implies \\overline{\\mathrm{BC}} = c\\tan y$,\n$\\sin x = \\dfrac{c}{\\overline{\\mathrm{AC}}} \\implies \\overline{\\mathrm{AC}} = \\dfrac{c}{\\sin x}$, $\\cos y = \\dfrac{c}{\\overline{\\mathrm{AC}}} \\implies \\overline{\\mathrm{AC}} = \\dfrac{c}{\\cos y}$이다.\n따라서 $\\overline{\\mathrm{BC}} = c\\cos y$라고 한 선지가 잘못되었다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 변을 BC=a에서 AB=c로 바꾸어 5개 표현을 모두 새로 구성했다.",
    "primaryMethod": "주어진 변 $\\overline{\\mathrm{AB}}=c$를 기준으로 각 $x, y$에 대한 삼각비 정의를 점검한다.",
    "decisiveStep": "$\\angle\\mathrm{BAC}=y$에 대하여 $\\overline{\\mathrm{BC}}$는 대변이므로 $\\tan y$가 필요함을 확인하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-059",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "닮음 직각삼각형 분할과 탄젠트를 이용한 삼각형 둘레 구하기",
    "category": "삼각비",
    "tags": [
      "삼각비와 길이",
      "직각삼각형의 닮음"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{BAC}=90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{A}$로부터 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $H$라 하자. $\\angle\\mathrm{CAH}=\\angle\\mathrm{ABC}=a$이고 $\\tan a=\\dfrac{1}{2}$, $\\overline{\\mathrm{BC}}=25$일 때, $\\triangle\\mathrm{ABC}$의 둘레의 길이는? (4점)",
    "choices": [
      "$25+5\\sqrt{5}$",
      "$25+10\\sqrt{5}$",
      "$50$",
      "$55$",
      "$25+15\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AH}} = h$라 하면 직각삼각형 $\\mathrm{ABH}$에서 $\\tan a = \\dfrac{h}{\\overline{\\mathrm{BH}}} = \\dfrac{1}{2}$이므로 $\\overline{\\mathrm{BH}} = 2h$이고,\n직각삼각형 $\\mathrm{AHC}$에서 $\\tan a = \\dfrac{\\overline{\\mathrm{HC}}}{h} = \\dfrac{1}{2}$이므로 $\\overline{\\mathrm{HC}} = \\dfrac{h}{2}$이다.\n$\\overline{\\mathrm{BC}} = 2h + \\dfrac{h}{2} = \\dfrac{5}{2}h = 25$이므로 $h = 10$이다.\n따라서 $\\overline{\\mathrm{BH}}=20$, $\\overline{\\mathrm{HC}}=5$이므로 $\\overline{\\mathrm{AB}} = \\sqrt{20^2 + 10^2} = 10\\sqrt{5}$, $\\overline{\\mathrm{AC}} = \\sqrt{10^2 + 5^2} = 5\\sqrt{5}$이다.\n그러므로 $\\triangle\\mathrm{ABC}$의 둘레의 길이는 $25 + 10\\sqrt{5} + 5\\sqrt{5} = 25 + 15\\sqrt{5}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "BC=25와 tan a=1/2로 수치를 바꾸어 새로운 둘레 25+15√5를 구하게 했다.",
    "primaryMethod": "높이 $h$로 $\\overline{\\mathrm{BH}}, \\overline{\\mathrm{HC}}$를 표현해 $h=10$을 구한 뒤 두 빗변을 구해 더한다.",
    "decisiveStep": "$\\frac{5}{2}h=25$에서 $h=10$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO_DEFINITIONS",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "두 특수각 직각삼각형 결합 도형에서 cos 15° 유도",
    "category": "삼각비",
    "tags": [
      "비특수각의 삼각비",
      "특수각의 삼각비"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{B}=90^\\circ, \\angle\\mathrm{CAB}=45^\\circ$인 직각삼각형 $\\mathrm{ABC}$와 $\\angle\\mathrm{ACD}=90^\\circ, \\angle\\mathrm{CAD}=30^\\circ, \\overline{\\mathrm{CD}}=4$인 직각삼각형 $\\mathrm{ACD}$를 선분 $AC$의 같은 쪽에 겹쳐 놓았다. 이때 점 $D$에서 $\\overline{\\mathrm{AB}}$의 연장선에 내린 수선의 발을 $E$라 할 때, $\\cos 15^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$2-\\sqrt{3}$",
      "$\\dfrac{\\sqrt{6}-\\sqrt{2}}{4}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ACD}$($\\angle\\mathrm{CAD}=30^\\circ$, $\\overline{\\mathrm{CD}}=4$)에서 $\\overline{\\mathrm{AD}}=8$, $\\overline{\\mathrm{AC}}=4\\sqrt{3}$이다.\n직각이등변삼각형 $\\mathrm{ABC}$($\\angle\\mathrm{CAB}=45^\\circ$)에서 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}=\\dfrac{4\\sqrt{3}}{\\sqrt{2}}=2\\sqrt{6}$이다.\n$\\angle\\mathrm{DAE} = 45^\\circ - 30^\\circ = 15^\\circ$이고, 점 $C$에서 직선 $\\mathrm{DE}$에 내린 수선의 발을 $F$라 하면 $\\overline{\\mathrm{CF}} = 4\\cos 45^\\circ = 2\\sqrt{2}$이므로\n$$\\overline{\\mathrm{AE}} = \\overline{\\mathrm{AB}} + \\overline{\\mathrm{CF}} = 2\\sqrt{6} + 2\\sqrt{2}$$\n따라서 직각삼각형 $\\mathrm{ADE}$에서 $\\cos 15^\\circ = \\dfrac{\\overline{\\mathrm{AE}}}{\\overline{\\mathrm{AD}}} = \\dfrac{2\\sqrt{6} + 2\\sqrt{2}}{8} = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "CD=4로 변 길이를 두 배로 늘리고 cos 15°를 유도하도록 구성했다.",
    "primaryMethod": "$\\overline{\\mathrm{AD}}=8$과 $\\overline{\\mathrm{AE}}=\\overline{\\mathrm{AB}}+\\overline{\\mathrm{CF}}$를 구해 $\\cos 15^\\circ$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{AE}}=2\\sqrt{6}+2\\sqrt{2}$를 구해 $\\overline{\\mathrm{AD}}=8$로 나누는 단계",
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_TRIG_RATIO_DEFINITIONS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "두 지점에서 올려본각과 눈높이를 이용한 산의 높이",
    "category": "삼각비",
    "tags": [
      "측량과 삼각비",
      "높이 구하기"
    ],
    "content": "민호가 산의 정상을 올려다본 각도를 측정하였더니 멀리 떨어진 지점에서 $18^\\circ$였고, 수평인 지면에서 산의 정상 바로 아래 지점을 향해 $600\\,\\mathrm{m}$ 걸어가서 측정한 각도가 $37^\\circ$였다. 민호의 눈높이가 $1.5\\,\\mathrm{m}$일 때, 산의 높이는? (단, $\\tan 72^\\circ=3$, $\\tan 37^\\circ=0.75$로 계산한다.) (4점)",
    "choices": [
      "$360\\,\\mathrm{m}$",
      "$360.5\\,\\mathrm{m}$",
      "$361.5\\,\\mathrm{m}$",
      "$362\\,\\mathrm{m}$",
      "$363\\,\\mathrm{m}$"
    ],
    "answer": "③",
    "solution": "가까운 지점에서 산까지의 수평 거리를 $x\\,\\mathrm{m}$, 눈높이에서 정상까지의 높이를 $h\\,\\mathrm{m}$라 하자.\n가까운 지점에서 $\\tan 37^\\circ = \\dfrac{h}{x} = 0.75 = \\dfrac{3}{4}$이므로 $h = \\dfrac{3}{4}x$이고,\n먼 지점에서는 $\\tan 72^\\circ = \\dfrac{x + 600}{h} = 3$이므로 $x + 600 = 3h = \\dfrac{9}{4}x$이다.\n따라서 $\\dfrac{5}{4}x = 600 \\implies x = 480$, $h = \\dfrac{3}{4} \\times 480 = 360\\,\\mathrm{m}$이다.\n여기에 눈높이 $1.5\\,\\mathrm{m}$를 더하면 산의 높이는 $360 + 1.5 = 361.5\\,\\mathrm{m}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "걸어간 거리를 600m, 눈높이를 1.5m로 변경했다.",
    "primaryMethod": "$h=\\frac{3}{4}x$와 $x+600=3h$를 연립해 $h=360$을 구한 뒤 눈높이를 더한다.",
    "decisiveStep": "$\\tan 72^\\circ = \\frac{x+600}{h} = 3$을 세워 연립하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-064",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선 내리기와 피타고라스 정리를 이용한 호수 거리 측량",
    "category": "삼각비",
    "tags": [
      "일반 삼각형의 변의 길이",
      "측량과 삼각비"
    ],
    "content": "호수 공원을 가로지르는 다리를 만들기 위해 $B$ 지점에서 측량한 결과 $\\overline{\\mathrm{AB}}=300\\,\\mathrm{m}$, $\\overline{\\mathrm{BC}}=250\\,\\mathrm{m}$, $\\angle\\mathrm{ABC}=53^\\circ$였다. $\\overline{\\mathrm{AC}}$의 길이는? (단, $\\cos 53^\\circ=0.6$으로 계산한다.) (4점)",
    "choices": [
      "$180\\,\\mathrm{m}$",
      "$200\\,\\mathrm{m}$",
      "$240\\,\\mathrm{m}$",
      "$250\\,\\mathrm{m}$",
      "$300\\,\\mathrm{m}$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $H$라 하자.\n$\\overline{\\mathrm{BH}} = 300\\cos 53^\\circ = 300 \\times 0.6 = 180\\,\\mathrm{m}$이고, $\\cos 53^\\circ = \\dfrac{3}{5}$이므로 $\\sin 53^\\circ = \\dfrac{4}{5} = 0.8$에서 $\\overline{\\mathrm{AH}} = 300 \\times 0.8 = 240\\,\\mathrm{m}$이다.\n따라서 $\\overline{\\mathrm{HC}} = 250 - 180 = 70\\,\\mathrm{m}$이므로 직각삼각형 $\\mathrm{AHC}$에서\n$$\\overline{\\mathrm{AC}} = \\sqrt{240^2 + 70^2} = \\sqrt{57600 + 4900} = \\sqrt{62500} = 250\\,\\mathrm{m}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 피타고라스 수가 적용되도록 AB=300m, BC=250m로 수치를 새로 구성했다.",
    "primaryMethod": "수선 $\\overline{\\mathrm{AH}}=240$과 $\\overline{\\mathrm{HC}}=70$을 구한 뒤 피타고라스 정리를 적용한다.",
    "decisiveStep": "7-24-25 직각삼각형 비를 이용해 $\\overline{\\mathrm{AC}}=250$을 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "36°-72°-72° 이등변삼각형의 닮음과 변의 길이",
    "category": "삼각비",
    "tags": [
      "이등변삼각형",
      "닮음"
    ],
    "content": "$\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$, $\\overline{\\mathrm{BC}}=8$, $\\angle\\mathrm{BAC}=36^\\circ$인 이등변삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B}$의 이등분선이 $\\overline{\\mathrm{AC}}$와 만나는 점을 $D$라 할 때, $\\overline{\\mathrm{AB}}$의 길이는? (5점)",
    "choices": [
      "$4(1+\\sqrt{5})$",
      "$4\\sqrt{5}$",
      "$2(1+\\sqrt{5})$",
      "$4(\\sqrt{5}-1)$",
      "$2(\\sqrt{5}-1)$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = s$라 하자. $\\angle\\mathrm{B} = \\angle\\mathrm{C} = 72^\\circ$이고 $\\overline{\\mathrm{BD}}$가 $\\angle\\mathrm{B}$를 이등분하므로 $\\angle\\mathrm{ABD} = \\angle\\mathrm{DBC} = 36^\\circ$이다.\n따라서 $\\triangle\\mathrm{ABD}$와 $\\triangle\\mathrm{BCD}$는 모두 이등변삼각형이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}} = \\overline{\\mathrm{BC}} = 8$, $\\overline{\\mathrm{CD}} = s - 8$이다.\n$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{BCD}$(AA 닮음)이므로\n$$s : 8 = 8 : (s - 8) \\implies s^2 - 8s - 64 = 0$$\n근의 공식에 의해 $s = 4 \\pm \\sqrt{16 + 64} = 4 \\pm 4\\sqrt{5}$이고 $s > 0$이므로 $\\overline{\\mathrm{AB}} = 4(1 + \\sqrt{5})$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos 72° 구하기에서 황금삼각형의 등변 길이 AB 구하기로 목표를 전환했다.",
    "primaryMethod": "$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{BCD}$ 닮음비로 이차방정식 $s^2-8s-64=0$을 풀어 양수 해를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{AD}}=\\overline{\\mathrm{BD}}=\\overline{\\mathrm{BC}}=8$임을 밝혀 $\\overline{\\mathrm{CD}}=s-8$을 얻는 단계",
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY",
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "삼각형의 내각의 비와 외접원 반지름 구하기",
    "category": "삼각비",
    "tags": [
      "삼각형의 외심",
      "특수각의 삼각비"
    ],
    "content": "$\\angle\\mathrm{A} : \\angle\\mathrm{B} : \\angle\\mathrm{C} = 3 : 5 : 4$, $\\overline{\\mathrm{AB}}=12$인 $\\triangle\\mathrm{ABC}$의 외접원의 반지름의 길이는? (5점)",
    "choices": [
      "$2\\sqrt{3}$",
      "$6$",
      "$4\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$8\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "세 내각의 비가 $3 : 5 : 4$이므로 $\\angle\\mathrm{C} = 180^\\circ \\times \\dfrac{4}{12} = 60^\\circ$이다.\n외접원의 중심을 $\\mathrm{O}$라 하면 원주각과 중심각의 성질에 의해 $\\angle\\mathrm{AOB} = 2\\angle\\mathrm{C} = 120^\\circ$이다.\n중심 $\\mathrm{O}$에서 $\\overline{\\mathrm{AB}}$에 내린 수선의 발을 $M$이라 하면 $\\overline{\\mathrm{AM}} = 6$, $\\angle\\mathrm{AOM} = 60^\\circ$이므로\n$$\\sin 60^\\circ = \\dfrac{6}{\\overline{\\mathrm{OA}}} \\implies \\overline{\\mathrm{OA}} = \\dfrac{6}{\\frac{\\sqrt{3}}{2}} = 4\\sqrt{3}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변 AB의 길이를 12로 변경해 외접원 반지름 4√3을 구하게 했다.",
    "primaryMethod": "원주각 $\\angle\\mathrm{C}=60^\\circ$로 중심각 $120^\\circ$를 구하고 직각삼각형 $\\mathrm{OAM}$에 $\\sin 60^\\circ$를 적용한다.",
    "decisiveStep": "$\\angle\\mathrm{AOB}=2\\angle\\mathrm{C}=120^\\circ$를 이용해 $\\angle\\mathrm{AOM}=60^\\circ$를 구하는 단계",
    "crossConceptKeys": [
      "CC_INSCRIBED_CENTRAL_ANGLE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-057",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "이등변삼각형의 넓이와 둘레를 이용한 내접원 반지름 구하기",
    "category": "삼각비",
    "tags": [
      "내접원",
      "특수각의 삼각비"
    ],
    "content": "$\\angle\\mathrm{B}=\\angle\\mathrm{C}=30^\\circ$, $\\overline{\\mathrm{AB}}=6$인 $\\triangle\\mathrm{ABC}$의 내접원의 반지름의 길이는? (5점)",
    "choices": [
      "$4\\sqrt{3}-6$",
      "$6\\sqrt{3}-9$",
      "$3\\sqrt{3}-3$",
      "$2\\sqrt{3}$",
      "$6\\sqrt{3}-6$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{B}=\\angle\\mathrm{C}=30^\\circ$이므로 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}=6$이다.\n꼭짓점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $H$라 하면 $\\overline{\\mathrm{AH}} = 6\\sin 30^\\circ = 3$, $\\overline{\\mathrm{BH}} = 6\\cos 30^\\circ = 3\\sqrt{3}$이므로 $\\overline{\\mathrm{BC}} = 6\\sqrt{3}$이다.\n$\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6\\sqrt{3} \\times 3 = 9\\sqrt{3}$이고, 내접원의 반지름을 $r$이라 하면\n$$\\dfrac{1}{2}r(6 + 6 + 6\\sqrt{3}) = 9\\sqrt{3} \\implies r(2 + \\sqrt{3}) = 3\\sqrt{3} \\implies r = 3\\sqrt{3}(2 - \\sqrt{3}) = 6\\sqrt{3} - 9$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=6으로 변경해 내접원 반지름 6√3-9를 구하게 했다.",
    "primaryMethod": "수선 $\\overline{\\mathrm{AH}}=3$과 $\\overline{\\mathrm{BC}}=6\\sqrt{3}$을 구한 뒤 내접원 넓이 공식으로 $r$을 유리화한다.",
    "decisiveStep": "$(2+\\sqrt{3})r=3\\sqrt{3}$의 분모를 유리화하는 단계",
    "crossConceptKeys": [
      "CC_INCIRCLE_RADIUS",
      "CC_SPECIAL_ANGLES",
      "CC_RADICAL_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_APPLICATION",
    "conceptClusterKey": "정사면체의 높이와 부피 계산",
    "category": "피타고라스 정리",
    "tags": [
      "정사면체",
      "입체도형의 부피"
    ],
    "content": "한 모서리의 길이가 $9$인 정사면체의 부피는? (5점)",
    "choices": [
      "$\\dfrac{81\\sqrt{2}}{2}$",
      "$\\dfrac{243\\sqrt{2}}{4}$",
      "$81\\sqrt{2}$",
      "$\\dfrac{243\\sqrt{2}}{2}$",
      "$243\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "한 모서리의 길이가 $9$인 정사면체의 밑면은 한 변이 $9$인 정삼각형이므로 밑넓이는 $\\dfrac{\\sqrt{3}}{4} \\times 9^2 = \\dfrac{81\\sqrt{3}}{4}$이다.\n밑면의 높이의 $\\dfrac{2}{3}$인 길이는 $\\dfrac{2}{3} \\times \\dfrac{9\\sqrt{3}}{2} = 3\\sqrt{3}$이므로 정사면체의 높이는\n$$h = \\sqrt{9^2 - (3\\sqrt{3})^2} = \\sqrt{81 - 27} = \\sqrt{54} = 3\\sqrt{6}$$\n따라서 정사면체의 부피는 $\\dfrac{1}{3} \\times \\dfrac{81\\sqrt{3}}{4} \\times 3\\sqrt{6} = \\dfrac{81\\sqrt{18}}{4} = \\dfrac{243\\sqrt{2}}{4}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 모서리 9인 정사면체로 바꾸어 분수 부피 계산을 수행하게 했다.",
    "primaryMethod": "밑넓이 $\\frac{81\\sqrt{3}}{4}$와 높이 $3\\sqrt{6}$을 구해 뿔의 부피 공식에 대입한다.",
    "decisiveStep": "정사면체 높이 $3\\sqrt{6}$을 구한 뒤 $\\sqrt{3}\\times\\sqrt{6}=3\\sqrt{2}$를 정리하는 단계",
    "crossConceptKeys": [
      "CC_REGULAR_TETRAHEDRON",
      "CC_PYRAMID_VOLUME"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M2-RPM-106",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "둔각 이등변삼각형의 외각 보조선과 반각의 코사인",
    "category": "삼각비",
    "tags": [
      "둔각삼각형",
      "이등변삼각형",
      "삼각비"
    ],
    "content": "$\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}=13$, $\\angle\\mathrm{CAB}=a$($a > 90^\\circ$)인 이등변삼각형 $\\mathrm{ABC}$에 대하여 $\\tan(a - 90^\\circ) = \\dfrac{5}{12}$일 때, $\\cos\\dfrac{a}{2}$의 값은? (5점)",
    "choices": [
      "$\\dfrac{\\sqrt{13}}{13}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{6}{13}$",
      "$\\dfrac{2\\sqrt{13}}{13}$",
      "$\\dfrac{3\\sqrt{13}}{13}$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{C}$에서 직선 $\\mathrm{AB}$의 $\\mathrm{A}$ 쪽 연장선에 내린 수선의 발을 $H$라 하고 $\\theta = a - 90^\\circ$라 하자.\n$\\tan\\theta = \\dfrac{5}{12}$이므로 $5 : 12 : 13$ 직각삼각형에서 $\\sin\\theta = \\dfrac{5}{13}$, $\\cos\\theta = \\dfrac{12}{13}$이다.\n$\\angle\\mathrm{CAH} = 180^\\circ - a = 90^\\circ - \\theta$이므로 직각삼각형 $\\mathrm{CAH}$에서 $\\overline{\\mathrm{AC}}=13$일 때\n$$\\overline{\\mathrm{AH}} = 13\\sin\\theta = 5, \\qquad \\overline{\\mathrm{CH}} = 13\\cos\\theta = 12$$\n따라서 $\\overline{\\mathrm{BH}} = 13 + 5 = 18$이고, $\\overline{\\mathrm{BC}} = \\sqrt{18^2 + 12^2} = \\sqrt{468} = 6\\sqrt{13}$이다.\n$\\triangle\\mathrm{ABC}$는 이등변삼각형이므로 $\\angle\\mathrm{ABC} = 90^\\circ - \\dfrac{a}{2}$이고, 따라서 $\\cos\\dfrac{a}{2} = \\sin(\\angle\\mathrm{ABC}) = \\dfrac{\\overline{\\mathrm{CH}}}{\\overline{\\mathrm{BC}}} = \\dfrac{12}{6\\sqrt{13}} = \\dfrac{2\\sqrt{13}}{13}$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 직각삼각형이 형성되도록 등변 13과 tan(a-90°)=5/12로 수치를 전면 교체했다.",
    "primaryMethod": "연장선 수선 $\\overline{\\mathrm{CH}}$로 $\\overline{\\mathrm{AH}}=5, \\overline{\\mathrm{CH}}=12$를 구한 뒤 $\\triangle\\mathrm{CBH}$에서 $\\sin(\\angle\\mathrm{ABC})$를 구한다.",
    "decisiveStep": "$\\angle\\mathrm{ABC}=90^\\circ-\\frac{a}{2}$로부터 $\\cos\\frac{a}{2}=\\sin(\\angle\\mathrm{ABC})$를 연결하는 단계",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE",
      "CC_COMPLEMENTARY_ANGLE_TRIG",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 30°, 45°, 60° 삼각비 표 정리 및 식 계산",
    "category": "삼각비",
    "tags": [
      "특수각의 삼각비",
      "서술형"
    ],
    "content": "[서술형 1] $30^\\circ$, $45^\\circ$, $60^\\circ$의 $\\sin$, $\\cos$, $\\tan$ 값을 각각 순서대로 쓰고, 이를 이용하여 $\\sin 30^\\circ \\cos 60^\\circ + \\tan 45^\\circ \\sin 60^\\circ$의 값을 구하는 과정을 서술하시오. (6점)",
    "choices": [],
    "answer": "$30^\\circ,45^\\circ,60^\\circ$ 순으로<br>$\\sin:\\ \\dfrac12,\\ \\dfrac{\\sqrt2}{2},\\ \\dfrac{\\sqrt3}{2}$<br>$\\cos:\\ \\dfrac{\\sqrt3}{2},\\ \\dfrac{\\sqrt2}{2},\\ \\dfrac12$<br>$\\tan:\\ \\dfrac{\\sqrt3}{3},\\ 1,\\ \\sqrt3$<br>식의 값은 $\\dfrac{1+2\\sqrt{3}}{4}$",
    "solution": "특수각 $30^\\circ, 45^\\circ, 60^\\circ$의 삼각비 값은 다음과 같다.\n* $\\sin$: $\\dfrac{1}{2},\\ \\dfrac{\\sqrt{2}}{2},\\ \\dfrac{\\sqrt{3}}{2}$\n* $\\cos$: $\\dfrac{\\sqrt{3}}{2},\\ \\dfrac{\\sqrt{2}}{2},\\ \\dfrac{1}{2}$\n* $\\tan$: $\\dfrac{\\sqrt{3}}{3},\\ 1,\\ \\sqrt{3}$\n이를 식에 대입하면\n$$\\sin 30^\\circ \\cos 60^\\circ + \\tan 45^\\circ \\sin 60^\\circ = \\dfrac{1}{2} \\times \\dfrac{1}{2} + 1 \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{1}{4} + \\dfrac{\\sqrt{3}}{2} = \\dfrac{1 + 2\\sqrt{3}}{4}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 표 암기에서 특수각 값을 나열한 뒤 혼합 계산까지 연결해 적용하도록 발전시켰다.",
    "primaryMethod": "$30^\\circ, 45^\\circ, 60^\\circ$의 삼각비를 정리하고 식에 대입해 통분한다.",
    "decisiveStep": "$\\frac{1}{4}+\\frac{\\sqrt{3}}{2}$를 통분해 $\\frac{1+2\\sqrt{3}}{4}$로 정리하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_RATIO",
      "CC_ARITHMETIC_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-058",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "수선 내리기와 탄젠트를 이용한 삼각형 변의 길이 계산",
    "category": "삼각비",
    "tags": [
      "일반 삼각형의 변의 길이",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 2] 다음 그림과 같이 $\\overline{\\mathrm{AB}}=6\\sqrt{5}$, $\\overline{\\mathrm{BC}}=15\\sqrt{2}$, $\\angle\\mathrm{ABC}=72^\\circ$인 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}$의 길이를 구하는 과정을 서술하시오. (단, $\\tan 18^\\circ = \\dfrac{1}{3}$로 계산한다.) (4점)",
    "choices": [],
    "answer": "$15\\sqrt{2}$",
    "solution": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $H$라 하자. $\\angle\\mathrm{ABC}=72^\\circ$이므로 직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{BAH} = 90^\\circ - 72^\\circ = 18^\\circ$이다.\n$\\tan 18^\\circ = \\dfrac{\\overline{\\mathrm{BH}}}{\\overline{\\mathrm{AH}}} = \\dfrac{1}{3}$이므로 $\\overline{\\mathrm{BH}}=k$, $\\overline{\\mathrm{AH}}=3k\\,(k>0)$라 두면 피타고라스 정리에 의해\n$$k^2 + (3k)^2 = (6\\sqrt{5})^2 \\implies 10k^2 = 180 \\implies k^2 = 18 \\implies k = 3\\sqrt{2}$$\n따라서 $\\overline{\\mathrm{BH}} = 3\\sqrt{2}$, $\\overline{\\mathrm{AH}} = 9\\sqrt{2}$이고 $\\overline{\\mathrm{HC}} = 15\\sqrt{2} - 3\\sqrt{2} = 12\\sqrt{2}$이다.\n직각삼각형 $\\mathrm{AHC}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{AC}} = \\sqrt{(9\\sqrt{2})^2 + (12\\sqrt{2})^2} = \\sqrt{162 + 288} = \\sqrt{450} = 15\\sqrt{2}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AB=6√5, BC=15√2로 수치를 키워 새로운 3:4:5 직각삼각형 AC=15√2를 구하게 했다.",
    "primaryMethod": "수선 $\\overline{\\mathrm{AH}}$를 내려 $\\tan 18^\\circ=\\frac{1}{3}$로 $\\overline{\\mathrm{BH}}, \\overline{\\mathrm{AH}}$를 구한 뒤 피타고라스 정리를 적용한다.",
    "decisiveStep": "$9\\sqrt{2}$와 $12\\sqrt{2}$의 $3:4:5$ 비로 $\\overline{\\mathrm{AC}}=15\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_TRIG_TABLE",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-065",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 4.0,
    "score": 4.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "반원 내부 활꼴의 넓이 구하기",
    "category": "원의 성질",
    "tags": [
      "부채꼴의 넓이",
      "삼각형의 넓이",
      "서술형"
    ],
    "content": "[서술형 3] 다음 그림과 같이 반지름의 길이가 $10$인 반원 $\\mathrm{O}$에서 $\\angle\\mathrm{CBO}=15^\\circ$일 때, 현 $\\overline{\\mathrm{BC}}$와 호 $BC$로 둘러싸인 활꼴의 넓이 $S$를 구하는 과정을 서술하시오. (4점)",
    "choices": [],
    "answer": "$\\dfrac{125\\pi}{3}-25$",
    "solution": "$\\overline{\\mathrm{OB}} = \\overline{\\mathrm{OC}} = 10$이므로 $\\triangle\\mathrm{BOC}$는 이등변삼각형이고 $\\angle\\mathrm{BCO} = \\angle\\mathrm{CBO} = 15^\\circ$이다.\n따라서 중심각 $\\angle\\mathrm{BOC} = 180^\\circ - (15^\\circ + 15^\\circ) = 150^\\circ$이다.\n부채꼴 $\\mathrm{OBC}$의 넓이는 $\\pi \\times 10^2 \\times \\dfrac{150^\\circ}{360^\\circ} = \\dfrac{125\\pi}{3}$이고,\n둔각삼각형 $\\mathrm{BOC}$의 넓이는 $\\dfrac{1}{2} \\times 10 \\times 10 \\times \\sin(180^\\circ - 150^\\circ) = 50 \\times \\dfrac{1}{2} = 25$이다.\n따라서 활꼴의 넓이 $S$는 $S = \\dfrac{125\\pi}{3} - 25$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 10으로 변경해 새로운 부채꼴과 삼각형 넓이의 차를 구하게 했다.",
    "primaryMethod": "이등변삼각형으로 중심각 $150^\\circ$를 구해 부채꼴 넓이에서 둔각삼각형 넓이를 뺀다.",
    "decisiveStep": "중심각 $150^\\circ$와 $\\sin 30^\\circ$를 적용해 두 넓이를 각각 계산하는 단계",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE",
      "CC_SECTOR_AREA",
      "CC_TRIG_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 4",
    "sourceOrdinal": 24,
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "원기둥 전개도와 삼각비를 이용한 계단 길이·경사각 구하기",
    "category": "삼각비",
    "tags": [
      "입체도형 전개도",
      "피타고라스 정리",
      "서술형"
    ],
    "content": "[서술형 4] 반지름의 길이가 $12\\,\\mathrm{m}$이고 높이가 $10\\pi\\,\\mathrm{m}$인 원기둥 모양의 굴뚝을 따라 바닥의 점 $\\mathrm{A}$에서 꼭대기의 점 $\\mathrm{B}$까지 한 바퀴 돌아가는 계단을 설치하려고 한다. 그림은 옆면을 펼친 전개도이며 선분 $AB$는 일정한 경사로 설치한 계단의 경사선이다. 이 경사선의 길이를 구하고, 계단이 지면과 이루는 각의 크기 $a$를 아래 삼각비 값을 이용하여 약 몇 도인지 구하는 과정을 서술하시오. (단, $\\tan 22^\\circ=0.4040$, $\\tan 23^\\circ=0.4245$로 계산한다.) (6점)",
    "choices": [],
    "answer": "$26\\pi\\,\\mathrm{m}$, 약 $23^\\circ$",
    "solution": "원기둥의 옆면을 펼치면 가로의 길이가 밑면의 둘레 $2\\pi \\times 12 = 24\\pi\\,\\mathrm{m}$, 세로의 길이가 굴뚝의 높이 $10\\pi\\,\\mathrm{m}$인 직사각형이 된다.\n계단의 길이는 이 직사각형의 대각선의 길이와 같으므로 피타고라스 정리에 의해\n$$\\sqrt{(24\\pi)^2 + (10\\pi)^2} = \\sqrt{576\\pi^2 + 100\\pi^2} = \\sqrt{676\\pi^2} = 26\\pi\\,\\mathrm{m}$$\n계단이 지면과 이루는 각 $a$에 대하여 $\\tan a = \\dfrac{10\\pi}{24\\pi} = \\dfrac{5}{12} \\approx 0.4167$이다.\n$|0.4167 - 0.4245| = 0.0078 < |0.4167 - 0.4040| = 0.0127$이므로 가장 가까운 각도는 약 $23^\\circ$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "23_풍덕중_2학기_중간_중3_유사2_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 피타고라스 수가 적용되도록 반지름 12m, 높이 10πm로 수치를 전면 교체했다.",
    "primaryMethod": "원기둥 전개도의 가로 $24\\pi$, 세로 $10\\pi$로 대각선 $26\\pi$를 구하고 $\\tan a=\\frac{5}{12}$에 가장 가까운 각도를 찾는다.",
    "decisiveStep": "5-12-13 비를 이용해 계단 길이 $26\\pi$를 구하는 단계",
    "crossConceptKeys": [
      "CC_CYLINDER_NET_SHORTEST_PATH",
      "CC_TRIG_TABLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/23_풍덕중_2학기_중간_중3_유사2/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-066",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE"
  }
];
