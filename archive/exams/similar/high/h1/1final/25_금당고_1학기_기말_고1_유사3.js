window.examTitle = "25_금당고_1학기_기말_고1_유사3";
window.examDisplayTitle = "2025 금당고 1학기 기말고사 고1 수학 유사3";
window.examMeta = {
  "stem": "25_금당고_1학기_기말_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1final/25_금당고_1학기_기말_고1_기출c.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    2,
    5,
    4,
    3,
    5,
    1,
    3,
    4,
    3,
    1,
    1,
    2,
    4,
    1,
    5,
    2,
    5,
    4,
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
    "points": 3.5,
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
    "category": "행렬의 성분",
    "tags": [
      "행렬의 성분",
      "성분의 합"
    ],
    "content": "$3\\times 2$ 행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=2i^2-j$일 때, $(2, 1)$ 성분과 $(3, 2)$ 성분의 곱을 $p$, 행렬 $A$의 모든 성분의 합을 $q$라 하자. $q-p$의 값은? [3.5점]",
    "choices": [
      "$-75$",
      "$-70$",
      "$-65$",
      "$-60$",
      "$-55$"
    ],
    "answer": "③",
    "solution": "주어진 식에 $i=1, 2, 3$과 $j=1, 2$를 대입하면 행렬 $A$는\n$A=\\begin{pmatrix}1&0\\\\ 7&6\\\\ 17&16\\end{pmatrix}$\n따라서 $(2, 1)$ 성분은 $7$, $(3, 2)$ 성분은 $16$이므로 $p=7\\times 16=112$이다.\n행렬 $A$의 모든 성분의 합은 $q=1+0+7+6+17+16=47$이므로 $q-p=47-112=-65$이다.",
    "questionPlan": {
      "reason": "3x2 행렬 성분 식 계산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "성분 대입 및 합과 곱 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "성분식으로 3×2 행렬의 각 성분을 구해 지정 성분의 곱과 전체 성분의 합을 비교하는 기본 문항이다.",
    "primaryMethod": "a_ij=2i^2-j로 6개 성분을 모두 구해 p=7×16=112, q=47을 계산하여 q-p=-65를 얻는다.",
    "decisiveStep": "행렬 $A=\\begin{pmatrix}1&0\\\\ 7&6\\\\ 17&16\\end{pmatrix}$의 각 성분을 정확히 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-198",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "약수의 개수",
    "tags": [
      "소인수분해",
      "약수의 개수"
    ],
    "content": "$540$의 양의 약수 중에서 $3$의 배수의 개수를 $a$, $4$의 배수의 개수를 $b$라 할 때, $a+b$의 값은? [3.5점]",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "②",
    "solution": "$540=2^2\\times 3^3\\times 5$이다.\n$3$의 배수인 양의 약수는 $3$의 지수가 $1, 2, 3$ 중 하나이므로 개수는 $a=(2+1)\\times 3\\times (1+1)=18$이다.\n$4=2^2$의 배수인 양의 약수는 $2$의 지수가 $2$로 고정되므로 개수는 $b=1\\times (3+1)\\times (1+1)=8$이다.\n따라서 $a+b=18+8=26$이다.",
    "questionPlan": {
      "reason": "소인수분해 기반 배수 약수 개수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수 지수 선택 곱의 법칙",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "540을 소인수분해하여 3의 배수 약수 개수와 4의 배수 약수 개수를 각각 구해 더하는 기본 문항이다.",
    "primaryMethod": "540=2^2×3^3×5에서 3의 배수 개수 a=18, 4의 배수 개수 b=8을 구해 더한다.",
    "decisiveStep": "$4=2^2$의 배수에서 $2$의 지수가 $2$로 고정되어 $1\\times 4\\times 2=8$을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "연립이차방정식",
    "tags": [
      "연립이차방정식",
      "인수분해"
    ],
    "content": "연립방정식 $\\begin{cases}x-y=2\\\\ x^2-y^2=16\\end{cases}$의 해를 $x=\\alpha$, $y=\\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? [3.5점]",
    "choices": [
      "$26$",
      "$28$",
      "$30$",
      "$32$",
      "$34$"
    ],
    "answer": "⑤",
    "solution": "$x^2-y^2=(x-y)(x+y)=16$에 $x-y=2$를 대입하면 $2(x+y)=16$, 즉 $x+y=8$이다.\n$x-y=2$와 $x+y=8$을 연립하여 풀면 $\\alpha=5$, $\\beta=3$이다.\n따라서 $\\alpha^2+\\beta^2=5^2+3^2=34$이다.",
    "questionPlan": {
      "reason": "합차 공식 이용 연립이차방정식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 후 일차연립방정식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^2-y^2을 인수분해하여 x+y=8을 얻고 일차연립방정식으로 해를 구해 제곱합을 계산하는 확인 문항이다.",
    "primaryMethod": "x^2-y^2=(x-y)(x+y)=16에 x-y=2를 대입해 x+y=8을 구하고 α=5, β=3을 얻는다.",
    "decisiveStep": "합차 공식으로 $x+y=8$을 이끌어내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": "H22-C-06-INEQUALITY",
    "category": "절댓값 기호를 포함한 부등식",
    "tags": [
      "절댓값 부등식",
      "정수해 개수"
    ],
    "content": "$x$에 대한 부등식 $2<|3x-1|\\le 8$을 만족시키는 정수 $x$의 개수는? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$2<|3x-1|\\le 8$에서\n$-8\\le 3x-1<-2$ 또는 $2<3x-1\\le 8$\n각 변에 $1$을 더하고 $3$으로 나누면\n$-\\dfrac{7}{3}\\le x<-\\dfrac{1}{3}$ 또는 $1<x\\le 3$\n이를 만족시키는 정수 $x$는 $-2, -1, 2, 3$의 $4$개이다.",
    "questionPlan": {
      "reason": "이중 절댓값 일차부등식 정수해 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 구간 분리 후 정수 나열",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a<|3x-1|<=b 꼴 부등식을 두 구간으로 풀어 정수해의 개수를 세는 기본 확인 문항이다.",
    "primaryMethod": "-8<=3x-1<-2 또는 2<3x-1<=8을 풀어 정수 -2, -1, 2, 3을 얻는다.",
    "decisiveStep": "절댓값을 풀어 $-\\dfrac{7}{3}\\le x<-\\dfrac{1}{3}$ 또는 $1<x\\le 3$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-290",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "순열의 수를 포함한 방정식",
    "tags": [
      "순열",
      "방정식"
    ],
    "content": "등식 ${}_n\\mathrm{P}_3=4\\times {}_{n-1}\\mathrm{P}_2+40$을 만족시키는 자연수 $n$의 값은? (단, $n\\ge 3$) [3.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "${}_n\\mathrm{P}_3=n(n-1)(n-2)$이고 ${}_{n-1}\\mathrm{P}_2=(n-1)(n-2)$이므로\n$n(n-1)(n-2)-4(n-1)(n-2)=40 \\implies (n-4)(n-1)(n-2)=40$\n$n\\ge 3$인 자연수에 대하여 좌변은 $n\\le 4$일 때 $0$ 이하이고 $n\\ge 5$일 때 엄격히 증가한다.\n$n=5$이면 $1\\times 4\\times 3=12\\ne 40$, $n=6$이면 $2\\times 5\\times 4=40$이므로 $n=6$이다.",
    "questionPlan": {
      "reason": "순열 등식 자연수 n 결정 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통인수 묶기 후 자연수 대입",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "nP3과 (n-1)P2를 전개해 공통인수 (n-1)(n-2)로 묶어 자연수 n을 구하는 기본 문항이다.",
    "primaryMethod": "(n-4)(n-1)(n-2)=40으로 정리한 뒤 n=6을 대입해 2×5×4=40임을 확인한다.",
    "decisiveStep": "공통인수 $(n-1)(n-2)$로 묶어 $(n-4)(n-1)(n-2)=40$을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-188",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 연산과 상등",
    "tags": [
      "행렬의 실수배",
      "단위행렬"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}x&-1\\\\ 2&4\\end{pmatrix}$, $B=\\begin{pmatrix}4&-3\\\\ 6&y\\end{pmatrix}$에 대하여 $3A-B=2E$일 때, $x+y$의 값은? (단, $E$는 단위행렬이다.) [3.7점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$3A-B=\\begin{pmatrix}3x-4&0\\\\ 0&12-y\\end{pmatrix}=2E=\\begin{pmatrix}2&0\\\\ 0&2\\end{pmatrix}$이므로\n$3x-4=2$에서 $x=2$, $12-y=2$에서 $y=10$이다.\n따라서 $x+y=2+10=12$이다.",
    "questionPlan": {
      "reason": "행렬 실수배·뺄셈과 단위행렬 상등 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대응 성분 비교 일차방정식",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3A-B=2E에서 대응 성분을 비교해 x, y를 구하는 기본 확인 문항이다.",
    "primaryMethod": "3A-B의 대각 성분을 2와 같다고 놓고 x=2, y=10을 구해 합 12를 얻는다.",
    "decisiveStep": "$3x-4=2$, $12-y=2$에서 $x=2, y=10$을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-200",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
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
    "category": "삼차방정식의 켤레근",
    "tags": [
      "삼차방정식",
      "켤레복소수",
      "근과 계수의 관계"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3-7x^2+ax+b=0$의 한 근이 $3+i$일 때, 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "①",
    "solution": "계수가 모두 실수이므로 한 근이 $3+i$이면 켤레복소수 $3-i$도 근이다.\n나머지 한 실근을 $\\alpha$라 하면 세 근의 합에서 $(3+i)+(3-i)+\\alpha=7 \\implies \\alpha=1$이다.\n$(3+i)(3-i)=10$이므로\n$a=10+(3+i)\\cdot 1+(3-i)\\cdot 1=16$, $b=-(3+i)(3-i)\\cdot 1=-10$이다.\n따라서 $a+b=16+(-10)=6$이다.",
    "questionPlan": {
      "reason": "실계수 삼차방정식 켤레근 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "켤레근 및 근과 계수의 관계 적용",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 계수 삼차방정식의 켤레근 3-i와 세 근의 합 7을 이용해 나머지 한 근과 계수 a, b를 구하는 문항이다.",
    "primaryMethod": "켤레근 3-i를 찾고 세 근의 합에서 나머지 근 α=1을 구한 뒤 a=16, b=-10을 계산한다.",
    "decisiveStep": "세 근의 합 $(3+i)+(3-i)+\\alpha=7$에서 나머지 한 근 $\\alpha=1$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-172",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합의 활용",
    "tags": [
      "조합",
      "리그전 경기 수"
    ],
    "content": "어느 지역 탁구 대회에 참가한 $n$개의 팀이 다른 모든 팀과 각각 $1$번씩 리그전을 치르고, 이후 상위 $4$개 팀이 준결승 $2$경기와 결승 $1$경기를 추가로 치렀더니 대회 전체 경기 수가 $48$경기였다. 이때 $n$의 값은? (단, $n\\ge 4$) [3.8점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$n$개의 팀이 각각 $1$번씩 리그전을 치르는 경기 수는 ${}_n\\mathrm{C}_2=\\dfrac{n(n-1)}{2}$이다.\n여기에 준결승 $2$경기와 결승 $1$경기를 더한 전체 경기 수가 $48$이므로\n$\\dfrac{n(n-1)}{2}+3=48 \\implies \\dfrac{n(n-1)}{2}=45 \\implies n(n-1)=90$\n$10\\times 9=90$이고 $n\\ge 4$이므로 $n=10$이다.",
    "questionPlan": {
      "reason": "리그전 및 토너먼트 경기 수 조합 방정식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "nC2+3=48 이차방정식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "리그전 경기 수 nC2에 추가 토너먼트 3경기를 더해 전체 경기 수 방정식을 세우는 실생활 조합 문항이다.",
    "primaryMethod": "nC2+3=48에서 n(n-1)=90을 얻어 n=10을 구한다.",
    "decisiveStep": "전체 경기 수 식 $\\dfrac{n(n-1)}{2}+3=48$을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-192",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": "H22-C-06-INEQUALITY",
    "category": "절댓값 기호를 포함한 부등식",
    "tags": [
      "절댓값 부등식",
      "구간 나누기"
    ],
    "content": "$x$에 대한 부등식 $|2x+1|-|x-3|\\le 4$를 만족시키는 정수 $x$의 개수는? [4.0점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "④",
    "solution": "절댓값 안이 $0$이 되는 $x=-\\dfrac{1}{2}, 3$을 기준으로 구간을 나누어 푼다.\n(i) $x<-\\dfrac{1}{2}$일 때: $-(2x+1)+(x-3)\\le 4 \\implies -x-4\\le 4 \\implies x\\ge -8$이므로 $-8\\le x<-\\dfrac{1}{2}$이다.\n(ii) $-\\dfrac{1}{2}\\le x<3$일 때: $(2x+1)+(x-3)\\le 4 \\implies 3x-2\\le 4 \\implies x\\le 2$이므로 $-\\dfrac{1}{2}\\le x\\le 2$이다.\n(iii) $x\\ge 3$일 때: $(2x+1)-(x-3)\\le 4 \\implies x+4\\le 4 \\implies x\\le 0$이므로 해가 없다.\n(i)~(iii)을 합하면 $-8\\le x\\le 2$이므로 정수 $x$의 개수는 $2-(-8)+1=11$이다.",
    "questionPlan": {
      "reason": "절댓값 차 부등식 구간 분류 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3구간 분류 후 합집합 정수 개수",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 기호 안이 0이 되는 두 기준점으로 3구간으로 나누어 부등식의 해를 구하는 확인 문항이다.",
    "primaryMethod": "x=-1/2, 3 기준으로 3구간을 풀어 합집합 -8<=x<=2를 구하고 정수 11개를 센다.",
    "decisiveStep": "각 구간의 해를 합쳐 $-8\\le x\\le 2$를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-290",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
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
    "category": "행렬의 곱셈과 전개",
    "tags": [
      "행렬의 곱셈",
      "행렬식 정리"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&1\\\\ -1&3\\end{pmatrix}$, $B=\\begin{pmatrix}1&-2\\\\ 2&0\\end{pmatrix}$에 대하여 행렬 $(A+B)^2+(A-B)^2$의 모든 성분의 합은? [4.0점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$(A+B)^2=A^2+AB+BA+B^2$, $(A-B)^2=A^2-AB-BA+B^2$이므로\n$(A+B)^2+(A-B)^2=2(A^2+B^2)$이다.\n$A^2=\\begin{pmatrix}2&1\\\\ -1&3\\end{pmatrix}\\begin{pmatrix}2&1\\\\ -1&3\\end{pmatrix}=\\begin{pmatrix}3&5\\\\ -5&8\\end{pmatrix}$,\n$B^2=\\begin{pmatrix}1&-2\\\\ 2&0\\end{pmatrix}\\begin{pmatrix}1&-2\\\\ 2&0\\end{pmatrix}=\\begin{pmatrix}-3&-2\\\\ 2&-4\\end{pmatrix}$\n이므로 $2(A^2+B^2)=2\\begin{pmatrix}0&3\\\\ -3&4\\end{pmatrix}=\\begin{pmatrix}0&6\\\\ -6&8\\end{pmatrix}$이다.\n따라서 모든 성분의 합은 $0+6+(-6)+8=8$이다.",
    "questionPlan": {
      "reason": "행렬 제곱 합의 항등식 단순화 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "AB+BA 소거 후 2(A^2+B^2) 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(A+B)^2+(A-B)^2에서 교환법칙과 무관하게 AB+BA가 소거되어 2(A^2+B^2)이 됨을 이용하는 문항이다.",
    "primaryMethod": "(A+B)^2+(A-B)^2=2(A^2+B^2)으로 정리한 뒤 A^2, B^2을 계산해 모든 성분의 합 8을 구한다.",
    "decisiveStep": "교환법칙이 성립하지 않아도 $AB+BA$가 소거되어 $2(A^2+B^2)$이 됨을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식의 실근의 부호",
    "tags": [
      "근과 계수의 관계",
      "실근의 부호"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-(p^2-3p-4)x+p^2-6p-7=0$의 두 실근 $\\alpha, \\beta$가 $\\alpha>0>\\beta$이고 $|\\alpha|>|\\beta|$를 만족시킬 때, 모든 정수 $p$의 값의 합은? [4.0점]",
    "choices": [
      "$11$",
      "$9$",
      "$6$",
      "$5$",
      "$3$"
    ],
    "answer": "①",
    "solution": "두 근의 부호가 서로 다르므로 $\\alpha\\beta=p^2-6p-7=(p-7)(p+1)<0 \\implies -1<p<7$이다. (이때 $\\alpha\\beta<0$이므로 판별식 $D>0$은 자동 성립한다.)\n또 $\\alpha>0>\\beta$이고 $|\\alpha|>|\\beta|$이므로 $\\alpha+\\beta=p^2-3p-4=(p-4)(p+1)>0 \\implies p<-1$ 또는 $p>4$이다.\n두 조건의 공통범위는 $4<p<7$이므로 정수 $p$는 $5, 6$이고 합은 $5+6=11$이다.",
    "questionPlan": {
      "reason": "이차방정식 실근 부호와 절댓값 비교 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근의 곱<0과 근의 합>0 연립이차부등식",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "α>0>β와 |α|>|β| 조건을 αβ<0, α+β>0으로 변환해 연립이차부등식으로 정수 p를 구하는 문항이다.",
    "primaryMethod": "αβ=(p-7)(p+1)<0과 α+β=(p-4)(p+1)>0을 연립해 4<p<7을 구하고 정수 5, 6을 더한다.",
    "decisiveStep": "$|\\alpha|>|\\beta|$와 $\\alpha>0>\\beta$에서 $\\alpha+\\beta>0$ 조건을 끌어내는 단계",
    "crossConceptKeys": [
      "CC_INEQUALITY_INTERSECTION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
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
    "category": "방정식 x^3=1의 허근",
    "tags": [
      "삼차방정식의 허근",
      "켤레복소수"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\omega^2}{\\omega+1}+\\dfrac{\\overline{\\omega}^2}{\\overline{\\omega}+1}+\\omega^{20}+\\overline{\\omega}^{20}$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.0점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$\\omega^3=1$이고 $\\omega^2+\\omega+1=0$이므로 $\\omega+1=-\\omega^2$이다.\n켤레복소수 $\\overline{\\omega}$에 대해서도 $\\overline{\\omega}^3=1$, $\\overline{\\omega}+1=-\\overline{\\omega}^2$이 성립한다.\n따라서 $\\dfrac{\\omega^2}{\\omega+1}=\\dfrac{\\omega^2}{-\\omega^2}=-1$, $\\dfrac{\\overline{\\omega}^2}{\\overline{\\omega}+1}=-1$이다.\n또 $\\omega^{20}=(\\omega^3)^6\\omega^2=\\omega^2$, $\\overline{\\omega}^{20}=\\overline{\\omega}^2$이고, $x^2+x+1=0$의 두 근이 $\\omega, \\overline{\\omega}$이므로 $\\omega+\\overline{\\omega}=-1$에서\n$\\omega^2+\\overline{\\omega}^2=(-\\omega-1)+(-\\overline{\\omega}-1)=-(\\omega+\\overline{\\omega})-2=1-2=-1$이다.\n그러므로 주어진 식의 값은 $(-1)+(-1)+(-1)=-3$이다.",
    "questionPlan": {
      "reason": "x^3=1 허근 성질 식 계산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 축약 및 대칭 합 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ω^3=1과 ω^2+ω+1=0을 이용해 분수식을 -1로 단순화하고 ω^20+ω̄^20의 값을 구하는 문항이다.",
    "primaryMethod": "ω+1=-ω^2으로 앞 두 항을 각각 -1로 바꾸고 ω^20+ω̄^20=ω^2+ω̄^2=-1을 더한다.",
    "decisiveStep": "$\\omega+1=-\\omega^2$ 치환과 $\\omega^2+\\overline{\\omega}^2=-1$을 결합하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-172",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 위치 관계와 경우의 수",
    "tags": [
      "판별식",
      "경우의 수"
    ],
    "content": "한 개의 주사위를 두 번 던져서 첫 번째 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라 하자. 이차함수 $y=x^2-2ax+b+6$의 그래프와 직선 $y=2x-3$이 적어도 한 점에서 만나도록 하는 순서쌍 $(a, b)$의 개수는? [4.2점]",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-2ax+b+6=2x-3$, 즉 $x^2-2(a+1)x+b+9=0$이 실근을 가져야 하므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(a+1)^2-(b+9)\\ge 0 \\implies b\\le (a+1)^2-9$\n$1\\le a\\le 6$, $1\\le b\\le 6$인 자연수 $a$에 따라 가능한 $b$의 개수를 세면\n- $a=1$: $b\\le -5$ ($0$개)\n- $a=2$: $b\\le 0$ ($0$개)\n- $a=3$: $b\\le 7$이므로 $1\\le b\\le 6$ ($6$개)\n- $a=4, 5, 6$: $(a+1)^2-9\\ge 16$이므로 각각 $6$개씩 ($3\\times 6=18$개)\n따라서 구하는 순서쌍 $(a, b)$의 개수는 $6+18=24$이다.",
    "questionPlan": {
      "reason": "주사위 눈 판별식 부등식 순서쌍 개수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식>=0 부등식 도출 후 a별 카운트",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 교점 존재 조건을 판별식 부등식 b<=(a+1)^2-9로 바꾸어 주사위 순서쌍을 세는 문항이다.",
    "primaryMethod": "D/4=(a+1)^2-(b+9)>=0에서 b<=(a+1)^2-9를 얻고 a=1..6별로 만족하는 b의 개수를 더한다.",
    "decisiveStep": "주사위 범위 $1\\le b\\le 6$에 따라 $a=3, 4, 5, 6$일 때 각각 $6$개씩 나옴을 확인하는 단계",
    "crossConceptKeys": [
      "CC_DICE_COUNTING"
    ],
    "conditionKeys": [
      "COND_DICE_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-167",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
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
    "category": "적어도 조건이 있는 조합",
    "tags": [
      "조합",
      "여사건"
    ],
    "content": "$1$학년 $3$명, $2$학년 $4$명, $3$학년 $3$명의 총 $10$명 중에서 학년에 관계없이 $4$명을 뽑을 때, $1$학년과 $2$학년 학생이 각각 적어도 $1$명씩 포함되도록 뽑는 경우의 수는? [4.2점]",
    "choices": [
      "$130$",
      "$140$",
      "$150$",
      "$160$",
      "$170$"
    ],
    "answer": "④",
    "solution": "전체 $10$명 중에서 $4$명을 뽑는 경우의 수는 ${}_{10}\\mathrm{C}_4=210$이다.\n- $1$학년 학생이 $0$명 포함되는 경우 ($2, 3$학년 $7$명 중 $4$명): ${}_7\\mathrm{C}_4=35$\n- $2$학년 학생이 $0$명 포함되는 경우 ($1, 3$학년 $6$명 중 $4$명): ${}_6\\mathrm{C}_4=15$\n- $1$학년과 $2$학년 학생이 모두 $0$명 포함되는 경우 ($3$학년 $3$명 중 $4$명): $0$\n따라서 구하는 경우의 수는 $210-35-15=160$이다.",
    "questionPlan": {
      "reason": "두 학년 각각 적어도 1명 포함 조합 여사건 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 조합에서 포함-배제 차감",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 학년 중 두 학년이 각각 적어도 1명씩 포함되는 경우의 수를 여사건으로 간단히 계산하는 문항이다.",
    "primaryMethod": "전체 10C4=210에서 1학년 제외 7C4=35와 2학년 제외 6C4=15를 빼서 160을 구한다.",
    "decisiveStep": "$3$학년이 $3$명뿐이므로 두 학년이 동시에 빠지는 경우는 $0$임을 확인해 $210-35-15$로 계산하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_COUNTING"
    ],
    "conditionKeys": [
      "COND_AT_LEAST"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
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
    "category": "이차부등식의 해와 합성 부등식",
    "tags": [
      "이차부등식",
      "인수정리"
    ],
    "content": "이차부등식 $f(x)\\le 0$의 해가 $-2\\le x\\le 6$일 때, 부등식 $f(2x)<f(x+5)$를 만족시키는 정수 $x$의 개수는? [4.3점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$f(x)\\le 0$의 해가 $-2\\le x\\le 6$이므로 $f(x)=a(x+2)(x-6)$ ($a>0$)라 둘 수 있다.\n$f(2x)<f(x+5)$에 대입하고 양수 $a$로 나누면\n$(2x+2)(2x-6)<(x+7)(x-1)$\n$4x^2-8x-12<x^2+6x-7 \\implies 3x^2-14x-5<0 \\implies (3x+1)(x-5)<0$\n따라서 $-\\dfrac{1}{3}<x<5$이므로 만족시키는 정수 $x$는 $0, 1, 2, 3, 4$의 $5$개이다.",
    "questionPlan": {
      "reason": "이차부등식 해로부터 f(x) 설정 후 f(2x)<f(x+5) 풀이 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=a(x+2)(x-6) 대입 후 이차부등식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 [-2, 6]인 이차함수 f(x)를 양수 계수 a와 함께 세우고 f(2x)<f(x+5)를 풀어 정수해를 세는 문항이다.",
    "primaryMethod": "f(x)=a(x+2)(x-6)(a>0)을 f(2x)<f(x+5)에 대입해 (3x+1)(x-5)<0을 풀고 정수 5개를 구한다.",
    "decisiveStep": "최고차항 계수 $a>0$을 소거해 $(3x+1)(x-5)<0$을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-285",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 거듭제곱과 근과 계수의 관계",
    "tags": [
      "대각행렬",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-5x+2=0$의 두 실근을 $\\alpha, \\beta$라 할 때, 행렬 $X=\\begin{pmatrix}\\alpha&0\\\\ 0&\\beta\\end{pmatrix}$에 대하여 행렬 $X^3$의 모든 성분의 합은? [4.3점]",
    "choices": [
      "$75$",
      "$80$",
      "$85$",
      "$90$",
      "$95$"
    ],
    "answer": "⑤",
    "solution": "$X^3=\\begin{pmatrix}\\alpha^3&0\\\\ 0&\\beta^3\\end{pmatrix}$이므로 모든 성분의 합은 $\\alpha^3+\\beta^3$이다.\n이차방정식 $x^2-5x+2=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=2$이다.\n따라서 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=5^3-3\\times 2\\times 5=125-30=95$이다.",
    "questionPlan": {
      "reason": "대각행렬 세제곱 성분 합과 근과 계수의 관계 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대각행렬 거듭제곱 후 세제곱 곱셈 공식",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각행렬 X의 세제곱의 성분 합이 α^3+β^3임을 파악해 근과 계수의 관계로 계산하는 문항이다.",
    "primaryMethod": "X^3=diag(α^3, β^3)에서 성분 합 α^3+β^3=(α+β)^3-3αβ(α+β)=95를 구한다.",
    "decisiveStep": "행렬 $X^3$의 모든 성분의 합이 $\\alpha^3+\\beta^3$과 같음을 확인하는 단계",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "다각형과 삼각형의 개수",
    "tags": [
      "조합",
      "여사건",
      "정십각형"
    ],
    "content": "그림과 같이 원에 내접하는 정십각형의 꼭짓점 중 서로 다른 $3$개의 점을 택하여 삼각형을 만들 때, 정십각형과 한 변도 공유하지 않는 삼각형의 개수는? [4.5점]",
    "choices": [
      "$40$",
      "$50$",
      "$60$",
      "$70$",
      "$80$"
    ],
    "answer": "②",
    "solution": "정십각형의 $10$개의 꼭짓점 중 $3$개를 택하여 만들 수 있는 전체 삼각형의 개수는 ${}_{10}\\mathrm{C}_3=120$이다.\n(i) 정십각형의 두 변을 공유하는 삼각형: 연속한 $3$개의 꼭짓점을 택하는 경우이므로 $10$개이다.\n(ii) 정십각형의 한 변만 공유하는 삼각형: 공유할 $1$개의 변을 택하는 경우의 수는 $10$가지이고, 그 변의 양 끝점 및 인접한 $2$개의 꼭짓점을 제외한 나머지 $10-4=6$개의 꼭짓점 중 $1$개를 택하면 되므로 $10\\times 6=60$개이다.\n따라서 어떠한 변과도 공유하지 않는 삼각형의 개수는 $120-10-60=50$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_금당고_1학기_기말_고1_유사3_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "전체 삼각형에서 2변·1변 공유 삼각형 차감",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정십각형의 꼭짓점으로 만든 삼각형 중 2변을 공유하는 경우와 1변만 공유하는 경우를 여사건으로 제외해 세는 문항이다.",
    "primaryMethod": "전체 10C3=120에서 2변 공유 10개와 1변 공유 10×6=60개를 빼서 50개를 구한다.",
    "decisiveStep": "한 변만 공유할 때 양 끝점과 이웃한 $2$점을 제외한 $6$개 점에서 나머지 한 꼭짓점을 고르는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_COUNTING"
    ],
    "conditionKeys": [
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_금당고_1학기_기말_고1_유사3/q17-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-195",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "순서 조건과 조합",
    "tags": [
      "조합",
      "크기 순서 조건"
    ],
    "content": "$1$부터 $9$까지의 자연수가 하나씩 적힌 $9$장의 카드가 들어 있는 주머니에서 카드를 한 장씩 차례로 $5$번 꺼낸다. $i$번째 꺼낸 카드에 적힌 수를 $a_i$ ($i=1,2,3,4,5$)라 할 때, 다음 조건을 만족시키는 경우의 수는? (단, 꺼낸 카드는 다시 주머니에 넣지 않는다.) [4.5점]<br><div class='note-box'>(가) $a_3=5$<br>(나) $a_1<a_2<a_3$<br>(다) $a_3<a_4<a_5$</div>",
    "choices": [
      "$24$",
      "$28$",
      "$30$",
      "$32$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "$a_3=5$로 고정되어 있으므로\n조건 (나)에서 $a_1<a_2<5$를 만족시키는 $(a_1, a_2)$는 $1, 2, 3, 4$의 $4$개 중에서 서로 다른 $2$개를 택하여 작은 수부터 차례로 정하면 되므로 ${}_4\\mathrm{C}_2=6$가지이다.\n조건 (다)에서 $5<a_4<a_5$를 만족시키는 $(a_4, a_5)$는 $6, 7, 8, 9$의 $4$개 중에서 서로 다른 $2$개를 택하여 작은 수부터 차례로 정하면 되므로 ${}_4\\mathrm{C}_2=6$가지이다.\n따라서 구하는 경우의 수는 $6\\times 6=36$이다.",
    "questionPlan": {
      "reason": "고정된 중앙값 기준 대소 조건 조합 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "좌우 분리 조합 선택 후 곱셈",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a3=5를 기준으로 1~4에서 2개, 6~9에서 2개를 각각 크기순으로 고르는 조합의 곱을 구하는 심화 문항이다.",
    "primaryMethod": "a1<a2<5는 4C2=6, 5<a4<a5는 4C2=6이므로 곱의 법칙으로 36을 구한다.",
    "decisiveStep": "크기 순서가 정해져 있으므로 뽑기만 하면 배열이 유일하게 결정됨을 이용해 ${}_4\\mathrm{C}_2\\times {}_4\\mathrm{C}_2$로 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORDERED_SELECTION"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-192",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "사차방정식의 근과 계수의 관계",
    "tags": [
      "사차방정식",
      "근과 계수의 관계"
    ],
    "content": "$x$에 대한 사차방정식 $x^4-10x^3+29x^2+px+q=0$의 서로 다른 네 근 $\\alpha, \\beta, \\gamma, \\delta$가 $\\alpha+\\beta=2\\alpha\\beta$, $\\gamma+\\delta=2\\gamma\\delta$를 만족시킬 때, 두 상수 $p, q$에 대하여 $p+q$의 값은? [4.5점]",
    "choices": [
      "$-24$",
      "$-22$",
      "$-20$",
      "$-18$",
      "$-12$"
    ],
    "answer": "④",
    "solution": "$\\alpha\\beta=a$, $\\gamma\\delta=b$라 두면 $\\alpha+\\beta=2a$, $\\gamma+\\delta=2b$이므로 사차방정식은\n$(x^2-2ax+a)(x^2-2bx+b)=0$으로 인수분해된다.\n전개하여 $x^3$과 $x^2$의 계수를 비교하면\n$2a+2b=10 \\implies a+b=5$, $a+b+4ab=29 \\implies 5+4ab=29 \\implies ab=6$\n따라서 $\\{a, b\\}=\\{2, 3\\}$이다. (각각 $x^2-4x+2=0$, $x^2-6x+3=0$의 판별식이 양수이므로 서로 다른 네 실근을 갖는다.)\n그러므로 $p=-(2ab+2ab)=-4ab=-24$, $q=ab=6$이고, $p+q=-24+6=-18$이다.",
    "questionPlan": {
      "reason": "사차방정식 이차식 2개 인수분해 계수비교 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근의 합과 곱 관계식으로 두 이차인수 설정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 근의 쌍별 조건 α+β=2αβ, γ+δ=2γδ로 사차식을 두 이차식의 곱으로 놓고 계수비교해 p, q를 구하는 심화 문항이다.",
    "primaryMethod": "(x^2-2ax+a)(x^2-2bx+b)와 계수비교해 a+b=5, ab=6을 구하고 p=-4ab=-24, q=ab=6을 얻는다.",
    "decisiveStep": "주어진 조건을 $(x^2-2ax+a)(x^2-2bx+b)=0$ 형태로 식 세우기에 연결하는 단계",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-173",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION_APPLICATION",
    "conceptClusterKey": "H22-C-06-EQUATION_APPLICATION",
    "category": "삼차방정식의 근의 위치",
    "tags": [
      "삼차방정식",
      "근의 분리"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3+(1-m)x^2+(4-m)x+4=0$이 음수인 한 근과 $1$과 $5$ 사이에 서로 다른 두 실근을 가질 때, 실수 $m$의 값의 범위가 $\\alpha<m<\\beta$이다. 이때 $\\alpha^2+\\beta$의 값은? [4.5점]",
    "choices": [
      "$19$",
      "$21$",
      "$23$",
      "$25$",
      "$27$"
    ],
    "answer": "②",
    "solution": "$x=-1$을 대입하면 $-1+(1-m)-(4-m)+4=0$이므로 조립제법에 의하여\n$(x+1)(x^2-mx+4)=0$\n이미 음수인 근 $x=-1$을 가지므로 이차방정식 $g(x)=x^2-mx+4=0$이 $1<x<5$에서 서로 다른 두 실근을 가져야 한다.\n(1) 판별식: $D=m^2-16>0 \\implies m<-4$ 또는 $m>4$\n(2) 대칭축: $1<\\dfrac{m}{2}<5 \\implies 2<m<10$\n(3) 경계값: $g(1)=5-m>0 \\implies m<5$, $g(5)=29-5m>0 \\implies m<\\dfrac{29}{5}$\n(1), (2), (3)의 공통범위는 $4<m<5$이므로 $\\alpha=4$, $\\beta=5$이고 $\\alpha^2+\\beta=16+5=21$이다.",
    "questionPlan": {
      "reason": "삼차방정식 인수정리 후 근의 분리 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=-1 인수분해 후 근의 위치 3조건 연립",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식에서 음수 근 x=-1을 먼저 분리하고 남은 이차방정식에 근의 분리(판별식·축·경계값)를 적용하는 심화 문항이다.",
    "primaryMethod": "(x+1)(x^2-mx+4)=0으로 인수분해하고 D>0, 1<m/2<5, g(1)>0, g(5)>0을 연립해 4<m<5를 얻는다.",
    "decisiveStep": "이차식 $x^2-mx+4=0$의 두 근이 $(1, 5)$에 놓이도록 판별식·축·경계값 $3$조건을 모두 세우는 단계",
    "crossConceptKeys": [
      "CC_ROOT_SEPARATION"
    ],
    "conditionKeys": [
      "COND_RANGE",
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-176",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "배수 조건과 순열",
    "tags": [
      "순열",
      "3의 배수",
      "자리 제한"
    ],
    "content": "<strong>서·논술형 1. [8점]</strong><br>$5$개의 숫자 $0, 1, 2, 4, 5$가 하나씩 적혀 있는 $5$장의 카드 중에서 서로 다른 $4$장의 카드를 뽑아 일렬로 나열하여 네 자리의 자연수를 만들 때, $4000$보다 큰 $3$의 배수의 개수를 풀이과정과 함께 서술하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "네 자리 자연수가 $3$의 배수이려면 각 자리 숫자의 합이 $3$의 배수여야 한다.\n$5$개 숫자 $0, 1, 2, 4, 5$의 총합은 $0+1+2+4+5=12$($3$의 배수)이므로, 제외할 $1$장의 카드는 $3$의 배수인 $0$뿐이다.\n즉, 네 자리 숫자는 반드시 $\\{1, 2, 4, 5\\}$의 $4$장만으로 만들어야 한다.\n이 중 $4000$보다 크려면 천의 자리 숫자가 $4$ 또는 $5$여야 하므로 천의 자리 숫자를 정하는 경우의 수는 $2$가지이다.\n나머지 세 자리에 남은 $3$장의 카드를 나열하는 경우의 수는 $3!=6$가지이다.\n따라서 구하는 네 자리 자연수의 개수는 $2\\times 6=12$이다.",
    "questionPlan": {
      "reason": "3의 배수 조건 및 4000 초과 자릿수 순열 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제외할 1장 판별 후 천의 자리 제한 순열",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 숫자 합이 12이므로 3의 배수를 만들려면 0만 제외해야 함을 파악하고 천의 자리 4, 5 조건으로 순열을 세는 문항이다.",
    "primaryMethod": "5개 합 12에서 3의 배수인 0을 제외해 {1,2,4,5}만 사용함을 보이고 천의 자리(4,5) 2가지×3!=12를 구한다.",
    "decisiveStep": "숫자 $5$개의 합 $12$에서 $3$의 배수인 $0$을 제외해야 네 수의 합도 $3$의 배수가 됨을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBILITY",
      "COND_LEADING_NONZERO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 12,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "사차방정식의 근과 직각삼각형",
    "tags": [
      "사차방정식",
      "직각삼각형",
      "근과 계수의 관계"
    ],
    "content": "<strong>서·논술형 2. [12점]</strong><br>$x$에 대한 사차방정식 $x^4-17x^3+(95+k)x^2-(175+10k)x+25k=0$의 서로 다른 세 근이 어떤 직각삼각형의 세 변의 길이가 된다. 가능한 모든 실수 $k$의 값을 풀이과정과 함께 서술하시오.",
    "choices": [],
    "answer": "$12$, $\\dfrac{444}{49}$",
    "solution": "주어진 사차방정식을 $k$에 대하여 정리하면\n$(x^4-17x^3+95x^2-175x)+k(x^2-10x+25)=0$\n$x(x^3-17x^2+95x-175)+k(x-5)^2=0$\n$x=5$를 대입하면 $5(125-425+475-175)=0$이므로 $x^3-17x^2+95x-175=(x-5)(x^2-12x+35)=(x-5)^2(x-7)$이고, $x(x-5)^2(x-7)+k(x-5)^2=(x-5)^2(x^2-7x+k)=0$이다.\n따라서 서로 다른 세 근이 존재하려면 이차방정식 $x^2-7x+k=0$이 $5$가 아닌 서로 다른 두 양의 실근 $\\alpha, \\beta$ ($\\alpha<\\beta$)를 가져야 한다.\n판별식 $D=49-4k>0 \\implies k<\\dfrac{49}{4}$이고, $\\alpha+\\beta=7$, $\\alpha\\beta=k>0$이며 $5^2-35+k\\ne 0 \\implies k\\ne 10$이다.\n세 변의 길이 $5, \\alpha, \\beta$가 직각삼각형을 이루는 경우를 빗변에 따라 나누자.\n(i) 빗변의 길이가 $5$일 때: $\\alpha^2+\\beta^2=25$이므로 $(\\alpha+\\beta)^2-2\\alpha\\beta=49-2k=25 \\implies k=12$이다.\n이때 $12<\\dfrac{49}{4}$이고 $x^2-7x+12=(x-3)(x-4)=0$의 두 근 $3, 4$가 모두 양수이며 $5$가 아니므로 적합하다.\n(ii) 빗변의 길이가 $\\beta$일 때 ($\\beta>5$): $\\beta^2-\\alpha^2=25$이므로 $(\\beta-\\alpha)(\\beta+\\alpha)=7(\\beta-\\alpha)=25 \\implies \\beta-\\alpha=\\dfrac{25}{7}$이다.\n$(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$에서 $\\dfrac{625}{49}=49-4k \\implies 4k=\\dfrac{1776}{49} \\implies k=\\dfrac{444}{49}$이다.\n이때 $0<\\dfrac{444}{49}<\\dfrac{49}{4}$이고 $k\\ne 10$이며 두 근은 $\\dfrac{12}{7}, \\dfrac{37}{7}$로 모두 양수이고 $5$가 아니며 삼각형 결정 조건 $\\dfrac{12}{7}+5=\\dfrac{47}{7}>\\dfrac{37}{7}$을 만족하므로 적합하다.\n따라서 가능한 모든 실수 $k$의 값은 $12$, $\\dfrac{444}{49}$이다.",
    "questionPlan": {
      "reason": "사차방정식 인수분해 후 직각삼각형 세 변 조건 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(x-5)^2(x^2-7x+k)=0 인수분해 후 빗변 2분류",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 k에 대해 사차식을 (x-5)^2(x^2-7x+k)=0으로 인수분해한 뒤 빗변이 5인 경우와 β인 경우로 나누어 가능한 모든 실수 k를 구하는 고난도 서술형 문항이다.",
    "primaryMethod": "(x-5)^2(x^2-7x+k)=0으로 인수분해한 뒤 빗변=5(k=12)와 빗변=β(k=444/49)를 피타고라스 정리로 구한다.",
    "decisiveStep": "$k$로 묶어 $(x-5)^2(x^2-7x+k)=0$으로 인수분해하고 빗변이 $5$인 경우와 $\\beta$인 경우를 모두 검증하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGORAS",
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_INEQUALITY",
      "COND_DISTINCT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-172",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  }
];
