window.examTitle = "26_금당고_1학기_기말_고1_유사4";
window.examDisplayTitle = "2026 금당고 1학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_금당고_1학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1final/26_금당고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    1,
    4,
    3,
    5,
    1,
    4,
    2,
    2,
    3,
    4,
    1,
    3,
    3,
    4,
    5
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "삼차방정식",
    "tags": [
      "삼차방정식",
      "인수분해",
      "절댓값"
    ],
    "content": "삼차방정식 $x^3+2x^2-15x=0$의 세 근 중 양수인 근과 음수인 근의 절댓값의 합은? [4.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "좌변을 인수분해하면\n$x(x^2+2x-15)=0$\n$x(x+5)(x-3)=0$\n세 근은 $x=0$ 또는 $x=-5$ 또는 $x=3$이다.\n양수인 근은 $3$, 음수인 근은 $-5$이므로 절댓값의 합은 $|3|+|-5|=3+5=8$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식을 인수분해하여 세 근을 구한 뒤 양근과 음근의 절댓값을 합하는 1단계 문항이다.",
    "primaryMethod": "$x$로 묶어 이차식을 인수분해한 뒤 $0$이 아닌 두 근의 절댓값을 더한다.",
    "decisiveStep": "음수인 근 $-5$에 절댓값을 씌워 양근 $3$과 더하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-172",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.5,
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
    "content": "연립부등식 $\\begin{cases}5x-7\\le 3x+3\\\\2x+5>x-1\\end{cases}$을 만족시키는 정수 $x$ 중 음이 아닌 정수의 개수는? [4.5점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "첫째 부등식 $5x-7\\le 3x+3$에서 $2x\\le 10$, 즉 $x\\le 5$이다.\n둘째 부등식 $2x+5>x-1$에서 $x>-6$이다.\n공통 범위는 $-6<x\\le 5$이고, 이 중 음이 아닌 정수는 $0, 1, 2, 3, 4, 5$의 $6$개이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립일차부등식의 공통 범위에서 음이 아닌 정수($0$ 포함)의 개수를 세는 1단계 문항이다.",
    "primaryMethod": "두 일차부등식을 각각 풀어 공통 범위 $-6<x\\le 5$를 구한 뒤 $0\\le x\\le 5$인 정수를 센다.",
    "decisiveStep": "음이 아닌 정수 조건에 $0$을 포함해 $0$부터 $5$까지 $6$개를 세는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_NEGATIVE_INT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "절댓값 부등식",
    "tags": [
      "절댓값",
      "일차부등식",
      "정수해"
    ],
    "content": "부등식 $1\\le |x+2|<4$를 만족시키는 모든 정수 $x$의 값의 합은? [4.5점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "$1\\le |x+2|<4$이므로\n$-4<x+2\\le -1$ 또는 $1\\le x+2<4$\n각 변에서 $2$를 빼면\n$-6<x\\le -3$ 또는 $-1\\le x<2$\n따라서 정수 $x$는 $-5, -4, -3, -1, 0, 1$이고, 그 합은\n$(-5)+(-4)+(-3)+(-1)+0+1=-12$이다.",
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
    "difficultyReason": "양쪽 경계가 있는 절댓값 부등식을 두 구간으로 풀어 등호 포함 여부를 구분해 정수 합을 구하는 2단계 문항이다.",
    "primaryMethod": "$1\\le |x+2|<4$를 $-4<x+2\\le -1$ 또는 $1\\le x+2<4$로 풀어 정수 해를 합산한다.",
    "decisiveStep": "좌측 등호($1\\le$)와 우측 등호 미포함($<4$)을 정확히 구분해 경계 정수를 가리는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.5,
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
    "category": "이차부등식",
    "tags": [
      "이차부등식",
      "해가주어진이차부등식"
    ],
    "content": "이차부등식 $x^2+ax+b<0$의 해가 $-3<x<2$일 때, 이차부등식 $x^2+bx+5a<0$을 만족시키는 정수 $x$의 개수는? (단, $a, b$는 상수이다.) [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "해가 $-3<x<2$이고 $x^2$의 계수가 $1$인 이차부등식은\n$(x+3)(x-2)<0 \\Rightarrow x^2+x-6<0$\n계수를 비교하면 $a=1$, $b=-6$이다.\n이를 $x^2+bx+5a<0$에 대입하면\n$x^2-6x+5<0 \\Rightarrow (x-1)(x-5)<0$\n해는 $1<x<5$이므로 정수 $x$는 $2, 3, 4$의 $3$개이다.",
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
    "difficultyReason": "이차부등식의 해로 계수 $a, b$를 복원한 뒤 계수가 바뀐 새 이차부등식을 풀어 정수 개수를 구하는 2단계 문항이다.",
    "primaryMethod": "$(x+3)(x-2)<0$ 전개식으로 $a=1, b=-6$을 구하고 $x^2-6x+5<0$을 푼다.",
    "decisiveStep": "복원한 $a, b$를 두 번째 이차부등식에 대입해 인수분해 $(x-1)(x-5)<0$을 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_STRICT_INEQ"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "순열과 조합",
    "tags": [
      "순열",
      "조합",
      "방정식"
    ],
    "content": "등식 ${}_n\\mathrm{P}_2+3\\cdot {}_n\\mathrm{C}_2=75$를 만족시키는 자연수 $n$에 대하여 ${}_{n+1}\\mathrm{C}_3$의 값은? (단, $n\\ge 2$) [4.6점]",
    "choices": [
      "$20$",
      "$28$",
      "$35$",
      "$42$",
      "$56$"
    ],
    "answer": "③",
    "solution": "${}_n\\mathrm{P}_2=n(n-1)$, ${}_n\\mathrm{C}_2=\\dfrac{n(n-1)}{2}$이므로\n$n(n-1)+\\dfrac{3}{2}n(n-1)=75$\n$\\dfrac{5}{2}n(n-1)=75$\n$n(n-1)=30=6\\times 5$\n$n\\ge 2$인 자연수이므로 $n=6$이다.\n따라서 ${}_{7}\\mathrm{C}_3=\\dfrac{7\\times 6\\times 5}{3\\times 2\\times 1}=35$이다.",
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
    "difficultyReason": "순열·조합 관계식으로 자연수 $n$을 구한 뒤 ${}_{n+1}\\mathrm{C}_3$ 값을 계산하는 2단계 문항이다.",
    "primaryMethod": "${}_n\\mathrm{P}_2$와 ${}_n\\mathrm{C}_2$를 $n(n-1)$로 나타내어 $n=6$을 구하고 ${}_7\\mathrm{C}_3$을 계산한다.",
    "decisiveStep": "$\\frac{5}{2}n(n-1)=75$에서 $n=6$을 얻고 ${}_{n+1}\\mathrm{C}_3={}_7\\mathrm{C}_3$으로 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_N_GE_2"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-193",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "서로 같은 행렬",
    "tags": [
      "행렬",
      "서로같은행렬",
      "이차방정식"
    ],
    "content": "등식 $\\begin{pmatrix}2a-b&a+b\\\\c^2-4&5\\end{pmatrix}=\\begin{pmatrix}4&5\\\\3c&5\\end{pmatrix}$이 성립할 때, $a+b+c$의 값은? (단, $a, b$는 상수이고 $c>0$이다.) [4.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "서로 같은 행렬의 정의에 의하여 대응하는 성분이 각각 같으므로\n$2a-b=4$, $a+b=5$, $c^2-4=3c$\n앞의 두 식을 더하면 $3a=9 \\Rightarrow a=3$, $b=2$이다.\n$c^2-3c-4=0$에서 $(c-4)(c+1)=0$이므로 $c=4$ 또는 $c=-1$이다.\n$c>0$이므로 $c=4$이다.\n따라서 $a+b+c=3+2+4=9$이다.",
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
    "difficultyReason": "행렬 상등 조건으로 $a, b$ 연립방정식과 $c$ 이차방정식을 풀고 $c>0$ 조건을 적용하는 2단계 문항이다.",
    "primaryMethod": "$(1,1), (1,2)$ 성분에서 $a, b$를 연립해 구하고 $(2,1)$ 성분의 이차방정식에서 양수 $c$를 택한다.",
    "decisiveStep": "$c^2-3c-4=0$의 두 근 중 $c>0$ 조건으로 $c=4$를 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_C"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-199",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_EQUALITY"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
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
    "category": "행렬의 곱셈",
    "tags": [
      "행렬",
      "행렬곱",
      "성분의합"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}3&-2\\\\1&5\\end{pmatrix}$, $B=\\begin{pmatrix}2\\\\y\\end{pmatrix}$에 대하여 행렬 $AB$의 모든 성분의 합이 $17$일 때, 상수 $y$의 값은? [4.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$AB=\\begin{pmatrix}3&-2\\\\1&5\\end{pmatrix}\\begin{pmatrix}2\\\\y\\end{pmatrix}=\\begin{pmatrix}6-2y\\\\2+5y\\end{pmatrix}$\n행렬 $AB$의 모든 성분의 합이 $17$이므로\n$(6-2y)+(2+5y)=17$\n$3y+8=17$\n$3y=9 \\Rightarrow y=3$",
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
    "difficultyReason": "$(2\\times 2)$와 $(2\\times 1)$ 행렬의 곱 $AB$를 계산하고 성분 합 조건으로 미지수 $y$를 역산하는 2단계 문항이다.",
    "primaryMethod": "$AB$를 $(2\\times 1)$ 열행렬로 구한 뒤 두 성분의 합이 $17$이라는 일차방정식을 푼다.",
    "decisiveStep": "행렬 곱 $AB=\\begin{pmatrix}6-2y\\\\2+5y\\end{pmatrix}$의 두 성분을 정확히 구해 합산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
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
    "category": "연립이차방정식과 곱셈공식",
    "tags": [
      "연립방정식",
      "곱셈공식",
      "절댓값"
    ],
    "content": "연립방정식 $\\begin{cases}x-y=3\\\\x^2+y^2=29\\end{cases}$를 만족시키는 실수 $x, y$에 대하여 $|x^3+y^3|$의 값은? [4.7점]",
    "choices": [
      "$91$",
      "$105$",
      "$119$",
      "$133$",
      "$147$"
    ],
    "answer": "④",
    "solution": "$(x-y)^2=x^2-2xy+y^2$에서 $9=29-2xy$이므로 $xy=10$이다.\n$(x+y)^2=x^2+2xy+y^2=29+20=49$이므로 $x+y=\\pm 7$이다.\n따라서\n$x^3+y^3=(x+y)(x^2-xy+y^2)=(\\pm 7)(29-10)=\\pm 133$\n이므로 $|x^3+y^3|=133$이다.",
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
    "difficultyReason": "연립방정식에서 $xy$와 $x+y$를 대칭식 변형으로 구해 $|x^3+y^3|$ 값을 계산하는 2단계 문항이다.",
    "primaryMethod": "$x-y=3$과 $x^2+y^2=29$로 $xy=10$과 $x+y=\\pm 7$을 구한 뒤 세제곱 합 공식에 대입한다.",
    "decisiveStep": "$(x+y)^2=49$에서 $x+y=\\pm 7$임을 구해 $(x+y)(x^2-xy+y^2)$에 적용하는 단계",
    "crossConceptKeys": [
      "CC_POLY_IDENTITIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.7,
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
    "category": "절댓값 부등식",
    "tags": [
      "절댓값",
      "일차부등식",
      "구간분할"
    ],
    "content": "부등식 $2|x+2|+|x-1|\\le 9$의 해가 $a\\le x\\le b$일 때, $b-a$의 값은? (단, $a, b$는 상수이다.) [4.7점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "(i) $x<-2$일 때: $-2(x+2)-(x-1)\\le 9 \\Rightarrow -3x-3\\le 9 \\Rightarrow x\\ge -4$\n공통 범위는 $-4\\le x<-2$이다.\n(ii) $-2\\le x<1$일 때: $2(x+2)-(x-1)\\le 9 \\Rightarrow x+5\\le 9 \\Rightarrow x\\le 4$\n공통 범위는 $-2\\le x<1$이다.\n(iii) $x\\ge 1$일 때: $2(x+2)+(x-1)\\le 9 \\Rightarrow 3x+3\\le 9 \\Rightarrow x\\le 2$\n공통 범위는 $1\\le x\\le 2$이다.\n(i)~(iii)을 합하면 $-4\\le x\\le 2$이므로 $a=-4, b=2$이다.\n따라서 $b-a=2-(-4)=6$이다.",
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
    "difficultyReason": "두 절댓값의 영점 $-2, 1$을 기준으로 세 구간으로 나누어 일차부등식을 풀고 해의 구간 길이를 구하는 3단계 문항이다.",
    "primaryMethod": "$x<-2$, $-2\\le x<1$, $x\\ge 1$의 세 구간에서 절댓값을 풀어 해 $-4\\le x\\le 2$를 얻는다.",
    "decisiveStep": "세 구간에서 구한 해를 각각 전제 구간과 교집합한 뒤 합쳐 $-4\\le x\\le 2$를 얻는 단계",
    "crossConceptKeys": [],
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.7,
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
      "짝수",
      "활용"
    ],
    "content": "연속하는 세 짝수의 합이 $52$보다 크고 $60$보다 작을 때, 이 세 짝수 중 가장 큰 수와 가장 작은 수의 곱은? [4.7점]",
    "choices": [
      "$288$",
      "$320$",
      "$360$",
      "$396$",
      "$440$"
    ],
    "answer": "②",
    "solution": "연속하는 세 짝수를 $2k-2, 2k, 2k+2$ ($k$는 자연수)라 하면 세 수의 합은 $6k$이다.\n$52<6k<60$\n$\\dfrac{26}{3}<k<10$\n이를 만족시키는 자연수는 $k=9$뿐이므로 세 짝수는 $16, 18, 20$이다.\n따라서 가장 큰 수와 가장 작은 수의 곱은 $20\\times 16=320$이다.",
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
    "difficultyReason": "연속하는 세 짝수를 $2k-2, 2k, 2k+2$로 놓아 연립부등식으로 유일한 정수 $k$를 구하고 양 끝 수의 곱을 계산하는 2단계 문항이다.",
    "primaryMethod": "세 짝수의 합 $6k$에 $52<6k<60$을 적용해 $k=9$를 구하고 $16\\times 20$을 계산한다.",
    "decisiveStep": "$\\frac{26}{3}<k<10$을 만족하는 유일한 정수 $k=9$를 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONSECUTIVE_EVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.7,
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
    "category": "순열과 조합의 구분",
    "tags": [
      "순열",
      "조합",
      "상자분배"
    ],
    "content": "서로 다른 $5$개의 상자 $A, B, C, D, E$에 공 $3$개를 넣으려고 한다. 각 상자에 많아야 공 $1$개를 넣고 상자 $E$에는 공을 넣지 않을 때, 서로 다른 공 $3$개를 넣는 경우의 수를 $a$, 똑같은 공 $3$개를 넣는 경우의 수를 $b$라 하자. $a-b$의 값은? [4.7점]",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "③",
    "solution": "상자 $E$를 제외한 $4$개의 상자 $A, B, C, D$에 각 상자당 최대 $1$개씩 공 $3$개를 넣어야 한다.\n서로 다른 공 $3$개를 넣는 경우의 수는 $4$개의 상자 중 $3$개를 택하여 일렬로 배열하는 순열의 수와 같으므로 $a={}_4\\mathrm{P}_3=24$이다.\n똑같은 공 $3$개를 넣는 경우의 수는 $4$개의 상자 중 $3$개를 택하는 조합의 수와 같으므로 $b={}_4\\mathrm{C}_3=4$이다.\n따라서 $a-b=24-4=20$이다.",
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
    "difficultyReason": "제외 상자 $E$를 빼고 남은 $4$개 상자에 대해 구별되는 공(순열)과 구별 안 되는 공(조합)의 차이를 계산하는 3단계 문항이다.",
    "primaryMethod": "$E$를 제외한 $4$개 상자에 대해 $a={}_4\\mathrm{P}_3$, $b={}_4\\mathrm{C}_3$으로 계산한 뒤 $a-b$를 구한다.",
    "decisiveStep": "공의 구별 여부에 따라 순열 ${}_4\\mathrm{P}_3$과 조합 ${}_4\\mathrm{C}_3$을 정확히 대응시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_MOST_ONE_PER_BOX",
      "COND_EXCLUDE_BOX_E"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-193",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "경우의 수와 도로망",
    "tags": [
      "경우의수",
      "합의법칙",
      "곱의법칙"
    ],
    "content": "네 지역 $A, B, C, D$를 연결하는 도로망에서 $A$와 $B$ 사이에는 $3$개, $A$와 $D$ 사이에는 $2$개, $B$와 $D$ 사이에는 $2$개, $B$와 $C$ 사이에는 $2$개, $D$와 $C$ 사이에는 $3$개의 길이 있다($A$와 $C$를 직접 잇는 길은 없다). $A$지역을 출발하여 각 지역을 두 번 이상 지나지 않으면서 $C$지역으로 가는 방법의 수는? [4.8점]",
    "choices": [
      "$28$",
      "$32$",
      "$35$",
      "$38$",
      "$42$"
    ],
    "answer": "④",
    "solution": "각 지역을 두 번 이상 지나지 않고 $A$에서 $C$로 가는 경로는 다음 $4$가지로 나뉜다.\n(i) $A \\to B \\to C$: $3\\times 2=6$가지\n(ii) $A \\to D \\to C$: $2\\times 3=6$가지\n(iii) $A \\to B \\to D \\to C$: $3\\times 2\\times 3=18$가지\n(iv) $A \\to D \\to B \\to C$: $2\\times 2\\times 2=8$가지\n따라서 구하는 방법의 수는 $6+6+18+8=38$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "네 지역 사이 여섯 쌍의 도로 수와 중복 방문 제한이 발문에 모두 주어졌다."
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복 방문 금지 조건 아래 가능한 4개 단순 경로로 분류해 곱의 법칙과 합의 법칙을 적용하는 3단계 문항이다.",
    "primaryMethod": "$A\\to B\\to C$, $A\\to D\\to C$, $A\\to B\\to D\\to C$, $A\\to D\\to B\\to C$의 4가지 경로별로 도로 수를 곱해 더한다.",
    "decisiveStep": "$B$와 $D$ 사이 왕복을 포함한 $4$가지 단순 경로를 빠짐없이 나열하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NO_REVISIT_NODE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.8,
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
    "category": "조합의 활용",
    "tags": [
      "조합",
      "여사건",
      "특정원소포함"
    ],
    "content": "남학생 $5$명, 여학생 $5$명 중에서 $4$명의 위원을 선출하려고 한다. 다음 각 경우의 수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.8점]<br><div class='note-box'>(가) 남학생 $2$명, 여학생 $2$명을 뽑는 경우의 수는 $a$이다.<br>(나) 남학생과 여학생을 각각 적어도 $1$명씩 뽑는 경우의 수는 $b$이다.<br>(다) 여학생 중 특정한 $2$명이 반드시 포함되도록 선출하는 경우의 수는 $c$이다.</div>",
    "choices": [
      "$328$",
      "$338$",
      "$348$",
      "$356$",
      "$364$"
    ],
    "answer": "①",
    "solution": "(가) $a={}_5\\mathrm{C}_2\\times {}_5\\mathrm{C}_2=10\\times 10=100$\n(나) 전체에서 남학생만 $4$명 또는 여학생만 $4$명 뽑는 경우를 제외하면\n$b={}_{10}\\mathrm{C}_4-({}_5\\mathrm{C}_4+{}_5\\mathrm{C}_4)=210-(5+5)=200$\n(다) 특정 여학생 $2$명을 미리 뽑고 나머지 $8$명 중 $2$명을 뽑으면\n$c={}_8\\mathrm{C}_2=28$\n따라서 $a+b+c=100+200+28=328$이다.",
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
    "difficultyReason": "곱의 법칙, 적어도 1명 여사건, 특정 원소 포함 조합의 3가지 조합 계산을 모두 수행해 합산하는 3단계 문항이다.",
    "primaryMethod": "(가)는 ${}_5\\mathrm{C}_2^2$, (나)는 ${}_{10}\\mathrm{C}_4-2\\cdot {}_5\\mathrm{C}_4$, (다)는 ${}_8\\mathrm{C}_2$로 각각 계산한다.",
    "decisiveStep": "여사건(모두 남학생 또는 모두 여학생)과 특정 2명 고정 후 잔여 인원 선택을 정확히 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST_ONE",
      "COND_MUST_INCLUDE_2"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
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
    "category": "연립이차부등식",
    "tags": [
      "연립이차부등식",
      "인수분해",
      "해가없을조건"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-4x-5>0\\\\x^2-(2a+3)x+a^2+3a\\le 0\\end{cases}$이 해를 갖지 않도록 하는 정수 $a$의 개수는? [4.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "첫째 부등식을 인수분해하면 $(x+1)(x-5)>0$이므로 $x<-1$ 또는 $x>5$이다.\n둘째 부등식을 인수분해하면 $(x-a)\\{x-(a+3)\\}\\le 0$이므로 $a\\le x\\le a+3$이다.\n두 해의 공통 부분이 없으려면 닫힌구간 $[a, a+3]$이 $[-1, 5]$ 안에 완전히 포함되어야 하므로\n$-1\\le a$이고 $a+3\\le 5$\n즉 $-1\\le a\\le 2$이다.\n따라서 정수 $a$는 $-1, 0, 1, 2$의 $4$개이다.",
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
    "difficultyReason": "문자 계수 이차부등식을 인수분해하여 수직선 위 두 구간이 겹치지 않을 경계 등호를 판별하는 3단계 문항이다.",
    "primaryMethod": "$(x+1)(x-5)>0$과 $(x-a)(x-a-3)\\le 0$이 겹치지 않도록 $-1\\le a$와 $a+3\\le 5$를 연립한다.",
    "decisiveStep": "열린 범위 $x<-1, x>5$와 닫힌 범위 $a\\le x\\le a+3$의 경계가 같아도 교집합이 없으므로 등호를 포함하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NO_COMMON_SOLUTION",
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-178",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 거듭제곱과 주기성",
    "tags": [
      "행렬",
      "거듭제곱",
      "영행렬",
      "주기성"
    ],
    "content": "행렬 $A=\\begin{pmatrix}0&-1\\\\1&1\\end{pmatrix}$과 이차 단위행렬 $E$에 대하여 다음 조건을 만족시키는 자연수 $m, n$의 모든 순서쌍 $(m, n)$의 개수는? [4.9점]<br><div class='note-box'>(가) $A^m+A^n=O$ (단, $O$는 영행렬)<br>(나) $m, n$은 $60$ 이하의 자연수이다.</div>",
    "choices": [
      "$400$",
      "$500$",
      "$600$",
      "$700$",
      "$900$"
    ],
    "answer": "③",
    "solution": "$A^2=\\begin{pmatrix}0&-1\\\\1&1\\end{pmatrix}\\begin{pmatrix}0&-1\\\\1&1\\end{pmatrix}=\\begin{pmatrix}-1&-1\\\\1&0\\end{pmatrix}$\n$A^3=A^2A=\\begin{pmatrix}-1&-1\\\\1&0\\end{pmatrix}\\begin{pmatrix}0&-1\\\\1&1\\end{pmatrix}=\\begin{pmatrix}-1&0\\\\0&-1\\end{pmatrix}=-E$\n따라서 $A^6=(-E)^2=E$이고, 임의의 자연수 $k$에 대하여 $A^{k+3}=-A^k$이다.\n조건 (가)에서 $A^m=-A^n=A^{n+3}$이므로 $A^m$과 $A^{n+3}$이 같으려면 $m$과 $n+3$을 $6$으로 나눈 나머지가 같아야 한다.\n(이는 $A, A^2, A^3, A^4, A^5, A^6$이 모두 서로 다름에서 성립한다.)\n$1$부터 $60$까지의 자연수 중 $6$으로 나눈 나머지가 $0, 1, 2, 3, 4, 5$인 수는 각각 $10$개씩 있다.\n따라서 $m$의 값에 따라 $m$을 $6$으로 나눈 나머지를 정하면($6$가지, 각 $10$개), $n$은 $m$과 나머지가 $3$ 차이 나는 나머지 클래스에서 자유롭게 고를 수 있으므로($10$개) 구하는 순서쌍의 개수는\n$6\\times 10\\times 10=600$이다.",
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
    "difficultyReason": "행렬 $A$의 $6$주기 성질과 $A^3=-E$를 이용해 $A^m+A^n=O$를 합동식 $m\\equiv n+3\\pmod 6$으로 바꾸어 세는 4단계 고난도 문항이다.",
    "primaryMethod": "$A^3=-E, A^6=E$를 구해 $A^m+A^n=O$를 $m\\equiv n+3\\pmod 6$으로 해석하고 $60$ 이하 자연수 개수를 곱한다.",
    "decisiveStep": "$A^m=-A^n=A^{n+3}$으로부터 $6$으로 나눈 나머지 차가 $3$인 쌍만 성립함을 파악하는 단계",
    "crossConceptKeys": [
      "CC_MODULAR_CLASS_COUNT"
    ],
    "conditionKeys": [
      "COND_ZERO_MATRIX",
      "COND_BOUND_60"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "실계수 사차방정식과 켤레복소수",
    "tags": [
      "사차방정식",
      "켤레복소수",
      "이차함수최솟값"
    ],
    "content": "실수 $a, b, c, d$에 대하여 사차방정식 $x^4+ax^3+bx^2+cx+d=0$의 중복도를 고려하여 센 네 근 중 두 근 $\\alpha, \\beta$가 다음 조건을 만족시킬 때, $a+b+c+d$의 최솟값은? [5점]<br><div class='note-box'>(가) $\\alpha+\\overline{\\alpha}=2$, $\\beta-\\overline{\\beta}=4i$<br>(나) $\\alpha-\\beta$는 $2$가 아닌 실수이다.</div>",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "④",
    "solution": "$\\beta=p+qi$ ($p, q$는 실수)라 하면 조건 (가)에서 $\\beta-\\overline{\\beta}=2qi=4i$이므로 $q=2$, 즉 $\\beta=p+2i$이다.\n조건 (나)에서 $\\alpha-\\beta$가 실수이므로 $\\alpha$의 허수부도 $2$이고, 조건 (가)에서 $\\alpha+\\overline{\\alpha}=2$이므로 $\\alpha$의 실수부는 $1$이다. 즉 $\\alpha=1+2i$이다.\n또한 $\\alpha-\\beta=1-p\\ne 2$이므로 $p\\ne -1$이다.\n사차방정식의 계수가 모두 실수이므로 켤레복소수 $\\overline{\\alpha}=1-2i$와 $\\overline{\\beta}=p-2i$도 근이다.\n따라서 $x^4+ax^3+bx^2+cx+d=(x^2-2x+5)(x^2-2px+p^2+4)$이다.\n양변에 $x=1$을 대입하면\n$1+a+b+c+d=(1-2+5)(1-2p+p^2+4)=4\\{(p-1)^2+4\\}$\n$p\\ne -1$일 때 $p=1$에서 최솟값 $4\\times 4=16$을 가진다.\n따라서 $a+b+c+d$의 최솟값은 $16-1=15$이다.",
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
    "difficultyReason": "복소수의 합·차 조건과 켤레근 성질로 실계수 사차식을 인수분해하고 $x=1$ 대입식으로 이차식 최솟값을 구하는 4단계 고난도 문항이다.",
    "primaryMethod": "$\\alpha=1+2i, \\beta=p+2i$와 켤레근으로 사차식을 $(x^2-2x+5)(x^2-2px+p^2+4)$로 세운 뒤 $x=1$을 대입한다.",
    "decisiveStep": "$a+b+c+d=f(1)-1$임을 이용해 $(p-1)^2+4$의 최솟값을 구하고 $p\\ne -1$ 확인 후 $15$를 도출하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_MIN"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFS",
      "COND_DIFF_NOT_2"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-159",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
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
    "category": "상태 전이 경우의 수",
    "tags": [
      "경우의수",
      "수형도",
      "상태전이"
    ],
    "content": "$1$부터 $4$까지 번호가 각각 하나씩 매겨진 $4$개의 바구니가 있다. $1$부터 $4$까지의 눈이 있는 정사면체 주사위를 던져 나온 눈의 수가 $n$일 때, $n$번 바구니가 비어 있으면 공을 $1$개 넣고, 공이 들어 있으면 그 공을 꺼내는 시행을 한다. 모든 바구니가 비어 있는 상태에서 주사위를 던지기 시작할 때, $5$회째 시행에서 처음으로 공이 들어 있는 바구니가 $3$개가 되는 경우의 수는? [5점]",
    "choices": [
      "$144$",
      "$168$",
      "$192$",
      "$216$",
      "$240$"
    ],
    "answer": "⑤",
    "solution": "$k$회 시행 후 공이 들어 있는 바구니의 개수를 $S_k$라 하자. $S_0=0$이고 매 시행마다 $S_k$는 $1$ 증가하거나 $1$ 감소한다.\n$S_5=3$이면서 처음으로 $3$이 되려면 $S_1, S_2, S_3, S_4$ 중 $3$이 없어야 한다.\n$S_1=1$ ($4$가지)이고, $S_4$는 짝수이면서 $S_5=3$으로 갈 수 있어야 하므로 $S_4=2$뿐이다. 따라서 $S_3$은 $3$이 될 수 없으므로 $S_3=1$이어야 한다.\n가능한 상태 수열 $(S_0, S_1, S_2, S_3, S_4, S_5)$는 다음 두 가지이다.\n(i) $(0, 1, 0, 1, 2, 3)$: $4\\times 1\\times 4\\times 3\\times 2=96$가지\n(ii) $(0, 1, 2, 1, 2, 3)$: $4\\times 3\\times 2\\times 3\\times 2=144$가지\n따라서 구하는 경우의 수는 $96+144=240$이다.",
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
    "difficultyReason": "공 개수 상태 $S_k$의 기우성과 최초 도달 조건을 파악해 가능한 상태 전이 경로 2가지를 찾아 곱의 법칙으로 세는 4단계 고난도 문항이다.",
    "primaryMethod": "상태 수열 $(S_0, S_1, S_2, S_3, S_4, S_5)$에서 $S_3=1, S_4=2$를 확정한 뒤 $S_2=0, 2$의 두 경로로 나누어 계산한다.",
    "decisiveStep": "$3$회째에 $3$이 되는 경로를 제외해 $(0,1,0,1,2,3)$과 $(0,1,2,1,2,3)$만 남기는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FIRST_REACH_3"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-186",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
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
      "행렬식정리",
      "성분계산"
    ],
    "content": "<서·논술형 1><br>$2\\times 2$ 행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=i^2-j+1$이고, $B=\\begin{pmatrix}1&-2\\\\3&2\\end{pmatrix}$라 하자. 등식 $2A+3B-X=4A-B$를 만족시키는 행렬 $X$를 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$\\begin{pmatrix}2&-8\\\\4&2\\end{pmatrix}$",
    "solution": "행렬 $A$의 각 성분을 구하면\n$a_{11}=1^2-1+1=1$, $a_{12}=1^2-2+1=0$, $a_{21}=2^2-1+1=4$, $a_{22}=2^2-2+1=3$\n이므로 $A=\\begin{pmatrix}1&0\\\\4&3\\end{pmatrix}$이다.\n주어진 등식 $2A+3B-X=4A-B$를 $X$에 대하여 정리하면\n$X=4B-2A$\n따라서\n$X=4\\begin{pmatrix}1&-2\\\\3&2\\end{pmatrix}-2\\begin{pmatrix}1&0\\\\4&3\\end{pmatrix}=\\begin{pmatrix}4&-8\\\\12&8\\end{pmatrix}-\\begin{pmatrix}2&0\\\\8&6\\end{pmatrix}=\\begin{pmatrix}2&-8\\\\4&2\\end{pmatrix}$",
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
    "difficultyReason": "성분 일반항으로 $2\\times 2$ 행렬 $A$를 구하고 일차행렬방정식을 $X=4B-2A$로 정리해 계산하는 2단계 서술형 문항이다.",
    "primaryMethod": "$a_{ij}=i^2-j+1$로 $A$를 먼저 구한 뒤 $X=4B-2A$에 대입해 성분을 계산한다.",
    "decisiveStep": "일차행렬방정식을 $X=4B-2A$로 먼저 정리한 뒤 실수배와 뺄셈을 수행하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-200",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "조 편성과 분배",
    "tags": [
      "조합",
      "분할분배",
      "수용인원제한"
    ],
    "content": "<서·논술형 2><br>어느 캠핑장의 텐트 $A, B, C$는 최대 수용 인원이 각각 $2$명, $2$명, $4$명이다. 모든 텐트에는 어른 없이 어린이만 들어갈 수 없고, 들어가는 순서와 자리 배치는 고려하지 않을 때, 어른 $3$명과 어린이 $3$명이 동시에 각 텐트에 들어가는 방법의 수를 풀이와 함께 상세하게 서술하시오. (단, 비어 있는 텐트가 있을 수 있다.) [7점]",
    "choices": [],
    "answer": "$102$",
    "solution": "어른 $3$명이 텐트 $A, B, C$에 들어가는 인원수 $(n_A, n_B, n_C)$에 따라 경우를 나누고, 각 텐트의 남은 정원 범위에서 어린이 $3$명을 배정한다.\n(i) $(2, 0, 1)$ 또는 $(0, 2, 1)$: 각각 어른 배정은 ${}_3\\mathrm{C}_2=3$가지, 남은 자리는 $C$에 $3$자리뿐이므로 어린이는 모두 $C$에 들어가는 $1$가지씩 $\\Rightarrow 2\\times (3\\times 1)=6$가지\n(ii) $(1, 1, 1)$: 어른 배정은 $3!=6$가지, 남은 자리는 $A$ $1$자리, $B$ $1$자리, $C$ $3$자리이다. 어린이 $3$명을 $(A, B, C)$에 $(0,0,3)$, $(1,0,2)$, $(0,1,2)$, $(1,1,1)$명으로 배정하면 각각 $1, 3, 3, 6$가지로 총 $13$가지 $\\Rightarrow 6\\times 13=78$가지\n(iii) $(1, 0, 2)$ 또는 $(0, 1, 2)$: 각각 어른 배정은 ${}_3\\mathrm{C}_1=3$가지, 남은 자리는 $A$(또는 $B$) $1$자리, $C$ $2$자리뿐이므로 어린이는 반드시 $(1, 0, 2)$(또는 $(0, 1, 2)$)로 들어가는 ${}_3\\mathrm{C}_1=3$가지 $\\Rightarrow 2\\times (3\\times 3)=18$가지\n(iv) $(2, 1, 0), (1, 2, 0), (0, 0, 3)$: 남은 자리 합이 $3$ 미만이므로 어린이 $3$명 배정 불가.\n따라서 구하는 방법의 수는 $6+78+18=102$이다.",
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
    "difficultyReason": "어른 $3$명의 텐트별 인원 배치 유형으로 먼저 분류한 뒤 남은 정원과 어른 동반 조건에 맞추어 어린이 $3$명을 배정하는 3단계 서술형 문항이다.",
    "primaryMethod": "어른 인원 배치 $(n_A, n_B, n_C)$의 가능한 유형 $(2,0,1), (0,2,1), (1,1,1), (1,0,2), (0,1,2)$별로 어린이 배정 수를 곱해 합산한다.",
    "decisiveStep": "어린이만 들어갈 수 없는 조건과 남은 정원 합 $\\ge 3$ 조건으로 불가능한 어른 배치를 먼저 소거하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADULT_REQUIRED",
      "COND_MAX_CAPACITY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "연립이차부등식과 매개변수",
    "tags": [
      "연립이차부등식",
      "이차함수",
      "매개변수"
    ],
    "content": "<서·논술형 3><br>$1<k<10$인 실수 $k$에 대하여 연립부등식 $\\begin{cases}x^2-2x+2<k\\\\-x^2+6x-4>k\\end{cases}$의 해가 $a<x<b$이고, 연립부등식 $-x^2+6x-4<k<x^2-2x+2$의 해가 $x<c$ 또는 $x>d$이다. $|b-c|=\\sqrt{3}|a-d|$일 때, $k$의 값을 풀이 과정과 함께 상세하게 서술하시오. (단, $a, b, c, d$는 상수이고 $a<b$, $c<d$이다.) [8점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$x^2-2x+2=(x-1)^2+1<k$에서 $(x-1)^2<k-1$이므로 $k>1$일 때 해는 $1-\\sqrt{k-1}<x<1+\\sqrt{k-1}$이다.\n$-x^2+6x-4>k$에서 $(x-3)^2<5-k$이므로 해가 존재하려면 $k<5$이어야 하며, 해는 $3-\\sqrt{5-k}<x<3+\\sqrt{5-k}$이다.\n$u=\\sqrt{k-1}>0$, $v=\\sqrt{5-k}>0$이라 두면 $u^2+v^2=4$이고 $(u+v)^2=4+2uv>4$이므로 $u+v>2$, 즉 $3-v<1+u$이다. 또 $1-u<3-v$ ($u+2>v$는 $u^2+v^2=4$에서 $v<2<u+2$로 항상 성립)이므로 두 구간의 공통 범위는\n$3-v<x<1+u$ $\\Rightarrow$ $a=3-v$, $b=1+u$\n한편 $-x^2+6x-4<k<x^2-2x+2$는 $x<1-u$ 또는 $x>1+u$와 $x<3-v$ 또는 $x>3+v$의 공통 범위이므로\n$x<1-u$ 또는 $x>3+v$ $\\Rightarrow$ $c=1-u$, $d=3+v$\n따라서\n$|b-c|=|(1+u)-(1-u)|=2u$, $|a-d|=|(3-v)-(3+v)|=2v$\n조건 $|b-c|=\\sqrt{3}|a-d|$에서 $2u=2\\sqrt{3}v \\Rightarrow u=\\sqrt{3}v \\Rightarrow u^2=3v^2$\n$u^2+v^2=4$에 대입하면 $4v^2=4 \\Rightarrow v^2=1$이므로 $5-k=1$, 즉 $k=4$이다. ($1<4<5$ 성립)",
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
    "difficultyReason": "두 포물선과 직선 $y=k$의 교점 구간을 $u=\\sqrt{k-1}, v=\\sqrt{5-k}$로 치환해 두 연립이차부등식의 경계를 결정하고 거리비 조건으로 $k$를 구하는 4단계 고난도 서술형 문항이다.",
    "primaryMethod": "$u=\\sqrt{k-1}, v=\\sqrt{5-k}$로 치환해 $a,b,c,d$의 대소를 판정한 뒤 $2u=2\\sqrt{3}v$와 $u^2+v^2=4$를 연립한다.",
    "decisiveStep": "$u^2+v^2=4$로부터 $3-v<1+u$와 $1-u<3-v$가 항상 성립함을 보여 $a,b,c,d$를 유일하게 확정하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTEX_COMPLEMENT"
    ],
    "conditionKeys": [
      "COND_1_LT_K_LT_5"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  }
];
