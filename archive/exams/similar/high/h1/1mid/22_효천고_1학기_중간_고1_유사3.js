window.examTitle = "22_효천고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2022 효천고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "22_효천고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/22_효천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    5,
    5,
    3,
    2,
    3,
    4,
    1,
    4,
    2,
    2,
    1,
    1,
    3,
    5,
    4
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "세제곱의 합"
    ],
    "content": "$x+y=5$, $x^3+y^3=35$일 때, $x^2+y^2$의 값은? [3.6점]",
    "choices": [
      "$7$",
      "$11$",
      "$13$",
      "$15$",
      "$19$"
    ],
    "answer": "③",
    "solution": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로 $35=5^3-3xy(5)=125-15xy$이다.\n$15xy=90 \\implies xy=6$\n따라서 $x^2+y^2=(x+y)^2-2xy=5^2-2(6)=13$이다.",
    "questionPlan": {
      "reason": "곱셈 공식의 변형 역산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세제곱 변형 공식으로 xy를 구한 뒤 제곱합을 계산해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x+y와 x^3+y^3이 주어졌을 때 곱셈 공식 변형으로 xy를 역산한 뒤 x^2+y^2을 구하는 문항이다.",
    "primaryMethod": "x^3+y^3=(x+y)^3-3xy(x+y)에서 xy=6을 먼저 구해 (x+y)^2-2xy를 계산한다.",
    "decisiveStep": "세제곱 합 공식에서 곱 xy=6을 먼저 끌어내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-QUADRATIC_SOLVING",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "이차방정식 > 두 수를 근으로 하는 이차방정식",
    "tags": [
      "이차방정식",
      "두 근의 합과 곱"
    ],
    "content": "두 수 $2-\\sqrt{3}$, $2+\\sqrt{3}$을 근으로 하고 $x^2$의 계수가 $3$인 이차방정식은? [3.7점]",
    "choices": [
      "$3x^2-12x-3=0$",
      "$3x^2-6x+3=0$",
      "$3x^2+12x+3=0$",
      "$3x^2+12x-3=0$",
      "$3x^2-12x+3=0$"
    ],
    "answer": "⑤",
    "solution": "두 근의 합은 $(2-\\sqrt{3})+(2+\\sqrt{3})=4$, 두 근의 곱은 $(2-\\sqrt{3})(2+\\sqrt{3})=4-3=1$이다.\n$x^2$의 계수가 $3$이므로 구하는 이차방정식은 $3(x^2-4x+1)=0$, 즉 $3x^2-12x+3=0$이다.",
    "questionPlan": {
      "reason": "두 근이 주어진 이차방정식 작성 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합과 곱을 구해 최고차항 계수 3을 곱해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 두 근의 합 4와 곱 1을 이용해 최고차항 계수가 3인 이차방정식을 세우는 기본 문항이다.",
    "primaryMethod": "합=4, 곱=1로부터 3(x^2-4x+1)=0을 전개한다.",
    "decisiveStep": "합과 곱을 구한 뒤 최고차항 계수 3을 곱하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-027",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "대칭식"
    ],
    "content": "이차방정식 $x^2+5x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta-1}{\\alpha}+\\dfrac{\\alpha-1}{\\beta}$의 값은? [3.8점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=-5$, $\\alpha\\beta=2$이다.\n$\\dfrac{\\beta-1}{\\alpha}+\\dfrac{\\alpha-1}{\\beta}=\\dfrac{\\alpha^2+\\beta^2-(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta-(\\alpha+\\beta)}{\\alpha\\beta}$\n$=\\dfrac{(-5)^2-2(2)-(-5)}{2}=\\dfrac{25-4+5}{2}=13$",
    "questionPlan": {
      "reason": "근과 계수의 관계를 이용한 분수식 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분 후 두 근의 합과 곱을 대입해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 형태의 대칭식을 통분해 두 근의 합과 곱으로 변환하는 기본 문항이다.",
    "primaryMethod": "식을 αβ로 통분해 α^2+β^2-(α+β)로 정리한 뒤 α+β=-5, αβ=2를 대입한다.",
    "decisiveStep": "통분 후 분자를 (α+β)^2-2αβ-(α+β)로 변형하는 단계",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 인수정리",
    "tags": [
      "인수정리",
      "미정계수"
    ],
    "content": "다항식 $2x^3+ax^2+bx+6$이 $x^2-x-2$로 나누어떨어질 때, 상수 $a$, $b$에 대하여 $2a+3b$의 값은? [3.9점]",
    "choices": [
      "$-17$",
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$"
    ],
    "answer": "③",
    "solution": "$P(x)=2x^3+ax^2+bx+6$이라 하면 $x^2-x-2=(x-2)(x+1)$로 나누어떨어지므로 $P(2)=0$, $P(-1)=0$이다.\n$P(2)=16+4a+2b+6=0 \\implies 2a+b=-11$\n$P(-1)=-2+a-b+6=0 \\implies a-b=-4$\n두 식을 더하면 $3a=-15$이므로 $a=-5$, $b=-1$이다.\n따라서 $2a+3b=2(-5)+3(-1)=-13$이다.",
    "questionPlan": {
      "reason": "이차식으로 나누어떨어질 조건에서 두 미정계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 후 인수정리 두 식을 연립해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수 x^2-x-2를 (x-2)(x+1)로 인수분해하고 P(2)=0, P(-1)=0을 연립하는 문항이다.",
    "primaryMethod": "x^2-x-2=(x-2)(x+1)의 두 근 2, -1을 대입해 연립일차방정식을 푼다.",
    "decisiveStep": "제수를 인수분해해 두 조건식 2a+b=-11, a-b=-4를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-012",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.0,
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
    "category": "이차방정식 > 판별식과 완전제곱식",
    "tags": [
      "이차식",
      "완전제곱식",
      "판별식"
    ],
    "content": "$x$에 대한 이차식 $x^2-2(a+1)x+a+7$이 완전제곱식이 되도록 하는 모든 상수 $a$의 값의 제곱의 합은? [4.0점]",
    "choices": [
      "$10$",
      "$13$",
      "$17$",
      "$20$",
      "$25$"
    ],
    "answer": "②",
    "solution": "이차식 $x^2-2(a+1)x+a+7$이 완전제곱식이 되려면 방정식 $x^2-2(a+1)x+a+7=0$의 판별식 $D=0$이어야 한다.\n$\\dfrac{D}{4}=(a+1)^2-(a+7)=a^2+a-6=(a+3)(a-2)=0$\n따라서 $a=-3$ 또는 $a=2$이므로 구하는 제곱의 합은 $(-3)^2+2^2=9+4=13$이다.",
    "questionPlan": {
      "reason": "이차식이 완전제곱식이 될 조건 D=0을 활용하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D/4=0을 풀어 두 a값의 제곱의 합을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 조건을 판별식 D/4=0으로 바꾸어 a=-3, 2를 구하는 문항이다.",
    "primaryMethod": "D/4=(a+1)^2-(a+7)=0에서 a^2+a-6=0을 인수분해해 a=-3, 2를 구한다.",
    "decisiveStep": "완전제곱식 조건을 D/4=0으로 등치시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PERFECT_SQUARE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 곱셈 공식의 활용",
    "tags": [
      "곱셈 공식",
      "수 계산",
      "치환"
    ],
    "content": "$102^3-(100+2)(10004-200)$을 계산한 값은? [4.1점]",
    "choices": [
      "$60200$",
      "$61000$",
      "$61200$",
      "$62400$",
      "$63200$"
    ],
    "answer": "③",
    "solution": "$x=100$으로 치환하면 주어진 식은 $(x+2)^3-(x+2)(x^2-2x+4)$이다.\n$(x+2)(x^2-2x+4)=x^3+8$이므로\n$(x+2)^3-(x^3+8)=(x^3+6x^2+12x+8)-(x^3+8)=6x^2+12x$\n$x=100$을 대입하면 $6(100)^2+12(100)=60000+1200=61200$이다.",
    "questionPlan": {
      "reason": "수 계산을 치환과 곱셈 공식으로 간단히 하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=100 치환 후 x^3+8 공식을 적용해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "100=x로 치환하여 (x+2)(x^2-2x+4)=x^3+8을 인식하고 x^3 항을 소거하는 문항이다.",
    "primaryMethod": "x=100으로 치환해 (x+2)^3-(x^3+8)=6x^2+12x로 정리한 뒤 100을 대입한다.",
    "decisiveStep": "(100+2)(10004-200)이 (x+2)(x^2-2x+4)=x^3+8 꼴임을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 나머지정리",
    "tags": [
      "나머지정리",
      "보기",
      "참거짓"
    ],
    "content": "다항식 $P(x)$를 $x^2-x+2$로 나누었을 때의 몫이 $x+3$, 나머지가 $4x-5$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.2점]<br>&lt;보기&gt;<br>ㄱ. $P(0)=1$<br>ㄴ. $P(x)$를 $x-1$로 나눈 나머지는 $7$이다.<br>ㄷ. $P(x)$를 $x^2+2x-3$으로 나눈 나머지는 $6x-1$이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$P(x)=(x^2-x+2)(x+3)+4x-5$이다.\nㄱ. $P(0)=2\\cdot 3-5=1$이므로 옳다.\nㄴ. $P(1)=(1-1+2)\\cdot 4+4-5=8-1=7$이므로 옳다.\nㄷ. $x^2+2x-3=(x-1)(x+3)$이므로 나머지를 $ax+b$라 하자.\n$P(1)=a+b=7$, $P(-3)=4(-3)-5=-17=-3a+b$를 연립하면 $4a=24 \\implies a=6$, $b=1$이다.\n따라서 나머지는 $6x+1$이므로 거짓이다.\n그러므로 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "나눗셈 항등식으로부터 <보기> 명제의 참·거짓을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(0), P(1) 대입과 (x-1)(x+3) 나머지 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "P(x)의 나눗셈 표현을 세우고 함숫값 대입 및 이차식으로 나눈 나머지의 부호 함정을 판별하는 문항이다.",
    "primaryMethod": "P(x)=(x^2-x+2)(x+3)+4x-5를 세워 ㄱ, ㄴ은 직접 대입하고 ㄷ은 (x-1)(x+3) 나머지 ax+b를 연립한다.",
    "decisiveStep": "P(-3)을 구할 때 x+3=0으로 몫 항이 소거되어 4(-3)-5=-17이 됨을 이용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 항등식",
    "tags": [
      "항등식",
      "계수비교법"
    ],
    "content": "등식 $(a+2b)x+(2a-b)y+c-3=7x+4y-1$이 $x$, $y$의 값에 관계없이 항상 성립할 때, 상수 $a$, $b$, $c$에 대하여 $abc$의 값은? [4.3점]",
    "choices": [
      "$12$",
      "$10$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$x$, $y$에 대한 항등식이므로 계수를 비교하면\n$a+2b=7$, $2a-b=4$, $c-3=-1$\n세 번째 식에서 $c=2$이고, 앞의 두 식에서 $b=2a-4$를 대입하면 $a+2(2a-4)=7 \\implies 5a=15 \\implies a=3$, $b=2$이다.\n따라서 $abc=3\\cdot 2\\cdot 2=12$이다.",
    "questionPlan": {
      "reason": "두 문자에 대한 항등식의 계수비교 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x, y 계수와 상수항 비교로 a, b, c를 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x, y에 대한 항등식에서 계수비교법으로 연립방정식을 풀어 a, b, c의 곱을 구하는 문항이다.",
    "primaryMethod": "a+2b=7, 2a-b=4, c-3=-1을 연립해 a=3, b=2, c=2를 구한다.",
    "decisiveStep": "x, y 계수와 상수항을 각각 비교해 연립식을 세우는 단계",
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 나머지정리",
    "tags": [
      "나머지정리",
      "이차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지가 $4$이고, $x+2$로 나누었을 때의 나머지가 $-5$이다. $P(x)$를 $(x-1)(x+2)$로 나누었을 때의 나머지를 $R(x)=mx+n$이라 할 때, 상수 $m$, $n$에 대하여 $m^2+n^2$의 값은? [4.4점]",
    "choices": [
      "$2$",
      "$5$",
      "$8$",
      "$10$",
      "$13$"
    ],
    "answer": "④",
    "solution": "나머지정리에 의하여 $P(1)=4$, $P(-2)=-5$이다.\n$P(x)=(x-1)(x+2)Q(x)+mx+n$에서\n$P(1)=m+n=4$, $P(-2)=-2m+n=-5$\n두 식을 빼면 $3m=9$이므로 $m=3$, $n=1$이다.\n따라서 $m^2+n^2=3^2+1^2=10$이다.",
    "questionPlan": {
      "reason": "두 일차식 나머지를 이용해 이차식 나머지를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)=4, P(-2)=-5를 mx+n에 대입해 연립하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리 두 조건을 이용해 (x-1)(x+2)로 나눈 일차식 나머지 mx+n을 결정하는 표준 문항이다.",
    "primaryMethod": "m+n=4, -2m+n=-5를 연립해 m=3, n=1을 구한다.",
    "decisiveStep": "나머지 mx+n에 x=1과 x=-2를 대입해 연립식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 삼차식으로 나눈 나머지",
    "tags": [
      "나머지정리",
      "삼차식으로 나눈 나머지"
    ],
    "content": "다항식 $f(x)$를 $x^2+3$으로 나누었을 때의 나머지가 $x+4$이고 $f(2)=13$이다. $f(x)$를 $(x^2+3)(x-2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(-1)$의 값은? [4.5점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$f(x)=(x^2+3)(x-2)Q(x)+R(x)$에서 $R(x)$는 이차 이하의 다항식이다.\n$f(x)$를 $x^2+3$으로 나눈 나머지가 $x+4$이므로 $R(x)=a(x^2+3)+x+4$로 놓을 수 있다.\n$f(2)=R(2)=7a+6=13$이므로 $a=1$이다.\n따라서 $R(x)=x^2+x+7$이므로 $R(-1)=1-1+7=7$이다.",
    "questionPlan": {
      "reason": "삼차식으로 나눈 나머지를 이차식 나머지 조건으로 축소하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(x)=a(x^2+3)+x+4로 설정한 뒤 f(2)=13을 대입해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식 (x^2+3)(x-2)로 나눈 나머지 R(x)를 a(x^2+3)+x+4 형태로 설정하고 f(2)=13으로 미정계수 a를 결정하는 문항이다.",
    "primaryMethod": "R(x)=a(x^2+3)+x+4로 놓고 R(2)=13에서 a=1을 구한다.",
    "decisiveStep": "R(x)를 미지수 1개인 a(x^2+3)+x+4 형태로 표현하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 항등식과 계수의 합",
    "tags": [
      "항등식",
      "수치대입법",
      "홀수차 계수의 합"
    ],
    "content": "$x$에 대한 항등식 $(2x-1)^8+3=a_0+a_1(x-1)+a_2(x-1)^2+\\cdots+a_8(x-1)^8$에서 $a_1+a_3+a_5+a_7$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{3^8-3}{2}$",
      "$\\dfrac{3^8-1}{2}$",
      "$\\dfrac{3^8+1}{2}$",
      "$\\dfrac{3^8+3}{2}$",
      "$3^8-1$"
    ],
    "answer": "②",
    "solution": "주어진 항등식에 $x=2$를 대입하면 $(x-1)=1$이 되어\n$3^8+3=a_0+a_1+a_2+\\cdots+a_8$\n$x=0$을 대입하면 $(x-1)=-1$이 되어\n$(-1)^8+3=4=a_0-a_1+a_2-\\cdots+a_8$\n위의 식에서 아래 식을 빼면 $(3^8+3)-4=2(a_1+a_3+a_5+a_7)$이다.\n따라서 $a_1+a_3+a_5+a_7=\\dfrac{3^8-1}{2}$이다.",
    "questionPlan": {
      "reason": "(x-1)^k 꼴 전개에서 수치대입법으로 홀수차 계수의 합을 구하는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=2와 x=0 대입 후 두 식을 빼서 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=1 중심 전개식에서 x-1=±1이 되도록 x=2, x=0을 대입해 상수항 3의 소거까지 정확히 처리해야 하는 문항이다.",
    "primaryMethod": "x-1=1이 되는 x=2와 x-1=-1이 되는 x=0을 대입한 뒤 두 식을 뺀다.",
    "decisiveStep": "x-1=±1을 만드는 x=2, 0을 선택하고 좌변 상수 +3이 차에서 소거됨을 처리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-QUADRATIC_SOLVING",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "방정식 > 일차방정식의 해의 조건",
    "tags": [
      "방정식",
      "해가 없을 조건"
    ],
    "content": "$x$에 대한 방정식 $(a^2-4)x+a^2-a-6=0$의 해가 없을 때, 상수 $a$의 값은? [4.7점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-2$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "방정식 $(a^2-4)x=-(a^2-a-6)$의 해가 없으려면 $x$의 계수는 $0$이고 상수항은 $0$이 아니어야 한다.\n$a^2-4=(a-2)(a+2)=0$에서 $a=2$ 또는 $a=-2$이다.\n$a^2-a-6=(a-3)(a+2)\\neq 0$이어야 하므로 $a\\neq 3$이고 $a\\neq -2$이다.\n따라서 구하는 상수 $a$의 값은 $2$이다.",
    "questionPlan": {
      "reason": "ax=b 꼴 방정식의 해가 없을 조건(a=0, b≠0)을 묻는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수=0과 상수항≠0 조건을 동시에 만족하는 a를 선택해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 없을 조건 a^2-4=0과 a^2-a-6≠0을 함께 확인해 부정(무수히 많은 해)인 a=-2를 제외하는 문항이다.",
    "primaryMethod": "a^2-4=0에서 얻은 a=±2 중 a^2-a-6≠0을 만족하는 a=2를 고른다.",
    "decisiveStep": "a=-2는 0·x=0(해 무수히 많음)이 되어 제외해야 함을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NO_SOLUTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-027",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.9,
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
    "category": "복소수 > 복소수의 거듭제곱과 주기성",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성"
    ],
    "content": "자연수 $n$에 대하여 $f(n)=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^n-\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^n$이라 할 때, $f(1)+f(3)+f(5)+\\cdots+f(99)$의 값은? (단, $i=\\sqrt{-1}$) [4.9점]",
    "choices": [
      "$-2\\sqrt{2}i$",
      "$-\\sqrt{2}i$",
      "$0$",
      "$\\sqrt{2}i$",
      "$2\\sqrt{2}i$"
    ],
    "answer": "①",
    "solution": "$z_1=\\dfrac{1-i}{\\sqrt{2}}$, $z_2=\\dfrac{1+i}{\\sqrt{2}}$라 하면 $z_1^2=-i$, $z_2^2=i$이고 $z_1^4=z_2^4=-1$, $z_1^8=z_2^8=1$이다.\n홀수 항을 차례로 구하면\n$f(1)=z_1-z_2=-\\sqrt{2}i$\n$f(3)=z_1(-i)-z_2(i)=\\dfrac{-1-i}{\\sqrt{2}}-\\dfrac{-1+i}{\\sqrt{2}}=-\\sqrt{2}i$\n$f(5)=-f(1)=\\sqrt{2}i$, $f(7)=-f(3)=\\sqrt{2}i$\n이므로 연속한 $4$개 항의 합 $f(1)+f(3)+f(5)+f(7)=0$이다.\n$1$부터 $99$까지의 홀수는 $50$개이고 $50=4\\times 12+2$이므로\n$f(1)+f(3)+\\cdots+f(99)=f(1)+f(3)=-2\\sqrt{2}i$이다.",
    "questionPlan": {
      "reason": "주기 8인 복소수의 홀수 차수 합의 규칙성을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z1^2=-i, z2^2=i로 4항 합 0을 확인하고 50항을 4로 나눈 나머지로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱이 ±i인 두 복소수의 차의 홀수 거듭제곱이 4항마다 합이 0이 됨을 파악해 50개 항을 처리하는 문항이다.",
    "primaryMethod": "z1^2=-i, z2^2=i를 이용해 f(1), f(3), f(5), f(7)의 합이 0임을 보인 뒤 50=4×12+2를 적용한다.",
    "decisiveStep": "홀수 항 4개의 합 f(1)+f(3)+f(5)+f(7)=0임을 확인하고 항의 개수 50을 4로 나누는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5.0,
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
    "category": "복소수 > 음수의 제곱근의 성질",
    "tags": [
      "음수의 제곱근",
      "부호 조건",
      "정수 개수"
    ],
    "content": "등식 $\\dfrac{\\sqrt{x+4}}{\\sqrt{x-1}}=-\\sqrt{\\dfrac{x+4}{x-1}}$을 만족시키는 정수 $x$의 개수를 $m$, 등식 $\\sqrt{2-y}\\sqrt{y-5}=-\\sqrt{-y^2+7y-10}$을 만족시키는 정수 $y$의 개수를 $n$이라 할 때, $m+n$의 값은? [5.0점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{\\sqrt{x+4}}{\\sqrt{x-1}}=-\\sqrt{\\dfrac{x+4}{x-1}}$이 성립하려면 분모 $x-1\\neq 0$이고 $(x+4\\ge 0,\\; x-1<0)$ 또는 $x+4=0$이어야 한다.\n즉, $-4\\le x<1$이므로 이를 만족시키는 정수 $x$는 $-4, -3, -2, -1, 0$으로 $m=5$이다.\n또, $\\sqrt{2-y}\\sqrt{y-5}=-\\sqrt{(2-y)(y-5)}$가 성립하려면 $2-y\\le 0$이고 $y-5\\le 0$이어야 하므로 $2\\le y\\le 5$이다.\n이를 만족시키는 정수 $y$는 $2, 3, 4, 5$로 $n=4$이다.\n따라서 $m+n=5+4=9$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 곱·나눗셈 부호 조건에서 등호 포함 경계를 정확히 가리는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 조건의 부등식 경계(0이 되는 값 포함 여부)를 판별해 정수 개수를 세면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 성질에서 분자=0과 두 인수가 0인 경계가 등식을 성립시킴을 정확히 챙겨야 하는 문항이다.",
    "primaryMethod": "분수 조건은 x+4≥0, x-1<0으로 -4≤x<1을, 곱 조건은 2-y≤0, y-5≤0으로 2≤y≤5를 구한다.",
    "decisiveStep": "0=0이 되는 경계 x=-4와 y=2, 5가 포함되고 분모 x=1만 제외됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "PARALLEL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 거듭제곱과 공배수",
    "tags": [
      "복소수",
      "거듭제곱",
      "최소공배수"
    ],
    "content": "등식 $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^n+\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)^n=2$를 만족시키는 자연수 $n$ 중에서 두 번째로 작은 수는? (단, $i=\\sqrt{-1}$) [5.1점]",
    "choices": [
      "$12$",
      "$16$",
      "$24$",
      "$36$",
      "$48$"
    ],
    "answer": "⑤",
    "solution": "$\\alpha=\\dfrac{1-i}{\\sqrt{2}}$, $\\beta=\\dfrac{-1+\\sqrt{3}i}{2}$라 하면 $\\alpha^2=-i$, $\\alpha^4=-1$, $\\alpha^8=1$이고\n$\\beta^2+\\beta+1=0$이므로 $\\beta^3=1$이다.\n이때 모든 자연수 $n$에 대하여 $\\alpha^n$, $\\beta^n$은 크기가 $1$인 복소수이므로 실수부분은 $1$ 이하이다.\n따라서 $\\alpha^n+\\beta^n=2$가 성립하려면 $\\alpha^n=1$과 $\\beta^n=1$을 동시에 만족시켜야 한다.\n$\\alpha^n=1$에서 $n$은 $8$의 배수이고, $\\beta^n=1$에서 $n$은 $3$의 배수이므로 $n$은 $24$의 배수이다.\n그러므로 두 번째로 작은 자연수 $n$은 $48$이다.",
    "questionPlan": {
      "reason": "주기 8과 주기 3인 두 복소수의 거듭제곱 합이 2가 되는 n을 구하는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 복소수의 실수부가 1 이하임을 통해 각각 1이 되는 공배수 조건을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 8과 주기 3인 복소수가 동시에 1이 되어야 합이 2가 됨을 판단해 24의 배수 중 두 번째 값 48을 구하는 문항이다.",
    "primaryMethod": "α^8=1, β^3=1을 구하고 두 복소수의 실수부가 모두 1 이하이므로 n이 8과 3의 공배수(24의 배수)임을 도출한다.",
    "decisiveStep": "합이 2가 되려면 두 거듭제곱이 각각 1이어야 함을 파악해 최소공배수 24의 배수를 찾는 단계",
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.2,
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
    "category": "다항식의 연산 > 다항식의 나눗셈과 약수",
    "tags": [
      "다항식의 나눗셈",
      "약수",
      "자연수 조건"
    ],
    "content": "자연수 $x$에 대하여 $\\dfrac{x^3+4x^2+15x+12}{x^2+4x+3}$의 값이 자연수가 되도록 하는 모든 $x$의 값의 합은? [5.2점]",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$13$",
      "$15$"
    ],
    "answer": "④",
    "solution": "분자를 분모로 나누면\n$x^3+4x^2+15x+12=x(x^2+4x+3)+12(x+1)$이고 $x^2+4x+3=(x+1)(x+3)$이므로\n$\\dfrac{x^3+4x^2+15x+12}{x^2+4x+3}=x+\\dfrac{12(x+1)}{(x+1)(x+3)}=x+\\dfrac{12}{x+3}$\n$x$가 자연수이므로 주어진 식의 값이 자연수가 되려면 $x+3$은 $12$의 양의 약수이어야 한다.\n$x\\ge 1$에서 $x+3\\ge 4$이므로 $x+3\\in\\{4,\\; 6,\\; 12\\} \\implies x\\in\\{1,\\; 3,\\; 9\\}$\n따라서 구하는 모든 $x$의 값의 합은 $1+3+9=13$이다.",
    "questionPlan": {
      "reason": "다항식의 나눗셈 후 약분하여 정수 약수 조건으로 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분수식을 x + 12/(x+3)으로 변형해 x+3이 12의 약수임을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자에서 몫 x를 분리하고 남은 분수에서 공통인수 x+1을 약분해 12의 약수 조건으로 연결하는 문항이다.",
    "primaryMethod": "분자를 x(x^2+4x+3)+12(x+1)로 변형해 x+12/(x+3)을 얻은 뒤 x+3≥4인 12의 약수를 찾는다.",
    "decisiveStep": "공통인수 x+1을 약분해 분모를 일차식 x+3으로 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 사칙연산",
    "tags": [
      "다항식",
      "사칙연산",
      "서술형"
    ],
    "content": "세 다항식 $A=x^2+2xy-y^2$, $B=2x^2-xy$, $C=x^2-2y^2$에 대하여 다음 식을 계산하시오. [4.0점]<br>(1) $(2A+B)-(A+2B)$<br>(2) $(A+C)B-AB$",
    "choices": [],
    "answer": "(1) $-x^2+3xy-y^2$, (2) $2x^4-x^3y-4x^2y^2+2xy^3$",
    "solution": "(1) 식을 먼저 정리하면 $(2A+B)-(A+2B)=A-B$이다.\n$A-B=(x^2+2xy-y^2)-(2x^2-xy)=-x^2+3xy-y^2$\n(2) 분배법칙으로 식을 정리하면 $(A+C)B-AB=AB+CB-AB=CB$이다.\n$CB=(x^2-2y^2)(2x^2-xy)=2x^4-x^3y-4x^2y^2+2xy^3$",
    "questionPlan": {
      "reason": "다항식 식을 먼저 간단히 정리한 뒤 대입해 계산하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A-B와 CB로 정리한 뒤 전개하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자를 먼저 간단히 정리한 뒤 주어진 다항식을 대입해 전개하는 기본 서술형 문항이다.",
    "primaryMethod": "(1)은 A-B로, (2)는 CB로 먼저 정리한 뒤 다항식을 대입해 계산한다.",
    "decisiveStep": "대입하기 전에 식을 A-B와 CB로 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "PARALLEL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 켤레복소수의 성질",
    "tags": [
      "복소수",
      "켤레복소수",
      "실수 조건",
      "서술형"
    ],
    "content": "실수가 아닌 복소수 $z$에 대하여 $3z+\\dfrac{12}{z}$가 실수일 때, $z\\overline{z}$의 값을 구하시오. (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$3z+\\dfrac{12}{z}$가 실수이므로 그 켤레복소수와 같다.\n$3z+\\dfrac{12}{z}=\\overline{3z+\\dfrac{12}{z}}=3\\overline{z}+\\dfrac{12}{\\overline{z}}$\n$3(z-\\overline{z})+12\\left(\\dfrac{1}{z}-\\dfrac{1}{\\overline{z}}\\right)=0$\n$3(z-\\overline{z})-\\dfrac{12(z-\\overline{z})}{z\\overline{z}}=0 \\implies (z-\\overline{z})\\left(3-\\dfrac{12}{z\\overline{z}}\\right)=0$\n$z$가 실수가 아니므로 $z-\\overline{z}\\neq 0$이다.\n따라서 $3-\\dfrac{12}{z\\overline{z}}=0$이므로 $z\\overline{z}=4$이다.",
    "questionPlan": {
      "reason": "복소수 식이 실수일 조건을 켤레복소수로 푸는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z-z̄≠0으로 약분해 z z̄=4를 얻으면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 조건 w=w̄를 세워 인수 (z-z̄)를 묶어낸 뒤 실수가 아니라는 조건으로 z z̄=4를 구하는 서술형 문항이다.",
    "primaryMethod": "3z+12/z=3z̄+12/z̄를 (z-z̄)(3-12/(z z̄))=0으로 인수분해한다.",
    "decisiveStep": "z가 실수가 아니므로 z-z̄≠0임을 근거로 3-12/(z z̄)=0을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_REAL_COMPLEX"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "나머지정리와 인수분해 > 삼변수 인수분해의 활용",
    "tags": [
      "인수분해",
      "a^3+b^3+c^3-3abc",
      "경우 나누기",
      "서술형"
    ],
    "content": "$0$이 아닌 세 실수 $a$, $b$, $c$가 $a^3+b^3+c^3=3abc$를 만족시킬 때, $\\dfrac{6a^2}{b^2+c^2-a^2}+\\dfrac{6b^2}{c^2+a^2-b^2}+\\dfrac{6c^2}{a^2+b^2-c^2}$의 값이 될 수 있는 모든 수의 합을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$9$",
    "solution": "$a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)=0$이므로\n$a+b+c=0$ 또는 $a^2+b^2+c^2-ab-bc-ca=\\dfrac{1}{2}\\left\\{(a-b)^2+(b-c)^2+(c-a)^2\\right\\}=0$이다.\n(i) $a+b+c=0$일 때, $b+c=-a$이므로 $b^2+c^2-a^2=b^2+c^2-(b+c)^2=-2bc$이다.\n마찬가지로 $c^2+a^2-b^2=-2ca$, $a^2+b^2-c^2=-2ab$이므로\n$\\dfrac{6a^2}{-2bc}+\\dfrac{6b^2}{-2ca}+\\dfrac{6c^2}{-2ab}=-3\\cdot\\dfrac{a^3+b^3+c^3}{abc}=-3\\cdot 3=-9$\n(ii) $a=b=c\\neq 0$일 때,\n$\\dfrac{6a^2}{a^2+a^2-a^2}+\\dfrac{6a^2}{a^2+a^2-a^2}+\\dfrac{6a^2}{a^2+a^2-a^2}=6+6+6=18$\n(i), (ii)에 의하여 구하는 모든 값의 합은 $-9+18=9$이다.",
    "questionPlan": {
      "reason": "a^3+b^3+c^3=3abc의 두 가지 해를 모두 분류해 식의 값을 구하는 발전 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a+b+c=0인 경우 -9와 a=b=c인 경우 18을 합해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a+b+c=0과 a=b=c 두 경우를 빠짐없이 나누고 각 분모가 -2bc 또는 a^2으로 정리됨을 활용하는 고난도 서술형 문항이다.",
    "primaryMethod": "인수분해로 a+b+c=0(합 -9)과 a=b=c(합 18)를 분리해 각각 식의 값을 계산한다.",
    "decisiveStep": "a+b+c=0에서 b^2+c^2-a^2=-2bc로 변환하고 a=b=c 경우도 빠뜨리지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_REALS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 항등식과 연조립제법",
    "tags": [
      "항등식",
      "치환",
      "조립제법",
      "서술형"
    ],
    "content": "$x$에 대한 항등식 $16x^4-32x^3+28x^2-12x+5=a(2x-1)^4+b(2x-1)^3+c(2x-1)^2+d(2x-1)+e$가 성립할 때, 상수 $a$, $b$, $c$, $d$, $e$에 대하여 $ac+bd+e$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$2x-1=t$로 치환하면 $2x=t+1$이므로 좌변을 $2x$의 거듭제곱으로 나타내면\n$16x^4-32x^3+28x^2-12x+5=(2x)^4-4(2x)^3+7(2x)^2-6(2x)+5$\n$=(t+1)^4-4(t+1)^3+7(t+1)^2-6(t+1)+5$\n$=(t^4+4t^3+6t^2+4t+1)-4(t^3+3t^2+3t+1)+7(t^2+2t+1)-6(t+1)+5$\n$=t^4+t^2+3=(2x-1)^4+(2x-1)^2+3$\n따라서 $a=1$, $b=0$, $c=1$, $d=0$, $e=3$이므로 $ac+bd+e=1\\cdot 1+0\\cdot 0+3=4$이다.",
    "questionPlan": {
      "reason": "(2x-1)의 거듭제곱 꼴 항등식의 계수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2x-1=t로 치환하여 전개하고 계수를 비교하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2x-1=t로 치환하거나 x=1/2에 대한 연조립제법 시 몫을 2로 나누는 보정이 필요한 항등식 서술형 문항이다.",
    "primaryMethod": "좌변을 (2x)^k 꼴로 고친 뒤 2x=t+1을 대입하여 t=2x-1의 내림차순으로 정리한다.",
    "decisiveStep": "16x^4-32x^3+28x^2-12x+5를 (2x)^4-4(2x)^3+7(2x)^2-6(2x)+5로 바꾸어 t+1을 대입하는 단계",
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 나머지정리의 수의 나눗셈 활용",
    "tags": [
      "나머지정리",
      "수의 나눗셈",
      "서술형"
    ],
    "content": "다항식 $f(x)=x^{2024}+x^{2023}+x^{2022}+x^2+3$일 때, $f(3)$을 $28$로 나누었을 때의 나머지를 구하시오. [6.0점]",
    "choices": [],
    "answer": "$25$",
    "solution": "$3^3+1=28$이므로 $f(x)$를 $x^3+1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)$라 하자.\n$x^{2022}=(x^3)^{674}$이므로 $x^{2022}-1$은 $x^3+1$로 나누어떨어진다.\n$f(x)=x^{2022}(x^2+x+1)+x^2+3=(x^{2022}-1)(x^2+x+1)+(x^2+x+1)+x^2+3$\n$=(x^3+1)Q(x)+2x^2+x+4$\n양변에 $x=3$을 대입하면\n$f(3)=28Q(3)+2(3)^2+3+4=28Q(3)+25$\n이때 $0\\le 25<28$이므로 구하는 나머지는 $25$이다.",
    "questionPlan": {
      "reason": "다항식 나머지정리를 큰 수의 나눗셈에 적용하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "28=3^3+1에 맞추어 x^3+1로 나눈 나머지를 구하고 x=3을 대입해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수 28을 3^3+1로 보고 x^2022=(x^3)^674의 차수를 x^3=-1처럼 낮춰 2x^2+x+4를 얻는 서술형 문항이다.",
    "primaryMethod": "x^3+1로 나눈 나머지를 구하기 위해 x^2022-1이 x^3+1의 배수임을 이용해 f(x)를 (x^3+1)Q(x)+2x^2+x+4로 정리한다.",
    "decisiveStep": "28=3^3+1이므로 제수를 x^3+1로 잡고 x^2022=(x^3)^674에서 x^2022-1이 x^3+1로 나누어떨어짐을 이용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계와 절댓값 근",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "절댓값",
      "서술형"
    ],
    "content": "이차방정식 $x^2+px+q=0$의 두 실근 $\\alpha$, $\\beta$의 부호가 서로 다르고, $|\\alpha|$, $|\\beta|$가 이차방정식 $x^2-(p-3q)x+(p-2q)=0$의 두 근일 때, 실수 $p$, $q$에 대하여 $p^2+q^2$의 값을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$\\dfrac{32}{9}$",
    "solution": "두 실근 $\\alpha$, $\\beta$의 부호가 서로 다르므로 $\\alpha\\beta=q<0$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=-p$, $\\alpha\\beta=q$이고,\n이차방정식 $x^2-(p-3q)x+(p-2q)=0$의 두 근이 $|\\alpha|$, $|\\beta|$이므로\n$|\\alpha|+|\\beta|=p-3q$, $|\\alpha||\\beta|=p-2q$이다.\n$\\alpha\\beta<0$이므로 $|\\alpha||\\beta|=-\\alpha\\beta=-q$이고, 따라서 $-q=p-2q \\implies p=q$이다.\n또, $(|\\alpha|+|\\beta|)^2=\\alpha^2+\\beta^2+2|\\alpha||\\beta|=(\\alpha+\\beta)^2-2\\alpha\\beta-2\\alpha\\beta=(\\alpha+\\beta)^2-4\\alpha\\beta$이므로\n$(p-3q)^2=p^2-4q$가 성립한다.\n여기에 $p=q<0$을 대입하면 $(-2q)^2=q^2-4q \\implies 3q^2+4q=0$이다.\n$q<0$이므로 $q=-\\dfrac{4}{3}$, $p=-\\dfrac{4}{3}$이다. (이때 $p-3q=-2q=\\dfrac{8}{3}>0$이므로 $|\\alpha|+|\\beta|>0$ 조건도 만족한다.)\n따라서 $p^2+q^2=\\left(-\\dfrac{4}{3}\\right)^2+\\left(-\\dfrac{4}{3}\\right)^2=\\dfrac{32}{9}$이다.",
    "questionPlan": {
      "reason": "부호가 다른 두 근의 절댓값을 근으로 하는 이차방정식에서 계수를 구하는 발전 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "αβ<0 부호를 반영해 p=q를 구하고 (|α|+|β|)^2=p^2-4q로 q=-4/3을 구해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "αβ<0으로부터 |α||β|=-αβ=-q와 (|α|+|β|)^2=(α+β)^2-4αβ를 도출해 부호 조건까지 검증하는 고난도 서술형 문항이다.",
    "primaryMethod": "|α||β|=-q=p-2q에서 p=q를 구하고, (|α|+|β|)^2=(α+β)^2-4αβ에 대입해 q<0을 만족하는 값을 구한다.",
    "decisiveStep": "αβ<0일 때 |α||β|=-αβ이므로 (|α|+|β|)^2=(α+β)^2-4αβ가 됨을 정확히 전개하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_OPPOSITE_SIGN_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  }
];
