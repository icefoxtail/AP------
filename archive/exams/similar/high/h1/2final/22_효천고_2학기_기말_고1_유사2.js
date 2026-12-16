window.examTitle = "22_효천고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2022 효천고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_효천고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/22_효천고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    3,
    5,
    4,
    2,
    5,
    2,
    1,
    5,
    4,
    2,
    3,
    4,
    1,
    1,
    2,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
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
      "역함수",
      "일차함수",
      "함숫값"
    ],
    "content": "일차함수 $f(x) = ax + b$가 모든 실수 $x$에 대하여 $f(x) = f^{-1}(x)$를 만족시키고 $f(2) = 5$일 때, $f(-3)$의 값은? (단, $a, b$는 상수이다.)",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "일차함수 $f(x) = ax + b$ ($a \\ne 0$)의 역함수는 $f^{-1}(x) = \\dfrac{1}{a}x - \\dfrac{b}{a}$이다.\n모든 실수 $x$에 대하여 $f(x) = f^{-1}(x)$이므로 $a = \\dfrac{1}{a}$에서 $a = 1$ 또는 $a = -1$이다.\n$a = 1$이면 $b = -b \\implies b = 0$이 되어 $f(x) = x$이므로 조건에 맞지 않는다.\n따라서 $a = -1$이고, $f(2) = 5$에서 $-2 + b = 5 \\implies b = 7$이다.\n그러므로 $f(x) = -x + 7$이므로 $f(-3) = 3 + 7 = 10$이다.",
    "questionPlan": {
      "reason": "자기 자신과 역함수가 같은 일차함수의 계수를 구해 함숫값을 계산하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "역함수 계수 비교로 a=-1을 확정한 뒤 f(2)=5 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등함수가 아닌 $f=f^{-1}$ 일차함수의 기울기 $a=-1$을 계수 비교로 도출해 함숫값을 구하는 문항이다.",
    "primaryMethod": "$f(x)=ax+b$와 $f^{-1}(x)=\\frac{1}{a}x-\\frac{b}{a}$를 비교해 $a=-1$을 얻고 $f(2)=5$로 $b$를 구한다.",
    "decisiveStep": "$f(x) \\ne x$ 조건에 의해 $a = 1$을 제외하고 $a = -1$을 선택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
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
      "함숫값"
    ],
    "content": "유리함수 $f(x)$의 역함수가 $f^{-1}(x) = \\dfrac{4x + 1}{3x - 2}$일 때, $f(3)$의 값은?",
    "choices": [
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$f(3) = k$라 하면 역함수의 정의에 의하여 $f^{-1}(k) = 3$이다.\n$\\dfrac{4k + 1}{3k - 2} = 3 \\implies 4k + 1 = 9k - 6 \\implies 5k = 7 \\implies k = \\dfrac{7}{5}$\n따라서 $f(3) = \\dfrac{7}{5}$이다.",
    "questionPlan": {
      "reason": "유리함수의 역함수 식이 주어졌을 때 원래 함수의 함숫값 f(3)을 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(3)=k를 f^{-1}(k)=3으로 바꾸어 일차방정식을 풀어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 식이 주어졌을 때 $f(3)=k \\iff f^{-1}(k)=3$의 관계로 원래 함숫값을 역산하는 기본 문항이다.",
    "primaryMethod": "$f(3)=k$를 $f^{-1}(k)=3$으로 바꾸어 유리방정식을 푼다.",
    "decisiveStep": "역함수를 직접 구하지 않고 $f^{-1}(k) = 3$을 바로 세워 계산을 단축하는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_DEFINITION_SWAP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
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
    "category": "전개식 항의 개수와 포함·배제",
    "tags": [
      "수학(하)",
      "다항식",
      "곱의법칙",
      "합의법칙"
    ],
    "content": "다항식 $(a + b)(p + q + r) + (a + b + c)(p + s)$를 전개하여 동류항을 정리하였을 때 서로 다른 항의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "앞의 다항식 $(a + b)(p + q + r)$을 전개하면 $2 \\times 3 = 6$개의 항이 나온다.\n뒤의 다항식 $(a + b + c)(p + s)$를 전개하면 $3 \\times 2 = 6$개의 항이 나온다.\n이때 두 전개식에서 공통으로 나타나는 동류항은 $ap$, $bp$의 $2$개이다.\n따라서 서로 다른 항의 개수는 $6 + 6 - 2 = 10$이다.",
    "questionPlan": {
      "reason": "공통 인수가 포함된 두 다항식 곱의 합에서 동류항을 제외한 항의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱의 법칙으로 각 항의 수를 구한 뒤 공통 동류항 2개를 제외해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 덧셈이 아니라 두 전개식에서 겹치는 동류항 $ap, bp$를 빼는 포함·배제 사고를 묻는 기본 문항이다.",
    "primaryMethod": "각 전개식의 항 개수 $6$과 $6$을 더한 뒤 공통 동류항 $ap, bp$의 $2$개를 뺀다.",
    "decisiveStep": "공통 문자 $a, b$와 $p$의 곱으로 생기는 동류항 $2$개를 중복에서 제외하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 대칭직선",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭",
      "점근선"
    ],
    "content": "유리함수 $y = \\dfrac{3x + 1}{x - 2}$의 그래프가 두 직선 $y = x + p$, $y = -x + q$에 대하여 모두 대칭일 때, 상수 $p, q$에 대하여 $p^2 + q^2$의 값은?",
    "choices": [
      "$13$",
      "$17$",
      "$20$",
      "$26$",
      "$29$"
    ],
    "answer": "④",
    "solution": "$y = \\dfrac{3(x - 2) + 7}{x - 2} = \\dfrac{7}{x - 2} + 3$이므로 두 점근선의 교점은 $(2, 3)$이다.\n유리함수의 대칭축은 $(2, 3)$을 지나고 기울기가 $\\pm 1$인 두 직선이므로\n- 기울기가 $1$인 직선: $y - 3 = x - 2 \\implies y = x + 1$이므로 $p = 1$\n- 기울기가 $-1$인 직선: $y - 3 = -(x - 2) \\implies y = -x + 5$이므로 $q = 5$\n따라서 $p^2 + q^2 = 1^2 + 5^2 = 26$이다.",
    "questionPlan": {
      "reason": "유리함수의 점근선 교점을 지나고 기울기가 ±1인 대칭직선의 절편 제곱합을 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형으로 대칭의 중심을 구하고 두 대칭직선 식을 세워 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 대칭직선 상수 $p, q$를 구해 $p^2+q^2$을 계산하는 기본 문항이다.",
    "primaryMethod": "표준형 $\\frac{7}{x-2}+3$에서 대칭점 $(2, 3)$을 찾고 기울기 $\\pm 1$ 직선을 세워 $p, q$를 구한다.",
    "decisiveStep": "기울기가 $+1$인 직선의 $y$절편 $p$와 $-1$인 직선의 $y$절편 $q$를 혼동하지 않고 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-110",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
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
    "category": "무리함수의 역함수 함숫값",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "방정식"
    ],
    "content": "함수 $f(x) = \\sqrt{2x - a} + 1$의 역함수 $y = f^{-1}(x)$의 그래프가 점 $(4, 5)$를 지날 때, 상수 $a$의 값은?",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "역함수 $y = f^{-1}(x)$의 그래프가 점 $(4, 5)$를 지나므로 원래 함수 $y = f(x)$의 그래프는 점 $(5, 4)$를 지난다.\n따라서 $f(5) = 4$이므로\n$\\sqrt{2(5) - a} + 1 = 4 \\implies \\sqrt{10 - a} = 3 \\implies 10 - a = 9 \\implies a = 1$이다.",
    "questionPlan": {
      "reason": "무리함수의 역함수가 지나는 점을 원래 함수 대입으로 바꾸어 미지수 a를 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f^{-1}(4)=5를 f(5)=4로 바꾸어 무리방정식을 풀어 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동과 $x$계수 $2$가 포함된 무리함수에서 역함수 지나는 점으로 상수 $a$를 역산하는 문항이다.",
    "primaryMethod": "$f^{-1}(4)=5$를 $f(5)=4$로 바꾸어 $\\sqrt{10-a}+1=4$를 푼다.",
    "decisiveStep": "역함수를 구하지 않고 $(4, 5)$를 $(5, 4)$로 대칭시켜 대입하는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_DEFINITION_SWAP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "category": "지불 방법과 지불 금액",
    "tags": [
      "수학(하)",
      "경우의 수",
      "곱의법칙",
      "지불"
    ],
    "content": "$500$원짜리 동전 $2$개, $100$원짜리 동전 $3$개, $50$원짜리 동전 $3$개가 있다. 이 동전의 일부 또는 전부를 사용하여 지불할 수 있는 방법의 수를 $A$, 지불할 수 있는 금액의 수를 $B$라 할 때, $A - B$의 값은? (단, 같은 금액의 동전은 구별하지 않으며 $0$원을 지불하는 것은 제외한다.)",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "(1) 지불 방법의 수 $A$:\n$500$원짜리는 $0, 1, 2$개($3$가지), $100$원짜리는 $0, 1, 2, 3$개($4$가지), $50$원짜리는 $0, 1, 2, 3$개($4$가지)를 낼 수 있고 모두 $0$개를 내는 $1$가지를 제외하므로\n$A = 3 \\times 4 \\times 4 - 1 = 48 - 1 = 47$\n(2) 지불 금액의 수 $B$:\n$50$원짜리 $3$개($150$원)는 $100$원짜리 $1$개를 초과하므로 $100$원짜리 $3$개를 $50$원짜리 $6$개로 바꾸어 생각하면 $50$원짜리 $9$개($0$원~$450$원의 $10$가지)가 된다. 한편 $100$원짜리와 $50$원짜리의 최대 합 $450$원은 $500$원보다 작으므로 $500$원짜리($0, 500, 1000$원의 $3$가지)와는 금액이 겹치지 않는다.\n따라서 $B = 3 \\times 10 - 1 = 30 - 1 = 29$이다.\n그러므로 $A - B = 47 - 29 = 18$이다.",
    "questionPlan": {
      "reason": "세 종류 동전의 지불 방법 수와 지불 금액 수의 차를 구하는 경우의 수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "50원 3개와 100원 3개의 환전 및 500원 비환전 판별로 A, B를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$50$원짜리는 $100$원짜리로 환전되지만 $100$원·$50$원 합($450$원)이 $500$원 미만이라 $500$원은 환전되지 않음을 구별하는 문항이다.",
    "primaryMethod": "각 동전 개수$+1$의 곱에서 $1$을 빼 $A$를 구하고, $100$원만 $50$원으로 환전해 $B$를 구한 뒤 차를 계산한다.",
    "decisiveStep": "$100\\times 3 + 50\\times 3 = 450 < 500$이므로 $500$원짜리는 환전하지 않음을 판정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_EXCLUDE"
    ],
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "H15-SB-08-COMBINATION_BASIC",
    "category": "조합의 성질 증명",
    "tags": [
      "수학(하)",
      "조합",
      "증명",
      "빈칸"
    ],
    "content": "$1 \\le r \\le n - 1$일 때, 다음 등식이 성립함을 보인 것이다. 빈칸 (가), (나)에 알맞은 것은?<br><br>$${}_{n-1}\\mathrm{C}_{r} + {}_{n-1}\\mathrm{C}_{r-1} = \\dfrac{(n - 1)!}{r!(n - r - 1)!} + \\dfrac{(n - 1)!}{(r - 1)!(n - r)!}$$<br>$$= \\dfrac{(n - 1)! \\times \\text{(가)} + (n - 1)! \\times \\text{(나)}}{r!(n - r)!} = \\dfrac{n!}{r!(n - r)!} = {}_{n}\\mathrm{C}_{r}$$",
    "choices": [
      "(가): $r$, (나): $n - r$",
      "(가): $n - r$, (나): $r$",
      "(가): $n - r - 1$, (나): $r - 1$",
      "(가): $n$, (나): $r$",
      "(가): $n - 1$, (나): $n - r$"
    ],
    "answer": "②",
    "solution": "첫째 항의 분모 $r!(n - r - 1)!$을 $r!(n - r)!$으로 통분하려면 분자·분모에 $(n - r)$을 곱해야 하므로 (가)는 $n - r$이다.\n둘째 항의 분모 $(r - 1)!(n - r)!$을 $r!(n - r)!$으로 통분하려면 분자·분모에 $r$을 곱해야 하므로 (나)는 $r$이다.\n그러면 분자는 $(n - 1)!\\{(n - r) + r\\} = n \\cdot (n - 1)! = n!$이 된다.",
    "questionPlan": {
      "reason": "파스칼 항등식의 팩토리얼 통분 과정에서 빈칸 두 개를 채우는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 분수 항을 공통분모 r!(n-r)!로 통분할 때 곱해지는 인수를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "파스칼 항등식 증명에서 두 분수식을 $r!(n-r)!$로 통분하기 위한 인수를 추론하는 기본 문항이다.",
    "primaryMethod": "분모 $r!(n-r-1)!$과 $(r-1)!(n-r)!$을 $r!(n-r)!$로 통분할 때 필요한 인수를 비교한다.",
    "decisiveStep": "$(n-r)! = (n-r)(n-r-1)!$과 $r! = r(r-1)!$을 이용해 통분 인수를 구분하는 단계이다.",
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "H15-SB-08-COMBINATION_BASIC",
    "category": "조합의 성질",
    "tags": [
      "수학(하)",
      "조합",
      "순열",
      "항등식"
    ],
    "content": "$1 \\le r < n$일 때, 다음 중 ${}_{n}\\mathrm{C}_{r}$과 항상 같은 것이 아닌 것은?",
    "choices": [
      "${}_{n-1}\\mathrm{C}_{r} + {}_{n-1}\\mathrm{C}_{r-1} + 1$",
      "${}_{n}\\mathrm{C}_{n-r}$",
      "$\\dfrac{{}_{n}\\mathrm{P}_{r}}{r!}$",
      "$\\dfrac{n}{r} \\cdot {}_{n-1}\\mathrm{C}_{r-1}$",
      "$\\dfrac{n!}{r!(n - r)!}$"
    ],
    "answer": "①",
    "solution": "① ${}_{n-1}\\mathrm{C}_{r} + {}_{n-1}\\mathrm{C}_{r-1} = {}_{n}\\mathrm{C}_{r}$이므로 $+ 1$이 붙으면 ${}_{n}\\mathrm{C}_{r}$과 같지 않다.\n② ${}_{n}\\mathrm{C}_{n-r} = \\dfrac{n!}{(n - r)!r!} = {}_{n}\\mathrm{C}_{r}$ (참)\n③ $\\dfrac{{}_{n}\\mathrm{P}_{r}}{r!} = {}_{n}\\mathrm{C}_{r}$ (참)\n④ $\\dfrac{n}{r} \\cdot {}_{n-1}\\mathrm{C}_{r-1} = \\dfrac{n}{r} \\cdot \\dfrac{(n - 1)!}{(r - 1)!(n - r)!} = \\dfrac{n!}{r!(n - r)!} = {}_{n}\\mathrm{C}_{r}$ (참)\n⑤ $\\dfrac{n!}{r!(n - r)!} = {}_{n}\\mathrm{C}_{r}$ (참)\n따라서 항상 같은 것이 아닌 것은 ①이다.",
    "questionPlan": {
      "reason": "조합의 기본 공식과 항등식 5개 중 거짓인 식을 가려내는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "파스칼 항등식과 조합 정의 식을 대조해 ①의 오류를 찾아 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합 ${}_n\\mathrm{C}_r$의 대칭성·순열 관계·파스칼 항등식을 한꺼번에 점검하는 기본 문항이다.",
    "primaryMethod": "조합의 팩토리얼 정의와 파스칼 항등식을 각 선지에 대조해 참·거짓을 판별한다.",
    "decisiveStep": "파스칼 항등식 ${}_{n-1}\\mathrm{C}_r + {}_{n-1}\\mathrm{C}_{r-1} = {}_n\\mathrm{C}_r$에 불필요한 $+1$이 붙은 ①을 가려내는 단계이다.",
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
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
    "category": "조합 방정식",
    "tags": [
      "수학(하)",
      "조합",
      "이차방정식",
      "자연수"
    ],
    "content": "등식 ${}_{2n}\\mathrm{C}_{2} - {}_{n+1}\\mathrm{C}_{2} = 45$를 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "${}_{2n}\\mathrm{C}_{2} = \\dfrac{2n(2n - 1)}{2} = 2n^2 - n$, ${}_{n+1}\\mathrm{C}_{2} = \\dfrac{(n + 1)n}{2}$이므로\n$(2n^2 - n) - \\dfrac{n^2 + n}{2} = 45$\n양변에 $2$를 곱하여 정리하면\n$4n^2 - 2n - n^2 - n = 90 \\implies 3n^2 - 3n - 90 = 0$\n$n^2 - n - 30 = 0 \\implies (n - 6)(n + 5) = 0$\n$n$은 자연수이므로 $n = 6$이다.",
    "questionPlan": {
      "reason": "조합 기호가 포함된 이차방정식을 전개해 자연수 n을 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조합을 n에 관한 이차식으로 바꾼 뒤 인수분해로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합 ${}_{2n}\\mathrm{C}_2$와 ${}_{n+1}\\mathrm{C}_2$의 차 방정식을 이차방정식으로 풀어 자연수 $n$을 구하는 문항이다.",
    "primaryMethod": "두 조합을 $n$의 이차식으로 전개한 뒤 이차방정식을 인수분해하여 자연수 해를 구한다.",
    "decisiveStep": "양변에 $2$를 곱해 분수를 없애고 $n^2 - n - 30 = 0$으로 약분하는 단계이다.",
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
    "category": "직사각형과 정사각형의 개수",
    "tags": [
      "수학(하)",
      "조합",
      "사각형",
      "경우의 수"
    ],
    "content": "그림과 같이 가로선 $5$개와 세로선 $6$개가 같은 간격을 이루며 수직으로 만난다. 이들로 이루어지는 정사각형이 아닌 직사각형의 개수는?<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 162\" width=\"220\" height=\"155\" style=\"display:block;margin:8px auto;\"><br>  <line x1=\"25\" y1=\"25\" x2=\"205\" y2=\"25\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"25\" y1=\"53\" x2=\"205\" y2=\"53\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"25\" y1=\"81\" x2=\"205\" y2=\"81\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"25\" y1=\"109\" x2=\"205\" y2=\"109\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"25\" y1=\"137\" x2=\"205\" y2=\"137\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"25\" y1=\"25\" x2=\"25\" y2=\"137\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"61\" y1=\"25\" x2=\"61\" y2=\"137\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"97\" y1=\"25\" x2=\"97\" y2=\"137\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"133\" y1=\"25\" x2=\"133\" y2=\"137\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"169\" y1=\"25\" x2=\"169\" y2=\"137\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"205\" y1=\"25\" x2=\"205\" y2=\"137\" stroke=\"#111\" stroke-width=\"1.3\"/><br></svg>",
    "choices": [
      "$80$",
      "$90$",
      "$100$",
      "$110$",
      "$120$"
    ],
    "answer": "④",
    "solution": "전체 직사각형의 개수는 가로선 $5$개 중 $2$개, 세로선 $6$개 중 $2$개를 택하는 경우의 수와 같으므로\n${}_{5}\\mathrm{C}_{2} \\times {}_{6}\\mathrm{C}_{2} = 10 \\times 15 = 150$\n한편 정사각형은 한 변의 길이에 따라 다음과 같이 세어 볼 수 있다.\n- $1 \\times 1$ 정사각형: $4 \\times 5 = 20$개\n- $2 \\times 2$ 정사각형: $3 \\times 4 = 12$개\n- $3 \\times 3$ 정사각형: $2 \\times 3 = 6$개\n- $4 \\times 4$ 정사각형: $1 \\times 2 = 2$개\n따라서 정사각형의 개수는 $20 + 12 + 6 + 2 = 40$개이다.\n그러므로 정사각형이 아닌 직사각형의 개수는 $150 - 40 = 110$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "가로선 5개와 세로선 6개가 이루는 4x5 격자를 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "전체 직사각형 수에서 크기별 정사각형 개수의 합을 빼서 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 전체를 조합으로 구하고 크기별 정사각형 개수를 빼는 여사건 문항이다.",
    "primaryMethod": "전체 직사각형 ${}_5\\mathrm{C}_2 \\times {}_6\\mathrm{C}_2$에서 $1\\times 1$~$4\\times 4$ 정사각형 개수를 뺀다.",
    "decisiveStep": "선 개수($5, 6$)와 한 칸 변의 개수($4, 5$)를 혼동하지 않고 정사각형을 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "일대일대응과 함수의 개수",
    "tags": [
      "수학(하)",
      "일대일대응",
      "역함수",
      "순열"
    ],
    "content": "집합 $A = \\{1, 2, 3, 4, 5, 6\\}$에 대하여 $A$에서 $A$로의 함수 $f$ 중 다음 조건을 모두 만족시키는 함수 $f$의 개수는?<br>(가) 함수 $f$의 역함수가 존재한다.<br>(나) 집합 $\\{1,2,3,4\\}$의 오직 한 원소 $n$에 대하여 $|f(n + 2) - f(n)| = 5$이다.",
    "choices": [
      "$4 \\times 4!$",
      "$8 \\times 4!$",
      "$4 \\times 5!$",
      "$8 \\times 5!$",
      "$6!$"
    ],
    "answer": "②",
    "solution": "조건 (가)에 의하여 $f$는 일대일대응이므로 치역의 두 원소의 차가 $5$가 되는 경우는 $\\{1, 6\\}$뿐이다. (따라서 $f(n)$과 $f(n+2)$가 $1$과 $6$이면 그러한 $n$은 자동으로 유일하다.)\n조건 (나)에서 $n + 2 \\in A$이어야 하므로 $n$이 될 수 있는 값은 $1, 2, 3, 4$의 $4$가지이다.\n각 $n$에 대하여 $(f(n), f(n + 2))$는 $(1, 6)$ 또는 $(6, 1)$의 $2$가지이고,\n나머지 $4$개의 원소를 나머지 $4$개의 함숫값 $\\{2, 3, 4, 5\\}$에 일대일대응시키는 방법의 수는 $4!$이다.\n따라서 구하는 함수 $f$의 개수는 $4 \\times 2 \\times 4! = 8 \\times 4!$이다.",
    "questionPlan": {
      "reason": "일대일대응 조건과 절댓값 차 조건을 만족시키는 함수의 개수를 순열로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차 5인 쌍 {1, 6}과 위치 n 선택 후 나머지 4! 대응으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 $|f(n+2)-f(n)|=5$로 확장해 $(1,6)$과 $(6,1)$ 두 순서를 모두 고려하게 한 문항이다.",
    "primaryMethod": "차이가 $5$인 유일한 쌍 $\\{1, 6\\}$을 $n \\in \\{1,2,3,4\\}$에 $(1,6), (6,1)$로 배치하고 나머지를 $4!$로 센다.",
    "decisiveStep": "절댓값 조건으로 인해 $(f(n), f(n+2))$가 $(1, 6)$뿐 아니라 $(6, 1)$도 가능함을 반영하는 단계이다.",
    "crossConceptKeys": [
      "CC_BIJECTION_PERMUTATION"
    ],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
    "category": "사전식 배열",
    "tags": [
      "수학(하)",
      "순열",
      "사전식 배열",
      "경우의 수"
    ],
    "content": "$\\text{planet}$의 $6$개의 문자를 모두 한 번씩 사용하여 사전식으로 배열할 때, $350$번째에 오는 문자열은?",
    "choices": [
      "$ltnpae$",
      "$ltnaep$",
      "$ltnape$",
      "$ltneap$",
      "$ltnpea$"
    ],
    "answer": "③",
    "solution": "$\\text{planet}$의 $6$개 문자를 알파벳 순서로 놓으면 $a, e, l, n, p, t$이다.\n- 첫 글자가 $a$ 또는 $e$인 문자열: 각각 $5! = 120$개씩 총 $240$개\n- $l$로 시작하고 둘째 글자가 $a, e, n, p$인 문자열: 각각 $4! = 24$개씩 총 $24 \\times 4 = 96$개 ($240 + 96 = 336$번째)\n- $lt$로 시작하고 셋째 글자가 $a$ 또는 $e$인 문자열: 각각 $3! = 6$개씩 총 $12$개 ($336 + 12 = 348$번째)\n따라서 $350$번째는 $ltn$으로 시작하는 문자열 중 $2$번째이다.\n$349$번째: $ltnaep$\n$350$번째: $ltnape$\n그러므로 $350$번째에 오는 문자열은 $ltnape$이다.",
    "questionPlan": {
      "reason": "6개 문자의 사전식 배열에서 350번째 문자열을 찾는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "5!, 4!, 3! 계승 묶음을 차례로 빼서 348번째까지 건너뛴 뒤 직접 나열해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6$개 문자 알파벳 순 정렬 후 $5!, 4!, 3!$ 묶음을 순차적으로 합산해 $350$번째를 역추적하는 문항이다.",
    "primaryMethod": "$5!, 4!, 3!$ 단위로 누적 개수를 더해 $348$번째까지 건너뛴 뒤 $ltn$의 $2$번째를 찾는다.",
    "decisiveStep": "$240 + 96 + 12 = 348$을 정확히 계산해 $ltn$으로 시작하는 $2$번째를 판정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "역함수와 교점의 개수",
    "tags": [
      "수학(하)",
      "역함수",
      "이차함수",
      "무리함수"
    ],
    "content": "두 함수 $f(x) = \\dfrac{1}{10}(x - 1)^2 + k$ ($x \\ge 1$), $g(x) = \\sqrt{10(x - k)} + 1$에 대하여 두 함수 $y = f(x)$, $y = g(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 모든 정수 $k$의 값의 합은?",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$6$",
      "$10$"
    ],
    "answer": "④",
    "solution": "두 함수 $f(x)$와 $g(x)$는 서로 역함수 관계이고, $x \\ge 1$에서 $f(x)$는 증가함수이다.\n따라서 $y = f(x)$와 $y = g(x)$의 교점은 $y = f(x)$와 직선 $y = x$의 교점과 같다.\n방정식 $\\dfrac{1}{10}(x - 1)^2 + k = x$ ($x \\ge 1$)을 정리하면\n$x^2 - 2x + 1 + 10k = 10x \\implies x^2 - 12x + 10k + 1 = 0$\n$h(x) = x^2 - 12x + 10k + 1$이라 할 때, $x \\ge 1$에서 서로 다른 두 실근을 가지려면\n(1) 판별식 $\\dfrac{D}{4} = 36 - (10k + 1) = 35 - 10k > 0 \\implies k < \\dfrac{7}{2}$\n(2) 대칭축 $x = 6 > 1$ (항상 성립)\n(3) 경계값 $h(1) = 1 - 12 + 10k + 1 = 10k - 10 \\ge 0 \\implies k \\ge 1$\n따라서 $1 \\le k < \\dfrac{7}{2}$이므로 정수 $k$는 $1, 2, 3$이고, 그 합은 $1 + 2 + 3 = 6$이다.",
    "questionPlan": {
      "reason": "평행이동된 이차함수와 역함수(무리함수)의 두 교점 조건으로 정수 k의 합을 구하는 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=x와의 교점 이차방정식에서 판별식, 축, 경계값 h(1)>=0을 연립해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역 시작점이 $x=1$로 이동된 이차·무리 역함수 쌍에서 근의 분리 경계 $h(1)\\ge 0$까지 검증하는 심화 문항이다.",
    "primaryMethod": "역함수 관계와 증가성으로 $f(x)=x$ ($x\\ge 1$)의 근의 분리 조건($D>0$, 축$>1$, $h(1)\\ge 0$)을 연립한다.",
    "decisiveStep": "경계가 $0$이 아니라 $x = 1$이므로 $h(1) = 10k - 10 \\ge 0$을 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_ROOT_SEPARATION_BOUNDARY"
    ],
    "conditionKeys": [
      "COND_TWO_INTERSECTIONS",
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "category": "적어도 조건과 조합",
    "tags": [
      "수학(하)",
      "조합",
      "여사건",
      "경우의 수"
    ],
    "content": "남학생 $5$명과 여학생 $3$명으로 구성된 동아리에서 대표 $4$명을 뽑을 때, 남학생과 여학생을 각각 적어도 $1$명씩 포함하여 뽑는 경우의 수는?",
    "choices": [
      "$65$",
      "$66$",
      "$68$",
      "$70$",
      "$75$"
    ],
    "answer": "①",
    "solution": "$8$명 중에서 $4$명을 뽑는 전체 경우의 수는 ${}_{8}\\mathrm{C}_{4} = 70$이다.\n이 중 여학생만으로 $4$명을 뽑는 것은 여학생이 $3$명뿐이므로 불가능하고, 남학생만으로 $4$명을 뽑는 경우의 수는 ${}_{5}\\mathrm{C}_{4} = 5$이다.\n따라서 남학생과 여학생을 각각 적어도 $1$명씩 포함하여 뽑는 경우의 수는 $70 - 5 = 65$이다.",
    "questionPlan": {
      "reason": "남학생 5명, 여학생 3명 중 4명을 뽑을 때 양 성별이 1명 이상 포함되는 조합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 조합에서 남학생만 4명 뽑는 경우를 여사건으로 빼서 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여학생이 $3$명뿐이라 여학생만 $4$명 뽑는 경우가 $0$임을 확인하고 여사건을 적용하는 기본 문항이다.",
    "primaryMethod": "전체 ${}_8\\mathrm{C}_4$에서 남학생만 $4$명 뽑는 ${}_5\\mathrm{C}_4$를 여사건으로 뺀다.",
    "decisiveStep": "여학생이 $3$명이어서 여학생만으로 $4$명을 뽑을 수 없음을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "NONE",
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
    "points": 4.7,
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
    "category": "유리함수와 사분면 조건",
    "tags": [
      "수학(하)",
      "유리함수",
      "사분면",
      "부등식"
    ],
    "content": "함수 $y = \\dfrac{k - 4}{x - 3} - \\dfrac{1}{2}$의 그래프는 모든 사분면을 지나고, 함수 $y = \\dfrac{2x + k}{x + 1}$의 그래프는 제$4$사분면을 지나지 않도록 하는 실수 $k$의 값의 범위는? (단, $k \\ne 4$)",
    "choices": [
      "$0 \\le k < \\dfrac{5}{2}$",
      "$0 < k < \\dfrac{5}{2}$",
      "$0 \\le k < 2$",
      "$2 \\le k < \\dfrac{5}{2}$",
      "$k < \\dfrac{5}{2}$"
    ],
    "answer": "①",
    "solution": "(1) $y = \\dfrac{k - 4}{x - 3} - \\dfrac{1}{2}$의 두 점근선은 $x = 3$, $y = -\\dfrac{1}{2}$이다.\n$k - 4 > 0$이면 $x < 3$에서 $y < -\\dfrac{1}{2} < 0$이므로 제$2$사분면을 지나지 않는다.\n$k - 4 < 0$이면 제$1$사분면을 지나기 위해 $x = 0$일 때의 함숫값($y$절편)이 $0$보다 커야 하므로\n$\\dfrac{k - 4}{-3} - \\dfrac{1}{2} > 0 \\implies \\dfrac{4 - k}{3} > \\dfrac{1}{2} \\implies k < \\dfrac{5}{2}$\n(2) $y = \\dfrac{2x + k}{x + 1} = \\dfrac{k - 2}{x + 1} + 2$의 두 점근선은 $x = -1$, $y = 2$이다.\n$k < \\dfrac{5}{2}$일 때 $k = 2$ 이상이면 $y \\ge 2 > 0$ ($x > -1$)이므로 제$4$사분면을 지나지 않고,\n$k < 2$이면 $x = 0$일 때 $y \\ge 0$이어야 제$4$사분면을 지나지 않으므로 $k \\ge 0$이다.\n(1), (2)의 공통범위는 $0 \\le k < \\dfrac{5}{2}$이다.",
    "questionPlan": {
      "reason": "두 유리함수가 지나는 사분면 조건으로부터 미지수 k의 범위를 연립부등식으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 유리함수의 점근선 위치와 y절편 부호 조건을 연립해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선이 $(3, -\\frac{1}{2})$인 유리함수의 전 사분면 통과 조건과 제$4$사분면 비통과 조건을 결합한 문항이다.",
    "primaryMethod": "두 유리함수의 점근선 위치에서 $y$절편 부호 조건 $y(0)>0$과 $y(0)\\ge 0$을 연립한다.",
    "decisiveStep": "첫째 함수는 $y(0) > 0$(등호 제외), 둘째 함수는 $y(0) \\ge 0$(원점 통과 허용)으로 경계 등호를 구별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_STRICTNESS"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
    "points": 4.8,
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
    "category": "무리함수와 역함수의 도형 교점",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "삼각형"
    ],
    "content": "무리함수 $f(x) = \\sqrt{-x + k}$에 대하여 좌표평면 위에 세 점 $A(2, 1), B(5, 2), C(3, 5)$를 꼭짓점으로 하는 삼각형 $ABC$가 있다. 곡선 $y = f(x)$와 그 역함수 $y = f^{-1}(x)$의 그래프가 모두 삼각형 $ABC$와 만나도록 하는 실수 $k$의 최댓값은?<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 210\" width=\"220\" height=\"200\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:11px;\"><br>  <defs><marker id=\"arr16h\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L10,5 L0,9 z\" fill=\"#111\"/></marker></defs><br>  <line x1=\"15\" y1=\"185\" x2=\"215\" y2=\"185\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr16h)\"/><br>  <line x1=\"35\" y1=\"200\" x2=\"35\" y2=\"15\" stroke=\"#111\" stroke-width=\"1.4\" marker-end=\"url(#arr16h)\"/><br>  <text x=\"217\" y=\"189\" font-style=\"italic\">x</text><text x=\"30\" y=\"13\" font-style=\"italic\">y</text><text x=\"23\" y=\"197\" font-style=\"italic\">O</text><br>  <polygon points=\"91,159 175,133 119,55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><br>  <circle cx=\"91\" cy=\"159\" r=\"2.8\" fill=\"#111\"/><text x=\"69\" y=\"173\">A(2,1)</text><br>  <circle cx=\"175\" cy=\"133\" r=\"2.8\" fill=\"#111\"/><text x=\"180\" y=\"139\">B(5,2)</text><br>  <circle cx=\"119\" cy=\"55\" r=\"2.8\" fill=\"#111\"/><text x=\"124\" y=\"51\">C(3,5)</text><br></svg>",
    "choices": [
      "$25$",
      "$27$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "②",
    "solution": "(1) 곡선 $y = \\sqrt{-x + k}$ ($x \\le k$)는 $k$가 커질수록 오른쪽으로 이동하므로 삼각형 $ABC$와 만나는 $k$의 최댓값은 세 꼭짓점 중 가장 큰 $k$값을 주는 점 $C(3, 5)$를 지날 때이다.\n$5 = \\sqrt{-3 + k} \\implies k = 28$\n(2) 역함수 $f^{-1}(x) = k - x^2$ ($x \\ge 0$)는 $k$가 커질수록 위로 이동하므로 삼각형 $ABC$와 만나는 $k$의 최댓값은 세 꼭짓점 $A(2, 1), B(5, 2), C(3, 5)$에서의 $k = y + x^2$ 값 중 가장 큰 점 $B(5, 2)$를 지날 때이다.\n$2 = k - 5^2 \\implies k = 27$\n($A$: $k=5$, $C$: $k=14$)\n따라서 두 그래프가 모두 삼각형 $ABC$와 만나도록 하는 $k$의 최댓값은 $\\min(28, 27) = 27$이다. 이때 선분 $AC$의 양 끝에서 $x+y^2$의 값이 각각 $3$, $28$이므로 그 사이에서 $27$이 되는 점도 있다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "좌표평면 위의 삼각형 ABC(A(2,1), B(5,2), C(3,5))를 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "원래 곡선과 역함수 곡선이 각각 삼각형 꼭짓점을 지날 때의 k 최댓값을 비교해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수와 그 역함수 이차반쪽이 삼각형과 동시에 만나는 $k$의 최댓값을 두 꼭짓점 대입 비교로 찾는 문항이다.",
    "primaryMethod": "$y=f(x)$와 $y=f^{-1}(x)$가 삼각형의 세 꼭짓점을 지날 때의 $k$ 최댓값을 각각 구해 작은 값을 택한다.",
    "decisiveStep": "두 그래프가 모두 만나야 하므로 각각 구한 최댓값 $28$과 $27$의 교집합 최댓값 $27$을 선택하는 단계이다.",
    "crossConceptKeys": [
      "CC_INVERSE_GRAPH_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_BOTH_INTERSECT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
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
    "category": "격자 도로망 경로의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "곱의법칙",
      "여사건"
    ],
    "content": "그림과 같이 정사각형으로 이루어진 $3$열 $3$행의 도로망에서 $A$지점을 출발하여 윗변 선분 $CD$ 위의 점을 적어도 한 번 지나서 $B$지점까지 가는 경로의 수는? (단, 왼쪽으로 움직일 수 없고 한 번 지난 지점은 다시 지나지 않는다.)<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 165\" width=\"210\" height=\"158\" style=\"display:block;margin:8px auto;font-family:sans-serif;font-size:12px;\"><br>  <line x1=\"35\" y1=\"25\" x2=\"185\" y2=\"25\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"35\" y1=\"63\" x2=\"185\" y2=\"63\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"35\" y1=\"101\" x2=\"185\" y2=\"101\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"35\" y1=\"139\" x2=\"185\" y2=\"139\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"35\" y1=\"25\" x2=\"35\" y2=\"139\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"85\" y1=\"25\" x2=\"85\" y2=\"139\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"135\" y1=\"25\" x2=\"135\" y2=\"139\" stroke=\"#111\" stroke-width=\"1.3\"/><line x1=\"185\" y1=\"25\" x2=\"185\" y2=\"139\" stroke=\"#111\" stroke-width=\"1.3\"/><br>  <circle cx=\"35\" cy=\"139\" r=\"3\" fill=\"#111\"/><text x=\"20\" y=\"150\" font-weight=\"bold\" font-style=\"italic\">A</text><br>  <circle cx=\"185\" cy=\"139\" r=\"3\" fill=\"#111\"/><text x=\"190\" y=\"150\" font-weight=\"bold\" font-style=\"italic\">B</text><br>  <circle cx=\"35\" cy=\"25\" r=\"3\" fill=\"#111\"/><text x=\"20\" y=\"23\" font-weight=\"bold\" font-style=\"italic\">C</text><br>  <circle cx=\"185\" cy=\"25\" r=\"3\" fill=\"#111\"/><text x=\"190\" y=\"23\" font-weight=\"bold\" font-style=\"italic\">D</text><br></svg>",
    "choices": [
      "$27$",
      "$32$",
      "$37$",
      "$48$",
      "$64$"
    ],
    "answer": "③",
    "solution": "왼쪽으로 갈 수 없고 같은 지점을 다시 지날 수 없으므로 각 세로줄($x = 0, 1, 2$)에서 오른쪽으로 한 칸 건너갈 때 높이는 $0, 1, 2, 3$의 $4$가지 중 하나를 자유롭게 선택할 수 있다.\n(마지막 세로줄 $x = 3$에서는 $B$로 내려오거나 그대로 도착하므로 선택이 $1$가지로 고정된다.)\n따라서 $A$에서 $B$로 가는 전체 경로의 수는 $4^3 = 64$이다.\n이 중 선분 $CD$(가장 윗줄, 높이 $3$)를 한 번도 지나지 않는 경로는 각 세로줄 $x = 0, 1, 2$에서 높이 $0, 1, 2$의 $3$가지씩만 선택하는 경우이므로 $3^3 = 27$이다.\n그러므로 선분 $CD$ 위의 점을 적어도 한 번 지나는 경로의 수는 $64 - 27 = 37$이다.",
    "questionPlan": {
      "engine": "INLINE_SVG",
      "reason": "3x3 정사각형 도로망과 A, B, C, D 지점을 인라인 SVG로 제공함.",
      "mode": "APPLIED"
    },
    "solutionPlan": {
      "reason": "세로줄별 수평이동 높이 선택을 곱의 법칙으로 세어 여사건 $4^3-3^3$으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3\\times 3$ 격자에서 각 열의 통과 높이를 독립 선택지로 모델링해 $4^3 - 3^3$으로 여사건을 푸는 문항이다.",
    "primaryMethod": "$3$개 경계 열의 수평 이동 높이를 각각 $4$가지씩 택하는 전체 $4^3$에서 윗변 제외 $3^3$을 뺀다.",
    "decisiveStep": "왼쪽 이동 금지·재방문 금지 조건이 각 열의 수평 이동 높이 $4$선택($4^3$)과 동치임을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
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
    "category": "무리함수의 정의역·치역과 식 결정",
    "tags": [
      "수학(하)",
      "무리함수",
      "정의역",
      "치역"
    ],
    "content": "[서술형 1] 무리함수 $y = a\\sqrt{bx + 4} + c$의 정의역이 $\\{x \\mid x \\ge -2\\}$, 치역이 $\\{y \\mid y \\le 3\\}$이고, 이 함수의 그래프의 $y$절편이 $1$일 때, 상수 $a, b, c$에 대하여 $a + b + c$의 값을 구하고 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$4$",
    "solution": "정의역이 $\\{x \\mid x \\ge -2\\}$이므로 근호 안의 식 $bx + 4 \\ge 0$의 해가 $x \\ge -2$이어야 한다.\n따라서 $b > 0$이고 $-\\dfrac{4}{b} = -2 \\implies b = 2$이다.\n치역이 $\\{y \\mid y \\le 3\\}$이므로 $a < 0$이고 $c = 3$이다.\n또한 $y$절편이 $1$이므로 $x = 0$일 때 $y = 1$을 대입하면\n$a\\sqrt{4} + 3 = 1 \\implies 2a = -2 \\implies a = -1$\n따라서 $a + b + c = -1 + 2 + 3 = 4$이다.",
    "questionPlan": {
      "reason": "정의역, 치역, y절편 조건에서 무리함수의 미정계수를 역산하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정의역 부등식에서 b=2, 치역에서 c=3과 a<0, y절편으로 a=-1을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식에서 정의역·치역을 구하는 대신 주어진 정의역·치역·$y$절편으로 무리함수의 계수를 역산하는 문항이다.",
    "primaryMethod": "정의역 경계로 $b$를, 치역 최댓값으로 $c$와 $a$의 부호를 정한 뒤 $y$절편을 대입해 $a$를 구한다.",
    "decisiveStep": "치역이 $y \\le 3$인 점으로부터 $c = 3$과 $a < 0$을 동시에 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-119",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "기함수 조건과 함수의 개수",
    "tags": [
      "수학(하)",
      "함수",
      "기함수",
      "경우의 수"
    ],
    "content": "[서술형 2] 집합 $X = \\{-3, -2, -1, 0, 1, 2, 3\\}$에 대하여 함수 $f: X \\to X$가 다음 조건을 만족시킬 때, 함수 $f$의 개수를 구하고 그 과정을 서술하시오. (단, 답은 거듭제곱의 형태로 나타낼 수 있다.) [5점]<br><br>$X$의 모든 원소 $x$에 대하여 $f(-x) = -f(x)$",
    "choices": [],
    "answer": "$7^3$",
    "solution": "주어진 조건 $f(-x) = -f(x)$에 $x = 0$을 대입하면 $f(0) = -f(0) \\implies 2f(0) = 0 \\implies f(0) = 0$이므로 $f(0)$의 값은 $0$으로 $1$가지뿐이다.\n한편 $f(1), f(2), f(3)$의 값이 정해지면 $f(-1) = -f(1)$, $f(-2) = -f(2)$, $f(-3) = -f(3)$으로 자동으로 정해지며, $X$가 원점에 대칭인 집합이므로 모든 $y \\in X$에 대하여 $-y \\in X$가 성립한다.\n따라서 $f(1), f(2), f(3)$은 각각 $X$의 $7$개 원소 중 어느 것이든 선택할 수 있으므로 구하는 함수 $f$의 개수는\n$1 \\times 7 \\times 7 \\times 7 = 7^3$ ($= 343$)이다.",
    "questionPlan": {
      "reason": "원점 대칭 조건 f(-x)=-f(x)를 만족시키는 함수의 개수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(0)=0 고정과 양수 원소 1, 2, 3의 선택지 7^3의 곱으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우함수 $f(-x)=f(x)$에서 기함수 $f(-x)=-f(x)$로 바꾸어 $f(0)=0$ 고정을 도출하게 한 문항이다.",
    "primaryMethod": "$x=0$ 대입으로 $f(0)=0$을 고정하고 $f(1), f(2), f(3)$의 $7$가지씩을 곱해 $7^3$을 구한다.",
    "decisiveStep": "$f(-0) = -f(0)$으로부터 $f(0) = 0$이 강제되어 선택지가 $1$가지뿐임을 짚는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FINITE_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 6.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "부분분수 분해와 망원합",
    "tags": [
      "수학(하)",
      "유리식",
      "부분분수",
      "소거"
    ],
    "content": "[서술형 3] 분모를 $0$으로 만들지 않는 모든 실수 $x$에 대하여 등식<br>$$\\dfrac{3}{(x + 1)(x + 4)} + \\dfrac{3}{(x + 4)(x + 7)} + \\dfrac{3}{(x + 7)(x + 10)} + \\cdots + \\dfrac{3}{(x + 16)(x + 19)} = \\dfrac{B}{A(x + 1)}$$<br>이 성립할 때, 일차항의 계수가 $1$인 $x$의 일차식 $A$와 상수 $B$를 각각 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$A = x + 19$, $B = 18$",
    "solution": "부분분수 분해 공식 $\\dfrac{b - a}{(x + a)(x + b)} = \\dfrac{1}{x + a} - \\dfrac{1}{x + b}$에 의하여\n주어진 식의 좌변을 변형하면\n$\\left(\\dfrac{1}{x + 1} - \\dfrac{1}{x + 4}\\right) + \\left(\\dfrac{1}{x + 4} - \\dfrac{1}{x + 7}\\right) + \\cdots + \\left(\\dfrac{1}{x + 16} - \\dfrac{1}{x + 19}\\right)$\n$= \\dfrac{1}{x + 1} - \\dfrac{1}{x + 19}$\n$= \\dfrac{(x + 19) - (x + 1)}{(x + 1)(x + 19)} = \\dfrac{18}{(x + 1)(x + 19)}$\n따라서 $A = x + 19$, $B = 18$이다.",
    "questionPlan": {
      "reason": "간격이 3인 부분분수 합을 소거해 통분 결과를 비교하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부분분수 분해 후 망원 소거와 통분으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차가 $3$인 부분분수 망원합을 소거하고 통분하여 식 $A$와 상수 $B$를 구하는 기본 문항이다.",
    "primaryMethod": "분자 $3$을 이용해 각 항을 $\\frac{1}{x+k} - \\frac{1}{x+k+3}$으로 분해한 뒤 망원 소거해 통분한다.",
    "decisiveStep": "분모 두 인수의 차가 $3$으로 분자와 같아 앞 계수 없이 바로 차로 분해됨을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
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
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "조 편성과 여사건",
    "tags": [
      "수학(하)",
      "조합",
      "조 편성",
      "여사건"
    ],
    "content": "[서술형 4] 남학생 $5$명과 여학생 $5$명이 있다. 이 $10$명을 $2$개의 조로 나누어 서로 다른 $2$곳에 봉사활동을 가려고 한다. 각 조에는 적어도 $3$명을 배정하고, 남학생과 여학생은 각각 최소 $1$명씩 같은 조에 배정할 때, 이 학생들을 봉사활동 장소에 배정하는 경우의 수를 구하고 그 과정을 서술하시오. (단, 각 봉사활동 장소에는 한 조씩만 간다.) [7점]",
    "choices": [],
    "answer": "$850$",
    "solution": "서로 다른 두 봉사활동 장소를 $P, Q$라 하자.\n(1) 전체 $10$명을 $P$조와 $Q$조에 각각 $3$명 이상씩 배정하는 전체 경우의 수는 $P$조에 $3, 4, 5, 6, 7$명을 뽑는 경우의 수의 합과 같으므로\n${}_{10}\\mathrm{C}_{3} + {}_{10}\\mathrm{C}_{4} + {}_{10}\\mathrm{C}_{5} + {}_{10}\\mathrm{C}_{6} + {}_{10}\\mathrm{C}_{7} = 120 + 210 + 252 + 210 + 120 = 912$\n(2) 이 중 어느 한 조가 남학생만으로 또는 여학생만으로 이루어지는 경우를 제외하자.\n- $P$조가 남학생만으로 이루어지는 경우: ${}_{5}\\mathrm{C}_{3} + {}_{5}\\mathrm{C}_{4} + {}_{5}\\mathrm{C}_{5} = 10 + 5 + 1 = 16$가지\n- $Q$조가 남학생만으로 이루어지는 경우: $16$가지\n- $P$조가 여학생만으로 이루어지는 경우: $16$가지\n- $Q$조가 여학생만으로 이루어지는 경우: $16$가지\n이때 $P$조가 남학생 $5$명이고 $Q$조가 여학생 $5$명인 $1$가지와, $P$조가 여학생 $5$명이고 $Q$조가 남학생 $5$명인 $1$가지가 각각 두 번씩 세어졌으므로 중복 $2$가지를 빼면 제외할 경우의 수는\n$16 \\times 4 - 2 = 62$\n따라서 구하는 경우의 수는 $912 - 62 = 850$이다.",
    "questionPlan": {
      "reason": "10명을 두 서로 다른 조로 분할·배정할 때 인원 하한과 혼성 조건을 포함·배제와 여사건으로 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3명 이상 배정 전체 수 912에서 단일 성별 조 62가지를 여사건으로 빼서 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 $2$곳 배정에서 인원 하한($\\ge 3$)과 양 조 혼성 조건을 포함·배제 원리와 여사건으로 풀어내는 심화 문항이다.",
    "primaryMethod": "각 조 $3$명 이상 배정 전체 $912$에서 한 조가 동성만으로 이루어진 경우($16\\times 4 - 2$)를 여사건으로 뺀다.",
    "decisiveStep": "$P$조가 남학생 $5$명·$Q$조가 여학생 $5$명인 경우 등 $2$가지가 중복 제외됨을 보정하는 단계이다.",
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
    "points": 8.0,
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
    "category": "유리함수의 자기역함수와 교점 거리",
    "tags": [
      "수학(하)",
      "유리함수",
      "역함수",
      "거리"
    ],
    "content": "[서술형 5] 유리함수 $f(x) = \\dfrac{ax + b}{x - 4}$가 다음 조건을 모두 만족시킬 때, $f(6)$의 값을 구하고 그 과정을 자세히 서술하시오. (단, $a, b$는 상수이고 $4a + b \\ne 0$이다.) [8점]<br>(가) $x \\ne 4$인 모든 실수 $x$에 대하여 $f(f(x)) = x$이다.<br>(나) 함수 $y = f(x)$의 그래프와 직선 $y = x$가 만나는 두 점 사이의 거리는 $2\\sqrt{10}$이다.",
    "choices": [],
    "answer": "$\\dfrac{13}{2}$",
    "solution": "조건 (가)에서 $f(f(x)) = x$이므로 $f(x) = f^{-1}(x)$이다.\n유리함수 $f(x) = \\dfrac{ax + b}{x - 4}$의 두 점근선은 $x = 4$, $y = a$이고, 그래프가 직선 $y = x$에 대하여 대칭이므로 점근선의 교점 $(4, a)$가 직선 $y = x$ 위에 있어야 한다.\n따라서 $a = 4$이고 $f(x) = \\dfrac{4x + b}{x - 4}$이다.\n조건 (나)에서 $y = f(x)$와 $y = x$의 교점의 $x$좌표는 방정식\n$\\dfrac{4x + b}{x - 4} = x \\implies x^2 - 8x - b = 0$\n의 두 실근 $\\alpha, \\beta$이다. 근과 계수의 관계에 의하여 $\\alpha + \\beta = 8$, $\\alpha\\beta = -b$이다.\n두 교점 $(\\alpha, \\alpha)$, $(\\beta, \\beta)$ 사이의 거리가 $2\\sqrt{10}$이므로\n$\\sqrt{2}|\\alpha - \\beta| = 2\\sqrt{10} \\implies (\\alpha - \\beta)^2 = 20$\n$(\\alpha + \\beta)^2 - 4\\alpha\\beta = 64 + 4b = 20 \\implies 4b = -44 \\implies b = -11$\n($4a + b = 16 - 11 = 5 \\ne 0$이므로 유리함수 조건을 만족한다.)\n따라서 $f(x) = \\dfrac{4x - 11}{x - 4}$이므로 $f(6) = \\dfrac{24 - 11}{6 - 4} = \\dfrac{13}{2}$이다.",
    "questionPlan": {
      "reason": "f(f(x))=x를 만족시키는 유리함수와 y=x의 두 교점 거리 조건으로 계수를 구해 f(6)을 계산하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭성으로 a=4를 구하고 y=x와의 연립방정식 근과 계수의 관계로 b=-11을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 $f=f^{-1}$ 대칭 조건으로 $a=4$를 구하고 $y=x$와의 교점 거리 공식에 근과 계수의 관계를 결합하는 고난도 문항이다.",
    "primaryMethod": "점근선 교점 $(4, a)$가 $y=x$ 위임을 이용해 $a=4$를 구하고, 근과 계수의 관계와 거리 조건으로 $b$를 결정한다.",
    "decisiveStep": "$y=x$ 위의 두 교점 거리를 $\\sqrt{2}|\\alpha - \\beta|$로 세우고 $(\\alpha+\\beta)^2 - 4\\alpha\\beta = 20$을 푸는 단계이다.",
    "crossConceptKeys": [
      "CC_VIETA_DISTANCE_MIN",
      "CC_INVERSE_GRAPH_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_SELF_INVERSE",
      "COND_TWO_INTERSECTIONS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  }
];
