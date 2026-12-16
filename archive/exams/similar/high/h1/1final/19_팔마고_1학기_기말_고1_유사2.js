window.examTitle = "19_팔마고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2019 팔마고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "19_팔마고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/19_팔마고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    2,
    5,
    3,
    4,
    1,
    4,
    1,
    5,
    5,
    4,
    2,
    3,
    2,
    1,
    3,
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "연립일차부등식",
      "정수해",
      "최댓값"
    ],
    "content": "연립부등식 $\\begin{cases}2x-1\\ge x+2\\\\3x-7<x+7\\end{cases}$을 만족시키는 정수 $x$의 개수를 $a$, 최댓값을 $b$라 할 때, $a+b$의 값은? [3.8점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식 $2x-1\\ge x+2$에서 $x\\ge 3$이다.\n두 번째 부등식 $3x-7<x+7$에서 $2x<14$이므로 $x<7$이다.\n따라서 연립부등식의 해는 $3\\le x<7$이고, 이를 만족시키는 정수 $x$는 $3, 4, 5, 6$이다.\n정수의 개수는 $a=4$, 최댓값은 $b=6$이므로 $a+b=4+6=10$이다.",
    "questionPlan": {
      "reason": "연립일차부등식의 해에서 정수해의 개수와 최댓값의 합을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 일차부등식의 공통범위에서 정수를 세어 합을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 정수 합에서 정수해의 개수 $a$와 최댓값 $b$를 함께 구하는 구조로 변형했다.",
    "primaryMethod": "각 일차부등식을 풀어 공통범위 $3\\le x<7$을 구한다.",
    "decisiveStep": "정수 $3,4,5,6$에서 개수 $a=4$와 최댓값 $b=6$의 합 $10$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "이차부등식",
      "계수 비교",
      "부호 판정"
    ],
    "content": "$x$에 대한 이차부등식 $ax^2+bx-6>0$의 해가 $1<x<3$일 때, 두 상수 $a, b$에 대하여 $a+b$의 값은? [3.9점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "이차부등식 $ax^2+bx-6>0$의 해가 $1<x<3$이므로 최고차항의 계수 $a$는 음수($a<0$)이고, 부등식은 $a(x-1)(x-3)>0$과 같다.\n우변을 전개하면\n$$ax^2-4ax+3a>0$$\n상수항을 비교하면 $3a=-6$이므로 $a=-2$이고, 일차항의 계수를 비교하면 $b=-4a=8$이다.\n따라서 $a+b=-2+8=6$이다.",
    "questionPlan": {
      "reason": "이차부등식의 해가 사이 범위일 때 최고차항 부호를 판별해 계수의 합을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "해의 형태로 이차식을 세운 뒤 계수 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향을 $>$로 두어 $a<0$을 스스로 판별하고 두 계수의 합을 구하도록 발전시켰다.",
    "primaryMethod": "해가 $1<x<3$이므로 $a<0$이고 $a(x-1)(x-3)>0$임을 세운다.",
    "decisiveStep": "상수항 비교 $3a=-6$에서 $a=-2, b=8$을 구해 $a+b=6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식",
    "tags": [
      "삼차방정식",
      "허근",
      "실근",
      "인수분해"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3-2x^2+kx-2k=0$이 허근 $2i$와 실근 $t$를 가질 때, $k+t$의 값은? (단, $k$는 실수이고, $i=\\sqrt{-1}$이다.) [4.0점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "삼차방정식 $x^3-2x^2+kx-2k=0$의 좌변을 인수분해하면\n$$x^2(x-2)+k(x-2)=0 \\implies (x-2)(x^2+k)=0$$\n따라서 실근은 $t=2$이고, 허근 $2i$는 이차방정식 $x^2+k=0$의 근이므로\n$$(2i)^2+k=0 \\implies -4+k=0 \\implies k=4$$\n그러므로 $k+t=4+2=6$이다.",
    "questionPlan": {
      "reason": "삼차방정식의 인수분해로 실근과 허근 조건을 구하는 순수 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통인수 $(x-2)$로 인수분해 후 허근 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근을 $2i$로, 실근을 $2$로 바꾸어 계수 $k$와 실근 $t$를 각각 구하게 했다.",
    "primaryMethod": "좌변을 $(x-2)(x^2+k)=0$으로 인수분해해 실근 $t=2$를 구한다.",
    "decisiveStep": "$x=2i$를 $x^2+k=0$에 대입해 $k=4$를 구하고 $k+t=6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수와 이차방정식",
    "tags": [
      "삼차방정식의 허근",
      "오메가",
      "켤레복소수"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $(1-\\omega+\\omega^2)(1-\\bar{\\omega}+\\bar{\\omega}^2)$의 값은? (단, $\\bar{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.1점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "삼차방정식 $x^3-1=(x-1)(x^2+x+1)=0$의 한 허근이 $\\omega$이므로 $\\omega^2+\\omega+1=0$이고 $\\bar{\\omega}$도 $x^2+x+1=0$의 근이다.\n따라서 $\\omega\\bar{\\omega}=1$이고, $1+\\omega^2=-\\omega$, $1+\\bar{\\omega}^2=-\\bar{\\omega}$이므로\n$$(1-\\omega+\\omega^2)(1-\\bar{\\omega}+\\bar{\\omega}^2)=(-2\\omega)(-2\\bar{\\omega})=4\\omega\\bar{\\omega}=4\\cdot 1=4$$",
    "questionPlan": {
      "reason": "$x^3=1$의 허근 $\\omega$와 켤레복소수 성질을 이용해 식의 값을 구하는 순수 복소수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 축소와 근과 계수의 관계 $\\omega\\bar{\\omega}=1$ 적용으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 $x^3=1$로 바꾸고 이차식 차수 축소 후 켤레근의 곱 $\\omega\\bar{\\omega}=1$을 활용하게 했다.",
    "primaryMethod": "$\\omega^2+\\omega+1=0$을 이용해 $1-\\omega+\\omega^2=-2\\omega$로 줄인다.",
    "decisiveStep": "$(-2\\omega)(-2\\bar{\\omega})=4\\omega\\bar{\\omega}$에 $\\omega\\bar{\\omega}=1$을 대입해 $4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식",
    "tags": [
      "연립이차방정식",
      "인수분해",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases}x^2+xy-2y^2=0\\\\x^2+2y^2=12\\end{cases}$의 해를 $x=\\alpha$, $y=\\beta$라 할 때, $\\alpha+\\beta$의 최댓값은? [4.2점]",
    "choices": [
      "$\\sqrt{2}$",
      "$2\\sqrt{2}$",
      "$4$",
      "$4\\sqrt{2}$",
      "$6$"
    ],
    "answer": "③",
    "solution": "첫 번째 방정식 $x^2+xy-2y^2=0$을 인수분해하면 $(x+2y)(x-y)=0$이므로 $x=y$ 또는 $x=-2y$이다.\n① $x=y$일 때: 두 번째 방정식에 대입하면 $3y^2=12 \\implies y=\\pm 2$이므로 $(x,y)=(2,2)$ 또는 $(-2,-2)$이다. 이때 $\\alpha+\\beta=4$ 또는 $-4$이다.\n② $x=-2y$일 때: 두 번째 방정식에 대입하면 $4y^2+2y^2=12 \\implies y^2=2 \\implies y=\\pm\\sqrt{2}$이므로 $(x,y)=(-2\\sqrt{2},\\sqrt{2})$ 또는 $(2\\sqrt{2},-\\sqrt{2})$이다. 이때 $\\alpha+\\beta=-\\sqrt{2}$ 또는 $\\sqrt{2}$이다.\n따라서 $\\alpha+\\beta$의 최댓값은 $4$이다.",
    "questionPlan": {
      "reason": "이차식 인수분해형 연립이차방정식의 해 중 합의 최댓값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 일차식으로 분해한 뒤 각각 대입해 네 쌍의 해를 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 부호와 두 번째 식을 변경해 유리수 해와 무리수 해가 섞여 나오도록 구성했다.",
    "primaryMethod": "첫째 식을 $(x+2y)(x-y)=0$으로 인수분해해 $x=y$와 $x=-2y$로 나눈다.",
    "decisiveStep": "각 경우의 해를 구해 $\\alpha+\\beta$ 값 중 최댓값 $4$를 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식",
    "tags": [
      "연립이차방정식",
      "중근",
      "판별식"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=4\\\\x^2+xy-y^2=a\\end{cases}$가 오직 한 쌍의 해를 갖도록 하는 실수 $a$의 값은? [4.2점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "첫 번째 방정식에서 $y=4-x$를 두 번째 방정식에 대입하면\n$$x^2+x(4-x)-(4-x)^2=a$$\n$$x^2+4x-x^2-(16-8x+x^2)=a \\implies x^2-12x+16+a=0$$\n연립방정식이 오직 한 쌍의 해를 가지려면 이 이차방정식이 중근을 가져야 하므로 판별식 $D$에 대하여\n$$\\dfrac{D}{4}=(-6)^2-(16+a)=0 \\implies 20-a=0 \\implies a=20$$",
    "questionPlan": {
      "reason": "일차식과 이차식의 연립방정식이 오직 한 쌍의 해를 가질 조건을 판별식으로 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일변수 소거 후 이차방정식의 판별식 $D=0$ 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합 조건 $x+y=4$로 전환해 대입 후 이차방정식의 중근 조건 $a=20$을 도출하게 했다.",
    "primaryMethod": "$y=4-x$를 이차식에 대입해 $x^2-12x+16+a=0$으로 정리한다.",
    "decisiveStep": "판별식 $D/4=36-(16+a)=0$에서 $a=20$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "연립일차부등식",
      "해의 존재 조건"
    ],
    "content": "연립부등식 $4x-5\\le 2x+1\\le 3x+a$가 해를 갖도록 하는 실수 $a$의 최솟값은? [4.2점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "주어진 부등식을 연립부등식 $\\begin{cases}4x-5\\le 2x+1\\\\2x+1\\le 3x+a\\end{cases}$로 나누어 풀면\n첫 번째 부등식에서 $2x\\le 6 \\implies x\\le 3$이고,\n두 번째 부등식에서 $-x\\le a-1 \\implies x\\ge 1-a$이다.\n연립부등식이 해를 가지려면 $1-a\\le 3$이어야 하므로 $a\\ge -2$이다.\n따라서 실수 $a$의 최솟값은 $-2$이다.",
    "questionPlan": {
      "reason": "$A\\le B\\le C$ 꼴 연립일차부등식이 해를 가질 매개변수 최솟값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 부등식의 끝점 대소 비교 $1-a\\le 3$으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양쪽 일차식의 계수를 모두 $1$이 아닌 수로 바꾸어 경계 부등식 $1-a\\le 3$을 세우게 했다.",
    "primaryMethod": "$4x-5\\le 2x+1$과 $2x+1\\le 3x+a$에서 각각 $x\\le 3$, $x\\ge 1-a$를 구한다.",
    "decisiveStep": "공통부분이 존재할 조건 $1-a\\le 3$에서 최솟값 $-2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-045",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "절댓값 부등식",
      "해가 없을 조건",
      "정수 최댓값"
    ],
    "content": "부등식 $|x+1|+|x-4|\\le a$의 해가 존재하지 않도록 하는 정수 $a$의 최댓값은? [4.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$f(x)=|x+1|+|x-4|$라 하면\n① $x<-1$일 때: $f(x)=-2x+3>5$\n② $-1\\le x\\le 4$일 때: $f(x)=(x+1)-(x-4)=5$\n③ $x>4$일 때: $f(x)=2x-3>5$\n따라서 모든 실수 $x$에 대하여 $|x+1|+|x-4|\\ge 5$이므로, 부등식 $|x+1|+|x-4|\\le a$의 해가 존재하지 않으려면 $a<5$이어야 한다.\n그러므로 정수 $a$의 최댓값은 $4$이다.",
    "questionPlan": {
      "reason": "두 절댓값 합의 최솟값을 이용해 $\\le a$ 부등식의 해가 없을 정수 최댓값을 판정하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간별 식 정리로 최솟값 $5$를 구하고 $a<5$에서 정수 최댓값 $4$를 도출하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호가 포함된 부등식 $\\le a$로 바꾸고 해가 없을 정수 최댓값을 묻어 경계 등호 배제를 점검하게 했다.",
    "primaryMethod": "$|x+1|+|x-4|$의 최솟값이 $5$임을 구간별 식 또는 거리 개념으로 구한다.",
    "decisiveStep": "$\\le a$의 해가 없으려면 $a<5$여야 하므로 정수 $a$의 최댓값은 $4$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-050",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_CAUCHY_MINIMUM"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "두 직선의 위치 관계",
      "평행",
      "수직",
      "정점"
    ],
    "content": "두 직선 $l: ax-2y+a+4=0$, $m: (a+1)x+y-3=0$에 대한 설명으로 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $a$는 상수이다.) [4.3점]<br>&lt;보기&gt;<br>ㄱ. $a=1$일 때, 두 직선은 수직이다.<br>ㄴ. $a=-\\dfrac{2}{3}$일 때, 두 직선은 평행하다.<br>ㄷ. 직선 $l$은 $a$의 값에 관계없이 항상 점 $(-1,2)$를 지난다.<br>ㄹ. 두 직선이 일치하도록 하는 상수 $a$가 존재한다.",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. $a=1$일 때 두 직선은 $l: x-2y+5=0$, $m: 2x+y-3=0$이므로 $1\\cdot 2+(-2)\\cdot 1=0$이 성립하여 서로 수직이다. (참)\nㄴ. 두 직선이 평행하려면 $\\dfrac{a}{a+1}=\\dfrac{-2}{1}\\ne\\dfrac{a+4}{-3}$이어야 한다. $\\dfrac{a}{a+1}=-2$에서 $a=-2a-2 \\implies a=-\\dfrac{2}{3}$이고, 이때 $\\dfrac{a+4}{-3}=-\\dfrac{10}{9}\\ne -2$이므로 평행하다. (참)\nㄷ. $l$을 $a$에 대하여 정리하면 $a(x+1)+(-2y+4)=0$이므로 $x+1=0, -2y+4=0$에서 $a$의 값에 관계없이 항상 점 $(-1,2)$를 지난다. (참)\nㄹ. 두 직선이 일치하려면 $\\dfrac{a}{a+1}=\\dfrac{-2}{1}=\\dfrac{a+4}{-3}$을 동시에 만족해야 하나, $a=-\\dfrac{2}{3}$일 때 $\\dfrac{a+4}{-3}\\ne -2$이므로 일치하는 $a$는 존재하지 않는다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "두 직선의 수직·평행·일치 조건과 정점 통과 여부를 <보기>로 판별하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일반형 직선의 계수비와 항등식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선식을 새로 구성해 수직·평행·정점·일치 4가지 성질을 모두 독립적으로 검증하게 했다.",
    "primaryMethod": "수직 조건($AA'+BB'=0$), 평행/일치 계수비, 항등식 정점 조건을 차례로 판별한다.",
    "decisiveStep": "평행 조건을 만족하는 유일한 값 $a=-\\dfrac{2}{3}$에서 상수항 비가 다름을 확인해 ㄹ을 거짓으로 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-307",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PERP_COMBINED"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "평행한 두 직선 사이의 거리",
      "절댓값 방정식"
    ],
    "content": "평행한 두 직선 $3x+4y-2=0$과 $3x+4y+a=0$ 사이의 거리가 $2$일 때, 상수 $a$가 될 수 있는 모든 값의 곱은? [4.4점]",
    "choices": [
      "$-72$",
      "$-80$",
      "$-84$",
      "$-90$",
      "$-96$"
    ],
    "answer": "⑤",
    "solution": "평행한 두 직선 $3x+4y-2=0$과 $3x+4y+a=0$ 사이의 거리가 $2$이므로\n$$\\dfrac{|a-(-2)|}{\\sqrt{3^2+4^2}}=2 \\implies \\dfrac{|a+2|}{5}=2 \\implies |a+2|=10$$\n따라서 $a+2=10$ 또는 $a+2=-10$이므로 $a=8$ 또는 $a=-12$이다.\n그러므로 상수 $a$가 될 수 있는 모든 값의 곱은 $8\\cdot(-12)=-96$이다.",
    "questionPlan": {
      "reason": "평행한 두 직선 사이의 거리 공식을 이용해 미지수의 모든 값의 곱을 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행선 거리 공식과 절댓값 방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 계수를 $3, 4$로 바꾸어 정수 거리 $2$에서 두 상수해의 곱 $-96$을 구하게 했다.",
    "primaryMethod": "평행한 두 직선 사이의 거리 공식 $\\dfrac{|a+2|}{5}=2$를 세운다.",
    "decisiveStep": "$a=8$ 또는 $a=-12$를 구해 곱 $-96$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수",
    "tags": [
      "이차함수의 최대·최소",
      "도형의 넓이",
      "활용"
    ],
    "content": "폭이 $16\\text{ cm}$인 직사각형 모양의 철판의 양쪽을 같은 높이로 직각으로 접어 올려 단면이 직사각형 모양인 물받이를 만들려고 한다. 물받이의 단면의 넓이가 최대일 때, 그 최댓값은? (단, 철판의 두께는 생각하지 않는다.) [4.4점]",
    "choices": [
      "$24\\text{ cm}^2$",
      "$26\\text{ cm}^2$",
      "$28\\text{ cm}^2$",
      "$30\\text{ cm}^2$",
      "$32\\text{ cm}^2$"
    ],
    "answer": "⑤",
    "solution": "물받이의 높이를 $x\\text{ cm}$ ($0<x<8$)라 하면 밑면의 가로의 길이는 $(16-2x)\\text{ cm}$이다.\n단면의 넓이를 $S(x)\\text{ cm}^2$이라 하면\n$$S(x)=x(16-2x)=-2x^2+16x=-2(x-4)^2+32$$\n$0<x<8$에서 $x=4$일 때 최댓값은 $32$이다.\n따라서 단면의 넓이의 최댓값은 $32\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "철판의 폭과 양쪽을 같은 높이로 직각으로 접는 조건이 명시되어 있다."
    },
    "solutionPlan": {
      "reason": "높이 $x$로 단면 넓이 이차함수를 세워 최댓값을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "물받이 높이를 묻던 문항을 단면 넓이의 최댓값 자체를 구하도록 목표를 전환했다.",
    "primaryMethod": "높이를 $x$, 밑변을 $16-2x$로 두어 넓이 $S(x)=-2x^2+16x$를 세운다.",
    "decisiveStep": "완전제곱식 $-2(x-4)^2+32$에서 최댓값 $32\\text{ cm}^2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수",
    "tags": [
      "이차함수의 최대·최소",
      "판매액",
      "실생활 활용"
    ],
    "content": "어느 가게에서 한 개에 $200$원인 빵이 하루에 $300$개씩 팔린다. 가격을 $10x$원 올리면 하루 판매량이 $5x$개씩 감소한다고 할 때, 하루 판매액이 최대가 되도록 하는 빵 한 개의 가격은? [4.5점]",
    "choices": [
      "$250$원",
      "$300$원",
      "$350$원",
      "$400$원",
      "$450$원"
    ],
    "answer": "④",
    "solution": "빵 한 개의 가격을 $10x$원 올렸을 때의 가격은 $(200+10x)$원, 판매량은 $(300-5x)$개이다. ($0\\le x<60$)\n하루 판매액을 $R(x)$원이라 하면\n$$R(x)=(200+10x)(300-5x)=50(20+x)(60-x)=-50(x^2-40x-1200)=-50(x-20)^2+80000$$\n따라서 $x=20$일 때 하루 판매액이 최대가 되며, 이때 빵 한 개의 가격은 $200+10\\cdot 20=400$원이다.",
    "questionPlan": {
      "reason": "가격 인상에 따른 판매량 변화에서 하루 판매액이 최대인 가격을 구하는 순수 문장제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판매액 이차함수를 완전제곱식으로 변형해 최댓값 시점의 가격을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인상 단위를 $10x$원, 감소량을 $5x$개로 설정해 변수 단위가 다른 실생활 모델링을 다루게 했다.",
    "primaryMethod": "가격 $(200+10x)$와 판매량 $(300-5x)$의 곱으로 이차함수 $R(x)$를 세운다.",
    "decisiveStep": "$x=20$에서 최대임을 구해 가격 $200+200=400$원을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "두 점 사이의 거리",
      "이차함수의 최솟값",
      "동점"
    ],
    "content": "점 $P$는 점 $A(5,0)$에서 출발하여 매초 $2$의 속력으로 $x$축을 따라 왼쪽으로 움직이고, 점 $Q$는 점 $B(0,-1)$에서 출발하여 매초 $1$의 속력으로 $y$축을 따라 위로 움직인다. 두 점 $P, Q$가 동시에 출발할 때, 두 점 $P, Q$ 사이의 거리의 최솟값은? [4.5점]",
    "choices": [
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{3\\sqrt{5}}{5}$",
      "$\\dfrac{4\\sqrt{5}}{5}$",
      "$\\sqrt{5}$",
      "$\\dfrac{6\\sqrt{5}}{5}$"
    ],
    "answer": "②",
    "solution": "출발한 지 $t$초 ($t\\ge 0$) 후의 두 점의 좌표는 $P(5-2t, 0)$, $Q(0, -1+t)$이다.\n두 점 $P, Q$ 사이의 거리의 제곱은\n$$\\overline{PQ}^2=(5-2t)^2+(-1+t)^2=4t^2-20t+25+t^2-2t+1=5t^2-22t+26$$\n$$=5\\left(t-\\dfrac{11}{5}\\right)^2+26-\\dfrac{121}{5}=5\\left(t-\\dfrac{11}{5}\\right)^2+\\dfrac{9}{5}$$\n따라서 $t=\\dfrac{11}{5}$일 때 $\\overline{PQ}^2$의 최솟값이 $\\dfrac{9}{5}$이므로, $\\overline{PQ}$의 최솟값은 $\\sqrt{\\dfrac{9}{5}}=\\dfrac{3\\sqrt{5}}{5}$이다.",
    "questionPlan": {
      "reason": "축을 따라 등속 운동하는 두 점 사이의 거리의 최솟값을 이차함수 최솟값으로 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시각 $t$에 대한 거리 제곱의 완전제곱식 변형으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "출발점과 이동 방향(왼쪽·위쪽)을 바꾸어 부호가 반전된 좌표식에서 최소 거리를 구하게 했다.",
    "primaryMethod": "$t$초 후 좌표 $P(5-2t,0), Q(0,-1+t)$로 $\\overline{PQ}^2=5t^2-22t+26$을 세운다.",
    "decisiveStep": "완전제곱식으로 최솟값 $\\dfrac{9}{5}$를 구해 $\\overline{PQ}=\\dfrac{3\\sqrt{5}}{5}$를 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_MIN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "수직이등분선",
      "중점",
      "수직 조건"
    ],
    "content": "두 점 $A(-3,5)$, $B(5,1)$을 이은 선분 $AB$의 수직이등분선의 방정식이 $ax+by+c=0$일 때, $a+b+c$의 값은? (단, $a, b, c$는 상수이고 $b=-1$이다.) [4.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "선분 $AB$의 중점 $M$의 좌표는 $\\left(\\dfrac{-3+5}{2}, \\dfrac{5+1}{2}\\right)=(1,3)$이다.\n직선 $AB$의 기울기는 $\\dfrac{1-5}{5-(-3)}=-\\dfrac{1}{2}$이므로 수직이등분선의 기울기는 $2$이다.\n따라서 점 $(1,3)$을 지나고 기울기가 $2$인 직선의 방정식은\n$$y-3=2(x-1) \\implies 2x-y+1=0$$\n$b=-1$이므로 $a=2$, $c=1$이고, $a+b+c=2+(-1)+1=2$이다.",
    "questionPlan": {
      "reason": "두 점의 수직이등분선 방정식을 구해 계수의 합을 계산하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점과 수직 기울기를 구해 직선 일반형 계수를 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 좌표를 새로 설정해 수직이등분선 $2x-y+1=0$의 계수 합을 구하게 했다.",
    "primaryMethod": "중점 $(1,3)$과 직선 $AB$의 기울기 $-\\dfrac{1}{2}$을 구한다.",
    "decisiveStep": "수직 기울기 $2$로 직선 $2x-y+1=0$을 세워 $a+b+c=2$를 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-062",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "두 직선의 교점",
      "거리의 최댓값",
      "수직 조건"
    ],
    "content": "두 직선 $2x+y-1=0$, $x-y-5=0$의 교점을 지나는 직선 중에서 점 $(0,1)$에서의 거리가 최대인 직선의 방정식은? [5.1점]",
    "choices": [
      "$x-2y-4=0$",
      "$x-2y-8=0$",
      "$2x+y-1=0$",
      "$2x+y+1=0$",
      "$x+2y+4=0$"
    ],
    "answer": "②",
    "solution": "두 직선 $2x+y-1=0$과 $x-y-5=0$을 연립하여 풀면 $3x-6=0$에서 $x=2, y=-3$이므로 교점은 $P(2,-3)$이다.\n점 $P(2,-3)$을 지나는 직선 중에서 점 $Q(0,1)$에서의 거리가 최대인 직선은 선분 $PQ$에 수직이고 점 $P$를 지나는 직선이다.\n직선 $PQ$의 기울기는 $\\dfrac{-3-1}{2-0}=-2$이므로 구하는 직선의 기울기는 $\\dfrac{1}{2}$이다.\n따라서 점 $P(2,-3)$을 지나고 기울기가 $\\dfrac{1}{2}$인 직선의 방정식은\n$$y+3=\\dfrac{1}{2}(x-2) \\implies x-2y-8=0$$",
    "questionPlan": {
      "reason": "정점 $P$를 지나는 직선 중 정점 $Q$로부터 거리가 최대인 직선의 방정식을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점 $P$를 구한 뒤 직선 $PQ$에 수직인 직선식을 세우는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수평선 특수해를 일반 기울기 $\\dfrac{1}{2}$ 직선으로 바꾸어 수직 조건과 직선식 정리를 온전히 수행하게 했다.",
    "primaryMethod": "두 직선의 교점 $P(2,-3)$을 연립방정식으로 구한다.",
    "decisiveStep": "점 $Q(0,1)$과의 선분 $PQ$ 기울기 $-2$에 수직인 기울기 $\\dfrac{1}{2}$로 직선 $x-2y-8=0$을 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "내각의 이등분선",
      "내분점",
      "두 점 사이의 거리"
    ],
    "content": "세 점 $A(3,2)$, $B(-1,5)$, $C(-9,-3)$에 대하여 $\\angle BAC$의 이등분선과 선분 $BC$의 교점을 $D(p,q)$라 할 때, $p+q$의 값은? [5.1점]",
    "choices": [
      "$-\\dfrac{4}{9}$",
      "$-\\dfrac{2}{9}$",
      "$\\dfrac{2}{9}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{8}{9}$"
    ],
    "answer": "①",
    "solution": "두 변의 길이를 각각 구하면\n$$\\overline{AB}=\\sqrt{(3-(-1))^2+(2-5)^2}=\\sqrt{16+9}=5$$\n$$\\overline{AC}=\\sqrt{(3-(-9))^2+(2-(-3))^2}=\\sqrt{144+25}=13$$\n삼각형의 내각의 이등분선의 성질에 의하여 $\\overline{BD}:\\overline{DC}=\\overline{AB}:\\overline{AC}=5:13$이다.\n따라서 점 $D(p,q)$는 선분 $BC$를 $5:13$으로 내분하는 점이므로\n$$p=\\dfrac{5\\cdot(-9)+13\\cdot(-1)}{5+13}=\\dfrac{-58}{18}=-\\dfrac{29}{9}, \\quad q=\\dfrac{5\\cdot(-3)+13\\cdot 5}{5+13}=\\dfrac{50}{18}=\\dfrac{25}{9}$$\n그러므로 $p+q=-\\dfrac{29}{9}+\\dfrac{25}{9}=-\\dfrac{4}{9}$이다.",
    "questionPlan": {
      "reason": "세 꼭짓점 좌표에서 각의 이등분선 정리와 내분점 공식으로 교점의 두 좌표 합을 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 변 길이 비 $5:13$ 계산 후 내분점 좌표 합으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 교점 대신 5:12:13 피타고라스 수 조합을 활용해 $p+q$ 두 좌표를 모두 구하도록 심화했다.",
    "primaryMethod": "$\\overline{AB}=5$, $\\overline{AC}=13$을 구해 $\\overline{BD}:\\overline{DC}=5:13$임을 파악한다.",
    "decisiveStep": "선분 $BC$의 $5:13$ 내분점 $D\\left(-\\dfrac{29}{9},\\dfrac{25}{9}\\right)$에서 $p+q=-\\dfrac{4}{9}$를 구한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_BETWEEN_POINTS",
      "CC_SECTION_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "복소수와 이차방정식",
    "tags": [
      "이차방정식의 실근",
      "판별식",
      "절댓값"
    ],
    "content": "$x$에 대한 두 이차방정식 $x^2+(a-6)x+a^2=0$, $x^2+2ax+|a|+6=0$이 모두 실근을 갖도록 하는 모든 정수 $a$의 값의 합은? [5.2점]",
    "choices": [
      "$-12$",
      "$-15$",
      "$-18$",
      "$-21$",
      "$-24$"
    ],
    "answer": "③",
    "solution": "첫 번째 이차방정식 $x^2+(a-6)x+a^2=0$이 실근을 가져야 하므로 판별식 $D_1$에 대하여\n$$D_1=(a-6)^2-4a^2=-3a^2-12a+36\\ge 0$$\n$$a^2+4a-12\\le 0 \\implies (a+6)(a-2)\\le 0 \\implies -6\\le a\\le 2$$\n두 번째 이차방정식 $x^2+2ax+|a|+6=0$이 실근을 가져야 하므로 판별식 $D_2$에 대하여\n$$\\dfrac{D_2}{4}=a^2-(|a|+6)=|a|^2-|a|-6=(|a|-3)(|a|+2)\\ge 0$$\n$|a|+2>0$이므로 $|a|\\ge 3$, 즉 $a\\le -3$ 또는 $a\\ge 3$이다.\n두 조건을 동시에 만족시키는 범위는 $-6\\le a\\le -3$이므로 정수 $a$는 $-6, -5, -4, -3$이다.\n따라서 모든 정수 $a$의 값의 합은 $(-6)+(-5)+(-4)+(-3)=-18$이다.",
    "questionPlan": {
      "reason": "두 이차방정식이 모두 실근을 가질 판별식 조건과 절댓값 부등식의 공통 정수해를 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 판별식 부등식의 교집합에서 정수를 나열해 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 판별식이 각각 이차부등식과 절댓값 이차부등식으로 풀려 음수 구간 정수를 선별하게 했다.",
    "primaryMethod": "첫째 식의 판별식 $D_1\\ge 0$에서 $-6\\le a\\le 2$를 구한다.",
    "decisiveStep": "둘째 식의 판별식 $D_2/4\\ge 0$에서 $|a|\\ge 3$을 구해 공통 정수 $-6,-5,-4,-3$의 합 $-18$을 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "세 직선의 위치 관계",
      "삼각형을 이루지 않을 조건"
    ],
    "content": "좌표평면 위의 서로 다른 세 직선 $2x-y+1=0$, $x+2y-7=0$, $mx-y+2m-1=0$이 삼각형을 이루지 않도록 하는 모든 실수 $m$의 값의 합은? [5.2점]",
    "choices": [
      "$\\dfrac{5}{2}$",
      "$\\dfrac{17}{6}$",
      "$3$",
      "$\\dfrac{19}{6}$",
      "$\\dfrac{10}{3}$"
    ],
    "answer": "②",
    "solution": "두 직선 $2x-y+1=0$과 $x+2y-7=0$의 기울기는 각각 $2$와 $-\\dfrac{1}{2}$이므로 한 점에서 만난다.\n연립방정식을 풀면 $y=2x+1$을 $x+2y-7=0$에 대입하여 $5x-5=0 \\implies x=1, y=3$이므로 교점은 $(1,3)$이다.\n서로 다른 세 직선이 삼각형을 이루지 않는 경우는 다음과 같다.\n① 세 직선이 한 점에서 만날 때: 직선 $mx-y+2m-1=0$이 점 $(1,3)$을 지나야 하므로 $m-3+2m-1=0 \\implies m=\\dfrac{4}{3}$\n② 세 번째 직선이 첫 번째 직선과 평행할 때: $m=2$\n③ 세 번째 직선이 두 번째 직선과 평행할 때: $m=-\\dfrac{1}{2}$\n따라서 구하는 모든 실수 $m$의 값의 합은 $\\dfrac{4}{3}+2+\\left(-\\dfrac{1}{2}\\right)=\\dfrac{17}{6}$이다.",
    "questionPlan": {
      "reason": "서로 다른 세 직선이 삼각형을 이루지 않을 세 가지 경우의 기울기 합을 구하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점 통과 조건과 두 평행 조건으로 세 $m$ 값을 구해 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 수직인 두 직선과 정점 $(-2,-1)$을 지나는 직선을 조합해 3가지 불가 조건을 모두 구하게 했다.",
    "primaryMethod": "두 직선의 교점 $(1,3)$을 구하고 세 번째 직선이 $(1,3)$을 지날 때 $m=\\dfrac{4}{3}$을 구한다.",
    "decisiveStep": "두 직선과 평행할 때 $m=2$, $m=-\\dfrac{1}{2}$을 구해 모두 더한 $\\dfrac{17}{6}$을 계산한다.",
    "crossConceptKeys": [
      "CC_PARALLEL_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-063",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 19,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "서술형",
      "연립이차부등식",
      "유일 정수해",
      "경계 판정"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-2x-8<0\\\\x^2-(a+2)x+2a<0\\end{cases}$을 만족시키는 정수 $x$가 오직 한 개뿐일 때, 실수 $a$의 값의 범위를 구하는 풀이과정과 답을 자세히 서술하시오. (6점)",
    "choices": [],
    "answer": "$0\\le a<1$ 또는 $a>3$",
    "solution": "첫 번째 부등식 $x^2-2x-8=(x-4)(x+2)<0$의 해는 $-2<x<4$이다.\n두 번째 부등식은 $(x-2)(x-a)<0$이므로 $a$의 값에 따라 경우를 나눈다.\n① $a<2$일 때: 두 번째 부등식의 해는 $a<x<2$이다.\n$-2<x<4$와 $a<x<2$의 공통범위 안에 있는 정수 $x$가 오직 $1$개($x=1$)뿐이려면 $0\\le a<1$이어야 한다.\n② $a=2$일 때: $(x-2)^2<0$이므로 해가 없다.\n③ $a>2$일 때: 두 번째 부등식의 해는 $2<x<a$이다.\n$-2<x<4$ 안에 있는 $2$보다 큰 정수는 $x=3$뿐이므로, 공통범위에 $x=3$만 포함되려면 $a>3$이어야 한다.\n따라서 구하는 실수 $a$의 값의 범위는 $0\\le a<1$ 또는 $a>3$이다.",
    "questionPlan": {
      "reason": "연립이차부등식의 유일 정수해 조건에서 매개변수 $a$의 경계 등호를 판정하는 순수 대수 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 경우 분류 후 수직선 위 경계점의 등호 포함 여부를 판정하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 축을 $x=2$로 이동해 좌측($0\\le a<1$)과 우측($a>3$)의 비대칭 경계를 모두 서술하게 했다.",
    "primaryMethod": "첫째 식 해 $-2<x<4$와 둘째 식 $(x-2)(x-a)<0$을 $a<2, a=2, a>2$로 나눈다.",
    "decisiveStep": "유일 정수해 $x=1$ 조건 $0\\le a<1$과 $x=3$ 조건 $a>3$을 합쳐 답을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 20,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "외분점",
      "직선 위의 점",
      "거리의 비"
    ],
    "content": "두 점 $A(-2,5)$, $B(4,-1)$을 잇는 직선 $AB$ 위에 점 $C$가 있다. $3\\overline{AB}=2\\overline{BC}$를 만족시키는 점 $C$의 좌표를 모두 구하는 풀이과정과 답을 자세히 서술하시오. (7점)",
    "choices": [],
    "answer": "$(13,-10)$, $(-5,8)$",
    "solution": "$3\\overline{AB}=2\\overline{BC}$에서 $\\overline{AB}:\\overline{BC}=2:3$이다.\n직선 $AB$ 위의 점 $C$에 대하여 $\\overline{BC}>\\overline{AB}$이므로 점 $C$는 선분 $AB$ 위에 있지 않고 연장선 위에 있다.\n① 점 $C$가 선분 $AB$의 $B$ 쪽 연장선 위에 있을 때: $\\overline{AC}=\\overline{AB}+\\overline{BC}=5$이므로 점 $C$는 선분 $AB$를 $5:3$으로 외분하는 점이다.\n$$C\\left(\\dfrac{5\\cdot 4-3\\cdot(-2)}{5-3}, \\dfrac{5\\cdot(-1)-3\\cdot 5}{5-3}\\right)=(13,-10)$$\n② 점 $C$가 선분 $AB$의 $A$ 쪽 연장선 위에 있을 때: $\\overline{AC}=\\overline{BC}-\\overline{AB}=1$이므로 점 $C$는 선분 $AB$를 $1:3$으로 외분하는 점이다.\n$$C\\left(\\dfrac{1\\cdot 4-3\\cdot(-2)}{1-3}, \\dfrac{1\\cdot(-1)-3\\cdot 5}{1-3}\\right)=(-5,8)$$\n따라서 구하는 점 $C$의 좌표는 $(13,-10)$, $(-5,8)$이다.",
    "questionPlan": {
      "reason": "직선 $AB$ 위의 점에 대한 길이 비 조건에서 두 외분점의 좌표를 모두 구하는 순수 좌표 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선분 연장선 방향에 따른 $5:3$ 외분점과 $1:3$ 외분점 계산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교육과정에 맞게 선분 길이 비 $3\\overline{AB}=2\\overline{BC}$로 전환해 두 연장선 외분점을 모두 구하게 했다.",
    "primaryMethod": "$\\overline{AB}:\\overline{BC}=2:3$에서 점 $C$가 양쪽 연장선 위에 있음을 파악한다.",
    "decisiveStep": "선분 $AB$의 $5:3$ 외분점 $(13,-10)$과 $1:3$ 외분점 $(-5,8)$을 모두 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "서술형",
      "종이접기",
      "좌표평면",
      "점과 직선 사이의 거리"
    ],
    "content": "다음 그림과 같이 가로의 길이가 $4$, 세로의 길이가 $8$인 직사각형 $ABCD$ 모양의 종이가 있다. $\\angle EBC=15^\\circ$가 되도록 변 $CD$ 위에 점 $E$를 정하고, 선분 $BE$를 따라 이 종이를 접을 때 점 $C$가 옮겨지는 점을 $C'$이라 하자. 점 $C'$과 대각선 $BD$ 사이의 거리를 구하는 풀이과정과 답을 자세히 서술하시오. (7점)",
    "choices": [],
    "answer": "$\\dfrac{4\\sqrt{3}-2}{\\sqrt{5}}$",
    "solution": "꼭짓점 $B$를 원점, 변 $BC$를 $x$축, 변 $BA$를 $y$축 위에 놓으면 네 꼭짓점은 $B(0,0)$, $C(4,0)$, $D(4,8)$, $A(0,8)$이다.\n선분 $BE$를 접는 선으로 하여 점 $C$가 점 $C'$으로 옮겨지므로 $\\overline{BC'}=\\overline{BC}=4$이고, $\\angle C'BE=\\angle EBC=15^\\circ$이므로 $\\angle C'BC=30^\\circ$이다.\n따라서 점 $C'$의 좌표는\n$$C'(4\\cos 30^\\circ, 4\\sin 30^\\circ)=(2\\sqrt{3}, 2)$$\n한편 대각선 $BD$는 두 점 $B(0,0)$, $D(4,8)$을 지나므로 직선 $BD$의 방정식은 $2x-y=0$이다.\n따라서 점 $C'(2\\sqrt{3},2)$와 직선 $2x-y=0$ 사이의 거리는\n$$\\dfrac{|2\\cdot 2\\sqrt{3}-2|}{\\sqrt{2^2+(-1)^2}}=\\dfrac{4\\sqrt{3}-2}{\\sqrt{5}}$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_팔마고_1학기_기말_고1_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "좌표평면 도입 후 특수각 $30^\\circ$ 좌표와 점-직선 거리 공식으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형의 가로·세로 길이를 $4, 8$로 바꾸어 좌표평면 위의 대각선 $2x-y=0$과의 거리를 구하게 했다.",
    "primaryMethod": "좌표평면에 $B(0,0), C(4,0), D(4,8)$을 놓고 $\\angle C'BC=30^\\circ$에서 $C'(2\\sqrt{3},2)$를 구한다.",
    "decisiveStep": "직선 $BD: 2x-y=0$과 점 $C'(2\\sqrt{3},2)$ 사이의 거리 $\\dfrac{4\\sqrt{3}-2}{\\sqrt{5}}$를 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/19_팔마고_1학기_기말_고1_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  }
];
