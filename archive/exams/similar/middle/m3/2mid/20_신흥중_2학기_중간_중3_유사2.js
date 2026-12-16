window.examTitle = "20_신흥중_2학기_중간_중3_유사2";
window.examDisplayTitle = "2020 신흥중 2학기 중간고사 중3 수학 유사2";
window.examMeta = {
  "stem": "20_신흥중_2학기_중간_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/2mid/20_신흥중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    2,
    5,
    1,
    1,
    4,
    2,
    4,
    3,
    4,
    5,
    2,
    4,
    1,
    5,
    3,
    3,
    5,
    1,
    3,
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "식과 문장제에서 이차함수 판별하기",
    "category": "이차함수의 뜻과 판별",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은? (3점)",
    "choices": [
      "$y = (x - 2)^2 - x^2 + 1$",
      "반지름의 길이가 $x$인 반원의 넓이 $y$",
      "밑변이 $x$, 높이가 $\\dfrac{6}{x}$인 삼각형의 넓이 $y$",
      "한 변의 길이가 $x$인 정사각형의 둘레의 길이 $y$",
      "$y = \\dfrac{2}{x^2} + 3$"
    ],
    "answer": "②",
    "solution": "반지름의 길이가 $x$인 반원의 넓이는 $y = \\dfrac{1}{2}\\pi x^2$이므로 $y$는 $x$에 대한 이차함수이다.\n나머지는 각각 일차함수 $y = -4x + 5$, 상수함수 $y = 3$, 일차함수 $y = 4x$, 분모에 $x^2$이 있는 식이므로 이차함수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 아닌 것 고르기에서 이차함수인 것 고르기로 전환했다.",
    "primaryMethod": "각 보기를 $y$에 관한 식으로 정리해 $y=ax^2+bx+c$ ($a\\neq 0$) 꼴인지 판별한다.",
    "decisiveStep": "반원 넓이 $y=\\frac{1}{2}\\pi x^2$가 이차함수임을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-043",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 사이 영역을 지나는 이차함수 폭 비교",
    "category": "이차함수 그래프의 모양 비교",
    "tags": [
      "이차함수",
      "그래프의 폭"
    ],
    "content": "두 이차함수 $y = \\dfrac{3}{2}x^2$, $y = -\\dfrac{2}{3}x^2$의 그래프가 다음 그림과 같을 때, 두 그래프 사이의 영역($-\\dfrac{2}{3}x^2 < y < \\dfrac{3}{2}x^2$, $x \\neq 0$)을 지나는 것은? (4점)",
    "choices": [
      "$y = -x^2$",
      "$y = 2x^2$",
      "$y = \\dfrac{5}{3}x^2$",
      "$y = -\\dfrac{4}{3}x^2$",
      "$y = \\dfrac{3}{4}x^2$"
    ],
    "answer": "⑤",
    "solution": "$y = ax^2$의 그래프가 두 포물선 사이의 영역을 지나려면 $-\\dfrac{2}{3} < a < \\dfrac{3}{2}$ ($a \\neq 0$)이어야 한다.\n보기 중 이 범위를 만족하는 것은 $a = \\dfrac{3}{4}$인 $y = \\dfrac{3}{4}x^2$뿐이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "20_신흥중_2학기_중간_중3_유사2_plans/q02-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 계수를 3/2과 -2/3로 바꾸어 분수 부등식 범위 판별을 하게 했다.",
    "primaryMethod": "영역 조건 $-\\frac{2}{3} < a < \\frac{3}{2}$에 속하는 이차항 계수 $a$를 고른다.",
    "decisiveStep": "$-\\frac{2}{3} < \\frac{3}{4} < \\frac{3}{2}$임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_신흥중_2학기_중간_중3_유사2/q02-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 y=-x²의 기본 성질 판별",
    "category": "이차함수 그래프의 성질",
    "tags": [
      "이차함수",
      "y=-x²"
    ],
    "content": "이차함수 $y = -x^2$의 그래프에 대한 다음 설명 중 옳은 것은? (3점)",
    "choices": [
      "$x < 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "아래로 볼록한 포물선이다.",
      "축의 방정식은 $y = 0$이다.",
      "점 $(-3, 9)$를 지난다.",
      "$y = 2x^2$의 그래프와 폭이 같다."
    ],
    "answer": "①",
    "solution": "$y = -x^2$의 그래프는 위로 볼록하고 축의 방정식은 $x = 0$이며, 점 $(-3, -9)$를 지난다.\n$x < 0$일 때 $x$의 값이 증가하면 $y$의 값도 증가하므로 첫 번째 설명이 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 질문 방향을 바꿨다.",
    "primaryMethod": "$y = -x^2$의 볼록 방향, 대칭축, 지나는 점, 증감 구간을 대조해 참인 설명을 고른다.",
    "decisiveStep": "위로 볼록한 포물선의 축 왼쪽($x<0$)에서 증가함을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax²+q 그래프에서 계수의 부호 및 곱 판별",
    "category": "그래프에서 계수 부호 읽기",
    "tags": [
      "이차함수",
      "계수의 부호"
    ],
    "content": "이차함수 $y = ax^2 + q$의 그래프가 아래로 볼록하고 $y$축과 $x$축보다 아래쪽에서 만날 때, 다음 중 항상 옳은 것은? (4점)",
    "choices": [
      "$aq < 0$",
      "$aq > 0$",
      "$a < 0,\\ q > 0$",
      "$a > 0,\\ q > 0$",
      "$a + q > 0$"
    ],
    "answer": "①",
    "solution": "아래로 볼록하므로 $a > 0$이고, $y$축과 $x$축보다 아래쪽에서 만나므로 $y$절편 $q < 0$이다.\n따라서 $a > 0, q < 0$이므로 $aq < 0$이 항상 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a, q 개별 부호 대신 곱 aq의 부호 판별로 질문 형식을 발전시켰다.",
    "primaryMethod": "$a>0$과 $q<0$을 구한 뒤 두 수의 곱 $aq$의 부호를 판별한다.",
    "decisiveStep": "$a>0, q<0$에서 $aq < 0$을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선 위의 두 점을 이용한 계수와 좌표의 곱 구하기",
    "category": "이차함수의 계수 결정",
    "tags": [
      "이차함수",
      "y=ax²"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 두 점 $\\mathrm{P}(-3, 18)$, $\\mathrm{Q}(2, b)$를 지날 때, $a \\times b$의 값은? (4점)",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{P}(-3, 18)$을 $y = ax^2$에 대입하면 $18 = 9a$이므로 $a = 2$이다.\n따라서 $y = 2x^2$이고, 점 $\\mathrm{Q}(2, b)$를 대입하면 $b = 2 \\times 2^2 = 8$이다.\n그러므로 $a \\times b = 2 \\times 8 = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 계수 a=2로 바꾸고 합 대신 곱 a×b를 구하게 했다.",
    "primaryMethod": "$P(-3, 18)$로 $a=2$를 구한 뒤 $Q(2, b)$에서 $b=8$을 구해 곱한다.",
    "decisiveStep": "$2 \\times 8 = 16$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축의 방정식이 다른 이차함수 고르기",
    "category": "이차함수의 대칭축",
    "tags": [
      "이차함수",
      "축의 방정식"
    ],
    "content": "다음 이차함수의 그래프 중 축의 방정식이 나머지 넷과 다른 하나는? (4점)",
    "choices": [
      "$y = 3x^2 - 2$",
      "$y = 3(x + 2)^2$",
      "$y = 3(x^2 + 2)$",
      "$y = 3x^2$",
      "$y = -3x^2 + 5$"
    ],
    "answer": "②",
    "solution": "$y = 3x^2 - 2$, $y = 3(x^2 + 2) = 3x^2 + 6$, $y = 3x^2$, $y = -3x^2 + 5$는 모두 대칭축이 $x = 0$이다.\n반면 $y = 3(x + 2)^2$은 대칭축이 $x = -2$이므로 나머지 넷과 다르다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 계수 3과 대칭축 x=-2를 구분하게 했다.",
    "primaryMethod": "각 식의 대칭축을 구해 $x = 0$이 아닌 식을 고른다.",
    "decisiveStep": "$y=3(x+2)^2$만 축이 $x=-2$임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y축 방향 평행이동량 음수 k 구하기",
    "category": "이차함수의 평행이동",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "이차함수 $y = 2x^2 + 5$의 그래프를 $y$축의 방향으로 $k$만큼 평행이동하면 이차함수 $y = 2x^2 - 3$의 그래프와 일치할 때, $k$의 값은? (4점)",
    "choices": [
      "$8$",
      "$2$",
      "$-2$",
      "$-8$",
      "$-10$"
    ],
    "answer": "④",
    "solution": "$y = 2x^2 + 5$의 그래프를 $y$축의 방향으로 $k$만큼 평행이동하면 $y = 2x^2 + 5 + k$이다.\n$5 + k = -3$이므로 $k = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 방향 평행이동 k=-8을 구하게 했다.",
    "primaryMethod": "평행이동 후 상수항 $5+k$를 $-3$과 등치시켜 $k$를 구한다.",
    "decisiveStep": "$5 + k = -3$에서 $k = -8$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 이차함수의 일반형 식 구하기",
    "category": "이차함수의 평행이동",
    "tags": [
      "이차함수",
      "평행이동",
      "일반형"
    ],
    "content": "다음 중 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 그래프가 나타내는 이차함수의 식은? (4점)",
    "choices": [
      "$y = \\dfrac{1}{2}x^2 + 2x - 2$",
      "$y = \\dfrac{1}{2}x^2 - 2x + 2$",
      "$y = \\dfrac{1}{2}x^2 - 2x - 2$",
      "$y = \\dfrac{1}{2}x^2 - 4x$",
      "$y = \\dfrac{1}{2}x^2 + 4x - 2$"
    ],
    "answer": "③",
    "solution": "$y = \\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 식은\n$y = \\dfrac{1}{2}(x - 2)^2 - 4 = \\dfrac{1}{2}(x^2 - 4x + 4) - 4 = \\dfrac{1}{2}x^2 - 2x - 2$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 선택지 대신 전개된 일반형 선택지를 제시해 전개 과정까지 검증하게 했다.",
    "primaryMethod": "표준형 $y=\\frac{1}{2}(x-2)^2-4$를 세운 뒤 전개하여 일반형으로 정리한다.",
    "decisiveStep": "$\\frac{1}{2}(x^2-4x+4)-4 = \\frac{1}{2}x^2-2x-2$를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "완전제곱식 이차함수 그래프의 성질 판별",
    "category": "이차함수 그래프의 성질",
    "tags": [
      "이차함수",
      "완전제곱식"
    ],
    "content": "이차함수 $y = x^2 - 6x + 9$의 그래프에 대한 다음 설명 중 옳지 않은 것은? (4점)",
    "choices": [
      "축의 방정식은 $x = 3$이다.",
      "아래로 볼록한 포물선이다.",
      "$x$축과 점 $(3, 0)$에서 접한다.",
      "$x < 3$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "최댓값은 없다."
    ],
    "answer": "④",
    "solution": "$y = x^2 - 6x + 9 = (x - 3)^2$이므로 아래로 볼록하고 축은 $x = 3$이며 $(3, 0)$에서 $x$축과 접하고 최댓값은 없다.\n$x < 3$일 때 $x$의 값이 증가하면 $y$의 값은 감소하므로 첫 번째 설명은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 완전제곱식 y=(x-3)²로 바꾸고 증감 방향 오류를 판별하게 했다.",
    "primaryMethod": "완전제곱식 $(x-3)^2$으로 고쳐 축 $x=3$과 아래로 볼록 성질을 확인한다.",
    "decisiveStep": "$x<3$에서 감소함을 확인해 거짓 보기를 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-046",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "아래로 볼록 이차함수의 감소 구간 구하기",
    "category": "이차함수의 증감",
    "tags": [
      "이차함수",
      "증가와 감소"
    ],
    "content": "이차함수 $y = 2(x - 3)^2 - 4$의 그래프에서 $x$의 값이 증가할 때 $y$의 값은 감소하는 $x$의 값의 범위는? (4점)",
    "choices": [
      "$x > 3$",
      "$x < -3$",
      "$x > -3$",
      "$x < -4$",
      "$x < 3$"
    ],
    "answer": "⑤",
    "solution": "$y = 2(x - 3)^2 - 4$는 아래로 볼록하고 대칭축이 $x = 3$이므로 $x < 3$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 증가 구간을 아래로 볼록 감소 구간으로 전환했다.",
    "primaryMethod": "이차항 계수 $2>0$과 축 $x=3$에서 감소 구간 $x<3$을 찾는다.",
    "decisiveStep": "축 $x=3$의 왼쪽 $x<3$을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=a(x-p)²+q 그래프에서 계수 부호 판별",
    "category": "그래프에서 계수 부호 읽기",
    "tags": [
      "이차함수",
      "계수의 부호"
    ],
    "content": "이차함수 $y = a(x - p)^2 + q$의 그래프가 위로 볼록하고 꼭짓점이 제$4$사분면 위에 있을 때, $a$, $p$, $q$의 부호는? (4점) (그림은 조건을 만족하는 그래프의 한 예이다.)",
    "choices": [
      "$a < 0,\\ p < 0,\\ q < 0$",
      "$a < 0,\\ p > 0,\\ q < 0$",
      "$a < 0,\\ p > 0,\\ q > 0$",
      "$a > 0,\\ p > 0,\\ q < 0$",
      "$a > 0,\\ p < 0,\\ q > 0$"
    ],
    "answer": "②",
    "solution": "위로 볼록하므로 $a < 0$이고, 꼭짓점 $(p, q)$가 제$4$사분면 위에 있으므로 $p > 0$, $q < 0$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "20_신흥중_2학기_중간_중3_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식 부호와 사분면을 바꾸어 y=a(x-p)²+q의 제4사분면 꼭짓점 부호를 판별하게 했다.",
    "primaryMethod": "위로 볼록($a<0$)과 꼭짓점 $(p, q)$의 제$4$사분면 부호($p>0, q<0$)를 연결한다.",
    "decisiveStep": "$a<0, p>0, q<0$을 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_신흥중_2학기_중간_중3_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편으로 이차함수 결정 후 계수 합 구하기",
    "category": "꼭짓점과 y절편으로 계수 결정",
    "tags": [
      "이차함수",
      "표준형"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(2, -3)$이고 $y$절편이 $5$일 때, $a + b + c$의 값은? (4점)",
    "choices": [
      "$5$",
      "$3$",
      "$1$",
      "$-1$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "꼭짓점이 $(2, -3)$이므로 $y = a(x - 2)^2 - 3$이다.\n$y$절편이 $5$이므로 $x = 0, y = 5$를 대입하면 $4a - 3 = 5 \\implies a = 2$이다.\n전개하면 $y = 2(x - 2)^2 - 3 = 2x^2 - 8x + 5$이므로 $a + b + c = 2 - 8 + 5 = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "abc 곱 대신 a+b+c를 묻고 꼭짓점 (2,-3), y절편 5로 변경했다.",
    "primaryMethod": "표준형에 $(0, 5)$를 대입해 $a=2$를 구하고 전개해 $a+b+c$를 계산한다.",
    "decisiveStep": "$y=2x^2-8x+5$에서 $a+b+c=-1$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 음의 x축 평행이동 후 함숫값 구하기",
    "category": "이차함수의 평행이동과 함숫값",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "이차함수 $y = -3x^2 + 12x - 12$의 그래프를 $x$축의 방향으로 $-4$만큼 평행이동한 그래프가 점 $(-1, m)$을 지날 때, 상수 $m$의 값은? (4점)",
    "choices": [
      "$-3$",
      "$-6$",
      "$-9$",
      "$-12$",
      "$-27$"
    ],
    "answer": "①",
    "solution": "$y = -3x^2 + 12x - 12 = -3(x - 2)^2$이다.\n이를 $x$축의 방향으로 $-4$만큼 평행이동한 식은 $y = -3(x + 2)^2$이다.\n점 $(-1, m)$을 대입하면 $m = -3(-1 + 2)^2 = -3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 이차항 계수(-3)와 음의 x축 이동(-4)으로 부호 전환 실수를 점검하게 했다.",
    "primaryMethod": "완전제곱식 $-3(x-2)^2$을 구한 뒤 $x$축으로 $-4$만큼 이동해 $x=-1$을 대입한다.",
    "decisiveStep": "$y=-3(x+2)^2$에 $x=-1$을 대입해 $m=-3$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x절편과 y절편 조건에서 이차함수의 최댓값 구하기",
    "category": "그래프에서 이차함수의 최댓값",
    "tags": [
      "이차함수",
      "최댓값",
      "x절편"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 $x$축과 두 점 $(-3, 0)$, $(1, 0)$에서 만나고 $y$축과 점 $(0, 6)$에서 만날 때, 이 이차함수의 최댓값은? (5점)",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$x$축과의 두 교점이 $(-3, 0)$, $(1, 0)$이므로 $y = a(x + 3)(x - 1)$로 놓을 수 있다.\n점 $(0, 6)$을 지나므로 $6 = a(3)(-1) = -3a \\implies a = -2$이다.\n대칭축은 $x = \\dfrac{-3 + 1}{2} = -1$이므로 최댓값은 $x = -1$일 때 $y = -2(-1 + 3)(-1 - 1) = -2(2)(-2) = 8$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "20_신흥중_2학기_중간_중3_유사2_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 -2인 포물선의 x절편 대칭성으로 최댓값 8을 구하게 했다.",
    "primaryMethod": "$y=a(x+3)(x-1)$에 $(0,6)$을 대입해 $a=-2$를 구하고 대칭축 $x=-1$에서의 함숫값을 계산한다.",
    "decisiveStep": "$x=-1$일 때 최댓값 $8$을 구하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_신흥중_2학기_중간_중3_유사2/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-052",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최솟값 위치 조건으로부터 일차항 계수 역산",
    "category": "이차함수의 최댓값 위치",
    "tags": [
      "이차함수",
      "최솟값",
      "대칭축"
    ],
    "content": "이차함수 $y = 2x^2 - 6ax + 5$가 $x = 3$일 때 최솟값을 가질 때, 상수 $a$의 값은? (4점)",
    "choices": [
      "$-2$",
      "$1$",
      "$2$",
      "$3$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$y = 2x^2 - 6ax + 5 = 2\\left(x - \\dfrac{3}{2}a\\right)^2 - \\dfrac{9}{2}a^2 + 5$이므로 $x = \\dfrac{3}{2}a$일 때 최솟값을 갖는다.\n$\\dfrac{3}{2}a = 3$이므로 $a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값 위치에서 최솟값 위치로 바꾸어 양수 계수 완전제곱식 축을 풀게 했다.",
    "primaryMethod": "완전제곱식으로 대칭축 $x = \\frac{3}{2}a$를 구해 $3$과 등치시킨다.",
    "decisiveStep": "$\\frac{3}{2}a = 3$에서 $a = 2$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "아래로 볼록 포물선의 x절편·y절편 삼각형 넓이",
    "category": "포물선과 좌표도형의 넓이",
    "tags": [
      "이차함수",
      "삼각형의 넓이"
    ],
    "content": "다음 그림에서 이차함수 $y = x^2 - 4x - 5$의 그래프와 $x$축과의 두 교점을 각각 $\\mathrm{A}$, $\\mathrm{B}$, $y$축과의 교점을 $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이는? (5점)",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$20$",
      "$30$"
    ],
    "answer": "③",
    "solution": "$x^2 - 4x - 5 = (x - 5)(x + 1) = 0$이므로 $x$축과의 두 교점은 $(-1, 0)$, $(5, 0)$이고 $\\overline{\\mathrm{AB}} = 5 - (-1) = 6$이다.\n$y$축과의 교점은 $\\mathrm{C}(0, -5)$이므로 삼각형의 높이는 $|-5| = 5$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 5 = 15$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "20_신흥중_2학기_중간_중3_유사2_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 포물선과 음수 y절편 C(0,-5)로 절댓값 높이 처리를 하도록 변경했다.",
    "primaryMethod": "방정식 $x^2-4x-5=0$으로 밑변 $6$을 구하고 $y$절편 절댓값 $5$를 높이로 넓이를 계산한다.",
    "decisiveStep": "$\\frac{1}{2} \\times 6 \\times 5 = 15$를 구하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_신흥중_2학기_중간_중3_유사2/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-051",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "특수각 직각삼각형에서 삼각비 값의 진위 판별",
    "category": "특수각의 삼각비",
    "tags": [
      "삼각비의 뜻",
      "특수각의 삼각비"
    ],
    "content": "다음 그림과 같이 $\\angle\\mathrm{C} = 90^\\circ$, $\\overline{\\mathrm{AC}} = 3$, $\\overline{\\mathrm{BC}} = 3\\sqrt{3}$인 직각삼각형 $\\mathrm{ABC}$에서 삼각비의 값으로 옳지 않은 것은? (4점)",
    "choices": [
      "$\\sin A = \\dfrac{\\sqrt{3}}{2}$",
      "$\\cos A = \\dfrac{1}{2}$",
      "$\\tan A = \\sqrt{3}$",
      "$\\cos B = \\dfrac{\\sqrt{3}}{2}$",
      "$\\tan B = \\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "피타고라스 정리에 의해 $\\overline{\\mathrm{AB}} = \\sqrt{3^2 + (3\\sqrt{3})^2} = \\sqrt{9 + 27} = 6$이다.\n$\\sin A = \\dfrac{3\\sqrt{3}}{6} = \\dfrac{\\sqrt{3}}{2}$, $\\cos A = \\dfrac{3}{6} = \\dfrac{1}{2}$, $\\tan A = \\dfrac{3\\sqrt{3}}{3} = \\sqrt{3}$, $\\cos B = \\dfrac{3\\sqrt{3}}{6} = \\dfrac{\\sqrt{3}}{2}$이다.\n반면 $\\tan B = \\dfrac{3}{3\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}$이므로 $\\tan B = \\sqrt{3}$은 옳지 않다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_신흥중_2학기_중간_중3_유사2_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각변 배율을 3과 3√3으로 바꾸고 tan B의 역수 오류를 찾게 했다.",
    "primaryMethod": "피타고라스 정리로 $\\overline{\\mathrm{AB}}=6$을 구한 뒤 각 $A, B$의 삼각비를 검산한다.",
    "decisiveStep": "$\\tan B = \\frac{\\sqrt{3}}{3} \\neq \\sqrt{3}$임을 고르는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_신흥중_2학기_중간_중3_유사2/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "직각삼각형 중선과 삼각비의 합 구하기",
    "category": "삼각비와 중선·직각삼각형",
    "tags": [
      "삼각비의 뜻",
      "피타고라스 정리"
    ],
    "content": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{ABC} = 90^\\circ$, $\\overline{\\mathrm{AB}} = 3$, $\\overline{\\mathrm{AC}} = 5$이다. 변 $\\mathrm{BC}$의 중점을 $\\mathrm{D}$라 하고 $\\angle\\mathrm{BAD} = x^\\circ$라 할 때, $\\sin x^\\circ + \\cos x^\\circ$의 값은? (4점)",
    "choices": [
      "$\\dfrac{5\\sqrt{13}}{13}$",
      "$\\dfrac{3\\sqrt{13}}{13}$",
      "$\\dfrac{2\\sqrt{13}}{13}$",
      "$\\dfrac{6}{13}$",
      "$\\dfrac{5}{13}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = \\sqrt{5^2 - 3^2} = 4$이다.\n점 $\\mathrm{D}$가 변 $\\mathrm{BC}$의 중점이므로 $\\overline{\\mathrm{BD}} = 2$이다.\n직각삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{AD}} = \\sqrt{3^2 + 2^2} = \\sqrt{13}$이므로 $\\sin x^\\circ = \\dfrac{2}{\\sqrt{13}}$, $\\cos x^\\circ = \\dfrac{3}{\\sqrt{13}}$이다.\n따라서 $\\sin x^\\circ + \\cos x^\\circ = \\dfrac{2 + 3}{\\sqrt{13}} = \\dfrac{5\\sqrt{13}}{13}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_신흥중_2학기_중간_중3_유사2_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3-4-5 삼각형의 중선으로 √13 빗변을 만들고 sin x° + cos x°의 유리화 값을 구하게 했다.",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=4$의 절반 $\\overline{\\mathrm{BD}}=2$와 $\\overline{\\mathrm{AB}}=3$으로 $\\overline{\\mathrm{AD}}=\\sqrt{13}$을 구한다.",
    "decisiveStep": "$\\frac{2}{\\sqrt{13}}+\\frac{3}{\\sqrt{13}} = \\frac{5\\sqrt{13}}{13}$을 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_신흥중_2학기_중간_중3_유사2/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "탄젠트 값으로부터 사인·코사인 합 구하기",
    "category": "삼각비의 관계",
    "tags": [
      "삼각비의 관계",
      "7-24-25"
    ],
    "content": "$\\tan A = \\dfrac{7}{24}$일 때, $\\sin A + \\cos A$의 값은? (단, $0^\\circ < A < 90^\\circ$) (4점)",
    "choices": [
      "$\\dfrac{17}{25}$",
      "$\\dfrac{24}{25}$",
      "$\\dfrac{31}{25}$",
      "$\\dfrac{31}{24}$",
      "$\\dfrac{31}{17}$"
    ],
    "answer": "③",
    "solution": "$\\tan A = \\dfrac{7}{24}$이므로 밑변이 $24$, 높이가 $7$인 직각삼각형을 그리면 빗변은 $\\sqrt{24^2 + 7^2} = \\sqrt{576 + 49} = 25$이다.\n$0^\\circ < A < 90^\\circ$이므로 $\\sin A = \\dfrac{7}{25}$, $\\cos A = \\dfrac{24}{25}$이고 $\\sin A + \\cos A = \\dfrac{7}{25} + \\dfrac{24}{25} = \\dfrac{31}{25}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7-24-25 피타고라스 쌍으로 바꾸고 차 대신 합 sin A + cos A를 구하게 했다.",
    "primaryMethod": "$7-24-25$ 직각삼각형에서 $\\sin A, \\cos A$를 구해 더한다.",
    "decisiveStep": "$\\frac{7}{25} + \\frac{24}{25} = \\frac{31}{25}$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_ACUTE_ANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "반지름 1 사분원에서 선분과 삼각비 대응 판별",
    "category": "삼각비와 단위원·접선",
    "tags": [
      "사분원",
      "삼각비의 뜻"
    ],
    "content": "다음 그림은 반지름의 길이가 $1$인 사분원과 접선 $\\overline{\\mathrm{CD}}$ 및 수선 $\\overline{\\mathrm{AB}}$로 이루어진 도형이다. 점 $A$는 호 위에 있고, 점 $C$는 반직선 $OA$와 점 $D$에서의 접선이 만나는 점이다. $\\angle\\mathrm{AOB} = x$, $\\angle\\mathrm{OAB} = y$일 때, 다음 중 옳지 않은 것은? (단, $0^\\circ<x<90^\\circ$, $x\\ne45^\\circ$, $\\overline{\\mathrm{AB}} \\perp \\overline{\\mathrm{OD}}$, $\\overline{\\mathrm{CD}} \\perp \\overline{\\mathrm{OD}}$) (4점)",
    "choices": [
      "$\\sin x = \\overline{\\mathrm{AB}}$",
      "$\\tan y = \\overline{\\mathrm{CD}}$",
      "$\\cos x = \\overline{\\mathrm{OB}}$",
      "$\\sin y = \\overline{\\mathrm{OB}}$",
      "$\\tan x = \\overline{\\mathrm{CD}}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 1$이므로 $\\sin x = \\overline{\\mathrm{AB}}$, $\\cos x = \\overline{\\mathrm{OB}}$, $\\sin y = \\overline{\\mathrm{OB}}$, $\\tan x = \\overline{\\mathrm{CD}}$이다.\n$x+y=90^\\circ$이고 $x\\ne45^\\circ$이므로 $x\\ne y$이다. 따라서 $\\tan y = \\dfrac{\\overline{\\mathrm{OB}}}{\\overline{\\mathrm{AB}}} \\neq \\overline{\\mathrm{CD}}$이므로 $\\tan y = \\overline{\\mathrm{CD}}$는 옳지 않다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_신흥중_2학기_중간_중3_유사2_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여각 y와 접선 CD의 잘못된 대응 tan y = CD를 골라내게 했다.",
    "primaryMethod": "사분원의 두 직각삼각형에서 빗변 $1$, 밑변 $1$에 대응하는 삼각비 선분을 대조한다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}} = \\tan x$이지 $\\tan y$가 아님을 판별하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE"
    ],
    "conditionKeys": [
      "COND_UNIT_CIRCLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_신흥중_2학기_중간_중3_유사2/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-056",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "서답형 1",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서답형",
    "layoutTag": "fullwidth",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "9-12-15 직각삼각형에서 세 변과 삼각비 5단계 구하기",
    "category": "직각삼각형의 변과 삼각비",
    "tags": [
      "서답형",
      "9-12-15"
    ],
    "content": "【서답형 1】 다음 그림과 같은 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 15$이고 $\\cos A = \\dfrac{3}{5}$일 때, 다음 물음에 답하시오. (각 1점, 총 5점)<br>(1) $\\overline{\\mathrm{AB}}$의 길이를 구하시오.<br>(2) $\\overline{\\mathrm{BC}}$의 길이를 구하시오.<br>(3) $\\sin A$의 값을 구하시오.<br>(4) $\\tan A$의 값을 구하시오.<br>(5) $\\cos C$의 값을 구하시오.",
    "choices": [],
    "answer": "(1) $9$; (2) $12$; (3) $\\dfrac{4}{5}$; (4) $\\dfrac{4}{3}$; (5) $\\dfrac{4}{5}$",
    "solution": "(1) $\\cos A = \\dfrac{\\overline{\\mathrm{AB}}}{15} = \\dfrac{3}{5}$이므로 $\\overline{\\mathrm{AB}} = 9$이다.\n(2) 피타고라스 정리에 의해 $\\overline{\\mathrm{BC}} = \\sqrt{15^2 - 9^2} = 12$이다.\n(3) $\\sin A = \\dfrac{12}{15} = \\dfrac{4}{5}$이다.\n(4) $\\tan A = \\dfrac{12}{9} = \\dfrac{4}{3}$이다.\n(5) $\\cos C = \\dfrac{12}{15} = \\dfrac{4}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "20_신흥중_2학기_중간_중3_유사2_plans/q21-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos A=3/5와 AC=15(9-12-15)로 바꾸어 5개 소문항을 단계적으로 풀게 했다.",
    "primaryMethod": "$\\cos A$로 $\\overline{\\mathrm{AB}}=9$를 구한 뒤 피타고라스 정리로 $\\overline{\\mathrm{BC}}=12$를 구해 나머지 삼각비를 계산한다.",
    "decisiveStep": "$9-12-15$ 세 변을 완성해 $\\sin A, \\tan A, \\cos C$를 구하는 단계",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "image": "assets/images/20_신흥중_2학기_중간_중3_유사2/q21-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-055",
    "problemTypeKey": "PT_TRIG_RATIO",
    "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "서답형 2",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "아래로 볼록 표준형 이차함수의 5가지 그래프 성질",
    "category": "이차함수 꼭짓점형의 성질",
    "tags": [
      "서답형",
      "이차함수",
      "표준형"
    ],
    "content": "【서답형 2】 이차함수 $y = 2(x - 1)^2 + 3$의 그래프에 대하여 다음 물음에 답하시오. (각 1점, 총 5점)<br>(1) 꼭짓점의 좌표를 구하시오.<br>(2) 축의 방정식을 구하시오.<br>(3) $y$축에 대하여 대칭인 그래프의 식을 구하시오.<br>(4) 최댓값 또는 최솟값이 존재하는지 말하고, 그 값을 구하시오.<br>(5) $x$의 값이 증가할 때 $y$의 값이 증가하는 범위와 감소하는 범위를 각각 구하시오.",
    "choices": [],
    "answer": "(1) $(1, 3)$; (2) $x = 1$; (3) $y = 2(x + 1)^2 + 3$; (4) 최솟값 $3$; (5) 증가 $x > 1$, 감소 $x < 1$",
    "solution": "(1) 꼭짓점의 좌표는 $(1, 3)$이다.\n(2) 축의 방정식은 $x = 1$이다.\n(3) $x$ 대신 $-x$를 대입하면 $y = 2(-x - 1)^2 + 3 = 2(x + 1)^2 + 3$이다.\n(4) 아래로 볼록하므로 최솟값만 존재하며 최솟값은 $3$이다.\n(5) $x > 1$일 때 증가하고, $x < 1$일 때 감소한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 포물선과 y축 대칭 변환으로 5가지 성질을 종합 점검하게 했다.",
    "primaryMethod": "표준형 $y=2(x-1)^2+3$의 꼭짓점, 축, $y$축 대칭, 최솟값, 증감 구간을 차례로 구한다.",
    "decisiveStep": "$y$축 대칭 식 $y=2(x+1)^2+3$과 최솟값 $3$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "서답형 3",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수의 최댓값과 최솟값의 차 구하기",
    "category": "이차함수의 최댓값·최솟값",
    "tags": [
      "서답형",
      "최댓값과 최솟값"
    ],
    "content": "【서답형 3】 이차함수 $y = -3x^2 + 12x - 7$의 최댓값을 $A$, 이차함수 $y = 2x^2 + 8x + 11$의 최솟값을 $B$라 할 때, $A - B$의 값을 구하시오. (5점)",
    "choices": [],
    "answer": "$2$",
    "solution": "$y = -3x^2 + 12x - 7 = -3(x - 2)^2 + 5$이므로 최댓값은 $A = 5$이다.\n$y = 2x^2 + 8x + 11 = 2(x + 2)^2 + 3$이므로 최솟값은 $B = 3$이다.\n따라서 $A - B = 5 - 3 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 최댓값·최솟값 역할을 바꾸고 계수 -3, 2로 완전제곱식을 변형하게 했다.",
    "primaryMethod": "두 일반형을 각각 표준형으로 고쳐 최댓값 $A=5$와 최솟값 $B=3$을 구해 뺀다.",
    "decisiveStep": "$A=5, B=3$에서 $A-B=2$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "서답형 4",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "폭과 최솟값 조건으로 이차함수 결정 후 계수 곱 구하기",
    "category": "이차함수 식의 결정",
    "tags": [
      "서답형",
      "이차함수의 식",
      "최솟값"
    ],
    "content": "【서답형 4】 이차함수 $y = \\dfrac{1}{3}x^2$의 그래프와 폭이 같고, $x = -3$일 때 최솟값이 $-4$인 이차함수 $y = ax^2 + bx + c$에 대하여 $abc$의 값을 구하시오. (단, $a, b, c$는 상수) (5점)",
    "choices": [],
    "answer": "$-\\dfrac{2}{3}$",
    "solution": "$y = \\dfrac{1}{3}x^2$의 그래프와 폭이 같으므로 $|a| = \\dfrac{1}{3}$이고, 최솟값을 가지므로 아래로 볼록하여 $a = \\dfrac{1}{3}$이다.\n$x = -3$일 때 최솟값이 $-4$이므로 꼭짓점의 좌표는 $(-3, -4)$이고 $y = \\dfrac{1}{3}(x + 3)^2 - 4$이다.\n전개하면 $y = \\dfrac{1}{3}(x^2 + 6x + 9) - 4 = \\dfrac{1}{3}x^2 + 2x - 1$이므로 $a = \\dfrac{1}{3}$, $b = 2$, $c = -1$이다.\n따라서 $abc = \\dfrac{1}{3} \\times 2 \\times (-1) = -\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 조건으로 아래로 볼록(a=1/3)을 결정하고 꼭짓점 (-3,-4)에서 abc 곱을 구하게 했다.",
    "primaryMethod": "최솟값 존재로 $a=\\frac{1}{3}$을 정하고 $y=\\frac{1}{3}(x+3)^2-4$를 전개해 $abc$를 계산한다.",
    "decisiveStep": "$y=\\frac{1}{3}x^2+2x-1$에서 $abc = -\\frac{2}{3}$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  }
];
