window.examTitle = "24_제일고_1학기_중간_고1_유사";
window.examDisplayTitle = "24_제일고_1학기_중간_고1_유사";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "Q01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "",
    "category": "복소수",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_BASIC"
    ],
    "content": "두 실수 $x$, $y$에 대하여 $4-2i=x+(y-6)i$일 때, $x+y$의 값은? (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "복소수가 서로 같을 조건에 의하여 실수부분과 허수부분이 각각 같으므로 $$x=4, \\quad y-6=-2 \\implies y=4$$ 따라서 $x+y=4+4=8$이고, 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 상등 정의를 바로 적용해 두 일차식을 푸는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "복소수가 서로 같을 조건으로 실수부 x=4와 허수부 y-6=-2를 각각 비교해 x, y를 구한다.",
    "decisiveStep": "y-6=-2에서 y=4를 구해 x+y=8을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-021(DIRECT_ACTIVE): 복소수의 뜻/실수부·허수부"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "복소수의상등",
      "task": "두수합구하기",
      "given": "복소수등식",
      "condition": "실수조건"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-021",
    "subUnit": "복소수의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 2,
    "sourceQid": "Q02",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "",
    "category": "항등식과 나머지정리",
    "tags": [
      "H15-SA-02",
      "H15-SA-02-REMAINDER_FACTOR"
    ],
    "content": "다항식 $x^3-3x^2+2x+5$를 $x-2$로 나눈 나머지는?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$P(x)=x^3-3x^2+2x+5$라 하면 나머지정리에 의하여 $x-2$로 나눈 나머지는 $P(2)$이다. $$P(2)=2^3-3(2)^2+2(2)+5=8-12+4+5=5$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 나눗셈의 나머지를 나머지정리 P(2)로 바로 계산하는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "나머지정리에 따라 다항식 P(x)에 x=2를 직접 대입하여 나머지를 구한다.",
    "decisiveStep": "P(2)=8-12+4+5=5를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-009(RPM_ONLY): 나머지정리/일차식으로 나눈 나머지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "나머지정리",
      "task": "나머지구하기",
      "given": "삼차다항식과일차식",
      "condition": "NONE"
    },
    "hold": "RPM_ONLY",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H1-RPM-009",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 3,
    "sourceQid": "Q03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "",
    "category": "다항식의 연산",
    "tags": [
      "H15-SA-01",
      "H15-SA-01-POLYNOMIAL_BASIC"
    ],
    "content": "$x-y=2$, $x^3-y^3=32$일 때, $xy$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "곱셈 공식의 변형 $x^3-y^3=(x-y)^3+3xy(x-y)$에 주어진 값을 대입하면 $$32=2^3+3xy\\cdot 2 \\implies 32=8+6xy \\implies 6xy=24 \\implies xy=4$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 차 변형 공식을 이용해 두 수의 곱 xy를 역산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "세제곱의 차 변형식 x^3-y^3=(x-y)^3+3xy(x-y)에 차 2와 세제곱 차 32를 대입해 xy를 역산한다.",
    "decisiveStep": "32=8+6xy에서 xy=4를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 다항식의 곱셈/곱셈공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "topic": "곱셈공식의변형",
      "task": "두수곱구하기",
      "given": "두수의차와세제곱차",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 4,
    "sourceQid": "Q04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "",
    "category": "복소수",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_OPERATION"
    ],
    "content": "$16+15i+14i^2+13i^3+\\cdots+2i^{14}+i^{15}=a+bi$일 때, $a+b$의 값은? (단, $a$, $b$는 실수이고 $i=\\sqrt{-1}$이다.)",
    "choices": [
      "$4$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$i^4=1$이므로 연속한 $4$개 항씩 묶어 계산하면 첫 $4$개 항은 $$16+15i+14i^2+13i^3=16+15i-14-13i=2+2i$$ 다음 $4$개 항씩의 묶음도 계수의 공차가 $-1$로 일정하므로 모두 $2+2i$가 된다. 전체 $16$개의 항은 $4$개씩 $4$묶음이므로 $$a+bi=4(2+2i)=8+8i$$ 따라서 $a=8$, $b=8$이고 $a+b=16$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 1씩 줄어드는 i의 거듭제곱 합에서 4주기 규칙성을 파악해 합산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "i의 4주기를 이용해 연속한 4항씩 묶어 각 묶음의 합 2+2i가 4번 반복됨을 계산한다.",
    "decisiveStep": "4묶음의 합 4(2+2i)=8+8i에서 a+b=16을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): i의 거듭제곱/복소수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "복소수의거듭제곱",
      "task": "실수부허수부합",
      "given": "등차계수복소수급수",
      "condition": "실수조건"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 5,
    "sourceQid": "Q05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "",
    "category": "복소수",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_BASIC"
    ],
    "content": "복소수 $z$에 대하여 다음 <보기> 중 옳은 것의 개수는? (단, $\\bar{z}$는 $z$의 켤레복소수이다.) <보기> 가) $z=-\\bar{z}$이면 $z$는 순허수이다. 나) $z\\bar{z}$는 항상 $0$ 이상의 실수이다. 다) $z^2$이 음의 실수이면 $z$는 순허수이다. 라) $z^2$이 실수이면 $z$는 실수이다. 마) $z^2+1=0$을 만족시키는 $z$는 실수가 아니다.",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "$z=a+bi$ ($a, b$는 실수)라 하자.\n\n가) $z=-\\bar{z}$이면 $a=0$이지만, $b=0$인 $z=0$은 순허수가 아니므로 거짓이다.\n\n나) $z\\bar{z}=a^2+b^2\\ge 0$이므로 항상 $0$ 이상의 실수이다. (참)\n\n다) $z^2=(a^2-b^2)+2abi$가 음의 실수이면 $2ab=0$이고 $a^2-b^2<0$이므로 $a=0, b\\ne 0$이다.\n\n따라서 $z=bi$는 순허수이다. (참)\n\n라) $z=i$이면 $z^2=-1$로 실수이지만 $z$는 실수가 아니므로 거짓이다.\n\n마) $z^2+1=0 \\implies z=\\pm i$이므로 실수가 아니다. (참)\n\n따라서 옳은 것은 나, 다, 마의 $3$개이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수와 켤레·제곱의 성질에 관한 5개 명제를 반례와 증명으로 모두 판별해야 하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "z=a+bi로 두고 켤레복소수, 제곱의 부호, 0 반례 등을 이용해 5개 명제의 참·거짓을 각각 판별한다.",
    "decisiveStep": "가)에서 z=0 반례와 라)에서 z=i 반례를 정확히 가려내 참인 명제 3개를 센다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-022(DIRECT_ACTIVE): 복소수의 뜻/서로 같은 복소수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "복소수의성질",
      "task": "참인명제개수세기",
      "given": "복소수명제5개",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_AUDIT",
    "rpmPrimaryRecordId": "H1-RPM-024",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 6,
    "sourceQid": "Q06",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "",
    "category": "복소수",
    "tags": [
      "H15-SA-04",
      "H15-SA-04-COMPLEX_OPERATION"
    ],
    "content": "복소수 $z=1+2i$에 대하여 $z\\bar{z}+\\left(\\dfrac{1}{z}+\\dfrac{1}{\\bar{z}}\\right)$의 값은? (단, $i=\\sqrt{-1}$, $\\bar{z}$는 $z$의 켤레복소수이다.)",
    "choices": [
      "$\\dfrac{27}{5}$",
      "$\\dfrac{28}{5}$",
      "$\\dfrac{29}{5}$",
      "$\\dfrac{30}{5}$",
      "$\\dfrac{31}{5}$"
    ],
    "answer": "①",
    "solution": "$z=1+2i$에서 $\\bar{z}=1-2i$이므로 $$z\\bar{z}=1^2+2^2=5, \\quad z+\\bar{z}=2$$ 따라서 $$z\\bar{z}+\\left(\\dfrac{1}{z}+\\dfrac{1}{\\bar{z}}\\right)=z\\bar{z}+\\dfrac{z+\\bar{z}}{z\\bar{z}}=5+\\dfrac{2}{5}=\\dfrac{27}{5}$$ 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수의 합·곱을 구한 뒤 통분 식에 대입하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "1/z+1/bar(z)를 통분해 (z+bar(z))/(z*bar(z))로 고친 뒤 z+bar(z)=2, z*bar(z)=5를 대입한다.",
    "decisiveStep": "5+2/5=27/5를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-024(DIRECT_ACTIVE): 복소수의 연산/켤레복소수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "켤레복소수의연산",
      "task": "식의값구하기",
      "given": "복소수z와대칭식",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
    "rpmPrimaryRecordId": "H1-RPM-024",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 7,
    "sourceQid": "Q07",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "",
    "category": "인수분해",
    "tags": [
      "H15-SA-03",
      "H15-SA-03-FACTORIZATION"
    ],
    "content": "$x^4+5x^2+6=(x^2+ax+b)(x^2+cx+d)$일 때, $a+b+c+d$의 값은? (단, $a$, $b$, $c$, $d$는 실수이다.)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "우변을 전개하여 양변의 동류항의 계수를 비교하면 $$a+c=0, \\quad ac+b+d=5, \\quad ad+bc=0, \\quad bd=6$$ $c=-a$를 $ad+bc=0$에 대입하면 $a(d-b)=0$이다.\n\n\n1. $a=0$일 때: $c=0$이고 $b+d=5$, $bd=6$이므로 ${b, d}={2, 3}$이다. 따라서 $a+b+c+d=5$이다.\n2. $d=b$일 때: $bd=b^2=6$에서 $b=\\pm\\sqrt{6}$이고, $ac+b+d=-a^2+2b=5 \\implies a^2=2b-5$이다. 그런데 $2\\sqrt{6}=\\sqrt{24}<5$이므로 $2b-5<0$이 되어 실수 $a$가 존재하지 않는다.\n\n\n따라서 $a+b+c+d=5$이고, 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식 계수비교 후 실수 조건으로 불능 케이스를 배제하고 계수합을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "우변 전개 후 계수비교로 a(d-b)=0을 얻어 a=0인 경우와 d=b인 경우의 실수 조건을 확인한다.",
    "decisiveStep": "d=b이면 a^2=±2sqrt(6)-5<0으로 실수해가 없음을 보여 a=c=0, b+d=5를 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-017(DIRECT_ACTIVE): 인수분해 공식/이차식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "인수분해와계수비교",
      "task": "계수합구하기",
      "given": "복이차식항등식",
      "condition": "실수계수조건"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_POLY_FACTORIZATION_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-017",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 8,
    "sourceQid": "Q08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "",
    "category": "항등식과 나머지정리",
    "tags": [
      "H15-SA-02",
      "H15-SA-02-REMAINDER_FACTOR"
    ],
    "content": "삼차다항식 $P(x)$가 $(x+1)^2$으로 나누면 나머지가 $-8x+16$이고, $(x-1)(x-2)$로 나누어떨어질 때, $P(0)$의 값은?",
    "choices": [
      "$8$",
      "$12$",
      "$14$",
      "$16$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$P(x)$가 삼차다항식이고 $(x+1)^2$으로 나눈 나머지가 $-8x+16$이므로 $$P(x)=(x+1)^2(ax+b)-8x+16 \\quad (a\\ne 0)$$ $(x-1)(x-2)$로 나누어떨어지므로 인수정리에 의하여 $P(1)=0$, $P(2)=0$이다. $$\\begin{aligned} P(1) &= 4(a+b)+8=0 \\implies a+b=-2 \\\\ P(2) &= 9(2a+b)+0=0 \\implies 2a+b=0 \\end{aligned}$$ 두 식을 빼면 $a=2$이고, $b=-4$이다. 따라서 $P(0)=1^2(-4)+16=12$이고, 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 나눗셈의 몫을 일차식으로 설정하고 두 인수정리 조건을 연립하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "삼차식 P(x)를 (x+1)^2(ax+b)-8x+16으로 설정한 뒤 인수정리 P(1)=0, P(2)=0을 연립한다.",
    "decisiveStep": "a+b=-2와 2a+b=0을 풀어 a=2, b=-4를 구하고 P(0)=12를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-009(RPM_ONLY): 나머지정리/일차식으로 나눈 나머지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "나머지정리",
      "task": "상수항구하기",
      "given": "삼차다항식나눗셈조건",
      "condition": "나누어떨어짐"
    },
    "hold": "RPM_ONLY",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 9,
    "sourceQid": "Q09",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "",
    "category": "다항식의 연산",
    "tags": [
      "H15-SA-01",
      "H15-SA-01-POLYNOMIAL_DIVISION"
    ],
    "content": "다항식 $P(x)$를 $x^2+3x+1$로 나눈 몫이 $x^2+3x+1$이고 나머지가 $2x+3$일 때, $P(1)$의 값은?",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$28$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "다항식의 나눗셈의 관계식에 의하여 $$P(x)=(x^2+3x+1)^2+(2x+3)$$ 양변에 $x=1$을 대입하면 $$P(1)=(1+3+1)^2+(2+3)=5^2+5=30$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식을 세우고 x=1을 대입해 바로 값을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "나눗셈 관계식 P(x)=(x^2+3x+1)^2+(2x+3)을 세우고 x=1을 대입한다.",
    "decisiveStep": "P(1)=5^2+5=30을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-006(DIRECT_ACTIVE): 다항식의 나눗셈/몫과 나머지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "다항식의나눗셈",
      "task": "함숫값구하기",
      "given": "나누는식과몫나머지",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "subUnit": "다항식의 나눗셈",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 10,
    "sourceQid": "Q10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "",
    "category": "평면좌표",
    "tags": [
      "H15-SA-09",
      "H15-SA-09-COORDINATE_METRIC"
    ],
    "content": "좌표평면 위의 두 점 $A(-2, 5)$, $B(4, -3)$ 사이의 거리를 구하면?",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "두 점 사이의 거리 공식에 의하여 $$\\overline{AB}=\\sqrt{{4-(-2)}^2+(-3-5)^2}=\\sqrt{6^2+(-8)^2}=\\sqrt{36+64}=\\sqrt{100}=10$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 사이의 거리 공식을 바로 적용하는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "좌표평면 위의 두 점 A(-2,5), B(4,-3) 사이의 거리 공식에 좌표를 대입해 길이를 구한다.",
    "decisiveStep": "sqrt(6^2+(-8)^2)=10을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-053(DIRECT_ACTIVE): 두 점 사이의 거리/거리 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "두점사이의거리",
      "task": "거리구하기",
      "given": "좌표평면두점",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-053",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 11,
    "sourceQid": "Q11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "",
    "category": "평면좌표",
    "tags": [
      "H15-SA-09",
      "H15-SA-09-GEOMETRY_APPLICATION"
    ],
    "content": "두 점 $A(2, 7)$, $B(-6, -1)$을 이은 선분 $AB$의 $4$등분점 중에서 $B$에 가장 가까운 점의 좌표는?",
    "choices": [
      "$(-4, 1)$",
      "$(-2, 3)$",
      "$(0, 5)$",
      "$(-4, 2)$",
      "$(-3, 1)$"
    ],
    "answer": "①",
    "solution": "선분 $AB$의 $4$등분점 중 $B$에 가장 가까운 점은 선분 $AB$를 $3:1$로 내분하는 점이다. 내분점 공식에 의하여 $$\\left(\\dfrac{3(-6)+1(2)}{3+1}, \\dfrac{3(-1)+1(7)}{3+1}\\right)=\\left(\\dfrac{-16}{4}, \\dfrac{4}{4}\\right)=(-4, 1)$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4등분점 위치를 3:1 내분비로 해석해 내분점 좌표를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "4등분점 중 B에 가장 가까운 점이 AB의 3:1 내분점임을 파악해 내분점 공식에 대입한다.",
    "decisiveStep": "3:1 내분점 좌표 ((-18+2)/4, (-3+7)/4)=(-4, 1)을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "high1.json H1-RPM-055(DIRECT_BINDING_GAP): 선분의 내분·외분/내분점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "선분의내분점",
      "task": "좌표구하기",
      "given": "두점과4등분점",
      "condition": "B에가장가까운점"
    },
    "hold": "BINDING_GAP",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL",
    "rpmPrimaryRecordId": "H1-RPM-055",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 12,
    "sourceQid": "Q12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "",
    "category": "직선의 방정식",
    "tags": [
      "H15-SA-10",
      "H15-SA-10-DISTANCE_ANGLE"
    ],
    "content": "선분 $AB$ 위에 점 $A$에서 점 $B$ 방향으로 차례로 놓인 다섯 개의 점 $C$, $D$, $E$, $F$, $G$가 선분 $AB$를 $6$등분할 때, 다음 중 옳은 것은?",
    "choices": [
      "선분 $DE$를 $1:2$로 외분하는 점은 $F$이다.",
      "선분 $CE$를 $3:1$로 외분하는 점은 $F$이다.",
      "선분 $AG$를 $2:3$으로 내분하는 점은 $E$이다.",
      "선분 $BA$를 $1:2$로 내분하는 점은 $D$이다.",
      "선분 $FE$를 $2:1$로 외분하는 점은 $G$이다."
    ],
    "answer": "②",
    "solution": "수직선 위에서 $A=0$, $C=1$, $D=2$, $E=3$, $F=4$, $G=5$, $B=6$이라 두자. ① 선분 $DE$를 $1:2$로 외분하는 점은 $\\dfrac{1(3)-2(2)}{1-2}=1=C$이므로 거짓이다. ② 선분 $CE$를 $3:1$로 외분하는 점은 $\\dfrac{3(3)-1(1)}{3-1}=4=F$이므로 참이다. ③ 선분 $AG$를 $2:3$으로 내분하는 점은 $\\dfrac{2(5)+3(0)}{2+3}=2=D$이므로 거짓이다. ④ 선분 $BA$를 $1:2$로 내분하는 점은 $\\dfrac{1(0)+2(6)}{1+2}=4=F$이므로 거짓이다. ⑤ 선분 $FE$를 $2:1$로 외분하는 점은 $\\dfrac{2(3)-1(4)}{2-1}=2=D$이므로 거짓이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 방향과 내·외분 비율을 5개 선지에 대해 일일이 좌표로 판별해야 하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "6등분점에 0부터 6까지 좌표를 부여하여 각 선지의 내분점·외분점 위치를 공식으로 검증한다.",
    "decisiveStep": "CE의 3:1 외분점 (3*3-1*1)/(3-1)=4가 F의 좌표와 일치함을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-064(DIRECT_ACTIVE): 점과 직선 사이의 거리/거리 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "내분점과외분점",
      "task": "참인선지찾기",
      "given": "6등분점선분",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL",
    "rpmPrimaryRecordId": "H1-RPM-056",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 13,
    "sourceQid": "Q13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "",
    "category": "직선의 방정식",
    "tags": [
      "H15-SA-10",
      "H15-SA-10-DISTANCE_ANGLE"
    ],
    "content": "좌표평면 위의 점 $P(x, y)$와 두 점 $A(-1, -3)$, $B(4, 9)$에 대하여 $\\overline{PA}+\\overline{PB}$의 최솟값은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$17$"
    ],
    "answer": "④",
    "solution": "삼각부등식에 의하여 $\\overline{PA}+\\overline{PB}\\ge \\overline{AB}$이고, 등호는 점 $P$가 선분 $AB$ 위에 있을 때 성립한다. 따라서 최솟값은 선분 $AB$의 길이와 같으므로 $$\\overline{AB}=\\sqrt{(4-(-1))^2+(9-(-3))^2}=\\sqrt{5^2+12^2}=\\sqrt{169}=13$$ 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 합의 최솟값이 두 정점을 잇는 선분 길이임을 해석해 거리 공식을 쓰는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "임의의 점 P에 대해 PA+PB>=AB가 성립하므로 최솟값이 선분 AB의 길이임을 이용한다.",
    "decisiveStep": "AB=sqrt(5^2+12^2)=13을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-064(DIRECT_ACTIVE): 점과 직선 사이의 거리/거리 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "topic": "두점사이의거리",
      "task": "거리합최솟값",
      "given": "두정점과동점",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SUM_MIN",
    "rpmPrimaryRecordId": "H1-RPM-054",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 14,
    "sourceQid": "Q14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "",
    "category": "직선의 방정식",
    "tags": [
      "H15-SA-10",
      "H15-SA-10-LINE_EQUATION"
    ],
    "content": "직선 $(k-1)x+(2k+1)y-3=0$에 대한 설명으로 옳은 것만을 <보기>에서 고른 것은? <보기> ㄱ. $k=-1$이면 기울기가 $0$이다. ㄴ. $k=0$이면 직선 $x+y-5=0$과 수직이다. ㄷ. $k$의 값에 관계없이 항상 점 $(-2, 1)$을 지난다. ㄹ. $k=2$이면 직선 $x+5y+2=0$과 평행하다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $k=-1$이면 $-2x-y-3=0$, 즉 $y=-2x-3$이므로 기울기는 $-2\\ne 0$이다. (거짓) ㄴ. $k=0$이면 $-x+y-3=0$의 기울기는 $1$이고, 직선 $x+y-5=0$의 기울기는 $-1$이므로 기울기의 곱이 $-1$이어서 수직이다. (참) ㄷ. 주어진 식을 $k$에 대하여 정리하면 $k(x+2y)+(-x+y-3)=0$이므로 $x+2y=0$, $-x+y-3=0$을 연립하면 $x=-2, y=1$이다. 따라서 항상 점 $(-2, 1)$을 지난다. (참) ㄹ. $k=2$이면 $x+5y-3=0$이므로 $x+5y+2=0$과 기울기가 $-\\dfrac{1}{5}$로 같고 $y$절편이 달라 평행하다. (참) 따라서 옳은 것은 ㄴ, ㄷ, ㄹ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선족 방정식의 정점과 특정 k값에서의 수직·평행 관계를 종합 판별하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "매개변수 k값 대입 및 k에 대한 항등식 정리를 통해 기울기·수직·정점·평행 조건을 판별한다.",
    "decisiveStep": "ㄱ에서 k=-1일 때 x항이 소거되지 않아 기울기가 -2임을 확인하고 ㄴ, ㄷ, ㄹ의 참을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "한 점과 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_POINT_SLOPE",
      "why": "high1.json H1-RPM-059(DIRECT_ACTIVE): 직선의 방정식/한 점과 기울기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "직선의방정식",
      "task": "참거짓판별",
      "given": "매개변수포함직선",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_FAMILY_COMMON_POINT",
    "templateKey": "TPL_LINE_FAMILY_COMMON_POINT_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-059",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 15,
    "sourceQid": "Q15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "",
    "category": "직선의 방정식",
    "tags": [
      "H15-SA-10",
      "H15-SA-10-PARALLEL_PERPENDICULAR"
    ],
    "content": "직선 $ax-y+2=0$이 직선 $bx+2y-3=0$에 수직이고, 직선 $(b-5)x+y-4=0$에는 평행할 때, 상수 $a$, $b$에 대하여 $a^3+b^3$의 값은?",
    "choices": [
      "$75$",
      "$85$",
      "$95$",
      "$105$",
      "$115$"
    ],
    "answer": "③",
    "solution": "1. 직선 $ax-y+2=0$과 직선 $bx+2y-3=0$이 수직이므로 $$ab+(-1)(2)=0 \\implies ab=2$$\n2. 직선 $ax-y+2=0$ (기울기 $a$)과 직선 $(b-5)x+y-4=0$ (기울기 $5-b$)이 평행하므로 $$a=5-b \\implies a+b=5$$ 곱셈 공식의 변형에 의하여 $$a^3+b^3=(a+b)^3-3ab(a+b)=5^3-3(2)(5)=125-30=95$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 수직·평행 조건으로 두 문자의 곱과 합을 구한 뒤 곱셈공식 변형과 결합하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "수직 조건에서 ab=2를, 평행 조건에서 a+b=5를 구한 뒤 세제곱 합 변형식에 대입한다.",
    "decisiveStep": "a+b=5, ab=2를 (a+b)^3-3ab(a+b)에 대입해 95를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PARALLEL_PARAMETER",
      "why": "high1.json H1-RPM-061(DIRECT_ACTIVE): 두 직선의 위치 관계/평행"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "두직선의평행과수직",
      "task": "세제곱합구하기",
      "given": "세직선의수직평행관계",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION",
    "rpmPrimaryRecordId": "H1-RPM-061",
    "subUnit": "두 직선의 평행과 수직",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 16,
    "sourceQid": "Q16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "",
    "category": "직선의 방정식",
    "tags": [
      "H15-SA-10",
      "H15-SA-10-LINE_EQUATION"
    ],
    "content": "두 직선 $2x+y-5=0$, $x-y-1=0$의 교점을 지나는 직선 중 점 $(1, 4)$에서의 거리가 최대인 직선의 방정식은?",
    "choices": [
      "$x-3y-1=0$",
      "$x-3y+1=0$",
      "$3x+y-7=0$",
      "$x+3y-5=0$",
      "$3x-y-5=0$"
    ],
    "answer": "②",
    "solution": "두 직선 $2x+y-5=0$, $x-y-1=0$을 연립하여 더하면 $3x-6=0 \\implies x=2$, $y=1$이므로 교점은 $A(2, 1)$이다. 점 $P(1, 4)$에서 점 $A(2, 1)$을 지나는 직선까지의 거리가 최대가 되려면 그 직선이 선분 $AP$와 수직이어야 한다. 직선 $AP$의 기울기는 $\\dfrac{4-1}{1-2}=-3$이므로 구하는 직선의 기울기는 $\\dfrac{1}{3}$이다. 따라서 점 $A(2, 1)$을 지나고 기울기가 $\\dfrac{1}{3}$인 직선의 방정식은 $$y-1=\\dfrac{1}{3}(x-2) \\implies x-3y+1=0$$ 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 구하기, 최대 거리 직선의 수직 기하 성질 해석, 직선 방정식 작성을 모두 연결하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "두 직선의 교점 A(2,1)을 구한 뒤 점 P(1,4)에서의 거리가 최대인 직선이 AP에 수직임을 이용한다.",
    "decisiveStep": "선분 AP의 기울기 -3의 수직 기울기 1/3과 점 A(2,1)로 직선 x-3y+1=0을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_TWO_POINTS",
      "why": "high1.json H1-RPM-060(DIRECT_ACTIVE): 직선의 방정식/두 점을 지나는 직선"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "직선의방정식과거리최대",
      "task": "직선방정식구하기",
      "given": "두직선교점과정점",
      "condition": "거리최대조건"
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_DISTANCE_EXTREMUM",
    "templateKey": "TPL_DISTANCE_EXTREMUM_SINGLE_POINT",
    "rpmPrimaryRecordId": "H1-RPM-065",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 17,
    "sourceQid": "Q17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-EQUATION_APPLICATION",
    "conceptClusterKey": "",
    "category": "직선의 방정식",
    "tags": [
      "H15-SA-10",
      "H15-SA-10-LINE_EQUATION"
    ],
    "content": "두 점 $A(1, 4)$, $B(3, 2)$를 이은 선분 $AB$와 직선 $(m+2)x+(m-1)y+2m-4=0$이 만나도록 하는 실수 $m$의 값의 범위가 $a\\le m\\le b$일 때, $a+b$의 값은?",
    "choices": [
      "$\\dfrac{6}{7}$",
      "$\\dfrac{5}{7}$",
      "$\\dfrac{4}{7}$",
      "$\\dfrac{3}{7}$",
      "$\\dfrac{2}{7}$"
    ],
    "answer": "①",
    "solution": "$F_m(x, y)=(m+2)x+(m-1)y+2m-4$라 하면 직선이 선분 $AB$와 만날 필요충분조건은 $F_m(1, 4)F_m(3, 2)\\le 0$이다. $$\\begin{aligned} F_m(1, 4) &= (m+2)+4(m-1)+2m-4=7m-6 \\\\ F_m(3, 2) &= 3(m+2)+2(m-1)+2m-4=7m \\end{aligned}$$ 따라서 $$7m(7m-6)\\le 0 \\implies 0\\le m\\le \\dfrac{6}{7}$$ 그러므로 $a=0$, $b=\\dfrac{6}{7}$이고 $a+b=\\dfrac{6}{7}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분과 직선의 교점 존재 조건을 양 끝점 부호 판정 부등식으로 전환해 푸는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "직선의 방정식 좌변 F_m(x,y)에 두 끝점 A, B를 대입한 곱이 0 이하인 부등식을 푼다.",
    "decisiveStep": "7m(7m-6)<=0에서 0<=m<=6/7을 구해 양 끝값 합 6/7을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_TWO_POINTS",
      "why": "high1.json H1-RPM-060(DIRECT_ACTIVE): 직선의 방정식/두 점을 지나는 직선"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "선분과직선의교점",
      "task": "매개변수범위합",
      "given": "선분과매개변수직선",
      "condition": "선분과만남"
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_INTERSECTION_CONDITION",
    "templateKey": "TPL_INTERSECTION_SEGMENT_RANGE",
    "rpmPrimaryRecordId": "H1-RPM-063",
    "subUnit": "방정식과 부등식의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 18,
    "sourceQid": "Q18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "",
    "category": "평면좌표",
    "tags": [
      "H15-SA-09",
      "H15-SA-09-COORDINATE_METRIC"
    ],
    "content": "$\\overline{AB}=6$, $\\overline{AC}=3$, $\\angle A=90^\\circ$인 직각삼각형 $ABC$ 내부의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2+\\overline{CP}^2$의 최솟값은?",
    "choices": [
      "$24$",
      "$27$",
      "$30$",
      "$33$",
      "$36$"
    ],
    "answer": "③",
    "solution": "$A(0, 0)$, $B(6, 0)$, $C(0, 3)$으로 좌표평면에 배치하고 내부의 점을 $P(x, y)$라 하면 $$\\begin{aligned} \\overline{AP}^2+\\overline{BP}^2+\\overline{CP}^2 &= (x^2+y^2)+{(x-6)^2+y^2}+{x^2+(y-3)^2} \\\\ &= 3x^2-12x+3y^2-6y+45 \\\\ &= 3(x-2)^2+3(y-1)^2+30 \\end{aligned}$$ 점 $(2, 1)$은 삼각형 $ABC$의 무게중심으로 삼각형 내부에 존재하므로, $x=2, y=1$일 때 최솟값은 $30$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기하 문제를 좌표로 옮겨 이변수 완전제곱식으로 최솟값과 내부 점을 확인하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "직각삼각형을 원점 A(0,0)에 배치해 거리 제곱합을 x, y의 완전제곱식으로 정리해 최솟값을 구한다.",
    "decisiveStep": "3(x-2)^2+3(y-1)^2+30에서 무게중심 (2,1)이 내부에 있음을 확인하고 최솟값 30을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-053(DIRECT_ACTIVE): 두 점 사이의 거리/거리 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "topic": "거리제곱합의최소",
      "task": "최솟값구하기",
      "given": "직각삼각형내부점",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SQSUM_MIN",
    "rpmPrimaryRecordId": "H1-RPM-054",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 19,
    "sourceQid": "Q19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서술형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "",
    "category": "다항식의 연산",
    "tags": [
      "H15-SA-01",
      "H15-SA-01-POLYNOMIAL_DIVISION"
    ],
    "content": "조립제법을 이용하여 다항식 $3x^3-4x^2-5x+4$를 $x-2$로 나눈 몫과 나머지를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "몫: $3x^2+2x-1$, 나머지: $2$",
    "solution": "$x-2$로 나누므로 조립제법에 사용하는 수는 $2$이다. 계수 $3, -4, -5, 4$에 대하여 조립제법을 차례로 수행하면\n\n\n* 최고차항 계수 $3$을 내린다.\n* $-4+3\\times 2=2$\n* $-5+2\\times 2=-1$\n* $4+(-1)\\times 2=2$\n\n\n따라서 몫의 계수는 $3, 2, -1$이고 나머지는 $2$이다. 그러므로 몫은 $3x^2+2x-1$, 나머지는 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식으로 나눈 몫과 나머지를 조립제법 절차대로 계산해 서술하는 기본 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "x-2에 대응하는 수 2로 계수 3, -4, -5, 4에 대해 조립제법을 순서대로 실행한다.",
    "decisiveStep": "계수열 3, 2, -1과 마지막 값 2를 분리해 몫과 나머지를 적는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-006(DIRECT_ACTIVE): 다항식의 나눗셈/몫과 나머지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "조립제법",
      "task": "몫과나머지",
      "given": "삼차다항식과일차식",
      "condition": "NONE"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "subUnit": "다항식의 나눗셈",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 20,
    "sourceQid": "Q20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-EQUATION_APPLICATION",
    "conceptClusterKey": "",
    "category": "직선의 방정식",
    "tags": [
      "H15-SA-10",
      "H15-SA-10-LINE_EQUATION"
    ],
    "content": "세 점 $A(3, 4)$, $B(5, 0)$, $O(0, 0)$을 꼭짓점으로 하는 삼각형 $AOB$의 넓이가 직선 $y=-2x+k$에 의하여 이등분될 때, 상수 $k$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$5\\sqrt{2}$",
    "solution": "삼각형 $AOB$의 넓이는 $\\dfrac{1}{2}\\times 5\\times 4=10$이므로 이등분된 각 부분의 넓이는 $5$이다. 직선 $y=-2x+k$가 변 $OB$ ($y=0$)와 만나는 점을 $R$이라 하면 $R\\left(\\dfrac{k}{2}, 0\\right)$이다. 직선 $OA$의 방정식은 $y=\\dfrac{4}{3}x$이므로 직선 $y=-2x+k$가 변 $OA$와 만나는 점 $S$의 좌표는 $$\\dfrac{4}{3}x=-2x+k \\implies \\dfrac{10}{3}x=k \\implies x=\\dfrac{3}{10}k, \\quad y=\\dfrac{2}{5}k$$ 즉 $S\\left(\\dfrac{3}{10}k, \\dfrac{2}{5}k\\right)$이다. 삼각형 $ORS$의 넓이가 $5$여야 하므로 ($0<k\\le 10$에서 $R, S$가 변 위에 놓임) $$\\triangle ORS=\\dfrac{1}{2}\\cdot\\dfrac{k}{2}\\cdot\\dfrac{2k}{5}=\\dfrac{k^2}{10}=5 \\implies k^2=50$$ 따라서 $k=5\\sqrt{2}$이다. ($0<5\\sqrt{2}<10$이므로 변 $OB$, $OA$ 위 교점 조건을 만족시킨다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선이 삼각형의 두 변과 만나는 교점 좌표를 매개변수 k로 나타내고 넓이 방정식과 변 위 존재 범위까지 검증하는 5단계 문항이다.",
    "level": "상",
    "primaryMethod": "삼각형 AOB 넓이의 절반 5와 직선 y=-2x+k가 두 변 OB, OA와 만나는 삼각형 ORS 넓이 k^2/10을 등치한다.",
    "decisiveStep": "OA와 직선의 교점 S의 y좌표 2k/5를 구해 삼각형 넓이 k^2/10=5에서 k=5sqrt(2)를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_TWO_POINTS",
      "why": "high1.json H1-RPM-060(DIRECT_ACTIVE): 직선의 방정식/두 점을 지나는 직선"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "삼각형넓이이등분직선",
      "task": "절편상수구하기",
      "given": "삼각형과기울기가주어진직선",
      "condition": "넓이이등분"
    },
    "hold": "",
    "problemTypeKey": "PT_AREA_BISECTING_LINE",
    "templateKey": "TPL_AREA_BISECT_TRIANGLE",
    "rpmPrimaryRecordId": "H1-RPM-065",
    "subUnit": "방정식과 부등식의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 21,
    "sourceQid": "Q21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서술형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "",
    "category": "직선의 방정식",
    "tags": [
      "H15-SA-10",
      "H15-SA-10-DISTANCE_ANGLE"
    ],
    "content": "점 $(1, -1)$에서 직선 $4ax+3ay+a^2+1=0$에 이르는 거리가 $1$일 때, 모든 실수 $a$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$2\\pm\\sqrt{3}, -3\\pm 2\\sqrt{2}$",
    "solution": "$a=0$이면 $1=0$이 되어 직선이 되지 않으므로 $a\\ne 0$이다. 점 $(1, -1)$과 직선 $4ax+3ay+a^2+1=0$ 사이의 거리가 $1$이므로 $$\\dfrac{|4a(1)+3a(-1)+a^2+1|}{\\sqrt{(4a)^2+(3a)^2}}=\\dfrac{|a^2+a+1|}{5|a|}=1$$ 모든 실수 $a$에 대하여 $a^2+a+1=\\left(a+\\dfrac{1}{2}\\right)^2+\\dfrac{3}{4}>0$이므로 $$a^2+a+1=5|a|$$\n\n\n1. $a>0$일 때: $a^2+a+1=5a \\implies a^2-4a+1=0 \\implies a=2\\pm\\sqrt{3}$ (모두 양수)\n2. $a<0$일 때: $a^2+a+1=-5a \\implies a^2+6a+1=0 \\implies a=-3\\pm 2\\sqrt{2}$ (모두 음수)\n\n\n따라서 구하는 모든 실수 $a$의 값은 $2\\pm\\sqrt{3}, -3\\pm 2\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이 거리 공식에 절댓값 부호 분류와 근의 부호 검증까지 결합된 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "점과 직선 사이의 거리 공식으로 |a^2+a+1|=5|a|를 세우고 a>0, a<0으로 절댓값을 나누어 푼다.",
    "decisiveStep": "a^2+a+1>0임을 확인한 뒤 a>0과 a<0 두 이차방정식에서 4개의 해를 모두 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-064(DIRECT_ACTIVE): 점과 직선 사이의 거리/거리 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "topic": "점과직선사이의거리",
      "task": "매개변수모두구하기",
      "given": "정점과매개변수직선",
      "condition": "거리1조건"
    },
    "hold": "",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_CONDITION_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 22,
    "sourceQid": "Q22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "",
    "category": "인수분해",
    "tags": [
      "H15-SA-03",
      "H15-SA-03-FACTORIZATION"
    ],
    "content": "다항식 $A(x)=x^4+ax^2+b$가 $A(x)=B(x)C(x)$로 인수분해된다고 하자. $B(x)$, $C(x)$는 최고차항의 계수가 $1$이고 계수가 모두 정수인 이차다항식이며, $B(x)$를 $C(x)$로 나눈 나머지는 $1$이다. 또한 $A(2)=42$이고 $A(x)$는 실수 범위에서 일차식의 인수를 갖지 않을 때, $a+b$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$11$",
    "solution": "$B(x)$, $C(x)$는 모두 최고차항의 계수가 $1$인 이차다항식이므로 $B(x)$를 $C(x)$로 나눈 몫은 $1$이고 나머지가 $1$이다. 따라서 $$B(x)=C(x)+1$$ $C(x)=x^2+px+q$ ($p, q$는 정수)라 두면 $B(x)=x^2+px+q+1$이고, $$A(x)=(x^2+px+q)(x^2+px+q+1)$$ $A(x)=x^4+ax^2+b$에서 $x^3$의 계수가 $0$이므로 $2p=0 \\implies p=0$이다. 따라서 $$A(x)=(x^2+q)(x^2+q+1)=x^4+(2q+1)x^2+q(q+1)$$ $a=2q+1$, $b=q(q+1)$이고, $A(2)=42$를 대입하면 $$(4+q)(4+q+1)=42 \\implies q^2+9q+20=42 \\implies q^2+9q-22=0 \\implies (q-2)(q+11)=0$$ $q=-11$이면 $A(x)=(x^2-11)(x^2-10)$이 되어 실수 범위에서 일차식의 인수를 가지므로 조건에 모순이다. 따라서 $q=2$이고 $a=2(2)+1=5$, $b=2(3)=6$이므로 $a+b=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈 관계식 도출, 계수 소거, 함숫값 방정식, 실수 범위 기약 조건 검증까지 결합한 5단계 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "B(x)=C(x)+1 관계와 x^3 계수 0 조건으로 C(x)=x^2+q를 유도한 뒤 A(2)=42와 실수 일차인수 부재 조건으로 q를 결정한다.",
    "decisiveStep": "q=2 또는 q=-11 중 실수 일차인수가 없는 q=2를 선택해 a=5, b=6을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-019(DIRECT_ACTIVE): 인수분해의 활용/식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "topic": "인수분해와다항식추론",
      "task": "계수합구하기",
      "given": "사차식곱분해조건",
      "condition": "실수일차인수없음"
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_POLY_FACTORIZATION_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-020",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  }
];
