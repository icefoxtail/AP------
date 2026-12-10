window.examTitle = "26_순천고_2학기_기말_고2_확률과통계_유사3";

window.questionBank = [
  {
    "id": 1,
    "content": "$1$부터 $8$까지의 자연수가 하나씩 적힌 카드 $8$장 중 한 장을 임의로 뽑는다. 적힌 수가 $8$의 약수인 사건을 $A$, 홀수인 사건을 $B$, $4$ 이하인 사건을 $C$, $4$의 배수인 사건을 $D$라 하자. 다음 보기에서 서로 독립이 아닌 두 사건의 쌍만을 있는 대로 고른 것은? [3.6점]\n<div class=\"question-note-box\">〈 보 기 〉\nㄱ. $A$와 $B$　　ㄴ. $A$와 $C$\nㄷ. $B$와 $C$　　ㄹ. $C$와 $D$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "두 사건이 동시에 일어날 확률이 각 확률의 곱과 다르면 독립이 아니다.\n$A=\\{1,2,4,8\\},\\quad B=\\{1,3,5,7\\}$\n$C=\\{1,2,3,4\\},\\quad D=\\{4,8\\}$\n$P(A)=P(B)=P(C)=\\dfrac{4}{8}=\\dfrac{1}{2}$\n$P(D)=\\dfrac{2}{8}=\\dfrac{1}{4}$\n\nㄱ. $A\\cap B=\\{1\\}$\n$\\dfrac{1}{8}\\ne\\dfrac{1}{2}\\times\\dfrac{1}{2}$이므로 독립이 아니다.\n\nㄴ. $A\\cap C=\\{1,2,4\\}$\n$\\dfrac{3}{8}\\ne\\dfrac{1}{2}\\times\\dfrac{1}{2}$이므로 독립이 아니다.\n\nㄷ. $B\\cap C=\\{1,3\\}$\n$\\dfrac{2}{8}=\\dfrac{1}{2}\\times\\dfrac{1}{2}$이므로 독립이다.\n\nㄹ. $C\\cap D=\\{4\\}$\n$\\dfrac{1}{8}=\\dfrac{1}{2}\\times\\dfrac{1}{4}$이므로 독립이다.\n\n따라서 서로 독립이 아닌 것은 ㄱ, ㄴ이다.\n따라서 정답은 ①이다.",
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
    "primaryMethod": "교집합의 확률이 두 사건의 확률의 곱과 다른 쌍 선별",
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
    "content": "이산확률변수 $X$의 확률질량함수가 $P(X=x)=\\dfrac{x^2+1}{15}$ $(x=-2,-1,0,1,2)$일 때, $X$가 가장 작은 값을 가질 확률은? [3.2점]",
    "choices": [
      "$\\dfrac{1}{15}$",
      "$\\dfrac{2}{15}$",
      "$\\dfrac{4}{15}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "④",
    "solution": "$X$가 가질 수 있는 값 중 가장 작은 수는 $-2$이다.\n따라서 구하려는 확률은 $P(X=-2)$이다.\n$P(X=-2)=\\dfrac{(-2)^2+1}{15}$\n$=\\dfrac{4+1}{15}$\n$=\\dfrac{5}{15}=\\dfrac{1}{3}$\n따라서 정답은 ④이다.",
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
    "content": "한 번의 시행에서 성공할 확률이 $\\dfrac{1}{5}$이다. 이 시행을 독립적으로 $25$번 반복할 때 실패한 횟수를 $X$라 하자. $X$의 평균은? (단, 각 시행의 결과는 성공 또는 실패이다.) [3.2점]",
    "choices": [
      "$5$",
      "$15$",
      "$20$",
      "$24$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$X$는 실패한 횟수이므로 한 번의 시행에서 실패할 확률을 구한다.\n$1-\\dfrac{1}{5}=\\dfrac{4}{5}$\n독립시행을 $25$번 하므로 $X$는 이항분포 $B\\left(25,\\dfrac{4}{5}\\right)$를 따른다.\n이항분포의 평균은 시행 횟수와 해당 사건의 확률을 곱한 값이다.\n$E(X)=25\\times\\dfrac{4}{5}=20$\n따라서 정답은 ③이다.",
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
    "crossConceptKeys": [
      "CC_COMPLEMENT_EVENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "content": "어느 도서관 이용자 한 명의 하루 이용 시간은 평균이 $120$분, 표준편차가 $8$분인 정규분포를 따른다. 임의로 고른 이용자 한 명의 하루 이용 시간이 $120$분 이상 $a$분 이하일 확률이 $0.4332$이다. 다음 표준정규분포표를 이용하여 구한 $a$의 값은? [3.5점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$122$",
      "$124$",
      "$128$",
      "$132$",
      "$136$"
    ],
    "answer": "④",
    "solution": "하루 이용 시간을 $X$분이라 하자.\n표준화하면 $Z=\\dfrac{X-120}{8}$이다.\n$X=120$이면 $Z=0$이다.\n$X=a$이면 $Z=\\dfrac{a-120}{8}$이다.\n구간의 확률을 표준화하여 나타내면\n$P\\left(0\\le Z\\le\\dfrac{a-120}{8}\\right)=0.4332$이다.\n표에서 $0.4332$에 대응하는 $z$의 값은 $1.5$이다.\n$\\dfrac{a-120}{8}=1.5$\n$a-120=8\\times1.5=12$\n$a=120+12=132$\n따라서 정답은 ④이다.",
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
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "표준정규분포표로 표준점수를 찾아 경계 역산",
    "sourceQid": 4,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 4,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사3/q04-solution.svg",
    "solutionImageAlt": "표준정규분포에서 0 이상 1.5 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 0 이상 1.5 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 5,
    "content": "표준편차가 $8$인 모집단에서 크기가 $4$인 표본을 임의추출한다. 이때 표본평균 $\\overline{X}$의 분산은? [3.4점]",
    "choices": [
      "$2$",
      "$4$",
      "$8$",
      "$16$",
      "$64$"
    ],
    "answer": "④",
    "solution": "모표준편차가 $\\sigma=8$이므로\n모분산은 $\\sigma^2=8^2=64$이다.\n표본평균의 분산은 모분산을 표본의 크기로 나눈 값이다.\n$V(\\overline{X})=\\dfrac{\\sigma^2}{n}$\n$=\\dfrac{64}{4}=16$\n따라서 정답은 ④이다.",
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
    "content": "어느 지역에서 공공도서관 회원인 주민의 비율은 $65\\%$이다. 이 지역 주민 $100$명을 임의추출할 때 공공도서관 회원이 아닌 주민의 표본비율을 $\\hat{p}$이라 하자. $\\hat{p}$의 평균은? [3.3점]",
    "choices": [
      "$0.30$",
      "$0.35$",
      "$0.50$",
      "$0.60$",
      "$0.65$"
    ],
    "answer": "②",
    "solution": "표본비율을 구하는 대상은 회원이 아닌 주민이다.\n전체 주민 중 회원의 비율은 $\\dfrac{65}{100}=0.65$이다.\n회원이 아닌 주민의 모비율은\n$p=1-0.65=0.35$이다.\n표본비율의 평균은 해당 모비율과 같으므로\n$E(\\hat{p})=p=0.35$이다.\n따라서 정답은 ②이다.",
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
    "crossConceptKeys": [
      "CC_COMPLEMENT_EVENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "content": "서로 독립인 두 사건 $A$, $B$가 $P(B\\mid A)=3P(A)$, $P(A\\cap B)=\\dfrac{3}{16}$을 만족시킨다. 두 사건 $A$, $B$ 중 정확히 하나만 일어날 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{5}{8}$",
      "$\\dfrac{11}{16}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{13}{16}$",
      "$\\dfrac{7}{8}$"
    ],
    "answer": "①",
    "solution": "$A$와 $B$가 독립이므로 $P(B\\mid A)=P(B)$이다.\n$P(A)=x$라 하면 $P(B)=3x$이다.\n독립인 두 사건의 곱셈정리를 쓰면\n$P(A\\cap B)=x\\cdot3x=\\dfrac{3}{16}$이다.\n$3x^2=\\dfrac{3}{16}$이므로 $x^2=\\dfrac{1}{16}$이다.\n$x$는 확률이므로 $P(A)=x=\\dfrac{1}{4}$이다.\n$P(B)=3\\times\\dfrac{1}{4}=\\dfrac{3}{4}$\n$A$만 일어날 확률은\n$P(A)-P(A\\cap B)=\\dfrac{4}{16}-\\dfrac{3}{16}=\\dfrac{1}{16}$이다.\n$B$만 일어날 확률은\n$P(B)-P(A\\cap B)=\\dfrac{12}{16}-\\dfrac{3}{16}=\\dfrac{9}{16}$이다.\n두 경우가 겹치지 않으므로 확률을 더한다.\n$\\dfrac{1}{16}+\\dfrac{9}{16}=\\dfrac{10}{16}=\\dfrac{5}{8}$\n따라서 정답은 ①이다.",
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
    "content": "확률변수 $X$의 분산은 $2$이다. 양수 $a$에 대하여 확률변수 $aX+6$의 분산이 $72$일 때, $a$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "상수 $6$을 더해도 분산은 변하지 않는다.\n$V(aX+6)=V(aX)$\n편차가 $a$배가 되므로 분산은 $a^2$배가 된다.\n$V(aX)=a^2V(X)$\n두 분산을 대입하면 $72=2a^2$이다.\n양변을 $2$로 나누면 $a^2=36$이다.\n$a\\gt 0$이므로 $a=6$이다.\n따라서 정답은 ⑤이다.",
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
    "content": "숫자 $2$가 적힌 공 $2$개와 숫자 $3$이 적힌 공 $3$개가 들어 있는 상자에서 임의로 공 $2$개를 동시에 꺼낸다. 두 공에 적힌 수의 곱을 확률변수 $X$라 할 때 $X$의 평균은? [4.2점]",
    "choices": [
      "$5.0$",
      "$5.6$",
      "$6.0$",
      "$6.5$",
      "$6.7$"
    ],
    "answer": "⑤",
    "solution": "공 $5$개 중 $2$개를 고르는 경우의 수는 $\\,{}_5\\mathrm C_2=10$이다.\n두 수가 모두 $2$이면 $X=4$이고 경우의 수는 $1$이다.\n서로 다른 수이면 $X=6$이고 경우의 수는 $2\\times3=6$이다.\n두 수가 모두 $3$이면 $X=9$이고 경우의 수는 $\\,{}_3\\mathrm C_2=3$이다.\n세 경우의 확률은 각각 $\\dfrac1{10}$, $\\dfrac6{10}$, $\\dfrac3{10}$이다.\n$E(X)=4\\cdot\\dfrac1{10}+6\\cdot\\dfrac6{10}+9\\cdot\\dfrac3{10}$\n$=\\dfrac{4+36+27}{10}=\\dfrac{67}{10}=6.7$이다.\n따라서 정답은 ⑤이다.",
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
    "content": "한 개의 주사위를 $72$번 던질 때 $3$의 배수의 눈이 나온 횟수를 $X$라 하자. $X$의 표준편차는? [3.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$8$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$3$의 배수인 눈은 $3,6$이다.\n한 번 던져 $3$의 배수가 나올 확률은 $\\dfrac26=\\dfrac13$이다.\n$X$는 이항분포 $\\mathrm B\\left(72,\\dfrac13\\right)$을 따른다.\n$V(X)=72\\cdot\\dfrac13\\cdot\\dfrac23=16$\n따라서 $\\sigma(X)=\\sqrt{16}=4$이다.\n따라서 정답은 ②이다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "content": "평균이 각각 $10$인 두 정규분포의 확률밀도함수 $f(x)$, $g(x)$가 $f(5)=g(17)$을 만족시킨다. $3\\lt a\\lt 15$인 정수 $a$ 중 $g(a-5)\\lt f(a+7)$을 만족시키는 것의 개수는? [4.1점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "두 정규분포곡선의 대칭축은 모두 $x=10$이다.\n$f(15)=f(5)$이고 $g(3)=g(17)$이다.\n따라서 $g(3)=f(15)$이다.\n$a-5=3$, $a+7=15$일 때는 $a=8$이다.\n$3\\lt a\\lt 15$이면 $a-5\\lt 10\\lt a+7$이다.\n$a$가 커질수록 $g(a-5)$는 커지고 $f(a+7)$은 작아진다.\n$a=8$에서 두 값이 같으므로 $g(a-5)\\lt f(a+7)$이려면 $a\\lt 8$이어야 한다.\n$3\\lt a\\lt 8$인 정수는 $4,5,6,7$의 $4$개이다.\n따라서 정답은 ①이다.",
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
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "primaryMethod": "평균을 기준으로 대칭인 점과 밀도함수의 증가·감소 비교",
    "sourceQid": 11,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js",
      "sourceQid": 11,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사3/q11-solution.svg",
    "solutionImageAlt": "각 줄의 가운데 점이 평균이다. 각 평균에서 같은 거리만큼 떨어진 두 점의 함수값은 같다.",
    "solutionImageCaption": "각 평균에서 같은 거리만큼 떨어진 두 점의 함수값은 같다.",
    "solutionImageSize": "full"
  },
  {
    "id": 12,
    "content": "어느 지역에서 버스로 통학하는 학생의 비율은 $20\\%$이다. 이 지역 학생 $400$명을 임의추출할 때 버스로 통학하는 학생이 $72$명 이상 $96$명 이하일 확률을 이항분포의 정규분포 근사와 아래 표준정규분포표를 이용하여 구한 것은? [4.0점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.9544$",
      "$0.8185$",
      "$0.7745$",
      "$0.6826$",
      "$0.1359$"
    ],
    "answer": "②",
    "solution": "버스로 통학하는 학생 수 $X$를 이항분포 $\\mathrm B(400,0.2)$로 본다.\n$E(X)=400\\times0.2=80$\n$V(X)=80\\times0.8=64$\n$\\sigma(X)=8$\n구간의 양 끝을 각각 표준화한다.\n$\\dfrac{72-80}{8}=-1$, $\\dfrac{96-80}{8}=2$\n$P(72\\le X\\le96)\\fallingdotseq P(-1\\le Z\\le2)$\n$=P(0\\le Z\\le1)+P(0\\le Z\\le2)$\n$=0.3413+0.4772=0.8185$이다.\n따라서 정답은 ②이다.",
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
      "COND_LOWER_BOUND",
      "COND_UPPER_BOUND"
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사3/q12-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -1 이상 0 이하인 구간과 0 이상 2 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -1 이상 0 이하인 구간과 0 이상 2 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 13,
    "content": "어느 공장에서 생산한 초콜릿 한 개의 무게는 평균이 $50\\,\\mathrm g$, 표준편차가 $4\\,\\mathrm g$인 정규분포를 따른다. 초콜릿 $16$개를 임의추출하여 무게가 $8\\,\\mathrm g$인 빈 상자에 담는다. 상자를 포함한 전체 무게가 $800\\,\\mathrm g$ 이상일 확률을 다음 표준정규분포표로 구한 것은? [4.0점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.1915$",
      "$0.3085$",
      "$0.3830$",
      "$0.5000$",
      "$0.6915$"
    ],
    "answer": "⑤",
    "solution": "초콜릿 한 개당 평균 무게를 $\\overline X$라 하자.\n상자를 포함한 전체 무게는 $16\\overline X+8$이다.\n$16\\overline X+8\\ge800$\n$16\\overline X\\ge792$\n$\\overline X\\ge49.5$\n표본평균 $\\overline X$도 정규분포를 따른다.\n$E(\\overline X)=50$\n$\\sigma(\\overline X)=\\dfrac4{\\sqrt{16}}=1$\n$P(\\overline X\\ge49.5)=P\\left(Z\\ge\\dfrac{49.5-50}1\\right)$\n$=P(Z\\ge-0.5)=0.5+P(0\\le Z\\le0.5)$\n$=0.5+0.1915=0.6915$이다.\n따라서 정답은 ⑤이다.",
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
      "COND_LOWER_BOUND"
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사3/q13-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -0.5 이상인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -0.5 이상인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 14,
    "content": "정규모집단에서 크기가 $81$인 표본을 임의추출하여 모평균 $m$에 대한 신뢰도 $99\\%$의 신뢰구간을 $a\\le m\\le b$로 구하였다. 모표준편차가 $9$이고 표본평균이 $\\overline x$일 때, $b-\\overline x$의 값은? (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(|Z|\\le2.58)=0.99$로 계산한다.) [4.1점]",
    "choices": [
      "$0.99$",
      "$1.00$",
      "$1.29$",
      "$1.96$",
      "$2.58$"
    ],
    "answer": "⑤",
    "solution": "신뢰도 $99\\%$에서 신뢰구간의 위쪽 끝값은\n$b=\\overline x+2.58\\cdot\\dfrac9{\\sqrt{81}}$이다.\n구하는 값은 위쪽 끝값에서 표본평균을 뺀 값이다.\n$b-\\overline x=2.58\\cdot\\dfrac99$\n$=2.58$이다.\n따라서 정답은 ⑤이다.",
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
    "content": "크기가 $100$인 표본을 임의추출하여 모비율을 신뢰도 $95\\%$로 추정한다. 표본비율 $\\hat p$에 따라 달라지는 신뢰구간의 길이의 최댓값은? (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(|Z|\\le1.96)=0.95$로 계산한다.) [4.2점]",
    "choices": [
      "$0.098$",
      "$0.100$",
      "$0.196$",
      "$0.200$",
      "$0.392$"
    ],
    "answer": "③",
    "solution": "신뢰구간의 길이는 $2\\times1.96\\sqrt{\\dfrac{\\hat p(1-\\hat p)}{100}}$이다.\n$\\hat p(1-\\hat p)=\\dfrac14-\\left(\\hat p-\\dfrac12\\right)^2$\n$\\hat p=\\dfrac12$일 때 제곱근 안의 값이 최대가 된다.\n이때 $\\sqrt{\\dfrac1{400}}=\\dfrac1{20}$이다.\n따라서 길이의 최댓값은 $2\\times1.96\\times\\dfrac1{20}=0.196$이다.\n따라서 정답은 ③이다.",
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
    "content": "수직선 위의 원점에서 출발한 점 $\\mathrm P$를 한 개의 주사위를 던질 때마다 다음 규칙에 따라 움직인다.\n<div class=\"question-note-box\">$5$ 이상의 눈이 나오면 양의 방향으로 $2$만큼, 나머지 눈이 나오면 음의 방향으로 $2$만큼 움직인다.</div>\n주사위를 $4$번 던진 후 점 $\\mathrm P$와 원점 사이의 거리가 $6$ 이상일 확률은? [4.5점]",
    "choices": [
      "$\\dfrac{17}{81}$",
      "$\\dfrac29$",
      "$\\dfrac8{27}$",
      "$\\dfrac13$",
      "$\\dfrac{16}{27}$"
    ],
    "answer": "①",
    "solution": "양의 방향으로 움직일 확률은 $\\dfrac26=\\dfrac13$이다.\n양의 방향으로 움직인 횟수 $X$는 이항분포 $\\mathrm B\\left(4,\\dfrac13\\right)$을 따른다.\n마지막 좌표는 $2X-2(4-X)=4X-8$이다.\n원점까지의 거리가 $6$ 이상이면 $|4X-8|\\ge6$이다.\n$4X-8\\le-6$ 또는 $4X-8\\ge6$\n$X\\le\\dfrac12$ 또는 $X\\ge\\dfrac72$\n가능한 횟수는 $0$과 $4$뿐이다.\n$P(X=0)=\\left(\\dfrac23\\right)^4=\\dfrac{16}{81}$\n$P(X=4)=\\left(\\dfrac13\\right)^4=\\dfrac1{81}$\n따라서 구하는 확률은 $\\dfrac{16+1}{81}=\\dfrac{17}{81}$이다.\n따라서 정답은 ①이다.",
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
    "content": "상자에 $1,2,6$이 각각 하나씩 적힌 공 $3$개가 있다. 이 상자에서 임의로 공 한 개를 꺼내 수를 확인하고 다시 넣는 시행을 독립적으로 세 번 반복한다. 확인한 세 수의 중앙값을 $X$라 할 때, $X$의 기댓값은? [4.7점]",
    "choices": [
      "$\\dfrac{25}9$",
      "$\\dfrac{26}9$",
      "$3$",
      "$\\dfrac{28}9$",
      "$\\dfrac{29}9$"
    ],
    "answer": "①",
    "solution": "세 번 확인한 수를 순서대로 적으면 전체 경우의 수는 $3^3=27$이다.\n중앙값이 $1$이려면 가장 작은 수인 $1$이 두 번 이상 나와야 한다.\n$1$이 두 번이면 남은 한 자리에 $2$ 또는 $6$이 오므로 $\\,{}_3\\mathrm C_2\\times2=6$가지이다.\n세 번 모두 $1$인 경우까지 합하면 $P(X=1)=\\dfrac7{27}$이다.\n가장 큰 수 $6$도 두 번 이상 나와야 중앙값이 $6$이 된다.\n따라서 $P(X=6)=\\dfrac7{27}$이다.\n나머지 경우의 중앙값은 모두 $2$이다.\n$P(X=2)=1-\\dfrac7{27}-\\dfrac7{27}=\\dfrac{13}{27}$\n$E(X)=1\\cdot\\dfrac7{27}+2\\cdot\\dfrac{13}{27}+6\\cdot\\dfrac7{27}$\n$=\\dfrac{7+26+42}{27}=\\dfrac{25}9$이다.\n따라서 정답은 ①이다.",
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
    "content": "그림은 $0\\le X\\le3$인 연속확률변수 $X$의 확률밀도함수 $y=f(x)$의 그래프이다.\n\n$0\\le Y\\le3$인 연속확률변수 $Y$의 확률밀도함수 $g(x)$가 $0\\le x\\le3$인 모든 실수 $x$에 대하여\n$2f(x)+g(x)=bx+4a$\n를 만족시킨다. $\\mathrm P((2Y-9a)(4Y-135b)\\ge0)=\\dfrac qp$일 때, $2p+q$의 값은? (단, $a$, $b$는 양의 상수이고 $p$, $q$는 서로소인 자연수이다.) [4.9점]",
    "choices": [
      "$35$",
      "$37$",
      "$39$",
      "$41$",
      "$43$"
    ],
    "answer": "⑤",
    "solution": "왼쪽 사다리꼴의 넓이는 $\\dfrac{2a+a}{2}\\times1=\\dfrac{3a}{2}$이다.\n오른쪽 사다리꼴의 넓이는 $\\dfrac{a+2a}{2}\\times2=3a$이다.\n확률밀도함수의 그래프 아래 넓이는 $1$이다.\n$\\dfrac{3a}{2}+3a=1$\n$a=\\dfrac29$\n$2f$의 그래프 아래 넓이는 $2$이고 $g$의 그래프 아래 넓이는 $1$이다.\n직선 $y=bx+4a$ 아래 넓이는 $3$이다.\n$\\dfrac{4a+(3b+4a)}2\\times3=3$\n$\\dfrac92 b=3-\\dfrac83=\\dfrac13$\n$b=\\dfrac2{27}$\n$g(x)=bx+4a-2f(x)$에서\n$g(0)=0$\n$g(1)=b+2a=\\dfrac{14}{27}$\n$g(3)=3b=\\dfrac29$\n이 세 점을 선분으로 이으면 $g$의 그래프가 된다.\n두 근은 $\\dfrac{9a}{2}=1$, $\\dfrac{135b}{4}=\\dfrac52$이다.\n곱이 $0$ 이상이므로 두 근 사이의 넓이를 전체에서 뺀다.\n$x$가 $1$에서 $3$으로 증가할 때 높이는 $\\dfrac8{27}$만큼 줄어든다.\n$g\\left(\\dfrac52\\right)=\\dfrac{14}{27}-\\dfrac34\\times\\dfrac8{27}=\\dfrac8{27}$\n가운데 넓이는 $\\dfrac32\\times\\dfrac{14+8}{2\\times27}=\\dfrac{11}{18}$이다.\n구하는 확률은 $1-\\dfrac{11}{18}=\\dfrac7{18}$이다.\n따라서 $2p+q=2\\times18+7=43$이므로 정답은 ⑤이다.",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사3/q18-solution.svg",
    "solutionImageAlt": "확률밀도함수 g의 그래프 아래에서 사건에 해당하는 넓이를 색칠했다. 두 근 사이를 제외한 양쪽 부분",
    "solutionImageCaption": "두 근 사이를 제외한 양쪽 부분",
    "solutionImageSize": "full"
  },
  {
    "id": 19,
    "content": "정규분포를 따르는 두 확률변수 $X,Y$의 확률밀도함수를 각각 $f(x),g(x)$라 하자. 두 상수 $a,b$에 대하여 다음이 성립한다.\n<div class=\"question-note-box\">(가) 임의의 실수 $s,t$에 대하여 $f(s)+2g(t)\\le f(a)+2g(b)$이다.\n(나) $f(6)=f(14)$이고 $g(4)=g(a-2)$이다.</div>\n$P(X\\le b)=0.1587$이고 $V(X)=4V(Y)$일 때, 다음 표준정규분포표를 이용하여 $P(|Y-b|\\ge a-b)$를 구한 것은? [4.8점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.0456$",
      "$0.1336$",
      "$0.3174$",
      "$0.4772$",
      "$0.9544$"
    ],
    "answer": "①",
    "solution": "(가)에서 $t=b$를 넣으면 $f(s)\\le f(a)$이다.\n$s=a$를 넣으면 $g(t)\\le g(b)$이다.\n정규분포의 밀도함수는 평균에서 최대이므로 두 평균은 각각 $a,b$이다.\n$f(6)=f(14)$에서 두 점의 가운데가 평균이다.\n$a=\\dfrac{6+14}{2}=10$이다.\n$g(4)=g(8)$이므로 $b=\\dfrac{4+8}{2}=6$이다.\n$X,Y$의 표준편차를 각각 $\\sigma_X,\\sigma_Y$라 하자.\n표에서 $P(Z\\le-1)=0.5-0.3413=0.1587$이다.\n$P(X\\le6)=P\\left(Z\\le\\dfrac{6-10}{\\sigma_X}\\right)$이므로\n$\\dfrac{-4}{\\sigma_X}=-1$에서 $\\sigma_X=4$이다.\n$\\sigma_Y=\\dfrac{\\sigma_X}{2}=2$이다.\n$P(|Y-6|\\ge4)=P(|Z|\\ge2)$이다.\n평균에서 양쪽으로 두 표준편차 이상 떨어진 영역을 더한다.\n$2(0.5-0.4772)=0.0456$이므로 ①이다.",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사3/q19-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -2 이하인 구간과 2 이상인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -2 이하인 구간과 2 이상인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 20,
    "content": "한 지역에서 대중교통으로 통학하는 학생의 비율은 $0.6$이다. 이 지역 학생 $n$명을 임의추출하여 구한 대중교통 통학 학생의 표본비율을 $\\hat p$이라 하자. 정규분포로 근사하여 계산한 $P(\\hat p\\ge0.64)$가 $0.0228$ 이하가 되도록 하는 자연수 $n$의 최솟값은? (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(0\\le Z\\le2)=0.4772$로 계산한다.) [4.5점]",
    "choices": [
      "$75$",
      "$150$",
      "$300$",
      "$450$",
      "$600$"
    ],
    "answer": "⑤",
    "solution": "표본비율의 평균은 $0.6$이다.\n표준편차는 $\\sqrt{\\dfrac{0.6\\times0.4}{n}}=\\sqrt{\\dfrac{0.24}{n}}$이다.\n정규분포로 근사하여 표준화하면\n$P(\\hat p\\ge0.64)\\approx P\\left(Z\\ge\\dfrac{0.04}{\\sqrt{0.24/n}}\\right)$이다.\n$P(Z\\ge2)=0.5-0.4772=0.0228$이다.\n기준값이 커질수록 오른쪽 넓이는 작아진다.\n따라서 $\\dfrac{0.04}{\\sqrt{0.24/n}}\\ge2$이어야 한다.\n양변이 양수이므로 제곱하면 $\\dfrac{0.0016n}{0.24}\\ge4$이다.\n$n\\ge\\dfrac{4\\times0.24}{0.0016}=600$이다.\n최솟값은 $600$이므로 ⑤이다.",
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
      "COND_UPPER_BOUND",
      "COND_NATURAL_NUMBER"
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사3/q20-solution.svg",
    "solutionImageAlt": "표준정규분포에서 2 이상인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 2 이상인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 21,
    "content": "서답형 1. (서술형) 은주와 태호가 앞면과 뒷면이 나올 확률이 같은 동전 한 개를 $5$번 던져 게임을 한다. 각 시행은 서로 독립이다. 앞면이 나오면 은주만 $2$점을 얻고, 뒷면이 나오면 태호만 $1$점을 얻는다. 은주는 $0$점, 태호는 $1$점에서 시작한다. 최종 점수가 더 높은 사람이 승리하고 점수가 같으면 무승부일 때, 은주가 승리할 확률은 태호가 승리할 확률의 몇 배인지 구하는 과정을 서술하시오. [부분 점수 있음, 5점]",
    "choices": [],
    "answer": "$\\dfrac{8}{3}$배",
    "solution": "앞면이 나온 횟수를 $X$라 하자.\n$X$는 이항분포 $B\\left(5,\\dfrac{1}{2}\\right)$을 따른다.\n은주의 점수는 $2X$점이다.\n태호의 점수는 $1+(5-X)=6-X$점이다.\n은주가 이기려면 $2X\\gt 6-X$이므로 $X\\ge3$이다.\n$X=2$이면 무승부이고 $X\\le1$이면 태호가 이긴다.\n각 순서로 나올 확률은 $\\left(\\dfrac{1}{2}\\right)^5=\\dfrac{1}{32}$이다.\n은주가 이길 확률은\n$P(X\\ge3)=\\dfrac{{}_5C_3+{}_5C_4+{}_5C_5}{32}$\n$=\\dfrac{10+5+1}{32}=\\dfrac{16}{32}$이다.\n태호가 이길 확률은\n$P(X\\le1)=\\dfrac{1+5}{32}=\\dfrac{6}{32}$이다.\n따라서 은주가 이길 확률은 태호가 이길 확률의\n$\\dfrac{16}{32}\\div\\dfrac{6}{32}=\\dfrac{8}{3}$배이다.",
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
    "content": "서답형 2. (서술형) 두 이산확률변수 $X,Y$가 각각 $0,1,2,3$의 값을 취한다. 상수 $a$에 대하여\n$P(Y=k)=aP(X=k)+\\dfrac{1}{6}$ $(k=0,1,2,3)$\n이다. $E(X)=2$일 때 $3a+3E(Y)$의 값을 구하는 과정을 서술하시오. [부분 점수 있음, 4점]",
    "choices": [],
    "answer": "$6$",
    "solution": "$k=0$일 때도 확률의 합에 포함된다.\n네 식을 모두 더하면 $1=a\\times1+4\\times\\dfrac{1}{6}$이다.\n$a=1-\\dfrac{2}{3}=\\dfrac{1}{3}$이다.\n기댓값을 구할 때는 각 식에 $k$를 곱하여 더한다.\n$E(Y)=aE(X)+(0+1+2+3)\\times\\dfrac{1}{6}$\n$=\\dfrac{1}{3}\\times2+1=\\dfrac{5}{3}$이다.\n따라서 $3a+3E(Y)=3\\times\\dfrac{1}{3}+3\\times\\dfrac{5}{3}=6$이다.",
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
    "content": "서답형 3. (서술형) 한 공장에서 만드는 전지의 수명은 평균이 $100$시간, 표준편차가 $8$시간인 정규분포를 따른다. 수명이 $100$시간 이상 $104$시간 이하인 전지를 A등급이라 한다. 서로 독립적으로 생산한 전지 $10000$개 중 A등급 전지의 수를 $X$라 하자. 다음 표준정규분포표와 정규근사를 이용하여 계산한 $P(k\\le X\\le2080)$이 $0.82$일 때, 자연수 $k$의 값을 구하는 과정을 서술하시오. [부분 점수 있음, 5점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.20$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [],
    "answer": "$1960$",
    "solution": "전지 한 개의 수명을 $W$라 하자.\n한 개가 A등급일 확률은\n$P(100\\le W\\le104)=P\\left(0\\le Z\\le\\dfrac{104-100}{8}\\right)$\n$=P(0\\le Z\\le0.5)$이므로 표에서 $0.20$을 쓴다.\n$X$의 분포를 $B(10000,0.2)$로 본다.\n평균은 $10000\\times0.2=2000$이다.\n표준편차는 $\\sqrt{2000\\times0.8}=\\sqrt{1600}=40$이다.\n정규분포로 근사하면\n$P(k\\le X\\le2080)\\approx P\\left(\\dfrac{k-2000}{40}\\le Z\\le2\\right)$이다.\n전체 넓이 $0.82$가 $0.5$보다 크므로 구간은 평균을 포함한다.\n평균 오른쪽의 넓이는 $0.48$이다.\n평균 왼쪽의 넓이는 $0.82-0.48=0.34$이다.\n표에서 $P(0\\le Z\\le1)=0.34$이므로\n$\\dfrac{k-2000}{40}=-1$이다.\n따라서 $k=2000-40=1960$이다.",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사3/q23-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -1 이상 0 이하인 구간과 0 이상 2 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -1 이상 0 이하인 구간과 0 이상 2 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 24,
    "content": "서답형 4. (서술형) $2\\lt n\\lt 10$인 자연수 $n$에 대하여 확률변수 $X$의 확률분포가 다음 표와 같다. 단, $a,b$는 양수이다.\n| $X$ | $2$ | $n$ | $10$ | 합계 |\n| $P(X=x)$ | $\\dfrac{1}{4}$ | $a$ | $b$ | $1$ |\n이 모집단에서 크기가 $2$인 표본을 임의추출하여 구한 표본평균을 $\\overline X$라 하자. $P(\\overline X=6)=P(\\overline X=2)+\\dfrac b2$일 때, $\\overline X$의 분산을 구하는 과정을 서술하시오. [부분 점수 있음, 6점]",
    "choices": [],
    "answer": "$\\dfrac{11}{2}$",
    "solution": "표에서 $a+b=\\dfrac{3}{4}$이다.\n평균이 $2$인 경우는 $(2,2)$뿐이다.\n$P(\\overline X=2)=\\left(\\dfrac{1}{4}\\right)^2=\\dfrac{1}{16}$이다.\n평균이 $6$이 되려면 합이 $12$여야 한다.\n$(2,10),(10,2)$의 확률의 합은 $2\\times\\dfrac{1}{4} b=\\dfrac b2$이다.\n조건에 따르면 이 외에 확률이 $\\dfrac{1}{16}$인 경우가 더 필요하다.\n$2\\lt n\\lt 10$이므로 $2+n\\lt 12$, $10+n\\gt 12$이다.\n남는 경우는 $(n,n)$이므로 $2n=12$에서 $n=6$이다.\n따라서 $a^2=\\dfrac{1}{16}$이고 $a\\gt 0$이므로 $a=\\dfrac{1}{4}$이다.\n$b=\\dfrac{3}{4}-\\dfrac{1}{4}=\\dfrac{1}{2}$이다.\n$E(X)=\\dfrac{2}{4}+\\dfrac{6}{4}+\\dfrac{10}{2}=7$이다.\n$E(X^2)=\\dfrac{4}{4}+\\dfrac{36}{4}+\\dfrac{100}{2}=60$이다.\n$V(X)=60-7^2=11$이다.\n따라서 $V(\\overline X)=\\dfrac{11}{2}$이다.",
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
