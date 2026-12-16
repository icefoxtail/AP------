window.examTitle = "20_매산여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2020 매산여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "20_매산여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/20_매산여고_1학기_중간_고1_기출.js",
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
    2,
    3,
    1,
    1,
    5,
    5,
    2,
    1,
    4,
    4,
    3,
    2,
    2,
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 조립제법과 다항식의 나눗셈",
    "tags": [
      "다항식의 나눗셈",
      "조립제법"
    ],
    "content": "다항식 $P(x)=ax^3+bx^2+cx+d$를 $x+2$로 조립제법을 이용하여 나누었더니 몫이 $2x^2-3x+5$이고 나머지가 $-4$이었다. 네 상수 $a$, $b$, $c$, $d$에 대하여 $a+2b-c+d$의 값은? [3.8점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "①",
    "solution": "나눗셈의 관계식에 의해\n$P(x)=(x+2)(2x^2-3x+5)-4=2x^3+x^2-x+6$이다.\n따라서 $a=2$, $b=1$, $c=-1$, $d=6$이므로\n$a+2b-c+d=2+2(1)-(-1)+6=11$이다.",
    "questionPlan": {
      "reason": "조립제법과 나눗셈 항등식 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 계수 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫과 나머지로부터 원래 삼차다항식의 네 계수를 역산하여 선형결합의 값을 구하는 기초 문항이다.",
    "primaryMethod": "$P(x)=(x+2)(2x^2-3x+5)-4$를 전개해 $a=2, b=1, c=-1, d=6$을 구한다.",
    "decisiveStep": "$P(x)=2x^3+x^2-x+6$에서 $a+2b-c+d=11$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "points": 3.6,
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
      "연립방정식"
    ],
    "content": "두 다항식 $f(x)$, $g(x)$에 대하여 $f(x)+2g(x)$를 $x-2$로 나누었을 때의 나머지가 $11$이고, $2f(x)-g(x)$를 $x-2$로 나누었을 때의 나머지가 $7$일 때, 다항식 $xf(x)-3g(x)$를 $x-2$로 나누었을 때의 나머지는? [3.6점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의해 $f(2)+2g(2)=11$, $2f(2)-g(2)=7$이다.\n두 식을 연립하면 $5f(2)=25$이므로 $f(2)=5$, $g(2)=3$이다.\n따라서 $xf(x)-3g(x)$를 $x-2$로 나누었을 때의 나머지는 $2f(2)-3g(2)=2(5)-3(3)=1$이다.",
    "questionPlan": {
      "reason": "나머지정리와 연립일차방정식 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입과 연립 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차결합의 나머지로부터 $f(2)$와 $g(2)$를 연립하여 구한 뒤 새 다항식의 나머지를 계산하는 기초 문항이다.",
    "primaryMethod": "$f(2)+2g(2)=11$과 $2f(2)-g(2)=7$을 연립해 $f(2)=5, g(2)=3$을 구한다.",
    "decisiveStep": "$2f(2)-3g(2)=10-9=1$을 계산한다.",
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
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "계수비교"
    ],
    "content": "다항식 $4x^3-4x^2+kx+11$을 다항식 $A$로 나누었더니 몫이 $2x-3$이고 나머지가 $5x+2$이었다. 상수 $k$와 다항식 $A$에 대하여 $k+A(2)$의 값은? [3.4점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "나눗셈의 관계식에 의해\n$4x^3-4x^2+kx+11=(2x-3)A+(5x+2)$,\n즉 $4x^3-4x^2+(k-5)x+9=(2x-3)A$이다.\n우변이 $2x-3$으로 나누어떨어지므로 $x=\\dfrac{3}{2}$을 대입하면\n$4\\cdot\\dfrac{27}{8}-4\\cdot\\dfrac{9}{4}+\\dfrac{3}{2}(k-5)+9=0$에서 $\\dfrac{27}{2}-9+\\dfrac{3}{2}k-\\dfrac{15}{2}+9=0$, $\\dfrac{3}{2}k=-6$이므로 $k=-4$이다.\n따라서 $4x^3-4x^2-9x+9=(2x-3)(2x^2+x-3)$이므로 $A=2x^2+x-3$이고,\n$k+A(2)=-4+(8+2-3)=3$이다.",
    "questionPlan": {
      "reason": "다항식의 나눗셈 역산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리와 직접 나눗셈으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지를 이항한 식이 $2x-3$으로 나누어떨어지는 조건으로 미정계수 $k$와 나누는 식 $A$를 함께 결정하는 문항이다.",
    "primaryMethod": "$4x^3-4x^2+(k-5)x+9=(2x-3)A$에 $x=\\frac{3}{2}$을 대입해 $k=-4$를 구한 뒤 $A$를 구한다.",
    "decisiveStep": "$A=2x^2+x-3$을 얻어 $k+A(2)=-4+7=3$을 계산한다.",
    "crossConceptKeys": [
      "CC_REMAINDER_FACTOR"
    ],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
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
    "content": "$x-3y=2$를 만족시키는 모든 실수 $x$, $y$에 대하여 등식 $ax^2+bxy+cy^2-4x-8=0$이 성립할 때, 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.3점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$x=3y+2$를 주어진 등식에 대입하면\n$a(3y+2)^2+b(3y+2)y+cy^2-4(3y+2)-8=0$\n$(9a+3b+c)y^2+(12a+2b-12)y+(4a-16)=0$이다.\n이 식이 모든 실수 $y$에 대하여 성립하므로\n$4a-16=0$에서 $a=4$,\n$12(4)+2b-12=0$에서 $b=-18$,\n$9(4)+3(-18)+c=0$에서 $c=18$이다.\n따라서 $a+b+c=4-18+18=4$이다.",
    "questionPlan": {
      "reason": "조건부 항등식의 계수 비교 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "한 문자 소거 후 항등식 성질 적용으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 관계식 $x=3y+2$를 이차식 $ax^2+bxy+cy^2-4x-8=0$에 대입하여 $y$에 대한 항등식으로 계수를 결정하는 문항이다.",
    "primaryMethod": "$x=3y+2$를 대입해 $y$에 관한 내림차순으로 정리한 뒤 각 항의 계수를 $0$으로 둔다.",
    "decisiveStep": "$4a-16=0$에서 $a=4$를 구하고 연쇄적으로 $b=-18, c=18$을 얻는다.",
    "crossConceptKeys": [],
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.1,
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
    "category": "복소수와 이차방정식 > 복소수의 연산과 음수의 제곱근",
    "tags": [
      "복소수",
      "음수의 제곱근"
    ],
    "content": "$\\sqrt{-3}\\sqrt{-12}+\\dfrac{\\sqrt{18}}{\\sqrt{-2}}+\\dfrac{4-\\sqrt{-16}}{1+\\sqrt{-1}}=a+bi$일 때, 두 실수 $a$, $b$에 대하여 $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$이다.) [4.1점]",
    "choices": [
      "$85$",
      "$89$",
      "$97$",
      "$101$",
      "$113$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{-3}\\sqrt{-12}=\\sqrt{3}i\\cdot 2\\sqrt{3}i=-6$,\n$\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=\\dfrac{3\\sqrt{2}}{\\sqrt{2}i}=\\dfrac{3}{i}=-3i$,\n$\\dfrac{4-\\sqrt{-16}}{1+\\sqrt{-1}}=\\dfrac{4-4i}{1+i}=\\dfrac{4(1-i)^2}{1^2-i^2}=\\dfrac{-8i}{2}=-4i$이다.\n따라서 주어진 식은 $-6-3i-4i=-6-7i$이므로 $a=-6$, $b=-7$이고\n$a^2+b^2=(-6)^2+(-7)^2=85$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근과 복소수 사칙연산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "허수단위 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 곱과 나눗셈 부호 규칙 및 분모의 실수화를 함께 계산하여 실수부분과 허수부분을 구하는 문항이다.",
    "primaryMethod": "각 항을 $i=\\sqrt{-1}$로 고쳐 정리한 뒤 실수부분 $a=-6$과 허수부분 $b=-7$을 구한다.",
    "decisiveStep": "$-6-3i-4i=-6-7i$에서 $a^2+b^2=85$를 계산한다.",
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "나머지정리와 인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "삼각형의 모양"
    ],
    "content": "삼각형 $ABC$의 세 변의 길이를 $a$, $b$, $c$라 하자. 등식 $a^3+a^2b+ab^2+b^3-ac^2-bc^2=0$이 성립할 때, 삼각형 $ABC$는 어떤 삼각형인가? [4.1점]",
    "choices": [
      "빗변이 $c$인 직각삼각형",
      "빗변이 $a$인 직각삼각형",
      "$a=b$인 이등변삼각형",
      "$b=c$인 이등변삼각형",
      "정삼각형"
    ],
    "answer": "①",
    "solution": "주어진 식의 좌변을 인수분해하면\n$a^2(a+b)+b^2(a+b)-c^2(a+b)=(a+b)(a^2+b^2-c^2)=0$이다.\n세 변의 길이 $a$, $b$, $c$는 모두 양수이므로 $a+b>0$이다.\n따라서 $a^2+b^2-c^2=0$, 즉 $a^2+b^2=c^2$이므로 삼각형 $ABC$는 빗변이 $c$인 직각삼각형이다.",
    "questionPlan": {
      "reason": "다항식 인수분해를 이용한 삼각형 판별 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통인수 묶기만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 문자 삼차식을 공통인수 $(a+b)$로 묶어 인수분해한 뒤 변의 길이의 양수 조건으로 직각삼각형을 판별하는 문항이다.",
    "primaryMethod": "좌변을 $(a+b)(a^2+b^2-c^2)=0$으로 인수분해하고 $a+b>0$임을 이용한다.",
    "decisiveStep": "$a^2+b^2=c^2$을 도출해 빗변이 $c$인 직각삼각형임을 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_LENGTH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "복소수와 이차방정식 > 복소수 상등과 음수의 제곱근",
    "tags": [
      "복소수 상등",
      "음수의 제곱근"
    ],
    "content": "실수 $x$, $y$에 대하여 $(1+2i)x+(3-i)y=22-12i$가 성립할 때, $\\dfrac{\\sqrt{-y}}{\\sqrt{x}}+\\sqrt{x}\\sqrt{y}$의 값은? (단, $i=\\sqrt{-1}$이다.) [4.4점]",
    "choices": [
      "$-2-4i$",
      "$-2+4i$",
      "$2-4i$",
      "$4+2i$",
      "$2+4i$"
    ],
    "answer": "⑤",
    "solution": "좌변을 정리하면 $(x+3y)+(2x-y)i=22-12i$이다.\n$x$, $y$가 실수이므로 복소수가 서로 같을 조건에 의해\n$x+3y=22$, $2x-y=-12$이다.\n두 식을 연립하면 $7x=-14$에서 $x=-2$, $y=8$이다.\n따라서 $\\dfrac{\\sqrt{-y}}{\\sqrt{x}}+\\sqrt{x}\\sqrt{y}=\\dfrac{\\sqrt{-8}}{\\sqrt{-2}}+\\sqrt{-2}\\sqrt{8}=\\dfrac{2\\sqrt{2}i}{\\sqrt{2}i}+\\sqrt{2}i\\cdot 2\\sqrt{2}=2+4i$이다.",
    "questionPlan": {
      "reason": "복소수 상등과 음수의 제곱근 계산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립방정식과 허수단위 변환으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 상등 조건으로 음수 $x=-2$와 양수 $y=8$을 구한 뒤 음수의 제곱근 분수·곱셈 식을 계산하는 문항이다.",
    "primaryMethod": "$x+3y=22$와 $2x-y=-12$를 연립해 $x=-2, y=8$을 구하고 근호를 $i$로 정리한다.",
    "decisiveStep": "$\\frac{\\sqrt{-8}}{\\sqrt{-2}}=2$와 $\\sqrt{-2}\\sqrt{8}=4i$의 합이 $2+4i$임을 얻는다.",
    "crossConceptKeys": [
      "CC_LINEAR_SYSTEM"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER",
      "COND_NEGATIVE_SQRT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "복소수와 이차방정식 > 이차방정식의 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $2x^2-(k+1)x+k-1=0$의 두 근의 차가 $\\dfrac{5}{2}$일 때, 모든 실수 $k$의 값의 곱은? [3.8점]",
    "choices": [
      "$-24$",
      "$-20$",
      "$-18$",
      "$-17$",
      "$-16$"
    ],
    "answer": "⑤",
    "solution": "이차방정식의 두 근을 $\\alpha$, $\\beta$라 하면 근과 계수의 관계에 의해\n$\\alpha+\\beta=\\dfrac{k+1}{2}$, $\\alpha\\beta=\\dfrac{k-1}{2}$이다.\n$|\\alpha-\\beta|=\\dfrac{5}{2}$에서 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=\\dfrac{25}{4}$이므로\n$\\left(\\dfrac{k+1}{2}\\right)^2-4\\cdot\\dfrac{k-1}{2}=\\dfrac{25}{4}$,\n$(k+1)^2-8(k-1)=25$,\n$k^2-6k-16=0$이다.\n따라서 이 이차방정식의 판별식이 양수이므로 두 실수 $k$의 값의 곱은 $-16$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계 및 두 근의 차 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차의 제곱을 합과 곱으로 표현해 $k$에 대한 이차방정식을 세우고 근과 계수의 관계로 곱을 구하는 문항이다.",
    "primaryMethod": "$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=\\frac{25}{4}$로 $k^2-6k-16=0$을 도출한다.",
    "decisiveStep": "$k^2-6k-16=0$의 두 실근의 곱이 $-16$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ROOT_DIFFERENCE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수와 이차방정식 > 켤레복소수의 성질",
    "tags": [
      "켤레복소수",
      "진위판정"
    ],
    "content": "두 복소수 $z_1$, $z_2$와 그 켤레복소수 $\\overline{z_1}$, $\\overline{z_2}$에 대하여 다음 &lt;보기&gt; 중 항상 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$이다.) [4.5점]<br><br>&lt;보기&gt;<br>ㄱ. $z_1+\\overline{z_1}=0$이면 $z_1$은 순허수이다.<br>ㄴ. $\\overline{z_1 z_2}=\\overline{z_1}\\cdot\\overline{z_2}$가 성립한다.<br>ㄷ. $z_1^2+\\overline{z_1}^2=0$이면 $z_1$은 실수 또는 순허수이다.<br>ㄹ. $z_1\\ne 0$이고 $z_1+\\overline{z_1}=0$이면 $z_1^2$은 음의 실수이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $z_1=0$이면 $z_1+\\overline{z_1}=0$이지만 $0$은 실수이므로 순허수가 아니다. (거짓)\nㄴ. $z_1=a+bi$, $z_2=c+di$ ($a,b,c,d$는 실수)라 하면 $\\overline{z_1 z_2}=(ac-bd)-(ad+bc)i=(a-bi)(c-di)=\\overline{z_1}\\cdot\\overline{z_2}$이다. (참)\nㄷ. $z_1=1+i$이면 $z_1^2+\\overline{z_1}^2=2i+(-2i)=0$이지만 $1+i$는 실수도 순허수도 아니다. (거짓)\nㄹ. $z_1=bi$ ($b$는 $0$이 아닌 실수)이므로 $z_1^2=-b^2<0$인 음의 실수이다. (참)\n따라서 항상 옳은 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "reason": "켤레복소수 명제 진위 판별 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "반례 제시와 대수적 증명만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0$과 $1+i$ 같은 경계 반례를 구분하여 켤레복소수의 연산 및 순허수 제곱 성질을 판별하는 문항이다.",
    "primaryMethod": "ㄱ은 $z_1=0$, ㄷ은 $z_1=1+i$를 반례로 거르고 ㄴ, ㄹ을 대수적으로 증명한다.",
    "decisiveStep": "$z_1=1+i$에서 $z_1^2+\\overline{z_1}^2=0$이 성립함을 확인해 ㄷ이 거짓임을 밝힌다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PURE_IMAGINARY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "$x$에 대한 이차방정식 $2x^2+2(ak-4)x+bk^2+12k+c=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 세 실수 $a$, $b$, $c$에 대하여 $a+2b+c$의 값은? [4.6점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "①",
    "solution": "이차방정식이 항상 중근을 가지므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(ak-4)^2-2(bk^2+12k+c)=0$이다.\n이를 $k$에 대하여 내림차순으로 정리하면\n$(a^2-2b)k^2+(-8a-24)k+(16-2c)=0$이다.\n이 식이 모든 실수 $k$에 대하여 성립하므로\n$-8a-24=0$에서 $a=-3$,\n$a^2-2b=0$에서 $b=\\dfrac{9}{2}$,\n$16-2c=0$에서 $c=8$이다.\n따라서 $a+2b+c=-3+2\\cdot\\dfrac{9}{2}+8=14$이다.",
    "questionPlan": {
      "reason": "판별식과 항등식 결합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $2$인 이차방정식에서 판별식 $D/4=0$을 세운 뒤 $k$에 대한 항등식으로 세 미정계수를 연쇄 결정하는 심화 문항이다.",
    "primaryMethod": "$D/4=(ak-4)^2-2(bk^2+12k+c)=0$을 $k$에 관한 내림차순으로 정리해 각 계수를 $0$으로 둔다.",
    "decisiveStep": "$-8a-24=0$에서 $a=-3$, $b=\\frac{9}{2}$, $c=8$을 얻어 $a+2b+c=14$를 구한다.",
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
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
    "category": "이차방정식과 이차함수 > 이차함수와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "직선",
      "위치 관계"
    ],
    "content": "이차함수 $y=-x^2+5x-3$의 그래프가 직선 $y=x+k$보다 항상 아래쪽에 있도록 하는 정수 $k$의 최솟값은? [4.2점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "④",
    "solution": "모든 실수 $x$에 대하여 $-x^2+5x-3<x+k$, 즉 $x^2-4x+k+3>0$이 성립해야 한다.\n이차방정식 $x^2-4x+k+3=0$의 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-2)^2-(k+3)=1-k<0$이므로 $k>1$이다.\n따라서 정수 $k$의 최솟값은 $2$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 위치 관계 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수가 직선보다 항상 아래에 있을 조건을 이차부등식의 판별식 조건으로 변환하여 정수 최솟값을 구하는 문항이다.",
    "primaryMethod": "$x^2-4x+k+3>0$의 판별식 $D/4=1-k<0$을 풀어 $k>1$을 얻는다.",
    "decisiveStep": "$k>1$을 만족하는 최소 정수가 $2$임을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_DISCRIMINANT_NEG"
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
    "category": "복소수와 이차방정식 > 중근과 자연수 조건",
    "tags": [
      "이차방정식",
      "중근",
      "자연수"
    ],
    "content": "이차방정식 $3x^2-2ax+7b=0$이 중근을 가질 때, $a$의 값이 최소가 되게 하는 두 자연수 $a$, $b$에 대하여 $2a+b$의 값은? [4.1점]",
    "choices": [
      "$42$",
      "$49$",
      "$56$",
      "$63$",
      "$70$"
    ],
    "answer": "④",
    "solution": "이차방정식이 중근을 가지므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=a^2-21b=0$, 즉 $a^2=21b$이다.\n$21=3\\times 7$이고 $a$, $b$가 자연수이므로 $a^2$이 $21b$와 같아지는 가장 작은 $b$는 $b=3\\times 7=21$이다.\n이때 $a^2=21^2$이므로 $a=21$이다.\n따라서 $2a+b=2(21)+21=63$이다.",
    "questionPlan": {
      "reason": "중근 조건과 제곱수 성질 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수분해 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $a^2=21b$에서 $21$의 소인수 지수가 모두 짝수가 되도록 하는 최소 자연수 $b$와 $a$를 결정하는 문항이다.",
    "primaryMethod": "$D/4=a^2-21b=0$에서 $21b$가 제곱수가 되는 최소 자연수 $b=21$을 찾는다.",
    "decisiveStep": "$a=21, b=21$을 구해 $2a+b=63$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "복소수와 이차방정식 > 차수 낮추기와 근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "차수 낮추기"
    ],
    "content": "이차방정식 $x^2-3x+1=0$의 두 실근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\alpha^2+2}{\\alpha^2-4\\alpha+3}+\\dfrac{\\beta^2+2}{\\beta^2-4\\beta+3}$의 값은? [4.5점]",
    "choices": [
      "$-17$",
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$"
    ],
    "answer": "③",
    "solution": "$\\alpha$, $\\beta$는 $x^2-3x+1=0$의 근이므로 $\\alpha^2=3\\alpha-1$, $\\beta^2=3\\beta-1$이고\n$\\alpha+\\beta=3$, $\\alpha\\beta=1$이다.\n이를 각 분모와 분자에 대입하면\n$\\dfrac{\\alpha^2+2}{\\alpha^2-4\\alpha+3}=\\dfrac{3\\alpha+1}{(3\\alpha-1)-4\\alpha+3}=\\dfrac{3\\alpha+1}{2-\\alpha}$,\n$\\dfrac{\\beta^2+2}{\\beta^2-4\\beta+3}=\\dfrac{3\\beta+1}{2-\\beta}$이다.\n통분하면\n$\\dfrac{(3\\alpha+1)(2-\\beta)+(3\\beta+1)(2-\\alpha)}{(2-\\alpha)(2-\\beta)}=\\dfrac{5(\\alpha+\\beta)-6\\alpha\\beta+4}{4-2(\\alpha+\\beta)+\\alpha\\beta}=\\dfrac{5(3)-6(1)+4}{4-2(3)+1}=\\dfrac{13}{-1}=-13$이다.",
    "questionPlan": {
      "reason": "차수 낮추기와 근과 계수의 관계 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "식 변형과 통분만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모와 분자의 이차식을 방정식 $\\alpha^2=3\\alpha-1$로 모두 일차식으로 차수를 낮춘 뒤 통분하여 근과 계수의 관계를 적용하는 심화 문항이다.",
    "primaryMethod": "$\\alpha^2=3\\alpha-1$을 분자·분모에 대입해 $\\frac{3\\alpha+1}{2-\\alpha}+\\frac{3\\beta+1}{2-\\beta}$로 차수를 낮춘다.",
    "decisiveStep": "통분한 분자 $5(\\alpha+\\beta)-6\\alpha\\beta+4=13$과 분모 $4-2(\\alpha+\\beta)+\\alpha\\beta=-1$에서 $-13$을 얻는다.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [
      "COND_TWO_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.3,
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
    "category": "이차방정식과 이차함수 > 이차함수의 최댓값 활용",
    "tags": [
      "이차함수의 최대최소",
      "도형 활용"
    ],
    "content": "다음 그림과 같이 $\\angle B=90^\\circ$, $\\overline{AB}=12$, $\\overline{BC}=18$인 직각삼각형 $ABC$에 내접하는 직사각형 $EBDF$가 있다. 직사각형 $EBDF$의 넓이가 최대일 때, 두 삼각형 $AEF$와 $FDC$의 넓이의 합은? [4.3점]",
    "choices": [
      "$48$",
      "$54$",
      "$60$",
      "$66$",
      "$72$"
    ],
    "answer": "②",
    "solution": "$\\overline{BE}=x$ ($0<x<12$)라 하면 $\\overline{AE}=12-x$이다.\n$\\triangle AEF \\sim \\triangle ABC$이므로 $\\overline{AE}:\\overline{AB}=\\overline{EF}:\\overline{BC}$, 즉 $(12-x):12=\\overline{EF}:18$에서 $\\overline{EF}=18-\\dfrac{3}{2}x$이다.\n직사각형 $EBDF$의 넓이를 $S(x)$라 하면\n$S(x)=x\\left(18-\\dfrac{3}{2}x\\right)=-\\dfrac{3}{2}(x-6)^2+54$이므로 $x=6$일 때 최댓값은 $54$이다.\n전체 직각삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}\\times 18\\times 12=108$이므로 구하는 두 삼각형의 넓이의 합은 $108-54=54$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_매산여고_1학기_중간_고1_유사3_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "삼각형 닮음과 이차함수 최댓값 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에 내접하는 직사각형의 최대 넓이 $54$를 구한 뒤 전체 넓이 $108$에서 빼서 나머지 두 삼각형의 넓이 합을 구하는 문항이다.",
    "primaryMethod": "닮음으로 $\\overline{EF}=18-\\frac{3}{2}x$를 세우고 $S(x)$의 최댓값 $54$를 전체 넓이 $108$에서 뺀다.",
    "decisiveStep": "$S(x)=-\\frac{3}{2}(x-6)^2+54$에서 최대 넓이 $54$를 얻어 $108-54=54$를 구한다.",
    "crossConceptKeys": [
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_매산여고_1학기_중간_고1_유사3/q14-problem.svg",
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
    "points": 3.9,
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
      "판별식",
      "자연수"
    ],
    "content": "이차함수 $y=x^2-2ax+a^2+3a-15$의 그래프가 $x$축과 서로 다른 두 점에서 만나도록 하는 자연수 $a$의 개수는? [3.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-2ax+a^2+3a-15=0$의 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-a)^2-(a^2+3a-15)=-3a+15>0$이어야 한다.\n따라서 $a<5$이므로 자연수 $a$는 $1, 2, 3, 4$의 $4$개이다.",
    "questionPlan": {
      "reason": "이차함수 그래프와 x축의 교점 조건 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2$이 소거되는 판별식 $D/4=-3a+15>0$을 풀어 서로 다른 두 교점을 갖게 하는 자연수 $a$의 개수를 세는 문항이다.",
    "primaryMethod": "$D/4=a^2-(a^2+3a-15)>0$을 정리해 $a<5$를 구한다.",
    "decisiveStep": "$-3a+15>0$에서 $a<5$를 만족하는 자연수가 $4$개임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TWO_INTERCEPTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "category": "이차방정식과 이차함수 > 이차함수와 직선의 교점",
    "tags": [
      "이차함수",
      "직선",
      "교점"
    ],
    "content": "이차함수 $y=3x^2+mx-2$의 그래프와 직선 $y=2x+n$의 두 교점의 $x$좌표가 각각 $-1$, $2$일 때, 이 직선 위의 점 $(3, k)$에 대하여 $m+n+k$의 값은? (단, $m$, $n$은 상수이다.) [4.1점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $3x^2+mx-2=2x+n$, 즉 $3x^2+(m-2)x-(n+2)=0$의 두 근이 $-1$, $2$이므로 근과 계수의 관계에 의해\n$-1+2=-\\dfrac{m-2}{3}$에서 $m=-1$,\n$(-1)\\cdot 2=-\\dfrac{n+2}{3}$에서 $n=4$이다.\n따라서 직선의 방정식은 $y=2x+4$이고 점 $(3, k)$가 이 직선 위의 점이므로 $k=2(3)+4=10$이다.\n그러므로 $m+n+k=-1+4+10=13$이다.",
    "questionPlan": {
      "reason": "교점의 x좌표와 근과 계수의 관계 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계와 직선 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 교점의 $x$좌표로 이차식과 일차식의 미정계수 $m, n$을 결정한 뒤 직선 위의 점의 $y$좌표 $k$까지 구하는 문항이다.",
    "primaryMethod": "$3x^2+(m-2)x-(n+2)=0$의 두 근 $-1, 2$에 근과 계수의 관계를 적용해 $m, n$을 구한다.",
    "decisiveStep": "$m=-1, n=4$로 직선 $y=2x+4$를 확정해 $k=10$을 얻는다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [
      "COND_INTERSECTION_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "content": "$-2\\le x\\le 3$일 때, 이차함수 $y=-2x^2+4x+a$의 최댓값이 $7$이다. 이 범위에서 이 이차함수의 최솟값은? (단, $a$는 실수이다.) [4.3점]",
    "choices": [
      "$-17$",
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$"
    ],
    "answer": "④",
    "solution": "$y=-2x^2+4x+a=-2(x-1)^2+a+2$이다.\n축 $x=1$이 범위 $-2\\le x\\le 3$에 포함되므로 최댓값은 $x=1$일 때 $a+2=7$, 즉 $a=5$이다.\n따라서 $y=-2(x-1)^2+7$이고,\n$x=-2$일 때 $y=-2(-3)^2+7=-11$,\n$x=3$일 때 $y=-2(2)^2+7=-1$이므로\n최솟값은 $-11$이다.",
    "questionPlan": {
      "reason": "제한된 범위의 이차함수 최대·최소 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형과 양 끝값 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 꼭짓점이 구간 내부에 있음을 이용해 $a$를 정한 뒤 축에서 가장 먼 경계값으로 최솟값을 구하는 문항이다.",
    "primaryMethod": "$y=-2(x-1)^2+a+2$에서 최댓값 $a+2=7$로 $a=5$를 구하고 $x=-2, 3$의 함숫값을 비교한다.",
    "decisiveStep": "$x=-2$일 때 $y=-11$이 최솟값임을 확인한다.",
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "단답형",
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
    "content": "다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지가 $4$이고, $x+2$로 나누었을 때의 나머지가 $-5$이다. $P(x)$를 $(x-1)(x+2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(4)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$13$",
    "solution": "다항식 $P(x)$를 이차식 $(x-1)(x+2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a$, $b$는 상수)라 하면\n$P(x)=(x-1)(x+2)Q(x)+ax+b$이다.\n나머지정리에 의해 $P(1)=a+b=4$, $P(-2)=-2a+b=-5$이다.\n두 식을 연립하면 $3a=9$에서 $a=3$, $b=1$이므로 $R(x)=3x+1$이다.\n따라서 $R(4)=3(4)+1=13$이다.",
    "questionPlan": {
      "reason": "이차식으로 나눈 나머지정리 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차식 나머지 설정과 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식의 나머지 조건으로 이차식 $(x-1)(x+2)$로 나눈 일차 나머지 $R(x)$를 결정해 $R(4)$를 구하는 단답형 문항이다.",
    "primaryMethod": "$R(x)=ax+b$로 두고 $P(1)=4$, $P(-2)=-5$를 연립해 $R(x)=3x+1$을 구한다.",
    "decisiveStep": "$R(4)=3(4)+1=13$을 계산한다.",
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "직육면체"
    ],
    "content": "어느 직육면체의 모든 모서리의 길이의 합이 $44$이고 대각선의 길이가 $7$일 때, 이 직육면체의 겉넓이를 구하시오. [5점]",
    "choices": [],
    "answer": "$72$",
    "solution": "직육면체의 가로, 세로, 높이를 각각 $a$, $b$, $c$라 하면\n모든 모서리의 길이의 합이 $44$이므로 $4(a+b+c)=44$, 즉 $a+b+c=11$이다.\n대각선의 길이가 $7$이므로 $\\sqrt{a^2+b^2+c^2}=7$, 즉 $a^2+b^2+c^2=49$이다.\n따라서 직육면체의 겉넓이는\n$2(ab+bc+ca)=(a+b+c)^2-(a^2+b^2+c^2)=11^2-49=121-49=72$이다.",
    "questionPlan": {
      "reason": "직육면체 모서리·대각선·겉넓이 관계 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "삼항 완전제곱 공식 변형으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 모서리 합 $44$와 대각선 길이 $7$을 주어 겉넓이 $2(ab+bc+ca)$를 역으로 구하는 단답형 문항이다.",
    "primaryMethod": "$a+b+c=11$과 $a^2+b^2+c^2=49$를 $(a+b+c)^2-(a^2+b^2+c^2)=2(ab+bc+ca)$에 대입한다.",
    "decisiveStep": "$121-49=72$로 겉넓이를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_LENGTH"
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
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수와 이차방정식 > 허수와 켤레복소수의 성질",
    "tags": [
      "복소수",
      "켤레복소수",
      "실수 조건"
    ],
    "content": "허수 $z$에 대하여 $z+\\dfrac{4}{z}$가 실수일 때, $(z+2)(\\overline{z}+2)-2\\left(z+\\dfrac{4}{z}\\right)$의 값을 구하고 그 과정을 서술하시오. (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [7점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$z+\\dfrac{4}{z}$가 실수이므로 그 켤레복소수와 같다. 즉,\n$z+\\dfrac{4}{z}=\\overline{z}+\\dfrac{4}{\\overline{z}}$이다.\n이항하여 정리하면\n$(z-\\overline{z})+4\\cdot\\dfrac{\\overline{z}-z}{z\\overline{z}}=(z-\\overline{z})\\left(1-\\dfrac{4}{z\\overline{z}}\\right)=0$이다.\n$z$는 허수이므로 $z\\ne\\overline{z}$이고, 따라서 $1-\\dfrac{4}{z\\overline{z}}=0$에서 $z\\overline{z}=4$, 즉 $\\overline{z}=\\dfrac{4}{z}$이다.\n그러므로\n$(z+2)(\\overline{z}+2)-2\\left(z+\\dfrac{4}{z}\\right)=z\\overline{z}+2(z+\\overline{z})+4-2(z+\\overline{z})=4+4=8$이다.",
    "questionPlan": {
      "reason": "켤레복소수 상등을 이용한 실수 조건 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 식 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수 $z$에 대해 $z+\\frac{4}{z}$가 실수임을 $\\alpha=\\overline{\\alpha}$로 식 세워 $z\\overline{z}=4$와 $\\overline{z}=\\frac{4}{z}$를 도출해 소거하는 서술형 심화 문항이다.",
    "primaryMethod": "$z+\\frac{4}{z}=\\overline{z}+\\frac{4}{\\overline{z}}$를 $(z-\\overline{z})(1-\\frac{4}{z\\overline{z}})=0$으로 인수분해해 $z\\overline{z}=4$를 얻는다.",
    "decisiveStep": "$\\overline{z}=\\frac{4}{z}$를 대입해 $2(z+\\overline{z})$가 소거되어 $4+4=8$이 됨을 보인다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IMAGINARY",
      "COND_REAL_VALUE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-022",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "나머지정리와 인수분해 > 삼차다항식의 인수분해와 정수 조건",
    "tags": [
      "인수분해",
      "계수비교",
      "정수 조건"
    ],
    "content": "$a$, $b$가 정수이고 $n$이 $200$ 이하의 자연수일 때, 다항식 $x^3-(ab+16)x+n$ 중에서 $(x-4)(x+a)(x-b)$의 꼴로 인수분해되는 서로 다른 다항식의 개수를 구하고 그 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$(x-4)(x+a)(x-b)$를 전개하면\n$(x-4)\\{x^2+(a-b)x-ab\\}=x^3+(a-b-4)x^2-\\{ab+4(a-b)\\}x+4ab$이다.\n이 식이 $x^3-(ab+16)x+n$과 같으므로 계수를 비교하면\n$a-b-4=0$에서 $a=b+4$이고,\n$n=4ab=4b(b+4)$이다.\n(이때 $ab+4(a-b)=ab+16$이 자동으로 성립한다.)\n$n$이 $200$ 이하의 자연수이므로 $1\\le 4b(b+4)\\le 200$, 즉 $1\\le b(b+4)\\le 50$이다.\n$b$가 정수이므로 $b(b+4)>0$에서 $b\\ge 1$ 또는 $b\\le -5$이다.\n$b=1, 2, 3, 4, 5$일 때 $b(b+4)=5, 12, 21, 32, 45$이므로 $n=20, 48, 84, 128, 180$이고,\n$b\\ge 6$이면 $b(b+4)\\ge 60>50$이다.\n또한 $b=-5, -6, -7, -8, -9$일 때도 $b(b+4)=5, 12, 21, 32, 45$이므로 같은 $n$의 값만 나온다.\n따라서 서로 다른 다항식 $x^3-(ab+16)x+n$의 개수는 $5$이다.",
    "questionPlan": {
      "reason": "삼차식 전개 계수비교와 정수해 개수 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개와 부등식 정수 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식 전개의 $x^2$ 항 소거 조건 $a=b+4$로부터 $n=4b(b+4)$를 이끌어 $200$ 이하 자연수 범위에서 중복 없는 다항식 개수를 세는 최고난도 문항이다.",
    "primaryMethod": "$(x-4)(x+a)(x-b)$를 전개해 $a-b-4=0$과 $n=4b(b+4)$를 얻고 $1\\le b(b+4)\\le 50$을 푼다.",
    "decisiveStep": "$b\\ge 1$과 $b\\le -5$가 같은 $n$ 값 $20, 48, 84, 128, 180$을 생성해 서로 다른 다항식이 $5$개임을 확인한다.",
    "crossConceptKeys": [
      "CC_IDENTITY",
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-017",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 제한된 범위의 도형 최댓값",
    "tags": [
      "이차함수의 최대최소",
      "물받이 활용"
    ],
    "content": "가로 길이가 $20\\text{ cm}$인 직사각형 모양의 철판의 양쪽을 직각으로 구부려서 그림과 같이 단면이 직사각형 모양인 물받이를 만들려고 한다. 물받이의 높이를 $x\\text{ cm}$ ($1\\le x\\le 4$)라 할 때, 단면의 넓이가 최대가 되도록 하는 물받이의 높이와 그때의 단면의 넓이를 각각 구하고, 그 과정을 서술하시오. (단, 철판의 두께는 생각하지 않는다.) [6점]",
    "choices": [],
    "answer": "높이 $4\\text{ cm}$, 넓이 $48\\text{ cm}^2$",
    "solution": "물받이의 높이가 $x\\text{ cm}$ ($1\\le x\\le 4$)이므로 바닥의 가로 길이는 $(20-2x)\\text{ cm}$이다.\n단면의 넓이를 $S(x)\\text{ cm}^2$라 하면\n$S(x)=x(20-2x)=-2x^2+20x=-2(x-5)^2+50$이다.\n이차함수 $S(x)$는 $x=5$에서 최댓값을 가지지만 주어진 범위 $1\\le x\\le 4$에서는 $x$의 값이 커질수록 $S(x)$의 값도 커지므로,\n$x=4$일 때 단면의 넓이가 최대가 된다.\n이때의 최댓값은 $S(4)=4(20-8)=48$이다.\n따라서 구하는 물받이의 높이는 $4\\text{ cm}$, 단면의 넓이는 $48\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_매산여고_1학기_중간_고1_유사3_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "이차함수 표준형과 제한된 범위 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "물받이 단면 넓이 $S(x)=-2(x-5)^2+50$의 꼭짓점 $x=5$가 제한된 범위 $1\\le x\\le 4$ 밖에 있어 구간의 오른쪽 끝 $x=4$에서 최대가 됨을 판정하는 문항이다.",
    "primaryMethod": "$S(x)=-2(x-5)^2+50$을 세우고 축 $x=5$가 범위 $1\\le x\\le 4$ 바깥에 있음을 확인해 $x=4$를 대입한다.",
    "decisiveStep": "$x=4$에서 $S(4)=4\\times 12=48\\text{ cm}^2$가 최대임을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_DOMAIN",
      "COND_POSITIVE_LENGTH"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/20_매산여고_1학기_중간_고1_유사3/q22-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
