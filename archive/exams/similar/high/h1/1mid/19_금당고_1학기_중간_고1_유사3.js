window.examTitle = "19_금당고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2019 금당고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "19_금당고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/19_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100,
  "ans_seq": [
    3,
    3,
    2,
    4,
    2,
    2,
    4,
    1,
    1,
    3,
    5,
    4,
    1,
    3,
    5,
    5,
    4,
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
    "points": 3.8,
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
      "덧셈과 뺄셈",
      "연립다항식"
    ],
    "content": "두 다항식 $A$, $B$에 대하여 $A+2B=5x^2-xy+7$, $A-B=2x^2+5xy-2$일 때, $2A-B$를 간단히 하면? [3.8점]",
    "choices": [
      "$5x^2+4xy-1$",
      "$5x^2+8xy+5$",
      "$5x^2+8xy-1$",
      "$7x^2+4xy-1$",
      "$4x^2+8xy-1$"
    ],
    "answer": "③",
    "solution": "$(A+2B)-(A-B)=3B$이므로 $3B=(5x^2-xy+7)-(2x^2+5xy-2)=3x^2-6xy+9$이다.\n따라서 $B=x^2-2xy+3$이고, $A=(A-B)+B=(2x^2+5xy-2)+(x^2-2xy+3)=3x^2+3xy+1$이다.\n그러므로 $2A-B=2(3x^2+3xy+1)-(x^2-2xy+3)=5x^2+8xy-1$이다.",
    "questionPlan": {
      "reason": "두 다항식의 합과 차로부터 다항식을 연립하여 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 합과 차의 관계식에서 두 다항식을 연립해 구한 뒤 일차결합을 계산하는 문항이다.",
    "primaryMethod": "두 관계식 $(A+2B)-(A-B)=3B$로 $B$를 먼저 구한 뒤 $A$와 $2A-B$를 계산한다.",
    "decisiveStep": "$3B=3x^2-6xy+9$에서 $A=3x^2+3xy+1$, $B=x^2-2xy+3$을 얻는다.",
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식 > 나머지정리와 인수정리",
    "tags": [
      "나머지정리",
      "인수정리",
      "미정계수"
    ],
    "content": "다항식 $P(x)=x^3-ax^2+4x+b$가 $x+1$로 나누어떨어지고, $x-2$로 나누었을 때의 나머지가 $9$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $a$, $b$는 상수) [3.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "인수정리에 의하여 $P(-1)=-1-a-4+b=0$이므로 $b-a=5$이다.\n나머지정리에 의하여 $P(2)=8-4a+8+b=9$이므로 $b-4a=-7$이다.\n두 식을 연립하여 풀면 $3a=12$에서 $a=4$, $b=9$이다.\n따라서 $P(x)=x^3-4x^2+4x+9$이므로 $x-1$로 나눈 나머지는 $P(1)=1-4+4+9=10$이다.",
    "questionPlan": {
      "reason": "나머지정리와 인수정리를 적용해 미정계수를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "함숫값 대입과 연립방정식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리와 나머지정리로 두 미정계수를 연립해 결정한 뒤 $P(1)$을 구하는 기본 문항이다.",
    "primaryMethod": "$P(-1)=0$과 $P(2)=9$를 연립해 $a=4, b=9$를 구하고 $P(1)$을 계산한다.",
    "decisiveStep": "$b-a=5$와 $b-4a=-7$에서 $a=4, b=9$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "category": "다항식 > 인수분해",
    "tags": [
      "복이차식",
      "인수분해"
    ],
    "content": "다항식 $x^4-29x^2+100$을 인수분해하면 $(x+a)(x+b)(x+c)(x+d)$이다. 네 상수 $a$, $b$, $c$, $d$에 대하여 $ac+bd$의 값은? (단, $a<b<c<d$) [3.9점]",
    "choices": [
      "$-29$",
      "$-20$",
      "$-10$",
      "$10$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$x^4-29x^2+100=(x^2-4)(x^2-25)=(x-5)(x-2)(x+2)(x+5)$이다.\n$a<b<c<d$이므로 $a=-5$, $b=-2$, $c=2$, $d=5$이다.\n따라서 $ac+bd=(-5)\\times 2+(-2)\\times 5=-10-10=-20$이다.",
    "questionPlan": {
      "reason": "복이차식을 합차 공식으로 인수분해하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대소 비교와 대수 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식을 두 이차식의 곱으로 분해한 뒤 합차 공식으로 네 일차식으로 인수분해하는 문항이다.",
    "primaryMethod": "$x^4-29x^2+100=(x^2-4)(x^2-25)$에 합차 공식을 적용해 $a<b<c<d$를 대응시킨다.",
    "decisiveStep": "$a=-5, b=-2, c=2, d=5$에서 $ac+bd=-20$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "방정식과 부등식 > 복소수",
    "tags": [
      "복소수",
      "허수단위",
      "주기성"
    ],
    "content": "복소수 $z=1+i+2i^2+3i^3+\\cdots+12i^{12}$를 $a+bi$ 꼴로 나타낼 때, $a-b$의 값은? (단, $a$, $b$는 실수이고 $i=\\sqrt{-1}$이다.) [3.9점]",
    "choices": [
      "$1$",
      "$7$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$이므로 연속한 $4$개 항의 합을 묶으면\n$(i+2i^2+3i^3+4i^4)=i-2-3i+4=2-2i$,\n$(5i^5+6i^6+7i^7+8i^8)=5i-6-7i+8=2-2i$,\n$(9i^9+10i^{10}+11i^{11}+12i^{12})=9i-10-11i+12=2-2i$이다.\n따라서 $z=1+3(2-2i)=7-6i$이므로 $a=7$, $b=-6$이고 $a-b=7-(-6)=13$이다.",
    "questionPlan": {
      "reason": "허수단위 i의 거듭제곱 주기성을 이용해 복소수 합을 구하는 순수 연산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4항씩 묶어 합산하는 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수단위 $i$의 주기 $4$ 성질을 이용해 $12$개 항을 세 묶음으로 묶어 계산하는 문항이다.",
    "primaryMethod": "상수항 $1$을 분리하고 $1$제곱부터 $12$제곱까지 연속한 $4$개 항의 합이 모두 $2-2i$임을 이용한다.",
    "decisiveStep": "$z=1+3(2-2i)=7-6i$에서 $a=7, b=-6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "방정식과 부등식 > 이차방정식의 판별식",
    "tags": [
      "이차방정식",
      "판별식",
      "허근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k-3)x+k^2-8k+19=0$이 허근을 갖도록 하는 모든 자연수 $k$의 값의 합은? [3.9점]",
    "choices": [
      "$6$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "②",
    "solution": "주어진 이차방정식이 허근을 가지므로 판별식 $D<0$이어야 한다.\n$\\dfrac{D}{4}=(k-3)^2-(k^2-8k+19)=k^2-6k+9-k^2+8k-19=2k-10<0$이므로 $k<5$이다.\n따라서 자연수 $k$는 $1, 2, 3, 4$이고 모든 자연수 $k$의 값의 합은 $1+2+3+4=10$이다.",
    "questionPlan": {
      "reason": "이차방정식의 허근 조건을 판별식으로 해석하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차부등식 풀이와 자연수 합산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D<0$을 세워 $k^2$항이 소거된 일차부등식에서 자연수 $k$의 합을 구하는 문항이다.",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}<0$을 정리해 $k<5$를 얻은 뒤 자연수 $1, 2, 3, 4$를 더한다.",
    "decisiveStep": "$2k-10<0$에서 $k<5$를 구해 합 $10$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 3.9,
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
    "category": "방정식과 부등식 > 근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "곱셈 공식의 변형"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값은? [3.9점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n따라서 $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}=\\dfrac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\dfrac{4^2-2\\times 2}{2}=\\dfrac{12}{2}=6$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계와 대칭식 변형으로 분수식의 값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분과 곱셈 공식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 합과 곱을 구한 뒤 분수식의 합을 통분해 대칭식으로 계산하는 문항이다.",
    "primaryMethod": "$\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}=\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}$로 변형해 $\\alpha+\\beta=4, \\alpha\\beta=2$를 대입한다.",
    "decisiveStep": "분자 $\\alpha^2+\\beta^2=12$를 $\\alpha\\beta=2$로 나누어 $6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "방정식과 부등식 > 이차방정식의 판별식",
    "tags": [
      "이차방정식",
      "판별식",
      "실근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+2(k+1)x+k^2-3k+6=0$이 실근을 갖도록 하는 정수 $k$의 최솟값은? [3.8점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "주어진 이차방정식이 실근을 가지므로 판별식 $D\\ge 0$이어야 한다.\n$\\dfrac{D}{4}=(k+1)^2-(k^2-3k+6)=k^2+2k+1-k^2+3k-6=5k-5\\ge 0$이므로 $k\\ge 1$이다.\n따라서 정수 $k$의 최솟값은 $1$이다.",
    "questionPlan": {
      "reason": "실근 조건 D>=0을 이용해 정수 k의 최솟값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차부등식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근을 포함한 실근 조건 $D\\ge 0$에서 등호 포함 여부를 정확히 판단해 정수 최솟값을 구하는 문항이다.",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=5k-5\\ge 0$을 풀어 $k\\ge 1$의 최솟값을 찾는다.",
    "decisiveStep": "등호를 포함한 부등식 $k\\ge 1$에서 정수 최솟값 $1$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "방정식과 부등식 > 이차방정식의 판별식",
    "tags": [
      "이차방정식",
      "중근",
      "항등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k+a)x+k^2-6k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 두 실수 $a$, $b$에 대하여 $ab$의 값은? [4점]",
    "choices": [
      "$-27$",
      "$-18$",
      "$-9$",
      "$9$",
      "$27$"
    ],
    "answer": "①",
    "solution": "주어진 이차방정식이 중근을 가지므로 $\\dfrac{D}{4}=(k+a)^2-(k^2-6k+b)=0$이다.\n정리하면 $2(a+3)k+(a^2-b)=0$이다.\n이 식이 실수 $k$의 값에 관계없이 항상 성립하므로 $a+3=0$, $a^2-b=0$이다.\n따라서 $a=-3$, $b=9$이므로 $ab=(-3)\\times 9=-27$이다.",
    "questionPlan": {
      "reason": "중근 조건 D=0과 항등식 성질을 결합한 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D=0$을 $k$에 대한 항등식으로 해석해 두 미정계수의 곱을 구하는 문항이다.",
    "primaryMethod": "$\\frac{D}{4}=0$을 $k$에 대하여 내림차순으로 정리한 뒤 $k$의 계수와 상수항을 모두 $0$으로 둔다.",
    "decisiveStep": "$a+3=0$과 $a^2-b=0$에서 $a=-3, b=9$를 얻는다.",
    "crossConceptKeys": [
      "CC_IDENTITY_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_IDENTITY_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "category": "방정식과 부등식 > 음수의 제곱근",
    "tags": [
      "음수의 제곱근",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2+6x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\sqrt{\\alpha}-\\sqrt{\\beta})^2$의 값은? [4.5점]",
    "choices": [
      "$-2$",
      "$-6$",
      "$-10$",
      "$-12$",
      "$-14$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2+6x+4=0$의 판별식 $\\dfrac{D}{4}=3^2-4=5>0$이고, 근과 계수의 관계에 의하여 $\\alpha+\\beta=-6<0$, $\\alpha\\beta=4>0$이다.\n합이 음수이고 곱이 양수이므로 두 근 $\\alpha$, $\\beta$는 모두 음의 실수이다.\n따라서 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}=-\\sqrt{4}=-2$이다.\n그러므로 $(\\sqrt{\\alpha}-\\sqrt{\\beta})^2=\\alpha+\\beta-2\\sqrt{\\alpha}\\sqrt{\\beta}=-6-2(-2)=-2$이다.",
    "questionPlan": {
      "reason": "두 근의 부호 판정과 음수의 제곱근 곱셈 성질을 결합한 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 판정과 대칭식 전개만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근이 모두 음수임을 판정해 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}$를 정확히 적용하는 문항이다.",
    "primaryMethod": "$\\alpha+\\beta=-6<0, \\alpha\\beta=4>0$에서 $\\alpha<0, \\beta<0$임을 확인하고 $\\sqrt{\\alpha}\\sqrt{\\beta}=-2$를 대입한다.",
    "decisiveStep": "음수의 제곱근 성질에 의해 $\\sqrt{\\alpha}\\sqrt{\\beta}=-2$가 되는 부호를 놓치지 않는다.",
    "crossConceptKeys": [
      "CC_COMPLEX_ROOT_VIETA"
    ],
    "conditionKeys": [
      "COND_BOTH_ROOTS_NEGATIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "방정식과 부등식 > 이차방정식의 작성",
    "tags": [
      "근과 계수의 관계",
      "이차방정식 작성"
    ],
    "content": "이차방정식 $2x^2+4x-3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $2\\alpha-1$, $2\\beta-1$을 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식이 $x^2+ax+b=0$이다. 두 상수 $a$, $b$에 대하여 $a-b$의 값은? [3.8점]",
    "choices": [
      "$-7$",
      "$5$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=-2$, $\\alpha\\beta=-\\dfrac{3}{2}$이다.\n새로운 두 근의 합은 $(2\\alpha-1)+(2\\beta-1)=2(\\alpha+\\beta)-2=2(-2)-2=-6$이므로 $a=6$이다.\n새로운 두 근의 곱은 $(2\\alpha-1)(2\\beta-1)=4\\alpha\\beta-2(\\alpha+\\beta)+1=4\\left(-\\dfrac{3}{2}\\right)-2(-2)+1=-6+4+1=-1$이므로 $b=-1$이다.\n따라서 $a-b=6-(-1)=7$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계를 이용해 일차변환된 두 근의 이차방정식을 세우는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 근의 합과 곱 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 방정식의 두 근을 일차변환한 값을 두 근으로 하는 이차방정식의 계수를 구하는 문항이다.",
    "primaryMethod": "$(2\\alpha-1)+(2\\beta-1)$과 $(2\\alpha-1)(2\\beta-1)$을 전개해 $\\alpha+\\beta, \\alpha\\beta$를 대입한다.",
    "decisiveStep": "새 두 근의 합 $-6$, 곱 $-1$에서 $a=6, b=-1$을 얻는다.",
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
    "points": 4,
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
      "거듭제곱",
      "주기성"
    ],
    "content": "자연수 $n$에 대하여 복소수 $z_n=\\left(\\dfrac{1+i}{1-i}\\right)^n+\\left(\\dfrac{1-i}{1+i}\\right)^n$이라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [4점]<br><br>&lt;보기&gt;<br>ㄱ. $z_1+z_3=0$<br>ㄴ. 모든 자연수 $n$에 대하여 $z_{2n}=2(-1)^n$이다.<br>ㄷ. 모든 자연수 $n$에 대하여 $z_{n+4}=z_n$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{2}=i$, $\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$이므로 $z_n=i^n+(-i)^n$이다.\nㄱ. $z_1=i+(-i)=0$, $z_3=i^3+(-i)^3=-i+i=0$이므로 $z_1+z_3=0$이다. (참)\nㄴ. $z_{2n}=i^{2n}+(-i)^{2n}=(i^2)^n+((-i)^2)^n=(-1)^n+(-1)^n=2(-1)^n$이다. (참)\nㄷ. $i^4=1$, $(-i)^4=1$이므로 $z_{n+4}=i^{n+4}+(-i)^{n+4}=i^n+(-i)^n=z_n$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "복소수 분수식의 거듭제곱 주기성을 <보기> 명제로 판정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모의 실수화와 주기 4 성질만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1+i}{1-i}=i$와 $\\frac{1-i}{1+i}=-i$로 간단히 한 뒤 $z_n$의 주기성과 짝수항 일반항을 판정하는 문항이다.",
    "primaryMethod": "분모를 실수화해 $z_n=i^n+(-i)^n$으로 바꾸고 ㄱ, ㄴ, ㄷ을 차례로 검증한다.",
    "decisiveStep": "$z_{2n}=(-1)^n+(-1)^n=2(-1)^n$임을 식으로 바로 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4,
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
    "category": "방정식과 부등식 > 근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "차수 낮추기"
    ],
    "content": "이차방정식 $x^2-5x+3=0$의 두 실근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta^2}{\\alpha^2-4\\alpha+3}+\\dfrac{\\alpha^2}{\\beta^2-4\\beta+3}$의 값은? [4점]",
    "choices": [
      "$\\dfrac{70}{3}$",
      "$24$",
      "$\\dfrac{76}{3}$",
      "$\\dfrac{80}{3}$",
      "$30$"
    ],
    "answer": "④",
    "solution": "$\\alpha$, $\\beta$는 $x^2-5x+3=0$의 근이므로 $\\alpha^2-5\\alpha+3=0$, $\\beta^2-5\\beta+3=0$이다.\n따라서 $\\alpha^2-4\\alpha+3=\\alpha$, $\\beta^2-4\\beta+3=\\beta$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=3$이므로 구하는 식의 값은\n$\\dfrac{\\beta^2}{\\alpha}+\\dfrac{\\alpha^2}{\\beta}=\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{5^3-3\\times 3\\times 5}{3}=\\dfrac{125-45}{3}=\\dfrac{80}{3}$이다.",
    "questionPlan": {
      "reason": "근의 대입을 통한 분모 차수 낮추기와 세제곱 대칭식을 결합한 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "방정식 대입과 곱셈 공식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근을 대입해 분모 $\\alpha^2-4\\alpha+3$을 $\\alpha$로 단순화한 뒤 세제곱 합을 구하는 문항이다.",
    "primaryMethod": "$\\alpha^2-5\\alpha+3=0$을 이용해 분모를 각각 $\\alpha, \\beta$로 바꾼 뒤 $\\frac{\\alpha^3+\\beta^3}{\\alpha\\beta}$를 계산한다.",
    "decisiveStep": "$\\alpha^3+\\beta^3=5^3-3\\cdot 3\\cdot 5=80$을 $\\alpha\\beta=3$으로 나눈다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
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
      "교점"
    ],
    "content": "이차함수 $y=x^2-4x+a$의 그래프와 직선 $y=mx+b$가 만나는 두 점의 $x$좌표가 각각 $-1$, $3$이고, 직선 $y=mx+b$가 점 $(0, -2)$를 지날 때, 두 실수 $a$, $m$에 대하여 $a+m$의 값은? [4점]",
    "choices": [
      "$-7$",
      "$-3$",
      "$-1$",
      "$3$",
      "$7$"
    ],
    "answer": "①",
    "solution": "직선 $y=mx+b$가 점 $(0, -2)$를 지나므로 $b=-2$이다.\n이차함수 $y=x^2-4x+a$의 그래프와 직선 $y=mx-2$의 두 교점의 $x$좌표가 $-1$, $3$이므로 이차방정식 $x^2-4x+a=mx-2$, 즉 $x^2-(4+m)x+(a+2)=0$의 두 근이 $-1$, $3$이다.\n근과 계수의 관계에 의하여 두 근의 합은 $4+m=(-1)+3=2$에서 $m=-2$이고, 두 근의 곱은 $a+2=(-1)\\times 3=-3$에서 $a=-5$이다.\n따라서 $a+m=-5+(-2)=-7$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "교점 조건은 모두 발문에 주어지며 미지 계수가 나타나는 그래프는 해설에 배치하였다."
    },
    "solutionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_금당고_1학기_중간_고1_유사3_plans/q13-problem.plan.json"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 교점의 $x$좌표와 $y$절편 조건을 연립방정식의 근과 계수의 관계로 연결하는 문항이다.",
    "primaryMethod": "$b=-2$를 먼저 구한 뒤 $x^2-(4+m)x+(a+2)=0$의 두 근 $-1, 3$에 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$4+m=2$와 $a+2=-3$에서 $m=-2, a=-5$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "solutionImage": "assets/images/19_금당고_1학기_중간_고1_유사3/q13-problem.svg",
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
    "points": 4,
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
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "대칭축",
      "최댓값과 최솟값"
    ],
    "content": "이차함수 $f(x)=2x^2+ax+b$의 그래프가 직선 $x=-1$에 대하여 대칭이다. $-2\\le x\\le 2$에서 함수 $f(x)$의 최댓값과 최솟값의 합이 $24$일 때, $a+b$의 값은? (단, $a$, $b$는 상수) [4점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "이차함수 $f(x)=2x^2+ax+b$의 그래프의 축의 방정식이 $x=-\\dfrac{a}{4}=-1$이므로 $a=4$이다.\n따라서 $f(x)=2x^2+4x+b=2(x+1)^2+b-2$이다.\n$-2\\le x\\le 2$에서 꼭짓점의 $x$좌표 $-1$이 구간에 포함되고 아래로 볼록하므로 최솟값은 $f(-1)=b-2$이고, 축에서 가장 먼 $x=2$에서 최댓값 $f(2)=2(2+1)^2+b-2=b+16$을 갖는다.\n최댓값과 최솟값의 합이 $(b+16)+(b-2)=2b+14=24$이므로 $2b=10$, 즉 $b=5$이다.\n따라서 $a+b=4+5=9$이다.",
    "questionPlan": {
      "reason": "제한된 범위에서 이차함수의 대칭축과 최댓값·최솟값 조건을 이용하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형과 양 끝점 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축에서 $a$를 먼저 구한 뒤 제한된 구간 내 꼭짓점과 먼 끝점에서의 최솟값·최댓값 합으로 $b$를 구하는 문항이다.",
    "primaryMethod": "축 $x=-\\frac{a}{4}=-1$에서 $a=4$를 구하고 $f(-1)+f(2)=24$로 $b$를 결정한다.",
    "decisiveStep": "구간 $[-2, 2]$에서 최솟값 $f(-1)=b-2$와 최댓값 $f(2)=b+16$을 정확히 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 4,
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
      "교점",
      "켤레근"
    ],
    "content": "유리수 $a$, $b$에 대하여 두 이차함수 $y=x^2-ax+b$와 $y=-2x^2+3x+7$의 그래프가 만나는 두 점을 각각 $P$, $Q$라 하자. 점 $P$의 $x$좌표가 $1-\\sqrt{5}$일 때, $a+b$의 값은? [4점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-5$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "두 그래프의 교점의 $x$좌표는 이차방정식 $x^2-ax+b=-2x^2+3x+7$, 즉 $3x^2-(a+3)x+(b-7)=0$의 실근이다.\n$a$, $b$가 유리수이므로 이차방정식의 모든 계수가 유리수이고, 한 근이 $1-\\sqrt{5}$이면 다른 한 근은 $1+\\sqrt{5}$이다.\n근과 계수의 관계에 의하여 두 근의 합은 $\\dfrac{a+3}{3}=(1-\\sqrt{5})+(1+\\sqrt{5})=2$에서 $a+3=6$, 즉 $a=3$이다.\n두 근의 곱은 $\\dfrac{b-7}{3}=(1-\\sqrt{5})(1+\\sqrt{5})=-4$에서 $b-7=-12$, 즉 $b=-5$이다.\n따라서 $a+b=3+(-5)=-2$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "교점 조건은 모두 발문에 주어지며 미지 계수가 나타나는 그래프는 해설에 배치하였다."
    },
    "solutionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_금당고_1학기_중간_고1_유사3_plans/q15-problem.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 교점 방정식에서 유리수 계수 조건을 이용해 무리수 켤레근과 근과 계수의 관계를 적용하는 문항이다.",
    "primaryMethod": "$3x^2-(a+3)x+(b-7)=0$의 유리수 계수 조건으로 다른 근 $1+\\sqrt{5}$를 찾고 합과 곱으로 $a, b$를 구한다.",
    "decisiveStep": "$a+3=6$과 $b-7=-12$에서 $a=3, b=-5$를 얻는다.",
    "crossConceptKeys": [
      "CC_CONJUGATE_ROOT_FUNCTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL_COEFFICIENTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "solutionImage": "assets/images/19_금당고_1학기_중간_고1_유사3/q15-problem.svg",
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
    "points": 4,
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
      "합답형"
    ],
    "content": "복소수 $z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)에 대하여 $(1-i)z+(1+i)\\overline{z}=0$이 성립할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [4점]<br><br>&lt;보기&gt;<br>ㄱ. $a+b=0$<br>ㄴ. $iz=\\overline{z}$<br>ㄷ. $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}=0$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$z=a+bi$, $\\overline{z}=a-bi$를 대입하면\n$(1-i)(a+bi)+(1+i)(a-bi)=(a+b+(b-a)i)+(a+b+(a-b)i)=2(a+b)=0$이므로 $b=-a$이다.\n따라서 $z=a(1-i)$, $\\overline{z}=a(1+i)$이다.\nㄱ. $a+b=a+(-a)=0$이다. (참)\nㄴ. $iz=ia(1-i)=a(1+i)=\\overline{z}$이다. (참)\nㄷ. $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}=\\dfrac{1-i}{1+i}+\\dfrac{1+i}{1-i}=-i+i=0$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "복소수와 켤레복소수의 관계식에서 실수부와 허수부 관계를 도출하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 상등과 분모 실수화만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 등식에서 $b=-a$를 이끌어낸 뒤 $z=a(1-i)$를 대입해 <보기>의 세 명제를 판정하는 문항이다.",
    "primaryMethod": "$(1-i)z+(1+i)\\overline{z}=2(a+b)=0$에서 $b=-a$를 구해 $z=a(1-i)$로 놓는다.",
    "decisiveStep": "$a+b=0$에서 $iz=\\overline{z}$와 $\\frac{z}{\\overline{z}}+\\frac{\\overline{z}}{z}=0$을 모두 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 4.1,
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
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "근과 계수의 관계",
      "함수의 작성"
    ],
    "content": "이차함수 $f(x)$에 대하여 $x$에 대한 방정식 $f(x)-4x+3=0$의 두 근을 $\\alpha$, $\\beta$라 하자. $\\alpha+\\beta=4$, $\\alpha^2+\\beta^2=10$이고 함수 $y=f(x)$의 그래프가 점 $(0, 9)$를 지날 때, $f(4)$의 값은? [4.1점]",
    "choices": [
      "$9$",
      "$15$",
      "$21$",
      "$25$",
      "$29$"
    ],
    "answer": "④",
    "solution": "$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$에서 $10=16-2\\alpha\\beta$이므로 $\\alpha\\beta=3$이다.\n이차함수 $f(x)$의 최고차항의 계수를 $a$ ($a\\ne 0$)라 하면 방정식 $f(x)-4x+3=0$의 두 근이 $\\alpha$, $\\beta$이므로\n$f(x)-4x+3=a(x^2-4x+3)$이다.\n함수 $y=f(x)$의 그래프가 점 $(0, 9)$를 지나므로 $x=0$을 대입하면 $f(0)+3=3a$, 즉 $9+3=3a$에서 $a=4$이다.\n따라서 $f(x)=4(x^2-4x+3)+4x-3$이므로 $f(4)=4(16-16+3)+16-3=12+13=25$이다.",
    "questionPlan": {
      "reason": "근의 제곱합과 방정식 작성, 지나는 점 조건을 결합한 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식 변형과 인수식 작성만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha+\\beta$와 $\\alpha^2+\\beta^2$에서 $\\alpha\\beta$를 먼저 구한 뒤 $f(x)-4x+3=a(x^2-4x+3)$으로 식을 세우는 문항이다.",
    "primaryMethod": "$\\alpha\\beta=3$을 구해 $f(x)-4x+3=a(x^2-4x+3)$으로 놓고 $f(0)=9$로 $a=4$를 결정한다.",
    "decisiveStep": "$f(x)-4x+3$을 하나의 이차식으로 작성해 최고차항 계수 $a=4$를 구한다.",
    "crossConceptKeys": [
      "CC_VIETA_QUAD_FUNC"
    ],
    "conditionKeys": [
      "COND_NONZERO_LEADING"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값",
      "최고차항의 계수"
    ],
    "content": "최고차항의 계수가 음수인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(-3)$의 값은? [4.1점]<br><br>(가) $x$에 대한 방정식 $f(x)=0$의 두 근은 $-1$과 $3$이다.<br>(나) $4\\le x\\le 6$에서 이차함수 $f(x)$의 최댓값은 $-10$이다.",
    "choices": [
      "$-36$",
      "$-24$",
      "$-18$",
      "$-12$",
      "$24$"
    ],
    "answer": "②",
    "solution": "조건 (가)에 의하여 $f(x)=a(x+1)(x-3)$ ($a<0$)으로 놓을 수 있다.\n축의 방정식은 $x=\\dfrac{-1+3}{2}=1$이고, $a<0$이므로 $x\\ge 1$에서 $f(x)$의 값은 감소한다.\n따라서 $4\\le x\\le 6$에서 최댓값은 $x=4$일 때의 값 $f(4)=a(4+1)(4-3)=5a$이다.\n조건 (나)에서 $5a=-10$이므로 $a=-2$이다.\n그러므로 $f(x)=-2(x+1)(x-3)$이고 $f(-3)=-2(-3+1)(-3-3)=-2(-2)(-6)=-24$이다.",
    "questionPlan": {
      "reason": "이차함수의 두 근과 최고차항 부호, 구간 최댓값을 결합한 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수형 식 세우기와 단조성 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근으로 $f(x)=a(x+1)(x-3)$을 세운 뒤 $a<0$일 때 구간 $[4, 6]$의 최댓값 위치를 판정하는 문항이다.",
    "primaryMethod": "축 $x=1$의 오른쪽 구간 $[4, 6]$에서 $a<0$이므로 $x=4$에서 최댓값 $-10$을 가짐을 이용한다.",
    "decisiveStep": "$f(4)=5a=-10$에서 $a=-2$를 구해 $f(-3)=-24$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE_LEADING"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.1,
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
    "category": "다항식 > 나머지정리와 인수정리",
    "tags": [
      "나머지정리",
      "중근",
      "다항식의 작성"
    ],
    "content": "이차식 $f(x)$와 일차식 $g(x)$가 다음 조건을 만족시킨다.<br><br>(가) 방정식 $f(x)-g(x)=0$이 중근 $-1$을 갖는다.<br>(나) 두 다항식 $f(x)$, $g(x)$를 $x-1$로 나누었을 때의 나머지는 각각 $7$, $-5$이다.<br>(다) $g(0)=1$이다.<br><br>다항식 $f(x)$를 $x+2$로 나누었을 때의 나머지는? [4.1점]",
    "choices": [
      "$3$",
      "$7$",
      "$10$",
      "$13$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $f(x)-g(x)$는 최고차항의 계수가 $0$이 아닌 이차식이고 $-1$을 중근으로 가지므로 $f(x)-g(x)=a(x+1)^2$ ($a\\ne 0$)이라 놓을 수 있다.\n조건 (나)에 의하여 $f(1)=7$, $g(1)=-5$이므로 $f(1)-g(1)=7-(-5)=12$이다.\n따라서 $a(1+1)^2=4a=12$에서 $a=3$이므로 $f(x)-g(x)=3(x+1)^2$이다.\n한편 일차식 $g(x)=mx+n$이라 하면 조건 (나), (다)에서 $g(0)=n=1$, $g(1)=m+1=-5$이므로 $m=-6$, 즉 $g(x)=-6x+1$이다.\n따라서 $f(x)$를 $x+2$로 나눈 나머지는 $f(-2)=3(-2+1)^2+g(-2)=3+13=16$이다.",
    "questionPlan": {
      "reason": "중근 조건과 나머지정리를 결합해 두 다항식을 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 작성과 일차식 결정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건으로 $f(x)-g(x)=a(x+1)^2$을 세우고, $g(x)$를 별도 결정해 $f(-2)$를 구하는 문항이다.",
    "primaryMethod": "$f(1)-g(1)=12$로 $a=3$을 구하고, $g(0)=1, g(1)=-5$로 $g(x)=-6x+1$을 구해 $f(-2)$를 계산한다.",
    "decisiveStep": "$f(x)-g(x)=3(x+1)^2$과 $g(-2)=13$을 합해 $f(-2)=16$을 얻는다.",
    "crossConceptKeys": [
      "CC_REMAINDER_DOUBLE_ROOT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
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
    "category": "방정식과 부등식 > 연립일차부등식",
    "tags": [
      "연립일차부등식",
      "부등식의 활용"
    ],
    "content": "어느 친환경 인쇄소에서 계약한 홍보 책자 전체를 인쇄하기 위해 하루에 $12$권씩 인쇄하면 $25$일째에 모두 끝나고, 하루에 $15$권씩 인쇄하면 $20$일째에 모두 끝난다. 하루에 $20$권씩 인쇄하면 며칠째에 모두 끝나는지 구하면? [4.4점]",
    "choices": [
      "$15$일째",
      "$16$일째",
      "$17$일째",
      "$18$일째",
      "$19$일째"
    ],
    "answer": "①",
    "solution": "계약한 홍보 책자의 전체 권수를 $N$이라 하자.\n하루에 $12$권씩 인쇄하여 $25$일째에 모두 끝나므로 $12\\times 24 < N \\le 12\\times 25$, 즉 $288 < N \\le 300$이다.\n하루에 $15$권씩 인쇄하여 $20$일째에 모두 끝나므로 $15\\times 19 < N \\le 15\\times 20$, 즉 $285 < N \\le 300$이다.\n두 부등식의 공통 범위는 $288 < N \\le 300$이다.\n하루에 $20$권씩 인쇄할 때 $20\\times 14=280 < N \\le 300=20\\times 15$이므로 모두 끝나는 날은 $15$일째이다.",
    "questionPlan": {
      "reason": "작업 완료 일수 조건을 연립일차부등식 범위로 환원해 푸는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 범위 교집합과 나눗셈 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$d$일째에 끝난다는 조건을 $(d-1)$일 초과 $d$일 이하의 부등식으로 세워 공통 범위를 구하는 문항이다.",
    "primaryMethod": "$288 < N \\le 300$을 구한 뒤 $20\\times 14 < N \\le 20\\times 15$임을 확인한다.",
    "decisiveStep": "공통 범위 $(288, 300]$이 $(280, 300]$에 포함되므로 유일한 일수 $15$일째를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "직선",
      "최솟값"
    ],
    "content": "[서술형 1] 최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $14a$의 값을 구하시오. [10점]<br><br>(가) 직선 $y=-2ax-9$와 함수 $y=f(x)$의 그래프가 만나는 두 점의 $x$좌표는 $-1$과 $3$이다.<br>(나) $-1\\le x\\le 3$에서 함수 $f(x)$의 최솟값은 $-19$이다.",
    "choices": [],
    "answer": "$20$",
    "solution": "조건 (가)에 의하여 방정식 $f(x)-(-2ax-9)=0$의 두 근이 $-1$, $3$이고 $f(x)$의 최고차항의 계수가 $a$이므로\n$f(x)+2ax+9=a(x+1)(x-3)=ax^2-2ax-3a$이다.\n따라서 $f(x)=ax^2-4ax-3a-9=a(x-2)^2-7a-9$이다.\n$a>0$이고 꼭짓점의 $x$좌표 $2$가 구간 $-1\\le x\\le 3$에 포함되므로 이 구간에서 $f(x)$의 최솟값은 $f(2)=-7a-9$이다.\n조건 (나)에서 $-7a-9=-19$이므로 $7a=10$, 즉 $a=\\dfrac{10}{7}$이다.\n따라서 $14a=14\\times\\dfrac{10}{7}=20$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 교점 조건으로 식을 세우고 제한된 구간의 최솟값으로 계수를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형과 일차방정식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 조건으로 $f(x)$를 $a$로 나타낸 뒤 꼭짓점이 구간에 속함을 확인해 최솟값으로 $a$를 구하는 서술형 문항이다.",
    "primaryMethod": "$f(x)+2ax+9=a(x+1)(x-3)$을 정리해 $f(x)=a(x-2)^2-7a-9$의 최솟값이 $-19$임을 이용한다.",
    "decisiveStep": "꼭짓점 $x=2\\in[-1, 3]$에서 최솟값 $-7a-9=-19$를 세워 $a=\\frac{10}{7}$을 구한다.",
    "crossConceptKeys": [
      "CC_FUNC_LINE_EXTREMA"
    ],
    "conditionKeys": [
      "COND_POSITIVE_LEADING"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "방정식과 부등식 > 복소수와 이차방정식",
    "tags": [
      "복소수",
      "켤레복소수",
      "근과 계수의 관계"
    ],
    "content": "[서술형 2] 실수가 아닌 복소수 $z$에 대하여 $z+\\dfrac{5}{z}=\\dfrac{1}{2}$일 때, $z^3+(\\overline{z})^3=-\\dfrac{q}{p}$이다. $p+q$의 값을 구하시오. (단, $p$, $q$는 서로소인 자연수이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [10점]",
    "choices": [],
    "answer": "$67$",
    "solution": "주어진 식 $z+\\dfrac{5}{z}=\\dfrac{1}{2}$의 양변에 $2z$를 곱하여 정리하면 $2z^2-z+10=0$이다.\n따라서 $z$는 실계수 이차방정식 $2x^2-x+10=0$의 근이고, $z$가 실수가 아니므로 이 방정식의 다른 한 근은 켤레복소수 $\\overline{z}$이다.\n근과 계수의 관계에 의하여 $z+\\overline{z}=\\dfrac{1}{2}$, $z\\overline{z}=5$이다.\n그러므로 $z^3+(\\overline{z})^3=(z+\\overline{z})^3-3z\\overline{z}(z+\\overline{z})=\\left(\\dfrac{1}{2}\\right)^3-3\\times 5\\times\\dfrac{1}{2}=\\dfrac{1}{8}-\\dfrac{15}{2}=-\\dfrac{59}{8}$이다.\n따라서 $p=8$, $q=59$이므로 $p+q=8+59=67$이다.",
    "questionPlan": {
      "reason": "복소수 분수식을 실계수 이차방정식으로 변형하고 켤레근 성질을 적용하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실계수 이차방정식의 켤레근과 세제곱 대칭식 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 등식을 실계수 이차방정식으로 바꾼 뒤 실수가 아닌 근의 켤레근 성질과 근과 계수의 관계를 결합하는 고난도 서술형 문항이다.",
    "primaryMethod": "$2z^2-z+10=0$에서 $z$와 $\\overline{z}$가 두 근임을 이용해 $z+\\overline{z}=\\frac{1}{2}, z\\overline{z}=5$를 얻는다.",
    "decisiveStep": "실계수 이차방정식의 허근 $z$에 대해 $\\overline{z}$가 다른 한 근임을 판정해 대칭식을 계산한다.",
    "crossConceptKeys": [
      "CC_CONJUGATE_ROOT_CUBIC"
    ],
    "conditionKeys": [
      "COND_NONREAL_COMPLEX"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  }
];
