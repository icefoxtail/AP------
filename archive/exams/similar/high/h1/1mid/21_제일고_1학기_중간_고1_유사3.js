window.examTitle = "21_제일고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2021 제일고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "21_제일고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/21_제일고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    1,
    2,
    5,
    2,
    4,
    1,
    2,
    4,
    3,
    5,
    4,
    1,
    3,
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
    "points": 3.7,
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
    "category": "다항식의 전개",
    "tags": [
      "다항식",
      "전개식",
      "계수"
    ],
    "content": "다항식 $(x-2)(x^2+2x+4)(x+1)^3$의 전개식에서 $x^4$의 계수는? [3.7점]",
    "choices": [
      "$3$",
      "$1$",
      "$-1$",
      "$-3$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "$(x-2)(x^2+2x+4)=x^3-8$이고 $(x+1)^3=x^3+3x^2+3x+1$이므로\n$(x-2)(x^2+2x+4)(x+1)^3=(x^3-8)(x^3+3x^2+3x+1)$\n이 전개식에서 $x^4$ 항은 $x^3\\cdot 3x=3x^4$뿐이므로 $x^4$의 계수는 $3$이다.",
    "questionPlan": {
      "reason": "순수 다항식 전개 계수 찾기 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세제곱 차 공식과 완전세제곱식 전개 후 x^4 항만 추출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(x-2)(x^2+2x+4)=x^3-8로 먼저 묶은 뒤 (x+1)^3과 곱해 필요한 x^4 항의 계수만 구하는 기본 문항이다.",
    "primaryMethod": "(x-2)(x^2+2x+4)=x^3-8과 (x+1)^3을 곱해 x^4 항의 계수만 추출한다.",
    "decisiveStep": "앞의 세 식을 x^3-8로 먼저 간단히 정리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-004",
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해의 활용",
    "tags": [
      "인수분해",
      "수의 계산"
    ],
    "content": "$6^4=1296$임을 이용하여 $5(6^3+6^2+6+1)+1$을 계산한 값은? [3.9점]",
    "choices": [
      "$1294$",
      "$1295$",
      "$1296$",
      "$1297$",
      "$1298$"
    ],
    "answer": "③",
    "solution": "$5=6-1$이므로\n$5(6^3+6^2+6+1)+1=(6-1)(6^3+6^2+6+1)+1=(6^4-1)+1=6^4=1296$이다.",
    "questionPlan": {
      "reason": "순수 인수분해 역이용 수 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "5=6-1을 이용해 6^4-1로 간단히 한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5를 6-1로 바꾸어 (x-1)(x^3+x^2+x+1)=x^4-1 항등식을 적용하는 기본 문항이다.",
    "primaryMethod": "5=6-1로 치환해 (6-1)(6^3+6^2+6+1)=6^4-1을 적용한다.",
    "decisiveStep": "앞의 인수 5를 6-1로 해석해 6^4-1을 끌어내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SUBSTITUTION_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-018",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.6,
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
    "category": "곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "분수식"
    ],
    "content": "$x^2-4x+2=0$일 때, $x^2+\\dfrac{4}{x^2}+x^3+\\dfrac{8}{x^3}$의 값은? [4.6점]",
    "choices": [
      "$52$",
      "$48$",
      "$44$",
      "$40$",
      "$36$"
    ],
    "answer": "①",
    "solution": "$x=0$을 대입하면 $2=0$으로 모순이므로 $x\\ne 0$이다.\n$x^2-4x+2=0$의 양변을 $x$로 나누면 $x-4+\\dfrac{2}{x}=0$, 즉 $x+\\dfrac{2}{x}=4$이다.\n따라서\n$x^2+\\dfrac{4}{x^2}=\\left(x+\\dfrac{2}{x}\\right)^2-4=4^2-4=12$\n$x^3+\\dfrac{8}{x^3}=\\left(x+\\dfrac{2}{x}\\right)^3-6\\left(x+\\dfrac{2}{x}\\right)=4^3-6\\times 4=40$\n이므로 구하는 값은 $12+40=52$이다.",
    "questionPlan": {
      "reason": "순수 곱셈 공식 변형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양변을 x로 나누어 x+2/x=4를 구한 뒤 제곱합과 세제곱합을 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 양변을 x로 나누어 x+2/x=4를 얻은 뒤 이차 대칭식과 삼차 대칭식의 합을 동시에 구하는 문항이다.",
    "primaryMethod": "x+2/x=4를 구한 뒤 x^2+4/x^2과 x^3+8/x^3을 변형 공식으로 계산한다.",
    "decisiveStep": "양변을 x로 나누어 x+2/x=4를 이끌어내고 상수항 2에 맞춰 변형 공식을 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRIC_POLYNOMIAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "category": "다항식의 나눗셈과 조립제법",
    "tags": [
      "다항식",
      "나눗셈",
      "조립제법"
    ],
    "content": "다항식 $4x^3-4x^2+7x+1$을 $2x-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(1)+2R$의 값은? [5.2점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "조립제법을 이용하여 $4x^3-4x^2+7x+1$을 $x-\\dfrac{1}{2}$로 나누면\n$4x^3-4x^2+7x+1=\\left(x-\\dfrac{1}{2}\\right)(4x^2-2x+6)+4$\n$=(2x-1)(2x^2-x+3)+4$\n따라서 $Q(x)=2x^2-x+3$, $R=4$이다.\n$Q(1)=2-1+3=4$이므로 $Q(1)+2R=4+2\\times 4=12$이다.",
    "questionPlan": {
      "reason": "순수 조립제법 몫 보정 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x-1/2로 나눈 몫을 2로 나누어 2x-1로 나눈 몫 Q(x)를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 2인 2x-1로 나눌 때 조립제법으로 얻은 몫을 2로 나누어 Q(x)를 보정하는 문항이다.",
    "primaryMethod": "x-1/2로 조립제법을 수행한 뒤 몫을 2로 나누어 Q(x)=2x^2-x+3을 얻는다.",
    "decisiveStep": "(x-1/2)(4x^2-2x+6)을 (2x-1)(2x^2-x+3)으로 보정하는 단계이다.",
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식의 성질",
    "tags": [
      "항등식",
      "수치대입법",
      "짝수차 계수"
    ],
    "content": "등식 $(3x-2)^5=a_0+a_1x+a_2x^2+a_3x^3+a_4x^4+a_5x^5$이 $x$에 대한 항등식일 때, $a_0+a_2+a_4$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_5$는 상수이다.) [4.4점]",
    "choices": [
      "$1563$",
      "$1562$",
      "$0$",
      "$-1561$",
      "$-1562$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식의 양변에 $x=1$을 대입하면\n$1^5=1=a_0+a_1+a_2+a_3+a_4+a_5$  … ①\n양변에 $x=-1$을 대입하면\n$(-5)^5=-3125=a_0-a_1+a_2-a_3+a_4-a_5$  … ②\n①과 ②를 변끼리 더하면\n$2(a_0+a_2+a_4)=1+(-3125)=-3124$\n따라서 $a_0+a_2+a_4=-1562$이다.",
    "questionPlan": {
      "reason": "순수 항등식 수치대입 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=1과 x=-1을 대입하여 더한 뒤 2로 나눈다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 x=1, -1을 대입해 연립함으로써 짝수차 항 계수의 합 a_0+a_2+a_4를 구하는 문항이다.",
    "primaryMethod": "x=1, x=-1 대입식을 더해 홀수차 항을 소거하고 2로 나눈다.",
    "decisiveStep": "(-5)^5=-3125의 부호와 짝수차 합 공식 (f(1)+f(-1))/2를 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 5.2,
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
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "삼차식으로 나눈 나머지"
    ],
    "content": "다항식 $f(x)$를 $(x+1)^2$으로 나눈 나머지가 $3x+2$이고, $x-2$로 나눈 나머지가 $17$일 때, $f(x)$를 $(x+1)^2(x-2)$로 나눈 나머지를 $R(x)$라 하자. $R(1)$의 값은? [5.2점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$f(x)$를 $(x+1)^2(x-2)$로 나눈 몫을 $Q(x)$라 하면 나머지 $R(x)$는 이차 이하의 다항식이다.\n$f(x)=(x+1)^2(x-2)Q(x)+R(x)$\n$f(x)$를 $(x+1)^2$으로 나눈 나머지가 $3x+2$이므로 상수 $a$에 대하여\n$R(x)=a(x+1)^2+3x+2$\n로 놓을 수 있다. $f(2)=17$이므로\n$R(2)=9a+8=17$에서 $a=1$이다.\n따라서 $R(x)=(x+1)^2+3x+2$이므로 $R(1)=2^2+3+2=9$이다.",
    "questionPlan": {
      "reason": "순수 나머지정리 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(x)=a(x+1)^2+3x+2로 두고 R(2)=17을 대입한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 (x+1)^2으로 나눈 나머지 조건으로 R(x)=a(x+1)^2+3x+2를 세우고 R(2)=17로 a를 구하는 문항이다.",
    "primaryMethod": "R(x)=a(x+1)^2+3x+2로 놓고 R(2)=17에서 a=1을 구해 R(1)을 계산한다.",
    "decisiveStep": "삼차식으로 나눈 나머지 R(x)를 (x+1)^2의 배수 더하기 3x+2 꼴로 설정하는 단계이다.",
    "crossConceptKeys": [],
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공식",
      "진위 판별"
    ],
    "content": "다음 중 다항식의 인수분해가 옳지 않은 것은? [4.4점]",
    "choices": [
      "$x^3+3x^2+3x+1=(x+1)^3$",
      "$8x^3-1=(2x-1)(4x^2+2x+1)$",
      "$x^4+x^2+1=(x^2+x+1)(x^2-x+1)$",
      "$a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2+ab+bc+ca)$",
      "$x^3-2x^2-5x+6=(x-1)(x+2)(x-3)$"
    ],
    "answer": "④",
    "solution": "① $(x+1)^3=x^3+3x^2+3x+1$로 옳다.\n② $(2x)^3-1^3=(2x-1)(4x^2+2x+1)$로 옳다.\n③ $x^4+x^2+1=(x^2+1)^2-x^2=(x^2+x+1)(x^2-x+1)$로 옳다.\n④ $a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$이므로 옳지 않다.\n⑤ $(x-1)(x+2)(x-3)=(x^2+x-2)(x-3)=x^3-2x^2-5x+6$으로 옳다.",
    "questionPlan": {
      "reason": "인수분해 공식 진위 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "다섯 개 다항식의 인수분해 공식과 전개를 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전세제곱, 세제곱 차, 복이차식, 세 문자 세제곱 공식, 인수정리 인수분해를 종합 점검하는 문항이다.",
    "primaryMethod": "복이차식 x^4+x^2+1과 세 문자 공식 a^3+b^3+c^3-3abc 등의 부호를 검증한다.",
    "decisiveStep": "a^3+b^3+c^3-3abc 공식의 이차 인수가 -ab-bc-ca임을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FACTOR_FORMULAS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "삼차방정식의 근의 판별",
    "tags": [
      "삼차방정식",
      "서로 다른 세 실근",
      "판별식"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3-(a+5)x^2+6ax-a^2=0$이 서로 다른 세 실근을 갖도록 하는 모든 자연수 $a$의 값의 합은? [3.7점]",
    "choices": [
      "$17$",
      "$15$",
      "$13$",
      "$11$",
      "$9$"
    ],
    "answer": "①",
    "solution": "주어진 삼차방정식의 좌변에 $x=a$를 대입하면\n$a^3-(a+5)a^2+6a^2-a^2=a^3-a^3-5a^2+6a^2-a^2=0$\n이므로 $x-a$를 인수로 갖는다. 조립제법으로 인수분해하면\n$(x-a)(x^2-5x+a)=0$\n서로 다른 세 실근을 가지려면 이차방정식 $x^2-5x+a=0$이 $x=a$가 아닌 서로 다른 두 실근을 가져야 한다.\n(i) 판별식 $D=25-4a>0$에서 $a<\\dfrac{25}{4}=6.25$\n(ii) $x=a$를 근으로 갖지 않아야 하므로 $a^2-5a+a=a(a-4)\\ne 0$, 즉 $a\\ne 4$ ($a$는 자연수)\n따라서 조건을 만족시키는 자연수 $a$는 $1, 2, 3, 5, 6$이므로 그 합은\n$1+2+3+5+6=17$이다.",
    "questionPlan": {
      "reason": "삼차방정식 인수분해와 서로 다른 세 실근 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(x-a)(x^2-5x+a)=0으로 분해해 판별식 D>0과 x≠a 조건을 적용한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식에서 x=a 인수를 찾아낸 뒤 이차식의 판별식 D>0뿐 아니라 중근 방지 조건 a≠4까지 제외해야 하는 발전 문항이다.",
    "primaryMethod": "x=a 대입으로 (x-a)(x^2-5x+a)=0을 얻고 D>0과 a^2-4a≠0 조건을 함께 적용한다.",
    "decisiveStep": "x=a가 이차방정식 x^2-5x+a=0의 근이 되는 a=4를 제외하는 단계이다.",
    "crossConceptKeys": [
      "CC_CUBIC_THREE_DISTINCT_ROOTS"
    ],
    "conditionKeys": [
      "COND_FACTOR_THEOREM",
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해의 활용",
    "tags": [
      "인수분해",
      "치환",
      "수의 계산"
    ],
    "content": "$\\sqrt{13\\times 15\\times 17\\times 19+16}$의 값은? [4.9점]",
    "choices": [
      "$249$",
      "$251$",
      "$253$",
      "$255$",
      "$257$"
    ],
    "answer": "②",
    "solution": "$x=13$으로 놓으면\n$13\\times 15\\times 17\\times 19+16=x(x+2)(x+4)(x+6)+16$\n$=\\{x(x+6)\\}\\{(x+2)(x+4)\\}+16$\n$=(x^2+6x)(x^2+6x+8)+16$\n$t=x^2+6x$로 치환하면\n$t(t+8)+16=t^2+8t+16=(t+4)^2=(x^2+6x+4)^2$\n따라서\n$\\sqrt{13\\times 15\\times 17\\times 19+16}=13^2+6\\times 13+4=169+78+4=251$이다.",
    "questionPlan": {
      "reason": "치환을 이용한 근호 수 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=13 치환 후 네 일차식을 짝지어 완전제곱식으로 정리한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차수열 13, 15, 17, 19의 곱에 16을 더한 식을 문자 치환과 짝짓기로 (x^2+6x+4)^2으로 만드는 문항이다.",
    "primaryMethod": "x=13으로 치환해 (x^2+6x)(x^2+6x+8)+16=(x^2+6x+4)^2으로 변형한다.",
    "decisiveStep": "x(x+6)과 (x+2)(x+4)를 짝지어 공통부분 x^2+6x를 만드는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PAIR_SUBSTITUTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-018",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "category": "복소수의 거듭제곱",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{\\sqrt{2}}$일 때, $z^{2020}-z^{2022}+z^{2024}$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$0$",
      "$1$",
      "$-1$",
      "$i$",
      "$-i$"
    ],
    "answer": "④",
    "solution": "$z^2=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=\\dfrac{2i}{2}=i$이므로 $z^4=-1$, $z^8=1$이다.\n$2020=8\\times 252+4$, $2022=8\\times 252+6$, $2024=8\\times 253$이므로\n$z^{2020}=z^4=-1$\n$z^{2022}=z^6=z^4\\cdot z^2=-i$\n$z^{2024}=1$\n따라서 $z^{2020}-z^{2022}+z^{2024}=-1-(-i)+1=i$이다.",
    "questionPlan": {
      "reason": "순수 복소수 거듭제곱 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z^2=i, z^8=1 주기로 지수를 줄여 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "z^2=i에서 주기 8을 확인해 2020, 2022, 2024 제곱을 각각 -1, -i, 1로 계산하는 문항이다.",
    "primaryMethod": "z^2=i, z^4=-1, z^8=1을 이용해 지수를 8로 나눈 나머지로 환원한다.",
    "decisiveStep": "z^2022=z^6=-i의 부호와 뺄셈 기호를 정확히 처리하는 단계이다.",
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수의 상등",
    "tags": [
      "복소수",
      "켤레복소수",
      "복소수의 상등"
    ],
    "content": "등식 $(3-i)z+(1+2i)\\overline{z}=6-i$를 만족시키는 복소수 $z$는? (단, $\\overline{z}$는 $z$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [4.1점]",
    "choices": [
      "$3+2i$",
      "$2-3i$",
      "$3-2i$",
      "$-3+2i$",
      "$2+3i$"
    ],
    "answer": "③",
    "solution": "$z=a+bi$ ($a$, $b$는 실수)라 하면 $\\overline{z}=a-bi$이므로\n$(3-i)(a+bi)+(1+2i)(a-bi)=(3a+b)+(3b-a)i+(a+2b)+(2a-b)i$\n$=(4a+3b)+(a+2b)i=6-i$\n복소수가 서로 같을 조건에 의하여\n$4a+3b=6$, $a+2b=-1$\n두 식을 연립하여 풀면 $a=3$, $b=-2$이므로 $z=3-2i$이다.",
    "questionPlan": {
      "reason": "순수 복소수 방정식 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z=a+bi 대입 후 복소수의 상등으로 a, b를 연립해 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "z=a+bi, z̄=a-bi를 대입해 실수부분과 허수부분을 비교하는 연립방정식으로 복소수 z를 구하는 문항이다.",
    "primaryMethod": "z=a+bi를 대입해 (4a+3b)+(a+2b)i=6-i를 얻고 연립방정식을 푼다.",
    "decisiveStep": "실수부분과 허수부분을 각각 6, -1과 같다고 두어 연립하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPLEX_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수의 성질",
    "tags": [
      "복소수",
      "순허수 조건",
      "음의 실수"
    ],
    "content": "복소수 $z=(1+i)x^2-(2+4i)x-3+3i$에 대하여 $z^2$이 음의 실수가 되도록 하는 실수 $x$의 값을 $a$, 그때의 $z$의 허수부분을 $b$라 할 때, $ab$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$8$",
      "$4$",
      "$-4$",
      "$-6$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "$z$를 실수부분과 허수부분으로 정리하면\n$z=(x^2-2x-3)+(x^2-4x+3)i=(x-3)(x+1)+(x-3)(x-1)i$\n$z^2$이 음의 실수가 되려면 $z$는 $0$이 아닌 순허수이어야 하므로\n$(x-3)(x+1)=0$이고 $(x-3)(x-1)\\ne 0$\n따라서 $a=x=-1$이다.\n이때 $z=(-1-3)(-1-1)i=8i$이므로 허수부분은 $b=8$이다.\n그러므로 $ab=(-1)\\times 8=-8$이다.",
    "questionPlan": {
      "reason": "복소수 정리 및 순허수 조건 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실수부분=0, 허수부분≠0 조건으로 x=-1을 찾고 허수부분을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "z^2<0 조건에서 실수부분=0의 해 중 허수부분도 0이 되는 x=3을 제외하고 x=-1만 선택해야 하는 문항이다.",
    "primaryMethod": "z=(x-3)(x+1)+(x-3)(x-1)i로 정리해 순허수 조건으로 a=-1, b=8을 구한다.",
    "decisiveStep": "x=3일 때 z=0이 되어 z^2=0이므로 제외됨을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PURE_IMAGINARY"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.3,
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
    "category": "판별식과 항등식",
    "tags": [
      "판별식",
      "항등식",
      "중근",
      "실근"
    ],
    "content": "이차방정식 $x^2-2(k+3)x+k^2+ak+9=0$이 실수 $k$의 값에 관계없이 항상 중근을 갖도록 하는 실수를 $a$, 이차방정식 $x^2-6x-2b+1=0$이 실근을 갖도록 하는 가장 작은 정수를 $b$라 할 때, $a+b$의 값은? [4.3점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-2(k+3)x+k^2+ak+9=0$이 항상 중근을 가지므로 판별식 $D_1$에 대하여\n$\\dfrac{D_1}{4}=(k+3)^2-(k^2+ak+9)=(6-a)k=0$\n이 식이 실수 $k$의 값에 관계없이 항상 성립하므로 $6-a=0$에서 $a=6$이다.\n한편 이차방정식 $x^2-6x-2b+1=0$이 실근을 가지므로 판별식 $D_2$에 대하여\n$\\dfrac{D_2}{4}=(-3)^2-(-2b+1)=2b+8\\ge 0$\n따라서 $b\\ge -4$이므로 가장 작은 정수 $b$는 $-4$이다.\n그러므로 $a+b=6+(-4)=2$이다.",
    "questionPlan": {
      "reason": "판별식과 항등식 결합 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 판별식 조건 D_1=0(항등식)과 D_2≥0을 각각 풀어 a, b를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "k에 대한 항등식 중근 조건으로 a를 구하고, 별도의 실근 판별식 D/4≥0에서 최소 정수 b를 구하는 문항이다.",
    "primaryMethod": "D_1/4=(6-a)k=0에서 a=6을 구하고 D_2/4=2b+8≥0에서 최소 정수 b=-4를 구한다.",
    "decisiveStep": "실근 조건 D_2/4≥0에 등호를 포함해 b=-4를 결정하는 단계이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_IDENTITY"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수와 이차방정식",
    "tags": [
      "이차함수",
      "x절편"
    ],
    "content": "이차함수 $y=2x^2+ax-10$의 그래프가 $x$축과 서로 다른 두 점 $A(-1, 0)$, $B(b, 0)$에서 만날 때, 두 실수 $a$, $b$에 대하여 $a+2b$의 값은? [4.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "점 $A(-1, 0)$이 이차함수 $y=2x^2+ax-10$의 그래프 위의 점이므로\n$0=2(-1)^2+a(-1)-10=-a-8$\n따라서 $a=-8$이다.\n이차방정식 $2x^2-8x-10=0$, 즉 $2(x+1)(x-5)=0$에서 다른 한 근은 $b=5$이다.\n그러므로 $a+2b=-8+2\\times 5=2$이다.",
    "questionPlan": {
      "reason": "이차함수 x절편 계산 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(-1,0) 대입으로 a를 구한 뒤 인수분해로 b를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 교점 (-1, 0)을 대입해 a를 구한 뒤 방정식을 인수분해해 다른 교점의 x좌표 b를 구하는 기본 문항이다.",
    "primaryMethod": "x=-1, y=0을 대입해 a=-8을 구하고 2x^2-8x-10=0을 풀어 b=5를 구한다.",
    "decisiveStep": "근과 계수의 관계 또는 인수분해로 나머지 교점 b=5를 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_X_INTERCEPT_TWO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "음수의 제곱근",
    "tags": [
      "음수의 제곱근",
      "허수부분"
    ],
    "content": "$0$이 아닌 두 실수 $a$, $b$에 대하여 $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$일 때, 복소수 $\\sqrt{a}+\\sqrt{-b}+\\sqrt{ab}+\\sqrt{-\\dfrac{a}{b}}$의 허수부분은? (단, $i=\\sqrt{-1}$) [4.6점]",
    "choices": [
      "$\\sqrt{ab}$",
      "$-\\sqrt{-ab}$",
      "$\\sqrt{-ab}$",
      "$\\sqrt{a}+\\sqrt{-b}$",
      "$\\sqrt{-\\dfrac{a}{b}}$"
    ],
    "answer": "③",
    "solution": "$a\\ne 0$, $b\\ne 0$이고 $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$이므로 $a>0$, $b<0$이다.\n따라서 $-b>0$, $ab<0$, $-\\dfrac{a}{b}>0$이므로\n$\\sqrt{a}$, $\\sqrt{-b}$, $\\sqrt{-\\dfrac{a}{b}}$는 모두 실수이고,\n$\\sqrt{ab}=\\sqrt{-ab}\\,i$이다.\n그러므로 주어진 복소수의 허수부분은 $\\sqrt{-ab}$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 부호 판별 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a>0, b<0 부호를 확정한 뒤 각 근호의 실수/허수 여부를 분류한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 제곱근 조건에서 a>0, b<0을 파악해 4개의 근호 중 유일한 허수 항 sqrt(ab)=sqrt(-ab)i의 허수부분을 찾는 문항이다.",
    "primaryMethod": "a>0, b<0을 확정하고 -b>0, -a/b>0, ab<0 부호를 판별해 허수부분을 구한다.",
    "decisiveStep": "ab<0이므로 sqrt(ab)=sqrt(-ab)i이고 -ab>0임을 정확히 표기하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE_SQRT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "이차함수와 직선·근과 계수의 관계",
    "tags": [
      "이차함수",
      "직선",
      "닮음",
      "근과 계수의 관계"
    ],
    "content": "그림과 같이 이차함수 $y=6-x^2$의 그래프가 직선 $y=kx$ ($k>0$)와 서로 다른 두 점 $A$, $B$에서 만나고, 점 $A$에서 $x$축에 내린 수선의 발을 $A'$, 점 $B$에서 $x$축에 내린 수선의 발을 $B'$이라 하자. 두 삼각형 $OAA'$과 $OBB'$의 넓이의 비가 $1:9$가 되도록 하는 양수 $k$의 값은? (단, 점 $A$의 $x$좌표는 점 $B$의 $x$좌표보다 크고, $O$는 원점이다.) [4.7점]",
    "choices": [
      "$\\sqrt{2}$",
      "$2$",
      "$2\\sqrt{2}$",
      "$4$",
      "$3\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "두 점 $A$, $B$의 $x$좌표를 각각 $\\alpha$, $\\beta$ ($\\alpha>\\beta$)라 하면 $\\alpha$, $\\beta$는 이차방정식\n$6-x^2=kx$, 즉 $x^2+kx-6=0$\n의 두 근이다. 근과 계수의 관계에 의하여 $\\alpha+\\beta=-k$, $\\alpha\\beta=-6<0$이므로 $\\alpha>0$, $\\beta<0$이다.\n두 직각삼각형 $OAA'$과 $OBB'$은 $AA$ 닮음이고 넓이의 비가 $1:9$이므로 닮음비는 $1:3$이다.\n따라서 $\\beta=-3\\alpha$이다.\n이를 $\\alpha\\beta=-6$에 대입하면 $-3\\alpha^2=-6$에서 $\\alpha^2=2$이므로 $\\alpha=\\sqrt{2}$ ($\\alpha>0$)이다.\n그러므로 $k=-(\\alpha+\\beta)=-(\\alpha-3\\alpha)=2\\alpha=2\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "21_제일고_1학기_중간_고1_유사3_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "닮음비 1:3으로 β=-3α를 세우고 근과 계수의 관계로 k를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형 OAA'과 OBB'의 넓이 비 1:9를 닮음비 1:3(β=-3α)으로 전환해 연립이차방정식의 근과 계수의 관계로 k를 구하는 발전 문항이다.",
    "primaryMethod": "닮음비 1:3에서 β=-3α를 얻고 x^2+kx-6=0의 근과 계수의 관계 αβ=-6, α+β=-k를 연립한다.",
    "decisiveStep": "넓이 비 1:9로부터 닮음비 1:3과 부호 관계 β=-3α를 도출하는 단계이다.",
    "crossConceptKeys": [
      "CC_LINE_PARABOLA_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_VIETA",
      "COND_SIMILARITY_RATIO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/21_제일고_1학기_중간_고1_유사3/q16-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-044",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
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
    "content": "$x$의 값의 범위가 $1\\le x\\le k$일 때, 이차함수 $y=-x^2-2x+k+4$의 최솟값이 $-16$이다. 이 범위에서 이 이차함수의 최댓값은? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=-x^2-2x+k+4=-(x+1)^2+k+5$의 그래프는 위로 볼록하고 축의 방정식은 $x=-1$이다.\n주어진 범위 $1\\le x\\le k$ ($k>1$)는 축 $x=-1$의 오른쪽에 있으므로 $f(x)$는 $x$의 값이 증가할수록 감소한다.\n따라서 최솟값은 $f(k)=-k^2-2k+k+4=-k^2-k+4=-16$이다.\n$k^2+k-20=0$, $(k+5)(k-4)=0$이고 $k>1$이므로 $k=4$이다.\n그러므로 최댓값은 $f(1)=-1^2-2(1)+4+4=5$이다.",
    "questionPlan": {
      "reason": "제한된 범위 이차함수 최대·최소 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축 x=-1이 구간 왼쪽에 있음을 확인하고 f(k)=-16으로 k를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 x=-1이 구간 [1,k] 바깥에 있어 구간에서 단조감소함을 파악하고 f(k)=-16으로 k를 구해 f(1)을 찾는 문항이다.",
    "primaryMethod": "축 x=-1<1이므로 f(k)=-16에서 k=4를 구하고 f(1)을 계산한다.",
    "decisiveStep": "범위 1≤x≤k에서 축이 왼쪽에 있어 x=k에서 최솟값, x=1에서 최댓값을 가짐을 확정하는 단계이다.",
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.9,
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
    "category": "이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "축의 위치 분류"
    ],
    "content": "$-2\\le x\\le 2$일 때, 이차함수 $f(x)=x^2-2mx+m^2-m$의 최댓값이 $14$가 되도록 하는 정수 $m$의 값은? [4.9점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "$f(x)=(x-m)^2-m$의 그래프는 아래로 볼록하고 축의 방정식은 $x=m$이다.\n구간 $[-2, 2]$의 중점이 $x=0$이므로 최댓값은 축 $x=m$과 $0$의 위치에 따라 두 경우로 나뉜다.\n(i) $m\\ge 0$일 때: 축에서 더 먼 끝점은 $x=-2$이므로\n$f(-2)=(-2-m)^2-m=m^2+3m+4=14$\n$m^2+3m-10=0$, $(m+5)(m-2)=0$\n$m\\ge 0$이므로 $m=2$이다.\n(ii) $m<0$일 때: 축에서 더 먼 끝점은 $x=2$이므로\n$f(2)=(2-m)^2-m=m^2-5m+4=14$\n$m^2-5m-10=0$\n판별식 $D=25+40=65$는 제곱수가 아니므로 정수해가 존재하지 않는다.\n(i), (ii)에서 구하는 정수 $m$의 값은 $2$이다.",
    "questionPlan": {
      "reason": "축의 위치 분류 이차함수 최댓값 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간 중점 0을 기준으로 m≥0과 m<0으로 나누어 최댓값 방정식을 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 이차함수의 축 x=m과 구간 [-2,2]의 중점 0을 비교해 m≥0, m<0 두 경우로 나누고 정수 조건으로 m=2를 가려내는 고난도 문항이다.",
    "primaryMethod": "구간 [-2,2] 중점 0을 기준으로 m≥0이면 f(-2)=14, m<0이면 f(2)=14를 풀어 정수 m을 찾는다.",
    "decisiveStep": "구간 중점 x=0을 기준으로 최댓값 지점이 x=-2와 x=2로 갈림을 분류하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AXIS_PARTITION",
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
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
    "category": "곱셈 공식의 활용",
    "tags": [
      "곱셈 공식",
      "직육면체",
      "대각선",
      "서술형"
    ],
    "content": "가로, 세로, 높이의 길이가 각각 $a$, $b$, $c$인 직육면체의 겉넓이가 $52$이고, 모든 모서리의 길이의 합이 $40$이다. 이 직육면체의 대각선의 길이를 구하는 풀이 과정과 답을 서술하시오. [4.5점]",
    "choices": [],
    "answer": "$4\\sqrt{3}$",
    "solution": "직육면체의 겉넓이가 $52$이므로 $2(ab+bc+ca)=52$이다.\n모든 모서리의 길이의 합이 $40$이므로 $4(a+b+c)=40$, 즉 $a+b+c=10$이다.\n곱셈 공식의 변형에 의하여\n$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=10^2-52=48$\n따라서 직육면체의 대각선의 길이는 $\\sqrt{a^2+b^2+c^2}=\\sqrt{48}=4\\sqrt{3}$이다.",
    "questionPlan": {
      "reason": "직육면체 겉넓이·모서리 합과 곱셈 공식 변형 문항으로 도형이 필수는 아니다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a+b+c=10과 2(ab+bc+ca)=52를 곱셈 공식 변형에 대입한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체 조건을 a+b+c와 2(ab+bc+ca) 식으로 옮긴 뒤 세 수의 제곱 합 공식으로 대각선 길이를 구하는 서술형 문항이다.",
    "primaryMethod": "a+b+c=10, 2(ab+bc+ca)=52를 구해 a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)를 계산한다.",
    "decisiveStep": "직육면체 대각선 길이 sqrt(a^2+b^2+c^2)을 구하기 위해 세 수의 제곱 합 공식을 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRIC_POLYNOMIAL"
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
    "points": 5.5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "고차식의 인수분해",
    "tags": [
      "사차식",
      "상반식",
      "인수분해",
      "서술형"
    ],
    "content": "다항식 $x^4-5x^3-8x^2+5x+1$을 인수분해하면 $(x^2+ax-b)(x^2+cx+d)$로 나타낼 수 있다. $a+b+c+d$의 값을 구하고, 그 과정을 서술하시오. (단, $a$, $b$, $c$, $d$는 정수이다.) [5.5점]",
    "choices": [],
    "answer": "$-5$",
    "solution": "$x\\ne 0$일 때 주어진 다항식을 $x^2$으로 묶으면\n$x^4-5x^3-8x^2+5x+1=x^2\\left(x^2-5x-8+\\dfrac{5}{x}+\\dfrac{1}{x^2}\\right)$\n$=x^2\\left\\{\\left(x^2+\\dfrac{1}{x^2}\\right)-5\\left(x-\\dfrac{1}{x}\\right)-8\\right\\}$\n$x-\\dfrac{1}{x}=t$로 놓으면 $x^2+\\dfrac{1}{x^2}=t^2+2$이므로\n$x^2(t^2+2-5t-8)=x^2(t^2-5t-6)=x^2(t-6)(t+1)$\n$=\\left\\{x\\left(x-\\dfrac{1}{x}-6\\right)\\right\\}\\left\\{x\\left(x-\\dfrac{1}{x}+1\\right)\\right\\}=(x^2-6x-1)(x^2+x-1)$\n$x=0$에서도 양변은 $1$로 같으므로 위 인수분해는 모든 실수에서 성립한다.<br>따라서 $a=-6, b=1, c=1, d=-1$ (또는 $a=1, b=1, c=-6, d=-1$)이므로\n$a+b+c+d=-6+1+1-1=-5$이다.",
    "questionPlan": {
      "reason": "상반 사차식 치환 인수분해 서술형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2으로 묶어 x-1/x=t로 치환한 뒤 다시 x를 분배해 인수분해한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반대칭 계수를 가진 사차식을 x^2으로 묶고 t=x-1/x 치환과 t^2+2 항등식을 이용해 두 이차식의 곱으로 인수분해하는 발전 서술형 문항이다.",
    "primaryMethod": "x^2으로 묶어 t=x-1/x로 치환한 뒤 (t-6)(t+1)로 인수분해하고 x를 하나씩 배분한다.",
    "decisiveStep": "x^2+1/x^2=(x-1/x)^2+2임을 이용해 부호가 반대인 -5x와 +5x를 함께 처리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RECIPROCAL_SUBSTITUTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서술형",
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
      "위치 관계",
      "서술형"
    ],
    "content": "이차함수 $y=x^2-4x-k$의 그래프가 직선 $y=2x-7$보다 항상 위쪽에 있도록 하는 정수 $k$의 최댓값을 구하는 풀이 과정과 답을 서술하시오. [4점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "이차함수 $y=x^2-4x-k$의 그래프가 직선 $y=2x-7$보다 항상 위쪽에 있으려면 모든 실수 $x$에 대하여\n$x^2-4x-k>2x-7$, 즉 $x^2-6x+7-k>0$\n이 성립해야 한다.\n이차방정식 $x^2-6x+7-k=0$의 판별식을 $D$라 하면 $D<0$이어야 하므로\n$\\dfrac{D}{4}=(-3)^2-(7-k)=k+2<0$\n따라서 $k<-2$이므로 구하는 정수 $k$의 최댓값은 $-3$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 대소 관계 판별식 서술형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차의 이차함수가 항상 양수일 조건 D/4<0으로 k의 최댓값을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선이 직선보다 항상 위쪽에 있을 조건을 판별식 D/4<0으로 변환해 정수 k의 최댓값 -3을 구하는 서술형 문항이다.",
    "primaryMethod": "x^2-6x+7-k>0이 항상 성립할 조건 D/4=k+2<0을 풀어 정수 k의 최댓값을 구한다.",
    "decisiveStep": "항상 위쪽에 있을 조건에서 등호를 제외한 D/4<0을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALWAYS_ABOVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
      "판매량",
      "서술형"
    ],
    "content": "봉사동아리 학생들이 성금을 마련하기 위해 크로와플을 만들어 팔기로 하였다. 한 개당 $1400$원의 이익을 남기고 팔면 하루에 $30$개를 팔 수 있는데, 한 개당 이익금을 $100$원씩 줄일 때마다 하루에 $5$개씩 더 팔린다고 한다. 하루의 총 이익금이 최대일 때, 하루에 팔리는 크로와플의 개수를 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$50$개",
    "solution": "한 개당 이익금을 $100x$원 ($0\\le x<14$)만큼 줄이면 하루 판매량은 $30+5x$개이므로 하루의 총 이익금 $y$원은\n$y=(1400-100x)(30+5x)=500(14-x)(x+6)$\n$=-500(x^2-8x-84)=-500(x-4)^2+50000$\n따라서 $x=4$일 때 하루의 총 이익금이 최대가 된다.\n이때 하루에 팔리는 크로와플의 개수는 $30+5\\times 4=50$개이다.",
    "questionPlan": {
      "reason": "판매 이익 최대화 서술형 문항으로 도형이 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차함수 표준형으로 이익금이 최대가 되는 x=4를 구한 뒤 판매 개수를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "총 이익금 이차함수 y=-500(x-4)^2+50000의 최댓값 조건 x=4를 구한 뒤 판매량 30+5x에 대입해 50개를 구하는 서술형 문항이다.",
    "primaryMethod": "y=(1400-100x)(30+5x)=-500(x-4)^2+50000에서 x=4를 구해 판매량 30+5x에 대입한다.",
    "decisiveStep": "최대 이익금이 아니라 그때의 판매 개수 30+5x를 답으로 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  }
];
