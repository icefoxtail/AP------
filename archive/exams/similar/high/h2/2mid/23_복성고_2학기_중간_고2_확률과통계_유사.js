window.examTitle = "23_복성고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_복성고_2학기_중간_고2_확률과통계_유사";

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "INDEPENDENCE",
    "category": "독립사건과 곱셈정리",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립사건의 확률"
    ],
    "content": "한 개의 주사위와 한 개의 동전을 동시에 던질 때, 주사위는 $4$ 이하의 눈이 나오고 동전은 뒷면이 나올 확률은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{6}$"
    ],
    "answer": "②",
    "solution": "주사위에서 $4$ 이하의 눈이 나올 확률은 $\\dfrac{4}{6}=\\dfrac{2}{3}$이고, 동전에서 뒷면이 나올 확률은 $\\dfrac{1}{2}$이다.\n두 시행의 결과는 서로 독립이므로 구하는 확률은 $\\dfrac{2}{3}\\times\\dfrac{1}{2}=\\dfrac{1}{3}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 독립인 두 시행(주사위와 동전)의 각 사건 확률을 구해 바로 곱하는 기초 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE",
    "subUnit": "독립사건과 곱셈정리",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "조건부확률",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "H2-PS-RPM-017",
    "originalCategory": ""
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CONDITIONAL_PROBABILITY",
    "category": "조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "한 개의 주사위를 두 번 던질 때, 첫 번째 나온 눈의 수가 두 번째 나온 눈의 수보다 작은 사건을 $A$, 두 눈의 수의 곱이 짝수인 사건을 $B$라 하자. 이때 $P(B\\mid A)$의 값은?",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{9}{10}$"
    ],
    "answer": "③",
    "solution": "두 눈의 수를 순서쌍 $(a,b)$로 나타내면 사건 $A$는 $a<b$이므로 경우의 수는 $\\binom{6}{2}=15$가지이다.\n사건 $A$ 중에서 두 눈의 곱 $ab$가 홀수인 경우는 $a,b$가 모두 홀수인 $(1,3),(1,5),(3,5)$의 $3$가지뿐이므로, 곱이 짝수인 사건 $A\\cap B$의 경우의 수는 $15-3=12$가지이다.\n따라서 $P(B\\mid A)=\\dfrac{n(A\\cap B)}{n(A)}=\\dfrac{12}{15}=\\dfrac{4}{5}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대소 조건 사건을 표본공간으로 축소한 뒤 곱이 짝수인 경우를 여사건으로 세어 조건부확률을 구하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "subUnit": "조건부확률",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "조건부확률",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "H2-PS-RPM-015",
    "originalCategory": ""
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "$7$개의 동전을 동시에 던질 때, 뒷면이 $3$개 이하로 나올 확률은?",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{7}{16}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "뒷면이 나오는 개수를 $X$라 하면 $\\binom{7}{k}=\\binom{7}{7-k}$이므로 $P(X=k)=P(X=7-k)$이다.\n따라서 $P(X\\le 3)=P(X\\ge 4)$이고 두 사건은 서로 여사건이므로 $P(X\\le 3)+P(X\\ge 4)=1$에서 $P(X\\le 3)=\\dfrac{1}{2}$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 개 동전 던지기에서 대칭성을 이용하면 계산 없이 확률이 1/2임을 바로 알 수 있는 기초 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "subUnit": "확률의 뜻과 활용",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률의 뜻과 활용",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "H2-PS-RPM-012",
    "originalCategory": ""
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "표본공간과 사건"
    ],
    "content": "$1$년을 $365$일이라 할 때, 생일이 $365$일에 균등하게 분포하며 서로 독립이라고 가정한다. 어느 학급 학생 $18$명의 생일이 모두 서로 다를 확률은?",
    "choices": [
      "$\\dfrac{{}_{365}\\mathrm{P}_{18}}{{}_{365}\\Pi_{18}}$",
      "$\\dfrac{{}_{365}\\mathrm{C}_{18}}{{}_{365}\\Pi_{18}}$",
      "$\\dfrac{{}_{365}\\mathrm{P}_{18}}{{}_{365}\\mathrm{C}_{18}}$",
      "$1-\\left(\\dfrac{1}{365}\\right)^{18}$",
      "$\\dfrac{347}{365}$"
    ],
    "answer": "①",
    "solution": "$18$명에게 $365$일의 생일을 배정하는 전체 경우의 수는 중복순열 ${}_{365}\\Pi_{18}=365^{18}$이다.\n생일이 모두 서로 다른 경우의 수는 $365$일 중에서 서로 다른 $18$일을 택하여 순서대로 배정하는 순열의 수 ${}_{365}\\mathrm{P}_{18}$이다.\n따라서 구하는 확률은 $\\dfrac{{}_{365}\\mathrm{P}_{18}}{{}_{365}\\Pi_{18}}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "생일 문제에서 전체 경우(중복순열)와 서로 다른 경우(순열)를 구분해 기호식으로 나타내는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "subUnit": "확률의 뜻과 활용",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률의 뜻과 활용",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "H2-PS-RPM-012",
    "originalCategory": ""
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "흰 공이 $4$개, 검은 공이 $n$개 들어 있는 주머니에서 임의로 $2$개의 공을 동시에 꺼낼 때, 검은 공이 적어도 하나 나올 확률이 $\\dfrac{13}{15}$이다. 이때 자연수 $n$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "검은 공이 적어도 하나 나오는 사건의 여사건은 흰 공만 $2$개 나오는 사건이다.\n전체 공은 $n+4$개이므로 여사건의 확률은 $\\dfrac{\\binom{4}{2}}{\\binom{n+4}{2}}=1-\\dfrac{13}{15}=\\dfrac{2}{15}$이다.\n$\\dfrac{6}{\\binom{n+4}{2}}=\\dfrac{2}{15}$에서 $\\binom{n+4}{2}=45$이므로\n$$\\frac{(n+4)(n+3)}{2}=45\\implies (n+4)(n+3)=90=10\\times 9$$\n따라서 $n+4=10$에서 $n=6$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여사건의 확률을 이용해 미지수 n이 포함된 조합 이차방정식을 푸는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "subUnit": "확률의 덧셈정리",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률의 뜻과 활용",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "H2-PS-RPM-014",
    "originalCategory": ""
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "$1$월부터 $10$월까지의 $10$개의 달 중에서 임의로 $3$개의 달을 택하여 봉사 활동을 하기로 하였다. 선택한 $3$개의 달 중에서 어느 두 달도 연속되지 않을 확률은?",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{7}{15}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "②",
    "solution": "$10$개의 달 중에서 $3$개의 달을 택하는 전체 경우의 수는 $\\binom{10}{3}=120$이다.\n어느 두 달도 연속되지 않게 $3$개의 달을 택하는 경우의 수는 나머지 $7$개 사이의 $8$개 자리 중 $3$개를 고르는 것과 같으므로 $\\binom{8}{3}=56$이다.\n따라서 구하는 확률은 $\\dfrac{56}{120}=\\dfrac{7}{15}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속되지 않는 3개의 달을 선택하는 경우의 수를 비이웃 조합 공식으로 구해 확률을 계산하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "subUnit": "확률의 뜻과 활용",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률의 뜻과 활용",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "H2-PS-RPM-012",
    "originalCategory": ""
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률변수와 기댓값",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "확률변수 $X$의 확률분포가 다음 표와 같을 때, 확률변수 $5X$의 분산 $V(5X)$의 값은?\n\n\n| $X$ | $0$ | $1$ | $2$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $\\dfrac{1}{5}$ | $\\dfrac{3}{5}$ | $\\dfrac{1}{5}$ | $1$ |",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$15$",
      "$20$"
    ],
    "answer": "①",
    "solution": "표에서 $E(X)=0\\times\\dfrac{1}{5}+1\\times\\dfrac{3}{5}+2\\times\\dfrac{1}{5}=1$이고, $E(X^2)=0^2\\times\\dfrac{1}{5}+1^2\\times\\dfrac{3}{5}+2^2\\times\\dfrac{1}{5}=\\dfrac{7}{5}$이다.\n따라서 $V(X)=E(X^2)-\\{E(X)\\}^2=\\dfrac{7}{5}-1^2=\\dfrac{2}{5}$이므로 $V(5X)=5^2 V(X)=25\\times\\dfrac{2}{5}=10$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기댓값과 분산 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률분포표에서 평균과 분산을 직접 계산하고 상수배 분산 공식을 적용하는 기초 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "subUnit": "확률변수와 기댓값",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-023",
    "originalCategory": ""
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률변수와 기댓값",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "$\\displaystyle\\sum_{i=1}^{15}x_i=45$, $\\displaystyle\\sum_{i=1}^{15}x_i^2=180$, $\\displaystyle\\sum_{i=1}^{25}y_i=75$, $\\displaystyle\\sum_{i=1}^{25}y_i^2=260$일 때, $40$개의 변량 $x_1,x_2,\\ldots,x_{15},y_1,y_2,\\ldots,y_{25}$의 평균 $m$과 분산 $\\sigma^2$의 값은?",
    "choices": [
      "$m=2,\\ \\sigma^2=2$",
      "$m=3,\\ \\sigma^2=1$",
      "$m=3,\\ \\sigma^2=2$",
      "$m=3,\\ \\sigma^2=3$",
      "$m=4,\\ \\sigma^2=2$"
    ],
    "answer": "③",
    "solution": "합친 $40$개 변량의 전체 합은 $45+75=120$이고, 제곱의 합은 $180+260=440$이다.\n따라서 평균은 $m=\\dfrac{120}{40}=3$이고, 제곱의 평균은 $\\dfrac{440}{40}=11$이다.\n그러므로 분산은 $\\sigma^2=11-3^2=2$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기댓값과 분산 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 자료 집단의 합과 제곱의 합을 통합해 전체 평균과 분산을 계산하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "subUnit": "확률변수와 기댓값",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-023",
    "originalCategory": ""
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "확률변수 $X$가 이항분포 $\\mathrm{B}(n,p)$를 따르고 $E(X)=30$, $\\sigma(X)=5$일 때, 이항분포 $\\mathrm{B}(n,p)$는?",
    "choices": [
      "$\\mathrm{B}\\left(90,\\dfrac{1}{3}\\right)$",
      "$\\mathrm{B}\\left(120,\\dfrac{1}{4}\\right)$",
      "$\\mathrm{B}\\left(150,\\dfrac{1}{5}\\right)$",
      "$\\mathrm{B}\\left(160,\\dfrac{3}{16}\\right)$",
      "$\\mathrm{B}\\left(180,\\dfrac{1}{6}\\right)$"
    ],
    "answer": "⑤",
    "solution": "$E(X)=np=30$이고 $\\sigma(X)=5$에서 $V(X)=np(1-p)=25$이다.\n두 식을 나누면 $1-p=\\dfrac{25}{30}=\\dfrac{5}{6}$이므로 $p=\\dfrac{1}{6}$이다.\n이를 $np=30$에 대입하면 $n=30\\times 6=180$이므로 $\\mathrm{B}\\left(180,\\dfrac{1}{6}\\right)$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포의 평균과 표준편차로부터 시행 횟수 n과 확률 p를 역산하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "subUnit": "확률분포",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-025",
    "originalCategory": ""
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률변수와 기댓값",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "기댓값"
    ],
    "content": "확률변수 $X$의 확률분포가 다음 표와 같을 때, 확률변수 $10X-4$의 평균 $E(10X-4)$는?\n\n\n| $X$ | $1$ | $2$ | $3$ | $4$ | $5$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $\\dfrac{1}{10}$ | $p$ | $\\dfrac{3}{10}$ | $p$ | $p$ | $1$ |",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "④",
    "solution": "확률의 총합이 $1$이므로 $\\dfrac{1}{10}+p+\\dfrac{3}{10}+p+p=1$에서 $3p=\\dfrac{6}{10}$, 즉 $p=\\dfrac{1}{5}=\\dfrac{2}{10}$이다.\n따라서\n$$E(X)=\\frac{1\\cdot 1+2\\cdot 2+3\\cdot 3+4\\cdot 2+5\\cdot 2}{10}=\\frac{32}{10}=\\frac{16}{5}$$\n이므로 $E(10X-4)=10E(X)-4=10\\times\\dfrac{16}{5}-4=32-4=28$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기댓값과 분산 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률분포표의 미지수를 확률 총합 1로 구한 뒤 일차변환 평균 공식을 적용하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_EXPECTATION_TRANSFORM",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "subUnit": "확률변수와 기댓값",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-022",
    "originalCategory": ""
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "정규분포 $\\mathrm{N}(0,1)$을 따르는 확률변수 $X$의 확률밀도함수의 그래프는 실선으로, 정규분포 $\\mathrm{N}(-2,4)$를 따르는 확률변수 $Y$의 확률밀도함수의 그래프는 점선으로 나타낼 때, 다음 중 실선과 비교한 점선의 특징으로 옳은 것은?",
    "choices": [
      "대칭축이 $x=-2$이고 봉우리가 더 높으며 폭이 더 좁다.",
      "대칭축이 $x=-2$이고 봉우리가 더 낮으며 폭이 더 넓다.",
      "대칭축이 $x=2$이고 봉우리가 더 낮으며 폭이 더 넓다.",
      "대칭축이 $x=2$이고 봉우리가 더 높으며 폭이 더 좁다.",
      "대칭축이 $x=0$이고 봉우리가 더 낮으며 폭이 더 넓다."
    ],
    "answer": "②",
    "solution": "실선 그래프 $X\\sim\\mathrm{N}(0,1)$은 평균이 $0$, 표준편차가 $1$이고, 점선 그래프 $Y\\sim\\mathrm{N}(-2,2^2)$은 평균이 $-2$, 표준편차가 $2$이다.\n점선의 평균 $-2$가 실선의 평균 $0$보다 작으므로 점선의 대칭축은 실선보다 왼쪽에 있어야 한다.\n또한 점선의 표준편차 $2$가 실선의 표준편차 $1$보다 크므로 점선은 실선보다 폭이 넓고 최댓값(봉우리)이 더 낮아야 한다.\n따라서 이 조건을 모두 만족하는 특징은 ②이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "실선 N(0,1)과 점선 N(-2,4)의 상대 위치와 폭·높이를 비교하는 5개 보기 그래프 패널(ㄱ~ㅁ), ㄴ 패널이 대칭축 x=-2(왼쪽)이고 더 낮고 넓은 점선",
      "constructionSpec": {
        "family": "normal-curve-panel-choice-v1",
        "caption": "실선 N(0,1)과 점선 N(-2,4)의 상대 위치와 폭·높이를 비교하는 5개 보기 그래프 패널(ㄱ~ㅁ), ㄴ 패널이 대칭축 x=-2(왼쪽)이고 더 낮고 넓은 점선",
        "sourceQuote": "정규분포 N(0,1)을 따르는 확률변수 X의 확률밀도함수의 그래프는 실선으로, 정규분포 N(-2,4)를 따르는 확률변수 Y의 확률밀도함수의 그래프는 점선으로 나타낼 때",
        "panels": [
          {
            "id": "ㄱ",
            "dashedMean": -2,
            "dashedPeak": "higher",
            "dashedSpread": "narrower"
          },
          {
            "id": "ㄴ",
            "dashedMean": -2,
            "dashedPeak": "lower",
            "dashedSpread": "wider"
          },
          {
            "id": "ㄷ",
            "dashedMean": 2,
            "dashedPeak": "lower",
            "dashedSpread": "wider"
          },
          {
            "id": "ㄹ",
            "dashedMean": 2,
            "dashedPeak": "higher",
            "dashedSpread": "narrower"
          },
          {
            "id": "ㅁ",
            "dashedMean": 0,
            "dashedPeak": "lower",
            "dashedSpread": "wider"
          }
        ],
        "sourceQid": "Q11"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 확률분포 곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "family": "normal-curve-panel-choice-v1",
        "caption": "실선 N(0,1)과 점선 N(-2,4)의 상대 위치와 폭·높이를 비교하는 5개 보기 그래프 패널(ㄱ~ㅁ), ㄴ 패널이 대칭축 x=-2(왼쪽)이고 더 낮고 넓은 점선",
        "sourceQuote": "정규분포 N(0,1)을 따르는 확률변수 X의 확률밀도함수의 그래프는 실선으로, 정규분포 N(-2,4)를 따르는 확률변수 Y의 확률밀도함수의 그래프는 점선으로 나타낼 때",
        "panels": [
          {
            "id": "ㄱ",
            "dashedMean": -2,
            "dashedPeak": "higher",
            "dashedSpread": "narrower"
          },
          {
            "id": "ㄴ",
            "dashedMean": -2,
            "dashedPeak": "lower",
            "dashedSpread": "wider"
          },
          {
            "id": "ㄷ",
            "dashedMean": 2,
            "dashedPeak": "lower",
            "dashedSpread": "wider"
          },
          {
            "id": "ㄹ",
            "dashedMean": 2,
            "dashedPeak": "higher",
            "dashedSpread": "narrower"
          },
          {
            "id": "ㅁ",
            "dashedMean": 0,
            "dashedPeak": "lower",
            "dashedSpread": "wider"
          }
        ],
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정규분포의 평균과 표준편차 차이를 그래프의 대칭축 위치와 봉우리 높이·폭으로 연결하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "subUnit": "확률분포",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-027",
    "originalCategory": ""
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "주머니에 빨간 공과 파란 공을 합하여 $80$개가 들어 있다. 이 주머니에서 임의로 공 $1$개를 꺼내어 색을 확인하고 주머니에 다시 넣는 시행을 $40$번 반복할 때, 빨간 공이 나오는 횟수의 평균이 $15$이다. 주머니 속에 들어 있는 파란 공의 개수는?",
    "choices": [
      "$30$",
      "$40$",
      "$50$",
      "$60$",
      "$65$"
    ],
    "answer": "③",
    "solution": "한 번의 시행에서 빨간 공이 나올 확률을 $p$라 하면 빨간 공이 나오는 횟수 $X$는 $\\mathrm{B}(40,p)$를 따른다.\n평균이 $15$이므로 $40p=15\\implies p=\\dfrac{15}{40}=\\dfrac{3}{8}$이다.\n따라서 빨간 공은 $80\\times\\dfrac{3}{8}=30$개이고, 파란 공은 $80-30=50$개이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복원추출 횟수의 기댓값 np에서 비율 p를 구해 주머니 속 다른 색 공의 개수를 구하는 기초 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "subUnit": "확률분포",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-025",
    "originalCategory": ""
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "어느 농장에서 수확하는 배의 무게는 평균이 $600\\,\\mathrm{g}$, 표준편차가 $50\\,\\mathrm{g}$인 정규분포를 따른다고 한다. 무게가 $675\\,\\mathrm{g}$ 이상인 배를 특상품이라 할 때, 이 농장에서 수확한 특상품 배는 전체의 약 $a\\%$이다. 아래 표준정규분포표를 이용하여 구한 $a$의 값에 가장 가까운 정수는?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$7$",
      "$14$",
      "$16$",
      "$43$",
      "$93$"
    ],
    "answer": "①",
    "solution": "배의 무게를 $X$라 하면 $X\\sim\\mathrm{N}(600, 50^2)$이다.\n$675\\,\\mathrm{g}$을 표준화하면 $z=\\dfrac{675-600}{50}=1.5$이므로\n$$P(X\\ge 675)=P(Z\\ge 1.5)=0.5-P(0\\le Z\\le 1.5)=0.5-0.4332=0.0668$$\n이다. 백분율로 나타내면 $6.68\\%$이므로 가장 가까운 정수 $a$의 값은 $7$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 정규분포 변량을 표준화해 표준정규분포표에서 오른쪽 꼬리 비율을 구하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_NORMAL_STANDARDIZATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "subUnit": "확률분포",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-026",
    "originalCategory": ""
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "확률변수 $X$가 정규분포 $\\mathrm{N}(m,\\sigma^2)$을 따르고 다음 조건을 만족시킬 때, $P(X\\le 55)$의 값을 아래 표준정규분포표를 이용하여 구하면?\n\n\n(가) $P(X\\ge 58)=P(X\\le 42)$\n(나) $E(X^2)=2525$\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.1587$",
      "$0.3413$",
      "$0.6826$",
      "$0.8185$",
      "$0.8413$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 정규분포 곡선의 대칭성에 의해 $m=\\dfrac{58+42}{2}=50$이다.\n조건 (나)에서 $\\sigma^2=V(X)=E(X^2)-m^2=2525-50^2=25$이므로 $\\sigma=5$이다.\n따라서 $X\\sim\\mathrm{N}(50,5^2)$이므로\n$$P(X\\le 55)=P\\left(Z\\le\\frac{55-50}{5}\\right)=P(Z\\le 1.0)=0.5+0.3413=0.8413$$\n이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 조건과 이차모멘트 조건을 결합해 미지의 평균과 표준편차를 먼저 구한 뒤 표준화 확률을 계산하는 상 난이도 문항이다.",
    "crossConceptKeys": [
      "CC_EXPECTATION_SECOND_MOMENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "subUnit": "확률분포",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-027",
    "originalCategory": ""
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "이산확률변수 $X$가 다음 조건을 모두 만족시킬 때, `<보기>`에서 옳은 것만을 있는 대로 고른 것은?\n\n\n(가) $X$는 이항분포 $\\mathrm{B}(n,p)$를 따른다.\n(나) $E(X)=20$, $V(X)=10$\n\n\n> **<보기>**\n> ㄱ. $E(X^2)=410$이다.\n> ㄴ. $P(X=5)=P(X=35)$이다.\n> ㄷ. $\\sigma(2X+1)=20$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$np=20$, $np(1-p)=10$에서 두 식을 나누면 $1-p=\\dfrac{1}{2}$이므로 $p=\\dfrac{1}{2}$, $n=40$이다.\nㄱ. $E(X^2)=V(X)+\\{E(X)\\}^2=10+20^2=410$이다. (참)\nㄴ. $X\\sim\\mathrm{B}\\left(40,\\dfrac{1}{2}\\right)$이고 $p=\\dfrac{1}{2}$이므로 $P(X=k)=P(X=40-k)$가 성립해 $P(X=5)=P(X=35)$이다. (참)\nㄷ. $\\sigma(X)=\\sqrt{10}$이므로 $\\sigma(2X+1)=2\\sigma(X)=2\\sqrt{10}\\ne 20$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포의 모수를 역산한 뒤 이차모멘트, 확률질량함수 대칭성, 선형변환 표준편차까지 다각도로 검증하는 상 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "subUnit": "확률분포",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-025",
    "originalCategory": ""
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "RANDOM_VARIABLE",
    "category": "확률변수와 기댓값",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "확률밀도함수"
    ],
    "content": "확률변수 $X$가 갖는 값의 범위가 $-a\\le X\\le 3a$이고, $X$의 확률밀도함수 $y=f(x)$의 그래프는 $[-a,3a]$에서 점 $(-a,0),(0,a),(3a,0)$을 이 순서대로 선분으로 이은 것이다. $P(0\\le X\\le 2a)$의 값은? (단, $a>0$)",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{7}{12}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "④",
    "solution": "발문에서 전체 그래프는 세 점 $(-a,0)$, $(0,a)$, $(3a,0)$을 꼭짓점으로 하는 삼각형이므로 전체 넓이는 $\\dfrac{1}{2}\\times 4a\\times a=2a^2$이다.\n직선 $(0,a)-(3a,0)$ 위의 점 $x=2a$에서의 함숫값은 닮음에 의해 $\\dfrac{a}{3}$이므로, 구간 $[0, 2a]$ 아래의 사다리꼴 넓이는 $\\dfrac{1}{2}\\left(a+\\dfrac{a}{3}\\right)\\times 2a=\\dfrac{4}{3}a^2$이다.\n따라서 구하는 확률은 전체 넓이에 대한 비이므로\n$$P(0\\le X\\le 2a)=\\frac{\\frac{4}{3}a^2}{2a^2}=\\frac{2}{3}$$\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 점 (-a,0), (0,a), (3a,0)을 꼭짓점으로 하는 삼각형 모양의 확률밀도함수 y=f(x) 그래프",
      "constructionSpec": {
        "family": "pdf-triangle-v1",
        "caption": "세 점 (-a,0), (0,a), (3a,0)을 꼭짓점으로 하는 삼각형 모양의 확률밀도함수 y=f(x) 그래프",
        "sourceQuote": "확률변수 X가 갖는 값의 범위가 -a<=X<=3a이고, X의 확률밀도함수 y=f(x)의 그래프는 그림과 같다.",
        "vertices": [
          [
            "-a",
            "0"
          ],
          [
            "0",
            "a"
          ],
          [
            "3a",
            "0"
          ]
        ],
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 확률분포 곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "family": "pdf-triangle-v1",
        "caption": "세 점 (-a,0), (0,a), (3a,0)을 꼭짓점으로 하는 삼각형 모양의 확률밀도함수 y=f(x) 그래프",
        "sourceQuote": "확률변수 X가 갖는 값의 범위가 -a<=X<=3a이고, X의 확률밀도함수 y=f(x)의 그래프는 그림과 같다.",
        "vertices": [
          [
            "-a",
            "0"
          ],
          [
            "0",
            "a"
          ],
          [
            "3a",
            "0"
          ]
        ],
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 확률밀도함수 그래프에서 부분 구간의 사다리꼴 넓이 비를 이용해 확률을 구하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_CONTINUOUS_RANDOM_VARIABLE_DENSITY",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
    "subUnit": "확률변수와 기댓값",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-065",
    "originalCategory": ""
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률변수와 기댓값",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "기댓값"
    ],
    "content": "흰 공 $5$개와 검은 공 $3$개가 들어 있는 주머니에서 임의로 $4$개의 공을 동시에 꺼낼 때, 나온 흰 공의 개수를 확률변수 $X$라 하자. 이때 $X$의 평균은?",
    "choices": [
      "$\\dfrac{5}{2}$",
      "$\\dfrac{9}{4}$",
      "$2$",
      "$\\dfrac{7}{4}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "①",
    "solution": "전체 $8$개의 공 중 $4$개를 동시에 꺼낼 때, $i$번째로 꺼낸 공이 흰 공일 확률은 각각 $\\dfrac{5}{8}$이다.\n기댓값의 선형성에 의해 흰 공 개수의 평균은\n$$E(X)=4\\times\\frac{5}{8}=\\frac{5}{2}$$\n이다. (직접 확률분포를 구하면 $\\dfrac{1\\cdot 5+2\\cdot 30+3\\cdot 30+4\\cdot 5}{70}=\\dfrac{175}{70}=\\dfrac{5}{2}$이다.)\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기댓값과 분산 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비복원 추출에서 추출 횟수와 모비율의 곱 또는 확률분포표를 이용해 기댓값을 구하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_EXPECTATION_TRANSFORM",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "subUnit": "확률변수와 기댓값",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-022",
    "originalCategory": ""
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "A 과수원에서 수확하는 복숭아의 무게는 평균이 $240\\,\\mathrm{g}$, 표준편차가 $20\\,\\mathrm{g}$인 정규분포를 따르고, B 과수원에서 수확하는 복숭아의 무게는 평균이 $250\\,\\mathrm{g}$, 표준편차가 $15\\,\\mathrm{g}$인 정규분포를 따른다고 한다. A 과수원에서 임의로 선택한 복숭아의 무게가 $252\\,\\mathrm{g}$ 이하일 확률과 B 과수원에서 임의로 선택한 복숭아의 무게가 $a\\,\\mathrm{g}$ 이하일 확률이 같을 때, $a$의 값은?",
    "choices": [
      "$255$",
      "$257$",
      "$259$",
      "$261$",
      "$263$"
    ],
    "answer": "③",
    "solution": "A 과수원 복숭아 무게를 $X\\sim\\mathrm{N}(240,20^2)$, B 과수원 복숭아 무게를 $Y\\sim\\mathrm{N}(250,15^2)$라 하자.\n누적확률 $P(X\\le 252)=P(Y\\le a)$가 같으려면 표준점수가 서로 같아야 하므로\n$$\\frac{252-240}{20}=\\frac{a-250}{15}\\implies 0.6=\\frac{a-250}{15}\\implies a-250=9\\implies a=259$$\n이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 정규분포에서 누적확률이 같은 경계값을 표준점수 비교로 구하는 중 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_NORMAL_STANDARDIZATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "subUnit": "확률분포",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-026",
    "originalCategory": ""
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "이항분포와 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "[서술형 1] $\\displaystyle\\sum_{k=304}^{336}\\binom{400}{k}\\left(\\frac{4}{5}\\right)^k\\left(\\frac{1}{5}\\right)^{400-k}$의 값을 연속성 보정 없이 정규분포로 근사하여 아래 표준정규분포표를 이용하고 표준정규분포곡선을 그려서 구하시오.\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [],
    "answer": "$0.9544$",
    "solution": "확률변수 $X$가 이항분포 $\\mathrm{B}\\left(400,\\dfrac{4}{5}\\right)$를 따른다고 하면 구하는 합은 $P(304\\le X\\le 336)$이다.\n이때 $E(X)=400\\times\\dfrac{4}{5}=320$, $V(X)=400\\times\\dfrac{4}{5}\\times\\dfrac{1}{5}=64$이므로 $\\sigma(X)=8$이다.\n$n=400$이 충분히 크므로 $X$는 근사적으로 정규분포 $\\mathrm{N}(320, 8^2)$을 따른다.\n두 경계를 표준화하면 $z_1=\\dfrac{304-320}{8}=-2.0$, $z_2=\\dfrac{336-320}{8}=2.0$이다.\n$z=0$에 대하여 대칭인 표준정규분포곡선에서 구간 $[-2.0, 2.0]$의 넓이를 색칠하면, 대칭성에 의해\n$$P(304\\le X\\le 336)\\approx P(-2.0\\le Z\\le 2.0)=2P(0\\le Z\\le 2.0)=2\\times 0.4772=0.9544$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항확률의 급수를 이항분포 구간확률로 해석하고 정규분포 근사와 표준화를 거쳐 확률을 서술하는 상 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "subUnit": "이항분포와 정규분포",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-067",
    "originalCategory": ""
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "[서술형 2] 어느 고등학교 중간고사 영어 성적이 평균 $75$점, 표준편차 $10$점인 정규분포를 따를 때, 아래 표준정규분포표를 이용하고 표준정규분포곡선을 그려서 다음 물음에 답하시오.\n\n\n(1) 수험생이 $800$명일 때, $95$점을 받은 학생은 약 몇 등인가? [5점]\n(2) 수험생이 $600$명일 때, $90$등인 학생의 점수는 약 몇 점인가? [5점]\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.00$ | $0.34$ |\n| $1.04$ | $0.35$ |\n| $2.00$ | $0.48$ |",
    "choices": [],
    "answer": "(1) 약 $16$등, (2) 약 $85.4$점",
    "solution": "영어 성적을 $X\\sim\\mathrm{N}(75, 10^2)$이라 하고 $Z=\\dfrac{X-75}{10}$으로 표준화하자.\n(1) $95$점의 표준점수는 $z=\\dfrac{95-75}{10}=2.00$이다.\n표준정규분포곡선에서 $z=2.00$ 오른쪽 영역의 넓이는 $P(Z\\ge 2.00)=0.5-0.48=0.02$이다.\n따라서 $95$점 이상은 전체 $800$명의 $0.02$배인 $800\\times 0.02=16$명이므로 약 $16$등이다.\n(2) $600$명 중 $90$등은 상위 비율 $\\dfrac{90}{600}=0.15$에 해당한다.\n표준정규분포곡선에서 오른쪽 꼬리 넓이가 $0.15$가 되도록 $z>0$을 잡으면 $P(0\\le Z\\le z)=0.5-0.15=0.35$이므로 표에서 $z=1.04$이다.\n따라서 $\\dfrac{x-75}{10}=1.04$에서 구하는 점수는 $x=75+10\\times 1.04=85.4$점이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준정규분포표를 이용해 점수에서 등수로의 정방향 변환과 등수에서 점수로의 역방향 변환을 모두 서술하는 상 난이도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "subUnit": "확률분포",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-PS-RPM-027",
    "originalCategory": ""
  }
];
