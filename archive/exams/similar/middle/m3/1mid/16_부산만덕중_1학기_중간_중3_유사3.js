window.examTitle = "16_부산만덕중_1학기_중간_중3_유사3";
window.examDisplayTitle = "2016 부산만덕중 1학기 중간고사 중3 수학 유사3";
window.examMeta = {
  "stem": "16_부산만덕중_1학기_중간_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1mid/16_부산만덕중_1학기_중간_중3_수학.js",
  "examFolder": "1mid",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 26,
  "totalScore": 100,
  "ans_seq": [
    2,
    3,
    4,
    1,
    2,
    4,
    3,
    5,
    2,
    1,
    2,
    5,
    1,
    3,
    4,
    3,
    1,
    3,
    4,
    1,
    5,
    3,
    5,
    2,
    5,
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 바르게 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "개념판별"
    ],
    "content": "다음 중 제곱근에 대한 설명으로 옳은 것은? [3점]",
    "choices": [
      "음수 $-9$의 제곱근은 $-3$이다.",
      "$13$의 제곱근은 $\\pm\\sqrt{13}$이다.",
      "$16$의 제곱근은 $4$뿐이다.",
      "$\\dfrac{9}{5}$의 제곱근은 $\\pm\\dfrac{3}{5}$이다.",
      "$0.9$의 제곱근은 $0.3$과 $-0.3$이다."
    ],
    "answer": "②",
    "solution": "• $13$의 제곱근은 제곱하여 $13$이 되는 수이므로 $\\pm\\sqrt{13}$이다. (참)\n• 음수의 제곱근은 없다.\n• $16$의 제곱근은 $4$와 $-4$ 두 개이다.\n• $\\dfrac{9}{5}$의 제곱근은 $\\pm\\sqrt{\\dfrac{9}{5}} = \\pm\\dfrac{3\\sqrt{5}}{5}$이다.\n• $0.3^2 = 0.09$이므로 $0.9$의 제곱근은 $\\pm\\sqrt{0.9}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수, 양수, 분수, 소수의 제곱근의 뜻을 정확히 판별하는 기본 문항이다.",
    "primaryMethod": "제곱하여 주어진 수가 되는 수의 개수와 부호를 확인한다.",
    "decisiveStep": "$13$의 제곱근이 $\\pm\\sqrt{13}$임을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_NEGATIVE_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-001",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "두 정사각형의 넓이를 이용한 직사각형 넓이",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "직사각형넓이",
      "제곱근곱셈"
    ],
    "content": "아래 그림과 같이 직사각형 $\\mathrm{ABCD}$의 가로와 세로의 길이를 각각 한 변으로 하는 두 정사각형을 그렸더니 그 넓이가 각각 $6$과 $11$이 되었다. 직사각형 $\\mathrm{ABCD}$의 넓이를 $S$라 할 때, $S^2$의 값은? [3점]",
    "choices": [
      "$121$",
      "$72$",
      "$66$",
      "$36$",
      "$17$"
    ],
    "answer": "③",
    "solution": "직사각형 $\\mathrm{ABCD}$의 가로의 길이는 $\\sqrt{6}$, 세로의 길이는 $\\sqrt{11}$이다.\n따라서 $S = \\sqrt{6} \\times \\sqrt{11} = \\sqrt{66}$이므로 $S^2 = 66$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_부산만덕중_1학기_중간_중3_유사3_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형 넓이에서 변의 길이를 제곱근으로 구한 뒤 넓이의 제곱을 계산하는 중급 문항이다.",
    "primaryMethod": "가로 $\\sqrt{6}$과 세로 $\\sqrt{11}$의 곱을 구하고 제곱한다.",
    "decisiveStep": "$S = \\sqrt{66}$에서 $S^2 = 66$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/16_부산만덕중_1학기_중간_중3_유사3/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 성질을 이용한 사칙연산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "사칙연산"
    ],
    "content": "다음 다섯 개의 식 중 계산 결과가 옳은 것은? [3점]",
    "choices": [
      "$\\sqrt{81} - \\sqrt{(-4)^2} = -5$",
      "$(\\sqrt{0.8})^2 - \\sqrt{2.25} = 0.7$",
      "$(\\sqrt{5})^2 + \\sqrt{(-9)^2} = -4$",
      "$\\sqrt{7^2} \\times \\sqrt{(-5)^2} = 35$",
      "$(-\\sqrt{32})^2 \\div \\sqrt{(-8)^2} = -4$"
    ],
    "answer": "④",
    "solution": "• $\\sqrt{7^2} \\times \\sqrt{(-5)^2} = 7 \\times 5 = 35$ (참)\n• $\\sqrt{81} - \\sqrt{(-4)^2} = 9 - 4 = 5$\n• $(\\sqrt{0.8})^2 - \\sqrt{2.25} = 0.8 - 1.5 = -0.7$\n• $(\\sqrt{5})^2 + \\sqrt{(-9)^2} = 5 + 9 = 14$\n• $(-\\sqrt{32})^2 \\div \\sqrt{(-8)^2} = 32 \\div 8 = 4$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{a^2} = |a|$와 $(\\sqrt{a})^2 = a$의 성질을 적용해 계산하는 중급 문항이다.",
    "primaryMethod": "근호 안의 제곱을 양수로 꺼내어 사칙연산을 수행한다.",
    "decisiveStep": "$\\sqrt{(-5)^2} = 5$로 부호를 바르게 처리하여 $7 \\times 5 = 35$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_SQRT_SQUARE_ABS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "제곱근비교"
    ],
    "content": "다음 두 수의 대소 관계가 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{0.05} < 0.3$",
      "$\\sqrt{\\dfrac{1}{5}} < \\dfrac{1}{3}$",
      "$5 > \\sqrt{26}$",
      "$-\\dfrac{9}{2} > -\\sqrt{20}$",
      "$-4 < -\\sqrt{17}$"
    ],
    "answer": "①",
    "solution": "• $0.3 = \\sqrt{0.09}$이므로 $\\sqrt{0.05} < \\sqrt{0.09}$이다. (참)\n• $\\dfrac{1}{3} = \\sqrt{\\dfrac{1}{9}}$이고 $\\dfrac{1}{5} > \\dfrac{1}{9}$이므로 $\\sqrt{\\dfrac{1}{5}} > \\dfrac{1}{3}$이다.\n• $5 = \\sqrt{25} < \\sqrt{26}$이다.\n• $-\\dfrac{9}{2} = -\\sqrt{20.25} < -\\sqrt{20}$이다.\n• $-4 = -\\sqrt{16} > -\\sqrt{17}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수를 근호 안으로 넣어 양수 및 음수의 대소를 비교하는 중급 문항이다.",
    "primaryMethod": "비교할 유리수를 제곱하여 근호 안의 수 크기를 비교한다.",
    "decisiveStep": "$0.3 = \\sqrt{0.09}$로 고쳐 $0.05 < 0.09$를 확인하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_ORDER"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "순환소수"
    ],
    "content": "다음 &lt;보기&gt;의 수 중 무리수인 것을 모두 고른 것은? [3점]<div class='box'>ㄱ. $\\sqrt{36}$ &nbsp;&nbsp;&nbsp;&nbsp; ㄴ. $\\sqrt{0.\\dot{7}}$ &nbsp;&nbsp;&nbsp;&nbsp; ㄷ. $2\\sqrt{7}$<br>ㄹ. $\\sqrt{1.\\dot{7}}$ &nbsp;&nbsp;&nbsp;&nbsp; ㅁ. $\\sqrt{10} - 3$ &nbsp;&nbsp;&nbsp;&nbsp; ㅂ. $\\sqrt{27} - 3\\sqrt{3}$</div>",
    "choices": [
      "ㄱ, ㄷ, ㅁ",
      "ㄴ, ㄷ, ㅁ",
      "ㄴ, ㄹ, ㅂ",
      "ㄷ, ㄹ, ㅁ",
      "ㄷ, ㅁ, ㅂ"
    ],
    "answer": "②",
    "solution": "• ㄱ. $\\sqrt{36} = 6$ (유리수)\n• ㄴ. $\\sqrt{0.\\dot{7}} = \\sqrt{\\dfrac{7}{9}} = \\dfrac{\\sqrt{7}}{3}$ (무리수)\n• ㄷ. $2\\sqrt{7}$ (무리수)\n• ㄹ. $\\sqrt{1.\\dot{7}} = \\sqrt{\\dfrac{16}{9}} = \\dfrac{4}{3}$ (유리수)\n• ㅁ. $\\sqrt{10} - 3$ (무리수)\n• ㅂ. $\\sqrt{27} - 3\\sqrt{3} = 3\\sqrt{3} - 3\\sqrt{3} = 0$ (유리수)\n따라서 무리수인 것은 ㄴ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수의 제곱근과 동류항 소거 여부를 정리해 무리수를 판별하는 중급 문항이다.",
    "primaryMethod": "순환소수를 분수로 고치고 근호를 간단히 하여 유리수 여부를 판정한다.",
    "decisiveStep": "$0.\\dot{7} = \\dfrac{7}{9}$, $1.\\dot{7} = \\dfrac{16}{9}$로 변환하고 $\\sqrt{27} - 3\\sqrt{3} = 0$임을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_IRRATIONAL_CLASSIFY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-003",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근표 읽기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표",
      "근삿값"
    ],
    "content": "다음은 제곱근표의 일부이다. 이 표를 이용하여 제곱근의 근삿값을 구한 것으로 옳은 것은? [3점]$$\\begin{array}{|c|c|c|c|c|c|}\\hline \\text{수} & 0 & 1 & 2 & 3 & 4 \\\\\\hline 3.1 & 1.761 & 1.764 & 1.766 & 1.769 & 1.772 \\\\ 3.2 & 1.789 & 1.792 & 1.794 & 1.797 & 1.800 \\\\ 3.3 & 1.817 & 1.819 & 1.822 & 1.825 & 1.828 \\\\ 3.4 & 1.844 & 1.847 & 1.849 & 1.852 & 1.855 \\\\ 3.5 & 1.871 & 1.873 & 1.876 & 1.879 & 1.881 \\\\\\hline\\end{array}$$$$\\begin{array}{|c|c|c|c|c|c|}\\hline \\text{수} & 5 & 6 & 7 & 8 & 9 \\\\\\hline 3.1 & 1.775 & 1.778 & 1.780 & 1.783 & 1.786 \\\\ 3.2 & 1.803 & 1.806 & 1.808 & 1.811 & 1.814 \\\\ 3.3 & 1.830 & 1.833 & 1.836 & 1.838 & 1.841 \\\\ 3.4 & 1.857 & 1.860 & 1.863 & 1.865 & 1.868 \\\\ 3.5 & 1.884 & 1.887 & 1.889 & 1.892 & 1.895 \\\\\\hline\\end{array}$$",
    "choices": [
      "$\\sqrt{3.12} \\approx 1.769$",
      "$\\sqrt{3.24} \\approx 1.797$",
      "$\\sqrt{3.3} \\approx 1.819$",
      "$\\sqrt{3.47} \\approx 1.863$",
      "$\\sqrt{3.56} \\approx 1.884$"
    ],
    "answer": "④",
    "solution": "④ 표의 $3.4$행과 $7$열에서 $\\sqrt{3.47}\\approx1.863$이다.\n• $\\sqrt{3.12} \\approx 1.766$\n• $\\sqrt{3.24} \\approx 1.800$\n• $\\sqrt{3.3} = \\sqrt{3.30} \\approx 1.817$\n• $\\sqrt{3.56} \\approx 1.887$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표에서 가로줄과 세로줄의 교차 값을 정확히 읽는 기본 문항이다.",
    "primaryMethod": "소수 첫째 자리까지 가로줄에서, 소수 둘째 자리 숫자를 세로줄에서 찾는다.",
    "decisiveStep": "$3.4$의 가로줄과 $7$의 세로줄이 만나는 칸이 $1.863$임을 읽는 단계.",
    "crossConceptKeys": [
      "CC_SQRT_TABLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-006",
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "실생활 식에 대입 후 근호 밖 꺼내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "실생활활용",
      "근호간단히"
    ],
    "content": "지면으로부터 $h\\,\\text{m}$의 높이에서 공을 떨어뜨렸을 때, 땅에 닿을 때까지 걸리는 시간은 $\\sqrt{\\dfrac{h}{4.9}}$초라고 한다. $294\\,\\text{m}$의 높이에서 공을 떨어뜨렸을 때, 땅에 닿을 때까지 걸리는 시간을 $a\\sqrt{b}$초($a, b$는 자연수, $b$는 가장 작은 자연수)로 나타낼 때, $a \\times b$의 값은? [4점]",
    "choices": [
      "$17$",
      "$24$",
      "$30$",
      "$36$",
      "$45$"
    ],
    "answer": "③",
    "solution": "$h = 294$를 대입하면 걸리는 시간은\n$$\\sqrt{\\dfrac{294}{4.9}} = \\sqrt{\\dfrac{2940}{49}} = \\sqrt{60} = \\sqrt{2^2 \\times 15} = 2\\sqrt{15}\\text{ (초)}$$\n따라서 $a = 2$, $b = 15$이므로 $a \\times b = 2 \\times 15 = 30$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 식에 높이를 대입하여 소인수분해로 근호를 간단히 한 뒤 두 자연수의 곱을 구하는 중급 문항이다.",
    "primaryMethod": "$h = 294$를 대입해 분모를 정수로 만든 뒤 $a\\sqrt{b}$ 꼴로 정리한다.",
    "decisiveStep": "$\\sqrt{60} = 2\\sqrt{15}$에서 $a=2, b=15$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFY"
    ],
    "conditionKeys": [
      "COND_WORD_PROBLEM"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": null,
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "부호 조건에 따른 제곱근 식 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "문자의부호",
      "제곱근성질"
    ],
    "content": "$a < 0 < b$일 때, $\\sqrt{(-4a)^2} - (\\sqrt{b})^2 + \\sqrt{(a - b)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$-3a$",
      "$-3a - 2b$",
      "$-5a - 2b$",
      "$3a - 2b$",
      "$-5a$"
    ],
    "answer": "⑤",
    "solution": "$a < 0 < b$이므로 $-4a > 0$, $b > 0$, $a - b < 0$이다.\n따라서\n$$\\sqrt{(-4a)^2} - (\\sqrt{b})^2 + \\sqrt{(a - b)^2} = (-4a) - b + \\{-(a - b)\\} = -4a - b - a + b = -5a$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자의 부호 조건을 바탕으로 각 제곱근을 절댓값으로 풀어 간단히 하는 중급 문항이다.",
    "primaryMethod": "근호 안 식의 부호를 판별하여 양수면 그대로, 음수면 부호를 바꾸어 꺼낸다.",
    "decisiveStep": "$-4a > 0$과 $a - b < 0$을 이용해 각각 $-4a$, $-a + b$로 꺼내는 단계.",
    "crossConceptKeys": [
      "CC_SQRT_SQUARE_ABS"
    ],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 세 수의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "세수의대소",
      "근호변형"
    ],
    "content": "세 수 $\\mathrm{A} = \\sqrt{50}$, $\\mathrm{B} = 6 - \\sqrt{2}$, $\\mathrm{C} = \\sqrt{8} + 3$의 대소 관계를 바르게 나타낸 것은? [4점]",
    "choices": [
      "$\\mathrm{A} < \\mathrm{B} < \\mathrm{C}$",
      "$\\mathrm{B} < \\mathrm{C} < \\mathrm{A}$",
      "$\\mathrm{C} < \\mathrm{B} < \\mathrm{A}$",
      "$\\mathrm{A} < \\mathrm{C} < \\mathrm{B}$",
      "$\\mathrm{B} < \\mathrm{A} < \\mathrm{C}$"
    ],
    "answer": "②",
    "solution": "$\\mathrm{A} = 5\\sqrt{2}$, $\\mathrm{C} = 2\\sqrt{2} + 3$이다.\n$\\mathrm{C} - \\mathrm{B} = (2\\sqrt{2} + 3) - (6 - \\sqrt{2}) = 3\\sqrt{2} - 3 = 3(\\sqrt{2} - 1) > 0$이므로 $\\mathrm{B} < \\mathrm{C}$이다.\n$\\mathrm{A} - \\mathrm{C} = 5\\sqrt{2} - (2\\sqrt{2} + 3) = 3\\sqrt{2} - 3 > 0$이므로 $\\mathrm{C} < \\mathrm{A}$이다.\n따라서 $\\mathrm{B} < \\mathrm{C} < \\mathrm{A}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 차의 부호를 판별하여 세 무리수의 대소 관계를 정하는 중급 문항이다.",
    "primaryMethod": "$\\sqrt{50} = 5\\sqrt{2}$, $\\sqrt{8} = 2\\sqrt{2}$로 고친 뒤 두 수씩 차를 구한다.",
    "decisiveStep": "$\\mathrm{C} - \\mathrm{B} = 3\\sqrt{2} - 3 > 0$, $\\mathrm{A} - \\mathrm{C} = 3\\sqrt{2} - 3 > 0$을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_ORDER"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "모눈종이 위 정사각형과 수직선 대응 점",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스"
    ],
    "content": "그림과 같이 수직선에서 점 $\\mathrm{A}(-2)$를 한 꼭짓점으로 하고 가로 $1$, 세로 $3$인 직각삼각형의 빗변을 한 변으로 하는 정사각형 $\\mathrm{ABCD}$가 있다. 점 $\\mathrm{A}$를 중심으로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AP}}$가 되도록 점 $\\mathrm{A}$의 왼쪽에 점 $\\mathrm{P}$를, $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AQ}}$가 되도록 점 $\\mathrm{A}$의 오른쪽에 점 $\\mathrm{Q}$를 각각 잡았다. 점 $\\mathrm{P}$에 대응하는 수를 $a$, 점 $\\mathrm{Q}$에 대응하는 수를 $b$라 할 때, $2a + 3b$의 값은? [4점]",
    "choices": [
      "$-10+\\sqrt{10}$",
      "$-2-\\sqrt{10}$",
      "$-2+\\sqrt{10}$",
      "$-10+5\\sqrt{10}$",
      "$-2+5\\sqrt{10}$"
    ],
    "answer": "①",
    "solution": "정사각형 $\\mathrm{ABCD}$의 한 변의 길이는 $\\sqrt{1^2 + 3^2} = \\sqrt{10}$이다.\n점 $\\mathrm{A}(-2)$에서 왼쪽으로 $\\sqrt{10}$만큼 이동한 점 $\\mathrm{P}$의 좌표는 $a = -2 - \\sqrt{10}$, 오른쪽으로 $\\sqrt{10}$만큼 이동한 점 $\\mathrm{Q}$의 좌표는 $b = -2 + \\sqrt{10}$이다.\n따라서\n$$2a + 3b = 2(-2 - \\sqrt{10}) + 3(-2 + \\sqrt{10}) = -4 - 2\\sqrt{10} - 6 + 3\\sqrt{10} = -10 + \\sqrt{10}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_부산만덕중_1학기_중간_중3_유사3_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울어진 정사각형의 한 변의 길이를 구하고 음수 기준점에서 좌우 대칭 좌표를 결합하는 상급 문항이다.",
    "primaryMethod": "한 변의 길이 $\\sqrt{10}$을 구하고 기준점 $-2$에서 좌우 좌표를 세워 $2a+3b$를 계산한다.",
    "decisiveStep": "$a = -2 - \\sqrt{10}$, $b = -2 + \\sqrt{10}$을 구해 $2a + 3b$에 대입하는 단계.",
    "crossConceptKeys": [
      "CC_NUMBER_LINE_REAL",
      "CC_RADICAL_ADD_SUB"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "hold": "",
    "image": "assets/images/16_부산만덕중_1학기_중간_중3_유사3/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-005",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "문자의 범위에 따른 네 수의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "범위조건",
      "대소관계"
    ],
    "content": "$0 < a < 1$일 때, 네 수 $a$, $a^2$, $\\sqrt{a}$, $\\sqrt{\\dfrac{1}{a}}$를 작은 것부터 차례대로 나열했을 때 세 번째에 오는 수는? [4점]",
    "choices": [
      "$a$",
      "$\\sqrt{a}$",
      "$a^2$",
      "$\\sqrt{\\dfrac{1}{a}}$",
      "정할 수 없다"
    ],
    "answer": "②",
    "solution": "$0 < a < 1$이므로 예를 들어 $a = \\dfrac{1}{4}$을 대입하면\n$$a^2 = \\dfrac{1}{16},\\quad a = \\dfrac{1}{4},\\quad \\sqrt{a} = \\dfrac{1}{2},\\quad \\sqrt{\\dfrac{1}{a}} = 2$$\n따라서 작은 것부터 차례대로 나열하면 $a^2 < a < \\sqrt{a} < \\sqrt{\\dfrac{1}{a}}$이므로 세 번째에 오는 수는 $\\sqrt{a}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0 < a < 1$인 수의 거듭제곱과 제곱근, 역수의 제곱근 크기를 순서대로 비교해 특정 순서를 찾는 중급 문항이다.",
    "primaryMethod": "범위 안의 적당한 수 $a = \\dfrac{1}{4}$을 대입하거나 양변을 비교해 순서를 정한다.",
    "decisiveStep": "$a^2 < a < \\sqrt{a} < \\sqrt{\\dfrac{1}{a}}$에서 세 번째 수가 $\\sqrt{a}$임을 찾는 단계.",
    "crossConceptKeys": [
      "CC_REAL_ORDER"
    ],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": null,
    "templateKey": null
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호의 덧셈과 뺄셈 및 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모유리화",
      "근호덧셈뺄셈"
    ],
    "content": "다음 다섯 개의 식 중 근호를 포함한 덧셈과 뺄셈이 옳은 것은? [4점]",
    "choices": [
      "$4\\sqrt{6} - \\dfrac{12}{\\sqrt{6}} = \\sqrt{6}$",
      "$\\sqrt{18} + \\sqrt{32} - \\sqrt{50} = 4\\sqrt{2}$",
      "$\\sqrt{12} - \\sqrt{27} + \\sqrt{75} = 2\\sqrt{3}$",
      "$\\sqrt{20} - \\dfrac{10}{\\sqrt{5}} + \\sqrt{45} = 4\\sqrt{5}$",
      "$\\sqrt{48} - \\sqrt{75} - \\sqrt{108} = -7\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "• $\\sqrt{48} - \\sqrt{75} - \\sqrt{108} = 4\\sqrt{3} - 5\\sqrt{3} - 6\\sqrt{3} = -7\\sqrt{3}$ (참)\n• $4\\sqrt{6} - \\dfrac{12}{\\sqrt{6}} = 4\\sqrt{6} - 2\\sqrt{6} = 2\\sqrt{6}$\n• $\\sqrt{18} + \\sqrt{32} - \\sqrt{50} = 3\\sqrt{2} + 4\\sqrt{2} - 5\\sqrt{2} = 2\\sqrt{2}$\n• $\\sqrt{12} - \\sqrt{27} + \\sqrt{75} = 2\\sqrt{3} - 3\\sqrt{3} + 5\\sqrt{3} = 4\\sqrt{3}$\n• $\\sqrt{20} - \\dfrac{10}{\\sqrt{5}} + \\sqrt{45} = 2\\sqrt{5} - 2\\sqrt{5} + 3\\sqrt{5} = 3\\sqrt{5}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호를 $a\\sqrt{b}$ 꼴로 고치고 분모를 유리화하여 동류항끼리 계산하는 중급 문항이다.",
    "primaryMethod": "모든 항을 가장 간단한 근호 꼴로 변형해 계수를 더하고 뺀다.",
    "decisiveStep": "$4\\sqrt{3} - 5\\sqrt{3} - 6\\sqrt{3} = -7\\sqrt{3}$임을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_ADD_SUB",
      "CC_RATIONALIZE_DENOM"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-009",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "무리수의 정수 부분과 소수 부분 활용",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정수부분",
      "소수부분",
      "유리화"
    ],
    "content": "$5 - \\sqrt{6}$의 정수 부분을 $a$, 소수 부분을 $b$라 할 때, $\\dfrac{2}{a - b}$의 값은? [5점]",
    "choices": [
      "$\\dfrac{2+2\\sqrt{6}}{5}$",
      "$\\dfrac{\\sqrt{6}+1}{5}$",
      "$\\dfrac{2\\sqrt{6}-2}{5}$",
      "$\\dfrac{2-2\\sqrt{6}}{5}$",
      "$-\\dfrac{2+2\\sqrt{6}}{5}$"
    ],
    "answer": "①",
    "solution": "$2 < \\sqrt{6} < 3$이므로 $-3 < -\\sqrt{6} < -2$, 즉 $2 < 5 - \\sqrt{6} < 3$이다.\n따라서 정수 부분은 $a = 2$, 소수 부분은 $b = (5 - \\sqrt{6}) - 2 = 3 - \\sqrt{6}$이다.\n그러므로 $a - b = 2 - (3 - \\sqrt{6}) = \\sqrt{6} - 1$이고,\n$$\\dfrac{2}{a - b} = \\dfrac{2}{\\sqrt{6} - 1} = \\dfrac{2(\\sqrt{6} + 1)}{6 - 1} = \\dfrac{2 + 2\\sqrt{6}}{5}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 무리수가 포함된 수의 정수·소수 부분을 정확히 구해 분모의 유리화까지 결합하는 상급 문항이다.",
    "primaryMethod": "$5 - \\sqrt{6}$의 범위를 부등식으로 잡아 $a, b$를 구한 뒤 분모를 유리화한다.",
    "decisiveStep": "$b = 3 - \\sqrt{6}$에서 $a - b = \\sqrt{6} - 1$을 얻고 유리화하는 단계.",
    "crossConceptKeys": [
      "CC_INT_FRAC_PART",
      "CC_RATIONALIZE_DENOM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-012",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호를 포함한 혼합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "혼합계산",
      "분모유리화"
    ],
    "content": "$(\\sqrt{2^5} - \\sqrt{72}) \\div \\sqrt{(-2)^2} + 4\\sqrt{8} \\times \\dfrac{1}{\\sqrt{2} + 1}$을 간단히 하면? [4점]",
    "choices": [
      "$8-9\\sqrt{2}$",
      "$16-10\\sqrt{2}$",
      "$16-9\\sqrt{2}$",
      "$16-8\\sqrt{2}$",
      "$16-7\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{2^5} = 4\\sqrt{2}$, $\\sqrt{72} = 6\\sqrt{2}$, $\\sqrt{(-2)^2} = 2$이므로\n$$(\\sqrt{2^5} - \\sqrt{72}) \\div \\sqrt{(-2)^2} = (4\\sqrt{2} - 6\\sqrt{2}) \\div 2 = -\\sqrt{2}$$\n또한 $4\\sqrt{8} = 8\\sqrt{2}$, $\\dfrac{1}{\\sqrt{2} + 1} = \\sqrt{2} - 1$이므로\n$$4\\sqrt{8} \\times \\dfrac{1}{\\sqrt{2} + 1} = 8\\sqrt{2}(\\sqrt{2} - 1) = 16 - 8\\sqrt{2}$$\n따라서 주어진 식의 값은 $-\\sqrt{2} + 16 - 8\\sqrt{2} = 16 - 9\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 나눗셈, 분모의 유리화, 분배법칙이 결합된 혼합 계산 중급 문항이다.",
    "primaryMethod": "각 항을 먼저 간단히 하고 합차 공식으로 분모를 유리화한 뒤 동류항을 정리한다.",
    "decisiveStep": "$8\\sqrt{2}(\\sqrt{2} - 1) = 16 - 8\\sqrt{2}$를 구해 $-\\sqrt{2}$와 더하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV",
      "CC_RATIONALIZE_DENOM",
      "CC_RADICAL_ADD_SUB"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-012",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 변 길이를 가진 복합 도형의 넓이",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "도형넓이",
      "제곱근곱셈"
    ],
    "content": "그림과 같이 두 직사각형을 위아래로 붙였다. 위쪽 직사각형의 가로와 세로의 길이는 각각 $\\sqrt{15}$, $\\sqrt{3}$이고, 아래쪽 직사각형의 가로와 세로의 길이는 각각 $\\sqrt{20}$, $\\sqrt{5}$이다. 이 도형 전체의 넓이는? [4점]",
    "choices": [
      "$5+3\\sqrt{5}$",
      "$10+2\\sqrt{5}$",
      "$10+3\\sqrt{3}$",
      "$10+3\\sqrt{5}$",
      "$15+3\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "위쪽 직사각형의 넓이는 $\\sqrt{15} \\times \\sqrt{3} = \\sqrt{45} = 3\\sqrt{5}$이고,\n아래쪽 직사각형의 넓이는 $\\sqrt{20} \\times \\sqrt{5} = \\sqrt{100} = 10$이다.\n따라서 도형 전체의 넓이는 $10 + 3\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_부산만덕중_1학기_중간_중3_유사3_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복합 도형을 두 직사각형으로 분할하여 각각의 넓이를 근호의 곱셈으로 구하는 중급 문항이다.",
    "primaryMethod": "위쪽과 아래쪽 직사각형의 넓이를 각각 구하여 더한다.",
    "decisiveStep": "$\\sqrt{15}\\times\\sqrt{3} = 3\\sqrt{5}$와 $\\sqrt{20}\\times\\sqrt{5} = 10$을 합산하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV",
      "CC_RADICAL_ADD_SUB"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/16_부산만덕중_1학기_중간_중3_유사3/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-014",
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "연속된 제곱근의 곱셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈",
      "소인수분해"
    ],
    "content": "$\\sqrt{5} \\times \\sqrt{6} \\times \\sqrt{7} \\times \\sqrt{8} \\times \\sqrt{9} \\times \\sqrt{10} = a\\sqrt{42}$일 때, 유리수 $a$의 값은? [4점]",
    "choices": [
      "$30$",
      "$45$",
      "$60$",
      "$90$",
      "$120$"
    ],
    "answer": "③",
    "solution": "근호 안의 수를 소인수분해하여 곱하면\n$$5 \\times 6 \\times 7 \\times 8 \\times 9 \\times 10 = 5 \\times (2 \\times 3) \\times 7 \\times 2^3 \\times 3^2 \\times (2 \\times 5) = 2^5 \\times 3^3 \\times 5^2 \\times 7$$\n따라서\n$$\\sqrt{2^5 \\times 3^3 \\times 5^2 \\times 7} = (2^2 \\times 3 \\times 5)\\sqrt{2 \\times 3 \\times 7} = 60\\sqrt{42}$$\n그러므로 $a = 60$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속된 자연수의 제곱근 곱을 소인수분해하여 제곱 인수를 근호 밖으로 꺼내는 중급 문항이다.",
    "primaryMethod": "각 수를 소인수분해하여 지수가 짝수인 인수를 묶어 근호 밖으로 꺼낸다.",
    "decisiveStep": "$2^5 \\times 3^3 \\times 5^2 \\times 7 = (60)^2 \\times 42$로 정리하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV",
      "CC_RADICAL_SIMPLIFY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-007",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수로 묶기 인수분해",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수분해"
    ],
    "content": "다음 중 공통인수로 묶어 인수분해한 것이 옳은 것은? [3점]",
    "choices": [
      "$cx^2 - 4cx = cx(x - 4)$",
      "$x^2 - 7x = x^2(1 - 7x)$",
      "$4x^2+12x=4x(x+12)$",
      "$8a^2b - 12ab^2 = 4ab(2a - 4b)$",
      "$15x^2y+20xy=5xy(3x+4y)$"
    ],
    "answer": "①",
    "solution": "• $cx^2 - 4cx = cx(x - 4)$ (참)\n• $x^2 - 7x = x(x - 7)$\n• $4x^2 + 12x = 4x(x + 3)$\n• $8a^2b - 12ab^2 = 4ab(2a - 3b)$\n• $15x^2y + 20xy = 5xy(3x + 4)$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 모든 항에서 최대 공통인수를 찾아 바르게 묶었는지 판별하는 기본 문항이다.",
    "primaryMethod": "수와 문자의 최대 공통인수를 모두 뽑아내고 전개하여 검산한다.",
    "decisiveStep": "$cx^2 - 4cx$의 공통인수 $cx$를 바르게 묶은 식을 찾는 단계.",
    "crossConceptKeys": [
      "CC_COMMON_FACTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "도형의 넓이에 쓰이는 인수분해 공식",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "도형활용"
    ],
    "content": "아래 그림과 같이 한 변의 길이가 $a$인 정사각형 모양의 색종이 한 귀퉁이에서 한 변의 길이가 $b$($a > b$)인 정사각형을 잘라낸 나머지 도형의 넓이를 인수분해 공식을 이용하여 구하려고 할 때, 가장 알맞은 공식은? [3점]",
    "choices": [
      "$a^2 + 2ab + b^2 = (a + b)^2$",
      "$a^2 - 2ab + b^2 = (a - b)^2$",
      "$a^2 - b^2 = (a + b)(a - b)$",
      "$x^2 + (a + b)x + ab = (x + a)(x + b)$",
      "$acx^2 + (ad + bc)x + bd = (ax + b)(cx + d)$"
    ],
    "answer": "③",
    "solution": "큰 정사각형의 넓이 $a^2$에서 작은 정사각형의 넓이 $b^2$을 뺀 나머지 도형의 넓이는 $a^2 - b^2$이므로, 합차 공식 $a^2 - b^2 = (a + b)(a - b)$를 이용하는 것이 가장 알맞다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_부산만덕중_1학기_중간_중3_유사3_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형 넓이의 차가 $a^2 - b^2$ 꼴임을 파악해 알맞은 공식을 고르는 기본 문항이다.",
    "primaryMethod": "잘라낸 후 남은 도형의 넓이를 식으로 세워 해당하는 공식을 찾는다.",
    "decisiveStep": "남은 넓이 $a^2 - b^2$에 대응하는 공식이 합차 공식임을 연결하는 단계.",
    "crossConceptKeys": [
      "CC_DIFF_OF_SQUARES"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/16_부산만덕중_1학기_중간_중3_유사3/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-024",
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 빈칸 채우기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "빈칸추론"
    ],
    "content": "다음 중 주어진 식을 완전제곱식으로 인수분해할 때, $\\square$ 안에 들어갈 수 있는 수를 빠짐없이 바르게 나타낸 것은? [4점]",
    "choices": [
      "$x^2 + 18x + \\square, \\quad \\square = 64$",
      "$a^2 + \\square a + 36, \\quad \\square = 12$",
      "$4a^2 - 20a + \\square, \\quad \\square = 16$",
      "$49a^2 + \\square ab + 4b^2, \\quad \\square = \\pm 28$",
      "$9x^2 + 24xy + \\square y^2, \\quad \\square = 64$"
    ],
    "answer": "④",
    "solution": "• $49a^2 + \\square ab + 4b^2 = (7a \\pm 2b)^2$이므로 $\\square = \\pm 2 \\times 7 \\times 2 = \\pm 28$이다. (참)\n• $x^2 + 18x + \\square$: $\\square = 9^2 = 81$\n• $a^2 + \\square a + 36$: $\\square = \\pm 12$\n• $4a^2 - 20a + \\square$: $(2a - 5)^2$이므로 $\\square = 25$\n• $9x^2 + 24xy + \\square y^2$: $(3x + 4y)^2$이므로 $\\square = 16$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 조건에서 일차항과 상수항의 계수 관계 및 복부호($\\pm$) 여부를 판별하는 중급 문항이다.",
    "primaryMethod": "일차항(또는 중간항)의 $\\pm$ 부호 가능성과 제곱항 계수를 함께 확인한다.",
    "decisiveStep": "$49a^2$과 $4b^2$의 제곱근 $7a, 2b$의 곱의 $2$배에 $\\pm$가 붙는다는 점을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-023",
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식의 인수분해 판별",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "크로스곱"
    ],
    "content": "다음 다섯 개의 이차식 중 인수분해가 옳게 된 것은? [3점]",
    "choices": [
      "$10x^2 - 11x + 3 = (2x - 1)(5x - 3)$",
      "$x^2 - 8x + 7 = (x - 2)(x - 4)$",
      "$x^2 + 14x + 40 = (x + 8)(x + 5)$",
      "$4x^2 - 20x + 25 = (2x - 1)(2x - 25)$",
      "$12x^2 - 7x - 10 = (3x - 2)(4x + 5)$"
    ],
    "answer": "①",
    "solution": "• $(2x - 1)(5x - 3) = 10x^2 - 6x - 5x + 3 = 10x^2 - 11x + 3$ (참)\n• $x^2 - 8x + 7 = (x - 1)(x - 7)$\n• $x^2 + 14x + 40 = (x + 4)(x + 10)$\n• $4x^2 - 20x + 25 = (2x - 5)^2$\n• $12x^2 - 7x - 10 = (3x + 2)(4x - 5)$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항과 상수항의 부호 및 계수 조합을 맞추어 이차식을 바르게 인수분해하는 중급 문항이다.",
    "primaryMethod": "대각선 곱의 합이 일차항의 계수가 되는지 확인한다.",
    "decisiveStep": "$(2x - 1)(5x - 3)$에서 $-6x - 5x = -11x$가 됨을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_QUAD_FACTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되도록 하는 미정계수",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$25x^2 + (3k + 2)x + 4$가 완전제곱식이 되도록 하는 모든 상수 $k$의 값의 곱은? [5점]",
    "choices": [
      "$-12$",
      "$-22$",
      "$-36$",
      "$-40$",
      "$-44$"
    ],
    "answer": "⑤",
    "solution": "$25x^2 + (3k + 2)x + 4 = (5x \\pm 2)^2 = 25x^2 \\pm 20x + 4$이므로\n$$3k + 2 = 20 \\quad \\text{또는} \\quad 3k + 2 = -20$$\n따라서 $k = 6$ 또는 $k = -\\dfrac{22}{3}$이다.\n그러므로 모든 상수 $k$의 값의 곱은 $6 \\times \\left(-\\dfrac{22}{3}\\right) = -44$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식의 일차항 계수가 양과 음 두 가지 경우가 가능함을 이용해 모든 $k$의 곱을 구하는 상급 문항이다.",
    "primaryMethod": "$3k + 2 = \\pm 20$으로 두 일차방정식을 세워 두 값을 구한 뒤 곱한다.",
    "decisiveStep": "$k = 6$과 $k = -\\dfrac{22}{3}$ 두 해를 모두 찾아 곱하는 단계.",
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE"
    ],
    "conditionKeys": [
      "COND_PARAMETER"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-023",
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 항등식 계수 비교",
    "category": "인수분해",
    "tags": [
      "계수비교",
      "미정계수"
    ],
    "content": "$4x^2 + (3a + 2)x - 15$가 $(x - b)(4x + 5)$로 인수분해될 때, 두 상수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$0$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$(x - b)(4x + 5) = 4x^2 + (5 - 4b)x - 5b$이므로\n$-5b = -15$에서 $b = 3$이다.\n일차항의 계수를 비교하면 $3a + 2 = 5 - 4b = 5 - 12 = -7$이므로 $3a = -9$, 즉 $a = -3$이다.\n따라서 $a - b = -3 - 3 = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 식을 전개하여 상수항과 일차항의 계수를 차례로 비교해 미정계수를 구하는 중급 문항이다.",
    "primaryMethod": "$(x - b)(4x + 5)$를 전개해 상수항으로 $b$를 먼저 구한 뒤 일차항으로 $a$를 구한다.",
    "decisiveStep": "$-5b = -15$에서 $b = 3$을 구하고 $3a + 2 = -7$을 푸는 단계.",
    "crossConceptKeys": [
      "CC_QUAD_FACTOR"
    ],
    "conditionKeys": [
      "COND_PARAMETER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "잘못 보고 인수분해한 이차식 복원",
    "category": "인수분해",
    "tags": [
      "잘못본식",
      "바른인수분해"
    ],
    "content": "$x^2$의 계수가 $5$인 어떤 이차식을 민수는 상수항을 잘못 보고 $(x - 3)(5x - 4)$로 인수분해하였고, 지혜는 일차항의 계수를 잘못 보고 $(x + 2)(5x - 2)$로 인수분해하였다. 처음 이차식을 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$(x + 4)(5x - 1)$",
      "$(x - 2)(5x + 2)$",
      "$(x + 1)(5x - 4)$",
      "$(x - 1)(5x + 4)$",
      "$(x - 4)(5x + 1)$"
    ],
    "answer": "⑤",
    "solution": "민수가 인수분해한 식을 전개하면 $(x - 3)(5x - 4) = 5x^2 - 19x + 12$이므로 처음 식의 일차항의 계수는 $-19$이다.\n지혜가 인수분해한 식을 전개하면 $(x + 2)(5x - 2) = 5x^2 + 8x - 4$이므로 처음 식의 상수항은 $-4$이다.\n따라서 처음 이차식은 $5x^2 - 19x - 4$이고, 바르게 인수분해하면 $(x - 4)(5x + 1)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 사람이 각각 바르게 본 항을 추출하여 처음 이차식을 복원한 뒤 다시 인수분해하는 중급 문항이다.",
    "primaryMethod": "각 식을 전개하여 바르게 본 일차항과 상수항을 결합한 후 인수분해한다.",
    "decisiveStep": "처음 이차식 $5x^2 - 19x - 4$를 복원해 $(x - 4)(5x + 1)$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_QUAD_FACTOR"
    ],
    "conditionKeys": [
      "COND_WORD_PROBLEM"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "역수 합의 제곱 변형과 제곱근 간단히 하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "곱셈공식변형",
      "제곱근성질"
    ],
    "content": "$0 < a < 1$일 때, $\\sqrt{\\left(a + \\dfrac{1}{a}\\right)^2 - 4} - \\sqrt{\\left(a - \\dfrac{1}{a}\\right)^2 + 4}$를 간단히 하면? [5점]",
    "choices": [
      "$2a$",
      "$-2a$",
      "$\\dfrac{2}{a}$",
      "$-\\dfrac{2}{a}$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$\\left(a + \\dfrac{1}{a}\\right)^2 - 4 = \\left(a - \\dfrac{1}{a}\\right)^2$이고, $\\left(a - \\dfrac{1}{a}\\right)^2 + 4 = \\left(a + \\dfrac{1}{a}\\right)^2$이다.\n$0 < a < 1$이므로 $a < \\dfrac{1}{a}$, 즉 $a - \\dfrac{1}{a} < 0$이고 $a + \\dfrac{1}{a} > 0$이다.\n따라서\n$$\\sqrt{\\left(a - \\dfrac{1}{a}\\right)^2} - \\sqrt{\\left(a + \\dfrac{1}{a}\\right)^2} = \\left(\\dfrac{1}{a} - a\\right) - \\left(a + \\dfrac{1}{a}\\right) = -2a$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈 공식 변형으로 근호 안을 완전제곱식으로 바꾼 뒤 $0<a<1$ 범위에서 부호를 판별하는 상급 문항이다.",
    "primaryMethod": "근호 안을 각각 $\\left(a - \\dfrac{1}{a}\\right)^2$, $\\left(a + \\dfrac{1}{a}\\right)^2$으로 변형하고 $a - \\dfrac{1}{a} < 0$을 적용한다.",
    "decisiveStep": "$\\sqrt{\\left(a - \\dfrac{1}{a}\\right)^2} = \\dfrac{1}{a} - a$로 부호를 반전해 빼는 단계.",
    "crossConceptKeys": [
      "CC_SQRT_SQUARE_ABS",
      "CC_PERFECT_SQUARE"
    ],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "일차식을 인수로 가질 조건",
    "category": "인수분해",
    "tags": [
      "인수조건",
      "미정계수"
    ],
    "content": "$x + 4$가 $2x^2 + 5x + a$의 인수일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$12$",
      "$8$",
      "$-6$",
      "$-8$",
      "$-12$"
    ],
    "answer": "⑤",
    "solution": "$2x^2 + 5x + a$가 $x + 4$를 인수로 가지므로 $2x^2 + 5x + a = (x + 4)(2x + k)$라 두면,\n전개식은 $2x^2 + (k + 8)x + 4k$이다.\n일차항의 계수에서 $k + 8 = 5$이므로 $k = -3$이고,\n상수항에서 $a = 4k = 4 \\times (-3) = -12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 일차식을 인수로 설정해 다른 인수의 일차항·상수항을 맞춰 미정계수를 구하는 중급 문항이다.",
    "primaryMethod": "$(x + 4)(2x + k)$로 놓고 전개하여 일차항과 상수항 계수를 비교한다.",
    "decisiveStep": "$k + 8 = 5$에서 $k = -3$을 구해 $a = -12$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_QUAD_FACTOR"
    ],
    "conditionKeys": [
      "COND_PARAMETER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "종이접기 도형 변의 길이와 합차 공식 인수분해",
    "category": "인수분해",
    "tags": [
      "종이접기",
      "합차공식",
      "도형활용"
    ],
    "content": "가로의 길이가 $a$, 세로의 길이가 $b$($5b < 3a < 6b$)인 직사각형 모양의 종이를 다음과 같이 차례로 세 번 접었다. 점선은 각 단계에서 정사각형을 구분하는 선이다.<br>1단계: 왼쪽에서 세로의 길이 $b$를 한 변으로 하는 정사각형이 겹치도록 접어 남는 직사각형의 가로 $\\overline{\\mathrm{BF}}$를 $a - b$, 세로를 $b$로 만든다.<br>2단계: 1단계에서 남은 직사각형에서 가로 $a - b$를 한 변으로 하는 정사각형을 접어 남는 직사각형의 세로 $\\overline{\\mathrm{BE}}$를 $2b - a$로 만든다.<br>3단계: 2단계에서 남은 직사각형에서 세로 $2b - a$를 한 변으로 하는 정사각형을 접어 남는 직사각형의 가로 $\\overline{\\mathrm{FJ}}$를 $2a - 3b$로 만든다.<br>이때 $\\overline{\\mathrm{BF}}^2 - \\overline{\\mathrm{FJ}}^2$을 $a, b$에 관한 두 다항식의 곱으로 바르게 나타낸 것은? [5점]",
    "choices": [
      "$(3a - 4b)(a - 2b)$",
      "$(a-2b)(4b-2a)$",
      "$(3a + 4b)(2b - a)$",
      "$(3a - 4b)(2b - a)$",
      "$(a - b)(5b - 3a)$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{BF}} = a - b$, $\\overline{\\mathrm{FJ}} = 2a - 3b$이므로 합차 공식을 적용하면\n$$\\begin{aligned} \\overline{\\mathrm{BF}}^2 - \\overline{\\mathrm{FJ}}^2 &= (a - b)^2 - (2a - 3b)^2 \\\\ &= \\{(a - b) + (2a - 3b)\\}\\{(a - b) - (2a - 3b)\\} \\\\ &= (3a - 4b)(-a + 2b) \\\\ &= (3a - 4b)(2b - a) \\end{aligned}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_부산만덕중_1학기_중간_중3_유사3_plans/q26-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "종이접기 과정에서 결정된 선분들의 길이를 합차 공식으로 인수분해하는 최고난도 문항이다.",
    "primaryMethod": "$\\overline{\\mathrm{BF}} = a - b$와 $\\overline{\\mathrm{FJ}} = 2a - 3b$의 제곱의 차에 $X^2 - Y^2 = (X+Y)(X-Y)$를 적용한다.",
    "decisiveStep": "$(a - b)^2 - (2a - 3b)^2$을 합과 차의 곱 $(3a - 4b)(2b - a)$로 정리하는 단계.",
    "crossConceptKeys": [
      "CC_DIFF_OF_SQUARES"
    ],
    "conditionKeys": [
      "COND_GEOMETRY",
      "COND_INEQUALITY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "hold": "",
    "image": "assets/images/16_부산만덕중_1학기_중간_중3_유사3/q26-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-024",
    "problemTypeKey": null,
    "templateKey": null
  }
];
