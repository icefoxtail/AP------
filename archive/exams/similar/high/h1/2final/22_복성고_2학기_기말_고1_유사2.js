window.examTitle = "22_복성고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2022 복성고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_복성고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/22_복성고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    4,
    2,
    2,
    5,
    3,
    5,
    2,
    1,
    2,
    1,
    5,
    5,
    4,
    3,
    1,
    1,
    4,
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
    "points": 3.8,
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
    "category": "합의 법칙과 곱의 법칙",
    "tags": [
      "수학(하)",
      "경우의 수",
      "수형도"
    ],
    "content": "도서관에 서로 다른 소설책 $5$권, 과학책 $4$권, 역사책 $3$권이 있다. 이 중에서 서로 다른 분야의 책 $2$권을 각각 $1$권씩 고르는 모든 경우의 수는? [3.8점]",
    "choices": [
      "$12$",
      "$35$",
      "$47$",
      "$54$",
      "$60$"
    ],
    "answer": "③",
    "solution": "서로 다른 분야의 책 $2$권을 고르는 경우는 다음의 세 가지이다.\n(1) 소설책 $1$권, 과학책 $1$권을 고르는 경우: $5 \\times 4 = 20$\n(2) 과학책 $1$권, 역사책 $1$권을 고르는 경우: $4 \\times 3 = 12$\n(3) 역사책 $1$권, 소설책 $1$권을 고르는 경우: $3 \\times 5 = 15$\n세 경우는 동시에 일어나지 않으므로 구하는 경우의 수는 $20 + 12 + 15 = 47$이다.",
    "questionPlan": {
      "reason": "세 분야 중 서로 다른 두 분야를 택해 각 $1$권씩 고르는 경우의 수를 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 쌍의 분야별 곱 $20, 12, 15$를 더해 $47$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 선택 대신 세 분야 중 두 분야를 짝지어 곱의 법칙과 합의 법칙을 함께 적용하게 하였다.",
    "primaryMethod": "서로 다른 두 분야의 쌍을 세 가지로 나눈 뒤 각각 권수를 곱하여 모두 더한다.",
    "decisiveStep": "(소설, 과학), (과학, 역사), (역사, 소설)의 세 배타적 경우로 나누는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PAIRWISE_DISJOINT"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_BASIC",
    "category": "순열과 조합의 계산",
    "tags": [
      "수학(하)",
      "순열",
      "조합"
    ],
    "content": "${}_{4}\\mathrm{P}_{3} + {}_{5}\\mathrm{C}_{3} \\times 2!$의 값은? [3.8점]",
    "choices": [
      "$36$",
      "$40$",
      "$42$",
      "$44$",
      "$48$"
    ],
    "answer": "④",
    "solution": "${}_{4}\\mathrm{P}_{3} = 4 \\times 3 \\times 2 = 24$,\n${}_{5}\\mathrm{C}_{3} = {}_{5}\\mathrm{C}_{2} = \\dfrac{5 \\times 4}{2 \\times 1} = 10$,\n$2! = 2 \\times 1 = 2$이다.\n따라서 ${}_{4}\\mathrm{P}_{3} + {}_{5}\\mathrm{C}_{3} \\times 2! = 24 + 10 \\times 2 = 24 + 20 = 44$이다.",
    "questionPlan": {
      "reason": "순열, 조합, 계승의 기본 기호를 계산하여 값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_4\\mathrm{P}_3=24, {}_5\\mathrm{C}_3=10, 2!=2$를 대입해 $44$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열과 조합, 계승의 혼합 연산을 통해 기호 정의를 함께 확인하도록 구성하였다.",
    "primaryMethod": "${}_4\\mathrm{P}_3$, ${}_5\\mathrm{C}_3$, $2!$의 값을 각각 계산한 뒤 사칙연산 순서에 맞게 더한다.",
    "decisiveStep": "${}_5\\mathrm{C}_3 \\times 2!$의 곱셈을 먼저 계산해 $20$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ARITHMETIC"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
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
    "category": "무리식의 계산",
    "tags": [
      "수학(하)",
      "무리함수",
      "유리화"
    ],
    "content": "$x > 3$일 때, 다음 식을 간단히 한 것은? [3.9점]<br>$$\\dfrac{\\sqrt{x+3}+\\sqrt{x-3}}{\\sqrt{x+3}-\\sqrt{x-3}} + \\dfrac{\\sqrt{x+3}-\\sqrt{x-3}}{\\sqrt{x+3}+\\sqrt{x-3}}$$",
    "choices": [
      "$\\dfrac{x}{3}$",
      "$\\dfrac{2x}{3}$",
      "$x$",
      "$\\dfrac{4x}{3}$",
      "$2x$"
    ],
    "answer": "②",
    "solution": "두 분수를 통분하여 정리하면\n$$\\dfrac{(\\sqrt{x+3}+\\sqrt{x-3})^2 + (\\sqrt{x+3}-\\sqrt{x-3})^2}{(\\sqrt{x+3}-\\sqrt{x-3})(\\sqrt{x+3}+\\sqrt{x-3})}$$\n분모는 $(x+3) - (x-3) = 6$이고,\n분자는 $2\\bigl((x+3) + (x-3)\\bigr) = 2(2x) = 4x$이다.\n따라서 구하는 식은 $\\dfrac{4x}{6} = \\dfrac{2x}{3}$이다.",
    "questionPlan": {
      "reason": "켤레 무리식 분수 두 개를 통분 및 분모의 유리화를 이용해 간단히 하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분 후 분모 $6$, 분자 $4x$를 얻어 $\\frac{2x}{3}$로 약분한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자가 $1$이 아닌 켤레 무리식으로 이루어진 두 분수의 합을 통분과 곱셈 공식으로 간단히 하게 하였다.",
    "primaryMethod": "분모가 서로 켤레 무리식인 두 분수를 통분하고 제곱의 합 공식을 적용해 약분한다.",
    "decisiveStep": "분자를 $2\\bigl((x+3)+(x-3)\\bigr) = 4x$로, 분모를 $6$으로 정리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONALIZE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-115",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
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
    "category": "순열과 조합의 방정식",
    "tags": [
      "수학(하)",
      "조합",
      "순열",
      "방정식"
    ],
    "content": "등식 ${}_{n+1}\\mathrm{C}_{2} + {}_{n}\\mathrm{P}_{2} = 35$를 만족시키는 자연수 $n$의 값은? [3.9점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "${}_{n+1}\\mathrm{C}_{2} = \\dfrac{(n+1)n}{2}$이고 ${}_{n}\\mathrm{P}_{2} = n(n-1)$이므로\n$\\dfrac{n(n+1)}{2} + n(n-1) = 35$\n양변에 $2$를 곱하여 정리하면\n$n^2 + n + 2n^2 - 2n = 70 \\implies 3n^2 - n - 70 = 0$\n$(3n + 14)(n - 5) = 0$이고 $n$은 $2$ 이상의 자연수이므로 $n = 5$이다.",
    "questionPlan": {
      "reason": "조합 ${}_{n+1}\\mathrm{C}_2$와 순열 ${}_n\\mathrm{P}_2$의 합으로 이루어진 이차방정식을 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$3n^2 - n - 70 = (3n+14)(n-5) = 0$을 풀어 $n=5$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 기호 ${}_{n+1}\\mathrm{C}_2$와 ${}_n\\mathrm{P}_2$를 모두 $n$의 다항식으로 바꾸어 이차방정식을 세우게 하였다.",
    "primaryMethod": "조합과 순열 기호를 $n$에 대한 식으로 바꾼 뒤 양변에 $2$를 곱해 이차방정식을 푼다.",
    "decisiveStep": "$3n^2 - n - 70 = 0$을 $(3n+14)(n-5)=0$으로 인수분해하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_N"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-129",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "무리함수의 역함수",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "치역"
    ],
    "content": "함수 $f(x) = \\sqrt{2x - 4} + 3$의 역함수가 $f^{-1}(x) = ax^2 + bx + c$ ($x \\ge d$)일 때, 상수 $a, b, c, d$에 대하여 $2(a + c) + b + d$의 값은? [4.0점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "$y = \\sqrt{2x - 4} + 3$의 정의역은 $x \\ge 2$이고 치역은 $y \\ge 3$이다.\n$y - 3 = \\sqrt{2x - 4}$의 양변을 제곱하면\n$2x - 4 = (y - 3)^2 = y^2 - 6y + 9$\n$2x = y^2 - 6y + 13 \\implies x = \\dfrac{1}{2}y^2 - 3y + \\dfrac{13}{2}$\n$x$와 $y$를 서로 바꾸면 역함수는 $f^{-1}(x) = \\dfrac{1}{2}x^2 - 3x + \\dfrac{13}{2}$ ($x \\ge 3$)이다.\n따라서 $a = \\dfrac{1}{2}$, $b = -3$, $c = \\dfrac{13}{2}$, $d = 3$이므로\n$2(a + c) + b + d = 2\\left(\\dfrac{1}{2} + \\dfrac{13}{2}\\right) - 3 + 3 = 14 + 0 = 14$이다.",
    "questionPlan": {
      "reason": "계수가 $2$인 무리함수의 역함수 이차식의 계수와 정의역 경계 $d$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=\\frac{1}{2}y^2-3y+\\frac{13}{2}$ ($y\\ge 3$)를 구해 $2(a+c)+b+d=14$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $2$인 무리함수의 역함수를 구해 최고차항 계수 $a=\\frac{1}{2}$와 정의역 제한 $x\\ge 3$을 함께 찾게 하였다.",
    "primaryMethod": "원함수의 치역 $y \\ge 3$으로 역함수의 정의역을 정한 뒤 식을 $x$에 관해 풀어 $x, y$를 바꾼다.",
    "decisiveStep": "원함수의 치역 $y \\ge 3$이 역함수의 정의역 $x \\ge 3$이 됨을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_DOMAIN"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제와 진리집합의 포함 관계",
    "tags": [
      "수학(하)",
      "진리집합",
      "여집합",
      "대우"
    ],
    "content": "전체집합 $U$에 대하여 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자. 명제 $\\sim p \\to q$가 참일 때, &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? (단, $\\varnothing$은 공집합이고 $P^C, Q^C$는 각각 $P, Q$의 여집합이다.) [4.0점]<br><div class=\"note-box\">&lt;보기&gt;<br>ㄱ. $P \\cup Q = U$<br>ㄴ. $P^C \\cap Q^C = \\varnothing$<br>ㄷ. $Q^C \\subset P$<br>ㄹ. $P \\cap Q = \\varnothing$</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "명제 $\\sim p \\to q$가 참이므로 진리집합 사이에 $P^C \\subset Q$가 성립한다.\nㄱ. $P^C \\subset Q$의 양변에 $P$와의 합집합을 취하면 $(P \\cup P^C) \\subset (P \\cup Q) \\implies U \\subset P \\cup Q$이므로 $P \\cup Q = U$이다. (참)\nㄴ. 드모르간의 법칙에 의해 $P^C \\cap Q^C = (P \\cup Q)^C = U^C = \\varnothing$이다. (참)\nㄷ. 명제 $\\sim p \\to q$의 대우 $\\sim q \\to p$도 참이므로 $Q^C \\subset P$이다. (참)\nㄹ. 예를 들어 $P = U$, $Q = U$이면 $P^C = \\varnothing \\subset Q$가 성립하지만 $P \\cap Q = U \\ne \\varnothing$이므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "명제 $\\sim p \\to q$가 참일 때 진리집합의 포함 관계 $P^C \\subset Q$로부터 동치인 집합 관계를 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P^C \\subset Q$에서 $P\\cup Q=U$, $(P\\cup Q)^C=\\varnothing$, 대우 $Q^C\\subset P$를 확인해 ㄱ, ㄴ, ㄷ을 고른다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원명제 $\\sim p \\to q$에서 합집합 $P\\cup Q=U$, 여집합의 교집합, 대우 관계까지 복합적으로 판별하게 하였다.",
    "primaryMethod": "참인 명제를 진리집합의 포함 관계 $P^C \\subset Q$로 바꾼 뒤 집합 연산과 대우로 각 보기를 검증한다.",
    "decisiveStep": "$P^C \\subset Q$가 $P \\cup Q = U$ 및 $Q^C \\subset P$와 동치임을 확인하고 $P=Q=U$ 반례로 ㄹ을 거르는 단계이다.",
    "crossConceptKeys": [
      "CC_SET_PROP_LINK"
    ],
    "conditionKeys": [
      "COND_TRUTH_SET_SUBSET"
    ],
    "integrationPattern": "MULTI_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "무리함수의 그래프 성질",
    "tags": [
      "수학(하)",
      "무리함수",
      "정의역",
      "치역"
    ],
    "content": "함수 $y = \\sqrt{-3x + 6} - 1$에 대한 설명으로 옳은 것은? [4.1점]",
    "choices": [
      "정의역은 $\\{x \\mid x \\ge 2\\}$이다.",
      "치역은 $\\{y \\mid y \\le -1\\}$이다.",
      "그래프는 점 $(1, 1)$을 지난다.",
      "그래프와 $x$축이 만나는 점의 좌표는 $(2, 0)$이다.",
      "그래프는 제$3$사분면을 지나지 않는다."
    ],
    "answer": "⑤",
    "solution": "$y = \\sqrt{-3(x - 2)} - 1$이므로 시작점은 $(2, -1)$이다.\n① 근호 안 $-3x + 6 \\ge 0$에서 정의역은 $\\{x \\mid x \\le 2\\}$이다. (거짓)\n② $\\sqrt{-3x+6} \\ge 0$이므로 치역은 $\\{y \\mid y \\ge -1\\}$이다. (거짓)\n③ $x = 1$일 때 $y = \\sqrt{3} - 1 \\ne 1$이다. (거짓)\n④ $y = 0$일 때 $\\sqrt{-3x+6} = 1 \\implies -3x + 6 = 1 \\implies x = \\dfrac{5}{3}$이므로 $x$절편은 $\\left(\\dfrac{5}{3}, 0\\right)$이다. (거짓)\n⑤ $x = 0$일 때 $y = \\sqrt{6} - 1 > 0$이고, $x \\le 0$에서는 항상 $y \\ge \\sqrt{6} - 1 > 0$이므로 제$3$사분면($x < 0, y < 0$)을 지나지 않는다. (참)",
    "questionPlan": {
      "reason": "무리함수 $y=\\sqrt{-3x+6}-1$의 정의역, 치역, 절편 및 지나는 사분면을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정의역 $x\\le 2$, 치역 $y\\ge -1$, $y$절편 $\\sqrt{6}-1>0$을 확인해 제$3$사분면을 지나지 않음을 고른다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 $x$계수 $-3$이 포함된 무리함수의 정의역 부등호 방향과 $y$절편 부호로 사분면을 판별하게 하였다.",
    "primaryMethod": "시작점 $(2, -1)$과 방향을 구한 뒤 각 선택지의 정의역·치역·함숫값·사분면을 확인한다.",
    "decisiveStep": "$x = 0$일 때 $y = \\sqrt{6} - 1 > 0$이므로 $x < 0$에서 항상 $y > 0$임을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_RANGE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-118",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.1,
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
    "category": "이웃하지 않는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "이웃"
    ],
    "content": "서로 다른 $7$개의 사진 작품 중 인물 사진 $3$개와 풍경 사진 $4$개를 일렬로 전시할 때, 인물 사진끼리 서로 이웃하지 않게 나열하는 모든 경우의 수는? [4.1점]",
    "choices": [
      "$720$",
      "$1440$",
      "$2160$",
      "$2880$",
      "$4320$"
    ],
    "answer": "②",
    "solution": "먼저 풍경 사진 $4$개를 일렬로 나열하는 경우의 수는 $4! = 24$이다.\n풍경 사진 사이와 양 끝의 총 $5$개의 빈 자리 중 $3$곳을 택하여 인물 사진 $3$개를 나열하는 경우의 수는 ${}_{5}\\mathrm{P}_{3} = 5 \\times 4 \\times 3 = 60$이다.\n따라서 구하는 경우의 수는 $24 \\times 60 = 1440$이다.",
    "questionPlan": {
      "reason": "풍경 사진 $4$개를 먼저 나열하고 사이 빈 자리에 인물 사진 $3$개를 끼워 넣는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$4! \\times {}_5\\mathrm{P}_3 = 24 \\times 60 = 1440$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃하지 않는 대상을 $2$개에서 $3$개로 확장하여 여사건이 아닌 빈 자리 끼워 넣기(${}_5\\mathrm{P}_3$)를 쓰게 하였다.",
    "primaryMethod": "제한 없는 풍경 사진 $4$개를 먼저 배열한 뒤 사이 및 양 끝 $5$자리에 인물 사진 $3$개를 배치한다.",
    "decisiveStep": "빈 자리 $5$곳 중 $3$곳에 순서대로 배열하는 ${}_5\\mathrm{P}_3 = 60$을 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
    "category": "교대 순열과 이웃 조건",
    "tags": [
      "수학(하)",
      "순열",
      "이웃"
    ],
    "content": "남학생 $3$명과 여학생 $3$명이 일렬로 줄을 설 때, 남학생과 여학생이 교대로 서면서 특정한 남학생 $A$와 특정한 여학생 $B$가 서로 이웃하도록 서는 모든 경우의 수는? [4.2점]",
    "choices": [
      "$40$",
      "$48$",
      "$56$",
      "$64$",
      "$72$"
    ],
    "answer": "①",
    "solution": "$6$개의 자리를 왼쪽부터 $1, 2, 3, 4, 5, 6$번이라 하자.\n남학생과 여학생이 교대로 서는 배치 틀은 (남-여-남-여-남-여) 또는 (여-남-여-남-여-남)의 $2$가지이다.\n각 배치 틀에서 인접한 두 자리 쌍은 $(1, 2), (2, 3), (3, 4), (4, 5), (5, 6)$의 $5$개이다.\n이 중 하나의 인접 쌍에 $A$와 $B$를 배치하면 성별에 따라 $A$와 $B$의 자리는 자동으로 $1$가지로 결정된다.\n나머지 남학생 $2$명을 남은 남학생 자리 $2$곳에 세우는 방법은 $2! = 2$가지, 나머지 여학생 $2$명을 남은 여학생 자리 $2$곳에 세우는 방법은 $2! = 2$가지이다.\n따라서 구하는 경우의 수는 $2 \\times 5 \\times 2 \\times 2 = 40$이다.",
    "questionPlan": {
      "reason": "남녀 $3$명씩 교대로 세우면서 특정 남녀 $A, B$가 이웃할 조건을 함께 만족하는 순열 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교대 틀 $2$가지, 인접 쌍 $5$가지, 나머지 배치 $2!\\times 2!$를 곱해 $40$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 교대 순열에 $A, B$ 이웃 조건을 결합해 인접한 두 자리 선택 시 순서가 성별에 의해 고정됨을 파악하게 하였다.",
    "primaryMethod": "교대 배치 틀 $2$가지별로 $A, B$가 들어갈 인접 자리 쌍 $5$개를 고르고 남은 학생들을 배열한다.",
    "decisiveStep": "인접한 두 자리 $(k, k+1)$을 정하면 교대 조건 때문에 $A$와 $B$의 순서가 $1$가지로 고정됨을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALTERNATING_ADJ"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "category": "전개식에서 서로 다른 항의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "여사건"
    ],
    "content": "다음 식을 전개하였을 때, 서로 다른 모든 항의 개수는? [4.2점]<br>$$(a+b+c)(a+b+d)(x+y+z)$$",
    "choices": [
      "$21$",
      "$24$",
      "$27$",
      "$30$",
      "$36$"
    ],
    "answer": "②",
    "solution": "먼저 $(a+b+c)(a+b+d)$를 전개하면\n$(a+b)^2 + (a+b)(c+d) + cd = a^2 + 2ab + b^2 + ac + ad + bc + bd + cd$\n이므로 서로 다른 항은 $a^2, ab, b^2, ac, ad, bc, bd, cd$의 $8$개이다.\n($3 \\times 3 = 9$개 중 $ab$와 $ba$가 동류항으로 $1$번 겹친다.)\n이 $8$개의 항에 $(x+y+z)$의 각 항 $x, y, z$를 곱하면 겹치는 문자가 없으므로 모두 서로 다른 항이 된다.\n따라서 구하는 서로 다른 항의 개수는 $8 \\times 3 = 24$이다.",
    "questionPlan": {
      "reason": "공통 문자 $a, b$가 들어 있는 두 다항식 곱에서 동류항 중복을 제거한 뒤 항의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(a+b+c)(a+b+d)$의 서로 다른 항 $8$개에 $3$을 곱해 $24$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $m \\times n \\times k$ 곱셈이 아니라 앞의 두 인수에 공통 문자 $a, b$를 넣어 동류항 $ab$의 중복을 걸러내게 하였다.",
    "primaryMethod": "공통 문자를 포함한 $(a+b+c)(a+b+d)$를 먼저 전개해 동류항을 합친 뒤 $(x+y+z)$의 항 수 $3$을 곱한다.",
    "decisiveStep": "$3 \\times 3 = 9$개가 아니라 $ab=ba$ 중복을 빼 $8$개의 서로 다른 항을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LIKE_TERMS"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "필요조건·충분조건의 판별",
    "tags": [
      "수학(하)",
      "필요조건",
      "충분조건",
      "대우"
    ],
    "content": "실수 $x, y$에 대하여 세 조건 $p, q, r$이<br>$p: |x| + |y| = 0$, $q: x^2 - y^2 = 0$, $r: (x - y)^2 = 0$<br>일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.3점]<br><div class=\"note-box\">&lt;보기&gt;<br>ㄱ. $p$는 $r$이기 위한 충분조건이다.<br>ㄴ. $q$는 $r$이기 위한 필요조건이다.<br>ㄷ. $q$는 $p$이기 위한 필요충분조건이다.<br>ㄹ. $\\sim q$는 $\\sim p$이기 위한 충분조건이다.</div>",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "실수 $x, y$에 대하여 세 조건의 진리집합을 구하면\n$p \\iff x = 0$이고 $y = 0$,\n$q \\iff x = y$ 또는 $x = -y$,\n$r \\iff x = y$이다.\n따라서 진리집합 $P, Q, R$ 사이에 $P \\subsetneq R \\subsetneq Q$가 성립한다.\nㄱ. $P \\subset R$이므로 $p \\to r$이 참, 즉 $p$는 $r$이기 위한 충분조건이다. (참)\nㄴ. $R \\subset Q$이므로 $r \\to q$가 참, 즉 $q$는 $r$이기 위한 필요조건이다. (참)\nㄷ. $x = 1, y = -1$이면 $q$는 참이지만 $p$는 거짓이므로 $q \\to p$는 거짓이다. (거짓)\nㄹ. $P \\subset Q$이므로 $p \\to q$가 참이고, 그 대우인 $\\sim q \\to \\sim p$도 참이므로 $\\sim q$는 $\\sim p$이기 위한 충분조건이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "reason": "세 조건 $p, q, r$의 진리집합 포함 관계 $P \\subset R \\subset Q$와 대우 명제로 필요·충분조건을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P\\subsetneq R\\subsetneq Q$를 구해 ㄱ, ㄴ과 대우 ㄹ이 참임을 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 조건에서의 절댓값·제곱 방정식을 해집합으로 바꾼 뒤 부정 조건 $\\sim q \\to \\sim p$까지 대우로 판정하게 하였다.",
    "primaryMethod": "각 조건의 진리집합을 구해 $P \\subset R \\subset Q$를 세우고, 부정 조건의 명제는 대우로 변환해 판별한다.",
    "decisiveStep": "$P \\subset Q$로부터 대우 명제 $\\sim q \\to \\sim p$의 참을 바로 판정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBERS"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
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
    "category": "유리함수의 평행이동과 점근선",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "평행이동"
    ],
    "content": "유리함수 $f(x) = \\dfrac{ax + b}{x - 2}$의 그래프가 점 $(4, 7)$을 지나고, 이 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $2$만큼 평행이동한 곡선을 $y = g(x)$라 하자. 곡선 $y = g(x)$의 두 점근선의 교점이 직선 $y = 2x + 7$ 위에 있을 때, $f(3)$의 값은? (단, $a, b$는 상수이다.) [4.3점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = f(x) = \\dfrac{ax + b}{x - 2}$의 두 점근선은 $x = 2$, $y = a$이므로 점근선의 교점은 $(2, a)$이다.\n이를 $x$축 방향으로 $-3$만큼, $y$축 방향으로 $2$만큼 평행이동한 $y = g(x)$의 점근선의 교점은 $(-1, a + 2)$이다.\n이 점이 직선 $y = 2x + 7$ 위에 있으므로\n$a + 2 = 2(-1) + 7 = 5 \\implies a = 3$이다.\n또한 $y = f(x)$의 그래프가 점 $(4, 7)$을 지나므로\n$f(4) = \\dfrac{12 + b}{4 - 2} = 7 \\implies 12 + b = 14 \\implies b = 2$이다.\n따라서 $f(x) = \\dfrac{3x + 2}{x - 2}$이므로 $f(3) = \\dfrac{9 + 2}{3 - 2} = 11$이다.",
    "questionPlan": {
      "reason": "평행이동된 유리함수의 점근선 교점 조건으로 $a$를, 지나는 점으로 $b$를 구한 뒤 $f(3)$을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이동된 교점 $(-1, a+2)$를 직선에 대입해 $a=3$을 얻고, $f(4)=7$로 $b=2$를 구해 $f(3)=11$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점의 평행이동과 직선 위 조건으로 $a$를 먼저 정한 뒤 지나는 점으로 $b$와 함숫값 $f(3)$까지 연결하게 하였다.",
    "primaryMethod": "원래 점근선의 교점 $(2, a)$를 평행이동해 직선 식에 대입하고, 지나는 점을 대입해 $b$를 구한다.",
    "decisiveStep": "평행이동한 점근선 교점 $(-1, a+2)$가 직선 $y=2x+7$ 위임을 이용해 $a=3$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-110",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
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
    "category": "무리함수 그래프와 유리함수의 최대·최소",
    "tags": [
      "수학(하)",
      "무리함수",
      "유리함수"
    ],
    "content": "함수 $y = a\\sqrt{b - x} + c$의 그래프가 그림과 같을 때, $1 \\le x \\le 4$에서 함수 $y = \\dfrac{ax + c}{x + b}$의 최댓값 $M$과 최솟값 $m$의 곱 $Mm$의 값은? (단, $a, b, c$는 상수이다.) [4.4점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 200\" width=\"240\" height=\"200\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"15\" y1=\"125\" x2=\"225\" y2=\"125\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"120\" y1=\"12\" x2=\"120\" y2=\"188\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"220\" y=\"119\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"126\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"108\" y=\"138\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"76\" y1=\"125\" x2=\"76\" y2=\"65\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"120\" y1=\"65\" x2=\"76\" y2=\"65\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"164\" y1=\"125\" x2=\"164\" y2=\"145\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"120\" y1=\"145\" x2=\"164\" y2=\"145\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"76\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" fill=\"#222\">-2</text><text x=\"130\" y=\"69\" font-size=\"11\" fill=\"#222\">3</text><text x=\"164\" y=\"120\" text-anchor=\"middle\" font-size=\"11\" fill=\"#222\">2</text><text x=\"106\" y=\"149\" font-size=\"11\" fill=\"#222\">-1</text><polyline points=\"164.0,145.0 161.5,131.6 159.1,126.0 156.6,121.8 154.1,118.2 151.7,115.0 149.2,112.2 146.7,109.5 144.2,107.1 141.8,104.8 139.3,102.6 136.8,100.6 134.4,98.6 131.9,96.7 129.4,94.9 127.0,93.1 124.5,91.4 122.0,89.7 119.6,88.1 117.1,86.6 114.6,85.1 112.1,83.6 109.7,82.1 107.2,80.7 104.7,79.3 102.3,78.0 99.8,76.7 97.3,75.4 94.9,74.1 92.4,72.8 89.9,71.6 87.4,70.4 85.0,69.2 82.5,68.0 80.0,66.9 77.6,65.7 75.1,64.6 72.6,63.5 70.2,62.4 67.7,61.3 65.2,60.2 62.8,59.2 60.3,58.2 57.8,57.1 55.3,56.1 52.9,55.1 50.4,54.1 47.9,53.1 45.5,52.2 43.0,51.2\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\"/><circle cx=\"164\" cy=\"145\" r=\"3.2\" fill=\"#1a5fb4\"/><circle cx=\"76\" cy=\"65\" r=\"3.2\" fill=\"#1a5fb4\"/></svg>",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{2}{9}$",
      "$\\dfrac{5}{18}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{7}{18}$"
    ],
    "answer": "⑤",
    "solution": "그림에서 무리함수의 시작점이 $(2, -1)$이므로 $b = 2$, $c = -1$이다.\n즉 $y = a\\sqrt{2 - x} - 1$이고, 그래프가 점 $(-2, 3)$을 지나므로\n$3 = a\\sqrt{2 - (-2)} - 1 = 2a - 1 \\implies 2a = 4 \\implies a = 2$이다.\n따라서 구하는 유리함수는 $y = \\dfrac{2x - 1}{x + 2} = 2 - \\dfrac{5}{x + 2}$이다.\n구간 $1 \\le x \\le 4$에서 $x$가 증가할수록 $y$도 증가하므로\n$x = 1$일 때 최솟값 $m = \\dfrac{2 - 1}{1 + 2} = \\dfrac{1}{3}$,\n$x = 4$일 때 최댓값 $M = \\dfrac{8 - 1}{4 + 2} = \\dfrac{7}{6}$을 갖는다.\n그러므로 $Mm = \\dfrac{7}{6} \\times \\dfrac{1}{3} = \\dfrac{7}{18}$이다.",
    "questionPlan": {
      "reason": "무리함수 그래프에서 미정계수 $a, b, c$를 읽은 뒤 유리함수의 닫힌구간 최댓값과 최솟값의 곱을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(2, -1)$과 $(-2, 3)$으로 $a=2, b=2, c=-1$을 정하고 $y=(2x-1)/(x+2)$의 $m=1/3, M=7/6$의 곱 $7/18$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 시작점과 지나는 점으로 계수를 찾은 뒤 증가하는 유리함수의 최대·최소의 곱을 구하도록 연계하였다.",
    "primaryMethod": "무리함수 그래프의 시작점 $(2, -1)$과 지나는 점 $(-2, 3)$으로 $a, b, c$를 구해 유리함수 구간 끝값을 대입한다.",
    "decisiveStep": "유리함수 $y = 2 - \\dfrac{5}{x+2}$가 $1 \\le x \\le 4$에서 증가함을 확인하고 양 끝점에서 $m, M$을 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_IRR_TO_RAT"
    ],
    "conditionKeys": [
      "COND_INTERVAL_EXTREMA"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-118",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "내분점과 유리함수의 그래프 개형",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선"
    ],
    "content": "수직선 위의 두 점 $A(-1)$, $B(5)$를 잇는 선분 $AB$를 $t : 2$ ($t > 0$)로 내분하는 점 $P$의 좌표를 $f(t)$라 할 때, 함수 $y = f(t)$의 그래프의 개형으로 옳은 것은? (단, 점선은 그래프의 점근선이다.) [4.4점]",
    "choices": [
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 130 110\" width=\"130\" height=\"110\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"12\" y1=\"76\" x2=\"122\" y2=\"76\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"102\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"120\" y=\"72\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">t</text><text x=\"30\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"17\" y=\"86\" font-size=\"8\" fill=\"#222\">O</text><line x1=\"14\" y1=\"85\" x2=\"120\" y2=\"85\" stroke=\"#6b7280\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"13\" y=\"88\" font-size=\"8\" fill=\"#222\">-1</text><text x=\"13\" y=\"34\" font-size=\"8\" fill=\"#222\">5</text><polyline points=\"28.2,37.0 30.5,41.8 32.8,45.7 35.0,49.0 37.2,51.8 39.5,54.1 41.8,56.2 44.0,58.0 46.2,59.6 48.5,61.0 50.8,62.3 53.0,63.4 55.2,64.4 57.5,65.4 59.8,66.2 62.0,67.0 64.2,67.7 66.5,68.4 68.8,69.0 71.0,69.6 73.2,70.1 75.5,70.6 77.8,71.1 80.0,71.5 82.2,71.9 84.5,72.3 86.8,72.7 89.0,73.0 91.2,73.3 93.5,73.6 95.8,73.9 98.0,74.2 100.2,74.5 102.5,74.7 104.8,75.0 107.0,75.2 109.2,75.4 111.5,75.6 113.8,75.8\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/><circle cx=\"26\" cy=\"31\" r=\"2.5\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/></svg>",
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 130 110\" width=\"130\" height=\"110\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"12\" y1=\"76\" x2=\"122\" y2=\"76\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"102\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"120\" y=\"72\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">t</text><text x=\"30\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"17\" y=\"86\" font-size=\"8\" fill=\"#222\">O</text><line x1=\"14\" y1=\"49\" x2=\"120\" y2=\"49\" stroke=\"#6b7280\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"13\" y=\"52\" font-size=\"8\" fill=\"#222\">3</text><text x=\"13\" y=\"88\" font-size=\"8\" fill=\"#222\">-1</text><polyline points=\"28.2,81.0 30.5,77.8 32.8,75.2 35.0,73.0 37.2,71.2 39.5,69.6 41.8,68.2 44.0,67.0 46.2,65.9 48.5,65.0 50.8,64.2 53.0,63.4 55.2,62.7 57.5,62.1 59.8,61.5 62.0,61.0 64.2,60.5 66.5,60.1 68.8,59.7 71.0,59.3 73.2,58.9 75.5,58.6 77.8,58.3 80.0,58.0 82.2,57.7 84.5,57.5 86.8,57.2 89.0,57.0 91.2,56.8 93.5,56.6 95.8,56.4 98.0,56.2 100.2,56.0 102.5,55.9 104.8,55.7 107.0,55.5 109.2,55.4 111.5,55.3 113.8,55.1\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/><circle cx=\"26\" cy=\"85\" r=\"2.5\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/></svg>",
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 130 110\" width=\"130\" height=\"110\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"12\" y1=\"76\" x2=\"122\" y2=\"76\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"102\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"120\" y=\"72\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">t</text><text x=\"30\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"17\" y=\"86\" font-size=\"8\" fill=\"#222\">O</text><line x1=\"14\" y1=\"121\" x2=\"120\" y2=\"121\" stroke=\"#6b7280\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"13\" y=\"124\" font-size=\"8\" fill=\"#222\">-5</text><text x=\"13\" y=\"88\" font-size=\"8\" fill=\"#222\">-1</text><polyline points=\"28.2,89.0 30.5,92.2 32.8,94.8 35.0,97.0 37.2,98.8 39.5,100.4 41.8,101.8 44.0,103.0 46.2,104.1\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/><circle cx=\"26\" cy=\"85\" r=\"2.5\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/></svg>",
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 130 110\" width=\"130\" height=\"110\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"12\" y1=\"76\" x2=\"122\" y2=\"76\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"102\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"120\" y=\"72\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">t</text><text x=\"30\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"17\" y=\"86\" font-size=\"8\" fill=\"#222\">O</text><line x1=\"14\" y1=\"31\" x2=\"120\" y2=\"31\" stroke=\"#6b7280\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"13\" y=\"34\" font-size=\"8\" fill=\"#222\">5</text><text x=\"13\" y=\"88\" font-size=\"8\" fill=\"#222\">-1</text><polyline points=\"28.2,79.0 30.5,74.2 32.8,70.3 35.0,67.0 37.2,64.2 39.5,61.9 41.8,59.8 44.0,58.0 46.2,56.4 48.5,55.0 50.8,53.7 53.0,52.6 55.2,51.6 57.5,50.6 59.8,49.8 62.0,49.0 64.2,48.3 66.5,47.6 68.8,47.0 71.0,46.4 73.2,45.9 75.5,45.4 77.8,44.9 80.0,44.5 82.2,44.1 84.5,43.7 86.8,43.3 89.0,43.0 91.2,42.7 93.5,42.4 95.8,42.1 98.0,41.8 100.2,41.5 102.5,41.3 104.8,41.0 107.0,40.8 109.2,40.6 111.5,40.4 113.8,40.2\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/><circle cx=\"26\" cy=\"85\" r=\"2.5\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/></svg>",
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 130 110\" width=\"130\" height=\"110\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"12\" y1=\"76\" x2=\"122\" y2=\"76\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"102\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"120\" y=\"72\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">t</text><text x=\"30\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"17\" y=\"86\" font-size=\"8\" fill=\"#222\">O</text><line x1=\"14\" y1=\"31\" x2=\"120\" y2=\"31\" stroke=\"#6b7280\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"13\" y=\"34\" font-size=\"8\" fill=\"#222\">5</text><text x=\"13\" y=\"70\" font-size=\"8\" fill=\"#222\">1</text><polyline points=\"28.2,63.0 30.5,59.8 32.8,57.2 35.0,55.0 37.2,53.2 39.5,51.6 41.8,50.2 44.0,49.0 46.2,47.9 48.5,47.0 50.8,46.2 53.0,45.4 55.2,44.7 57.5,44.1 59.8,43.5 62.0,43.0 64.2,42.5 66.5,42.1 68.8,41.7 71.0,41.3 73.2,40.9 75.5,40.6 77.8,40.3 80.0,40.0 82.2,39.7 84.5,39.5 86.8,39.2 89.0,39.0 91.2,38.8 93.5,38.6 95.8,38.4 98.0,38.2 100.2,38.0 102.5,37.9 104.8,37.7 107.0,37.5 109.2,37.4 111.5,37.3 113.8,37.1\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/><circle cx=\"26\" cy=\"67\" r=\"2.5\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/></svg>"
    ],
    "answer": "④",
    "solution": "선분 $AB$를 $t : 2$ ($t > 0$)로 내분하는 점 $P$의 좌표 $f(t)$는\n$f(t) = \\dfrac{5t + 2(-1)}{t + 2} = \\dfrac{5t - 2}{t + 2} = 5 - \\dfrac{12}{t + 2}$이다.\n정의역이 $t > 0$이므로 그래프는 점근선이 $y = 5$이고, $t \\to 0^+$일 때 $f(t) \\to -1$이며 $t$가 증가할수록 $-1$에서 $5$에 한없이 가까워지며 증가하는 곡선이다.\n따라서 옳은 그래프는 ④이다.",
    "questionPlan": {
      "reason": "수직선 위 선분 $AB$의 $t:2$ 내분점 좌표를 $t$에 대한 유리함수로 나타내고 $t > 0$에서의 그래프 개형을 고르는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(t)=5 - \\frac{12}{t+2}$ ($t>0$)의 시작값 $-1$과 점근선 $y=5$, 증가 개형을 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분 비율을 $t:2$로 바꾸어 $t > 0$에서 $-1$에서 출발해 점근선 $y=5$로 증가하는 개형을 구별하게 하였다.",
    "primaryMethod": "내분점 공식으로 $f(t)$를 유리함수 표준형으로 고친 뒤 $t > 0$에서의 출발값과 점근선, 증감을 확인한다.",
    "decisiveStep": "$f(t) = 5 - \\dfrac{12}{t+2}$에서 $t=0$일 때 값 $-1$, 점근선 $y=5$, 증가 방향을 함께 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_LINE_DIV_RATIONAL"
    ],
    "conditionKeys": [
      "COND_POSITIVE_T"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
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
    "category": "유리함수의 그래프와 사분면",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "절편"
    ],
    "content": "유리함수 $y = \\dfrac{-2x + k + 1}{x + 3}$의 그래프가 제$1$사분면을 지나지 않도록 하는 실수 $k$의 최댓값은? [4.4점]",
    "choices": [
      "$-7$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$y = \\dfrac{-2(x + 3) + k + 7}{x + 3} = \\dfrac{k + 7}{x + 3} - 2$이다.\n두 점근선은 $x = -3$, $y = -2$이다.\n(1) $k + 7 \\le 0$ ($k \\le -7$)일 때: $x > -3$인 범위에서 항상 $y \\le -2 < 0$이므로 제$1$사분면($x > 0, y > 0$)을 지나지 않는다.\n(2) $k + 7 > 0$ ($k > -7$)일 때: $x > -3$인 구간에서 그래프는 감소하므로 제$1$사분면을 지나지 않으려면 $x = 0$일 때의 함숫값($y$절편)이 $0$ 이하이어야 한다.\n즉 $\\dfrac{k + 1}{3} \\le 0 \\implies k \\le -1$이다.\n(1), (2)에 의하여 제$1$사분면을 지나지 않도록 하는 실수 $k$의 범위는 $k \\le -1$이므로 최댓값은 $-1$이다.",
    "questionPlan": {
      "reason": "유리함수가 제$1$사분면을 지나지 않도록 하는 $y$절편과 분자 상수 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k+7 \\le 0$과 $k+7 > 0$에서 $y$절편 $(k+1)/3 \\le 0$을 결합해 $k \\le -1$, 최댓값 $-1$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선을 제$3$사분면에 두고 제$1$사분면을 피할 조건으로 $k+7 \\le 0$ 경우와 $y$절편 $\\le 0$ 조건을 모두 따지게 하였다.",
    "primaryMethod": "표준형으로 변형해 분자 상수 $k+7$의 부호에 따라 $y$절편의 부호 조건을 세운다.",
    "decisiveStep": "$k+7 > 0$일 때 $x=0$에서의 $y$절편 $\\dfrac{k+1}{3} \\le 0$을 놓치지 않고 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AVOID_QUAD1"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-111",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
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
    "category": "조합과 순열의 응용",
    "tags": [
      "수학(하)",
      "조합",
      "순열"
    ],
    "content": "어느 학교에 밴드 동아리 $5$팀과 댄스 동아리 $4$팀이 있다. 이 중에서 밴드 동아리 $2$팀, 댄스 동아리 $3$팀을 뽑아 축제 무대에 세울 때, 첫 번째와 마지막 공연을 모두 댄스 동아리가 맡도록 공연 순서를 정하는 경우의 수는? [4.5점]",
    "choices": [
      "$1440$",
      "$1680$",
      "$2160$",
      "$2880$",
      "$4320$"
    ],
    "answer": "①",
    "solution": "(1) 밴드 동아리 $5$팀 중 $2$팀, 댄스 동아리 $4$팀 중 $3$팀을 뽑는 경우의 수는\n${}_{5}\\mathrm{C}_{2} \\times {}_{4}\\mathrm{C}_{3} = 10 \\times 4 = 40$이다.\n(2) 뽑힌 $5$팀 중 첫 번째와 다섯 번째(마지막) 공연 자리에 댄스 동아리 $3$팀 중 $2$팀을 배정하는 경우의 수는 ${}_{3}\\mathrm{P}_{2} = 6$이다.\n(3) 남은 가운데 $3$자리에 나머지 $3$팀을 나열하는 경우의 수는 $3! = 6$이다.\n따라서 구하는 모든 경우의 수는 $40 \\times 6 \\times 6 = 1440$이다.",
    "questionPlan": {
      "reason": "동아리 팀을 먼저 조합으로 뽑은 뒤 양 끝 특정 위치 제한을 적용해 순열로 배열하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_5\\mathrm{C}_2\\cdot {}_4\\mathrm{C}_3 \\times {}_3\\mathrm{P}_2 \\times 3! = 40\\times 6\\times 6 = 1440$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합 선택 후 양 끝(첫 번째·마지막)에 댄스 동아리를 먼저 고정하고 나머지를 배열하는 단계적 사고를 요구한다.",
    "primaryMethod": "먼저 팀을 조합으로 선발한 뒤 양 끝 자리에 댄스 동아리를 배치하고 나머지 $3$팀을 나열한다.",
    "decisiveStep": "양 끝 두 자리에 댄스 $3$팀 중 $2$팀을 배열하는 ${}_3\\mathrm{P}_2 = 6$을 먼저 처리하는 단계이다.",
    "crossConceptKeys": [
      "CC_COMB_TO_PERM"
    ],
    "conditionKeys": [
      "COND_BOTH_ENDS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "부등식을 만족시키는 순서쌍의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "부등식",
      "수형도"
    ],
    "content": "다음 조건을 만족시키는 자연수 $a, b, c$의 모든 순서쌍 $(a, b, c)$의 개수는? [4.5점]<br><div class=\"note-box\">(가) $a + b < c$<br>(나) $a + b + c \\le 10$</div>",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "①",
    "solution": "$a, b, c$는 모두 $1$ 이상의 자연수이므로 $s = a + b$라 두면 $s \\ge 2$이고, 각 $s$에 대하여 $a + b = s$인 자연수 쌍 $(a, b)$의 개수는 $s - 1$개이다.\n조건 (가), (나)에서 $s < c \\le 10 - s$이므로 $s + 1 \\le 10 - s \\implies 2s \\le 9$, 즉 $2 \\le s \\le 4$이다.\n(1) $s = 2$일 때: $(a, b)$는 $1$개, $3 \\le c \\le 8$이므로 $c$는 $6$개 $\\implies 1 \\times 6 = 6$개\n(2) $s = 3$일 때: $(a, b)$는 $2$개, $4 \\le c \\le 7$이므로 $c$는 $4$개 $\\implies 2 \\times 4 = 8$개\n(3) $s = 4$일 때: $(a, b)$는 $3$개, $5 \\le c \\le 6$이므로 $c$는 $2$개 $\\implies 3 \\times 2 = 6$개\n따라서 구하는 순서쌍의 개수는 $6 + 8 + 6 = 20$이다.",
    "questionPlan": {
      "reason": "자연수 $a, b, c$가 두 부등식 $a+b < c$와 $a+b+c \\le 10$을 만족하는 순서쌍 개수를 $s=a+b$로 치환해 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$s=a+b \\in \\{2, 3, 4\\}$별로 $(a,b)$ 개수 $(s-1)$과 $c$ 개수 $(10-2s)$를 곱해 $6+8+6=20$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음이 아닌 정수에서 자연수 조건으로 바꾸고 $s=a+b$ 치환으로 $2 \\le s \\le 4$의 상한을 깔끔하게 도출하게 하였다.",
    "primaryMethod": "$s = a + b$로 치환하여 $s < c \\le 10 - s$로부터 $s$의 범위를 구하고, 각 $s$별 $(a, b)$와 $c$의 개수를 곱해 더한다.",
    "decisiveStep": "$s + 1 \\le 10 - s$로부터 $s$가 $2, 3, 4$뿐임을 유도해 빠짐없이 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_INEQ"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.6,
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
    "category": "치역과 공역이 같은 함수의 개수",
    "tags": [
      "수학(하)",
      "치역",
      "여사건",
      "조합"
    ],
    "content": "두 집합 $X = \\{1, 2, 3, 4, 5\\}$, $Y = \\{a, b, c\\}$에 대하여 $f(1) = a$이고 치역과 공역이 일치하는 함수 $f: X \\to Y$의 개수는? [4.6점]",
    "choices": [
      "$36$",
      "$42$",
      "$48$",
      "$50$",
      "$60$"
    ],
    "answer": "④",
    "solution": "$f(1) = a$로 고정되어 있으므로 나머지 $4$개의 원소 $\\{2, 3, 4, 5\\}$의 함숫값이 $b$와 $c$를 모두 포함해야 치역과 공역 $Y=\\{a, b, c\\}$가 일치한다.\n(1) $\\{2, 3, 4, 5\\}$에서 $Y=\\{a, b, c\\}$로의 전체 함수의 개수는 $3^4 = 81$이다.\n(2) 이 중 $b$를 함숫값으로 갖지 않는 경우($\\{a, c\\}$로만 대응)는 $2^4 = 16$가지, $c$를 함숫값으로 갖지 않는 경우($\\{a, b\\}$로만 대응)는 $2^4 = 16$가지이다.\n(3) $b$와 $c$를 모두 갖지 않는 경우($a$로만 대응)는 $1^4 = 1$가지로 두 번 빠졌으므로 더한다.\n따라서 구하는 함수의 개수는 $81 - 16 - 16 + 1 = 50$이다.",
    "questionPlan": {
      "reason": "$f(1)=a$가 고정된 상태에서 치역과 공역이 같도록 하는 함수 개수를 여사건과 포함-배제로 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 $3^4=81$에서 $b$ 제외 $2^4$, $c$ 제외 $2^4$를 빼고 $a$만 가는 $1$을 더해 $50$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(1)=a$ 고정을 추가하여 $a$는 이미 치역에 포함되고 $b, c$만 반드시 포함되어야 함을 파악하게 하였다.",
    "primaryMethod": "$f(1)=a$를 제외한 $4$개 원소의 대응 전체 $3^4$에서 $b$ 또는 $c$가 빠진 경우를 포함-배제로 뺀다.",
    "decisiveStep": "$a$는 $f(1)=a$로 이미 확보되었으므로 $b$ 제외와 $c$ 제외만 빼고 $1$을 더하는 단계이다.",
    "crossConceptKeys": [
      "CC_FN_COUNT_INCL_EXCL"
    ],
    "conditionKeys": [
      "COND_SURJECTIVE_FIXED"
    ],
    "integrationPattern": "MULTI_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "도형과 이차함수의 최대·최소",
    "tags": [
      "수학(하)",
      "방정식",
      "산술평균",
      "기하평균"
    ],
    "content": "그림과 같이 $\\overline{AB} = 6$, $\\overline{AC} = 8$이고 $\\angle A = 90^\\circ$인 직각삼각형 $ABC$ 내부에 한 변 $FG$가 빗변 $BC$ 위에 있고 두 꼭짓점 $D, E$가 각각 변 $AB, AC$ 위에 있는 직사각형 $DEFG$가 내접해 있다. 이 직사각형의 넓이가 최대가 될 때, 직사각형 $DEFG$의 둘레의 길이는? [4.6점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 190\" width=\"260\" height=\"190\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"100.6,64.2 25.0,165.0 235.0,165.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><polygon points=\"62.8,114.6 167.8,114.6 167.8,165.0 62.8,165.0\" fill=\"#dbeafe\" fill-opacity=\"0.55\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><polyline points=\"94.6,72.2 102.6,78.2 108.6,70.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"100.6\" y=\"57.2\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">A</text><text x=\"15.0\" y=\"170.0\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">B</text><text x=\"240.0\" y=\"170.0\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">C</text><text x=\"50.8\" y=\"114.6\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">D</text><text x=\"172.8\" y=\"114.6\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">E</text><text x=\"167.8\" y=\"179.0\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">F</text><text x=\"62.8\" y=\"179.0\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">G</text></svg>",
    "choices": [
      "$\\dfrac{64}{5}$",
      "$\\dfrac{68}{5}$",
      "$14$",
      "$\\dfrac{74}{5}$",
      "$\\dfrac{78}{5}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $ABC$에서 피타고라스 정리에 의해 $\\overline{BC} = \\sqrt{6^2 + 8^2} = 10$이다.\n꼭짓점 $A$에서 빗변 $BC$에 내린 수선의 길이를 $h$라 하면 넓이 관계 $\\dfrac{1}{2} \\times 6 \\times 8 = \\dfrac{1}{2} \\times 10 \\times h$에서 $h = \\dfrac{24}{5}$이다.\n직사각형 $DEFG$에서 $\\overline{DE} = x$, $\\overline{DG} = y$라 하면 $\\triangle ADE \\sim \\triangle ABC$이므로\n$\\dfrac{x}{10} = \\dfrac{h - y}{h} \\implies \\dfrac{x}{10} + \\dfrac{y}{h} = 1$이다.\n산술평균과 기하평균의 관계에 의하여 $1 = \\dfrac{x}{10} + \\dfrac{y}{h} \\ge 2\\sqrt{\\dfrac{xy}{10h}}$이므로 넓이 $xy$는 두 항이 같을 때, 즉 $\\dfrac{x}{10} = \\dfrac{y}{h} = \\dfrac{1}{2}$일 때 최대이다.\n따라서 $x = 5$, $y = \\dfrac{h}{2} = \\dfrac{12}{5}$이다.\n그러므로 직사각형 $DEFG$의 둘레의 길이는 $2(x + y) = 2\\left(5 + \\dfrac{12}{5}\\right) = 2 \\times \\dfrac{37}{5} = \\dfrac{74}{5}$이다.",
    "questionPlan": {
      "reason": "직각삼각형에 내접하는 직사각형의 넓이가 최대가 될 때의 가로·세로를 구해 둘레의 길이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x/10 + y/h = 1$에서 $x=5, y=12/5$일 때 넓이 최대임을 보이고 둘레 $\\frac{74}{5}$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 최댓값 자체를 묻던 기존 형태에서 최대가 될 때의 변의 길이와 둘레를 묻는 방향으로 목표를 전환하였다.",
    "primaryMethod": "닮음으로 $\\dfrac{x}{10} + \\dfrac{y}{h} = 1$을 세우고 산술·기하평균 등호 조건으로 최대일 때의 $x, y$를 구한다.",
    "decisiveStep": "$\\dfrac{x}{10} = \\dfrac{y}{h} = \\dfrac{1}{2}$일 때 넓이가 최대임을 이용해 $x=5, y=\\dfrac{12}{5}$를 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_SIMILARITY_AMGM"
    ],
    "conditionKeys": [
      "COND_INSCRIBED_RECT"
    ],
    "integrationPattern": "MULTI_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수와 직선의 교점 개수",
    "tags": [
      "수학(하)",
      "무리함수",
      "판별식",
      "부등식"
    ],
    "content": "[서술형 1] 두 집합 $A = \\{(x, y) \\mid y = \\sqrt{3x + 6}\\}$, $B = \\left\\{(x, y) \\mid y = \\dfrac{1}{2}x + k\\right\\}$에 대하여 다음을 만족시키는 실수 $k$의 값 또는 범위를 구하는 과정을 서술하시오. [5점]<br>(1) $n(A \\cap B) = 2$<br>(2) $n(A \\cap B) = 1$<br>(3) $n(A \\cap B) = 0$",
    "choices": [],
    "answer": "(1) $1 \\le k < \\dfrac{5}{2}$ &nbsp; (2) $k < 1$ 또는 $k = \\dfrac{5}{2}$ &nbsp; (3) $k > \\dfrac{5}{2}$",
    "solution": "무리함수 $y = \\sqrt{3(x + 2)}$의 그래프는 시작점이 $(-2, 0)$이고 오른쪽 위로 증가하는 곡선이다.\n직선 $y = \\dfrac{1}{2}x + k$는 기울기가 $\\dfrac{1}{2}$이고 $y$절편이 $k$이다.\n(i) 직선이 시작점 $(-2, 0)$을 지날 때: $0 = \\dfrac{1}{2}(-2) + k \\implies k = 1$.\n(ii) 곡선과 직선이 접할 때: $\\sqrt{3x + 6} = \\dfrac{1}{2}x + k$ ($x \\ge -2$, $\\dfrac{1}{2}x + k \\ge 0$)의 양변을 제곱하여 정리하면\n$3x + 6 = \\dfrac{1}{4}x^2 + kx + k^2 \\implies x^2 + (4k - 12)x + 4k^2 - 24 = 0$이다.\n판별식 $\\dfrac{D}{4} = (2k - 6)^2 - (4k^2 - 24) = -24k + 60 = 0$에서 $k = \\dfrac{5}{2}$이다.\n(이때 접점의 $x$좌표는 $x = 6 - 2k = 1 \\ge -2$이므로 실제로 접한다.)\n따라서 두 그래프의 위치 관계에 의하여:\n(1) $n(A \\cap B) = 2$: $1 \\le k < \\dfrac{5}{2}$\n(2) $n(A \\cap B) = 1$: $k < 1$ 또는 $k = \\dfrac{5}{2}$\n(3) $n(A \\cap B) = 0$: $k > \\dfrac{5}{2}$이다.",
    "questionPlan": {
      "reason": "오른쪽 위로 증가하는 무리함수 $y=\\sqrt{3x+6}$과 기울기 $\\frac{1}{2}$인 직선의 교점 개수별 $k$ 범위를 서술하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 $(-2,0)$ 지남($k=1$)과 접함($k=5/2$)을 구해 교점 $2, 1, 0$개 구간을 나눈다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 방향을 왼쪽 위에서 오른쪽 위로 바꾸고 직선 기울기를 양수 $\\frac{1}{2}$로 전환하여 경계 판정을 새롭게 수행하게 하였다.",
    "primaryMethod": "시작점 $(-2, 0)$을 지나는 $k$와 접하는 $k$를 판별식으로 구한 뒤 그래프 위아래 이동에 따라 교점 수를 분류한다.",
    "decisiveStep": "접할 때 $k=\\dfrac{5}{2}$에서 접점 $x=1 \\ge -2$임을 확인해 유효한 접선임을 밝히는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT_START"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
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
    "category": "구간별 유리함수와 삼각형 넓이의 최솟값",
    "tags": [
      "수학(하)",
      "유리함수",
      "산술평균",
      "기하평균"
    ],
    "content": "[서술형 2] 좌표평면 위에 함수 $f(x) = \\begin{cases} \\dfrac{18}{x} & (x > 0) \\\\ \\dfrac{2}{x} & (x < 0) \\end{cases}$의 그래프와 직선 $y = -2x$가 있다. 함수 $y = f(x)$의 그래프 위의 점 $P$ ($x$좌표 양수)를 지나고 $x$축에 수직인 직선이 직선 $y = -2x$와 만나는 점을 $Q$, 점 $Q$를 지나고 $y$축에 수직인 직선이 $y = f(x)$와 만나는 점을 $R$이라 할 때, $\\triangle PQR$의 넓이의 최솟값을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$16$",
    "solution": "점 $P$의 좌표를 $\\left(a, \\dfrac{18}{a}\\right)$ ($a > 0$)이라 하자.\n점 $Q$는 $x = a$와 직선 $y = -2x$의 교점이므로 $Q(a, -2a)$이다.\n점 $R$은 $y = -2a$ ($< 0$)와 $y = f(x)$의 교점이므로 $x < 0$ 구간에서 $\\dfrac{2}{x} = -2a \\implies x = -\\dfrac{1}{a}$, 즉 $R\\left(-\\dfrac{1}{a}, -2a\\right)$이다.\n이때 $\\angle PQR = 90^\\circ$이고\n$\\overline{PQ} = \\dfrac{18}{a} - (-2a) = \\dfrac{18}{a} + 2a$, $\\overline{QR} = a - \\left(-\\dfrac{1}{a}\\right) = a + \\dfrac{1}{a}$이다.\n따라서 $\\triangle PQR$의 넓이 $S$는\n$S = \\dfrac{1}{2}\\overline{PQ}\\cdot\\overline{QR} = \\dfrac{1}{2}\\left(\\dfrac{18}{a} + 2a\\right)\\left(a + \\dfrac{1}{a}\\right) = \\dfrac{1}{2}\\left(2a^2 + \\dfrac{18}{a^2} + 20\\right)$이다.\n$a > 0$이므로 산술평균과 기하평균의 관계에 의하여\n$2a^2 + \\dfrac{18}{a^2} \\ge 2\\sqrt{2a^2 \\cdot \\dfrac{18}{a^2}} = 2\\sqrt{36} = 12$ (등호는 $2a^2 = \\dfrac{18}{a^2}$, 즉 $a = \\sqrt{3}$일 때 성립)\n이므로 $S \\ge \\dfrac{1}{2}(12 + 20) = 16$이다.\n따라서 $\\triangle PQR$의 넓이의 최솟값은 $16$이다.",
    "questionPlan": {
      "reason": "두 반비례 곡선과 기울기 $-2$인 직선 $y=-2x$로 이루어진 직각삼각형 $PQR$의 넓이 최솟값을 산술·기하평균으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P(a, 18/a), Q(a, -2a), R(-1/a, -2a)$로부터 $S = \\frac{1}{2}(2a^2+18/a^2+20) \\ge 16$을 유도한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "보조 직선을 $y=-x$에서 $y=-2x$로 바꾸어 가로·세로 비대칭 좌표에서 전개 후 산술·기하평균을 적용하게 하였다.",
    "primaryMethod": "점 $P(a, 18/a)$로부터 $Q, R$의 좌표를 $a$로 나타낸 뒤 $\\triangle PQR$ 넓이를 전개해 산술·기하평균을 쓴다.",
    "decisiveStep": "전개된 식 $2a^2 + \\dfrac{18}{a^2} + 20$에 산술·기하평균을 적용해 최솟값 $16$을 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_AMGM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_A"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-113",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "반원 위 삼각형과 산술·기하평균",
    "tags": [
      "수학(하)",
      "산술평균",
      "기하평균",
      "방정식"
    ],
    "content": "[서술형 3] 그림과 같이 길이가 $4$인 선분 $AB$를 지름으로 하는 반원 위를 움직이는 점 $P$에 대하여 선분 $PA$와 선분 $PB$의 중점을 각각 $M, N$이라 할 때, $\\overline{AN} \\times \\overline{BM}$이 최대가 되도록 하는 삼각형 $PAB$의 넓이를 구하고 그 과정을 서술하시오. [8점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 165\" width=\"260\" height=\"165\" style=\"display:block;margin:10px auto;background:#fff;\"><path d=\"M 35.0 140.0 A 95 95 0 0 1 225.0 140.0 Z\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><polyline points=\"35.0,140.0 79.7,59.4 225.0,140.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"35.0\" y1=\"140.0\" x2=\"152.35\" y2=\"99.7\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><line x1=\"225.0\" y1=\"140.0\" x2=\"57.35\" y2=\"99.7\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><circle cx=\"57.35\" cy=\"99.7\" r=\"3\" fill=\"#1a5fb4\"/><circle cx=\"152.35\" cy=\"99.7\" r=\"3\" fill=\"#1a5fb4\"/><circle cx=\"79.7\" cy=\"59.4\" r=\"3\" fill=\"#222\"/><text x=\"23.0\" y=\"145.0\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">A</text><text x=\"230.0\" y=\"145.0\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">B</text><text x=\"75.7\" y=\"51.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#222\">P</text><text x=\"43.35\" y=\"97.7\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">M</text><text x=\"158.35\" y=\"95.7\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">N</text></svg>",
    "choices": [],
    "answer": "$4$",
    "solution": "선분 $AB$가 반원의 지름이므로 $\\angle APB = 90^\\circ$이다.\n$\\overline{PA} = x$, $\\overline{PB} = y$ ($x > 0, y > 0$)라 하면 피타고라스 정리에 의해 $x^2 + y^2 = 4^2 = 16$이다.\n$M, N$이 각각 $PA, PB$의 중점이므로 $\\overline{PM} = \\dfrac{x}{2}$, $\\overline{PN} = \\dfrac{y}{2}$이다.\n직각삼각형 $PAN$과 $PBM$에서\n$\\overline{AN}^2 = x^2 + \\left(\\dfrac{y}{2}\\right)^2 = x^2 + \\dfrac{y^2}{4}$, $\\overline{BM}^2 = \\left(\\dfrac{x}{2}\\right)^2 + y^2 = \\dfrac{x^2}{4} + y^2$이다.\n두 식을 변변 더하면\n$\\overline{AN}^2 + \\overline{BM}^2 = \\dfrac{5}{4}(x^2 + y^2) = \\dfrac{5}{4} \\times 16 = 20$이다.\n산술평균과 기하평균의 관계에 의하여\n$20 = \\overline{AN}^2 + \\overline{BM}^2 \\ge 2\\overline{AN}\\cdot\\overline{BM} \\implies \\overline{AN}\\times\\overline{BM} \\le 10$이며,\n등호는 $\\overline{AN}^2 = \\overline{BM}^2$일 때 성립한다.\n즉 $x^2 + \\dfrac{y^2}{4} = \\dfrac{x^2}{4} + y^2 \\implies \\dfrac{3}{4}x^2 = \\dfrac{3}{4}y^2 \\implies x = y$이다.\n$x^2 + y^2 = 16$과 $x = y > 0$에서 $x^2 = y^2 = 8$이므로\n이때 삼각형 $PAB$의 넓이는 $\\dfrac{1}{2}xy = \\dfrac{1}{2}x^2 = \\dfrac{1}{2} \\times 8 = 4$이다.",
    "questionPlan": {
      "reason": "반원 위 $\\triangle PAB$에서 두 중선 $\\overline{AN}, \\overline{BM}$의 곱이 최대가 되는 등호 조건으로 $\\triangle PAB$의 넓이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\overline{AN}^2+\\overline{BM}^2=20$에서 등호 조건 $x=y=2\\sqrt{2}$를 구해 $\\triangle PAB$ 넓이 $4$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순히 $\\overline{AN}\\times\\overline{BM}$의 최댓값을 묻던 것에서 최대가 될 때의 등호 조건을 해석해 $\\triangle PAB$의 넓이를 구하도록 발전시켰다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{AN}^2+\\overline{BM}^2$이 상수 $20$임을 보이고, 산술·기하평균의 등호 조건으로 $x=y$를 구해 넓이를 계산한다.",
    "decisiveStep": "등호 조건 $\\overline{AN}^2 = \\overline{BM}^2$으로부터 $x = y$를 유도해 $\\frac{1}{2}xy = 4$를 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_PYTHAGORAS_AMGM"
    ],
    "conditionKeys": [
      "COND_AMGM_EQUALITY"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  }
];
