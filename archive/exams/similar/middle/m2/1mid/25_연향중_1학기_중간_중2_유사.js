window.examTitle = "25_연향중_1학기_중간_중2_유사";
window.examDisplayTitle = "25년 연향중 중2 1학기 중간 유사문제";

window.questionBank = [
  {
    "id": 1,
    "category": "유리수와 순환소수",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "subUnit": "유리수와 순환소수",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "REPEATING_DECIMAL",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "유리수와 순환소수"
    ],
    "wide": false,
    "content": "순환소수 $0.\\dot{3}\\dot{8}$을 분수로 나타낼 때 다음 중 가장 편리한 식을 고르면? (단, $x=0.\\dot{3}\\dot{8}$) [3점]",
    "choices": [
      "$10x - x$",
      "$100x - x$",
      "$1000x - x$",
      "$100x - 10x$",
      "$1000x - 10x$"
    ],
    "answer": "②",
    "solution": "순환마디의 숫자가 $2$개인 순환소수는 소수점 아래 순환마디 부분을 완전히 일치시켜 소거하기 위해 $100x$와 $x$를 이용한다. $$ \\begin{aligned} x &= 0.383838\\cdots \\ 100x &= 38.383838\\cdots \\end{aligned} $$ 두 식을 변끼리 빼면 소수점 아래 순환하는 부분이 모두 소거되어 $99x = 38$이라는 정수 계수의 일차방정식으로 정리된다. 따라서 가장 편리한 식은 $100x - x$이므로 정답은 ②이다.",
    "score": 3,
    "points": 3,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_FRACTION_CONVERSION"
    ],
    "conditionKeys": [
      "COND_DECIMAL"
    ],
    "integrationPattern": "NONE",
    "rpmPrimaryRecordId": "M2-RPM-001",
    "sourceQid": 1,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q01-problem.plan.json"
  },
  {
    "id": 2,
    "category": "유리수와 순환소수",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "subUnit": "유리수와 순환소수",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "REPEATING_DECIMAL",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "유리수와 순환소수"
    ],
    "wide": false,
    "content": "순환소수 $x = 2.15333\\cdots$에 대한 다음 설명으로 옳지 않은 것은? [4점]",
    "choices": [
      "순환마디는 $3$이다.",
      "$x = \\dfrac{2153 - 215}{900}$이다.",
      "$x$는 무한소수이면서 유리수이다.",
      "$x = 2.15\\dot{3}$으로 나타낸다.",
      "$100x - 10x$를 이용하면 분수로 나타낼 수 있다."
    ],
    "answer": "⑤",
    "solution": "순환소수 $x = 2.15333\\cdots$의 성질을 각 선지별로 검토한다. $$ \\begin{aligned} \\text{① } & \\text{소수점 아래에서 } 3\\text{이 끝없이 반복되므로 순환마디는 } 3\\text{이다. (참)} \\\\ \\text{② } & 1000x = 2153.333\\cdots, \\quad 100x = 215.333\\cdots \\\\ & 1000x - 100x = 2153 - 215 \\implies 900x = 2153 - 215 \\\\ & x = \\frac{2153 - 215}{900} \\text{ (참)} \\\\ \\text{③ } & x\\text{는 소수점 아래 숫자가 끝없이 계속되는 무한소수이며, 분수로 나타낼 수 있으므로 유리수이다. (참)} \\\\ \\text{④ } & \\text{순환마디의 양 끝 숫자 위에 점을 찍으므로 } x = 2.15\\dot{3}\\text{으로 표기한다. (참)} \\\\ \\text{⑤ } & 100x = 215.333\\cdots, \\quad 10x = 21.533\\cdots \\\\ & \\text{두 식을 빼면 소수점 아래 자릿수가 일치하지 않아 순환마디가 소거되지 않는다. } \\\\ & \\text{따라서 분수로 나타내기 위해서는 } 1000x - 100x\\text{를 이용해야 한다. (거짓)} \\end{aligned} $$ 따라서 옳지 않은 것은 ⑤이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_REPEATING_NOTATION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "rpmPrimaryRecordId": "M2-RPM-001",
    "sourceQid": 2,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q02-problem.plan.json"
  },
  {
    "id": 3,
    "category": "유리수와 순환소수",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "subUnit": "유리수와 순환소수",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "REPEATING_DECIMAL",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "유리수와 순환소수"
    ],
    "wide": false,
    "content": "분수 $\\dfrac{1}{3}$과 $\\dfrac{4}{27}$를 소수로 나타내었을 때의 순환마디의 숫자의 개수를 각각 $x, y$라 할 때, $x + y$의 값을 구하면? [4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "각 분수를 나눗셈하여 순환마디를 구하고 그 길이를 센다. 1단계: $\\dfrac{1}{3}$을 소수로 나타낸다. $$ \\frac{1}{3} = 0.333\\cdots = 0.\\dot{3} $$ 순환마디는 $3$으로 숫자의 개수는 $1$개이다. $$ x = 1 $$ 2단계: $\\dfrac{4}{27}$를 소수로 나타낸다. $$ 4 \\div 27 = 0.148148148\\cdots = 0.\\dot{1}4\\dot{8} $$ 순환마디는 $148$로 숫자의 개수는 $3$개이다. $$ y = 3 $$ 3단계: $x + y$의 값을 계산한다. $$ x + y = 1 + 3 = 4 $$ 따라서 정답은 ①이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_FRACTION_CONVERSION"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-001",
    "sourceQid": 3,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q03-problem.plan.json"
  },
  {
    "id": 4,
    "category": "유리수와 순환소수",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "subUnit": "유리수와 순환소수",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "REPEATING_DECIMAL",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "유리수와 순환소수"
    ],
    "wide": false,
    "content": "분수 $\\dfrac{5}{13}$를 소수로 나타낼 때 소수점 아래 100번째 자리의 숫자를 구하면? [4점]",
    "choices": [
      "$3$",
      "$8$",
      "$4$",
      "$6$",
      "$1$"
    ],
    "answer": "④",
    "solution": "분수를 소수로 변환하여 순환마디를 구한 후 주기를 이용한다. 1단계: $5 \\div 13$의 나눗셈을 수행한다. $$ \\frac{5}{13} = 0.384615384615\\cdots = 0.\\dot{3}8461\\dot{5} $$ 순환마디는 $384615$이며 순환마디의 길이는 $6$이다. 2단계: $100$을 순환마디의 길이 $6$으로 나눈 나머지를 구한다. $$ 100 = 6 \\times 16 + 4 $$ 나머지가 $4$이므로 소수점 아래 100번째 자리의 숫자는 순환마디 $384615$의 $4$번째 숫자와 같다. 순환마디의 $4$번째 숫자는 $6$이다. 따라서 정답은 ④이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_PERIODICITY_MODULO"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-001",
    "sourceQid": 4,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q04-problem.plan.json"
  },
  {
    "id": 5,
    "category": "유리수와 순환소수",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "subUnit": "유리수와 순환소수",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "REPEATING_DECIMAL",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "유리수와 순환소수"
    ],
    "wide": false,
    "content": "분수 $\\dfrac{18}{75 \\times x}$를 소수로 나타내면 유한소수가 될 때, $x$의 값이 될 수 있는 모든 한 자리 자연수의 합을 구하면? [5점]",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "③",
    "solution": "분수를 기약분수로 나타내어 분모의 소인수 조건을 분석한다. 1단계: 분모와 분자를 소인수분해하여 약분한다. $$ \\frac{18}{75 \\times x} = \\frac{2 \\times 3^2}{(3 \\times 5^2) \\times x} = \\frac{2 \\times 3}{5^2 \\times x} = \\frac{6}{25x} $$ 2단계: $\\dfrac{6}{25x}$가 유한소수가 되려면 기약분수의 분모의 소인수가 $2$ 또는 $5$뿐이어야 한다. 이미 분모에 $5^2$이 있으므로, 한 자리 자연수 $x$는 소인수로 $2$와 $5$만을 갖거나, 분자의 소인수 $3$과 약분되어 분모에 소인수 $3$이 남지 않아야 한다. 즉, $x$의 소인수 중 $2$와 $5$ 이외의 소인수는 분자의 $3$과 최대 한 번 약분될 수 있는 $3$뿐이다. 3단계: 한 자리 자연수 $x \\in {1, 2, 3, 4, 5, 6, 7, 8, 9}$를 각각 검토한다.\n\n- $x = 1 = 1$ (유한소수 가능)  \n- $x = 2 = 2$ (유한소수 가능)  \n- $x = 3$: 분자의 $3$과 약분되어 분모에 $2, 5$만 남음 (유한소수 가능)  \n- $x = 4 = 2^2$ (유한소수 가능)  \n- $x = 5 = 5$ (유한소수 가능)  \n- $x = 6$: $\\dfrac{6}{25\\times6}=\\dfrac1{25}$이므로 분모의 소인수는 $5$뿐이다. (유한소수 가능)  \n- $x = 7$: 분모에 소인수 $7$이 남아 불가 (순환소수)  \n- $x = 8 = 2^3$ (유한소수 가능)  \n- $x = 9 = 3^2$: 분자의 $3$과 약분되어도 분모에 $3$이 남아 불가 (순환소수) 따라서 가능한 한 자리 자연수 $x$는 $1, 2, 3, 4, 5, 6, 8$이다. 4단계: 모든 $x$의 합을 구한다. $$ 1 + 2 + 3 + 4 + 5 + 6 + 8 = 29 $$ 그러므로 정답은 ③이다.",
    "score": 5,
    "points": 5,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION",
      "CC_REDUCING_FRACTION"
    ],
    "conditionKeys": [
      "COND_NATURAL",
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "rpmPrimaryRecordId": "M2-RPM-001",
    "sourceQid": 5,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q05-problem.plan.json"
  },
  {
    "id": 6,
    "category": "지수법칙",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "subUnit": "지수법칙",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "EXPONENT_LAW",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "지수법칙"
    ],
    "wide": false,
    "content": "다음 중 계산 결과가 나머지 넷과 다른 하나를 고르면? [4점]",
    "choices": [
      "$a^5 \\times a^3$",
      "$a^{16} \\div a^2$",
      "$(a^2)^4$",
      "$(ab)^4 \\div \\left(\\dfrac{b}{a}\\right)^4$",
      "$a \\times a^3 \\times a^4$"
    ],
    "answer": "②",
    "solution": "지수법칙을 적용하여 각 선지의 식을 밑 $a$의 단일 거듭제곱으로 정리한다. $$ \\begin{aligned} \\text{① } & a^5 \\times a^3 = a^{5+3} = a^8 \\\\ \\text{② } & a^{16} \\div a^2 = a^{16-2} = a^{14} \\\\ \\text{③ } & (a^2)^4 = a^{2 \\times 4} = a^8 \\\\ \\text{④ } & (ab)^4 \\div \\left(\\frac{b}{a}\\right)^4 = a^4b^4 \\div \\frac{b^4}{a^4} = a^4b^4 \\times \\frac{a^4}{b^4} = a^{4+4} = a^8 \\\\ \\text{⑤ } & a \\times a^3 \\times a^4 = a^{1+3+4} = a^8 \\end{aligned} $$ ①, ③, ④, ⑤의 계산 결과는 모두 $a^8$이지만, ②만 $a^{14}$이다. 따라서 나머지 넷과 다른 하나는 ②이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_EXPONENT_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "rpmPrimaryRecordId": "M2-RPM-007",
    "sourceQid": 6,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q06-problem.plan.json"
  },
  {
    "id": 7,
    "category": "지수법칙",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "subUnit": "지수법칙",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "EXPONENT_LAW",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "지수법칙"
    ],
    "wide": false,
    "content": "컴퓨터에서 데이터의 양을 나타내는 가장 작은 단위를 $1\\text{ bit}$(비트)라고 한다. 데이터의 양의 단위 사이의 관계가 다음과 같을 때, $8\\text{ MB}$는 몇 $\\text{bit}$인가? [4점]\n\n- $1\\text{ B} = 2^3\\text{ bit}$  \n- $1\\text{ KB} = 2^{10}\\text{ B}$  \n- $1\\text{ MB} = 2^{10}\\text{ KB}$",
    "choices": [
      "$2^{26}\\text{ bit}$",
      "$2^{27}\\text{ bit}$",
      "$2^{28}\\text{ bit}$",
      "$2^{29}\\text{ bit}$",
      "$2^{30}\\text{ bit}$"
    ],
    "answer": "①",
    "solution": "주어진 단위 환산 관계를 거듭제곱의 곱셈으로 차례대로 연결한다. 1단계: $1\\text{ MB}$를 $\\text{bit}$ 단위로 변환한다. $$ \\begin{aligned} 1\\text{ MB} &= 2^{10}\\text{ KB} \\ &= 2^{10} \\times 2^{10}\\text{ B} = 2^{20}\\text{ B} \\ &= 2^{20} \\times 2^3\\text{ bit} = 2^{23}\\text{ bit} \\end{aligned} $$ 2단계: $8\\text{ MB}$를 밑이 $2$인 거듭제곱으로 나타낸다. $$ 8 = 2^3 $$ 따라서 $8\\text{ MB}$는 다음과 같다. $$ 8\\text{ MB} = 2^3 \\times 1\\text{ MB} = 2^3 \\times 2^{23}\\text{ bit} = 2^{3 + 23}\\text{ bit} = 2^{26}\\text{ bit} $$ 그러므로 정답은 ①이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_EXPONENT_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-007",
    "sourceQid": 7,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q07-problem.plan.json"
  },
  {
    "id": 8,
    "category": "지수법칙",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "subUnit": "지수법칙",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "EXPONENT_LAW",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "지수법칙"
    ],
    "wide": false,
    "content": "$2^5 = A$일 때, $\\dfrac{1}{16^5}$을 $A$를 사용하여 나타내면? [4점]",
    "choices": [
      "$\\dfrac{1}{A^2}$",
      "$\\dfrac{1}{A^3}$",
      "$A^4$",
      "$\\dfrac{1}{A^5}$",
      "$\\dfrac{1}{A^4}$"
    ],
    "answer": "⑤",
    "solution": "밑 $16$을 소인수 $2$의 거듭제곱으로 변형하여 $2^5 = A$와 연결한다. 1단계: $16$은 $2^4$이므로 $16^5$의 지수를 변형한다. $$ 16^5 = (2^4)^5 = 2^{4 \\times 5} = 2^{20} $$ 2단계: $2^{20}$을 $2^5$의 거듭제곱 형태로 변형한다. $$ 2^{20} = (2^5)^4 $$ 3단계: $2^5 = A$를 대입한다. $$ 16^5 = A^4 $$ 따라서 역수를 취하면 다음과 같다. $$ \\frac{1}{16^5} = \\frac{1}{A^4} $$ 그러므로 정답은 ⑤이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_VARIABLE_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-007",
    "sourceQid": 8,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q08-problem.plan.json"
  },
  {
    "id": 9,
    "category": "지수법칙",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "subUnit": "지수법칙",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "EXPONENT_LAW",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "지수법칙"
    ],
    "wide": false,
    "content": "$(-3x^A y^2)^2 \\times x^4 y^3 \\div \\left(\\dfrac{x}{y^3}\\right)^B = C x^7 y^{16}$일 때, 세 상수 $A, B, C$에 대하여 $A + B + C$의 값을 구하면? [4점]",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "③",
    "solution": "좌변을 지수법칙을 이용하여 정리한 후 우변의 계수 및 지수와 비교한다. 1단계: 좌변의 거듭제곱과 곱셈, 나눗셈을 전개한다. $$ (-3x^A y^2)^2 = (-3)^2 (x^A)^2 (y^2)^2 = 9 x^{2A} y^4 $$ $$ 9 x^{2A} y^4 \\times x^4 y^3 = 9 x^{2A + 4} y^{4 + 3} = 9 x^{2A + 4} y^7 $$ $$ \\div \\left(\\frac{x}{y^3}\\right)^B = \\div \\frac{x^B}{y^{3B}} = \\times \\frac{y^{3B}}{x^B} $$ 따라서 좌변은 다음과 같다. $$ 9 x^{2A + 4 - B} y^{7 + 3B} $$ 2단계: 우변 $C x^7 y^{16}$과 계수 및 각 문자의 지수를 비교한다.\n\n- 계수 비교: $$ C = 9 $$  \n- $y$의 지수 비교: $$ 7 + 3B = 16 \\implies 3B = 9 \\implies B = 3 $$  \n- $x$의 지수 비교: $$ 2A + 4 - B = 7 \\implies 2A + 4 - 3 = 7 \\implies 2A + 1 = 7 \\implies 2A = 6 \\implies A = 3 $$ 3단계: $A + B + C$의 값을 구한다. $$ A + B + C = 3 + 3 + 9 = 15 $$ 따라서 정답은 ③이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_EXPONENT_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-007",
    "sourceQid": 9,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q09-problem.plan.json"
  },
  {
    "id": 10,
    "category": "다항식의 계산",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "subUnit": "다항식의 계산",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "POLYNOMIAL_OPERATIONS",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "다항식의 계산"
    ],
    "wide": false,
    "content": "다음 식 $a(6a - 4b) - a(8a - 11b)$를 전개하여 간단히 했을 때, $a^2$의 계수를 $A$, $ab$의 계수를 $B$라 하자. 이때 $A + B$의 값을 구하면? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "분배법칙으로 괄호를 풀고 동류항끼리 모아 정리한다. $$ \\begin{aligned} a(6a - 4b) - a(8a - 11b) &= (6a^2 - 4ab) - (8a^2 - 11ab) \\ &= 6a^2 - 4ab - 8a^2 + 11ab \\ &= (6 - 8)a^2 + (-4 + 11)ab \\ &= -2a^2 + 7ab \\end{aligned} $$ 따라서 $a^2$의 계수 $A = -2$, $ab$의 계수 $B = 7$이다. 두 계수의 합을 구하면 $$ A + B = -2 + 7 = 5 $$ 그러므로 정답은 ④이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_DISTRIBUTIVE_LAW"
    ],
    "conditionKeys": [
      "COND_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-012",
    "sourceQid": 10,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q10-problem.plan.json"
  },
  {
    "id": 11,
    "category": "다항식의 계산",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "subUnit": "다항식의 계산",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "POLYNOMIAL_OPERATIONS",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "다항식의 계산"
    ],
    "wide": false,
    "content": "다음 $\\square$ 안에 알맞은 식을 구하면? [4점]\n\n$$\\dfrac{3}{2}xy \\times (\\square) \\div x^2y = 12x^2y - 18xy^2$$",
    "choices": [
      "$8x^3y - 12x^2y^2$",
      "$8x^2y - 12xy^2$",
      "$6x^3y - 9x^2y^2$",
      "$18x^3y - 27x^2y^2$",
      "$8xy - 12y^2$"
    ],
    "answer": "①",
    "solution": "등식의 성질과 역연산을 이용하여 $\\square$에 대하여 식을 푼다. 1단계: $\\square$를 구하기 위해 양변에 $x^2y$를 곱하고 $\\dfrac{3}{2}xy$로 나눈다. $$ \\begin{aligned} \\square &= (12x^2y - 18xy^2) \\times x^2y \\div \\left(\\frac{3}{2}xy\\right) \\ &= (12x^2y - 18xy^2) \\times x^2y \\times \\frac{2}{3xy} \\end{aligned} $$ 2단계: 먼저 $x^2y \\times \\dfrac{2}{3xy}$를 계산한다. $$ \\frac{2x^2y}{3xy} = \\frac{2x}{3} $$ 3단계: 다항식에 분배하여 곱한다. $$ \\begin{aligned} \\square &= (12x^2y - 18xy^2) \\times \\frac{2x}{3} \\ &= 12x^2y \\times \\frac{2x}{3} - 18xy^2 \\times \\frac{2x}{3} \\ &= 4 \\times 2 x^{2+1}y - 6 \\times 2 x^{1+1}y^2 \\ &= 8x^3y - 12x^2y^2 \\end{aligned} $$ 따라서 알맞은 식은 $8x^3y - 12x^2y^2$이므로 정답은 ①이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_DISTRIBUTIVE_LAW"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-012",
    "sourceQid": 11,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q11-problem.plan.json"
  },
  {
    "id": 12,
    "category": "다항식의 계산",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "subUnit": "다항식의 계산",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "POLYNOMIAL_OPERATIONS",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "다항식의 계산"
    ],
    "wide": false,
    "content": "어떤 다항식을 $-\\dfrac{1}{2}xy$로 나누어야 할 것을 잘못하여 곱했더니 $4x^2y - 8xy^2$이 되었다. 이때 바르게 계산한 식을 구하면? [4점]",
    "choices": [
      "$-\\dfrac{16}{y} + \\dfrac{32}{x}$",
      "$-\\dfrac{8}{y} + \\dfrac{16}{x}$",
      "$\\dfrac{16}{y} - \\dfrac{32}{x}$",
      "$\\dfrac{32}{x} - \\dfrac{16}{y}$",
      "$16x - 32y$"
    ],
    "answer": "③",
    "solution": "어떤 다항식을 먼저 구한 후 원래의 나눗셈을 바르게 수행한다. 1단계: 어떤 다항식을 $P$라 하자. 잘못하여 곱한 결과가 $4x^2y - 8xy^2$이므로 $$ P \\times \\left(-\\frac{1}{2}xy\\right) = 4x^2y - 8xy^2 $$ 양변을 $-\\dfrac{1}{2}xy$로 나눈다. $$ \\begin{aligned} P &= (4x^2y - 8xy^2) \\div \\left(-\\frac{1}{2}xy\\right) \\ &= (4x^2y - 8xy^2) \\times \\left(-\\frac{2}{xy}\\right) \\ &= -8x + 16y \\end{aligned} $$ 2단계: 바르게 계산한 식을 구한다. $P$를 원래 나누어야 했던 $-\\dfrac{1}{2}xy$로 나눈다. $$ \\begin{aligned} P \\div \\left(-\\frac{1}{2}xy\\right) &= (-8x + 16y) \\times \\left(-\\frac{2}{xy}\\right) \\ &= \\frac{(-8x) \\times (-2)}{xy} + \\frac{16y \\times (-2)}{xy} \\ &= \\frac{16x}{xy} - \\frac{32y}{xy} \\ &= \\frac{16}{y} - \\frac{32}{x} \\end{aligned} $$ 따라서 바르게 계산한 식은 $\\dfrac{16}{y} - \\dfrac{32}{x}$이므로 정답은 ③이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_DISTRIBUTIVE_LAW"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-012",
    "sourceQid": 12,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q12-problem.plan.json"
  },
  {
    "id": 13,
    "category": "다항식의 계산",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "subUnit": "다항식의 계산",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "POLYNOMIAL_OPERATIONS",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "다항식의 계산"
    ],
    "wide": false,
    "content": "다음 식 $\\dfrac{4x - 2x^3}{x} - \\dfrac{9x^3 - 7x^5}{x^3}$을 바르게 계산하면? [4점]",
    "choices": [
      "$5x^2 + 5$",
      "$5x^2 - 5$",
      "$-5x^2 - 5$",
      "$9x^2 - 5$",
      "$5x^2 - 9$"
    ],
    "answer": "②",
    "solution": "두 분수식을 각각 항별로 약분하여 정리한 후 뺄셈을 수행한다. 1단계: 첫 번째 분수식을 계산한다. $$ \\frac{4x - 2x^3}{x} = \\frac{4x}{x} - \\frac{2x^3}{x} = 4 - 2x^2 $$ 2단계: 두 번째 분수식을 계산한다. $$ \\frac{9x^3 - 7x^5}{x^3} = \\frac{9x^3}{x^3} - \\frac{7x^5}{x^3} = 9 - 7x^2 $$ 3단계: 두 식의 뺄셈을 괄호를 풀어 계산한다. $$ \\begin{aligned} (4 - 2x^2) - (9 - 7x^2) &= 4 - 2x^2 - 9 + 7x^2 \\ &= (-2 + 7)x^2 + (4 - 9) \\ &= 5x^2 - 5 \\end{aligned} $$ 따라서 바르게 계산한 식은 $5x^2 - 5$이므로 정답은 ②이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_DISTRIBUTIVE_LAW"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-012",
    "sourceQid": 13,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q13-problem.plan.json"
  },
  {
    "id": 14,
    "category": "지수법칙",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "subUnit": "지수법칙",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "EXPONENT_LAW",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "지수법칙"
    ],
    "wide": false,
    "content": "두 원기둥 A, B가 있다. 원기둥 B의 높이는 원기둥 A의 높이의 $\\dfrac{1}{3}$배이고, 원기둥 B의 밑면의 반지름의 길이는 원기둥 A의 밑면의 반지름의 길이의 $2$배이다. 이때 원기둥 A의 부피는 원기둥 B의 부피의 몇 배인지 구하면? [4점]",
    "choices": [
      "$\\dfrac{1}{4}$배",
      "$\\dfrac{1}{3}$배",
      "$\\dfrac{2}{3}$배",
      "$\\dfrac{4}{3}$배",
      "$\\dfrac{3}{4}$배"
    ],
    "answer": "⑤",
    "solution": "원기둥의 부피 공식 $V = \\pi r^2 h$를 적용하여 두 원기둥의 부피의 비를 구한다. 1단계: 원기둥 A의 밑면의 반지름의 길이를 $r$, 높이를 $h$라 하자. 원기둥 A의 부피는 다음과 같다. $$ V_A = \\pi r^2 h $$ 2단계: 원기둥 B의 반지름과 높이를 $r, h$로 나타내어 부피를 구한다. 원기둥 B의 반지름은 $2r$, 높이는 $\\dfrac{1}{3}h$이므로 $$ V_B = \\pi (2r)^2 \\times \\left(\\frac{1}{3}h\\right) = \\pi \\times 4r^2 \\times \\frac{1}{3}h = \\frac{4}{3}\\pi r^2 h = \\frac{4}{3}V_A $$ 3단계: 원기둥 A의 부피가 원기둥 B의 부피의 몇 배인지 계산한다. $$ V_A = \\frac{3}{4}V_B $$ 따라서 원기둥 A의 부피는 원기둥 B의 부피의 $\\dfrac{3}{4}$배이므로 정답은 ⑤이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_GEOMETRIC_VOLUME"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-007",
    "sourceQid": 14,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q14-problem.plan.json"
  },
  {
    "id": 15,
    "category": "일차부등식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-02",
    "standardUnit": "일차부등식",
    "standardUnitOrder": 2,
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "subUnit": "일차부등식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_INEQUALITY",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차부등식"
    ],
    "wide": false,
    "content": "다음 <보기> 중에서 일차부등식이 아닌 것만을 있는 대로 고른 것은? [3점]\n\n<보기> ㄱ. $9 - 3x = 2x - 1$ ㄴ. $3x + 4 > 0$ ㄷ. $x > 7$ ㄹ. $2x^2 - x \\ge 2x^2 + 3x - 5$ ㅁ. $-\\dfrac{1}{2x} - \\dfrac{3}{5} \\ge \\dfrac{1}{5x}$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㅁ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄹ, ㅁ"
    ],
    "answer": "②",
    "solution": "부등식을 모든 항을 좌변으로 이항하여 정리했을 때, $(\\text{일차식}) > 0, < 0, \\ge 0, \\le 0$의 형태가 되는지를 점검한다. $$ \\begin{aligned} \\text{ㄱ: } & 9 - 3x = 2x - 1 \\implies -5x + 10 = 0 \\\\ & \\text{부등호가 없고 등호만 있는 일차방정식이다. (일차부등식 아님)} \\\\ \\text{ㄴ: } & 3x + 4 > 0 \\\\ & \\text{좌변이 일차식인 일차부등식이다. (일차부등식 맞음)} \\\\ \\text{ㄷ: } & x - 7 > 0 \\\\ & \\text{좌변이 일차식인 일차부등식이다. (일차부등식 맞음)} \\\\ \\text{ㄹ: } & 2x^2 - x \\ge 2x^2 + 3x - 5 \\\\ & 2x^2 - x - 2x^2 - 3x + 5 \\ge 0 \\implies -4x + 5 \\ge 0 \\\\ & \\text{이차항이 소거되고 일차항이 남으므로 일차부등식이다. (일차부등식 맞음)} \\\\ \\text{ㅁ: } & -\\frac{1}{2x} - \\frac{3}{5} \\ge \\frac{1}{5x} \\\\ & \\text{미지수 } x\\text{가 분모에 있으므로 다항식이 아니며, 일차부등식이 아니다. (일차부등식 아님)} \\end{aligned} $$ 따라서 일차부등식이 아닌 것은 ㄱ, ㅁ이므로 정답은 ②이다.",
    "score": 3,
    "points": 3,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_LINEAR_INEQUALITY_WORD_PROBLEM_SPEED",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ORDER_COMPARISON"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_SIGN"
    ],
    "integrationPattern": "CASE_BRANCH",
    "rpmPrimaryRecordId": "M2-RPM-018",
    "sourceQid": 15,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q15-problem.plan.json"
  },
  {
    "id": 16,
    "category": "일차부등식의 활용",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-02",
    "standardUnit": "일차부등식",
    "standardUnitOrder": 2,
    "subUnitKey": "M2-02-LINEAR_INEQUALITY_WORD",
    "subUnit": "일차부등식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_INEQUALITY_WORD_PROBLEM",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차부등식의 활용"
    ],
    "wide": false,
    "content": "다음 문장을 부등식으로 나타낸 것 중 옳지 않은 것은? [4점]",
    "choices": [
      "$x$에서 $4$를 뺀 값은 $x$의 $3$배보다 작다. $\\rightarrow x - 4 < 3x$",
      "이 놀이기구는 키가 $120\\text{ cm}$ 이상 탑승 가능하다. (탑승객의 키: $x\\text{ cm}$) $\\rightarrow x \\ge 120$",
      "$1$개에 $800$원인 빵 $x$개의 가격은 $5{,}000$원 이하이다. $\\rightarrow 800x \\le 5000$",
      "한 자루에 $1{,}200$원인 볼펜 $5$자루의 값과 필통 값 $4{,}000$원을 합한 금액이 $15{,}000$원보다 적다. $\\rightarrow 1200 + 5 + 4000 < 15000$",
      "길이가 $x\\text{ m}$인 끈에서 $5\\text{ m}$를 사용하고 남은 길이는 $3\\text{ m}$보다 길다. $\\rightarrow x - 5 > 3$"
    ],
    "answer": "④",
    "solution": "문장의 수량 관계를 부등호 및 사칙연산 기호로 옳게 나타내었는지 검토한다. $$ \\begin{aligned} \\text{① } & x\\text{에서 } 4\\text{를 뺀 값: } x - 4, \\quad x\\text{의 } 3\\text{배보다 작다: } < 3x \\implies x - 4 < 3x \\text{ (옳음)} \\\\ \\text{② } & x\\text{가 } 120 \\text{ 이상: } x \\ge 120 \\text{ (옳음)} \\\\ \\text{③ } & 1\\text{개에 } 800\\text{원인 빵 } x\\text{개의 가격: } 800x, \\quad 5000\\text{원 이하: } \\le 5000 \\implies 800x \\le 5000 \\text{ (옳음)} \\\\ \\text{④ } & 1\\text{자루에 } 1{,}200\\text{원인 볼펜 } 5\\text{자루의 값은 } 1200 \\times 5\\text{원이다.} \\\\ & \\text{필통 값 } 4{,}000\\text{원을 더한 총금액은 } 1200 \\times 5 + 4000\\text{이어야 한다.} \\\\ & \\text{선지에서는 } 1200 + 5 + 4000\\text{으로 곱셈을 덧셈으로 잘못 표기하였다. (옳지 않음)} \\\\ \\text{⑤ } & x\\text{에서 } 5\\text{를 사용하고 남은 길이: } x - 5, \\quad 3\\text{보다 길다: } > 3 \\implies x - 5 > 3 \\text{ (옳음)} \\end{aligned} $$ 따라서 옳지 않은 것은 ④이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_LINEAR_INEQUALITY_WORD_PROBLEM_SPEED",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ORDER_COMPARISON"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_SIGN"
    ],
    "integrationPattern": "CASE_BRANCH",
    "rpmPrimaryRecordId": "M2-RPM-024",
    "sourceQid": 16,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q16-problem.plan.json"
  },
  {
    "id": 17,
    "category": "일차부등식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-02",
    "standardUnit": "일차부등식",
    "standardUnitOrder": 2,
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "subUnit": "일차부등식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_INEQUALITY",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차부등식"
    ],
    "wide": false,
    "content": "일차부등식 $2 - 0.5x \\le 0.5$를 만족시키는 $x$의 값 중에서 가장 작은 정수는? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "소수 계수를 정수로 변형하여 부등식을 푼다. 1단계: 양변에 $10$을 곱한다. $$ 20 - 5x \\le 5 $$ 2단계: 상수항 $20$을 우변으로 이항한다. $$ -5x \\le 5 - 20 \\implies -5x \\le -15 $$ 3단계: 양변을 음수 $-5$로 나누면 부등호의 방향이 바뀐다. $$ x \\ge \\frac{-15}{-5} \\implies x \\ge 3 $$ 4단계: $x \\ge 3$을 만족시키는 가장 작은 정수는 $3$이다. 따라서 정답은 ③이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_LINEAR_INEQUALITY_WORD_PROBLEM_SPEED",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ORDER_COMPARISON"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-018",
    "sourceQid": 17,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q17-problem.plan.json"
  },
  {
    "id": 18,
    "category": "일차부등식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-02",
    "standardUnit": "일차부등식",
    "standardUnitOrder": 2,
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "subUnit": "일차부등식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_INEQUALITY",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차부등식"
    ],
    "wide": false,
    "content": "$a < b$일 때, 다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "$a - 4 < b - 4$",
      "$4a + 3 < 4b + 3$",
      "$-\\dfrac{a}{3} > -\\dfrac{b}{3}$",
      "$7 - a > 7 - b$",
      "$-\\dfrac{a + 3}{2} < -\\dfrac{b + 3}{2}$"
    ],
    "answer": "⑤",
    "solution": "부등식의 양변에 음수를 곱하거나 나눌 때만 부등호의 방향이 바뀐다는 기본 성질을 검토한다. $$ \\begin{aligned} \\text{① } & a < b\\text{의 양변에서 } 4\\text{를 빼면 } a - 4 < b - 4 \\text{ (참)} \\\\ \\text{② } & a < b\\text{의 양변에 } 4\\text{를 곱하고 } 3\\text{을 더하면 } 4a + 3 < 4b + 3 \\text{ (참)} \\\\ \\text{③ } & a < b\\text{의 양변을 음수 } -3\\text{으로 나누면 부등호 방향이 바뀌어 } -\\frac{a}{3} > -\\frac{b}{3} \\text{ (참)} \\\\ \\text{④ } & a < b\\text{의 양변에 } -1\\text{을 곱하면 } -a > -b, \\quad 7\\text{을 더하면 } 7 - a > 7 - b \\text{ (참)} \\\\ \\text{⑤ } & a < b\\text{의 양변에 } 3\\text{을 더하면 } a + 3 < b + 3, \\\\ & \\text{양변을 음수 } -2\\text{로 나누면 부등호 방향이 바뀌어 } -\\frac{a + 3}{2} > -\\frac{b + 3}{2}\\text{이어야 한다.} \\\\ & \\text{선지에서는 부등호 방향을 바꾸지 않았으므로 옳지 않다. (거짓)} \\end{aligned} $$ 따라서 옳지 않은 것은 ⑤이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 1,
    "problemTypeKey": "PT_M2_LINEAR_INEQUALITY_WORD_PROBLEM_SPEED",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ORDER_COMPARISON"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_SIGN"
    ],
    "integrationPattern": "CASE_BRANCH",
    "rpmPrimaryRecordId": "M2-RPM-018",
    "sourceQid": 18,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q18-problem.plan.json"
  },
  {
    "id": 19,
    "category": "일차부등식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-02",
    "standardUnit": "일차부등식",
    "standardUnitOrder": 2,
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "subUnit": "일차부등식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_INEQUALITY",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차부등식"
    ],
    "wide": false,
    "content": "다음 두 일차부등식의 해가 같을 때, 상수 $a$의 값은? [4점]\n\n$$\\dfrac{1}{2}x < \\dfrac{3}{4} + \\dfrac{1}{8}x, \\quad 2(a - 0.2x) > x$$",
    "choices": [
      "$\\dfrac{7}{5}$",
      "$\\dfrac{8}{5}$",
      "$\\dfrac{9}{5}$",
      "$2$",
      "$\\dfrac{11}{5}$"
    ],
    "answer": "①",
    "solution": "두 부등식을 각각 풀어 해의 범위를 비교한다. 1단계: 첫 번째 부등식의 양변에 분모의 최소공배수 $8$을 곱한다. $$ \\begin{aligned} 8 \\times \\frac{1}{2}x &< 8 \\times \\left(\\frac{3}{4} + \\frac{1}{8}x\\right) \\ 4x &< 6 + x \\ 3x &< 6 \\ x &< 2 \\end{aligned} $$ 2단계: 두 번째 부등식을 푼다. $$ \\begin{aligned} 2a - 0.4x &> x \\ -0.4x - x &> -2a \\ -1.4x &> -2a \\end{aligned} $$ 양변에 $-10$을 곱하면 부등호의 방향이 바뀐다. $$ 14x < 20a \\implies x < \\frac{20a}{14} = \\frac{10a}{7} $$ 3단계: 두 부등식의 해가 서로 같으므로 경계값을 비교한다. $$ \\begin{aligned} \\frac{10a}{7} &= 2 \\ 10a &= 14 \\ a &= \\frac{14}{10} = \\frac{7}{5} \\end{aligned} $$ 따라서 상수 $a$의 값은 $\\dfrac{7}{5}$이므로 정답은 ①이다.",
    "score": 4,
    "points": 4,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_LINEAR_INEQUALITY_WORD_PROBLEM_SPEED",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_FRACTION_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-018",
    "sourceQid": 19,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q19-problem.plan.json"
  },
  {
    "id": 20,
    "category": "일차부등식의 활용",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-02",
    "standardUnit": "일차부등식",
    "standardUnitOrder": 2,
    "subUnitKey": "M2-02-LINEAR_INEQUALITY_WORD",
    "subUnit": "일차부등식의 활용",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_INEQUALITY_WORD_PROBLEM",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "일차부등식의 활용"
    ],
    "wide": false,
    "content": "서우가 산을 등산하는 데, 올라갈 때는 시속 $3\\text{ km}$로 걷고, 정상에서 $20$분 동안 휴식을 취한 후, 내려올 때는 같은 길을 시속 $4\\text{ km}$로 걸어서 총 $2$시간 $40$분 이내에 산행을 마치려고 한다. 서우가 최대 몇 $\\text{km}$ 떨어진 곳까지 올라갔다 올 수 있는지 구하면? [5점]",
    "choices": [
      "$\\dfrac{5}{2}\\text{ km}$",
      "$3\\text{ km}$",
      "$\\dfrac{7}{2}\\text{ km}$",
      "$4\\text{ km}$",
      "$\\dfrac{9}{2}\\text{ km}$"
    ],
    "answer": "④",
    "solution": "등산 코스의 편도 거리를 $x\\text{ km}$라 두고 시간 부등식을 세운다. 1단계: 단위(시간)를 일치시킨다.\n\n- 휴식 시간: $20\\text{분} = \\dfrac{20}{60}\\text{시간} = \\dfrac{1}{3}\\text{시간}$  \n- 총 제한 시간: $2\\text{시간 } 40\\text{분} = 2 + \\dfrac{40}{60} = 2 + \\dfrac{2}{3} = \\dfrac{8}{3}\\text{시간}$ 2단계: 총 소요 시간에 대한 부등식을 세운다. $$ (\\text{올라갈 때 시간}) + (\\text{휴식 시간}) + (\\text{내려올 때 시간}) \\le \\frac{8}{3} $$ $$ \\frac{x}{3} + \\frac{1}{3} + \\frac{x}{4} \\le \\frac{8}{3} $$ 3단계: 양변에 분모의 최소공배수 $12$를 곱한다. $$ \\begin{aligned} 4x + 4 + 3x &\\le 32 \\ 7x + 4 &\\le 32 \\ 7x &\\le 28 \\ x &\\le 4 \\end{aligned} $$ 따라서 최대 $4\\text{ km}$ 떨어진 곳까지 올라갔다 올 수 있으므로 정답은 ④이다.",
    "score": 5,
    "points": 5,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M2_LINEAR_INEQUALITY_WORD_PROBLEM_SPEED",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_TIME_SPEED_DISTANCE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-024",
    "sourceQid": 20,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q20-problem.plan.json"
  },
  {
    "id": 21,
    "category": "지수법칙",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "subUnit": "지수법칙",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "EXPONENT_LAW",
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형",
      "지수법칙"
    ],
    "wide": false,
    "content": "$A = 3^3 + 3^3 + 3^3$, $B = 9^4 + 9^4 + 9^4$일 때, 다음 물음에 답하시오. (단, 풀이 과정에 지수법칙을 적용한 과정을 구체적으로 나타낼 것) [6점]\n\n(1) $A, B$를 각각 $3$의 거듭제곱을 사용하여 나타내시오. [4점] (2) $B \\div A$의 값을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $A = 3^4, B = 3^9$  (2) $3^5$",
    "solution": "지수법칙과 거듭제곱의 성질을 단계별로 서술한다.\n\n(1) [4점] 동일한 거듭제곱의 덧셈을 곱셈으로 바꾸고 밑을 $3$으로 통일한다. $A$는 $3^3$이 $3$개 더해진 것이므로 $$ A = 3^3 + 3^3 + 3^3 = 3 \\times 3^3 = 3^{1 + 3} = 3^4 \\quad [2\\text{점}] $$ $B$는 $9^4$이 $3$개 더해진 것이고 $9 = 3^2$이므로 $$ \\begin{aligned} B &= 9^4 + 9^4 + 9^4 = 3 \\times 9^4 \\ &= 3 \\times (3^2)^4 = 3 \\times 3^{2 \\times 4} \\ &= 3^1 \\times 3^8 = 3^{1 + 8} = 3^9 \\quad [2\\text{점}] \\end{aligned} $$\n\n(2) [2점] 밑이 같은 거듭제곱의 나눗셈 지수법칙을 적용한다. $$ \\begin{aligned} B \\div A &= 3^9 \\div 3^4 \\ &= 3^{9 - 4} \\ &= 3^5 \\quad [2\\text{점}] \\end{aligned} $$ (참고: $3^5 = 243$으로 답해도 정답으로 인정한다.)\n\n따라서 (1) $A = 3^4, B = 3^9$, (2) $3^5$이다.",
    "score": 6,
    "points": 6,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_EXPONENT_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-007",
    "sourceQid": 21,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q21-problem.plan.json"
  },
  {
    "id": 22,
    "category": "다항식의 계산",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-01",
    "standardUnit": "수와 식",
    "standardUnitOrder": 1,
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "subUnit": "다항식의 계산",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "POLYNOMIAL_OPERATIONS",
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형",
      "다항식의 계산"
    ],
    "wide": false,
    "content": "$x = \\dfrac{3}{4}, y = 2$일 때, 식 $(8x^2 - 12xy) \\div (-4x) - (6x^2y - 9xy + 15xy^2) \\div \\left(\\dfrac{3}{2}xy\\right)$의 값을 구하려고 한다. 다음 물음에 답하시오. (단, 다항식의 사칙계산을 이용한 풀이 과정을 명확히 나타낼 것) [7점]\n\n(1) 주어진 식을 간단히 계산하시오. [4점] (2) (1)의 결과에 $x = \\dfrac{3}{4}, y = 2$를 대입하여 주어진 식의 값을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $-6x - 7y + 6$  (2) $-\\dfrac{25}{2}$",
    "solution": "다항식의 나눗셈을 전개하고 식의 값을 대입하여 계산한다.\n\n(1) [4점] 첫 번째 괄호의 나눗셈을 계산한다. $$ \\begin{aligned} (8x^2 - 12xy) \\div (-4x) &= \\frac{8x^2}{-4x} - \\frac{12xy}{-4x} \\ &= -2x + 3y \\quad [1.5\\text{점}] \\end{aligned} $$ 두 번째 괄호의 나눗셈을 역수의 곱셈으로 계산한다. $$ \\begin{aligned} (6x^2y - 9xy + 15xy^2) \\div \\left(\\frac{3}{2}xy\\right) &= (6x^2y - 9xy + 15xy^2) \\times \\frac{2}{3xy} \\ &= 6x^2y \\times \\frac{2}{3xy} - 9xy \\times \\frac{2}{3xy} + 15xy^2 \\times \\frac{2}{3xy} \\ &= 4x - 6 + 10y \\quad [1.5\\text{점}] \\end{aligned} $$ 두 식의 뺄셈을 동류항끼리 정리한다. $$ \\begin{aligned} (-2x + 3y) - (4x - 6 + 10y) &= -2x + 3y - 4x + 6 - 10y \\ &= (-2 - 4)x + (3 - 10)y + 6 \\ &= -6x - 7y + 6 \\quad [1\\text{점}] \\end{aligned} $$\n\n(2) [3점] 간단히 한 식 $-6x - 7y + 6$에 $x = \\dfrac{3}{4}, y = 2$를 대입한다. $$ \\begin{aligned} -6 \\times \\frac{3}{4} - 7(2) + 6 &= -\\frac{9}{2} - 14 + 6 \\ &= -\\frac{9}{2} - 8 \\ &= -\\frac{9}{2} - \\frac{16}{2} \\ &= -\\frac{25}{2} \\quad [3\\text{점}] \\end{aligned} $$\n\n따라서 (1) $-6x - 7y + 6$, (2) $-\\dfrac{25}{2}$이다.",
    "score": 7,
    "points": 7,
    "difficultyBucket": 2,
    "problemTypeKey": "PT_M2_MONOMIAL_MULTIPLICATION_DIVISION",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_FRACTION_ARITHMETIC",
      "CC_DISTRIBUTIVE_LAW"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-012",
    "sourceQid": 22,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q22-problem.plan.json"
  },
  {
    "id": 23,
    "category": "일차부등식",
    "standardCourse": "중2",
    "curriculum": "2015",
    "curriculumKey": "2015",
    "courseKey": "M2",
    "standardUnitKey": "M2-02",
    "standardUnit": "일차부등식",
    "standardUnitOrder": 2,
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "subUnit": "일차부등식",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "LINEAR_INEQUALITY",
    "questionType": "서술형",
    "layoutTag": "grid",
    "tags": [
      "서술형",
      "일차부등식"
    ],
    "wide": false,
    "content": "일차부등식 $5x - 3 \\le -ax + b$의 해를 수직선 위에 나타내었을 때, 경계값 $-1$을 포함하여 오른쪽 방향($x \\ge -1$)을 가리킬 때, $a + b$의 값을 구하는 풀이 과정과 답을 쓰시오. (단, $a, b$는 상수이고 $a < -5$이다.) [7점]",
    "choices": [],
    "answer": "-8",
    "solution": "부등식을 정리하여 수직선의 해집합과 계수를 비교한다.\n\n1단계: 주어진 일차부등식을 $x$에 관하여 푼다. $$ \\begin{aligned} 5x - 3 &\\le -ax + b \\ 5x + ax &\\le b + 3 \\ (5 + a)x &\\le b + 3 \\quad [2\\text{점}] \\end{aligned} $$ 조건에서 $a < -5$이므로 양변에 $5$를 더하면 $$ 5 + a < 0 $$ 즉, $x$의 계수 $5 + a$는 음수이다. 양변을 음수 $5 + a$로 나누면 부등호의 방향이 반대로 바뀐다. $$ x \\ge \\frac{b + 3}{5 + a} \\quad [2\\text{점}] $$\n\n2단계: 수직선에 나타난 해와 경계값을 비교한다. 수직선이 나타내는 해는 $x \\ge -1$이므로 $$ \\frac{b + 3}{5 + a} = -1 \\quad [2\\text{점}] $$ 양변에 $5 + a$를 곱한다. $$ b + 3 = -(5 + a) = -5 - a $$ $-a$를 좌변으로, $3$을 우변으로 이항하여 $a + b$를 정리한다. $$ \\begin{aligned} a + b &= -5 - 3 \\ a + b &= -8 \\quad [1\\text{점}] \\end{aligned} $$\n\n따라서 $a + b$의 값은 $-8$이다.",
    "score": 7,
    "points": 7,
    "difficultyBucket": 3,
    "problemTypeKey": "PT_M2_LINEAR_INEQUALITY_WORD_PROBLEM_SPEED",
    "templateKey": "",
    "crossConceptKeys": [
      "CC_ORDER_COMPARISON"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_SIGN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "rpmPrimaryRecordId": "M2-RPM-018",
    "sourceQid": 23,
    "variationType": "NUMERIC",
    "problemPlanRef": "archive/exams/similar/middle/m2/1mid/25_연향중_1학기_중간_중2_유사_plans/q23-problem.plan.json"
  }
];
