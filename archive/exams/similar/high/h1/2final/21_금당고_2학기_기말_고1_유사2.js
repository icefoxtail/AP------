window.examTitle = "21_금당고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2021 금당고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_금당고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/21_금당고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    4,
    2,
    2,
    3,
    4,
    1,
    4,
    5,
    2,
    3,
    4,
    1,
    1,
    5,
    3,
    3,
    5,
    1
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "전개식 항의 개수",
    "tags": [
      "수학(하)",
      "다항식",
      "곱의법칙",
      "합의법칙"
    ],
    "content": "다항식 $(a + b)(x + y + z) + (a + c)(x + w)$를 전개하여 동류항을 정리하였을 때, 서로 다른 항의 개수를 구하시오.",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$(a + b)(x + y + z)$를 전개하면 $2 \\times 3 = 6$개의 항이 나오고,\n$(a + c)(x + w)$를 전개하면 $2 \\times 2 = 4$개의 항이 나온다.\n이때 두 전개식에서 공통으로 나타나는 동류항은 $ax$의 $1$개이다.\n따라서 서로 다른 항의 개수는 $6 + 4 - 1 = 9$이다.",
    "questionPlan": {
      "reason": "두 다항식 곱의 합을 전개할 때 중복 동류항을 제외해 항의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱의 법칙으로 각 항 수를 구하고 공통항 ax 1개를 빼서 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 곱 전개에서 두 곱의 합으로 확장하여 공통 동류항 $ax$를 제외하게 한 기본 문항이다.",
    "primaryMethod": "각 전개식의 항 개수 $6, 4$를 더한 뒤 공통 동류항 $ax$의 $1$개를 뺀다.",
    "decisiveStep": "두 전개식에 모두 등장하는 동류항 $ax$를 중복에서 제외하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리식의 계산",
    "tags": [
      "수학(하)",
      "유리식",
      "인수분해",
      "약분"
    ],
    "content": "유리식 $\\left(1 - \\dfrac{9}{x^2}\\right) \\times \\dfrac{x}{x + 3}$을 간단히 하면? (단, $x \\ne 0, -3$)",
    "choices": [
      "$\\dfrac{x + 3}{x}$",
      "$\\dfrac{x - 3}{x}$",
      "$\\dfrac{x}{x - 3}$",
      "$x - 3$",
      "$x + 3$"
    ],
    "answer": "②",
    "solution": "$\\left(1 - \\dfrac{9}{x^2}\\right) \\times \\dfrac{x}{x + 3} = \\dfrac{x^2 - 9}{x^2} \\times \\dfrac{x}{x + 3} = \\dfrac{(x - 3)(x + 3)}{x^2} \\times \\dfrac{x}{x + 3} = \\dfrac{x - 3}{x}$",
    "questionPlan": {
      "reason": "통분과 합차공식 인수분해로 유리식을 약분하여 간단히 하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2-9=(x-3)(x+3) 인수분해 후 공통인수 x(x+3) 약분으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱차 $x^2 - 9$ 인수분해를 결합해 유리식을 약분하는 기본 연산 문항이다.",
    "primaryMethod": "괄호 안을 통분한 뒤 $x^2 - 9 = (x - 3)(x + 3)$으로 인수분해해 약분한다.",
    "decisiveStep": "분모 $x^2$과 분자 $x$, 그리고 인수 $(x + 3)$을 동시에 약분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "일차함수의 역함수",
    "tags": [
      "수학(하)",
      "일차함수",
      "역함수",
      "함숫값"
    ],
    "content": "일차함수 $f(x) = 3x + a$에 대하여 $f^{-1}(7) = 2$일 때, $f(4)$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$f^{-1}(7) = 2$이므로 역함수의 정의에 의하여 $f(2) = 7$이다.\n$3(2) + a = 7 \\implies a = 1$\n따라서 $f(x) = 3x + 1$이므로 $f(4) = 3(4) + 1 = 13$이다.",
    "questionPlan": {
      "reason": "역함수 함숫값 조건으로 일차함수의 상수항을 구한 뒤 f(4)를 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(2)=7 대입으로 a=1을 구하고 f(4)를 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 값을 구하는 대신 역함수 함숫값 $f^{-1}(7)=2$로 미정계수 $a$를 역산해 $f(4)$를 묻는 문항이다.",
    "primaryMethod": "$f^{-1}(7)=2$를 $f(2)=7$로 바꾸어 $a=1$을 구한 뒤 $f(4)$를 계산한다.",
    "decisiveStep": "역함수를 직접 구하지 않고 $f(2) = 7$로 전환해 상수 $a$를 바로 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_DEFINITION_SWAP"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 평행이동",
    "tags": [
      "수학(하)",
      "무리함수",
      "평행이동",
      "미정계수"
    ],
    "content": "함수 $y = \\sqrt{ax}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 함수 $y = \\sqrt{12 - 4x} - 3$의 그래프와 일치하였다. 세 상수 $a, m, n$에 대하여 $a + m + n$의 값은?",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$y = \\sqrt{ax}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하면\n$y = \\sqrt{a(x - m)} + n$\n한편 $y = \\sqrt{12 - 4x} - 3 = \\sqrt{-4(x - 3)} - 3$이므로 두 식을 비교하면\n$a = -4$, $m = 3$, $n = -3$\n따라서 $a + m + n = -4 + 3 + (-3) = -4$이다.",
    "questionPlan": {
      "reason": "무리함수의 평행이동 후 식을 표준형으로 묶어 a, m, n의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근호 안을 -4(x-3)으로 묶어 계수를 비교하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 $y$평행이동과 $x$계수 $-4$를 표준형으로 묶어 부호를 정확히 판별하는 기본 문항이다.",
    "primaryMethod": "$y = \\sqrt{-4(x-3)} - 3$으로 변형해 $y = \\sqrt{a(x-m)} + n$과 비교한다.",
    "decisiveStep": "근호 안의 $-4x + 12$를 $-4(x - 3)$으로 묶어 $m = 3$의 부호를 맞추는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-116",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "H15-SB-08-COMBINATION_BASIC",
    "category": "조합 방정식 역산",
    "tags": [
      "수학(하)",
      "조합",
      "이차방정식",
      "자연수"
    ],
    "content": "서로 다른 $n$권의 소설책 중에서 $n - 2$권을 택하는 방법의 수가 $45$일 때, 자연수 $n$의 값은?",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "②",
    "solution": "${}_n\\mathrm{C}_{n-2} = {}_n\\mathrm{C}_2 = \\dfrac{n(n - 1)}{2} = 45$\n$n(n - 1) = 90 = 10 \\times 9$\n$n$은 자연수이므로 $n = 10$이다.",
    "questionPlan": {
      "reason": "조합의 대칭성과 결과값 45가 주어졌을 때 전체 개수 n을 역산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "nC_{n-2}=nC_2=45를 n(n-1)=90으로 풀어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 조합 계산을 ${}_n\\mathrm{C}_{n-2} = 45$에서 $n$을 역추적하는 형태로 전환한 기본 문항이다.",
    "primaryMethod": "${}_n\\mathrm{C}_{n-2} = {}_n\\mathrm{C}_2$로 바꾸어 $n(n - 1) = 90$을 푼다.",
    "decisiveStep": "조합의 성질 ${}_n\\mathrm{C}_{n-2} = {}_n\\mathrm{C}_2$를 적용해 식을 간단히 하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-128",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "약수의 개수와 조건",
    "tags": [
      "수학(하)",
      "약수",
      "곱의법칙",
      "소인수분해"
    ],
    "content": "$240$의 양의 약수 중에서 짝수인 약수의 개수는?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$240$을 소인수분해하면 $240 = 2^4 \\times 3^1 \\times 5^1$이다.\n짝수인 약수는 소인수 $2$를 적어도 $1$개 이상 포함해야 하므로, $2$의 지수는 $1, 2, 3, 4$의 $4$가지,\n$3$의 지수는 $0, 1$의 $2$가지, $5$의 지수는 $0, 1$의 $2$가지를 선택할 수 있다.\n따라서 $240$의 양의 약수 중 짝수의 개수는 $4 \\times 2 \\times 2 = 16$이다.",
    "questionPlan": {
      "reason": "240을 소인수분해하여 짝수인 양의 약수의 개수를 구하는 경우의 수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수 2의 지수에서 0을 제외한 4가지와 3, 5의 지수 선택을 곱해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 약수 개수에서 짝수 약수 조건을 추가해 소인수 $2$의 지수 선택에서 $0$을 제외하게 한 문항이다.",
    "primaryMethod": "$240 = 2^4 \\cdot 3 \\cdot 5$에서 $2$의 지수는 $1\\sim 4$, 나머지 지수는 $0\\sim 1$로 선택해 곱한다.",
    "decisiveStep": "짝수 조건 때문에 소인수 $2$의 지수로 $0$을 택할 수 없어 $4+1$이 아니라 $4$를 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "자리에 제한이 있는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "자음",
      "곱의법칙"
    ],
    "content": "$6$개의 문자 $a, b, c, d, e, f$를 모두 일렬로 나열할 때, 양 끝에 모두 자음이 위치하는 경우의 수는?",
    "choices": [
      "$144$",
      "$192$",
      "$240$",
      "$288$",
      "$360$"
    ],
    "answer": "④",
    "solution": "$6$개의 문자 중 자음은 $b, c, d, f$의 $4$개, 모음은 $a, e$의 $2$개이다.\n양 끝의 두 자리에 $4$개의 자음 중 $2$개를 택하여 나열하는 경우의 수는 ${}_4\\mathrm{P}_2 = 4 \\times 3 = 12$이다.\n남은 $4$개의 문자를 가운데 $4$자리에 일렬로 나열하는 경우의 수는 $4! = 24$이다.\n따라서 구하는 경우의 수는 $12 \\times 24 = 288$이다.",
    "questionPlan": {
      "reason": "6개 문자 일렬 배열에서 양 끝에 모두 자음이 오는 경우의 수를 구하는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양 끝 자음 배치 4P2와 가운데 4! 배열의 곱으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 모음 조건을 양 끝 자음 조건으로 바꾸어 ${}_4\\mathrm{P}_2 \\times 4!$을 계산하는 문항이다.",
    "primaryMethod": "양 끝 자리에 자음 $4$개 중 $2$개를 ${}_4\\mathrm{P}_2$로 배치하고 나머지 $4$개를 $4!$로 배열한다.",
    "decisiveStep": "자음 $4$개($b, c, d, f$)와 모음 $2$개($a, e$)를 정확히 구분해 양 끝에 자음을 배정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "원래 함수와 역함수의 교점",
    "tags": [
      "수학(하)",
      "역함수",
      "이차함수",
      "거리"
    ],
    "content": "함수 $f(x) = x^2 - 10x + 28$ ($x \\ge 5$)에 대하여 함수 $y = f(x)$의 그래프와 그 역함수 $y = f^{-1}(x)$의 그래프의 교점을 $P$라 할 때, 선분 $OP$의 길이는? (단, $O$는 원점이다.)",
    "choices": [
      "$7\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$3\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "$x \\ge 5$에서 $f(x) = (x - 5)^2 + 3$은 증가함수이므로 $y = f(x)$와 $y = f^{-1}(x)$의 교점은 $y = f(x)$와 직선 $y = x$의 교점과 같다.\n$x^2 - 10x + 28 = x \\implies x^2 - 11x + 28 = 0 \\implies (x - 4)(x - 7) = 0$\n$x \\ge 5$이므로 $x = 7$이고 교점의 좌표는 $P(7, 7)$이다.\n따라서 $\\overline{OP} = \\sqrt{7^2 + 7^2} = 7\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "증가하는 이차함수와 역함수의 교점 좌표를 y=x와 연립해 원점으로부터의 거리를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x>=5에서 y=x와의 교점 P(7,7)을 구해 OP=7sqrt(2)로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 $4, 7$ 중 정의역 $x \\ge 5$에 속하는 $7$만 선택해 교점 거리를 구하는 문항이다.",
    "primaryMethod": "증가함수 성질로 $f(x)=x$를 풀어 정의역 $x \\ge 5$의 근 $7$을 얻은 뒤 $\\overline{OP}$를 구한다.",
    "decisiveStep": "방정식의 두 근 $4, 7$ 중 정의역 조건 $x \\ge 5$에 의해 $x = 7$만 택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수의 역함수",
    "tags": [
      "수학(하)",
      "유리함수",
      "역함수",
      "합성함수"
    ],
    "content": "두 유리함수 $f(x) = \\dfrac{4x + 3}{x - 2}$, $g(x) = \\dfrac{ax + b}{x + c}$가 $f(g(x)) = x$를 만족시킬 때, 상수 $a, b, c$에 대하여 $a^2 + b^2 + c^2$의 값은?",
    "choices": [
      "$14$",
      "$21$",
      "$26$",
      "$29$",
      "$34$"
    ],
    "answer": "④",
    "solution": "$f(g(x)) = x$이므로 $g(x)$는 $f(x)$의 역함수이다.\n$y = \\dfrac{4x + 3}{x - 2}$에서 $x$와 $y$를 서로 바꾸면\n$x = \\dfrac{4y + 3}{y - 2} \\implies xy - 2x = 4y + 3 \\implies (x - 4)y = 2x + 3 \\implies y = \\dfrac{2x + 3}{x - 4}$\n따라서 $g(x) = \\dfrac{2x + 3}{x - 4}$이므로 $a = 2, b = 3, c = -4$이다.\n그러므로 $a^2 + b^2 + c^2 = 2^2 + 3^2 + (-4)^2 = 4 + 9 + 16 = 29$이다.",
    "questionPlan": {
      "reason": "합성 항등식 f(g(x))=x로 역함수 g(x)를 구해 계수 제곱합을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유리함수의 역함수 식을 구해 a, b, c 제곱합을 계산하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수 역함수의 계수 합 대신 부호 실수 영향을 드러내는 제곱합 $a^2+b^2+c^2$을 묻는 문항이다.",
    "primaryMethod": "$f(g(x))=x$에서 $g = f^{-1}$임을 확인하고 역함수 공식으로 $a, b, c$를 구한다.",
    "decisiveStep": "분자의 $4$와 분모의 $-2$의 자리와 부호를 바꾸어 $g(x) = \\frac{2x+3}{x-4}$를 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "두 사람 사이의 간격과 순열",
    "tags": [
      "수학(하)",
      "순열",
      "경우분류",
      "이웃"
    ],
    "content": "서연이와 도윤이가 포함된 학생 $7$명이 일렬로 서서 사진을 찍으려고 한다. 서연이와 도윤이 사이에 적어도 $4$명의 학생이 서도록 일렬로 세우는 경우의 수는?",
    "choices": [
      "$240$",
      "$360$",
      "$480$",
      "$600$",
      "$720$"
    ],
    "answer": "⑤",
    "solution": "서연이와 도윤이 사이에 서는 학생 수에 따라 경우를 나누자.\n(1) 사이에 $4$명이 서는 경우: 두 사람이 서는 위치는 $(1\\text{번}, 6\\text{번})$ 또는 $(2\\text{번}, 7\\text{번})$의 $2$가지이고, 두 사람의 순서가 $2!$, 나머지 $5$명의 배열이 $5!$이므로 $2 \\times 2! \\times 5! = 4 \\times 120 = 480$가지이다.\n(2) 사이에 $5$명이 서는 경우: 두 사람이 서는 위치는 $(1\\text{번}, 7\\text{번})$의 $1$가지뿐이므로 $1 \\times 2! \\times 5! = 2 \\times 120 = 240$가지이다.\n따라서 구하는 경우의 수는 $480 + 240 = 720$이다.",
    "questionPlan": {
      "reason": "7명 일렬 배열에서 특정 두 사람 사이에 4명 이상이 서는 순열 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "사이에 4명, 5명이 서는 두 경우로 직접 분류해 합산하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인원을 $7$명으로 늘리고 '적어도 $4$명' 조건을 직접 분류($4$명, $5$명)로 풀게 한 순열 문항이다.",
    "primaryMethod": "두 사람 사이에 $4$명 또는 $5$명이 서는 위치 쌍의 수($2+1=3$)에 $2! \\times 5!$을 곱한다.",
    "decisiveStep": "여사건보다 직접 분류가 빠름을 파악해 가능한 두 사람의 위치 쌍 $3$가지를 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "합성함수와 역함수",
    "tags": [
      "수학(하)",
      "무리함수",
      "합성함수",
      "역함수"
    ],
    "content": "함수 $f(x) = \\sqrt{4x - 12}$가 있다. 함수 $g$가 $0$ 이상의 모든 실수 $x$에 대하여 $f^{-1}(g(x)) = 2x + 3$을 만족시킬 때, $g(2)$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$2\\sqrt{5}$",
      "$5$",
      "$2\\sqrt{7}$"
    ],
    "answer": "②",
    "solution": "$f^{-1}(g(x)) = 2x + 3$의 양변에 함수 $f$를 합성하면\n$g(x) = f(2x + 3)$\n따라서 $g(2) = f(2 \\times 2 + 3) = f(7) = \\sqrt{4(7) - 12} = \\sqrt{16} = 4$이다.",
    "questionPlan": {
      "reason": "f^{-1}(g(x))=2x+3 항등식의 양변에 f를 취해 g(2)를 구하는 합성함수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(x)=f(2x+3)으로 변환해 x=2를 대입하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 제곱근 값이 나오도록 설계해 $f^{-1}(g(x))$에서 $g(2)=f(7)$로 바로 연결하는 문항이다.",
    "primaryMethod": "$f^{-1}(g(x)) = 2x+3$의 양변에 $f$를 적용해 $g(x) = f(2x+3)$을 얻는다.",
    "decisiveStep": "역함수를 직접 구하지 않고 $f(f^{-1}(g(x))) = g(x)$ 성질을 쓰는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_DEFINITION_SWAP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 최대·최소",
    "tags": [
      "수학(하)",
      "무리함수",
      "최댓값",
      "최솟값"
    ],
    "content": "점 $(-4, 6)$을 지나는 함수 $f(x) = \\sqrt{a - 3x} + 1$에 대하여 $-1 \\le x \\le 4$에서 함수 $f(x)$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$f(-4) = 6$이므로 $\\sqrt{a + 12} + 1 = 6 \\implies \\sqrt{a + 12} = 5 \\implies a + 12 = 25 \\implies a = 13$이다.\n따라서 $f(x) = \\sqrt{13 - 3x} + 1$이고, 정의역은 $x \\le \\dfrac{13}{3}$이다.\n구간 $-1 \\le x \\le 4$에서 $f(x)$는 감소함수이므로\n- 최댓값 $M = f(-1) = \\sqrt{13 + 3} + 1 = 4 + 1 = 5$\n- 최솟값 $m = f(4) = \\sqrt{13 - 12} + 1 = 1 + 1 = 2$\n그러므로 $M - m = 5 - 2 = 3$이다.",
    "questionPlan": {
      "reason": "지나는 점으로 무리함수의 미정계수 a를 구한 뒤 제한 구간 최댓값과 최솟값의 차를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a=13 확정 후 감소함수 성질로 양 끝점 함숫값의 차를 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정계수 $a$를 구한 뒤 구간 $[-1, 4]$가 정의역 $x \\le \\frac{13}{3}$ 안에 있음을 확인하고 $M - m$을 묻는 문항이다.",
    "primaryMethod": "점 $(-4, 6)$ 대입으로 $a=13$을 구하고, 감소성으로 $M=f(-1), m=f(4)$의 차를 계산한다.",
    "decisiveStep": "근호 안 $x$ 계수가 음수($-3$)이므로 $x = -1$에서 최댓값, $x = 4$에서 최솟값을 가짐을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FINITE_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "비례식의 성질",
    "tags": [
      "수학(하)",
      "유리식",
      "비례식",
      "연립방정식"
    ],
    "content": "$\\dfrac{x + y}{3} = \\dfrac{y + z}{5} = \\dfrac{z + x}{6} = \\dfrac{3x - y + 2z}{w}$일 때, 상수 $w$의 값은? (단, $xyz \\ne 0$, $w \\ne 0$)",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{x + y}{3} = \\dfrac{y + z}{5} = \\dfrac{z + x}{6} = k$ ($k \\ne 0$)라 하면\n$x + y = 3k$, $y + z = 5k$, $z + x = 6k$\n세 식을 모두 더하면 $2(x + y + z) = 14k \\implies x + y + z = 7k$이다.\n따라서 $x = 2k$, $y = k$, $z = 4k$이다.\n이를 $\\dfrac{3x - y + 2z}{w} = k$에 대입하면\n$\\dfrac{3(2k) - k + 2(4k)}{w} = k \\implies \\dfrac{13k}{w} = k$\n$k \\ne 0$이므로 $w = 13$이다.",
    "questionPlan": {
      "reason": "세 변수의 순환 합 비례식을 매개변수 k로 풀어 네 번째 분수의 분모 w를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 식을 더해 x, y, z를 k로 나타낸 뒤 대입해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환 비례식을 $= k$로 두어 $x, y, z$를 $k$의 배수로 표현한 뒤 $w$를 구하는 기본 대수 문항이다.",
    "primaryMethod": "각 비의 값을 $k$로 두고 세 식을 더해 $x=2k, y=k, z=4k$를 구한 뒤 대입한다.",
    "decisiveStep": "세 식의 변끼리 더하여 $x + y + z = 7k$를 먼저 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "조 나누기와 배분",
    "tags": [
      "수학(하)",
      "조합",
      "분할",
      "분배"
    ],
    "content": "$9$명의 학생을 국어, 영어, 수학의 $3$개의 모둠으로 편성하려고 한다. 한 모둠의 인원을 최소 $2$명에서 최대 $4$명까지 배치할 수 있을 때, 배치하는 방법의 수는?",
    "choices": [
      "$9240$",
      "$8400$",
      "$7560$",
      "$6720$",
      "$5880$"
    ],
    "answer": "①",
    "solution": "$9$명을 $2$명 이상 $4$명 이하의 $3$개 조로 나누는 인원 구성은 $(2, 3, 4)$와 $(3, 3, 3)$의 $2$가지 경우이다.\n(1) $(2, 3, 4)$명으로 나누어 서로 다른 $3$개 모둠에 배치하는 경우:\n${}_9\\mathrm{C}_2 \\times {}_7\\mathrm{C}_3 \\times {}_4\\mathrm{C}_4 \\times 3! = 36 \\times 35 \\times 1 \\times 6 = 7560$\n(2) $(3, 3, 3)$명으로 나누어 서로 다른 $3$개 모둠에 배치하는 경우:\n분할 방법 $\\dfrac{{}_9\\mathrm{C}_3 \\times {}_6\\mathrm{C}_3 \\times {}_3\\mathrm{C}_3}{3!} = \\dfrac{84 \\times 20}{6} = 280$가지에 $3$개 모둠 배치 $3! = 6$을 곱하므로 $280 \\times 6 = 1680$이다.\n따라서 구하는 방법의 수는 $7560 + 1680 = 9240$이다.",
    "questionPlan": {
      "reason": "9명을 2~4명씩 서로 다른 3개 과목 모둠으로 분할·분배하는 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인원 구성 (2,3,4)와 (3,3,3)으로 나누어 분할 후 3! 분배를 곱해 합산하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 인원 분할 $(2,2,3)$에서 $(2,3,4)$와 $(3,3,3)$ 두 가지 분할 유형이 공존하는 $9$명으로 확장한 문항이다.",
    "primaryMethod": "인원 분할 $(2,3,4)$와 $(3,3,3)$ 각각에 대하여 분할 수를 구하고 서로 다른 $3$모둠 배치 $3!$을 곱한다.",
    "decisiveStep": "$(3, 3, 3)$ 분할 시 중복 제거 $\\frac{1}{3!}$과 모둠 지정 $3!$을 혼동하지 않고 처리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "대진표 작성",
    "tags": [
      "수학(하)",
      "조합",
      "대진표",
      "경우분류"
    ],
    "content": "$A, B, C$ 세 팀을 포함한 $7$개의 팀이 참가하는 교내 축구대회가 아래 그림과 같이 토너먼트 방식으로 시합을 한다. 두 팀 $A$와 $B$가 결승전에서 만날 수 있고, 팀 $C$는 부전승으로 올라갈 수 있도록 대진표를 작성하는 경우의 수는? (단, 대진 관계가 같고 자리의 순서만 다른 대진표는 같은 것으로 본다.)<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 125\" width=\"250\" height=\"120\" style=\"display:block;margin:8px auto;\"><br>  <line x1=\"130\" y1=\"15\" x2=\"130\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"65\" y1=\"30\" x2=\"195\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"65\" y1=\"30\" x2=\"65\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"35\" y1=\"55\" x2=\"95\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"20\" y1=\"80\" x2=\"50\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"20\" y1=\"80\" x2=\"20\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"50\" y1=\"80\" x2=\"50\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"95\" y1=\"55\" x2=\"95\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"80\" y1=\"80\" x2=\"110\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"80\" y1=\"80\" x2=\"80\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"110\" y1=\"80\" x2=\"110\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"195\" y1=\"30\" x2=\"195\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"165\" y1=\"55\" x2=\"225\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"165\" y1=\"55\" x2=\"165\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"150\" y1=\"80\" x2=\"180\" y2=\"80\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"150\" y1=\"80\" x2=\"150\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"180\" y1=\"80\" x2=\"180\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <line x1=\"225\" y1=\"55\" x2=\"225\" y2=\"108\" stroke=\"#111\" stroke-width=\"1.4\"/><br></svg>",
    "choices": [
      "$24$",
      "$28$",
      "$30$",
      "$36$",
      "$48$"
    ],
    "answer": "①",
    "solution": "두 팀 $A$와 $B$가 결승전에서 만나려면 $4$팀 쪽 대진과 $3$팀 쪽 대진에 서로 나뉘어 배치되어야 한다.\n부전승 자리는 $3$팀 쪽 대진의 가장 오른쪽 자리이므로 팀 $C$는 이 부전승 자리에 고정된다.\n(1) $A$가 $4$팀 쪽, $B$가 $3$팀 쪽에 배치되는 경우:\n$3$팀 쪽에서 $B$와 첫 경기를 치를 $1$팀을 나머지 $4$팀 중 고르는 방법은 ${}_4\\mathrm{C}_1 = 4$가지이다.\n남은 $3$팀과 $A$를 $4$팀 쪽에 배치할 때 $A$와 첫 경기를 치를 팀을 고르는 방법은 ${}_3\\mathrm{C}_1 = 3$가지이고, 나머지 $2$팀은 자동으로 한 경기를 치른다.\n따라서 $4 \\times 3 = 12$가지이다.\n(2) $B$가 $4$팀 쪽, $A$가 $3$팀 쪽에 배치되는 경우:\n(1)과 대칭이므로 역시 $12$가지이다.\n따라서 구하는 대진표 작성 경우의 수는 $12 + 12 = 24$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "4팀 대진과 3팀(부전승 1팀 포함) 대진으로 구성된 7팀 토너먼트 대진표를 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "C를 부전승에 고정하고 A, B의 좌우 대진 배치를 2가지로 나누어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 경기 맞대결 조건을 $C$ 부전승 고정 조건으로 바꾸어 $A, B$의 좌우 분할과 상대 배정을 세게 한 문항이다.",
    "primaryMethod": "$C$를 부전승 자리에 고정하고 $A, B$가 $4$팀 쪽과 $3$팀 쪽에 나뉘어 들어가는 두 경우를 센다.",
    "decisiveStep": "$A$와 $B$ 중 $3$팀 쪽에 들어가는 팀의 첫 상대 선택(${}_4\\mathrm{C}_1$)과 $4$팀 쪽 상대 선택(${}_3\\mathrm{C}_1$)을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "경우의 수와 원과 직선의 위치 관계",
    "tags": [
      "수학(하)",
      "경우의 수",
      "원의방정식",
      "점과직선사이거리"
    ],
    "content": "한 개의 주사위를 두 번 던져서 나오는 눈의 수를 차례대로 $a, b$라 할 때, 좌표평면에서 원 $(x - a)^2 + (y - b)^2 = 4$와 직선 $3x + 4y - 18 = 0$이 만나도록 하는 순서쌍 $(a, b)$의 개수는?",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$21$",
      "$23$"
    ],
    "answer": "⑤",
    "solution": "원의 중심 $(a, b)$에서 직선 $3x + 4y - 18 = 0$까지의 거리가 반지름 $2$ 이하이어야 하므로\n$\\dfrac{|3a + 4b - 18|}{\\sqrt{3^2 + 4^2}} \\le 2 \\implies |3a + 4b - 18| \\le 10 \\implies 8 \\le 3a + 4b \\le 28$\n$a, b \\in \\{1, 2, 3, 4, 5, 6\\}$에 대하여 $b$의 값에 따라 $8 \\le 3a + 4b \\le 28$을 만족시키는 $a$를 세면\n- $b = 1$: $4 \\le 3a \\le 24 \\implies a = 2, 3, 4, 5, 6$ ($5$개)\n- $b = 2$: $0 \\le 3a \\le 20 \\implies a = 1, 2, 3, 4, 5, 6$ ($6$개)\n- $b = 3$: $-4 \\le 3a \\le 16 \\implies a = 1, 2, 3, 4, 5$ ($5$개)\n- $b = 4$: $-8 \\le 3a \\le 12 \\implies a = 1, 2, 3, 4$ ($4$개)\n- $b = 5$: $-12 \\le 3a \\le 8 \\implies a = 1, 2$ ($2$개)\n- $b = 6$: $-16 \\le 3a \\le 4 \\implies a = 1$ ($1$개)\n따라서 순서쌍 $(a, b)$의 개수는 $5 + 6 + 5 + 4 + 2 + 1 = 23$이다.",
    "questionPlan": {
      "reason": "주사위 눈으로 정해지는 원과 직선이 만나는 조건을 거리 부등식으로 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심-직선 거리 d<=2 부등식 8<=3a+4b<=28을 b=1..6으로 분류해 합산하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $2$로 키우고 직선 상수항을 바꾸어 양쪽 부등호 경계($8 \\le 3a+4b \\le 28$)가 모두 유효하도록 한 문항이다.",
    "primaryMethod": "점과 직선 사이의 거리 $\\frac{|3a+4b-18|}{5} \\le 2$를 정리해 $b=1\\sim 6$별로 가능한 $a$를 센다.",
    "decisiveStep": "반지름이 $1$이 아니라 $2$임을 반영해 $|3a + 4b - 18| \\le 10$을 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_CIRCLE_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT",
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "나머지 분류와 조합",
    "tags": [
      "수학(하)",
      "조합",
      "배수",
      "경우분류"
    ],
    "content": "$1$부터 $12$까지의 $12$개의 자연수 중에서 서로 다른 네 수를 선택할 때, 네 수의 합과 곱이 모두 $3$의 배수인 경우의 수는?",
    "choices": [
      "$113$",
      "$121$",
      "$129$",
      "$137$",
      "$145$"
    ],
    "answer": "③",
    "solution": "$1$부터 $12$까지의 자연수를 $3$으로 나눈 나머지에 따라 분류하면\n- 나머지 $0$ ($3k$꼴): $\\{3, 6, 9, 12\\}$ ($4$개)\n- 나머지 $1$ ($3k+1$꼴): $\\{1, 4, 7, 10\\}$ ($4$개)\n- 나머지 $2$ ($3k+2$꼴): $\\{2, 5, 8, 11\\}$ ($4$개)\n네 수의 곱이 $3$의 배수이려면 나머지 $0$인 집합에서 적어도 $1$개를 뽑아야 한다.\n이때 네 수의 합도 $3$의 배수가 되도록 나머지 $0, 1, 2$에서 뽑는 개수의 조합을 나누면\n(1) $(4, 0, 0)$개: ${}_4\\mathrm{C}_4 = 1$\n(2) $(2, 1, 1)$개: ${}_4\\mathrm{C}_2 \\times {}_4\\mathrm{C}_1 \\times {}_4\\mathrm{C}_1 = 6 \\times 4 \\times 4 = 96$\n(3) $(1, 3, 0)$개: ${}_4\\mathrm{C}_1 \\times {}_4\\mathrm{C}_3 = 4 \\times 4 = 16$\n(4) $(1, 0, 3)$개: ${}_4\\mathrm{C}_1 \\times {}_4\\mathrm{C}_3 = 4 \\times 4 = 16$\n따라서 구하는 경우의 수는 $1 + 96 + 16 + 16 = 129$이다.",
    "questionPlan": {
      "reason": "1~12에서 4개 수를 뽑을 때 합과 곱이 모두 3의 배수가 되는 경우를 나머지 분류로 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "mod 3 나머지 3개 그룹으로 나누어 4가지 유효 개수 조합을 합산하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 $0, 1, 2$ 집합에서 합과 곱이 모두 $3$의 배수인 $4$가지 개수 조합을 빠짐없이 분류하는 심화 문항이다.",
    "primaryMethod": "$3$으로 나눈 나머지별 $3$집합으로 나누고, 곱 조건($0$그룹 $\\ge 1$)과 합 조건을 만족시키는 $4$유형을 센다.",
    "decisiveStep": "$(1, 3, 0)$과 $(1, 0, 3)$을 빠뜨리지 않고 $(4, 0, 0), (2, 1, 1)$과 함께 합산하는 단계이다.",
    "crossConceptKeys": [
      "CC_MODULAR_CLASSIFICATION"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT",
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수와 직선의 교점 비",
    "tags": [
      "수학(하)",
      "무리함수",
      "일차함수",
      "닮음"
    ],
    "content": "그림과 같이 곡선 $y = \\sqrt{6x}$의 그래프는 직선 $y = m(x + 2)$와 서로 다른 두 점 $B, C$에서 만나고 있다. 직선 $y = m(x + 2)$와 $x$축의 교점을 $A$라 할 때, $\\overline{AB} : \\overline{BC} = 1 : 2$가 성립한다. 이때 상수 $m$에 대하여 $120m$의 값은?<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 190\" width=\"210\" height=\"182\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:11px;\"><br>  <defs><marker id=\"arr18\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><br>  <line x1=\"15\" y1=\"165\" x2=\"205\" y2=\"165\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr18)\"/><br>  <line x1=\"65\" y1=\"182\" x2=\"65\" y2=\"15\" stroke=\"#111\" stroke-width=\"1.3\" marker-end=\"url(#arr18)\"/><br>  <text x=\"207\" y=\"169\" font-style=\"italic\">x</text><text x=\"60\" y=\"13\" font-style=\"italic\">y</text><text x=\"53\" y=\"177\" font-style=\"italic\">O</text><br>  <polyline points=\"65.0,165.0 69.0,143.0 73.0,133.8 77.0,126.8 81.0,120.9 85.0,115.7 89.0,111.0 93.0,106.7 97.0,102.6 101.0,98.9 105.0,95.3 109.0,91.9 113.0,88.6 117.0,85.5 121.0,82.5 125.0,79.6 129.0,76.8 133.0,74.1 137.0,71.5 141.0,68.9 145.0,66.4 149.0,64.0 153.0,61.6 157.0,59.3 161.0,57.0 165.0,54.8 169.0,52.6 173.0,50.4 177.0,48.3 181.0,46.3 185.0,44.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><br>  <line x1=\"23.0\" y1=\"178.5\" x2=\"180.2\" y2=\"40.8\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <circle cx=\"33.0\" cy=\"165.0\" r=\"2.8\" fill=\"#111\"/><text x=\"27.0\" y=\"179.0\">A</text><br>  <circle cx=\"75.7\" cy=\"129.0\" r=\"2.8\" fill=\"#111\"/><text x=\"71.7\" y=\"122.0\">B</text><br>  <circle cx=\"161.0\" cy=\"57.0\" r=\"2.8\" fill=\"#111\"/><text x=\"157.0\" y=\"50.0\">C</text><br></svg>",
    "choices": [
      "$60$",
      "$75$",
      "$90$",
      "$105$",
      "$120$"
    ],
    "answer": "③",
    "solution": "점 $A$의 좌표는 $(-2, 0)$이다. 두 점 $B, C$에서 $x$축에 내린 수선의 발을 이용하면 닮음에 의하여 $\\overline{AB} : \\overline{BC} = 1 : 2$이므로 $\\overline{AB} : \\overline{AC} = 1 : 3$이다.\n따라서 $y_C = 3y_B$이고, $x_B - (-2) = u$라 하면 $x_C - (-2) = 3u$, 즉 $x_B = u - 2$, $x_C = 3u - 2$이다.\n두 점 $B, C$가 곡선 $y = \\sqrt{6x}$ 위의 점이므로 $y^2 = 6x$에서 $x_C = 9x_B$이다.\n$3u - 2 = 9(u - 2) \\implies 3u - 2 = 9u - 18 \\implies 6u = 16 \\implies u = \\dfrac{8}{3}$\n그러므로 $x_B = \\dfrac{8}{3} - 2 = \\dfrac{2}{3}$, $y_B = \\sqrt{6 \\times \\dfrac{2}{3}} = \\sqrt{4} = 2$이다.\n직선 $y = m(x + 2)$가 점 $B\\left(\\dfrac{2}{3}, 2\\right)$를 지나므로 $m = \\dfrac{2}{\\frac{2}{3} + 2} = \\dfrac{3}{4}$이다.\n따라서 $120m = 120 \\times \\dfrac{3}{4} = 90$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "무리함수 y=sqrt(6x)와 직선 y=m(x+2)의 교점 B, C 및 x절편 A를 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "닮음비 1:3으로 y_C=3y_B, x_C=9x_B를 세워 B의 좌표를 구하고 기울기 m을 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 비 $\\overline{AB}:\\overline{BC}=1:2$를 이용해 $y_C=3y_B$에서 $x_C=9x_B$를 도출해 기울기를 역산하는 문항이다.",
    "primaryMethod": "닮음으로 $y_C = 3y_B$, 곡선 식 $y^2=6x$로 $x_C = 9x_B$를 세워 $B$의 좌표를 구한다.",
    "decisiveStep": "$\\overline{AB}:\\overline{BC}=1:2$로부터 $x_B+2 : x_C+2 = 1 : 3$과 $y_C = 3y_B$를 동시에 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_SIMILARITY_COORDINATE_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "역함수와 일대일대응의 추론",
    "tags": [
      "수학(하)",
      "역함수",
      "합성함수",
      "일대일대응"
    ],
    "content": "집합 $X = \\{1, 2, 3, 4, 5, 6, 7\\}$에 대하여 함수 $f: X \\to X$의 역함수가 존재하고, 다음 조건을 만족시킨다.<br><br>(가) $x = 1, 2, 6$일 때, $(f \\circ f)(x) + f^{-1}(x) = 2x$이다.<br>(나) $f(3) + f(5) = 12$<br>(다) $f(6) \\ne 6$, $f(7) > f(6)$<br><br>$f(4) \\times \\{f(7) - f(6)\\}$의 값은?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$f$는 일대일대응이고, 조건 (가)에서\n- $x = 1$: $f(f(1)) + f^{-1}(1) = 2$이므로 $f(f(1)) = 1$, $f^{-1}(1) = 1$, 즉 $f(1) = 1$이다.\n- $x = 2$: 남은 원소는 $2$ 이상이므로 $f(f(2)) + f^{-1}(2) = 4$에서 $f(f(2)) = 2$, $f^{-1}(2) = 2$, 즉 $f(2) = 2$이다.\n남은 치역 $\\{3, 4, 5, 6, 7\\}$에 대하여 조건 (나) $f(3) + f(5) = 12$를 만족시키는 쌍은 $\\{5, 7\\}$뿐이다.\n이제 조건 (가)의 $x = 6$에서 $f(f(6)) + f^{-1}(6) = 12$이다.\n$f(6) \\ne 6$이므로 $f^{-1}(6) \\ne 6$이고, 남은 원소에서 합이 $12$인 쌍은 $\\{5, 7\\}$이다. $5$와 $7$은 $3$과 $5$의 함숫값이므로 $f(f(6))$과 $f^{-1}(6)$ 중 하나가 $5$, 다른 하나가 $7$이다.\n- 만약 $f^{-1}(6) = 5$이면 $f(5) = 6$이 되어 $f(3) + f(5) = 12$에 모순이다.\n- 따라서 $f^{-1}(6) = 7$, 즉 $f(7) = 6$이고 $f(f(6)) = 5$이다.\n$5$를 함숫값으로 가지는 원소는 $3$ 또는 $5$인데, $f(6) \\ne 5$($f(5) \\in \\{5, 7\\}$)이므로? 잠시: $f(f(6)) = 5$이고 $f(3)+f(5)=12$에서 $f(3), f(5) \\in \\{5, 7\\}$이므로 $f(6) = 3$ 또는 $f(6) = 5$이다. $f(6) = 5$이면 $f(5) = 5$이므로 $f(f(6)) = f(5) = 5$가 되지만 $f(7)=6$과 충돌하지 않는다? 아니, $f(6)=5$이면 $f(3)=7, f(5)=5$가 되어 $f(5)=5$와 $f(6)=5$가 일대일대응에 모순이다! 따라서 $f(6) = 3$이고 $f(3) = 5$, $f(5) = 7$이다.\n남은 원소 $4$는 $f(4) = 4$이다.\n(다)의 $f(7) = 6 > f(6) = 3$도 성립한다.\n따라서 $f(4) \\times \\{f(7) - f(6)\\} = 4 \\times (6 - 3) = 12$이다.",
    "questionPlan": {
      "reason": "합성함수·역함수 항등식과 합 조건을 만족시키는 7원소 일대일대응을 유일 결정하는 추론 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1)=1, f(2)=2 고정 후 합이 12인 쌍 {5,7}을 이용해 f(6), f(7), f(3), f(5), f(4)를 연쇄 확정해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합 조건 $f(3)+f(5)=12$와 대소 조건 $f(7)>f(6)$을 결합해 $7$원소 일대일대응 전체를 유일 결정하는 심화 문항이다.",
    "primaryMethod": "$f(1)=1, f(2)=2$를 먼저 확정하고 합이 $12$인 유일한 쌍 $\\{5, 7\\}$을 이용해 $f(f(6))+f^{-1}(6)=12$를 추적한다.",
    "decisiveStep": "$f(f(6))=5$에서 $f(6)=5$가 일대일대응에 모순임을 밝혀 $f(6)=3, f(3)=5, f(5)=7$을 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_BIJECTION_PERMUTATION",
      "CC_INVERSE_DEFINITION_SWAP"
    ],
    "conditionKeys": [
      "COND_BIJECTION",
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "원형 영역 색칠하기",
    "tags": [
      "수학(하)",
      "경우의 수",
      "색칠하기",
      "경우분류"
    ],
    "content": "그림과 같이 중앙 영역 $A$와 이를 둘러싼 $5$개의 영역 $B, C, D, E, F$로 이루어진 $6$개의 영역이 있다. 서로 다른 $5$가지 색을 전부 또는 일부 사용하여 각 영역에 색을 칠하려고 한다. 같은 색은 중복하여 사용해도 좋으나 인접한 영역은 서로 다른 색으로 칠하는 방법의 수는? (단, 한 영역은 한 가지 색으로만 칠한다.)<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 190\" width=\"200\" height=\"175\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:12px;\"><br>  <circle cx=\"110\" cy=\"95\" r=\"76\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><br>  <circle cx=\"110\" cy=\"95\" r=\"28\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><br>  <line x1=\"110.0\" y1=\"67.0\" x2=\"110.0\" y2=\"19.0\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"136.6\" y1=\"86.3\" x2=\"182.3\" y2=\"71.5\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"126.5\" y1=\"117.7\" x2=\"154.7\" y2=\"156.5\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"93.5\" y1=\"117.7\" x2=\"65.3\" y2=\"156.5\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"83.4\" y1=\"86.3\" x2=\"37.7\" y2=\"71.5\" stroke=\"#111\" stroke-width=\"1.4\"/><br>  <text x=\"105\" y=\"99\" font-weight=\"bold\" font-style=\"italic\">A</text><br>  <text x=\"136.6\" y=\"56.9\" font-weight=\"bold\" font-style=\"italic\">B</text><text x=\"155.5\" y=\"115.1\" font-weight=\"bold\" font-style=\"italic\">C</text><text x=\"106.0\" y=\"151.0\" font-weight=\"bold\" font-style=\"italic\">D</text><text x=\"56.5\" y=\"115.1\" font-weight=\"bold\" font-style=\"italic\">E</text><text x=\"75.4\" y=\"56.9\" font-weight=\"bold\" font-style=\"italic\">F</text><br></svg>",
    "choices": [
      "$1200$",
      "$1215$",
      "$1240$",
      "$1280$",
      "$1320$"
    ],
    "answer": "①",
    "solution": "중앙 영역 $A$에 칠할 수 있는 색은 $5$가지이다. 이제 바깥 $5$개 영역 $B, C, D, E, F$에는 $A$와 다른 $4$가지 색을 사용할 수 있다.\n$B$는 $4$가지, $C$는 $3$가지, $D$는 $3$가지로 칠한 뒤 $E$와 $F$의 색을 경우를 나누어 구하자.\n- $B$와 $D$가 같은 색인 경우 ($B$: $4$, $C$: $3$, $D$: $1$, $E$: $3$, $F$: $2$): $4 \\times 3 \\times 1 \\times 3 \\times 2 = 72$가지\n- $B$와 $D$가 다른 색인 경우 ($B$: $4$, $C$: $3$, $D$: $2$):\n  - $E$와 $B$가 같은 색이면 $F$는 $B(=E)$와만 다르면 되므로 $3$가지: $4 \\times 3 \\times 2 \\times 1 \\times 3 = 72$가지\n  - $E$와 $B$가 다른 색이면 $E$는 $B, D$와 달라 $2$가지, $F$는 $B, E$와 달라 $2$가지: $4 \\times 3 \\times 2 \\times 2 \\times 2 = 96$가지\n따라서 바깥 $5$개 영역을 칠하는 경우의 수는 $72 + 72 + 96 = 240$가지이고,\n전체 칠하는 방법의 수는 $5 \\times 240 = 1200$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "중앙 원 A와 둘러싼 5개 부채꼴 영역 B, C, D, E, F 도형을 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "A에 5색을 정한 뒤 5원형 영역의 B와 D, E의 색 일치 여부로 분류해 합산하여 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사용 가능한 색을 $5$가지로 조정해 중앙 $A$ 제외 $4$색으로 $5$원형 순환 영역을 경우분류로 세는 문항이다.",
    "primaryMethod": "중앙 $A$에 $5$가지를 정하고, $B, C, D, E, F$는 $B=D$와 $B\\ne D$($E=B$, $E\\ne B$)로 분류해 곱한다.",
    "decisiveStep": "홀수 개($5$개)의 순환 영역을 $4$색으로 칠할 때 $B=D$ 여부와 $E=B$ 여부를 나누어 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "포함 조건과 조합 경우분류",
    "tags": [
      "수학(하)",
      "조합",
      "여사건",
      "경우분류"
    ],
    "content": "<서답형 1><br>어느 카페의 메뉴는 음료와 디저트로 나누어 있는데, 음료로 ‘아메리카노’, ‘라떼’, ‘바닐라라떼’의 $3$종류가 있고 디저트로 ‘스콘’, ‘마카롱’, ‘브라우니’, ‘치즈케이크’의 $4$종류가 있다. 학생 $A$와 $B$가 $7$개의 메뉴에서 다음 조건을 만족하도록 음식을 주문하려고 한다.<br><br>(가) $1$인당 최소한 $1$개 이상의 음료를 주문해야 한다.<br>(나) $A, B$는 개인당 $1$개 이상의 음료를 포함하여 각각 서로 다른 $3$개의 메뉴를 선택하였다.<br>(다) $A$가 선택한 $3$개의 메뉴와 $B$가 선택한 $3$개의 메뉴 중에서 서로 일치하는 메뉴의 개수는 $1$개이다.<br><br>조건을 만족하도록 $A, B$가 메뉴를 선택하여 주문한 경우의 수를 구하고 서술하시오. [10점]",
    "choices": [],
    "answer": "$486$",
    "solution": "일치하는 $1$개의 메뉴가 음료인지 디저트인지에 따라 경우를 나누자.\n(1) 일치하는 $1$개의 메뉴가 음료인 경우:\n공통 음료 $1$개를 고르는 경우의 수는 ${}_3\\mathrm{C}_1 = 3$가지이다.\n나머지 $6$개의 메뉴 중에서 $A$가 $2$개를 고르는 경우의 수는 ${}_6\\mathrm{C}_2 = 15$가지이고,\n$A$가 고르지 않은 나머지 $4$개의 메뉴 중에서 $B$가 $2$개를 고르는 경우의 수는 ${}_4\\mathrm{C}_2 = 6$가지이다. (공통 메뉴가 이미 음료이므로 $A, B$ 모두 조건 (가)를 만족한다.)\n따라서 $3 \\times 15 \\times 6 = 270$가지이다.\n(2) 일치하는 $1$개의 메뉴가 디저트인 경우:\n공통 디저트 $1$개를 고르는 경우의 수는 ${}_4\\mathrm{C}_1 = 4$가지이다. 남은 메뉴는 음료 $3$개, 디저트 $3$개이다.\n- $A$가 음료 $1$개와 디저트 $1$개를 고르는 경우(${}_3\\mathrm{C}_1 \\times {}_3\\mathrm{C}_1 = 9$가지): 남은 메뉴는 음료 $2$개, 디저트 $2$개이므로 $B$가 음료 $1$개 이상 포함해 $2$개를 고르는 경우의 수는 ${}_4\\mathrm{C}_2 - {}_2\\mathrm{C}_2 = 6 - 1 = 5$가지이다. ($9 \\times 5 = 45$가지)\n- $A$가 음료 $2$개를 고르는 경우(${}_3\\mathrm{C}_2 = 3$가지): 남은 메뉴는 음료 $1$개, 디저트 $3$개이므로 $B$가 음료 $1$개 이상 포함해 $2$개를 고르는 경우의 수는 ${}_4\\mathrm{C}_2 - {}_3\\mathrm{C}_2 = 6 - 3 = 3$가지이다. ($3 \\times 3 = 9$가지)\n따라서 $4 \\times (45 + 9) = 216$가지이다.\n(1), (2)에 의하여 구하는 경우의 수는 $270 + 216 = 486$이다.",
    "questionPlan": {
      "reason": "음료 3종, 디저트 4종 중 A, B가 각각 음료를 1개 이상 포함해 3개씩 고르고 1개만 겹치는 경우의 수를 구하는 서술형 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통 메뉴가 음료인 경우(270)와 디저트인 경우(216)로 나누어 여사건 조합을 적용해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음료 $3$·디저트 $4$의 비대칭 구성에서 공통 메뉴 종류와 $A$의 음료 개수($1$개 vs $2$개)를 이중 분류하는 서술형 심화 문항이다.",
    "primaryMethod": "공통 메뉴가 음료일 때와 디저트일 때로 나누고, 디저트일 때는 $A$의 음료 개수($1, 2$)별로 $B$의 여사건을 센다.",
    "decisiveStep": "공통 메뉴가 디저트일 때 $A$가 고른 음료 수에 따라 $B$에게 남는 음료 수가 달라짐을 구분하는 단계이다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION_COUNT"
    ],
    "conditionKeys": [
      "COND_AT_LEAST_ONE",
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수 위의 점과 삼각형 넓이의 최솟값",
    "tags": [
      "수학(하)",
      "유리함수",
      "산술기하평균",
      "삼각형넓이"
    ],
    "content": "<서답형 2><br>좌표평면에서 점 $A$와 점 $B$는 각각 유리함수 $y = \\dfrac{12}{x}$와 $y = -\\dfrac{27}{x}$의 그래프 위의 점이다. 점 $A$와 점 $B$의 $x$좌표가 모두 양수일 때, 원점 $O$에 대하여 삼각형 $OAB$의 넓이의 최솟값의 제곱을 구하고 서술하시오. [10점]",
    "choices": [],
    "answer": "$324$",
    "solution": "점 $A\\left(a, \\dfrac{12}{a}\\right)$, 점 $B\\left(b, -\\dfrac{27}{b}\\right)$ ($a > 0, b > 0$)라 하자.\n직선 $AB$의 방정식은\n$y - \\dfrac{12}{a} = \\dfrac{-\\frac{27}{b} - \\frac{12}{a}}{b - a}(x - a)$ (단, $a \\ne b$)\n또는 원점 $O$와 두 점 $A, B$로 이루어진 삼각형 $OAB$의 넓이 $S$는 좌표평면에서 사다리꼴·삼각형 넓이 차(또는 신발끈 공식)에 의하여\n$S = \\dfrac{1}{2}\\left|a\\left(-\\dfrac{27}{b}\\right) - b\\left(\\dfrac{12}{a}\\right)\\right| = \\dfrac{1}{2}\\left(\\dfrac{27a}{b} + \\dfrac{12b}{a}\\right)$\n($a = b$일 때도 $AB$는 $y$축에 평행한 선분이 되어 밑변 길이 $\\frac{12}{a} + \\frac{27}{a}$, 높이 $a$이므로 $S = \\frac{1}{2}(12 + 27) = \\frac{39}{2}$로 같은 식이 성립한다.)\n$a > 0, b > 0$이므로 산술평균과 기하평균의 관계에 의하여\n$S = \\dfrac{1}{2}\\left(\\dfrac{27a}{b} + \\dfrac{12b}{a}\\right) \\ge \\dfrac{1}{2} \\cdot 2\\sqrt{\\dfrac{27a}{b} \\cdot \\dfrac{12b}{a}} = \\sqrt{324} = 18$\n(등호는 $\\dfrac{27a}{b} = \\dfrac{12b}{a}$, 즉 $3a = 2b$일 때 성립)\n따라서 삼각형 $OAB$의 넓이의 최솟값은 $18$이고, 그 제곱은 $18^2 = 324$이다.",
    "questionPlan": {
      "reason": "두 유리함수 제1, 제4사분면 점과 원점이 만드는 삼각형 넓이의 최솟값 제곱을 산술·기하 평균으로 구하는 서술형 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점 좌표로 넓이 S=(1/2)(27a/b + 12b/a)를 구한 뒤 산술·기하 평균을 적용해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제$1$·$4$사분면 쌍곡선 위의 두 점으로 이루어진 삼각형 넓이를 두 비 $\\frac{a}{b}, \\frac{b}{a}$의 합으로 표현해 산술·기하 평균을 적용하는 심화 문항이다.",
    "primaryMethod": "$A(a, \\frac{12}{a}), B(b, -\\frac{27}{b})$로 두고 $\\triangle OAB$의 넓이 $\\frac{1}{2}(\\frac{27a}{b} + \\frac{12b}{a})$에 산술·기하 평균을 적용한다.",
    "decisiveStep": "넓이 식에서 $a, b$가 비 $\\frac{a}{b}$와 그 역수 형태로 묶여 곱이 상수 $324$가 됨을 포착하는 단계이다.",
    "crossConceptKeys": [
      "CC_AM_GM_INEQUALITY",
      "CC_DISTANCE_AREA_SYNTHESIS"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-113",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": null
  }
];
