window.examTitle = "20_매산여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2020 매산여고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "20_매산여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/20_매산여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    2,
    1,
    4,
    2,
    3,
    1,
    5,
    1,
    3,
    5,
    4,
    4,
    1,
    5,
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
    "category": "복소수",
    "tags": [
      "객관식",
      "삼차방정식",
      "허근",
      "켤레복소수"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\overline{\\omega}^2}{\\omega+1}+\\dfrac{\\omega^3}{1+\\overline{\\omega}^2}$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.1점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$-\\omega$",
      "$\\omega$"
    ],
    "answer": "②",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$이고 $\\omega$는 허근이므로 $\\omega^2+\\omega+1=0$, $\\omega^3=1$이다.\n또한 $\\overline{\\omega}$도 $x^2+x+1=0$의 근이므로 근과 계수의 관계에 의해 $\\omega\\overline{\\omega}=1$, 즉 $\\overline{\\omega}=\\omega^2$이다.\n따라서 $\\overline{\\omega}^2=\\omega^4=\\omega$이고 $\\omega+1=-\\omega^2$이므로\n$$\\dfrac{\\overline{\\omega}^2}{\\omega+1}=\\dfrac{\\omega}{-\\omega^2}=-\\dfrac{1}{\\omega}=-\\omega^2$$\n또 $1+\\overline{\\omega}^2=1+\\omega=-\\omega^2$이므로\n$$\\dfrac{\\omega^3}{1+\\overline{\\omega}^2}=\\dfrac{1}{-\\omega^2}=-\\omega$$\n그러므로 구하는 값은 $-\\omega^2-\\omega=1$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "삼차방정식 x^3=1의 허근 성질과 켤레복소수 관계로 분수식의 값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "주기성과 근과 계수의 관계 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=-1$에서 $x^3=1$로 바꾸고 켤레복소수의 제곱항을 분자·분모에 배치해 차수 낮추기를 적용하게 했다.",
    "primaryMethod": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$, $\\overline{\\omega}=\\omega^2$을 이용해 두 분수항을 $-\\omega^2$과 $-\\omega$로 정리한다.",
    "decisiveStep": "$-\\omega^2-\\omega=1$임을 이용해 상수 값을 얻는다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.1,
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
      "객관식",
      "연립방정식",
      "판별식",
      "중근"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=k\\\\x^2+2y^2=6\\end{cases}$이 오직 한 쌍의 해 $(x,y)$를 갖도록 하는 양수 $k$의 값과 그때의 $x$의 값의 합은? [4.1점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$x=k-y$를 $x^2+2y^2=6$에 대입하면\n$$(k-y)^2+2y^2=6 \\implies 3y^2-2ky+k^2-6=0$$\n연립방정식이 오직 한 쌍의 해를 가지려면 이 이차방정식이 중근을 가져야 하므로 판별식 $D=0$이다.\n$$\\dfrac{D}{4}=(-k)^2-3(k^2-6)=-2k^2+18=0 \\implies k^2=9$$\n$k>0$이므로 $k=3$이다.\n$k=3$을 대입하면 $3y^2-6y+3=3(y-1)^2=0$에서 $y=1$이고, $x=3-1=2$이다.\n따라서 $k+x=3+2=5$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "일차식과 이차식의 연립방정식이 중근을 가질 조건을 판별식으로 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대입법과 판별식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 상수 $k$만 구하는 것에서 중근일 때의 해 $x$까지 구해 $k+x$를 계산하도록 확장했다.",
    "primaryMethod": "$x=k-y$를 이차식에 대입해 $y$의 이차방정식을 만들고 판별식 $D/4=0$으로 $k=3$을 구한다.",
    "decisiveStep": "$k=3$을 대입해 중근 $y=1, x=2$를 구하고 $k+x=5$를 계산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.4,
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
    "category": "이차부등식",
    "tags": [
      "객관식",
      "연립이차부등식",
      "정수해",
      "경계"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-2x-8>0\\\\x^2-(a+6)x+6a\\le 0\\end{cases}$을 만족시키는 정수 $x$가 $5$와 $6$뿐일 때, 실수 $a$의 값의 범위는? [4.4점]",
    "choices": [
      "$-3<a\\le 5$",
      "$-3\\le a\\le 5$",
      "$-3<a<5$",
      "$-2\\le a\\le 5$",
      "$-2<a\\le 5$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식 $x^2-2x-8=(x-4)(x+2)>0$의 해는 $x<-2$ 또는 $x>4$이다.\n두 번째 부등식은 $(x-a)(x-6)\\le 0$이다.\n연립부등식을 만족시키는 정수 $x$가 $5$와 $6$뿐이려면 $a\\le 5$이어야 하며, $x<-2$인 범위에서 정수해가 생기지 않도록 $a>-3$이어야 한다.\n따라서 실수 $a$의 값의 범위는 $-3<a\\le 5$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "연립이차부등식의 정수해가 5, 6뿐이 되도록 미지수 a의 경계 범위를 정하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 수직선 경계 등호 판정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해의 구간이 직접 주어진 형태에서 정수해 $5, 6$만 포함되도록 양쪽 경계 등호 여부를 판정하게 했다.",
    "primaryMethod": "첫째 부등식 $x<-2$ 또는 $x>4$와 둘째 부등식 $(x-a)(x-6)\\le 0$의 공통 정수해를 수직선에서 판정한다.",
    "decisiveStep": "$x=-3$이 포함되지 않도록 $a>-3$, $x=5$가 포함되도록 $a\\le 5$로 경계를 확정한다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.3,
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
      "객관식",
      "연립이차방정식",
      "인수분해"
    ],
    "content": "연립방정식 $\\begin{cases}x^2-xy-2y^2=0\\\\x^2+y^2=10\\end{cases}$의 해 $(x,y)$에 대하여 $x-y$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.3점]",
    "choices": [
      "$2\\sqrt{2}$",
      "$2\\sqrt{5}$",
      "$4\\sqrt{2}$",
      "$4\\sqrt{5}$",
      "$6\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "첫 번째 식을 인수분해하면 $(x-2y)(x+y)=0$이므로 $x=2y$ 또는 $x=-y$이다.\n① $x=2y$일 때: $(2y)^2+y^2=10 \\implies 5y^2=10 \\implies y=\\pm\\sqrt{2}$\n이때 $(x,y)=(2\\sqrt{2},\\sqrt{2})$ 또는 $(-2\\sqrt{2},-\\sqrt{2})$이므로 $x-y=\\pm\\sqrt{2}$이다.\n② $x=-y$일 때: $(-y)^2+y^2=10 \\implies 2y^2=10 \\implies y=\\pm\\sqrt{5}$\n이때 $(x,y)=(-\\sqrt{5},\\sqrt{5})$ 또는 $(\\sqrt{5},-\\sqrt{5})$이므로 $x-y=\\mp 2\\sqrt{5}$이다.\n$2\\sqrt{5}>\\sqrt{2}$이므로 $M=2\\sqrt{5}$, $m=-2\\sqrt{5}$이고, 따라서 $M-m=4\\sqrt{5}$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "이차동차식 인수분해형 연립방정식의 4쌍의 해 중 x-y의 최댓값·최솟값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 일차식 분기와 대입 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $y$좌표 제곱합 대신 모든 해에 대해 $x-y$의 최댓값과 최솟값의 차를 구하도록 목표를 전환했다.",
    "primaryMethod": "$x^2-xy-2y^2=(x-2y)(x+y)=0$에서 두 경우로 나누어 네 쌍의 해를 구한다.",
    "decisiveStep": "네 해에서의 $x-y$ 값 $\\pm\\sqrt{2}, \\pm 2\\sqrt{5}$를 비교해 $M-m=4\\sqrt{5}$를 구한다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "절댓값 부등식",
    "tags": [
      "객관식",
      "절댓값",
      "연립부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases}|x-1|\\le a\\\\x^2-4x-5<0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $4$가 되도록 하는 자연수 $a$의 값은? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "두 번째 부등식 $x^2-4x-5=(x-5)(x+1)<0$의 해는 $-1<x<5$이므로 이 범위 안의 정수는 $0, 1, 2, 3, 4$의 $5$개다.\n첫 번째 부등식 $|x-1|\\le a$의 해는 $1-a\\le x\\le 1+a$이다.\n자연수 $a$에 대하여 공통인 정수 $x$를 구하면 다음과 같다.\n$a=1$일 때: $0\\le x\\le 2$이므로 정수 $x$는 $0, 1, 2$ ($3$개)\n$a=2$일 때: $-1\\le x\\le 3$과 $-1<x<5$의 공통범위는 $-1<x\\le 3$이므로 정수 $x$는 $0, 1, 2, 3$ ($4$개)\n$a\\ge 3$일 때: $0, 1, 2, 3, 4$ ($5$개)\n따라서 정수 $x$의 개수가 $4$가 되도록 하는 자연수 $a$의 값은 $2$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "절댓값 부등식과 이차부등식의 연립에서 공통 정수해 개수가 4가 되는 자연수를 찾는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 해집합과 자연수 대입 확인만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호에 등호를 넣고 비대칭 중심($x=1$)에서 정수해 $4$개를 만족하는 유일한 자연수 $a$를 찾게 했다.",
    "primaryMethod": "$-1<x<5$의 정수 $\\{0,1,2,3,4\\}$와 $1-a\\le x\\le 1+a$의 교집합 원소 개수를 확인한다.",
    "decisiveStep": "$a=2$일 때 $x=-1$이 제외되어 정확히 $4$개의 정수해가 남음을 판정한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-049",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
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
    "category": "일차부등식",
    "tags": [
      "객관식",
      "일차부등식",
      "해가 없을 조건"
    ],
    "content": "두 부등식 $(a^2-4)x>b-3$, $(a^2-4)x<b-3$의 해가 모두 존재하지 않을 때, 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [4.0점]",
    "choices": [
      "$7$",
      "$10$",
      "$13$",
      "$16$",
      "$19$"
    ],
    "answer": "③",
    "solution": "$A=a^2-4$, $B=b-3$이라 하면 두 부등식은 $Ax>B$와 $Ax<B$이다.\n$A\\neq 0$이면 두 부등식 모두 해가 존재한다.\n$A=0$이고 $B\\neq 0$이면 두 부등식 중 하나는 해가 모든 실수가 된다.\n따라서 두 부등식의 해가 모두 존재하지 않으려면 $A=0$이고 $B=0$이어야 한다.\n즉 $a^2-4=0$, $b-3=0$이므로 $a^2=4$, $b=3$이다.\n따라서 $a^2+b^2=4+3^2=13$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "ax>b와 ax<b 꼴의 두 부등식이 동시에 해가 없을 조건을 판별하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차항 계수 0과 상수항 0 조건 판별만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 계수 대신 이차식 계수 $a^2-4$를 두고 $a$가 $\\pm 2$로 두 개임을 감안해 $a^2+b^2$을 묻도록 변형했다.",
    "primaryMethod": "$Ax>B$와 $Ax<B$의 해가 모두 없기 위한 필요충분조건이 $A=0, B=0$임을 밝힌다.",
    "decisiveStep": "$a^2=4$, $b=3$을 구하여 $a^2+b^2=13$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-045",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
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
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식",
      "정수"
    ],
    "content": "모든 실수 $x$에 대하여 이차부등식 $x^2-2ax+3a+10>0$이 성립할 때, 정수 $a$의 최댓값과 최솟값의 합은? [4.4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "모든 실수 $x$에 대하여 이차부등식 $x^2-2ax+3a+10>0$이 성립하려면 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(-a)^2-(3a+10)=a^2-3a-10<0$$\n$(a-5)(a+2)<0$이므로 $-2<a<5$이다.\n이를 만족하는 정수 $a$는 $-1, 0, 1, 2, 3, 4$이므로 최댓값은 $4$, 최솟값은 $-1$이다.\n따라서 최댓값과 최솟값의 합은 $4+(-1)=3$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "모든 실수에서 성립하는 이차부등식의 판별식 조건을 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식과 정수 최댓값·최솟값 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 정수의 합 대신 최댓값과 최솟값의 합을 구하도록 목표를 변경했다.",
    "primaryMethod": "판별식 $D/4=a^2-3a-10<0$을 풀어 $-2<a<5$를 얻는다.",
    "decisiveStep": "정수 최댓값 $4$와 최솟값 $-1$의 합 $3$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "두 직선의 평행과 수직",
    "tags": [
      "객관식",
      "직선",
      "평행",
      "수직"
    ],
    "content": "세 직선 $l_1:ax+2y-5=0$, $l_2:4x+(b+1)y+3=0$, $l_3:bx-3y+1=0$에 대하여 두 직선 $l_1, l_2$는 평행하고, 두 직선 $l_1, l_3$은 수직일 때, 상수 $a, b$에 대하여 $a+b$의 값은? (단, $b>0$) [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "두 직선 $l_1, l_3$이 서로 수직이므로 $ab+2(-3)=0$, 즉 $ab=6$이다.\n두 직선 $l_1, l_2$가 서로 평행하므로 $\\dfrac{a}{4}=\\dfrac{2}{b+1}\\neq\\dfrac{-5}{3}$에서 $a(b+1)=8$이다.\n전개하면 $ab+a=8$이므로 $ab=6$을 대입하면 $6+a=8$, 즉 $a=2$이다.\n따라서 $b=\\dfrac{6}{2}=3$이다. (이때 $\\dfrac{2}{4}=\\dfrac{2}{4}\\neq -\\dfrac{5}{3}$이고 $b>0$을 만족한다.)\n그러므로 $a+b=2+3=5$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "세 직선의 평행과 수직 조건을 연립해 두 미지수를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일반형 평행·수직 조건식 연립만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 계수를 $ab$ 소거가 자연스럽게 일어나는 대칭형 연립구조로 바꾸고 $a+b$를 구하게 했다.",
    "primaryMethod": "$l_1\\perp l_3$에서 $ab=6$, $l_1\\parallel l_2$에서 $ab+a=8$을 얻어 연립한다.",
    "decisiveStep": "$a=2, b=3$을 구해 $a+b=5$를 계산한다.",
    "crossConceptKeys": [
      "CC_SYSTEM_EQUATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-062",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.7,
    "questionType": "객관식",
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
      "객관식",
      "내분점",
      "외분점",
      "선분의 비"
    ],
    "content": "두 점 $A(-2,5)$, $B(4,-1)$을 이은 선분 $AB$를 $2:1$로 내분하는 점을 $M$, 선분 $AB$를 $4:1$로 외분하는 점을 $P$라 할 때, $\\overline{MP}=k\\overline{AB}$가 성립한다. 이때 상수 $k$의 값은? [3.7점]",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "①",
    "solution": "선분 $AB$ 위의 점과 연장선 위의 점의 위치 관계를 비율로 나타내면 점 $M$은 선분 $AB$를 $2:1$로 내분하므로 $\\overline{AM}=\\dfrac{2}{3}\\overline{AB}$이다.\n점 $P$는 선분 $AB$를 $4:1$로 외분하므로 선분 $AB$의 $B$ 쪽 연장선 위에 있고 $\\overline{AP}:\\overline{BP}=4:1$, 즉 $\\overline{AB}:\\overline{BP}=3:1$이므로 $\\overline{AP}=\\dfrac{4}{3}\\overline{AB}$이다.\n따라서 $\\overline{MP}=\\overline{AP}-\\overline{AM}=\\dfrac{4}{3}\\overline{AB}-\\dfrac{2}{3}\\overline{AB}=\\dfrac{2}{3}\\overline{AB}$이므로 $k=\\dfrac{2}{3}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "내분점과 외분점의 선분 비 관계로 두 점 사이의 거리를 구하는 순수 기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선분 길이 비례식 전개만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 대신 $2:1$ 내분점을 도입하고 기준 선분도 $\\overline{AM}$에서 $\\overline{AB}$로 바꾸었다.",
    "primaryMethod": "$\\overline{AM}=\\dfrac{2}{3}\\overline{AB}$와 $\\overline{AP}=\\dfrac{4}{3}\\overline{AB}$를 각각 비로 나타낸다.",
    "decisiveStep": "$\\overline{MP}=\\overline{AP}-\\overline{AM}=\\dfrac{2}{3}\\overline{AB}$에서 $k=\\dfrac{2}{3}$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.6,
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
      "객관식",
      "두 점 사이의 거리",
      "이차함수의 최솟값"
    ],
    "content": "두 점 $A(1,4)$, $B(5,-2)$와 직선 $y=2x-1$ 위의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$의 값이 최소가 될 때, 점 $P$의 좌표를 $(p,q)$라 하자. $p+q$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{12}{5}$",
      "$\\dfrac{14}{5}$",
      "$\\dfrac{16}{5}$",
      "$\\dfrac{18}{5}$",
      "$4$"
    ],
    "answer": "③",
    "solution": "직선 $y=2x-1$ 위의 점 $P$의 좌표를 $(t, 2t-1)$이라 하자.\n$$\\overline{AP}^2+\\overline{BP}^2=(t-1)^2+(2t-5)^2+(t-5)^2+(2t+1)^2$$\n전개하여 정리하면\n$$(t^2-2t+1)+(4t^2-20t+25)+(t^2-10t+25)+(4t^2+4t+1)=10t^2-28t+52$$\n$$=10\\left(t-\\dfrac{7}{5}\\right)^2+\\dfrac{162}{5}$$\n따라서 $t=\\dfrac{7}{5}$일 때 최소가 되며, 이때 $p=\\dfrac{7}{5}$, $q=2\\cdot\\dfrac{7}{5}-1=\\dfrac{9}{5}$이다.\n그러므로 $p+q=\\dfrac{7}{5}+\\dfrac{9}{5}=\\dfrac{16}{5}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "직선 위 점에 대한 두 정점까지 거리의 제곱합이 최소가 되는 점의 좌표를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "매개변수 대입 후 이차식 완전제곱식 변형만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 제곱합의 최솟값 자체 대신 최소가 되게 하는 점 $P$의 좌표 합 $p+q$를 구하게 했다.",
    "primaryMethod": "$P(t,2t-1)$을 대입해 $\\overline{AP}^2+\\overline{BP}^2=10t^2-28t+52$를 세운다.",
    "decisiveStep": "축의 방정식 $t=\\dfrac{7}{5}$에서 $P\\left(\\dfrac{7}{5},\\dfrac{9}{5}\\right)$를 구해 $p+q=\\dfrac{16}{5}$를 계산한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "절편"
    ],
    "content": "$x$절편이 $a$, $y$절편이 $2a$인 직선이 점 $(3,-4)$를 지날 때, 상수 $a$의 값은? (단, $a\\neq 0$) [3.4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$x$절편이 $a$, $y$절편이 $2a$ ($a\\neq 0$)인 직선의 방정식은 $\\dfrac{x}{a}+\\dfrac{y}{2a}=1$이다.\n이 직선이 점 $(3,-4)$를 지나므로 대입하면\n$$\\dfrac{3}{a}+\\dfrac{-4}{2a}=1 \\implies \\dfrac{3-2}{a}=1 \\implies \\dfrac{1}{a}=1$$\n따라서 $a=1$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 절편이 미지수로 주어진 직선이 한 점을 지날 때 미지수를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절편형 직선의 방정식에 점의 좌표를 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수치 절편 대신 비례하는 미지수 절편 $(a, 2a)$를 주고 지나는 점에서 $a$를 역산하게 했다.",
    "primaryMethod": "절편형 방정식 $\\dfrac{x}{a}+\\dfrac{y}{2a}=1$을 세운 뒤 $(3,-4)$를 대입한다.",
    "decisiveStep": "$\\dfrac{1}{a}=1$에서 $a=1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-059",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형의 넓이",
      "넓이 이등분"
    ],
    "content": "세 점 $O(0,0)$, $A(6,0)$, $B(2,4)$를 꼭짓점으로 하는 삼각형 $OAB$의 넓이를 직선 $x=k$ ($0<k<6$)가 이등분할 때, $k^2$의 값은? [4.3점]",
    "choices": [
      "$36-18\\sqrt{3}$",
      "$40-20\\sqrt{3}$",
      "$44-22\\sqrt{3}$",
      "$48-24\\sqrt{3}$",
      "$52-24\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$\\triangle OAB$의 넓이는 $\\dfrac{1}{2}\\cdot 6\\cdot 4=12$이므로 이등분된 넓이는 $6$이다.\n꼭짓점 $B(2,4)$를 지나는 직선 $x=2$의 왼쪽 부분의 넓이는 $\\dfrac{1}{2}\\cdot 2\\cdot 4=4<6$이므로 직선 $x=k$는 변 $AB$와 만난다. 즉 $2<k<6$이다.\n두 점 $A(6,0)$, $B(2,4)$를 지나는 직선 $AB$의 방정식은 $y=-(x-6)$이므로 직선 $x=k$와 변 $AB$의 교점은 $(k, 6-k)$이다.\n직선 $x=k$의 오른쪽 삼각형의 넓이가 $6$이어야 하므로\n$$\\dfrac{1}{2}(6-k)^2=6 \\implies (6-k)^2=12$$\n$k<6$이므로 $6-k=2\\sqrt{3}$, 즉 $k=6-2\\sqrt{3}$이다.\n따라서 $k^2=(6-2\\sqrt{3})^2=48-24\\sqrt{3}$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "삼각형의 넓이를 세로선 x=k가 이등분할 때 영역 판정 후 k^2을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "영역 비교(x=2 기준)와 오른쪽 직각이등변삼각형 넓이 식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 $-1$ 직선 대신 세로선 $x=k$로 바꾸어 $x=2$ 기준 왼쪽·오른쪽 영역을 먼저 판정하게 했다.",
    "primaryMethod": "$x=2$ 기준 왼쪽 넓이 $4<6$임을 확인해 $2<k<6$을 결정하고 오른쪽 삼각형 넓이 $\\dfrac{1}{2}(6-k)^2=6$을 세운다.",
    "decisiveStep": "$k=6-2\\sqrt{3}$을 구하여 $k^2=48-24\\sqrt{3}$을 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "내분점",
      "무게중심",
      "삼각형"
    ],
    "content": "세 점 $A(-2,4)$, $B(5,-1)$, $C(3,6)$을 꼭짓점으로 하는 삼각형 $ABC$의 세 변 $AB, BC, CA$를 $1:3$으로 내분하는 점을 각각 $D, E, F$라 할 때, 삼각형 $DEF$의 무게중심 $G$의 좌표를 $(m,n)$이라 하자. $m+n$의 값은? [4.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "삼각형 $ABC$의 세 변 $AB, BC, CA$를 같은 비 $1:3$으로 내분하는 점 $D, E, F$로 이루어진 삼각형 $DEF$의 무게중심은 원래 삼각형 $ABC$의 무게중심과 일치한다.\n따라서 점 $G(m,n)$의 좌표는\n$$m=\\dfrac{-2+5+3}{3}=2,\\quad n=\\dfrac{4+(-1)+6}{3}=3$$\n그러므로 $m+n=2+3=5$이다.\n정답은 ④이다.",
    "questionPlan": {
      "reason": "세 변을 같은 비로 내분한 삼각형의 무게중심 일치 성질을 이용하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 공식 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3:2$ 외분점을 $1:3$ 내분점으로 바꾸어 무게중심 불변 성질을 적용하게 했다.",
    "primaryMethod": "세 변을 같은 비로 내분한 삼각형의 무게중심이 $\\triangle ABC$의 무게중심과 같음을 이용한다.",
    "decisiveStep": "$m=2, n=3$을 구해 $m+n=5$를 계산한다.",
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-057",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "마름모",
      "중점",
      "수직"
    ],
    "content": "네 점 $A(-1,2)$, $B(a,6)$, $C(5,4)$, $D(b,0)$을 꼭짓점으로 하는 사각형 $ABCD$가 마름모가 될 때, 상수 $a, b$에 대하여 $ab$의 값은? [4.1점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "마름모의 두 대각선은 서로 다른 것을 수직이등분한다.\n먼저 두 대각선 $AC, BD$의 중점이 일치하므로\n$$\\left(\\dfrac{-1+5}{2},\\;\\dfrac{2+4}{2}\\right)=\\left(\\dfrac{a+b}{2},\\;\\dfrac{6+0}{2}\\right) \\implies a+b=4$$\n또한 두 대각선 $AC$와 $BD$가 서로 수직이므로 기울기의 곱이 $-1$이다.\n직선 $AC$의 기울기는 $\\dfrac{4-2}{5-(-1)}=\\dfrac{1}{3}$이고, 직선 $BD$의 기울기는 $\\dfrac{0-6}{b-a}=\\dfrac{-6}{b-a}$이므로\n$$\\dfrac{1}{3}\\cdot\\dfrac{-6}{b-a}=-1 \\implies b-a=2$$\n$a+b=4$와 $b-a=2$를 연립하면 $a=1$, $b=3$이다.\n(이때 $\\overline{AB}^2=(1+1)^2+(6-2)^2=20$, $\\overline{BC}^2=(5-1)^2+(4-6)^2=20$으로 마름모 조건을 만족한다.)\n따라서 $ab=1\\cdot 3=3$이다.\n정답은 ①이다.",
    "questionPlan": {
      "reason": "마름모의 대각선 중점 일치와 수직 조건을 연립해 미지수를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 일치 방정식과 기울기 수직 조건의 연립만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인접 두 변의 길이 같음을 제곱해 구하던 방식에서 마름모의 두 대각선 수직이등분 성질을 이용하는 구조로 발전시켰다.",
    "primaryMethod": "두 대각선 $AC, BD$의 중점이 같음에서 $a+b=4$를, 수직 조건에서 $b-a=2$를 얻는다.",
    "decisiveStep": "연립하여 $a=1, b=3$을 구해 $ab=3$을 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT",
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선 사이의 거리와 각",
    "tags": [
      "객관식",
      "직선",
      "각의 이등분선",
      "기울기"
    ],
    "content": "두 직선 $5x+12y-3=0$, $12x-5y+7=0$이 이루는 각을 이등분하는 두 직선 중 기울기가 음수인 직선의 방정식을 $y=mx+n$이라 할 때, $m+n$의 값은? [4.3점]",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "두 직선으로부터 같은 거리에 있는 점 $(x,y)$에 대하여\n$$\\dfrac{|5x+12y-3|}{\\sqrt{5^2+12^2}}=\\dfrac{|12x-5y+7|}{\\sqrt{12^2+(-5)^2}}$$\n즉 $|5x+12y-3|=|12x-5y+7|$이다.\n① $5x+12y-3=12x-5y+7 \\implies 7x-17y+10=0$ (기울기 $\\dfrac{7}{17}>0$)\n② $5x+12y-3=-(12x-5y+7) \\implies 17x+7y+4=0$ (기울기 $-\\dfrac{17}{7}<0$)\n기울기가 음수인 직선은 $y=-\\dfrac{17}{7}x-\\dfrac{4}{7}$이므로 $m=-\\dfrac{17}{7}$, $n=-\\dfrac{4}{7}$이다.\n따라서 $m+n=-\\dfrac{21}{7}=-3$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 직선의 각의 이등분선 중 기울기가 음수인 직선의 기울기와 y절편 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점과 직선 사이의 거리 공식과 부호 분기만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "법선벡터 크기 $(5,12)$ 피타고라스 쌍을 사용하고 기울기가 음수인 직선의 $m+n$을 구하게 했다.",
    "primaryMethod": "$|5x+12y-3|=|12x-5y+7|$에서 두 직선을 구해 기울기가 음수인 $17x+7y+4=0$을 선택한다.",
    "decisiveStep": "$y=-\\dfrac{17}{7}x-\\dfrac{4}{7}$에서 $m+n=-3$을 계산한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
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
    "points": 3.8,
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
    "category": "두 직선의 평행과 수직",
    "tags": [
      "객관식",
      "직선",
      "수직",
      "기울기"
    ],
    "content": "두 점 $(2,-1)$, $(-2,a+3)$을 지나는 직선이 직선 $2x+ay-5=0$과 수직일 때, 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{4}{3}$",
      "$-1$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$"
    ],
    "answer": "②",
    "solution": "$a=0$이면 직선 $2x-5=0$은 $x$축에 수직이고, 두 점 $(2,-1), (-2,3)$을 지나는 직선의 기울기는 $-1$이므로 서로 수직이 아니다. 따라서 $a\\neq 0$이다.\n두 점 $(2,-1)$, $(-2,a+3)$을 지나는 직선의 기울기는 $\\dfrac{(a+3)-(-1)}{-2-2}=-\\dfrac{a+4}{4}$이고, 직선 $2x+ay-5=0$의 기울기는 $-\\dfrac{2}{a}$이다.\n두 직선이 수직이므로 기울기의 곱이 $-1$이다.\n$$\\left(-\\dfrac{a+4}{4}\\right)\\left(-\\dfrac{2}{a}\\right)=-1 \\implies \\dfrac{a+4}{2a}=-1 \\implies a+4=-2a$$\n따라서 $3a=-4$에서 $a=-\\dfrac{4}{3}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "reason": "두 점을 지나는 직선과 일반형 직선의 수직 조건을 푸는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 수직 조건식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a=0$ 경계 확인을 포함해 두 기울기의 곱 $-1$에서 $a$를 직접 구하게 했다.",
    "primaryMethod": "$a\\neq 0$을 확인하고 두 직선의 기울기 곱 $-\\dfrac{a+4}{4}\\cdot\\left(-\\dfrac{2}{a}\\right)=-1$을 푼다.",
    "decisiveStep": "$a+4=-2a$에서 $a=-\\dfrac{4}{3}$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-062",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.6,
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
    "category": "점과 직선 사이의 거리",
    "tags": [
      "객관식",
      "평행한 두 직선",
      "거리"
    ],
    "content": "평행한 두 직선 $4x-3y+2=0$과 $4x-3y+k=0$ 사이의 거리가 $3$일 때, 양수 $k$의 값은? [3.6점]",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "③",
    "solution": "평행한 두 직선 $4x-3y+2=0$과 $4x-3y+k=0$ 사이의 거리가 $3$이므로 평행한 두 직선 사이의 거리 공식에 의하여\n$$\\dfrac{|k-2|}{\\sqrt{4^2+(-3)^2}}=3 \\implies \\dfrac{|k-2|}{5}=3 \\implies |k-2|=15$$\n따라서 $k-2=15$ 또는 $k-2=-15$이므로 $k=17$ 또는 $k=-13$이다.\n$k>0$이므로 양수 $k$의 값은 $17$이다.\n정답은 ③이다.",
    "questionPlan": {
      "reason": "평행한 두 직선 사이의 거리 공식을 적용해 양수 상수를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행선 거리 공식과 절댓값 방정식만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $k$의 합 대신 양수 조건을 주어 두 해 중 하나를 선택하게 했다.",
    "primaryMethod": "평행한 두 직선 사이의 거리 공식 $\\dfrac{|k-2|}{5}=3$을 세운다.",
    "decisiveStep": "$k=17$ 또는 $-13$ 중 양수 $17$을 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "주관식 1",
    "displayNo": "주관식 1",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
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
      "단답형",
      "직각삼각형",
      "수직",
      "피타고라스정리"
    ],
    "content": "[주관식1 (단답형)] 세 점 $A(-1,2)$, $B(2,a)$, $C(5,-4)$를 꼭짓점으로 하는 삼각형 $ABC$가 $\\angle B=90^\\circ$인 직각삼각형일 때, 모든 상수 $a$의 값의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$-2$",
    "solution": "$\\angle B=90^\\circ$이므로 직선 $AB$와 직선 $BC$는 서로 수직이다.\n직선 $AB$의 기울기는 $\\dfrac{a-2}{2-(-1)}=\\dfrac{a-2}{3}$, 직선 $BC$의 기울기는 $\\dfrac{-4-a}{5-2}=-\\dfrac{a+4}{3}$이다.\n기울기의 곱이 $-1$이므로\n$$\\dfrac{a-2}{3}\\cdot\\left(-\\dfrac{a+4}{3}\\right)=-1 \\implies (a-2)(a+4)=9 \\implies a^2+2a-17=0$$\n이 이차방정식의 판별식 $\\dfrac{D}{4}=1+17=18>0$이므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 상수 $a$의 값의 합은 $-2$이다.",
    "questionPlan": {
      "reason": "직각삼각형의 수직 조건에서 이차방정식을 얻어 근과 계수의 관계로 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 수직 조건과 근과 계수의 관계만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 $a$의 곱 대신 합을 구하게 하고 판별식으로 실근 존재를 확인하게 했다.",
    "primaryMethod": "$\\overline{AB}\\perp\\overline{BC}$에서 기울기의 곱 $-1$로 이차방정식 $a^2+2a-17=0$을 세운다.",
    "decisiveStep": "판별식 $D>0$을 확인한 뒤 근과 계수의 관계로 합 $-2$를 구한다.",
    "crossConceptKeys": [
      "CC_LINE_PERPENDICULAR",
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "주관식 2",
    "displayNo": "주관식 2",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "절댓값 부등식",
    "tags": [
      "단답형",
      "절댓값",
      "연립부등식",
      "정수"
    ],
    "content": "[주관식2 (단답형)] 부등식 $|x+2|<|x-4|\\le x+7$을 만족시키는 정수 $x$의 최솟값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-1$",
    "solution": "주어진 부등식은 $\\begin{cases}|x+2|<|x-4|\\\\|x-4|\\le x+7\\end{cases}$과 같다.\n첫 번째 부등식 $|x+2|<|x-4|$의 양변을 제곱하면\n$$(x+2)^2<(x-4)^2 \\implies x^2+4x+4<x^2-8x+16 \\implies 12x<12 \\implies x<1$$\n$x<1$이면 $x-4<0$이므로 $|x-4|=-(x-4)=4-x$이다.\n두 번째 부등식에 대입하면\n$$4-x\\le x+7 \\implies 2x\\ge -3 \\implies x\\ge -\\dfrac{3}{2}$$\n따라서 연립부등식의 해는 $-\\dfrac{3}{2}\\le x<1$이므로 이를 만족시키는 정수 $x$의 최솟값은 $-1$이다.",
    "questionPlan": {
      "reason": "연립 절댓값 부등식을 양변 제곱과 부호 판정으로 풀어 정수 최솟값을 구하는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱 비교와 구간 부호 결정만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향을 반전시켜 $x<1$ 영역에서 절댓값을 음수로 벗기도록 구조를 변형했다.",
    "primaryMethod": "$|x+2|<|x-4|$를 제곱해 $x<1$을 얻고, 이 범위에서 $|x-4|=4-x$로 대입한다.",
    "decisiveStep": "$-\\dfrac{3}{2}\\le x<1$에서 정수 최솟값 $-1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-049",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "주관식 3",
    "displayNo": "주관식 3",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "점과 직선 사이의 거리",
    "tags": [
      "서술형",
      "두 점 사이의 거리",
      "직선의 방정식",
      "삼각형의 넓이"
    ],
    "content": "[주관식3 (서술형)] 좌표평면 위의 세 점 $A(1,-3)$, $B(-1,4)$, $C(3,1)$에 대하여 삼각형 $ABC$의 넓이를 구하려고 한다. 다음 물음에 답하시오. [6점]<br>(1) 선분 $AC$의 길이를 구하시오. [1점]<br>(2) 두 점 $A, C$를 지나는 직선의 방정식을 구하시오. [2점]<br>(3) 점 $B$와 직선 $AC$ 사이의 거리를 $d$라 할 때, $d$의 값을 구하시오. [2점]<br>(4) 삼각형 $ABC$의 넓이를 구하시오. [1점]",
    "choices": [],
    "answer": "(1) $2\\sqrt{5}$; (2) $2x-y-5=0$; (3) $\\dfrac{11\\sqrt{5}}{5}$; (4) $11$",
    "solution": "(1) 두 점 $A(1,-3)$, $C(3,1)$ 사이의 거리는 $\\overline{AC}=\\sqrt{(3-1)^2+(1-(-3))^2}=\\sqrt{4+16}=2\\sqrt{5}$이다.\n(2) 직선 $AC$의 기울기는 $\\dfrac{1-(-3)}{3-1}=2$이므로 직선의 방정식은 $y-1=2(x-3)$, 즉 $2x-y-5=0$이다.\n(3) 점 $B(-1,4)$와 직선 $2x-y-5=0$ 사이의 거리 $d$는\n$$d=\\dfrac{|2(-1)-4-5|}{\\sqrt{2^2+(-1)^2}}=\\dfrac{11}{\\sqrt{5}}=\\dfrac{11\\sqrt{5}}{5}$$\n(4) 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}\\cdot\\overline{AC}\\cdot d=\\dfrac{1}{2}\\cdot 2\\sqrt{5}\\cdot\\dfrac{11\\sqrt{5}}{5}=11$이다.",
    "questionPlan": {
      "reason": "세 꼭짓점 좌표로부터 단계별로 밑변, 직선 방정식, 높이, 삼각형 넓이를 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점 사이 거리, 직선의 방정식, 점-직선 거리 공식의 순차 적용으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점의 좌표를 새롭게 배치하여 음수 기울기와 양수 기울기 직선의 거리 공식을 다시 전개하게 했다.",
    "primaryMethod": "(1) $\\overline{AC}=2\\sqrt{5}$, (2) 직선 $2x-y-5=0$, (3) 점 $B$와의 거리 $d=\\dfrac{11\\sqrt{5}}{5}$를 순차 계산한다.",
    "decisiveStep": "(4) $\\dfrac{1}{2}\\cdot\\overline{AC}\\cdot d=11$을 구한다.",
    "crossConceptKeys": [
      "CC_COORD_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "주관식 4",
    "displayNo": "주관식 4",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "두 직선의 평행과 수직",
    "tags": [
      "서술형",
      "세 직선",
      "삼각형",
      "평행",
      "교점"
    ],
    "content": "[주관식4 (서술형)] 세 직선 $2x-y+1=0$, $x+3y-10=0$, $ax+2y-8=0$이 삼각형을 이루지 않도록 하는 모든 상수 $a$의 값의 합을 구하시오. [7점]",
    "choices": [],
    "answer": "$-\\dfrac{4}{3}$",
    "solution": "세 직선이 삼각형을 이루지 않는 경우는 두 직선이 평행하거나 세 직선이 한 점에서 만나는 경우이다.\n두 직선 $2x-y+1=0$과 $x+3y-10=0$은 평행하지 않으므로 다음 세 경우로 나눈다.\n① $ax+2y-8=0$이 $2x-y+1=0$과 평행할 때: $\\dfrac{a}{2}=\\dfrac{2}{-1}\\neq\\dfrac{-8}{1}$에서 $a=-4$이다.\n② $ax+2y-8=0$이 $x+3y-10=0$과 평행할 때: $\\dfrac{a}{1}=\\dfrac{2}{3}\\neq\\dfrac{-8}{-10}$에서 $a=\\dfrac{2}{3}$이다.\n③ 세 직선이 한 점에서 만날 때: $2x-y+1=0$과 $x+3y-10=0$을 연립하면 $x+3(2x+1)-10=0$에서 $x=1, y=3$이다.\n직선 $ax+2y-8=0$이 교점 $(1,3)$을 지나므로 $a+6-8=0$에서 $a=2$이다.\n따라서 구하는 모든 상수 $a$의 값의 합은 $-4+\\dfrac{2}{3}+2=-\\dfrac{4}{3}$이다.",
    "questionPlan": {
      "reason": "세 직선이 삼각형을 이루지 않을 3가지 조건을 분류해 상수 a의 합을 구하는 순수 해석기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행 조건 2가지와 세 직선 공점 조건 1가지의 경우 분류만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 직선의 계수를 새롭게 구성하여 두 평행 조건과 한 교점 통과 조건을 모두 검증하게 했다.",
    "primaryMethod": "평행한 두 경우($a=-4, \\dfrac{2}{3}$)와 두 직선의 교점 $(1,3)$을 지나는 경우($a=2$)를 구한다.",
    "decisiveStep": "세 값 $-4, \\dfrac{2}{3}, 2$를 모두 합산해 $-\\dfrac{4}{3}$를 얻는다.",
    "crossConceptKeys": [
      "CC_LINE_INTERSECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-063",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "주관식 5",
    "displayNo": "주관식 5",
    "sourceOrdinal": 22,
    "points": 7.0,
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
    "category": "이차부등식",
    "tags": [
      "서술형",
      "부등식",
      "이차부등식",
      "항상 성립"
    ],
    "content": "[주관식5 (서술형)] 부등식 $(m+2)x^2-2(m+2)x+5>0$이 모든 실수 $x$에 대하여 항상 성립할 때, 실수 $m$의 값의 범위를 구하시오. [7점]",
    "choices": [],
    "answer": "$-2\\le m<3$",
    "solution": "이차항의 계수에 미지수 $m$이 포함되어 있으므로 $m+2=0$인 경우와 $m+2\\neq 0$인 경우로 나누어 생각한다.\n① $m+2=0$, 즉 $m=-2$일 때: 주어진 부등식은 $0\\cdot x^2-0\\cdot x+5>0$, 즉 $5>0$이 되어 모든 실수 $x$에 대하여 항상 성립한다.\n② $m+2\\neq 0$일 때: 모든 실수 $x$에 대하여 이차부등식이 항상 성립하려면 $m+2>0$이고 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(m+2)^2-5(m+2)=(m+2)(m-3)<0$$\n따라서 $-2<m<3$이다. (이는 $m+2>0$을 만족한다.)\n①, ②에서 구하는 실수 $m$의 값의 범위는 $-2\\le m<3$이다.",
    "questionPlan": {
      "reason": "이차항 계수가 0이 되는 경계를 포함해 모든 실수에서 성립하는 부등식 조건을 푸는 순수 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "m=-2 경계 확인과 m>-2 판별식 분기만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 반전된 계수 $m+2$를 사용하여 이차항 계수가 $0$인 경계 $m=-2$를 빠뜨리지 않고 검증하게 했다.",
    "primaryMethod": "$m+2=0$일 때 $5>0$이 성립함을 먼저 보이고, $m+2>0$일 때 $D/4<0$을 푼다.",
    "decisiveStep": "두 결과를 합쳐 $-2\\le m<3$을 확정한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  }
];
