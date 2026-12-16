window.examTitle = "26_복성고_1학기_기말_고1_유사4";
window.examDisplayTitle = "2026 복성고 1학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_복성고_1학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1final/26_복성고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    3,
    1,
    4,
    2,
    1,
    2,
    4,
    4,
    3,
    1,
    1,
    5,
    3,
    3,
    5,
    2,
    5,
    2,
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
    "points": 3.4,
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
    "category": "순열과 조합의 계산",
    "tags": [
      "순열",
      "계승",
      "방정식"
    ],
    "content": "등식 ${}_n\\mathrm{P}_2+3!=48$을 만족시키는 자연수 $n$의 값은? (단, $n\\ge 2$) [3.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$3!=6$이므로 ${}_n\\mathrm{P}_2=48-6=42$이다.\n$n(n-1)=42=7\\times 6$이고 $n\\ge 2$인 자연수이므로 $n=7$이다.",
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
    "difficultyReason": "순열 ${}_n\\mathrm{P}_2$와 $3!$의 합이 주어진 등식에서 자연수 $n$을 구하는 1단계 문항이다.",
    "primaryMethod": "$3!=6$을 이항해 $n(n-1)=42$를 풀어 $n=7$을 구한다.",
    "decisiveStep": "$n(n-1)=42$에서 연속한 두 자연수의 곱으로 $n=7$을 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_N_GE_2"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-188",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.4,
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
      "이웃",
      "고정배치"
    ],
    "content": "남학생 $3$명과 여학생 $3$명이 일렬로 설 때, 여학생 $3$명이 서로 이웃하고 남학생 $3$명 중 특정한 $1$명이 맨 앞에 서도록 세우는 경우의 수는? [3.4점]",
    "choices": [
      "$18$",
      "$24$",
      "$36$",
      "$48$",
      "$72$"
    ],
    "answer": "③",
    "solution": "특정한 남학생 $1$명을 맨 앞에 세우는 방법은 $1$가지이다.\n남은 남학생 $2$명과 여학생 $3$명을 한 묶음으로 본 $3$개의 대상을 일렬로 세우는 경우의 수는 $3!=6$이고, 여학생 묶음 안에서 $3$명이 자리를 바꾸는 경우의 수는 $3!=6$이다.\n따라서 구하는 경우의 수는 $1\\times 3!\\times 3!=36$이다.",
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
    "difficultyReason": "특정 1명의 맨 앞 고정과 여학생 3명 이웃 묶음 조건을 함께 적용해 배열하는 2단계 문항이다.",
    "primaryMethod": "맨 앞 $1$명 고정 후 남은 남학생 $2$명과 여학생 묶음 $1$개를 $3!$로 세우고 묶음 내부 $3!$을 곱한다.",
    "decisiveStep": "특정 남학생 $1$명을 맨 앞에 고정해 남은 대상이 $3$덩어리가 됨을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FIXED_FRONT",
      "COND_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬의 실수배와 상등",
    "tags": [
      "행렬",
      "실수배",
      "서로같은행렬"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}-9&a\\\\6&-3\\end{pmatrix}$, $B=\\begin{pmatrix}b&-2\\\\-2&1\\end{pmatrix}$에 대하여 $A=kB$가 성립할 때, $a+b+k$의 값은? (단, $a, b, k$는 상수이다.) [3.6점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$A=kB$에서 $\\begin{pmatrix}-9&a\\\\6&-3\\end{pmatrix}=\\begin{pmatrix}kb&-2k\\\\-2k&k\\end{pmatrix}$이다.\n$(2,2)$ 성분에서 $k=-3$이고, $(1,1)$ 성분에서 $-3b=-9 \\Rightarrow b=3$, $(1,2)$ 성분에서 $a=-2(-3)=6$이다.\n따라서 $a+b+k=6+3+(-3)=6$이다.",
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
    "difficultyReason": "행렬의 실수배와 상등 조건으로 비례상수 $k$와 성분 $a, b$를 구하는 1단계 문항이다.",
    "primaryMethod": "$(2,2)$ 성분에서 $k=-3$을 먼저 구한 뒤 나머지 성분에 대입해 $a, b$를 찾는다.",
    "decisiveStep": "두 성분 모두 숫자로 주어진 $(2,1), (2,2)$에서 $k=-3$을 먼저 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-199",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_EQUALITY"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "다항식 전개와 합의·곱의 법칙",
    "tags": [
      "경우의수",
      "합의법칙",
      "곱의법칙"
    ],
    "content": "다항식 $(a+b)(x+y+z+w)+(p+q+r)(u+v)$를 전개했을 때 생기는 서로 다른 항의 개수는? [3.6점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$(a+b)(x+y+z+w)$를 전개하면 $2\\times 4=8$개의 서로 다른 항이 생기고,\n$(p+q+r)(u+v)$를 전개하면 $3\\times 2=6$개의 서로 다른 항이 생긴다.\n두 식에 공통인 문자가 없으므로 서로 다른 항의 개수는 $8+6=14$이다.",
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
    "difficultyReason": "공통 문자가 없는 두 다항식 곱의 합에서 곱의 법칙과 합의 법칙으로 항의 개수를 세는 1단계 문항이다.",
    "primaryMethod": "각 괄호 묶음의 항 개수를 곱한 $2\\times 4$와 $3\\times 2$를 더한다.",
    "decisiveStep": "두 항의 문자 집합이 서로소이므로 동류항이 없음을 확인하고 더하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "이차부등식",
    "tags": [
      "이차부등식",
      "인수분해",
      "정수해"
    ],
    "content": "이차부등식 $4x^2-4x-3\\le 0$을 만족시키는 정수 $x$의 개수는? [3.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "좌변을 인수분해하면 $(2x+1)(2x-3)\\le 0$이므로 해는 $-\\dfrac{1}{2}\\le x\\le \\dfrac{3}{2}$이다.\n따라서 정수 $x$는 $0, 1$의 $2$개이다.",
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
    "difficultyReason": "이차식을 인수분해하여 분수 경계 사이의 정수 개수를 세는 1단계 문항이다.",
    "primaryMethod": "$(2x+1)(2x-3)\\le 0$을 풀어 $-\\frac{1}{2}\\le x\\le \\frac{3}{2}$ 안의 정수를 센다.",
    "decisiveStep": "양 끝 분수 경계 $-0.5$와 $1.5$ 사이의 정수가 $0, 1$의 $2$개임을 세는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "category": "행렬의 연산",
    "tags": [
      "행렬",
      "실수배",
      "성분"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&-1\\\\3&4\\end{pmatrix}$, $B=\\begin{pmatrix}1&2\\\\-1&3\\end{pmatrix}$에 대하여 행렬 $2A-3B$의 $(1, 2)$ 성분을 $a$, $(2, 2)$ 성분을 $b$라 할 때, $a-b$의 값은? [3.7점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$5$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$2A-3B=2\\begin{pmatrix}2&-1\\\\3&4\\end{pmatrix}-3\\begin{pmatrix}1&2\\\\-1&3\\end{pmatrix}=\\begin{pmatrix}4&-2\\\\6&8\\end{pmatrix}-\\begin{pmatrix}3&6\\\\-3&9\\end{pmatrix}=\\begin{pmatrix}1&-8\\\\9&-1\\end{pmatrix}$\n따라서 $a=-8, b=-1$이므로 $a-b=-8-(-1)=-7$이다.",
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
    "difficultyReason": "행렬의 실수배와 뺄셈을 계산해 지정된 위치의 두 성분을 읽고 차를 구하는 1단계 문항이다.",
    "primaryMethod": "$2A-3B$를 계산해 $(1,2)$ 성분 $a=-8$과 $(2,2)$ 성분 $b=-1$을 빼서 구한다.",
    "decisiveStep": "음수 성분 $b=-1$을 뺄 때 부호 실수를 피하는 단계",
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
    "points": 3.7,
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
    "content": "연립부등식 $2x-1<3x+4\\le x+10$을 만족시키는 정수 $x$의 최댓값과 최솟값의 곱은? [3.7점]",
    "choices": [
      "$-15$",
      "$-12$",
      "$-9$",
      "$-8$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$2x-1<3x+4$에서 $x>-5$이다.\n$3x+4\\le x+10$에서 $2x\\le 6$, 즉 $x\\le 3$이다.\n공통 범위는 $-5<x\\le 3$이므로 정수 $x$의 최솟값은 $-4$, 최댓값은 $3$이다.\n따라서 최댓값과 최솟값의 곱은 $3\\times (-4)=-12$이다.",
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
    "difficultyReason": "$A<B\\le C$ 형태의 연립일차부등식을 풀어 정수 해의 최댓값·최솟값 곱을 구하는 2단계 문항이다.",
    "primaryMethod": "$2x-1<3x+4$와 $3x+4\\le x+10$을 연립해 $-5<x\\le 3$을 구한다.",
    "decisiveStep": "$-5$는 등호가 없어 최솟값이 $-4$가 됨을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION_APPLICATION",
    "conceptClusterKey": "H22-C-06-EQUATION_APPLICATION",
    "category": "삼차방정식의 켤레근",
    "tags": [
      "삼차방정식",
      "켤레근",
      "근과계수의관계"
    ],
    "content": "삼차방정식 $x^3+ax^2+bx-10=0$의 한 근이 $2-i$일 때, 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "계수가 모두 실수이므로 $2-i$가 근이면 켤레복소수 $2+i$도 근이다.\n나머지 한 근을 $\\gamma$라 하면 세 근의 곱은 $(2-i)(2+i)\\gamma=5\\gamma=10$이므로 $\\gamma=2$이다.\n따라서 세 근은 $2-i, 2+i, 2$이므로\n$a=-(2-i+2+i+2)=-6$\n$b=(2-i)(2+i)+(2-i)\\cdot 2+(2+i)\\cdot 2=5+4+4=13$\n그러므로 $a+b=-6+13=7$이다.",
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
    "difficultyReason": "실계수 삼차방정식의 켤레근과 세 근의 곱으로 나머지 한 실근을 구한 뒤 근과 계수의 관계로 $a, b$를 구하는 2단계 문항이다.",
    "primaryMethod": "켤레근 $2+i$와 세 근의 곱 $5\\gamma=10$으로 $\\gamma=2$를 구하고 근과 계수의 관계로 $a, b$를 계산한다.",
    "decisiveStep": "상수항 $-10$으로부터 세 근의 곱 $(2-i)(2+i)\\gamma=10$을 먼저 세워 $\\gamma=2$를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-176",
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
    "category": "조합과 여사건",
    "tags": [
      "조합",
      "소수",
      "여사건"
    ],
    "content": "$1$부터 $9$까지의 자연수가 하나씩 적힌 $9$개의 공 중에서 $3$개의 공을 동시에 꺼낸다. 소수가 적힌 공 $2$개와 소수가 아닌 수가 적힌 공 $1$개를 꺼내는 경우의 수를 $a$, 꺼낸 세 수의 곱이 짝수인 경우의 수를 $b$라 할 때, $a+b$의 값은? [4점]",
    "choices": [
      "$84$",
      "$92$",
      "$98$",
      "$104$",
      "$110$"
    ],
    "answer": "④",
    "solution": "$1$부터 $9$까지 중 소수는 $2, 3, 5, 7$의 $4$개, 소수가 아닌 수는 $1, 4, 6, 8, 9$의 $5$개이다.\n$a={}_4\\mathrm{C}_2\\times {}_5\\mathrm{C}_1=6\\times 5=30$\n세 수의 곱이 짝수인 경우는 전체에서 세 수 모두 홀수($1, 3, 5, 7, 9$의 $5$개)인 경우를 빼면 되므로\n$b={}_9\\mathrm{C}_3-{}_5\\mathrm{C}_3=84-10=74$\n따라서 $a+b=30+74=104$이다.",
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
    "difficultyReason": "소수 개수 분류 조합과 곱이 짝수인 경우의 여사건 조합을 각각 계산해 합산하는 2단계 문항이다.",
    "primaryMethod": "$a={}_4\\mathrm{C}_2\\times {}_5\\mathrm{C}_1$과 여사건 $b={}_9\\mathrm{C}_3-{}_5\\mathrm{C}_3$을 구해 더한다.",
    "decisiveStep": "소수에서 $1$을 제외하는 것과 곱이 짝수인 경우를 모두 홀수인 여사건으로 처리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EVEN_PRODUCT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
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
    "category": "행렬의 곱셈 성질",
    "tags": [
      "행렬",
      "행렬곱",
      "단위행렬"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}1\\\\-2\\end{pmatrix}$, $B=\\begin{pmatrix}2&1\\\\-1&3\\end{pmatrix}$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $E$는 이차 단위행렬이다.) [4점]<div class='note-box'>&lt;보기&gt;<br>ㄱ. 행렬 $AB$는 정의되지 않으나 행렬 $BA=\\begin{pmatrix}0\\\\-7\\end{pmatrix}$이다.<br>ㄴ. 행렬 $A^2$은 정의된다.<br>ㄷ. $B^2-5B+7E=O$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $A$는 $2\\times 1$ 행렬, $B$는 $2\\times 2$ 행렬이므로 $AB$는 정의되지 않고, $BA=\\begin{pmatrix}2&1\\\\-1&3\\end{pmatrix}\\begin{pmatrix}1\\\\-2\\end{pmatrix}=\\begin{pmatrix}0\\\\-7\\end{pmatrix}$이다. (참)\nㄴ. $A$는 정사각행렬이 아니므로 $A^2$은 정의되지 않는다. (거짓)\nㄷ. $B^2=\\begin{pmatrix}2&1\\\\-1&3\\end{pmatrix}\\begin{pmatrix}2&1\\\\-1&3\\end{pmatrix}=\\begin{pmatrix}3&5\\\\-5&8\\end{pmatrix}$이므로\n$B^2-5B+7E=\\begin{pmatrix}3&5\\\\-5&8\\end{pmatrix}-\\begin{pmatrix}10&5\\\\-5&15\\end{pmatrix}+\\begin{pmatrix}7&0\\\\0&7\\end{pmatrix}=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}=O$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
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
    "difficultyReason": "행렬 곱셈의 정의 조건(열과 행 일치)과 $2\\times 2$ 행렬의 다항식 계산을 합답형으로 판별하는 2단계 문항이다.",
    "primaryMethod": "$2\\times 1$과 $2\\times 2$ 행렬의 곱셈 가능 여부를 확인하고 $B^2-5B+7E$를 직접 계산한다.",
    "decisiveStep": "비정사각행렬 $A$에 대해 $AB$와 $A^2$이 정의되지 않음을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MATRIX_DIM"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "절댓값 부등식",
    "tags": [
      "절댓값",
      "일차부등식",
      "구간분할"
    ],
    "content": "부등식 $|x-1|+|2x+4|\\le 7$의 해가 $a\\le x\\le b$일 때, $a+b$의 값은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "(i) $x<-2$일 때: $-(x-1)-(2x+4)\\le 7 \\Rightarrow -3x-3\\le 7 \\Rightarrow x\\ge -\\dfrac{10}{3}$\n공통 범위는 $-\\dfrac{10}{3}\\le x<-2$이다.\n(ii) $-2\\le x<1$일 때: $-(x-1)+(2x+4)\\le 7 \\Rightarrow x+5\\le 7 \\Rightarrow x\\le 2$\n공통 범위는 $-2\\le x<1$이다.\n(iii) $x\\ge 1$일 때: $(x-1)+(2x+4)\\le 7 \\Rightarrow 3x+3\\le 7 \\Rightarrow x\\le \\dfrac{4}{3}$\n공통 범위는 $1\\le x\\le \\dfrac{4}{3}$이다.\n(i)~(iii)을 합하면 $-\\dfrac{10}{3}\\le x\\le \\dfrac{4}{3}$이므로 $a=-\\dfrac{10}{3}, b=\\dfrac{4}{3}$이다.\n따라서 $a+b=-\\dfrac{10}{3}+\\dfrac{4}{3}=-2$이다.",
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
    "difficultyReason": "절댓값 영점 $-2, 1$을 기준으로 세 구간으로 나누어 일차부등식을 풀고 양 끝값 합을 구하는 3단계 문항이다.",
    "primaryMethod": "$x<-2$, $-2\\le x<1$, $x\\ge 1$의 세 구간에서 절댓값을 풀어 $-\\frac{10}{3}\\le x\\le \\frac{4}{3}$를 얻는다.",
    "decisiveStep": "세 구간에서 얻은 해를 전제 구간과 교집합한 뒤 합쳐 $a, b$를 구하는 단계",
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "조합과 순열의 결합",
    "tags": [
      "조합",
      "순열",
      "여사건"
    ],
    "content": "OTT 플랫폼의 액션 영화 $5$편, 로맨스 영화 $3$편, 공포 영화 $3$편 중에서 액션 $2$편, 로맨스 $1$편, 공포 $1$편을 선택한 뒤, 선택한 $4$편의 영화를 로맨스 영화와 공포 영화가 서로 연속하지 않도록 시청 순서를 정하는 경우의 수는? [4점]",
    "choices": [
      "$1080$",
      "$720$",
      "$960$",
      "$1200$",
      "$1440$"
    ],
    "answer": "①",
    "solution": "영화를 선택하는 경우의 수는 ${}_5\\mathrm{C}_2\\times {}_3\\mathrm{C}_1\\times {}_3\\mathrm{C}_1=10\\times 3\\times 3=90$이다.\n선택한 $4$편 중 로맨스와 공포가 이웃하지 않도록 나열하는 경우의 수는\n전체 $4!$에서 로맨스와 공포가 이웃하는 $3!\\times 2!$를 뺀 $24-12=12$가지이다.\n따라서 구하는 경우의 수는 $90\\times 12=1080$이다.",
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
    "difficultyReason": "장르별 영화를 조합으로 먼저 선택한 뒤 특정 두 영화가 이웃하지 않도록 순열 배열하는 2단계 문항이다.",
    "primaryMethod": "조합으로 $4$편을 고른 뒤 여사건($4!-3!\\times 2!$)으로 비이웃 배열 수를 구해 곱한다.",
    "decisiveStep": "로맨스와 공포가 연속하지 않는 배열을 $4!-3!\\times 2!=12$로 계산하는 단계",
    "crossConceptKeys": [
      "CC_COMB_TO_PERM"
    ],
    "conditionKeys": [
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-196",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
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
      "켤레복소수"
    ],
    "content": "방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $\\dfrac{1}{\\omega+2}+\\dfrac{1}{\\overline{\\omega}+2}+\\dfrac{3}{\\omega^{18}}$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.1점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$이므로 $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.\n$\\dfrac{1}{\\omega+2}+\\dfrac{1}{\\overline{\\omega}+2}=\\dfrac{(\\omega+2)+(\\overline{\\omega}+2)}{(\\omega+2)(\\overline{\\omega}+2)}=\\dfrac{(\\omega+\\overline{\\omega})+4}{\\omega\\overline{\\omega}+2(\\omega+\\overline{\\omega})+4}=\\dfrac{-1+4}{1-2+4}=\\dfrac{3}{3}=1$\n또한 $\\omega^{18}=(\\omega^3)^6=1$이므로 $\\dfrac{3}{\\omega^{18}}=3$이다.\n따라서 구하는 값은 $1+3=4$이다.",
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
    "difficultyReason": "켤레근의 합·곱으로 대칭 분수식을 통분 계산하고 $\\omega^3=1$ 거듭제곱을 결합하는 3단계 문항이다.",
    "primaryMethod": "$\\omega+\\overline{\\omega}=-1, \\omega\\overline{\\omega}=1$을 통분 식에 대입해 $1$을 얻고 $\\omega^{18}=1$을 더한다.",
    "decisiveStep": "분수 두 항을 통분해 $\\omega+\\overline{\\omega}$와 $\\omega\\overline{\\omega}$의 대칭식으로 처리하는 단계",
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "이차부등식의 해의 조건",
    "tags": [
      "이차부등식",
      "판별식",
      "합답형"
    ],
    "content": "이차부등식 $x^2-2(k-1)x+12\\le 0$에 대한 설명으로 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.2점]<div class='note-box'>&lt;보기&gt;<br>ㄱ. $k=5$일 때, 이차부등식의 해는 $2\\le x\\le 6$이다.<br>ㄴ. 해가 존재하도록 하는 정수 $k$의 최솟값은 $5$이다.<br>ㄷ. 해가 존재하지 않도록 하는 모든 정수 $k$의 값의 합은 $7$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $k=5$를 대입하면 $x^2-8x+12\\le 0 \\Rightarrow (x-2)(x-6)\\le 0$이므로 해는 $2\\le x\\le 6$이다. (참)\nㄴ. 해가 존재하려면 판별식 $\\dfrac{D}{4}=(k-1)^2-12\\ge 0$, 즉 $|k-1|\\ge 2\\sqrt{3}$이어야 한다. 따라서 $k\\ge 1+2\\sqrt{3}$뿐만 아니라 $k\\le 1-2\\sqrt{3}$인 음의 정수도 해가 되므로 최솟값이 존재하지 않는다. (거짓)\nㄷ. 해가 존재하지 않으려면 $(k-1)^2<12$, 즉 $1-2\\sqrt{3}<k<1+2\\sqrt{3}$이다. $3<2\\sqrt{3}<4$이므로 $-3<1-2\\sqrt{3}<-2$, $4<1+2\\sqrt{3}<5$이다. 따라서 정수 $k$는 $-2, -1, 0, 1, 2, 3, 4$이고 합은 $7$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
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
    "difficultyReason": "이차부등식의 특정 값 풀이, 판별식 조건의 음수 영역 누락 함정, 무리수 범위 내 정수 합을 종합 판별하는 3단계 문항이다.",
    "primaryMethod": "판별식 $(k-1)^2-12$의 부호에 따라 $k\\le 1-2\\sqrt{3}$ 영역이 있음을 파악해 ㄴ을 반증하고 ㄷ의 정수를 센다.",
    "decisiveStep": "ㄴ에서 $k-1\\le -2\\sqrt{3}$인 음의 정수가 무수히 많음을 놓치지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISCRIMINANT"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.2,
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
    "category": "배수 판정과 곱의 법칙",
    "tags": [
      "경우의수",
      "배수",
      "곱의법칙"
    ],
    "content": "한 개의 주사위를 세 번 던져 나온 눈의 수를 차례로 백의 자리, 십의 자리, 일의 자리 숫자로 하여 세 자리 자연수를 만든다. 십의 자리 숫자가 짝수이고 이 세 자리 자연수가 $4$의 배수인 것의 개수는? [4.2점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$24$",
      "$36$"
    ],
    "answer": "③",
    "solution": "$4$의 배수는 끝의 두 자리(십의 자리와 일의 자리)가 $4$의 배수여야 한다.\n주사위 눈 $1$부터 $6$까지 중 십의 자리가 짝수($2, 4, 6$)이면서 $4$의 배수인 두 자리 수는 $24, 44, 64$의 $3$가지뿐이다.\n백의 자리 숫자는 $1$부터 $6$까지 $6$가지가 모두 가능하므로 구하는 세 자리 자연수의 개수는 $6\\times 3=18$이다.",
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
    "difficultyReason": "4의 배수 판정법과 주사위 눈($1\\sim 6$) 및 십의 자리 짝수 조건을 결합해 세는 2단계 문항이다.",
    "primaryMethod": "끝 두 자리가 짝수로 시작하는 $4$의 배수($24, 44, 64$)가 $3$가지임을 찾고 백의 자리 $6$을 곱한다.",
    "decisiveStep": "주사위 눈에는 $0$과 $8$이 없으므로 $20, 40, 60, 28$ 등이 제외되어 $24, 44, 64$만 남음을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DICE_1_TO_6",
      "COND_MULT_4"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "복이차방정식의 정수해",
    "tags": [
      "사차방정식",
      "복이차식",
      "정수해"
    ],
    "content": "자연수 $n$에 대하여 사차방정식 $81x^4-18(n^2+9)x^2+(n^2-9)^2=0$이 서로 다른 네 개의 정수해를 갖도록 하는 $30$ 이하의 자연수 $n$의 개수는? [4.3점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "좌변을 $x^2$에 대하여 인수분해하면\n$\\{9x^2-(n-3)^2\\}\\{9x^2-(n+3)^2\\}=0$\n$(3x-n+3)(3x+n-3)(3x-n-3)(3x+n+3)=0$\n네 근은 $x=\\pm\\dfrac{n-3}{3}$, $x=\\pm\\dfrac{n+3}{3}$이다.\n이 네 근이 모두 정수이려면 $n$은 $3$의 배수여야 한다.\n또한 네 근이 서로 다르려면 $n-3\\ne 0$, 즉 $n\\ne 3$이어야 한다($n=3$이면 $0$이 중근이 되어 서로 다른 근이 $3$개뿐이다).\n따라서 $30$ 이하의 자연수 $n$ 중 $3$의 배수($3, 6, 9, \\dots, 30$의 $10$개)에서 $3$을 제외한 $9$개이다.",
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
    "difficultyReason": "복이차식을 완전제곱 차 형태로 인수분해해 네 근 $\\pm\\frac{n\\pm 3}{3}$을 구한 뒤 정수해 조건($3$의 배수)과 서로 다른 4근 조건($n\\ne 3$)을 동시에 적용하는 4단계 고난도 문항이다.",
    "primaryMethod": "$\\{9x^2-(n-3)^2\\}\\{9x^2-(n+3)^2\\}=0$으로 인수분해해 $3\\mid n$과 $n\\ne 3$을 도출한다.",
    "decisiveStep": "$n=3$일 때 $x=0$이 중근이 되어 서로 다른 네 개의 정수해 조건을 위배함을 제외하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_4_ROOTS",
      "COND_INTEGER_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-173",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "category": "행렬의 거듭제곱과 합",
    "tags": [
      "행렬",
      "거듭제곱",
      "규칙성"
    ],
    "content": "이차 정사각행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=0\\ (i<j)$, $a_{ij}=1\\ (i\\ge j)$일 때, $A^2+A^4+A^6+\\cdots+A^{16}$의 모든 성분의 합은? [4.3점]",
    "choices": [
      "$80$",
      "$88$",
      "$96$",
      "$104$",
      "$112$"
    ],
    "answer": "②",
    "solution": "$A=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$이므로 $A^2=\\begin{pmatrix}1&0\\\\2&1\\end{pmatrix}$, $A^3=\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix}$, 즉 $A^n=\\begin{pmatrix}1&0\\\\n&1\\end{pmatrix}$이다.\n$A^{2k}$의 모든 성분의 합은 $1+0+2k+1=2k+2$이다.\n따라서 $k=1, 2, \\dots, 8$에 대하여 모두 더하면\n$(4+6+8+10+12+14+16+18)=\\dfrac{8\\times(4+18)}{2}=88$이다.",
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
    "difficultyReason": "성분 조건으로 하삼각행렬 $A$를 구성하고 $A^n$의 규칙을 찾아 짝수 거듭제곱 $8$개 항의 성분 합을 계산하는 3단계 문항이다.",
    "primaryMethod": "$A=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$에서 $A^{2k}=\\begin{pmatrix}1&0\\\\2k&1\\end{pmatrix}$을 구해 $k=1$부터 $8$까지 합산한다.",
    "decisiveStep": "$A^{2k}$의 성분 합 $2k+2$를 $8$개 항($4$부터 $18$까지) 빠짐없이 더하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산과 입체도형 겉넓이",
    "tags": [
      "다항식",
      "겉넓이",
      "인수분해"
    ],
    "content": "밑면의 반지름의 길이가 $a$이고 높이가 $b$인 원기둥 모양의 입체도형이 있다. 이 입체도형의 위아래 밑면을 수직으로 관통하도록 한 모서리의 길이가 $b$인 정육면체 모양의 구멍을 뚫었다. 남아 있는 입체도형의 겉넓이가 $132\\pi+50$일 때, 두 유리수 $a, b$에 대하여 $a+b$의 값은? (단, $b<\\sqrt{2}a$) [4.4점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "구멍을 뚫고 남은 입체도형의 겉넓이는\n(원기둥의 두 밑면 넓이 $-$ 정사각형 구멍 넓이 $\\times 2$) $+$ (원기둥 옆넓이) $+$ (뚫린 정육면체 안쪽 옆넓이 $4$면)\n$=(2\\pi a^2-2b^2)+2\\pi ab+4b^2=2\\pi(a^2+ab)+2b^2$\n이 값이 $132\\pi+50$이고 $a, b$가 유리수이므로\n$2b^2=50 \\Rightarrow b^2=25 \\Rightarrow b=5$ ($b>0$)\n$2(a^2+5a)=132 \\Rightarrow a^2+5a-66=0 \\Rightarrow (a+11)(a-6)=0$\n$a>0$이므로 $a=6$이다. ($b=5<6\\sqrt{2}$ 성립)\n따라서 $a+b=6+5=11$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "원기둥과 구멍의 치수 및 관통 방향이 모두 주어졌다."
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "관통된 정사각기둥 구멍의 상하 밑면 제외 및 내부 4면 추가를 반영해 겉넓이 식을 세우고 $\\pi$의 무리수 상등으로 유리수 $a, b$를 구하는 4단계 고난도 문항이다.",
    "primaryMethod": "겉넓이 $2\\pi(a^2+ab)+2b^2=132\\pi+50$에서 유리수부·$\\pi$ 계수를 분리해 $b=5, a=6$을 구한다.",
    "decisiveStep": "뚫린 구멍으로 인해 밑면 $2b^2$이 빠지고 내부 옆면 $4b^2$이 추가되어 순증가가 $+2b^2$임을 세우는 단계",
    "crossConceptKeys": [
      "CC_IRRATIONAL_EQUALITY"
    ],
    "conditionKeys": [
      "COND_RATIONAL_AB",
      "COND_B_LT_SQRT2A"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "색칠하기 경우의 수",
    "tags": [
      "경우의수",
      "색칠하기",
      "곱의법칙"
    ],
    "content": "$A$와 $C$는 서로 인접하고, $B$와 $D$는 각각 $A, C$와 모두 인접하지만 $B$와 $D$는 서로 인접하지 않는 $4$개의 영역 $A, B, C, D$가 있다. 서로 다른 $k$가지($k\\ge 4$)의 색을 사용하여 같은 색을 여러 번 사용해도 좋으나 인접한 영역은 서로 다른 색으로 칠하는 방법의 수가 $1050$일 때, $k$의 값은? [4.7점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$A$를 칠하는 방법은 $k$가지, $A$와 인접한 $C$를 칠하는 방법은 $k-1$가지이다.\n$B$는 $A, C$와 모두 인접하므로 $k-2$가지이고, $D$ 역시 $A, C$와만 인접하므로 $k-2$가지이다.\n따라서 전체 칠하는 방법의 수는\n$k(k-1)(k-2)^2=1050$\n$1050=7\\times 6\\times 5^2$이므로 $k=7$이다. ($k\\ge 4$에서 좌변은 증가함수이므로 유일하다.)",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "네 영역 사이의 인접 관계를 모두 설명했다."
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "영역 인접 관계에 따라 $k(k-1)(k-2)^2=1050$ 식을 세우고 소인수분해로 $k$를 역산하는 3단계 문항이다.",
    "primaryMethod": "$A, C$를 먼저 칠하고 $B, D$에 각각 $(k-2)$가지를 곱해 $k(k-1)(k-2)^2=1050$을 푼다.",
    "decisiveStep": "$B$와 $D$가 인접하지 않아 각각 $k-2$가지가 됨을 파악하고 $1050=7\\times 6\\times 5^2$으로 역산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_K_GE_4"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "category": "행렬의 곱셈과 성분 결정",
    "tags": [
      "행렬",
      "행렬곱",
      "성분"
    ],
    "content": "세 이차 정사각행렬 $A=\\begin{pmatrix}a&0\\\\0&0\\end{pmatrix}$, $B, C$가 다음 조건을 만족시킨다.<br><div class='note-box'>(가) $AB=CA$<br>(나) 행렬 $B$의 모든 성분의 합은 $-1$이다.<br>(다) 행렬 $C$의 $(1, 1)$ 성분과 $(2, 1)$ 성분이 같다.</div>$2B+C=\\begin{pmatrix}0&-3\\\\2&5\\end{pmatrix}$일 때, 행렬 $C$의 모든 성분의 합은? (단, $a$는 $0$이 아닌 상수이다.) [4.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$B=\\begin{pmatrix}b_{11}&b_{12}\\\\b_{21}&b_{22}\\end{pmatrix}$, $C=\\begin{pmatrix}c_{11}&c_{12}\\\\c_{21}&c_{22}\\end{pmatrix}$이라 하면\n$AB=\\begin{pmatrix}ab_{11}&ab_{12}\\\\0&0\\end{pmatrix}$, $CA=\\begin{pmatrix}ac_{11}&0\\\\ac_{21}&0\\end{pmatrix}$\n(가)에서 $a\\ne 0$이므로 $b_{11}=c_{11}$, $b_{12}=0$, $c_{21}=0$이다.\n(다)에서 $c_{11}=c_{21}=0$이므로 $b_{11}=0$이다.\n$2B+C=\\begin{pmatrix}0&c_{12}\\\\2b_{21}&2b_{22}+c_{22}\\end{pmatrix}=\\begin{pmatrix}0&-3\\\\2&5\\end{pmatrix}$에서 $c_{12}=-3$, $b_{21}=1$, $2b_{22}+c_{22}=5$이다.\n(나)에서 $b_{21}+b_{22}=-1$이므로 $b_{22}=-2$, $c_{22}=5-2(-2)=9$이다.\n따라서 행렬 $C=\\begin{pmatrix}0&-3\\\\0&9\\end{pmatrix}$의 모든 성분의 합은 $0-3+0+9=6$이다.",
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
    "difficultyReason": "$AB=CA$와 $C$의 성분 조건으로 $B, C$의 $0$ 성분을 먼저 소거하고 $2B+C$ 및 성분 합 조건으로 나머지 성분을 결정하는 3단계 문항이다.",
    "primaryMethod": "$AB=CA$ 성분 비교로 $b_{12}=c_{21}=0, b_{11}=c_{11}=0$을 구한 뒤 $2B+C$와 $B$의 성분 합을 연립한다.",
    "decisiveStep": "(가)와 (다)를 결합해 $B, C$의 $1$열과 $(1,2)$ 성분이 $0$으로 소거됨을 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_A_NONZERO"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-203",
    "problemTypeKey": "PT_H1_MATRIX_EQUATION",
    "templateKey": "TPL_H1_MATRIX_EQUATION_STRUCTURAL"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "크기 순서가 정해진 조합",
    "tags": [
      "조합",
      "부등식",
      "최솟값"
    ],
    "content": "<서논술형 1><br>$1$부터 $n$($n\\ge 9$)까지의 자연수 중에서 서로 다른 $5$개의 수를 뽑으려고 한다. 뽑은 $5$개의 수를 작은 것부터 크기 순서대로 나열했을 때, $3$번째에 놓이는 수가 $6$인 경우의 수가 $250$ 이상이 되도록 하는 자연수 $n$의 최솟값을 풀이 과정과 함께 구하시오. [5점]",
    "choices": [],
    "answer": "$14$",
    "solution": "$3$번째에 놓이는 수가 $6$이려면 $6$보다 작은 $1, 2, 3, 4, 5$ 중에서 $2$개를 뽑고, $6$보다 큰 $7, 8, \\dots, n$ ($n-6$개) 중에서 $2$개를 뽑아야 한다.\n따라서 경우의 수는 ${}_5\\mathrm{C}_2\\times {}_{n-6}\\mathrm{C}_2=10\\times \\dfrac{(n-6)(n-7)}{2}=5(n-6)(n-7)$이다.\n$5(n-6)(n-7)\\ge 250 \\Rightarrow (n-6)(n-7)\\ge 50$\n$n=13$일 때 $7\\times 6=42<50$, $n=14$일 때 $8\\times 7=56\\ge 50$이다.\n따라서 구하는 자연수 $n$의 최솟값은 $14$이다.",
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
    "difficultyReason": "중간값 $6$을 기준으로 좌우 개수 조합을 곱해 $5(n-6)(n-7)\\ge 250$ 이차부등식의 최소 자연수를 찾는 3단계 문항이다.",
    "primaryMethod": "${}_5\\mathrm{C}_2\\times {}_{n-6}\\mathrm{C}_2\\ge 250$ 식을 세워 $(n-6)(n-7)\\ge 50$을 만족하는 최소 자연수 $n=14$를 찾는다.",
    "decisiveStep": "$3$번째 수가 $6$이 될 조건을 좌측 $5$개 중 $2$개, 우측 $n-6$개 중 $2$개 선택으로 번역하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_N_GE_9"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "절댓값과 이차부등식 연립",
    "tags": [
      "연립부등식",
      "절댓값",
      "정수해"
    ],
    "content": "<서논술형 2><br>$x$에 대한 연립부등식 $\\begin{cases}|x-k|<3\\\\x^2-4x-5\\le 0\\end{cases}$을 만족시키는 정수 $x$가 존재할 때, 이 연립부등식을 만족시키는 모든 정수 $x$의 값의 합을 $p$라 하자. $p=5$가 되도록 하는 모든 정수 $k$의 값의 합을 풀이 과정과 함께 구하시오. [7점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$x^2-4x-5\\le 0$에서 $(x+1)(x-5)\\le 0$이므로 $-1\\le x\\le 5$이고, 이 안의 정수는 $-1, 0, 1, 2, 3, 4, 5$이다.\n$|x-k|<3$에서 $k-3<x<k+3$이므로 $k$가 정수일 때 이 안의 정수는 $k-2, k-1, k, k+1, k+2$의 연속된 $5$개이다.\n두 범위의 공통 정수가 존재하도록 정수 $k$별로 합 $p$를 구하면 다음과 같다.\n$k=-3$: $\\{-1\\} \\Rightarrow p=-1$\n$k=-2$: $\\{-1, 0\\} \\Rightarrow p=-1$\n$k=-1$: $\\{-1, 0, 1\\} \\Rightarrow p=0$\n$k=0$: $\\{-1, 0, 1, 2\\} \\Rightarrow p=2$\n$k=1$: $\\{-1, 0, 1, 2, 3\\} \\Rightarrow p=5$\n$k=2$: $\\{0, 1, 2, 3, 4\\} \\Rightarrow p=10$\n$k=3$: $\\{1, 2, 3, 4, 5\\} \\Rightarrow p=15$\n$k=4$: $\\{2, 3, 4, 5\\} \\Rightarrow p=14$\n$k=5$: $\\{3, 4, 5\\} \\Rightarrow p=12$\n$k=6$: $\\{4, 5\\} \\Rightarrow p=9$\n$k=7$: $\\{5\\} \\Rightarrow p=5$\n따라서 $p=5$가 되도록 하는 정수 $k$는 $1$과 $7$이므로, 모든 정수 $k$의 값의 합은 $1+7=8$이다.",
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
    "difficultyReason": "고정된 이차부등식 정수 집합 $\\{-1,\\dots,5\\}$와 이동하는 길이 $5$ 정수 윈도우의 교집합 합이 $5$가 되는 정수 $k$를 전수 분류해 찾는 4단계 고난도 서술형 문항이다.",
    "primaryMethod": "$-1\\le x\\le 5$와 $k-2\\le x\\le k+2$의 공통 정수 합 $p$를 정수 $k$별로 조사해 $p=5$인 $k=1, 7$을 찾는다.",
    "decisiveStep": "단독 원소 $\\{5\\}$만 남는 경계 $k=7$에서도 합이 $p=5$가 됨을 놓치지 않고 모두 찾는 단계",
    "crossConceptKeys": [
      "CC_SLIDING_WINDOW_SET"
    ],
    "conditionKeys": [
      "COND_INT_K"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬과 경로의 수",
    "tags": [
      "행렬",
      "행렬곱",
      "경로의수"
    ],
    "content": "<서논술형 3><br>어느 여행사에서 순천에 있는 두 지점 $1$과 $2$ 사이에 다음 표와 같은 관광 코스를 운영하고 있다.<div class='question-table-wrap'><table class='question-table'><thead><tr><th>코스</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr></thead><tbody><tr><th>출발 지점</th><td>1</td><td>1</td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td></tr><tr><th>도착 지점</th><td>1</td><td>2</td><td>2</td><td>2</td><td>1</td><td>2</td><td>2</td></tr></tbody></table></div>$i$지점에서 출발하여 $j$지점에 도착하는 관광 코스의 수를 $(i, j)$ 성분으로 하는 행렬을 $A$라 할 때, 다음 물음에 대하여 풀이 과정과 함께 답하시오. (단, $i=1, 2$, $j=1, 2$이고, 같은 코스를 여러 번 이용할 수도 있다.) [총 8점]<br>(1) 행렬 $A$를 구하시오. [2점]<br>(2) 행렬 $A$를 이용하여 $i$지점에서 출발하여 세 코스를 이어서 관광하고 $j$지점에 도착하는 모든 경우의 수를 모든 순서쌍 $(i,j)$에 대하여 더한 값을 구하시오. [6점]",
    "choices": [],
    "answer": "(1) $A=\\begin{pmatrix}1&3\\\\1&2\\end{pmatrix}$  (2) $76$",
    "solution": "(1) 표에서 $1\\to 1$은 $A$ ($1$개), $1\\to 2$는 $B, C, D$ ($3$개), $2\\to 1$은 $E$ ($1$개), $2\\to 2$는 $F, G$ ($2$개)이므로\n$A=\\begin{pmatrix}1&3\\\\1&2\\end{pmatrix}$\n(2) $i$지점에서 출발하여 세 코스를 이어서 관광하고 $j$지점에 도착하는 경우의 수는 행렬 $A^3$의 $(i, j)$ 성분과 같다.\n$A^2=\\begin{pmatrix}1&3\\\\1&2\\end{pmatrix}\\begin{pmatrix}1&3\\\\1&2\\end{pmatrix}=\\begin{pmatrix}4&9\\\\3&7\\end{pmatrix}$\n$A^3=A^2A=\\begin{pmatrix}4&9\\\\3&7\\end{pmatrix}\\begin{pmatrix}1&3\\\\1&2\\end{pmatrix}=\\begin{pmatrix}13&30\\\\10&23\\end{pmatrix}$\n따라서 구하는 모든 경우의 수의 합은 $A^3$의 모든 성분의 합인 $13+30+10+23=76$이다.",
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
    "difficultyReason": "표를 방향 그래프 인접행렬 $A$로 번역하고 $3$단계 경로 수가 $A^3$의 성분임을 이용해 $A^3$의 모든 성분 합을 구하는 4단계 고난도 서술형 문항이다.",
    "primaryMethod": "표를 $A=\\begin{pmatrix}1&3\\\\1&2\\end{pmatrix}$로 나타낸 뒤 $A^3$을 계산해 모든 성분의 합을 구한다.",
    "decisiveStep": "$3$코스를 이어서 이동하는 경우의 수가 행렬 거듭제곱 $A^3$의 성분으로 대응됨을 설명하고 정확히 곱하는 단계",
    "crossConceptKeys": [
      "CC_GRAPH_ADJACENCY_MATRIX"
    ],
    "conditionKeys": [
      "COND_3_STEP_PATH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  }
];
