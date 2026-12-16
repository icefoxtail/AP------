window.examTitle = "25_강남여고_1학기_기말_고1_유사3";
window.examDisplayTitle = "2025 강남여고 1학기 기말고사 고1 수학 유사3";
window.examMeta = {
  "stem": "25_강남여고_1학기_기말_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1final/25_강남여고_1학기_기말_고1_기출c.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    2,
    5,
    4,
    4,
    1,
    3,
    1,
    2,
    4,
    3,
    5,
    3,
    5,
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 전개와 항의 개수",
    "tags": [
      "다항식의 전개",
      "곱의 법칙"
    ],
    "content": "$(x+y+z+w)(a+b)-(x+y)(a+b+c)$를 전개하여 동류항을 정리했을 때, 서로 다른 항의 개수는? (단, $x, y, z, w, a, b, c$는 모두 서로 다른 문자이다.) [3.5점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$(x+y+z+w)(a+b)=xa+xb+ya+yb+za+zb+wa+wb$ ($8$개 항)이고,\n$(x+y)(a+b+c)=xa+xb+xc+ya+yb+yc$ ($6$개 항)이다.\n두 식을 빼면 공통인 네 항 $xa, xb, ya, yb$가 소거되어\n$za+zb+wa+wb-xc-yc$만 남으므로 서로 다른 항의 개수는 $6$이다.",
    "questionPlan": {
      "reason": "순수 다항식 전개 항 개수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 동류항 소거 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 전개에서 겹치는 동류항이 소거된 뒤 남는 서로 다른 항의 개수를 세는 기본 확인 문항이다.",
    "primaryMethod": "앞 식의 8개 항과 뒤 식의 6개 항에서 공통인 4개 항 xa, xb, ya, yb를 소거해 6개를 구한다.",
    "decisiveStep": "공통인 네 항 $xa, xb, ya, yb$가 소거되어 $za, zb, wa, wb, -xc, -yc$만 남는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-135",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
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
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "순열과 여사건",
    "tags": [
      "순열",
      "여사건"
    ],
    "content": "$1$학년 $3$명, $2$학년 $4$명, $3$학년 $3$명 총 $10$명 중에서 대표 $3$명을 뽑아 회장, 부회장, 총무로 임명할 때, $1$학년 학생이 적어도 $1$명 포함되도록 하는 경우의 수는? [3.5점]",
    "choices": [
      "$420$",
      "$480$",
      "$510$",
      "$540$",
      "$600$"
    ],
    "answer": "③",
    "solution": "전체 $10$명 중에서 $3$명을 뽑아 회장, 부회장, 총무로 임명하는 경우의 수는 ${}_{10}\\mathrm{P}_3=10\\times 9\\times 8=720$이다.\n$1$학년 학생이 한 명도 포함되지 않고 $2, 3$학년 $7$명 중에서만 $3$명을 뽑아 임명하는 경우의 수는 ${}_7\\mathrm{P}_3=7\\times 6\\times 5=210$이다.\n따라서 구하는 경우의 수는 $720-210=510$이다.",
    "questionPlan": {
      "reason": "적어도 1명 포함 순열 여사건 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 순열에서 제외 순열 차감",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직책이 서로 다른 3명을 뽑는 순열에서 적어도 1명 조건을 여사건으로 처리하는 기본 문항이다.",
    "primaryMethod": "전체 10P3=720에서 1학년 제외 7P3=210을 빼서 510을 구한다.",
    "decisiveStep": "적어도 $1$명 조건을 여사건 ${}_{10}\\mathrm{P}_3-{}_7\\mathrm{P}_3$으로 계산하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_COUNTING"
    ],
    "conditionKeys": [
      "COND_AT_LEAST"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-196",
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "순열과 조합의 등식",
    "tags": [
      "순열",
      "조합"
    ],
    "content": "자연수 $n$에 대하여 ${}_n\\mathrm{P}_4=30\\times {}_{n-1}\\mathrm{C}_3$이 성립할 때, $n$의 값은? (단, $n\\ge 4$) [3.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "${}_n\\mathrm{P}_4=n(n-1)(n-2)(n-3)$이고 ${}_{n-1}\\mathrm{C}_3=\\dfrac{(n-1)(n-2)(n-3)}{3!}=\\dfrac{(n-1)(n-2)(n-3)}{6}$이다.\n주어진 등식에 대입하면\n$n(n-1)(n-2)(n-3)=30\\times \\dfrac{(n-1)(n-2)(n-3)}{6}=5(n-1)(n-2)(n-3)$\n$n\\ge 4$이므로 $(n-1)(n-2)(n-3)\\ne 0$으로 양변을 나누면 $n=5$이다.",
    "questionPlan": {
      "reason": "순열과 조합의 관계 등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공식 전개 후 공통인수 약분",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "nP4와 (n-1)C3을 식으로 전개해 공통인수를 약분하여 자연수 n을 구하는 기본 문항이다.",
    "primaryMethod": "nP4와 (n-1)C3을 n에 관한 식으로 나타내고 (n-1)(n-2)(n-3)을 약분해 n=5를 얻는다.",
    "decisiveStep": "양변에서 $(n-1)(n-2)(n-3)\\ne 0$을 약분하여 $n=5$를 바로 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-193",
    "problemTypeKey": null,
    "templateKey": null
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
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "연립일차부등식의 정수해",
    "tags": [
      "연립일차부등식",
      "정수해"
    ],
    "content": "연립부등식 $2x-a\\le 4x+2<3x+7$을 만족시키는 정수 $x$가 $4$개가 되도록 하는 모든 정수 $a$의 값의 합은? [3.5점]",
    "choices": [
      "$-3$",
      "$-4$",
      "$-5$",
      "$-6$",
      "$-7$"
    ],
    "answer": "⑤",
    "solution": "주어진 연립부등식을 두 부등식으로 나누어 풀면\n(1) $2x-a\\le 4x+2 \\implies 2x\\ge -a-2 \\implies x\\ge -\\dfrac{a+2}{2}$\n(2) $4x+2<3x+7 \\implies x<5$\n따라서 공통해는 $-\\dfrac{a+2}{2}\\le x<5$이다.\n이를 만족시키는 정수 $x$가 $4$개이려면 그 정수는 $1, 2, 3, 4$이어야 하므로\n$0<-\\dfrac{a+2}{2}\\le 1$\n각 변에 $-2$를 곱하면 $-2\\le a+2<0$, 즉 $-4\\le a<-2$이다.\n정수 $a$는 $-4, -3$이므로 합은 $-4+(-3)=-7$이다.",
    "questionPlan": {
      "reason": "연립일차부등식 정수해 조건 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "해의 구간 경계 등호 판정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "A<=B<C 꼴 부등식에서 정수해 4개(1,2,3,4)가 되도록 하한의 경계와 등호 조건을 찾는 문항이다.",
    "primaryMethod": "-(a+2)/2 <= x < 5에서 정수해가 1,2,3,4가 되도록 0 < -(a+2)/2 <= 1을 풀어 a=-4,-3을 구한다.",
    "decisiveStep": "하한 경계 $0<-\\dfrac{a+2}{2}\\le 1$에서 등호 포함 여부를 정확히 판정하는 단계",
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최솟값의 최솟값",
    "tags": [
      "이차함수",
      "완전제곱식"
    ],
    "content": "이차함수 $y=x^2-4ax+5a^2-6a+11$의 최솟값을 $m$이라 할 때, 실수 $a$에 대하여 $m$의 최솟값은? [3.6점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "$y=(x-2a)^2+a^2-6a+11$이므로 $x=2a$일 때 최솟값은 $m=a^2-6a+11$이다.\n$m=(a-3)^2+2$이므로 실수 $a=3$일 때 $m$의 최솟값은 $2$이다.",
    "questionPlan": {
      "reason": "이중 완전제곱식 최솟값 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x와 a에 대한 연속 완전제곱식 변형",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x에 대한 이차함수의 최솟값 m을 a의 이차식으로 나타낸 뒤 다시 완전제곱식으로 m의 최솟값을 구하는 문항이다.",
    "primaryMethod": "x에 대해 완전제곱식으로 정리해 m=a^2-6a+11을 얻고 다시 (a-3)^2+2로 최솟값 2를 구한다.",
    "decisiveStep": "최솟값 $m=a^2-6a+11=(a-3)^2+2$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": "H22-C-06-INEQUALITY",
    "category": "절댓값 기호를 포함한 부등식",
    "tags": [
      "절댓값 부등식",
      "정수해 최솟값"
    ],
    "content": "부등식 $|x-a|<2x-6$을 만족시키는 정수 $x$의 최솟값이 $6$이 되도록 하는 모든 정수 $a$의 값의 합은? [3.7점]",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "④",
    "solution": "$|x-a|\\ge 0$이므로 $2x-6>0$, 즉 $x>3$이어야 한다.\n부등식을 풀면 $-(2x-6)<x-a<2x-6$이므로\n(1) $x-a>-2x+6 \\implies 3x>a+6 \\implies x>\\dfrac{a+6}{3}$\n(2) $x-a<2x-6 \\implies x>6-a$\n따라서 해는 $x>\\max\\left(3, \\dfrac{a+6}{3}, 6-a\\right)$이다.\n이를 만족시키는 정수 $x$의 최솟값이 $6$이려면 $5\\le \\max\\left(3, \\dfrac{a+6}{3}, 6-a\\right)<6$이어야 한다.\n먼저 $\\dfrac{a+6}{3}<6$에서 $a<12$이고, $6-a<6$에서 $a>0$이므로 $1\\le a\\le 11$이다.\n이 중 적어도 하나가 $5$ 이상이어야 하므로\n- $6-a\\ge 5 \\implies a\\le 1$에서 $a=1$\n- $\\dfrac{a+6}{3}\\ge 5 \\implies a\\ge 9$에서 $a=9, 10, 11$\n따라서 구하는 모든 정수 $a$의 값의 합은 $1+9+10+11=31$이다.",
    "questionPlan": {
      "reason": "절댓값 일차부등식 최소 정수해 역추적 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "하한 두 식의 최댓값 범위 판정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "|x-a|<2x-6의 해가 두 하한 중 큰 값으로 결정됨을 파악해 최소 정수해가 6이 되는 정수 a를 모두 찾는 문항이다.",
    "primaryMethod": "x>(a+6)/3과 x>6-a의 공통해에서 5<=max((a+6)/3, 6-a)<6을 만족하는 정수 a=1,9,10,11을 찾는다.",
    "decisiveStep": "두 하한 $\\dfrac{a+6}{3}$, $6-a$가 모두 $6$ 미만이고 적어도 하나가 $5$ 이상이어야 함을 정리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-290",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 연립방정식",
    "tags": [
      "행렬의 연산",
      "연립일차방정식"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}4&2\\\\ -1&5\\end{pmatrix}$, $B=\\begin{pmatrix}2&1\\\\ 4&-2\\end{pmatrix}$에 대하여 연립방정식 $\\begin{cases}2X+Y=A\\\\ X-Y=B\\end{cases}$를 만족시키는 두 행렬 $X, Y$에 대하여 행렬 $X+2Y$의 모든 성분의 합은? [3.7점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "①",
    "solution": "두 식을 변끼리 더하면 $3X=A+B=\\begin{pmatrix}6&3\\\\ 3&3\\end{pmatrix}$이므로 $X=\\begin{pmatrix}2&1\\\\ 1&1\\end{pmatrix}$이다.\n$Y=X-B=\\begin{pmatrix}2&1\\\\ 1&1\\end{pmatrix}-\\begin{pmatrix}2&1\\\\ 4&-2\\end{pmatrix}=\\begin{pmatrix}0&0\\\\ -3&3\\end{pmatrix}$이다.\n따라서 $X+2Y=\\begin{pmatrix}2&1\\\\ 1&1\\end{pmatrix}+\\begin{pmatrix}0&0\\\\ -6&6\\end{pmatrix}=\\begin{pmatrix}2&1\\\\ -5&7\\end{pmatrix}$이므로 모든 성분의 합은 $2+1+(-5)+7=5$이다.",
    "questionPlan": {
      "reason": "2x2 행렬 연립방정식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "가감법으로 X, Y 계산 후 선형결합",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 행렬의 연립일차방정식을 가감법으로 풀어 X, Y를 구하고 X+2Y의 모든 성분의 합을 구하는 문항이다.",
    "primaryMethod": "두 식을 더해 3X=A+B에서 X를 구하고 Y=X-B를 구한 뒤 X+2Y의 성분 합을 계산한다.",
    "decisiveStep": "가감법으로 $X=\\begin{pmatrix}2&1\\\\ 1&1\\end{pmatrix}$, $Y=\\begin{pmatrix}0&0\\\\ -3&3\\end{pmatrix}$을 구하는 단계",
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
    "points": 3.8,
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
    "category": "이차부등식의 해의 변환",
    "tags": [
      "이차부등식",
      "치환"
    ],
    "content": "이차항의 계수가 $1$인 이차함수 $f(x)$에 대하여 부등식 $f(x)\\le 0$의 해가 $-1\\le x\\le 5$이다. 부등식 $f\\left(\\dfrac{x+1}{3}\\right)\\le 0$을 만족시키는 모든 정수 $x$의 개수는? [3.8점]",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "③",
    "solution": "$f(t)\\le 0$의 해가 $-1\\le t\\le 5$이므로 $t=\\dfrac{x+1}{3}$을 대입하면\n$-1\\le \\dfrac{x+1}{3}\\le 5 \\implies -3\\le x+1\\le 15 \\implies -4\\le x\\le 14$이다.\n따라서 만족시키는 정수 $x$의 개수는 $14-(-4)+1=19$이다.",
    "questionPlan": {
      "reason": "이차부등식 합성 대입 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환으로 일차부등식 변환",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(t)<=0의 해 구간에 t=(x+1)/3을 대입해 정수해의 개수를 구하는 확인 문항이다.",
    "primaryMethod": "-1 <= (x+1)/3 <= 5를 풀어 -4 <= x <= 14를 얻고 정수 개수를 센다.",
    "decisiveStep": "부등식 $-1\\le \\dfrac{x+1}{3}\\le 5$에서 $-4\\le x\\le 14$를 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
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
    "points": 3.9,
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
    "category": "이차함수의 꼭짓점과 두 근의 차",
    "tags": [
      "이차함수",
      "꼭짓점",
      "두 근의 차"
    ],
    "content": "이차함수 $y=f(x)$의 꼭짓점의 좌표가 $(2, -9)$이고, 이차방정식 $f(x)=0$의 두 실근 $\\alpha, \\beta$에 대하여 $|\\alpha-\\beta|=6$일 때, $f(0)$의 값은? [3.9점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "①",
    "solution": "꼭짓점의 좌표가 $(2, -9)$이므로 $f(x)=a(x-2)^2-9$ ($a\\ne 0$)라 하자.\n$f(x)=0$이 두 실근을 가지므로 $a>0$이고, 대칭축 $x=2$로부터 두 실근까지의 거리가 각각 $\\dfrac{|\\alpha-\\beta|}{2}=3$이므로 두 실근은 $2-3=-1$과 $2+3=5$이다.\n$f(5)=a(5-2)^2-9=9a-9=0 \\implies a=1$이다.\n따라서 $f(x)=(x-2)^2-9$이므로 $f(0)=(-2)^2-9=-5$이다.",
    "questionPlan": {
      "reason": "꼭짓점과 x절편 거리로 이차함수 결정 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭축 기준 두 근 좌표 결정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 (2,-9)와 두 실근의 차 6으로부터 두 실근이 -1, 5임을 찾아 이차함수를 확정하는 문항이다.",
    "primaryMethod": "대칭축 x=2에서 거리가 3인 두 근 -1, 5를 구하고 f(5)=0에서 a=1을 찾아 f(0)=-5를 구한다.",
    "decisiveStep": "대칭성에 의해 두 실근이 $2\\pm 3$, 즉 $-1$과 $5$임을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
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
    "category": "연립이차방정식과 판별식",
    "tags": [
      "연립이차방정식",
      "판별식"
    ],
    "content": "$x, y$에 대한 연립방정식 $\\begin{cases}x-2y=k\\\\ x^2+y^2-2y=4\\end{cases}$이 오직 한 쌍의 해를 갖도록 하는 양수 $k$의 값은? [3.9점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "첫째 식에서 $x=2y+k$를 둘째 식에 대입하면\n$(2y+k)^2+y^2-2y-4=0 \\implies 5y^2+(4k-2)y+k^2-4=0$\n오직 한 쌍의 해를 가지려면 이 이차방정식이 중근을 가져야 하므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(2k-1)^2-5(k^2-4)=-k^2-4k+21=0$\n$k^2+4k-21=(k+7)(k-3)=0$이므로 양수 $k$의 값은 $3$이다.",
    "questionPlan": {
      "reason": "일차식과 이차식 연립방정식 중근 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대입 후 이차방정식 판별식=0",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식을 이차식에 대입해 얻은 이차방정식의 판별식이 0이 되도록 양수 k를 구하는 확인 문항이다.",
    "primaryMethod": "x=2y+k를 대입해 y에 대한 이차방정식을 세우고 판별식 D/4=0에서 k=3을 구한다.",
    "decisiveStep": "$-k^2-4k+21=0$에서 양수 $k=3$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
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
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "도로망과 경우의 수",
    "tags": [
      "합의 법칙",
      "곱의 법칙",
      "도로망"
    ],
    "content": "네 지점 $A, B, C, D$를 연결하는 도로망이 있다. $A$에서 $B$로 가는 도로는 $4$개, $A$에서 $C$로 가는 도로는 $2$개, $B$에서 $D$로 가는 도로는 $2$개, $C$에서 $D$로 가는 도로는 $3$개이다. $B$와 $C$를 연결하는 도로 $x$개를 추가하였더니 $A$에서 출발하여 $D$로 가는 경우의 수가 $110$이 되었다. 추가한 도로의 개수 $x$는? (단, 같은 지점은 다시 지나지 않고, 언급한 도로 외에 다른 도로는 없으며 모든 도로는 양방향 통행이 가능하다.) [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$A$에서 출발하여 $D$로 가는 경로를 $4$가지로 나누면\n(1) $A\\to B\\to D$: $4\\times 2=8$가지\n(2) $A\\to C\\to D$: $2\\times 3=6$가지\n(3) $A\\to B\\to C\\to D$: $4\\times x\\times 3=12x$가지\n(4) $A\\to C\\to B\\to D$: $2\\times x\\times 2=4x$가지\n전체 경우의 수가 $110$이므로 $8+6+12x+4x=110$, 즉 $14+16x=110$이다.\n따라서 $16x=96$이므로 $x=6$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "도로의 양 끝점과 개수, 통행 조건을 모두 발문에 명시하였다."
    },
    "solutionPlan": {
      "reason": "경로 4분류 후 일차방정식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 지점 도로망에서 A→D 경로를 4가지로 나누어 합이 110이 되도록 추가 도로 개수 x를 구하는 확인 문항이다.",
    "primaryMethod": "A->B->D(8), A->C->D(6), A->B->C->D(12x), A->C->B->D(4x)의 합 14+16x=110을 풀어 x=6을 구한다.",
    "decisiveStep": "경로 $A\\to B\\to C\\to D$와 $A\\to C\\to B\\to D$를 합쳐 $14+16x=110$을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NO_REVISIT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-186",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬의 성분 정의",
    "tags": [
      "행렬의 성분",
      "행렬의 덧셈"
    ],
    "content": "이차 정사각행렬 $A, B$의 $(i, j)$ 성분을 각각 $a_{ij}=2i-j$, $b_{ij}=k a_{ji}+1$ (단, $k$는 상수)로 정의하자. 행렬 $A+B$의 모든 성분의 합이 $34$일 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$a_{ij}=2i-j$이므로 $A=\\begin{pmatrix}1&0\\\\ 3&2\\end{pmatrix}$이고, 행렬 $A$의 모든 성분의 합은 $1+0+3+2=6$이다.\n$b_{ij}=k a_{ji}+1$이므로 행렬 $B$의 모든 성분의 합은 $k(a_{11}+a_{21}+a_{12}+a_{22})+4=6k+4$이다.\n따라서 행렬 $A+B$의 모든 성분의 합은 $6+(6k+4)=6k+10=34$이므로 $6k=24$, 즉 $k=4$이다.",
    "questionPlan": {
      "reason": "성분 식 정의 행렬 합 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전치 성분 합 보존 성질 이용",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "성분식으로 정의된 행렬 A와 전치 성분식 B의 모든 성분의 합이 주어졌을 때 상수 k를 구하는 문항이다.",
    "primaryMethod": "A의 성분 합이 6임을 구하고 B의 성분 합이 6k+4임을 이용해 6k+10=34에서 k=4를 구한다.",
    "decisiveStep": "$a_{ji}$의 모든 성분의 합도 $A$의 모든 성분의 합 $6$과 같음을 이용해 $B$의 성분 합 $6k+4$를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-198",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "구간이 움직이는 이차함수의 최대최소",
    "tags": [
      "이차함수",
      "최댓값과 최솟값"
    ],
    "content": "$a\\le x\\le a+2$에서 이차함수 $y=x^2-4x+3$의 최댓값과 최솟값의 합이 $6$이 되도록 하는 모든 실수 $a$의 값의 합은? [4.1점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=x^2-4x+3=(x-2)^2-1$이므로 대칭축은 $x=2$이다.\n구간 $[a, a+2]$의 위치에 따라 경우를 나누자.\n(i) $a+2\\le 2$, 즉 $a\\le 0$일 때: 최댓값은 $f(a)=a^2-4a+3$, 최솟값은 $f(a+2)=a^2-1$이다.\n합은 $2a^2-4a+2=6 \\implies a^2-2a-2=0 \\implies a=1\\pm\\sqrt{3}$이고 $a\\le 0$에서 $a=1-\\sqrt{3}$이다.\n(ii) $0<a\\le 1$일 때: 최댓값은 $f(a)=a^2-4a+3$, 최솟값은 $f(2)=-1$이다.\n합은 $a^2-4a+2=6 \\implies a^2-4a-4=0 \\implies a=2\\pm 2\\sqrt{2}$인데 $0<a\\le 1$에 속하는 값이 없다.\n(iii) $1<a<2$일 때: 최댓값은 $f(a+2)=a^2-1$, 최솟값은 $f(2)=-1$이다.\n합은 $a^2-2=6 \\implies a=\\pm 2\\sqrt{2}$인데 $1<a<2$에 속하는 값이 없다.\n(iv) $a\\ge 2$일 때: 최댓값은 $f(a+2)=a^2-1$, 최솟값은 $f(a)=a^2-4a+3$이다.\n합은 $2a^2-4a+2=6 \\implies a=1\\pm\\sqrt{3}$이고 $a\\ge 2$에서 $a=1+\\sqrt{3}$이다.\n따라서 구하는 모든 실수 $a$의 값의 합은 $(1-\\sqrt{3})+(1+\\sqrt{3})=2$이다.",
    "questionPlan": {
      "reason": "움직이는 닫힌 구간 최댓값+최솟값 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭축 기준 구간 4분류",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "길이 2인 구간 [a, a+2]와 대칭축 x=2의 위치 관계에 따라 4가지로 나누어 최댓값과 최솟값의 합이 6이 되는 a를 구하는 문항이다.",
    "primaryMethod": "대칭축 x=2를 기준으로 a<=0, 0<a<=1, 1<a<2, a>=2로 나누어 방정식을 풀고 구간 조건에 맞는 a=1±√3을 합산한다.",
    "decisiveStep": "각 구간에서 구한 해가 해당 범위에 속하는지 확인해 $a=1-\\sqrt{3}$과 $1+\\sqrt{3}$만 채택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE",
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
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
    "points": 4.1,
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
      "대칭식",
      "곱셈 공식"
    ],
    "content": "연립방정식 $\\begin{cases}x^2+y^2=17\\\\ x+y-xy=1\\end{cases}$을 만족시키는 실수 $x, y$에 대하여 $x^3+y^3$이 가질 수 있는 최솟값은? [4.1점]",
    "choices": [
      "$-65$",
      "$-64$",
      "$-63$",
      "$63$",
      "$65$"
    ],
    "answer": "③",
    "solution": "$x+y=u$, $xy=v$라 두면 $u^2-2v=17$, $u-v=1$이다.\n$v=u-1$을 첫째 식에 대입하면 $u^2-2(u-1)=17 \\implies u^2-2u-15=(u-5)(u+3)=0$이다.\n(i) $u=5, v=4$일 때: $t^2-5t+4=0$의 판별식 $D=25-16=9>0$이므로 실수 $x, y$가 존재하고, $x^3+y^3=u^3-3uv=125-60=65$이다.\n(ii) $u=-3, v=-4$일 때: $t^2+3t-4=0$의 판별식 $D=9+16=25>0$이므로 실수 $x, y$가 존재하고, $x^3+y^3=u^3-3uv=-27-36=-63$이다.\n따라서 구하는 최솟값은 $-63$이다.",
    "questionPlan": {
      "reason": "대칭식 연립방정식 치환 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합·곱 치환 후 실근 존재 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x+y와 xy로 치환해 연립방정식을 풀고 실수 x, y의 존재성을 판별식으로 확인한 뒤 x^3+y^3의 최솟값을 구하는 문항이다.",
    "primaryMethod": "u=x+y, v=xy로 치환해 (u,v)=(5,4), (-3,-4)를 구하고 실근 조건 확인 후 x^3+y^3의 최솟값 -63을 구한다.",
    "decisiveStep": "실수 $x, y$ 존재 여부를 판별식으로 확인하고 $u=-3, v=-4$에서 $u^3-3uv=-63$을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-175",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "자릿수 홀짝 조건 순열",
    "tags": [
      "순열",
      "자릿수 조건"
    ],
    "content": "$6$개의 숫자 $1, 2, 3, 4, 5, 6$에서 서로 다른 $4$개의 숫자를 택하여 만든 네 자리의 자연수 중에서, 천의 자리와 일의 자리 숫자의 합이 홀수인 자연수의 개수는? [4.2점]",
    "choices": [
      "$144$",
      "$168$",
      "$180$",
      "$192$",
      "$216$"
    ],
    "answer": "⑤",
    "solution": "천의 자리와 일의 자리 숫자의 합이 홀수이려면 두 숫자는 (홀수, 짝수) 또는 (짝수, 홀수)이어야 한다.\n홀수 $\\{1, 3, 5\\}$ $3$개와 짝수 $\\{2, 4, 6\\}$ $3$개에서 각각 $1$개씩 뽑아 천의 자리와 일의 자리에 배열하는 경우의 수는 $3\\times 3\\times 2=18$가지이다.\n남은 $4$개의 숫자에서 $2$개를 택하여 백의 자리와 십의 자리에 배열하는 경우의 수는 ${}_4\\mathrm{P}_2=4\\times 3=12$가지이다.\n따라서 구하는 자연수의 개수는 $18\\times 12=216$이다.",
    "questionPlan": {
      "reason": "양 끝 자릿수 합 홀수 조건 순열 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "홀짝 분리 배치 후 나머지 순열 곱셈",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 두 자리의 합이 홀수인 조건을 홀수·짝수 1개씩의 배치로 해석해 곱의 법칙으로 세는 문항이다.",
    "primaryMethod": "천의 자리와 일의 자리에 홀수 1개, 짝수 1개를 3×3×2가지로 배치하고 가운데 두 자리에 4P2=12를 곱한다.",
    "decisiveStep": "합이 홀수인 두 수를 (홀수, 짝수) 또는 (짝수, 홀수)로 파악해 $18\\times 12$로 계산하는 단계",
    "crossConceptKeys": [
      "CC_NUMBER_PARITY"
    ],
    "conditionKeys": [
      "COND_ODD_NUMBER",
      "COND_DISTINCT"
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
    "points": 4.4,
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
      "행렬의 거듭제곱",
      "주기성"
    ],
    "content": "이차 정사각행렬 $A$에 대하여 $A^2+A+E=O$가 성립한다. 두 행렬 $X=A+A^2+A^3+\\cdots+A^{25}$, $Y=A^3+A^6+A^9+\\cdots+A^{24}$이라 할 때, $X+Y=pA+qE$이다. 두 실수 $p, q$에 대하여 $p+q$의 값은? (단, $E$는 단위행렬, $O$는 영행렬이고, 모든 실수 $k$에 대하여 $A\\ne kE$이다.) [4.4점]",
    "choices": [
      "$7$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$A^2+A+E=O$의 양변에 $A-E$를 곱하면 $A^3-E=O$, 즉 $A^3=E$이다.\n따라서 연속한 세 항의 합 $A+A^2+A^3=A+A^2+E=O$이다.\n$X$는 $25$개 항의 합이고 $25=3\\times 8+1$이므로 $X=A^{25}=(A^3)^8 A=A$이다.\n$Y$는 $A^3, A^6, \\dots, A^{24}$의 $8$개 항의 합이고 각 항이 $E$이므로 $Y=8E$이다.\n그러므로 $X+Y=A+8E$이고, $A\\ne kE$이므로 $p=1, q=8$이 유일하게 정해져 $p+q=9$이다.",
    "questionPlan": {
      "reason": "A^2+A+E=O 행렬 거듭제곱 합 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A^3=E 주기성으로 X, Y 축약",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "A^2+A+E=O에서 A^3=E를 유도해 연속 3항 소거로 X=A를 얻고 3배수 차수 합 Y=8E를 결합하는 심화 문항이다.",
    "primaryMethod": "A^3=E와 A+A^2+A^3=O를 이용해 X=A, Y=8E로 간단히 하고 p=1, q=8을 얻는다.",
    "decisiveStep": "$A^3=E$로부터 $X$의 앞 $24$항이 소거되어 $X=A$가 되고 $Y$의 $8$항이 모두 $E$가 됨을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "절댓값 부등식과 이차부등식",
    "tags": [
      "절댓값 부등식",
      "이차부등식",
      "근과 계수의 관계"
    ],
    "content": "이차항의 계수가 $1$인 이차식 $f(x)$에 대하여 부등식 $|x-k|+|x-3k|\\le 10$의 해가 부등식 $f(x)\\le 0$의 해와 일치한다. 방정식 $f(x)=0$의 두 근의 곱이 $-21$일 때, 양수 $k$의 값은? [4.5점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$k>0$이므로 $k<3k$이다. 수직선 위에서 두 점 $k$와 $3k$로부터의 거리의 합이 $10$ 이하인 영역이 존재하려면 두 점 사이의 거리 $2k\\le 10$, 즉 $k\\le 5$이어야 한다.\n두 점의 중점은 $2k$이고 구간 $[k, 3k]$ 바깥으로 양쪽 끝점까지 거리 $d$를 더 가면 $2k+2d=10 \\implies d=5-k$이므로 해는 $k-(5-k)\\le x\\le 3k+(5-k)$, 즉 $2k-5\\le x\\le 2k+5$이다.\n이것이 $f(x)\\le 0$의 해와 일치하므로 방정식 $f(x)=0$의 두 근은 $2k-5$와 $2k+5$이다.\n두 근의 곱이 $-21$이므로 $(2k-5)(2k+5)=4k^2-25=-21 \\implies 4k^2=4$이다.\n$k>0$이므로 $k=1$이다. (이때 $1\\le 5$를 만족한다.)",
    "questionPlan": {
      "reason": "절댓값 두 합 부등식과 이차부등식 해 일치 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭 구간 경계 표현 후 근의 곱 방정식",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "|x-k|+|x-3k|<=10의 해가 2k를 중심으로 하는 대칭 구간 [2k-5, 2k+5]임을 이용해 두 근의 곱에서 k를 구하는 문항이다.",
    "primaryMethod": "부등식의 해가 2k-5 <= x <= 2k+5임을 구하고 두 근의 곱 (2k-5)(2k+5)=-21을 풀어 양수 k=1을 구한다.",
    "decisiveStep": "해의 양 끝점이 $2k-5$와 $2k+5$임을 구하여 $4k^2-25=-21$을 세우는 단계",
    "crossConceptKeys": [
      "CC_DISTANCE_ON_LINE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 교점 및 도형의 넓이",
    "tags": [
      "이차함수",
      "사다리꼴의 넓이",
      "대칭성"
    ],
    "content": "이차함수 $f(x)=x^2-4x$의 그래프와 직선 $y=mx+n$이 만나는 두 점을 $A, B$라 하자. (단, 점 $A$의 $x$좌표는 점 $B$의 $x$좌표보다 작다.) 점 $A$를 지나고 $x$축에 평행한 직선이 $y=f(x)$의 그래프와 만나는 점 중 $A$가 아닌 점을 $C$, 점 $B$를 지나고 $x$축에 평행한 직선이 $y=f(x)$의 그래프와 만나는 점 중 $B$가 아닌 점을 $D$라 하자. 점 $A$의 $x$좌표가 $0$이고 사각형 $ACBD$의 넓이가 $72$일 때, $m+n$의 값은? (단, $m>0$) [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$f(x)=x^2-4x=(x-2)^2-4$의 대칭축은 $x=2$이다.\n점 $A$의 $x$좌표가 $0$이므로 $A(0, 0)$이고, $x=2$에 대하여 대칭인 점 $C$는 $C(4, 0)$이므로 $\\overline{AC}=4$이다.\n점 $B$의 $x$좌표를 $t$ ($t>0$)라 하면 $m>0$이므로 $f(t)>f(0)=0$, 즉 $t^2-4t>0$에서 $t>4$이다.\n점 $D$의 $x$좌표는 $4-t$이므로 $\\overline{BD}=t-(4-t)=2t-4$이고, 사다리꼴 $ACBD$의 높이는 $f(t)-f(0)=t^2-4t$이다.\n사다리꼴 $ACBD$의 넓이가 $72$이므로\n$\\dfrac{1}{2}(4+2t-4)(t^2-4t)=t^2(t-4)=72 \\implies t^3-4t^2-72=0$\n$(t-6)(t^2+2t+12)=0$이고 $t^2+2t+12=(t+1)^2+11>0$이므로 $t=6$이다.\n따라서 $B(6, 12)$이고, 두 점 $A(0, 0)$, $B(6, 12)$를 지나는 직선은 $y=2x$이므로 $m=2, n=0$이고 $m+n=2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "25_강남여고_1학기_기말_고1_유사3_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "포물선 대칭성으로 밑변·윗변·높이 표현 후 삼차방정식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 대칭성을 이용해 사다리꼴 ACBD의 넓이를 점 B의 x좌표 t의 삼차식으로 세우고 t=6을 구해 직선을 결정하는 심화 문항이다.",
    "primaryMethod": "A(0,0), C(4,0)에서 AC=4, B(t,t^2-4t), D(4-t,t^2-4t)에서 BD=2t-4를 구해 넓이 t^2(t-4)=72를 풀어 t=6을 구한다.",
    "decisiveStep": "사다리꼴 넓이 식 $t^2(t-4)=72$를 세우고 $(t-6)(t^2+2t+12)=0$으로 $t=6$을 찾는 단계",
    "crossConceptKeys": [
      "CC_GEOMETRY_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "image": "assets/images/25_강남여고_1학기_기말_고1_유사3/q18-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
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
    "category": "절댓값과 이차부등식의 연립",
    "tags": [
      "연립부등식",
      "정수해 개수"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}|x-2|\\le 6\\\\ x^2-3ax+2a^2<0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $3$개가 되도록 하는 모든 정수 $a$의 값의 합은? [4.8점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "①",
    "solution": "첫째 부등식 $|x-2|\\le 6$의 해는 $-4\\le x\\le 8$이다.\n둘째 부등식은 $(x-a)(x-2a)<0$이다.\n(i) $a=0$이면 $x^2<0$이므로 해가 없다.\n(ii) $a<0$이면 둘째 부등식의 해는 $2a<x<a$이다. $-4\\le x\\le 8$과의 공통부분은 $\\max(-4, 2a)<x<a$ (단, $a=-4$일 때는 공집합) 또는 $-4\\le x<a$이므로 포함될 수 있는 정수는 기껏해야 $-4$ ($1$개)뿐이다.\n(iii) $a>0$이면 둘째 부등식의 해는 $a<x<2a$이다.\n- $a=1$: $1<x<2$ (정수 $0$개)\n- $a=2$: $2<x<4$ (정수 $3$, $1$개)\n- $a=3$: $3<x<6$ (정수 $4, 5$, $2$개)\n- $a=4$: $4<x<8$ (정수 $5, 6, 7$, $3$개)\n- $a=5$: $5<x\\le 8$ (정수 $6, 7, 8$, $3$개)\n- $a\\ge 6$: $6<x\\le 8$ 이하이므로 정수 $2$개 이하이다.\n따라서 조건을 만족시키는 정수 $a$는 $4, 5$이므로 합은 $4+5=9$이다.",
    "questionPlan": {
      "reason": "절댓값 부등식과 매개변수 이차부등식 연립 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a 부호 분류 후 정수 a 대입 검증",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(x-a)(x-2a)<0을 a의 부호에 따라 나누고 [-4, 8]과의 교집합에 정수가 3개 들어가는 정수 a를 모두 구하는 문항이다.",
    "primaryMethod": "첫째 부등식 -4<=x<=8과 둘째 부등식 (x-a)(x-2a)<0의 교집합에서 정수 3개가 되는 a=4, 5를 찾는다.",
    "decisiveStep": "$a=4$일 때 $5,6,7$, $a=5$일 때 $6,7,8$로 모두 정수 $3$개가 됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-285",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수와 직선 사이 거리의 최댓값",
    "tags": [
      "이차함수",
      "최댓값",
      "선분의 길이"
    ],
    "content": "이차함수 $f(x)=-x^2+6x$의 그래프와 직선 $y=x$가 만나는 두 점 중 원점이 아닌 점을 $A$라 하고, 점 $A$의 $x$좌표를 $a$라 하자. $0<t<a$인 실수 $t$에 대하여 직선 $x=t$가 이차함수 $y=f(x)$의 그래프와 만나는 점을 $P$, 직선 $y=x$와 만나는 점을 $Q$라 할 때, 선분 $PQ$의 길이의 최댓값은? [4.8점]",
    "choices": [
      "$5$",
      "$\\dfrac{21}{4}$",
      "$\\dfrac{11}{2}$",
      "$6$",
      "$\\dfrac{25}{4}$"
    ],
    "answer": "⑤",
    "solution": "$-x^2+6x=x$에서 $x^2-5x=x(x-5)=0$이므로 원점이 아닌 교점 $A$의 $x$좌표는 $a=5$이다.\n$0<t<5$일 때 곡선 $y=f(x)$가 직선 $y=x$보다 위쪽에 있으므로 선분 $PQ$의 길이는\n$\\overline{PQ}=f(t)-t=(-t^2+6t)-t=-t^2+5t=-\\left(t-\\dfrac{5}{2}\\right)^2+\\dfrac{25}{4}$\n따라서 $t=\\dfrac{5}{2}$일 때 선분 $PQ$의 길이의 최댓값은 $\\dfrac{25}{4}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "25_강남여고_1학기_기말_고1_유사3_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "선분 길이 이차식 표현 후 꼭짓점 최댓값",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 교점을 구하고 그 사이 구간 0<t<5에서 수직 선분 PQ 길이를 t의 이차함수로 나타내어 최댓값을 구하는 문항이다.",
    "primaryMethod": "-x^2+6x=x에서 a=5를 구한 뒤 PQ=-t^2+5t를 완전제곱식으로 변형해 최댓값 25/4를 구한다.",
    "decisiveStep": "$\\overline{PQ}=(-t^2+6t)-t=-\\left(t-\\dfrac{5}{2}\\right)^2+\\dfrac{25}{4}$로 변형하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_강남여고_1학기_기말_고1_유사3/q20-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-171",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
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
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "인수정리와 삼차방정식",
    "tags": [
      "인수정리",
      "삼차방정식",
      "근과 계수의 관계"
    ],
    "content": "<strong>단답형 1. [5점]</strong><br>최고차항의 계수가 $1$인 삼차다항식 $P(x)$가 $P(1)=3$, $P(2)=6$, $P(3)=9$를 만족시킬 때, 방정식 $P(x)=0$의 세 근의 곱을 구하시오.",
    "choices": [],
    "answer": "$6$",
    "solution": "$P(x)-3x$는 최고차항의 계수가 $1$인 삼차다항식이고, $x=1, 2, 3$일 때 값이 모두 $0$이므로 인수정리에 의하여\n$P(x)-3x=(x-1)(x-2)(x-3)$이다.\n따라서 $P(x)=(x-1)(x-2)(x-3)+3x=x^3-6x^2+14x-6$이다.\n삼차방정식 $P(x)=0$의 세 근의 곱은 $-\\dfrac{-6}{1}=6$이다.",
    "questionPlan": {
      "reason": "나머지 패턴 인수정리 및 세 근의 곱 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(x)-3x 인수정리 적용",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "P(1)=3, P(2)=6, P(3)=9에서 P(x)-3x=0의 세 근을 찾아 다항식을 결정하고 세 근의 곱을 구하는 단답형 문항이다.",
    "primaryMethod": "P(x)-3x=(x-1)(x-2)(x-3)을 세워 상수항 -6을 구하고 세 근의 곱 6을 얻는다.",
    "decisiveStep": "$P(x)-3x=(x-1)(x-2)(x-3)$으로 삼차다항식을 바로 작성하는 단계",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-144",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "연립이차부등식의 정수해",
    "tags": [
      "연립이차부등식",
      "정수해"
    ],
    "content": "<strong>단답형 2. [5점]</strong><br>연립부등식 $\\begin{cases}x^2-(k-3)x-3k<0\\\\ x^2-2x-8\\ge 0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $2$개가 되도록 하는 모든 정수 $k$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$-1$",
    "solution": "둘째 부등식은 $(x-4)(x+2)\\ge 0$이므로 $x\\le -2$ 또는 $x\\ge 4$이다.\n첫째 부등식은 $(x+3)(x-k)<0$이다.\n(i) $k>-3$일 때, 해는 $-3<x<k$이다. $x\\le -2$ 또는 $x\\ge 4$와의 공통부분에 들어가는 정수는 $-2, 4, 5, \\dots$ 순이므로 정수가 $2$개($-2, 4$)이려면 $4<k\\le 5$이어야 한다. 따라서 정수 $k=5$이다.\n(ii) $k=-3$일 때, $(x+3)^2<0$이므로 해가 없다.\n(iii) $k<-3$일 때, 해는 $k<x<-3$이고 이는 모두 $x\\le -2$에 포함된다. 정수가 $2$개($-4, -5$)이려면 $-6\\le k<-5$이어야 한다. 따라서 정수 $k=-6$이다.\n그러므로 모든 정수 $k$의 값의 합은 $5+(-6)=-1$이다.",
    "questionPlan": {
      "reason": "연립이차부등식 정수해 2개 조건 단답형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "k>-3, k<-3 분리 후 경계 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 k의 부호와 -3 기준 위치에 따라 교집합의 정수해가 2개인 정수 k를 양쪽 방향에서 모두 찾는 문항이다.",
    "primaryMethod": "x<=-2 또는 x>=4와 (x+3)(x-k)<0의 교집합에서 k>-3일 때 k=5, k<-3일 때 k=-6을 구해 합한다.",
    "decisiveStep": "$k>-3$일 때 $(-2, 4)$로 $k=5$, $k<-3$일 때 $(-5, -4)$로 $k=-6$이 됨을 모두 빠짐없이 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-285",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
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
    "category": "특정 원소 포함 조합",
    "tags": [
      "조합",
      "곱의 법칙"
    ],
    "content": "<strong>단답형 3. [5점]</strong><br>어느 분식집에서 김밥 $4$종류, 라면 $3$종류, 떡볶이 $3$종류를 판매한다. 이 $10$종류의 메뉴 중에서 김밥 $2$종류, 라면 $1$종류, 떡볶이 $1$종류를 선택하여 세트 메뉴를 구성하는 방법의 수를 $p$라 하자. 또, 이 $10$종류의 메뉴 중에서 특정한 김밥 $1$종류를 반드시 포함하여 김밥 $2$종류, 라면 $2$종류, 떡볶이 $2$종류를 선택하는 방법의 수를 $q$라 할 때, $p+q$의 값을 구하시오. (단, 같은 종류의 메뉴는 중복해서 선택하지 않는다.)",
    "choices": [],
    "answer": "$81$",
    "solution": "$p={}_4\\mathrm{C}_2\\times {}_3\\mathrm{C}_1\\times {}_3\\mathrm{C}_1=6\\times 3\\times 3=54$이다.\n특정한 김밥 $1$종류를 이미 포함하므로 나머지 김밥 $3$종류 중에서 $1$종류를 선택하고, 라면 $3$종류 중 $2$종류, 떡볶이 $3$종류 중 $2$종류를 선택하면 되므로\n$q={}_3\\mathrm{C}_1\\times {}_3\\mathrm{C}_2\\times {}_3\\mathrm{C}_2=3\\times 3\\times 3=27$이다.\n따라서 $p+q=54+27=81$이다.",
    "questionPlan": {
      "reason": "조합 및 특정 원소 포함 조합 계산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조합의 곱 두 번 계산 후 합산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 세트 조합 수 p와 특정 메뉴 1종류를 고정하고 나머지를 고르는 조합 수 q를 구해 더하는 단답형 문항이다.",
    "primaryMethod": "p=4C2×3C1×3C1=54와 특정 김밥 1개 고정 후 q=3C1×3C2×3C2=27을 더해 81을 구한다.",
    "decisiveStep": "특정한 김밥 $1$종류를 미리 제외해 나머지 $3$종류에서 $1$종류만 뽑는 ${}_3\\mathrm{C}_1$을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INCLUSION"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-192",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 거듭제곱과 벡터 변환",
    "tags": [
      "행렬의 거듭제곱",
      "단위행렬"
    ],
    "content": "<strong>단답형 4. [5점]</strong><br>이차 정사각행렬 $A$가 $A^2+A+E=O$를 만족시킨다. $A\\begin{pmatrix}3\\\\ -1\\end{pmatrix}=\\begin{pmatrix}-2\\\\ 5\\end{pmatrix}$일 때, $A^{10}\\begin{pmatrix}3\\\\ -1\\end{pmatrix}+A^{11}\\begin{pmatrix}3\\\\ -1\\end{pmatrix}$을 구하시오. (단, $E$는 단위행렬, $O$는 영행렬이다.)",
    "choices": [],
    "answer": "$\\begin{pmatrix}-3\\\\ 1\\end{pmatrix}$",
    "solution": "$A^2+A+E=O$의 양변에 $A-E$를 곱하면 $A^3-E=O$, 즉 $A^3=E$이다.\n따라서 $A^{10}=(A^3)^3 A=A$, $A^{11}=(A^3)^3 A^2=A^2$이므로\n$A^{10}+A^{11}=A+A^2=-E$이다.\n그러므로 $A^{10}\\begin{pmatrix}3\\\\ -1\\end{pmatrix}+A^{11}\\begin{pmatrix}3\\\\ -1\\end{pmatrix}=-E\\begin{pmatrix}3\\\\ -1\\end{pmatrix}=\\begin{pmatrix}-3\\\\ 1\\end{pmatrix}$이다.",
    "questionPlan": {
      "reason": "행렬 거듭제곱 차수 축약 및 관계식 소거 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A^3=E로 차수 축약 후 A^2+A=-E 대입",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "A^3=E를 이용해 고차 행렬의 합 A^10+A^11을 A+A^2=-E로 단축해 불필요한 계산 없이 답을 구하는 심화 문항이다.",
    "primaryMethod": "A^3=E로 A^10+A^11=A+A^2=-E임을 이끌어 (-3, 1)^T를 바로 구한다.",
    "decisiveStep": "$A^{10}+A^{11}=A+A^2=-E$로 식 자체를 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  }
];
