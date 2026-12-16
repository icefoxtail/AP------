window.examTitle = "20_순천고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2020 순천고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "20_순천고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/20_순천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    4,
    2,
    2,
    1,
    4,
    5,
    5,
    2,
    4,
    3,
    1,
    5,
    3,
    4,
    5,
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
      "다항식의 연산",
      "연립식"
    ],
    "content": "두 다항식 $A$, $B$에 대하여 $2A+B=4x^2-x+5$, $A-2B=2x^2+7x-5$일 때, $A-3B$를 구하면? [3.8점]",
    "choices": [
      "$2x^2+10x-8$",
      "$2x^2+8x-10$",
      "$2x^2-8x-8$",
      "$2x^2+10x+10$",
      "$4x^2+10x-8$"
    ],
    "answer": "①",
    "solution": "$2(2A+B)+(A-2B)=5A=2(4x^2-x+5)+(2x^2+7x-5)=10x^2+5x+5$이므로 $A=2x^2+x+1$이다.\n따라서 $B=(4x^2-x+5)-2(2x^2+x+1)=-3x+3$이다.\n그러므로 $A-3B=(2x^2+x+1)-3(-3x+3)=2x^2+10x-8$이다.",
    "questionPlan": {
      "reason": "다항식의 덧셈과 뺄셈 연립 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 선형결합을 연립하여 $A$와 $B$를 각각 구한 뒤 $A-3B$를 계산하는 기초 문항이다.",
    "primaryMethod": "$2(2A+B)+(A-2B)=5A$로 $A=2x^2+x+1$과 $B=-3x+3$을 구해 $A-3B$를 계산한다.",
    "decisiveStep": "$A-3B=(2x^2+x+1)-(-9x+9)=2x^2+10x-8$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 3.8,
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
    "category": "다항식의 연산 > 곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "직육면체"
    ],
    "content": "다음 그림과 같은 직육면체 모양의 상자에서 대각선 $AG$의 길이가 $\\sqrt{43}\\,\\mathrm{cm}$이고, 이 상자의 겉넓이가 $78\\,\\mathrm{cm}^2$일 때, 모든 모서리의 길이의 합을 구하면? [3.8점]",
    "choices": [
      "$36\\,\\mathrm{cm}$",
      "$40\\,\\mathrm{cm}$",
      "$44\\,\\mathrm{cm}$",
      "$48\\,\\mathrm{cm}$",
      "$52\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "직육면체의 가로, 세로, 높이를 각각 $a$, $b$, $c$라 하면\n대각선 $AG$의 길이가 $\\sqrt{43}\\,\\mathrm{cm}$이므로 $a^2+b^2+c^2=43$이고,\n겉넓이가 $78\\,\\mathrm{cm}^2$이므로 $2(ab+bc+ca)=78$이다.\n따라서 $(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)=43+78=121$이고 $a+b+c>0$이므로 $a+b+c=11$이다.\n그러므로 모든 모서리의 길이의 합은 $4(a+b+c)=44\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "solid-figure-v1",
      "planPath": "20_순천고_1학기_중간_고1_유사3_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "삼항 완전제곱 공식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 대각선 길이와 겉넓이로부터 $(a+b+c)^2=121$을 구해 모든 모서리의 길이 합을 역산하는 문항이다.",
    "primaryMethod": "$a^2+b^2+c^2=43$과 $2(ab+bc+ca)=78$을 더해 $(a+b+c)^2=121$을 구한다.",
    "decisiveStep": "$a+b+c=11$에서 모든 모서리 길이의 합 $4(11)=44\\,\\mathrm{cm}$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_LENGTH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_순천고_1학기_중간_고1_유사3/q02-problem.svg",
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
    "points": 3.8,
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
    "content": "등식 $(a+b-1)x^2+(ab+3)x+1=3x^2+5x+1$이 $x$의 값에 관계없이 항상 성립할 때, $\\dfrac{b}{a}+\\dfrac{a}{b}$의 값은? (단, $a$, $b$는 상수이다.) [3.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변의 계수를 비교하면\n$a+b-1=3$에서 $a+b=4$,\n$ab+3=5$에서 $ab=2$이다.\n따라서 $\\dfrac{b}{a}+\\dfrac{a}{b}=\\dfrac{a^2+b^2}{ab}=\\dfrac{(a+b)^2-2ab}{ab}=\\dfrac{4^2-2(2)}{2}=\\dfrac{12}{2}=6$이다.",
    "questionPlan": {
      "reason": "항등식 계수 비교와 대칭식 변형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수 비교와 곱셈 공식 변형으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식의 계수 비교로 $a+b=4$, $ab=2$를 구한 뒤 분수 대칭식 $\\frac{b}{a}+\\frac{a}{b}$의 값을 계산하는 문항이다.",
    "primaryMethod": "$a+b-1=3$과 $ab+3=5$에서 $a+b=4, ab=2$를 구해 $\\frac{(a+b)^2-2ab}{ab}$에 대입한다.",
    "decisiveStep": "$\\frac{16-4}{2}=6$을 계산한다.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [
      "COND_IDENTITY_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "나머지정리와 인수분해 > 인수정리를 이용한 인수분해",
    "tags": [
      "인수분해",
      "인수정리"
    ],
    "content": "다항식 $x^3+(2-a)x^2-(2a+3)x+3a$를 인수분해하였을 때, $x$의 계수가 $1$인 서로 다른 세 일차식의 합이 $3x-5$이다. 상수 $a$의 값은? [4.1점]",
    "choices": [
      "$5$",
      "$7$",
      "$8$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$P(x)=x^3+(2-a)x^2-(2a+3)x+3a$라 하면\n$P(1)=1+(2-a)-(2a+3)+3a=0$이므로 $P(x)$는 $x-1$을 인수로 갖는다.\n조립제법으로 인수분해하면\n$P(x)=(x-1)\\{x^2+(3-a)x-3a\\}=(x-1)(x+3)(x-a)$이다.\n서로 다른 세 일차식의 합이 $(x-1)+(x+3)+(x-a)=3x+2-a=3x-5$이므로 $2-a=-5$, 즉 $a=7$이다.",
    "questionPlan": {
      "reason": "문자를 포함한 삼차식 인수분해 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리와 조립제법만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자 $a$가 포함된 삼차다항식을 인수정리 $P(1)=0$으로 인수분해한 뒤 세 일차인수의 합 조건으로 $a$를 역산하는 문항이다.",
    "primaryMethod": "$P(1)=0$을 이용해 $P(x)=(x-1)(x+3)(x-a)$로 인수분해하고 세 인수의 합을 $3x-5$와 비교한다.",
    "decisiveStep": "$3x+2-a=3x-5$에서 $a=7$을 구한다.",
    "crossConceptKeys": [
      "CC_REMAINDER_FACTOR"
    ],
    "conditionKeys": [],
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
    "points": 3.9,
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
    "category": "복소수와 이차방정식 > 복소수의 거듭제곱",
    "tags": [
      "복소수",
      "거듭제곱의 주기성"
    ],
    "content": "$n$이 자연수일 때, $f(n)=\\left(\\dfrac{1+i}{1-i}\\right)^n+\\left(\\dfrac{1-i}{1+i}\\right)^{2n}$이라 하자. $f(n)=0$을 만족시키는 $60$ 이하의 자연수 $n$의 개수는? (단, $i=\\sqrt{-1}$이다.) [3.9점]",
    "choices": [
      "$12$",
      "$15$",
      "$20$",
      "$25$",
      "$30$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{1^2-i^2}=\\dfrac{2i}{2}=i$, $\\dfrac{1-i}{1+i}=-i$이므로\n$f(n)=i^n+(-i)^{2n}=i^n+(-1)^n$이다.\n자연수 $n$을 $4$로 나눈 나머지에 따라 분류하면\n$n=4k-3$일 때 $f(n)=i-1\\ne 0$,\n$n=4k-2$일 때 $f(n)=-1+1=0$,\n$n=4k-1$일 때 $f(n)=-i-1\\ne 0$,\n$n=4k$일 때 $f(n)=1+1=2\\ne 0$이다.\n따라서 $f(n)=0$을 만족시키는 $60$ 이하의 자연수 $n$은 $2, 6, 10, \\dots, 58$의 $15$개이다.",
    "questionPlan": {
      "reason": "복소수의 거듭제곱 주기성 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4주기 분류만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 복소수를 $\\pm i$로 간단히 한 뒤 지수가 $n$과 $2n$으로 다른 두 항의 합이 $0$이 되는 주기를 판별하는 문항이다.",
    "primaryMethod": "$\\frac{1+i}{1-i}=i$, $\\frac{1-i}{1+i}=-i$를 대입해 $f(n)=i^n+(-1)^n$을 $4$로 나눈 나머지별로 분류한다.",
    "decisiveStep": "$n=4k-2$일 때만 $i^n+(-1)^n=0$이므로 $60$ 이하에서 $15$개임을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식의 허근의 성질",
    "tags": [
      "삼차방정식의 허근",
      "오메가"
    ],
    "content": "이차방정식 $x^2-x+1=0$의 한 허근을 $\\omega$라 할 때, $\\omega^{20}+\\dfrac{1}{\\omega^{20}}+\\omega\\overline{\\omega}$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.2점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$\\omega$는 $x^2-x+1=0$의 근이므로 $\\omega^2-\\omega+1=0$이고 양변에 $\\omega+1$을 곱하면 $\\omega^3+1=0$, 즉 $\\omega^3=-1$, $\\omega^6=1$이다.\n또한 $\\overline{\\omega}$도 $x^2-x+1=0$의 근이므로 근과 계수의 관계에 의해 $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\n따라서 $\\omega^{20}=(\\omega^6)^3\\omega^2=\\omega^2$이고 $\\dfrac{1}{\\omega^{20}}=\\overline{\\omega}^{20}=\\overline{\\omega}^2$이므로\n$\\omega^{20}+\\dfrac{1}{\\omega^{20}}+\\omega\\overline{\\omega}=\\omega^2+\\overline{\\omega}^2+1=(\\omega-1)+(\\overline{\\omega}-1)+1=(\\omega+\\overline{\\omega})-1=1-1=0$이다.",
    "questionPlan": {
      "reason": "삼차방정식의 허근 성질 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 낮추기와 근과 계수의 관계로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2-x+1=0$의 허근 $\\omega$가 $\\omega^3=-1$을 만족함을 이용해 $20$제곱의 차수를 낮추어 식의 값을 구하는 문항이다.",
    "primaryMethod": "$\\omega^6=1$로 $\\omega^{20}=\\omega^2$으로 낮추고 $\\omega\\overline{\\omega}=1$과 $\\omega^2=\\omega-1$을 적용한다.",
    "decisiveStep": "$(\\omega+\\overline{\\omega})-1=1-1=0$을 계산한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [
      "COND_IMAGINARY_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 3.8,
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
    "category": "복소수와 이차방정식 > 이차방정식의 근의 판별",
    "tags": [
      "이차방정식",
      "판별식",
      "허근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+2(k-2)x+k^2-7k+19=0$이 서로 다른 두 허근을 갖도록 하는 자연수 $k$의 최댓값은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "이차방정식이 서로 다른 두 허근을 가지므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(k-2)^2-(k^2-7k+19)=3k-15<0$이어야 한다.\n따라서 $k<5$이므로 자연수 $k$의 최댓값은 $4$이다.",
    "questionPlan": {
      "reason": "판별식을 이용한 허근 조건 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차부등식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 판별식 $D/4<0$에서 $k^2$ 항이 소거되는 일차부등식을 풀어 자연수 $k$의 최댓값을 구하는 문항이다.",
    "primaryMethod": "$D/4=(k-2)^2-(k^2-7k+19)<0$을 정리해 $3k-15<0$을 푼다.",
    "decisiveStep": "$k<5$에서 자연수 최댓값이 $4$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IMAGINARY_ROOT",
      "COND_NATURAL_NUMBER"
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
    "points": 4,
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
    "category": "복소수와 이차방정식 > 판별식과 항등식",
    "tags": [
      "이차방정식",
      "중근",
      "항등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(2k-a)x+4k^2+bk+c=0$이 실수 $k$의 값에 관계없이 항상 중근을 가지고, $k=1$일 때의 중근이 $x=5$일 때, 세 실수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$k=1$일 때의 중근이 $x=5$이므로 일차항 계수 비교 또는 대입에 의해 $2(1)-a=5$, 즉 $a=-3$이다.\n또한 이차방정식이 모든 실수 $k$에 대하여 중근을 가지므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(2k-a)^2-(4k^2+bk+c)=(-4a-b)k+(a^2-c)=0$이다.\n따라서 $-4a-b=0$에서 $b=12$, $a^2-c=0$에서 $c=9$이다.\n그러므로 $a+b+c=-3+12+9=18$이다.",
    "questionPlan": {
      "reason": "판별식·항등식과 중근 값 조건 결합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치 대입과 계수 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 $k=1$에서의 중근 값 $x=5$로 $a$를 먼저 확정한 뒤 판별식의 $k$ 항등식 조건으로 $b, c$를 연쇄 결정하는 문항이다.",
    "primaryMethod": "$k=1$일 때 중근이 $5$이므로 $2-a=5$에서 $a=-3$을 구하고 $D/4=0$을 $k$의 항등식으로 푼다.",
    "decisiveStep": "$-4a-b=0$과 $a^2-c=0$에서 $b=12, c=9$를 얻어 $a+b+c=18$을 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_IDENTITY_ALL_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "복소수와 이차방정식 > 근과 계수의 관계와 음수의 제곱근",
    "tags": [
      "근과 계수의 관계",
      "음수의 제곱근"
    ],
    "content": "이차방정식 $x^2+8x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\sqrt{\\alpha}\\sqrt{\\beta}-(\\sqrt{\\alpha}-\\sqrt{\\beta})^2$의 값은? [4.6점]",
    "choices": [
      "$-6$",
      "$-2$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=-8<0$, $\\alpha\\beta=4>0$이고 판별식 $\\dfrac{D}{4}=16-4=12>0$이므로 $\\alpha<0$, $\\beta<0$이다.\n따라서 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}=-\\sqrt{4}=-2$이다.\n그러므로 $(\\sqrt{\\alpha}-\\sqrt{\\beta})^2=\\alpha+\\beta-2\\sqrt{\\alpha}\\sqrt{\\beta}=-8-2(-2)=-4$이고,\n$\\sqrt{\\alpha}\\sqrt{\\beta}-(\\sqrt{\\alpha}-\\sqrt{\\beta})^2=-2-(-4)=2$이다.",
    "questionPlan": {
      "reason": "두 근의 부호 판정과 음수의 제곱근 곱셈 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 판별 후 대입 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 음수이고 곱이 양수인 두 실근 $\\alpha<0, \\beta<0$에서 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}$ 부호 규칙을 이중으로 적용하는 심화 문항이다.",
    "primaryMethod": "$\\alpha<0, \\beta<0$을 판별해 $\\sqrt{\\alpha}\\sqrt{\\beta}=-2$로 정하고 $(\\sqrt{\\alpha}-\\sqrt{\\beta})^2$를 전개한다.",
    "decisiveStep": "$(\\sqrt{\\alpha}-\\sqrt{\\beta})^2=-8-2(-2)=-4$에서 $-2-(-4)=2$를 얻는다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [
      "COND_NEGATIVE_SQRT",
      "COND_TWO_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.8,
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
    "category": "복소수와 이차방정식 > 두 근을 이용한 이차방정식 작성",
    "tags": [
      "이차방정식 작성",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $2x^2+4x-3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2}$, $\\dfrac{1}{\\beta^2}$를 두 근으로 하고 $x^2$의 계수가 $9$인 이차방정식은? [3.8점]",
    "choices": [
      "$9x^2+28x+4=0$",
      "$9x^2-28x+4=0$",
      "$9x^2-16x+4=0$",
      "$9x^2-28x-4=0$",
      "$9x^2-14x+4=0$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의해 $\\alpha+\\beta=-2$, $\\alpha\\beta=-\\dfrac{3}{2}$이다.\n새 이차방정식의 두 근의 합은\n$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=\\dfrac{4-2\\left(-\\frac{3}{2}\\right)}{\\frac{9}{4}}=\\dfrac{7}{\\frac{9}{4}}=\\dfrac{28}{9}$,\n두 근의 곱은 $\\dfrac{1}{\\alpha^2\\beta^2}=\\dfrac{4}{9}$이다.\n따라서 $x^2$의 계수가 $9$인 이차방정식은 $9\\left(x^2-\\dfrac{28}{9}x+\\dfrac{4}{9}\\right)=0$, 즉 $9x^2-28x+4=0$이다.",
    "questionPlan": {
      "reason": "두 근의 역수 제곱으로 이차방정식을 세우는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합과 곱 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 이차방정식의 근의 역수 제곱을 새 근으로 갖는 이차방정식을 합과 곱을 통해 작성하는 문항이다.",
    "primaryMethod": "$\\alpha+\\beta=-2, \\alpha\\beta=-\\frac{3}{2}$로 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}=\\frac{28}{9}$와 $\\frac{1}{\\alpha^2\\beta^2}=\\frac{4}{9}$를 구한다.",
    "decisiveStep": "최고차항 계수 $9$를 곱해 $9x^2-28x+4=0$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.8,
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
    "category": "이차방정식과 이차함수 > 이차함수의 그래프와 x축",
    "tags": [
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-4x+2a-5$의 그래프가 $x$축과 만나도록 하는 자연수 $a$의 개수는? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-4x+2a-5=0$의 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-2)^2-(2a-5)=9-2a\\ge 0$이어야 한다.\n따라서 $a\\le\\dfrac{9}{2}$이므로 자연수 $a$는 $1, 2, 3, 4$의 $4$개이다.",
    "questionPlan": {
      "reason": "이차함수와 x축의 교점 존재 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프가 $x$축과 만나는 조건 $D/4\\ge 0$에서 등호 포함 여부에 유의하여 자연수 $a$의 개수를 구하는 문항이다.",
    "primaryMethod": "$D/4=4-(2a-5)\\ge 0$을 풀어 $a\\le\\frac{9}{2}$를 얻는다.",
    "decisiveStep": "$a\\le 4.5$를 만족하는 자연수 $1, 2, 3, 4$의 $4$개를 센다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 3.8,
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
    "category": "이차방정식과 이차함수 > 이차함수와 직선의 접선",
    "tags": [
      "이차함수",
      "직선",
      "접선"
    ],
    "content": "이차함수 $y=x^2+2x+4$의 그래프와 직선 $y=mx$가 제$2$사분면 위의 한 점에서 접할 때, 상수 $m$의 값은? [3.8점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$6$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2+2x+4=mx$, 즉 $x^2+(2-m)x+4=0$이 중근을 가져야 하므로 판별식 $D$에 대하여\n$D=(2-m)^2-16=0$에서 $2-m=\\pm 4$, 즉 $m=-2$ 또는 $m=6$이다.\n접점의 $x$좌표는 $\\dfrac{m-2}{2}$이므로\n$m=6$이면 접점 $(2, 12)$는 제$1$사분면 위의 점이고,\n$m=-2$이면 접점 $(-2, 4)$는 제$2$사분면 위의 점이다.\n따라서 구하는 $m$의 값은 $-2$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 접선 및 사분면 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식과 접점 부호 판별만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 조건 $D=0$으로 구한 두 기울기 $m=-2, 6$ 중 접점이 제$2$사분면에 위치하는 값을 가려내는 문항이다.",
    "primaryMethod": "$x^2+(2-m)x+4=0$의 판별식 $D=0$에서 $m=-2, 6$을 구하고 접점의 $x$좌표 부호를 확인한다.",
    "decisiveStep": "$m=-2$일 때 접점 $(-2, 4)$가 제$2$사분면 위에 있음을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENT",
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.8,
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
    "category": "이차방정식과 이차함수 > 제한된 범위에서 이차함수의 최대·최소",
    "tags": [
      "이차함수의 최대최소",
      "제한된 범위"
    ],
    "content": "$-1\\le x\\le 2$에서 이차함수 $y=-x^2+2x+k$의 최댓값과 최솟값의 합이 $6$일 때, 상수 $k$의 값은? [3.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$y=-x^2+2x+k=-(x-1)^2+k+1$이다.\n축 $x=1$이 범위 $-1\\le x\\le 2$에 포함되므로\n$x=1$일 때 최댓값은 $k+1$이고,\n$x=-1$일 때 $y=-4+k+1=k-3$, $x=2$일 때 $y=-1+k+1=k$이므로 최솟값은 $k-3$이다.\n최댓값과 최솟값의 합이 $6$이므로 $(k+1)+(k-3)=6$, 즉 $2k=8$에서 $k=4$이다.",
    "questionPlan": {
      "reason": "제한된 범위의 이차함수 최대·최소 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형과 경계 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 제한 범위 내 최댓값과 최솟값을 각각 $k$로 표현한 뒤 합 조건으로 $k$를 구하는 문항이다.",
    "primaryMethod": "$y=-(x-1)^2+k+1$에서 최댓값 $k+1$과 최솟값 $k-3$을 구해 합을 $6$으로 둔다.",
    "decisiveStep": "$(k+1)+(k-3)=6$에서 $k=4$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 조건식이 주어진 이차식의 최대·최소",
    "tags": [
      "이차함수의 최대최소",
      "치환"
    ],
    "content": "$x^2+y^2=16$을 만족시키는 실수 $x$, $y$에 대하여 $x^2+4y-7$의 최댓값과 최솟값을 각각 $M$, $m$이라 할 때, $M+m$의 값은? [4.1점]",
    "choices": [
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$"
    ],
    "answer": "⑤",
    "solution": "$x^2=16-y^2$이고 $x$가 실수이므로 $x^2=16-y^2\\ge 0$, 즉 $-4\\le y\\le 4$이다.\n주어진 식을 $y$에 대하여 나타내면\n$x^2+4y-7=(16-y^2)+4y-7=-y^2+4y+9=-(y-2)^2+13$이다.\n$-4\\le y\\le 4$에서\n$y=2$일 때 최댓값 $M=13$,\n$y=-4$일 때 최솟값 $m=-(-4-2)^2+13=-23$이다.\n따라서 $M+m=13+(-23)=-10$이다.",
    "questionPlan": {
      "reason": "실수 제곱 비음 조건을 이용한 이차식 최대·최소 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "한 문자 소거와 제한 범위 최대최소로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 조건 $x^2=16-y^2\\ge 0$에서 숨은 정의역 $-4\\le y\\le 4$를 찾아내어 $y$에 대한 이차함수의 최댓값과 최솟값을 구하는 문항이다.",
    "primaryMethod": "$x^2=16-y^2\\ge 0$에서 $-4\\le y\\le 4$를 도출하고 $-(y-2)^2+13$의 최대·최소를 구한다.",
    "decisiveStep": "$M=13$과 $m=-23$을 더해 $-10$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER",
      "COND_BOUNDED_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수와 직선의 교점과 최대·최소",
    "tags": [
      "이차함수",
      "인수정리",
      "최댓값"
    ],
    "content": "최고차항의 계수가 $a$ ($a<0$)인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(3)$의 값은? [4.6점]<br><br>(가) 함수 $y=f(x)$의 그래프와 직선 $y=-2ax+5$가 만나는 두 점의 $x$좌표는 $-1$과 $3$이다.<br>(나) $0\\le x\\le 4$에서 $f(x)$의 최댓값은 $19$이다.",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "③",
    "solution": "조건 (가)에 의해 방정식 $f(x)-(-2ax+5)=0$의 두 근이 $-1$, $3$이고 최고차항의 계수가 $a$이므로\n$f(x)-(-2ax+5)=a(x+1)(x-3)=a(x^2-2x-3)$이다.\n따라서 $f(x)=ax^2-4ax-3a+5=a(x-2)^2-7a+5$이다.\n$a<0$이고 축 $x=2$가 $0\\le x\\le 4$에 포함되므로 최댓값은 $x=2$일 때 $-7a+5=19$, 즉 $a=-2$이다.\n그러므로 $f(x)=-2(x-2)^2+19$이고 $f(3)=-2(1)^2+19=17$이다.",
    "questionPlan": {
      "reason": "교점 인수정리와 제한 범위 최댓값 결합 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 작성과 표준형 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수와 직선의 교점 $x$좌표로부터 $f(x)$를 $a$로 나타낸 뒤 구간 내 꼭짓점 최댓값으로 $a$를 결정하는 심화 문항이다.",
    "primaryMethod": "$f(x)+2ax-5=a(x+1)(x-3)$으로 $f(x)=a(x-2)^2-7a+5$를 세워 최댓값 $-7a+5=19$를 푼다.",
    "decisiveStep": "$a=-2$를 얻어 $f(3)=-2(1)+19=17$을 구한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_BOUNDED_DOMAIN"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립이차방정식",
    "tags": [
      "연립이차방정식",
      "대칭식"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=5\\\\x^2-xy+y^2=13\\end{cases}$의 두 해를 $(a_1, b_1)$, $(a_2, b_2)$라 할 때, $a_1^2+b_1^2$의 값은? [3.8점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "④",
    "solution": "$x^2-xy+y^2=(x+y)^2-3xy=13$에 $x+y=5$를 대입하면\n$25-3xy=13$에서 $xy=4$이다.\n따라서 $a_1+b_1=5$, $a_1 b_1=4$이므로\n$a_1^2+b_1^2=(a_1+b_1)^2-2a_1 b_1=5^2-2(4)=17$이다.",
    "questionPlan": {
      "reason": "대칭형 연립이차방정식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y=5$와 $x^2-xy+y^2=13$을 연립하여 $xy=4$를 구한 뒤 대칭식으로 $a_1^2+b_1^2$을 계산하는 문항이다.",
    "primaryMethod": "$(x+y)^2-3xy=13$에 $x+y=5$를 대입해 $xy=4$를 구한다.",
    "decisiveStep": "$a_1^2+b_1^2=5^2-2(4)=17$을 계산한다.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-042",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 기호를 포함한 일차부등식",
    "tags": [
      "절댓값 부등식",
      "정수해"
    ],
    "content": "부등식 $2|x-2|+|x+1|\\le 9$를 만족시키는 모든 정수 $x$의 합은? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "절댓값 안의 식이 $0$이 되는 $x=-1$, $x=2$를 기준으로 구간을 나누면\n(1) $x<-1$일 때: $-2(x-2)-(x+1)=-3x+3\\le 9$에서 $x\\ge -2$이므로 $-2\\le x<-1$, 정수는 $-2$이다.\n(2) $-1\\le x<2$일 때: $-2(x-2)+(x+1)=-x+5\\le 9$에서 $x\\ge -4$이므로 $-1\\le x<2$, 정수는 $-1, 0, 1$이다.\n(3) $x\\ge 2$일 때: $2(x-2)+(x+1)=3x-3\\le 9$에서 $x\\le 4$이므로 $2\\le x\\le 4$, 정수는 $2, 3, 4$이다.\n따라서 구하는 모든 정수 $x$는 $-2, -1, 0, 1, 2, 3, 4$이므로 합은 $7$이다.",
    "questionPlan": {
      "reason": "두 개의 절댓값이 포함된 일차부등식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "구간 분할 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 다른 두 절댓값의 합 $2|x-2|+|x+1|\\le 9$를 세 구간으로 나누어 풀고 모든 정수해의 합을 구하는 문항이다.",
    "primaryMethod": "$x<-1$, $-1\\le x<2$, $x\\ge 2$ 세 구간으로 나누어 각 구간의 해를 구한다.",
    "decisiveStep": "정수해 $-2, -1, 0, 1, 2, 3, 4$를 모두 더해 $7$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-049",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 기호를 포함한 부등식",
    "tags": [
      "절댓값 부등식",
      "제곱근 성질"
    ],
    "content": "부등식 $\\sqrt{x^2-6x+9}<2x-3$을 만족시키는 정수 $x$의 최솟값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{x^2-6x+9}=\\sqrt{(x-3)^2}=|x-3|$이므로 주어진 부등식은 $|x-3|<2x-3$이다.\n(1) $x<3$일 때: $-(x-3)<2x-3$에서 $3x>6$, 즉 $x>2$이므로 $2<x<3$이다.\n(2) $x\\ge 3$일 때: $x-3<2x-3$에서 $x>0$이므로 $x\\ge 3$이다.\n(1), (2)를 합하면 $x>2$이므로 정수 $x$의 최솟값은 $3$이다.",
    "questionPlan": {
      "reason": "제곱근과 절댓값 변환 부등식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절댓값 구간 분류만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{(x-3)^2}=|x-3|$을 일차식과 비교하는 부등식을 구간별로 풀어 정수 최솟값을 구하는 문항이다.",
    "primaryMethod": "$\\sqrt{x^2-6x+9}=|x-3|$으로 고친 뒤 $x<3$과 $x\\ge 3$으로 나누어 푼다.",
    "decisiveStep": "두 구간의 해를 합쳐 $x>2$를 얻어 최소 정수 $3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-049",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "연립이차부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-4x-5<0\\\\x^2-7x+10\\ge 0\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "첫째 부등식 $x^2-4x-5=(x+1)(x-5)<0$의 해는 $-1<x<5$이다.\n둘째 부등식 $x^2-7x+10=(x-2)(x-5)\\ge 0$의 해는 $x\\le 2$ 또는 $x\\ge 5$이다.\n두 해의 공통부분은 $-1<x\\le 2$이므로 정수 $x$는 $0, 1, 2$이다.\n따라서 구하는 합은 $0+1+2=3$이다.",
    "questionPlan": {
      "reason": "연립이차부등식의 공통해 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 수직선 교집합으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차부등식을 각각 인수분해해 부등호 방향과 경계 등호 포함 여부에 맞춰 공통 범위 내 정수해의 합을 구하는 문항이다.",
    "primaryMethod": "$-1<x<5$와 $x\\le 2$ 또는 $x\\ge 5$의 공통부분 $-1<x\\le 2$를 구한다.",
    "decisiveStep": "정수 $0, 1, 2$의 합이 $3$임을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-045",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "여러 가지 부등식 > 연립일차부등식의 활용",
    "tags": [
      "연립일차부등식",
      "문장제 활용"
    ],
    "content": "어느 인쇄소에서 주문받은 책 전체를 인쇄하기 위해 하루에 $12$권씩 인쇄하면 $18$일째에 모두 끝나고, 하루에 $15$권씩 인쇄하면 $14$일째에 모두 끝난다. 이 책을 $10$일 이내에 모두 인쇄하려면 하루에 최소 몇 권씩 인쇄해야 하는지 구하면? [4.5점]",
    "choices": [
      "$20$권",
      "$21$권",
      "$22$권",
      "$23$권",
      "$24$권"
    ],
    "answer": "②",
    "solution": "주문받은 책의 전체 권수를 $N$이라 하면\n하루에 $12$권씩 $18$일째에 끝나므로 $12\\times 17<N\\le 12\\times 18$, 즉 $204<N\\le 216$이다.\n하루에 $15$권씩 $14$일째에 끝나므로 $15\\times 13<N\\le 15\\times 14$, 즉 $195<N\\le 210$이다.\n두 범위의 공통부분은 $204<N\\le 210$이다.\n$10$일 이내에 항상 모두 인쇄하려면 하루에 $k$권씩 인쇄할 때 $10k\\ge 210$, 즉 $k\\ge 21$이어야 하므로 하루에 최소 $21$권씩 인쇄해야 한다.",
    "questionPlan": {
      "reason": "일수 조건으로부터 전체 수량 범위를 세우는 연립부등식 활용 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 연립만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 작업 조건에서 전체 권수 $N$의 범위 $204<N\\le 210$을 연립부등식으로 구한 뒤 $10$일 이내 완료를 위한 최소 일일 작업량을 구하는 문항이다.",
    "primaryMethod": "$204<N\\le 216$과 $195<N\\le 210$의 공통범위 $204<N\\le 210$에서 최댓값 $210$을 $10$으로 나눈다.",
    "decisiveStep": "$10k\\ge 210$에서 최소 $21$권임을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-051",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 나머지정리 응용",
    "tags": [
      "나머지정리",
      "이차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지가 $5$이고, $x+1$로 나누었을 때의 나머지가 $-4$이다. 다항식 $(x-1)P(x)+3$을 $(x-2)(x+1)$로 나누었을 때의 나머지를 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$-x+10$",
    "solution": "나머지정리에 의해 $P(2)=5$, $P(-1)=-4$이다.\n다항식 $(x-1)P(x)+3$을 $(x-2)(x+1)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a$, $b$는 상수)라 하면\n$(x-1)P(x)+3=(x-2)(x+1)Q(x)+ax+b$이다.\n양변에 $x=2$와 $x=-1$을 각각 대입하면\n$(2-1)P(2)+3=2a+b$에서 $5+3=2a+b$, 즉 $2a+b=8$,\n$(-1-1)P(-1)+3=-a+b$에서 $(-2)(-4)+3=-a+b$, 즉 $-a+b=11$이다.\n두 식을 연립하면 $3a=-3$에서 $a=-1$, $b=10$이다.\n따라서 구하는 나머지는 $-x+10$이다.",
    "questionPlan": {
      "reason": "변형된 다항식의 이차식 나눗셈 나머지정리 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입과 연립방정식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식이 곱해지고 상수가 더해진 $(x-1)P(x)+3$을 $(x-2)(x+1)$로 나눈 나머지를 수치대입과 연립으로 구하는 서술형 문항이다.",
    "primaryMethod": "$P(2)=5, P(-1)=-4$를 $(x-1)P(x)+3=(x-2)(x+1)Q(x)+ax+b$에 대입해 $a, b$를 연립한다.",
    "decisiveStep": "$2a+b=8$과 $-a+b=11$을 연립해 $-x+10$을 얻는다.",
    "crossConceptKeys": [
      "CC_LINEAR_SYSTEM"
    ],
    "conditionKeys": [],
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 절댓값 이차함수와 직선의 위치 관계",
    "tags": [
      "절댓값 그래프",
      "이차함수",
      "직선의 위치 관계"
    ],
    "content": "함수 $f(x)=|x^2-2x-3|$의 그래프와 직선 $y=-x+k$가 서로 다른 네 점에서 만나도록 하는 실수 $k$의 값의 범위를 구하고 그 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$3<k<\\dfrac{21}{4}$",
    "solution": "$f(x)=|x^2-2x-3|=|(x+1)(x-3)|$이므로\n$x\\le -1$ 또는 $x\\ge 3$일 때 $f(x)=x^2-2x-3$,\n$-1<x<3$일 때 $f(x)=-x^2+2x+3$이다.\n직선 $y=-x+k$가 $y=f(x)$의 그래프와 서로 다른 네 점에서 만나려면 직선이 점 $(3, 0)$을 지날 때보다 위쪽에 있고, $-1<x<3$ 구간에서 위로 볼록한 포물선 $y=-x^2+2x+3$과 접할 때보다 아래쪽에 있어야 한다.\n(1) 직선 $y=-x+k$가 점 $(3, 0)$을 지날 때: $0=-3+k$이므로 $k=3$이다.\n(2) 직선 $y=-x+k$가 곡선 $y=-x^2+2x+3$에 접할 때: $-x^2+2x+3=-x+k$, 즉 $x^2-3x+k-3=0$의 판별식 $D=9-4(k-3)=21-4k=0$이므로 $k=\\dfrac{21}{4}$이다. (이때 접점의 $x$좌표는 $\\dfrac{3}{2}$으로 $-1<\\dfrac{3}{2}<3$을 만족한다.)\n따라서 구하는 실수 $k$의 값의 범위는 $3<k<\\dfrac{21}{4}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "20_순천고_1학기_중간_고1_유사3_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "경계점 대입과 접선 판별식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 이차함수 그래프와 음의 기울기 직선 $y=-x+k$가 서로 다른 네 점에서 만나는 경계를 $(3, 0)$ 통과와 위로 볼록 구간 접선으로 판정하는 최고난도 서술형 문항이다.",
    "primaryMethod": "점 $(3, 0)$을 지날 때 $k=3$과 $y=-x^2+2x+3$에 접할 때 $k=\\frac{21}{4}$를 경계로 구한다.",
    "decisiveStep": "접점 $x=\\frac{3}{2}\\in(-1, 3)$을 확인하고 두 경계 사이 $3<k<\\frac{21}{4}$를 얻는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOUR_INTERSECTIONS",
      "COND_TANGENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "image": "assets/images/20_순천고_1학기_중간_고1_유사3/q22-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차방정식의 실근의 위치",
    "tags": [
      "근의 분리",
      "이차부등식"
    ],
    "content": "이차방정식 $x^2-2(k-1)x+k^2-5k+3=0$의 두 실근 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)가 $-1<\\alpha<1<\\beta$를 만족시키도록 하는 실수 $k$의 값의 범위를 구하고 그 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$2<k<6$",
    "solution": "$f(x)=x^2-2(k-1)x+k^2-5k+3$이라 하면 이차함수 $y=f(x)$의 그래프는 아래로 볼록하므로\n두 실근 $\\alpha$, $\\beta$가 $-1<\\alpha<1<\\beta$를 만족시키려면 $f(-1)>0$이고 $f(1)<0$이어야 한다.\n(1) $f(-1)=1+2(k-1)+k^2-5k+3=k^2-3k+2=(k-1)(k-2)>0$이므로 $k<1$ 또는 $k>2$이다.\n(2) $f(1)=1-2(k-1)+k^2-5k+3=k^2-7k+6=(k-1)(k-6)<0$이므로 $1<k<6$이다.\n(1), (2)를 동시에 만족시키는 실수 $k$의 값의 범위는 $2<k<6$이다.",
    "questionPlan": {
      "reason": "이차방정식의 근의 분리 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "함숫값 부호 조건과 이차부등식 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 실근 사이에 $1$이 있고 작은 근이 $-1$보다 크도록 $f(-1)>0$과 $f(1)<0$의 연립이차부등식을 세워 푸는 근의 분리 심화 서술형 문항이다.",
    "primaryMethod": "$f(x)=x^2-2(k-1)x+k^2-5k+3$에 대해 $f(-1)>0$과 $f(1)<0$을 연립한다.",
    "decisiveStep": "$(k-1)(k-2)>0$과 $(k-1)(k-6)<0$의 공통범위 $2<k<6$을 얻는다.",
    "crossConceptKeys": [
      "CC_SYSTEM_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_TWO_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  }
];
