window.examTitle = "26_효천고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2026 효천고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_효천고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/26_효천고_1학기_중간_고1_기출c.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 26,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    1,
    4,
    2,
    2,
    3,
    5,
    2,
    2,
    5,
    3,
    4,
    4,
    5,
    3,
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
    "category": "곱셈 공식의 변형",
    "tags": [
      "곱셈 공식",
      "세제곱의 차"
    ],
    "content": "$x-y=3$, $x^3-y^3=63$일 때, $xy$의 값은? [3.0점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "곱셈 공식의 변형에 의하여\n$$x^3-y^3=(x-y)^3+3xy(x-y)$$\n여기에 $x-y=3$, $x^3-y^3=63$을 대입하면\n$$63=3^3+3xy\\cdot 3=27+9xy \\implies 9xy=36 \\implies xy=4$$",
    "questionPlan": {
      "reason": "세제곱의 차와 두 수의 차로부터 두 수의 곱을 역산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식 변형 $x^3-y^3=(x-y)^3+3xy(x-y)$에 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x-y=3$과 $x^3-y^3=63$으로부터 $xy=4$를 역산하게 했다.",
    "primaryMethod": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 주어진 값을 대입한다.",
    "decisiveStep": "$63=27+9xy$에서 $xy=4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 나눗셈",
    "tags": [
      "다항식의 나눗셈",
      "나눗셈 항등식"
    ],
    "content": "다항식 $3x^2+ax+b$를 $x+2$로 나누었을 때의 몫이 $3x-1$이고 나머지가 $-5$일 때, 상수 $a, b$에 대하여 $a-b$의 값은? [3.0점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "나눗셈의 관계식에 의하여\n$$3x^2+ax+b=(x+2)(3x-1)-5=3x^2+5x-2-5=3x^2+5x-7$$\n양변의 계수를 비교하면 $a=5$, $b=-7$이므로\n$$a-b=5-(-7)=12$$",
    "questionPlan": {
      "reason": "일차식으로 나눈 몫과 나머지로부터 원래 다항식의 미정계수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(x+2)(3x-1)-5$를 전개해 계수를 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫 $3x-1$과 나머지 $-5$로 원래 이차식을 복원해 $a-b=12$를 구하게 했다.",
    "primaryMethod": "$(x+2)(3x-1)-5=3x^2+5x-7$을 전개한다.",
    "decisiveStep": "계수 비교로 $a=5, b=-7$을 구해 $a-b=12$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-139",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.0,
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
      "순허수",
      "복소수의 제곱"
    ],
    "content": "다음 복소수 중 제곱한 값 $z^2$이 음의 실수가 되는 것은? (단, $i=\\sqrt{-1}$) [3.0점]",
    "choices": [
      "$\\dfrac{1+i}{1-i}$",
      "$1+i$",
      "$3$",
      "$\\sqrt{2}-i$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$z^2$이 음의 실수가 되려면 복소수 $z$는 순허수여야 한다.\n① $\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$이므로 $z^2=i^2=-1<0$ (음의 실수)\n② $(1+i)^2=2i$ (허수)\n③ $3^2=9>0$ (양의 실수)\n④ $(\\sqrt{2}-i)^2=1-2\\sqrt{2}i$ (허수)\n⑤ $0^2=0$\n따라서 제곱이 음의 실수가 되는 복소수는 ①이다.",
    "questionPlan": {
      "reason": "복소수 z의 제곱이 음의 실수가 될 조건이 순허수임을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모 실수화로 $\\frac{1+i}{1-i}=i$가 순허수임을 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 조건 대신 $z^2<0$이 되는 순허수를 찾게 하고 분모 실수화 형태를 정답으로 배치했다.",
    "primaryMethod": "$z^2<0$이 되려면 $z$가 순허수여야 함을 확인한다.",
    "decisiveStep": "$\\frac{1+i}{1-i}=i$가 순허수이므로 제곱이 $-1$이 됨을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-159",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION_APPLICATION",
    "conceptClusterKey": "H22-C-06-EQUATION_APPLICATION",
    "category": "삼차방정식의 켤레근",
    "tags": [
      "무리근의 켤레근",
      "근과 계수의 관계"
    ],
    "content": "삼차방정식 $ax^3+bx^2+cx-10=0$의 두 근이 $-1$, $2-\\sqrt{3}$일 때, 유리수 $a, b, c$에 대하여 $a+b+c$의 값은? [3.5점]",
    "choices": [
      "$20$",
      "$30$",
      "$40$",
      "$50$",
      "$60$"
    ],
    "answer": "④",
    "solution": "삼차방정식의 계수 $a, b, c, -10$이 모두 유리수이고 한 근이 $2-\\sqrt{3}$이므로, 켤레근 $2+\\sqrt{3}$도 이 방정식의 근이다.\n따라서 세 근이 $-1$, $2-\\sqrt{3}$, $2+\\sqrt{3}$이므로\n$$ax^3+bx^2+cx-10=a(x+1)\\{x-(2-\\sqrt{3})\\}\\{x-(2+\\sqrt{3})\\}$$\n$$=a(x+1)(x^2-4x+1)=a(x^3-3x^2-3x+1)$$\n상수항을 비교하면 $a=-10$이다.\n그러므로 $ax^3+bx^2+cx-10=-10x^3+30x^2+30x-10$이므로 $a=-10, b=30, c=30$이고\n$$a+b+c=-10+30+30=50$$",
    "questionPlan": {
      "reason": "유리계수 삼차방정식의 켤레무리근을 이용해 방정식을 복원하고 계수 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 근 $-1, 2\\pm\\sqrt{3}$으로 인수를 세워 상수항 $-10$에서 $a=-10$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $-10$과 두 근 $-1, 2-\\sqrt{3}$으로 $a=-10, b=30, c=30$을 결정하게 했다.",
    "primaryMethod": "유리계수이므로 $2+\\sqrt{3}$도 근임을 이용해 $a(x+1)(x^2-4x+1)$을 전개한다.",
    "decisiveStep": "상수항 $a=-10$에서 $b=30, c=30$을 얻어 $a+b+c=50$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-176",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해의 활용",
    "tags": [
      "세제곱의 합 인수분해",
      "수의 계산"
    ],
    "content": "$\\dfrac{2027^3+1}{2026\\times 2027+1}$의 값은? [3.5점]",
    "choices": [
      "$2027$",
      "$2028$",
      "$2029$",
      "$2030$",
      "$2031$"
    ],
    "answer": "②",
    "solution": "$x=2027$이라 두면 $2026=x-1$이므로\n$$\\dfrac{2027^3+1}{2026\\times 2027+1}=\\dfrac{x^3+1}{(x-1)x+1}=\\dfrac{(x+1)(x^2-x+1)}{x^2-x+1}=x+1$$\n따라서 구하는 값은 $2027+1=2028$이다.",
    "questionPlan": {
      "reason": "큰 수의 세제곱 합 분수식을 문자로 치환해 인수분해로 약분하는 순수 연산 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=2027$ 치환 후 $\\frac{(x+1)(x^2-x+1)}{x^2-x+1}=x+1$로 약분하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 수를 $2027$로 바꾸고 분모를 $2026\\times 2027+1$로 변형해 $2028$을 구하게 했다.",
    "primaryMethod": "$x=2027$로 치환해 분자 $x^3+1=(x+1)(x^2-x+1)$을 인수분해한다.",
    "decisiveStep": "분모 $x^2-x+1$을 약분해 $2027+1=2028$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-151",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나머지정리와 곱셈 공식",
    "tags": [
      "합차 공식",
      "나머지정리"
    ],
    "content": "두 다항식 $f(x), g(x)$가 다음 조건을 만족시킨다. [3.5점]<br>(가) $f(x)+g(x)=3$<br>(나) $\\{f(x)\\}^2-\\{g(x)\\}^2=3x^2+6x-9$<br>다항식 $f(x)g(x)$를 $x-2$로 나누었을 때의 나머지는?",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "②",
    "solution": "조건 (나)의 좌변을 인수분해하면\n$$\\{f(x)+g(x)\\}\\{f(x)-g(x)\\}=3x^2+6x-9$$\n조건 (가)에서 $f(x)+g(x)=3$이므로\n$$3\\{f(x)-g(x)\\}=3x^2+6x-9 \\implies f(x)-g(x)=x^2+2x-3$$\n다항식 $f(x)g(x)$를 $x-2$로 나누었을 때의 나머지는 $f(2)g(2)$이므로 $x=2$를 대입하면\n$f(2)+g(2)=3$, $f(2)-g(2)=4+4-3=5$\n따라서 $f(2)=4, g(2)=-1$이므로 $f(2)g(2)=4\\cdot(-1)=-4$이다.",
    "questionPlan": {
      "reason": "합과 제곱차로부터 두 다항식의 차를 구한 뒤 나머지정리로 함숫값의 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합차 공식으로 $f(x)-g(x)=x^2+2x-3$을 구해 $x=2$를 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합 $f(x)+g(x)=3$과 제곱차 조건에서 $f(2)g(2)=-4$를 구하게 했다.",
    "primaryMethod": "$\\{f(x)\\}^2-\\{g(x)\\}^2=3\\{f(x)-g(x)\\}$에서 $f(x)-g(x)=x^2+2x-3$을 얻는다.",
    "decisiveStep": "$x=2$를 대입해 $f(2)=4, g(2)=-1$을 구하고 곱 $-4$를 계산한다.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "공통인수",
    "tags": [
      "사차식 인수분해",
      "공통인수"
    ],
    "content": "두 다항식 $P(x)=2x^4+x^3-x^2-4x+2$, $Q(x)=x^4+2x^3-2x^2-8x-8$을 각각 인수분해하였을 때, 공통인 인수로 옳은 것은? [3.6점]",
    "choices": [
      "$x-1$",
      "$x+2$",
      "$x^2+2x+2$",
      "$x^2-2x+2$",
      "$2x-1$"
    ],
    "answer": "③",
    "solution": "$P(x)=2x^4+x^3-x^2-4x+2$에서 $P(1)=2+1-1-4+2=0$, $P\\left(\\dfrac{1}{2}\\right)=\\dfrac{1}{8}+\\dfrac{1}{8}-\\dfrac{1}{4}-2+2=0$이므로 $P(x)$는 $(x-1)(2x-1)=2x^2-3x+1$을 인수로 갖는다.\n나눗셈을 하면\n$$P(x)=(2x^2-3x+1)(x^2+2x+2)=(x-1)(2x-1)(x^2+2x+2)$$\n한편 $Q(x)=x^4+2x^3-2x^2-8x-8$에서 $Q(2)=16+16-8-16-8=0$, $Q(-2)=16-16-8+16-8=0$이므로 $Q(x)$는 $(x-2)(x+2)=x^2-4$를 인수로 갖는다.\n나눗셈을 하면\n$$Q(x)=(x^2-4)(x^2+2x+2)=(x-2)(x+2)(x^2+2x+2)$$\n따라서 두 다항식 $P(x), Q(x)$의 공통인 인수는 $x^2+2x+2$이다.",
    "questionPlan": {
      "reason": "두 사차다항식을 각각 인수분해하여 공통인 이차인수를 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리로 각 사차식을 분해해 공통인수 $x^2+2x+2$를 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차인수 대신 기약이차식 $x^2+2x+2$가 공통인수가 되도록 두 사차식을 설계했다.",
    "primaryMethod": "인수정리로 $P(x)=(x-1)(2x-1)(x^2+2x+2)$와 $Q(x)=(x-2)(x+2)(x^2+2x+2)$로 인수분해한다.",
    "decisiveStep": "두 다항식의 공통인 인수 $x^2+2x+2$를 찾는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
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
    "category": "항등식의 계수 합",
    "tags": [
      "항등식",
      "수치대입법"
    ],
    "content": "실수 $a_0, a_1, \\dots, a_9$에 대하여 등식 $x^9=a_0(x+1)^9+a_1(x+1)^8+\\cdots+a_8(x+1)+a_9$가 $x$에 대한 항등식일 때, $a_1+a_3+a_5+a_7+a_9$의 값은? [3.6점]",
    "choices": [
      "$-512$",
      "$-64$",
      "$-128$",
      "$128$",
      "$-256$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식의 양변에 $x=0$을 대입하면\n$$0=a_0+a_1+a_2+\\cdots+a_8+a_9 \\quad \\cdots\\text{ ①}$$\n양변에 $x=-2$를 대입하면\n$$(-2)^9=-a_0+a_1-a_2+\\cdots+a_8-a_9 \\quad \\cdots\\text{ ②}$$\n①과 ②를 변끼리 더하면\n$$-512=2(a_1+a_3+a_5+a_7+a_9)$$\n따라서 $a_1+a_3+a_5+a_7+a_9=-256$이다.",
    "questionPlan": {
      "reason": "거듭제곱 항등식에 x=0과 x=-2를 대입해 홀수 번째 계수의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 식을 더해 짝수 첨자 항을 소거하고 홀수 첨자 합 $-256$을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$9$차식과 $(x+1)$ 거듭제곱 전개를 사용해 홀수 첨자 계수 합 $-256$을 구하게 했다.",
    "primaryMethod": "항등식에 $x=0$과 $x=-2$를 대입해 두 식을 얻는다.",
    "decisiveStep": "두 식을 더하여 $2(a_1+a_3+a_5+a_7+a_9)=-512$에서 $-256$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-141",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.6,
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
    "category": "이차함수와 직선",
    "tags": [
      "이차함수와 직선의 위치 관계",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-5x+7$의 그래프와 직선 $y=-x+k$가 만나지 않도록 하는 실수 $k$의 값의 범위는? [3.6점]",
    "choices": [
      "$k<2$",
      "$k<3$",
      "$k\\le 3$",
      "$k>3$",
      "$k\\ge 3$"
    ],
    "answer": "②",
    "solution": "이차함수 $y=x^2-5x+7$의 그래프와 직선 $y=-x+k$가 만나지 않으려면 이차방정식 $x^2-5x+7=-x+k$, 즉 $x^2-4x+7-k=0$이 허근을 가져야 한다.\n따라서 판별식 $D<0$이므로\n$$\\dfrac{D}{4}=(-2)^2-(7-k)=k-3<0 \\implies k<3$$",
    "questionPlan": {
      "reason": "이차함수와 직선이 만나지 않을 조건을 판별식 D<0으로 푸는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립방정식 $x^2-4x+7-k=0$의 판별식 $D/4=k-3<0$을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "만나지 않을 조건($D<0$)과 음의 기울기 직선 $y=-x+k$로 $k<3$을 구하게 했다.",
    "primaryMethod": "연립방정식 $x^2-4x+7-k=0$을 세운다.",
    "decisiveStep": "판별식 $D/4=k-3<0$에서 $k<3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-167",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 완전제곱식",
    "tags": [
      "항등식",
      "완전제곱식"
    ],
    "content": "최고차항의 계수가 양수인 다항식 $P(x)$가 모든 실수 $x$에 대하여 $\\{P(x)\\}^2=x^4+10x^3+17x^2-20x+4-4xP(x)$를 만족시킬 때, $P(2)$의 값은? [3.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$-4xP(x)$를 좌변으로 이항하고 양변에 $4x^2$을 더하면\n$$\\{P(x)\\}^2+4xP(x)+4x^2=x^4+10x^3+21x^2-20x+4$$\n$$\\{P(x)+2x\\}^2=(x^2+5x-2)^2$$\n따라서 $P(x)+2x=x^2+5x-2$ 또는 $P(x)+2x=-(x^2+5x-2)$이다.\n$P(x)$의 최고차항의 계수가 양수이므로\n$$P(x)+2x=x^2+5x-2 \\implies P(x)=x^2+3x-2$$\n그러므로 $P(2)=2^2+3\\cdot 2-2=8$이다.",
    "questionPlan": {
      "reason": "양변에 4x^2을 더해 완전제곱식을 만들어 다항식 P(x)를 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\{P(x)+2x\\}^2=(x^2+5x-2)^2$에서 최고차항 양수 조건으로 $P(x)$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 $4x^2$을 보태 완전제곱식을 만든 뒤 $P(2)=8$을 계산하게 했다.",
    "primaryMethod": "양변에 $4x^2$을 더해 $\\{P(x)+2x\\}^2=(x^2+5x-2)^2$으로 변형한다.",
    "decisiveStep": "최고차항 계수가 양수이므로 $P(x)=x^2+3x-2$를 구해 $P(2)=8$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER",
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "사차방정식의 허근",
    "tags": [
      "치환을 이용한 사차방정식",
      "허근"
    ],
    "content": "방정식 $(x^2-2x)(x^2-4x+3)=48$의 한 허근을 $\\omega$라 할 때, $\\omega^2-3\\omega+5$의 값은? [3.8점]",
    "choices": [
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "좌변을 인수분해하여 다시 짝을 지으면\n$$x(x-2)(x-1)(x-3)=\\{x(x-3)\\}\\{(x-1)(x-2)\\}=(x^2-3x)(x^2-3x+2)=48$$\n$t=x^2-3x$라 두면 $t(t+2)-48=0 \\implies t^2+2t-48=0 \\implies (t+8)(t-6)=0$이다.\n따라서 $x^2-3x+8=0$ 또는 $x^2-3x-6=0$이다.\n$x^2-3x-6=0$은 $D=9+24=33>0$이므로 실근을 갖고, $x^2-3x+8=0$은 $D=9-32=-23<0$이므로 허근을 갖는다.\n따라서 허근 $\\omega$는 $\\omega^2-3\\omega+8=0$, 즉 $\\omega^2-3\\omega=-8$을 만족시키므로\n$$\\omega^2-3\\omega+5=-8+5=-3$$",
    "questionPlan": {
      "reason": "인수 재조합 치환으로 사차방정식을 푼 뒤 허근이 속한 이차식 값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x(x-3)=t$ 치환 후 판별식으로 허근 방정식 $x^2-3x+8=0$을 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 후 $x(x-3)$과 $(x-1)(x-2)$로 재짝짓기해 허근 $\\omega^2-3\\omega+5=-3$을 구하게 했다.",
    "primaryMethod": "$x(x-3)=t$로 치환해 $(t+8)(t-6)=0$을 얻고 허근이 $x^2-3x+8=0$에서 나옴을 확인한다.",
    "decisiveStep": "$\\omega^2-3\\omega=-8$을 대입해 $\\omega^2-3\\omega+5=-3$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-173",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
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
      "이차방정식 작성",
      "역수 제곱근"
    ],
    "content": "이차방정식 $2x^2-8x+3=0$의 두 근을 $\\alpha, \\beta$라 할 때, $x^2$의 계수가 $9$이고 $\\dfrac{1}{\\alpha^2}, \\dfrac{1}{\\beta^2}$을 두 근으로 하는 이차방정식은? [3.8점]",
    "choices": [
      "$9x^2-52x-4=0$",
      "$9x^2-46x+4=0$",
      "$9x^2-52x+4=0$",
      "$9x^2+52x+4=0$",
      "$9x^2-48x+4=0$"
    ],
    "answer": "③",
    "solution": "이차방정식 $2x^2-8x+3=0$에서 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=4, \\quad \\alpha\\beta=\\dfrac{3}{2}$$\n두 수 $\\dfrac{1}{\\alpha^2}, \\dfrac{1}{\\beta^2}$의 합과 곱을 구하면\n$$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=\\dfrac{16-3}{\\frac{9}{4}}=\\dfrac{52}{9}, \\quad \\dfrac{1}{\\alpha^2}\\cdot\\dfrac{1}{\\beta^2}=\\dfrac{1}{\\frac{9}{4}}=\\dfrac{4}{9}$$\n따라서 $x^2$의 계수가 $9$인 이차방정식은\n$$9\\left(x^2-\\dfrac{52}{9}x+\\dfrac{4}{9}\\right)=0 \\implies 9x^2-52x+4=0$$",
    "questionPlan": {
      "reason": "근과 계수의 관계로 역수 제곱을 두 근으로 하는 이차방정식을 작성하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\alpha+\\beta=4, \\alpha\\beta=\\frac{3}{2}$으로 합 $\\frac{52}{9}$와 곱 $\\frac{4}{9}$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2x^2-8x+3=0$의 두 근에 대해 $\\frac{1}{\\alpha^2}, \\frac{1}{\\beta^2}$을 두 근으로 하는 방정식 $9x^2-52x+4=0$을 구하게 했다.",
    "primaryMethod": "$\\alpha+\\beta=4, \\alpha\\beta=\\frac{3}{2}$으로 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}=\\frac{52}{9}$와 곱 $\\frac{4}{9}$를 구한다.",
    "decisiveStep": "$x^2$ 계수 $9$를 곱해 $9x^2-52x+4=0$을 작성한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "삼차방정식의 허근의 성질",
    "tags": [
      "x^3=1의 허근",
      "켤레근"
    ],
    "content": "방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, &lt;보기&gt;에서 옳은 것의 개수는? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [3.8점]<br>&lt;보기&gt;<br>ㄱ. $\\omega^2+\\omega+1=0$ &nbsp;&nbsp; ㄴ. $\\omega+\\overline{\\omega}=1$ &nbsp;&nbsp; ㄷ. $\\omega^2=\\overline{\\omega}$<br>ㄹ. $\\dfrac{1}{\\omega}=\\overline{\\omega}$ &nbsp;&nbsp; ㅁ. $\\omega^{10}+\\omega^5+1=0$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$\\omega$는 $x^3-1=(x-1)(x^2+x+1)=0$의 한 허근이므로 $\\omega^3=1$, $\\omega^2+\\omega+1=0$이고, $\\overline{\\omega}$도 $x^2+x+1=0$의 근이다.\nㄱ. $\\omega^2+\\omega+1=0$ (참)\nㄴ. 근과 계수의 관계에서 $\\omega+\\overline{\\omega}=-1$이므로 거짓이다.\nㄷ. $\\omega\\overline{\\omega}=1$이고 $\\omega^3=1$이므로 $\\overline{\\omega}=\\dfrac{1}{\\omega}=\\omega^2$ (참)\nㄹ. $\\omega\\overline{\\omega}=1$이므로 $\\dfrac{1}{\\omega}=\\overline{\\omega}$ (참)\nㅁ. $\\omega^3=1$이므로 $\\omega^{10}+\\omega^5+1=\\omega+\\omega^2+1=0$ (참)\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ, ㅁ의 $4$개이다.",
    "questionPlan": {
      "reason": "x^3=1의 허근 성질 5개 명제의 참·거짓을 판별해 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "ㄱ, ㄷ, ㄹ, ㅁ이 참이고 ㄴ은 부호가 반대임을 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$의 허근에 대한 5개 보기 명제를 새롭게 구성해 참인 명제 $4$개를 판별하게 했다.",
    "primaryMethod": "$\\omega^3=1, \\omega^2+\\omega+1=0$과 $\\omega+\\overline{\\omega}=-1, \\omega\\overline{\\omega}=1$을 적용한다.",
    "decisiveStep": "ㄱ, ㄷ, ㄹ, ㅁ 4개가 참이고 ㄴ만 거짓임을 확인한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE",
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.8,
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
    "category": "복소수와 이차방정식",
    "tags": [
      "켤레복소수 근",
      "실계수 이차방정식"
    ],
    "content": "$0$이 아닌 복소수 $z$에 대하여 다음 두 조건을 모두 만족시키는 두 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]<br>(가) $z-4$는 이차방정식 $x^2-ax+16=0$의 한 근이다.<br>(나) $z-4i$는 이차방정식 $x^2-bx+16=0$의 한 근이다.",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$z=u+vi$ ($u, v$는 실수, $(u, v)\\neq(0, 0)$)라 두자.\n만약 $v=0$이면 $z=u$ ($u\\neq 0$)이고 조건 (나)의 $z-4i=u-4i$는 허근이므로 실계수 방정식의 두 근의 곱에서 $u^2+16=16 \\implies u=0$이 되어 모순이다.\n또 $u=0$이면 $z=vi$ ($v\\neq 0$)이고 조건 (가)의 $z-4=-4+vi$는 허근이므로 $16+v^2=16 \\implies v=0$이 되어 모순이다.\n따라서 $u\\neq 0, v\\neq 0$이다.\n(i) 조건 (가)에서 $z-4=(u-4)+vi$는 $v\\neq 0$인 허근이므로 켤레근 $(u-4)-vi$도 $x^2-ax+16=0$의 근이다.\n따라서 두 근의 합과 곱에서 $a=2(u-4)$, $(u-4)^2+v^2=16$이다.\n(ii) 조건 (나)에서 $z-4i=u+(v-4)i$에 대하여:\n- 만약 $v=4$이면 $z-4i=u$는 실근이므로 $u^2-bu+16=0$에서 $b=u+\\dfrac{16}{u}$인데, 위 식 $(u-4)^2+16=16$에서 $u=4$를 얻는다.\n- 만약 $v\\neq 4$이면 $u+(v-4)i$는 허근이므로 $u^2+(v-4)^2=16$이고, $(u-4)^2+v^2=16$과 연립해 빼면 $-8u+8v=0 \\implies u=v$이다.\n그러면 $2u^2-8u=0 \\implies u=4$ ($u\\neq 0$이므로), 따라서 $v=4$가 되어 위 경우와 일치한다.\n그러므로 $z=4+4i$로 유일하며, $a=2(4-4)=0$, $x^2-bx+16=0$은 $x=4$를 근으로 가지므로 $16-4b+16=0 \\implies b=8$이다.\n따라서 $a+b=0+8=8$이다.",
    "questionPlan": {
      "reason": "두 평행이동된 복소수가 각각 실계수 이차방정식의 근이 되는 조건으로 z와 a+b를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$z=u+vi$의 실수·허수부 경계를 판별하고 $u=v=4$를 도출해 $a=0, b=8$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $16$과 $z-4, z-4i$ 조건으로 $z=4+4i$가 유일 결정되어 $a+b=8$이 되게 했다.",
    "primaryMethod": "$z=u+vi$로 두어 $u\\neq 0, v\\neq 0$임을 보이고 $(u-4)^2+v^2=16$을 세운다.",
    "decisiveStep": "$v=4, u=4$를 구해 $a=0, b=8$에서 $a+b=8$을 계산한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE",
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-164",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "category": "이차함수의 그래프와 근",
    "tags": [
      "이차함수의 평행이동",
      "근과 계수의 관계"
    ],
    "content": "그림과 같이 이차함수 $y=f(x)$의 그래프가 $x$축과 두 점 $(1, 0), (4, 0)$에서 만날 때, $x$에 대한 이차방정식 $f(x-a)=0$의 서로 다른 두 실근의 곱이 $a^2+a+12$가 되도록 하는 상수 $a$의 값은? [4.0점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 170\" width=\"240\" height=\"170\" style=\"display:block;margin:8px 0;max-width:100%;height:auto;\"><line x1=\"20\" y1=\"115\" x2=\"225\" y2=\"115\" stroke=\"#444\" stroke-width=\"1.2\"/><line x1=\"55\" y1=\"15\" x2=\"55\" y2=\"155\" stroke=\"#444\" stroke-width=\"1.2\"/><path d=\"M 65 30 Q 125 185 185 30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><circle cx=\"92\" cy=\"115\" r=\"2.6\" fill=\"#111\"/><circle cx=\"158\" cy=\"115\" r=\"2.6\" fill=\"#111\"/><text x=\"220\" y=\"109\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">x</text><text x=\"60\" y=\"24\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">y</text><text x=\"43\" y=\"128\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"86\" y=\"131\" font-size=\"12\" font-family=\"serif\">1</text><text x=\"155\" y=\"131\" font-size=\"12\" font-family=\"serif\">4</text><text x=\"178\" y=\"42\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">y=f(x)</text></svg>",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $f(x)=0$의 두 실근이 $1, 4$이므로 방정식 $f(x-a)=0$의 두 실근은 $x-a=1$ 또는 $x-a=4$, 즉 $x=a+1, a+4$이다.\n두 실근의 곱이 $a^2+a+12$이므로\n$$(a+1)(a+4)=a^2+a+12$$\n$$a^2+5a+4=a^2+a+12 \\implies 4a=8 \\implies a=2$$",
    "questionPlan": {
      "diagramType": "PARABOLA_X_INTERCEPTS",
      "xIntercepts": [
        1,
        4
      ],
      "opens": "up",
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "그래프에서 읽은 x절편 $1, 4$로 $f(x-a)=0$의 두 근 $a+1, a+4$를 세우는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편을 $(1, 0), (4, 0)$으로 바꾸고 $f(x-a)=0$의 두 근의 곱이 $a^2+a+12$일 때 $a=2$를 구하게 했다.",
    "primaryMethod": "그래프에서 $f(x)=0$의 두 근이 $1, 4$임을 읽어 $f(x-a)=0$의 두 근 $a+1, a+4$를 구한다.",
    "decisiveStep": "$(a+1)(a+4)=a^2+a+12$를 풀어 $a=2$를 구한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-162",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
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
    "category": "다항식의 항등식 추론",
    "tags": [
      "함수방정식형 다항식",
      "보기 진위 판별"
    ],
    "content": "다항식 $f(x)$가 모든 실수 $x$에 대하여 등식 $f(x)f(-x)=f(x^2)$을 만족시킬 때, &lt;보기&gt;에서 옳은 것의 개수는? [4.2점]<br>&lt;보기&gt;<br>ㄱ. $f(0)$은 $0$ 또는 $1$이다.<br>ㄴ. $f(1)=0$이면 $f(x)$는 $x^2-1$로 나누어떨어진다.<br>ㄷ. $f(1)\\neq 0$이면 $f(-1)=1$이다.<br>ㄹ. 일차다항식 $f(x)$는 존재하지 않는다.<br>ㅁ. 최고차항의 계수가 $1$인 이차다항식 $f(x)$는 $4$개이다.",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "ㄱ. $x=0$을 대입하면 $\\{f(0)\\}^2=f(0) \\implies f(0)=0$ 또는 $f(0)=1$이다. (참)\nㄴ. $f(x)=1-x$이면 $f(x)f(-x)=1-x^2=f(x^2)$이고 $f(1)=0$이지만 $f(-1)=2$이므로 $x^2-1$로 나누어떨어지지 않는다. (거짓)\nㄷ. $x=1$을 대입하면 $f(1)f(-1)=f(1)$이다. $f(1)\\neq 0$이므로 양변을 $f(1)$로 나누면 $f(-1)=1$이다. (참)\nㄹ. $f(x)=ax+b$ ($a\\neq 0$)라 하면 $(ax+b)(-ax+b)=ax^2+b \\implies -a^2x^2+b^2=ax^2+b$이다. $-a^2=a$에서 $a=-1$이고 $b^2=b$에서 $b=0$ 또는 $b=1$이므로 $f(x)=-x$ 또는 $f(x)=-x+1$이 존재한다. (거짓)\nㅁ. $f(x)=x^2+ax+b$라 하면 $(x^2+ax+b)(x^2-ax+b)=x^4+ax^2+b \\implies x^4+(2b-a^2)x^2+b^2=x^4+ax^2+b$이다. $b^2=b$에서 $b=0$ 또는 $b=1$이다.\n(1) $b=0$일 때: $-a^2=a \\implies a=0, -1$ ($2$개)\n(2) $b=1$일 때: $2-a^2=a \\implies a^2+a-2=0 \\implies a=1, -2$ ($2$개)\n따라서 총 $4$개이다. (참)\n그러므로 옳은 것은 ㄱ, ㄷ, ㅁ의 $3$개이다.",
    "questionPlan": {
      "reason": "항등식 f(x)f(-x)=f(x^2)을 만족시키는 다항식의 차수와 근의 성질을 판별하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "반례 $f(x)=x^2-2x$, $f(x)=-x$를 들어 ㄴ, ㄹ이 거짓임을 보이고 ㄱ, ㄷ, ㅁ이 참임을 증명하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄴ·ㄹ에 정교한 반례($f(x)=x^2-2x$, $f(x)=-x$)를 배치해 $3$개 참을 골라내게 했다.",
    "primaryMethod": "$x=0, 1$ 대입으로 ㄱ, ㄷ을 확인하고 $f(x)=x^2-2x, -x$로 ㄴ, ㄹ의 반례를 찾는다.",
    "decisiveStep": "이차식 계수 비교로 $(a, b)=(0,0), (-1,0), (1,1), (-2,1)$의 $4$개를 구해 ㅁ이 참임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.2,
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
      "이차함수의 이동 구간",
      "최대·최소"
    ],
    "content": "이차함수 $f(x)=(x-3)^2-4$ ($k\\le x\\le k+2$)의 최댓값이 $5$, 최솟값이 $-3$이 되도록 하는 모든 실수 $k$의 값의 합은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$f(x)=(x-3)^2-4$의 그래프는 아래로 볼록하고 꼭짓점은 $(3, -4)$이다.\n구간 $k\\le x\\le k+2$에서 최솟값이 $-3>-4$이므로 꼭짓점의 $x$좌표 $3$은 이 구간에 포함되지 않는다.\n(i) $k+2<3$, 즉 $k<1$일 때: 구간에서 $f(x)$는 감소하므로 최솟값은 $f(k+2)=(k-1)^2-4=-3 \\implies (k-1)^2=1$이다.\n$k<1$이므로 $k-1=-1 \\implies k=0$이다. 이때 $0\\le x\\le 2$에서 최댓값은 $f(0)=9-4=5$로 조건을 만족시킨다.\n(ii) $k>3$일 때: 구간에서 $f(x)$는 증가하므로 최솟값은 $f(k)=(k-3)^2-4=-3 \\implies (k-3)^2=1$이다.\n$k>3$이므로 $k-3=1 \\implies k=4$이다. 이때 $4\\le x\\le 6$에서 최댓값은 $f(6)=9-4=5$로 조건을 만족시킨다.\n따라서 모든 실수 $k$의 값의 합은 $0+4=4$이다.",
    "questionPlan": {
      "reason": "꼭짓점이 구간 밖에 있을 때 이차함수의 최댓값·최솟값 조건으로 k의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최솟값 $-3>-4$로부터 $k+2<3$ 또는 $k>3$으로 경우를 나누어 $k=0, 4$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 함숫값 $-4$보다 큰 최솟값 $-3$ 조건으로 구간이 축 좌우에 놓이는 $k=0, 4$를 찾게 했다.",
    "primaryMethod": "최솟값이 $-3>-4$이므로 $k+2<3$ 또는 $k>3$임을 확인한다.",
    "decisiveStep": "각 구간에서 $k=0$과 $k=4$를 구하고 최댓값 $5$ 성립을 확인해 합 $4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 기하적 성질",
    "tags": [
      "이차함수의 그래프",
      "평행선과 넓이"
    ],
    "content": "그림과 같이 최고차항의 계수가 $1$인 이차함수 $y=f(x)$의 그래프가 $x$축과 두 점 $A(1, 0), B(a, 0)$ ($a>1$)에서 만난다. 이 이차함수의 그래프의 꼭짓점을 $P$, 점 $A$를 지나고 직선 $PB$에 평행한 직선이 $y=f(x)$의 그래프와 만나는 점 중 $A$가 아닌 점을 $Q$, 점 $Q$에서 $x$축에 내린 수선의 발을 $R$이라 하자. 직선 $PB$의 기울기를 $m$이라 할 때, &lt;보기&gt;에서 옳은 것만 있는 대로 고른 것은? [4.3점]<br>&lt;보기&gt;<br>ㄱ. $f(5)=4(5-a)$<br>ㄴ. 두 점 $Q, R$의 $x$좌표는 $m+a$이다.<br>ㄷ. 삼각형 $BQR$의 넓이가 $12$일 때, $a=5$이다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 210\" width=\"280\" height=\"210\" style=\"display:block;margin:8px 0;max-width:100%;height:auto;\"><line x1=\"20\" y1=\"125\" x2=\"265\" y2=\"125\" stroke=\"#444\" stroke-width=\"1.2\"/><line x1=\"45\" y1=\"15\" x2=\"45\" y2=\"195\" stroke=\"#444\" stroke-width=\"1.2\"/><path d=\"M 55 30 Q 125 225 215 20\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><line x1=\"125\" y1=\"162\" x2=\"170\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"70\" y1=\"133\" x2=\"215\" y2=\"42\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"202\" y1=\"50\" x2=\"202\" y2=\"125\" stroke=\"#666\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><polyline points=\"194,125 194,117 202,117\" fill=\"none\" stroke=\"#666\" stroke-width=\"1.1\"/><circle cx=\"82\" cy=\"125\" r=\"2.6\" fill=\"#111\"/><circle cx=\"170\" cy=\"125\" r=\"2.6\" fill=\"#111\"/><circle cx=\"126\" cy=\"162\" r=\"2.6\" fill=\"#111\"/><circle cx=\"202\" cy=\"50\" r=\"2.6\" fill=\"#2563eb\"/><circle cx=\"202\" cy=\"125\" r=\"2.6\" fill=\"#111\"/><text x=\"260\" y=\"119\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">x</text><text x=\"50\" y=\"24\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">y</text><text x=\"33\" y=\"138\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"72\" y=\"118\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"162\" y=\"118\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"122\" y=\"178\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">P</text><text x=\"206\" y=\"54\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">Q</text><text x=\"200\" y=\"140\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">R</text></svg>",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ"
    ],
    "answer": "①",
    "solution": "최고차항의 계수가 $1$이고 $x$절편이 $1, a$이므로 $f(x)=(x-1)(x-a)$이다.\nㄱ. $f(5)=(5-1)(5-a)=4(5-a)$ (참)\nㄴ. 꼭짓점 $P$의 좌표는 $\\left(\\dfrac{a+1}{2}, -\\dfrac{(a-1)^2}{4}\\right)$이므로 직선 $PB$의 기울기 $m$은\n$$m=\\dfrac{0-\\left(-\\dfrac{(a-1)^2}{4}\\right)}{a-\\dfrac{a+1}{2}}=\\dfrac{\\dfrac{(a-1)^2}{4}}{\\dfrac{a-1}{2}}=\\dfrac{a-1}{2}$$\n점 $A(1, 0)$을 지나고 기울기가 $m$인 직선의 방정식은 $y=m(x-1)$이다.\n이 직선과 $y=f(x)$의 교점의 $x$좌표는 $(x-1)(x-a)=m(x-1)$에서 $x=1$ 또는 $x=m+a$이므로\n점 $Q$와 점 $R$의 $x$좌표는 $m+a$이다. (참)\nㄷ. $a=2m+1$이므로 $\\overline{BR}=(m+a)-a=m$이고, $\\overline{QR}=m(m+a-1)=m(m+2m)=3m^2$이다.\n따라서 삼각형 $BQR$의 넓이는 $\\dfrac{1}{2}\\cdot m\\cdot 3m^2=\\dfrac{3}{2}m^3=12 \\implies m^3=8 \\implies m=2$이다.\n그러므로 $a=2\\cdot 2+1=5$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "diagramType": "PARABOLA_VERTEX_PARALLEL_TRIANGLE",
      "xIntercepts": [
        "A(1,0)",
        "B(a,0)"
      ],
      "vertex": "P",
      "parallelLine": "AQ || PB",
      "foot": "R on x-axis from Q",
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "기울기 $m=\\frac{a-1}{2}$을 구해 $Q$의 x좌표 $m+a$와 넓이 $\\frac{3}{2}m^3=12$를 푸는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 $BQR$의 넓이를 $12$로 설정해 $m=2, a=5$를 도출하게 하고 ㄱ, ㄴ, ㄷ 모두 참인 종합 추론 문항으로 구성했다.",
    "primaryMethod": "$f(x)=(x-1)(x-a)$에서 직선 $PB$의 기울기 $m=\\frac{a-1}{2}$과 $Q$의 $x$좌표 $m+a$를 구한다.",
    "decisiveStep": "넓이 $\\frac{3}{2}m^3=12$에서 $m=2, a=5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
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
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "인수정리",
    "tags": [
      "단답형",
      "인수정리"
    ],
    "content": "[단답형 1] 다항식 $P(x)=2x^3+3x^2-kx-4$가 $x+2$로 나누어떨어질 때, 실수 $k$의 값을 구하시오. [3.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$P(x)$가 $x+2$로 나누어떨어지므로 인수정리에 의하여 $P(-2)=0$이다.\n$$P(-2)=2(-2)^3+3(-2)^2-k(-2)-4=-16+12+2k-4=2k-8=0$$\n따라서 $k=4$이다.",
    "questionPlan": {
      "reason": "인수정리 P(-2)=0으로 일차항 미정계수를 구하는 단답형 기본 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P(-2)=2k-8=0$을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리 $P(-2)=0$으로 $k=4$를 구하게 했다.",
    "primaryMethod": "인수정리 $P(-2)=0$을 세운다.",
    "decisiveStep": "$2k-8=0$에서 $k=4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-144",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "조립제법",
    "tags": [
      "단답형",
      "조립제법",
      "일차식 나눗셈"
    ],
    "content": "[단답형 2] 다항식 $4x^4-2x^3+8x^2-8x+3$을 $4x-2$로 나누었을 때의 몫과 나머지를 조립제법을 이용하여 구하고자 한다. [4.0점]<br>(1) 조립제법에서 왼쪽 나누는 수 자리에 들어갈 알맞은 수를 구하시오. (1.0점)<br>(2) 다항식 $4x^4-2x^3+8x^2-8x+3$을 $4x-2$로 나누었을 때의 몫과 나머지를 각각 구하시오. (3.0점)",
    "choices": [],
    "answer": "(1) $\\dfrac{1}{2}$ (2) 몫: $x^3+2x-1$, 나머지: $1$",
    "solution": "(1) $4x-2=0$을 만족시키는 $x=\\dfrac{1}{2}$이 조립제법의 왼쪽 나누는 수 자리에 들어간다.\n(2) $x=\\dfrac{1}{2}$로 조립제법을 실행하면 몫이 $4x^3+8x-4$, 나머지가 $1$이므로\n$$4x^4-2x^3+8x^2-8x+3=\\left(x-\\dfrac{1}{2}\\right)(4x^3+8x-4)+1=(4x-2)(x^3+2x-1)+1$$\n따라서 $4x-2$로 나누었을 때의 몫은 $x^3+2x-1$, 나머지는 $1$이다.",
    "questionPlan": {
      "reason": "x의 계수가 4인 일차식 4x-2로 나눌 때 조립제법 몫을 4로 나누어 보정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조립제법 수 $\\frac{1}{2}$을 구하고 $(x-\\frac{1}{2})(4x^3+8x-4)+1$을 $(4x-2)(x^3+2x-1)+1$로 고치는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누는 식을 $4x-2$로 바꾸어 조립제법 수 $\\frac{1}{2}$과 보정된 몫 $x^3+2x-1$, 나머지 $1$을 구하게 했다.",
    "primaryMethod": "조립제법 기준 수 $x=\\frac{1}{2}$을 구해 $4x^3+8x-4$와 나머지 $1$을 얻는다.",
    "decisiveStep": "$4$로 나누어 실제 몫 $x^3+2x-1$과 나머지 $1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-138",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 3.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "허수단위 i의 거듭제곱",
    "tags": [
      "단답형",
      "i의 주기성",
      "거듭제곱의 합"
    ],
    "content": "[단답형 3] 허수단위 $i$ ($i=\\sqrt{-1}$)에 대하여 $\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\dfrac{1}{i^3}+\\cdots+\\dfrac{1}{i^{2026}}$의 값을 구하시오. [3.0점]",
    "choices": [],
    "answer": "$-1-i$",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^4}=1$이므로 연속한 $4$개 항의 합은\n$$\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\dfrac{1}{i^3}+\\dfrac{1}{i^4}=-i-1+i+1=0$$\n$2026=4\\times 506+2$이므로 처음 $2024$개 항의 합은 $0$이고 남는 두 항은\n$$\\dfrac{1}{i^{2025}}+\\dfrac{1}{i^{2026}}=\\dfrac{1}{i}+\\dfrac{1}{i^2}=-i-1=-1-i$$",
    "questionPlan": {
      "reason": "i의 역수 거듭제곱 2026항의 합을 4주기 소거 성질로 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4항씩 묶어 0이 됨을 보이고 $2026=4\\times 506+2$의 나머지 두 항을 더하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항수를 $2026$까지로 바꾸어 나머지 두 항의 합 $-1-i$를 구하게 했다.",
    "primaryMethod": "$\\frac{1}{i}+\\frac{1}{i^2}+\\frac{1}{i^3}+\\frac{1}{i^4}=0$임을 확인한다.",
    "decisiveStep": "$2026=4\\times 506+2$에서 남는 두 항 $\\frac{1}{i}+\\frac{1}{i^2}=-1-i$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "연립이차방정식",
    "tags": [
      "단답형",
      "인수분해형 연립이차방정식"
    ],
    "content": "[단답형 4] 연립방정식 $\\begin{cases} a^2-3ab+2b^2=0 \\\\ a^2+b^2=20 \\end{cases}$의 해를 순서쌍 $(a, b)$로 모두 나타내시오. [4.0점, 순서쌍 $1$개당 $1$점]",
    "choices": [],
    "answer": "$(\\sqrt{10}, \\sqrt{10}), (-\\sqrt{10}, -\\sqrt{10}), (4, 2), (-4, -2)$",
    "solution": "첫째 식의 좌변을 인수분해하면 $(a-b)(a-2b)=0$이므로 $a=b$ 또는 $a=2b$이다.\n(i) $a=b$일 때: 둘째 식에 대입하면 $b^2+b^2=20 \\implies 2b^2=20 \\implies b^2=10$이므로 $b=\\pm\\sqrt{10}$, 즉 $a=b=\\pm\\sqrt{10}$이다.\n(ii) $a=2b$일 때: 둘째 식에 대입하면 $4b^2+b^2=20 \\implies 5b^2=20 \\implies b^2=4$이므로 $b=\\pm 2$, 즉 $(a, b)=(4, 2)$ 또는 $(-4, -2)$이다.\n따라서 구하는 해는 $(\\sqrt{10}, \\sqrt{10}), (-\\sqrt{10}, -\\sqrt{10}), (4, 2), (-4, -2)$이다.",
    "questionPlan": {
      "reason": "이차동차식을 인수분해하여 두 일차식으로 나눈 뒤 연립이차방정식의 4개 해를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(a-b)(a-2b)=0$에서 $a=b, a=2b$를 $a^2+b^2=20$에 대입해 4쌍을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동차이차식 $a^2-3ab+2b^2=0$과 $a^2+b^2=20$을 연립해 $4$개의 순서쌍을 구하게 했다.",
    "primaryMethod": "$a^2-3ab+2b^2=(a-b)(a-2b)=0$에서 $a=b$ 또는 $a=2b$를 얻는다.",
    "decisiveStep": "$a^2+b^2=20$에 대입해 $(\\sqrt{10}, \\sqrt{10}), (-\\sqrt{10}, -\\sqrt{10}), (4, 2), (-4, -2)$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "이차식으로 나눈 나머지"
    ],
    "content": "[서술형 1] 다항식 $P(x)$를 $x+3$으로 나누었을 때의 나머지가 $-2$이고, $x-2$로 나누었을 때의 나머지가 $8$이다. $P(x)$를 $(x+3)(x-2)$로 나누었을 때의 나머지를 구하는 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$2x+4$",
    "solution": "$P(x)$를 이차식 $(x+3)(x-2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $ax+b$ ($a, b$는 상수)라 하면\n$$P(x)=(x+3)(x-2)Q(x)+ax+b$$\n나머지정리에 의하여 $P(-3)=-2$, $P(2)=8$이므로\n$-3a+b=-2$, $2a+b=8$\n두 식을 빼면 $5a=10 \\implies a=2$이고, 이를 대입하면 $b=4$이다.\n따라서 구하는 나머지는 $2x+4$이다.",
    "questionPlan": {
      "reason": "두 일차식으로 나눈 나머지로 이차식으로 나눈 나머지를 구하는 서술형 기본 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지를 $ax+b$로 두고 $P(-3)=-2, P(2)=8$을 연립하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누는 일차식을 $x+3, x-2$로 바꾸어 나머지 $2x+4$를 서술하게 했다.",
    "primaryMethod": "나머지를 $ax+b$로 두고 $P(-3)=-2, P(2)=8$을 세운다.",
    "decisiveStep": "연립방정식을 풀어 $a=2, b=4$에서 나머지 $2x+4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수정리와 다항식 결정",
    "tags": [
      "서술형",
      "인수정리",
      "사차다항식"
    ],
    "content": "[서술형 2] 다항식 $f(x)=x^4+ax^3-8x^2-18x+b$는 $x+1$, $x-3$과 최고차항의 계수가 $1$인 두 일차식 $g(x), h(x)$를 인수로 갖는다. $g(x)-h(x)=2$가 성립할 때, $\\dfrac{g(b)\\times h(a)}{f(0)}$의 값을 구하는 과정을 서술하시오. (단, $a, b$는 상수이다.) [5.0점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$f(x)$가 $x+1$과 $x-3$을 인수로 가지므로 인수정리에 의하여 $f(-1)=0, f(3)=0$이다.\n$$f(-1)=1-a-8+18+b=0 \\implies b-a=-11$$\n$$f(3)=81+27a-72-54+b=0 \\implies 27a+b=45$$\n두 식을 연립하여 빼면 $28a=56 \\implies a=2$이고 $b=-9$이다.\n따라서 $f(x)=x^4+2x^3-8x^2-18x-9$이고 $f(0)=-9$이다.\n$f(x)$를 $(x+1)(x-3)=x^2-2x-3$으로 나누면\n$$f(x)=(x+1)(x-3)(x^2+4x+3)=(x+1)(x-3)(x+3)(x+1)$$\n$g(x), h(x)$는 최고차항의 계수가 $1$인 두 일차식이고 $g(x)-h(x)=2$이므로\n$g(x)=x+3$, $h(x)=x+1$이다.\n그러므로 $g(b)=g(-9)=-6$, $h(a)=h(2)=3$이고\n$$\\dfrac{g(b)\\times h(a)}{f(0)}=\\dfrac{(-6)\\cdot 3}{-9}=2$$",
    "questionPlan": {
      "reason": "인수정리로 사차식 미정계수를 구하고 나머지 두 일차인수 g(x), h(x)를 결정하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(-1)=0, f(3)=0$ 연립으로 $a=2, b=-9$를 구한 뒤 $(x+1)(x-3)$으로 나누어 $g, h$를 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차인수 $x+1, x-3$ 조건으로 $a=2, b=-9$를 구하고 $\\frac{g(b)h(a)}{f(0)}=2$를 도출하게 했다.",
    "primaryMethod": "$f(-1)=0, f(3)=0$을 연립해 $a=2, b=-9$를 구한다.",
    "decisiveStep": "$f(x)$를 인수분해해 $g(x)=x+3, h(x)=x+1$을 얻고 $\\frac{g(-9)h(2)}{f(0)}=2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 항등 접선",
    "tags": [
      "서술형",
      "이차함수와 직선",
      "항등식"
    ],
    "content": "[서술형 3] 이차함수 $y=x^2-8kx+a$의 그래프와 직선 $y=2bx-16k^2+24k$가 실수 $k$의 값에 관계없이 항상 한 점에서 만날 때, 실수 $a-b$의 값을 구하는 과정을 서술하시오. (단, $a, b$는 상수이다.) [5.0점]",
    "choices": [],
    "answer": "$12$",
    "solution": "이차함수 $y=x^2-8kx+a$의 그래프와 직선 $y=2bx-16k^2+24k$가 항상 한 점에서 만나므로 이차방정식\n$$x^2-2(4k+b)x+(a+16k^2-24k)=0$$\n이 실수 $k$의 값에 관계없이 항상 중근을 가져야 한다.\n따라서 판별식 $D=0$이므로\n$$\\dfrac{D}{4}=(4k+b)^2-(a+16k^2-24k)=0$$\n$$16k^2+8bk+b^2-a-16k^2+24k=0 \\implies (8b+24)k+(b^2-a)=0$$\n이 등식이 모든 실수 $k$에 대하여 성립하므로\n$$8b+24=0 \\implies b=-3, \\quad b^2-a=0 \\implies a=9$$\n따라서 $a-b=9-(-3)=12$이다.",
    "questionPlan": {
      "reason": "모든 실수 k에 대해 이차함수와 직선이 항상 접할 조건을 판별식과 항등식으로 푸는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D/4=(8b+24)k+(b^2-a)=0$의 $k$-항등식 조건으로 $a, b$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수 $-8k$와 직선 절편 $-16k^2+24k$로 $a=9, b=-3, a-b=12$를 구하게 했다.",
    "primaryMethod": "연립방정식의 판별식 $D/4=(8b+24)k+(b^2-a)=0$을 $k$에 대해 정리한다.",
    "decisiveStep": "모든 실수 $k$에 대한 항등식 조건으로 $b=-3, a=9$를 구해 $a-b=12$를 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY",
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-169",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "조각 이차함수와 직선의 교점",
    "tags": [
      "서술형",
      "조각함수",
      "직선과의 교점 개수"
    ],
    "content": "[서술형 4] 두 이차함수 $f(x)=-(x-2)^2+1$, $g(x)=(x-3)^2-4$에 대하여 함수 $h(x)$를<br>$h(x)=\\begin{cases} f(x) & (x\\le 1 \\text{ 또는 } x\\ge 4) \\\\ g(x) & (1<x<4) \\end{cases}$<br>이라 하자. 직선 $y=mx-4$와 함수 $y=h(x)$의 그래프가 서로 다른 세 점에서 만나도록 하는 모든 실수 $m$의 값의 합을 구하는 과정을 서술하시오. [5.0점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 200\" width=\"280\" height=\"200\" style=\"display:block;margin:8px 0;max-width:100%;height:auto;\"><line x1=\"20\" y1=\"65\" x2=\"265\" y2=\"65\" stroke=\"#444\" stroke-width=\"1.2\"/><line x1=\"60\" y1=\"15\" x2=\"60\" y2=\"185\" stroke=\"#444\" stroke-width=\"1.2\"/><path d=\"M 45 145 Q 75 75 95 65\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><path d=\"M 95 65 Q 145 170 195 105\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><path d=\"M 195 105 Q 220 135 245 175\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.7\"/><line x1=\"35\" y1=\"138\" x2=\"245\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><circle cx=\"95\" cy=\"65\" r=\"2.6\" fill=\"#111\"/><circle cx=\"195\" cy=\"105\" r=\"2.6\" fill=\"#111\"/><text x=\"260\" y=\"59\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">x</text><text x=\"65\" y=\"24\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">y</text><text x=\"48\" y=\"78\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"92\" y=\"57\" font-size=\"12\" font-family=\"serif\">1</text><text x=\"192\" y=\"57\" font-size=\"12\" font-family=\"serif\">4</text></svg>",
    "choices": [],
    "answer": "$\\dfrac{1}{4}$",
    "solution": "직선 $y=mx-4$는 $m$의 값에 관계없이 항상 점 $(0, -4)$를 지난다.\n함수 $y=h(x)$는 $x=1$에서 $f(1)=g(1)=0$, $x=4$에서 $f(4)=g(4)=-3$으로 연속이다.\n(i) 직선 $y=mx-4$가 $y=f(x)$에 접할 때: $-(x-2)^2+1=mx-4 \\implies x^2+(m-4)x-1=0$의 판별식은 $D=(m-4)^2+4>0$이므로 $y=f(x)$에 접하는 직선은 없다.\n(ii) 직선 $y=mx-4$가 $y=g(x)$에 접할 때: $(x-3)^2-4=mx-4 \\implies x^2-(6+m)x+9=0$의 판별식 $D=(6+m)^2-36=0$에서 $m=0$ 또는 $m=-12$이다.\n- $m=0$일 때: 직선 $y=-4$는 $g(x)$와 꼭짓점 $(3, -4)$에서 접하고, $f(x)$와 $-(x-2)^2+1=-4 \\implies x=2\\pm\\sqrt{5}$ ($2-\\sqrt{5}<1, 2+\\sqrt{5}>4$)에서 만나므로 서로 다른 세 점에서 만난다.\n- $m=-12$일 때: 접점 $x=\\dfrac{6-12}{2}=-3$은 구간 $(1, 4)$에 속하지 않으므로 제외된다.\n(iii) 직선 $y=mx-4$가 경계점 $(1, 0)$ 또는 $(4, -3)$을 지날 때:\n- 점 $(1, 0)$을 지날 때: $m-4=0 \\implies m=4$. 이때 $y=4x-4$는 $x=-1$과 $x=1$에서만 만나므로 $2$교점이다.\n- 점 $(4, -3)$을 지날 때: $4m-4=-3 \\implies m=\\dfrac{1}{4}$. 이때 $y=\\dfrac{1}{4}x-4$는 $x<1$에서 $f(x)$와 $1$점($x=-\\frac{1}{4}$), $1<x<4$에서 $g(x)$와 $x=\\dfrac{9}{4}$에서 $1$점, 그리고 $x=4$에서 $1$점으로 총 서로 다른 세 점에서 만난다.\n따라서 구하는 모든 실수 $m$의 값은 $0$과 $\\dfrac{1}{4}$이므로 합은 $0+\\dfrac{1}{4}=\\dfrac{1}{4}$이다.",
    "questionPlan": {
      "diagramType": "PIECEWISE_TWO_PARABOLAS_LINE",
      "f": "-(x-2)^2+1 on x<=1 or x>=4",
      "g": "(x-3)^2-4 on 1<x<4",
      "line": "y = m*x - 4",
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "접선 조건과 경계점 (1,0), (4,-3) 통과 기울기를 분류해 3교점 조건 m=0, 1/4을 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각함수 $h(x)$와 $(0, -4)$를 지나는 직선 $y=mx-4$가 3점에서 만나는 조건으로 $m=0, \\frac{1}{4}$을 구하게 했다.",
    "primaryMethod": "직선이 $g(x)$에 접할 때($m=0$)와 경계점 $(4, -3)$을 지날 때($m=\\frac{1}{4}$) 교점 개수를 판정한다.",
    "decisiveStep": "$m=0, \\frac{1}{4}$만 서로 다른 세 점에서 만나므로 합 $\\frac{1}{4}$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
