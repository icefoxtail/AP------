window.examTitle = "26_순천고_2학기_기말_고2_확률과통계_유사";

window.questionBank = [
  {
    "id": 1,
    "content": "한 개의 주사위를 한 번 던질 때, 나온 눈의 수가 홀수인 사건을 $A$, $2$ 이하인 사건을 $B$, $3$의 배수인 사건을 $C$, $4$ 이상인 사건을 $D$라 하자. 다음 보기에서 서로 독립인 두 사건의 쌍만을 있는 대로 고른 것은? [3.6점]\n<div class=\"question-note-box\">〈 보 기 〉\nㄱ. $A$와 $B$　　ㄴ. $A$와 $D$\nㄷ. $B$와 $C$　　ㄹ. $C$와 $D$</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "두 사건이 독립인지 알려면 교집합의 확률과 두 확률의 곱을 비교한다.\n$A=\\{1,3,5\\},\\quad D=\\{4,5,6\\}$\n$P(A)=P(D)=\\dfrac{3}{6}=\\dfrac{1}{2}$\n$B=\\{1,2\\},\\quad C=\\{3,6\\}$\n$P(B)=P(C)=\\dfrac{2}{6}=\\dfrac{1}{3}$\n\nㄱ. $A\\cap B=\\{1\\}$\n$\\dfrac{1}{6}=\\dfrac{1}{2}\\times\\dfrac{1}{3}$이므로 독립이다.\n\nㄴ. $A\\cap D=\\{5\\}$\n$\\dfrac{1}{6}\\ne\\dfrac{1}{2}\\times\\dfrac{1}{2}$이므로 독립이 아니다.\n\nㄷ. $B\\cap C=\\varnothing$\n$0\\ne\\dfrac{1}{3}\\times\\dfrac{1}{3}$이므로 독립이 아니다.\n\nㄹ. $C\\cap D=\\{6\\}$\n$\\dfrac{1}{6}=\\dfrac{1}{3}\\times\\dfrac{1}{2}$이므로 독립이다.\n\n따라서 서로 독립인 것은 ㄱ, ㄹ이다.\n따라서 정답은 ②이다.",
    "questionType": "객관식",
    "points": 3.6,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-04",
    "standardUnit": "조건부확률",
    "standardUnitOrder": 4,
    "subUnitKey": null,
    "subUnit": "조건부확률",
    "category": "조건부확률",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "사건의 독립",
      "독립 판정"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE",
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-047",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_INDEPENDENT_EVENTS_MULTIPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "표본공간에서 교집합의 확률과 두 확률의 곱 비교",
    "sourceQid": 1,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 1,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 2,
    "content": "이산확률변수 $X$의 확률질량함수가 $P(X=x)=\\dfrac{6-x}{15}$ $(x=1,2,3,4,5)$이다. $P(X=k)=\\dfrac{1}{3}$인 자연수 $k$의 값은? [3.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "확률질량함수에 $x=k$를 대입한다.\n$P(X=k)=\\dfrac{6-k}{15}$\n조건에 따라 $\\dfrac{6-k}{15}=\\dfrac{1}{3}$이다.\n양변에 $15$를 곱하면 $6-k=5$이다.\n따라서 $k=6-5=1$이다.\n따라서 정답은 ①이다.",
    "questionType": "객관식",
    "points": 3.2,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-RANDOM_VARIABLE",
    "subUnit": "확률변수와 확률분포",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "확률변수와 확률분포",
      "확률질량함수"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
    "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-052",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "확률질량함수의 해당 항 찾기",
    "sourceQid": 2,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 2,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 3,
    "content": "확률변수 $X$가 이항분포 $B\\left(n,\\dfrac{3}{8}\\right)$을 따른다. $X$의 평균이 $9$일 때, 자연수 $n$의 값은? [3.2점]",
    "choices": [
      "$24$",
      "$27$",
      "$30$",
      "$32$",
      "$36$"
    ],
    "answer": "①",
    "solution": "이항분포 $B(n,p)$의 평균은 $np$이다.\n$p=\\dfrac{3}{8}$이므로 $E(X)=n\\times\\dfrac{3}{8}$이다.\n평균이 $9$이므로 $n\\times\\dfrac{3}{8}=9$이다.\n양변에 $\\dfrac{8}{3}$을 곱한다.\n$n=9\\times\\dfrac{8}{3}=24$\n따라서 정답은 ①이다.",
    "questionType": "객관식",
    "points": 3.2,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-BINOMIAL_DISTRIBUTION",
    "subUnit": "이항분포",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "이항분포",
      "평균·분산"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "rpmPrimaryRecordId": "H2-PS-RPM-056",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "이항분포의 평균과 시행 횟수의 관계",
    "sourceQid": 3,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 3,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 4,
    "content": "어느 공장에서 만드는 부품 한 개의 길이는 평균이 $40\\,\\mathrm{mm}$, 표준편차가 $4\\,\\mathrm{mm}$인 정규분포를 따른다. 임의로 고른 부품 한 개의 길이가 $42\\,\\mathrm{mm}$ 이상 $48\\,\\mathrm{mm}$ 이하일 확률을 다음 표준정규분포표를 이용하여 구한 것은? [3.5점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.0228$",
      "$0.1359$",
      "$0.1915$",
      "$0.2857$",
      "$0.3085$"
    ],
    "answer": "④",
    "solution": "부품의 길이를 $X\\,\\mathrm{mm}$라 하자.\n평균을 빼고 표준편차로 나누면 $Z=\\dfrac{X-40}{4}$이다.\n$X=42$이면 $Z=\\dfrac{42-40}{4}=0.5$이다.\n$X=48$이면 $Z=\\dfrac{48-40}{4}=2$이다.\n$P(42\\le X\\le48)=P(0.5\\le Z\\le2)$\n두 경계가 모두 양수이므로 큰 구간에서 작은 구간을 뺀다.\n$=P(0\\le Z\\le2)-P(0\\le Z\\le0.5)$\n$=0.4772-0.1915$\n$=0.2857$\n따라서 정답은 ④이다.",
    "questionType": "객관식",
    "points": 3.5,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-NORMAL_DISTRIBUTION",
    "subUnit": "정규분포",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "정규분포",
      "정규분포 확률"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_STANDARDIZATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-058",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_STANDARD_NORMAL_TABLE_READING"
    ],
    "conditionKeys": [
      "COND_LOWER_BOUND",
      "COND_UPPER_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "경계를 표준화하고 표에서 넓이 읽기",
    "sourceQid": 4,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 4,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사/q04-solution.svg",
    "solutionImageAlt": "표준정규분포에서 0.5 이상 2 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 0.5 이상 2 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 5,
    "content": "모분산이 $72$인 모집단에서 크기가 $n$인 표본을 임의추출하여 구한 표본평균을 $\\overline{X}$라 하자. $V(\\overline{X})=6$일 때 $n$의 값은? [3.4점]",
    "choices": [
      "$6$",
      "$12$",
      "$24$",
      "$36$",
      "$72$"
    ],
    "answer": "②",
    "solution": "표본평균의 분산은 모분산을 표본의 크기로 나눈 값이다.\n$V(\\overline{X})=\\dfrac{72}{n}$\n문제에서 $V(\\overline{X})=6$이므로 $\\dfrac{72}{n}=6$이다.\n양변에 $n$을 곱하면 $72=6n$이다.\n$n=\\dfrac{72}{6}=12$\n따라서 정답은 ②이다.",
    "questionType": "객관식",
    "points": 3.4,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-06",
    "standardUnit": "통계적 추정",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-PS-06-POPULATION_SAMPLE",
    "subUnit": "모집단과 표본",
    "category": "통계적 추정",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "모집단과 표본",
      "표본평균"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
    "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-059",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "표본평균의 분산과 모분산의 관계",
    "sourceQid": 5,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 5,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 6,
    "content": "어느 학교의 학생 $600$명 중 $180$명이 자전거로 등교한다. 이 학교의 학생 중에서 $60$명을 임의추출하였을 때 자전거로 등교하는 학생의 표본비율을 $\\hat{p}$이라 하자. $E(\\hat{p})$의 값은? [3.3점]",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{7}{10}$"
    ],
    "answer": "③",
    "solution": "전체 학생 중 자전거로 등교하는 학생의 비율을 구한다.\n$p=\\dfrac{180}{600}=\\dfrac{3}{10}$\n표본에서 관찰한 비율은 표본마다 달라질 수 있다.\n그러나 표본비율의 평균은 모비율과 같다.\n$E(\\hat{p})=p=\\dfrac{3}{10}$\n따라서 정답은 ③이다.",
    "questionType": "객관식",
    "points": 3.3,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-06",
    "standardUnit": "통계적 추정",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-PS-06-PROPORTION_ESTIMATION",
    "subUnit": "모비율 추정",
    "category": "통계적 추정",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "모비율 추정",
      "표본비율"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_STATISTICAL_ESTIMATION",
    "templateKey": "TPL_SAMPLE_PROPORTION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-063",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "표본비율의 평균과 모비율의 관계",
    "sourceQid": 6,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 6,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 7,
    "content": "서로 독립인 두 사건 $A$, $B$가 $P(A^C\\mid B)=2P(B)$, $P(A^C\\cap B)=\\dfrac{2}{25}$를 만족시킬 때 $P(A\\cup B)$의 값은? [4.1점]",
    "choices": [
      "$\\dfrac{8}{25}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{12}{25}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{17}{25}$"
    ],
    "answer": "⑤",
    "solution": "$A$와 $B$가 독립이므로 $A^C$와 $B$도 독립이다.\n$P(A^C\\mid B)=P(A^C)$\n$P(B)=x$라 놓으면 첫 조건에 의해 $P(A^C)=2x$이다.\n독립인 두 사건의 곱셈정리를 쓴다.\n$P(A^C\\cap B)=P(A^C)P(B)$\n$2x^2=\\dfrac{2}{25}$\n$x^2=\\dfrac{1}{25}$\n$x$는 확률이므로 $x=\\dfrac{1}{5}$이다.\n$P(A)=1-P(A^C)$\n$=1-\\dfrac{2}{5}=\\dfrac{3}{5}$\n$A$에 $B$ 중에서 $A$에 속하지 않는 부분만 더한다.\n$P(A\\cup B)=P(A)+P(A^C\\cap B)$\n$=\\dfrac{3}{5}+\\dfrac{2}{25}=\\dfrac{17}{25}$\n따라서 정답은 ⑤이다.",
    "questionType": "객관식",
    "points": 4.1,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-04",
    "standardUnit": "조건부확률",
    "standardUnitOrder": 4,
    "subUnitKey": null,
    "subUnit": "조건부확률",
    "category": "조건부확률",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "사건의 독립",
      "독립사건의 확률"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE",
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-048",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_CONDITIONAL_PROBABILITY",
      "CC_INDEPENDENT_EVENTS_MULTIPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "독립 조건으로 미지의 사건 확률 결정",
    "sourceQid": 7,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 7,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 8,
    "content": "확률변수 $X$에 대하여 $Y=7-2X$라 하자. $Y$의 분산이 $24$일 때 $X$의 분산은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "상수 $7$을 더해도 분산은 변하지 않는다.\n$V(Y)=V(-2X)$\n분산은 $X$의 계수를 제곱한 만큼 커진다.\n$V(Y)=(-2)^2V(X)=4V(X)$\n주어진 분산을 넣으면 $24=4V(X)$이다.\n$V(X)=\\dfrac{24}{4}=6$\n따라서 정답은 ⑤이다.",
    "questionType": "객관식",
    "points": 3.8,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-EXPECTATION_VARIANCE",
    "subUnit": "기댓값과 분산",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-054",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "일차변환에서 분산의 변화",
    "sourceQid": 8,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 8,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 9,
    "content": "빨간 카드 $4$장과 파란 카드 $2$장 중에서 임의로 $2$장을 동시에 뽑아 다음 규칙에 따라 점수를 얻는다. 얻은 점수를 확률변수 $X$라 할 때 $E(X)$의 값은? [4.2점]\n<div class=\"question-note-box\">두 장이 모두 빨간색이면 $6$점, 모두 파란색이면 $-3$점, 서로 다른 색이면 $3$점을 얻는다.</div>",
    "choices": [
      "$2.8$",
      "$3.8$",
      "$4.0$",
      "$4.2$",
      "$4.4$"
    ],
    "answer": "②",
    "solution": "전체 경우의 수는 $\\,{}_6\\mathrm C_2=15$이다.\n빨간 카드만 뽑는 경우는 $\\,{}_4\\mathrm C_2=6$가지이다.\n파란 카드만 뽑는 경우는 $1$가지이다.\n서로 다른 색을 뽑는 경우는 $4\\times2=8$가지이다.\n각 점수에 그 점수를 얻을 확률을 곱해 더한다.\n$E(X)=6\\cdot\\dfrac6{15}-3\\cdot\\dfrac1{15}+3\\cdot\\dfrac8{15}$\n$=\\dfrac{36-3+24}{15}=\\dfrac{57}{15}=3.8$이다.\n따라서 정답은 ②이다.",
    "questionType": "객관식",
    "points": 4.2,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-EXPECTATION_VARIANCE",
    "subUnit": "기댓값과 분산",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "기댓값과 분산",
      "기댓값"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "templateKey": "TPL_EXPECTATION_TRANSFORM",
    "rpmPrimaryRecordId": "H2-PS-RPM-053",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "추출 결과별 점수와 확률에 따른 기댓값",
    "sourceQid": 9,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 9,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 10,
    "content": "한 선수가 자유투를 성공시킬 확률은 $\\dfrac45$이다. 이 선수가 독립적으로 자유투를 $100$번 던질 때, 실패한 횟수의 표준편차는? [3.9점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "한 번 실패할 확률은 $1-\\dfrac45=\\dfrac15$이다.\n실패한 횟수 $X$는 이항분포 $\\mathrm B\\left(100,\\dfrac15\\right)$을 따른다.\n$V(X)=100\\cdot\\dfrac15\\cdot\\dfrac45=16$\n표준편차는 $\\sigma(X)=\\sqrt{16}=4$이다.\n따라서 정답은 ④이다.",
    "questionType": "객관식",
    "points": 3.9,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-BINOMIAL_DISTRIBUTION",
    "subUnit": "이항분포",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "이항분포",
      "평균·분산"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "rpmPrimaryRecordId": "H2-PS-RPM-056",
    "difficultyBucket": 1,
    "crossConceptKeys": [
      "CC_COMPLEMENT_EVENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "이항분포의 분산 공식 적용",
    "sourceQid": 10,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 10,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 11,
    "content": "정규분포 $\\mathrm N(12,\\sigma_1^2)$, $\\mathrm N(18,\\sigma_2^2)$의 확률밀도함수를 각각 $f(x)$, $g(x)$라 하자. $f(16)=g(24)$일 때, $10\\lt a\\lt 20$에서 $f(a-8)=g(a+8)$을 만족시키는 실수 $a$의 값은? [4.1점]",
    "choices": [
      "$16$",
      "$15$",
      "$14$",
      "$13$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$f$의 그래프의 대칭축은 $x=12$이다.\n$16$과 대칭인 수는 $2\\times12-16=8$이다.\n따라서 $f(8)=f(16)=g(24)$이다.\n$10\\lt a\\lt 20$이므로 $a-8\\lt 12$, $a+8\\gt 18$이다.\n$a$가 커질 때 $f(a-8)$은 커지고 $g(a+8)$은 작아진다.\n따라서 두 값이 같아지는 $a$는 하나뿐이다.\n$a-8=8$과 $a+8=24$를 모두 만족시키는 값은 $a=16$이다.\n따라서 정답은 ①이다.",
    "questionType": "객관식",
    "points": 4.1,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-NORMAL_DISTRIBUTION",
    "subUnit": "정규분포",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "정규분포",
      "정규분포 확률"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-058",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_NORMAL_CURVE_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "primaryMethod": "평균을 기준으로 대칭인 점과 밀도함수의 증가·감소 비교",
    "sourceQid": 11,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 11,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사/q11-solution.svg",
    "solutionImageAlt": "각 줄의 가운데 점이 평균이다. 각 평균에서 같은 거리만큼 떨어진 두 점의 함수값은 같다.",
    "solutionImageCaption": "각 평균에서 같은 거리만큼 떨어진 두 점의 함수값은 같다.",
    "solutionImageSize": "full"
  },
  {
    "id": 12,
    "content": "한 공연의 입장권을 예매한 사람이 사전 안내에 응답할 확률은 $0.4$이다. 예매자 $600$명이 서로 독립적으로 응답 여부를 결정한다. 응답한 사람이 $228$명 이상이면 추가 공연을 연다. 이항분포를 정규분포로 근사하여 추가 공연을 열 확률을 아래 표준정규분포표로 구한 것은? [4.0점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.8413$",
      "$0.6915$",
      "$0.5000$",
      "$0.3413$",
      "$0.1587$"
    ],
    "answer": "①",
    "solution": "응답한 사람 수 $X$는 이항분포 $\\mathrm B(600,0.4)$를 따른다.\n$E(X)=600\\times0.4=240$\n$V(X)=240\\times0.6=144$\n$\\sigma(X)=\\sqrt{144}=12$\n$228$은 평균보다 표준편차만큼 작다.\n$\\dfrac{228-240}{12}=-1$\n따라서 $P(X\\ge228)\\fallingdotseq P(Z\\ge-1)$이다.\n정규분포곡선의 대칭성에 의하여\n$P(Z\\ge-1)=0.5+P(0\\le Z\\le1)$\n$=0.5+0.3413=0.8413$이다.\n따라서 정답은 ①이다.",
    "questionType": "객관식",
    "points": 4,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-NORMAL_DISTRIBUTION",
    "subUnit": "정규분포",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "정규분포",
      "정규분포 확률"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-058",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_BINOMIAL_DISTRIBUTION_MOMENTS",
      "CC_STANDARD_NORMAL_TABLE_READING"
    ],
    "conditionKeys": [
      "COND_LOWER_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "횟수의 이항분포를 정규분포로 근사",
    "sourceQid": 12,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 12,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사/q12-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -1 이상인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -1 이상인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 13,
    "content": "어느 공장에서 만든 비누 한 개의 무게는 평균이 $80\\,\\mathrm g$, 표준편차가 $6\\,\\mathrm g$인 정규분포를 따른다. 비누 $9$개를 임의추출하여 한 상자에 담는다. 비누 $9$개의 무게의 합이 $702\\,\\mathrm g$ 이상 $747\\,\\mathrm g$ 이하일 확률을 다음 표준정규분포표를 이용하여 구한 것은? [4.0점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.4332$",
      "$0.6826$",
      "$0.7745$",
      "$0.8413$",
      "$0.8664$"
    ],
    "answer": "③",
    "solution": "비누 한 개당 평균 무게를 $\\overline X$라 하자.\n$702\\le9\\overline X\\le747$의 각 변을 $9$로 나눈다.\n$78\\le\\overline X\\le83$\n표본평균 $\\overline X$도 정규분포를 따른다.\n$E(\\overline X)=80$\n$\\sigma(\\overline X)=\\dfrac6{\\sqrt9}=2$\n두 끝값을 각각 표준화한다.\n$\\dfrac{78-80}{2}=-1$, $\\dfrac{83-80}{2}=1.5$\n$P(78\\le\\overline X\\le83)=P(-1\\le Z\\le1.5)$\n$=P(0\\le Z\\le1)+P(0\\le Z\\le1.5)$\n$=0.3413+0.4332=0.7745$이다.\n따라서 정답은 ③이다.",
    "questionType": "객관식",
    "points": 4,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-06",
    "standardUnit": "통계적 추정",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-PS-06-POPULATION_SAMPLE",
    "subUnit": "모집단과 표본",
    "category": "통계적 추정",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "모집단과 표본",
      "표본평균"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
    "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-059",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_NORMAL_DISTRIBUTION_STANDARDIZATION"
    ],
    "conditionKeys": [
      "COND_LOWER_BOUND",
      "COND_UPPER_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "같은 정규모집단에서 추출한 값의 합을 표준화",
    "sourceQid": 13,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 13,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사/q13-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -1 이상 0 이하인 구간과 0 이상 1.5 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -1 이상 0 이하인 구간과 0 이상 1.5 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 14,
    "content": "어느 농장에서 생산한 토마토 한 개의 무게는 모평균이 $m\\,\\mathrm g$, 모표준편차가 $12\\,\\mathrm g$인 정규분포를 따른다. 임의추출한 $64$개의 평균 무게가 $180\\,\\mathrm g$일 때, $m$에 대한 신뢰도 $95\\%$의 신뢰구간의 아래쪽 끝값은? (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(|Z|\\le1.96)=0.95$로 계산한다.) [4.1점]",
    "choices": [
      "$177.06$",
      "$178.04$",
      "$178.50$",
      "$179.51$",
      "$179.94$"
    ],
    "answer": "①",
    "solution": "표본평균의 표준편차는 $\\dfrac{12}{\\sqrt{64}}=1.5$이다.\n신뢰구간의 중심에서 끝점까지 거리는\n$1.96\\times1.5=2.94$이다.\n아래쪽 끝값이므로 표본평균에서 이 거리를 뺀다.\n$180-2.94=177.06$이다.\n따라서 정답은 ①이다.",
    "questionType": "객관식",
    "points": 4.1,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-06",
    "standardUnit": "통계적 추정",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-PS-06-MEAN_ESTIMATION",
    "subUnit": "모평균 추정",
    "category": "통계적 추정",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "모평균 추정",
      "신뢰구간"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_STATISTICAL_ESTIMATION",
    "templateKey": "TPL_POPULATION_MEAN_ESTIMATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-061",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "표준오차로 신뢰구간의 반길이 계산",
    "sourceQid": 14,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 14,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 15,
    "content": "주민 $200$명을 임의추출하여 행사 참여 여부를 조사한 뒤 모비율에 대한 신뢰도 $95\\%$의 신뢰구간을 구한다. 다음 중 이 신뢰구간의 길이가 가장 길어지는 참여자 수는? [4.2점]",
    "choices": [
      "$175$",
      "$160$",
      "$140$",
      "$120$",
      "$95$"
    ],
    "answer": "⑤",
    "solution": "참여자 수를 $x$라 하면 표본비율은 $\\hat p=\\dfrac{x}{200}$이다.\n신뢰도와 표본의 크기가 같으므로 신뢰구간의 길이는 $\\sqrt{\\hat p(1-\\hat p)}$에 비례한다.\n$\\hat p(1-\\hat p)=\\dfrac14-\\left(\\hat p-\\dfrac12\\right)^2$\n따라서 표본비율이 $\\dfrac12$에 가까울수록 길이가 길다.\n$\\hat p=\\dfrac12$일 때 참여자 수는 $200\\times\\dfrac12=100$이다.\n보기 중 $100$에 가장 가까운 수는 $95$이다.\n따라서 정답은 ⑤이다.",
    "questionType": "객관식",
    "points": 4.2,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-06",
    "standardUnit": "통계적 추정",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-PS-06-PROPORTION_ESTIMATION",
    "subUnit": "모비율 추정",
    "category": "통계적 추정",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "모비율 추정",
      "신뢰구간"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_STATISTICAL_ESTIMATION",
    "templateKey": "TPL_STATISTICAL_ESTIMATION_PROP_CI",
    "rpmPrimaryRecordId": "H2-PS-RPM-064",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_CONFIDENCE_INTERVAL_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "primaryMethod": "표본비율과 그 여사건의 비율을 곱한 값 비교",
    "sourceQid": 15,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 15,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 16,
    "content": "수직선 위의 점 $\\mathrm P$가 좌표 $1$인 점에서 출발한다. 앞면과 뒷면이 나올 확률이 같은 동전을 한 번 던질 때마다 다음 규칙에 따라 점 $\\mathrm P$를 움직인다.\n<div class=\"question-note-box\">앞면이 나오면 오른쪽으로 $2$만큼, 뒷면이 나오면 왼쪽으로 $1$만큼 움직인다.</div>\n동전을 $5$번 던진 후 점 $\\mathrm P$의 좌표가 $0$ 이상 $5$ 이하일 확률은? [4.5점]",
    "choices": [
      "$\\dfrac5{16}$",
      "$\\dfrac{15}{32}$",
      "$\\dfrac58$",
      "$\\dfrac{13}{16}$",
      "$\\dfrac{15}{16}$"
    ],
    "answer": "③",
    "solution": "앞면이 나온 횟수를 $X$라 하자.\n$X$는 이항분포 $\\mathrm B\\left(5,\\dfrac12\\right)$을 따른다.\n뒷면이 나온 횟수는 $5-X$이다.\n마지막 좌표는 $1+2X-(5-X)=3X-4$이다.\n$0\\le3X-4\\le5$\n$4\\le3X\\le9$\n$X$는 정수이므로 $X=2$ 또는 $X=3$이다.\n$P(X=2)={}_5\\mathrm C_2\\left(\\dfrac12\\right)^5=\\dfrac{10}{32}$\n$P(X=3)={}_5\\mathrm C_3\\left(\\dfrac12\\right)^5=\\dfrac{10}{32}$\n따라서 구하는 확률은 $\\dfrac{10+10}{32}=\\dfrac58$이다.\n따라서 정답은 ③이다.",
    "questionType": "객관식",
    "points": 4.5,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-03",
    "standardUnit": "확률의 뜻과 활용",
    "standardUnitOrder": 3,
    "subUnitKey": "H22-PS-03-PROBABILITY_APPLICATION",
    "subUnit": "확률의 활용",
    "category": "확률의 뜻과 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "독립시행",
      "이항형 시행"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-049",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_BINOMIAL_PROBABILITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "primaryMethod": "한 방향으로 이동한 횟수로 최종 좌표 표현",
    "sourceQid": 16,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 16,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 17,
    "content": "$1,3,5,6,8,10$이 하나씩 적힌 카드 $6$장 중 임의로 $3$장을 동시에 뽑는다. 세 카드에 적힌 수의 중앙값을 $X$라 할 때, $E(X)$의 값은? [4.7점]",
    "choices": [
      "$4$",
      "$\\dfrac92$",
      "$5$",
      "$\\dfrac{11}2$",
      "$6$"
    ],
    "answer": "④",
    "solution": "세 수를 작은 순서로 나열하여 $a\\lt b\\lt c$라 하면 $X=b$이다.\n$1$과 $10$, $3$과 $8$, $5$와 $6$은 각각 합이 $11$이다.\n각 카드를 짝이 되는 카드로 바꾸어도 세 장은 서로 다르다.\n바꾼 뒤 순서는 $11-c\\lt 11-b\\lt 11-a$이다.\n중앙값 $b$와 바뀐 중앙값 $11-b$의 합은 $11$이다.\n두 묶음을 뽑을 확률이 같으므로 $E(X)=E(11-X)$이다.\n$2E(X)=11$에서 $E(X)=\\dfrac{11}2$이다.\n따라서 정답은 ④이다.",
    "questionType": "객관식",
    "points": 4.7,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-EXPECTATION_VARIANCE",
    "subUnit": "기댓값과 분산",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "기댓값과 분산",
      "기댓값"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "templateKey": "TPL_EXPECTATION_TRANSFORM",
    "rpmPrimaryRecordId": "H2-PS-RPM-053",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_MEDIAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "primaryMethod": "세 값의 순서와 중앙값의 분포로 기댓값 구하기",
    "sourceQid": 17,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 17,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 18,
    "content": "두 연속확률변수 $X$, $Y$가 갖는 값의 범위는 각각 $0$ 이상 $3$ 이하이다. $X$의 확률밀도함수 $f(x)$의 그래프는 그림과 같다.\n\n$Y$의 확률밀도함수 $g(x)$가 모든 $0\\le x\\le3$에서\n$f(x)+g(x)=b(3-x)+2a$\n를 만족시킨다. $\\mathrm P((4Y-9a)(2Y-27b)\\le0)=\\dfrac qp$일 때, $p+q$의 값은? (단, $a$, $b$는 양의 상수이고 $p$, $q$는 서로소인 자연수이다.) [4.9점]",
    "choices": [
      "$55$",
      "$57$",
      "$59$",
      "$61$",
      "$63$"
    ],
    "answer": "③",
    "solution": "왼쪽 사다리꼴의 넓이는 $\\dfrac{2a+a}{2}\\times1=\\dfrac{3a}{2}$이다.\n오른쪽 사다리꼴의 넓이는 $\\dfrac{a+2a}{2}\\times2=3a$이다.\n확률밀도함수의 그래프 아래 넓이는 $1$이다.\n$\\dfrac{3a}{2}+3a=1$\n$a=\\dfrac29$\n두 밀도함수를 더한 그래프 아래의 넓이는 $2$이다.\n양 끝 높이가 $3b+2a$, $2a$인 사다리꼴이므로\n$\\dfrac{3b+4a}{2}\\times3=2$\n$\\dfrac92 b=2-\\dfrac43=\\dfrac23$\n$b=\\dfrac4{27}$\n$g(x)=b(3-x)+2a-f(x)$에서\n$g(0)=3b=\\dfrac49$\n$g(1)=2b+a=\\dfrac{14}{27}$\n$g(3)=0$\n세 점을 선분으로 이으면 $g$의 그래프가 된다.\n곱이 $0$ 이하이므로 두 근 사이를 구한다.\n$\\dfrac{9a}{4}=\\dfrac12$, $\\dfrac{27b}{2}=2$\n구할 구간은 $\\dfrac12\\le Y\\le2$이다.\n각 선분의 중점에서 높이를 구하면\n$g\\left(\\dfrac12\\right)=\\dfrac{g(0)+g(1)}2=\\dfrac{13}{27}$\n$g(2)=\\dfrac{g(1)+g(3)}2=\\dfrac7{27}$\n왼쪽 넓이는 $\\dfrac12\\times\\dfrac{13+14}{2\\times27}=\\dfrac14$이다.\n오른쪽 넓이는 $1\\times\\dfrac{14+7}{2\\times27}=\\dfrac7{18}$이다.\n$\\dfrac14+\\dfrac7{18}=\\dfrac{23}{36}$\n따라서 $p+q=36+23=59$이므로 정답은 ③이다.",
    "questionType": "객관식",
    "points": 4.9,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-RANDOM_VARIABLE",
    "subUnit": "확률변수와 확률분포",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "확률변수와 확률분포",
      "확률밀도함수"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
    "templateKey": "TPL_CONTINUOUS_RANDOM_VARIABLE_DENSITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-069",
    "difficultyBucket": 5,
    "crossConceptKeys": [
      "CC_PROBABILITY_DENSITY_CONDITIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "primaryMethod": "두 밀도함수의 전체 넓이로 상수를 정하고 구간별 넓이 계산",
    "sourceQid": 18,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 18,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "image": "assets/images/26_순천고_2학기_기말_고2_확률과통계_기출/q18.png",
    "imageSize": "full",
    "imageAlt": "확률밀도함수 y=f(x)의 그래프는 (0, 2a), (1, a), (3, 2a)를 이 순서로 선분으로 이은 것이다.",
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사/q18-solution.svg",
    "solutionImageAlt": "확률밀도함수 g의 그래프 아래에서 사건에 해당하는 넓이를 색칠했다. 꺾이는 점을 기준으로 나눈 두 사다리꼴",
    "solutionImageCaption": "꺾이는 점을 기준으로 나눈 두 사다리꼴",
    "solutionImageSize": "full"
  },
  {
    "id": 19,
    "content": "정규분포를 따르는 두 확률변수 $X,Y$의 확률밀도함수를 각각 $f(x),g(x)$라 하자. $b\\gt 3$인 두 상수 $a,b$가 다음 조건을 만족시킨다.\n<div class=\"question-note-box\">(가) 모든 실수 $x,y$에 대하여 $f(x)g(y)\\le f(a)g(b)$이다.\n(나) $f(3)=f(b)$, $g(7)=g(11)$</div>\n$P(X\\le a+2)=0.8413$이고 $V(X)=4V(Y)$일 때, 다음 표준정규분포표를 이용하여 $P(a+2\\le Y\\le a+5)$를 구한 것은? [4.8점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.1359$",
      "$0.3413$",
      "$0.4772$",
      "$0.6826$",
      "$0.8185$"
    ],
    "answer": "⑤",
    "solution": "정규분포의 밀도함수는 항상 양수이다.\n(가)에서 $y=b$를 넣고 $g(b)$로 나누면 $f(x)\\le f(a)$이다.\n같은 방법으로 $x=a$를 넣으면 $g(y)\\le g(b)$이다.\n따라서 $X,Y$의 평균은 각각 $a,b$이다.\n밀도함수의 그래프는 평균을 지나는 수직선에 대하여 대칭이다.\n$g(7)=g(11)$에서 $b=\\dfrac{7+11}{2}=9$이다.\n$f(3)=f(9)$에서 $a=\\dfrac{3+9}{2}=6$이다.\n$X,Y$의 표준편차를 각각 $\\sigma_X,\\sigma_Y$라 하자.\n표에서 $P(Z\\le1)=0.5+0.3413=0.8413$이다.\n$P(X\\le a+2)=P\\left(Z\\le\\dfrac{2}{\\sigma_X}\\right)$이므로\n$\\dfrac{2}{\\sigma_X}=1$에서 $\\sigma_X=2$이다.\n$V(Y)=\\dfrac{V(X)}{4}=1$이므로 $\\sigma_Y=1$이다.\n$P(8\\le Y\\le11)=P(-1\\le Z\\le2)$이다.\n평균 양쪽의 넓이를 더하면\n$0.3413+0.4772=0.8185$이므로 ⑤이다.",
    "questionType": "객관식",
    "points": 4.8,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-NORMAL_DISTRIBUTION",
    "subUnit": "정규분포",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "정규분포",
      "정규분포 확률"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-058",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_NORMAL_CURVE_SYMMETRY",
      "CC_STANDARD_NORMAL_TABLE_READING"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "primaryMethod": "대칭축과 분산의 비로 두 번째 확률 표준화",
    "sourceQid": 19,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 19,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사/q19-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -1 이상 0 이하인 구간과 0 이상 2 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -1 이상 0 이하인 구간과 0 이상 2 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 20,
    "content": "어느 지역에서 정기적으로 도서관에 가는 주민의 비율은 $0.36$이다. 이 지역 주민 $144$명을 임의추출하여 얻은 표본비율을 $\\hat p$이라 하자. 정규분포로 근사하여 계산한 $P(|\\hat p-0.36|\\le d)$가 $0.9544$ 이상이 되도록 하는 양수 $d$의 최솟값은? (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(|Z|\\le2)=0.9544$로 계산한다.) [4.5점]",
    "choices": [
      "$0.02$",
      "$0.04$",
      "$0.06$",
      "$0.08$",
      "$0.16$"
    ],
    "answer": "④",
    "solution": "표본비율의 평균은 모비율과 같은 $0.36$이다.\n표본비율의 표준편차는\n$\\sqrt{\\dfrac{0.36\\times0.64}{144}}=\\dfrac{0.6\\times0.8}{12}$\n$=0.04$이다.\n평균에서의 거리 $d$를 표준편차로 나눈다.\n$P(|\\hat p-0.36|\\le d)\\approx P\\left(|Z|\\le\\dfrac d{0.04}\\right)$\n이 확률이 $0.9544$ 이상이려면\n$\\dfrac d{0.04}\\ge2$이어야 한다.\n$d\\ge2\\times0.04=0.08$이므로 최솟값은 ④이다.",
    "questionType": "객관식",
    "points": 4.5,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-06",
    "standardUnit": "통계적 추정",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-PS-06-PROPORTION_ESTIMATION",
    "subUnit": "모비율 추정",
    "category": "통계적 추정",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "모비율 추정",
      "표본비율"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_STATISTICAL_ESTIMATION",
    "templateKey": "TPL_SAMPLE_PROPORTION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-063",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_Z_SCORE_STANDARDIZATION"
    ],
    "conditionKeys": [
      "COND_LOWER_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "표본비율의 표준오차와 확률 경계로 부등식 세우기",
    "sourceQid": 20,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 20,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사/q20-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -2 이상 2 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -2 이상 2 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 21,
    "content": "서답형 1. (서술형) 민준과 지우가 같은 출발선에서 다음 규칙으로 말을 움직인다. 한 개의 주사위를 $4$번 던져 나온 눈이 $3$의 배수이면 민준의 말만 $2$칸, 그렇지 않으면 지우의 말만 $1$칸 앞으로 간다. 매번 각 눈이 나올 확률은 같고 시행은 서로 독립이다. 더 멀리 간 사람이 승리할 때, 누구의 승리 확률이 얼마만큼 더 큰지 구하는 과정을 서술하시오. [부분 점수 있음, 5점]",
    "choices": [],
    "answer": "지우, $\\dfrac{5}{27}$",
    "solution": "$3$의 배수가 나온 횟수를 $X$라 하자.\n해당하는 눈은 $3,6$이므로 한 번에 나올 확률은 $\\dfrac{2}{6}=\\dfrac{1}{3}$이다.\n$X$는 이항분포 $B\\left(4,\\dfrac{1}{3}\\right)$을 따른다.\n민준의 말은 $2X$칸, 지우의 말은 $4-X$칸 간다.\n민준이 이기려면 $2X\\gt 4-X$이다.\n$3X\\gt 4$이므로 $X\\ge2$이다.\n따라서 지우는 $X\\le1$일 때 이기며 무승부는 없다.\n지우가 승리할 확률은\n$P(X\\le1)=\\left(\\dfrac{2}{3}\\right)^4+4\\times\\dfrac{1}{3}\\left(\\dfrac{2}{3}\\right)^3$\n$=\\dfrac{16+32}{81}=\\dfrac{48}{81}$이다.\n민준이 승리할 확률은 $1-\\dfrac{48}{81}=\\dfrac{33}{81}$이다.\n따라서 지우의 승리 확률이 $\\dfrac{48-33}{81}=\\dfrac{5}{27}$만큼 더 크다.",
    "questionType": "서술형",
    "points": 5,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-03",
    "standardUnit": "확률의 뜻과 활용",
    "standardUnitOrder": 3,
    "subUnitKey": "H22-PS-03-PROBABILITY_APPLICATION",
    "subUnit": "확률의 활용",
    "category": "확률의 뜻과 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "독립시행",
      "반복 시행의 확률"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-050",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_BINOMIAL_PROBABILITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "primaryMethod": "승리 조건을 시행 횟수에 대한 부등식으로 바꾸어 비교",
    "sourceQid": 21,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 21,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 22,
    "content": "서답형 2. (서술형) 두 이산확률변수 $X,Y$가 각각 $1,2,3$의 값을 취한다. 상수 $a$에 대하여\n$P(Y=k)=\\dfrac{1}{2} P(X=4-k)+a$ $(k=1,2,3)$\n이다. $E(X)=\\dfrac{3}{2}$일 때 $6a+4E(Y)$의 값을 구하는 과정을 서술하시오. [부분 점수 있음, 4점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$k$가 $1,2,3$이면 $4-k$는 차례로 $3,2,1$이다.\n따라서 $P(X=4-k)$를 모두 더해도 $1$이다.\n$1=\\dfrac{1}{2}+3a$에서 $a=\\dfrac{1}{6}$이다.\n$X$가 $j$일 때의 확률에는 $Y$의 값 $4-j$가 대응한다.\n따라서 기댓값을 구할 때 이 부분은\n$\\displaystyle\\sum_{j=1}^{3}(4-j)P(X=j)=4-E(X)$이다.\n$E(Y)=\\dfrac{1}{2}\\{4-E(X)\\}+(1+2+3)a$\n$=\\dfrac{1}{2}\\left(4-\\dfrac{3}{2}\\right)+6\\times\\dfrac{1}{6}$\n$=\\dfrac{5}{4}+1=\\dfrac{9}{4}$이다.\n따라서 $6a+4E(Y)=1+4\\times\\dfrac{9}{4}=10$이다.",
    "questionType": "서술형",
    "points": 4,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-EXPECTATION_VARIANCE",
    "subUnit": "기댓값과 분산",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "기댓값과 분산",
      "기댓값"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "templateKey": "TPL_EXPECTATION_TRANSFORM",
    "rpmPrimaryRecordId": "H2-PS-RPM-053",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "확률의 합과 기댓값을 차례로 활용",
    "sourceQid": 22,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 22,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  },
  {
    "id": 23,
    "content": "서답형 3. (서술형) 한 공장에서 만드는 부품의 길이는 평균이 $80\\,\\mathrm{mm}$, 표준편차가 $4\\,\\mathrm{mm}$인 정규분포를 따른다. 길이가 $78\\,\\mathrm{mm}$ 미만이거나 $82\\,\\mathrm{mm}$ 초과인 부품은 다시 가공한다. 서로 독립적으로 생산한 부품 $15000$개 중 다시 가공할 부품이 $8880$개 이상 $9030$개 이하일 확률을 다음 표준정규분포표와 정규근사를 이용하여 구하는 과정을 서술하시오. [부분 점수 있음, 5점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.20$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [],
    "answer": "$0.68$",
    "solution": "부품 한 개의 길이를 $W$라 하자.\n다시 가공하지 않아도 되는 구간부터 표준화한다.\n$P(78\\le W\\le82)=P(-0.5\\le Z\\le0.5)$\n$\\approx2\\times0.20=0.40$이다.\n다시 가공할 확률은 $1-0.40=0.60$으로 계산한다.\n다시 가공할 부품 수 $X$의 분포를 $B(15000,0.6)$으로 본다.\n평균은 $15000\\times0.6=9000$이다.\n표준편차는 $\\sqrt{9000\\times0.4}=\\sqrt{3600}=60$이다.\n정규분포로 근사하면\n$P(8880\\le X\\le9030)$\n$\\approx P\\left(\\dfrac{-120}{60}\\le Z\\le\\dfrac{30}{60}\\right)$\n$=P(-2\\le Z\\le0.5)$이다.\n표에서 두 넓이를 더하면 $0.48+0.20=0.68$이다.",
    "questionType": "서술형",
    "points": 5,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-05",
    "standardUnit": "확률분포",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-PS-05-NORMAL_DISTRIBUTION",
    "subUnit": "정규분포",
    "category": "확률분포",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "정규분포",
      "정규분포 확률"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-058",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_NORMAL_DISTRIBUTION_STANDARDIZATION",
      "CC_BINOMIAL_DISTRIBUTION_MOMENTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "한 개의 판정 확률로 전체 개수의 분포를 정규근사",
    "sourceQid": 23,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 23,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사/q23-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -2 이상 0 이하인 구간과 0 이상 0.5 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -2 이상 0 이하인 구간과 0 이상 0.5 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 24,
    "content": "서답형 4. (서술형) 자연수 $n$이 $n\\ge5$이고 확률변수 $X$의 확률분포가 다음 표와 같다. 단, $a,b$는 양수이다.\n| $X$ | $2$ | $4$ | $n$ | 합계 |\n| $P(X=x)$ | $a$ | $b$ | $\\dfrac{1}{3}$ | $1$ |\n이 모집단에서 크기가 $2$인 표본을 임의추출하여 구한 표본평균을 $\\overline X$라 하자. $P(\\overline X=4)=P(\\overline X\\ge5)+b^2$일 때, $\\overline X$의 분산을 구하는 과정을 서술하시오. [부분 점수 있음, 6점]",
    "choices": [],
    "answer": "$\\dfrac{107}{72}$",
    "solution": "표에서 $a+b=1-\\dfrac{1}{3}=\\dfrac{2}{3}$이다.\n두 표본값이 $(n,n)$이면 평균이 $5$ 이상이다.\n따라서 $P(\\overline X\\ge5)\\gt 0$이므로 $P(\\overline X=4)\\gt b^2$이다.\n$(4,4)$의 확률이 이미 $b^2$이다.\n평균이 $4$인 다른 쌍의 합도 $8$이어야 한다.\n$n\\ge5$이므로 $2+n=8$에서 $n=6$이다.\n따라서 $P(\\overline X=4)=b^2+\\dfrac{2a}{3}$이다.\n평균이 $5$ 이상인 쌍은 $(4,6),(6,4),(6,6)$이다.\n$P(\\overline X\\ge5)=\\dfrac{2b}{3}+\\dfrac{1}{9}$이다.\n주어진 식의 양변에서 $b^2$을 빼면\n$\\dfrac{2a}{3}=\\dfrac{2b}{3}+\\dfrac{1}{9}$이므로 $a-b=\\dfrac{1}{6}$이다.\n$a+b=\\dfrac{2}{3}$과 더하면 $2a=\\dfrac{5}{6}$이다.\n$a=\\dfrac{5}{12},\\quad b=\\dfrac{1}{4}$이다.\n$E(X)=2\\times\\dfrac{5}{12}+4\\times\\dfrac{1}{4}+6\\times\\dfrac{1}{3}=\\dfrac{23}{6}$이다.\n$E(X^2)=4\\times\\dfrac{5}{12}+16\\times\\dfrac{1}{4}+36\\times\\dfrac{1}{3}=\\dfrac{53}{3}$이다.\n$V(X)=\\dfrac{53}{3}-\\left(\\dfrac{23}{6}\\right)^2=\\dfrac{107}{36}$이다.\n따라서 $V(\\overline X)=\\dfrac{107}{36}\\div2=\\dfrac{107}{72}$이다.",
    "questionType": "서술형",
    "points": 6,
    "standardCourse": "확률과 통계",
    "standardUnitKey": "H22-PS-06",
    "standardUnit": "통계적 추정",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-PS-06-POPULATION_SAMPLE",
    "subUnit": "모집단과 표본",
    "category": "통계적 추정",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "모집단과 표본",
      "표본평균"
    ],
    "curriculum": "2022",
    "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
    "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-059",
    "difficultyBucket": 5,
    "crossConceptKeys": [
      "CC_EXPECTATION_SECOND_MOMENT",
      "CC_PROBABILITY_DISTRIBUTION_TABLE"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "primaryMethod": "표본평균에 해당하는 순서쌍으로 분포를 복원하고 분산 계산",
    "sourceQid": 24,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 24,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    }
  }
];
