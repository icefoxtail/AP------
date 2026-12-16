window.examTitle = "26_팔마고_1학기_기말_고1_유사4";
window.examDisplayTitle = "2026 팔마고 1학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_팔마고_1학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1final/26_팔마고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    1,
    2,
    5,
    4,
    3,
    5,
    4,
    1,
    1,
    3,
    2,
    4,
    4,
    1,
    3,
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
    "points": 3.9,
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
      "순열의 수",
      "계승"
    ],
    "content": "등식 ${}_n\\mathrm{P}_3-4!=96$을 만족시키는 자연수 $n$의 값은? (단, $n\\ge 3$) [3.9점]",
    "choices": [
      "$10$",
      "$9$",
      "$8$",
      "$7$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$4!=24$이므로 ${}_n\\mathrm{P}_3=96+24=120$이다.\n$n(n-1)(n-2)=120=6\\times 5\\times 4$이므로 $n=6$이다.",
    "questionPlan": {
      "reason": "순수 순열 등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계승 계산 및 연속 자연수 곱 분해",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계승 값을 이항해 연속한 세 자연수의 곱으로 자연수 n을 구하는 기본 확인 문항이다.",
    "primaryMethod": "4!=24를 이항하여 n(n-1)(n-2)=120을 세우고 6×5×4와 비교해 n=6을 구한다.",
    "decisiveStep": "$n(n-1)(n-2)=6\\times 5\\times 4$에서 $n=6$을 얻는 단계",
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
    "category": "행렬",
    "tags": [
      "행렬의 덧셈과 뺄셈",
      "실수배"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}1&3\\\\-2&4\\end{pmatrix}$, $B=\\begin{pmatrix}2&-1\\\\5&2\\end{pmatrix}$에 대하여 $3A-2B=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$일 때, $a+b+c+d$의 값은? [4점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$3A-2B=3\\begin{pmatrix}1&3\\\\-2&4\\end{pmatrix}-2\\begin{pmatrix}2&-1\\\\5&2\\end{pmatrix}=\\begin{pmatrix}3&9\\\\-6&12\\end{pmatrix}-\\begin{pmatrix}4&-2\\\\10&4\\end{pmatrix}=\\begin{pmatrix}-1&11\\\\-16&8\\end{pmatrix}$\n따라서 $a=-1,\\ b=11,\\ c=-16,\\ d=8$이므로\n$a+b+c+d=-1+11-16+8=2$이다.",
    "questionPlan": {
      "reason": "순수 행렬 실수배·뺄셈 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "성분별 실수배 후 차 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차정사각행렬의 실수배와 뺄셈을 계산해 모든 성분의 합을 구하는 기본 확인 문항이다.",
    "primaryMethod": "3A와 2B를 각각 구해 뺀 뒤 네 성분 a, b, c, d를 더한다.",
    "decisiveStep": "$3A-2B=\\begin{pmatrix}-1&11\\\\-16&8\\end{pmatrix}$을 계산해 합 $2$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 4,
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
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2+ax+b$의 그래프가 $x$축과 두 점 $A(-2, 0)$, $B(5, 0)$에서 만날 때, 두 실수 $a, b$에 대하여 $a^2+b$의 값은? [4점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2+ax+b=0$의 두 근이 $-2, 5$이므로 근과 계수의 관계에 의하여\n$-2+5=-a \\Rightarrow a=-3$, $(-2)\\times 5=b \\Rightarrow b=-10$이다.\n따라서 $a^2+b=(-3)^2+(-10)=9-10=-1$이다.",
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
    "difficultyReason": "x절편 두 점을 이차방정식의 두 근으로 해석하여 계수 a, b를 구하는 기본 확인 문항이다.",
    "primaryMethod": "x²+ax+b=0의 두 근 -2, 5에 근과 계수의 관계를 적용해 a=-3, b=-10을 구한다.",
    "decisiveStep": "$a=-3,\\ b=-10$을 구해 $a^2+b=-1$을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
      "이차함수의 최대최소",
      "제한 범위"
    ],
    "content": "$-1\\le x\\le 4$일 때, 이차함수 $y=-x^2+2x+5$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M-m$의 값은? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$y=-(x-1)^2+6$의 그래프는 위로 볼록하고 꼭짓점의 좌표가 $(1, 6)$이다.\n$-1\\le x\\le 4$에서 대칭축 $x=1$이 구간 안에 있으므로\n$x=1$일 때 최댓값 $M=6$이고,\n$x=1$에서 더 먼 $x=4$일 때 최솟값 $m=-(4-1)^2+6=-3$이다.\n따라서 $M-m=6-(-3)=9$이다.",
    "questionPlan": {
      "reason": "순수 제한 범위 이차함수 최대최소 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형 후 꼭짓점과 구간 끝점 비교",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 표준형을 구해 제한 범위에서의 최댓값과 최솟값의 차를 구하는 기본 확인 문항이다.",
    "primaryMethod": "y=-(x-1)²+6의 꼭짓점 x=1이 [-1,4]에 포함되므로 M=6, 끝점 x=4에서 m=-3을 구한다.",
    "decisiveStep": "$x=1$에서 $M=6$, $x=4$에서 $m=-3$을 구해 $M-m=9$를 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "경우의 수",
    "tags": [
      "약수의 개수",
      "소인수분해",
      "짝수 조건"
    ],
    "content": "$1800$의 양의 약수 중에서 짝수의 개수는? [4.1점]",
    "choices": [
      "$18$",
      "$21$",
      "$24$",
      "$27$",
      "$30$"
    ],
    "answer": "④",
    "solution": "$1800=2^3\\times 3^2\\times 5^2$이다.\n양의 약수가 짝수이려면 소인수 $2$를 적어도 $1$개 포함해야 하므로 $2$의 지수는 $1, 2, 3$ 중 하나($3$가지),\n$3$의 지수는 $0, 1, 2$ 중 하나($3$가지), $5$의 지수는 $0, 1, 2$ 중 하나($3$가지)이다.\n따라서 구하는 짝수인 약수의 개수는 $3\\times 3\\times 3=27$이다.",
    "questionPlan": {
      "reason": "순수 소인수분해 약수 개수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2의 지수>=1 조건 곱의 법칙",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1800을 소인수분해한 뒤 짝수 조건(2의 지수>=1)을 만족하는 약수의 개수를 세는 기본 확인 문항이다.",
    "primaryMethod": "1800=2³×3²×5²에서 소인수 2의 지수가 1, 2, 3인 경우를 곱의 법칙으로 센다.",
    "decisiveStep": "$2$의 지수가 $0$인 경우를 제외하여 $3\\times 3\\times 3=27$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EVEN_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "절댓값 부등식",
      "정수해 합"
    ],
    "content": "부등식 $|3x-4|\\le 7$을 만족시키는 모든 정수 $x$의 값의 합은? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$|3x-4|\\le 7$에서 $-7\\le 3x-4\\le 7$이므로\n$-3\\le 3x\\le 11 \\Rightarrow -1\\le x\\le \\dfrac{11}{3}$이다.\n이를 만족시키는 정수 $x$는 $-1, 0, 1, 2, 3$이므로 그 합은\n$-1+0+1+2+3=5$이다.",
    "questionPlan": {
      "reason": "순수 절댓값 일차부등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절댓값 범위 정리 후 정수해 합산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 부등식을 풀어 유리수 경계 안의 모든 정수의 합을 구하는 확인 문항이다.",
    "primaryMethod": "-7<=3x-4<=7을 정리해 -1<=x<=11/3을 구하고 정수 -1, 0, 1, 2, 3을 더한다.",
    "decisiveStep": "$-1\\le x\\le \\dfrac{11}{3}$에서 정수 $-1, 0, 1, 2, 3$의 합 $5$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ABSOLUTE_VALUE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬",
    "tags": [
      "행렬의 일차방정식",
      "성분의 합"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&-3\\\\1&4\\end{pmatrix}$, $B=\\begin{pmatrix}-1&2\\\\3&-2\\end{pmatrix}$에 대하여 등식 $3X-2A=X+4B$를 만족시키는 행렬 $X$의 모든 성분의 합은? [4.3점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$3X-2A=X+4B$에서 $2X=2A+4B$이므로 $X=A+2B$이다.\n$X=\\begin{pmatrix}2&-3\\\\1&4\\end{pmatrix}+2\\begin{pmatrix}-1&2\\\\3&-2\\end{pmatrix}=\\begin{pmatrix}2&-3\\\\1&4\\end{pmatrix}+\\begin{pmatrix}-2&4\\\\6&-4\\end{pmatrix}=\\begin{pmatrix}0&1\\\\7&0\\end{pmatrix}$\n따라서 행렬 $X$의 모든 성분의 합은 $0+1+7+0=8$이다.",
    "questionPlan": {
      "reason": "순수 행렬 일차방정식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "X에 대해 정리 후 A+2B 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬에 대한 일차방정식을 X=A+2B로 정리한 뒤 행렬의 덧셈으로 성분의 합을 구하는 확인 문항이다.",
    "primaryMethod": "등식을 2X=2A+4B에서 X=A+2B로 정리한 뒤 대입해 네 성분을 더한다.",
    "decisiveStep": "$X=A+2B=\\begin{pmatrix}0&1\\\\7&0\\end{pmatrix}$을 구해 성분의 합 $8$을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-200",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "여러 가지 부등식",
    "tags": [
      "연립이차부등식",
      "정수해 합"
    ],
    "content": "연립부등식 $\\begin{cases}x^2+3x-4>0\\\\ x^2-4x-12\\le 0\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [4.3점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "첫째 부등식 $x^2+3x-4=(x+4)(x-1)>0$의 해는 $x<-4$ 또는 $x>1$이다.\n둘째 부등식 $x^2-4x-12=(x+2)(x-6)\\le 0$의 해는 $-2\\le x\\le 6$이다.\n두 해의 공통부분은 $1<x\\le 6$이므로 만족시키는 정수 $x$는 $2, 3, 4, 5, 6$이다.\n따라서 구하는 합은 $2+3+4+5+6=20$이다.",
    "questionPlan": {
      "reason": "순수 연립이차부등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 이차부등식 인수분해 후 공통정수 합산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차부등식을 인수분해하여 공통구간 안의 모든 정수의 합을 구하는 확인 문항이다.",
    "primaryMethod": "두 이차식을 인수분해해 해를 구하고 공통부분 1<x<=6의 정수 2, 3, 4, 5, 6을 더한다.",
    "decisiveStep": "공통부분 $1<x\\le 6$에서 등호 포함 여부에 따라 $2, 3, 4, 5, 6$을 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION"
    ],
    "integrationPattern": "NONE",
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
    "points": 4.4,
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
      "연립일차부등식",
      "실생활 활용"
    ],
    "content": "한 개에 $1800$원인 사과와 한 개에 $1000$원인 귤을 합하여 $14$개를 사려고 한다. 사과의 개수가 귤의 개수보다 $2$개 이상 많도록 하고, 전체 금액을 $22000$원 이하로 하려고 할 때, 살 수 있는 사과의 개수의 최댓값과 최솟값의 합은? [4.4점]",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "①",
    "solution": "사과의 개수를 $x$개라 하면 귤의 개수는 $(14-x)$개이다.\n사과가 귤보다 $2$개 이상 많으므로 $x\\ge (14-x)+2 \\Rightarrow 2x\\ge 16 \\Rightarrow x\\ge 8$이다.\n전체 금액이 $22000$원 이하이므로\n$1800x+1000(14-x)\\le 22000 \\Rightarrow 800x\\le 8000 \\Rightarrow x\\le 10$이다.\n따라서 $8\\le x\\le 10$이므로 사과의 개수의 최댓값은 $10$, 최솟값은 $8$이고 그 합은 $10+8=18$이다.",
    "questionPlan": {
      "reason": "순수 연립일차부등식 활용 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "개수 차 조건과 금액 상한 연립",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 구매 조건을 연립일차부등식으로 세워 가능한 사과의 최대·최소 개수의 합을 구하는 확인 문항이다.",
    "primaryMethod": "사과 x개, 귤 (14-x)개로 두고 개수 차 부등식과 총금액<=22000 부등식을 연립해 8<=x<=10을 구한다.",
    "decisiveStep": "$8\\le x\\le 10$ 범위를 도출해 최댓값 $10$과 최솟값 $8$의 합 $18$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "순열",
    "tags": [
      "순열",
      "양 끝 조건",
      "이웃하지 않는 순열"
    ],
    "content": "A, B, C, D를 포함한 $6$명의 학생이 일렬로 설 때, C와 D는 양 끝에 서고 A와 B는 서로 이웃하지 않도록 세우는 경우의 수는? [4.5점]",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "①",
    "solution": "C와 D가 양 끝에 서는 경우의 수는 $2!=2$이다.\n나머지 $4$개의 자리에 A, B를 제외한 나머지 $2$명의 학생을 일렬로 세우는 경우의 수는 $2!=2$이다.\n그 $2$명의 사이와 양 끝의 $3$개의 자리 중 $2$개의 자리에 A와 B를 세우는 경우의 수는 ${}_3\\mathrm{P}_2=6$이다.\n따라서 구하는 경우의 수는 $2\\times 2\\times 6=24$이다.",
    "questionPlan": {
      "reason": "순수 양 끝·비이웃 순열 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양 끝 고정 후 나머지 배열 및 사이 끼워넣기",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝에 두 명을 먼저 배치한 뒤 가운데 4자리에서 두 명이 이웃하지 않도록 배열하는 확인 문항이다.",
    "primaryMethod": "C, D를 양 끝에 2!로 세우고 남은 2명을 나열한 뒤 3개의 빈 자리에 A, B를 3P2로 배치한다.",
    "decisiveStep": "양 끝을 제외한 $4$자리에서 A, B가 이웃하지 않는 경우의 수 $2!\\times {}_3\\mathrm{P}_2=12$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT",
      "COND_POSITION_FIXED"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합",
    "tags": [
      "조합의 성질",
      "순열과 조합의 관계",
      "합답형"
    ],
    "content": "다음은 순열과 조합의 성질에 관한 설명이다. &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $n, r$은 $2\\le r\\le n-1$인 자연수이다.) [4.6점]<div class='note-box'>ㄱ. ${}_9\\mathrm{C}_3+{}_9\\mathrm{C}_4={}_{10}\\mathrm{C}_4$<br>ㄴ. ${}_n\\mathrm{P}_r=r!\\times {}_n\\mathrm{C}_r$<br>ㄷ. ${}_n\\mathrm{C}_r={}_{n-1}\\mathrm{C}_r+{}_{n-1}\\mathrm{C}_{r-2}$</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. 조합의 성질 ${}_{n-1}\\mathrm{C}_{r-1}+{}_{n-1}\\mathrm{C}_r={}_n\\mathrm{C}_r$에 의하여 ${}_9\\mathrm{C}_3+{}_9\\mathrm{C}_4={}_{10}\\mathrm{C}_4$이다. (참)\nㄴ. ${}_n\\mathrm{C}_r=\\dfrac{{}_n\\mathrm{P}_r}{r!}$이므로 ${}_n\\mathrm{P}_r=r!\\times {}_n\\mathrm{C}_r$이다. (참)\nㄷ. ${}_n\\mathrm{C}_r={}_{n-1}\\mathrm{C}_r+{}_{n-1}\\mathrm{C}_{r-1}$이므로 ${}_{n-1}\\mathrm{C}_{r-2}$는 성립하지 않는다. (거짓: 반례 $n=4, r=2$일 때 ${}_4\\mathrm{C}_2=6$, ${}_3\\mathrm{C}_2+{}_3\\mathrm{C}_0=3+1=4$)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "순수 순열·조합 항등식 합답형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "파스칼 항등식 및 순열-조합 관계식 검증",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합의 기본 성질과 순열과의 관계식을 정확히 기억하고 반례로 오답 보기를 가려내는 확인 문항이다.",
    "primaryMethod": "파스칼의 항등식과 nPr=r!×nCr 정의를 이용해 ㄱ, ㄴ, ㄷ의 참·거짓을 판별한다.",
    "decisiveStep": "ㄷ에서 ${}_{n-1}\\mathrm{C}_{r-1}$ 대신 ${}_{n-1}\\mathrm{C}_{r-2}$가 쓰여 거짓임을 반례로 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-192",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "category": "여러 가지 부등식",
    "tags": [
      "연립이차부등식",
      "정수해 개수"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}|x-5|\\le 3\\\\ x^2-(3a-3)x+a(2a-3)\\le 0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $3$일 때, 모든 정수 $a$의 값의 합은? [4.7점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "첫째 부등식 $|x-5|\\le 3$에서 $-3\\le x-5\\le 3$이므로 $2\\le x\\le 8$이다.\n둘째 부등식을 인수분해하면 $(x-a)\\{x-(2a-3)\\}\\le 0$이다.\n(i) $a<3$일 때: $2a-3<a$이므로 해는 $2a-3\\le x\\le a$이다. $a\\le 2$이면 $2\\le x\\le 8$과의 공통정수가 최대 $1$개($x=2$)이므로 성립하지 않는다.\n(ii) $a=3$일 때: $(x-3)^2\\le 0 \\Rightarrow x=3$으로 $1$개뿐이므로 성립하지 않는다.\n(iii) $a>3$일 때: $a<2a-3$이므로 해는 $a\\le x\\le 2a-3$이다.\n정수 $a\\ge 4$에 대하여 $2\\le x\\le 8$과의 공통정수 개수를 확인하면\n$a=4$: $4\\le x\\le 5$ ($2$개), $a=5$: $5\\le x\\le 7$ ($3$개), $a=6$: $6\\le x\\le 8$ ($3$개), $a=7$: $7\\le x\\le 8$ ($2$개), $a=8$: $x=8$ ($1$개), $a\\ge 9$: $0$개이다.\n따라서 만족시키는 정수 $a$는 $5, 6$이므로 그 합은 $5+6=11$이다.",
    "questionPlan": {
      "reason": "순수 절댓값·이차 연립부등식 정수해 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a<3, a=3, a>3 케이스 분류 및 정수 대입 검증",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 두 근 a와 2a-3의 대소에 따라 경우를 나누고 [2,8]과의 공통정수가 3개인 정수 a를 찾는 확인 문항이다.",
    "primaryMethod": "둘째 부등식을 (x-a)(x-(2a-3))<=0으로 인수분해한 뒤 a와 2a-3의 대소를 나누어 [2,8]과 겹치는 정수 개수를 센다.",
    "decisiveStep": "$a\\ge 4$에서 $a=5$와 $a=6$일 때만 공통정수가 $3$개임을 확인해 합 $11$을 구하는 단계",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTEGER_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수 그래프",
      "삼각형의 넓이",
      "최댓값과 최솟값"
    ],
    "content": "그림과 같이 $1\\le a\\le 5$인 실수 $a$에 대하여 이차함수 $f(x)=x^2-2(a+1)x+a^2+2a$의 그래프가 $x$축과 만나는 서로 다른 두 점을 각각 $A, B$라 하고, $y$축과 만나는 점을 $C$라 하자. 삼각형 $ABC$의 넓이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? [4.7점]",
    "choices": [
      "$32$",
      "$34$",
      "$36$",
      "$38$",
      "$40$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2-2(a+1)x+a(a+2)=(x-a)(x-a-2)$이므로 $x$축과 만나는 두 점은 $A(a, 0)$, $B(a+2, 0)$이다.\n따라서 $\\overline{AB}=(a+2)-a=2$이다.\n또한 $y$축과 만나는 점 $C$의 좌표는 $(0, a^2+2a)$이고 $1\\le a\\le 5$에서 $a^2+2a>0$이므로 삼각형 $ABC$의 넓이 $S(a)$는\n$S(a)=\\dfrac{1}{2}\\times 2\\times (a^2+2a)=a^2+2a=(a+1)^2-1$이다.\n$1\\le a\\le 5$에서 $S(a)$는 증가하므로 $a=5$일 때 최댓값 $M=25+10=35$, $a=1$일 때 최솟값 $m=1+2=3$이다.\n따라서 $M+m=35+3=38$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "multi-curve-figure-v1",
      "planPath": "26_팔마고_1학기_기말_고1_유사4_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "인수분해 후 밑변 AB=2 고정 및 높이 이차함수 최대최소",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 밑변 AB의 길이가 상수 2임을 파악한 뒤 높이에 해당하는 y절편의 최대·최소를 구하는 확인 문항이다.",
    "primaryMethod": "f(x)=(x-a)(x-a-2)에서 밑변 AB=2가 일정함을 확인하고 넓이 S(a)=a²+2a의 [1,5]에서의 최대·최소를 구한다.",
    "decisiveStep": "밑변 $\\overline{AB}=2$가 $a$에 관계없이 일정하여 넓이가 $a^2+2a$가 됨을 구하는 단계",
    "crossConceptKeys": [
      "CC_GEOMETRY_AREA"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/26_팔마고_1학기_기말_고1_유사4/q13-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "category": "여러 가지 부등식",
    "tags": [
      "연립부등식",
      "정수해 합"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}|x-k|<3\\\\ x^2-2x-3\\le 0\\end{cases}$을 만족시키는 정수 $x$가 존재할 때, 이 연립부등식을 만족시키는 모든 정수 $x$의 값의 합을 $p$라 하자. $|p|=5$가 되도록 하는 모든 정수 $k$의 값의 합은? [4.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "첫째 부등식의 해는 $k-3<x<k+3$이므로 속하는 정수는 $k-2, k-1, k, k+1, k+2$이다.\n둘째 부등식 $(x+1)(x-3)\\le 0$의 해는 $-1\\le x\\le 3$이므로 속하는 정수는 $-1, 0, 1, 2, 3$이다.\n정수 $k$에 따라 공통정수 집합과 합 $p$를 구하면\n$k=-3$: $\\{-1\\}$ ($p=-1$), $k=-2$: $\\{-1, 0\\}$ ($p=-1$), $k=-1$: $\\{-1, 0, 1\\}$ ($p=0$),\n$k=0$: $\\{-1, 0, 1, 2\\}$ ($p=2$), $k=1$: $\\{-1, 0, 1, 2, 3\\}$ ($p=5$),\n$k=2$: $\\{0, 1, 2, 3\\}$ ($p=6$), $k=3$: $\\{1, 2, 3\\}$ ($p=6$),\n$k=4$: $\\{2, 3\\}$ ($p=5$), $k=5$: $\\{3\\}$ ($p=3$)이다.\n따라서 $|p|=5$가 되도록 하는 정수 $k$는 $1, 4$이므로 그 합은 $1+4=5$이다.",
    "questionPlan": {
      "reason": "순수 절댓값·이차 연립부등식 정수해 합 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정수 k 이동에 따른 교집합 합 p 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 k에 따라 이동하는 개구간과 고정 폐구간 [-1,3]의 공통정수 합이 ±5가 되는 k를 모두 찾는 확인 문항이다.",
    "primaryMethod": "k-2부터 k+2까지의 연속 정수 5개와 {-1,0,1,2,3}의 교집합 원소 합 p를 k별로 조사해 |p|=5인 k를 찾는다.",
    "decisiveStep": "$k=1$과 $k=4$에서 모두 $p=5$가 되어 $|p|=5$를 만족함을 확인하는 단계",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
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
      "좌석 배치 순열",
      "이웃 조건",
      "마주보지 않는 조건"
    ],
    "content": "그림과 같이 한 줄에 $3$개씩 모두 $6$개의 좌석이 앞줄과 뒷줄로 나란히 배치된 케이블카가 있다. 네 학생 A, B, C, D를 포함한 $6$명의 학생이 이 케이블카에 탑승하여 C와 D는 같은 줄에 서로 이웃하여 앉고, A와 B는 서로 다른 줄에 앉되 마주보는 좌석에는 앉지 않도록 $6$개의 좌석에 앉는 경우의 수는? [4.8점]",
    "choices": [
      "$64$",
      "$72$",
      "$80$",
      "$88$",
      "$96$"
    ],
    "answer": "①",
    "solution": "먼저 C와 D가 앉을 줄(앞줄 또는 뒷줄)을 고르는 경우의 수는 $2$이고, 그 줄의 이웃한 $2$개의 좌석(왼쪽·가운데 또는 가운데·오른쪽)을 고르는 경우의 수는 $2$이며, C와 D가 자리를 정하는 경우의 수는 $2!=2$이다.\n따라서 C와 D가 앉는 경우의 수는 $2\\times 2\\times 2=8$이다.\n이제 C, D가 앉은 줄에는 $1$개의 빈 좌석이 남고, 다른 줄에는 $3$개의 빈 좌석이 남는다.\nA와 B는 서로 다른 줄에 앉아야 하므로 C, D가 앉은 줄의 남은 $1$자리에 A 또는 B 중 $1$명이 앉는 경우의 수는 $2$이다.\n나머지 $1$명은 다른 줄의 $3$자리 중 방금 앉은 학생과 마주보는 $1$자리를 제외한 나머지 $2$자리 중 하나에 앉아야 하므로 경우의 수는 $2$이다.\n마지막으로 남은 $2$명의 학생이 남은 $2$자리에 앉는 경우의 수는 $2!=2$이다.\n따라서 구하는 경우의 수는 $8\\times 2\\times 2\\times 2=64$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마고_1학기_기말_고1_유사4_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "C, D 배치 후 A, B 비대면 조건 단계별 곱의 법칙",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2x3 좌석에서 이웃 조건과 마주보지 않는 조건을 순차적으로 배치해 경우의 수를 구하는 확인 문항이다.",
    "primaryMethod": "C, D를 같은 줄 이웃 좌석에 8가지로 배치한 뒤 남은 한 자리에 A 또는 B를 두고 다른 줄에서 마주보는 자리를 제외한 2자리 중 하나를 택한다.",
    "decisiveStep": "C, D가 앉은 줄의 남은 $1$자리에 A 또는 B가 앉고 다른 줄에서 마주보는 $1$자리를 제외한 $2$자리를 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJACENT",
      "COND_POSITION_FIXED"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/26_팔마고_1학기_기말_고1_유사4/q15-problem.svg",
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
    "points": 4.8,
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
    "category": "조합",
    "tags": [
      "분할과 분배",
      "제한 인원 조건",
      "경우의 수"
    ],
    "content": "놀이기구 A, B, C의 최대 탑승 인원이 각각 $2$명, $3$명, $4$명이다. 모든 놀이기구에는 어른 없이 어린이만 탑승할 수는 없고, 탑승 순서와 자리 배치는 고려하지 않는다. 어른 $3$명과 어린이 $4$명이 동시에 놀이기구에 탑승하는 방법의 수는? (단, 빈 놀이기구가 있을 수 있다.) [4.8점]",
    "choices": [
      "$192$",
      "$224$",
      "$258$",
      "$276$",
      "$312$"
    ],
    "answer": "③",
    "solution": "어른 $3$명이 A, B, C에 탑승하는 인원 구성에 따라 나눈다.\n(i) 어른 $3$명이 모두 한 놀이기구에 타는 경우: 어린이 $4$명도 같은 기구에 타야 하므로 총 $7$명이 타야 하나 최대 정원이 $4$명이므로 불가능하다.\n(ii) 어른이 $(2, 1, 0)$명씩 두 놀이기구에 나뉘어 타는 경우(어른 배치 $3$명 중 $2$명 선택 $\\times$ 기구 선택):\n- A($2$명), B($1$명): A에 정원 초과로 어린이 불가, B에 정원 $3$명이라 어린이 $4$명 모두 탈 수 없어 불가능.\n- A($2$명), C($1$명): C의 정원이 $4$명이므로 어린이 $4$명 불가.\n- B($2$명), C($1$명): B에 어린이 최대 $1$명, C에 최대 $3$명 $\\Rightarrow (1, 3)$만 가능. 어른 $3\\mathrm{C}_2=3$, 어린이 $4\\mathrm{C}_1=4 \\Rightarrow 3\\times 4=12$\n- C($2$명), B($1$명): C에 최대 $2$명, B에 최대 $2$명 $\\Rightarrow (2, 2)$만 가능. 어른 $3\\mathrm{C}_2=3$, 어린이 $4\\mathrm{C}_2=6 \\Rightarrow 3\\times 6=18$\n(iii) 어른이 A, B, C에 $1$명씩 타는 경우(어른 배치 $3!=6$가지):\n어린이 $4$명이 $(a, b, c)$명 타며 $0\\le a\\le 1,\\ 0\\le b\\le 2,\\ 0\\le c\\le 3$, $a+b+c=4$이다.\n- $(1, 2, 1)$: $4\\mathrm{C}_1\\cdot 3\\mathrm{C}_2=12$\n- $(1, 1, 2)$: $4\\mathrm{C}_1\\cdot 3\\mathrm{C}_1=12$\n- $(1, 0, 3)$: $4\\mathrm{C}_1=4$\n- $(0, 2, 2)$: $4\\mathrm{C}_2=6$\n- $(0, 1, 3)$: $4\\mathrm{C}_1=4$\n합이 $12+12+4+6+4=38$가지이므로 어른 배치를 곱하면 $6\\times 38=228$가지이다.\n따라서 총 방법의 수는 $12+18+228=258$이다.",
    "questionPlan": {
      "reason": "순수 조건부 분배 경우의 수 심화 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "어른 탑승 인원 분포별 정원 제약 분류",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "어른 동반 필수 조건과 기구별 서로 다른 최대 정원(2, 3, 4명)을 동시에 만족하는 분배 수를 케이스 분류로 구하는 심화 문항이다.",
    "primaryMethod": "어른 3명의 탑승 기구 수와 인원 분포를 분류한 뒤 각 기구의 잔여 정원에 맞춰 어린이 4명을 분배하는 조합의 수를 합한다.",
    "decisiveStep": "어른 $(1, 1, 1)$ 배치에서 어린이 $(a, b, c)$가 $a\\le 1,\\ b\\le 2,\\ c\\le 3$을 만족하는 $5$가지 분할 합 $38$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PARTITION_DISTRIBUTION"
    ],
    "conditionKeys": [
      "COND_CAPACITY_LIMIT"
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
    "points": 4.9,
    "questionType": "객관식",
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
      "순서쌍 개수",
      "부호 분류"
    ],
    "content": "$1\\le |m|\\le 3$, $1\\le n\\le 6$인 두 정수 $m, n$에 대하여 연립부등식 $\\begin{cases}(mx-4)(x+m)\\ge 0\\\\ (x-n)(x-4)<0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $2$가 되도록 하는 모든 순서쌍 $(m, n)$의 개수는? [4.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "둘째 부등식 $(x-n)(x-4)<0$에서 $n=4$이면 해가 없고, $n\\in\\{1, 2, 3\\}$이면 $n<x<4$, $n\\in\\{5, 6\\}$이면 $4<x<n$이다.\n(i) $n=5, 6$일 때: $4<x<n$ 안의 정수는 최대 $1$개($x=5$)뿐이므로 정수해가 $2$개일 수 없다.\n(ii) $n=3$일 때: $3<x<4$에 정수가 없으므로 불가능하다.\n(iii) $n=2$일 때: $2<x<4$에 정수는 $x=3$ 하나뿐이므로 불가능하다.\n(iv) $n=1$일 때: $1<x<4$ 안의 정수는 $x=2, 3$의 $2$개이므로, 이 $2$개의 정수가 모두 첫째 부등식 $(mx-4)(x+m)\\ge 0$을 만족시켜야 한다.\n- $x=2$: $(2m-4)(m+2)\\ge 0 \\Rightarrow m\\le -2$ 또는 $m\\ge 2$\n- $x=3$: $(3m-4)(m+3)\\ge 0 \\Rightarrow m\\le -3$ 또는 $m\\ge \\dfrac{4}{3}$\n$1\\le |m|\\le 3$인 정수 $m$ 중 두 조건을 모두 만족시키는 값은 $m=-3, 2, 3$이다.\n따라서 구하는 순서쌍 $(m, n)$은 $(-3, 1),\\ (2, 1),\\ (3, 1)$의 $3$개이다.",
    "questionPlan": {
      "reason": "순수 매개변수 연립이차부등식 순서쌍 심화 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "둘째 부등식 정수 개수 제한으로 n=1 고정 후 m 부등식 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘째 부등식의 개구간에 포함될 수 있는 정수 개수를 먼저 파악해 n=1을 확정한 뒤 x=2, 3이 첫째 부등식을 만족할 정수 m을 찾는 심화 문항이다.",
    "primaryMethod": "(x-n)(x-4)<0에 정수가 2개 이상 들어가려면 n=1뿐임을 먼저 밝히고 x=2, 3을 (mx-4)(x+m)>=0에 대입해 m을 구한다.",
    "decisiveStep": "$n=1$일 때만 $1<x<4$에 정수 $2, 3$이 존재함을 파악해 $m=-3, 2, 3$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PARAMETER_COUNTING"
    ],
    "conditionKeys": [
      "COND_INTEGER_COUNT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수의 최솟값",
      "관계식 도출",
      "합답형"
    ],
    "content": "$0\\le x\\le 2$에서 이차함수 $f(x)=(x-p)^2+q$의 최솟값이 $5$일 때, 두 실수 $p, q$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [5점]<div class='note-box'>ㄱ. $p=1$일 때, $q=5$이다.<br>ㄴ. $p\\ge 2$일 때, $q=-p^2+4p+1$이다.<br>ㄷ. $p+q$의 최댓값은 $\\dfrac{29}{4}$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $p=1$이면 대칭축 $x=1$이 구간 $[0, 2]$에 속하므로 최솟값은 $f(1)=q=5$이다. (참)\nㄴ. $p\\ge 2$이면 구간 $[0, 2]$에서 $f(x)$는 $x=2$일 때 최솟값을 가지므로 $f(2)=(2-p)^2+q=5 \\Rightarrow q=-p^2+4p+1$이다. (참)\nㄷ. $p$의 범위에 따라 $p+q$를 구하면\n(i) $p<0$일 때: $f(0)=p^2+q=5 \\Rightarrow q=5-p^2$이므로 $p+q=-p^2+p+5<5$\n(ii) $0\\le p<2$일 때: $q=5$이므로 $p+q=p+5<7$\n(iii) $p\\ge 2$일 때: ㄴ에 의하여 $p+q=-p^2+5p+1=-\\left(p-\\dfrac{5}{2}\\right)^2+\\dfrac{29}{4}$이므로 $p=\\dfrac{5}{2}$일 때 최댓값 $\\dfrac{29}{4}$를 갖는다.\n따라서 $p+q$의 최댓값은 $\\dfrac{29}{4}$이다. (참)\n그러므로 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "순수 제한 범위 최솟값 역추론 심화 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "p 구간별 q(p) 관계식 도출 후 p+q 최댓값 비교",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 p의 위치에 따른 최솟값 조건으로부터 p와 q의 관계식을 구간별로 세워 p+q의 최댓값을 구하는 심화 문항이다.",
    "primaryMethod": "p<0, 0<=p<2, p>=2로 나누어 q를 p의 식으로 나타낸 뒤 각 구간에서 p+q의 최댓값을 비교한다.",
    "decisiveStep": "ㄷ에서 $p\\ge 2$ 구간 식 $-p^2+5p+1$의 꼭짓점 $p=\\dfrac{5}{2}$에서 최댓값 $\\dfrac{29}{4}$를 얻는 단계",
    "crossConceptKeys": [
      "CC_PIECEWISE_OPTIMIZATION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "단답형",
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
      "순번 구하기"
    ],
    "content": "$5$개의 숫자 $1, 2, 3, 4, 5$를 한 번씩만 사용하여 만들 수 있는 다섯 자리 자연수를 작은 수부터 크기 순으로 모두 나열할 때, $43251$은 $n$번째 수이다. 자연수 $n$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$88$",
    "solution": "작은 수부터 나열할 때 각 자리별로 $43251$보다 작은 수의 개수를 세면 다음과 같다.\n- $1\\square\\square\\square\\square$, $2\\square\\square\\square\\square$, $3\\square\\square\\square\\square$: 각각 $4!=24$개씩 총 $24\\times 3=72$개\n- $41\\square\\square\\square$, $42\\square\\square\\square$: 각각 $3!=6$개씩 총 $6\\times 2=12$개\n- $431\\square\\square$: $2!=2$개\n- $43215$: $1$개\n따라서 $43251$ 앞에 $72+12+2+1=87$개의 수가 있으므로 $43251$은 $88$번째 수이다. 그러므로 $n=88$이다.",
    "questionPlan": {
      "reason": "순수 사전식 배열 순번 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "자리수별 앞선 순열 개수 누적",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1~5로 만든 다섯 자리 수 중 43251보다 작은 수들의 개수를 자릿수별로 누적해 순번을 구하는 확인 문항이다.",
    "primaryMethod": "만, 천, 백의 자리 순서로 43251보다 작은 수의 개수를 계승으로 더해 87+1=88번째임을 구한다.",
    "decisiveStep": "$24\\times 3+6\\times 2+2+1=87$개 다음이므로 $n=88$임을 구하는 단계",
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "단답형",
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
      "이차함수와 직선의 접선",
      "판별식"
    ],
    "content": "이차함수 $f(x)=x^2+ax+6$의 그래프와 직선 $y=2x-3$이 접하고 $f(-1)<0$일 때, $f(2)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$26$",
    "solution": "$x^2+ax+6=2x-3$에서 $x^2+(a-2)x+9=0$이 중근을 가져야 하므로 판별식 $D=0$이다.\n$D=(a-2)^2-36=0 \\Rightarrow a-2=\\pm 6 \\Rightarrow a=8$ 또는 $a=-4$이다.\n$f(-1)=1-a+6=7-a<0$이므로 $a>7$이어야 하고, 따라서 $a=8$이다.\n그러므로 $f(x)=x^2+8x+6$이므로 $f(2)=4+16+6=26$이다.",
    "questionPlan": {
      "reason": "순수 이차함수 접선 판별식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D=0에서 두 a 후보 도출 후 부등식 조건 선택",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 조건의 판별식 D=0에서 구한 두 a 중 함숫값 부호 조건을 만족하는 값을 선택해 f(2)를 구하는 확인 문항이다.",
    "primaryMethod": "x²+(a-2)x+9=0의 판별식 D=0에서 a=8 또는 -4를 구하고 f(-1)<0으로 a=8을 확정한 뒤 f(2)를 계산한다.",
    "decisiveStep": "$f(-1)=7-a<0$ 조건으로 $a=8$을 선택해 $f(2)=26$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-169",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "이차부등식 활용",
      "경제 수학"
    ],
    "content": "한정판 상품 A의 총판매 수량이 $x$ ($0\\le x\\le 1600$)개로 예상될 때, 판매 단가는 $(16-0.01x)$만 원, 설비 투자 비용은 $600$만 원, 상품 $1$개 생산 비용은 $4$만 원이다. 다음 물음에 답하시오. [5점]<div class='note-box'>(1) 상품 A를 $x$개 생산하여 모두 판매할 때, 얻어지는 총이익이 $2100$만 원 이상이 되도록 하는 $x$에 대한 이차부등식을 세우시오.<br>(2) (1)의 이차부등식을 풀어 총이익이 $2100$만 원 이상이 되기 위한 최소 판매 수량을 구하시오.</div>",
    "choices": [],
    "answer": "(1) $-0.01x^2+12x-600\\ge 2100$ (2) $300$개",
    "solution": "(1) 총판매 금액은 $x(16-0.01x)$만 원, 총비용은 $(600+4x)$만 원이므로\n총이익은 $x(16-0.01x)-(600+4x)=-0.01x^2+12x-600$만 원이다.\n따라서 $-0.01x^2+12x-600\\ge 2100$이다.\n(2) $-0.01x^2+12x-2700\\ge 0$의 양변에 $-100$을 곱하면\n$x^2-1200x+270000\\le 0 \\Rightarrow (x-300)(x-900)\\le 0 \\Rightarrow 300\\le x\\le 900$이다.\n$0\\le x\\le 1600$을 만족하므로 최소 판매 수량은 $300$개이다.",
    "questionPlan": {
      "reason": "순수 이차부등식 실생활 활용 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "총수입-총비용 식 수립 후 이차부등식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수요에 따른 판매 단가와 비용 조건으로 총이익 부등식을 세우고 인수분해하여 최소 판매 수량을 구하는 확인 문항이다.",
    "primaryMethod": "총이익 x(16-0.01x)-(600+4x)>=2100을 정리해 x²-1200x+270000<=0을 인수분해한다.",
    "decisiveStep": "$(x-300)(x-900)\\le 0$에서 최소 판매 수량 $300$개를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-178",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수",
    "tags": [
      "정사각형과 정삼각형",
      "넓이의 합의 최솟값",
      "제한 범위 이차함수"
    ],
    "content": "그림과 같이 한 변의 길이가 $6$인 정사각형 $ABCD$에서 선분 $BC$의 연장선 위에 $\\overline{BF}=\\overline{CG}$가 되도록 두 점 $F, G$를 잡는다. 선분 $FG$를 한 변으로 하고 점 $E$를 꼭짓점으로 갖는 정삼각형 $EFG$가 선분 $AD$와 두 점 $H, J$에서 만난다(단, $H$는 선분 $EF$ 위, $J$는 선분 $EG$ 위에 있다). 선분 $EF$가 선분 $AB$와 만나는 점을 $I$라 할 때, 삼각형 $EHJ$의 넓이와 삼각형 $AIH$의 넓이의 합의 최솟값을 구하시오. (단, $2\\sqrt{3}-1\\le \\overline{BF}<2\\sqrt{3}$) [6점]",
    "choices": [],
    "answer": "$\\dfrac{9\\sqrt{3}}{2}$",
    "solution": "$\\overline{BF}=\\overline{CG}=x$ ($2\\sqrt{3}-1\\le x<2\\sqrt{3}$)라 하자.\n정삼각형 $EFG$의 한 변의 길이는 $6+2x$이고 높이는 $\\dfrac{\\sqrt{3}}{2}(6+2x)=\\sqrt{3}(x+3)$이다.\n선분 $AD$로부터 꼭짓점 $E$까지의 거리는 $\\sqrt{3}(x+3)-6$이므로 정삼각형 $EHJ$의 넓이는\n$\\dfrac{1}{\\sqrt{3}}\\{\\sqrt{3}(x+3)-6\\}^2=\\sqrt{3}(x+3-2\\sqrt{3})^2$이다.\n한편 직각삼각형 $BIF$에서 $\\angle BFI=60^\\circ$이므로 $\\overline{BI}=\\sqrt{3}x$이고,\n$\\overline{AI}=6-\\sqrt{3}x=\\sqrt{3}(2\\sqrt{3}-x)$이다.\n직각삼각형 $AIH$에서 $\\angle AIH=30^\\circ$이므로 $\\overline{AH}=\\dfrac{\\overline{AI}}{\\sqrt{3}}=2\\sqrt{3}-x$이다.\n따라서 삼각형 $AIH$의 넓이는 $\\dfrac{1}{2}(2\\sqrt{3}-x)\\cdot \\sqrt{3}(2\\sqrt{3}-x)=\\dfrac{\\sqrt{3}}{2}(2\\sqrt{3}-x)^2$이다.\n두 넓이의 합 $S(x)$는 $t=x-2\\sqrt{3}$ ($-1\\le t<0$)이라 두면\n$S=\\sqrt{3}\\left\\{(t+3)^2+\\dfrac{1}{2}t^2\\right\\}=\\sqrt{3}\\left(\\dfrac{3}{2}t^2+6t+9\\right)=\\dfrac{3\\sqrt{3}}{2}(t+2)^2+3\\sqrt{3}$이다.\n$-1\\le t<0$에서 $t=-1$일 때 최솟값을 가지므로 구하는 최솟값은\n$\\dfrac{3\\sqrt{3}}{2}(-1+2)^2+3\\sqrt{3}=\\dfrac{9\\sqrt{3}}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_팔마고_1학기_기말_고1_유사4_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "삼각비로 두 삼각형 넓이를 x의 이차식으로 표현 후 제한 범위 최솟값",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형의 닮음과 특수각(60°)을 이용해 두 삼각형의 넓이 합을 x의 이차함수로 모델링하고 경계 최솟값을 구하는 심화 문항이다.",
    "primaryMethod": "BF=x로 두고 정삼각형 EHJ와 직각삼각형 AIH의 넓이를 x로 나타낸 뒤 t=x-2√3 치환으로 [-1,0)에서의 최솟값을 구한다.",
    "decisiveStep": "치환 $t=x-2\\sqrt{3}$의 범위 $-1\\le t<0$이 꼭짓점 $t=-2$를 포함하지 않아 $t=-1$에서 최솟값 $\\dfrac{9\\sqrt{3}}{2}$를 얻는 단계",
    "crossConceptKeys": [
      "CC_GEOMETRY_AREA",
      "CC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "image": "assets/images/26_팔마고_1학기_기말_고1_유사4/q22-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
