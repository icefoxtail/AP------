window.examTitle = "26_광양제철고_1학기_기말_고1_유사5";
window.examDisplayTitle = "2026 광양제철고 1학기 기말고사 고1 수학 유사5";
window.examMeta = {
  "stem": "26_광양제철고_1학기_기말_고1_유사5",
  "sourceArchiveFile": "original/high/h1/1final/26_광양제철고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 5,
  "questionCount": 19,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    2,
    5,
    4,
    1,
    3,
    1,
    1,
    3,
    2,
    5,
    4,
    4,
    3,
    5,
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "연립일차부등식",
    "tags": [
      "연립일차부등식",
      "정수해"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}4x-1>2x-9\\\\2x-a\\le 3\\end{cases}$을 만족시키는 음의 정수가 $3$개, 양의 정수가 $2$개일 때, 모든 정수 $a$의 값의 곱은? [4.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$4x-1>2x-9$에서 $2x>-8$, 즉 $x>-4$이다.\n$2x-a\\le 3$에서 $2x\\le a+3$, 즉 $x\\le \\dfrac{a+3}{2}$이다.\n공통 범위 $-4<x\\le \\dfrac{a+3}{2}$에서 음의 정수는 $-3, -2, -1$의 $3$개이므로, 양의 정수가 $1, 2$의 $2$개가 되려면\n$2\\le \\dfrac{a+3}{2}<3$\n$4\\le a+3<6$\n$1\\le a<3$\n따라서 정수 $a$는 $1, 2$이고, 모든 정수 $a$의 값의 곱은 $1\\times 2=2$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립일차부등식의 해 범위에서 음의 정수 개수 확인 후 양의 정수 개수 조건으로 미지수 범위를 역산하는 2단계 문항이다.",
    "primaryMethod": "두 일차부등식을 풀어 공통 범위 $-4<x\\le \\frac{a+3}{2}$를 구한 뒤 양의 정수 2개 조건 $2\\le \\frac{a+3}{2}<3$으로 정수 $a$를 결정한다.",
    "decisiveStep": "양의 정수가 $1, 2$뿐이도록 상한 $\\frac{a+3}{2}$의 경계 부등식 $2\\le \\frac{a+3}{2}<3$을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_COUNT",
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 연산",
    "tags": [
      "행렬",
      "실수배",
      "실생활"
    ],
    "content": "어느 카페에서 하루에 판매하는 음료의 잔 수를 행렬로 나타내면 다음과 같다.<div class='question-table-wrap'><table class='question-table'><thead><tr><th>음료/방식</th><th>매장</th><th>포장</th></tr></thead><tbody><tr><th>아메리카노</th><td>$a$</td><td>$b$</td></tr><tr><th>라떼</th><td>$c$</td><td>$d$</td></tr></tbody></table></div><div style='text-align:center;margin:6px 0'>$\\Rightarrow\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$</div>두 지점 X, Y에서 하루에 판매하는 음료의 잔 수를 나타내는 행렬이 각각 $\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}$, $\\begin{pmatrix}1&2\\\\3&1\\end{pmatrix}$이다. 지난주 X지점은 $p$일, Y지점은 $q$일 영업하여 매장 아메리카노가 총 $11$잔, 포장 아메리카노가 총 $10$잔 판매되었다. 지난주 판매된 포장 라떼의 총 잔 수는? [4.4점]",
    "choices": [
      "$13$",
      "$15$",
      "$16$",
      "$17$",
      "$19$"
    ],
    "answer": "②",
    "solution": "지난주 판매량을 나타내는 행렬은\n$p\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}+q\\begin{pmatrix}1&2\\\\3&1\\end{pmatrix}=\\begin{pmatrix}2p+q&p+2q\\\\p+3q&3p+q\\end{pmatrix}$\n매장 아메리카노는 $(1,1)$ 성분, 포장 아메리카노는 $(1,2)$ 성분이므로\n$2p+q=11$, $p+2q=10$\n두 식을 연립하면 $p=4$, $q=3$이다.\n따라서 포장 라떼의 총 잔 수는 $(2,2)$ 성분의 값인 $3p+q=3\\times 4+3=15$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 표를 행렬의 실수배와 덧셈으로 변환한 뒤 성분 비교로 연립일차방정식을 푸는 2단계 문항이다.",
    "primaryMethod": "행렬 $pX+qY$의 $(1,1), (1,2)$ 성분을 연립해 영업일 $p, q$를 구하고 $(2,2)$ 성분 $3p+q$를 계산한다.",
    "decisiveStep": "매장·포장 아메리카노 조건을 $(1,1)$과 $(1,2)$ 성분의 연립방정식으로 번역하는 단계",
    "crossConceptKeys": [
      "CC_MATRIX_LINEAR_SYSTEM"
    ],
    "conditionKeys": [
      "COND_TABLE_MAPPING"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-200",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 연산",
    "tags": [
      "행렬",
      "곱셈",
      "교환법칙불성립"
    ],
    "content": "이차 정사각행렬 $A, B$에 대하여 $2A-B=\\begin{pmatrix}3&3\\\\-2&-1\\end{pmatrix}$, $A+B=\\begin{pmatrix}3&0\\\\2&4\\end{pmatrix}$가 성립할 때, 행렬 $BA$의 모든 성분의 합은? [4.5점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "두 식을 더하면\n$3A=\\begin{pmatrix}6&3\\\\0&3\\end{pmatrix} \\Rightarrow A=\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}$\n$B=(A+B)-A=\\begin{pmatrix}3&0\\\\2&4\\end{pmatrix}-\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}=\\begin{pmatrix}1&-1\\\\2&3\\end{pmatrix}$\n따라서\n$BA=\\begin{pmatrix}1&-1\\\\2&3\\end{pmatrix}\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}=\\begin{pmatrix}2&0\\\\4&5\\end{pmatrix}$\n이므로 행렬 $BA$의 모든 성분의 합은 $2+0+4+5=11$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬의 일차연립방정식으로 $A, B$를 구한 뒤 곱셈 순서에 유의해 $BA$의 성분 합을 구하는 2단계 문항이다.",
    "primaryMethod": "$2A-B$와 $A+B$를 연립해 $A, B$를 각각 구한 다음 행렬의 곱 $BA$를 계산한다.",
    "decisiveStep": "$AB$가 아닌 $BA$ 순서로 행렬 곱셈을 수행하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONCOMMUTATIVE_ORDER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "순열",
    "tags": [
      "순열",
      "세자리자연수",
      "수형도"
    ],
    "content": "숫자 $1, 2, 3, 4, 5, 6, 7$이 하나씩 적힌 $7$장의 카드 중 서로 다른 $3$장을 택하여 일렬로 나열해 세 자리 자연수를 만들 때, 세 자리의 숫자 중 가장 큰 수와 가장 작은 수의 차가 나머지 한 수와 같아지는 경우의 수는? [4.6점]",
    "choices": [
      "$36$",
      "$42$",
      "$48$",
      "$54$",
      "$60$"
    ],
    "answer": "④",
    "solution": "택한 세 수를 $a<b<c$라 하면 $c-a=b$, 즉 $a+b=c$이다.\n$c$의 값에 따라 가능한 $(a, b)$를 구하면\n$c=3$: $(1, 2)$ ($1$가지)\n$c=4$: $(1, 3)$ ($1$가지)\n$c=5$: $(1, 4), (2, 3)$ ($2$가지)\n$c=6$: $(1, 5), (2, 4)$ ($2$가지)\n$c=7$: $(1, 6), (2, 5), (3, 4)$ ($3$가지)\n모두 $1+1+2+2+3=9$가지 조합이 있고, 각 조합마다 세 자리 자연수를 만드는 경우의 수는 $3!=6$이다.\n따라서 구하는 경우의 수는 $9\\times 6=54$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 합이 나머지 한 수와 같아지는 3수 조합을 $c$ 기준으로 분류해 세고 순열 $3!$을 곱하는 2단계 문항이다.",
    "primaryMethod": "$a<b<c$로 두고 $a+b=c$를 만족하는 순서쌍을 $c=3$부터 $7$까지 센 뒤 $3!$을 곱한다.",
    "decisiveStep": "최댓값과 최솟값의 차 조건을 $a+b=c$로 환원해 누락 없이 분류하는 단계",
    "crossConceptKeys": [
      "CC_COUNTING_COMBINATION_TO_PERM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_DIGITS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "경우의 수",
    "tags": [
      "경우의수",
      "곱의법칙",
      "자리제한"
    ],
    "content": "$300$보다 크고 $800$보다 작은 세 자리 자연수 $n$ 중 짝수이고, 각 자리의 숫자가 모두 다른 수의 개수는? [4.6점]",
    "choices": [
      "$184$",
      "$192$",
      "$200$",
      "$208$",
      "$216$"
    ],
    "answer": "①",
    "solution": "백의 자리 숫자는 $3, 4, 5, 6, 7$ 중 하나이고 일의 자리 숫자는 $0, 2, 4, 6, 8$ 중 하나이다.\n(i) 일의 자리가 $0, 2, 8$ 중 하나일 때 ($3$가지): 백의 자리는 $3, 4, 5, 6, 7$ 모두 가능하므로 $5$가지, 십의 자리는 남은 $8$가지이다.\n$3\\times 5\\times 8=120$\n(ii) 일의 자리가 $4, 6$ 중 하나일 때 ($2$가지): 백의 자리는 일의 자리 숫자를 제외한 $4$가지, 십의 자리는 남은 $8$가지이다.\n$2\\times 4\\times 8=64$\n따라서 구하는 자연수의 개수는 $120+64=184$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "백의 자리 제한($3\\sim 7$)과 일의 자리 짝수 조건이 겹치는 숫자($4, 6$) 유무로 경우를 나누어 세는 2단계 문항이다.",
    "primaryMethod": "일의 자리 짝수가 백의 자리 후보 $\\{3,4,5,6,7\\}$과 겹치는지 여부에 따라 $\\{0,2,8\\}$과 $\\{4,6\\}$으로 분류한다.",
    "decisiveStep": "일의 자리가 $4$ 또는 $6$일 때 백의 자리 선택지가 $5$개에서 $4$개로 줄어듦을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE_BOUND",
      "COND_EVEN",
      "COND_DISTINCT_DIGITS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 거듭제곱",
    "tags": [
      "행렬",
      "거듭제곱",
      "약수"
    ],
    "content": "행렬 $A=\\begin{pmatrix}1&0\\\\a&1\\end{pmatrix}$에 대하여 행렬 $A^n$의 모든 성분의 합이 $38$이 되도록 하는 두 자연수 $a, n$의 순서쌍 $(a, n)$에 대하여 $a+n$의 최솟값과 최댓값의 합은? (단, $a\\ge 2, n\\ge 2$) [4.7점]",
    "choices": [
      "$28$",
      "$30$",
      "$32$",
      "$34$",
      "$36$"
    ],
    "answer": "③",
    "solution": "$A^2=\\begin{pmatrix}1&0\\\\a&1\\end{pmatrix}\\begin{pmatrix}1&0\\\\a&1\\end{pmatrix}=\\begin{pmatrix}1&0\\\\2a&1\\end{pmatrix}$\n$A^3=\\begin{pmatrix}1&0\\\\2a&1\\end{pmatrix}\\begin{pmatrix}1&0\\\\a&1\\end{pmatrix}=\\begin{pmatrix}1&0\\\\3a&1\\end{pmatrix}$\n같은 방법으로 $A^n=\\begin{pmatrix}1&0\\\\na&1\\end{pmatrix}$이다.\n$A^n$의 모든 성분의 합이 $38$이므로 $na+2=38$, 즉 $na=36$이다.\n$a\\ge 2, n\\ge 2$인 자연수 순서쌍 $(a, n)$은 $(2, 18), (3, 12), (4, 9), (6, 6), (9, 4), (12, 3), (18, 2)$이다.\n따라서 $a+n$의 최솟값은 $6+6=12$, 최댓값은 $2+18=20$이므로 그 합은 $12+20=32$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "하삼각행렬의 거듭제곱 규칙 $A^n$을 찾아 부정방정식 $na=36$을 세운 뒤 $a+n$의 극값을 구하는 2단계 문항이다.",
    "primaryMethod": "$A^2, A^3$을 계산해 $A^n$의 $(2,1)$ 성분이 $na$임을 파악하고 $na=36$의 약수 쌍에서 $a+n$의 최소·최대를 구한다.",
    "decisiveStep": "$na=36$과 $a\\ge 2, n\\ge 2$ 조건에서 $(a, n)$의 최솟값 $(6,6)$과 최댓값 $(2,18)$을 찾는 단계",
    "crossConceptKeys": [
      "CC_NUMBER_DIVISOR_PAIRS"
    ],
    "conditionKeys": [
      "COND_LOWER_BOUND_2"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "연립일차부등식 활용",
    "tags": [
      "연립일차부등식",
      "과부족",
      "자연수"
    ],
    "content": "어느 학교 학생들이 체험학습 숙소의 방에 배정받으려고 한다. 한 방에 $5$명씩 배정하면 $8$명이 남고, $7$명씩 앞 방부터 차례로 채우되 마지막으로 사용하는 방에는 $1$명 이상 $7$명 이하를 배정하면 빈 방이 $2$개 남는다. 방의 개수가 최소일 때의 학생 수와 최대일 때의 학생 수의 차는? [5점]",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$21$",
      "$25$"
    ],
    "answer": "①",
    "solution": "방의 개수를 $x$라 하면 학생 수는 $5x+8$이다.\n$7$명씩 배정할 때 빈 방이 $2$개 남으므로 마지막으로 배정된 $(x-2)$번째 방에는 $1$명 이상 $7$명 이하의 학생이 들어간다.\n$7(x-3)+1\\le 5x+8\\le 7(x-2)$\n왼쪽 부등식에서 $7x-20\\le 5x+8 \\Rightarrow 2x\\le 28 \\Rightarrow x\\le 14$\n오른쪽 부등식에서 $5x+8\\le 7x-14 \\Rightarrow 2x\\ge 22 \\Rightarrow x\\ge 11$\n따라서 방의 개수 $x$는 $11\\le x\\le 14$인 자연수이므로\n학생 수의 최솟값은 $5\\times 11+8=63$, 최댓값은 $5\\times 14+8=78$이다.\n구하는 차는 $78-63=15$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빈 방 2개 조건을 마지막 사용 방의 인원 범위($1\\sim 7$명) 부등식으로 세워 최대·최소 학생 수 차를 구하는 3단계 문항이다.",
    "primaryMethod": "방 수를 $x$로 놓고 $7(x-3)+1\\le 5x+8\\le 7(x-2)$를 풀어 $x$의 범위를 구한다.",
    "decisiveStep": "빈 방 $2$개일 때 $(x-2)$개째 방이 $1$명 이상 $7$명 이하임을 부등식으로 번역하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LAST_ROOM_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-178",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "이차부등식",
      "절대부등식",
      "판별식"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $(k+2)x^2-2(k+2)x+3>0$이 항상 성립하도록 하는 정수 $k$의 값의 합은? [4.9점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "①",
    "solution": "(i) $k+2=0$, 즉 $k=-2$일 때: 부등식은 $3>0$이 되어 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $k+2\\ne 0$일 때: 이차부등식이 모든 실수 $x$에 대하여 성립하려면\n$k+2>0$이고 $\\dfrac{D}{4}=(k+2)^2-3(k+2)<0$\n$(k+2)(k-1)<0$이므로 $-2<k<1$이다.\n(i), (ii)에 의하여 $-2\\le k<1$이므로 정수 $k$는 $-2, -1, 0$이다.\n따라서 정수 $k$의 값의 합은 $(-2)+(-1)+0=-3$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $0$인 경우($k=-2$)를 별도 판별하고 판별식 $D<0$ 조건과 합치는 3단계 문항이다.",
    "primaryMethod": "$k=-2$일 때 성립 여부를 먼저 확인한 뒤 $k>-2$일 때 판별식 조건 $(k+2)(k-1)<0$을 푼다.",
    "decisiveStep": "이차항 계수 $k+2=0$인 경우를 빠뜨리지 않고 $k=-2$를 해에 포함시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LEADING_COEFF_MAY_BE_ZERO",
      "COND_ALL_REAL_X"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-181",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "연립이차방정식",
    "tags": [
      "연립이차방정식",
      "인수분해",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases}2x^2-xy-y^2=0\\\\x^2+2xy+2y^2=10\\end{cases}$의 실수해 $x=\\alpha, y=\\beta$에 대하여 $\\alpha-\\beta$의 최댓값은? [4.9점]",
    "choices": [
      "$\\sqrt{2}$",
      "$2\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$5\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "첫째 식을 인수분해하면 $(2x+y)(x-y)=0$이므로 $y=-2x$ 또는 $y=x$이다.\n(i) $y=-2x$일 때: 둘째 식에 대입하면 $x^2-4x^2+8x^2=10$, 즉 $5x^2=10$에서 $x=\\pm\\sqrt{2}$이다.\n$x=\\sqrt{2}, y=-2\\sqrt{2}$이면 $\\alpha-\\beta=3\\sqrt{2}$, $x=-\\sqrt{2}, y=2\\sqrt{2}$이면 $\\alpha-\\beta=-3\\sqrt{2}$이다.\n(ii) $y=x$일 때: 둘째 식에 대입하면 $5x^2=10$에서 $x=\\pm\\sqrt{2}, y=\\pm\\sqrt{2}$이므로 $\\alpha-\\beta=0$이다.\n따라서 $\\alpha-\\beta$의 최댓값은 $3\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 0인 이차식을 일차식의 곱으로 인수분해해 두 경우로 대입 풀이하는 3단계 문항이다.",
    "primaryMethod": "$2x^2-xy-y^2=0$을 인수분해해 얻은 $y=-2x, y=x$를 각각 둘째 식에 대입해 $\\alpha-\\beta$를 비교한다.",
    "decisiveStep": "$(2x+y)(x-y)=0$에서 두 직선 관계식을 분리해 각각 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_SOLUTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합과 순열",
    "tags": [
      "조합",
      "순열",
      "자연수"
    ],
    "content": "등식 ${}_{n+1}\\mathrm{C}_3-{}_n\\mathrm{C}_3=21$을 만족시키는 자연수 $n$에 대하여 ${}_n\\mathrm{P}_2$의 값은? (단, $n\\ge 3$) [5점]",
    "choices": [
      "$30$",
      "$42$",
      "$56$",
      "$72$",
      "$90$"
    ],
    "answer": "②",
    "solution": "${}_{n+1}\\mathrm{C}_3-{}_n\\mathrm{C}_3={}_n\\mathrm{C}_2$이므로\n$\\dfrac{n(n-1)}{2}=21$\n$n(n-1)=42=7\\times 6$\n$n\\ge 3$인 자연수이므로 $n=7$이다.\n따라서 ${}_7\\mathrm{P}_2=7\\times 6=42$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합의 성질 ${}_{n+1}\\mathrm{C}_3-{}_n\\mathrm{C}_3={}_n\\mathrm{C}_2$로 $n$을 구한 뒤 ${}_n\\mathrm{P}_2$를 계산하는 2단계 문항이다.",
    "primaryMethod": "조합 차 항등식 또는 정의식으로 $n(n-1)=42$를 풀어 $n=7$을 구하고 ${}_7\\mathrm{P}_2$를 계산한다.",
    "decisiveStep": "${}_{n+1}\\mathrm{C}_3-{}_n\\mathrm{C}_3={}_n\\mathrm{C}_2=21$에서 $n=7$을 구하고 ${}_n\\mathrm{P}_2$로 전환하는 단계",
    "crossConceptKeys": [
      "CC_COMB_TO_PERM"
    ],
    "conditionKeys": [
      "COND_N_GE_3"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-192",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "삼차방정식의 허근",
    "tags": [
      "허근",
      "오메가",
      "주기성"
    ],
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때,<br>$\\left(\\dfrac{\\omega}{\\omega-1}\\right)+\\left(\\dfrac{\\omega}{\\omega-1}\\right)^2+\\cdots+\\left(\\dfrac{\\omega}{\\omega-1}\\right)^{19}$의 값은? [4.9점]",
    "choices": [
      "$-1$",
      "$1$",
      "$\\omega$",
      "$\\omega-1$",
      "$1-\\omega$"
    ],
    "answer": "⑤",
    "solution": "$\\omega$는 $x^3+1=0$의 허근이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이다.\n$\\omega-1=\\omega^2$이므로 $\\dfrac{\\omega}{\\omega-1}=\\dfrac{\\omega}{\\omega^2}=\\dfrac{1}{\\omega}=-\\omega^2$이다.\n$z=-\\omega^2$이라 하면 $z^3=-\\omega^6=-(\\omega^3)^2=-1$, $z^6=1$이다.\n연속한 $6$개 항의 합은\n$z+z^2+z^3+z^4+z^5+z^6=z+z^2-1-z-z^2+1=0$\n따라서 처음 $18$개 항의 합이 $0$이므로 구하는 값은 $z^{19}=z=-\\omega^2=1-\\omega$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\omega^2-\\omega+1=0$으로 분수식 $\frac{\\omega}{\\omega-1}$을 $-\\omega^2$로 간단히 한 뒤 6주기 소거를 적용하는 3단계 문항이다.",
    "primaryMethod": "$\\omega-1=\\omega^2$과 $\\omega^3=-1$을 이용해 밑을 $-\\omega^2$로 단순화하고 6항 단위 합이 $0$임을 이용한다.",
    "decisiveStep": "$\\left(-\\omega^2\\right)^3=-1$에서 $6$개 항의 합이 $0$이 되어 $19$제곱만 남음을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IMAGINARY_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "이차함수 그래프와 계수",
    "tags": [
      "이차함수",
      "사분면",
      "경우의수"
    ],
    "content": "$8$개의 정수 $-3, -2, -1, 0, 1, 2, 3, 4$ 중 서로 다른 세 수 $a, b, c$를 택하여 만든 이차함수 $y=ax^2+bx+c$의 그래프 중 원점을 지나고 제$4$사분면을 지나지 않는 함수의 개수는? [5.3점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "④",
    "solution": "그래프가 원점 $(0, 0)$을 지나므로 $c=0$이다. 세 수 $a, b, c$는 서로 다르므로 $a, b$는 $0$이 아닌 서로 다른 정수이다.\n(i) $a<0$이면 포물선이 위로 볼록하므로 $x$가 한없이 커질 때 $y$가 한없이 작아져 반드시 제$4$사분면을 지난다.\n(ii) $a>0$이면 $y=ax^2+bx=x(ax+b)$는 $(0, 0)$과 $\\left(-\\dfrac{b}{a}, 0\\right)$을 지난다.\n제$4$사분면($x>0, y<0$)을 지나지 않으려면 $x>0$일 때 항상 $y\\ge 0$이어야 하므로 $-\\dfrac{b}{a}\\le 0$, 즉 $b\\ge 0$이어야 한다.\n$b\\ne 0$이므로 $b>0$이다.\n따라서 $a\\in\\{1, 2, 3, 4\\}$, $b\\in\\{1, 2, 3, 4\\}$ ($a\\ne b$)이므로 구하는 함수의 개수는 $4\\times 3=12$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 통과 조건($c=0$)과 제4사분면 미통과 조건을 이차함수의 볼록성($a>0$) 및 $x$절편 부호($-b/a<0$)로 전환해 세는 4단계 고난도 문항이다.",
    "primaryMethod": "$c=0$을 확정한 뒤 $a<0$은 불가함을 보이고 $a>0$일 때 두 번째 $x$절편 $-b/a<0$에서 $a>0, b>0$ 조건을 끌어낸다.",
    "decisiveStep": "제4사분면을 지나지 않기 위한 필요충분조건이 $a>0$이고 $-b/a\\le 0$임을 판별하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_GRAPH_SIGN",
      "CC_COUNTING_PERMUTATION"
    ],
    "conditionKeys": [
      "COND_PASS_ORIGIN",
      "COND_AVOID_Q4",
      "COND_DISTINCT_ABC"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-186",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "조합과 도형",
    "tags": [
      "조합",
      "직사각형개수",
      "격자도형"
    ],
    "content": "그림과 같이 위에서부터 첫째 줄은 $5$개, 둘째 줄은 $4$개, 셋째 줄은 $3$개의 합동인 정사각형을 왼쪽부터 빈틈없이 이어 붙여 만든 정사각형 $12$개짜리 도형이 있다. 이 도형의 선들로 이루어진 정사각형이 아닌 직사각형의 개수는? [5.2점]",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "④",
    "solution": "가로줄의 높이에 따라 직사각형의 개수를 세면 다음과 같다.\n(i) 높이 $1$인 직사각형: 1행에서 ${}_6\\mathrm{C}_2=15$, 2행에서 ${}_5\\mathrm{C}_2=10$, 3행에서 ${}_4\\mathrm{C}_2=6$개로 총 $15+10+6=31$개\n(ii) 높이 $2$인 직사각형: 1·2행에 걸쳐 가로 $4$칸 범위에서 ${}_5\\mathrm{C}_2=10$개, 2·3행에 걸쳐 가로 $3$칸 범위에서 ${}_4\\mathrm{C}_2=6$개로 총 $10+6=16$개\n(iii) 높이 $3$인 직사각형: 1·2·3행에 걸쳐 가로 $3$칸 범위에서 ${}_4\\mathrm{C}_2=6$개\n전체 직사각형은 $31+16+6=53$개이다.\n이 중 정사각형은 $1\\times 1$이 $12$개, $2\\times 2$가 $3+2=5$개, $3\\times 3$이 $1$개로 총 $12+5+1=18$개이다.\n따라서 정사각형이 아닌 직사각형의 개수는 $53-18=35$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_광양제철고_1학기_기말_고1_유사5_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계단형 격자 도형에서 높이별 직사각형 총수를 조합으로 구하고 크기별 정사각형 수를 빼는 3단계 문항이다.",
    "primaryMethod": "높이 $1, 2, 3$별로 가능한 가로폭에서 ${}_m\\mathrm{C}_2$로 직사각형 수를 합산한 뒤 정사각형 $18$개를 제외한다.",
    "decisiveStep": "높이 $2, 3$인 직사각형이 걸쳐 있는 행 중 최소 가로 칸 수($4$칸, $3$칸)를 기준으로 조합을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXCLUDE_SQUARE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "image": "assets/images/26_광양제철고_1학기_기말_고1_유사5/q13-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-195",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "연립이차방정식 활용",
    "tags": [
      "연립이차방정식",
      "직사각형",
      "넓이"
    ],
    "content": "둘레의 길이가 $34$인 직사각형 $ABCD$가 있다. 가로의 길이를 $2$만큼 늘이고 세로의 길이를 $3$만큼 줄여 만든 직사각형의 대각선의 길이가 $\\sqrt{146}$일 때, 처음 직사각형 $ABCD$의 넓이는? (단, 처음 직사각형의 가로 길이는 세로 길이보다 길다.) [5.3점]",
    "choices": [
      "$60$",
      "$66$",
      "$72$",
      "$75$",
      "$78$"
    ],
    "answer": "③",
    "solution": "처음 직사각형의 가로 길이를 $x$, 세로 길이를 $y$ ($x>y>3$)라 하면 둘레 조건에서\n$2(x+y)=34 \\Rightarrow x+y=17$, 즉 $y=17-x$\n변형된 직사각형의 대각선 길이 조건에서\n$(x+2)^2+(y-3)^2=146$\n$y=17-x$를 대입하면\n$(x+2)^2+(14-x)^2=146$\n$2x^2-24x+200=146$\n$x^2-12x+27=0$\n$(x-3)(x-9)=0$\n$x>y$이므로 $x=9, y=8$이다.\n따라서 처음 직사각형 $ABCD$의 넓이는 $9\\times 8=72$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레와 변형 후 대각선 조건으로 연립이차방정식을 세우고 $x>y$ 조건으로 해를 특정해 넓이를 구하는 3단계 문항이다.",
    "primaryMethod": "$x+y=17$과 $(x+2)^2+(y-3)^2=146$을 연립해 $x=9, y=8$을 구하고 넓이 $xy$를 계산한다.",
    "decisiveStep": "이차방정식 $(x-3)(x-9)=0$의 두 근 중 가로가 세로보다 길다는 조건으로 $x=9$를 선택하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGORAS_DIAGONAL"
    ],
    "conditionKeys": [
      "COND_WIDTH_GT_HEIGHT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "이웃하는 순열",
    "tags": [
      "순열",
      "조합",
      "이웃"
    ],
    "content": "남학생 $5$명, 여학생 $3$명을 일렬로 세우려고 한다. 여학생 $3$명은 서로 이웃하고, 남학생은 $2$명, $3$명으로 나누어 각각 이웃하되 $5$명의 남학생이 모두 이웃하지는 않도록 세우는 방법의 수는? [5점]",
    "choices": [
      "$480$",
      "$720$",
      "$960$",
      "$1200$",
      "$1440$"
    ],
    "answer": "⑤",
    "solution": "먼저 남학생 $5$명을 $2$명과 $3$명의 두 묶음으로 나누는 방법의 수는 ${}_5\\mathrm{C}_2=10$이다.\n$2$명 묶음 내 배열은 $2!$, $3$명 묶음 내 배열은 $3!$, 여학생 $3$명 묶음 내 배열은 $3!$이다.\n이제 (남$2$), (남$3$), (여$3$)의 세 묶음을 일렬로 세울 때 남학생 묶음끼리 이웃하지 않으려면 여학생 묶음이 반드시 가운데에 와야 하므로 묶음 배열 순서는 $2$가지이다.\n따라서 구하는 방법의 수는\n$10\\times 2!\\times 3!\\times 3!\\times 2=10\\times 2\\times 6\\times 6\\times 2=1440$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남학생 5명을 크기가 다른 2·3명 묶음으로 분할한 뒤 여학생 묶음을 사이에 배치해 남학생 전체 이웃을 막는 3단계 문항이다.",
    "primaryMethod": "${}_5\\mathrm{C}_2$로 남학생 조를 나눈 뒤 세 묶음 중 여학생 조가 가운데 오도록 $2$가지로 배치하고 각 조 내부 순열을 곱한다.",
    "decisiveStep": "남학생 2명 조와 3명 조가 서로 이웃하지 않으려면 여학생 조가 반드시 중앙에 배치되어야 함을 파악하는 단계",
    "crossConceptKeys": [
      "CC_PARTITION_TO_PERM"
    ],
    "conditionKeys": [
      "COND_ALL_BOYS_NOT_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "경우의 수와 조합",
    "tags": [
      "순서쌍",
      "복원추출",
      "경우나누기"
    ],
    "content": "$1$부터 $5$까지의 자연수가 하나씩 적힌 $5$개의 공이 들어 있는 상자에서 공을 한 개 꺼내어 적힌 수를 확인한 뒤 다시 넣는다. 이 시행을 $5$번 반복할 때, $i$번째로 꺼낸 공에 적힌 수를 $a_i$ ($i=1, 2, 3, 4, 5$)라 하자. 다음 두 조건을 모두 만족시키는 순서쌍 $(a_1, a_2, a_3, a_4, a_5)$의 개수는? [5.4점]<br><div class='note-box'>(가) $a_1+a_2+a_3=5$<br>(나) $a_1<a_4<a_5$</div>",
    "choices": [
      "$19$",
      "$22$",
      "$25$",
      "$28$",
      "$31$"
    ],
    "answer": "③",
    "solution": "조건 (가) $a_1+a_2+a_3=5$를 만족시키는 자연수 $a_1$은 $1, 2, 3$만 가능하다.\n(i) $a_1=1$일 때: $a_2+a_3=4$에서 $(a_2, a_3)$는 $(1,3), (2,2), (3,1)$의 $3$가지이고, $1<a_4<a_5\\le 5$에서 $(a_4, a_5)$는 $\\{2, 3, 4, 5\\}$ 중 $2$개를 택하는 ${}_4\\mathrm{C}_2=6$가지이므로 $3\\times 6=18$가지\n(ii) $a_1=2$일 때: $a_2+a_3=3$에서 $(a_2, a_3)$는 $(1,2), (2,1)$의 $2$가지이고, $2<a_4<a_5\\le 5$에서 $(a_4, a_5)$는 $\\{3, 4, 5\\}$ 중 $2$개를 택하는 ${}_3\\mathrm{C}_2=3$가지이므로 $2\\times 3=6$가지\n(iii) $a_1=3$일 때: $a_2+a_3=2$에서 $(a_2, a_3)$는 $(1,1)$의 $1$가지이고, $3<a_4<a_5\\le 5$에서 $(a_4, a_5)$는 $\\{4, 5\\}$ 중 $2$개를 택하는 ${}_2\\mathrm{C}_2=1$가지이므로 $1\\times 1=1$가지\n따라서 구하는 순서쌍의 개수는 $18+6+1=25$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 조건에 공통으로 관여하는 변수 $a_1$을 기준으로 경우를 나누고 각 경우마다 부정방정식 해와 대소 조합을 곱하는 4단계 고난도 문항이다.",
    "primaryMethod": "공통 변수 $a_1=1, 2, 3$별로 $(a_2, a_3)$ 순서쌍 수와 $(a_4, a_5)$ 조합 수 ${}_{5-a_1}\\mathrm{C}_2$를 곱해 더한다.",
    "decisiveStep": "$a_1$이 조건 (가)와 (나)를 동시에 연결하는 매개 변수임을 파악해 $a_1$ 기준으로 분류하는 단계",
    "crossConceptKeys": [
      "CC_COUNTING_SUM_AND_ORDER"
    ],
    "conditionKeys": [
      "COND_SHARED_PIVOT_VAR",
      "COND_STRICT_INEQ"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 곱셈과 방정식",
    "tags": [
      "행렬",
      "상삼각행렬",
      "케일리해밀턴아님직접곱"
    ],
    "content": "[서답형 1]<br>행렬 $X=\\begin{pmatrix}a&1\\\\0&b\\end{pmatrix}$가 등식 $(X-E)(X-2E)(X-4E)=O$를 만족시킬 때, 이와 같은 행렬 $X$를 모두 구하는 풀이 과정과 답을 쓰시오. [7점]",
    "choices": [],
    "answer": "$\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}, \\begin{pmatrix}1&1\\\\0&4\\end{pmatrix}, \\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}, \\begin{pmatrix}2&1\\\\0&4\\end{pmatrix}, \\begin{pmatrix}4&1\\\\0&1\\end{pmatrix}, \\begin{pmatrix}4&1\\\\0&2\\end{pmatrix}$",
    "solution": "$X-kE=\\begin{pmatrix}a-k&1\\\\0&b-k\\end{pmatrix}$이므로 $(X-E)(X-2E)(X-4E)$의 $(1,1)$ 성분은 $(a-1)(a-2)(a-4)$, $(2,2)$ 성분은 $(b-1)(b-2)(b-4)$이다.\n영행렬 $O$와 같으려면 $a\\in\\{1, 2, 4\\}$, $b\\in\\{1, 2, 4\\}$이어야 한다.\n세 인수는 모두 $X$와 단위행렬 $E$의 일차식이므로 곱하는 순서를 바꾸어도 된다.\n(i) $a=b$이면 $X-aE$를 가장 먼저 곱한다. 나머지 두 수를 $c,d$라 할 때 곱의 $(1,2)$ 성분은 $(a-c)(a-d)$이다. $a=1,2,4$에 따라 각각 $3,-2,6$이므로 영행렬이 될 수 없다.\n(ii) $a\\ne b$이면\n$(X-aE)(X-bE)=\\begin{pmatrix}0&1\\\\0&b-a\\end{pmatrix}\\begin{pmatrix}a-b&1\\\\0&0\\end{pmatrix}=O$\n이므로 나머지 인수를 곱해도 영행렬이다.\n따라서 주어진 행렬 $X$에서 $(a,b)$가 $(1,2),(1,4),(2,1),(2,4),(4,1),(4,2)$인 여섯 행렬이 답이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상삼각행렬의 대각성분으로 후보 $a, b$를 좁힌 뒤 $(1,2)$ 성분이 $1$일 때 $a=b$ 경우가 제외됨을 직접 곱으로 판별하는 3단계 문항이다.",
    "primaryMethod": "대각성분 조건으로 $a, b\\in\\{1,2,4\\}$를 구하고 $a=b$와 $a\\ne b$일 때 $(1,2)$ 성분이 $0$인지 검증한다.",
    "decisiveStep": "$(1,2)$ 성분이 $1$이므로 $a=b$일 때 $O$가 되지 않고 $a\\ne b$인 $6$개만 성립함을 증명하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ZERO_MATRIX"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-203",
    "problemTypeKey": "PT_H1_MATRIX_EQUATION",
    "templateKey": "TPL_H1_MATRIX_EQUATION_STRUCTURAL"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "절댓값 부등식",
    "tags": [
      "절댓값",
      "일차부등식",
      "구간분할"
    ],
    "content": "[서답형 2]<br>부등식 $\\sqrt{4x^2-4x+1}+|x+2|\\le 2x+5$를 만족시키는 $x$의 값의 범위를 구하는 풀이 과정과 답을 쓰시오. [7점]",
    "choices": [],
    "answer": "$-\\dfrac{2}{3}\\le x\\le 4$",
    "solution": "$\\sqrt{4x^2-4x+1}=\\sqrt{(2x-1)^2}=|2x-1|$이므로 주어진 부등식은 $|2x-1|+|x+2|\\le 2x+5$이다.\n(i) $x<-2$일 때: $-(2x-1)-(x+2)\\le 2x+5 \\Rightarrow -3x-1\\le 2x+5 \\Rightarrow 5x\\ge -6 \\Rightarrow x\\ge -\\dfrac{6}{5}$\n$x<-2$와 공통 범위가 없으므로 해가 없다.\n(ii) $-2\\le x<\\dfrac{1}{2}$일 때: $-(2x-1)+(x+2)\\le 2x+5 \\Rightarrow -x+3\\le 2x+5 \\Rightarrow 3x\\ge -2 \\Rightarrow x\\ge -\\dfrac{2}{3}$\n공통 범위는 $-\\dfrac{2}{3}\\le x<\\dfrac{1}{2}$이다.\n(iii) $x\\ge \\dfrac{1}{2}$일 때: $(2x-1)+(x+2)\\le 2x+5 \\Rightarrow 3x+1\\le 2x+5 \\Rightarrow x\\le 4$\n공통 범위는 $\\dfrac{1}{2}\\le x\\le 4$이다.\n(i)~(iii)을 합하면 구하는 $x$의 값의 범위는 $-\\dfrac{2}{3}\\le x\\le 4$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 완전제곱식을 절댓값 $|2x-1|$로 바꾼 뒤 경계값 $-2, 1/2$로 3개 구간을 나누어 푸는 3단계 문항이다.",
    "primaryMethod": "$\\sqrt{(2x-1)^2}=|2x-1|$로 정리하고 $x=-2, \\frac{1}{2}$를 기준으로 세 구간을 나누어 부등식을 푼다.",
    "decisiveStep": "각 구간에서 구한 부등식 해와 해당 구간의 전제 범위 사이의 교집합을 정확히 취한 뒤 합치는 단계",
    "crossConceptKeys": [
      "CC_RADICAL_TO_ABS"
    ],
    "conditionKeys": [
      "COND_INTERVAL_INTERSECTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-178",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "삼차방정식의 근과 계수의 관계",
    "tags": [
      "삼차방정식",
      "근과계수의관계",
      "인수정리"
    ],
    "content": "[서답형 3]<br>삼차방정식 $x^3-5x^2+3x+1=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, 삼차식 $f(x)=(x-1)^3+p(x-1)^2+q(x-1)+r$이<br>$f\\left(\\dfrac{2\\alpha-3\\beta-3\\gamma}{\\alpha}\\right)=f\\left(\\dfrac{2\\beta-3\\gamma-3\\alpha}{\\beta}\\right)=f\\left(\\dfrac{2\\gamma-3\\alpha-3\\beta}{\\gamma}\\right)=7$<br>을 만족시킨다. 세 상수 $p, q, r$에 대하여 $p+q+r$의 값을 구하는 풀이 과정과 답을 쓰시오. [8점]",
    "choices": [],
    "answer": "$-426$",
    "solution": "삼차방정식 $x^3-5x^2+3x+1=0$의 세 근의 합은 $\\alpha+\\beta+\\gamma=5$이다.\n따라서 $\\beta+\\gamma=5-\\alpha$이므로\n$\\dfrac{2\\alpha-3\\beta-3\\gamma}{\\alpha}=\\dfrac{2\\alpha-3(5-\\alpha)}{\\alpha}=\\dfrac{5\\alpha-15}{\\alpha}=5-\\dfrac{15}{\\alpha}$\n마찬가지로 나머지 두 식도 각각 $5-\\dfrac{15}{\\beta}$, $5-\\dfrac{15}{\\gamma}$이다.\n$t=5-\\dfrac{15}{x}$라 하면 $x=\\dfrac{15}{5-t}$ ($t\\ne 5$)이고, 이를 $x^3-5x^2+3x+1=0$에 대입하여 정리하면\n$\\left(\\dfrac{15}{5-t}\\right)^3-5\\left(\\dfrac{15}{5-t}\\right)^2+3\\left(\\dfrac{15}{5-t}\\right)+1=0$\n$3375-1125(5-t)+45(5-t)^2+(5-t)^3=0$\n$-t^3+60t^2+600t-1000=0$\n$t^3-60t^2-600t+1000=0$\n$f(t)-7$은 최고차항의 계수가 $1$인 삼차식이고 $5-\\dfrac{15}{\\alpha}, 5-\\dfrac{15}{\\beta}, 5-\\dfrac{15}{\\gamma}$를 세 근으로 가지므로\n$f(t)-7=t^3-60t^2-600t+1000$\n양변에 $t=2$를 대입하면\n$f(2)-7=(2-1)^3+p(2-1)^2+q(2-1)+r-7=1+p+q+r-7=p+q+r-6$\n우변은 $2^3-60\\cdot 2^2-600\\cdot 2+1000=8-240-1200+1000=-432$이다.\n따라서 $p+q+r-6=-432$이므로 $p+q+r=-426$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 근의 합으로 분수 인자를 $5-\\frac{15}{\\alpha}$로 일변수화한 뒤 치환 방정식과 인수정리를 결합해 $f(2)$로 $p+q+r$을 구하는 4단계 고난도 문항이다.",
    "primaryMethod": "$\\beta+\\gamma=5-\\alpha$로 대입 인자를 $5-\\frac{15}{\\alpha}$로 바꾸고 $x=\\frac{15}{5-t}$ 치환으로 $f(t)-7$을 결정한다.",
    "decisiveStep": "$f(2)=1+p+q+r$임을 이용해 계수 $p, q, r$을 일일이 전개하지 않고 $p+q+r$을 바로 구하는 단계",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM_POLY"
    ],
    "conditionKeys": [
      "COND_LEADING_COEFF_1"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-172",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  }
];
