window.examTitle = "26_순천여고_1학기_기말_고1_유사4";
window.examDisplayTitle = "2026 순천여고 1학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_순천여고_1학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1final/26_순천여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    3,
    3,
    5,
    1,
    4,
    4,
    5,
    2,
    1,
    4,
    3,
    3,
    1,
    2,
    2,
    4,
    2,
    1,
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
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "경우의 수",
    "tags": [
      "곱의 법칙",
      "선택 경우의 수"
    ],
    "content": "$3$종류의 수프, $4$종류의 메인 요리, $2$종류의 디저트 중에서 메인 요리는 반드시 $1$종류를 고르고, 수프와 디저트는 각각 $1$종류를 고르거나 고르지 않을 때 주문하는 방법의 수는? [3.4점]",
    "choices": [
      "$24$",
      "$32$",
      "$36$",
      "$60$",
      "$48$"
    ],
    "answer": "⑤",
    "solution": "수프를 주문하는 경우의 수는 $3+1=4$가지,\n메인 요리를 주문하는 경우의 수는 $4$가지,\n디저트를 주문하는 경우의 수는 $2+1=3$가지이다.\n따라서 구하는 주문 방법의 수는 곱의 법칙에 의하여 $4\\times 4\\times 3=48$이다.",
    "questionPlan": {
      "reason": "순수 곱의 법칙 경우의 수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선택하지 않는 경우 포함 곱의 법칙 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필수 선택과 선택하지 않는 경우를 구분하여 곱의 법칙을 적용하는 기본 확인 문항이다.",
    "primaryMethod": "수프와 디저트는 고르지 않는 경우 1가지를 더해 각각 4가지, 3가지로 세고 메인 요리 4가지와 곱한다.",
    "decisiveStep": "고르지 않는 경우를 포함하여 $4\\times 4\\times 3=48$로 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합",
    "tags": [
      "조합의 수",
      "방정식"
    ],
    "content": "등식 ${}_n\\mathrm{C}_4=2\\times {}_n\\mathrm{C}_3$을 만족시키는 자연수 $n$의 값은? (단, $n\\ge 4$) [3.5점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "${}_n\\mathrm{C}_4=\\dfrac{n(n-1)(n-2)(n-3)}{4!}$, ${}_n\\mathrm{C}_3=\\dfrac{n(n-1)(n-2)}{3!}$이므로\n$\\dfrac{n(n-1)(n-2)(n-3)}{24}=2\\times \\dfrac{n(n-1)(n-2)}{6}$\n$n\\ge 4$이므로 양변을 $n(n-1)(n-2)$로 나누고 정리하면\n$\\dfrac{n-3}{4}=2 \\Rightarrow n-3=8 \\Rightarrow n=11$이다.",
    "questionPlan": {
      "reason": "순수 조합 방정식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조합 공식 전개 및 약분 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합의 수 공식을 전개하여 공통인수를 약분하고 자연수 n을 구하는 기본 확인 문항이다.",
    "primaryMethod": "조합의 정의식으로 양변을 나타낸 뒤 n(n-1)(n-2)를 약분하여 일차방정식에서 n을 구한다.",
    "decisiveStep": "$\\dfrac{n-3}{4}=2$로 정리하여 $n=11$을 구하는 단계",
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
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "경우의 수",
    "tags": [
      "순서쌍의 개수",
      "자연수 해"
    ],
    "content": "두 자연수 $x, y$에 대하여 부등식 $2x+3y\\le 13$을 만족시키는 순서쌍 $(x, y)$의 개수는? [3.5점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "③",
    "solution": "계수가 큰 $y$의 값에 따라 나누어 구하면 다음과 같다.\n(i) $y=1$일 때: $2x\\le 10 \\Rightarrow x\\le 5$이므로 $x=1, 2, 3, 4, 5$의 $5$개\n(ii) $y=2$일 때: $2x\\le 7 \\Rightarrow x\\le \\dfrac{7}{2}$이므로 $x=1, 2, 3$의 $3$개\n(iii) $y=3$일 때: $2x\\le 4 \\Rightarrow x\\le 2$이므로 $x=1, 2$의 $2$개\n(iv) $y\\ge 4$일 때: $2x\\le 1$을 만족시키는 자연수 $x$가 없다.\n따라서 구하는 순서쌍 $(x, y)$의 개수는 $5+3+2=10$이다.",
    "questionPlan": {
      "reason": "순수 순서쌍 개수 세기 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y 값 기준 케이스 분류",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 큰 미지수를 기준으로 경우를 나누어 자연수 순서쌍의 개수를 세는 기본 확인 문항이다.",
    "primaryMethod": "y=1, 2, 3일 때로 나누어 각 경우의 자연수 x의 개수를 세어 합한다.",
    "decisiveStep": "$y=1, 2, 3$에 대한 $x$의 개수 $5, 3, 2$를 빠짐없이 더하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-186",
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬",
    "tags": [
      "행렬의 곱셈",
      "행렬의 꼴"
    ],
    "content": "네 행렬 $A=\\begin{pmatrix}2\\\\-1\\end{pmatrix}$, $B=\\begin{pmatrix}1&0&-2\\end{pmatrix}$, $C=\\begin{pmatrix}1&3\\\\0&-1\\\\2&1\\end{pmatrix}$, $D=\\begin{pmatrix}3&1\\\\-2&4\\end{pmatrix}$에 대하여 &lt;보기&gt; 중 행렬의 곱이 정의되는 것의 개수는? [3.6점]<div class='note-box'>$AB \\qquad AC \\qquad BC \\qquad BD \\qquad CA \\qquad DB$</div>",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$5$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "각 행렬의 꼴은 $A$가 $2\\times 1$, $B$가 $1\\times 3$, $C$가 $3\\times 2$, $D$가 $2\\times 2$ 행렬이다.\n앞 행렬의 열의 개수와 뒤 행렬의 행의 개수가 같을 때 곱이 정의되므로\n$AB$ ($2\\times 1$, $1\\times 3$): 정의됨\n$AC$ ($2\\times 1$, $3\\times 2$): 정의되지 않음\n$BC$ ($1\\times 3$, $3\\times 2$): 정의됨\n$BD$ ($1\\times 3$, $2\\times 2$): 정의되지 않음\n$CA$ ($3\\times 2$, $2\\times 1$): 정의됨\n$DB$ ($2\\times 2$, $1\\times 3$): 정의되지 않음\n따라서 곱이 정의되는 것은 $AB,\\ BC,\\ CA$의 $3$개이다.",
    "questionPlan": {
      "reason": "순수 행렬 곱셈 정의 판별 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 행렬의 행과 열 크기 비교",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 행렬의 크기를 파악하여 곱셈이 정의되는 조건을 판별하는 기본 확인 문항이다.",
    "primaryMethod": "네 행렬의 행과 열의 개수를 확인한 뒤 앞 행렬의 열 수와 뒤 행렬의 행 수가 같은 곱만 고른다.",
    "decisiveStep": "$AB$, $BC$, $CA$의 3가지만 앞 열과 뒤 행의 개수가 일치함을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "절댓값 부등식",
      "정수해 개수"
    ],
    "content": "$-5\\le x\\le 4$에서 부등식 $|3x-2|>4$를 만족시키는 정수 $x$의 개수는? [3.6점]",
    "choices": [
      "$7$",
      "$5$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$|3x-2|>4$에서 $3x-2<-4$ 또는 $3x-2>4$이므로\n$x<-\\dfrac{2}{3}$ 또는 $x>2$이다.\n$-5\\le x\\le 4$인 정수 $x$ 중 이를 만족시키는 수는\n$-5, -4, -3, -2, -1$과 $3, 4$이므로 모두 $7$개이다.",
    "questionPlan": {
      "reason": "순수 절댓값 일차부등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절댓값 부등식 해와 제한 범위 교집합",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 부등식의 해를 구한 뒤 주어진 정수 범위와의 공통부분을 세는 기본 확인 문항이다.",
    "primaryMethod": "|3x-2|>4를 풀어 x<-2/3 또는 x>2를 얻고 [-5,4] 안의 정수를 센다.",
    "decisiveStep": "$-5\\le x\\le 4$에서 $x=-1, -2, -3, -4, -5$와 $x=3, 4$의 $7$개를 세는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ABSOLUTE_VALUE",
      "COND_INTEGER_COUNT"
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
    "points": 3.6,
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
    "category": "이차함수",
    "tags": [
      "이차함수 그래프",
      "x축과의 교점",
      "계수 비교"
    ],
    "content": "이차함수 $y=2x^2+ax+b$의 그래프가 $x$축과 두 점 $(-1, 0)$, $(4, 0)$에서 만날 때, 상수 $a, b$에 대하여 $a-b$의 값은? [3.6점]",
    "choices": [
      "$-14$",
      "$-2$",
      "$4$",
      "$2$",
      "$14$"
    ],
    "answer": "④",
    "solution": "이차방정식 $2x^2+ax+b=0$의 두 근이 $-1, 4$이므로 근과 계수의 관계에 의하여\n$-1+4=-\\dfrac{a}{2} \\Rightarrow a=-6$,\n$(-1)\\times 4=\\dfrac{b}{2} \\Rightarrow b=-8$이다.\n따라서 $a-b=-6-(-8)=2$이다.",
    "questionPlan": {
      "reason": "순수 이차함수 x절편 계수 결정 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계로 a, b 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 x절편과 최고차항 계수 2를 이용해 계수 a, b를 구하는 기본 확인 문항이다.",
    "primaryMethod": "x절편 -1, 4를 이차방정식 2x²+ax+b=0의 두 근으로 보고 근과 계수의 관계로 a, b를 구한다.",
    "decisiveStep": "$a=-6,\\ b=-8$을 구해 $a-b=2$를 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬",
    "tags": [
      "이차정사각행렬",
      "행렬의 곱셈"
    ],
    "content": "이차정사각행렬 $A$에 대하여 $A\\begin{pmatrix}1\\\\0\\end{pmatrix}=\\begin{pmatrix}3\\\\-2\\end{pmatrix}$, $A\\begin{pmatrix}0\\\\1\\end{pmatrix}=\\begin{pmatrix}1\\\\4\\end{pmatrix}$이 성립할 때, 행렬 $A\\begin{pmatrix}1\\\\-2\\end{pmatrix}$의 모든 성분의 합은? [3.9점]",
    "choices": [
      "$-11$",
      "$-7$",
      "$9$",
      "$-9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$라 하면\n$A\\begin{pmatrix}1\\\\0\\end{pmatrix}=\\begin{pmatrix}a\\\\c\\end{pmatrix}=\\begin{pmatrix}3\\\\-2\\end{pmatrix}$, $A\\begin{pmatrix}0\\\\1\\end{pmatrix}=\\begin{pmatrix}b\\\\d\\end{pmatrix}=\\begin{pmatrix}1\\\\4\\end{pmatrix}$이므로 $A=\\begin{pmatrix}3&1\\\\-2&4\\end{pmatrix}$이다.\n따라서 $A\\begin{pmatrix}1\\\\-2\\end{pmatrix}=\\begin{pmatrix}3&1\\\\-2&4\\end{pmatrix}\\begin{pmatrix}1\\\\-2\\end{pmatrix}=\\begin{pmatrix}1\\\\-10\\end{pmatrix}$이므로 모든 성분의 합은 $1+(-10)=-9$이다.",
    "questionPlan": {
      "reason": "순수 행렬 곱셈 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단위열벡터 곱으로 행렬 A 결정 후 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 열벡터와의 곱으로 행렬 A의 각 열을 구한 뒤 주어진 열벡터와의 곱을 계산하는 확인 문항이다.",
    "primaryMethod": "단위벡터와의 곱으로 행렬 A=[[3,1],[-2,4]]를 결정한 뒤 A(1, -2)^T를 계산한다.",
    "decisiveStep": "$A=\\begin{pmatrix}3&1\\\\-2&4\\end{pmatrix}$를 확정해 $A\\begin{pmatrix}1\\\\-2\\end{pmatrix}=\\begin{pmatrix}1\\\\-10\\end{pmatrix}$을 구하는 단계",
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
    "points": 3.9,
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
    "category": "여러 가지 부등식",
    "tags": [
      "연립부등식",
      "절댓값 부등식",
      "이차부등식"
    ],
    "content": "연립부등식 $\\begin{cases}|x+1|+|x-3|\\le 6\\\\ x^2-x-2>0\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [3.9점]",
    "choices": [
      "$1$",
      "$3$",
      "$7$",
      "$9$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "첫째 부등식 $|x+1|+|x-3|\\le 6$을 풀면\n(i) $x<-1$일 때: $-2x+2\\le 6 \\Rightarrow x\\ge -2$이므로 $-2\\le x<-1$\n(ii) $-1\\le x<3$일 때: $4\\le 6$이므로 항상 성립\n(iii) $x\\ge 3$일 때: $2x-2\\le 6 \\Rightarrow x\\le 4$이므로 $3\\le x\\le 4$\n따라서 첫째 부등식의 해는 $-2\\le x\\le 4$이다.\n둘째 부등식 $x^2-x-2=(x+1)(x-2)>0$의 해는 $x<-1$ 또는 $x>2$이다.\n두 부등식의 공통부분은 $-2\\le x<-1$ 또는 $2<x\\le 4$이므로 만족시키는 정수 $x$는 $-2, 3, 4$이고 그 합은 $-2+3+4=5$이다.",
    "questionPlan": {
      "reason": "순수 절댓값·이차 연립부등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 부등식 해의 교집합 정수 합 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 부등식과 이차부등식을 각각 풀어 공통범위의 정수해를 합하는 확인 문항이다.",
    "primaryMethod": "첫째 부등식을 구간별로 풀어 [-2,4]를 구하고 둘째 이차부등식 x<-1 또는 x>2와 연립해 정수를 더한다.",
    "decisiveStep": "공통범위 $-2\\le x<-1$ 또는 $2<x\\le 4$에서 정수 $-2, 3, 4$를 추출하는 단계",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬",
    "tags": [
      "행렬의 거듭제곱",
      "규칙성"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}1&2\\\\2&0\\end{pmatrix}$, $B=\\begin{pmatrix}0&1\\\\-2&1\\end{pmatrix}$에 대하여 행렬 $(A+B)^n$의 모든 성분의 합이 $35$가 되도록 하는 자연수 $n$의 값은? [4점]",
    "choices": [
      "$9$",
      "$11$",
      "$10$",
      "$12$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$A+B=\\begin{pmatrix}1&2\\\\2&0\\end{pmatrix}+\\begin{pmatrix}0&1\\\\-2&1\\end{pmatrix}=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}$이다.\n$(A+B)^2=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}=\\begin{pmatrix}1&6\\\\0&1\\end{pmatrix}$,\n$(A+B)^3=\\begin{pmatrix}1&6\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}=\\begin{pmatrix}1&9\\\\0&1\\end{pmatrix}$이므로\n일반적으로 $(A+B)^n=\\begin{pmatrix}1&3n\\\\0&1\\end{pmatrix}$이다.\n모든 성분의 합이 $1+3n+0+1=3n+2=35$이므로 $3n=33$에서 $n=11$이다.",
    "questionPlan": {
      "reason": "순수 행렬 거듭제곱 규칙성 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "거듭제곱 계산 후 일반항 도출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 행렬의 합을 구한 뒤 거듭제곱의 규칙성을 찾아 모든 성분의 합이 35가 되는 n을 구하는 확인 문항이다.",
    "primaryMethod": "A+B=[[1,3],[0,1]]의 거듭제곱 규칙에서 (A+B)^n=[[1,3n],[0,1]]을 도출하여 성분 합 3n+2=35를 푼다.",
    "decisiveStep": "$(A+B)^n=\\begin{pmatrix}1&3n\\\\0&1\\end{pmatrix}$을 파악해 $3n+2=35$를 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수",
    "tags": [
      "치환을 이용한 최대최소",
      "공통부분 치환"
    ],
    "content": "$0\\le x\\le 3$일 때, 함수 $y=(x^2-2x)^2+2(x^2-2x)-4$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4점]",
    "choices": [
      "$16$",
      "$12$",
      "$14$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "$t=x^2-2x=(x-1)^2-1$이라 하면 $0\\le x\\le 3$에서 $-1\\le t\\le 3$이다.\n주어진 함수는 $y=t^2+2t-4=(t+1)^2-5$이다.\n$-1\\le t\\le 3$에서 $t=3$일 때 최댓값 $M=(3+1)^2-5=11$,\n$t=-1$일 때 최솟값 $m=-5$이다.\n따라서 $M-m=11-(-5)=16$이다.",
    "questionPlan": {
      "reason": "순수 치환형 사차함수 최대최소 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통부분 t 치환 후 이차함수 최대최소",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 x²-2x를 t로 치환하여 새로운 변수의 범위를 구한 뒤 최대·최소를 구하는 확인 문항이다.",
    "primaryMethod": "t=x²-2x의 범위 [-1,3]을 먼저 구하고 y=(t+1)²-5의 최댓값과 최솟값을 구해 M-m을 계산한다.",
    "decisiveStep": "$0\\le x\\le 3$에서 치환 변수 $t$의 범위가 $-1\\le t\\le 3$임을 정확히 구하는 단계",
    "crossConceptKeys": [
      "CC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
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
    "category": "여러 가지 부등식",
    "tags": [
      "제한 범위 이차부등식",
      "항상 성립할 조건"
    ],
    "content": "$-1\\le x\\le 3$에서 이차부등식 $x^2-2ax+4a+3\\ge 0$이 항상 성립하도록 하는 모든 정수 $a$의 값의 합은? [4.1점]",
    "choices": [
      "$15$",
      "$18$",
      "$24$",
      "$21$",
      "$28$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2-2ax+4a+3=(x-a)^2-a^2+4a+3$이라 하자.\n(i) $a<-1$일 때: 최솟값 $f(-1)=6a+4\\ge 0 \\Rightarrow a\\ge -\\dfrac{2}{3}$이므로 $a<-1$에 속하는 해가 없다.\n(ii) $-1\\le a\\le 3$일 때: 최솟값 $f(a)=-a^2+4a+3\\ge 0 \\Rightarrow a^2-4a-3\\le 0 \\Rightarrow 2-\\sqrt{7}\\le a\\le 2+\\sqrt{7}$이므로 $2-\\sqrt{7}\\le a\\le 3$이다.\n(iii) $a>3$일 때: 최솟값 $f(3)=12-2a\\ge 0 \\Rightarrow a\\le 6$이므로 $3<a\\le 6$이다.\n(i)~(iii)에서 $2-\\sqrt{7}\\le a\\le 6$이다. ($2-\\sqrt{7}\\approx -0.65$)\n따라서 정수 $a$는 $0, 1, 2, 3, 4, 5, 6$이므로 그 합은 $0+1+2+3+4+5+6=21$이다.",
    "questionPlan": {
      "reason": "순수 제한 범위 절대부등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭축 위치에 따른 3구간 최솟값 >= 0 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한 범위에서 이차함수의 최솟값이 0 이상이 되도록 대칭축의 위치별로 분류하여 정수 a의 합을 구하는 확인 문항이다.",
    "primaryMethod": "f(x)=(x-a)²-a²+4a+3의 대칭축 x=a가 [-1,3]의 왼쪽, 내부, 오른쪽일 때의 최솟값>=0을 각각 풀어 합친다.",
    "decisiveStep": "$2-\\sqrt{7}\\le a\\le 6$에서 $2-\\sqrt{7}\\approx -0.65$임을 이용해 정수 $0\\sim 6$을 구하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_MAX_MIN"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수",
    "tags": [
      "절댓값 포함 이차함수",
      "최댓값과 최솟값"
    ],
    "content": "$-2\\le x\\le 5$에서 함수 $y=x^2-6|x|+4$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? [4.1점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "(i) $0\\le x\\le 5$일 때: $y=x^2-6x+4=(x-3)^2-5$이므로 $x=3$일 때 최솟값 $-5$, $x=0$일 때 최댓값 $4$를 갖는다.\n(ii) $-2\\le x<0$일 때: $y=x^2+6x+4=(x+3)^2-5$이므로 대칭축 $x=-3$이 구간 밖에 있어 $x=-2$에서 $4-12+4=-4$, $x\\to 0^-$에서 $4$에 가까워진다.\n따라서 $-2\\le x\\le 5$에서 $M=4$, $m=-5$이므로 $M+m=4+(-5)=-1$이다.",
    "questionPlan": {
      "reason": "순수 절댓값 포함 이차함수 최대최소 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x>=0, x<0 구간 분리 후 최대최소 비교",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "|x|의 부호에 따라 구간을 나누고 각 구간에서의 함숫값 범위를 비교해 최대·최소를 구하는 확인 문항이다.",
    "primaryMethod": "x>=0과 x<0으로 나누어 각각의 이차함수 최댓값과 최솟값을 구해 전체 구간 [-2,5]에서의 M, m을 결정한다.",
    "decisiveStep": "$x=0$에서 최댓값 $4$, $x=3$에서 최솟값 $-5$임을 확인해 $M+m=-1$을 구하는 단계",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "조합",
    "tags": [
      "순서가 정해진 순열",
      "이웃하는 순열"
    ],
    "content": "$6$개의 문자 $a, b, c, d, e, f$를 일렬로 나열할 때, $a, b, c$는 이 순서대로 나열하고, $d$와 $e$는 서로 이웃하도록 나열하는 경우의 수는? [4.2점]",
    "choices": [
      "$20$",
      "$30$",
      "$40$",
      "$60$",
      "$80$"
    ],
    "answer": "③",
    "solution": "$d$와 $e$를 하나로 묶어 한 문자로 생각하면 전체는 $5$개의 대상($a, b, c, (de), f$)을 일렬로 나열하는 것과 같다.\n$5$개의 자리 중 $a, b, c$가 들어갈 $3$개의 자리를 고르면 순서가 자동으로 정해지므로 ${}_5\\mathrm{C}_3=10$가지이다.\n남은 $2$개의 자리에 $(de)$와 $f$를 나열하는 경우의 수는 $2!=2$가지이고, $d$와 $e$가 서로 자리를 바꾸는 경우의 수는 $2!=2$가지이다.\n따라서 구하는 경우의 수는 $10\\times 2\\times 2=40$이다.",
    "questionPlan": {
      "reason": "순수 순서 고정 조합·이웃 순열 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이웃 묶음 처리 후 순서 고정 자리 선택",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃 조건을 묶음 처리한 뒤 순서가 정해진 문자들의 자리를 조합으로 선택하는 확인 문항이다.",
    "primaryMethod": "(de)를 한 묶음으로 두고 5자리 중 a, b, c의 자리를 5C3으로 정한 뒤 남은 배열과 묶음 내부 순열을 곱한다.",
    "decisiveStep": "5개의 자리에서 ${}_5\\mathrm{C}_3$으로 $a, b, c$의 위치를 정하고 $2!\\times 2!$을 곱해 $40$을 얻는 단계",
    "crossConceptKeys": [
      "CC_PERMUTATION_COMBINATION_MIX"
    ],
    "conditionKeys": [
      "COND_ORDERING",
      "COND_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬",
    "tags": [
      "행렬의 곱셈",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-4x+k=0$의 두 실근을 $\\alpha, \\beta$라 하고 행렬 $A$를 $A=\\begin{pmatrix}\\alpha&k\\\\k&\\beta\\end{pmatrix}$라 하자. 행렬 $A^2$의 모든 성분의 합이 $52$일 때, 자연수 $k$의 값은? [4.2점]",
    "choices": [
      "$3$",
      "$1$",
      "$2$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-4x+k=0$이 실근을 가지므로 판별식 $\\dfrac{D}{4}=4-k\\ge 0$에서 $k\\le 4$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=4,\\ \\alpha\\beta=k$이다.\n$A^2=\\begin{pmatrix}\\alpha&k\\\\k&\\beta\\end{pmatrix}\\begin{pmatrix}\\alpha&k\\\\k&\\beta\\end{pmatrix}=\\begin{pmatrix}\\alpha^2+k^2&k(\\alpha+\\beta)\\\\k(\\alpha+\\beta)&k^2+\\beta^2\\end{pmatrix}$이므로\n$A^2$의 모든 성분의 합은 $\\alpha^2+\\beta^2+2k^2+2k(\\alpha+\\beta)=(\\alpha+\\beta)^2-2\\alpha\\beta+2k^2+2k(\\alpha+\\beta)$이다.\n$\\alpha+\\beta=4,\\ \\alpha\\beta=k$를 대입하면 $16-2k+2k^2+8k=2k^2+6k+16=52$이다.\n$2k^2+6k-36=0 \\Rightarrow k^2+3k-18=0 \\Rightarrow (k+6)(k-3)=0$\n$k$는 자연수이므로 $k=3$이다. ($k\\le 4$ 성립)",
    "questionPlan": {
      "reason": "순수 행렬 거듭제곱·근과 계수의 관계 융합 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A^2 성분 합을 alpha+beta, alpha*beta로 표현",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬 A²의 모든 성분의 합을 근과 계수의 관계로 정리하여 자연수 k를 구하는 확인 문항이다.",
    "primaryMethod": "A²의 네 성분 합을 (α+β)²-2αβ+2k²+2k(α+β)로 변형하고 α+β=4, αβ=k를 대입해 k를 구한다.",
    "decisiveStep": "$2k^2+6k+16=52$를 정리해 $(k+6)(k-3)=0$에서 자연수 $k=3$을 구하는 단계",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_REAL_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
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
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "삼차방정식의 허근",
      "오메가 성질",
      "합답형"
    ],
    "content": "삼차방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.3점]<div class='note-box'>ㄱ. $\\overline{\\omega}^{\\,3}=-1$<br>ㄴ. $\\dfrac{1}{\\omega}+\\dfrac{1}{\\overline{\\omega}}=1$<br>ㄷ. $(\\omega-1)^n=\\left(\\dfrac{\\overline{\\omega}}{\\omega+\\overline{\\omega}}\\right)^n$을 만족시키는 $40$ 이하의 자연수 $n$의 개수는 $20$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$\\omega$는 $x^3+1=(x+1)(x^2-x+1)=0$의 허근이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이고 $\\overline{\\omega}$도 근이므로 $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\overline{\\omega}$는 $x^3+1=0$의 근이므로 $\\overline{\\omega}^{\\,3}=-1$이다. (참)\nㄴ. $\\dfrac{1}{\\omega}+\\dfrac{1}{\\overline{\\omega}}=\\dfrac{\\omega+\\overline{\\omega}}{\\omega\\overline{\\omega}}=\\dfrac{1}{1}=1$이다. (참)\nㄷ. $\\omega-1=\\omega^2$이고, $\\omega+\\overline{\\omega}=1$, $\\overline{\\omega}=\\dfrac{1}{\\omega}=-\\omega^2$이므로\n주어진 식은 $(\\omega^2)^n=(-\\omega^2)^n=(-1)^n(\\omega^2)^n$과 같다.\n$\\omega^2\\ne 0$이므로 $(-1)^n=1$이어야 하고, $n$은 짝수이다. $40$ 이하의 자연수 중 짝수는 $20$개이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "순수 허근 오메가 성질 합답형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수 및 거듭제곱 부호 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^3+1=0의 허근과 켤레복소수의 대칭식 및 거듭제곱 등식 성립 조건을 판별하는 확인 문항이다.",
    "primaryMethod": "ω³=-1, ω²-ω+1=0, ω+ω̄=1, ωω̄=1을 이용해 ㄱ, ㄴ, ㄷ을 각각 판정한다.",
    "decisiveStep": "ㄷ에서 $\\omega-1=\\omega^2$, $\\overline{\\omega}=-\\omega^2$임을 대입해 $(-1)^n=1$ 조건을 얻는 단계",
    "crossConceptKeys": [
      "CC_PERIODICITY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "순열",
    "tags": [
      "사전식 배열",
      "다섯 자리 자연수"
    ],
    "content": "$5$개의 숫자 $1, 2, 3, 4, 5$를 한 번씩만 사용하여 만든 다섯 자리 자연수를 작은 수부터 순서대로 나열할 때, $75$번째 수는? [4.3점]",
    "choices": [
      "$41235$",
      "$41325$",
      "$41253$",
      "$41352$",
      "$41523$"
    ],
    "answer": "②",
    "solution": "만의 자리 숫자가 $1, 2, 3$인 다섯 자리 자연수는 각각 $4!=24$개씩이므로\n$1\\square\\square\\square\\square$, $2\\square\\square\\square\\square$, $3\\square\\square\\square\\square$까지 모두 $24\\times 3=72$개이다.\n$73$번째부터는 $41\\square\\square\\square$ 꼴이므로 작은 수부터 차례로 나열하면\n$73$번째: $41235$\n$74$번째: $41253$\n$75$번째: $41325$\n따라서 $75$번째 수는 $41325$이다.",
    "questionPlan": {
      "reason": "순수 사전식 배열 순열 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "만의 자리별 계승 개수 누적 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "만의 자리 숫자별 순열 개수를 누적해 75번째 다섯 자리 자연수를 찾는 확인 문항이다.",
    "primaryMethod": "만의 자리가 1, 2, 3인 경우 각각 4!=24개씩 총 72개임을 구한 뒤 41xxx 꼴을 작은 수부터 3개 나열한다.",
    "decisiveStep": "$24\\times 3=72$개 다음인 $73, 74, 75$번째 수를 $41235, 41253, 41325$로 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORDERING"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-188",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수",
    "tags": [
      "주사위 경우의 수",
      "판별식",
      "x축과의 위치 관계"
    ],
    "content": "서로 다른 두 개의 주사위 A, B를 동시에 던져서 나오는 눈의 수를 각각 $a, b$라 하자. 이차함수 $y=x^2+(a+b)x+ab+4$의 그래프가 $x$축과 만나도록 하는 순서쌍 $(a, b)$의 개수는? [4.4점]",
    "choices": [
      "$4$",
      "$8$",
      "$10$",
      "$6$",
      "$12$"
    ],
    "answer": "④",
    "solution": "이차함수 $y=x^2+(a+b)x+ab+4$의 그래프가 $x$축과 만나려면 이차방정식 $x^2+(a+b)x+ab+4=0$의 판별식 $D\\ge 0$이어야 한다.\n$D=(a+b)^2-4(ab+4)=(a-b)^2-16\\ge 0$\n$|a-b|\\ge 4$이므로 주사위의 눈 $a, b\\in\\{1, 2, 3, 4, 5, 6\\}$에 대하여\n(i) $|a-b|=4$인 경우: $(1, 5),\\ (5, 1),\\ (2, 6),\\ (6, 2)$의 $4$개\n(ii) $|a-b|=5$인 경우: $(1, 6),\\ (6, 1)$의 $2$개\n따라서 구하는 순서쌍 $(a, b)$의 개수는 $4+2=6$이다.",
    "questionPlan": {
      "reason": "순수 판별식·주사위 경우의 수 융합 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D>=0을 |a-b|>=4로 변형 후 순서쌍 계수",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 x축과 만날 판별식 조건을 (a-b)²>=16으로 정리해 주사위 순서쌍을 세는 확인 문항이다.",
    "primaryMethod": "D=(a+b)²-4(ab+4)=(a-b)²-16>=0에서 |a-b|>=4인 주사위 눈의 순서쌍을 센다.",
    "decisiveStep": "$(a-b)^2-16\\ge 0$을 $|a-b|\\ge 4$로 정리해 $6$개의 순서쌍을 구하는 단계",
    "crossConceptKeys": [
      "CC_DICE_COUNTING"
    ],
    "conditionKeys": [
      "COND_DICE_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "다항식",
    "tags": [
      "항등식",
      "계수 비교법"
    ],
    "content": "다항식 $f(x)=x^3+6x^2+11x+5$에 대하여 등식 $f(x+a)=x^3+bx+c$가 $x$의 값에 관계없이 항상 성립할 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$f(x+a)=(x+a)^3+6(x+a)^2+11(x+a)+5$\n$=x^3+(3a+6)x^2+(3a^2+12a+11)x+(a^3+6a^2+11a+5)$\n우변의 $x^2$의 계수가 $0$이므로 $3a+6=0$에서 $a=-2$이다.\n$a=-2$를 대입하면\n$b=3(-2)^2+12(-2)+11=12-24+11=-1$,\n$c=(-2)^3+6(-2)^2+11(-2)+5=-8+24-22+5=-1$이다.\n따라서 $a+b+c=-2+(-1)+(-1)=-4$이다.",
    "questionPlan": {
      "reason": "순수 다항식 항등식·계수 비교 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차항 계수 0에서 a 결정 후 b, c 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 삼차다항식의 이차항 계수가 0이 되는 항등식 조건으로 상수 a, b, c를 구하는 확인 문항이다.",
    "primaryMethod": "f(x+a)를 전개해 x² 계수 3a+6=0에서 a=-2를 구하고 나머지 계수를 비교해 b, c를 구한다.",
    "decisiveStep": "우변의 $x^2$ 항이 없으므로 $3a+6=0$에서 $a=-2$를 바로 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식",
    "tags": [
      "판별식",
      "근과 계수의 관계",
      "이차식의 최솟값"
    ],
    "content": "이차방정식 $x^2-(m+2)x+\\dfrac{1}{4}m^2+3=0$의 두 실근이 $\\alpha, \\beta$일 때, $\\alpha^2+\\beta^2$의 최솟값은? (단, $m$은 실수이다.) [4.5점]",
    "choices": [
      "$8$",
      "$4$",
      "$6$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "이차방정식이 두 실근을 가지므로 판별식 $D\\ge 0$이어야 한다.\n$D=(m+2)^2-4\\left(\\dfrac{1}{4}m^2+3\\right)=m^2+4m+4-m^2-12=4m-8\\ge 0 \\Rightarrow m\\ge 2$\n근과 계수의 관계에 의하여 $\\alpha+\\beta=m+2$, $\\alpha\\beta=\\dfrac{1}{4}m^2+3$이므로\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(m+2)^2-2\\left(\\dfrac{1}{4}m^2+3\\right)=\\dfrac{1}{2}m^2+4m-2=\\dfrac{1}{2}(m+4)^2-10$\n$m\\ge 2$에서 이 이차식은 $m=2$일 때 최솟값을 가지므로\n구하는 최솟값은 $\\dfrac{1}{2}(2)^2+4(2)-2=2+8-2=8$이다.",
    "questionPlan": {
      "reason": "순수 실근 판별식·최솟값 심화 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D>=0 범위 도출 후 제한 범위 이차식 최솟값",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 조건에서 얻은 매개변수 m의 제한 범위 때문에 꼭짓점이 아닌 경계에서 최솟값이 결정되는 심화 문항이다.",
    "primaryMethod": "판별식 D>=0에서 m>=2를 구한 뒤 α²+β²을 m에 대한 이차식으로 나타내어 m>=2에서의 최솟값을 구한다.",
    "decisiveStep": "대칭축 $m=-4$가 $m\\ge 2$ 밖에 있으므로 경계 $m=2$에서 최솟값 $8$이 됨을 판별하는 단계",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS",
      "CC_QUADRATIC_MAX_MIN"
    ],
    "conditionKeys": [
      "COND_REAL_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "category": "여러 가지 방정식",
    "tags": [
      "삼차방정식",
      "근의 분리"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3-(2k-1)x^2+(8-2k)x+8=0$이 $0$보다 작은 한 근과 $1$과 $8$ 사이에 서로 다른 두 실근을 갖도록 하는 정수 $k$의 개수는? [4.5점]",
    "choices": [
      "$1$",
      "$3$",
      "$4$",
      "$5$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$P(x)=x^3-(2k-1)x^2+(8-2k)x+8$이라 하면 $P(-1)=-1-(2k-1)-(8-2k)+8=0$이므로 조립제법으로 인수분해하면\n$(x+1)(x^2-2kx+8)=0$이다.\n이미 $0$보다 작은 실근 $x=-1$을 가지므로 $g(x)=x^2-2kx+8=0$이 $1<x<8$에서 서로 다른 두 실근을 가져야 한다.\n(i) 판별식 $\\dfrac{D}{4}=k^2-8>0 \\Rightarrow k<-2\\sqrt{2}$ 또는 $k>2\\sqrt{2}$\n(ii) 대칭축 $x=k$의 위치: $1<k<8$\n(iii) 경계 함숫값: $g(1)=9-2k>0 \\Rightarrow k<\\dfrac{9}{2}$, $g(8)=72-16k>0 \\Rightarrow k<\\dfrac{9}{2}$\n(i)~(iii)의 공통범위는 $2\\sqrt{2}<k<\\dfrac{9}{2}$이다. ($2\\sqrt{2}\\approx 2.83$, $\\dfrac{9}{2}=4.5$)\n따라서 정수 $k$는 $3, 4$의 $2$개이다.",
    "questionPlan": {
      "reason": "순수 삼차방정식 인수분해 및 근의 분리 심화 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리 x=-1 분리 후 이차방정식 근의 분리 3조건",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수정리로 분해한 뒤 이차방정식의 두 근이 (1,8) 사이에 있을 근의 분리 조건을 적용하는 심화 문항이다.",
    "primaryMethod": "x=-1이 근임을 이용해 (x+1)(x²-2kx+8)=0으로 인수분해하고 x²-2kx+8=0에 근의 분리 3조건을 적용한다.",
    "decisiveStep": "$D>0$, 축 $1<k<8$, $g(1)>0$, $g(8)>0$의 공통범위 $2\\sqrt{2}<k<\\dfrac{9}{2}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_ROOT_SEPARATION"
    ],
    "conditionKeys": [
      "COND_INTEGER_COUNT"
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
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION_APPLICATION",
    "conceptClusterKey": "H22-C-06-EQUATION_APPLICATION",
    "category": "여러 가지 방정식",
    "tags": [
      "삼차방정식",
      "서로 다른 세 실근"
    ],
    "content": "서술형 1. $x$에 대한 방정식 $x^3+(5-a)x^2+(a^2-5a)x-a^3=0$이 서로 다른 세 실근을 갖기 위한 실수 $a$의 값의 범위를 구하고, 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$-\\dfrac{5}{2}<a<0$ 또는 $0<a<\\dfrac{5}{2}$",
    "solution": "주어진 삼차방정식에 $x=a$를 대입하면 $a^3+(5-a)a^2+(a^2-5a)a-a^3=0$이므로 조립제법으로 인수분해하면\n$(x-a)(x^2+5x+a^2)=0$이다.\n이 방정식이 서로 다른 세 실근을 가지려면\n(i) 이차방정식 $x^2+5x+a^2=0$이 서로 다른 두 실근을 가져야 하므로 판별식\n$D=25-4a^2>0 \\Rightarrow a^2<\\dfrac{25}{4} \\Rightarrow -\\dfrac{5}{2}<a<\\dfrac{5}{2}$\n(ii) $x=a$가 $x^2+5x+a^2=0$의 근이 아니어야 하므로\n$a^2+5a+a^2=a(2a+5)\\ne 0 \\Rightarrow a\\ne 0$이고 $a\\ne -\\dfrac{5}{2}$\n(i), (ii)에 의하여 구하는 실수 $a$의 값의 범위는 $-\\dfrac{5}{2}<a<0$ 또는 $0<a<\\dfrac{5}{2}$이다.",
    "questionPlan": {
      "reason": "순수 삼차방정식 실근 조건 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 후 판별식 및 중근 배제 서술",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자 계수 삼차방정식을 인수분해한 뒤 판별식 조건과 공통근(중근) 배제 조건을 함께 서술하는 확인 문항이다.",
    "primaryMethod": "x=a를 대입해 (x-a)(x²+5x+a²)=0으로 인수분해하고 D>0 조건과 x=a 대입 시 0이 아닐 조건을 연립한다.",
    "decisiveStep": "$a=0$일 때 중근이 되어 서로 다른 세 실근 조건에 위배됨을 제외하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-176",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "연립이차부등식",
      "정수해 개수"
    ],
    "content": "서술형 2. $x$에 대한 연립이차부등식 $\\begin{cases}x^2-8x+12\\le 0\\\\ x^2-(2n-3)x+n^2-3n\\ge 0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $3$이 되도록 하는 모든 자연수 $n$의 값을 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$n=4, 5, 6, 7$",
    "solution": "첫째 부등식 $x^2-8x+12=(x-2)(x-6)\\le 0$의 해는 $2\\le x\\le 6$이므로 이 범위 안의 정수는 $2, 3, 4, 5, 6$의 $5$개이다.\n둘째 부등식 $x^2-(2n-3)x+n(n-3)=\\{x-(n-3)\\}(x-n)\\ge 0$의 해는 $x\\le n-3$ 또는 $x\\ge n$이다.\n따라서 $2\\le x\\le 6$인 $5$개의 정수 중 $(n-3, n)$에 속하는 두 연속된 정수 $n-2, n-1$만 제외되고 나머지 $3$개의 정수가 남아야 한다.\n그러므로 $\\{n-2, n-1\\}\\subset \\{2, 3, 4, 5, 6\\}$이어야 하므로\n$n-2\\ge 2$이고 $n-1\\le 6$, 즉 $4\\le n\\le 7$이다.\n실제로 $n=4, 5, 6, 7$일 때 제외되는 정수는 각각 $\\{2, 3\\},\\ \\{3, 4\\},\\ \\{4, 5\\},\\ \\{5, 6\\}$으로 모두 $3$개의 정수가 남는다.\n($n=3$이면 $2$만 제외되어 $4$개, $n=8$이면 $6$만 제외되어 $4$개가 남는다.)\n따라서 구하는 자연수 $n$의 값은 $4, 5, 6, 7$이다.",
    "questionPlan": {
      "reason": "순수 연립이차부등식 정수해 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 부등식 인수분해 후 제외 정수 2개 조건 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째 부등식의 정수 5개 중 둘째 부등식에 의해 제외되는 2개의 연속 정수가 모두 구간 안에 포함될 조건을 추론하는 심화 문항이다.",
    "primaryMethod": "두 이차부등식을 인수분해하여 [2,6]의 정수 5개 중 개구간 (n-3, n) 안의 두 정수 n-2, n-1이 모두 [2,6]에 들어가는 n을 구한다.",
    "decisiveStep": "제외되는 두 정수 $n-2, n-1$이 모두 $\\{2, 3, 4, 5, 6\\}$에 속해야 하므로 $4\\le n\\le 7$임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_COUNT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 9,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수",
    "tags": [
      "포물선과 접선",
      "삼각형의 넓이",
      "실생활 활용"
    ],
    "content": "서술형 3. 폭이 $8\\,\\mathrm{m}$, 높이가 $8\\,\\mathrm{m}$인 포물선 모양의 조형물이 지면과 만나는 두 지점을 각각 $A, B$라 하자. $A$ 지점에 높이가 $18\\,\\mathrm{m}$인 조명이 지면과 수직으로 설치되어 있고 조명의 꼭대기를 $C$라 하자. 점 $C$에서 나온 빛이 조형물과 접하는 점을 $E$, 지면과 만나는 반직선 $AB$ 위에서 점 $B$ 너머에 있는 그림자의 끝을 $D$라 할 때, 삼각형 $BDE$의 넓이를 구하고 그 과정을 서술하시오. (단, 조형물의 두께는 생각하지 않는다.) [9점]",
    "choices": [],
    "answer": "$3\\,\\mathrm{m}^2$",
    "solution": "지면 위의 점 $A$를 원점 $(0, 0)$, 지면을 $x$축, 조명 $AC$를 $y$축으로 하는 좌표평면을 잡으면 $B(8, 0)$, $C(0, 18)$이고 포물선의 꼭짓점은 $(4, 8)$이다.\n포물선의 방정식을 $y=a(x-4)^2+8$이라 하고 $(0, 0)$을 대입하면 $16a+8=0 \\Rightarrow a=-\\dfrac{1}{2}$이다.\n따라서 포물선의 방정식은 $y=-\\dfrac{1}{2}x^2+4x$이다.\n점 $C(0, 18)$을 지나는 직선의 방정식을 $y=mx+18$이라 하면, 이 직선이 포물선과 접하므로\n$-\\dfrac{1}{2}x^2+4x=mx+18 \\Rightarrow x^2+2(m-4)x+36=0$이 중근을 가져야 한다.\n판별식 $\\dfrac{D}{4}=(m-4)^2-36=0 \\Rightarrow m-4=\\pm 6 \\Rightarrow m=-2$ 또는 $m=10$이다.\n빛이 오른쪽 아래로 향하므로 기울기 $m<0$에서 $m=-2$이다.\n이때 접점 $E$의 $x$좌표는 $x^2-12x+36=(x-6)^2=0$에서 $x=6$이고,\n$y=-2(6)+18=6$이므로 $E(6, 6)$이다.\n또한 직선 $y=-2x+18$과 $x$축의 교점 $D$의 좌표는 $y=0$일 때 $x=9$이므로 $D(9, 0)$이다.\n따라서 삼각형 $BDE$의 밑변의 길이는 $BD=9-8=1\\,\\mathrm{m}$, 높이는 점 $E$의 $y$좌표인 $6\\,\\mathrm{m}$이므로\n삼각형 $BDE$의 넓이는 $\\dfrac{1}{2}\\times 1\\times 6=3\\,\\mathrm{m}^2$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 지점 간 거리, 조명과 조형물의 높이, 접점 및 그림자 끝의 위치를 명시했다."
    },
    "solutionPlan": {
      "reason": "좌표평면 설정 후 이차식 판별식 D=0 접선 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 조형물 상황을 좌표평면 위의 포물선과 접선 문제로 모델링하여 접점과 x절편을 구해 넓이를 계산하는 심화 서술형 문항이다.",
    "primaryMethod": "A를 원점으로 좌표평면을 잡아 포물선 y=-1/2 x²+4x를 세우고 C(0,18)을 지나는 접선 y=mx+18을 판별식 D=0으로 구해 E, D 좌표를 찾는다.",
    "decisiveStep": "접선 방정식 $y=-2x+18$을 구해 접점 $E(6, 6)$과 그림자 끝 $D(9, 0)$의 좌표를 확정하는 단계",
    "crossConceptKeys": [
      "CC_COORDINATE_MODELING",
      "CC_TANGENT_LINE"
    ],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-169",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
