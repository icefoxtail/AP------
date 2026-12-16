window.examTitle = "19_동산중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2019 동산중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "19_동산중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/19_동산중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100,
  "ans_seq": [
    1,
    2,
    4,
    4,
    5,
    5,
    1,
    3,
    2,
    3,
    1,
    3,
    2,
    4,
    5,
    2,
    1,
    3,
    4,
    1,
    5
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "위로 볼록 이차함수 일반형의 그래프 성질 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "표준형"
    ],
    "content": "이차함수 $y = -x^2 + 6x - 5$의 그래프에 대한 &lt;보기&gt;의 설명 중 옳은 것만을 있는 대로 고른 것은? (4점)<br><div style=\"border:1px solid #ccc; padding:8px; margin:6px 0;\"><strong>&lt;보기&gt;</strong><br>ㄱ. 위로 볼록한 포물선이다.<br>ㄴ. 이차함수 $y = x^2$의 그래프를 평행이동한 것이다.<br>ㄷ. $x > 3$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.<br>ㄹ. 꼭짓점의 좌표는 $(3, 4)$이다.<br>ㅁ. 제$2$사분면을 지난다.</div>",
    "choices": [
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ, ㅁ",
      "ㄷ, ㄹ, ㅁ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "$y = -x^2 + 6x - 5 = -(x - 3)^2 + 4$이므로 위로 볼록하고 꼭짓점은 $(3, 4)$, 축은 $x = 3$이다.\n$x > 3$일 때 $x$가 증가하면 $y$는 감소한다. $y = x^2$이 아니라 $y = -x^2$을 평행이동한 것이므로 ㄴ은 거짓이다.\n$x$절편이 $(1, 0), (5, 0)$이고 $y$절편이 $(0, -5)$이므로 $x < 0$일 때 항상 $y < 0$이 되어 제$2$사분면을 지나지 않는다. 따라서 ㅁ도 거짓이고 옳은 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 포물선 y=-x²+6x-5로 바꾸고 <보기> 단일정답형으로 전환했다.",
    "primaryMethod": "표준형 $-(x-3)^2+4$로 고쳐 볼록, 꼭짓점, 증감, 지나는 사분면을 판별한다.",
    "decisiveStep": "$x<0$에서 항상 $y<0$이므로 제$2$사분면을 지나지 않음을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 x절편 조건으로 이차함수 일반형 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "표준형"
    ],
    "content": "그림과 같이 꼭짓점의 좌표가 $(3, -8)$이고 $x$축과 점 $(1, 0)$에서 만나는 이차함수의 식은? (4점)",
    "choices": [
      "$y = x^2 - 6x + 1$",
      "$y = 2x^2 - 12x + 10$",
      "$y = 2x^2 + 12x + 10$",
      "$y = -2x^2 + 12x - 10$",
      "$y = 2x^2 - 6x + 4$"
    ],
    "answer": "②",
    "solution": "꼭짓점이 $(3, -8)$이므로 $y = a(x - 3)^2 - 8$로 놓을 수 있다.\n점 $(1, 0)$을 지나므로 $0 = a(1 - 3)^2 - 8 \\implies 4a = 8 \\implies a = 2$이다.\n전개하면 $y = 2(x^2 - 6x + 9) - 8 = 2x^2 - 12x + 10$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 a=2가 나오도록 꼭짓점 (3,-8)과 x절편 (1,0)을 설정했다.",
    "primaryMethod": "표준형 $y=a(x-3)^2-8$에 $(1,0)$을 대입해 $a=2$를 구하고 전개한다.",
    "decisiveStep": "$a=2$를 구해 $y=2x^2-12x+10$을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "철망으로 만든 닭장의 최대 넓이 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 활용",
      "최댓값"
    ],
    "content": "그림과 같이 길이가 $20\\,\\text{m}$인 철망과 벽을 이용하여 벽을 한 변 $CD$로 하는 직사각형 모양의 닭장을 만들려고 한다. 벽에 수직인 두 변의 길이를 각각 $x\\,\\text{m}$라 할 때, 닭장의 넓이의 최댓값은? (4점)",
    "choices": [
      "$25\\,\\text{m}^2$",
      "$40\\,\\text{m}^2$",
      "$48\\,\\text{m}^2$",
      "$50\\,\\text{m}^2$",
      "$100\\,\\text{m}^2$"
    ],
    "answer": "④",
    "solution": "남은 한 변의 길이는 $(20 - 2x)\\,\\text{m}$ ($0 < x < 10$)이므로 닭장의 넓이를 $S\\,\\text{m}^2$라 하면\n$S = x(20 - 2x) = -2x^2 + 20x = -2(x - 5)^2 + 50$\n따라서 $x = 5$일 때 닭장의 넓이의 최댓값은 $50\\,\\text{m}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q03-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이가 최대가 되는 x 대신 최댓값 자체(50 m²)를 구하도록 목표를 전환했다.",
    "primaryMethod": "넓이 식 $x(20-2x)$를 표준형 $-2(x-5)^2+50$으로 고쳐 최댓값을 구한다.",
    "decisiveStep": "$-2(x-5)^2+50$에서 최댓값 $50\\,\\text{m}^2$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q03-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "편차·분산·표준편차의 개념 진위 판별",
    "category": "통계",
    "tags": [
      "편차",
      "분산",
      "표준편차"
    ],
    "content": "다음 설명 중 옳지 않은 것은? (3점)",
    "choices": [
      "$(\\text{편차}) = (\\text{변량}) - (\\text{평균})$이다.",
      "편차의 총합은 항상 $0$이다.",
      "표준편차는 분산의 음이 아닌 제곱근이다.",
      "분산이 클수록 변량은 평균 주위에 많이 모여 있다.",
      "편차의 절댓값이 클수록 변량은 평균에서 멀리 떨어져 있다."
    ],
    "answer": "④",
    "solution": "분산이 클수록 변량들이 평균에서 멀리 흩어져 있고, 분산이 작을수록 평균 주위에 많이 모여 있다.\n따라서 분산이 클수록 평균 주위에 모여 있다는 설명은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 것 고르기에서 옳지 않은 것 고르기로 질문 방향을 전환했다.",
    "primaryMethod": "편차의 정의, 편차의 합, 분산과 표준편차의 관계, 산포도의 의미를 대조한다.",
    "decisiveStep": "분산이 클수록 자료가 흩어져 있음을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-083",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "세 계급 도수 비에서 표준편차가 가장 작은 분포 고르기",
    "category": "통계",
    "tags": [
      "산포도",
      "표준편차"
    ],
    "content": "같은 간격의 세 계급(작은 계급, 가운데 계급, 큰 계급)으로 이루어진 다음 분포의 도수 비 중에서 표준편차가 가장 작은 것은? (4점) (각 계급의 변량은 계급값으로 계산한다.)",
    "choices": [
      "$4 : 2 : 4$",
      "$3 : 4 : 3$",
      "$2 : 6 : 2$",
      "$5 : 0 : 5$",
      "$1 : 8 : 1$"
    ],
    "answer": "⑤",
    "solution": "표준편차가 가장 작다는 것은 변량이 평균(가운데 계급) 주위에 가장 많이 모여 있음을 뜻한다.\n가운데 계급의 도수 비율이 가장 큰 분포는 $1 : 8 : 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 많이 흩어져 있는 분포 대신 표준편차가 가장 작은(가장 고른) 분포를 고르게 했다.",
    "primaryMethod": "세 계급 중 가운데 계급에 도수가 가장 집중된 비율을 찾는다.",
    "decisiveStep": "$1:8:1$이 가운데에 $80\\%$가 몰려 표준편차가 가장 작음을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-086",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "도수분포표에서 최빈값과 중앙값 구하기",
    "category": "통계",
    "tags": [
      "중앙값",
      "최빈값"
    ],
    "content": "다음은 은서네 반 학생 $16$명의 신발 크기를 조사하여 표로 나타낸 것이다. 다음 설명 중 옳은 것은? (4점)<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center; margin:8px auto;\"><tr><th>크기($\\text{mm}$)</th><td>$230$</td><td>$235$</td><td>$240$</td><td>$245$</td><td>$250$</td><td>$255$</td></tr><tr><th>인원 수(명)</th><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$1$</td><td>$1$</td></tr></table>",
    "choices": [
      "최빈값은 $240\\,\\text{mm}$이다.",
      "중앙값은 $242.5\\,\\text{mm}$이다.",
      "중앙값은 $245\\,\\text{mm}$이다.",
      "위의 표로는 평균을 구할 수 없다.",
      "최빈값은 $245\\,\\text{mm}$이고, 중앙값은 $240\\,\\text{mm}$이다."
    ],
    "answer": "⑤",
    "solution": "도수가 가장 큰 값은 $5$명인 $245\\,\\text{mm}$이므로 최빈값은 $245\\,\\text{mm}$이다.\n전체 $16$명이므로 크기순으로 $8$번째와 $9$번째 값의 평균이 중앙값이다. 누적 도수가 $230$까지 $2$명, $235$까지 $5$명, $240$까지 $9$명이므로 $8$번째와 $9$번째 값은 모두 $240\\,\\text{mm}$이다.\n따라서 중앙값은 $240\\,\\text{mm}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최빈값(245)과 중앙값(240)이 구분되도록 도수를 재설계하고 두 값을 동시에 묻는 보기를 구성했다.",
    "primaryMethod": "최대 도수 계급으로 최빈값을 찾고 누적 도수로 $8, 9$번째 값인 중앙값을 구한다.",
    "decisiveStep": "최빈값 $245\\,\\text{mm}$와 중앙값 $240\\,\\text{mm}$가 모두 맞는 보기를 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "세 반 성적표에서 가장 고른 반과 평균이 가장 낮은 반 고르기",
    "category": "통계",
    "tags": [
      "평균",
      "표준편차"
    ],
    "content": "다음 표는 세 반의 모의고사 성적을 나타낸 것이다. 성적이 가장 고른 반과 평균이 가장 낮은 반을 차례대로 고르면? (3점)<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center; margin:8px auto;\"><tr><th>학급</th><th>$1$반</th><th>$2$반</th><th>$3$반</th></tr><tr><th>평균(점)</th><td>$78$</td><td>$84$</td><td>$81$</td></tr><tr><th>표준편차(점)</th><td>$6.2$</td><td>$8.5$</td><td>$4.1$</td></tr></table>",
    "choices": [
      "$3$반, $1$반",
      "$1$반, $3$반",
      "$2$반, $1$반",
      "$3$반, $2$반",
      "$2$반, $3$반"
    ],
    "answer": "①",
    "solution": "성적이 가장 고른 반은 표준편차가 가장 작은 $3$반($4.1$점)이고, 평균이 가장 낮은 반은 $1$반($78$점)이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 우수한 반 대신 가장 고른 반(3반)과 평균이 가장 낮은 반(1반) 순으로 묻도록 전환했다.",
    "primaryMethod": "표준편차 최솟값과 평균 최솟값에 해당하는 반을 순서대로 찾는다.",
    "decisiveStep": "표준편차 최소 $3$반, 평균 최소 $1$반을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-086",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "미지수가 포함된 다섯 변량의 분산 구하기",
    "category": "통계",
    "tags": [
      "평균",
      "분산"
    ],
    "content": "다섯 개의 변량 $2$, $5$, $8$, $11$, $b$의 평균이 $8$일 때, 이 자료의 분산은? (4점)",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "③",
    "solution": "다섯 변량의 평균이 $8$이므로 $2 + 5 + 8 + 11 + b = 5 \\times 8 = 40$에서 $b = 14$이다.\n평균 $8$에서의 편차는 $-6, -3, 0, 3, 6$이므로 분산은 $\\dfrac{(-6)^2 + (-3)^2 + 0^2 + 3^2 + 6^2}{5} = \\dfrac{36 + 9 + 0 + 9 + 36}{5} = \\dfrac{90}{5} = 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차 3인 등차수열 형태 2,5,8,11,b에서 b=14와 분산 18을 구하게 했다.",
    "primaryMethod": "평균으로 $b=14$를 구한 뒤 편차 제곱의 평균을 계산한다.",
    "decisiveStep": "$\\frac{90}{5} = 18$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "도수가 있는 편차 표에서 미지수 편차와 분산 구하기",
    "category": "통계",
    "tags": [
      "편차",
      "분산"
    ],
    "content": "다음 표는 어떤 자료에 대한 편차와 도수를 나타낸 것이다. 빈칸에 들어갈 숫자를 $a$라 하고, 이 자료의 분산을 $b$라 할 때, $a + b$의 값은? (4점)<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center; margin:8px auto;\"><tr><th>편차</th><td>$-3$</td><td></td><td>$0$</td><td>$2$</td><td>$5$</td></tr><tr><th>도수</th><td>$2$</td><td>$1$</td><td>$3$</td><td>$2$</td><td>$2$</td></tr></table>",
    "choices": [
      "$4$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "편차의 총합은 $0$이므로 $(-3)\\times 2 + a \\times 1 + 0 \\times 3 + 2 \\times 2 + 5 \\times 2 = 0$에서 $-6 + a + 4 + 10 = 0$, 즉 $a = -8$이다.\n전체 도수는 $2 + 1 + 3 + 2 + 2 = 10$이므로 분산 $b = \\dfrac{(-3)^2\\times 2 + (-8)^2\\times 1 + 0^2\\times 3 + 2^2\\times 2 + 5^2\\times 2}{10} = \\dfrac{18 + 64 + 8 + 50}{10} = \\dfrac{140}{10} = 14$이다.\n따라서 $a + b = -8 + 14 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 도수 10과 편차 0 포함 표로 구성해 가중평균 분산이 정수 14로 떨어지게 했다.",
    "primaryMethod": "편차 가중합 $= 0$으로 $a=-8$을 구한 뒤 편차 제곱 가중합을 $10$으로 나누어 $b=14$를 구한다.",
    "decisiveStep": "$a=-8, b=14$에서 $a+b=6$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-084",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "선형 변환된 세 변량의 평균과 분산의 합 구하기",
    "category": "통계",
    "tags": [
      "평균",
      "분산",
      "표준편차"
    ],
    "content": "세 변량 $a$, $b$, $c$의 평균이 $8$, 표준편차가 $3$일 때, 세 변량 $2a - 5$, $2b - 5$, $2c - 5$의 평균 $m$과 분산 $v$의 합 $m + v$는? (4점)",
    "choices": [
      "$17$",
      "$36$",
      "$47$",
      "$52$",
      "$59$"
    ],
    "answer": "③",
    "solution": "변량을 $2x - 5$로 바꾸면 평균은 $m = 2 \\times 8 - 5 = 11$이다.\n표준편차는 $2 \\times 3 = 6$이므로 분산은 $v = 6^2 = 36$이다.\n따라서 $m + v = 11 + 36 = 47$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균과 표준편차의 합 대신 평균과 분산의 합 m+v를 구하게 했다.",
    "primaryMethod": "선형 변환 $2x-5$에 대해 평균 $2(8)-5=11$과 분산 $2^2 \\times 3^2 = 36$을 구해 더한다.",
    "decisiveStep": "$m=11, v=36$에서 $m+v=47$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_THEOREM",
    "conceptClusterKey": "직각삼각형 두 직각변 정사각형 넓이로부터 빗변 정사각형 한 변 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "피타고라스 정리",
      "정사각형 넓이"
    ],
    "content": "그림과 같이 직각삼각형의 각 변을 한 변으로 하는 세 정사각형에서 두 직각변 $AB$, $AC$ 위의 정사각형의 넓이가 각각 $35\\,\\text{cm}^2$, $46\\,\\text{cm}^2$일 때, 빗변 위의 정사각형의 한 변의 길이는? (3점)",
    "choices": [
      "$9\\,\\text{cm}$",
      "$10\\,\\text{cm}$",
      "$11\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$9\\sqrt{2}\\,\\text{cm}$"
    ],
    "answer": "①",
    "solution": "피타고라스 정리에 의해 빗변 위의 정사각형의 넓이는 두 직각변 위의 정사각형의 넓이의 합과 같으므로 $35 + 46 = 81\\,\\text{cm}^2$이다.\n따라서 빗변 위의 정사각형의 한 변의 길이는 $\\sqrt{81} = 9\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변과 한 직각변에서 나머지 직각변을 구하던 문제를 두 직각변(35, 46)에서 빗변 정사각형 한 변(9)을 구하게 바꿨다.",
    "primaryMethod": "두 넓이 $35$와 $46$을 더해 $81$을 구한 뒤 제곱근으로 한 변 길이를 구한다.",
    "decisiveStep": "$\\sqrt{35+46} = 9\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-101",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_THEOREM",
    "conceptClusterKey": "피타고라스 정리로 직각삼각형의 미지 변 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "피타고라스 정리"
    ],
    "content": "그림의 직각삼각형에서 빗변 $AB$의 길이가 $11$, 한 직각변 $AC$의 길이가 $7$일 때, 나머지 한 직각변 $AC$의 길이 $x$의 값은? (3점)",
    "choices": [
      "$4\\sqrt{2}$",
      "$8$",
      "$6\\sqrt{2}$",
      "$9$",
      "$7\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "피타고라스 정리에 의해 $x^2 + 7^2 = 11^2$이므로 $x^2 = 121 - 49 = 72$이다.\n$x > 0$이므로 $x = \\sqrt{72} = 6\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "11, 7 수치를 주어 근호 안 제곱인수를 꺼내 6√2로 간단히 하게 했다.",
    "primaryMethod": "$11^2 - 7^2 = 72$에서 $6\\sqrt{2}$로 근호를 간단히 한다.",
    "decisiveStep": "$\\sqrt{72} = 6\\sqrt{2}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q12-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-101",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_APPLICATION",
    "conceptClusterKey": "대각선으로 접은 직사각형의 겹친 이등변삼각형 넓이 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "도형 접기",
      "피타고라스 정리"
    ],
    "content": "그림과 같이 가로의 길이가 $12\\,\\text{cm}$, 세로의 길이가 $6\\,\\text{cm}$인 직사각형 $\\mathrm{ABCD}$를 대각선 $\\mathrm{BD}$를 접는 선으로 하여 접었을 때, 점 $A$가 옮겨진 점을 $P$라 하자. 접힌 변 $\\mathrm{DP}$와 변 $\\mathrm{BC}$의 교점을 $\\mathrm{E}$라 하자. 이때 $\\triangle\\mathrm{EBD}$의 넓이는? (4점)",
    "choices": [
      "$24\\,\\text{cm}^2$",
      "$\\dfrac{45}{2}\\,\\text{cm}^2$",
      "$18\\,\\text{cm}^2$",
      "$15\\,\\text{cm}^2$",
      "$\\dfrac{27}{2}\\,\\text{cm}^2$"
    ],
    "answer": "②",
    "solution": "접은 각과 엇각의 성질에 의해 $\\angle\\mathrm{EBD} = \\angle\\mathrm{EDB}$이므로 $\\triangle\\mathrm{EBD}$는 $\\overline{\\mathrm{EB}} = \\overline{\\mathrm{ED}}$인 이등변삼각형이다.\n$\\overline{\\mathrm{EB}} = \\overline{\\mathrm{ED}} = x\\,\\text{cm}$라 하면 $\\overline{\\mathrm{EC}} = 12 - x$이다.\n직각삼각형 $\\mathrm{ECD}$에서 $x^2 = 6^2 + (12 - x)^2$이므로 $x^2 = 36 + 144 - 24x + x^2 \\implies 24x = 180 \\implies x = \\dfrac{15}{2}\\,\\text{cm}$이다.\n따라서 $\\triangle\\mathrm{EBD}$의 넓이는 $\\dfrac{1}{2} \\times \\overline{\\mathrm{EB}} \\times \\overline{\\mathrm{CD}} = \\dfrac{1}{2} \\times \\dfrac{15}{2} \\times 6 = \\dfrac{45}{2}\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "EC 길이 구하기에서 한 걸음 더 나아가 겹친 이등변삼각형 △EBD의 넓이를 구하게 했다.",
    "primaryMethod": "이등변삼각형 $\\overline{\\mathrm{EB}}=\\overline{\\mathrm{ED}}=x$로 피타고라스 방정식을 풀어 $x=\\frac{15}{2}$를 구하고 넓이를 계산한다.",
    "decisiveStep": "$x=\\frac{15}{2}$에서 $\\triangle\\mathrm{EBD} = \\frac{1}{2}\\times\\frac{15}{2}\\times 6 = \\frac{45}{2}\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_ISOSCELES_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_PAPER_FOLDING"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q13-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-105",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_APPLICATION",
    "conceptClusterKey": "연속된 직각삼각형 나선에서 중간 빗변 길이 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "피타고라스 정리",
      "연속 직각삼각형"
    ],
    "content": "그림과 같이 $\\angle ABC = \\angle ACD = \\angle ADE = \\angle AEF = 90^\\circ$인 직각삼각형들이 차례로 이어져 있고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = \\overline{\\mathrm{CD}} = \\overline{\\mathrm{DE}} = \\overline{\\mathrm{EF}}$이다. $\\overline{\\mathrm{AF}} = 15\\,\\text{cm}$일 때, $\\overline{\\mathrm{AD}}$의 길이는? (4점)",
    "choices": [
      "$3\\sqrt{5}\\,\\text{cm}$",
      "$9\\,\\text{cm}$",
      "$3\\sqrt{10}\\,\\text{cm}$",
      "$3\\sqrt{15}\\,\\text{cm}$",
      "$6\\sqrt{5}\\,\\text{cm}$"
    ],
    "answer": "④",
    "solution": "같은 길이인 선분의 길이를 $s\\,\\text{cm}$라 하면 연속된 직각삼각형에서 $\\overline{\\mathrm{AC}}^2 = 2s^2$, $\\overline{\\mathrm{AD}}^2 = 3s^2$, $\\overline{\\mathrm{AE}}^2 = 4s^2$, $\\overline{\\mathrm{AF}}^2 = 5s^2$이다.\n$5s^2 = 15^2 = 225$이므로 $s^2 = 45$이다.\n따라서 $\\overline{\\mathrm{AD}} = \\sqrt{3s^2} = \\sqrt{3 \\times 45} = \\sqrt{135} = 3\\sqrt{15}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AC 대신 AD의 길이를 묻고 AF=15를 주어 s²=45에서 3√15를 구하게 했다.",
    "primaryMethod": "$5s^2 = 15^2$에서 $s^2 = 45$를 구하고 $\\overline{\\mathrm{AD}} = \\sqrt{3s^2}$를 계산한다.",
    "decisiveStep": "$s^2=45$에서 $\\overline{\\mathrm{AD}}=3\\sqrt{15}\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-105",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "45°·30° 특수각 삼각형의 넓이 구하기",
    "category": "삼각비",
    "tags": [
      "특수각",
      "삼각형의 넓이"
    ],
    "content": "그림과 같은 $\\triangle\\mathrm{ABC}$에서 점 $D$는 선분 $BC$ 위에 있고 $\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}}$, $\\overline{\\mathrm{AB}} = 4\\sqrt{2}$이고 $\\angle\\mathrm{C} = 30^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "$4+4\\sqrt{3}$",
      "$8+4\\sqrt{3}$",
      "$16$",
      "$8+6\\sqrt{3}$",
      "$8 + 8\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}}$이고 $\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$이므로 $\\triangle\\mathrm{ABD}$는 직각이등변삼각형이다. $\\overline{\\mathrm{AB}} = 4\\sqrt{2}$이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}} = 4$이다.\n직각삼각형 $\\mathrm{ADC}$에서 $\\angle\\mathrm{C} = 30^\\circ$이므로 $\\overline{\\mathrm{CD}} = \\dfrac{4}{\\tan 30^\\circ} = 4\\sqrt{3}$이다.\n따라서 $\\overline{\\mathrm{BC}} = 4 + 4\\sqrt{3}$이므로 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times (4 + 4\\sqrt{3}) \\times 4 = 8 + 8\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "∠C를 60°에서 30°로 바꾸고 AB=4√2로 수치를 변경했다.",
    "primaryMethod": "직각이등변삼각형에서 $\\overline{\\mathrm{AD}}=\\overline{\\mathrm{BD}}=4$를 구하고 $30^\\circ$에서 $\\overline{\\mathrm{CD}}=4\\sqrt{3}$을 구한다.",
    "decisiveStep": "$\\frac{1}{2}(4+4\\sqrt{3})\\times 4 = 8+8\\sqrt{3}$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ACUTE_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-061",
    "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_THEOREM",
    "conceptClusterKey": "피타고라스 도형 내부 정사각형 넓이 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "피타고라스 정리",
      "정사각형 넓이"
    ],
    "content": "그림의 정사각형 $\\mathrm{ABCD}$에서 $4$개의 직각삼각형 $ABE$, $BCH$, $CDG$, $DAF$는 모두 합동이고, $\\overline{\\mathrm{AB}} = 13\\,\\text{cm}$, $\\overline{\\mathrm{AE}} = 12\\,\\text{cm}$일 때, 가운데 정사각형 $\\mathrm{EFGH}$의 넓이는? (4점)",
    "choices": [
      "$36\\,\\text{cm}^2$",
      "$49\\,\\text{cm}^2$",
      "$64\\,\\text{cm}^2$",
      "$81\\,\\text{cm}^2$",
      "$100\\,\\text{cm}^2$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABE}$에서 $\\overline{\\mathrm{BE}} = \\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = 5\\,\\text{cm}$이다.\n네 직각삼각형이 합동이므로 $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{BE}} = 5\\,\\text{cm}$이고, 가운데 정사각형 $\\mathrm{EFGH}$의 한 변의 길이는 $\\overline{\\mathrm{EF}} = 12 - 5 = 7\\,\\text{cm}$이다.\n따라서 $\\square\\mathrm{EFGH}$의 넓이는 $7^2 = 49\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5-12-13 삼각형으로 바꾸고 둘레 대신 내부 정사각형 EFGH의 넓이(49)를 구하게 했다.",
    "primaryMethod": "$5-12-13$ 직각삼각형으로 $\\overline{\\mathrm{BE}}=5$를 구해 한 변 $12-5=7$의 제곱을 계산한다.",
    "decisiveStep": "한 변 $7\\,\\text{cm}$에서 넓이 $49\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_CONGRUENT_RIGHT_TRI"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-101",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_THEOREM",
    "conceptClusterKey": "유클리드 피타고라스 증명 도형에서 합동·넓이 명제 개수 판별",
    "category": "피타고라스 정리",
    "tags": [
      "유클리드 증명",
      "합동과 넓이"
    ],
    "content": "다음 그림은 $\\angle\\mathrm{A} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{BC}} = 10$인 $\\triangle\\mathrm{ABC}$의 각 변 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{CA}}$를 한 변으로 하는 정사각형 $\\mathrm{ABED}$, $\\mathrm{BFGC}$, $\\mathrm{ACHI}$를 그린 것이다. 점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{L}$이라 하고 그 연장선과 $\\overline{\\mathrm{FG}}$의 교점을 $\\mathrm{M}$이라 할 때, &lt;보기&gt; 중 옳은 것의 개수는? (단, 도형 사이의 등호는 넓이가 같음을 뜻한다.) (4점)<br><div style=\"border:1px solid #ccc; padding:8px; margin:6px 0;\"><strong>&lt;보기&gt;</strong><br>ㄱ. $\\triangle\\mathrm{EBC} \\equiv \\triangle\\mathrm{ABF}$<br>ㄴ. $\\triangle\\mathrm{EBC} = \\triangle\\mathrm{EBA}$<br>ㄷ. $\\triangle\\mathrm{ABC} \\equiv \\triangle\\mathrm{AEC}$<br>ㄹ. $\\square\\mathrm{BFML} = 36$<br>ㅁ. $\\square\\mathrm{LMGC} = 64$</div>",
    "choices": [
      "$4$개",
      "$3$개",
      "$2$개",
      "$1$개",
      "$0$개"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AC}} = \\sqrt{10^2 - 6^2} = 8$이다.\nㄱ. $\\overline{\\mathrm{EB}} = \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BF}}$, $\\angle\\mathrm{EBC} = \\angle\\mathrm{ABF} = 90^\\circ + \\angle\\mathrm{ABC}$이므로 $\\mathrm{SAS}$ 합동이다. (참)\nㄴ. $\\overline{\\mathrm{EB}} \\parallel \\overline{\\mathrm{AC}}$이므로 밑변 $\\overline{\\mathrm{EB}}$를 공유하는 두 삼각형의 넓이는 같다. (참)\nㄷ. $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{AEC}$는 넓이만 같을 뿐 합동이 아니다. (거짓)\nㄹ. $\\square\\mathrm{BFML} = \\square\\mathrm{ABED} = 6^2 = 36$이다. (참)\nㅁ. $\\square\\mathrm{LMGC} = \\square\\mathrm{ACHI} = 8^2 = 64$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ, ㅁ의 $4$개이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유클리드 증명에서 SAS 합동, 평행선 등적변형, 정사각형 넓이 36·64를 종합 판별하게 했다.",
    "primaryMethod": "유클리드 증명 논리에 따라 합동 명제와 넓이 등식 명제를 구분하여 검산한다.",
    "decisiveStep": "ㄷ은 합동이 아님을 짚어내어 $4$개가 참임을 고르는 단계",
    "crossConceptKeys": [
      "CC_CONGRUENCE_SAS"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-101",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_APPLICATION",
    "conceptClusterKey": "직육면체 공간대각선 길이로부터 세로 길이 역산",
    "category": "피타고라스 정리",
    "tags": [
      "입체도형",
      "직육면체 대각선"
    ],
    "content": "그림은 밑면 $ABCD$와 밑면의 대각선 $AC$를 나타낸 것이다. 공간 대각선의 길이가 $7\\sqrt{2}\\,\\text{cm}$인 직육면체에서 가로의 길이와 높이가 각각 $3\\,\\text{cm}$와 $5\\,\\text{cm}$일 때, 세로의 길이는? (4점)",
    "choices": [
      "$6\\,\\text{cm}$",
      "$7\\,\\text{cm}$",
      "$8\\,\\text{cm}$",
      "$9\\,\\text{cm}$",
      "$10\\,\\text{cm}$"
    ],
    "answer": "③",
    "solution": "세로의 길이를 $x\\,\\text{cm}$라 하면 직육면체의 대각선의 길이 공식에 의해\n$3^2 + x^2 + 5^2 = (7\\sqrt{2})^2 \\implies 9 + x^2 + 25 = 98 \\implies x^2 = 64$\n$x > 0$이므로 세로의 길이는 $8\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 7√2, 가로 3, 높이 5로 수치를 변경해 세로 8을 구하게 했다.",
    "primaryMethod": "$3^2 + x^2 + 5^2 = (7\\sqrt{2})^2$에서 $x^2 = 64$를 푼다.",
    "decisiveStep": "$x^2 = 64$에서 $x = 8\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-106",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_APPLICATION",
    "conceptClusterKey": "구의 겉넓이와 단면 거리 조건으로 단면 원 넓이 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "구의 단면",
      "피타고라스 정리"
    ],
    "content": "겉넓이가 $144\\pi\\,\\text{cm}^2$인 구를 중심 $\\mathrm{O}$에서 $2\\sqrt{5}\\,\\text{cm}$ 떨어진 평면으로 잘랐을 때 생기는 단면인 원의 넓이는? (4점) (그림은 중심을 지나고 절단면에 수직인 단면이며 $AB$는 절단면의 지름이다.)",
    "choices": [
      "$8\\pi\\,\\text{cm}^2$",
      "$10\\pi\\,\\text{cm}^2$",
      "$12\\pi\\,\\text{cm}^2$",
      "$16\\pi\\,\\text{cm}^2$",
      "$20\\pi\\,\\text{cm}^2$"
    ],
    "answer": "④",
    "solution": "구의 반지름을 $R\\,\\text{cm}$라 하면 겉넓이가 $4\\pi R^2 = 144\\pi$이므로 $R^2 = 36$, 즉 $R = 6\\,\\text{cm}$이다.\n단면인 원의 반지름을 $r\\,\\text{cm}$라 하면 피타고라스 정리에 의해 $r^2 + (2\\sqrt{5})^2 = 6^2$이므로 $r^2 = 36 - 20 = 16$이다.\n따라서 단면인 원의 넓이는 $\\pi r^2 = 16\\pi\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구의 부피 조건을 겉넓이(144π) 조건으로 바꾸고 무리수 거리를 도입했다.",
    "primaryMethod": "겉넓이 $4\\pi R^2=144\\pi$로 $R=6$을 구한 뒤 피타고라스 정리로 $r^2=16$을 구한다.",
    "decisiveStep": "$r^2 = 36 - 20 = 16$에서 단면 넓이 $16\\pi\\,\\text{cm}^2$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q19-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-106",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_APPLICATION",
    "conceptClusterKey": "원뿔 밑면 둘레와 높이로 모선 길이 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "원뿔",
      "피타고라스 정리"
    ],
    "content": "밑면인 원의 둘레의 길이가 $10\\pi\\,\\text{cm}$이고 높이가 $12\\,\\text{cm}$인 원뿔의 모선의 길이는? (4점) (그림은 원뿔의 축을 포함하는 단면이다.)",
    "choices": [
      "$13\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$11\\,\\text{cm}$",
      "$10\\,\\text{cm}$",
      "$9\\,\\text{cm}$"
    ],
    "answer": "①",
    "solution": "밑면의 반지름을 $r\\,\\text{cm}$라 하면 $2\\pi r = 10\\pi$이므로 $r = 5\\,\\text{cm}$이다.\n높이가 $12\\,\\text{cm}$이므로 모선의 길이는 $\\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = 13\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑면 넓이 대신 둘레(10π)를 주고 높이를 주어 모선 길이(13)를 구하도록 조건·목표를 바꿨다.",
    "primaryMethod": "밑면 둘레로 반지름 $5$를 구하고 높이 $12$와 $5-12-13$ 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\sqrt{5^2+12^2} = 13\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-106",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_APPLICATION",
    "conceptClusterKey": "원기둥 옆면을 2바퀴 감는 최단 경로 길이 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "최단 거리",
      "원기둥 전개도"
    ],
    "content": "밑면의 반지름의 길이가 $3\\,\\text{cm}$, 높이가 $16\\pi\\,\\text{cm}$인 원기둥에서 점 $\\mathrm{A}$는 아래쪽 원둘레 위의 점이고, 점 $\\mathrm{B}$는 $\\mathrm{A}$와 같은 모선 위의 위쪽 원둘레 위의 점이다. 원기둥의 옆면 위에서 원둘레 방향으로 정확히 두 바퀴 감아 $\\mathrm{A}$에서 $\\mathrm{B}$에 이르는 최단 거리는? (4점) (그림은 옆면의 전개도를 두 장 이어 붙인 것이다.)",
    "choices": [
      "$10\\pi\\,\\text{cm}$",
      "$12\\pi\\,\\text{cm}$",
      "$16\\pi\\,\\text{cm}$",
      "$18\\pi\\,\\text{cm}$",
      "$20\\pi\\,\\text{cm}$"
    ],
    "answer": "⑤",
    "solution": "원기둥의 밑면의 둘레의 길이는 $2\\pi \\times 3 = 6\\pi\\,\\text{cm}$이다.\n옆면을 원둘레 방향으로 두 바퀴 감아 올라가므로 전개도 두 개를 나란히 이어 붙이면 가로의 길이는 $2 \\times 6\\pi = 12\\pi\\,\\text{cm}$, 세로의 길이는 $16\\pi\\,\\text{cm}$이다.\n따라서 최단 거리는 $\\sqrt{(12\\pi)^2 + (16\\pi)^2} = \\sqrt{144\\pi^2 + 256\\pi^2} = \\sqrt{400\\pi^2} = 20\\pi\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1바퀴 경로를 2바퀴 감기 경로로 심화하여 가로 길이 2배 처리를 요구했다.",
    "primaryMethod": "두 바퀴 전개도의 가로 $12\\pi$와 세로 $16\\pi$에 $3-4-5$ 피타고라스 정리를 적용한다.",
    "decisiveStep": "가로 $12\\pi$, 세로 $16\\pi$에서 대각선 $20\\pi\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SHORTEST_PATH"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-106",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서술형 1",
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "아래로 볼록 이차함수의 꼭짓점·최솟값·절편 삼각형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "서술형",
      "이차함수",
      "삼각형의 넓이"
    ],
    "content": "【서술형 1】 이차함수 $y = x^2 - 4x - 5$의 그래프가 $x$축과 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, $y$축과 만나는 점을 $\\mathrm{C}$라 할 때, 다음 물음에 답하시오. (단, 점 $\\mathrm{A}$가 점 $\\mathrm{B}$보다 왼쪽에 있다.) (6점)<br>(1) 꼭짓점의 좌표와 축의 방정식을 구하시오. (2점)<br>(2) 최댓값 또는 최솟값을 구하시오. (2점)<br>(3) $\\triangle\\mathrm{ABC}$의 넓이를 구하시오. (2점)",
    "choices": [],
    "answer": "(1) 꼭짓점 $(2, -9)$, 축의 방정식 $x = 2$; (2) 최솟값 $-9$; (3) $15$",
    "solution": "(1) $y = x^2 - 4x - 5 = (x - 2)^2 - 9$이므로 꼭짓점의 좌표는 $(2, -9)$, 축의 방정식은 $x = 2$이다.\n(2) 아래로 볼록하므로 최솟값만 존재하며 최솟값은 $-9$이다.\n(3) $x^2 - 4x - 5 = (x + 1)(x - 5) = 0$에서 $\\mathrm{A}(-1, 0), \\mathrm{B}(5, 0)$이므로 $\\overline{\\mathrm{AB}} = 6$이고, $\\mathrm{C}(0, -5)$이므로 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 5 = 15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 포물선 y=x²-4x-5로 바꾸어 최솟값과 절편 삼각형 넓이를 구하게 했다.",
    "primaryMethod": "표준형으로 꼭짓점·축·최솟값을 구하고 인수분해로 $x$절편을 구해 넓이를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{AB}}=6$, 높이 $5$에서 넓이 $15$를 구하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서술형 2",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "줄기와 잎 그림에서 최빈값·중앙값·평균 구하기",
    "category": "통계",
    "tags": [
      "서술형",
      "줄기와 잎 그림",
      "대푯값"
    ],
    "content": "【서술형 2】 다음은 하영이네 반 학생 $12$명의 한 달 용돈을 줄기와 잎 그림으로 나타낸 것이다. 물음에 답하시오. (4점)<br><div style=\"text-align:right;\">(단위: 천 원)</div><table border=\"1\" style=\"border-collapse:collapse; text-align:center; margin:8px auto;\"><tr><th>줄기</th><th colspan=\"5\">잎</th></tr><tr><td>$1$</td><td>$2$</td><td>$4$</td><td>$8$</td><td></td><td></td></tr><tr><td>$2$</td><td>$0$</td><td>$3$</td><td>$3$</td><td>$3$</td><td>$7$</td></tr><tr><td>$3$</td><td>$1$</td><td>$5$</td><td>$5$</td><td>$9$</td><td></td></tr></table>(1) 최빈값을 구하시오. (1점)<br>(2) 중앙값을 구하시오. (1점)<br>(3) 평균을 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $23$천 원; (2) $23$천 원; (3) $25$천 원",
    "solution": "자료를 작은 값부터 나열하면 $12, 14, 18, 20, 23, 23, 23, 27, 31, 35, 35, 39$ (천 원)이다.\n(1) 가장 많이 나타난 값은 $3$번 나온 $23$천 원이므로 최빈값은 $23$천 원이다.\n(2) 자료가 $12$개이므로 $6$번째 값($23$)과 $7$번째 값($23$)의 평균인 $23$천 원이 중앙값이다.\n(3) 총합이 $300$천 원이므로 평균은 $\\dfrac{300}{12} = 25$천 원이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "12개 자료 줄기와 잎 그림을 새로 구성해 최빈값·중앙값·평균을 구하게 했다.",
    "primaryMethod": "줄기와 잎 그림을 크기순으로 나열해 최다 빈도, 가운데 두 수 평균, 총합 평균을 구한다.",
    "decisiveStep": "총합 $300\\div 12 = 25$천 원을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서술형 3",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "두 집단의 평균과 분산을 비교하여 고른 집단 판별하기",
    "category": "통계",
    "tags": [
      "서술형",
      "분산",
      "표준편차"
    ],
    "content": "【서술형 3】 중학교 3학년 학생 $10$명을 $5$명씩 $\\mathrm{A}$, $\\mathrm{B}$ 두 집단으로 나누어 $10$점 만점의 수학 시험을 본 결과가 다음 표와 같다. 두 집단 $\\mathrm{A}$, $\\mathrm{B}$ 중에서 성적이 상대적으로 더 고른 집단을 수학적 근거(평균 및 분산 또는 표준편차)를 제시하여 쓰시오. (5점)<br><table border=\"1\" style=\"border-collapse:collapse; text-align:center; margin:8px auto;\"><tr><th>$\\mathrm{A}$</th><td>$4$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$10$</td></tr><tr><th>$\\mathrm{B}$</th><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td></tr></table>",
    "choices": [],
    "answer": "$\\mathrm{B}$ 집단 ($\\mathrm{A}$의 분산은 $4$, $\\mathrm{B}$의 분산은 $2$로 $\\mathrm{B}$의 분산이 더 작으므로)",
    "solution": "$\\mathrm{A}$ 집단의 평균은 $\\dfrac{4 + 6 + 7 + 8 + 10}{5} = 7$점이고, 편차는 $-3, -1, 0, 1, 3$이므로 분산은 $\\dfrac{9 + 1 + 0 + 1 + 9}{5} = 4$(표준편차 $2$점)이다.\n$\\mathrm{B}$ 집단의 평균은 $\\dfrac{5 + 6 + 7 + 8 + 9}{5} = 7$점이고, 편차는 $-2, -1, 0, 1, 2$이므로 분산은 $\\dfrac{4 + 1 + 0 + 1 + 4}{5} = 2$(표준편차 $\\sqrt{2}$점)이다.\n따라서 분산(또는 표준편차)이 더 작은 $\\mathrm{B}$ 집단의 성적이 상대적으로 더 고르다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균이 7점으로 같은 새 자료 쌍 (4,6,7,8,10)과 (5,6,7,8,9)의 분산을 비교하게 했다.",
    "primaryMethod": "두 집단의 평균이 $7$점으로 같음을 확인한 뒤 분산을 각각 계산해 작은 쪽을 선택한다.",
    "decisiveStep": "$\\mathrm{A}$ 분산 $4$, $\\mathrm{B}$ 분산 $2$로 $\\mathrm{B}$가 더 고름을 서술하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-086",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "서술형 4",
    "sourceOrdinal": 25,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "fullwidth",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M2-07",
    "subUnitKey": "M2-07-PYTHAGOREAN_APPLICATION",
    "conceptClusterKey": "정육면체 절단 사면체의 부피 등치를 이용한 높이 구하기",
    "category": "피타고라스 정리",
    "tags": [
      "서술형",
      "입체도형",
      "부피 등치"
    ],
    "content": "【서술형 4】 다음 그림과 같이 한 모서리의 길이가 $12\\,\\text{cm}$인 정육면체 $\\mathrm{ABCD}-\\mathrm{EFGH}$에서 세 꼭짓점 $\\mathrm{A}$, $\\mathrm{F}$, $\\mathrm{C}$를 지나는 평면으로 잘라 사면체 $\\mathrm{B-AFC}$를 만들었다. 꼭짓점 $\\mathrm{B}$에서 밑면 $\\mathrm{AFC}$에 내린 수선 $\\overline{\\mathrm{BJ}}$의 길이를 구하시오. (5점)",
    "choices": [],
    "answer": "$4\\sqrt{3}\\,\\text{cm}$",
    "solution": "사면체 $\\mathrm{B-AFC}$의 부피는 밑면을 $\\triangle\\mathrm{ABC}$, 높이를 $\\overline{\\mathrm{BF}} = 12\\,\\text{cm}$로 보아\n$V = \\dfrac{1}{3} \\times \\left(\\dfrac{1}{2} \\times 12 \\times 12\\right) \\times 12 = 288\\,\\text{cm}^3$\n한편 $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{FC}} = \\overline{\\mathrm{CA}} = 12\\sqrt{2}\\,\\text{cm}$이므로 $\\triangle\\mathrm{AFC}$는 정삼각형이고 넓이는\n$\\triangle\\mathrm{AFC} = \\dfrac{\\sqrt{3}}{4} \\times (12\\sqrt{2})^2 = \\dfrac{\\sqrt{3}}{4} \\times 288 = 72\\sqrt{3}\\,\\text{cm}^2$\n$\\overline{\\mathrm{BJ}} = h\\,\\text{cm}$라 하면 부피 등치에 의해 $\\dfrac{1}{3} \\times 72\\sqrt{3} \\times h = 288 \\implies 24\\sqrt{3}h = 288 \\implies h = \\dfrac{12}{\\sqrt{3}} = 4\\sqrt{3}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_동산중_2학기_중간_중3_유사2_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모서리 12cm 정육면체의 절단 사면체 높이를 부피 등치로 구하게 했다.",
    "primaryMethod": "두 가지 밑면($\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{AFC}$)으로 사면체 부피를 나타내어 높이 $\\overline{\\mathrm{BJ}}$를 푼다.",
    "decisiveStep": "$\\frac{1}{3}\\cdot 72\\sqrt{3}\\cdot h = 288$에서 $h = 4\\sqrt{3}\\,\\text{cm}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_EQUILATERAL_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/19_동산중_2학기_중간_중3_유사2/q25-problem.svg",
    "rpmPrimaryRecordId": "M2-RPM-106",
    "problemTypeKey": null,
    "templateKey": null
  }
];
