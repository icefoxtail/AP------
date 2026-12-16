window.examTitle = "25_매산고_1학기_기말_고1_유사3";
window.examDisplayTitle = "2025 매산고 1학기 기말고사 고1 수학 유사3";
window.examMeta = {
  "stem": "25_매산고_1학기_기말_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1final/25_매산고_1학기_기말_고1_기출c.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    3,
    2,
    4,
    4,
    5,
    5,
    2,
    3,
    1,
    1,
    2,
    5,
    3,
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
    "points": 3.8,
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
    "category": "순열과 계승",
    "tags": [
      "순열",
      "계승"
    ],
    "content": "등식 ${}_n\\mathrm{P}_2+4!=80$을 만족시키는 자연수 $n$의 값은? (단, $n\\ge 2$) [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$4!=24$이므로 ${}_n\\mathrm{P}_2=80-24=56$이다.\n$n(n-1)=56=8\\times 7$이고 $n\\ge 2$인 자연수이므로 $n=8$이다.",
    "questionPlan": {
      "reason": "순열과 계승 등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계승 이항 후 연속 두 자연수 곱 분해",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4! 값을 이항해 n(n-1)=56을 세우고 자연수 n을 구하는 기본 확인 문항이다.",
    "primaryMethod": "4!=24를 이항해 n(n-1)=56을 만들고 8×7과 비교하여 n=8을 구한다.",
    "decisiveStep": "$n(n-1)=8\\times 7$에서 $n=8$을 얻는 단계",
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬의 뜻과 성분",
    "tags": [
      "행렬의 꼴",
      "행렬의 성분"
    ],
    "content": "행렬 $A=\\begin{pmatrix}2&1&-3&0\\\\ 4&-2&5&1\\end{pmatrix}$이 $m\\times n$ 행렬이고, 행렬 $A$의 $(1, 3)$ 성분과 $(2, 1)$ 성분의 곱을 $k$라 할 때, $m+n+k$의 값은? [3.8점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "행렬 $A$는 $2$개의 행과 $4$개의 열로 이루어져 있으므로 $2\\times 4$ 행렬이다. 즉, $m=2$, $n=4$이다.\n$(1, 3)$ 성분은 $-3$이고 $(2, 1)$ 성분은 $4$이므로 $k=(-3)\\times 4=-12$이다.\n따라서 $m+n+k=2+4+(-12)=-6$이다.",
    "questionPlan": {
      "reason": "행렬의 크기와 성분 판독 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "행·열 개수 및 성분 곱 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬의 크기와 지정된 위치의 성분을 읽어 계산하는 기본 확인 문항이다.",
    "primaryMethod": "2×4 행렬에서 m=2, n=4를 구하고 (1,3) 성분 -3과 (2,1) 성분 4의 곱 k=-12를 더한다.",
    "decisiveStep": "$(1, 3)$ 성분 $-3$과 $(2, 1)$ 성분 $4$를 정확히 읽는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-198",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 덧셈과 실수배",
    "tags": [
      "행렬의 뺄셈",
      "행렬의 실수배"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}3&-2\\\\ 1&4\\end{pmatrix}$, $B=\\begin{pmatrix}1&2\\\\ -3&5\\end{pmatrix}$에 대하여 행렬 $3A-2B$의 모든 성분의 합은? [3.9점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$3A-2B=\\begin{pmatrix}9&-6\\\\ 3&12\\end{pmatrix}-\\begin{pmatrix}2&4\\\\ -6&10\\end{pmatrix}=\\begin{pmatrix}7&-10\\\\ 9&2\\end{pmatrix}$이다.\n따라서 모든 성분의 합은 $7+(-10)+9+2=8$이다.",
    "questionPlan": {
      "reason": "2x2 행렬 실수배 및 뺄셈 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "성분별 계산 후 합산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2×2 행렬의 실수배와 뺄셈을 계산해 모든 성분의 합을 구하는 기본 확인 문항이다.",
    "primaryMethod": "3A-2B의 각 성분을 계산한 뒤 네 성분을 모두 더한다.",
    "decisiveStep": "$3A-2B=\\begin{pmatrix}7&-10\\\\ 9&2\\end{pmatrix}$를 정확히 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-200",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "category": "특정 조건이 있는 조합",
    "tags": [
      "조합",
      "곱의 법칙"
    ],
    "content": "수학 동아리의 회원 모집에 남학생 $6$명, 여학생 $4$명이 지원하였다. 이 지원자 중에서 남학생 $3$명, 여학생 $2$명을 뽑되, 특정 남학생 $\\mathrm{A}$는 반드시 포함하고 특정 여학생 $\\mathrm{B}$는 제외하여 뽑는 경우의 수는? [4.0점]",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$35$"
    ],
    "answer": "④",
    "solution": "특정 남학생 $\\mathrm{A}$는 이미 뽑혔으므로 나머지 남학생 $5$명 중에서 $2$명을 뽑는 경우의 수는 ${}_5\\mathrm{C}_2=10$이다.\n특정 여학생 $\\mathrm{B}$는 제외하므로 나머지 여학생 $3$명 중에서 $2$명을 뽑는 경우의 수는 ${}_3\\mathrm{C}_2=3$이다.\n따라서 구하는 경우의 수는 $10\\times 3=30$이다.",
    "questionPlan": {
      "reason": "특정 원소 포함·제외 조합 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "남학생·여학생 조합의 곱",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 남학생 1명을 미리 포함하고 특정 여학생 1명을 제외한 뒤 각각 나머지에서 뽑는 조합의 곱을 구하는 문항이다.",
    "primaryMethod": "남학생 5명 중 2명(5C2=10)과 여학생 3명 중 2명(3C2=3)을 곱해 30을 구한다.",
    "decisiveStep": "$\\mathrm{A}$ 포함은 ${}_5\\mathrm{C}_2$, $\\mathrm{B}$ 제외는 ${}_3\\mathrm{C}_2$로 인원과 뽑는 수를 조정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INCLUSION",
      "COND_EXCLUSION"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.1,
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
    "content": "연립부등식 $\\begin{cases}2x-3\\ge x-5\\\\ 7-2x>x-2\\end{cases}$을 만족시키는 모든 정수 $x$의 제곱의 합은? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$9$",
      "$10$",
      "$14$"
    ],
    "answer": "④",
    "solution": "첫째 부등식을 풀면 $x\\ge -2$이고, 둘째 부등식을 풀면 $3x<9$, 즉 $x<3$이다.\n따라서 공통해는 $-2\\le x<3$이다.\n이를 만족시키는 정수 $x$는 $-2, -1, 0, 1, 2$이므로 제곱의 합은 $(-2)^2+(-1)^2+0^2+1^2+2^2=10$이다.",
    "questionPlan": {
      "reason": "연립일차부등식 정수해 제곱합 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 일차부등식 풀이 후 교집합 정수 제곱합",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차부등식의 공통해에 속하는 정수를 구해 제곱의 합을 계산하는 기본 문항이다.",
    "primaryMethod": "x>=-2와 x<3의 공통해 -2<=x<3에서 정수 -2,-1,0,1,2의 제곱을 합한다.",
    "decisiveStep": "공통해 $-2\\le x<3$에서 정수 $3$은 제외하고 $-2, -1, 0, 1, 2$만 취하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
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
    "points": 4.2,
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
    "category": "대칭식 연립이차방정식",
    "tags": [
      "연립이차방정식",
      "판별식"
    ],
    "content": "연립방정식 $\\begin{cases}x+y+xy=6k\\\\ 2(x+y)-xy=3k\\end{cases}$가 오직 한 쌍의 실수 해를 갖도록 하는 양수 $k$의 값이 $\\dfrac{q}{p}$일 때, $p+q$의 값은? (단, $p, q$는 서로소인 자연수이다.) [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$x+y=u$, $xy=v$라 두면 $u+v=6k$, $2u-v=3k$이다.\n두 식을 더하면 $3u=9k \\implies u=3k$, $v=3k$이다.\n$x, y$는 이차방정식 $t^2-3kt+3k=0$의 두 근이므로 연립방정식이 오직 한 쌍의 실수 해를 가지려면 $x=y$, 즉 이 이차방정식이 중근을 가져야 한다.\n판별식 $D=(3k)^2-4(3k)=9k^2-12k=3k(3k-4)=0$에서 양수 $k=\\dfrac{4}{3}$이다.\n따라서 $p=3$, $q=4$이므로 $p+q=7$이다.",
    "questionPlan": {
      "reason": "대칭식 연립방정식 유일 실수해 판별식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합·곱 치환 후 t^2-ut+v=0 중근 판별식=0",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭식 x+y, xy를 k로 나타낸 뒤 t에 대한 이차방정식이 중근을 가질 때 오직 한 쌍의 해가 됨을 이용하는 문항이다.",
    "primaryMethod": "x+y=3k, xy=3k를 구해 t^2-3kt+3k=0의 판별식 D=0에서 양수 k=4/3을 구한다.",
    "decisiveStep": "대칭식 연립방정식이 오직 한 쌍의 해를 가지려면 $t^2-ut+v=0$이 중근($x=y$)을 가져야 함을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-175",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "연립일차부등식의 정수해",
    "tags": [
      "연립일차부등식",
      "정수해의 합"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}\\dfrac{x+1}{2}\\le \\dfrac{1}{3}\\\\ 4x>2x-a\\end{cases}$을 만족시키는 모든 정수 $x$의 합이 $-6$이 되도록 하는 모든 자연수 $a$의 값의 합은? [4.3점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "첫째 부등식을 풀면 $3(x+1)\\le 2 \\implies x\\le -\\dfrac{1}{3}$이고, 둘째 부등식을 풀면 $2x>-a \\implies x>-\\dfrac{a}{2}$이다.\n따라서 공통해는 $-\\dfrac{a}{2}<x\\le -\\dfrac{1}{3}$이다.\n$-\\dfrac{1}{3}$ 이하의 정수를 큰 것부터 나열하면 $-1, -2, -3, \\dots$이고 $-1+(-2)+(-3)=-6$이므로, 만족시키는 정수는 $-3, -2, -1$이어야 한다.\n그러므로 $-4\\le -\\dfrac{a}{2}<-3 \\implies 6<a\\le 8$이다.\n자연수 $a$는 $7, 8$이므로 합은 $7+8=15$이다.",
    "questionPlan": {
      "reason": "연립일차부등식 정수해 합 조건 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 해 정리 후 하한 경계 등호 판정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상한이 -1/3인 연립부등식에서 정수해 합이 -6이 되도록 하한 -a/2의 범위를 정해 자연수 a를 구하는 문항이다.",
    "primaryMethod": "-a/2<x<=-1/3에서 정수해가 -3,-2,-1이 되도록 -4<=-a/2<-3을 풀어 a=7, 8을 구한다.",
    "decisiveStep": "하한 경계 $-4\\le -\\dfrac{a}{2}<-3$의 등호 포함 여부를 정확히 가려내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER"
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
    "points": 4.4,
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
    "category": "절댓값과 이차부등식",
    "tags": [
      "절댓값 부등식",
      "이차부등식"
    ],
    "content": "부등식 $|3x-2|\\ge |x^2-2x+4|$를 만족시키는 모든 정수 $x$의 값의 합은? [4.4점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$x^2-2x+4=(x-1)^2+3>0$이므로 $|x^2-2x+4|=x^2-2x+4$이다.\n(i) $x\\ge \\dfrac{2}{3}$일 때: $3x-2\\ge x^2-2x+4 \\implies x^2-5x+6\\le 0 \\implies (x-2)(x-3)\\le 0$이므로 $2\\le x\\le 3$이다.\n(ii) $x<\\dfrac{2}{3}$일 때: $-3x+2\\ge x^2-2x+4 \\implies x^2+x+2\\le 0$인데, 판별식 $D=1-8=-7<0$이므로 해가 없다.\n따라서 부등식의 해는 $2\\le x\\le 3$이고, 정수 $x$는 $2, 3$이므로 합은 $2+3=5$이다.",
    "questionPlan": {
      "reason": "양수 이차식 포함 절댓값 부등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항상 양수인 이차식 절댓값 해제 후 2구간 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^2-2x+4>0임을 이용해 절댓값을 하나 벗기고 x=2/3 기준으로 나누어 이차부등식을 푸는 문항이다.",
    "primaryMethod": "x^2-2x+4>0을 확인한 뒤 x>=2/3에서 (x-2)(x-3)<=0을 얻고 x<2/3에서는 해가 없음을 보인다.",
    "decisiveStep": "$x^2-2x+4=(x-1)^2+3>0$임을 파악해 절댓값을 바로 없애는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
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
    "category": "항상 성립하는 이차부등식",
    "tags": [
      "절대부등식",
      "판별식"
    ],
    "content": "부등식 $(k-2)x^2-2(k-2)x-k-2<0$이 모든 실수 $x$에 대하여 성립하도록 하는 정수 $k$의 최댓값과 최솟값의 합은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "(i) $k=2$일 때: $-4<0$이 되어 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $k\\ne 2$일 때: 이차부등식이 모든 실수 $x$에 대하여 성립하려면 $k-2<0$이고 판별식 $D<0$이어야 한다.\n$\\dfrac{D}{4}=(k-2)^2-(k-2)(-k-2)=(k-2)(2k)<0 \\implies 0<k<2$\n(i), (ii)에 의해 $0<k\\le 2$이므로 정수 $k$는 $1, 2$이다.\n따라서 최댓값 $2$와 최솟값 $1$의 합은 $2+1=3$이다.",
    "questionPlan": {
      "reason": "최고차항 미지수 절대부등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "k=2 예외 처리 후 k<2, D<0 연립",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 0이 되는 k=2인 경우를 빠뜨리지 않고 판별식 조건과 합쳐 정수 k를 구하는 문항이다.",
    "primaryMethod": "k=2일 때 -4<0으로 성립함을 확인하고 k<2일 때 D/4<0에서 0<k<2를 구해 k=1,2를 합한다.",
    "decisiveStep": "$k=2$일 때 일차항까지 사라져 $-4<0$이 성립함을 놓치지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALL_REAL",
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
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
    "category": "자릿수 경우의 수",
    "tags": [
      "곱의 법칙",
      "자릿수 조건"
    ],
    "content": "'3·6·9 게임'은 참가자들이 돌아가며 자연수를 $1$부터 차례로 말하되 숫자 $3, 6, 9$가 들어가 있는 수는 말하지 않는 게임이다. $1$부터 $600$까지의 자연수 중에서 <u>말해야 하는</u> 수의 개수는? [4.5점]",
    "choices": [
      "$244$",
      "$245$",
      "$246$",
      "$250$",
      "$294$"
    ],
    "answer": "①",
    "solution": "$600$에는 숫자 $6$이 들어가므로 말하지 않는다. 따라서 $1$부터 $599$까지의 수 중 $3, 6, 9$가 없는 수의 개수를 구하면 된다.\n세 자리 수 $abc$ ($000$부터 $599$까지)로 생각하면\n- 백의 자리 $a$는 $\\{0, 1, 2, 4, 5\\}$의 $5$가지\n- 십의 자리 $b$는 $\\{0, 1, 2, 4, 5, 7, 8\\}$의 $7$가지\n- 일의 자리 $c$는 $\\{0, 1, 2, 4, 5, 7, 8\\}$의 $7$가지\n이므로 전체 $5\\times 7\\times 7=245$가지이다. 이 중 자연수가 아닌 $000$($0$) $1$개를 제외하면 $245-1=244$개이다.",
    "questionPlan": {
      "reason": "금지 숫자 제외 자릿수 곱의 법칙 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "000~599 자릿수 선택 후 000 제외",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1부터 600까지 3,6,9가 포함되지 않은 자연수를 000~599의 각 자릿수 선택과 000 제외로 세는 문항이다.",
    "primaryMethod": "600을 제외하고 000~599에서 백의 자리 5가지, 십의 자리 7가지, 일의 자리 7가지를 곱한 뒤 000 1개를 뺀다.",
    "decisiveStep": "$000$을 포함해 $5\\times 7\\times 7=245$를 구한 뒤 $0$을 $1$개 빼서 $244$를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXCLUSION"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "category": "행렬의 교환법칙",
    "tags": [
      "행렬의 곱셈",
      "교환법칙"
    ],
    "content": "두 실수 $x, y$에 대하여 두 행렬 $A=\\begin{pmatrix}1&x\\\\ -2&0\\end{pmatrix}$, $B=\\begin{pmatrix}0&y\\\\ 2&x\\end{pmatrix}$가 $(A+B)^2=A^2+2AB+B^2$을 만족시킬 때, $x^2+y^2$의 값은? [4.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$(A+B)^2=A^2+AB+BA+B^2=A^2+2AB+B^2$이 성립하려면 $AB=BA$이어야 한다.\n$AB=\\begin{pmatrix}1&x\\\\ -2&0\\end{pmatrix}\\begin{pmatrix}0&y\\\\ 2&x\\end{pmatrix}=\\begin{pmatrix}2x&y+x^2\\\\ 0&-2y\\end{pmatrix}$,\n$BA=\\begin{pmatrix}0&y\\\\ 2&x\\end{pmatrix}\\begin{pmatrix}1&x\\\\ -2&0\\end{pmatrix}=\\begin{pmatrix}-2y&0\\\\ 2-2x&2x\\end{pmatrix}$\n두 행렬이 같으므로 $(2, 1)$ 성분에서 $0=2-2x \\implies x=1$이고, $(1, 1)$ 성분에서 $2x=-2y \\implies y=-x=-1$이다.\n(나머지 성분 $(1, 2)$에서 $y+x^2=-1+1=0$, $(2, 2)$에서 $-2y=2=2x$도 모두 성립한다.)\n따라서 $x^2+y^2=1^2+(-1)^2=2$이다.",
    "questionPlan": {
      "reason": "행렬 교환법칙 성립 조건 AB=BA 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "AB, BA 직접 곱 후 성분 상등 비교",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(A+B)^2=A^2+2AB+B^2이 AB=BA와 동치임을 이용해 미지수 x, y를 구하는 문항이다.",
    "primaryMethod": "AB=BA를 세워 성분 비교로 x=1, y=-1을 구하고 x^2+y^2=2를 얻는다.",
    "decisiveStep": "주어진 등식이 $AB=BA$와 동치임을 파악하고 $AB, BA$의 성분을 비교하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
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
    "category": "행렬의 곱셈과 연립이차방정식",
    "tags": [
      "행렬의 곱셈",
      "연립이차방정식"
    ],
    "content": "실수 $x, y$가 $\\begin{cases}\\begin{pmatrix}x&y\\end{pmatrix}\\begin{pmatrix}1&-1\\\\ -2&2\\end{pmatrix}\\begin{pmatrix}x\\\\ y\\end{pmatrix}=0\\\\ \\begin{pmatrix}x&y\\end{pmatrix}\\begin{pmatrix}2&1\\\\ -1&1\\end{pmatrix}\\begin{pmatrix}x\\\\ y\\end{pmatrix}=20\\end{cases}$을 만족시킬 때, $x^2+y^2$의 최솟값은? [4.6점]",
    "choices": [
      "$10$",
      "$\\dfrac{100}{9}$",
      "$12$",
      "$\\dfrac{40}{3}$",
      "$15$"
    ],
    "answer": "②",
    "solution": "첫째 식의 좌변을 전개하면\n$\\begin{pmatrix}x-2y&-x+2y\\end{pmatrix}\\begin{pmatrix}x\\\\ y\\end{pmatrix}=x^2-3xy+2y^2=(x-y)(x-2y)=0$\n이므로 $x=y$ 또는 $x=2y$이다.\n둘째 식의 좌변을 전개하면 $\\begin{pmatrix}2x-y&x+y\\end{pmatrix}\\begin{pmatrix}x\\\\ y\\end{pmatrix}=2x^2+y^2=20$이다.\n(i) $x=y$일 때: $3y^2=20 \\implies y^2=\\dfrac{20}{3}$이므로 $x^2+y^2=2y^2=\\dfrac{40}{3}$이다.\n(ii) $x=2y$일 때: $8y^2+y^2=9y^2=20 \\implies y^2=\\dfrac{20}{9}$이므로 $x^2+y^2=5y^2=\\dfrac{100}{9}$이다.\n$\\dfrac{100}{9}<\\dfrac{120}{9}=\\dfrac{40}{3}$이므로 구하는 최솟값은 $\\dfrac{100}{9}$이다.",
    "questionPlan": {
      "reason": "이차형식 행렬곱 전개 연립이차방정식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "행렬곱 전개 후 인수분해 및 대입 비교",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1×2, 2×2, 2×1 행렬의 곱을 전개해 연립이차방정식을 만들고 두 경우 중 x^2+y^2의 최솟값을 구하는 문항이다.",
    "primaryMethod": "첫째 행렬곱에서 (x-y)(x-2y)=0을, 둘째 행렬곱에서 2x^2+y^2=20을 얻어 두 경우의 x^2+y^2을 비교한다.",
    "decisiveStep": "첫째 행렬곱이 $(x-y)(x-2y)=0$으로 인수분해됨을 구해 $x=y$와 $x=2y$로 나누는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-203",
    "problemTypeKey": "PT_H1_MATRIX_EQUATION",
    "templateKey": "TPL_H1_MATRIX_EQUATION_STRUCTURAL"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
      "곱의 법칙",
      "합의 법칙",
      "색칠하기"
    ],
    "content": "그림과 같이 여섯 개의 영역 (가), (나), (다), (라), (마), (바)로 이루어진 지도가 있다. 중앙의 영역 (가)를 네 개의 영역 (나), (다), (라), (마)가 시계 방향으로 고리 모양을 이루며 둘러싸고, 바깥쪽 영역 (바)는 (나), (다), (라), (마)와 모두 접한다. 서로 다른 $5$가지 색의 전부 또는 일부를 사용하여 인접한 영역을 서로 다른 색으로 칠하는 경우의 수는? (단, 같은 색을 중복하여 사용할 수 있고 회전하여 일치하는 경우는 다른 것으로 본다.) [4.7점]",
    "choices": [
      "$540$",
      "$600$",
      "$660$",
      "$720$",
      "$780$"
    ],
    "answer": "⑤",
    "solution": "영역 (가)와 (바)는 서로 접하지 않지만 나머지 네 영역 (나), (다), (라), (마)와 모두 접하므로 (가)와 (바)의 색이 같은지 다른지로 나눈다.\n(i) (가)와 (바)를 같은 색으로 칠하는 경우: 색을 고르는 방법은 $5$가지이고, (나), (다), (라), (마)에는 남은 $4$가지 색으로 원형 고리 $4$칸을 이웃하지 않게 칠해야 한다.\n- (나)와 (라)가 같은 색일 때: (나)((라)) $4$가지 $\\times$ (다) $3$가지 $\\times$ (마) $3$가지 $=36$가지\n- (나)와 (라)가 다른 색일 때: (나) $4$가지 $\\times$ (라) $3$가지 $\\times$ (다) $2$가지 $\\times$ (마) $2$가지 $=48$가지\n따라서 $5\\times (36+48)=5\\times 84=420$가지이다.\n(ii) (가)와 (바)를 다른 색으로 칠하는 경우: 색을 고르는 방법은 $5\\times 4=20$가지이고, (나), (다), (라), (마)에는 남은 $3$가지 색으로 칠해야 한다.\n- (나)와 (라)가 같은 색일 때: $3\\times 2\\times 2=12$가지\n- (나)와 (라)가 다른 색일 때: $3\\times 2\\times 1\\times 1=6$가지\n따라서 $20\\times (12+6)=20\\times 18=360$가지이다.\n그러므로 전체 경우의 수는 $420+360=780$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_매산고_1학기_기말_고1_유사3_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "㉮·㉳ 동색/이색 분류 및 고리 4칸 ㉯·㉱ 동색/이색 분류",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비인접한 중앙 ㉮와 외곽 ㉳의 색 일치 여부, 그리고 고리의 맞은편 ㉯와 ㉱의 색 일치 여부로 이중 분류해 세는 문항이다.",
    "primaryMethod": "㉮=㉳인 경우(5×84=420)와 ㉮≠㉳인 경우(20×18=360)로 나누고 각각 ㉯=㉱/㉯≠㉱로 세어 더한다.",
    "decisiveStep": "(가)와 (바)가 같은 색인지 다른 색인지에 따라 고리 영역에 쓸 수 있는 색 수가 $4$가지와 $3$가지로 갈림을 분류하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJACENT_DIFF"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "image": "assets/images/25_매산고_1학기_기말_고1_유사3/q13-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-186",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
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
    "category": "행렬의 곱셈과 미지수 결정",
    "tags": [
      "행렬의 거듭제곱",
      "연립일차방정식"
    ],
    "content": "이차 정사각행렬 $A$에 대하여 $A\\begin{pmatrix}2\\\\ 1\\end{pmatrix}=\\begin{pmatrix}4\\\\ 1\\end{pmatrix}$, $A^2\\begin{pmatrix}2\\\\ 1\\end{pmatrix}=\\begin{pmatrix}6\\\\ -1\\end{pmatrix}$일 때, 행렬 $A^2-3A$의 모든 성분의 합은? [4.8점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "$A=\\begin{pmatrix}a&b\\\\ c&d\\end{pmatrix}$라 하면 $A\\begin{pmatrix}2\\\\ 1\\end{pmatrix}=\\begin{pmatrix}2a+b\\\\ 2c+d\\end{pmatrix}=\\begin{pmatrix}4\\\\ 1\\end{pmatrix}$이므로 $2a+b=4$, $2c+d=1$이다.\n또 $A^2\\begin{pmatrix}2\\\\ 1\\end{pmatrix}=A\\begin{pmatrix}4\\\\ 1\\end{pmatrix}=\\begin{pmatrix}4a+b\\\\ 4c+d\\end{pmatrix}=\\begin{pmatrix}6\\\\ -1\\end{pmatrix}$이므로 $4a+b=6$, $4c+d=-1$이다.\n두 식을 연립해 빼면 $2a=2 \\implies a=1, b=2$이고, $2c=-2 \\implies c=-1, d=3$이므로 $A=\\begin{pmatrix}1&2\\\\ -1&3\\end{pmatrix}$이다.\n$A^2=\\begin{pmatrix}1&2\\\\ -1&3\\end{pmatrix}\\begin{pmatrix}1&2\\\\ -1&3\\end{pmatrix}=\\begin{pmatrix}-1&8\\\\ -4&7\\end{pmatrix}$, $3A=\\begin{pmatrix}3&6\\\\ -3&9\\end{pmatrix}$이므로 $A^2-3A=\\begin{pmatrix}-4&2\\\\ -1&-2\\end{pmatrix}$이다.\n따라서 모든 성분의 합은 $(-4)+2+(-1)+(-2)=-5$이다.",
    "questionPlan": {
      "reason": "행렬 A의 성분 역추적 및 다항행렬 계산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A^2v=A(Av) 연립방정식으로 A 결정 후 A^2-3A 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "A(2,1)^T와 A^2(2,1)^T=A(4,1)^T로부터 2×2 행렬 A의 네 성분을 모두 결정해 A^2-3A를 구하는 심화 문항이다.",
    "primaryMethod": "A=[[a,b],[c,d]]로 두고 A(2,1)^T=(4,1)^T, A(4,1)^T=(6,-1)^T를 연립해 A를 구한 뒤 A^2-3A를 계산한다.",
    "decisiveStep": "$A^2\\begin{pmatrix}2\\\\ 1\\end{pmatrix}=A\\left(A\\begin{pmatrix}2\\\\ 1\\end{pmatrix}\\right)=A\\begin{pmatrix}4\\\\ 1\\end{pmatrix}$을 이용해 두 번째 연립방정식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-203",
    "problemTypeKey": "PT_H1_MATRIX_EQUATION",
    "templateKey": "TPL_H1_MATRIX_EQUATION_STRUCTURAL"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "절댓값 이차함수와 직선의 교점",
    "tags": [
      "절댓값 함수",
      "연립방정식",
      "판별식"
    ],
    "content": "$x, y$에 대한 연립방정식 $\\begin{cases}y=x^2-4|x|+3\\\\ y=x+k\\end{cases}$의 서로 다른 실근의 개수가 $4$가 되도록 하는 실수 $k$의 값의 범위가 $\\alpha<k<\\beta$일 때, $\\alpha+\\beta$의 값은? [4.9점]",
    "choices": [
      "$\\dfrac{15}{4}$",
      "$4$",
      "$\\dfrac{17}{4}$",
      "$\\dfrac{9}{2}$",
      "$5$"
    ],
    "answer": "①",
    "solution": "주어진 연립방정식이 서로 다른 $4$개의 실근을 가지려면 $x\\ge 0$에서 서로 다른 두 실근, $x<0$에서 서로 다른 두 실근을 각각 가져야 한다.\n(i) $x\\ge 0$일 때: $x^2-4x+3=x+k \\implies x^2-5x+3-k=0$\n$0$ 이상의 서로 다른 두 실근을 가지려면 판별식 $D_1=25-4(3-k)=13+4k>0 \\implies k>-\\dfrac{13}{4}$, 두 근의 합 $5>0$, 두 근의 곱 $3-k\\ge 0 \\implies k\\le 3$이어야 한다.\n(ii) $x<0$일 때: $x^2+4x+3=x+k \\implies x^2+3x+3-k=0$\n서로 다른 두 음의 실근을 가지려면 판별식 $D_2=9-4(3-k)=4k-3>0 \\implies k>\\dfrac{3}{4}$, 두 근의 합 $-3<0$, 두 근의 곱 $3-k>0 \\implies k<3$이어야 한다.\n(i), (ii)를 동시에 만족시키는 범위는 $\\dfrac{3}{4}<k<3$이므로 $\\alpha=\\dfrac{3}{4}$, $\\beta=3$이고 $\\alpha+\\beta=\\dfrac{15}{4}$이다.",
    "questionPlan": {
      "reason": "x^2-4|x|+3과 직선 y=x+k 교점 4개 조건 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x>=0과 x<0 각각 서로 다른 두 실근 조건 연립",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 포함 이차곡선과 직선이 서로 다른 4점에서 만나도록 x>=0, x<0 각각에서 부호 조건과 판별식을 연립하는 심화 문항이다.",
    "primaryMethod": "x>=0에서 두 근(k<=3, k>-13/4)과 x<0에서 두 음근(3/4<k<3)의 공통범위 3/4<k<3을 구한다.",
    "decisiveStep": "좌우 영역에서 각각 서로 다른 두 실근을 가질 판별식과 근의 곱(부호) 조건을 모두 세우는 단계",
    "crossConceptKeys": [
      "CC_ROOT_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합의 성질",
    "tags": [
      "조합",
      "방정식"
    ],
    "content": "〈단답형 1〉<br>합창 경연 대회에 참가 신청서를 제출한 $n$개 팀 중에서 본선 무대에 오를 $n-3$개 팀을 뽑는 경우의 수가 $56$일 때, 자연수 $n$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$8$",
    "solution": "${}_n\\mathrm{C}_{n-3}={}_n\\mathrm{C}_3=\\dfrac{n(n-1)(n-2)}{6}=56$이므로 $n(n-1)(n-2)=336=8\\times 7\\times 6$이다.\n따라서 $n=8$이다.",
    "questionPlan": {
      "reason": "조합 대칭성 이용 자연수 n 결정 단답형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "nC_{n-3}=nC_3 변환 후 연속 세 자연수 곱 분해",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "nC_{n-3}=nC_3 성질을 이용해 n(n-1)(n-2)=336을 만족하는 자연수 n을 구하는 기본 단답형 문항이다.",
    "primaryMethod": "nC_{n-3}=nC_3=56에서 n(n-1)(n-2)=336=8×7×6을 비교해 n=8을 구한다.",
    "decisiveStep": "${}_n\\mathrm{C}_{n-3}={}_n\\mathrm{C}_3$으로 바꾸어 $n(n-1)(n-2)=336$을 세우는 단계",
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 거듭제곱과 주기성",
    "tags": [
      "행렬의 거듭제곱",
      "주기성"
    ],
    "content": "〈단답형 2〉<br>이차 정사각행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=\\begin{cases}3-2j & (i=1)\\\\ 2-j & (i=2)\\end{cases}$ ($i=1, 2$, $j=1, 2$)일 때, 행렬 $A+A^2+A^3+\\cdots+A^{2026}$의 모든 성분의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "$A=\\begin{pmatrix}1&-1\\\\ 1&0\\end{pmatrix}$이다.\n$A^2=\\begin{pmatrix}1&-1\\\\ 1&0\\end{pmatrix}\\begin{pmatrix}1&-1\\\\ 1&0\\end{pmatrix}=\\begin{pmatrix}0&-1\\\\ 1&-1\\end{pmatrix}$, $A^3=A^2A=\\begin{pmatrix}-1&0\\\\ 0&-1\\end{pmatrix}=-E$이므로\n$A^4=-A$, $A^5=-A^2$, $A^6=E$이다. 따라서 주기는 $6$이고 연속한 $6$개 항의 합 $A+A^2+A^3+A^4+A^5+A^6=O$이다.\n$2026=6\\times 337+4$이므로\n$A+A^2+\\cdots+A^{2026}=A+A^2+A^3+A^4=A^2+A^3=\\begin{pmatrix}0&-1\\\\ 1&-1\\end{pmatrix}+\\begin{pmatrix}-1&0\\\\ 0&-1\\end{pmatrix}=\\begin{pmatrix}-1&-1\\\\ 1&-2\\end{pmatrix}$이다.\n따라서 모든 성분의 합은 $(-1)+(-1)+1+(-2)=-3$이다.",
    "questionPlan": {
      "reason": "성분식 행렬 거듭제곱 주기성 단답형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A^3=-E 주기 6 확인 후 2026 mod 6=4 합산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "성분식으로 정의된 행렬 A의 거듭제곱에서 A^3=-E(주기 6)를 발견해 2026항의 합을 A^2+A^3으로 축약하는 문항이다.",
    "primaryMethod": "A=[[1,-1],[1,0]]에서 A^3=-E, A+...+A^6=O임을 보이고 2026=6×337+4로 A^2+A^3의 성분 합 -3을 구한다.",
    "decisiveStep": "$A^3=-E$로부터 연속한 $6$개 항의 합이 $O$임을 찾고 $A+A^4=O$로 $A^2+A^3$만 남기는 단계",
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
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "절댓값 방정식과 이차부등식",
    "tags": [
      "이차함수",
      "절댓값 방정식",
      "이차부등식"
    ],
    "content": "〈단답형 3〉<br>최고차항의 계수가 양수인 이차함수 $f(x)$와 최고차항의 계수가 음수인 이차함수 $g(x)$가 다음 조건을 만족시킨다.<br><div class='note-box'>(가) 연립방정식 $\\begin{cases}|f(x)|=1\\\\ |g(x)|=1\\end{cases}$의 서로 다른 실근의 개수는 $3$이고, 세 근의 합은 $12$이다.<br>(나) 방정식 $\\{|f(x)|-1\\}\\{|g(x)|-1\\}=0$의 서로 다른 실근의 개수는 $4$이고, 네 근의 합은 $20$이다.</div>$f(3)\\lt f(6)$일 때, 부등식 $f(x)\\le g(x)$의 해를 구하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{8}{3}\\le x\\le 6$",
    "solution": "$|f(x)|=1$의 실근과 $|g(x)|=1$의 실근의 교집합 원소가 $3$개(합 $12$)이고 합집합 원소가 $4$개(합 $20$)이므로, 교집합에 속하지 않는 나머지 $1$개의 근은 $20-12=8$이다.\n$|f(x)|=1$의 서로 다른 실근은 $3$개 또는 $4$개이다. 만약 $4$개라면 합이 $20$이므로 대칭축은 $x=5$이다. 이때 위로 열린 포물선에서 $f(3)>f(6)$이 되어 모순이다.\n따라서 $|f(x)|=1$의 세 근은 모두 공통근이고, 합이 $12$이므로 대칭축은 $x=4$이다. 세 근은 $4-d,4,4+d$ ($d>0$)이고 $f(4)=-1$, $f(4-d)=f(4+d)=1$이다.\n$|g(x)|=1$은 이 세 근과 $8$을 근으로 가지므로 대칭축은 $x=5$이다. $8$과 대칭인 $2$도 근이므로 $4-d=2$, 즉 $d=2$이다.\n따라서 $f(x)=a(x-4)^2-1$이고 $f(2)=4a-1=1 \\implies a=\\dfrac{1}{2}$, 즉 $f(x)=\\dfrac{1}{2}(x-4)^2-1$이다.\n한편 $|g(x)|=1$의 네 근은 $2, 4, 6, 8$이고 $g(x)$는 위로 볼록하므로 $g(4)=g(6)=1$, $g(2)=g(8)=-1$이다.\n대칭축은 $x=5$이므로 $g(x)=-b(x-5)^2+c$라 두면 $g(4)=c-b=1$, $g(2)=c-9b=-1$에서 $8b=2 \\implies b=\\dfrac{1}{4}$, $c=\\dfrac{5}{4}$이다.\n이제 부등식 $f(x)\\le g(x)$를 풀면\n$\\dfrac{1}{2}(x-4)^2-1\\le -\\dfrac{1}{4}(x-5)^2+\\dfrac{5}{4}$\n양변에 $4$를 곱해 정리하면 $2(x^2-8x+16)-4\\le -(x^2-10x+25)+5 \\implies 3x^2-26x+48\\le 0$\n$(3x-8)(x-6)\\le 0$이므로 구하는 해는 $\\dfrac{8}{3}\\le x\\le 6$이다.",
    "questionPlan": {
      "reason": "절댓값 이차함수 근 집합 분석 및 이차부등식 풀이 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합집합·교집합 차로 네 근 확정 후 f(x), g(x) 결정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "|f(x)|=1과 |g(x)|=1의 교집합(3개, 합 12)과 합집합(4개, 합 20)으로부터 두 이차함수를 복원해 부등식 f(x)<=g(x)를 푸는 최고난도 단답형 문항이다.",
    "primaryMethod": "네 근 {2,4,6,8}과 교집합 {2,4,6}을 복원해 f(x)=1/2(x-4)^2-1, g(x)=-1/4(x-5)^2+5/4를 구하고 f(x)<=g(x)를 푼다.",
    "decisiveStep": "합집합과 교집합의 차 $20-12=8$과 $f(3)<f(6)$ 조건으로 $|f(x)|=1$의 근이 $\\{2, 4, 6\\}$임을 확정하는 단계",
    "crossConceptKeys": [
      "CC_SET_INTERSECTION_UNION"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_SOLUTION"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "유리계수 사차방정식의 켤레근",
    "tags": [
      "사차방정식",
      "켤레근",
      "유리수 계수"
    ],
    "content": "〈서술형 1〉<br>사차방정식 $x^4+ax^3+bx^2+cx+d=0$이 $\\sqrt{3}+i$를 근으로 가질 때, 유리수 $a, b, c, d$에 대하여 $a+b+c+d$의 값을 구하는 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [10점]",
    "choices": [],
    "answer": "$12$",
    "solution": "$x=\\sqrt{3}+i$를 변형하여 $x-\\sqrt{3}=i$의 양변을 제곱하면\n$x^2-2\\sqrt{3}x+3=-1 \\implies x^2+4=2\\sqrt{3}x$\n다시 양변을 제곱하면\n$(x^2+4)^2=12x^2 \\implies x^4+8x^2+16=12x^2 \\implies x^4-4x^2+16=0$\n이때 $x^4+ax^3+bx^2+cx+d=0$과 $x^4-4x^2+16=0$은 모두 $\\sqrt{3}+i$를 근으로 갖는 유리계수 사차방정식이다.\n유리수 계수 조건에서 $\\sqrt{3}+i$가 근이면 $\\sqrt{3}-i$, $-\\sqrt{3}+i$, $-\\sqrt{3}-i$도 모두 근이므로 최고차항의 계수가 $1$인 사차방정식은 $x^4-4x^2+16=0$으로 유일하다.\n따라서 $a=0, b=-4, c=0, d=16$이므로 $a+b+c+d=0+(-4)+0+16=12$이다.",
    "questionPlan": {
      "reason": "유리계수 사차방정식 무리·허수 켤레근 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이중 제곱으로 사차식 도출 및 유일성 서술",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 계수 사차방정식의 한 근 √3+i로부터 네 켤레근과 최고차항 계수 1인 방정식의 유일성을 이용해 계수를 구하는 문항이다.",
    "primaryMethod": "x-√3=i와 x^2+4=2√3x를 연속 제곱해 x^4-4x^2+16=0을 얻고 네 켤레근으로 유일성을 보여 a+b+c+d=12를 구한다.",
    "decisiveStep": "유리계수 조건에 의해 네 켤레근 $\\pm\\sqrt{3}\\pm i$를 모두 가지므로 $x^4-4x^2+16=0$이 유일함을 서술하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL_COEFF"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-157",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "포함-배제와 서로소 조합",
    "tags": [
      "조합",
      "포함배제",
      "서로소"
    ],
    "content": "〈서술형 2〉<br>$1$부터 $85$까지의 자연수가 각각 하나씩 적힌 $85$장의 카드가 들어 있는 주머니에서 두 장의 카드를 동시에 꺼낼 때, 다음 조건을 만족시키는 경우의 수를 구하는 과정을 서술하시오. [10점]<br><div class='note-box'>(가) 카드에 적힌 두 수는 서로소이다.<br>(나) 카드에 적힌 두 수는 각각 $30$과 서로소이다.</div>",
    "choices": [],
    "answer": "$249$",
    "solution": "$30=2\\times 3\\times 5$이므로 조건 (나)를 만족시키는 수는 $2, 3, 5$ 중 어느 것으로도 나누어떨어지지 않는 수이다.\n$1$부터 $85$까지의 자연수 중 $2, 3, 5$의 배수의 집합을 각각 $A, B, C$라 하면\n$n(A)=42$, $n(B)=28$, $n(C)=17$,\n$n(A\\cap B)=14$, $n(B\\cap C)=5$, $n(C\\cap A)=8$, $n(A\\cap B\\cap C)=2$이다.\n포함-배제의 원리에 의해\n$n(A\\cup B\\cup C)=42+28+17-14-5-8+2=62$\n따라서 $30$과 서로소인 수는 $85-62=23$개이다.\n이 $23$개의 수 중에서 임의로 $2$개를 뽑는 경우의 수는 ${}_{23}\\mathrm{C}_2=253$가지이다.\n이 중 조건 (가)를 만족하지 않는, 즉 두 수가 $1$보다 큰 공약수(소인수 $p\\ge 7$)를 갖는 쌍을 제외하자.\n$23$개의 수 중 소인수 $7$을 갖는 수는 $7, 49, 77$의 $3$개이고, 소인수 $11$을 갖는 수는 $11, 77$의 $2$개이다. (소인수 $p\\ge 13$에 대해서는 $13\\times 7=91>85$이므로 $p$의 배수가 $2$개 이상 존재하지 않는다.)\n따라서 서로소가 아닌 두 수의 쌍은 ${}_3\\mathrm{C}_2+{}_2\\mathrm{C}_2=3+1=4$가지(두 쌍 집합 $\\{7,49,77\\}$과 $\\{11,77\\}$은 서로 겹치지 않는다)이다.\n그러므로 구하는 경우의 수는 $253-4=249$이다.",
    "questionPlan": {
      "reason": "포함배제 서로소 원소 추출 후 여사건 조합 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "30과 서로소 23개 산출 후 공통 소인수(7, 11) 쌍 차감",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포함-배제의 원리로 30과 서로소인 23개의 수를 구한 뒤, 그 안에서 공약수 7과 11을 갖는 비서로소 쌍 4개를 제외하는 최고난도 서술형 문항이다.",
    "primaryMethod": "포함배제로 30과 서로소인 수 23개를 구하고 23C2=253에서 7의 배수 쌍 3C2=3과 11의 배수 쌍 2C2=1을 빼서 249를 구한다.",
    "decisiveStep": "$30$과 서로소인 수들끼리 공유할 수 있는 소인수가 $7, 11$뿐임을 파악해 ${}_{23}\\mathrm{C}_2-3-1=249$를 구하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_COUNTING",
      "CC_INCLUSION_EXCLUSION"
    ],
    "conditionKeys": [
      "COND_COPRIME"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  }
];
