window.examTitle = "21_매산고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2021 매산고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "21_매산고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/21_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    1,
    2,
    2,
    4,
    3,
    5,
    1,
    3,
    2,
    5,
    3,
    4,
    4,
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식",
      "덧셈과 뺄셈"
    ],
    "content": "두 다항식 $A=3x^2-2x+1$, $B=x^2+5x-3$에 대하여 $2A-3B=ax^2+bx+c$일 때, $a+2b-c$의 값은? (단, $a$, $b$, $c$는 실수이다.) [3.9점]",
    "choices": [
      "$-24$",
      "$-38$",
      "$-40$",
      "$-42$",
      "$-46$"
    ],
    "answer": "⑤",
    "solution": "$2A-3B=2(3x^2-2x+1)-3(x^2+5x-3)=3x^2-19x+11$이다.\n따라서 $a=3$, $b=-19$, $c=11$이므로 $a+2b-c=3+2(-19)-11=-46$이다.",
    "questionPlan": {
      "reason": "다항식의 일차결합 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 동류항 계수를 비교해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2A-3B를 계산해 계수 a, b, c를 구한 뒤 a+2b-c를 계산하는 기본 문항이다.",
    "primaryMethod": "2(3x^2-2x+1)-3(x^2+5x-3)을 전개해 a=3, b=-19, c=11을 얻는다.",
    "decisiveStep": "-3B를 전개할 때 부호를 정확히 처리해 b=-19, c=11을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "나머지정리와 인수분해 > 곱셈 공식과 인수분해",
    "tags": [
      "인수분해",
      "세제곱의 차"
    ],
    "content": "$8x^3-27=(2x-a)(4x^2+bx+9)$가 $x$에 대한 항등식일 때, 두 상수 $a$, $b$에 대하여 $ab$의 값은? [3.9점]",
    "choices": [
      "$18$",
      "$15$",
      "$12$",
      "$9$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$8x^3-27=(2x)^3-3^3=(2x-3)(4x^2+6x+9)$이다.\n따라서 $a=3$, $b=6$이므로 $ab=3\\times 6=18$이다.",
    "questionPlan": {
      "reason": "세제곱의 차 인수분해 공식 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a^3-b^3=(a-b)(a^2+ab+b^2) 공식을 적용해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8x^3-27=(2x)^3-3^3을 인수분해 공식으로 전개해 계수를 비교하는 기본 문항이다.",
    "primaryMethod": "(2x)^3-3^3=(2x-3)(4x^2+6x+9) 공식으로 a=3, b=6을 구한다.",
    "decisiveStep": "일차항 계수 b가 2x·3=6임을 정확히 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 포물선과 직선의 위치 관계",
    "tags": [
      "이차함수",
      "직선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2+5x+2$의 그래프와 직선 $y=x+k$가 만나지 않도록 하는 정수 $k$의 최댓값은? [4.1점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$x^2+5x+2=x+k$, 즉 $x^2+4x+2-k=0$이 실근을 갖지 않아야 하므로 판별식 $D<0$이다.\n$\\dfrac{D}{4}=2^2-(2-k)=k+2<0 \\implies k<-2$\n따라서 정수 $k$의 최댓값은 $-3$이다.",
    "questionPlan": {
      "reason": "포물선과 직선이 만나지 않을 조건 D<0을 묻는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D/4<0에서 k<-2를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "만나지 않을 조건 D<0으로 k<-2를 얻고 최대 정수 -3을 구하는 기본 문항이다.",
    "primaryMethod": "x^2+4x+2-k=0의 판별식 D/4=k+2<0에서 k<-2를 구한다.",
    "decisiveStep": "만나지 않으므로 k=-2(접함)는 제외되어 최댓값이 -3임을 확인하는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 판별식",
    "tags": [
      "이차방정식",
      "판별식",
      "허근"
    ],
    "content": "다음 &lt;보기&gt;의 $x$에 대한 이차방정식 중 서로 다른 두 허근을 가지는 것만을 있는 대로 고른 것은? [4.1점]<br>&lt;보기&gt;<br>ㄱ. $x^2-2x+3=0$   ㄴ. $3x^2+4x+1=0$<br>ㄷ. $x^2+4x+4=0$   ㄹ. $2x^2-3x+2=0$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "각 이차방정식의 판별식 $D$를 계산하면\nㄱ. $\\dfrac{D}{4}=(-1)^2-3=-2<0$ (서로 다른 두 허근)\nㄴ. $\\dfrac{D}{4}=2^2-3\\cdot 1=1>0$ (서로 다른 두 실근)\nㄷ. $\\dfrac{D}{4}=2^2-4=0$ (중근)\nㄹ. $D=(-3)^2-4\\cdot 2\\cdot 2=9-16=-7<0$ (서로 다른 두 허근)\n따라서 서로 다른 두 허근을 가지는 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "reason": "네 이차방정식의 판별식 부호로 허근 여부를 가리는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 식의 D<0 여부를 확인해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4개 이차방정식의 판별식을 계산해 D<0인 방정식을 고르는 기본 문항이다.",
    "primaryMethod": "네 방정식의 판별식 D를 각각 계산해 D<0인 ㄱ, ㄹ을 고른다.",
    "decisiveStep": "각 보기의 판별식 부호를 D<0, D=0, D>0으로 정확히 분류하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "PARALLEL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "나머지정리와 인수분해 > 치환을 이용한 인수분해",
    "tags": [
      "인수분해",
      "치환"
    ],
    "content": "다항식 $P(x)=(x^2+4x+1)(x^2+4x+6)+6$을 $(x+a)^2(x^2+4x+b)$의 꼴로 인수분해할 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$x^2+4x=t$로 치환하면\n$P(x)=(t+1)(t+6)+6=t^2+7t+12=(t+4)(t+3)$\n$=(x^2+4x+4)(x^2+4x+3)=(x+2)^2(x^2+4x+3)$\n따라서 $a=2$, $b=3$이므로 $a+b=5$이다.",
    "questionPlan": {
      "reason": "공통부분 x^2+4x를 치환해 완전제곱 인수를 뽑아내는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "t=x^2+4x 치환 후 (t+4)(t+3)으로 인수분해해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^2+4x=t 치환으로 (t+4)(t+3)을 얻고 t+4=(x+2)^2이 됨을 인식하는 문항이다.",
    "primaryMethod": "x^2+4x=t로 치환해 t^2+7t+12=(t+4)(t+3)을 얻은 뒤 x^2+4x+4=(x+2)^2으로 정리한다.",
    "decisiveStep": "t+4=x^2+4x+4가 (x+2)^2이 됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 항등식",
    "tags": [
      "항등식",
      "계수비교법"
    ],
    "content": "$2x^4+x^3-3x^2+5x-2=(ax-1)(x+b)(x^2+cx+1)$이 $x$에 대한 항등식일 때, 세 실수 $a$, $b$, $c$에 대하여 $ab-c$의 값은? [4.3점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "우변의 $x^4$의 계수는 $a$, 상수항은 $-b$이므로 좌변과 비교하면 $a=2$, $-b=-2 \\implies b=2$이다.\n$(2x-1)(x+2)=2x^2+3x-2$이므로\n$(2x^2+3x-2)(x^2+cx+1)=2x^4+(2c+3)x^3+(3c)x^2+(3-2c)x-2$\n$x^3$의 계수를 비교하면 $2c+3=1 \\implies c=-1$이다.\n따라서 $ab-c=2\\cdot 2-(-1)=5$이다.",
    "questionPlan": {
      "reason": "사차식 항등식의 계수비교로 세 미정계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최고차항과 상수항으로 a, b를 먼저 정하고 x^3 계수로 c를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수 a=2와 상수항 -b=-2를 먼저 결정한 뒤 전개해 c=-1을 구하는 문항이다.",
    "primaryMethod": "x^4 계수에서 a=2, 상수항에서 b=2를 구한 뒤 (2x^2+3x-2)(x^2+cx+1)을 전개해 c=-1을 찾는다.",
    "decisiveStep": "a=2, b=2를 먼저 확정한 뒤 이차식의 곱으로 줄여 c를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 항등식과 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "항등식",
      "근과 계수의 관계"
    ],
    "content": "실수 $q$의 값에 관계없이 이차방정식 $x^2-2x+(p+3)q+p-1=0$의 두 근의 곱이 일정할 때, 이 이차방정식의 두 근 $\\alpha$, $\\beta$에 대하여 $\\alpha+\\beta$와 $\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}$를 두 근으로 하고 $x^2$의 계수가 $4$인 이차방정식을 $ax^2+bx+c=0$이라 하자. $a+b+c$의 값은? (단, $a$, $b$, $c$, $p$는 실수이다.) [4.4점]",
    "choices": [
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "두 근의 곱 $(p+3)q+p-1$이 $q$의 값에 관계없이 일정하므로 $p+3=0 \\implies p=-3$이다.\n이차방정식은 $x^2-2x-4=0$이므로 $\\alpha+\\beta=2$, $\\alpha\\beta=-4$이고,\n$\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac{2}{-4}=-\\dfrac{1}{2}$이다.\n$2$와 $-\\dfrac{1}{2}$을 두 근으로 하고 $x^2$의 계수가 $4$인 이차방정식은\n$4(x-2)\\left(x+\\dfrac{1}{2}\\right)=4\\left(x^2-\\dfrac{3}{2}x-1\\right)=4x^2-6x-4=0$\n따라서 $a=4$, $b=-6$, $c=-4$이므로 $a+b+c=4-6-4=-6$이다.",
    "questionPlan": {
      "reason": "상수항의 항등식 조건과 근과 계수의 관계를 결합한 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "p=-3을 구해 두 근의 합과 곱을 얻고 새 이차방정식을 세워 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 곱이 q에 무관하다는 조건으로 p=-3을 정한 뒤 새 두 근 2와 -1/2로 이차방정식을 세우는 문항이다.",
    "primaryMethod": "q의 계수 p+3=0에서 p=-3을 구하고 두 근 2, -1/2로 4(x-2)(x+1/2)=0을 전개한다.",
    "decisiveStep": "두 근의 곱 (p+3)q+p-1이 일정하려면 q의 계수 p+3=0이어야 함을 세우는 단계",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "방정식 > 연립이차방정식",
    "tags": [
      "연립방정식",
      "대칭식"
    ],
    "content": "연립방정식 $\\begin{cases}ax+y=8\\\\x-y=1\\end{cases}$의 해가 연립방정식 $\\begin{cases}x+y=b\\\\x^2+y^2=13\\end{cases}$을 만족시킬 때, 두 실수 $a$, $b$에 대하여 $ab$의 값은? (단, $b>0$) [4.3점]",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$4$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$x-y=1$과 $x^2+y^2=13$에서 $(x-y)^2=x^2+y^2-2xy \\implies 1=13-2xy \\implies xy=6$이다.\n$(x+y)^2=x^2+y^2+2xy=13+12=25$이고 $b=x+y>0$이므로 $b=5$이다.\n$x-y=1$과 $x+y=5$를 연립하면 $x=3$, $y=2$이다.\n$ax+y=8$에 대입하면 $3a+2=8 \\implies a=2$이다.\n따라서 $ab=2\\times 5=10$이다.",
    "questionPlan": {
      "reason": "두 연립방정식이 공통 해를 가질 때 미지수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x-y=1과 x^2+y^2=13에서 x+y=5를 먼저 구해 x, y, a를 찾아 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 a가 없는 식 x-y=1과 x^2+y^2=13을 먼저 연립해 xy=6, x+y=5를 구한 뒤 a를 역산하는 문항이다.",
    "primaryMethod": "x-y=1, x^2+y^2=13에서 xy=6과 b=x+y=5를 구한 뒤 x=3, y=2를 ax+y=8에 대입한다.",
    "decisiveStep": "두 연립방정식에서 미지수 a가 없는 조건 x-y=1, x^2+y^2=13을 먼저 묶어 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_PARAMETER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 음수의 제곱근과 켤레복소수 성질",
    "tags": [
      "복소수",
      "음수의 제곱근",
      "보기"
    ],
    "content": "$0$이 아닌 두 실수 $x$, $y$에 대하여 다음 &lt;보기&gt; 중 옳은 것의 개수는? [4.4점]<br>&lt;보기&gt;<br>ㄱ. $\\dfrac{\\sqrt{x}}{\\sqrt{y}}=-\\sqrt{\\dfrac{x}{y}}$이면 $x>0$, $y<0$이다.<br>ㄴ. $x<0<y$일 때, $\\sqrt{x^2}-\\sqrt{(x-y)^2}=y$이다.<br>ㄷ. $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$이면 $\\dfrac{\\sqrt{x}}{\\sqrt{y}}=\\sqrt{\\dfrac{x}{y}}$이다.<br>ㄹ. 복소수 $z$에 대하여 $z=-\\overline{z}$이면 $z$는 순허수이다.",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "ㄱ. $x, y\\neq 0$이고 $\\dfrac{\\sqrt{x}}{\\sqrt{y}}=-\\sqrt{\\dfrac{x}{y}}$이면 $x>0$, $y<0$이다. (참)\nㄴ. $x<0<y$이므로 $x-y<0$이다. 따라서 $\\sqrt{x^2}-\\sqrt{(x-y)^2}=-x-(y-x)=-y$이다. (거짓)\nㄷ. $x, y\\neq 0$이고 $\\sqrt{x}\\sqrt{y}=-\\sqrt{xy}$이면 $x<0$, $y<0$이므로 $\\dfrac{\\sqrt{x}}{\\sqrt{y}}=\\sqrt{\\dfrac{x}{y}}$가 성립한다. (참)\nㄹ. $z=0$일 때도 $z=-\\overline{z}$가 성립하지만 $0$은 순허수가 아니다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ으로 $2$개이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 부호 조건과 0 반례를 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "네 명제의 부호·경계 조건(z=0 반례)을 각각 검증해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x, y≠0 조건에서 음수 제곱근의 부호 판별과 z=-z̄에서 z=0 반례를 가려내는 문항이다.",
    "primaryMethod": "음수의 제곱근 성질과 z=0 반례 여부를 하나씩 점검해 참인 명제의 개수를 센다.",
    "decisiveStep": "ㄷ에서 x<0, y<0일 때 분모·분자의 i가 약분되어 등식이 성립함과 ㄹ의 z=0 반례를 짚는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_REALS"
    ],
    "integrationPattern": "PARALLEL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 음수의 제곱근의 곱셈",
    "tags": [
      "복소수",
      "음수의 제곱근",
      "i의 거듭제곱"
    ],
    "content": "양수 $a_1$, $a_2$, $\\cdots$, $a_{2025}$에 대하여 $a_1a_2\\cdots a_{2025}=625$일 때, $\\sqrt{-a_1}\\sqrt{-a_2}\\cdots\\sqrt{-a_{2025}}$의 값은? (단, $i=\\sqrt{-1}$) [4.3점]",
    "choices": [
      "$-25i$",
      "$25i$",
      "$-25$",
      "$25$",
      "$125i$"
    ],
    "answer": "②",
    "solution": "각 항이 양수 $a_k$에 대하여 $\\sqrt{-a_k}=\\sqrt{a_k}i$이므로\n$\\sqrt{-a_1}\\sqrt{-a_2}\\cdots\\sqrt{-a_{2025}}=\\sqrt{a_1a_2\\cdots a_{2025}}\\cdot i^{2025}$\n$2025=4\\times 506+1$이므로 $i^{2025}=i$이고, $\\sqrt{625}=25$이다.\n따라서 구하는 값은 $25i$이다.",
    "questionPlan": {
      "reason": "2025개의 음수의 제곱근의 곱을 i의 거듭제곱으로 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "√(-a_k)=√a_k·i로 분리해 i^2025=i를 계산하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "√(-a)=√a·i로 고쳐 2025개의 i의 곱을 4로 나눈 나머지로 처리하는 문항이다.",
    "primaryMethod": "√(-a_k)=√a_k·i로 바꾼 뒤 √(625)·i^2025를 계산한다.",
    "decisiveStep": "i가 2025번 곱해져 i^2025=i가 됨을 4로 나눈 나머지로 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_PARAMETER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 거듭제곱과 주기성",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성",
      "보기"
    ],
    "content": "자연수 $n$에 대하여 $f(n)=\\left(\\dfrac{1-i}{1+i}\\right)^n+\\left(\\dfrac{1+i}{1-i}\\right)^{n+3}$이라 할 때, 다음 &lt;보기&gt; 중 옳은 것의 개수는? (단, $i=\\sqrt{-1}$) [4.6점]<br>&lt;보기&gt;<br>ㄱ. $f(2025)=1-i$<br>ㄴ. $f(1)+f(2)+f(3)+\\cdots+f(99)=-1+i$<br>ㄷ. 모든 자연수 $n$에 대하여 $f(n)+f(n+2)=0$이다.<br>ㄹ. $f(1)f(2)+f(3)f(4)=-4i$<br>ㅁ. 모든 자연수 $n$에 대하여 $\\{f(n)\\}^2=-2i$이다.",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{1-i}{1+i}=-i$, $\\dfrac{1+i}{1-i}=i$이므로 $f(n)=(-i)^n+i^{n+3}=(-i)^n-i^{n-1}$이다.\n$n=1, 2, 3, 4$일 때 값을 구하면\n$f(1)=-i+1=1-i$, $f(2)=-1+i$, $f(3)=i-1=-1+i$, $f(4)=1-i$\n이고 $f(n)$은 주기가 $4$이다.\nㄱ. $2025=4\\times 506+1$이므로 $f(2025)=f(1)=1-i$이다. (참)\nㄴ. $f(1)+f(2)+f(3)+f(4)=0$이고 $99=4\\times 24+3$이므로 합은 $f(1)+f(2)+f(3)=(1-i)+(-1+i)+(-1+i)=-1+i$이다. (참)\nㄷ. $f(1)+f(3)=0$, $f(2)+f(4)=0$이므로 모든 자연수 $n$에 대하여 $f(n)+f(n+2)=0$이다. (참)\nㄹ. $f(1)f(2)+f(3)f(4)=(1-i)(-1+i)+(-1+i)(1-i)=2i+2i=4i$이다. (거짓)\nㅁ. $(1-i)^2=-2i$이고 $(-1+i)^2=-2i$이므로 항상 $\\{f(n)\\}^2=-2i$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㅁ으로 $4$개이다.",
    "questionPlan": {
      "reason": "주기 4인 복소수 수열 f(n)에 관한 다섯 명제의 참거짓을 판별하는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1)~f(4)를 계산해 주기 4와 f(n)+f(n+2)=0을 확인하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(-i)^n+i^(n+3)의 첫 4항을 구해 주기 4와 대칭성 f(n)+f(n+2)=0을 파악하고 5개 보기를 모두 검증하는 발전 문항이다.",
    "primaryMethod": "f(1)=1-i, f(2)=-1+i, f(3)=-1+i, f(4)=1-i를 구해 주기 4의 성질을 각 보기에 적용한다.",
    "decisiveStep": "f(1)=f(4)=1-i, f(2)=f(3)=-1+i의 부호 패턴과 합 0을 정확히 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 나머지정리와 인수정리",
    "tags": [
      "나머지정리",
      "인수정리"
    ],
    "content": "다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지는 $3$이고, $x+1$로 나누었을 때의 나머지는 $-3$이다. $(x^2+2)P(x)$를 $x^2-x-2$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값을 $m$이라 하자. 다항식 $Q(x)=x^3-nx^2+2x+8$에 대하여 $Q(x+1)$이 $x-1$로 나누어떨어질 때, $m+n$의 값은? (단, $n$은 상수이다.) [4.6점]",
    "choices": [
      "$28$",
      "$30$",
      "$32$",
      "$34$",
      "$36$"
    ],
    "answer": "③",
    "solution": "$P(2)=3$, $P(-1)=-3$이다.\n$x^2-x-2=(x-2)(x+1)$이므로 $R(x)=ax+b$라 하면\n$x=2$일 때 $(2^2+2)P(2)=6\\cdot 3=18=2a+b$\n$x=-1$일 때 $((-1)^2+2)P(-1)=3\\cdot(-3)=-9=-a+b$\n두 식을 빼면 $3a=27 \\implies a=9$, $b=0$이므로 $R(x)=9x$, $m=R(3)=27$이다.\n또 $Q(x+1)$이 $x-1$로 나누어떨어지므로 $Q(2)=0$이다.\n$Q(2)=8-4n+4+8=20-4n=0 \\implies n=5$\n따라서 $m+n=27+5=32$이다.",
    "questionPlan": {
      "reason": "곱해진 다항식의 나머지정리와 평행이동 다항식의 인수정리를 결합한 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(x)=9x로 m=27을 구하고 Q(2)=0으로 n=5를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "P(2), P(-1)을 이용해 (x^2+2)P(x)의 나머지를 구하고 Q(x+1)의 x-1 인수정리로 Q(2)=0을 적용하는 문항이다.",
    "primaryMethod": "R(2)=6P(2)=18, R(-1)=3P(-1)=-9로 R(x)=9x를 구하고 Q(2)=0에서 n=5를 찾는다.",
    "decisiveStep": "Q(x+1)이 x-1로 나누어떨어지는 조건을 Q(2)=0으로 정확히 해석하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "PARALLEL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 다항식 항등식의 차수와 인수정리",
    "tags": [
      "다항식",
      "항등식",
      "인수정리"
    ],
    "content": "다항식 $f(x)$가 모든 실수 $x$에 대하여 $f(x^2)=x^3f(x+1)-3x^4+3x^2$을 만족시킬 때, $f(3)$의 값은? [4.7점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$9$",
      "$12$"
    ],
    "answer": "④",
    "solution": "주어진 식에 $x=0$을 대입하면 $f(0)=0$이다.\n$x=1$을 대입하면 $f(1)=f(2)$이고, $x=-1$을 대입하면 $f(1)=-f(0)=0$이므로 $f(1)=0$, $f(2)=0$이다.\n영다항식은 주어진 등식을 만족시키지 않는다. $f(x)$는 서로 다른 세 근 $0,1,2$를 가지므로 차수 $n$은 $3$ 이상이다. 양변의 차수를 비교하면 $2n=n+3$이므로 $n=3$이다.\n따라서 $f(x)=ax(x-1)(x-2)$ (단, $a\\neq 0$)로 놓을 수 있다.\n양변에 $x=2$를 대입하면 $f(4)=8f(3)-48+12=8f(3)-36$이다.\n$f(4)=24a$, $f(3)=6a$이므로 $24a=48a-36 \\implies 24a=36 \\implies a=\\dfrac{3}{2}$이다.\n그러므로 $f(3)=6\\times\\dfrac{3}{2}=9$이다.",
    "questionPlan": {
      "reason": "다항식 항등식의 차수 결정과 수치대입 인수정리로 삼차식을 확정하는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 3과 세 근 0, 1, 2를 찾은 뒤 x=2 대입으로 최고차항 계수를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2n=n+3으로 f(x)가 삼차식임을 먼저 밝히고 x=0, 1, -1 대입으로 세 근 0, 1, 2를 구한 뒤 x=2로 계수를 확정하는 고난도 문항이다.",
    "primaryMethod": "차수 비교로 3차식을 밝히고 x=0, 1, -1 대입으로 f(x)=ax(x-1)(x-2)를 세워 x=2를 대입한다.",
    "decisiveStep": "x=0, 1, -1 대입으로 f(0)=f(1)=f(2)=0을 끌어내어 f(x)=ax(x-1)(x-2)로 설정하는 단계",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 항등식과 수치대입법",
    "tags": [
      "항등식",
      "수치대입법",
      "짝수차 계수의 합"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $(x^2-4x-2)^5=a_{10}(x-2)^{10}+a_9(x-2)^9+\\cdots+a_1(x-2)+a_0$이 성립할 때, $5^5a_{10}+5^4a_8+5^3a_6+5^2a_4+5a_2+a_0$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_{10}$은 상수이다.) [4.6점]",
    "choices": [
      "$-32$",
      "$-16$",
      "$-8$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$x-2=t$로 치환하면 $x^2-4x-2=(x-2)^2-6=t^2-6$이므로\n$(t^2-6)^5=a_{10}t^{10}+a_9t^9+\\cdots+a_1t+a_0$\n양변에 $t=\\sqrt{5}$를 대입하면 $(5-6)^5=-1=5^5a_{10}+5^4a_8+\\cdots+a_0+\\sqrt{5}(5^4a_9+\\cdots+a_1)$\n양변에 $t=-\\sqrt{5}$를 대입하면 $(5-6)^5=-1=5^5a_{10}+5^4a_8+\\cdots+a_0-\\sqrt{5}(5^4a_9+\\cdots+a_1)$\n두 식을 더하여 $2$로 나누면 $5^5a_{10}+5^4a_8+5^3a_6+5^2a_4+5a_2+a_0=-1$이다.",
    "questionPlan": {
      "reason": "짝수차 계수에 거듭제곱 가중치가 붙은 항등식 계수 합을 구하는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "t=x-2 치환 후 t=±√5를 대입해 두 식을 더해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x-2=t로 치환하고 5^k 가중치를 만들기 위해 t=±√5를 대입하여 홀수차 항을 소거하는 발전 문항이다.",
    "primaryMethod": "t=x-2로 치환한 뒤 t=√5와 t=-√5를 대입해 두 식을 더하고 2로 나눈다.",
    "decisiveStep": "5^k 계수 합을 얻기 위해 t=±√5를 대입할 생각을 떠올리는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 삼변수 이차식의 최솟값",
    "tags": [
      "이차함수",
      "최솟값",
      "문자 소거"
    ],
    "content": "다음 두 조건을 모두 만족시키는 세 실수 $x$, $y$, $z$에 대하여 $x^2+y^2+z^2$의 최솟값은? [4.6점]<br>&lt;보기&gt;<br>조건 1) $x+y+z=6$<br>조건 2) $2x+y=8$",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "①",
    "solution": "두 식을 빼면 $x-z=2 \\implies x=z+2$이고, $y=8-2x=8-2(z+2)=4-2z$이다.\n이를 $x^2+y^2+z^2$에 대입하면\n$x^2+y^2+z^2=(z+2)^2+(4-2z)^2+z^2=6z^2-12z+20=6(z-1)^2+14$\n$z$는 실수이므로 $z=1$일 때 최솟값은 $14$이다.",
    "questionPlan": {
      "reason": "두 일차 조건식으로 삼변수 이차식을 한 문자로 정리해 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x, y를 z로 나타낸 뒤 이차식 표준형으로 변형해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식에서 x, y를 z의 일차식으로 소거해 6(z-1)^2+14의 최솟값을 구하는 문항이다.",
    "primaryMethod": "x=z+2, y=4-2z를 대입해 6(z-1)^2+14의 최솟값 14를 구한다.",
    "decisiveStep": "두 조건식에서 x, y를 모두 z에 관한 식으로 나타내어 일변수 이차함수로 바꾸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "단답형"
    ],
    "content": "이차방정식 $4x^2-8x+7=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\alpha+1)(\\beta+1)$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$\\dfrac{19}{4}$",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{7}{4}$이다.\n$(\\alpha+1)(\\beta+1)=\\alpha\\beta+(\\alpha+\\beta)+1=\\dfrac{7}{4}+2+1=\\dfrac{19}{4}$",
    "questionPlan": {
      "reason": "근과 계수의 관계 기본 계산 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 두 근의 합과 곱을 대입해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(α+1)(β+1)을 전개해 근과 계수의 관계를 적용하는 기본 단답형 문항이다.",
    "primaryMethod": "α+β=2, αβ=7/4를 αβ+(α+β)+1에 대입한다.",
    "decisiveStep": "전개식 αβ+(α+β)+1에 합과 곱을 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 함수방정식과 제한 범위 최대·최소",
    "tags": [
      "이차함수",
      "연립",
      "최댓값",
      "최솟값",
      "단답형"
    ],
    "content": "이차함수 $f(x)$가 모든 실수 $x$에 대하여 $f(x-1)+2f(1-x)=3x^2-10x+13$을 만족시킨다. $-3\\le x\\le 1$에서 함수 $f(x)$의 최댓값과 최솟값의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$x-1=t$로 치환하면 $1-x=-t$, $x=t+1$이므로\n$f(t)+2f(-t)=3(t+1)^2-10(t+1)+13=3t^2-4t+6$\n$t$ 대신 $-t$를 대입하면 $f(-t)+2f(t)=3t^2+4t+6$이다.\n둘째 식의 $2$배에서 첫째 식을 빼면 $3f(t)=3t^2+12t+6 \\implies f(t)=t^2+4t+2$이다.\n따라서 $f(x)=x^2+4x+2=(x+2)^2-2$이고, $-3\\le x\\le 1$에서\n$x=-2$일 때 최솟값 $-2$, $x=1$일 때 최댓값 $7$이므로 그 합은 $-2+7=5$이다.",
    "questionPlan": {
      "reason": "f(t)와 f(-t)의 함수방정식을 연립해 이차함수를 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x-1=t 치환 후 f(-t)를 소거해 f(x)를 구하고 제한 범위 최대·최소를 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x-1)과 f(1-x)를 f(t)와 f(-t)로 치환한 뒤 t→-t 대입으로 연립해 f(x)를 결정하는 문항이다.",
    "primaryMethod": "x-1=t로 치환하고 t 대신 -t를 대입한 식을 연립해 f(x)=x^2+4x+2를 구한다.",
    "decisiveStep": "x-1=t 치환으로 f(t)와 f(-t)의 대칭 꼴을 만들어 연립하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > ω의 거듭제곱 합",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성",
      "단답형"
    ],
    "content": "다항식 $f(x)=1+x+x^2+x^3+\\cdots+x^{1000}$에 대하여 $f\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)$의 값을 유리수 $a$, $b$, $c$, $d$에 대하여 $a+b\\sqrt{3}+i(c+d\\sqrt{3})$의 꼴로 나타낼 때, $12(a^2+b^2+c^2+d^2)$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [6점]",
    "choices": [],
    "answer": "$6$",
    "solution": "$\\omega=\\dfrac{-1+\\sqrt{3}i}{2}$라 하면 $\\omega^2+\\omega+1=0$이고 $\\omega^3=1$이다.\n$f(\\omega)=1+\\omega+\\omega^2+\\cdots+\\omega^{1000}$은 총 $1001$개의 항으로 이루어져 있고 $1001=3\\times 333+2$이므로\n$f(\\omega)=1+\\omega=1+\\dfrac{-1+\\sqrt{3}i}{2}=\\dfrac{1}{2}+\\dfrac{\\sqrt{3}}{2}i$\n따라서 $a=\\dfrac{1}{2}$, $b=0$, $c=0$, $d=\\dfrac{1}{2}$이므로 $12(a^2+b^2+c^2+d^2)=12\\left(\\dfrac{1}{4}+\\dfrac{1}{4}\\right)=6$이다.",
    "questionPlan": {
      "reason": "삼차방정식 x^3=1의 허근의 1001항 합을 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ω^3=1과 1+ω+ω^2=0으로 1001항을 3으로 나눈 나머지로 축약해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(-1+√3i)/2가 ω^3=1의 허근임을 파악해 1001개 항 중 마지막 2개 항만 남기는 단답형 문항이다.",
    "primaryMethod": "ω=(-1+√3i)/2에 대해 1+ω+ω^2=0을 이용해 f(ω)=1+ω를 구한다.",
    "decisiveStep": "1001=3×333+2이므로 3개씩 묶고 1+ω만 남음을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "이차방정식과 이차함수 > 포물선 내접 직사각형과 조건부 최솟값",
    "tags": [
      "이차함수",
      "직사각형",
      "둘레",
      "최솟값",
      "서술형"
    ],
    "content": "제1사분면 위의 두 점 $A$, $D$가 이차함수 $y=-x^2+10x$의 그래프 위에 놓여 있고 변 $BC$가 $x$축 위에 놓여 있는 직사각형 $ABCD$의 둘레의 길이가 최대일 때, 점 $P(a, 0)$은 변 $BC$ 위를 움직이고 있다. $a+b=8$을 만족시키는 실수 $a$, $b$에 대하여 $a^2+3b^2$의 최솟값을 구하고, 그 과정을 서술하시오. [10점]<br>(그림은 둘레가 최대가 되기 전의 한 예이다.)",
    "choices": [],
    "answer": "$48$",
    "solution": "이차함수 $y=-x^2+10x=-(x-5)^2+25$의 대칭축이 $x=5$이므로 $C(5+t, 0)$, $B(5-t, 0)$ ($0<t<5$)라 하자.\n직사각형의 가로 길이는 $2t$, 세로 길이는 $-(5+t)^2+10(5+t)=25-t^2$이므로 둘레의 길이 $L$은\n$L=2(2t+25-t^2)=-2(t-1)^2+52$\n따라서 $t=1$일 때 둘레가 최대이고, 이때 $B(4, 0)$, $C(6, 0)$이므로 $4\\le a\\le 6$이다.\n$a+b=8$에서 $b=8-a$를 대입하면\n$a^2+3b^2=a^2+3(8-a)^2=4a^2-48a+192=4(a-6)^2+48$\n$4\\le a\\le 6$에서 $a=6$이 범위에 속하므로 구하는 최솟값은 $48$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "21_매산고_1학기_중간_고1_유사3_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "둘레 최댓값 시점의 선분 BC 범위 4<=a<=6을 구한 뒤 이차식 최솟값 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 내접 직사각형의 둘레가 최대일 때 t=1을 구해 4<=a<=6 범위를 확정한 뒤 4(a-6)^2+48의 최솟값을 구하는 복합 서술형 문항이다.",
    "primaryMethod": "대칭축 x=5에서 B(5-t,0), C(5+t,0)으로 둘레를 최대화하는 t=1을 구해 4<=a<=6을 얻는다.",
    "decisiveStep": "둘레 최대 조건 t=1로부터 점 P의 x좌표 범위 4<=a<=6을 먼저 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/21_매산고_1학기_중간_고1_유사3/q19-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-044",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "이차방정식과 이차함수 > 절댓값 이차함수와 직선의 교점",
    "tags": [
      "이차함수",
      "직선",
      "교점",
      "삼각형 넓이",
      "서술형"
    ],
    "content": "두 함수 $f(x)=-x+k$, $g(x)=\\begin{cases}-x^2+9x-8 & (1\\le x\\le 8)\\\\x^2-9x+8 & (x<1\\text{ 또는 }x>8)\\end{cases}$에 대하여 $y=f(x)$와 $y=g(x)$의 그래프가 서로 다른 세 점에서 만날 때, 세 교점을 $x$좌표가 작은 것부터 차례로 $A$, $B$, $C$라 하고, $y=g(x)$의 그래프가 $x$축과 만나는 두 점을 $x$좌표가 작은 것부터 차례로 $P$, $Q$라 하자. 삼각형 $ABP$의 넓이가 최대가 되도록 하는 $k$의 값과 그때의 삼각형 $ABP$의 넓이의 합을 구하고, 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$65$",
    "solution": "$y=g(x)$가 $x$축과 만나는 두 점은 $x^2-9x+8=(x-1)(x-8)=0$에서 $P(1, 0)$, $Q(8, 0)$이다.\n교점의 개수는 $g(x)+x=k$의 서로 다른 실근의 개수와 같다. $g(x)+x$는 구간 $x\\le1$에서 $1$까지 감소하고, $1\\le x\\le5$에서 $17$까지 증가한다. 이어서 $5\\le x\\le8$에서 $8$까지 감소하고 $x\\ge8$에서 다시 증가한다. 따라서 $k<1, k=1, 1<k<8, k=8, 8<k<17, k=17, k>17$일 때 교점의 개수는 차례로 $0,1,2,3,4,3,2$이다.<br>기울기가 $-1$인 직선 $y=-x+k$가 $y=g(x)$의 그래프와 서로 다른 세 점에서 만나는 경우는 다음 두 가지이다.\n(i) 직선이 점 $Q(8, 0)$을 지날 때: $k=8$.\n$x<1$에서 $x^2-9x+8=-x+8 \\implies x(x-8)=0$이므로 $A(0, 8)$,\n$1\\le x\\le 8$에서 $-x^2+9x-8=-x+8 \\implies (x-2)(x-8)=0$이므로 $B(2, 6)$, $C(8, 0)$이다.\n$\\overline{AB}=2\\sqrt{2}$이고 $P(1, 0)$에서 직선 $x+y-8=0$까지의 거리는 $\\dfrac{|1-8|}{\\sqrt{2}}=\\dfrac{7}{\\sqrt{2}}$이므로 넓이는 $\\dfrac{1}{2}\\cdot 2\\sqrt{2}\\cdot\\dfrac{7}{\\sqrt{2}}=7$이다.\n(ii) 직선이 $1\\le x\\le 8$의 위로 볼록한 그래프 $y=-x^2+9x-8$에 접할 때:\n$-x^2+9x-8=-x+k \\implies x^2-10x+8+k=0$의 판별식 $\\dfrac{D}{4}=25-(8+k)=0 \\implies k=17$이다.\n이때 접점은 $B(5, 12)$이고, $x<1$에서 $x^2-9x+8=-x+17 \\implies (x-9)(x+1)=0$이므로 $A(-1, 18)$이다.\n$\\overline{AB}=6\\sqrt{2}$이고 $P(1, 0)$에서 직선 $x+y-17=0$까지의 거리는 $\\dfrac{|1-17|}{\\sqrt{2}}=8\\sqrt{2}$이므로 넓이는 $\\dfrac{1}{2}\\cdot 6\\sqrt{2}\\cdot 8\\sqrt{2}=48$이다.\n$48>7$이므로 넓이가 최대일 때는 $k=17$, 최댓값은 $48$이다.\n따라서 구하는 합은 $17+48=65$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "교점은 매개변수에 따라 두 가지로 달라지며 각 구간의 식과 점의 순서가 주어져 있다."
    },
    "solutionPlan": {
      "reason": "세 점 교차 조건(Q 통과, 접함) 두 경우의 삼각형 ABP 넓이를 각각 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=|x^2-9x+8|과 y=-x+k가 세 점에서 만나는 두 경우(Q 통과 k=8, 접선 k=17)를 분류하고 점과 직선 사이 거리로 삼각형 넓이를 비교하는 고난도 서술형 문항이다.",
    "primaryMethod": "세 교점이 생기는 k=8(Q 통과)과 k=17(접함) 두 경우를 분류해 각각 △ABP의 넓이 7과 48을 구한다.",
    "decisiveStep": "서로 다른 세 점에서 만나는 경우가 k=8과 k=17 두 경우뿐임을 그래프로 분류하는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_PIECEWISE",
      "COND_THREE_INTERSECTIONS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-044",
    "problemTypeKey": null,
    "templateKey": null
  }
];
