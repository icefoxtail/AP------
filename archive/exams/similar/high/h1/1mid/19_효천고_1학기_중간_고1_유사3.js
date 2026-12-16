window.examTitle = "19_효천고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2019 효천고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "19_효천고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/19_효천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    4,
    3,
    4,
    1,
    2,
    2,
    3,
    5,
    1,
    5,
    3,
    1,
    5,
    4,
    1,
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
    "points": 3.0,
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
    "category": "다항식 > 다항식의 연산",
    "tags": [
      "다항식",
      "계수"
    ],
    "content": "세 다항식 $A=x^2-2x+3$, $B=2x^2+x-1$, $C=-3x^2+4x+5$에 대하여 다항식 $2A-3B+C$의 모든 항의 계수의 합은? [3점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$2A-3B+C=2(x^2-2x+3)-3(2x^2+x-1)+(-3x^2+4x+5)$\n$=(2-6-3)x^2+(-4-3+4)x+(6+3+5)=-7x^2-3x+14$이다.\n따라서 모든 항의 계수의 합은 $-7-3+14=4$이다.",
    "questionPlan": {
      "reason": "세 다항식의 일차결합을 정리해 모든 항의 계수의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 정리와 계수 합산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 덧셈과 뺄셈으로 $2A-3B+C$를 정리한 뒤 모든 항의 계수의 합을 구하는 하난도 문항이다.",
    "primaryMethod": "$2A-3B+C$의 동류항을 정리해 $-7x^2-3x+14$를 얻고 계수의 합을 더한다.",
    "decisiveStep": "$-3(-1)=+3$의 부호를 정확히 계산해 상수항 $14$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "points": 3.0,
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
    "category": "다항식 > 곱셈 공식",
    "tags": [
      "곱셈공식",
      "항등식"
    ],
    "content": "두 양수 $a$, $b$에 대하여 $(x+y-a)^2=x^2+y^2+b+2xy-4x-4y$가 $x$, $y$에 대한 항등식일 때, $a+b$의 값은? [3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$(x+y-a)^2=x^2+y^2+a^2+2xy-2ax-2ay$이다.\n주어진 항등식의 계수를 비교하면 $-2a=-4$에서 $a=2$이고, $b=a^2=4$이다.\n따라서 $a+b=2+4=6$이다.",
    "questionPlan": {
      "reason": "세 항의 완전제곱식 곱셈공식을 전개해 계수를 비교하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈공식 전개와 계수 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 항의 제곱 공식을 적용해 두 상수 $a, b$를 결정하는 하난도 문항이다.",
    "primaryMethod": "$(x+y-a)^2$을 전개해 $x$ 계수 $-2a=-4$에서 $a=2$를, 상수항 $b=a^2=4$를 구한다.",
    "decisiveStep": "일차항 계수 $-2a=-4$로 $a=2$를 구하고 $b=a^2=4$를 연결한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.3,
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
    "category": "다항식 > 곱셈 공식의 변형",
    "tags": [
      "곱셈공식의 변형"
    ],
    "content": "$a+b=4$, $a^3+b^3=28$일 때, $a^2+b^2$의 값은? [3.3점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "$a^3+b^3=(a+b)^3-3ab(a+b)$이므로 $28=4^3-3ab(4)=64-12ab$이다.\n따라서 $12ab=36$에서 $ab=3$이다.\n그러므로 $a^2+b^2=(a+b)^2-2ab=4^2-2(3)=16-6=10$이다.",
    "questionPlan": {
      "reason": "세제곱 합 공식에서 $ab$를 먼저 역산한 뒤 제곱의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈공식 변형 두 번 적용만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a+b$와 $a^3+b^3$으로부터 $ab$를 먼저 구해 $a^2+b^2$으로 연결하는 하난도 문항이다.",
    "primaryMethod": "$28=64-12ab$에서 $ab=3$을 구한 뒤 $(a+b)^2-2ab$를 계산한다.",
    "decisiveStep": "$a^3+b^3$ 식에서 $ab=3$을 먼저 구해 다음 공식에 대입한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 3.3,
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
    "category": "다항식 > 항등식",
    "tags": [
      "항등식",
      "계수비교법"
    ],
    "content": "등식 $(a-b)x^2+(a+2b)x-3=2x^2+5x+c$가 $x$에 대한 항등식일 때, 세 상수 $a$, $b$, $c$에 대하여 $abc$의 값은? [3.3점]",
    "choices": [
      "$-18$",
      "$-15$",
      "$-12$",
      "$-9$",
      "$9$"
    ],
    "answer": "④",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변의 동류항의 계수를 비교하면\n$a-b=2$, $a+2b=5$, $c=-3$이다.\n두 식 $a-b=2$, $a+2b=5$를 연립하면 $3b=3$에서 $b=1$, $a=3$이다.\n따라서 $abc=3\\times 1\\times(-3)=-9$이다.",
    "questionPlan": {
      "reason": "이차 항등식의 계수 비교로 세 상수를 연립해 곱을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수 비교와 연립일차방정식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항까지 포함된 항등식 계수 비교로 $a, b, c$를 연립해 $abc$를 구하는 하중난도 문항이다.",
    "primaryMethod": "$a-b=2, a+2b=5$를 연립해 $a=3, b=1$을 구하고 $c=-3$과 곱한다.",
    "decisiveStep": "두 일차식의 차로 $3b=3$을 바로 얻어 $a, b$를 결정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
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
    "category": "다항식 > 다항식의 나눗셈",
    "tags": [
      "다항식의 나눗셈",
      "항등식"
    ],
    "content": "다항식 $f(x)$를 $x-\\dfrac{2}{3}$로 나눈 몫을 $Q(x)$, 나머지를 $R$이라 할 때, 다항식 $xf(x)$를 $3x-2$로 나눈 몫과 나머지를 차례로 나열한 것은? [3.5점]",
    "choices": [
      "$\\dfrac{x}{3}Q(x)+\\dfrac{R}{3}$, $\\dfrac{2}{3}R$",
      "$3xQ(x)+R$, $\\dfrac{2}{3}R$",
      "$\\dfrac{x}{3}Q(x)$, $\\dfrac{2}{3}R$",
      "$\\dfrac{x}{3}Q(x)+\\dfrac{R}{3}$, $R$",
      "$xQ(x)+R$, $2R$"
    ],
    "answer": "①",
    "solution": "조건에 의하여 $f(x)=\\left(x-\\dfrac{2}{3}\\right)Q(x)+R$이다.\n양변에 $x$를 곱하면\n$xf(x)=x\\left(x-\\dfrac{2}{3}\\right)Q(x)+Rx=(3x-2)\\cdot\\dfrac{x}{3}Q(x)+R\\left\\{\\dfrac{1}{3}(3x-2)+\\dfrac{2}{3}\\right\\}$\n$=(3x-2)\\left\\{\\dfrac{x}{3}Q(x)+\\dfrac{R}{3}\\right\\}+\\dfrac{2}{3}R$이다.\n따라서 $xf(x)$를 $3x-2$로 나눈 몫은 $\\dfrac{x}{3}Q(x)+\\dfrac{R}{3}$, 나머지는 $\\dfrac{2}{3}R$이다.",
    "questionPlan": {
      "reason": "나눗셈 항등식 양변에 $x$를 곱하고 나누는 식을 $3$배 변형해 몫과 나머지를 분리하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 변형과 일차항 나머지 분리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $f(x)$가 아니라 $xf(x)$를 $3x-2$로 나누어 $Rx$에서 몫 $\\dfrac{R}{3}$과 나머지 $\\dfrac{2}{3}R$을 분리하는 하중난도 문항이다.",
    "primaryMethod": "$Rx=\\dfrac{R}{3}(3x-2)+\\dfrac{2}{3}R$로 변형해 몫에 $\\dfrac{R}{3}$을 더한다.",
    "decisiveStep": "나머지 $Rx$가 나누는 식 $3x-2$와 같은 일차식이므로 한 번 더 나누어 상수 나머지를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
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
    "category": "방정식과 부등식 > 음수의 제곱근",
    "tags": [
      "음수의 제곱근",
      "복소수 연산"
    ],
    "content": "$\\sqrt{(-4)^2}+\\sqrt{-2}\\sqrt{-18}-\\dfrac{\\sqrt{27}}{\\sqrt{-3}}+\\dfrac{\\sqrt{-27}}{\\sqrt{3}}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$-2-6i$",
      "$-2+6i$",
      "$10+6i$",
      "$10$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{(-4)^2}=4$,\n$\\sqrt{-2}\\sqrt{-18}=(\\sqrt{2}i)(3\\sqrt{2}i)=6i^2=-6$,\n$-\\dfrac{\\sqrt{27}}{\\sqrt{-3}}=-\\dfrac{3\\sqrt{3}}{\\sqrt{3}i}=-\\dfrac{3}{i}=3i$,\n$\\dfrac{\\sqrt{-27}}{\\sqrt{3}}=\\dfrac{3\\sqrt{3}i}{\\sqrt{3}}=3i$이다.\n따라서 구하는 값은 $4-6+3i+3i=-2+6i$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 성질과 허수단위 변환을 이용해 복소수 식을 간단히 하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 항을 표준형 $a+bi$로 정리해 합산하는 것만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 음수 제곱근 앞의 뺄셈 부호 $-\\dfrac{3}{i}=+3i$를 정확히 처리해야 하는 하중난도 문항이다.",
    "primaryMethod": "각 음수의 제곱근을 $\\sqrt{a}i$로 바꾸어 계산한 뒤 실수부분과 허수부분을 모은다.",
    "decisiveStep": "$-\\dfrac{\\sqrt{27}}{\\sqrt{-3}}=-\\dfrac{3}{i}=+3i$로 부호가 양수가 됨을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "근과 계수의 관계",
      "대칭식"
    ],
    "content": "$x$에 대한 이차방정식 $3x^2-9x-2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha-1}+\\dfrac{1}{\\beta-1}$의 값은? [3.7점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{3}{8}$",
      "$-\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=-\\dfrac{2}{3}$이다.\n주어진 식을 통분하면\n$\\dfrac{1}{\\alpha-1}+\\dfrac{1}{\\beta-1}=\\dfrac{(\\alpha+\\beta)-2}{\\alpha\\beta-(\\alpha+\\beta)+1}=\\dfrac{3-2}{-\\dfrac{2}{3}-3+1}=\\dfrac{1}{-\\dfrac{8}{3}}=-\\dfrac{3}{8}$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계를 이용해 평행이동된 역수 합을 통분해 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분과 합·곱 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모가 $\\alpha-1, \\beta-1$인 역수의 합을 통분해 합과 곱을 대입하는 하중난도 문항이다.",
    "primaryMethod": "통분한 식 $\\dfrac{(\\alpha+\\beta)-2}{\\alpha\\beta-(\\alpha+\\beta)+1}$에 $\\alpha+\\beta=3, \\alpha\\beta=-\\dfrac{2}{3}$을 대입한다.",
    "decisiveStep": "분모 $\\alpha\\beta-(\\alpha+\\beta)+1=-\\dfrac{8}{3}$의 역수를 정확히 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.0,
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
    "category": "다항식 > 인수분해",
    "tags": [
      "인수분해",
      "수의 계산"
    ],
    "content": "$\\dfrac{303^3-8}{303\\times 305+4}-\\dfrac{301^3+8}{301\\times 299+4}$의 값은? [4.0점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$a=303$이라 하면 $\\dfrac{303^3-8}{303\\times 305+4}=\\dfrac{a^3-2^3}{a(a+2)+4}=\\dfrac{(a-2)(a^2+2a+4)}{a^2+2a+4}=a-2=301$이다.\n$b=301$이라 하면 $\\dfrac{301^3+8}{301\\times 299+4}=\\dfrac{b^3+2^3}{b(b-2)+4}=\\dfrac{(b+2)(b^2-2b+4)}{b^2-2b+4}=b+2=303$이다.\n따라서 구하는 값은 $301-303=-2$이다.",
    "questionPlan": {
      "reason": "두 세제곱 합·차 분수식을 문자 치환과 인수분해로 약분해 차를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 인수분해 약분만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $8=2^3$을 포함한 세제곱 차·합 분수식의 차를 치환 약분으로 구하는 하중난도 문항이다.",
    "primaryMethod": "$a=303$, $b=301$로 각각 치환해 분자를 세제곱 공식으로 인수분해하여 분모와 약분한다.",
    "decisiveStep": "$301-303=-2$의 부호를 정확히 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-018",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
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
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "직선",
      "접선"
    ],
    "content": "직선 $y=mx-4$가 이차함수 $y=x^2+2x+5$의 그래프와 접할 때, 가능한 모든 실수 $m$의 값의 곱은? [4점]",
    "choices": [
      "$32$",
      "$-16$",
      "$-24$",
      "$-28$",
      "$-32$"
    ],
    "answer": "⑤",
    "solution": "$x^2+2x+5=mx-4$를 정리하면 $x^2+(2-m)x+9=0$이다.\n두 그래프가 접하므로 이 이차방정식의 판별식 $D=0$이어야 한다.\n$D=(2-m)^2-36=0$에서 $(2-m)^2=36$이므로 $2-m=6$ 또는 $2-m=-6$이다.\n따라서 $m=-4$ 또는 $m=8$이므로 모든 실수 $m$의 값의 곱은 $(-4)\\times 8=-32$이다.",
    "questionPlan": {
      "reason": "직선과 이차함수의 접선 조건을 판별식 $D=0$으로 풀어 가능한 기울기의 곱을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립 후 판별식 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 $m$이 미지수인 직선이 이차함수에 접할 조건으로 두 기울기의 곱을 구하는 하중난도 문항이다.",
    "primaryMethod": "$x^2+(2-m)x+9=0$의 판별식 $(2-m)^2-36=0$에서 두 $m$을 구해 곱한다.",
    "decisiveStep": "$(2-m)^2=36$에서 두 값 $m=-4, 8$을 모두 구해 곱 $-32$를 얻는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_TANGENCY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "다항식 > 인수분해",
    "tags": [
      "인수분해",
      "치환",
      "완전제곱식"
    ],
    "content": "다항식 $(x-2)x(x+2)(x+4)+k$가 $(x^2+2x+a)^2$으로 인수분해될 때, 두 상수 $a$, $k$에 대하여 $k-a$의 값은? [4.3점]",
    "choices": [
      "$20$",
      "$16$",
      "$12$",
      "$8$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$(x-2)(x+4)=x^2+2x-8$, $x(x+2)=x^2+2x$이므로 $t=x^2+2x$라 하면\n$(x-2)x(x+2)(x+4)+k=t(t-8)+k=t^2-8t+k$이다.\n이 식이 $(t+a)^2=t^2+2at+a^2$과 같으므로 $2a=-8$에서 $a=-4$이고, $k=a^2=16$이다.\n따라서 $k-a=16-(-4)=20$이다.",
    "questionPlan": {
      "reason": "네 일차식의 곱을 적절히 짝지어 치환한 뒤 완전제곱식 조건으로 상수를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통부분 치환과 계수 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식을 상수항 합이 같게 짝지어 치환하고 완전제곱식 조건으로 $k-a$를 구하는 중난도 문항이다.",
    "primaryMethod": "$(x-2)(x+4)$와 $x(x+2)$로 짝지어 $t=x^2+2x$로 치환한 뒤 $t^2-8t+k=(t+a)^2$을 비교한다.",
    "decisiveStep": "$2a=-8$에서 $a=-4$의 음수 부호를 정확히 구해 $k-a=16-(-4)=20$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-015",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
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
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "이차방정식",
      "판별식",
      "중근",
      "허근"
    ],
    "content": "이차방정식 $x^2+2(k-3)x+k+9=0$은 중근을 갖고, 이차방정식 $kx^2-6x+2=0$은 허근을 가질 때, 실수 $k$의 값은? [4.5점]",
    "choices": [
      "$0$",
      "$3$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 이차방정식이 중근을 가지므로 판별식 $D_1=0$이어야 한다.\n$\\dfrac{D_1}{4}=(k-3)^2-(k+9)=k^2-7k=k(k-7)=0$에서 $k=0$ 또는 $k=7$이다.\n두 번째 방정식 $kx^2-6x+2=0$이 이차방정식이어야 하므로 $k\\ne 0$이고, 허근을 가지므로 판별식 $D_2<0$이어야 한다.\n$\\dfrac{D_2}{4}=(-3)^2-2k=9-2k<0$에서 $k>\\dfrac{9}{2}$이다.\n따라서 구하는 실수 $k$의 값은 $7$이다.",
    "questionPlan": {
      "reason": "두 이차방정식의 중근 조건과 허근 조건을 연립해 유일한 실수 $k$를 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 판별식 계산과 이차항 계수 $k\\ne 0$ 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 조건 $k\\ne 0$과 허근 부등식 $k>\\dfrac{9}{2}$을 결합해 $k=7$을 가려내는 중난도 문항이다.",
    "primaryMethod": "첫째 식 $D_1=0$에서 $k=0, 7$을 구한 뒤 둘째 식의 $k\\ne 0$ 및 $D_2<0$으로 $k=7$을 선택한다.",
    "decisiveStep": "$kx^2-6x+2=0$이 이차방정식이므로 $k=0$을 제외하고 $9-2k<0$을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_LEADING_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "이차방정식",
      "켤레복소수",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-(2m+n)x+m-n=0$의 한 근이 $\\dfrac{10}{1-3i}$일 때, 실수 $m$, $n$에 대하여 $m^2+n^2$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$20$",
      "$36$",
      "$52$",
      "$64$",
      "$72$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{10}{1-3i}=\\dfrac{10(1+3i)}{(1-3i)(1+3i)}=\\dfrac{10(1+3i)}{10}=1+3i$이다.\n$m, n$이 실수이므로 방정식의 모든 계수가 실수이고, 다른 한 근은 켤레복소수 $1-3i$이다.\n근과 계수의 관계에 의하여\n$2m+n=(1+3i)+(1-3i)=2$,\n$m-n=(1+3i)(1-3i)=1+9=10$이다.\n두 식을 변끼리 더하면 $3m=12$에서 $m=4$이고, $n=4-10=-6$이다.\n따라서 $m^2+n^2=4^2+(-6)^2=16+36=52$이다.",
    "questionPlan": {
      "reason": "분수형 허근을 실수화한 뒤 실계수 켤레근과 근과 계수의 관계로 $m, n$을 연립하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모 실수화와 연립일차방정식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 한 근을 분수형 $\\dfrac{10}{1-3i}$로 제시해 실수화 단계를 추가한 중난도 문항이다.",
    "primaryMethod": "$\\dfrac{10}{1-3i}=1+3i$로 정리한 뒤 켤레근 $1-3i$와의 합·곱으로 $2m+n=2, m-n=10$을 연립한다.",
    "decisiveStep": "분모 실수화로 $1+3i$를 얻은 뒤 실계수 조건에서 켤레근 $1-3i$를 적용한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-032",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "이차부등식",
      "실생활 활용"
    ],
    "content": "지면으로부터 $10\\,\\mathrm{m}$의 높이에서 똑바로 위로 던져 올린 공의 $t$초 후의 지면으로부터의 높이를 $h(t)\\,\\mathrm{m}$라 하면 $h(t)=-5t^2+30t+10$인 관계가 성립한다. 이 공의 높이가 $35\\,\\mathrm{m}$ 이상인 시간은 총 몇 초 동안인가? [4.7점]",
    "choices": [
      "$4$초",
      "$3$초",
      "$2$초",
      "$1$초",
      "$0$초"
    ],
    "answer": "①",
    "solution": "공의 높이가 $35\\,\\mathrm{m}$ 이상이므로 $-5t^2+30t+10\\ge 35$이다.\n이항하여 정리하면 $5t^2-30t+25\\le 0$, 즉 $t^2-6t+5\\le 0$이다.\n$(t-1)(t-5)\\le 0$이므로 $1\\le t\\le 5$이다.\n따라서 공의 높이가 $35\\,\\mathrm{m}$ 이상인 시간은 $5-1=4$초 동안이다.",
    "questionPlan": {
      "reason": "이차함수로 표현된 물체의 높이 식에서 특정 높이 이상인 시간 구간을 이차부등식으로 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차부등식 인수분해와 구간 길이 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고 높이 대신 높이가 $35\\,\\mathrm{m}$ 이상인 지속 시간의 길이를 묻도록 목표를 전환한 하중난도 문항이다.",
    "primaryMethod": "$-5t^2+30t+10\\ge 35$를 풀어 $1\\le t\\le 5$를 구하고 구간의 길이 $5-1$을 계산한다.",
    "decisiveStep": "부등식 양변을 $-5$로 나눌 때 부등호 방향을 반전해 $(t-1)(t-5)\\le 0$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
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
    "points": 4.7,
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
    "category": "다항식 > 곱셈 공식의 변형",
    "tags": [
      "곱셈공식의 변형",
      "세 문자 대칭식"
    ],
    "content": "$0$이 아닌 세 실수 $a$, $b$, $c$에 대하여 $a+b+c=3$, $ab+bc+ca=1$, $abc=-1$일 때, $\\dfrac{a}{bc}+\\dfrac{b}{ca}+\\dfrac{c}{ab}$의 값은? [4.7점]",
    "choices": [
      "$7$",
      "$5$",
      "$1$",
      "$-5$",
      "$-7$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 통분하면\n$\\dfrac{a}{bc}+\\dfrac{b}{ca}+\\dfrac{c}{ab}=\\dfrac{a^2+b^2+c^2}{abc}$이다.\n여기서 $a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=3^2-2(1)=9-2=7$이다.\n따라서 구하는 값은 $\\dfrac{7}{-1}=-7$이다.",
    "questionPlan": {
      "reason": "세 문자의 기본 대칭식 값을 이용해 유리 대칭식 $\\dfrac{a}{bc}+\\dfrac{b}{ca}+\\dfrac{c}{ab}$를 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분과 세 항의 제곱의 합 공식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\dfrac{1}{a^2}+\\dfrac{1}{b^2}+\\dfrac{1}{c^2}$ 대신 $\\dfrac{a}{bc}+\\dfrac{b}{ca}+\\dfrac{c}{ab}$를 통분해 $a^2+b^2+c^2$을 구하는 중난도 문항이다.",
    "primaryMethod": "분모를 $abc$로 통분해 $\\dfrac{a^2+b^2+c^2}{abc}$로 바꾸고 $a^2+b^2+c^2=7$을 대입한다.",
    "decisiveStep": "통분한 분자가 $(ab)^2+(bc)^2+(ca)^2$이 아니라 $a^2+b^2+c^2$임을 정확히 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "다항식 > 인수분해",
    "tags": [
      "고차식 인수분해",
      "정수 근",
      "약수"
    ],
    "content": "다항식 $x^3+ax^2+(3a+3)x+36$이 계수가 모두 정수인 세 일차식의 곱으로 인수분해되도록 하는 정수 $a$의 개수는? [5.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$P(x)=x^3+ax^2+(3a+3)x+36$이라 하면\n$P(-3)=(-3)^3+a(-3)^2+(3a+3)(-3)+36=-27+9a-9a-9+36=0$이므로 $x+3$을 인수로 가진다.\n조립제법을 이용하면 $P(x)=(x+3)\\{x^2+(a-3)x+12\\}$이다.\n$P(x)$가 계수가 모두 정수인 세 일차식의 곱으로 인수분해되려면 $x^2+(a-3)x+12=(x+p)(x+q)$ ($p, q$는 정수)꼴이어야 한다.\n$pq=12$, $a-3=p+q$이므로 곱이 $12$인 두 정수 쌍 $\\{p, q\\}$는\n$\\{1, 12\\}, \\{2, 6\\}, \\{3, 4\\}, \\{-1, -12\\}, \\{-2, -6\\}, \\{-3, -4\\}$이다.\n각 경우에 $p+q$의 값은 $13, 8, 7, -13, -8, -7$로 모두 서로 다르므로 가능한 정수 $a$의 개수는 $6$이다.",
    "questionPlan": {
      "reason": "삼차식의 매개변수 소거 근을 찾아 이차식으로 나눈 뒤 상수항 약수 쌍으로 정수 $a$ 개수를 세는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리 분해와 정수 약수 쌍 열거만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a$가 소거되는 근 $x=-3$을 찾아 $x^2+(a-3)x+12$의 정수 인수분해 조건을 만족하는 $a$ 개수를 세는 심화 문항이다.",
    "primaryMethod": "$P(-3)=0$으로 $x+3$을 분리한 뒤 $x^2+(a-3)x+12$가 두 정수 일차식의 곱이 되도록 $pq=12$인 정수 쌍을 센다.",
    "decisiveStep": "음의 정수 쌍 $\\{-1,-12\\}, \\{-2,-6\\}, \\{-3,-4\\}$까지 포함해 총 $6$개임을 확인한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-017",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.0,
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
    "category": "방정식과 부등식 > 복소수",
    "tags": [
      "복소수",
      "켤레복소수",
      "참거짓 판별"
    ],
    "content": "$0$이 아닌 복소수 $\\alpha$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\alpha}$는 $\\alpha$의 켤레복소수이다.) [5점]<br>&lt;보기&gt;<br>ㄱ. $\\alpha^2+\\overline{\\alpha}^2=0$이면 $\\alpha$는 순허수이다.<br>ㄴ. $\\alpha-\\overline{\\alpha}=0$이면 $\\alpha$는 실수이다.<br>ㄷ. $\\alpha^2$이 음의 실수이면 $\\dfrac{\\alpha}{\\overline{\\alpha}}=-1$이다.",
    "choices": [
      "ㄴ, ㄷ",
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$\\alpha=a+bi$ ($a, b$는 실수, $a^2+b^2\\ne 0$)라 하자.\nㄱ. 반례로 $\\alpha=1+i$이면 $\\alpha^2=2i$, $\\overline{\\alpha}^2=-2i$이므로 $\\alpha^2+\\overline{\\alpha}^2=0$이지만 $\\alpha$는 순허수가 아니다. (거짓)\nㄴ. $\\alpha-\\overline{\\alpha}=2bi=0$이므로 $b=0$이고, $\\alpha=a$는 실수이다. (참)\nㄷ. $\\alpha^2$이 음의 실수이면 $\\alpha$는 순허수이므로 $a=0, b\\ne 0$이다. 따라서 $\\alpha=bi$, $\\overline{\\alpha}=-bi$이므로 $\\dfrac{\\alpha}{\\overline{\\alpha}}=\\dfrac{bi}{-bi}=-1$이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "복소수 $\\alpha=a+bi$ 표현을 이용해 켤레복소수 관련 명제의 참·거짓과 반례를 판별하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 성분 분해와 반례 제시만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha^2+\\overline{\\alpha}^2=0$의 반례 $\\alpha=1+i$와 순허수 조건을 정확히 판별하는 중난도 문항이다.",
    "primaryMethod": "$\\alpha=a+bi$로 두고 각 조건을 $a, b$의 식으로 환원해 참·거짓을 판정한다.",
    "decisiveStep": "ㄱ에서 $\\alpha^2+\\overline{\\alpha}^2=2(a^2-b^2)=0$이므로 $|a|=|b|$인 허수(예: $1+i$)가 반례임을 찾는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.5,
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
    "category": "방정식과 부등식 > 복소수",
    "tags": [
      "복소수",
      "켤레복소수",
      "허수단위 주기성"
    ],
    "content": "자연수 $n$과 $0$이 아닌 복소수 $z$에 대하여 $f(n)=\\left\\{\\dfrac{(z+\\overline{z})i^3-(z-\\overline{z})i}{2z}\\right\\}^n$이라 할 때, $f(1)+f(2)+f(3)+\\cdots+f(2026)$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이고, $i=\\sqrt{-1}$) [5.5점]",
    "choices": [
      "$-1+i$",
      "$-1-i$",
      "$1-i$",
      "$-i$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$z=a+bi$ ($a, b$는 실수, $z\\ne 0$)라 하면 $z+\\overline{z}=2a$, $z-\\overline{z}=2bi$이다.\n따라서\n$\\dfrac{(z+\\overline{z})i^3-(z-\\overline{z})i}{2z}=\\dfrac{2a(-i)-2bi\\cdot i}{2z}=\\dfrac{2b-2ai}{2z}=\\dfrac{-i(a+bi)}{a+bi}=-i$이다.\n그러므로 $f(n)=(-i)^n$이다.\n$(-i)^1+(-i)^2+(-i)^3+(-i)^4=-i-1+i+1=0$이므로 $4$개씩 더하면 $0$이다.\n$2026=4\\times 506+2$이므로\n$f(1)+f(2)+\\cdots+f(2026)=f(2025)+f(2026)=(-i)^1+(-i)^2=-1-i$이다.",
    "questionPlan": {
      "reason": "$z$와 $\\overline{z}$로 표현된 분수식을 $-i$로 단순화한 뒤 거듭제곱의 $4$주기 합을 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 성분 정리와 $4$주기 소거만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자 식을 $-i(a+bi)$로 묶어 $z$에 무관하게 $f(n)=(-i)^n$임을 보이고 $2026$항까지의 합을 구하는 심화 문항이다.",
    "primaryMethod": "$z=a+bi$를 대입해 분자를 $2b-2ai=-2iz$로 정리하고 $f(n)=(-i)^n$의 $4$주기 합을 구한다.",
    "decisiveStep": "$2b-2ai=-2i(a+bi)=-2iz$임을 발견해 $z$를 약분하고 $2026=4\\times 506+2$의 나머지 두 항만 더한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NONZERO",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "방정식과 부등식 > 이차부등식",
    "tags": [
      "이차부등식",
      "판별식",
      "절대부등식"
    ],
    "content": "단답형 1. 모든 실수 $x$에 대하여 $x^2-2(k-1)x+k^2-3k+5>0$이 항상 성립하도록 하는 정수 $k$의 최댓값을 구하시오. [4점]",
    "choices": [],
    "answer": "$3$",
    "solution": "모든 실수 $x$에 대하여 이차부등식 $x^2-2(k-1)x+k^2-3k+5>0$이 항상 성립하려면 판별식 $D<0$이어야 한다.\n$\\dfrac{D}{4}=\\{-(k-1)\\}^2-(k^2-3k+5)=(k^2-2k+1)-(k^2-3k+5)=k-4<0$\n따라서 $k<4$이므로 구하는 정수 $k$의 최댓값은 $3$이다.",
    "questionPlan": {
      "reason": "이차부등식이 모든 실수에 대해 성립할 판별식 조건을 풀어 정수 최댓값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D<0$ 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 판별식에서 $k^2$이 소거되는 일차부등식을 풀어 정수 최댓값을 구하는 하중난도 단답형 문항이다.",
    "primaryMethod": "아래로 볼록한 이차함수가 항상 양수일 조건 $\\dfrac{D}{4}<0$을 풀어 $k<4$를 구한다.",
    "decisiveStep": "등호 없는 엄격한 부등호 $>0$이므로 $D<0$을 적용해 $k=3$을 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL",
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "다항식 > 항등식",
    "tags": [
      "항등식",
      "수치대입법"
    ],
    "content": "단답형 2. 다항식 $P(x)$에 대하여 등식 $(x+3)(x^2-2)P(x)=x^4+ax^2+b$가 $x$의 값에 관계없이 항상 성립할 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 상수이다.) [5점]",
    "choices": [],
    "answer": "$7$",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로\n$x=-3$을 대입하면 $0=81+9a+b$이고,\n$x^2=2$를 대입하면 $0=4+2a+b$이다.\n두 식을 변끼리 빼면 $77+7a=0$에서 $a=-11$이다.\n$4+2(-11)+b=0$에서 $b=18$이다.\n따라서 $a+b=-11+18=7$이다.",
    "questionPlan": {
      "reason": "항등식에 인수가 $0$이 되는 값 $x=-3$과 $x^2=2$를 대입해 미정계수를 연립하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입법과 연립일차방정식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2=2$를 무리수 대입 없이 바로 우변의 $x^4=(x^2)^2$에 대입해 연립하는 중난도 단답형 문항이다.",
    "primaryMethod": "$x=-3$과 $x^2=2$를 우변 $x^4+ax^2+b$에 대입해 $9a+b=-81$, $2a+b=-4$를 연립한다.",
    "decisiveStep": "$x^2-2=0$에서 무리근을 구하지 않고 $x^2=2$ 자체를 $x^4=(x^2)^2$에 대입한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_NUMERICAL_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "치환",
      "제한 구간 최대·최소",
      "서술형"
    ],
    "content": "서술형 1. $-1\\le x\\le 2$에서 함수 $y=(x^2-2x+3)^2-6(x^2-2x+3)+5$의 최댓값과 최솟값의 합을 구하시오. (풀이 과정을 자세히 쓰시오.) [7점]",
    "choices": [],
    "answer": "$1$",
    "solution": "$t=x^2-2x+3$이라 하면 $t=(x-1)^2+2$이다.\n$-1\\le x\\le 2$에서 $x=1$일 때 $t$의 최솟값은 $2$이고, $x=-1$일 때 $t$의 최댓값은 $(-1-1)^2+2=6$이므로 $t$의 값의 범위는 $2\\le t\\le 6$이다.\n주어진 함수를 $t$에 대하여 나타내면\n$y=t^2-6t+5=(t-3)^2-4$ ($2\\le t\\le 6$)이다.\n축 $t=3$이 구간 $2\\le t\\le 6$에 포함되므로\n$t=3$일 때 최솟값은 $-4$이고,\n$t=6$일 때 최댓값은 $(6-3)^2-4=5$이다.\n따라서 최댓값과 최솟값의 합은 $5+(-4)=1$이다.",
    "questionPlan": {
      "reason": "공통 이차식을 $t$로 치환해 $t$의 범위를 먼저 구한 뒤 새로운 이차함수의 최대·최소를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환 범위 산출과 이차함수 최대·최소 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환한 변수 $t=x^2-2x+3$의 범위 $2\\le t\\le 6$을 구해 이중 이차함수 최대·최소를 판정하는 심화 서술형 문항이다.",
    "primaryMethod": "$t=(x-1)^2+2$의 구간 $[-1, 2]$에서의 범위 $2\\le t\\le 6$을 먼저 구한 뒤 $y=(t-3)^2-4$의 최대·최소를 구한다.",
    "decisiveStep": "두 단계 모두에서 제한 구간 안에 대칭축이 포함되는지 확인해 양 끝점과 꼭짓점을 비교한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "다항식 > 인수분해",
    "tags": [
      "인수분해",
      "대칭식",
      "서술형"
    ],
    "content": "서술형 2. 다항식 $(x-y+z)^3-x^3+y^3-z^3$을 인수분해하시오. (풀이 과정을 자세히 쓰시오.) [7점]",
    "choices": [],
    "answer": "$3(x-y)(z-y)(z+x)$",
    "solution": "$y-z$ 대신 $A=x$, $B=-y$, $C=z$로 놓고 정리하면 주어진 식은 $(A+B+C)^3-A^3-B^3-C^3$이다.\n$B+C=k$라 하면\n$(A+k)^3-A^3-k^3+k^3-B^3-C^3=3Ak(A+k)-3BC(B+C)=3(B+C)\\{A(A+B+C)-BC\\}=3(B+C)(A+B)(A+C)$이다.\n원래 문자 $A=x, B=-y, C=z$를 대입하면\n$3(z-y)(x-y)(z+x)=3(x-y)(z-y)(z+x)$이다.",
    "questionPlan": {
      "reason": "세 문자 세제곱 합 전개식에서 음수 부호가 포함된 식을 치환을 이용해 인수분해하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 항 세제곱 인수분해 변형과 복원 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 다른 $-y$ 항을 $B=-y$로 치환해 $(A+B+C)^3-A^3-B^3-C^3$ 공식으로 인수분해하는 중난도 서술형 문항이다.",
    "primaryMethod": "$B=-y$로 놓아 $(A+B+C)^3-A^3-B^3-C^3=3(A+B)(B+C)(C+A)$를 유도하고 대입한다.",
    "decisiveStep": "$y^3=(-(-y))^3=-B^3$으로 부호를 맞추어 세 문자 대칭 인수분해 구조를 적용한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식 > 나머지정리",
    "tags": [
      "허근",
      "오메가",
      "나눗셈",
      "서술형"
    ],
    "content": "서술형 3. 두 이차다항식 $f(x)=x^2+px+q=(x+1)Q_1(x)+3$, $g(x)=x^2+sx+t=(x-2)Q_2(x)+3$에 대하여 이차방정식 $x^2-x+1=0$의 한 근을 $\\omega$라 하자. $Q_1(\\omega^3-\\omega^2+\\omega)=2$, $Q_2(\\omega^3+\\omega^2-\\omega)=5$일 때, $x\\{f(x)+g(x)\\}$를 $x^2-x-2$로 나눈 몫을 $A(x)$, 나머지를 $B(x)$라 하자. $A(1)+B(0)$의 값을 구하시오. (풀이 과정을 자세히 쓰시오.) [7점]",
    "choices": [],
    "answer": "$32$",
    "solution": "$\\omega$는 $x^2-x+1=0$의 근이므로 $\\omega^2-\\omega+1=0$이고 양변에 $\\omega+1$을 곱하면 $\\omega^3+1=0$, 즉 $\\omega^3=-1$이다.\n따라서 $\\omega^3-\\omega^2+\\omega=-1-1=-2$, $\\omega^3+\\omega^2-\\omega=-1+1=0$이므로 $Q_1(-2)=2$, $Q_2(0)=5$이다.\n$f(x), g(x)$는 최고차항의 계수가 $1$인 이차식이므로 $Q_1(x)=x+a$, $Q_2(x)=x+b$ ($a, b$는 상수)라 하면\n$Q_1(-2)=-2+a=2$에서 $a=4$, $Q_2(0)=b=5$이다.\n그러므로\n$f(x)=(x+1)(x+4)+3=x^2+5x+7$,\n$g(x)=(x-2)(x+5)+3=x^2+3x-7$이다.\n따라서 $x\\{f(x)+g(x)\\}=x(2x^2+8x)=2x^3+8x^2$이고,\n$2x^3+8x^2=(x^2-x-2)(2x+10)+14x+20$이므로 $A(x)=2x+10$, $B(x)=14x+20$이다.\n그러므로 $A(1)+B(0)=(2+10)+20=32$이다.",
    "questionPlan": {
      "reason": "이차방정식 $x^2-x+1=0$의 허근 $\\omega$ 성질로 두 몫 다항식을 결정한 뒤 삼차식의 나눗셈 몫·나머지를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "오메가 성질, 일차 몫 결정, 직접 나눗셈 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2-x+1=0$의 허근 $\\omega^3=-1$ 조건으로 몫 $Q_1, Q_2$를 결정하고 삼차식 나눗셈을 수행하는 최고난도 서술형 문항이다.",
    "primaryMethod": "$\\omega^2-\\omega=-1, \\omega^3=-1$로 $Q_1(-2)=2, Q_2(0)=5$를 구해 $f(x), g(x)$를 완성한 뒤 $2x^3+8x^2$을 $x^2-x-2$로 나눈다.",
    "decisiveStep": "$-\\omega^2+\\omega=-1$과 $\\omega^2-\\omega=1$ 부호를 정확히 구분해 $Q_1(-2)=2, Q_2(0)=5$를 도출한다.",
    "crossConceptKeys": [
      "CC_OMEGA_CUBE_UNITY",
      "CC_POLY_DIVISION"
    ],
    "conditionKeys": [
      "COND_MONIC_QUADRATIC"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  }
];
