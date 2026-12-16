window.examTitle = "21_매산여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2021 매산여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "21_매산여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/21_매산여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100.7,
  "ans_seq": [
    2,
    1,
    3,
    1,
    3,
    5,
    4,
    5,
    4,
    2,
    5,
    4,
    1,
    3,
    2,
    5,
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 나눗셈",
    "tags": [
      "다항식",
      "나눗셈",
      "몫과 나머지"
    ],
    "content": "두 상수 $a$, $b$에 대하여 다항식 $P(x)=x^3+ax^2+2x+b$를 $x^2-2x+3$으로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)$라 하자. $Q(0)=3$이고 $R(x)=5x-5$일 때, $a+b+Q(1)$의 값은? [3.9점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$P(x)$는 삼차식이고 나누는 식 $x^2-2x+3$은 이차식이므로 몫 $Q(x)$는 최고차항의 계수가 $1$인 일차식이다.\n$Q(0)=3$이므로 $Q(x)=x+3$이다.\n나눗셈의 항등식에 의하여\n$P(x)=(x^2-2x+3)(x+3)+(5x-5)$\n$=x^3+x^2-3x+9+5x-5$\n$=x^3+x^2+2x+4$\n따라서 $a=1$, $b=4$이고 $Q(1)=1+3=4$이므로\n$a+b+Q(1)=1+4+4=9$이다.",
    "questionPlan": {
      "reason": "순수 다항식 나눗셈 역산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대수적 전개만으로 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "Q(0)=3과 나머지 R(x)로부터 몫 Q(x)를 먼저 확정해 다항식 P(x)의 계수 a, b를 역산하는 기본 문항이다.",
    "primaryMethod": "몫 Q(x)=x+3을 먼저 세운 뒤 항등식 P(x)=(x^2-2x+3)(x+3)+5x-5를 전개하여 계수를 비교한다.",
    "decisiveStep": "최고차항 계수와 Q(0)=3을 결합해 Q(x)=x+3을 즉시 결정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIV_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식",
    "tags": [
      "항등식",
      "조립제법",
      "내림차순"
    ],
    "content": "등식 $2x^3-9x^2+15x-7=a(x-2)^3+b(x-2)^2+c(x-2)+d$가 $x$의 값에 관계없이 항상 성립할 때, 상수 $a$, $b$, $c$, $d$에 대하여 $a+2b-c+3d$의 값은? [3.9점]",
    "choices": [
      "$14$",
      "$12$",
      "$10$",
      "$8$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$t=x-2$로 놓으면 $x=t+2$이므로 주어진 다항식에 대입하면\n$2(t+2)^3-9(t+2)^2+15(t+2)-7$\n$=2(t^3+6t^2+12t+8)-9(t^2+4t+4)+15t+30-7$\n$=2t^3+(12-9)t^2+(24-36+15)t+(16-36+30-7)$\n$=2t^3+3t^2+3t+3$\n$=2(x-2)^3+3(x-2)^2+3(x-2)+3$\n따라서 $a=2$, $b=3$, $c=3$, $d=3$이므로\n$a+2b-c+3d=2+6-3+9=14$이다.",
    "questionPlan": {
      "reason": "순수 항등식 계수 비교 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환 전개 또는 연속 조립제법으로 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "t=x-2 치환 또는 연속 조립제법으로 (x-2)의 거듭제곱 꼴 계수를 구한 뒤 가중합을 계산하는 기본 문항이다.",
    "primaryMethod": "t=x-2로 치환하여 2(t+2)^3-9(t+2)^2+15(t+2)-7을 전개해 a, b, c, d를 구한다.",
    "decisiveStep": "x=t+2 대입 후 각 차수별 계수를 구해 a=2, b=3, c=3, d=3을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "삼차식으로 나눈 나머지"
    ],
    "content": "$x$에 대한 다항식 $f(x)$를 $(x-1)^2$으로 나누었을 때의 나머지는 $3x-1$이고, $x+2$로 나누었을 때의 나머지는 $20$이다. $f(x)$를 $(x-1)^2(x+2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)-R(0)$의 값은? [5점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "③",
    "solution": "$f(x)$를 $(x-1)^2(x+2)$로 나누었을 때의 몫을 $Q(x)$라 하면 나머지 $R(x)$는 이차 이하의 다항식이다.\n$f(x)=(x-1)^2(x+2)Q(x)+R(x)$\n$f(x)$를 $(x-1)^2$으로 나누었을 때의 나머지가 $3x-1$이므로 $R(x)$를 $(x-1)^2$으로 나누었을 때의 나머지도 $3x-1$이다.\n따라서 상수 $a$에 대하여 $R(x)=a(x-1)^2+3x-1$로 놓을 수 있다.\n한편 $f(-2)=20$이므로\n$R(-2)=a(-3)^2+3(-2)-1=9a-7=20$\n$9a=27$에서 $a=3$이다.\n그러므로 $R(x)=3(x-1)^2+3x-1=3x^2-3x+2$이고,\n$R(3)=3(9)-3(3)+2=20$, $R(0)=2$이므로\n$R(3)-R(0)=20-2=18$이다.",
    "questionPlan": {
      "reason": "순수 나머지정리 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차식 나머지 표현과 나머지정리로 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(x-1)^2으로 나눈 나머지 조건으로 R(x)=a(x-1)^2+3x-1을 세운 뒤 R(-2)=20으로 a를 결정해 R(3)-R(0)을 구하는 발전 문항이다.",
    "primaryMethod": "삼차식으로 나눈 나머지 R(x)를 a(x-1)^2+3x-1로 두고 f(-2)=20을 대입해 a를 결정한다.",
    "decisiveStep": "R(x)를 (x-1)^2으로 나눈 나머지가 3x-1임을 이용해 미지수 1개 식으로 줄이는 단계이다.",
    "crossConceptKeys": [
      "CC_DIV_ALGORITHM_NESTED"
    ],
    "conditionKeys": [
      "COND_REMAINDER_QUADRATIC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "치환",
      "사차식"
    ],
    "content": "다음 중 다항식 $(x+1)(x+3)(x+4)(x+12)+8x^2$의 인수인 것은? [4.3점]",
    "choices": [
      "$x^2+9x+12$",
      "$x^2+7x+12$",
      "$x^2+10x+12$",
      "$x^2+13x+12$",
      "$x^2+8x+12$"
    ],
    "answer": "①",
    "solution": "상수항의 곱이 같도록 두 개씩 짝을 지어 전개하면\n$(x+1)(x+12)(x+3)(x+4)+8x^2$\n$=(x^2+13x+12)(x^2+7x+12)+8x^2$\n$t=x^2+12$로 치환하면\n$(t+13x)(t+7x)+8x^2$\n$=t^2+20xt+91x^2+8x^2$\n$=t^2+20xt+99x^2$\n$=(t+9x)(t+11x)$\n$=(x^2+9x+12)(x^2+11x+12)$\n따라서 주어진 다항식의 인수는 $x^2+9x+12$이다.",
    "questionPlan": {
      "reason": "순수 다항식 인수분해 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝짓기와 치환을 통한 인수분해로 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항의 곱이 12로 같도록 (x+1)(x+12)와 (x+3)(x+4)를 짝지어 전개한 뒤 x^2+12를 치환하여 인수분해하는 문항이다.",
    "primaryMethod": "상수항의 곱이 12인 쌍으로 묶어 전개한 뒤 t=x^2+12로 치환하여 t^2+20xt+99x^2을 인수분해한다.",
    "decisiveStep": "x^2+12를 공통부분으로 보고 x에 대한 이차식처럼 인수분해하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PAIR_SUBSTITUTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수의 연산",
    "tags": [
      "복소수",
      "켤레복소수",
      "순허수"
    ],
    "content": "실수부분과 허수부분이 모두 $0$이 아닌 복소수 $z$에 대하여 다음 &lt;보기&gt; 중 항상 순허수인 것의 개수는? (단, $\\overline{z}$는 $z$의 켤레복소수이고, $i=\\sqrt{-1}$이다.) [3.6점]<br><br>&lt;보기&gt;<br>ㄱ. $z-\\overline{z}$<br>ㄴ. $z^2-(\\overline{z})^2$<br>ㄷ. $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}$<br>ㄹ. $(z+\\overline{z})i$<br>ㅁ. $z^2+(\\overline{z})^2$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)라 하면 $\\overline{z}=a-bi$이다.\nㄱ. $z-\\overline{z}=2bi$이고 $b\\ne 0$이므로 항상 순허수이다.\nㄴ. $z^2-(\\overline{z})^2=(z-\\overline{z})(z+\\overline{z})=2bi\\cdot 2a=4abi$이고 $ab\\ne 0$이므로 항상 순허수이다.\nㄷ. $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}=\\dfrac{z^2+(\\overline{z})^2}{z\\overline{z}}=\\dfrac{2(a^2-b^2)}{a^2+b^2}$이므로 항상 실수이다.\nㄹ. $(z+\\overline{z})i=2ai$이고 $a\\ne 0$이므로 항상 순허수이다.\nㅁ. $z^2+(\\overline{z})^2=2(a^2-b^2)$이므로 항상 실수이다.\n따라서 항상 순허수인 것은 ㄱ, ㄴ, ㄹ로 $3$개이다.",
    "questionPlan": {
      "reason": "순수 복소수 성질 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z=a+bi 대입 및 켤레복소수 성질로 판별한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수부분과 허수부분이 0이 아닌 복소수 z=a+bi에 대해 각 식이 항상 순허수인지 실수인지 5개 보기를 판별하는 문항이다.",
    "primaryMethod": "z=a+bi (a≠0, b≠0)와 켤레복소수 z̄=a-bi를 대입해 실수부분이 0이고 허수부분이 0이 아님을 확인한다.",
    "decisiveStep": "ab≠0 조건 하에서 4abi와 2ai가 모두 순허수임을 구분하고 z^2+(z̄)^2가 실수임을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPLEX_NONZERO_PARTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "음수의 제곱근",
    "tags": [
      "음수의 제곱근",
      "부호 판별",
      "참거짓"
    ],
    "content": "$0$이 아닌 두 실수 $x$, $y$에 대하여 다음 &lt;보기&gt; 중 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [5.1점]<br><br>&lt;보기&gt;<br>ㄱ. $\\dfrac{\\sqrt{x}}{\\sqrt{y}}=-\\sqrt{\\dfrac{x}{y}}$이면 $x>0$, $y<0$이다.<br>ㄴ. $x<0$, $y<0$이면 $\\dfrac{\\sqrt{x}}{\\sqrt{y}}+\\dfrac{\\sqrt{y}}{\\sqrt{x}}=-\\dfrac{x+y}{\\sqrt{xy}}$이다.<br>ㄷ. $\\sqrt{x}\\sqrt{y}=\\sqrt{xy}$이면 $x>0$, $y>0$이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $x\\ne 0$, $y\\ne 0$일 때 $\\dfrac{\\sqrt{x}}{\\sqrt{y}}=-\\sqrt{\\dfrac{x}{y}}$가 성립하기 위한 필요충분조건은 $x>0$, $y<0$이다. (참)\nㄴ. $x<0$, $y<0$이므로 $x=-a$, $y=-b$ ($a>0$, $b>0$)라 하면\n$\\dfrac{\\sqrt{x}}{\\sqrt{y}}+\\dfrac{\\sqrt{y}}{\\sqrt{x}}=\\dfrac{\\sqrt{a}i}{\\sqrt{b}i}+\\dfrac{\\sqrt{b}i}{\\sqrt{a}i}=\\sqrt{\\dfrac{a}{b}}+\\sqrt{\\dfrac{b}{a}}=\\dfrac{a+b}{\\sqrt{ab}}=-\\dfrac{x+y}{\\sqrt{xy}}$이다. (참)\nㄷ. 예를 들어 $x=-1$, $y=4$이면 $\\sqrt{-1}\\sqrt{4}=2i=\\sqrt{-4}$이므로 $\\sqrt{x}\\sqrt{y}=\\sqrt{xy}$가 성립하지만 $x>0$이 아니다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 성질 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 조건별 대입과 반례 제시로 판별한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 나눗셈 동치 조건, 음수 조건에서의 식 변형 부호(-), 곱셈 반례(한쪽만 음수)를 모두 정확히 판별해야 하는 최고난도 문항이다.",
    "primaryMethod": "음수의 제곱근 나눗셈·곱셈 성질의 필요충분조건과 x=-a, y=-b 치환을 통해 각 명제의 참거짓을 판별한다.",
    "decisiveStep": "ㄴ에서 x+y<0이므로 -(x+y)/sqrt(xy)가 양수가 됨을 확인하고, ㄷ에서 x<0, y>0 반례를 찾는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE_SQRT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "판별식",
    "tags": [
      "완전제곱식",
      "판별식",
      "직각삼각형"
    ],
    "content": "$x$에 대한 이차식 $(a+c)x^2-2bx+(a-c)$가 완전제곱식이고, $a$, $b$, $c$를 세 변의 길이로 하는 삼각형의 둘레의 길이가 $30$, $c=5$일 때, 이 삼각형의 넓이는? (단, $a$, $b$, $c$는 양수이다.) [4.2점]",
    "choices": [
      "$24$",
      "$25$",
      "$28$",
      "$30$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$x$에 대한 이차식 $(a+c)x^2-2bx+(a-c)$가 완전제곱식이므로 이차방정식 $(a+c)x^2-2bx+(a-c)=0$의 판별식을 $D$라 하면\n$\\dfrac{D}{4}=b^2-(a+c)(a-c)=b^2-a^2+c^2=0$\n즉, $a^2=b^2+c^2$이므로 세 변의 길이가 $a$, $b$, $c$인 삼각형은 빗변의 길이가 $a$인 직각삼각형이다.\n둘레의 길이가 $30$이고 $c=5$이므로 $a+b=25$이다.\n또한 $a^2-b^2=c^2=25$이므로 $(a-b)(a+b)=25$에서 $a-b=1$이다.\n두 식을 연립하면 $a=13$, $b=12$이므로 삼각형의 넓이는\n$\\dfrac{1}{2}bc=\\dfrac{1}{2}\\times 12\\times 5=30$이다.",
    "questionPlan": {
      "reason": "대수식 완전제곱식 조건과 둘레 길이를 이용한 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식과 합차 공식을 연립하여 변의 길이를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 판별식으로 직각삼각형 조건 a^2=b^2+c^2을 이끌어낸 뒤 둘레 30과 c=5를 합차 공식으로 연립해 넓이를 구하는 문항이다.",
    "primaryMethod": "판별식 D/4=0으로 a^2=b^2+c^2을 얻고, a+b=25와 a^2-b^2=25를 연립해 b=12를 구한다.",
    "decisiveStep": "a^2-b^2=(a-b)(a+b)=25를 이용해 a-b=1을 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_QUAD_DISCRIMINANT_GEOMETRY"
    ],
    "conditionKeys": [
      "COND_PERFECT_SQUARE",
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-4x+k=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\alpha-2)(\\beta-2)=-1$이다. 이때 상수 $k$의 값은? [3.7점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "이차방정식의 근과 계수의 관계에 의하여\n$\\alpha+\\beta=4$, $\\alpha\\beta=k$\n따라서\n$(\\alpha-2)(\\beta-2)=\\alpha\\beta-2(\\alpha+\\beta)+4=k-2\\times 4+4=k-4=-1$\n이므로 $k=3$이다.",
    "questionPlan": {
      "reason": "순수 근과 계수의 관계 역산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭식 전개 후 근과 계수의 관계 대입으로 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 대칭식 (α-2)(β-2)=-1과 근과 계수의 관계를 이용해 미지 계수 k를 역산하는 기본 문항이다.",
    "primaryMethod": "α+β=4, αβ=k를 (α-2)(β-2)=αβ-2(α+β)+4=-1에 대입해 k를 구한다.",
    "decisiveStep": "(α-2)(β-2)를 α+β와 αβ로 표현하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VIETA"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.9,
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
    "category": "판별식",
    "tags": [
      "판별식",
      "실근",
      "허근"
    ],
    "content": "이차방정식 $x^2-6x+2k-5=0$은 실근을 갖고, 이차방정식 $x^2-2x+k-2=0$은 서로 다른 두 허근을 갖도록 하는 모든 정수 $k$의 값의 합은? [4.9점]",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$22$",
      "$25$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-6x+2k-5=0$이 실근을 가지므로 판별식 $D_1$에 대하여\n$\\dfrac{D_1}{4}=(-3)^2-(2k-5)=14-2k\\ge 0$\n따라서 $k\\le 7$이다.\n이차방정식 $x^2-2x+k-2=0$이 서로 다른 두 허근을 가지므로 판별식 $D_2$에 대하여\n$\\dfrac{D_2}{4}=(-1)^2-(k-2)=3-k<0$\n따라서 $k>3$이다.\n두 조건을 모두 만족시키는 정수 $k$는 $4$, $5$, $6$, $7$이므로 그 합은\n$4+5+6+7=22$이다.",
    "questionPlan": {
      "reason": "순수 판별식 연립 조건 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 판별식 부등식의 공통 정수해를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 조건(D≥0, 등호 포함)과 서로 다른 두 허근 조건(D<0)의 경계를 정확히 구분하여 공통 정수 k의 합을 구하는 문항이다.",
    "primaryMethod": "D_1/4≥0과 D_2/4<0을 각각 풀어 3<k≤7의 공통 정수해 4, 5, 6, 7을 더한다.",
    "decisiveStep": "실근 조건에 등호(D_1/4≥0)를 포함시켜 k=7을 누락하지 않는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISCRIMINANT_SYSTEM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 비"
    ],
    "content": "이차방정식 $x^2+ax+18=0$의 두 근의 비가 $1:2$이고 두 근이 모두 음수일 때, 실수 $a$의 값은? [4.1점]",
    "choices": [
      "$11$",
      "$9$",
      "$6$",
      "$-6$",
      "$-9$"
    ],
    "answer": "②",
    "solution": "두 근의 비가 $1:2$이고 두 근이 모두 음수이므로 두 근을 $k$, $2k$ ($k<0$)로 놓을 수 있다.\n근과 계수의 관계에 의하여 두 근의 곱은\n$k\\cdot 2k=2k^2=18$\n$k^2=9$이고 $k<0$이므로 $k=-3$이다.\n따라서 두 근은 $-3$, $-6$이고 두 근의 합은\n$-3+(-6)=-9=-a$\n이므로 $a=9$이다.",
    "questionPlan": {
      "reason": "순수 근과 계수의 관계 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 근을 k, 2k로 놓고 곱과 합을 이용한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 비 1:2와 음근 조건으로부터 두 근을 k, 2k(k<0)로 설정해 근과 계수의 관계로 a를 구하는 문항이다.",
    "primaryMethod": "두 근을 k, 2k(k<0)로 두고 두 근의 곱 2k^2=18에서 k=-3을 구한 뒤 합으로부터 a=9를 구한다.",
    "decisiveStep": "두 근이 모두 음수라는 조건으로 k=-3을 선택해 a의 부호를 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ROOT_RATIO",
      "COND_NEGATIVE_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수와 이차방정식",
    "tags": [
      "이차함수",
      "x축과의 교점",
      "판별식"
    ],
    "content": "이차함수 $y=x^2+6x+2k-1$의 그래프가 $x$축과 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 개수는? [3.4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y=x^2+6x+2k-1$의 그래프가 $x$축과 서로 다른 두 점에서 만나려면 이차방정식 $x^2+6x+2k-1=0$이 서로 다른 두 실근을 가져야 한다.\n판별식을 $D$라 하면\n$\\dfrac{D}{4}=3^2-(2k-1)=10-2k>0$\n$k<5$이므로 자연수 $k$는 $1$, $2$, $3$, $4$로 $4$개이다.",
    "questionPlan": {
      "reason": "이차함수 그래프와 x축 교점 개수 판별은 판별식 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식 D/4>0을 풀어 자연수 개수를 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프와 x축의 서로 다른 두 교점 조건을 D/4>0으로 변환해 자연수 k의 개수를 세는 기본 문항이다.",
    "primaryMethod": "x^2+6x+2k-1=0의 판별식 D/4=10-2k>0을 풀어 k<5인 자연수 개수를 구한다.",
    "decisiveStep": "서로 다른 두 점 조건에서 등호를 제외한 D/4>0을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_X_INTERCEPT_TWO"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "삼각형의 모양"
    ],
    "content": "삼각형의 세 변의 길이 $a$, $b$, $c$에 대하여 $(a+b)c^2-(a^3+a^2b+ab^2+b^3)=0$이 성립할 때, 이 삼각형은 어떤 삼각형인가? [4.4점]",
    "choices": [
      "정삼각형",
      "$a=b$인 이등변삼각형",
      "빗변의 길이가 $a$인 직각삼각형",
      "빗변의 길이가 $c$인 직각삼각형",
      "$b=c$인 이등변삼각형"
    ],
    "answer": "④",
    "solution": "주어진 식의 두 번째 괄호를 인수분해하면\n$a^3+a^2b+ab^2+b^3=a^2(a+b)+b^2(a+b)=(a+b)(a^2+b^2)$\n이므로 주어진 등식은\n$(a+b)c^2-(a+b)(a^2+b^2)=0$\n$(a+b)(c^2-a^2-b^2)=0$\n삼각형의 세 변의 길이 $a$, $b$, $c$는 모두 양수이므로 $a+b>0$이다.\n따라서 $c^2=a^2+b^2$이므로 이 삼각형은 빗변의 길이가 $c$인 직각삼각형이다.",
    "questionPlan": {
      "reason": "대수식 인수분해를 통한 삼각형 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통인수 (a+b)로 묶어 피타고라스 관계식을 도출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4항식을 (a+b)(a^2+b^2)로 인수분해한 뒤 양수 조건 a+b>0으로 c^2=a^2+b^2을 도출해 직각삼각형임을 판별하는 문항이다.",
    "primaryMethod": "a^3+a^2b+ab^2+b^3=(a+b)(a^2+b^2)로 묶어 (a+b)(c^2-a^2-b^2)=0을 얻고 a+b>0을 적용한다.",
    "decisiveStep": "공통인수 (a+b)를 묶어낸 뒤 a+b>0이므로 c^2=a^2+b^2임을 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TRIANGLE_SIDES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "직선",
      "교점"
    ],
    "content": "실수 $a$, $m$, $n$에 대하여 이차함수 $y=x^2+ax-2$의 그래프와 직선 $y=mx+n$이 만나는 서로 다른 두 점을 $P$, $Q$라 하자. 직선 $y=mx+n$이 두 점 $(-1, 1)$, $(2, 7)$을 지나고 두 점 $P$, $Q$의 $x$좌표의 합이 $5$일 때, $a+m+n$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$0$",
      "$-2$",
      "$-4$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "직선 $y=mx+n$이 두 점 $(-1, 1)$, $(2, 7)$을 지나므로 기울기 $m$은\n$m=\\dfrac{7-1}{2-(-1)}=2$\n이고, $(2, 7)$을 대입하면 $7=2(2)+n$이므로 $n=3$이다.\n이차함수 $y=x^2+ax-2$와 직선 $y=2x+3$이 만나는 두 점 $P$, $Q$의 $x$좌표는 이차방정식\n$x^2+ax-2=2x+3$, 즉 $x^2+(a-2)x-5=0$\n의 두 실근이다.\n근과 계수의 관계에 의하여 두 근의 합이 $5$이므로\n$-(a-2)=5$에서 $a=-3$이다.\n(이때 방정식은 $x^2-5x-5=0$이고 판별식 $D=25+20=45>0$이므로 서로 다른 두 점에서 만난다.)\n따라서 $a+m+n=-3+2+3=2$이다.",
    "questionPlan": {
      "reason": "좌표와 직선 식을 대수적으로 결정하고 근과 계수의 관계를 적용하는 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점을 지나는 직선 방정식과 이차방정식 근과 계수의 관계로 해결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점을 지나는 직선의 방정식을 먼저 구한 뒤 포물선과 연립하여 교점의 x좌표 합 조건으로 a를 구하는 문항이다.",
    "primaryMethod": "두 점 (-1,1), (2,7)로 y=2x+3을 구한 뒤 x^2+(a-2)x-5=0의 두 근의 합 2-a=5를 이용해 a=-3을 구한다.",
    "decisiveStep": "교점의 x좌표를 x^2+(a-2)x-5=0의 실근으로 해석해 합이 5임을 적용하는 단계이다.",
    "crossConceptKeys": [
      "CC_LINE_PARABOLA_VIETA"
    ],
    "conditionKeys": [
      "COND_VIETA"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 최대·최소 활용",
    "tags": [
      "이차함수",
      "최댓값",
      "직사각형 넓이"
    ],
    "content": "길이가 $6\\text{ cm}$인 막대 $16$개를 빈틈없이 연결하여 직사각형을 만들 때, 가로와 세로의 길이의 차가 $12\\text{ cm}$ 이상인 직사각형의 넓이의 최댓값은? (단, 막대의 모양은 변형할 수 없고, 막대의 두께는 생각하지 않는다.) [4.1점]",
    "choices": [
      "$432\\text{ cm}^2$",
      "$504\\text{ cm}^2$",
      "$540\\text{ cm}^2$",
      "$576\\text{ cm}^2$",
      "$600\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "직사각형의 둘레에 사용된 막대는 $16$개이므로 둘레의 길이는 $6\\times 16=96\\text{ cm}$이다.\n가로에 사용된 막대의 개수를 $p$, 세로에 사용된 막대의 개수를 $q$라 하면 $p$, $q$는 자연수이고 $2(p+q)=16$, 즉 $p+q=8$이다.\n가로와 세로의 길이는 각각 $6p\\text{ cm}$, $6q\\text{ cm}$이고 길이의 차가 $12\\text{ cm}$ 이상이므로\n$|6p-6q|\\ge 12$, 즉 $|p-q|\\ge 2$이다.\n직사각형의 넓이는 $S=36pq=36p(8-p)=-36(p-4)^2+576$이므로 $p$가 $4$에 가장 가까울수록 넓이가 최대이다.\n$|p-q|\\ge 2$이고 $p+q=8$인 자연수 쌍 $(p, q)$ 중 $p=4$에 가장 가까운 경우는 $(3, 5)$ 또는 $(5, 3)$이다.\n따라서 넓이의 최댓값은 $36\\times 3\\times 5=540\\text{ cm}^2$이다.",
    "questionPlan": {
      "reason": "정수 제약 조건이 포함된 직사각형 넓이 최적화 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차함수 대칭성과 자연수 제약으로 최댓값을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "막대 개수 제약(p+q=8)에 길이 차 12cm 이상(|p-q|≥2) 조건을 추가해 정사각형(576)을 배제하고 (3,5)에서 최댓값 540을 구하는 문항이다.",
    "primaryMethod": "가로·세로 막대 수 p, q에 대해 p+q=8, |p-q|≥2 조건 하에서 S=-36(p-4)^2+576의 최댓값을 구한다.",
    "decisiveStep": "무조건 최댓값인 p=4를 |p-q|≥2 조건으로 배제하고 p=3 또는 5를 택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT",
      "COND_DOMAIN_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "삼차방정식의 허근",
    "tags": [
      "삼차방정식",
      "허근",
      "오메가"
    ],
    "content": "이차방정식 $x^2+x+1=0$의 한 허근을 $\\omega$라 할 때, $1-2\\omega+3\\omega^2-4\\omega^3+5\\omega^4-6\\omega^5+7\\omega^6-8\\omega^7+9\\omega^8=a+b\\omega$를 만족시키는 두 실수 $a$, $b$에 대하여 $a-b$의 값은? [4.9점]",
    "choices": [
      "$13$",
      "$9$",
      "$7$",
      "$-9$",
      "$-13$"
    ],
    "answer": "②",
    "solution": "$\\omega$는 $x^2+x+1=0$의 한 허근이므로 $\\omega^2+\\omega+1=0$이고 양변에 $\\omega-1$을 곱하면 $\\omega^3=1$이다.\n$\\omega^3=1$을 이용하여 $3$개 주기로 묶어 정리하면\n$1-4\\omega^3+7\\omega^6=1-4+7=4$\n$-2\\omega+5\\omega^4-8\\omega^7=(-2+5-8)\\omega=-5\\omega$\n$3\\omega^2-6\\omega^5+9\\omega^8=(3-6+9)\\omega^2=6\\omega^2$\n이다.\n여기에 $\\omega^2=-\\omega-1$을 대입하면\n$4-5\\omega+6(-\\omega-1)=-2-11\\omega$\n따라서 $a=-2$, $b=-11$이므로\n$a-b=-2-(-11)=9$이다.",
    "questionPlan": {
      "reason": "순수 오메가 거듭제곱 정리 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ω^3=1과 ω^2=-ω-1 대입으로 정리한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교대 부호 9항 식을 ω^3=1 주기로 상수·ω·ω^2 항별로 모은 뒤 ω^2=-ω-1로 차수를 낮춰 a-b를 구하는 문항이다.",
    "primaryMethod": "ω^3=1로 9개 항을 1, ω, ω^2 항으로 묶은 뒤 ω^2=-ω-1을 대입하여 a+bω 꼴로 정리한다.",
    "decisiveStep": "부호가 교대하는 9개 항을 ω의 지수 (mod 3)별로 정확히 합산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_OMEGA_CUBIC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.7,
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
    "category": "이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값",
      "제한된 범위"
    ],
    "content": "$-1\\le x\\le 4$일 때, 이차함수 $f(x)=x^2-4x+k$의 최댓값과 최솟값의 곱이 $10$이다. 이를 만족시키는 모든 실수 $k$의 값의 합은? [3.7점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=x^2-4x+k=(x-2)^2+k-4$의 그래프는 아래로 볼록하고 축의 방정식은 $x=2$이다.\n주어진 범위 $-1\\le x\\le 4$에 꼭짓점의 $x$좌표 $2$가 포함되므로\n최솟값은 $f(2)=k-4$이다.\n축 $x=2$로부터 $x=-1$까지의 거리가 $3$, $x=4$까지의 거리가 $2$이므로 최댓값은\n$f(-1)=(-1)^2-4(-1)+k=k+5$이다.\n최댓값과 최솟값의 곱이 $10$이므로\n$(k-4)(k+5)=10$\n$k^2+k-30=0$, $(k+6)(k-5)=0$\n따라서 $k=-6$ 또는 $k=5$이므로 모든 실수 $k$의 값의 합은 $-6+5=-1$이다.",
    "questionPlan": {
      "reason": "제한된 구간에서의 이차함수 최대·최소 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "꼭짓점과 양 끝점 비교로 최대·최소를 구하고 이차방정식을 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 x=2가 구간 [-1,4]에 포함될 때 최솟값 f(2)=k-4와 최댓값 f(-1)=k+5의 곱 조건으로부터 k의 이차방정식을 풀어 합을 구하는 문항이다.",
    "primaryMethod": "f(x)=(x-2)^2+k-4의 축과 구간 끝점을 비교해 최솟값 k-4, 최댓값 k+5를 구한 뒤 곱이 10임을 푼다.",
    "decisiveStep": "축 x=2에서 더 먼 끝점 x=-1에서 최댓값이 나옴을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "사차방정식",
    "tags": [
      "사차방정식",
      "인수정리",
      "실근과 허근"
    ],
    "content": "사차방정식 $x^4+x^3-8x-8=0$은 두 개의 실근과 두 개의 허근을 갖는다. 두 실근의 합을 $a$, 두 허근의 곱을 $b$라 할 때, $a^2+b^2$의 값은? [4.3점]",
    "choices": [
      "$17$",
      "$20$",
      "$25$",
      "$26$",
      "$29$"
    ],
    "answer": "①",
    "solution": "$x^4+x^3-8x-8=x^3(x+1)-8(x+1)=(x+1)(x^3-8)=(x+1)(x-2)(x^2+2x+4)=0$\n이차방정식 $x^2+2x+4=0$의 판별식 $\\dfrac{D}{4}=1^2-4=-3<0$이므로 이 방정식은 서로 다른 두 허근을 갖는다.\n따라서 두 실근은 $-1$, $2$이므로 두 실근의 합은 $a=-1+2=1$이다.\n두 허근은 $x^2+2x+4=0$의 두 근이므로 근과 계수의 관계에 의하여 두 허근의 곱은 $b=4$이다.\n그러므로 $a^2+b^2=1^2+4^2=17$이다.",
    "questionPlan": {
      "reason": "순수 사차방정식 인수분해 및 근 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통인수 묶기와 세제곱 차 공식으로 인수분해해 실근과 허근을 분리한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식을 (x+1)(x-2)(x^2+2x+4)로 인수분해한 뒤 판별식으로 실근·허근 인수를 구분하고 a^2+b^2을 구하는 발전 문항이다.",
    "primaryMethod": "x^3(x+1)-8(x+1)=(x+1)(x-2)(x^2+2x+4)=0으로 인수분해하여 실근과 허근을 구분한다.",
    "decisiveStep": "x^3-8=(x-2)(x^2+2x+4)로 분해한 뒤 D/4<0으로 허근 인수를 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_HIGHER_EQ_FACTOR_COMPLEX"
    ],
    "conditionKeys": [
      "COND_FACTOR_THEOREM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱"
    ],
    "content": "$\\left(\\dfrac{1-i}{1+i}\\right)^{2021}-\\left(\\dfrac{1+i}{1-i}\\right)^{2022}+\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^4$을 간단히 하시오. (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [],
    "answer": "$-i$",
    "solution": "$\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i$, $\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$이다.\n또한 $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{-2i}{2}=-i$이므로 $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^4=(-i)^2=-1$이다.\n$2021=4\\times 505+1$, $2022=4\\times 505+2$이므로\n$(-i)^{2021}=(-i)^1=-i$\n$i^{2022}=i^2=-1$\n따라서 구하는 값은\n$-i-(-1)+(-1)=-i$이다.",
    "questionPlan": {
      "reason": "순수 복소수 거듭제곱 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모의 실수화와 i의 주기성을 이용해 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(1±i)/(1∓i)의 실수화와 (1-i)/sqrt(2)의 제곱 성질을 이용해 주기 4로 거듭제곱을 계산하는 문항이다.",
    "primaryMethod": "(1-i)/(1+i)=-i, (1+i)/(1-i)=i, ((1-i)/sqrt(2))^2=-i를 구한 뒤 지수를 4로 나눈 나머지로 간단히 한다.",
    "decisiveStep": "세 밑을 각각 -i, i, -1로 단순화하여 부호 실수 없이 합산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IMAGINARY_UNIT_CYCLE"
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
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 활용",
    "tags": [
      "곱셈 공식",
      "수의 계산",
      "일의 자리"
    ],
    "content": "$\\dfrac{(2023+\\sqrt{2024})^3+(2023-\\sqrt{2024})^3}{2023}$의 값을 $N$이라 할 때, 자연수 $N$의 일의 자리 숫자를 구하시오. [4점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$a=2023$, $b=\\sqrt{2024}$로 놓으면\n$(a+b)^3+(a-b)^3=(a^3+3a^2b+3ab^2+b^3)+(a^3-3a^2b+3ab^2-b^3)=2a(a^2+3b^2)$\n따라서\n$N=\\dfrac{2a(a^2+3b^2)}{a}=2(a^2+3b^2)=2(2023^2+3\\times 2024)$\n$2023^2$의 일의 자리 숫자는 $3^2=9$에서 $9$이고, $3\\times 2024$의 일의 자리 숫자는 $3\\times 4=12$에서 $2$이다.\n$9+2=11$의 일의 자리 숫자가 $1$이므로 $N=2(2023^2+3\\times 2024)$의 일의 자리 숫자는 $2\\times 1=2$이다.",
    "questionPlan": {
      "reason": "순수 곱셈 공식 치환 및 일의 자리 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(a+b)^3+(a-b)^3 항등식 정리 후 일의 자리만 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자로 치환해 (a+b)^3+(a-b)^3=2a(a^2+3b^2)로 약분한 뒤 일의 자리 숫자만 추적해 답을 구하는 문항이다.",
    "primaryMethod": "a=2023, b=sqrt(2024)로 치환하여 N=2(a^2+3b^2)을 얻고 일의 자리 숫자를 계산한다.",
    "decisiveStep": "분자에서 2a가 묶여 분모 a와 약분되면서 무리수 항이 소거됨을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SUBSTITUTION_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "대칭식",
      "서술형"
    ],
    "content": "$x=\\sqrt{7}+\\sqrt{5}$, $y=\\sqrt{7}-\\sqrt{5}$일 때, 다음 식의 값을 구하고 풀이 과정을 서술하시오. [7점]<br>(1) $x^2+y^2$<br>(2) $x^3+y^3$",
    "choices": [],
    "answer": "(1) $24$, (2) $44\\sqrt{7}$",
    "solution": "$x+y=(\\sqrt{7}+\\sqrt{5})+(\\sqrt{7}-\\sqrt{5})=2\\sqrt{7}$\n$xy=(\\sqrt{7}+\\sqrt{5})(\\sqrt{7}-\\sqrt{5})=7-5=2$\n(1) $x^2+y^2=(x+y)^2-2xy=(2\\sqrt{7})^2-2\\times 2=28-4=24$\n(2) $x^3+y^3=(x+y)^3-3xy(x+y)=(2\\sqrt{7})^3-3\\times 2\\times 2\\sqrt{7}=56\\sqrt{7}-12\\sqrt{7}=44\\sqrt{7}$",
    "questionPlan": {
      "reason": "순수 곱셈 공식 변형 서술형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합과 곱을 구한 뒤 대칭식 변형 공식에 대입한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수 x, y의 합 2sqrt(7)과 곱 2를 먼저 구해 x^2+y^2과 x^3+y^3을 단계적으로 계산하는 기본 서술형 문항이다.",
    "primaryMethod": "x+y=2sqrt(7), xy=2를 구한 뒤 곱셈 공식의 변형 (x+y)^2-2xy와 (x+y)^3-3xy(x+y)에 대입한다.",
    "decisiveStep": "합 x+y와 곱 xy를 먼저 구해 대칭식 계산을 단순화하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRIC_POLYNOMIAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "복소수와 이차방정식",
    "tags": [
      "복소수",
      "음의 실수 조건",
      "켤레근",
      "서술형"
    ],
    "content": "복소수 $z=(n-5+4i)^2$에 대하여 $z^2$이 음의 실수가 되도록 하는 모든 자연수 $n$의 값을 구하고, 그중 가장 큰 $n$에 대하여 $z$를 한 근으로 갖는 실계수 이차방정식 $x^2+ax+b=0$의 상수 $a$, $b$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [7점]",
    "choices": [],
    "answer": "$n=1, 9$, $a=0$, $b=1024$",
    "solution": "$z=(n-5+4i)^2=\\{(n-5)^2-16\\}+8(n-5)i$이다.\n$z^2$이 음의 실수가 되려면 $z$는 $0$이 아닌 순허수이어야 한다.\n따라서 실수부분이 $0$이고 허수부분이 $0$이 아니어야 하므로\n$(n-5)^2-16=0$이고 $8(n-5)\\ne 0$\n$n-5=\\pm 4$에서 $n=1$ 또는 $n=9$이다. (두 값 모두 $n-5\\ne 0$을 만족한다.)\n이 중 가장 큰 자연수 $n=9$에 대하여\n$z=(4+4i)^2=16+32i-16=32i$이다.\n실계수 이차방정식 $x^2+ax+b=0$이 $z=32i$를 한 근으로 가지므로 켤레복소수 $\\overline{z}=-32i$도 다른 한 근이다.\n근과 계수의 관계에 의하여\n$a=-(32i-32i)=0$, $b=(32i)(-32i)=-1024i^2=1024$이다.",
    "questionPlan": {
      "reason": "복소수 제곱의 실수·순허수 조건과 켤레근 성질 서술형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순허수 조건으로 n을 구하고 켤레근과 근과 계수의 관계로 계수를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "z^2<0 조건을 z가 순허수인 조건으로 해석해 자연수 n=1, 9를 모두 찾고, n=9일 때의 z=32i에 대해 실계수 이차방정식의 켤레근으로 a, b를 구하는 발전 서술형 문항이다.",
    "primaryMethod": "z={(n-5)^2-16}+8(n-5)i가 순허수일 조건으로 n=1, 9를 구한 뒤 n=9일 때 z=32i의 켤레근을 이용해 a, b를 구한다.",
    "decisiveStep": "z^2이 음의 실수 ⇔ z가 순허수임을 이용해 실수부분=0 조건을 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_COMPLEX_PURE_IMAG_CONJUGATE"
    ],
    "conditionKeys": [
      "COND_PURE_IMAGINARY",
      "COND_CONJUGATE_ROOT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-032",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": null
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값",
      "서술형"
    ],
    "content": "그림과 같이 이차함수 $y=x^2-2x-8$의 그래프가 $x$축과 만나는 두 점을 $A$, $B$, $y$축과 만나는 점을 $C$라 하자. 점 $P(x, y)$가 점 $C$에서 점 $B$까지 이 그래프 위를 움직일 때, $4x-y+1$의 최댓값과 최솟값의 합을 구하고 풀이 과정을 서술하시오. (단, 점 $A$의 $x$좌표는 점 $B$의 $x$좌표보다 작다.) [7점]",
    "choices": [],
    "answer": "$27$",
    "solution": "이차함수 $y=x^2-2x-8=(x+2)(x-4)$의 그래프가 $x$축과 만나는 두 점은 $A(-2, 0)$, $B(4, 0)$이고, $y$축과 만나는 점은 $C(0, -8)$이다.\n점 $P(x, y)$가 점 $C$에서 점 $B$까지 그래프 위를 움직이므로 $x$의 값의 범위는 $0\\le x\\le 4$이고 $y=x^2-2x-8$이다.\n따라서\n$4x-y+1=4x-(x^2-2x-8)+1=-x^2+6x+9=-(x-3)^2+18$\n주어진 범위 $0\\le x\\le 4$에 꼭짓점의 $x$좌표 $3$이 포함되므로\n$x=3$일 때 최댓값은 $18$이고,\n$x=0$일 때 $9$, $x=4$일 때 $17$이므로 최솟값은 $9$이다.\n그러므로 최댓값과 최솟값의 합은 $18+9=27$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "21_매산여고_1학기_중간_고1_유사3_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "절편 좌표를 구해 x의 범위를 0≤x≤4로 정한 뒤 이차함수의 최대·최소로 해결한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 절편으로부터 동점 P의 x 범위 0≤x≤4를 확정하고 y를 소거한 -x^2+6x+9의 최대·최소 합을 구하는 서술형 문항이다.",
    "primaryMethod": "C(0,-8)과 B(4,0)으로부터 0≤x≤4를 구하고 y=x^2-2x-8을 대입한 -x^2+6x+9의 최대·최소를 구한다.",
    "decisiveStep": "동점 P가 호 CB 위를 움직이므로 x의 범위가 0≤x≤4임을 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_PARABOLA_PATH_OPTIMIZATION"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/21_매산여고_1학기_중간_고1_유사3/q22-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
