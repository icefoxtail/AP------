window.examTitle = "25_강남여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2025 강남여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "25_강남여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/25_강남여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    5,
    4,
    2,
    3,
    5,
    3,
    1,
    5,
    2,
    3,
    4,
    1,
    3,
    1,
    4,
    1,
    2,
    4,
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "계수의 합"
    ],
    "content": "두 다항식 $A=2x^2-x+3$, $B=-x^2+5x-3$에 대하여 등식 $2(A-B)+3(B-X)=6x-9$를 만족시키는 다항식 $X$에서 $x^2$의 계수와 상수항의 합은? [3.0점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "주어진 등식을 정리하면\n$$2A+B-3X=6x-9 \\implies 3X=2A+B-(6x-9)$$\n$2A+B=2(2x^2-x+3)+(-x^2+5x-3)=3x^2+3x+3$이므로\n$$3X=(3x^2+3x+3)-(6x-9)=3x^2-3x+12$$\n양변을 $3$으로 나누면 $X=x^2-x+4$이다.\n따라서 $x^2$의 계수는 $1$, 상수항은 $4$이므로 구하는 합은 $1+4=5$이다.",
    "questionPlan": {
      "reason": "두 다항식 A, B에 대한 일차방정식 형태에서 다항식 X를 구하는 기본 연산 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$3X=2A+B-(6x-9)$로 정리해 $X=x^2-x+4$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $2A+B$ 계산 대신 일차등식 $2(A-B)+3(B-X)=6x-9$에서 $X$를 역산하게 했다.",
    "primaryMethod": "$2(A-B)+3(B-X)=2A+B-3X$로 정리해 $3X=3x^2-3x+12$를 구한다.",
    "decisiveStep": "$X=x^2-x+4$에서 $x^2$의 계수 $1$과 상수항 $4$를 더해 $5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-135",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "미정계수"
    ],
    "content": "다항식 $P(x)=x^3+ax^2-4x+3$을 $x+1$로 나누었을 때의 나머지가 $8$이고, $x-2$로 나누었을 때의 나머지를 $R$이라 할 때, $a+R$의 값은? (단, $a$는 상수) [3.2점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $P(-1)=8$이므로\n$$P(-1)=-1+a+4+3=a+6=8 \\implies a=2$$\n따라서 $P(x)=x^3+2x^2-4x+3$이고,\n$$R=P(2)=8+8-8+3=11$$\n그러므로 $a+R=2+11=13$이다.",
    "questionPlan": {
      "reason": "나머지정리로 미정계수 a를 구한 뒤 다른 일차식으로 나눈 나머지 R을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P(-1)=8$에서 $a=2$를 구하고 $R=P(2)=11$을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식에서 $P(-1)=8$로 $a=2$를 결정한 뒤 $R=P(2)=11$을 더해 $13$을 구하게 했다.",
    "primaryMethod": "나머지정리 $P(-1)=8$을 이용해 상수 $a=2$를 구한다.",
    "decisiveStep": "$P(2)=11$을 계산해 $a+R=13$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수가 서로 같을 조건",
    "tags": [
      "켤레복소수",
      "복소수의 상등"
    ],
    "content": "두 복소수 $z_1=(2a-1)+3i$, $z_2=5+(b+2)i$에 대하여 $z_1=\\overline{z_2}$가 성립할 때, 실수 $a, b$에 대하여 $a-b$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{z_2}$는 $z_2$의 켤레복소수이다.) [3.2점]",
    "choices": [
      "$-2$",
      "$2$",
      "$4$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$\\overline{z_2}=5-(b+2)i$이고, $a, b$가 실수이므로 $z_1=\\overline{z_2}$에서 실수부분과 허수부분이 각각 같아야 한다.\n$$2a-1=5 \\implies a=3$$\n$$3=-(b+2) \\implies b+2=-3 \\implies b=-5$$\n따라서 $a-b=3-(-5)=8$이다.",
    "questionPlan": {
      "reason": "켤레복소수와 복소수의 상등 조건으로 두 실수 a, b를 구하는 기본 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\overline{z_2}=5-(b+2)i$의 실수부분과 허수부분을 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 실수·허수부분 읽기 대신 켤레복소수 상등 $z_1=\\overline{z_2}$로 $a-b=8$을 구하게 했다.",
    "primaryMethod": "$\\overline{z_2}=5-(b+2)i$로 고쳐 실수부분과 허수부분을 비교한다.",
    "decisiveStep": "$a=3, b=-5$에서 $a-b=8$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-157",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "두 근의 차"
    ],
    "content": "이차방정식 $x^2-(2k-1)x+k^2-3=0$의 두 근의 차가 $3$일 때, 실수 $k$의 값은? [3.3점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-(2k-1)x+k^2-3=0$의 두 근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=2k-1, \\quad \\alpha\\beta=k^2-3$$\n두 근의 차가 $3$이므로 $(\\alpha-\\beta)^2=9$이다. 따라서\n$$(\\alpha+\\beta)^2-4\\alpha\\beta=(2k-1)^2-4(k^2-3)=4k^2-4k+1-4k^2+12=-4k+13=9$$\n그러므로 $4k=4$에서 $k=1$이다.",
    "questionPlan": {
      "reason": "이차방정식의 두 근의 차 조건을 (alpha+beta)^2-4alpha*beta=9로 푸는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계로 $(-4k+13)=9$를 세워 $k=1$을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계에서 $k^2$ 항이 소거되는 두 근의 차 식을 세워 $k=1$을 구하게 했다.",
    "primaryMethod": "$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=9$를 이용한다.",
    "decisiveStep": "$(2k-1)^2-4(k^2-3)=-4k+13=9$에서 $k=1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 활용",
    "tags": [
      "합차 공식",
      "수의 계산"
    ],
    "content": "등식 $3(4+1)(4^2+1)(4^4+1)=2^n-1$을 만족시키는 자연수 $n$의 값은? [3.4점]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$3=4-1$이므로 주어진 식의 좌변에 합차 공식을 차례로 적용하면\n$$(4-1)(4+1)(4^2+1)(4^4+1)=(4^2-1)(4^2+1)(4^4+1)=(4^4-1)(4^4+1)=4^8-1$$\n$4=2^2$이므로 $4^8-1=(2^2)^8-1=2^{16}-1$이다.\n따라서 $2^n-1=2^{16}-1$에서 $n=16$이다.",
    "questionPlan": {
      "reason": "3=4-1을 이용해 합차 공식을 연쇄 적용하고 2의 거듭제곱 지수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$3(4+1)(4^2+1)(4^4+1)=4^8-1=2^{16}-1$로 변형하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자 전개 대신 $3=4-1$을 숨겨 두고 합차 공식 연쇄 적용 후 밑을 $2$로 통일해 $n=16$을 구하게 했다.",
    "primaryMethod": "$3=4-1$로 고쳐 합차 공식을 연속 적용하여 $4^8-1$을 얻는다.",
    "decisiveStep": "$4^8=(2^2)^8=2^{16}$으로 고쳐 $n=16$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 성질",
    "tags": [
      "복소수의 성질",
      "음수의 제곱근"
    ],
    "content": "다음 중 복소수에 대한 설명으로 옳지 않은 것은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "모든 실수는 복소수이다.",
      "$z=3-2i$의 켤레복소수는 $\\overline{z}=3+2i$이다.",
      "복소수 $z$에 대하여 $z+\\overline{z}$는 항상 실수이다.",
      "$\\sqrt{-2}\\sqrt{-8}=-4$이다.",
      "두 복소수 $z_1, z_2$에 대하여 $z_1^2+z_2^2=0$이면 $z_1=0$이고 $z_2=0$이다."
    ],
    "answer": "⑤",
    "solution": "① 임의의 실수 $a$는 $a+0i$ 꼴로 나타낼 수 있으므로 복소수이다. (참)\n② $z=3-2i$의 허수부분의 부호를 바꾸면 $\\overline{z}=3+2i$이다. (참)\n③ $z=a+bi$ ($a, b$는 실수)라 하면 $z+\\overline{z}=2a$이므로 항상 실수이다. (참)\n④ $\\sqrt{-2}\\sqrt{-8}=(\\sqrt{2}i)(\\sqrt{8}i)=\\sqrt{16}i^2=-4$이다. (참)\n⑤ 반례로 $z_1=1$, $z_2=i$라 하면 $z_1^2+z_2^2=1^2+i^2=1-1=0$이지만 $z_1\\neq 0$, $z_2\\neq 0$이다. (거짓)\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "reason": "복소수 체계, 켤레복소수 합, 음수 제곱근 곱, 제곱합 0 조건의 참거짓을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$z_1=1, z_2=i$ 반례로 ⑤가 거짓임을 보이고 ①~④가 참임을 확인하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수에서의 성질 $a^2+b^2=0 \\implies a=b=0$이 복소수에서는 성립하지 않음을 판별하게 했다.",
    "primaryMethod": "복소수 성질 ①~④의 참 거짓을 확인한다.",
    "decisiveStep": "$z_1=1, z_2=i$일 때 $z_1^2+z_2^2=0$인 반례로 ⑤가 거짓임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-157",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "대칭식 변형"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{\\beta}{\\alpha+1}+\\dfrac{\\alpha}{\\beta+1}$의 값은? [3.6점]",
    "choices": [
      "$\\dfrac{12}{7}$",
      "$2$",
      "$\\dfrac{16}{7}$",
      "$\\dfrac{18}{7}$",
      "$\\dfrac{20}{7}$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n구하는 식을 통분하여 정리하면\n$$\\dfrac{\\beta}{\\alpha+1}+\\dfrac{\\alpha}{\\beta+1}=\\dfrac{\\beta(\\beta+1)+\\alpha(\\alpha+1)}{(\\alpha+1)(\\beta+1)}=\\dfrac{(\\alpha^2+\\beta^2)+(\\alpha+\\beta)}{\\alpha\\beta+(\\alpha+\\beta)+1}$$\n여기서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4^2-2\\cdot 2=12$이므로\n$$\\dfrac{12+4}{2+4+1}=\\dfrac{16}{7}$$",
    "questionPlan": {
      "reason": "두 근의 합과 곱을 이용해 분수 대칭식의 값을 통분 후 대입해 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분한 분수식의 분자 분모를 $\\alpha+\\beta=4, \\alpha\\beta=2$로 표현해 $\\frac{16}{7}$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $\\alpha^2\\pm\\alpha\\beta+\\beta^2$ 대신 분수 대칭식 $\\frac{\\beta}{\\alpha+1}+\\frac{\\alpha}{\\beta+1}$을 통분해 구하게 했다.",
    "primaryMethod": "$\u0007lpha+\\beta=4, \\alpha\\beta=2$와 $\\alpha^2+\\beta^2=12$를 구한다.",
    "decisiveStep": "주어진 식을 통분해 $\\frac{12+4}{2+4+1}=\\frac{16}{7}$을 계산한다.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "이차함수의 최솟값",
      "미정계수 범위"
    ],
    "content": "이차함수 $y=x^2-2ax+a^2-3a+5$의 최솟값을 $m$이라 할 때, $m\\ge -1$이 되도록 하는 실수 $a$의 최댓값은? [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "주어진 이차함수를 표준형으로 변형하면\n$$y=(x-a)^2-3a+5$$\n이므로 $x=a$일 때 최솟값 $m=-3a+5$를 갖는다.\n조건 $m\\ge -1$에서\n$$-3a+5\\ge -1 \\implies 3a\\le 6 \\implies a\\le 2$$\n따라서 실수 $a$의 최댓값은 $2$이다.",
    "questionPlan": {
      "reason": "이차함수의 최솟값 m을 a의 식으로 나타낸 뒤 부등식 m>=-1을 푸는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y=(x-a)^2-3a+5$에서 $m=-3a+5\\ge -1$을 풀어 $a\\le 2$를 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 최솟값 계산에서 나아가 최솟값 $m=-3a+5$가 $-1$ 이상일 $a$의 최댓값 $2$를 구하게 했다.",
    "primaryMethod": "완전제곱식으로 $y=(x-a)^2-3a+5$를 만들어 최솟값 $m=-3a+5$를 구한다.",
    "decisiveStep": "$-3a+5\\ge -1$에서 $a\\le 2$를 얻어 최댓값 $2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-171",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱",
    "tags": [
      "복소수의 거듭제곱",
      "고차식의 값"
    ],
    "content": "복소수 $z=\\dfrac{1+\\sqrt{3}i}{2}$에 대하여 $z^6+z^3+2z^2-2z+4$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$2z=1+\\sqrt{3}i$에서 $2z-1=\\sqrt{3}i$이므로 양변을 제곱하면\n$$4z^2-4z+1=-3 \\implies 4z^2-4z+4=0 \\implies z^2-z+1=0$$\n양변에 $z+1$을 곱하면 $z^3+1=0$이므로 $z^3=-1$, $z^6=(z^3)^2=1$이다.\n또한 $z^2-z=-1$이므로 $2z^2-2z=-2$이다.\n따라서 구하는 식의 값은\n$$z^6+z^3+2z^2-2z+4=1+(-1)+(-2)+4=2$$",
    "questionPlan": {
      "reason": "허수 z=(1+sqrt(3)i)/2로부터 이차관계식과 z^3=-1을 유도해 고차식의 값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$2z-1=\\sqrt{3}i$를 제곱해 $z^2-z+1=0, z^3=-1$을 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1\\pm i}{1\\mp i}$ 대신 $z=\\frac{1+\\sqrt{3}i}{2}$에서 $z^2-z+1=0$과 $z^3=-1$을 유도해 식의 값 $2$를 구하게 했다.",
    "primaryMethod": "$2z-1=\\sqrt{3}i$를 제곱해 $z^2-z+1=0$과 $z^3=-1$을 얻는다.",
    "decisiveStep": "$z^6=1, z^3=-1, 2z^2-2z=-2$를 대입해 $2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "두 일차식의 곱",
      "이차식의 인수분해"
    ],
    "content": "$x, y$에 대한 이차식 $2x^2+xy-y^2+5x+ay+2$가 $x, y$에 대한 두 일차식의 곱으로 인수분해될 때, 모든 상수 $a$의 값의 곱은? [3.9점]",
    "choices": [
      "$-4$",
      "$-\\dfrac{7}{2}$",
      "$-3$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "②",
    "solution": "$2x^2+xy-y^2=(2x-y)(x+y)$이므로 주어진 식이 두 일차식의 곱으로 인수분해되려면 상수 $p, q$에 대하여\n$$(2x-y+p)(x+y+q)=2x^2+xy-y^2+(p+2q)x+(p-q)y+pq$$\n꼴이어야 한다. 계수를 비교하면 $p+2q=5$, $pq=2$, $a=p-q$이다.\n$p=5-2q$를 $pq=2$에 대입하면\n$$(5-2q)q=2 \\implies 2q^2-5q+2=0 \\implies (2q-1)(q-2)=0$$\n(i) $q=\\dfrac{1}{2}$일 때: $p=4$이므로 $a=4-\\dfrac{1}{2}=\\dfrac{7}{2}$\n(ii) $q=2$일 때: $p=1$이므로 $a=1-2=-1$\n따라서 모든 상수 $a$의 값의 곱은 $\\dfrac{7}{2}\\cdot(-1)=-\\dfrac{7}{2}$이다.",
    "questionPlan": {
      "reason": "이변수 이차식이 두 일차식의 곱으로 인수분해될 조건으로 상수 a의 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(2x-y+p)(x+y+q)$ 전개 후 $p+2q=5, pq=2$를 풀어 $a=\\frac{7}{2}, -1$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차 계수를 $2x^2+xy-y^2$으로 바꾸고 유리수 $a$까지 포함해 모든 $a$의 곱 $-\\frac{7}{2}$을 구하게 했다.",
    "primaryMethod": "$(2x-y+p)(x+y+q)$의 계수 비교로 $p+2q=5, pq=2$를 세운다.",
    "decisiveStep": "$(p, q)=(4, \\frac{1}{2}), (1, 2)$에서 $a=\\frac{7}{2}, -1$을 구하고 곱 $-\\frac{7}{2}$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-150",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "판별식",
    "tags": [
      "판별식",
      "근의 판별"
    ],
    "content": "두 실수 $a, b$에 대하여 이차방정식 $x^2-2ax+b=0$은 서로 다른 두 허근을 갖고, 이차방정식 $x^2-2bx+a=0$은 중근을 가질 때, 이차방정식 $x^2+2(a+1)x+b^2+1=0$의 근을 판별하면? [4.0점]",
    "choices": [
      "중근을 갖는다.",
      "서로 다른 두 허근을 갖는다.",
      "서로 다른 두 실근을 갖는다.",
      "한 실근과 한 허근을 갖는다.",
      "$a, b$의 값에 따라 실근 또는 허근을 갖는다."
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-2ax+b=0$이 서로 다른 두 허근을 가지므로 판별식 $D_1$에 대하여\n$$\\dfrac{D_1}{4}=a^2-b<0 \\implies b>a^2\\ge 0$$\n이차방정식 $x^2-2bx+a=0$이 중근을 가지므로 판별식 $D_2$에 대하여\n$$\\dfrac{D_2}{4}=b^2-a=0 \\implies a=b^2$$\n$b>0$이므로 $a=b^2>0$이다.\n이제 이차방정식 $x^2+2(a+1)x+b^2+1=0$의 판별식 $D_3$을 구하면\n$$\\dfrac{D_3}{4}=(a+1)^2-(b^2+1)=a^2+2a+1-b^2-1=a^2+2a-b^2$$\n여기에 $b^2=a$를 대입하면\n$$\\dfrac{D_3}{4}=a^2+2a-a=a^2+a=a(a+1)>0 \\quad (\\because a>0)$$\n따라서 주어진 이차방정식은 서로 다른 두 실근을 갖는다.",
    "questionPlan": {
      "reason": "두 이차방정식의 판별식 조건으로부터 a=b^2>0을 이끌어 세 번째 이차방정식의 근을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a^2-b<0, b^2-a=0$에서 $a=b^2>0$을 얻고 $D_3/4=a^2+a>0$임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 번째 조건을 중근 $b^2-a=0$으로 바꾸어 $b^2=a>0$을 대입해 $D_3/4=a^2+a>0$을 판별하게 했다.",
    "primaryMethod": "$a^2-b<0$에서 $b>0$, $b^2-a=0$에서 $a=b^2>0$임을 구한다.",
    "decisiveStep": "$D_3/4=(a+1)^2-(b^2+1)=a^2+a>0$이므로 서로 다른 두 실근임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계와 최솟값",
    "tags": [
      "근과 계수의 관계",
      "이차함수의 최솟값"
    ],
    "content": "실수 $k$에 대하여 이차방정식 $x^2-2(k-1)x+k^2-2k-3=0$의 두 실근을 $\\alpha, \\beta$라 할 때, $\\alpha^2+\\beta^2$의 최솟값은? [4.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "주어진 이차방정식의 판별식 $D$에 대하여\n$$\\dfrac{D}{4}=(k-1)^2-(k^2-2k-3)=4>0$$\n이므로 모든 실수 $k$에 대하여 항상 서로 다른 두 실근을 갖는다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2(k-1)$, $\\alpha\\beta=k^2-2k-3$이므로\n$$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4(k-1)^2-2(k^2-2k-3)$$\n$$=4k^2-8k+4-2k^2+4k+6=2k^2-4k+10=2(k-1)^2+8$$\n따라서 $k=1$일 때 $\\alpha^2+\\beta^2$의 최솟값은 $8$이다.",
    "questionPlan": {
      "reason": "모든 실수 k에 대해 판별식이 양수임을 확인하고 두 실근 제곱합의 최솟값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$D/4=4>0$ 확인 후 $\\alpha^2+\\beta^2=2(k-1)^2+8$에서 최솟값 $8$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 조건 $D/4=4>0$이 항상 성립하도록 설계해 $2(k-1)^2+8$의 최솟값 $8$을 구하게 했다.",
    "primaryMethod": "$D/4=4>0$으로 실근 존재를 확인하고 $\\alpha^2+\\beta^2=2k^2-4k+10$을 구한다.",
    "decisiveStep": "$2(k-1)^2+8$의 최솟값 $8$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_MAX_MIN"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "두 수를 근으로 하는 이차방정식",
    "tags": [
      "근과 계수의 관계",
      "이차방정식의 작성"
    ],
    "content": "이차방정식 $x^2+3x+5=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha^2+\\beta^2$과 $\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}$을 두 근으로 하고 $x^2$의 계수가 $5$인 이차방정식이 $5x^2+ax+b=0$이다. 상수 $a, b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=-3$, $\\alpha\\beta=5$이다.\n새로운 두 근은\n$$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(-3)^2-2\\cdot 5=-1$$\n$$\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}=\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=-\\dfrac{3}{5}$$\n두 근의 합은 $-1+\\left(-\\dfrac{3}{5}\\right)=-\\dfrac{8}{5}$, 두 근의 곱은 $(-1)\\cdot\\left(-\\dfrac{3}{5}\\right)=\\dfrac{3}{5}$이므로 $x^2$의 계수가 $5$인 이차방정식은\n$$5\\left(x^2+\\dfrac{8}{5}x+\\dfrac{3}{5}\\right)=5x^2+8x+3=0$$\n따라서 $a=8, b=3$이므로 $a+b=8+3=11$이다.",
    "questionPlan": {
      "reason": "변형된 두 근 alpha^2+beta^2과 1/alpha+1/beta를 근으로 갖는 이차방정식을 작성하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 근 $-1, -\\frac{3}{5}$의 합과 곱으로 $5x^2+8x+3=0$을 세우는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 두 근을 $\\alpha^2+\\beta^2$과 $\\frac{1}{\\alpha}+\\frac{1}{\\beta}$로 바꾸어 이차방정식 $5x^2+8x+3=0$을 작성하게 했다.",
    "primaryMethod": "$\\alpha+\\beta=-3, \\alpha\\beta=5$로 두 근 $-1, -\\frac{3}{5}$을 구한다.",
    "decisiveStep": "합 $-\\frac{8}{5}$과 곱 $\\frac{3}{5}$으로 $5x^2+8x+3=0$을 세워 $a+b=11$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 위치 관계",
    "tags": [
      "이차함수와 직선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-3x+2k$의 그래프가 직선 $y=x+k+3$과 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 개수는? [4.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=x^2-3x+2k$의 그래프와 직선 $y=x+k+3$이 서로 다른 두 점에서 만나려면 방정식\n$$x^2-3x+2k=x+k+3 \\implies x^2-4x+k-3=0$$\n이 서로 다른 두 실근을 가져야 한다. 따라서 판별식 $D>0$이므로\n$$\\dfrac{D}{4}=(-2)^2-(k-3)=7-k>0 \\implies k<7$$\n이를 만족시키는 자연수 $k$는 $1, 2, 3, 4, 5, 6$의 $6$개이다.",
    "questionPlan": {
      "reason": "이차함수와 직선이 서로 다른 두 점에서 만날 조건으로 자연수 k의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립방정식 $x^2-4x+k-3=0$의 판별식 $D/4=7-k>0$에서 $k<7$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 정수 최댓값/최솟값 대신 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 개수 $6$을 구하게 했다.",
    "primaryMethod": "$x^2-4x+k-3=0$의 판별식 $D/4=7-k>0$을 세운다.",
    "decisiveStep": "$k<7$인 자연수 $1, 2, 3, 4, 5, 6$의 개수 $6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-167",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나눗셈 항등식과 나머지정리",
    "tags": [
      "나눗셈 항등식",
      "나머지정리"
    ],
    "content": "다항식 $f(x)$를 $x+1$로 나누었을 때의 몫은 $Q_1(x)$, 나머지는 $-2$이고, $2x-10$으로 나누었을 때의 몫은 $Q_2(x)$, 나머지는 $10$이다. $Q_1(x)+2Q_2(x)$를 $x-2$로 나누었을 때의 나머지는? [4.5점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "나눗셈의 관계식에 의하여\n$$f(x)=(x+1)Q_1(x)-2, \\quad f(x)=(2x-10)Q_2(x)+10$$\n양변에 각각 $x=2$를 대입하면\n$$f(2)=3Q_1(2)-2, \\quad f(2)=-6Q_2(2)+10$$\n따라서 $3Q_1(2)-2=-6Q_2(2)+10$이므로\n$$3Q_1(2)+6Q_2(2)=12 \\implies Q_1(2)+2Q_2(2)=4$$\n그러므로 $Q_1(x)+2Q_2(x)$를 $x-2$로 나누었을 때의 나머지는 $Q_1(2)+2Q_2(2)=4$이다.",
    "questionPlan": {
      "reason": "나눗셈 항등식 두 개에 같은 수를 대입해 f(2)를 소거하고 몫의 일차결합 나머지를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(2)=3Q_1(2)-2=-6Q_2(2)+10$을 등치시켜 $Q_1(2)+2Q_2(2)=4$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누는 식 하나를 $2x-10$으로 바꾸어 $Q_1(2)+2Q_2(2)=4$가 소거로 도출되도록 했다.",
    "primaryMethod": "$f(x)=(x+1)Q_1(x)-2=(2x-10)Q_2(x)+10$에 $x=2$를 대입한다.",
    "decisiveStep": "$3Q_1(2)-2=-6Q_2(2)+10$에서 $Q_1(2)+2Q_2(2)=4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산과 도형",
    "tags": [
      "입체도형의 부피",
      "다항식의 전개"
    ],
    "content": "그림과 같이 한 모서리의 길이가 $x+y$인 정육면체 모양의 블록에서 각 마주 보는 면의 중앙을 수직으로 관통하여 가로, 세로, 높이가 각각 $x, x, x+y$인 정사각기둥 모양의 구멍 $3$개를 뚫어 만든 입체도형이 있다. 각 구멍의 단면인 정사각형의 변은 정육면체의 모서리와 평행하다. 이 입체도형의 부피를 $x, y$로 나타낸 것은? (단, $x>0, y>0$) [4.6점]",
    "choices": [
      "$x^3+3x^2y$",
      "$3x^2y+y^3$",
      "$2xy^2+y^3$",
      "$3xy^2+y^3$",
      "$x^3+3xy^2+y^3$"
    ],
    "answer": "④",
    "solution": "한 모서리의 길이가 $x+y$인 정육면체의 부피는 $(x+y)^3$이다.\n각 구멍은 밑면이 한 변의 길이가 $x$인 정사각형이고 높이가 $x+y$인 정사각기둥이므로 부피는 $x^2(x+y)$이다.\n$3$개의 구멍은 정육면체의 중앙에서 한 모서리의 길이가 $x$인 정육면체 부분에서 모두 겹치므로, 뚫어낸 구멍 전체의 부피는\n$$3x^2(x+y)-2x^3=3x^3+3x^2y-2x^3=x^3+3x^2y$$\n따라서 구하는 입체도형의 부피는\n$$(x+y)^3-(x^3+3x^2y)=(x^3+3x^2y+3xy^2+y^3)-(x^3+3x^2y)=3xy^2+y^3$$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_강남여고_1학기_중간_고1_유사3_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "전체 정육면체 부피 $(x+y)^3$에서 3개의 교차 정사각기둥 구멍 부피 $x^3+3x^2y$를 빼는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 정사각기둥 교차 입체를 정육면체에서 $3$개의 수직 구멍을 뚫고 남은 부피 $3xy^2+y^3$으로 발전시켰다.",
    "primaryMethod": "전체 부피 $(x+y)^3$과 중복 제외 구멍 부피 $3x^2(x+y)-2x^3=x^3+3x^2y$를 구한다.",
    "decisiveStep": "$(x+y)^3-(x^3+3x^2y)=3xy^2+y^3$을 전개해 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_강남여고_1학기_중간_고1_유사3/q16-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "직육면체와 곱셈 공식",
    "tags": [
      "직육면체",
      "대각선의 길이"
    ],
    "content": "직육면체의 세 모서리의 길이를 각각 $a, b, c$라 할 때, 한 꼭짓점을 공유하는 세 면의 넓이가 각각 $8, 12, 24$이다. 이 직육면체의 대각선의 길이는? [4.7점]",
    "choices": [
      "$2\\sqrt{14}$",
      "$2\\sqrt{15}$",
      "$8$",
      "$2\\sqrt{17}$",
      "$6\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "$ab=8, bc=12, ca=24$라 하면 세 식을 변끼리 곱하여\n$$(abc)^2=8\\cdot 12\\cdot 24=2304=48^2$$\n$a>0, b>0, c>0$이므로 $abc=48$이다.\n따라서 $c=\\dfrac{48}{8}=6$, $a=\\dfrac{48}{12}=4$, $b=\\dfrac{48}{24}=2$이다.\n그러므로 직육면체의 대각선의 길이는\n$$\\sqrt{a^2+b^2+c^2}=\\sqrt{4^2+2^2+6^2}=\\sqrt{16+4+36}=\\sqrt{56}=2\\sqrt{14}$$",
    "questionPlan": {
      "reason": "한 꼭짓점을 공유하는 세 면의 넓이 ab, bc, ca로부터 세 모서리와 대각선의 길이를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$ab=8, bc=12, ca=24$를 곱해 $abc=48$을 구하고 $\\sqrt{a^2+b^2+c^2}=2\\sqrt{14}$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 면의 넓이 $8, 12, 24$에서 세 모서리 $4, 2, 6$을 구해 대각선의 길이 $2\\sqrt{14}$를 구하게 했다.",
    "primaryMethod": "$ab\\cdot bc\\cdot ca=(abc)^2=48^2$에서 $a=4, b=2, c=6$을 구한다.",
    "decisiveStep": "대각선의 길이 $\\sqrt{4^2+2^2+6^2}=2\\sqrt{14}$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식의 계수 합",
    "tags": [
      "항등식",
      "수치대입법"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $(x^2+x-1)^6=a_0+a_1x+a_2x^2+\\cdots+a_{12}x^{12}$이 성립할 때, 다음 조건을 만족시키는 상수 $p, q, r, s, t$에 대하여 $p-q+r-s+t$의 값은? (단, $a_0, a_1, \\dots, a_{12}$는 상수이다.) [4.8점]<br>(가) $a_0+a_1+a_2+\\cdots+a_{12}=p$<br>(나) $a_0-a_1+a_2-\\cdots+a_{12}=q$<br>(다) $a_0+a_2+a_4+\\cdots+a_{12}=r$<br>(라) $a_1+a_3+a_5+\\cdots+a_{11}=s$<br>(마) $a_0+a_{12}=t$",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "(가) 항등식의 양변에 $x=1$을 대입하면 $p=(1+1-1)^6=1^6=1$\n(나) 양변에 $x=-1$을 대입하면 $q=(1-1-1)^6=(-1)^6=1$\n(다) 두 식을 더하여 $2$로 나누면 $r=\\dfrac{p+q}{2}=\\dfrac{1+1}{2}=1$\n(라) 두 식을 빼어 $2$로 나누면 $s=\\dfrac{p-q}{2}=\\dfrac{1-1}{2}=0$\n(마) $x=0$을 대입하면 상수항 $a_0=(-1)^6=1$이고, 최고차항의 계수 $a_{12}=1^6=1$이므로 $t=a_0+a_{12}=1+1=2$이다.\n따라서 $p-q+r-s+t=1-1+1-0+2=3$이다.",
    "questionPlan": {
      "reason": "6제곱 전개 항등식에서 수치대입으로 전체합, 교대합, 짝수합, 홀수합, 양끝항 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=1, -1, 0$ 대입과 최고차항 계수로 $p=1, q=1, r=1, s=0, t=2$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6제곱 항등식 $(x^2+x-1)^6$과 양끝항 합 $a_0+a_{12}$ 및 교대 결합 $p-q+r-s+t=3$을 구성했다.",
    "primaryMethod": "$x=1, -1, 0$ 대입과 최고차항 계수로 $p=1, q=1, r=1, s=0, t=2$를 구한다.",
    "decisiveStep": "$p-q+r-s+t=1-1+1-0+2=3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-141",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소 활용",
    "tags": [
      "이차함수의 최댓값",
      "도형과 닮음"
    ],
    "content": "직각삼각형 $ABC$를 밑면으로 하고 옆모서리가 밑면에 수직이고 높이가 $12$인 삼각기둥이 있다. $\\angle A=90^\\circ$, $AB=15$, $AC=10$이다. 그림과 같이 빗변 $BC$ 위의 점 $E$에서 $AB$, $AC$에 내린 수선의 발을 각각 $D$, $F$라 하자. 밑면에 수직인 두 평면으로 $DE$, $EF$를 따라 잘라 내어 밑면이 직사각형 $ADEF$인 직육면체를 만들 때, 이 직육면체의 겉넓이의 최댓값은? [4.9점]",
    "choices": [
      "$360$",
      "$372$",
      "$381$",
      "$387$",
      "$396$"
    ],
    "answer": "④",
    "solution": "밑면인 직각삼각형에서 직각을 낀 두 변 위에 놓이는 직사각형의 두 변 $AF, AD$의 길이를 각각 $x, y$ ($0<x<10, 0<y<15$)라 하자.\n삼각형의 닮음에 의하여\n$$\\dfrac{10-x}{10}=\\dfrac{y}{15} \\implies y=15-\\dfrac{3}{2}x$$\n높이가 $12$인 직육면체의 겉넓이를 $S(x)$라 하면\n$$S(x)=2xy+2\\cdot 12(x+y)=2x\\left(15-\\dfrac{3}{2}x\\right)+24\\left(x+15-\\dfrac{3}{2}x\\right)$$\n$$=30x-3x^2+360-12x=-3x^2+18x+360=-3(x-3)^2+387$$\n$0<x<10$이므로 $x=3$일 때 겉넓이의 최댓값은 $387$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_강남여고_1학기_중간_고1_유사3_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "닮음비 $y=15-\\frac{3}{2}x$를 겉넓이 식 $S(x)=-3(x-3)^2+387$에 대입해 최댓값 $387$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 부피 최댓값 대신 겉넓이 최댓값 $S(x)=-3(x-3)^2+387$을 구하도록 구조를 발전시켰다.",
    "primaryMethod": "직각삼각형의 닮음으로 $y=15-\\frac{3}{2}x$를 세운다.",
    "decisiveStep": "겉넓이 $S(x)=-3(x-3)^2+387$에서 $x=3$일 때 최댓값 $387$을 구한다.",
    "crossConceptKeys": [
      "CC_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_강남여고_1학기_중간_고1_유사3/q19-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-171",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "판별식과 명제 추론",
    "tags": [
      "판별식",
      "보기 진위 판별"
    ],
    "content": "두 이차다항식 $P(x)=x^2+2(a-1)x+a^2$, $Q(x)=x^2-2ax+(a+2)^2$ ($a$는 실수)에 대하여 &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? [5.0점]<br>&lt;보기&gt;<br>ㄱ. $P(x)=0$이 서로 다른 두 실근을 가지면 $Q(x)=0$은 서로 다른 두 허근을 갖는다.<br>ㄴ. $Q(x)=0$이 중근을 가지면 $P(x)=0$은 서로 다른 두 실근을 갖는다.<br>ㄷ. $P(x)=0$과 $Q(x)=0$이 모두 실근을 갖도록 하는 실수 $a$는 존재한다.",
    "choices": [
      "ㄱ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$P(x)=0$과 $Q(x)=0$의 판별식을 각각 $D_P, D_Q$라 하면\n$$\\dfrac{D_P}{4}=(a-1)^2-a^2=-2a+1, \\quad \\dfrac{D_Q}{4}=a^2-(a+2)^2=-4a-4=-4(a+1)$$\nㄱ. $P(x)=0$이 서로 다른 두 실근을 가지면 $-2a+1>0 \\implies a<\\dfrac{1}{2}$이다. 예를 들어 $a=-2$이면 $\\dfrac{D_Q}{4}=-4(-2+1)=4>0$이므로 $Q(x)=0$도 서로 다른 두 실근을 갖는다. (거짓)\nㄴ. $Q(x)=0$이 중근을 가지면 $-4(a+1)=0 \\implies a=-1$이다. 이때 $\\dfrac{D_P}{4}=-2(-1)+1=3>0$이므로 $P(x)=0$은 서로 다른 두 실근을 갖는다. (참)\nㄷ. $P(x)=0$과 $Q(x)=0$이 모두 실근을 가지려면 $a\\le\\dfrac{1}{2}$이고 $a\\le -1$, 즉 $a\\le -1$이면 되므로 이러한 실수 $a$는 존재한다. (참)\n따라서 항상 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "두 이차방정식 P(x)=0, Q(x)=0의 판별식 구간 비교로 세 명제의 참거짓을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$D_P/4=-2a+1$, $D_Q/4=-4(a+1)$의 부호 구간과 반례 $a=-2$로 ㄴ, ㄷ만 참임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항·상수항에 매개변수를 엇갈리게 배치해 $a=-2$ 반례로 ㄱ을 거짓으로, ㄴ·ㄷ을 참으로 판별하게 했다.",
    "primaryMethod": "$D_P/4=-2a+1$과 $D_Q/4=-4(a+1)$을 구한다.",
    "decisiveStep": "$a=-2$ 반례로 ㄱ이 거짓임을, $a=-1$과 $a\\le -1$ 범위로 ㄴ, ㄷ이 참임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "부분분수 항등식",
    "tags": [
      "단답형",
      "항등식",
      "계수비교법"
    ],
    "content": "[단답형 1] $x\\neq 0, x\\neq -2$인 모든 실수 $x$에 대하여 등식<br>$\\dfrac{3x^2+4x-8}{x(x+2)^2}=\\dfrac{a}{(x+2)^2}+\\dfrac{b}{x+2}+\\dfrac{c}{x}$<br>가 항상 성립할 때, 상수 $a, b, c$에 대하여 $a^2+b^2+c^2$의 값을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$33$",
    "solution": "주어진 등식의 양변에 $x(x+2)^2$을 곱하면\n$$3x^2+4x-8=ax+bx(x+2)+c(x+2)^2$$\n이는 $x$에 대한 항등식이므로\n(1) $x=0$을 대입하면 $-8=4c \\implies c=-2$\n(2) $x=-2$를 대입하면 $12-8-8=-2a \\implies -4=-2a \\implies a=2$\n(3) 양변의 $x^2$의 계수를 비교하면 $3=b+c=b-2 \\implies b=5$\n따라서 $a^2+b^2+c^2=2^2+5^2+(-2)^2=4+25+4=33$이다.",
    "questionPlan": {
      "reason": "분수 항등식의 양변에 분모를 곱해 다항식 항등식으로 만든 뒤 a, b, c를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입($x=0, -2$)과 $x^2$ 계수 비교를 병행해 $a=2, b=5, c=-2$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 인수를 $x(x+2)^2$으로 바꾸고 $a^2+b^2+c^2=33$을 구하게 했다.",
    "primaryMethod": "양변에 $x(x+2)^2$을 곱해 $x=0, -2$ 대입으로 $c=-2, a=2$를 구한다.",
    "decisiveStep": "$x^2$의 계수 비교로 $b=5$를 구해 $a^2+b^2+c^2=33$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 성질",
    "tags": [
      "단답형",
      "실수 조건",
      "순허수 조건"
    ],
    "content": "[단답형 2] 복소수 $z=a^2(2-i)+a(2+5i)-4(1+i)$에 대하여 $z^2$이 양의 실수가 되도록 하는 실수 $a$의 값을 $p$, $z^2$이 음의 실수가 되도록 하는 실수 $a$의 값을 $q$라 할 때, $p+q$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$z$를 실수부분과 허수부분으로 정리하면\n$$z=(2a^2+2a-4)+(-a^2+5a-4)i=2(a-1)(a+2)-(a-1)(a-4)i$$\n(1) $z^2$이 양의 실수가 되려면 $z$는 $0$이 아닌 실수여야 하므로\n$(a-1)(a-4)=0$이고 $2(a-1)(a+2)\\neq 0$이다.\n$a=1$이면 $z=0$이므로 $a=4$이다. 따라서 $p=4$이다.\n(2) $z^2$이 음의 실수가 되려면 $z$는 순허수여야 하므로\n$2(a-1)(a+2)=0$이고 $-(a-1)(a-4)\\neq 0$이다.\n$a=1$이면 $z=0$이므로 $a=-2$이다. 따라서 $q=-2$이다.\n그러므로 $p+q=4+(-2)=2$이다.",
    "questionPlan": {
      "reason": "z^2>0 및 z^2<0 조건을 0이 아닌 실수와 순허수 조건으로 바꾸어 a=1 제외 후 p, q를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a=1$일 때 $z=0$이 되어 제외됨을 확인하고 $p=4, q=-2$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건을 $z^2>0, z^2<0$으로 표현해 $z=0$이 되는 $a=1$을 공통근으로 걸러내게 했다.",
    "primaryMethod": "$z=2(a-1)(a+2)-(a-1)(a-4)i$로 정리해 $a=1$일 때 $z=0$임을 확인한다.",
    "decisiveStep": "$z^2>0$에서 $p=4$, $z^2<0$에서 $q=-2$를 구해 $p+q=2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-159",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "연립 판별식",
    "tags": [
      "단답형",
      "판별식",
      "실근 조건"
    ],
    "content": "[단답형 3] 계수가 실수인 두 이차방정식 $x^2+4x+k=0$과 $kx^2+2(k-2)x+k=0$ ($k\\neq 0$)이 모두 실근을 갖도록 하는 실수 $k$의 값의 범위를 구하시오. [5.0점]",
    "choices": [],
    "answer": "$k<0$ 또는 $0<k\\le 1$",
    "solution": "두 이차방정식의 판별식을 각각 $D_1, D_2$라 하자.\n(1) $x^2+4x+k=0$이 실근을 가지므로\n$$\\dfrac{D_1}{4}=2^2-k=4-k\\ge 0 \\implies k\\le 4$$\n(2) $kx^2+2(k-2)x+k=0$ ($k\\neq 0$)이 실근을 가지므로\n$$\\dfrac{D_2}{4}=(k-2)^2-k^2=k^2-4k+4-k^2=-4k+4\\ge 0 \\implies k\\le 1$$\n(1), (2)와 $k\\neq 0$의 공통범위를 구하면 $k<0$ 또는 $0<k\\le 1$이다.",
    "questionPlan": {
      "reason": "두 이차방정식이 모두 실근을 가질 조건을 판별식 연립과 k!=0 조건으로 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$D_1/4\\ge 0$에서 $k\\le 4$, $D_2/4\\ge 0$에서 $k\\le 1$을 구해 $k\\neq 0$과 합치는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적어도 하나 허근 조건을 모두 실근 조건으로 전환하고 $k\\neq 0$ 제외를 빠뜨리지 않게 했다.",
    "primaryMethod": "$D_1/4=4-k\\ge 0$과 $D_2/4=-4k+4\\ge 0$을 연립해 $k\\le 1$을 구한다.",
    "decisiveStep": "이차방정식 조건 $k\\neq 0$을 반영해 $k<0$ 또는 $0<k\\le 1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6.0,
    "questionType": "단답형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 위치 관계",
    "tags": [
      "단답형",
      "판별식",
      "개수 함수"
    ],
    "content": "[단답형 4] 실수 $a$에 대하여 $[a]$를 $x$에 대한 이차함수 $y=x^2-2ax+a^2+1$의 그래프와 직선 $y=-2x+k$가 만나지 않도록 하는 모든 자연수 $k$의 개수라 할 때, $[1]+[2]+[3]+[4]$의 값을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$16$",
    "solution": "이차함수 $y=x^2-2ax+a^2+1$의 그래프와 직선 $y=-2x+k$가 만나지 않으려면 방정식\n$$x^2-2ax+a^2+1=-2x+k \\implies x^2-2(a-1)x+a^2+1-k=0$$\n이 허근을 가져야 한다. 따라서 판별식 $D<0$이므로\n$$\\dfrac{D}{4}=(a-1)^2-(a^2+1-k)=a^2-2a+1-a^2-1+k=k-2a<0 \\implies k<2a$$\n각 $a$에 대하여 $k<2a$를 만족시키는 자연수 $k$의 개수 $[a]$를 구하면\n$[1]=1$ ($k=1$), $[2]=3$ ($k=1, 2, 3$), $[3]=5$ ($k=1, 2, 3, 4, 5$), $[4]=7$ ($k=1, 2, \\dots, 7$)\n따라서 $[1]+[2]+[3]+[4]=1+3+5+7=16$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선이 만나지 않을 조건 k<2a로부터 자연수 k의 개수 [a]의 합을 구하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D/4=k-2a<0$에서 $[a]=2a-1$ ($a=1,2,3,4$)을 구해 $1+3+5+7=16$을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "만나지 않을 조건 $D<0$과 직선 $y=-2x+k$로 조건을 전환해 $[1]+[2]+[3]+[4]=16$을 구하게 했다.",
    "primaryMethod": "$x^2-2(a-1)x+a^2+1-k=0$의 판별식 $D/4=k-2a<0$에서 $k<2a$를 얻는다.",
    "decisiveStep": "$[1]=1, [2]=3, [3]=5, [4]=7$을 더해 $16$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-167",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  }
];
