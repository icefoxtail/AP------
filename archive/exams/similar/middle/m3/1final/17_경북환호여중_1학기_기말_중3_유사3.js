window.examTitle = "17_경북환호여중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2017 경북환호여중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "17_경북환호여중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/17_경북환호여중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 26,
  "totalScore": 100,
  "ans_seq": [
    5,
    5,
    4,
    4,
    1,
    4,
    5,
    5,
    3,
    1,
    2,
    3,
    2,
    1,
    3,
    1,
    2,
    4,
    3,
    4,
    2
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q01",
    "sourceQuestionNo": 1,
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "다각형의 대각선 개수와 정다각형의 내각",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "활용",
      "다각형"
    ],
    "content": "꼭짓점의 개수가 $n$개인 다각형의 대각선의 개수는 $\\dfrac{n(n - 3)}{2}$개이다. 대각선의 개수가 $35$개인 정다각형의 한 내각의 크기는? [3.0점]",
    "choices": [
      "$120^\\circ$",
      "$126^\\circ$",
      "$135^\\circ$",
      "$140^\\circ$",
      "$144^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{n(n - 3)}{2} = 35$에서 $n^2 - 3n - 70 = 0 \\implies (n - 10)(n + 7) = 0$\n$n > 3$이므로 $n = 10$, 즉 정십각형이다.\n정십각형의 한 외각의 크기는 $\\dfrac{360^\\circ}{10} = 36^\\circ$이므로 한 내각의 크기는 $180^\\circ - 36^\\circ = 144^\\circ$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이차방정식으로 변의 수 n을 구한 뒤 정다각형 한 내각 크기 계산",
    "primaryMethod": "이차방정식 활용",
    "decisiveStep": "n(n-3)/2=35에서 n=10 구해 180-360/10 계산",
    "crossConceptKeys": [
      "이차방정식 활용",
      "정다각형 내각"
    ],
    "conditionKeys": [
      "대각선 35개"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-042",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q02",
    "sourceQuestionNo": 2,
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직사각형의 가로·세로 관계와 둘레의 길이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "활용",
      "직사각형"
    ],
    "content": "세로의 길이가 가로의 길이보다 $7\\text{ cm}$ 더 긴 직사각형의 넓이가 $144\\text{ cm}^2$일 때, 이 직사각형의 둘레의 길이는? [4.0점]",
    "choices": [
      "$42\\text{ cm}$",
      "$44\\text{ cm}$",
      "$46\\text{ cm}$",
      "$48\\text{ cm}$",
      "$50\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "가로의 길이를 $x\\text{ cm}$ ($x > 0$)라 하면 세로의 길이는 $(x + 7)\\text{ cm}$이다.\n$x(x + 7) = 144 \\implies x^2 + 7x - 144 = 0 \\implies (x + 16)(x - 9) = 0$\n$x > 0$이므로 $x = 9$이다.\n따라서 가로의 길이는 $9\\text{ cm}$, 세로의 길이는 $16\\text{ cm}$이므로 둘레의 길이는 $2(9 + 16) = 50(\\text{cm})$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "넓이 조건으로 변의 길이를 구한 뒤 둘레 계산",
    "primaryMethod": "이차방정식 활용",
    "decisiveStep": "x(x+7)=144 풀고 둘레 2(x+x+7) 계산",
    "crossConceptKeys": [
      "이차방정식 활용",
      "직사각형 둘레"
    ],
    "conditionKeys": [
      "세로=가로+7",
      "넓이 144"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q03",
    "sourceQuestionNo": 3,
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 뜻과 문장제 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차식의 판별",
      "도형"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것을 고르면? [3.0점]",
    "choices": [
      "한 모서리의 길이가 $x\\text{ cm}$인 정육면체의 부피 $y\\text{ cm}^3$",
      "반지름의 길이가 $x\\text{ cm}$인 원의 둘레의 길이 $y\\text{ cm}$",
      "시속 $x\\text{ km}$의 속력으로 $300\\text{ km}$를 이동할 때 걸린 시간 $y$시간",
      "한 모서리의 길이가 $x\\text{ cm}$인 정육면체의 겉넓이 $y\\text{ cm}^2$",
      "$y = (x + 2)^2 - x^2$"
    ],
    "answer": "④",
    "solution": "한 모서리의 길이가 $x\\text{ cm}$인 정육면체의 겉넓이는 $y = 6x^2$이므로 $y$는 $x$에 대한 이차함수이다.\n정육면체의 부피는 $y = x^3$(삼차), 원의 둘레는 $y = 2\\pi x$(일차), 걸린 시간은 $y = \\dfrac{300}{x}$(분수식), $(x + 2)^2 - x^2 = 4x + 4$(일차)이므로 모두 이차함수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "도형 및 실생활 관계식에서 x에 대한 이차식 판별",
    "primaryMethod": "이차함수 정의",
    "decisiveStep": "각 선택지를 식으로 세워 차수 확인",
    "crossConceptKeys": [
      "이차함수",
      "정육면체 겉넓이"
    ],
    "conditionKeys": [
      "5개 관계식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q04",
    "sourceQuestionNo": 4,
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 성질 종합 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 성질",
      "대칭성"
    ],
    "content": "다음 〈보기〉 중에서 이차함수 $y = ax^2$ ($a > 0$)의 그래프에 대한 설명으로 옳은 것을 모두 고른 것은? [4.0점]<br><br>〈보기〉<br>㉠ 꼭짓점은 $(0, 0)$이다.<br>㉡ 직선 $x = 0$을 축으로 한다.<br>㉢ $y = -ax^2$의 그래프와 $y$축에 대하여 서로 대칭이다.<br>㉣ $|a|$의 값이 작을수록 그래프의 폭이 넓어진다.<br>㉤ $x > 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.<br>㉥ 제$1$사분면과 제$2$사분면을 지난다.",
    "choices": [
      "㉠, ㉡, ㉢, ㉥",
      "㉠, ㉡, ㉣",
      "㉡, ㉣, ㉤, ㉥",
      "㉠, ㉡, ㉣, ㉥",
      "㉠, ㉢, ㉣, ㉥"
    ],
    "answer": "④",
    "solution": "이차함수 $y = ax^2$ ($a > 0$)의 그래프는 꼭짓점이 $(0, 0)$, 축의 방정식이 $x = 0$이고 아래로 볼록하여 제$1$, $2$사분면을 지난다. (㉠, ㉡, ㉥ 참)\n$y = -ax^2$의 그래프와는 $y$축이 아니라 $x$축에 대하여 서로 대칭이다. (㉢ 거짓)\n$|a|$의 값이 작을수록 그래프의 폭은 넓어진다. (㉣ 참)\n$a > 0$이므로 $x > 0$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다. (㉤ 거짓)\n따라서 옳은 것은 ㉠, ㉡, ㉣, ㉥이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "y=ax^2 (a>0) 그래프의 모든 기본 성질 참·거짓 판별",
    "primaryMethod": "그래프 성질 확인",
    "decisiveStep": "대칭성(x축 대칭)과 x>0 증가 확인",
    "crossConceptKeys": [
      "이차함수",
      "성질"
    ],
    "conditionKeys": [
      "a>0"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q05",
    "sourceQuestionNo": 5,
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 함숫값 계산",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "함숫값",
      "대입"
    ],
    "content": "이차함수 $f(x) = -2x^2 + 3x + 4$에 대하여 $f(-2) - 3f(1)$의 값은? [3.0점]",
    "choices": [
      "$-25$",
      "$-21$",
      "$-17$",
      "$-13$",
      "$-9$"
    ],
    "answer": "①",
    "solution": "$f(-2) = -2(-2)^2 + 3(-2) + 4 = -8 - 6 + 4 = -10$\n$f(1) = -2(1)^2 + 3(1) + 4 = -2 + 3 + 4 = 5$\n따라서 $f(-2) - 3f(1) = -10 - 3(5) = -25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "음수와 양수 대입 후 일차결합 계산",
    "primaryMethod": "함숫값 대입",
    "decisiveStep": "f(-2)=-10, f(1)=5 계산",
    "crossConceptKeys": [
      "이차함수",
      "함숫값"
    ],
    "conditionKeys": [
      "f(x)=-2x^2+3x+4"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-044",
    "problemTypeKey": "PT_FUNCTION_VALUE",
    "templateKey": "TPL_FUNCTION_VALUE_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q06",
    "sourceQuestionNo": 6,
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 y축 위에 있는 이차함수의 미정계수",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "미정계수"
    ],
    "content": "꼭짓점의 좌표가 $(0, -5)$인 이차함수의 그래프가 두 점 $(3, 13)$, $(-2, m)$을 지날 때, 상수 $m$의 값은? [4.0점]",
    "choices": [
      "$-13$",
      "$-3$",
      "$1$",
      "$3$",
      "$7$"
    ],
    "answer": "④",
    "solution": "꼭짓점의 좌표가 $(0, -5)$이므로 이차함수의 식을 $y = ax^2 - 5$로 놓을 수 있다.\n점 $(3, 13)$을 지나므로 $13 = a \\cdot 3^2 - 5 = 9a - 5 \\implies 9a = 18 \\implies a = 2$이다.\n따라서 $y = 2x^2 - 5$이고, 점 $(-2, m)$을 지나므로 $m = 2(-2)^2 - 5 = 8 - 5 = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "y=ax^2+q 꼴에서 두 점 대입하여 m 구하기",
    "primaryMethod": "표준형 식 세우기",
    "decisiveStep": "a=2 구한 후 (-2, m) 대입",
    "crossConceptKeys": [
      "이차함수",
      "미정계수"
    ],
    "conditionKeys": [
      "꼭짓점 (0, -5)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q07",
    "sourceQuestionNo": 7,
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "볼록 방향과 꼭짓점의 사분면 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "사분면"
    ],
    "content": "다음 이차함수의 그래프 중 위로 볼록하고, 꼭짓점이 제$3$사분면 위에 있는 것은? [3.0점]",
    "choices": [
      "$y = \\dfrac{1}{2}(x + 2)^2 - 4$",
      "$y = -2(x - 2)^2 - 4$",
      "$y = -3(x + 2)^2 + 4$",
      "$y = -(x + 3)^2$",
      "$y = -\\dfrac{1}{2}(x + 2)^2 - 4$"
    ],
    "answer": "⑤",
    "solution": "위로 볼록하려면 $x^2$의 계수가 음수여야 하고, 꼭짓점 $(p, q)$가 제$3$사분면 위에 있으려면 $p < 0$, $q < 0$이어야 한다.\n따라서 조건을 모두 만족시키는 것은 꼭짓점이 $(-2, -4)$이고 위로 볼록한 $y = -\\dfrac{1}{2}(x + 2)^2 - 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형에서 a의 부호와 꼭짓점 부호 동시 판별",
    "primaryMethod": "표준형 해석",
    "decisiveStep": "a<0, p<0, q<0 확인",
    "crossConceptKeys": [
      "이차함수",
      "사분면"
    ],
    "conditionKeys": [
      "위로 볼록",
      "제3사분면 꼭짓점"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q08",
    "sourceQuestionNo": 8,
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선과 수평선에 내접하는 정사각형의 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "정사각형",
      "도형의 활용"
    ],
    "content": "그림과 같이 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프와 직선 $y = 30$으로 둘러싸인 부분에 내접하는 정사각형 $\\text{ABCD}$가 있다. 두 점 $\\text{A}, \\text{D}$는 직선 $y = 30$ 위에 있고 두 점 $\\text{B}, \\text{C}$는 포물선 $y = \\dfrac{1}{2}x^2$ 위에 있을 때, 정사각형 $\\text{ABCD}$의 넓이는? [5.0점]",
    "choices": [
      "$64$",
      "$81$",
      "$100$",
      "$121$",
      "$144$"
    ],
    "answer": "⑤",
    "solution": "점 $\\text{C}$의 $x$좌표를 $k$ ($k > 0$)라 하면 대칭성에 의해 $\\text{B}\\left(-k,\\ \\dfrac{1}{2}k^2\\right)$, $\\text{C}\\left(k,\\ \\dfrac{1}{2}k^2\\right)$이다.\n정사각형 $\\text{ABCD}$의 가로의 길이는 $2k$, 세로의 길이는 $30 - \\dfrac{1}{2}k^2$이고 두 길이가 같으므로\n$2k = 30 - \\dfrac{1}{2}k^2 \\implies k^2 + 4k - 60 = 0 \\implies (k + 10)(k - 6) = 0$\n$k > 0$이므로 $k = 6$이다.\n따라서 정사각형의 한 변의 길이는 $2k = 12$이므로 넓이는 $12^2 = 144$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북환호여중_1학기_기말_중3_유사3_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "포물선 대칭성을 이용해 좌표 설정 후 가로=세로 이차방정식 풀이",
    "primaryMethod": "좌표 설정 및 정사각형 성질",
    "decisiveStep": "2k = 30 - 1/2k^2 풀기",
    "crossConceptKeys": [
      "이차함수",
      "이차방정식",
      "정사각형"
    ],
    "conditionKeys": [
      "y=1/2x^2",
      "y=30"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/17_경북환호여중_1학기_기말_중3_유사3/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q09",
    "sourceQuestionNo": 9,
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동량 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}(x - 3)^2 + 4$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 이차함수 $y = -\\dfrac{1}{2}(x + 2)^2 - 3$의 그래프와 일치하였다. 이때 $m - 2n$의 값은? [4.0점]",
    "choices": [
      "$-19$",
      "$-9$",
      "$9$",
      "$14$",
      "$19$"
    ],
    "answer": "③",
    "solution": "$y = -\\dfrac{1}{2}(x - 3)^2 + 4$의 꼭짓점은 $(3, 4)$이고, $y = -\\dfrac{1}{2}(x + 2)^2 - 3$의 꼭짓점은 $(-2, -3)$이다.\n$3 + m = -2 \\implies m = -5$, $4 + n = -3 \\implies n = -7$이다.\n따라서 $m - 2n = -5 - 2(-7) = -5 + 14 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 표준형의 꼭짓점 이동으로 m, n 구하기",
    "primaryMethod": "꼭짓점 비교",
    "decisiveStep": "꼭짓점 (3,4) -> (-2,-3) 이동량 계산",
    "crossConceptKeys": [
      "이차함수",
      "평행이동"
    ],
    "conditionKeys": [
      "표준형"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 10,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q10",
    "sourceQuestionNo": 10,
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 폭 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 폭",
      "절댓값"
    ],
    "content": "다음 중 그 그래프의 폭이 가장 좁은 이차함수는? [3.0점]",
    "choices": [
      "$y = -5x^2 + 3x - 1$",
      "$y = 4(x - 1)^2$",
      "$y = -\\dfrac{9}{2}x^2 + 2$",
      "$y = \\dfrac{1}{3}x^2 - 6$",
      "$y = 3x^2 + 5x$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = ax^2 + bx + c$의 그래프는 $|a|$의 값이 클수록 폭이 좁아진다.\n각 식의 $x^2$의 계수의 절댓값은 $|-5| = 5$가 가장 크므로 그래프의 폭이 가장 좁은 것은 $y = -5x^2 + 3x - 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이차항 계수의 절댓값이 가장 큰 식 찾기",
    "primaryMethod": "계수 절댓값 비교",
    "decisiveStep": "|a| 최대인 식 선택",
    "crossConceptKeys": [
      "이차함수",
      "그래프의 폭"
    ],
    "conditionKeys": [
      "5개 식"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q11",
    "sourceQuestionNo": 11,
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 이차함수 그래프의 성질 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "표준형",
      "증가와 감소"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}(x + 2)^2 + 5$의 그래프에 대한 다음 설명 중 옳지 않은 것은? [4.0점]",
    "choices": [
      "축의 방정식은 $x = -2$이다.",
      "$x > -2$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "$y$축과 만나는 점의 $y$좌표는 $3$이다.",
      "$x$축과 서로 다른 두 점에서 만난다.",
      "위로 볼록한 포물선이다."
    ],
    "answer": "②",
    "solution": "이차함수 $y = -\\dfrac{1}{2}(x + 2)^2 + 5$의 그래프는 위로 볼록하고 꼭짓점이 $(-2, 5)$이며 축의 방정식은 $x = -2$이다.\n$x = 0$을 대입하면 $y = -\\dfrac{1}{2}(4) + 5 = 3$이므로 $y$축과 점 $(0, 3)$에서 만나고, 꼭짓점의 $y$좌표가 $5 > 0$이므로 $x$축과 서로 다른 두 점에서 만난다.\n한편 위로 볼록하므로 $x > -2$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형 이차함수의 축, 절편, 증감 종합 판별",
    "primaryMethod": "표준형 그래프 해석",
    "decisiveStep": "a<0이므로 x>-2에서 감소 확인",
    "crossConceptKeys": [
      "이차함수",
      "증가/감소"
    ],
    "conditionKeys": [
      "표준형"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q12",
    "sourceQuestionNo": 12,
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "던진 공의 최고 높이 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "활용",
      "최댓값"
    ],
    "content": "지상 $3\\text{ m}$의 높이에서 지면에 수직인 방향으로 초속 $29.4\\text{ m}$로 던진 공의 $x$초 후의 높이 $y\\text{ m}$는 $y = -4.9x^2 + 29.4x + 3$이라고 한다. 쏘아 올린 공의 최고 높이는? [4.0점]",
    "choices": [
      "$41.1\\text{ m}$",
      "$44.1\\text{ m}$",
      "$47.1\\text{ m}$",
      "$49.1\\text{ m}$",
      "$52.1\\text{ m}$"
    ],
    "answer": "③",
    "solution": "$y = -4.9(x^2 - 6x) + 3 = -4.9(x^2 - 6x + 9 - 9) + 3 = -4.9(x - 3)^2 + 44.1 + 3 = -4.9(x - 3)^2 + 47.1$\n따라서 $x = 3$일 때 공의 최고 높이는 $47.1\\text{ m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.93,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "소수 계수 이차함수를 표준형으로 고쳐 최댓값 구하기",
    "primaryMethod": "완전제곱식 변형",
    "decisiveStep": "-4.9(x-3)^2+47.1 변형",
    "crossConceptKeys": [
      "이차함수 활용",
      "최댓값"
    ],
    "conditionKeys": [
      "y=-4.9x^2+29.4x+3"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q13",
    "sourceQuestionNo": 13,
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "점의 사분면과 y=a(x-b)^2 그래프 개형",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면",
      "그래프 개형"
    ],
    "content": "좌표평면 위의 점 $\\text{P}(a, b)$가 제$3$사분면 위에 있을 때, 이차함수 $y = a(x - b)^2$의 그래프에 대한 설명으로 옳은 것은? [4.0점]",
    "choices": [
      "아래로 볼록하고 꼭짓점이 $x$축의 음의 부분 위에 있다.",
      "위로 볼록하고 꼭짓점이 $x$축의 음의 부분 위에 있다.",
      "위로 볼록하고 꼭짓점이 $x$축의 양의 부분 위에 있다.",
      "아래로 볼록하고 꼭짓점이 $x$축의 양의 부분 위에 있다.",
      "위로 볼록하고 제$1$, $2$사분면을 지난다."
    ],
    "answer": "②",
    "solution": "점 $\\text{P}(a, b)$가 제$3$사분면 위에 있으므로 $a < 0$, $b < 0$이다.\n이차함수 $y = a(x - b)^2$은 $a < 0$이므로 위로 볼록하고, 꼭짓점은 $(b, 0)$인데 $b < 0$이므로 꼭짓점은 $x$축의 음의 부분 위에 있다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "좌표의 부호에서 볼록성과 꼭짓점 위치 추론",
    "primaryMethod": "부호 판별",
    "decisiveStep": "a<0(위로 볼록), b<0(꼭짓점 x축 음의 부분)",
    "crossConceptKeys": [
      "이차함수",
      "부호"
    ],
    "conditionKeys": [
      "제3사분면 점 (a,b)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q14",
    "sourceQuestionNo": 14,
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 최솟값에 대한 최댓값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값과 최솟값",
      "이중 최적화"
    ],
    "content": "이차함수 $y = x^2 - 4kx + 16k - 7$의 최솟값을 $m$이라 할 때, $m$의 최댓값은? [5.0점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$y = x^2 - 4kx + 16k - 7 = (x - 2k)^2 - 4k^2 + 16k - 7$이므로 이 이차함수의 최솟값은\n$m = -4k^2 + 16k - 7$이다.\n다시 $k$에 대한 이차식을 표준형으로 변형하면\n$m = -4(k^2 - 4k) - 7 = -4(k - 2)^2 + 16 - 7 = -4(k - 2)^2 + 9$\n따라서 $k = 2$일 때 $m$의 최댓값은 $9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "매개변수 k를 포함한 최솟값을 다시 k의 이차함수로 최대화",
    "primaryMethod": "이중 완전제곱식",
    "decisiveStep": "m=-4k^2+16k-7의 최댓값 구하기",
    "crossConceptKeys": [
      "이차함수",
      "최댓값과 최솟값"
    ],
    "conditionKeys": [
      "매개변수 k"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q15",
    "sourceQuestionNo": 15,
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "도수표에서 최빈값 구하기",
    "category": "통계",
    "tags": [
      "통계",
      "최빈값",
      "표 해석"
    ],
    "content": "다음 표는 어느 반 학생 $30$명이 가장 좋아하는 계절을 조사하여 나타낸 것이다. 이 자료의 최빈값은? [3.0점]\n\n<table class=\"question-table\" style=\"width:100%;border-collapse:collapse;text-align:center\"><tr><td style=\"padding:4px;border:1px solid black\">계절</td><td style=\"padding:4px;border:1px solid black\">학생 수(명)</td></tr><tr><td style=\"padding:4px;border:1px solid black\">봄</td><td style=\"padding:4px;border:1px solid black\">$6$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">여름</td><td style=\"padding:4px;border:1px solid black\">$10$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">가을</td><td style=\"padding:4px;border:1px solid black\">$7$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">겨울</td><td style=\"padding:4px;border:1px solid black\">$7$</td></tr></table>",
    "choices": [
      "$10$명",
      "$7$명",
      "여름",
      "가을",
      "겨울"
    ],
    "answer": "③",
    "solution": "자료에서 가장 많이 나타난 변량의 값은 학생 수($10$명)가 가장 많은 계절인 '여름'이다. (최빈값은 도수인 $10$명이 아니라 변량인 계절 자체이다.)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "최빈값은 도수가 아니라 변량의 값임을 확인",
    "primaryMethod": "최빈값 정의",
    "decisiveStep": "도수가 최대인 변량 선택",
    "crossConceptKeys": [
      "통계",
      "최빈값"
    ],
    "conditionKeys": [
      "계절별 학생 수"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q16",
    "sourceQuestionNo": 16,
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "대푯값으로 평균이 적절한 자료 판별",
    "category": "통계",
    "tags": [
      "통계",
      "평균",
      "대푯값"
    ],
    "content": "다음 자료 중에서 대푯값으로 평균을 사용하는 것이 가장 적절한 것은? [3.0점]",
    "choices": [
      "$12,\\ 14,\\ 16,\\ 18,\\ 20$",
      "$2,\\ 3,\\ 4,\\ 5,\\ 90$",
      "$1,\\ 50,\\ 52,\\ 54,\\ 55$",
      "$4,\\ 6,\\ 8,\\ 10,\\ 250$",
      "$10,\\ 11,\\ 12,\\ 13,\\ 180$"
    ],
    "answer": "①",
    "solution": "자료에 극단적으로 크거나 작은 값이 포함되면 평균이 한쪽으로 치우쳐 대푯값으로 적절하지 않다.\n$12, 14, 16, 18, 20$은 극단적인 값 없이 고르게 분포되어 있으므로 평균을 대푯값으로 사용하기에 가장 적절하다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "극단값 유무에 따른 평균의 대푯값 적절성 판별",
    "primaryMethod": "대푯값 특성 비교",
    "decisiveStep": "극단값이 없는 자료 선택",
    "crossConceptKeys": [
      "통계",
      "대푯값"
    ],
    "conditionKeys": [
      "5개 자료"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-082",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q17",
    "sourceQuestionNo": 17,
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "중앙값과 최빈값 구하기",
    "category": "통계",
    "tags": [
      "통계",
      "중앙값",
      "최빈값"
    ],
    "content": "다음 자료의 중앙값을 $a$, 최빈값을 $b$라고 할 때, $a + 2b$의 값은? [4.0점]\n\n$$15,\\ 7,\\ 11,\\ 7,\\ 13,\\ 5,\\ 18,\\ 7$$",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "②",
    "solution": "자료를 작은 값부터 순서대로 나열하면\n$5,\\ 7,\\ 7,\\ 7,\\ 11,\\ 13,\\ 15,\\ 18$\n자료가 $8$개(짝수)이므로 중앙값은 $4$번째 값과 $5$번째 값의 평균인 $a = \\dfrac{7 + 11}{2} = 9$이다.\n가장 많이 나타나는 값은 $7$($3$회)이므로 최빈값은 $b = 7$이다.\n따라서 $a + 2b = 9 + 2(7) = 23$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "짝수 개 자료의 중앙값과 최빈값 구하기",
    "primaryMethod": "자료 정렬",
    "decisiveStep": "4, 5번째 평균으로 중앙값 계산",
    "crossConceptKeys": [
      "통계",
      "대푯값"
    ],
    "conditionKeys": [
      "8개 변량"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q18",
    "sourceQuestionNo": 18,
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "대푯값과 산포도 개념 참·거짓 판별",
    "category": "통계",
    "tags": [
      "통계",
      "중앙값",
      "산포도"
    ],
    "content": "다음 〈보기〉에서 대푯값과 산포도에 대한 설명으로 옳은 것을 모두 고른 것은? [4.0점]<br><br>〈보기〉<br>㉠ 자료에 극단적으로 큰 값이 있으면 평균은 중앙값보다 영향을 크게 받는다.<br>㉡ 자료의 개수가 홀수일 때, 자료를 크기순으로 나열하면 한가운데 있는 값이 중앙값이다.<br>㉢ 표준편차의 제곱은 분산이다.<br>㉣ 편차의 합은 항상 $1$이다.<br>㉤ 분산이 클수록 자료는 평균 주위에 고르게 모여 있다.",
    "choices": [
      "㉠, ㉡",
      "㉠, ㉢",
      "㉡, ㉢, ㉤",
      "㉠, ㉡, ㉢",
      "㉠, ㉡, ㉣"
    ],
    "answer": "④",
    "solution": "㉠ 평균은 극단값에 민감하게 변하지만 중앙값은 그렇지 않다. (참)\n㉡ 자료의 개수가 홀수일 때 크기순으로 나열한 한가운데 값이 중앙값이다. (참)\n㉢ 표준편차는 분산의 음이 아닌 제곱근이므로 표준편차의 제곱은 분산이다. (참)\n㉣ 편차의 총합은 항상 $0$이다. (거짓)\n㉤ 분산이 작을수록 자료가 평균 주위에 고르게 모여 있다. (거짓)\n따라서 옳은 것은 ㉠, ㉡, ㉢이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.93,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "대푯값과 산포도의 핵심 성질 종합 확인",
    "primaryMethod": "개념 정의 확인",
    "decisiveStep": "각 문장의 참·거짓 판별",
    "crossConceptKeys": [
      "통계",
      "개념 이해"
    ],
    "conditionKeys": [
      "보기 5개"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-086",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q19",
    "sourceQuestionNo": 19,
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "편차 표 해석과 분산·점수 비교",
    "category": "통계",
    "tags": [
      "통계",
      "편차",
      "표준편차"
    ],
    "content": "아래의 표는 학생 $5$명의 국어 성적의 편차를 나타낸 것이다. 다음 설명 중 옳지 않은 것은? [4.0점]\n\n<table class=\"question-table\" style=\"width:100%;border-collapse:collapse;text-align:center\"><tr><td style=\"padding:4px;border:1px solid black\">학생</td><td style=\"padding:4px;border:1px solid black\">$\\text{A}$</td><td style=\"padding:4px;border:1px solid black\">$\\text{B}$</td><td style=\"padding:4px;border:1px solid black\">$\\text{C}$</td><td style=\"padding:4px;border:1px solid black\">$\\text{D}$</td><td style=\"padding:4px;border:1px solid black\">$\\text{E}$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">편차(점)</td><td style=\"padding:4px;border:1px solid black\">$-4$</td><td style=\"padding:4px;border:1px solid black\">$2$</td><td style=\"padding:4px;border:1px solid black\">$0$</td><td style=\"padding:4px;border:1px solid black\">$3$</td><td style=\"padding:4px;border:1px solid black\">$-1$</td></tr></table>",
    "choices": [
      "표준편차는 $\\sqrt{6}$점이다.",
      "$\\text{A}$와 $\\text{D}$의 점수 차는 $7$점이다.",
      "평균 점수가 $75$점이라면 $\\text{A}$의 점수는 $79$점이다.",
      "$\\text{C}$의 점수는 평균 점수와 같다.",
      "점수가 가장 높은 학생은 $\\text{D}$이다."
    ],
    "answer": "③",
    "solution": "분산은 $\\dfrac{(-4)^2 + 2^2 + 0^2 + 3^2 + (-1)^2}{5} = \\dfrac{16 + 4 + 0 + 9 + 1}{5} = \\dfrac{30}{5} = 6$이므로 표준편차는 $\\sqrt{6}$점이다.\n$\\text{A}$와 $\\text{D}$의 편차의 차는 $3 - (-4) = 7$이므로 점수 차는 $7$점이고, $\\text{C}$의 편차가 $0$이므로 점수는 평균과 같으며, 편차가 가장 큰 $\\text{D}$의 점수가 가장 높다.\n한편 $\\text{A}$의 편차가 $-4$이므로 평균이 $75$점이라면 $\\text{A}$의 점수는 $75 + (-4) = 71$점이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "편차의 부호를 이용해 실제 점수 및 표준편차 계산",
    "primaryMethod": "편차 표 해석",
    "decisiveStep": "변량 = 평균 + 편차 확인",
    "crossConceptKeys": [
      "통계",
      "편차"
    ],
    "conditionKeys": [
      "5명 편차 표"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q20",
    "sourceQuestionNo": 20,
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "두 집단의 평균과 산포도 비교",
    "category": "통계",
    "tags": [
      "통계",
      "분산",
      "산포도 비교"
    ],
    "content": "다음 표는 $\\text{A}$반과 $\\text{B}$반에서 각각 학생 5명이 하루에 읽은 쪽 수의 합을 5일간 기록한 것이다. 각 반의 날짜별 독서량에 대한 설명으로 옳은 것은? (단위는 쪽이다.) [4.0점]\n\n<table class=\"question-table\" style=\"width:100%;border-collapse:collapse;text-align:center\"><tr><td style=\"padding:4px;border:1px solid black\">일</td><td style=\"padding:4px;border:1px solid black\">$1$</td><td style=\"padding:4px;border:1px solid black\">$2$</td><td style=\"padding:4px;border:1px solid black\">$3$</td><td style=\"padding:4px;border:1px solid black\">$4$</td><td style=\"padding:4px;border:1px solid black\">$5$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$\\text{A}$반</td><td style=\"padding:4px;border:1px solid black\">$7$</td><td style=\"padding:4px;border:1px solid black\">$9$</td><td style=\"padding:4px;border:1px solid black\">$8$</td><td style=\"padding:4px;border:1px solid black\">$10$</td><td style=\"padding:4px;border:1px solid black\">$11$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$\\text{B}$반</td><td style=\"padding:4px;border:1px solid black\">$5$</td><td style=\"padding:4px;border:1px solid black\">$9$</td><td style=\"padding:4px;border:1px solid black\">$13$</td><td style=\"padding:4px;border:1px solid black\">$6$</td><td style=\"padding:4px;border:1px solid black\">$12$</td></tr></table>",
    "choices": [
      "$\\text{A}$반의 평균이 $\\text{B}$반의 평균보다 크다.",
      "$\\text{A}$반의 독서량의 분산은 $4$이다.",
      "$\\text{B}$반의 독서량의 분산은 $5$이다.",
      "두 반 중 독서량이 더 고르게 나타난 반은 $\\text{A}$반이다.",
      "$\\text{B}$반의 독서량의 표준편차가 $\\text{A}$반보다 작다."
    ],
    "answer": "④",
    "solution": "$\\text{A}$반의 평균은 $\\dfrac{7 + 9 + 8 + 10 + 11}{5} = 9$쪽, $\\text{B}$반의 평균은 $\\dfrac{5 + 9 + 13 + 6 + 12}{5} = 9$쪽으로 두 반의 평균은 같다.\n$\\text{A}$반의 편차는 $-2, 0, -1, 1, 2$이므로 분산은 $\\dfrac{4 + 0 + 1 + 1 + 4}{5} = 2$이다.\n$\\text{B}$반의 편차는 $-4, 0, 4, -3, 3$이므로 분산은 $\\dfrac{16 + 0 + 16 + 9 + 9}{5} = 10$이다.\n$\\text{A}$반의 분산(표준편차)이 더 작으므로 $\\text{A}$반의 독서량이 더 고르게 나타난다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 자료의 평균과 분산을 각각 구해 고른 정도 비교",
    "primaryMethod": "평균과 분산 비교",
    "decisiveStep": "분산 2 vs 10 비교",
    "crossConceptKeys": [
      "통계",
      "산포도 비교"
    ],
    "conditionKeys": [
      "A, B 5일 자료"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-086",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q21",
    "sourceQuestionNo": 21,
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "객관식",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "편차의 합과 분산을 이용한 미지수 곱 구하기",
    "category": "통계",
    "tags": [
      "통계",
      "편차",
      "이차방정식"
    ],
    "content": "다음은 어느 중학교 농구 선수 $5$명이 지난 대회에서 성공한 자유투 개수의 편차이다. 표준편차가 $2\\sqrt{2}$개일 때, $ab$의 값은? (단위: 개) [5.0점]\n\n$$a,\\quad -4,\\quad 2,\\quad 0,\\quad b$$",
    "choices": [
      "$-16$",
      "$-8$",
      "$-4$",
      "$4$",
      "$8$"
    ],
    "answer": "②",
    "solution": "편차의 총합은 $0$이므로\n$a + (-4) + 2 + 0 + b = 0 \\implies a + b = 2 \\implies b = 2 - a$\n표준편차가 $2\\sqrt{2}$이므로 분산은 $(2\\sqrt{2})^2 = 8$이다.\n$\\dfrac{a^2 + (-4)^2 + 2^2 + 0^2 + b^2}{5} = 8 \\implies a^2 + b^2 + 20 = 40 \\implies a^2 + b^2 = 20$\n$b = 2 - a$를 대입하면 $a^2 + (2 - a)^2 = 20 \\implies 2a^2 - 4a - 16 = 0 \\implies a^2 - 2a - 8 = 0$\n$(a - 4)(a + 2) = 0$이므로 $a = 4, b = -2$ 또는 $a = -2, b = 4$이다.\n어느 경우든 $ab = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "편차 합=0과 분산 식을 연립하여 이차방정식 풀이",
    "primaryMethod": "연립이차방정식 풀이",
    "decisiveStep": "a+b=2, a^2+b^2=20 연립",
    "crossConceptKeys": [
      "통계",
      "이차방정식"
    ],
    "conditionKeys": [
      "표준편차 2sqrt(2)"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q22",
    "sourceQuestionNo": 22,
    "displayNo": "서술형 1)",
    "sourceOrdinal": 22,
    "points": 3,
    "score": 3,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형을 표준형으로 고쳐 꼭짓점과 축 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "표준형 변환",
      "서술형"
    ],
    "content": "서술형 1) 이차함수 $y = -2x^2 + 12x - 13$을 $y = a(x - p)^2 + q$의 꼴로 고치고, 꼭짓점의 좌표와 축의 방정식을 각각 구하여라. [3.0점]",
    "choices": [],
    "answer": "$y = -2(x - 3)^2 + 5$, 꼭짓점 $(3, 5)$, 축의 방정식 $x = 3$",
    "solution": "$y = -2x^2 + 12x - 13 = -2(x^2 - 6x) - 13 = -2(x^2 - 6x + 9 - 9) - 13 = -2(x - 3)^2 + 18 - 13 = -2(x - 3)^2 + 5$\n따라서 꼭짓점의 좌표는 $(3, 5)$이고, 축의 방정식은 $x = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "음수 계수 일반형의 표준형 변환",
    "primaryMethod": "완전제곱식 변형",
    "decisiveStep": "-2로 묶어 표준형 변환",
    "crossConceptKeys": [
      "이차함수",
      "표준형"
    ],
    "conditionKeys": [
      "y=-2x^2+12x-13"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q23",
    "sourceQuestionNo": 23,
    "displayNo": "서술형 2)",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프에서 꼭짓점과 한 점으로 일반형 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일반형",
      "서술형"
    ],
    "content": "서술형 2) 이차함수 $y = ax^2 + bx + c$의 그래프가 그림과 같이 꼭짓점이 $(2, -6)$이고 점 $(0, 2)$를 지날 때, 이 이차함수의 식을 구하여라. (단, $y = ax^2 + bx + c$의 꼴로 나타내시오.) [4.0점]",
    "choices": [],
    "answer": "$y = 2x^2 - 8x + 2$",
    "solution": "꼭짓점이 $(2, -6)$이므로 이차함수의 식을 $y = a(x - 2)^2 - 6$으로 놓을 수 있다.\n이 그래프가 점 $(0, 2)$를 지나므로 $2 = a(0 - 2)^2 - 6 = 4a - 6 \\implies 4a = 8 \\implies a = 2$이다.\n따라서 $y = 2(x - 2)^2 - 6 = 2(x^2 - 4x + 4) - 6 = 2x^2 - 8x + 2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "17_경북환호여중_1학기_기말_중3_유사3_plans/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형 식 결정 후 전개하여 일반형 작성",
    "primaryMethod": "표준형 대입 및 전개",
    "decisiveStep": "y=a(x-2)^2-6에 (0,2) 대입 후 전개",
    "crossConceptKeys": [
      "이차함수",
      "식의 결정"
    ],
    "conditionKeys": [
      "꼭짓점 (2,-6)",
      "점 (0,2)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "image": "assets/images/17_경북환호여중_1학기_기말_중3_유사3/q23-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q24",
    "sourceQuestionNo": 24,
    "displayNo": "서술형 3)",
    "sourceOrdinal": 24,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "원점 꼭짓점 이차함수의 미정계수와 함숫값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "미정계수",
      "서술형"
    ],
    "content": "서술형 3) 이차함수 $y = ax^2$의 그래프가 두 점 $(3, -18)$, $(-4, k)$를 지날 때, 두 상수 $a, k$의 값을 각각 구하여라. [4.0점]",
    "choices": [],
    "answer": "$a = -2,\\ k = -32$",
    "solution": "점 $(3, -18)$을 $y = ax^2$에 대입하면 $-18 = a \\cdot 3^2 = 9a \\implies a = -2$이다.\n따라서 $y = -2x^2$이고, 점 $(-4, k)$를 대입하면 $k = -2 \\cdot (-4)^2 = -32$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "y=ax^2에 두 점 순서대로 대입",
    "primaryMethod": "좌표 대입",
    "decisiveStep": "a=-2 구한 뒤 x=-4 대입",
    "crossConceptKeys": [
      "이차함수",
      "대입"
    ],
    "conditionKeys": [
      "점 (3,-18), (-4,k)"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q25",
    "sourceQuestionNo": 25,
    "displayNo": "서술형 4)",
    "sourceOrdinal": 25,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "선형 변환된 변량들의 평균 구하기",
    "category": "통계",
    "tags": [
      "통계",
      "평균",
      "변량 변환"
    ],
    "content": "서술형 4) $5$개의 변량 $a, b, c, d, e$의 평균이 $12$일 때, 다음 $5$개의 변량의 평균을 구하여라. [4.0점]\n\n$$3a - 2,\\quad 3b + 4,\\quad 3c - 5,\\quad 3d + 1,\\quad 3e + 7$$",
    "choices": [],
    "answer": "$37$",
    "solution": "$5$개의 변량 $a, b, c, d, e$의 평균이 $12$이므로 $a + b + c + d + e = 5 \\times 12 = 60$이다.\n구하는 $5$개의 변량의 총합은\n$(3a - 2) + (3b + 4) + (3c - 5) + (3d + 1) + (3e + 7) = 3(a + b + c + d + e) + (-2 + 4 - 5 + 1 + 7) = 3(60) + 5 = 185$\n따라서 평균은 $\\dfrac{185}{5} = 37$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "총합 60을 이용해 변형된 5개 변량의 합과 평균 계산",
    "primaryMethod": "총합 이용",
    "decisiveStep": "3(a+b+c+d+e)+5 계산 후 5로 나누기",
    "crossConceptKeys": [
      "통계",
      "평균"
    ],
    "conditionKeys": [
      "5개 변량 평균 12"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-081",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 26,
    "sourceQid": "17_경북환호여중_1학기_기말_중3_수학_Q26",
    "sourceQuestionNo": 26,
    "displayNo": "서술형 5)",
    "sourceOrdinal": 26,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "서술형",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "도수분포표의 미지수와 표준편차 구하기",
    "category": "통계",
    "tags": [
      "통계",
      "도수분포표",
      "표준편차"
    ],
    "content": "서술형 5) 다음 도수분포표는 지호네 반 학생 $10$명의 일주일 간 줄넘기 연습 시간(분)을 조사하여 나타낸 것이다. 각 계급의 계급값을 이용하여 구한 평균이 $20$분이라고 할 때, 다음 물음에 답하여라. [5.0점]\n\n<table class=\"question-table\" style=\"width:100%;border-collapse:collapse;text-align:center\"><tr><td style=\"padding:4px;border:1px solid black\">연습 시간(분)</td><td style=\"padding:4px;border:1px solid black\">학생 수(명)</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$0^{\\text{이상}} \\sim 10^{\\text{미만}}$</td><td style=\"padding:4px;border:1px solid black\">$A$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$10 \\sim 20$</td><td style=\"padding:4px;border:1px solid black\">$3$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$20 \\sim 30$</td><td style=\"padding:4px;border:1px solid black\">$B$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">$30 \\sim 40$</td><td style=\"padding:4px;border:1px solid black\">$2$</td></tr><tr><td style=\"padding:4px;border:1px solid black\">합계</td><td style=\"padding:4px;border:1px solid black\">$10$</td></tr></table>\n(1) $A$와 $B$의 값을 각각 구하여라. [2.0점]\n(2) 줄넘기 연습 시간의 표준편차를 구하여라. [3.0점]",
    "choices": [],
    "answer": "(1) $A = 2,\\ B = 3$\n(2) $\\sqrt{105}$분",
    "solution": "(1) 도수의 합이 $10$이므로 $A + 3 + B + 2 = 10 \\implies A + B = 5$\n각 계급의 계급값은 차례로 $5, 15, 25, 35$이고 평균이 $20$분이므로\n$\\dfrac{5A + 15 \\times 3 + 25B + 35 \\times 2}{10} = 20 \\implies 5A + 25B + 115 = 200 \\implies 5A + 25B = 85 \\implies A + 5B = 17$\n두 식을 연립하면 $4B = 12 \\implies B = 3$, $A = 2$이다.\n(2) 평균이 $20$이므로 각 계급의 편차는 $-15, -5, 5, 15$이다.\n분산은 $\\dfrac{(-15)^2 \\times 2 + (-5)^2 \\times 3 + 5^2 \\times 3 + 15^2 \\times 2}{10} = \\dfrac{450 + 75 + 75 + 450}{10} = \\dfrac{1050}{10} = 105$\n따라서 표준편차는 $\\sqrt{105}$분이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": true,
    "difficultyReason": "도수 합과 평균 조건 연립 후 도수분포표 분산·표준편차 계산",
    "primaryMethod": "연립일차방정식 및 분산 계산",
    "decisiveStep": "A=2, B=3 구한 후 편차 제곱 도수 평균 계산",
    "crossConceptKeys": [
      "통계",
      "도수분포표",
      "표준편차"
    ],
    "conditionKeys": [
      "평균 20",
      "합계 10"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-085",
    "problemTypeKey": null,
    "templateKey": null
  }
];
