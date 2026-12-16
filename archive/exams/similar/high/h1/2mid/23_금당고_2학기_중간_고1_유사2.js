window.examTitle = "23_금당고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2023 금당고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "23_금당고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/23_금당고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    4,
    5,
    3,
    5,
    2,
    5,
    2,
    1,
    4,
    2,
    1,
    3,
    1,
    2,
    3,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "점의 대칭이동",
      "합성 대칭이동"
    ],
    "content": "점 $(2, -5)$를 원점에 대하여 대칭이동한 후, 다시 직선 $y=x$에 대하여 대칭이동한 점의 좌표는? [3.8점]",
    "choices": [
      "$(-5, 2)$",
      "$(-2, 5)$",
      "$(2, -5)$",
      "$(5, -2)$",
      "$(5, 2)$"
    ],
    "answer": "④",
    "solution": "점 $(2, -5)$를 원점에 대하여 대칭이동한 점의 좌표는 $(-2, 5)$이다.\n이 점 $(-2, 5)$를 직선 $y=x$에 대하여 대칭이동하면 $x$좌표와 $y$좌표가 서로 바뀌므로 구하는 점의 좌표는 $(5, -2)$이다.",
    "questionPlan": {
      "reason": "원점 대칭이동과 직선 y=x 대칭이동을 연속 적용한 점의 좌표를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 반전 후 두 좌표를 교환해 (5, -2)를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 축 대칭이동에서 원점 대칭이동과 직선 $y=x$ 대칭이동을 연속 적용하도록 발전시켰다.",
    "primaryMethod": "원점 대칭으로 $(-2, 5)$를 구한 뒤 직선 $y=x$ 대칭으로 좌표를 바꾼다.",
    "decisiveStep": "$(5, -2)$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "직선의 평행이동",
      "미지수 구하기"
    ],
    "content": "직선 $y=3x+a$를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $4$만큼 평행이동한 직선이 점 $(2, 5)$를 지날 때, 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$-2$",
      "$-4$",
      "$-6$",
      "$-8$",
      "$-10$"
    ],
    "answer": "④",
    "solution": "직선 $y=3x+a$를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $4$만큼 평행이동한 직선의 방정식은\n$$y-4=3(x+1)+a \\implies y=3x+a+7$$\n이다. 이 직선이 점 $(2, 5)$를 지나므로\n$$5=3(2)+a+7 \\implies 5=a+13 \\implies a=-8$$",
    "questionPlan": {
      "reason": "직선을 평행이동한 뒤 주어진 점을 지나도록 상수항 a를 결정하는 순수 도형 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 방정식에 (2, 5)를 대입해 a=-8을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 결과 식을 직접 비교하던 문제에서 평행이동한 직선이 점 $(2, 5)$를 지나는 조건으로 $a$를 구하게 했다.",
    "primaryMethod": "평행이동한 직선 $y=3x+a+7$을 구한다.",
    "decisiveStep": "점 $(2, 5)$를 대입해 $a=-8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합",
    "tags": [
      "유한집합과 무한집합",
      "공집합"
    ],
    "content": "다음 중 유한집합인 것은? [3.8점]",
    "choices": [
      "$\\{x\\mid x\\text{는 }3\\text{의 양의 배수}\\}$",
      "$\\{x\\mid x\\text{는 홀수인 소수}\\}$",
      "$\\{x\\mid 1<x<2,\\ x\\text{는 실수}\\}$",
      "$\\{x\\mid x^2>4,\\ x\\text{는 정수}\\}$",
      "$\\{x\\mid x^2-5x+6<0,\\ x\\text{는 자연수}\\}$"
    ],
    "answer": "⑤",
    "solution": "① $3$의 양의 배수는 $3, 6, 9, \\cdots$로 무수히 많으므로 무한집합이다.\n② 홀수인 소수는 $3, 5, 7, 11, \\cdots$로 무수히 많으므로 무한집합이다.\n③ $1<x<2$인 실수는 무수히 많으므로 무한집합이다.\n④ $x^2>4$인 정수는 $\\cdots, -4, -3, 3, 4, \\cdots$로 무수히 많으므로 무한집합이다.\n⑤ $x^2-5x+6=(x-2)(x-3)<0$에서 $2<x<3$인 자연수는 없으므로 공집합($\\varnothing$)이고, 공집합은 유한집합이다.\n따라서 유한집합인 것은 ⑤이다.",
    "questionPlan": {
      "reason": "조건제시법으로 주어진 다섯 집합 중 유한집합(공집합 포함)을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "앞의 네 집합은 원소가 무수히 많고 ⑤는 해가 없어 공집합이므로 유한집합임을 밝히는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합 여부 판별 문제에서 조건제시법으로 제시된 유한집합(공집합) 판별로 개념을 심화했다.",
    "primaryMethod": "각 조건제시법의 원소 개수가 유한한지 무한한지 판별한다.",
    "decisiveStep": "⑤의 $2<x<3$인 자연수가 없어 공집합(유한집합)임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-081",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합",
    "tags": [
      "대칭차집합",
      "원소의 개수"
    ],
    "content": "두 집합 $A=\\{x\\mid x\\text{는 }12\\text{의 양의 약수}\\}$, $B=\\{x\\mid x\\text{는 }10\\text{ 이하의 양의 홀수}\\}$에 대하여 집합 $(A-B)\\cup(B-A)$의 원소의 개수는? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "두 집합을 원소나열법으로 나타내면\n$$A=\\{1, 2, 3, 4, 6, 12\\},\\quad B=\\{1, 3, 5, 7, 9\\}$$\n이다. 따라서\n$$A-B=\\{2, 4, 6, 12\\},\\quad B-A=\\{5, 7, 9\\}$$\n이므로 $(A-B)\\cup(B-A)=\\{2, 4, 5, 6, 7, 9, 12\\}$이다.\n그러므로 구하는 원소의 개수는 $7$이다.",
    "questionPlan": {
      "reason": "약수 집합과 홀수 집합의 대칭차집합 원소 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 집합을 원소나열법으로 적고 A-B와 B-A의 합집합 원소 7개를 세는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $A-B$ 원소 개수에서 조건제시법 두 집합의 대칭차집합 $(A-B)\\cup(B-A)$ 원소 개수로 발전시켰다.",
    "primaryMethod": "$A$와 $B$를 원소나열법으로 구한 뒤 $A-B$와 $B-A$를 각각 구한다.",
    "decisiveStep": "$\\{2, 4, 5, 6, 7, 9, 12\\}$의 원소 개수 $7$을 센다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "명제",
      "참과 거짓"
    ],
    "content": "다음 중 명제이고 참인 것은? [4.0점]",
    "choices": [
      "$3x-1=8$",
      "$\\sqrt{2}$는 큰 수이다.",
      "$x+2>5$",
      "모든 소수는 홀수이다.",
      "정삼각형의 세 내각의 크기는 모두 $60^\\circ$이다."
    ],
    "answer": "⑤",
    "solution": "①, ③ $x$의 값에 따라 참·거짓이 달라지는 조건이므로 명제가 아니다.\n② ‘크다’의 기준이 모호하므로 명제가 아니다.\n④ $2$는 소수이지만 짝수이므로 거짓인 명제이다.\n⑤ 정삼각형의 세 내각의 크기는 모두 $60^\\circ$이므로 참인 명제이다.\n따라서 명제이고 참인 것은 ⑤이다.",
    "questionPlan": {
      "reason": "다섯 문장·식 중 명제이면서 참인 진술을 가려내는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조건·주관적 문장과 거짓 명제를 제외하고 참인 명제 ⑤를 판별하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 명제 고르기에서 명제 여부와 참·거짓을 동시에 판별하는 문항으로 발전시켰다.",
    "primaryMethod": "미지수 조건과 모호한 문장을 제외한 명제 중 참인 것을 고른다.",
    "decisiveStep": "④의 반례 $2$를 제외하고 ⑤가 참인 명제임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "명제의 대우",
      "드모르간 부정"
    ],
    "content": "실수 $x, y$에 대하여 명제 ‘$x=0$이고 $y=0$이면 $x^2+y^2=0$이다.’의 대우는? [4.0점]",
    "choices": [
      "$x^2+y^2=0$이면 $x=0$이고 $y=0$이다.",
      "$x^2+y^2\\ne 0$이면 $x\\ne 0$ 또는 $y\\ne 0$이다.",
      "$x^2+y^2\\ne 0$이면 $x\\ne 0$이고 $y\\ne 0$이다.",
      "$x\\ne 0$ 또는 $y\\ne 0$이면 $x^2+y^2\\ne 0$이다.",
      "$x\\ne 0$이고 $y\\ne 0$이면 $x^2+y^2\\ne 0$이다."
    ],
    "answer": "②",
    "solution": "명제 $p\\to q$의 대우는 $\\sim q\\to\\sim p$이다.\n결론 ‘$x^2+y^2=0$’의 부정은 ‘$x^2+y^2\\ne 0$’이고,\n가정 ‘$x=0$이고 $y=0$’의 부정은 ‘$x\\ne 0$ 또는 $y\\ne 0$’이다.\n따라서 구하는 대우는 ‘$x^2+y^2\\ne 0$이면 $x\\ne 0$ 또는 $y\\ne 0$이다.’이다.",
    "questionPlan": {
      "reason": "‘이고’가 포함된 조건명제의 대우에서 ‘이고’가 ‘또는’으로 부정됨을 확인하는 순수 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "결론 부정과 가정 부정의 ‘이고→또는’ 변환으로 대우 명제를 구하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 등식 명제의 대우에서 ‘이고’의 부정(‘또는’)을 정확히 다루는 합성 명제의 대우로 발전시켰다.",
    "primaryMethod": "결론과 가정의 순서를 바꾸어 부정하면서 ‘이고’를 ‘또는’으로 바꾼다.",
    "decisiveStep": "‘$x^2+y^2\\ne 0$이면 $x\\ne 0$ 또는 $y\\ne 0$이다.’를 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "이차함수의 평행이동",
      "꼭짓점"
    ],
    "content": "포물선 $y=2x^2-8x+11$을 $x$축의 방향으로 $k$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 포물선의 꼭짓점이 직선 $y=-2x+1$ 위에 있을 때, 상수 $k$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "포물선 $y=2x^2-8x+11=2(x-2)^2+3$의 꼭짓점의 좌표는 $(2, 3)$이다.\n이를 $x$축의 방향으로 $k$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 포물선의 꼭짓점은\n$$(2+k,\\ 3-2)=(2+k,\\ 1)$$\n이다. 이 점이 직선 $y=-2x+1$ 위에 있으므로\n$$1=-2(2+k)+1 \\implies -2(2+k)=0 \\implies k=-2$$",
    "questionPlan": {
      "reason": "포물선의 꼭짓점을 평행이동한 뒤 주어진 직선 위에 놓이도록 x축 이동량 k를 구하는 순수 도형 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식으로 꼭짓점 (2,3)을 찾고 이동 후 점 (2+k, 1)을 직선에 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 이동량 대신 $x$축 이동량 $k$를 미지수로 두고 직선 $y=-2x+1$ 조건과 결합했다.",
    "primaryMethod": "원래 포물선의 꼭짓점 $(2, 3)$을 $(2+k, 1)$로 평행이동한다.",
    "decisiveStep": "$(2+k, 1)$을 $y=-2x+1$에 대입해 $k=-2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "부분집합의 개수",
      "진부분집합"
    ],
    "content": "집합 $A$가 $20$의 양의 약수 전체의 집합일 때, $A$의 진부분집합 중 적어도 한 개의 소수를 원소로 갖는 집합의 개수는? [4.2점]",
    "choices": [
      "$45$",
      "$47$",
      "$48$",
      "$56$",
      "$63$"
    ],
    "answer": "②",
    "solution": "집합 $A=\\{1, 2, 4, 5, 10, 20\\}$의 원소는 $6$개이고, 이 중 소수는 $2, 5$의 $2$개, 소수가 아닌 원소는 $1, 4, 10, 20$의 $4$개이다.\n$A$의 진부분집합의 개수는 $2^6-1=63$개이다.\n소수를 하나도 포함하지 않는 진부분집합은 $\\{1, 4, 10, 20\\}$의 부분집합과 같으므로 그 개수는 $2^4=16$개이다.\n따라서 구하는 집합의 개수는\n$$63-16=47$$",
    "questionPlan": {
      "reason": "20의 양의 약수 집합에서 진부분집합 중 적어도 한 개의 소수를 포함하는 부분집합의 개수를 여사건으로 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 진부분집합 63개에서 소수 2, 5를 제외한 4개 원소의 부분집합 16개를 빼는 순수 조합·집합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분집합 중 짝수 포함 개수에서 ‘진부분집합’ 제한과 ‘소수’ 포함 조건으로 여사건 대상을 바꾸었다.",
    "primaryMethod": "전체 진부분집합 $2^6-1=63$개에서 소수 $2, 5$를 제외하고 만든 부분집합 $2^4=16$개를 뺀다.",
    "decisiveStep": "$63-16=47$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합",
    "tags": [
      "집합의 연산",
      "배수 집합"
    ],
    "content": "전체집합 $U$는 자연수 전체의 집합이다. 원소의 개수가 $4$인 $U$의 부분집합 $A$와 $1$이 아닌 자연수 $k$에 대하여 $B=\\{ka\\mid a\\in A\\}$라 하자. $A\\cap B=\\{3, 15\\}$일 때, 집합 $A\\cup B$의 모든 원소의 합은? [4.2점]",
    "choices": [
      "$78$",
      "$64$",
      "$54$",
      "$48$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$A\\cap B=\\{3, 15\\}$이므로 $3\\in B$이고 $15\\in B$이다.\n따라서 $\\dfrac{3}{k}\\in A$이고 $\\dfrac{15}{k}\\in A$이어야 하며, $k$는 $1$이 아닌 자연수이므로 $k=3$이다.\n그러면 $1\\in A$이고 $5\\in A$이며, $3, 15\\in A$이므로 원소가 $4$개인 집합 $A$는\n$$A=\\{1, 3, 5, 15\\}$$\n이다. 따라서 $B=\\{3a\\mid a\\in A\\}=\\{3, 9, 15, 45\\}$이므로\n$$A\\cup B=\\{1, 3, 5, 9, 15, 45\\}$$\n이다. 그러므로 모든 원소의 합은 $1+3+5+9+15+45=78$이다.",
    "questionPlan": {
      "reason": "원소의 상수배 집합 B와 교집합 {3, 15}로부터 배수 k=3과 집합 A, B를 복원해 합집합의 원소 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3/k가 자연수이므로 k=3을 유일 결정해 A={1,3,5,15}와 B={3,9,15,45}의 합집합 원소를 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "목표를 $B-A$의 원소 합에서 $A\\cup B$의 모든 원소의 합으로 확장하고 소수 원소 $3$으로 $k=3$을 결정하게 했다.",
    "primaryMethod": "$3\\in B$와 $k>1$에서 $k=3$을 구해 $A=\\{1, 3, 5, 15\\}$를 확정한다.",
    "decisiveStep": "$A\\cup B=\\{1, 3, 5, 9, 15, 45\\}$의 합 $78$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-086",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "필요조건",
      "충분조건"
    ],
    "content": "두 실수 $a, b$에 대하여 다음 중 조건 $p$가 조건 $q$이기 위한 필요조건이지만 충분조건이 아닌 것은? [4.2점]",
    "choices": [
      "$p: a=0\\text{이고 }b=0$, $q: a^2+b^2=0$",
      "$p: a>0\\text{이고 }b>0$, $q: ab>0$",
      "$p: a=b$, $q: a^2=b^2$",
      "$p: ab=0$, $q: a^2+b^2=0$",
      "$p: |a+b|=|a-b|$, $q: ab=0$"
    ],
    "answer": "④",
    "solution": "① $a=0\\text{이고 }b=0 \\iff a^2+b^2=0$이므로 필요충분조건이다.\n② $p\\Rightarrow q$는 참이지만 $a=-1, b=-1$일 때 $q\\not\\Rightarrow p$이므로 충분조건이지만 필요조건이 아니다.\n③ $p\\Rightarrow q$는 참이지만 $a=1, b=-1$일 때 $q\\not\\Rightarrow p$이므로 충분조건이지만 필요조건이 아니다.\n④ $a^2+b^2=0\\Rightarrow a=b=0\\Rightarrow ab=0$이므로 $q\\Rightarrow p$는 참이다. 그러나 $a=1, b=0$일 때 $p\\not\\Rightarrow q$이므로 필요조건이지만 충분조건이 아니다.\n⑤ $|a+b|=|a-b|$의 양변을 제곱하면 $4ab=0$, 즉 $ab=0$이므로 필요충분조건이다.\n따라서 구하는 것은 ④이다.",
    "questionPlan": {
      "reason": "두 실수 조건 쌍 중 p가 q이기 위한 필요조건이지만 충분조건이 아닌 것을 판별하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선지의 역방향과 정방향 함의를 반례와 동치식으로 점검해 q⇒p만 참인 ④를 고르는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "충분조건이지만 필요조건이 아닌 것 찾기에서 필요조건이지만 충분조건이 아닌 것 찾기로 방향을 전환했다.",
    "primaryMethod": "다섯 선지에서 $q\\Rightarrow p$는 참이고 $p\\Rightarrow q$는 거짓인 것을 찾는다.",
    "decisiveStep": "④에서 $a^2+b^2=0\\Rightarrow ab=0$은 참이고 반례 $a=1, b=0$으로 역이 거짓임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "대우법",
      "명제의 증명"
    ],
    "content": "다음은 자연수 $n$에 대하여 명제 ‘$n^2$이 $3$의 배수이면 $n$도 $3$의 배수이다.’가 참임을 (가)을(를) 이용하여 증명하는 과정이다. (가), (나), (다)에 들어갈 말로 옳은 것은? [4.2점]<br>[증명] 주어진 명제의 대우 ‘$n$이 $3$의 배수가 아니면 $n^2$도 $3$의 배수가 아니다.’가 참임을 보이자.<br>$n$이 $3$의 배수가 아니므로 $n=3k-2$ 또는 $n=$(나) ($k$는 자연수)로 놓을 수 있다.<br>(1) $n=3k-2$일 때: $n^2=(3k-2)^2=3(3k^2-4k+1)+1$이므로 $3$의 배수가 아니다.<br>(2) $n=$(나)일 때: $n^2=3($(다)$)+1$이므로 $3$의 배수가 아니다.<br>따라서 대우가 참이므로 주어진 명제도 참이다.",
    "choices": [
      "대우법, $3k-1$, $3k^2-2k+1$",
      "대우법, $3k-1$, $3k^2-2k$",
      "대우법, $3k+1$, $3k^2+2k$",
      "귀류법, $3k-1$, $3k^2-2k$",
      "귀류법, $3k-2$, $3k^2-4k+1$"
    ],
    "answer": "②",
    "solution": "주어진 명제의 대우가 참임을 보여 원래 명제가 참임을 증명하는 방법이므로 (가)는 ‘대우법’이다.\n자연수 $n$이 $3$의 배수가 아니면 자연수 $k$에 대하여 $n=3k-2$ 또는 $n=3k-1$이므로 (나)는 ‘$3k-1$’이다.\n$n=3k-1$을 제곱하면\n$$n^2=(3k-1)^2=9k^2-6k+1=3(3k^2-2k)+1$$\n이므로 (다)는 ‘$3k^2-2k$’이다.",
    "questionPlan": {
      "reason": "대우법을 이용해 자연수 제곱의 3의 배수 성질을 증명하는 빈칸 추론 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우 문장으로부터 대우법을 확인하고 (3k-1)^2을 전개해 3(3k^2-2k)+1을 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "귀류법 빈칸 증명을 대우법 빈칸 증명으로 전환해 두 증명법의 차이를 구별하게 했다.",
    "primaryMethod": "대우 명제를 이용하므로 (가)는 대우법, 나머지 자연수 형태 (나)는 $3k-1$이다.",
    "decisiveStep": "$(3k-1)^2=3(3k^2-2k)+1$에서 (다)를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "점대칭",
      "직선의 대칭이동"
    ],
    "content": "$a^2+b^2+4a-2b+5=0$을 만족시키는 실수 $a, b$에 대하여 직선 $y=4x-3$을 점 $(a, b)$에 대하여 대칭이동한 직선의 방정식은? [4.4점]",
    "choices": [
      "$4x-y+21=0$",
      "$4x-y-21=0$",
      "$4x+y+21=0$",
      "$4x-y+15=0$",
      "$4x+y-15=0$"
    ],
    "answer": "①",
    "solution": "주어진 식을 변형하면\n$$(a+2)^2+(b-1)^2=0$$\n이고 $a, b$가 실수이므로 $a=-2$, $b=1$이다.\n직선 $y=4x-3$을 점 $(-2, 1)$에 대하여 대칭이동한 직선 위의 점을 $(x, y)$라 하면, 대칭이동 전의 점 $(2(-2)-x,\\ 2(1)-y)=(-4-x,\\ 2-y)$가 직선 $y=4x-3$ 위에 있어야 하므로\n$$2-y=4(-4-x)-3=-4x-19$$\n$$4x-y+21=0$$",
    "questionPlan": {
      "reason": "제곱합이 0인 조건에서 대칭 중심 (-2, 1)을 구한 뒤 직선을 점대칭 이동한 방정식을 구하는 순수 도형 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식으로 a=-2, b=1을 구하고 점대칭 변환 (-4-x, 2-y)를 직선에 대입하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호와 상수를 이항한 $a^2+b^2+4a-2b+5=0$에서 제곱합 0으로 대칭 중심 $(-2, 1)$을 먼저 결정하게 했다.",
    "primaryMethod": "$(a+2)^2+(b-1)^2=0$에서 $a=-2, b=1$을 구한다.",
    "decisiveStep": "$(-4-x, 2-y)$를 $y=4x-3$에 대입해 $4x-y+21=0$을 얻는다.",
    "crossConceptKeys": [
      "CC_REAL_SQ_ZERO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-076",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_BASIC"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합",
    "tags": [
      "대칭차집합",
      "전체집합의 상한"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $n(U)=9$, $n(A)=6$, $n((A\\cup B)-(A\\cap B))=4$일 때, 가능한 모든 $n(B)$의 값의 합은? [4.4점]",
    "choices": [
      "$12$",
      "$18$",
      "$20$",
      "$24$",
      "$30$"
    ],
    "answer": "③",
    "solution": "$x=n(A-B)$, $y=n(B-A)$라 하면 $n(A-B)+n(B-A)=4$이므로 $x+y=4$ ($0\\le x\\le 4$)이다.\n이때 $n(A\\cap B)=6-x$이므로\n$$n(B)=n(A\\cap B)+n(B-A)=(6-x)+(4-x)=10-2x$$\n이다. 한편 $n(A\\cup B)=n(A)+n(B-A)=6+(4-x)=10-x\\le n(U)=9$이어야 하므로\n$$x\\ge 1$$\n이다. 따라서 $x=1, 2, 3, 4$가 가능하고, 이때 $n(B)$의 값은 각각 $8, 6, 4, 2$이다.\n그러므로 가능한 모든 $n(B)$의 값의 합은 $8+6+4+2=20$이다.",
    "questionPlan": {
      "reason": "전체집합 크기 상한 n(U)=9가 주어졌을 때 대칭차집합 크기로 가능한 n(B) 값들의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A∪B)=10-x<=9 조건으로 x=0을 배제하고 x=1..4에 대한 n(B)=10-2x를 합하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무제한 전체집합 조건에 $n(U)=9$ 상한을 추가해 $n(A\\cup B)\\le 9$로 $x=0$을 걸러내게 했다.",
    "primaryMethod": "$x=n(A-B)$로 두어 $n(B)=10-2x$와 $n(A\\cup B)=10-x\\le 9$를 세운다.",
    "decisiveStep": "$x=1, 2, 3, 4$에 대응하는 $n(B)=8, 6, 4, 2$의 합 $20$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_U"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "진리집합",
      "명제의 참과 거짓"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 부분집합 $P, Q, R$이 각각 세 조건 $p, q, r$의 진리집합이라 하자. $P\\cup Q^C=U$, $P\\cap R=\\varnothing$이 성립할 때, &lt;보기&gt; 중 항상 옳은 것의 개수는? [4.4점]<br>ㄱ. 명제 $q\\to p$는 참이다.<br>ㄴ. 명제 $p\\to r$는 참이다.<br>ㄷ. 명제 $q\\to p$가 참이면 $P\\subset Q$이다.<br>ㄹ. $P\\cup R=U$<br>ㅁ. 명제 $\\sim q\\to r$는 참이다.",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$P\\cup Q^C=U$의 양변에 여집합을 취하면 $P^C\\cap Q=\\varnothing$, 즉 $Q-P=\\varnothing$이므로 $Q\\subset P$이다.\n또한 $P\\cap R=\\varnothing$이므로 $R\\subset P^C$이다.\nㄱ. $Q\\subset P$이므로 명제 $q\\to p$는 참이다. (참)\nㄴ. $P\\cap R=\\varnothing$이고 $P, R$이 공집합이 아니므로 $P\\not\\subset R$이다. 따라서 거짓이다.\nㄷ, ㄹ, ㅁ은 $U=\\{1,2,3,4\\}$, $P=\\{1,2\\}$, $Q=\\{1\\}$, $R=\\{3\\}$일 때 모두 거짓이다. 실제로 $2\\in P-Q$이고 $4$는 $P\\cup R$에 속하지 않으며 $4\\in Q^C$이지만 $4\\notin R$이다.\n따라서 항상 옳은 것은 ㄱ의 $1$개이다.",
    "questionPlan": {
      "reason": "두 집합 관계식 P∪Q^C=U, P∩R=∅으로부터 포함관계를 해석해 다섯 진술 중 참인 것의 개수를 세는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "여집합으로 Q⊂P와 P∩R=∅을 도출한 뒤 ㄱ만 참이고 ㄴ~ㅁ이 거짓임을 확인하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진리집합 관계를 $Q\\subset P$ 방향으로 바꾸고 ㄱ~ㅁ 선지를 재설계해 포함 방향 혼동을 점검하게 했다.",
    "primaryMethod": "$P\\cup Q^C=U$를 $Q\\subset P$로 해석하고 $P\\cap R=\\varnothing$과 함께 각 명제를 판별한다.",
    "decisiveStep": "ㄱ만 참이고 ㄴ, ㄷ, ㄹ, ㅁ이 모두 거짓이므로 $1$개를 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONEMPTY_SUBSET"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합",
    "tags": [
      "멱집합",
      "집합족의 개수"
    ],
    "content": "집합 $A=\\{a, b, c\\}$에 대하여 $P(A)=\\{X\\mid X\\subseteq A\\}$라 하자. 집합 $P(A)$의 부분집합 중 다음 조건을 만족시키는 집합 $T$의 개수는? [4.4점]<br>(가) 집합 $T$의 원소의 개수는 $5$이고, $\\varnothing\\in T$, $A\\in T$이다.<br>(나) 집합 $T$의 임의의 두 원소 $X, Y$에 대하여 $X\\cup Y\\in T$, $X\\cap Y\\in T$이다.",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$12$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$\\varnothing, A\\in T$이므로 $T$는 $\\varnothing$과 $A$를 제외한 나머지 $6$개의 부분집합 중 $3$개를 더 원소로 가져야 한다.\n원소의 개수가 $1$인 부분집합을 $S_1$, $2$인 부분집합을 $S_2$라 할 때, $3$개의 원소를 고르는 경우를 나누면 다음과 같다.\n(1) $S_1$에서 $3$개를 고르는 경우: 두 원소의 합집합이 원소 $2$개짜리 집합이 되어 $T$에 포함되어야 하므로 불가능하다.\n(2) $S_1$에서 $2$개, $S_2$에서 $1$개를 고르는 경우: 고른 두 원소 $\\{x\\}, \\{y\\}$의 합집합 $\\{x, y\\}$가 $S_2$의 원소와 같아야 하므로, $S_1$에서 $2$개를 고르면 나머지 $1$개가 자동 결정된다. 따라서 $\\binom{3}{2}=3$가지이다.\n(3) $S_1$에서 $1$개, $S_2$에서 $2$개를 고르는 경우: 고른 두 원소 $\\{x, y\\}, \\{x, z\\}$의 교집합 $\\{x\\}$가 $S_1$의 원소와 같아야 하므로, $S_2$에서 $2$개를 고르면 나머지 $1$개가 자동 결정된다. 따라서 $\\binom{3}{2}=3$가지이다.\n(4) $S_2$에서 $3$개를 고르는 경우: 두 원소의 교집합이 원소 $1$개짜리 집합이 되어 불가능하다.\n따라서 구하는 집합 $T$의 개수는 $3+3=6$이다.",
    "questionPlan": {
      "reason": "멱집합의 원소 5개짜리 부분집합 중 합집합과 교집합에 닫혀 있는 집합 T의 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소 개수 1과 2인 집합의 선택 개수로 케이스를 나누어 닫힘 성질을 만족하는 3+3=6가지를 세는 순수 조합·집합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 개수 조건을 $n(T)=5$ 및 $\\varnothing, A\\in T$로 바꾸어 원소 크기별 케이스 분류로 $6$가지를 도출하게 했다.",
    "primaryMethod": "$\\varnothing, A$를 제외한 나머지 $3$개 원소를 원소 개수 $1$과 $2$의 구성 비율로 케이스 분류한다.",
    "decisiveStep": "(2, 1)형 $3$가지와 (1, 2)형 $3$가지를 합쳐 $6$을 구한다.",
    "crossConceptKeys": [
      "CC_COMBINATION"
    ],
    "conditionKeys": [
      "COND_CLOSED_OP"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "산술평균과 기하평균"
    ],
    "content": "포물선 $y=(x+a)^2-a^2$을 $y$축에 대하여 대칭이동한 포물선을 $y=f(x)$라 하고, 직선 $y=-\\dfrac{10}{a}x$를 $x$축에 대하여 대칭이동한 직선을 $y=g(x)$라 하자. 두 그래프가 서로 다른 두 점 $A, B$에서 만날 때, 선분 $AB$의 중점을 $M$, 점 $M$에서 $y$축에 내린 수선의 발을 $H$라 하자. 양수 $a$에 대하여 선분 $MH$의 길이의 최솟값은? [4.6점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$4$",
      "$2\\sqrt{5}$",
      "$2\\sqrt{6}$",
      "$5$"
    ],
    "answer": "③",
    "solution": "포물선 $y=(x+a)^2-a^2$을 $y$축에 대하여 대칭이동하면\n$$f(x)=(-x+a)^2-a^2=x^2-2ax$$\n이다. 직선 $y=-\\dfrac{10}{a}x$를 $x$축에 대하여 대칭이동하면\n$$g(x)=\\dfrac{10}{a}x$$\n이다. 두 그래프의 교점 $A, B$의 $x$좌표를 $\\alpha, \\beta$라 하면 방정식\n$$x^2-2ax=\\dfrac{10}{a}x \\implies x^2-\\left(2a+\\dfrac{10}{a}\\right)x=0$$\n의 두 근이 $\\alpha, \\beta$이므로 근과 계수의 관계에 의해 $\\alpha+\\beta=2a+\\dfrac{10}{a}$이다.\n따라서 중점 $M$의 $x$좌표는 $\\dfrac{\\alpha+\\beta}{2}=a+\\dfrac{5}{a}>0$이고, 선분 $MH$의 길이는 $a+\\dfrac{5}{a}$와 같다.\n$a>0$이므로 산술평균과 기하평균의 관계에 의하여\n$$\\overline{MH}=a+\\dfrac{5}{a}\\ge 2\\sqrt{a\\cdot\\dfrac{5}{a}}=2\\sqrt{5}$$\n(단, 등호는 $a=\\sqrt{5}$일 때 성립)이므로 구하는 최솟값은 $2\\sqrt{5}$이다.",
    "questionPlan": {
      "reason": "대칭이동한 포물선과 직선의 두 교점 중점에서 y축까지 거리의 최솟값을 산술·기하 평균으로 구하는 순수 도형·부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 x좌표가 a+5/a임을 근과 계수의 관계로 구한 뒤 산술·기하 부등식으로 최솟값 2√5를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 $a$의 값을 구하던 목표를 선분 $MH$ 길이의 최솟값 자체($2\\sqrt{5}$)를 구하는 목표로 전환했다.",
    "primaryMethod": "$f(x)=x^2-2ax$와 $g(x)=\\dfrac{10}{a}x$의 교점 중점 $x$좌표 $a+\\dfrac{5}{a}$를 구한다.",
    "decisiveStep": "$a+\\dfrac{5}{a}\\ge 2\\sqrt{5}$에서 선분 $MH$ 길이의 최솟값 $2\\sqrt{5}$를 얻는다.",
    "crossConceptKeys": [
      "CC_AM_GM",
      "CC_VIETA"
    ],
    "conditionKeys": [
      "COND_POSITIVE_A"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-076",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_BASIC"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 함수",
    "tags": [
      "이차함수",
      "원의 접선"
    ],
    "content": "이차함수 $y=f(x)$가 있다. 중심이 함수 $y=f(x)$의 그래프 위에 있고 반지름의 길이가 $3$인 원 중에서, 원을 $x$축과 $y$축의 방향으로 각각 $m$만큼 평행이동한 원이 $x$축과 $y$축에 동시에 접하도록 하는 실수 $m$이 한 개 이상 존재하는 원의 중심은 서로 다른 세 개이다. 이 중심들의 $x$좌표를 $x_1<x_2<x_3$이라 할 때 $x_1=0$, $x_1+x_2+x_3=9$이고, $x_1\\le x\\le x_3$에서 $f(x)$의 최솟값이 $0$보다 클 때, $3f(1)$의 값은? [4.8점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "③",
    "solution": "중심이 $(a, f(a))$이고 반지름의 길이가 $3$인 원을 $x$축, $y$축의 방향으로 각각 $m$만큼 평행이동한 원의 중심은 $(a+m, f(a)+m)$이다.\n이 원이 $x$축과 $y$축에 동시에 접하려면 $|a+m|=3$이고 $|f(a)+m|=3$이어야 하므로\n$$a+m=\\pm 3,\\quad f(a)+m=\\pm 3$$\n두 식을 빼면 $f(a)-a$의 값은 $-6, 0, 6$ 중 하나이다.\n즉, 포물선 $y=f(x)$가 세 직선 $y=x-6$, $y=x$, $y=x+6$과 만나는 교점의 총 개수가 $3$개이다.\n이차함수 $h(x)=f(x)-x$의 그래프에서 세 수평선 $y=-6,0,6$과의 교점은 대칭축을 기준으로 짝을 이룬다. 교점이 모두 세 개이려면 한 직선이 꼭짓점을 지나고 다른 한 직선만 두 점에서 만나야 한다. 따라서 꼭짓점의 높이는 $0$이고 그 $x$좌표는 $x_2$이다.\n$x_1=0$이고 $h(0)=f(0)>0$이므로 $h(0)=6$이다. 그러므로 $y=f(x)$는 아래로 볼록해야 하고, 직선 $y=x$에 $x=x_2$에서 접하고 직선 $y=x+6$과 서로 다른 두 점 $x=x_1, x_3$에서 만나며 직선 $y=x-6$과는 만나지 않는다.\n따라서 $f(x)-x=c(x-x_2)^2$ ($c>0$)로 놓을 수 있고, $f(x)-x=6$의 두 근이 $x_1, x_3$이므로\n$$x_1+x_3=2x_2 \\implies x_1+x_2+x_3=3x_2=9 \\implies x_2=3$$\n이다. 또한 $x_1=0$을 $c(x-3)^2=6$에 대입하면 $9c=6$, 즉 $c=\\dfrac{2}{3}$이다.\n따라서 $f(x)=\\dfrac{2}{3}(x-3)^2+x$이고($[0, 6]$에서 최솟값 $\\dfrac{21}{8}>0$ 성립),\n$$3f(1)=3\\left(\\dfrac{2}{3}(1-3)^2+1\\right)=3\\left(\\dfrac{8}{3}+1\\right)=11$$",
    "questionPlan": {
      "reason": "평행이동한 원이 두 좌표축에 동시에 접할 중심 개수 3개 조건으로부터 이차함수를 결정하는 순수 도형·함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심의 x, y좌표 차 f(a)-a가 -6, 0, 6임을 유도해 세 직선과의 교점이 3개 되도록 f(x)를 결정하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $3$, 세 중심의 $x$좌표 합을 $9$로 바꾸고 구하는 목표를 $3f(1)$로 새로 설정했다.",
    "primaryMethod": "$|a+m|=|f(a)+m|=3$에서 $f(a)-a\\in\\{-6, 0, 6\\}$임을 도출한다.",
    "decisiveStep": "$f(x)-x=c(x-x_2)^2$과 $x_1=0, 3x_2=9$로 $c=\\dfrac{2}{3}$을 구해 $3f(1)=11$을 계산한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT",
      "CC_QUAD_TANGENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE_MIN"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "최단 거리"
    ],
    "content": "[단답형 1] 좌표평면 위에 세 점 $A(-1, 3)$, $B(0, 3)$, $C(-2, 12)$와 직선 $y=x$ 위의 두 점 $P, Q$가 있다. $\\overline{AP}+\\overline{PB}+\\overline{BQ}+\\overline{QC}$의 최솟값을 구하시오. [4점]",
    "choices": [],
    "answer": "$18$",
    "solution": "세 점 $A, B, C$는 모두 직선 $y=x$의 위쪽($y>x$)에 있다.\n점 $A(-1, 3)$을 직선 $y=x$에 대하여 대칭이동한 점을 $A'(3, -1)$이라 하면 $\\overline{AP}=\\overline{A'P}$이므로\n$$\\overline{AP}+\\overline{PB}=\\overline{A'P}+\\overline{PB}\\ge \\overline{A'B}=\\sqrt{(0-3)^2+(3-(-1))^2}=\\sqrt{9+16}=5$$\n이다. 또한 점 $B(0, 3)$을 직선 $y=x$에 대하여 대칭이동한 점을 $B'(3, 0)$이라 하면 $\\overline{BQ}=\\overline{B'Q}$이므로\n$$\\overline{BQ}+\\overline{QC}=\\overline{B'Q}+\\overline{QC}\\ge \\overline{B'C}=\\sqrt{(-2-3)^2+(12-0)^2}=\\sqrt{25+144}=13$$\n이다. 따라서 구하는 최솟값은 $5+13=18$이다.",
    "questionPlan": {
      "reason": "직선 y=x 위의 두 점 P, Q를 경유하는 두 꺾인 선분의 길이 합의 최솟값을 대칭이동으로 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A와 B를 y=x에 대칭이동한 A', B'을 구해 두 선분 길이 5와 13을 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 최솟값 대신 직각삼각형 피타고라스 수 $(3,4,5)$와 $(5,12,13)$이 결합된 정수 최솟값 $18$로 재구성했다.",
    "primaryMethod": "$A$와 $B$를 직선 $y=x$에 대칭이동한 $A'(3,-1), B'(3,0)$을 구한다.",
    "decisiveStep": "$\\overline{A'B}=5$와 $\\overline{B'C}=13$을 더해 최솟값 $18$을 얻는다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합",
    "tags": [
      "집합의 연산",
      "최솟값"
    ],
    "content": "[단답형 2] 전체집합 $U$는 자연수 전체의 집합이다. 세 부분집합 $A, B, C$가 $n(A)=3$, $B=\\{1, 2, \\ldots, k\\}$, $C=\\{2, 4, 6, 8\\}$이고 $A\\cap C\\ne\\varnothing$, $(A-B)-C=\\varnothing$을 만족시킨다. 집합 $A$의 모든 원소의 합이 $26$이 되도록 하는 자연수 $k$의 최솟값을 구하시오. [5점]",
    "choices": [],
    "answer": "$11$",
    "solution": "$(A-B)-C=A-(B\\cup C)=\\varnothing$이므로 $A\\subset B\\cup C$이다.\n$A=\\{a_1, a_2, a_3\\}$ ($a_1<a_2<a_3$)라 하면 $a_1+a_2+a_3=26$이다.\n만약 $k\\le 10$이면 $B\\cup C\\subset \\{1, 2, \\ldots, 10\\}$이다. 이 집합의 서로 다른 세 원소의 합이 $26$ 이상이 되려면 $\\{7, 9, 10\\}$(합 $26$) 또는 $\\{8, 9, 10\\}$(합 $27$)뿐인데, $\\{7, 9, 10\\}$은 $C=\\{2, 4, 6, 8\\}$과의 교집합이 공집합이므로 $A\\cap C\\ne\\varnothing$에 모순이고, $\\{8, 9, 10\\}$은 합이 $27\\ne 26$이다.\n따라서 $k\\ge 11$이어야 한다.\n$k=11$일 때, $A=\\{7, 8, 11\\}$(또는 $\\{6, 9, 11\\}$)으로 잡으면 $A\\cap C=\\{8\\}\\ne\\varnothing$, $A\\subset B\\cup C$, 원소 합 $7+8+11=26$을 모두 만족시킨다.\n그러므로 자연수 $k$의 최솟값은 $11$이다.",
    "questionPlan": {
      "reason": "포함관계 A⊂B∪C와 교집합 비공집합 조건, 원소 합 26을 만족시키는 자연수 k의 최솟값을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "k<=10일 때 합 26인 {7,9,10}이 A∩C≠∅에 모순임을 보여 k>=11과 가능 예시 {7,8,11}을 제시하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 집합 $C$를 짝수 집합 $\\{2,4,6,8\\}$로 바꾸어 $k=10$에서 유일한 합 $26$ 조합 $\\{7,9,10\\}$이 $A\\cap C\\ne\\varnothing$에 걸리도록 설계했다.",
    "primaryMethod": "$k\\le 10$에서 합이 $26$인 세 수 $\\{7, 9, 10\\}$이 $C$와 서로소여서 탈락함을 보인다.",
    "decisiveStep": "$k=11$일 때 $A=\\{7, 8, 11\\}$이 모든 조건을 만족시킴을 확인해 최솟값 $11$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "충분조건과 필요조건",
      "이차부등식"
    ],
    "content": "[서술형 1] 실수 $x$에 대하여 세 조건 $p, q, r$이 $p: x^2-2x-k^2-2k>0$, $q: |x-1|<3$, $r: x\\le -6$이다. $q$는 $\\sim p$이기 위한 충분조건이고, $p$는 $r$이기 위한 필요조건이 되도록 하는 모든 자연수 $k$의 값의 합을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$14$",
    "solution": "세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하자.\n$p: (x+k)(x-(k+2))>0$이고 $k$는 자연수이므로 $-k<k+2$이다.\n따라서\n$$P=\\{x\\mid x<-k\\text{ 또는 }x>k+2\\},\\quad P^C=\\{x\\mid -k\\le x\\le k+2\\}$$\n$$Q=\\{x\\mid -2<x<4\\},\\quad R=\\{x\\mid x\\le -6\\}$$\n이다.\n(1) $q$는 $\\sim p$이기 위한 충분조건이므로 $Q\\subset P^C$이어야 한다. 따라서\n$$-k\\le -2 \\quad \\text{이고} \\quad 4\\le k+2 \\implies k\\ge 2$$\n(2) $p$는 $r$이기 위한 필요조건이므로 $R\\subset P$이어야 한다. $R=\\{x\\mid x\\le -6\\}$이므로\n$$-6<-k \\implies k<6$$\n이다.\n(1), (2)에 의해 $2\\le k<6$이므로 자연수 $k$는 $2, 3, 4, 5$이다.\n따라서 모든 자연수 $k$의 값의 합은 $2+3+4+5=14$이다.",
    "questionPlan": {
      "reason": "이차부등식과 절댓값 부등식 조건의 충분·필요조건 포함관계로부터 자연수 k의 합을 구하는 순수 명제·부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "Q⊂P^C와 R⊂P의 수직선 포함조건을 부등식으로 풀어 2<=k<6의 자연수 합 14를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 $p$의 축을 $x=1$로 옮기고 $q$를 평행이동된 절댓값 $|x-1|<3$으로 바꾸어 경계 비교를 재구성했다.",
    "primaryMethod": "$P^C=\\{x\\mid -k\\le x\\le k+2\\}$와 $Q=\\{x\\mid -2<x<4\\}$, $R=\\{x\\mid x\\le -6\\}$을 구한다.",
    "decisiveStep": "$Q\\subset P^C$($k\\ge 2$)와 $R\\subset P$($k<6$)에서 자연수 $2, 3, 4, 5$의 합 $14$를 얻는다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQ",
      "CC_ABS_INEQ"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "도형의 방정식",
    "tags": [
      "원과 직선",
      "대칭이동"
    ],
    "content": "[서술형 2] 좌표평면에서 중심이 원점 $O$이고 반지름의 길이가 $8$인 원에 중심이 $(4, 0)$이고 반지름의 길이가 $4$인 아래 반원($y\\le 0$)이 접해 있는 도형을 $C_1$이라 하자. 도형 $C_1$을 원점에 대하여 대칭이동한 도형을 $C_2$라 하자. 도형 $C_1$ 위의 모든 점의 집합을 $A$, 도형 $C_2$ 위의 모든 점의 집합을 $B$, 직선 $y=a(x-4)$ 위의 모든 점의 집합을 $C$라 하자. $f(a)=n((A\\cup B)\\cap C)$일 때, 함수 $f(a)$를 구하는 과정을 서술하시오. (단, $a$는 실수이다.) [10점]",
    "choices": [],
    "answer": "$f(a)=\\begin{cases}3&\\left(a<-\\dfrac{\\sqrt{3}}{3}\\right)\\\\ 4&\\left(a=-\\dfrac{\\sqrt{3}}{3}\\right)\\\\ 5&\\left(-\\dfrac{\\sqrt{3}}{3}<a<0\\right)\\\\ 3&(a\\ge 0)\\end{cases}$",
    "solution": "도형 $C_1$은 원 $x^2+y^2=64$와 아래 반원 $(x-4)^2+y^2=16$ ($y\\le 0$)으로 이루어져 있고,\n도형 $C_2$는 $C_1$을 원점 대칭한 도형이므로 원 $x^2+y^2=64$와 위 반원 $(x+4)^2+y^2=16$ ($y\\ge 0$)으로 이루어져 있다.\n따라서 $A\\cup B$는 큰 원 $x^2+y^2=64$, 아래 반원 $(x-4)^2+y^2=16$ ($y\\le 0$), 위 반원 $(x+4)^2+y^2=16$ ($y\\ge 0$)의 합집합이다.\n직선 $C: y=a(x-4)$, 즉 $ax-y-4a=0$은 큰 원 내부의 점 $(4, 0)$을 지나므로 큰 원 $x^2+y^2=64$와는 $a$의 값에 관계없이 항상 서로 다른 $2$점에서 만난다.\n(1) $a=0$일 때: 직선은 $y=0$($x$축)이므로 $A\\cup B$와 세 점 $(-8, 0), (0, 0), (8, 0)$에서 만나 $f(0)=3$이다.\n(2) $a>0$일 때: 직선 $y=a(x-4)$는 $x<4$에서 $y<0$이므로 아래 반원과 $1$점에서 만나고($0<x<4$), $x\\le 0$에서는 $y<0$이므로 위 반원($y\\ge 0$)과는 만나지 않는다. 따라서 $f(a)=2+1+0=3$이다.\n(3) $a<0$일 때: 직선 $y=a(x-4)$는 $x>4$에서 $y<0$이므로 아래 반원과 $1$점에서 만나고($4<x<8$), $x<0$에서는 $y>0$이다.\n위 반원의 중심 $(-4, 0)$과 직선 $ax-y-4a=0$ 사이의 거리 $d$는\n$$d=\\dfrac{|-4a-0-4a|}{\\sqrt{a^2+1}}=\\dfrac{-8a}{\\sqrt{a^2+1}}$$\n이다. 이 거리 $d$와 반지름 $4$를 비교하면 ($a<0$):\n- $d=4 \\iff -8a=4\\sqrt{a^2+1} \\iff 4a^2=a^2+1 \\iff a=-\\dfrac{\\sqrt{3}}{3}$일 때: 위 반원에 접하여 $1$점에서 만나므로 $f(a)=2+1+1=4$이다.\n- $d<4 \\iff -\\dfrac{\\sqrt{3}}{3}<a<0$일 때: $x=0$과 $x=-8$에서 직선 위의 점이 모두 원 밖에 있으므로 위 반원과 $2$점에서 만나 $f(a)=2+1+2=5$이다.\n- $d>4 \\iff a<-\\dfrac{\\sqrt{3}}{3}$일 때: 위 반원과 만나지 않으므로 $f(a)=2+1+0=3$이다.\n따라서\n$$f(a)=\\begin{cases}3&\\left(a<-\\dfrac{\\sqrt{3}}{3}\\right)\\\\ 4&\\left(a=-\\dfrac{\\sqrt{3}}{3}\\right)\\\\ 5&\\left(-\\dfrac{\\sqrt{3}}{3}<a<0\\right)\\\\ 3&(a\\ge 0)\\end{cases}$$",
    "questionPlan": {
      "reason": "큰 원과 원점 대칭인 두 반원의 합집합과 정점 (4, 0)을 지나는 직선의 교점 개수를 기울기 a에 따라 구하는 순수 좌표기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "큰 원 2교점 고정 후 x축·기울기 부호와 중심 (-4,0)까지의 거리 d와 반지름 4를 비교해 구간별 교점 수를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $8, 4$로 키우고 반원 방향을 아래·위로 반전하며 정점 $(4, 0)$으로 기울기 $a$ 부호 구간까지 반전시켰다.",
    "primaryMethod": "큰 원 $2$교점과 $(4, 0)$ 중심 아래 반원의 $1$교점을 분리한 뒤 위 반원과의 거리 $d=\\dfrac{-8a}{\\sqrt{a^2+1}}$를 $4$와 비교한다.",
    "decisiveStep": "$a<0$에서 $d=4$가 되는 경계 $a=-\\dfrac{\\sqrt{3}}{3}$을 기준으로 구간별 교점 수 $3, 4, 5$를 구한다.",
    "crossConceptKeys": [
      "CC_ORIGIN_REFLECT",
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_REAL_SLOPE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  }
];
