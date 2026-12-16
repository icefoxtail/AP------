window.examTitle = "22_제일고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2022 제일고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "22_제일고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/22_제일고_1학기_중간_고1_기출.js",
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
    1,
    5,
    1,
    1,
    3,
    4,
    2,
    1,
    3,
    4,
    5,
    2,
    2,
    5,
    3,
    4,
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
    "points": 4.1,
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
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 나눗셈",
      "나누는 식 구하기"
    ],
    "content": "다항식 $2x^3-5x^2+11x-1$을 다항식 $B$로 나누었을 때의 몫이 $2x-1$이고 나머지가 $3x+2$일 때, 다항식 $B$는? [4.1점]",
    "choices": [
      "$x^2+2x+3$",
      "$x^2-2x-3$",
      "$x^2-2x+3$",
      "$x^2-3x+3$",
      "$2x^2-2x+3$"
    ],
    "answer": "③",
    "solution": "나눗셈의 관계식에 의하여\n$2x^3-5x^2+11x-1=B(2x-1)+(3x+2)$\n$B(2x-1)=(2x^3-5x^2+11x-1)-(3x+2)=2x^3-5x^2+8x-3$\n우변을 $2x-1$로 나누면\n$2x^3-5x^2+8x-3=(2x-1)(x^2-2x+3)$\n따라서 $B=x^2-2x+3$이다.",
    "questionPlan": {
      "reason": "다항식 나눗셈 관계식 역산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "다항식 뺄셈 후 직접 나눗셈만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지를 먼저 이항해 뺀 뒤 몫 2x-1로 나누어 나누는 식 B를 구하는 기본 문항이다.",
    "primaryMethod": "A-R=BQ 관계식에서 2x^3-5x^2+8x-3을 2x-1로 나누어 B를 구한다.",
    "decisiveStep": "나머지 3x+2를 좌변에서 먼저 빼서 (2x-1)로 나누어떨어지는 식을 만드는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISION_IDENTITY"
    ],
    "integrationPattern": "NONE",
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
    "points": 4.2,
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
    "category": "인수분해 > 상반방정식형 사차식의 인수분해",
    "tags": [
      "인수분해",
      "상반식",
      "계수"
    ],
    "content": "다항식 $x^4-3x^3-2x^2-3x+1$이 $(x^2+ax+1)(x^2+bx+1)$으로 인수분해될 때, 두 상수 $a$, $b$에 대하여 $a^2+b^2$의 값은? [4.2점]",
    "choices": [
      "$17$",
      "$13$",
      "$10$",
      "$9$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$x^4-3x^3-2x^2-3x+1=x^2\\left(x^2+\\dfrac{1}{x^2}-3\\left(x+\\dfrac{1}{x}\\right)-2\\right)$\n$x+\\dfrac{1}{x}=t$로 놓으면 $x^2+\\dfrac{1}{x^2}=t^2-2$이므로\n$x^2(t^2-3t-4)=x^2(t+1)(t-4)=\\left(x^2+x+1\\right)\\left(x^2-4x+1\\right)$\n따라서 $\\{a, b\\}=\\{1, -4\\}$이므로 $a^2+b^2=1^2+(-4)^2=17$이다.",
    "questionPlan": {
      "reason": "상반식 형태의 사차식 인수분해 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x+1/x 치환 인수분해만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 대칭인 사차식을 x+1/x로 치환해 두 이차식으로 인수분해한 뒤 계수 제곱합을 구하는 문항이다.",
    "primaryMethod": "x^2으로 묶어 x+1/x=t로 치환한 뒤 (t+1)(t-4)로 인수분해한다.",
    "decisiveStep": "t^2-3t-4=(t+1)(t-4)를 x^2과 결합해 (x^2+x+1)(x^2-4x+1)을 얻는 단계",
    "crossConceptKeys": [
      "CC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_SYMMETRIC_COEFF"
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
    "points": 4.3,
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
    "category": "다항식의 연산 > 조립제법",
    "tags": [
      "조립제법",
      "몫과 나머지"
    ],
    "content": "조립제법을 이용하여 $(2x^3-5x^2+4x+5)\\div(2x-1)$의 몫과 나머지를 구하려고 한다.<br>$2x^3-5x^2+4x+5=(x-\\text{(가)})(2x^2+\\text{(나)}x+\\text{(다)})+\\text{(마)}$<br>$=(2x-1)\\text{(라)}+\\text{(마)}$라 할 때, 다음 중 알맞은 것은? [4.3점]",
    "choices": [
      "(가) $-\\dfrac{1}{2}$",
      "(나) $4$",
      "(다) $-2$",
      "(라) $2x^2-4x+2$",
      "(마) $6$"
    ],
    "answer": "⑤",
    "solution": "$x-\\dfrac{1}{2}=0$에서 $x=\\dfrac{1}{2}$을 사용하여 조립제법을 적용하면\n계수 $2$, $-5$, $4$, $5$에 대하여 몫의 계수는 $2$, $-4$, $2$이고 나머지는 $6$이다.\n따라서 $2x^3-5x^2+4x+5=\\left(x-\\dfrac{1}{2}\\right)(2x^2-4x+2)+6=(2x-1)(x^2-2x+1)+6$이다.\n(가) $=\\dfrac{1}{2}$, (나) $=-4$, (다) $=2$, (라) $=x^2-2x+1$, (마) $=6$이므로 옳은 것은 (마) $6$이다.",
    "questionPlan": {
      "reason": "조립제법을 이용한 일차식 나눗셈 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조립제법 계수 조정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 2인 일차식 2x-1로 나눌 때 조립제법의 몫을 2로 나누어 보정하는 기본 문항이다.",
    "primaryMethod": "x=1/2로 조립제법을 수행해 2x^2-4x+2를 얻은 뒤 2를 (x-1/2)에 곱해 (2x-1)(x^2-2x+1)+6으로 고친다.",
    "decisiveStep": "일차항 계수 2 때문에 몫이 절반인 x^2-2x+1로 바뀌고 나머지 6은 유지됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-005",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "list",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 곱셈 공식",
    "tags": [
      "곱셈 공식",
      "인수분해 공식"
    ],
    "content": "다음 등식 중 <u>항등식이 아닌</u> 것은? [4.4점]",
    "choices": [
      "$(a+b)(a^2+ab+b^2)=a^3+b^3$",
      "$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$",
      "$(a-b)^3=a^3-3a^2b+3ab^2-b^3$",
      "$a^3+b^3=(a+b)^3-3ab(a+b)$",
      "$(a+b)(a^2-ab+b^2)=a^3+b^3$"
    ],
    "answer": "①",
    "solution": "$(a+b)(a^2+ab+b^2)=a^3+2a^2b+2ab^2+b^3\\neq a^3+b^3$이므로 항등식이 아니다.\n나머지 네 등식은 모두 성립하는 곱셈 공식 및 변형 공식이다.",
    "questionPlan": {
      "reason": "곱셈 공식의 정확한 부호 판별 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 합 공식에서 일차항과 이차식의 중간항 부호 오류를 가려내는 기본 공식 확인 문항이다.",
    "primaryMethod": "각 공식을 전개해 (a+b)(a^2+ab+b^2)의 중간항 부호가 잘못되었음을 확인한다.",
    "decisiveStep": "a^3+b^3=(a+b)(a^2-ab+b^2)에서 가운데 부호가 -ab임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "category": "인수분해 > 두 문자를 포함한 이차식의 인수분해",
    "tags": [
      "인수분해",
      "일차식의 곱"
    ],
    "content": "다항식 $2x^2+xy-y^2+5x+2y+k$가 $x$, $y$에 대한 두 일차식의 곱으로 인수분해되도록 하는 상수 $k$의 값은? [4.4점]",
    "choices": [
      "$3$",
      "$2$",
      "$-2$",
      "$-3$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "$2x^2+xy-y^2=(2x-y)(x+y)$이므로 두 일차식을 $(2x-y+a)(x+y+b)$라 하자.\n전개하면 $2x^2+xy-y^2+(a+2b)x+(a-b)y+ab$이므로\n$a+2b=5$, $a-b=2$, $ab=k$\n두 식을 연립하면 $3b=3 \\implies b=1$, $a=3$이다.\n따라서 $k=ab=3\\times 1=3$이다.",
    "questionPlan": {
      "reason": "이변수 이차식의 두 일차식 인수분해 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차부분 인수분해 후 미정계수 연립만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 2x^2+xy-y^2을 먼저 인수분해한 뒤 상수항을 미정계수 a, b로 두고 연립해 k를 구하는 문항이다.",
    "primaryMethod": "(2x-y+a)(x+y+b)로 놓고 x, y의 일차항 계수 비교로 a=3, b=1을 구해 k=ab를 얻는다.",
    "decisiveStep": "a+2b=5와 a-b=2를 연립해 상수항 a, b를 먼저 결정하는 단계",
    "crossConceptKeys": [
      "CC_SYSTEM_ELIMINATION"
    ],
    "conditionKeys": [
      "COND_LINEAR_FACTORS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-017",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "list",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 방정식 x^3=-1의 허근",
    "tags": [
      "삼차방정식",
      "허근",
      "켤레근"
    ],
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.5점]<br><br>&lt;보기&gt;<br>ㄱ. $\\omega^2-\\omega+1=0$<br>ㄴ. $\\omega^{10}+\\omega^5+1=0$<br>ㄷ. $\\dfrac{\\omega}{1+\\omega^2}+\\dfrac{\\overline{\\omega}}{1+\\overline{\\omega}^2}=2$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$에서 $\\omega$가 허근이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이다.\nㄱ. $\\omega^2-\\omega+1=0$ (참)\nㄴ. $\\omega^{10}+\\omega^5+1=(-1)^3\\omega+(-1)\\omega^2+1=-\\omega^2-\\omega+1=-(\\omega-1)-\\omega+1=2-2\\omega\\neq 0$ (거짓)\nㄷ. $\\omega^2-\\omega+1=0$에서 $1+\\omega^2=\\omega$이고, 마찬가지로 $1+\\overline{\\omega}^2=\\overline{\\omega}$이므로 $\\dfrac{\\omega}{1+\\omega^2}+\\dfrac{\\overline{\\omega}}{1+\\overline{\\omega}^2}=1+1=2$이다. (참)",
    "questionPlan": {
      "reason": "삼차방정식 x^3=-1의 허근 성질 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "허근 관계식 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^3=-1의 허근이 만족하는 이차식과 켤레근 성질을 적용해 참·거짓을 판별하는 문항이다.",
    "primaryMethod": "ω^3=-1과 ω^2-ω+1=0을 이용해 거듭제곱과 분수식의 값을 정확히 계산한다.",
    "decisiveStep": "ω^2-ω+1=0의 부호를 ω^2+ω+1=0과 혼동하지 않고 정확히 대입하는 단계",
    "crossConceptKeys": [
      "CC_CONJUGATE_ROOT"
    ],
    "conditionKeys": [
      "COND_IMAGINARY_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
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
    "category": "여러 가지 방정식 > 삼차방정식의 실근의 개수",
    "tags": [
      "삼차방정식",
      "인수정리",
      "판별식",
      "실근의 개수"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3-(a+2)x^2+(3a+2)x-a^2-2a=0$의 서로 다른 실근의 개수를 $f(a)$라 할 때, $f(-2)+f(-1)+f(0)+f(1)+f(2)$의 값은? [4.6점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$x=a$를 대입하면 $a^3-(a+2)a^2+(3a+2)a-a^2-2a=0$이므로 좌변은 $x-a$를 인수로 갖는다.\n조립제법으로 인수분해하면 $(x-a)(x^2-2x+a+2)=0$이다.\n이차방정식 $x^2-2x+a+2=0$에 $x=a$를 대입하면 $a^2-a+2=\\left(a-\\dfrac{1}{2}\\right)^2+\\dfrac{7}{4}>0$이므로 $x=a$는 이 이차방정식의 근이 아니다.\n이차방정식의 판별식을 $D$라 하면 $D/4=1-(a+2)=-a-1$이다.\n$a<-1$이면 $D>0$이므로 $f(a)=3$, $a=-1$이면 $D=0$이므로 $f(-1)=2$, $a>-1$이면 $D<0$이므로 $f(a)=1$이다.\n따라서 $f(-2)+f(-1)+f(0)+f(1)+f(2)=3+2+1+1+1=8$이다.",
    "questionPlan": {
      "reason": "삼차방정식 인수분해 후 판별식으로 실근 개수를 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해, 중근 회피 확인, 판별식 분기만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=a로 인수분해한 뒤 x=a가 이차인수의 근이 아님을 확인하고 판별식 부호에 따라 실근 개수를 합산하는 문항이다.",
    "primaryMethod": "(x-a)(x^2-2x+a+2)=0으로 인수분해하고 이차방정식의 판별식 D/4=-a-1의 부호로 f(a)를 구한다.",
    "decisiveStep": "x=a가 이차방정식 x^2-2x+a+2=0의 근이 될 수 있는지(a^2-a+2>0) 확인하는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CASE_SPLIT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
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
    "category": "인수분해 > 다항식의 인수 조건 추론",
    "tags": [
      "이차다항식",
      "인수정리",
      "항등식"
    ],
    "content": "두 이차다항식 $P(x)$, $Q(x)$가 다음 조건을 만족시킨다. $P(0)=-8$일 때, $Q(3)$의 값은? [4.7점]<br><br>(가) 모든 실수 $x$에 대하여 $P(x)+Q(x)=0$이다.<br>(나) $P(x)Q(x)$는 $x^2-4$로 나누어떨어진다.",
    "choices": [
      "$-14$",
      "$-10$",
      "$-8$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $Q(x)=-P(x)$이므로 $P(x)Q(x)=-\\{P(x)\\}^2$이다.\n조건 (나)에서 $-\\{P(x)\\}^2$이 $x^2-4=(x-2)(x+2)$로 나누어떨어지므로 $P(2)=0$, $P(-2)=0$이다.\n$P(x)$는 이차다항식이므로 $P(x)=a(x-2)(x+2)$ ($a\\neq 0$)로 놓을 수 있다.\n$P(0)=-4a=-8$이므로 $a=2$이고, $P(x)=2(x^2-4)$이다.\n따라서 $Q(x)=-P(x)=-2(x^2-4)$이므로 $Q(3)=-2(9-4)=-10$이다.",
    "questionPlan": {
      "reason": "다항식 곱의 나누어떨어짐 조건으로 식을 복원하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "Q=-P 치환과 인수정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "P+Q=0을 이용해 P(x)Q(x)=-{P(x)}^2으로 바꾼 뒤 x^2-4 인수로 P(x)를 확정하는 문항이다.",
    "primaryMethod": "Q(x)=-P(x)를 대입해 -{P(x)}^2이 (x-2)(x+2)로 나누어떨어짐으로부터 P(x)=a(x^2-4)를 세운다.",
    "decisiveStep": "{P(x)}^2이 (x-2)(x+2)로 나누어떨어지면 P(x)도 x-2와 x+2를 인수로 가짐을 추론하는 단계",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_DIVISIBLE",
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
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
    "category": "항등식과 나머지정리 > 몫의 나머지 구하기",
    "tags": [
      "나머지정리",
      "몫",
      "수치대입법"
    ],
    "content": "다항식 $1+2x+3x^2+\\cdots+11x^{10}$을 $x-1$로 나누었을 때의 몫을 $Q(x)$라 하자. $Q(x)$를 $x+1$로 나누었을 때의 나머지는? [4.8점]",
    "choices": [
      "$30$",
      "$33$",
      "$40$",
      "$55$",
      "$60$"
    ],
    "answer": "①",
    "solution": "$P(x)=1+2x+3x^2+\\cdots+11x^{10}$이라 하면 $P(x)=(x-1)Q(x)+P(1)$이다.\n$P(1)=1+2+3+\\cdots+11=\\dfrac{11\\times 12}{2}=66$\n양변에 $x=-1$을 대입하면\n$P(-1)=1-2+3-4+\\cdots-10+11=(1-2)+(3-4)+\\cdots+(9-10)+11=-5+11=6$\n따라서 $6=(-2)Q(-1)+66$이므로 $2Q(-1)=60 \\implies Q(-1)=30$이다.",
    "questionPlan": {
      "reason": "고차 다항식 나눗셈의 몫에 대한 나머지정리 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입법 x=1, x=-1 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 x=1과 x=-1을 차례로 대입해 몫의 값 Q(-1)을 우회 계산하는 문항이다.",
    "primaryMethod": "P(x)=(x-1)Q(x)+P(1)에 x=1과 x=-1을 대입하여 Q(-1)을 구한다.",
    "decisiveStep": "Q(x)를 직접 구하지 않고 x=-1 대입식으로 2Q(-1)=P(1)-P(-1)을 계산하는 단계",
    "crossConceptKeys": [
      "CC_NUMERICAL_SUBSTITUTION"
    ],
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "list",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수와 음수의 제곱근의 기본 성질",
    "tags": [
      "복소수",
      "음수의 제곱근",
      "허수부분"
    ],
    "content": "다음 중 옳은 것은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$\\dfrac{1}{1+i}$의 허수부분은 $\\dfrac{1}{2}$이다.",
      "$a$, $b$가 실수일 때 $a+bi$에서 $b\\neq 0$이어도 실수가 될 수 있다.",
      "$\\dfrac{\\sqrt{-8}}{\\sqrt{-2}}=2$이다.",
      "$3-2i$의 실수부분은 $3$, 허수부분은 $2$이다.",
      "$\\sqrt{-3}\\sqrt{-12}=6$이다."
    ],
    "answer": "③",
    "solution": "$\\dfrac{\\sqrt{-8}}{\\sqrt{-2}}=\\dfrac{\\sqrt{8}i}{\\sqrt{2}i}=\\sqrt{4}=2$이므로 ③이 옳다.\n(① $\\dfrac{1}{1+i}=\\dfrac{1-i}{2}$의 허수부분은 $-\\dfrac{1}{2}$, ② $a, b$가 실수이고 $b\\neq 0$이면 항상 허수, ④ 허수부분은 $-2$, ⑤ $\\sqrt{-3}\\sqrt{-12}=-\\sqrt{36}=-6$)",
    "questionPlan": {
      "reason": "복소수와 음수의 제곱근 정의 판별 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "개념 정의 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수부분·허수부분 정의와 음수의 제곱근 곱셈·나눗셈 부호 규칙을 정확히 구분하는 개념 문항이다.",
    "primaryMethod": "분자·분모가 모두 음수의 제곱근일 때 i가 약분되어 양수가 됨을 확인한다.",
    "decisiveStep": "√(-8)/√(-2)는 분모만 음수인 경우와 달리 i가 약분되어 +2가 됨을 구분하는 단계",
    "crossConceptKeys": [
      "CC_NEGATIVE_SQRT"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "복소수 > 복소수 대입과 차수 낮추기",
    "tags": [
      "복소수",
      "차수 낮추기",
      "식의 값"
    ],
    "content": "$x=\\dfrac{1+\\sqrt{3}i}{2}$일 때, $2x^3-3x^2+4x-1$의 값은? (단, $i=\\sqrt{-1}$) [4.7점]",
    "choices": [
      "$\\dfrac{1-\\sqrt{3}i}{2}$",
      "$-\\dfrac{1+\\sqrt{3}i}{2}$",
      "$\\sqrt{3}i$",
      "$\\dfrac{1+\\sqrt{3}i}{2}$",
      "$1+\\sqrt{3}i$"
    ],
    "answer": "④",
    "solution": "$2x-1=\\sqrt{3}i$의 양변을 제곱하면 $4x^2-4x+1=-3$, 즉 $x^2-x+1=0$이다.\n양변에 $x+1$을 곱하면 $x^3+1=0$이므로 $x^3=-1$이고, $x^2=x-1$이다.\n주어진 식에 대입하면\n$2x^3-3x^2+4x-1=2(-1)-3(x-1)+4x-1=x=\\dfrac{1+\\sqrt{3}i}{2}$",
    "questionPlan": {
      "reason": "복소수 대입 및 차수 낮추기 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차식 도출 후 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수를 우변에 남겨 제곱함으로써 x^2-x+1=0과 x^3=-1을 얻어 삼차식의 차수를 낮추는 문항이다.",
    "primaryMethod": "2x-1=√3i를 제곱해 x^2=x-1, x^3=-1을 구한 뒤 다항식을 일차식으로 줄인다.",
    "decisiveStep": "실수부분 1/2을 이항해 허수부만 남긴 뒤 제곱하여 x^2-x+1=0을 만드는 단계",
    "crossConceptKeys": [
      "CC_DEGREE_REDUCTION"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "list",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 켤레복소수와 실수 조건",
    "tags": [
      "복소수",
      "켤레복소수",
      "항상 실수"
    ],
    "content": "$0$이 아닌 복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 다음 &lt;보기&gt; 중 항상 실수인 것만을 있는 대로 고른 것은? [4.4점]<br><br>&lt;보기&gt;<br>ㄱ. $(z-\\overline{z})i$ &nbsp;&nbsp; ㄴ. $z^2-\\overline{z}^2$ &nbsp;&nbsp; ㄷ. $(z+2)(\\overline{z}+2)$ &nbsp;&nbsp; ㄹ. $\\dfrac{1}{z}-\\dfrac{1}{\\overline{z}}$ &nbsp;&nbsp; ㅁ. $\\dfrac{z+\\overline{z}}{z\\overline{z}}$",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㅁ",
      "ㄱ, ㄴ, ㄷ, ㅁ",
      "ㄱ, ㄷ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "$z=a+bi$ ($a$, $b$는 실수, $a^2+b^2\\neq 0$)라 하자.\nㄱ. $(z-\\overline{z})i=2bi\\cdot i=-2b$이므로 항상 실수이다.\nㄴ. $z^2-\\overline{z}^2=4abi$이므로 $ab\\neq 0$이면 허수이다.\nㄷ. $(z+2)(\\overline{z}+2)=z\\overline{z}+2(z+\\overline{z})+4=(a^2+b^2)+4a+4$이므로 항상 실수이다.\nㄹ. $\\dfrac{1}{z}-\\dfrac{1}{\\overline{z}}=\\dfrac{\\overline{z}-z}{z\\overline{z}}=\\dfrac{-2bi}{a^2+b^2}$이므로 $b\\neq 0$이면 허수이다.\nㅁ. $\\dfrac{z+\\overline{z}}{z\\overline{z}}=\\dfrac{2a}{a^2+b^2}$이므로 항상 실수이다.\n따라서 항상 실수인 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "reason": "복소수 연산 결과가 항상 실수인지 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z=a+bi 대입 판별만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개 복소수 식에 z=a+bi를 적용해 허수부 소거 여부를 판별하는 문항이다.",
    "primaryMethod": "z=a+bi, z바=a-bi를 대입해 허수 i가 사라지는 식 ㄱ, ㄷ, ㅁ을 고른다.",
    "decisiveStep": "(z-z바)i에서 i가 한 번 더 곱해져 실수 -2b가 됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_COMPLEX"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "category": "이차방정식 > 이차방정식 f(ax+b)=0의 근",
    "tags": [
      "이차방정식",
      "치환",
      "두 근의 합"
    ],
    "content": "이차방정식 $f(x)=0$의 두 근의 합이 $6$일 때, 이차방정식 $f(2x-3)=0$의 두 근의 합은? [3.7점]",
    "choices": [
      "$4$",
      "$6$",
      "$9$",
      "$12$",
      "$15$"
    ],
    "answer": "②",
    "solution": "이차방정식 $f(x)=0$의 두 근을 $\\alpha$, $\\beta$라 하면 $\\alpha+\\beta=6$이다.\n$f(2x-3)=0$이 되려면 $2x-3=\\alpha$ 또는 $2x-3=\\beta$이어야 하므로\n두 근은 $x=\\dfrac{\\alpha+3}{2}$, $x=\\dfrac{\\beta+3}{2}$이다.\n따라서 두 근의 합은 $\\dfrac{\\alpha+3}{2}+\\dfrac{\\beta+3}{2}=\\dfrac{(\\alpha+\\beta)+6}{2}=\\dfrac{6+6}{2}=6$이다.",
    "questionPlan": {
      "reason": "합성된 일차식을 포함한 이차방정식 근의 합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2x-3=α, β 치환 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x)=0의 두 근 α, β의 합만 주어졌을 때 f(2x-3)=0의 근을 (α+3)/2 형태로 표현해 합을 구하는 기본 문항이다.",
    "primaryMethod": "2x-3=α, β에서 두 근을 (α+3)/2, (β+3)/2로 두고 α+β=6을 대입한다.",
    "decisiveStep": "f(2x-3)=0의 근이 α, β가 아니라 2x-3=α, β를 만족하는 x값임을 구분하는 단계",
    "crossConceptKeys": [
      "CC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_ROOT_OF_EQ"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-027",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "list",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 범위에서의 인수분해",
    "tags": [
      "복소수 범위",
      "인수분해",
      "근의 공식"
    ],
    "content": "이차식 $2x^2-4x+5$를 복소수의 범위에서 인수분해하면? [3.8점]",
    "choices": [
      "$2\\left(x+\\dfrac{2+\\sqrt{6}i}{2}\\right)\\left(x+\\dfrac{2-\\sqrt{6}i}{2}\\right)$",
      "$2\\left(x-\\dfrac{2+\\sqrt{6}i}{2}\\right)\\left(x-\\dfrac{2-\\sqrt{6}i}{2}\\right)$",
      "$2\\left(x-\\dfrac{2+\\sqrt{6}i}{2}\\right)\\left(x+\\dfrac{2-\\sqrt{6}i}{2}\\right)$",
      "$\\left(x-\\dfrac{2+\\sqrt{6}i}{2}\\right)\\left(x-\\dfrac{2-\\sqrt{6}i}{2}\\right)$",
      "$4\\left(x-\\dfrac{2+\\sqrt{6}i}{2}\\right)\\left(x-\\dfrac{2-\\sqrt{6}i}{2}\\right)$"
    ],
    "answer": "②",
    "solution": "이차방정식 $2x^2-4x+5=0$의 근을 구하면 짝수 근의 공식에 의하여\n$x=\\dfrac{2\\pm\\sqrt{2^2-2\\cdot 5}}{2}=\\dfrac{2\\pm\\sqrt{6}i}{2}$\n이차항의 계수가 $2$이므로 복소수의 범위에서 인수분해하면\n$2\\left(x-\\dfrac{2+\\sqrt{6}i}{2}\\right)\\left(x-\\dfrac{2-\\sqrt{6}i}{2}\\right)$이다.",
    "questionPlan": {
      "reason": "복소수 범위 이차식 인수분해 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근의 공식 적용만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 두 허근을 구한 뒤 최고차항 계수 2를 빠뜨리지 않고 인수분해하는 기본 문항이다.",
    "primaryMethod": "2x^2-4x+5=0의 두 허근을 근의 공식으로 구해 2(x-α)(x-β) 꼴로 쓴다.",
    "decisiveStep": "최고차항 계수 2를 앞에 곱하고 두 근 앞의 부호를 모두 마이너스로 맞추는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPLEX_FACTORIZATION"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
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
    "category": "이차방정식 > 근과 계수의 관계와 차수 낮추기",
    "tags": [
      "근과 계수의 관계",
      "차수 낮추기"
    ],
    "content": "이차방정식 $x^2-4x+6=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha^2-3\\alpha+8}+\\dfrac{\\alpha}{\\beta^2-3\\beta+8}$의 값은? [4.5점]",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\alpha$, $\\beta$는 $x^2-4x+6=0$의 두 근이므로 $\\alpha^2=4\\alpha-6$, $\\beta^2=4\\beta-6$이다.\n따라서 $\\alpha^2-3\\alpha+8=(4\\alpha-6)-3\\alpha+8=\\alpha+2$, $\\beta^2-3\\beta+8=\\beta+2$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=6$이므로\n$\\dfrac{\\beta}{\\alpha+2}+\\dfrac{\\alpha}{\\beta+2}=\\dfrac{\\alpha^2+\\beta^2+2(\\alpha+\\beta)}{(\\alpha+2)(\\beta+2)}$\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=16-12=4$이므로\n분자는 $4+2(4)=12$, 분모는 $\\alpha\\beta+2(\\alpha+\\beta)+4=6+8+4=18$이다.\n따라서 구하는 값은 $\\dfrac{12}{18}=\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "reason": "분모 차수 낮추기 후 통분하는 근과 계수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차식 치환과 통분만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 이차식을 근의 대입으로 일차식으로 줄인 뒤 통분해 근과 계수의 관계를 적용하는 문항이다.",
    "primaryMethod": "α^2=4α-6을 분모에 대입해 α+2로 줄이고 통분해 α+β=4, αβ=6을 넣는다.",
    "decisiveStep": "분모를 일차식 α+2, β+2로 먼저 단순화한 뒤 통분하는 단계",
    "crossConceptKeys": [
      "CC_DEGREE_REDUCTION"
    ],
    "conditionKeys": [
      "COND_ROOT_OF_EQ"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 두 근의 차와 근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "두 근의 차"
    ],
    "content": "이차방정식 $x^2-(2k+1)x+k+2=0$의 두 근의 차가 $3$일 때, 모든 실수 $k$의 값의 곱은? [4.3점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$"
    ],
    "answer": "③",
    "solution": "두 근을 $\\alpha$, $\\beta$라 하면 $\\alpha+\\beta=2k+1$, $\\alpha\\beta=k+2$이다.\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=(2k+1)^2-4(k+2)=4k^2-7$\n두 근의 차가 $3$이므로 $4k^2-7=3^2=9 \\implies 4k^2=16 \\implies k^2=4$\n따라서 $k=2$ 또는 $k=-2$이므로 모든 실수 $k$의 값의 곱은 $2\\times(-2)=-4$이다.",
    "questionPlan": {
      "reason": "두 근의 차 조건으로 미정계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식 변형 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차 제곱 공식으로 k에 대한 이차방정식을 세워 두 실수 k의 곱을 구하는 문항이다.",
    "primaryMethod": "(α-β)^2=(α+β)^2-4αβ=9에 2k+1과 k+2를 대입해 4k^2=16을 푼다.",
    "decisiveStep": "두 근의 차가 3임을 (α-β)^2=9로 바꿔 일차항 4k가 소거됨을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ROOT_DIFFERENCE"
    ],
    "integrationPattern": "NONE",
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 축의 위치에 따른 최대·최소",
    "tags": [
      "이차함수",
      "축의 위치 분류",
      "최댓값"
    ],
    "content": "$0\\le x\\le 2$에서 이차함수 $f(x)=-x^2+2ax-a+3$의 최댓값이 $7$일 때, 모든 실수 $a$의 값의 합은? [5.2점]",
    "choices": [
      "$-4$",
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{3}{2}$",
      "$-\\dfrac{4}{3}$",
      "$\\dfrac{8}{3}$"
    ],
    "answer": "④",
    "solution": "$f(x)=-(x-a)^2+a^2-a+3$이므로 축은 $x=a$이고 위로 볼록하다.\n(i) $a<0$일 때: $x=0$에서 최댓값을 가지므로 $f(0)=-a+3=7 \\implies a=-4$ (조건 만족)\n(ii) $0\\le a\\le 2$일 때: $x=a$에서 최댓값을 가지므로 $f(a)=a^2-a+3=7 \\implies a^2-a-4=0$\n이때 $a=\\dfrac{1\\pm\\sqrt{17}}{2}$는 모두 $0\\le a\\le 2$에 속하지 않는다.\n(iii) $a>2$일 때: $x=2$에서 최댓값을 가지므로 $f(2)=-4+4a-a+3=3a-1=7 \\implies a=\\dfrac{8}{3}$ (조건 만족)\n따라서 모든 실수 $a$의 값의 합은 $-4+\\dfrac{8}{3}=-\\dfrac{4}{3}$이다.",
    "questionPlan": {
      "reason": "축 x=a의 위치에 따른 제한구간 이차함수 최댓값 분류 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3가지 구간 분류와 범위 적합성 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 x=a가 구간 [0,2]의 왼쪽·내부·오른쪽인 3경우로 나누고 각 해가 해당 구간 조건을 만족하는지 거르는 심화 문항이다.",
    "primaryMethod": "축 x=a를 a<0, 0<=a<=2, a>2로 나누어 최댓값 7을 세우고 범위 조건에 맞는 해만 남긴다.",
    "decisiveStep": "0<=a<=2에서 나온 근 (1±√17)/2가 모두 구간 밖이라 탈락함을 정확히 걸러내는 단계",
    "crossConceptKeys": [
      "CC_CASE_SPLIT",
      "CC_DOMAIN_CHECK"
    ],
    "conditionKeys": [
      "COND_BOUNDED_DOMAIN"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 두 이차함수와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "직선",
      "판별식"
    ],
    "content": "점 $(0, 3)$을 지나는 직선 $y=ax+b$가 이차함수 $f(x)=-x^2+4x-1$의 그래프와 한 점에서 접하고, 이차함수 $g(x)=x^2+2x+5$의 그래프와 서로 다른 두 점에서 만날 때, $a+b$의 값은? [5.2점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "직선 $y=ax+b$가 점 $(0, 3)$을 지나므로 $b=3$이다.\n$y=ax+3$이 $f(x)=-x^2+4x-1$과 접하므로 $-x^2+4x-1=ax+3$, 즉 $x^2+(a-4)x+4=0$의 판별식 $D_1=0$이어야 한다.\n$D_1=(a-4)^2-16=0 \\implies a=0$ 또는 $a=8$\n또 $y=ax+3$이 $g(x)=x^2+2x+5$와 서로 다른 두 점에서 만나므로 $x^2+(2-a)x+2=0$의 판별식 $D_2>0$이어야 한다.\n$a=0$이면 $D_2=4-8=-4<0$이므로 부적합하고, $a=8$이면 $D_2=(-6)^2-8=28>0$이므로 적합하다.\n따라서 $a=8$, $b=3$이므로 $a+b=11$이다.",
    "questionPlan": {
      "reason": "직선이 두 포물선에 대해 각각 접함과 두 점 교차 조건을 만족하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 판별식 D1=0과 D2>0 연립 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 조건 D1=0에서 나온 두 기울기 후보 중 다른 이차함수와의 두 점 교차 조건 D2>0을 만족하는 하나를 가려내는 심화 문항이다.",
    "primaryMethod": "b=3을 확정한 뒤 f와 접할 조건 D1=0으로 a=0, 8을 구하고 g와 두 점에서 만날 조건 D2>0으로 a=8을 택한다.",
    "decisiveStep": "a=0일 때 g(x)와 만나지 않음을 두 번째 판별식 D2<0으로 배제하는 단계",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_TANGENT",
      "COND_TWO_DISTINCT_INTERSECTIONS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 작성",
    "tags": [
      "삼차방정식",
      "근과 계수의 관계",
      "서술형"
    ],
    "content": "삼차방정식 $x^3+2x^2-3x+1=0$의 세 근을 $\\alpha$, $\\beta$, $\\gamma$라 할 때, $\\alpha+1$, $\\beta+1$, $\\gamma+1$을 세 근으로 하고 $x^3$의 계수가 $1$인 삼차방정식을 구하시오. [3점]",
    "choices": [],
    "answer": "$x^3-x^2-4x+5=0$",
    "solution": "구하는 삼차방정식의 한 근을 $t=x+1$이라 하면 $x=t-1$이므로 주어진 방정식에 대입하면\n$(t-1)^3+2(t-1)^2-3(t-1)+1=0$\n$(t^3-3t^2+3t-1)+(2t^2-4t+2)-3t+3+1=0$\n$t^3-t^2-4t+5=0$\n따라서 구하는 삼차방정식은 $x^3-x^2-4x+5=0$이다.",
    "questionPlan": {
      "reason": "평행이동된 세 근을 갖는 삼차방정식 작성 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=t-1 치환 전개만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 근이 각각 1씩 커진 삼차방정식을 x=t-1 치환으로 간결하게 작성하는 서술형 문항이다.",
    "primaryMethod": "t=x+1에서 x=t-1을 원방정식에 대입해 전개한다.",
    "decisiveStep": "세 근의 합·곱·세 수의 곱을 각각 전개하는 대신 x=t-1 치환으로 한 번에 식을 얻는 단계",
    "crossConceptKeys": [
      "CC_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_NONE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-040",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 허근과 이차식 결정",
    "tags": [
      "삼차방정식",
      "허근",
      "이차식 결정",
      "서술형"
    ],
    "content": "삼차방정식 $x^3-2x^2-2x-3=0$의 한 허근을 $w$라 할 때, 다음 물음에 답하시오.<br>(1) $w^{2028}+w^{2027}+w^{2026}+\\cdots+w^2+w+1$의 값을 구하시오. [3점]<br>(2) 계수가 실수인 이차식 $f(x)$가 다음 조건을 만족시킬 때, $f(x)$를 구하시오. [4점]<br>(가) $\\overline{w}f(w)=2$ &nbsp;&nbsp; (나) $f(0)=2$",
    "choices": [],
    "answer": "(1) $1$; (2) $f(x)=2x^2+4x+2$",
    "solution": "$x^3-2x^2-2x-3=(x-3)(x^2+x+1)=0$이고 $w$는 허근이므로 $w^2+w+1=0$, $w^3=1$, $\\overline{w}=w^2$이다.\n(1) $w^3=1$이고 $w+w^2+w^3=0$이므로 연속한 $3$개 항의 합이 $0$이다.\n$2028$은 $3$의 배수이므로 $w+w^2+\\cdots+w^{2028}=0$이고, 구하는 식의 값은 $1+0=1$이다.\n(2) $\\overline{w}f(w)=w^2f(w)=2$의 양변에 $w$를 곱하면 $w^3f(w)=2w$, 즉 $f(w)=2w$이다.\n$f(x)-2x=0$은 계수가 실수인 이차방정식이고 $w$를 근으로 가지므로 $\\overline{w}$도 근으로 갖는다.\n따라서 $f(x)-2x=a(x^2+x+1)$ ($a\\neq 0$)이라 할 수 있다.\n조건 (나)에서 $f(0)=a=2$이므로 $f(x)=2(x^2+x+1)+2x=2x^2+4x+2$이다.",
    "questionPlan": {
      "reason": "삼차방정식 허근의 주기 합과 실계수 이차식 결정 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 후 w^3=1, f(w)=2w 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 (x-3)(x^2+x+1)로 인수분해해 w^3=1 주기 합을 구하고, w바·f(w)=2를 f(w)-2w=0으로 변환해 실계수 이차식을 복원하는 최고난도 서술형 문항이다.",
    "primaryMethod": "w^3=1과 w바=w^2을 이용해 w바f(w)=2를 f(w)-2w=0으로 바꾸고 a(x^2+x+1)과 f(0)=2로 결정한다.",
    "decisiveStep": "w바f(w)=2 양변에 w를 곱해 f(w)=2w, 즉 f(x)-2x=a(x^2+x+1) 꼴을 끌어내는 단계",
    "crossConceptKeys": [
      "CC_PERIODICITY",
      "CC_CONJUGATE_ROOT"
    ],
    "conditionKeys": [
      "COND_IMAGINARY_ROOT",
      "COND_REAL_COEFF"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱과 합",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성",
      "서술형"
    ],
    "content": "두 실수 $a$, $b$에 대하여 $(-i)+2(-i)^2+3(-i)^3+4(-i)^4+\\cdots+99(-i)^{99}=a+bi$일 때, $b-a$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [5점]",
    "choices": [],
    "answer": "$100$",
    "solution": "연속한 $4$개 항씩 묶으면\n$(-i)+2(-1)+3i+4=2+2i$\n$5(-i)+6(-1)+7i+8=2+2i$\n이와 같이 연속한 $4$개 항의 합은 항상 $2+2i$이다.\n$99=4\\times 24+3$이므로 $1$항부터 $96$항까지의 합은 $24(2+2i)=48+48i$이다.\n남은 $97$, $98$, $99$번째 항의 합은 $97(-i)+98(-1)+99i=-98+2i$이다.\n따라서 전체 합은 $(48+48i)+(-98+2i)=-50+50i$이므로 $a=-50$, $b=50$이고 $b-a=50-(-50)=100$이다.",
    "questionPlan": {
      "reason": "계수가 등차수열인 (-i)^k 주기 합 계산 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4개 항 묶음 규칙만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(-i)^k의 4주기 규칙으로 4개 항씩 묶으면 항상 2+2i가 됨을 파악해 99항까지의 합을 구하는 서술형 문항이다.",
    "primaryMethod": "4개 항의 합이 항상 2+2i임을 확인해 24묶음을 더한 뒤 마지막 3항을 추가한다.",
    "decisiveStep": "99=4×24+3으로 묶음 수 24와 나머지 3항을 정확히 분리하는 단계",
    "crossConceptKeys": [
      "CC_PERIODICITY"
    ],
    "conditionKeys": [
      "COND_COMPLEX_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 조건을 만족하는 이차함수의 결정",
    "tags": [
      "이차함수",
      "대칭축",
      "접선",
      "서술형"
    ],
    "content": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때, 함수 $y=f(x)$의 그래프와 $x$축의 두 교점 $(\\alpha, 0)$, $(\\beta, 0)$에 대하여 $\\alpha-\\beta$의 값을 구하시오. (단, $\\alpha>\\beta$) [5점]<br><br>(가) 모든 실수 $x$에 대하여 $f(3-x)=f(3+x)$이다.<br>(나) $1\\le x\\le 6$일 때, 함수 $f(x)$의 최댓값은 $16$, 최솟값은 $-2$이다.<br>(다) 이차함수 $y=f(x)$의 그래프와 직선 $y=4x-16$은 접한다.",
    "choices": [],
    "answer": "$2$",
    "solution": "조건 (가)에 의하여 이차함수 $y=f(x)$의 축의 방정식은 $x=3$이므로 $f(x)=a(x-3)^2+q$ ($a\\neq 0$)라 하자.\n조건 (나)의 범위 $1\\le x\\le 6$에서 축 $x=3$으로부터 가장 먼 끝점은 $x=6$이다.\n(i) $a>0$일 때: $x=3$에서 최솟값 $q=-2$, $x=6$에서 최댓값 $9a-2=16 \\implies a=2$이다.\n이때 $f(x)=2(x-3)^2-2$이고 직선 $y=4x-16$과 연립하면\n$2x^2-12x+16=4x-16 \\implies 2x^2-16x+32=2(x-4)^2=0$이므로 접한다. (적합)\n(ii) $a<0$일 때: $x=3$에서 최댓값 $q=16$, $x=6$에서 최솟값 $9a+16=-2 \\implies a=-2$이다.\n이때 $f(x)=-2(x-3)^2+16$과 직선 $y=4x-16$을 연립하면 $-2x^2+8x+14=0$의 판별식 $D/4=16+28=44\\neq 0$이므로 접하지 않는다. (부적합)\n따라서 $f(x)=2(x-3)^2-2=2(x-2)(x-4)$이므로 두 $x$절편은 $\\alpha=4$, $\\beta=2$이고 $\\alpha-\\beta=4-2=2$이다.",
    "questionPlan": {
      "reason": "대칭축·최대최소·접선 조건으로 이차함수를 결정하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "볼록성(a>0, a<0) 분기와 판별식 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(3-x)=f(3+x)에서 축 x=3을 읽고, a>0과 a<0 두 경우를 각각 구한 뒤 직선 y=4x-16과의 접선 조건으로 유일한 식을 확정하는 서술형 문항이다.",
    "primaryMethod": "f(x)=a(x-3)^2+q를 세워 a>0, a<0 두 후보를 구한 뒤 y=4x-16과의 판별식 D=0으로 a=2를 확정한다.",
    "decisiveStep": "최고차항 부호 a>0, a<0 두 가지 가능성을 모두 검토하고 조건 (다)의 접선 판별식으로 하나를 배제하는 단계",
    "crossConceptKeys": [
      "CC_CASE_SPLIT",
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_SYMMETRY_AXIS",
      "COND_BOUNDED_DOMAIN",
      "COND_TANGENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
