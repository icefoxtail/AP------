window.examTitle = "26_순천고_2학기_기말_고2_확률과통계_유사2";

window.questionBank = [
  {
    "id": 1,
    "content": "흰색 주사위와 검은색 주사위를 동시에 한 번 던진다. 흰색 주사위의 눈이 $1$인 사건을 $A$, 두 눈이 같은 사건을 $B$, 두 눈의 합이 $7$인 사건을 $C$, 검은색 주사위의 눈이 $4$ 이상인 사건을 $D$라 하자. 다음 보기에서 서로 독립인 두 사건의 쌍만을 있는 대로 고른 것은? [3.6점]\n<div class=\"question-note-box\">〈 보 기 〉\nㄱ. $A$와 $B$　　ㄴ. $B$와 $C$\nㄷ. $A$와 $D$　　ㄹ. $C$와 $D$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "흰색, 검은색 주사위의 눈을 순서쌍으로 쓰면 모두 $6^2=36$가지이다.\n흰색 눈이 $1$인 경우는 $(1,1)$부터 $(1,6)$까지 $6$가지이다.\n두 눈이 같은 경우도, 합이 $7$인 경우도 각각 $6$가지이다.\n$P(A)=P(B)=P(C)=\\dfrac{6}{36}=\\dfrac{1}{6}$\n검은색 눈이 $4,5,6$ 중 하나이면 되므로 $P(D)=\\dfrac{3}{6}=\\dfrac{1}{2}$이다.\n\nㄱ. $A\\cap B$는 $(1,1)$ 한 가지이다.\n$\\dfrac{1}{36}=\\dfrac{1}{6}\\times\\dfrac{1}{6}$이므로 독립이다.\n\nㄴ. 두 눈이 같으면 합이 짝수이므로 $7$이 될 수 없다.\n$0\\ne\\dfrac{1}{6}\\times\\dfrac{1}{6}$이므로 독립이 아니다.\n\nㄷ. $A\\cap D$는 $(1,4),(1,5),(1,6)$이다.\n$\\dfrac{3}{36}=\\dfrac{1}{6}\\times\\dfrac{1}{2}$이므로 독립이다.\n\nㄹ. $C\\cap D$는 $(3,4),(2,5),(1,6)$이다.\n$\\dfrac{3}{36}=\\dfrac{1}{6}\\times\\dfrac{1}{2}$이므로 독립이다.\n\n따라서 서로 독립인 것은 ㄱ, ㄷ, ㄹ이다.\n따라서 정답은 ④이다.",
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
    "content": "확률변수 $X$는 $1$부터 $5$까지의 자연수 중 하나의 값을 갖는다. $P(X=x)=\\dfrac{2x-1}{25}$일 때, $P(2\\lt X\\lt 4)$의 값은? [3.2점]",
    "choices": [
      "$\\dfrac{1}{25}$",
      "$\\dfrac{3}{25}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{7}{25}$",
      "$\\dfrac{9}{25}$"
    ],
    "answer": "③",
    "solution": "$X$가 가질 수 있는 값은 $1,2,3,4,5$이다.\n이 중 $2$보다 크고 $4$보다 작은 값은 $3$뿐이다.\n$P(2\\lt X\\lt 4)=P(X=3)$\n$=\\dfrac{2\\times3-1}{25}$\n$=\\dfrac{5}{25}=\\dfrac{1}{5}$\n따라서 정답은 ③이다.",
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
    "content": "확률변수 $X$가 이항분포 $B(40,p)$를 따른다. $E(X)=6$일 때, 한 번의 시행에서 성공할 확률 $p$의 값은? [3.2점]",
    "choices": [
      "$\\dfrac{1}{40}$",
      "$\\dfrac{1}{20}$",
      "$\\dfrac{3}{40}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{20}$"
    ],
    "answer": "⑤",
    "solution": "이항분포 $B(n,p)$의 평균은 $np$이다.\n$n=40$이므로 $E(X)=40p$이다.\n평균이 $6$이므로 $40p=6$이다.\n양변을 $40$으로 나누면\n$p=\\dfrac{6}{40}=\\dfrac{3}{20}$이다.\n따라서 정답은 ⑤이다.",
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
    "content": "어느 제과점에서 만드는 빵 한 개의 무게는 평균이 $80\\,\\mathrm{g}$, 표준편차가 $10\\,\\mathrm{g}$인 정규분포를 따른다. 임의로 고른 빵 한 개의 무게가 $70\\,\\mathrm{g}$ 이하이거나 $85\\,\\mathrm{g}$ 이상일 확률을 다음 표준정규분포표를 이용하여 구한 것은? [3.5점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.1498$",
      "$0.1587$",
      "$0.3085$",
      "$0.3413$",
      "$0.4672$"
    ],
    "answer": "⑤",
    "solution": "빵 한 개의 무게를 $X\\,\\mathrm{g}$이라 하자.\n표준화하면 $Z=\\dfrac{X-80}{10}$이다.\n$X=70$이면 $Z=\\dfrac{70-80}{10}=-1$이다.\n$X=85$이면 $Z=\\dfrac{85-80}{10}=0.5$이다.\n표준정규분포에서 $0$의 양쪽 확률은 각각 $0.5$이다.\n대칭성을 이용해 왼쪽 끝부분의 확률을 구한다.\n$P(Z\\le-1)=0.5-P(0\\le Z\\le1)$\n$=0.5-0.3413=0.1587$\n오른쪽 끝부분의 확률은\n$P(Z\\ge0.5)=0.5-P(0\\le Z\\le0.5)$\n$=0.5-0.1915=0.3085$\n두 구간은 겹치지 않으므로 확률을 더한다.\n$0.1587+0.3085=0.4672$\n따라서 정답은 ⑤이다.",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사2/q04-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -1 이하인 구간과 0.5 이상인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -1 이하인 구간과 0.5 이상인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 5,
    "content": "어떤 모집단에서 크기가 $6$인 표본을 임의추출하였을 때 표본평균의 분산이 $4$이다. 이 모집단의 분산은? [3.4점]",
    "choices": [
      "$4$",
      "$6$",
      "$12$",
      "$24$",
      "$36$"
    ],
    "answer": "④",
    "solution": "구하려는 모분산을 $\\sigma^2$이라 하자.\n표본평균의 분산은 모분산을 표본의 크기로 나눈 값이다.\n$V(\\overline{X})=\\dfrac{\\sigma^2}{6}$\n따라서 $\\dfrac{\\sigma^2}{6}=4$이다.\n양변에 $6$을 곱하면 $\\sigma^2=4\\times6=24$이다.\n따라서 정답은 ④이다.",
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
    "content": "어느 도시의 주민 중 대중교통으로 출근하는 주민의 비율을 $p$라 하자. 이 도시의 주민 $200$명을 임의추출하여 구한 표본비율 $\\hat{p}$의 평균이 $0.36$이다. 모비율 $p$의 값은? [3.3점]",
    "choices": [
      "$0.36$",
      "$0.40$",
      "$0.50$",
      "$0.60$",
      "$0.64$"
    ],
    "answer": "①",
    "solution": "임의추출한 표본의 크기는 $200$이다.\n표본비율의 평균은 표본의 크기와 관계없이 모비율과 같다.\n$E(\\hat{p})=p$\n주어진 평균은 $E(\\hat{p})=0.36$이다.\n따라서 $p=0.36$이다.\n따라서 정답은 ①이다.",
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
    "content": "서로 독립인 두 사건 $A$, $B$에 대하여 $P(B\\mid A)=P(A)$이고 $P(A\\cup B)=\\dfrac{3}{4}$일 때, $P(A\\cap B)$의 값은? [4.1점]",
    "choices": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{10}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "⑤",
    "solution": "두 사건이 독립이므로 $P(B\\mid A)=P(B)$이다.\n주어진 조건과 비교하면 $P(A)=P(B)$이다.\n두 확률을 모두 $x$라 놓자.\n독립이므로 $P(A\\cap B)=x^2$이다.\n확률의 덧셈정리를 적용하면\n$P(A\\cup B)=x+x-x^2$\n$2x-x^2=\\dfrac{3}{4}$\n양변을 $1$에서 빼면 $1-2x+x^2=\\dfrac{1}{4}$이다.\n$(1-x)^2=\\dfrac{1}{4}$\n$x\\le1$이므로 $1-x=\\dfrac{1}{2}$이다.\n따라서 $x=\\dfrac{1}{2}$이다.\n$P(A\\cap B)=\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$\n따라서 정답은 ⑤이다.",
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
    "content": "확률변수 $X$의 표준편차가 $3$이다. 확률변수 $Y$를 $Y=\\dfrac{X-4}{3}$으로 정할 때 $V(Y)$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$9$",
      "$13$"
    ],
    "answer": "①",
    "solution": "분산은 표준편차의 제곱이다.\n$V(X)=3^2=9$\n$X$에서 $4$를 빼도 분산은 변하지 않는다.\n$V(X-4)=9$\n$3$으로 나누면 편차가 $\\dfrac{1}{3}$배가 된다.\n따라서 분산은 $\\left(\\dfrac{1}{3}\\right)^2$배가 된다.\n$V(Y)=\\dfrac{1}{9}\\times9=1$\n따라서 정답은 ①이다.",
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
    "content": "$2,4,6,8$이 각각 하나씩 적힌 카드 $4$장 중에서 임의로 $2$장을 동시에 뽑는다. 다음 규칙에 따라 받은 점수를 $X$라 하자. $E(X)=0$이 되도록 하는 상수 $a$의 값은? [4.2점]\n<div class=\"question-note-box\">뽑은 두 카드에 적힌 수의 합에서 $a$를 뺀 값을 점수로 한다.</div>",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "두 카드에 적힌 수의 합을 $S$라 하자.\n전체 경우의 수는 $\\,{}_4\\mathrm C_2=6$이다.\n$2$가 포함된 세 쌍의 합은 차례로 $6,8,10$이다.\n$2$가 없는 세 쌍의 합은 $10,12,14$이다.\n각 쌍이 뽑힐 확률은 $\\dfrac16$로 같다.\n$E(S)=\\dfrac{6+8+10+10+12+14}{6}=10$\n$X=S-a$이므로 $E(X)=10-a$이다.\n$10-a=0$에서 $a=10$이다.\n따라서 정답은 ⑤이다.",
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
    "primaryMethod": "합의 기댓값을 기준으로 점수의 영점 결정",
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
    "content": "어느 전자 부품의 검사 결과가 재검 대상일 확률은 $\\dfrac14$이다. 부품 $144$개의 검사 결과가 서로 독립일 때, 재검 대상인 부품 수의 분산은? [3.9점]",
    "choices": [
      "$9$",
      "$12$",
      "$24$",
      "$27$",
      "$36$"
    ],
    "answer": "④",
    "solution": "재검 대상인 부품 수를 $X$라 하자.\n$X$는 이항분포 $\\mathrm B\\left(144,\\dfrac14\\right)$을 따른다.\n이항분포의 분산은 $np(1-p)$이다.\n$V(X)=144\\cdot\\dfrac14\\left(1-\\dfrac14\\right)$\n$=36\\cdot\\dfrac34=27$이다.\n따라서 정답은 ④이다.",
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
    "content": "평균이 모두 $20$인 두 정규분포의 확률밀도함수를 각각 $f(x)$, $g(x)$라 하자. $f(16)=g(12)$이고 $10\\lt a\\lt 20$일 때 $f(2a)=g(a)$를 만족시키는 실수 $a$의 값은? [4.1점]",
    "choices": [
      "$16$",
      "$15$",
      "$14$",
      "$13$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$f$의 그래프는 직선 $x=20$에 대하여 대칭이다.\n$16$과 대칭인 수는 $2\\times20-16=24$이다.\n따라서 $f(24)=f(16)=g(12)$이다.\n$10\\lt a\\lt 20$이면 $a\\lt 20\\lt 2a$이다.\n$a$가 커질수록 $f(2a)$는 작아지고 $g(a)$는 커진다.\n두 값이 같아지는 $a$는 하나뿐이다.\n$24=2\\times12$이므로 $a=12$이다.\n따라서 정답은 ⑤이다.",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사2/q11-solution.svg",
    "solutionImageAlt": "각 줄의 가운데 점이 평균이다. 각 평균에서 같은 거리만큼 떨어진 두 점의 함수값은 같다.",
    "solutionImageCaption": "각 평균에서 같은 거리만큼 떨어진 두 점의 함수값은 같다.",
    "solutionImageSize": "full"
  },
  {
    "id": 12,
    "content": "각 시행에서 앞면이 나올 확률이 $\\dfrac12$인 동전을 독립적으로 $400$번 던진다. 앞면이 나온 횟수와 $200$의 차의 절댓값이 $20$ 이상일 확률을 이항분포의 정규분포 근사와 아래 표준정규분포표를 이용하여 구한 것은? [4.0점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.9544$",
      "$0.3174$",
      "$0.1336$",
      "$0.0456$",
      "$0.0228$"
    ],
    "answer": "④",
    "solution": "앞면이 나온 횟수 $X$는 이항분포 $\\mathrm B\\left(400,\\dfrac12\\right)$을 따른다.\n$E(X)=400\\cdot\\dfrac12=200$\n$V(X)=400\\cdot\\dfrac12\\cdot\\dfrac12=100$\n$\\sigma(X)=10$\n$|X-200|\\ge20$의 양변을 $10$으로 나눈다.\n$\\left|\\dfrac{X-200}{10}\\right|\\ge2$\n정규분포로 근사하면 양쪽 꼬리의 확률을 구하면 된다.\n$P(|X-200|\\ge20)\\fallingdotseq2P(Z\\ge2)$\n$=2(0.5-0.4772)=0.0456$이다.\n따라서 정답은 ④이다.",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사2/q12-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -2 이하인 구간과 2 이상인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -2 이하인 구간과 2 이상인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 13,
    "content": "한 공장에서 생산한 과자 한 봉지의 무게는 평균이 $200\\,\\mathrm g$, 표준편차가 $10\\,\\mathrm g$인 정규분포를 따른다. 임의추출한 $25$봉지의 무게의 합이 기준량 $5000\\,\\mathrm g$보다 $75\\,\\mathrm g$ 이상 부족할 확률을 다음 표준정규분포표를 이용하여 구한 것은? [4.0점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.0668$",
      "$0.1587$",
      "$0.3085$",
      "$0.4332$",
      "$0.9332$"
    ],
    "answer": "①",
    "solution": "한 봉지당 평균 무게를 $\\overline X$라 하자.\n무게의 합이 $75$ 이상 부족할 조건은\n$25\\overline X\\le5000-75=4925$이다.\n$\\overline X\\le\\dfrac{4925}{25}=197$\n표본평균 $\\overline X$도 정규분포를 따른다.\n$E(\\overline X)=200$\n$\\sigma(\\overline X)=\\dfrac{10}{\\sqrt{25}}=2$\n$P(\\overline X\\le197)=P\\left(Z\\le\\dfrac{197-200}{2}\\right)$\n$=P(Z\\le-1.5)$\n$=0.5-P(0\\le Z\\le1.5)$\n$=0.5-0.4332=0.0668$이다.\n따라서 정답은 ①이다.",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사2/q13-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -1.5 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -1.5 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 14,
    "content": "표준편차가 $5$인 정규모집단에서 크기가 $100$인 표본을 임의추출하였다. 이 표본으로 구한 모평균에 대한 신뢰도 $95\\%$의 신뢰구간의 길이는? (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(|Z|\\le1.96)=0.95$로 계산한다.) [4.1점]",
    "choices": [
      "$1.96$",
      "$1.50$",
      "$1.00$",
      "$0.98$",
      "$0.50$"
    ],
    "answer": "①",
    "solution": "표본평균의 표준편차는 $\\dfrac5{\\sqrt{100}}=0.5$이다.\n신뢰구간의 중심에서 한쪽 끝까지 거리는\n$1.96\\times0.5=0.98$이다.\n양쪽 끝 사이의 거리는 이 값의 두 배이다.\n따라서 신뢰구간의 길이는 $2\\times0.98=1.96$이다.\n따라서 정답은 ①이다.",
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
    "content": "표본의 크기가 각각 $200$인 두 표본에서 얻은 표본비율이 $0.3$, $a$이다. 두 표본으로 모비율에 대한 신뢰도 $99\\%$의 신뢰구간을 각각 구하였더니 길이가 같았다. $a\\gt 0.5$일 때 $a$의 값은? [4.2점]",
    "choices": [
      "$0.55$",
      "$0.60$",
      "$0.70$",
      "$0.75$",
      "$0.80$"
    ],
    "answer": "③",
    "solution": "신뢰도와 표본의 크기가 같으므로 길이는 $\\sqrt{\\hat p(1-\\hat p)}$에 비례한다.\n두 길이가 같으므로 제곱근 안의 값이 같다.\n$a(1-a)=0.3(1-0.3)=0.21$\n$a^2-a+0.21=0$\n$(a-0.3)(a-0.7)=0$\n$a\\gt 0.5$이므로 $a=0.7$이다.\n따라서 정답은 ③이다.",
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
    "primaryMethod": "신뢰구간의 길이가 같을 때 두 표본비율의 대칭성 활용",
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
    "content": "좌표가 $-2$인 점 $\\mathrm P$를 수직선 위에 놓는다. 한 개의 주사위를 던질 때마다 다음 규칙에 따라 점 $\\mathrm P$를 움직인다.\n<div class=\"question-note-box\">나온 눈의 수가 어떤 자연수의 제곱이면 오른쪽으로 $3$만큼, 그렇지 않으면 왼쪽으로 $1$만큼 움직인다.</div>\n주사위를 $3$번 던진 후 점 $\\mathrm P$가 원점의 오른쪽에 있을 확률은? [4.5점]",
    "choices": [
      "$\\dfrac1{27}$",
      "$\\dfrac19$",
      "$\\dfrac29$",
      "$\\dfrac7{27}$",
      "$\\dfrac13$"
    ],
    "answer": "④",
    "solution": "$1$부터 $6$까지 중 자연수의 제곱은 $1,4$이다.\n오른쪽으로 움직일 확률은 $\\dfrac26=\\dfrac13$이다.\n오른쪽으로 움직인 횟수 $X$는 이항분포 $\\mathrm B\\left(3,\\dfrac13\\right)$을 따른다.\n왼쪽으로 움직인 횟수는 $3-X$이다.\n마지막 좌표는 $-2+3X-(3-X)=4X-5$이다.\n$4X-5\\gt 0$이면 $X\\gt \\dfrac54$이다.\n따라서 $X=2$ 또는 $X=3$이다.\n$P(X=2)={}_3\\mathrm C_2\\left(\\dfrac13\\right)^2\\cdot\\dfrac23=\\dfrac6{27}$\n$P(X=3)=\\left(\\dfrac13\\right)^3=\\dfrac1{27}$\n구하는 확률은 $\\dfrac6{27}+\\dfrac1{27}=\\dfrac7{27}$이다.\n따라서 정답은 ④이다.",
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
    "content": "서로 다른 두 주사위를 동시에 던져 나온 눈의 수를 각각 $A$, $B$라 하자. 세 수 $A$, $B$, $\\dfrac72$의 중앙값이 $X$일 때 $E(X)$의 값은? (단, 각 주사위의 $1$부터 $6$까지의 눈이 나올 가능성은 모두 같다.) [4.7점]",
    "choices": [
      "$3$",
      "$\\dfrac72$",
      "$4$",
      "$\\dfrac92$",
      "$5$"
    ],
    "answer": "②",
    "solution": "각 눈 $A$, $B$를 각각 $7-A$, $7-B$로 바꾸어 보자.\n$1$과 $6$, $2$와 $5$, $3$과 $4$는 서로 바뀐다.\n나머지 수 $\\dfrac72$는 $7-\\dfrac72=\\dfrac72$이므로 변하지 않는다.\n세 수의 대소 순서가 반대로 되므로 중앙값 $X$는 $7-X$로 바뀐다.\n바꾸기 전후의 두 결과는 각각 나올 확률이 같다.\n따라서 $E(X)=E(7-X)=7-E(X)$이다.\n$2E(X)=7$에서 $E(X)=\\dfrac72$이다.\n따라서 정답은 ②이다.",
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
    "content": "연속확률변수 $X$, $Y$는 각각 $0$ 이상 $3$ 이하의 값을 갖고 확률밀도함수는 각각 $f(x)$, $g(x)$이다. 그림은 $y=f(x)$의 그래프이다.\n\n$0\\le x\\le3$에서 $f(x)+g(x)=2a+bx$이다. $Y\\le 9a$인 사건이 일어났을 때, $8Y\\ge27b$일 조건부확률을 $\\dfrac qp$라 하자. $p+q$의 값은? (단, $a$, $b$는 양의 상수이고 $p$, $q$는 서로소인 자연수이다.) [4.9점]",
    "choices": [
      "$113$",
      "$115$",
      "$117$",
      "$119$",
      "$121$"
    ],
    "answer": "④",
    "solution": "왼쪽 사다리꼴의 넓이는 $\\dfrac{2a+a}{2}\\times1=\\dfrac{3a}{2}$이다.\n오른쪽 사다리꼴의 넓이는 $\\dfrac{a+2a}{2}\\times2=3a$이다.\n확률밀도함수의 그래프 아래 넓이는 $1$이다.\n$\\dfrac{3a}{2}+3a=1$\n$a=\\dfrac29$\n$f$와 $g$의 그래프 아래 넓이의 합은 $2$이다.\n따라서 $y=bx+2a$ 아래의 사다리꼴에서\n$\\dfrac{2a+(3b+2a)}2\\times3=2$\n$\\dfrac92 b+\\dfrac43=2$\n$b=\\dfrac4{27}$\n이제 $g(x)=bx+2a-f(x)$를 이용한다.\n$g(0)=2a-2a=0$\n$g(1)=b+2a-a=\\dfrac{10}{27}$\n$g(3)=3b+2a-2a=\\dfrac49$\n각 구간에서 $g$도 일차함수이므로 이 세 점을 선분으로 잇는다.\n$9a=2$, $\\dfrac{27b}{8}=\\dfrac12$\n조건이 되는 구간은 $0\\le Y\\le2$이다.\n$g(2)=\\dfrac{g(1)+g(3)}2=\\dfrac{11}{27}$\n$0$부터 $1$까지의 삼각형 넓이는 $\\dfrac12\\times1\\times\\dfrac{10}{27}=\\dfrac5{27}$이다.\n$1$부터 $2$까지의 사다리꼴 넓이는 $\\dfrac{10+11}{2\\times27}=\\dfrac7{18}$이다.\n$\\mathrm P(Y\\le2)=\\dfrac5{27}+\\dfrac7{18}=\\dfrac{31}{54}$\n$g\\left(\\dfrac12\\right)=\\dfrac5{27}$\n$\\mathrm P\\left(Y\\lt\\dfrac12\\right)=\\dfrac12\\times\\dfrac12\\times\\dfrac5{27}=\\dfrac5{108}$\n교집합의 확률은 $\\dfrac{31}{54}-\\dfrac5{108}=\\dfrac{57}{108}$이다.\n조건이 되는 사건의 확률로 나누면\n$\\dfrac{57}{108}\\div\\dfrac{31}{54}=\\dfrac{57}{62}$\n따라서 $p+q=62+57=119$이므로 정답은 ④이다.",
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
      "CC_PROBABILITY_DENSITY_CONDITIONS",
      "CC_CONDITIONAL_PROBABILITY"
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사2/q18-solution.svg",
    "solutionImageAlt": "확률밀도함수 g의 그래프 아래에서 사건에 해당하는 넓이를 색칠했다. 두 색을 합친 부분이 조건이고, 주황색 부분이 교집합이다.",
    "solutionImageCaption": "두 색을 합친 부분이 조건이고, 주황색 부분이 교집합이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 19,
    "content": "정규분포를 따르는 두 확률변수 $X,Y$의 확률밀도함수를 각각 $f(x),g(x)$라 하자. 두 상수 $a,b$에 대하여 다음이 성립한다.\n<div class=\"question-note-box\">(가) 모든 실수 $x$에 대하여 $f(x)\\le f(a)$, $g(x)\\le g(b)$이다.\n(나) $f(2)=f(6)$이고 $g(a)=g(12)$이다.</div>\n$P(X\\ge b)=0.0228$이고 $V(Y)=4V(X)$일 때, 다음 표준정규분포표를 이용하여 $P\\left(Y\\le\\dfrac{a+b}{2}\\right)$를 구한 것은? [4.8점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.0228$",
      "$0.1587$",
      "$0.3085$",
      "$0.6915$",
      "$0.8413$"
    ],
    "answer": "③",
    "solution": "(가)에서 각 밀도함수가 최대인 곳은 $a,b$이다.\n그러므로 $E(X)=a$, $E(Y)=b$이다.\n정규분포의 대칭성에 따라 높이가 같은 두 점의 가운데를 찾는다.\n$f(2)=f(6)$에서 $a=\\dfrac{2+6}{2}=4$이다.\n$g(4)=g(12)$에서 $b=\\dfrac{4+12}{2}=8$이다.\n$X,Y$의 표준편차를 각각 $\\sigma_X,\\sigma_Y$라 하자.\n표에서 $P(Z\\ge2)=0.5-0.4772=0.0228$이다.\n$P(X\\ge8)=P\\left(Z\\ge\\dfrac{8-4}{\\sigma_X}\\right)$이므로\n$\\dfrac{4}{\\sigma_X}=2$에서 $\\sigma_X=2$이다.\n분산이 $4$배이면 표준편차는 $2$배이므로 $\\sigma_Y=4$이다.\n$\\dfrac{a+b}{2}=6$이므로\n$P(Y\\le6)=P\\left(Z\\le\\dfrac{6-8}{4}\\right)$\n$=P(Z\\le-0.5)$\n$=0.5-0.1915=0.3085$이므로 ③이다.",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사2/q19-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -0.5 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -0.5 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 20,
    "content": "어느 공장에서 생산하는 제품 중 수출용 제품의 비율은 $0.25$이다. 한 상자에 제품을 $3$개씩 담아 $k$상자를 만들기 위해 제품 $3k$개를 임의추출한다. 추출한 제품 중 수출용 제품의 비율을 $\\hat p$이라 하자. 정규분포로 근사하여 계산한 $P(0.20\\le\\hat p\\le0.30)$이 $0.9544$ 이상이 되도록 하는 자연수 $k$의 최솟값은? (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(|Z|\\le2)=0.9544$로 계산한다.) [4.5점]",
    "choices": [
      "$25$",
      "$36$",
      "$49$",
      "$64$",
      "$100$"
    ],
    "answer": "⑤",
    "solution": "표본의 크기는 제품 수와 같은 $3k$이다.\n표본비율의 평균은 $\\dfrac{1}{4}$이다.\n표준편차는 $\\sqrt{\\dfrac{0.25\\times0.75}{3k}}=\\dfrac{1}{4\\sqrt k}$이다.\n구하는 구간의 양 끝은 평균에서 $0.05$만큼 떨어져 있다.\n$P(|\\hat p-0.25|\\le0.05)$\n$\\approx P\\left(|Z|\\le0.05\\times4\\sqrt k\\right)$\n$=P\\left(|Z|\\le\\dfrac{\\sqrt k}{5}\\right)$이다.\n이 값이 $0.9544$ 이상이려면\n$\\dfrac{\\sqrt k}{5}\\ge2$에서 $\\sqrt k\\ge10$이다.\n$k\\ge100$이므로 최솟값은 ⑤이다.",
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
      "COND_LOWER_BOUND",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사2/q20-solution.svg",
    "solutionImageAlt": "표준정규분포에서 -2 이상 2 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 -2 이상 2 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 21,
    "content": "서답형 1. (서술형) 빨간 공 $2$개와 파란 공 $1$개가 들어 있는 주머니에서 공 한 개를 임의로 꺼내 색을 확인하고 다시 넣는 시행을 $5$번 반복한다. 빨간 공이 나오면 다은이가, 파란 공이 나오면 현우가 $1$점을 얻는다. 다은이는 $0$점, 현우는 $m$점에서 시작하며 최종 점수가 더 높은 사람이 승리하고 점수가 같으면 무승부이다. 현우가 승리할 확률이 다은이가 승리할 확률보다 커지도록 하는 자연수 $m$의 최솟값을 구하는 과정을 서술하시오. [부분 점수 있음, 5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "빨간 공이 나온 횟수를 $X$라 하자.\n공을 다시 넣으므로 $X$는 이항분포 $B\\left(5,\\dfrac{2}{3}\\right)$을 따른다.\n다은이의 점수는 $X$점이고 현우의 점수는 $m+5-X$점이다.\n따라서 현우가 이기는 조건은 $2X\\lt m+5$이다.\n먼저 $m=1$이면 $2X\\lt 6$이므로 현우는 $X\\le2$일 때 이긴다.\n$X=3$이면 무승부이고 다은이는 $X\\ge4$일 때 이긴다.\n$P(X=k)={}_5C_k\\dfrac{2^k}{3^5}$이다.\n$P(X\\le2)=\\dfrac{1+5\\times2+10\\times4}{243}=\\dfrac{51}{243}$\n$P(X\\ge4)=\\dfrac{5\\times16+32}{243}=\\dfrac{112}{243}$\n따라서 $m=1$이면 다은이가 이길 확률이 더 크다.\n$m=2$이면 $2X\\lt 7$이므로 현우는 $X\\le3$일 때 이긴다.\n이때 다은이의 승리 확률은 그대로 $\\dfrac{112}{243}$이다.\n무승부가 없으므로 현우의 승리 확률은\n$1-\\dfrac{112}{243}=\\dfrac{131}{243}$이다.\n$131\\gt 112$이므로 구하는 최솟값은 $2$이다.",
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
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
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
    "content": "서답형 2. (서술형) 두 이산확률변수 $X,Y$가 각각 $1,2,3$의 값을 취한다. 상수 $a$에 대하여\n$P(Y=k)=\\dfrac{1}{2} P(X=k)+ka$ $(k=1,2,3)$\n이다. $E(Y)=\\dfrac{13}{6}$일 때 $12a+E(X)$의 값을 구하는 과정을 서술하시오. [부분 점수 있음, 4점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$k=1,2,3$일 때의 확률을 더한다.\n$1=\\dfrac{1}{2}+(1+2+3)a$\n$6a=\\dfrac{1}{2}$에서 $a=\\dfrac{1}{12}$이다.\n기댓값을 구하려면 각 식에 $k$를 곱해서 더한다.\n이때 $ka$에 $k$를 곱한 항은 $k^2a$가 된다.\n$E(Y)=\\dfrac{1}{2} E(X)+(1^2+2^2+3^2)a$\n$\\dfrac{13}{6}=\\dfrac{1}{2} E(X)+\\dfrac{14}{12}$\n$\\dfrac{1}{2} E(X)=\\dfrac{13}{6}-\\dfrac{7}{6}=1$이므로 $E(X)=2$이다.\n따라서 $12a+E(X)=1+2=3$이다.",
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
    "content": "서답형 3. (서술형) 어느 농장에서 수확하는 사과 한 개의 무게는 평균이 $250\\,\\mathrm{g}$, 표준편차가 $30\\,\\mathrm{g}$인 정규분포를 따른다. 무게가 $265\\,\\mathrm{g}$ 이상이면 대과로 분류한다. 각 사과의 무게가 서로 독립일 때, 수확한 사과 $210000$개 중 대과의 개수가 $63105$개 이상 $63315$개 이하일 확률을 다음 표준정규분포표와 정규근사를 이용하여 구하는 과정을 서술하시오. [부분 점수 있음, 5점]\n| $z$ | $P(0\\le Z\\le z)$ |\n| $0.5$ | $0.20$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [],
    "answer": "$0.23$",
    "solution": "사과 한 개의 무게를 $W$라 하자.\n대과로 분류될 확률은\n$P(W\\ge265)=P\\left(Z\\ge\\dfrac{265-250}{30}\\right)$\n$=P(Z\\ge0.5)$이다.\n표에서 $0.5-0.20=0.30$으로 계산한다.\n대과의 개수 $X$의 분포를 $B(210000,0.3)$으로 본다.\n평균은 $210000\\times0.3=63000$이다.\n표준편차는 $\\sqrt{63000\\times0.7}=\\sqrt{44100}=210$이다.\n정규분포로 근사하면\n$P(63105\\le X\\le63315)$\n$\\approx P\\left(\\dfrac{105}{210}\\le Z\\le\\dfrac{315}{210}\\right)$\n$=P(0.5\\le Z\\le1.5)$이다.\n두 끝점이 모두 평균 오른쪽에 있으므로 넓이를 뺀다.\n구하는 확률은 약 $0.43-0.20=0.23$이다.",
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
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_확률과통계_유사2/q23-solution.svg",
    "solutionImageAlt": "표준정규분포에서 0.5 이상 1.5 이하인 구간의 넓이를 색으로 표시했다.",
    "solutionImageCaption": "표준정규분포에서 0.5 이상 1.5 이하인 구간의 넓이",
    "solutionImageSize": "full"
  },
  {
    "id": 24,
    "content": "서답형 4. (서술형) 자연수 $n$이 $n\\lt 6$이고 확률변수 $X$의 확률분포가 다음 표와 같다. 단, $a,b$는 양수이다.\n| $X$ | $n$ | $6$ | $9$ | 합계 |\n| $P(X=x)$ | $a$ | $\\dfrac{1}{4}$ | $b$ | $1$ |\n이 모집단에서 크기가 $2$인 표본을 임의추출하여 구한 표본평균을 $\\overline X$라 하자. $P(\\overline X=6)-P(\\overline X=9)=\\dfrac{1}{16}$일 때, $\\overline X$의 분산을 구하는 과정을 서술하시오. [부분 점수 있음, 6점]",
    "choices": [],
    "answer": "$\\dfrac{99}{32}$",
    "solution": "표에서 $a+b=\\dfrac{3}{4}$이다.\n평균이 $9$이려면 두 값이 모두 $9$여야 하므로 $P(\\overline X=9)=b^2$이다.\n따라서 $P(\\overline X=6)=\\dfrac{1}{16}+b^2$이다.\n$(6,6)$의 확률은 $\\left(\\dfrac{1}{4}\\right)^2=\\dfrac{1}{16}$이다.\n$b\\gt 0$이므로 합이 $12$인 다른 쌍이 있어야 한다.\n$n\\lt 6$이므로 $n+9=12$에서 $n=3$이다.\n$(3,9),(9,3)$의 확률의 합은 $2ab$이다.\n따라서 $2ab=b^2$이다.\n$b\\gt 0$이므로 $b$로 나누면 $2a=b$이다.\n$a+b=\\dfrac{3}{4}$에 넣으면 $3a=\\dfrac{3}{4}$이다.\n$a=\\dfrac{1}{4},\\quad b=\\dfrac{1}{2}$이다.\n$E(X)=\\dfrac{3}{4}+\\dfrac{6}{4}+\\dfrac{9}{2}=\\dfrac{27}{4}$이다.\n$E(X^2)=\\dfrac{9}{4}+\\dfrac{36}{4}+\\dfrac{81}{2}=\\dfrac{207}{4}$이다.\n$V(X)=\\dfrac{207}{4}-\\left(\\dfrac{27}{4}\\right)^2=\\dfrac{99}{16}$이다.\n따라서 $V(\\overline X)=\\dfrac{99}{16}\\div2=\\dfrac{99}{32}$이다.",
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
