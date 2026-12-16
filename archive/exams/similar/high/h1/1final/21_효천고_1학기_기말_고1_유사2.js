window.examTitle = "21_효천고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2021 효천고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_효천고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/21_효천고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    5,
    2,
    2,
    3,
    1,
    4,
    3,
    1,
    3,
    2,
    1,
    4,
    4,
    5,
    3,
    5,
    4
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "수직선 위 두 점 사이의 거리",
    "tags": [
      "평면좌표",
      "수직선",
      "거리"
    ],
    "content": "수직선 위의 두 점 $A(-3)$, $B(a)$ 사이의 거리가 $8$일 때, 양수 $a$의 값은? [5.3점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$11$"
    ],
    "answer": "①",
    "solution": "수직선 위의 두 점 $A(-3)$, $B(a)$ 사이의 거리가 $8$이므로 $|a-(-3)|=|a+3|=8$이다.\n$a+3=8$ 또는 $a+3=-8$에서 $a=5$ 또는 $a=-11$이고, $a>0$이므로 $a=5$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선 위 두 점 사이의 거리 공식에서 양수 좌표 $a$를 역산하는 1단계 문항이다.",
    "primaryMethod": "거리 공식 $|a+3|=8$을 풀어 양수 조건 $a>0$에 맞는 해를 구한다.",
    "decisiveStep": "$|a+3|=8$에서 $a>0$이므로 $a=5$를 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SIGN"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리",
    "tags": [
      "다항식",
      "나머지정리"
    ],
    "content": "다항식 $P(x)=x^3-2x^2+5x+4$를 $x+1$로 나눈 나머지는? [5.2점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의해 $P(x)$를 $x+1$로 나눈 나머지는 $P(-1)$이므로\n$P(-1)=(-1)^3-2(-1)^2+5(-1)+4=-1-2-5+4=-4$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 $x+1$로 나눈 나머지를 $P(-1)$ 대입으로 바로 구하는 1단계 문항이다.",
    "primaryMethod": "나머지정리에 따라 $x=-1$을 대입해 $P(-1)$을 계산한다.",
    "decisiveStep": "$P(-1)=-1-2-5+4=-4$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "한 점과 기울기가 주어진 직선",
    "tags": [
      "직선의방정식",
      "절편"
    ],
    "content": "좌표평면에서 점 $(2, -3)$을 지나고 기울기가 $3$인 직선의 $x$절편은? [5.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "점 $(2, -3)$을 지나고 기울기가 $3$인 직선의 방정식은 $y+3=3(x-2)$, 즉 $y=3x-9$이다.\n$y=0$을 대입하면 $3x-9=0$이므로 $x$절편은 $3$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 점과 기울기로 직선의 방정식을 세운 뒤 $x$절편을 구하는 1단계 문항이다.",
    "primaryMethod": "직선의 방정식 $y=3x-9$를 구하고 $y=0$을 대입해 $x$절편을 찾는다.",
    "decisiveStep": "$y=3x-9$에 $y=0$을 대입해 $x=3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-059",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "연립일차부등식",
    "tags": [
      "연립부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases}2x>4\\\\x-3<3\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [5.0점]",
    "choices": [
      "$9$",
      "$12$",
      "$14$",
      "$15$",
      "$18$"
    ],
    "answer": "②",
    "solution": "첫째 부등식 $2x>4$에서 $x>2$, 둘째 부등식 $x-3<3$에서 $x<6$이다.\n공통 범위는 $2<x<6$이므로 만족시키는 정수 $x$는 $3, 4, 5$이고, 그 합은 $3+4+5=12$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차부등식을 풀어 공통 범위 안의 정수의 합을 구하는 1단계 문항이다.",
    "primaryMethod": "두 부등식에서 $2<x<6$을 구하고 속하는 정수 $3,4,5$를 더한다.",
    "decisiveStep": "$2<x<6$ 안의 정수 $3,4,5$의 합 $12$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "수직 조건을 이용한 원의 접선",
    "tags": [
      "원의방정식",
      "접선",
      "수직조건"
    ],
    "content": "원 $x^2+y^2=5$에 접하고 직선 $x+2y-1=0$에 수직인 직선의 방정식은? [4.9점]",
    "choices": [
      "$y=2x\\pm\\sqrt{5}$",
      "$y=2x\\pm 2\\sqrt{5}$",
      "$y=2x\\pm 5$",
      "$y=-\\dfrac{1}{2}x\\pm\\dfrac{5}{2}$",
      "$y=2x\\pm 5\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "직선 $x+2y-1=0$의 기울기가 $-\\dfrac{1}{2}$이므로 이에 수직인 접선의 기울기는 $m=2$이다.\n원 $x^2+y^2=5$에 접하고 기울기가 $2$인 직선의 방정식은\n$y=2x\\pm\\sqrt{5}\\sqrt{2^2+1}=2x\\pm 5$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건으로 기울기를 먼저 구한 뒤 기울기가 주어진 원의 접선 공식에 대입하는 2단계 문항이다.",
    "primaryMethod": "수직 조건으로 기울기 $m=2$를 구하고 공식 $y=mx\\pm r\\sqrt{m^2+1}$에 대입한다.",
    "decisiveStep": "$r=\\sqrt{5}, m=2$를 대입해 $y=2x\\pm 5$를 얻는다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "두 근의 비가 주어진 이차방정식",
    "tags": [
      "이차방정식",
      "근과계수의관계"
    ],
    "content": "이차방정식 $x^2-4(a-1)x+12=0$의 한 근이 다른 근의 $3$배일 때, 가능한 모든 실수 $a$의 값의 합은? [4.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "두 근을 $\\alpha$, $3\\alpha$ ($\\alpha\\ne 0$)라 하면 근과 계수의 관계에 의해\n$\\alpha+3\\alpha=4(a-1) \\implies 4\\alpha=4(a-1) \\implies a-1=\\alpha$\n$\\alpha\\cdot 3\\alpha=12 \\implies 3\\alpha^2=12 \\implies \\alpha^2=4 \\implies \\alpha=\\pm 2$\n따라서 $a=1+\\alpha$에서 $a=3$ 또는 $a=-1$이므로 모든 실수 $a$의 값의 합은 $3+(-1)=2$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근을 $\\alpha, 3\\alpha$로 두고 근과 계수의 관계를 연립해 모든 실수 $a$의 합을 구하는 3단계 문항이다.",
    "primaryMethod": "두 근을 $\\alpha, 3\\alpha$로 놓고 합과 곱의 식을 연립해 $\\alpha=\\pm 2$를 구한다.",
    "decisiveStep": "$3\\alpha^2=12$에서 $\\alpha=\\pm 2$를 얻어 $a=3, -1$의 합 $2$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수 그래프에 내접하는 직사각형 둘레",
    "tags": [
      "이차함수",
      "최댓값",
      "도형활용"
    ],
    "content": "직사각형 $PQRS$의 두 꼭짓점 $P$, $S$는 이차함수 $y=-x^2+6$의 그래프 위에 있고, 두 꼭짓점 $Q$, $R$는 $x$축 위에 있다. 이 직사각형의 둘레의 길이의 최댓값은? (단, 점 $S$는 제$1$사분면 위의 점이다.) [4.7점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "점 $S$의 좌표를 $(t, -t^2+6)$ ($0<t<\\sqrt{6}$)이라 하면 이차함수의 대칭성에 의해 $P(-t, -t^2+6)$, $Q(-t, 0)$, $R(t, 0)$이다.\n직사각형의 가로 길이는 $2t$, 세로 길이는 $-t^2+6$이므로 둘레의 길이 $L(t)$는\n$L(t)=2(2t-t^2+6)=-2t^2+4t+12=-2(t-1)^2+14$\n$0<1<\\sqrt{6}$이므로 $t=1$일 때 둘레의 길이의 최댓값은 $14$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면 꼭짓점 $S(t, -t^2+6)$을 두고 대칭성으로 직사각형 둘레의 이차함수를 세워 최댓값을 구하는 3단계 문항이다.",
    "primaryMethod": "$S(t, -t^2+6)$ ($0<t<\\sqrt{6}$)에 대해 둘레 $L(t)=-2(t-1)^2+14$의 최댓값을 구한다.",
    "decisiveStep": "축 $t=1$이 정의역 $(0,\\sqrt{6})$ 안에 속함을 확인해 최댓값 $14$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXTREMUM",
      "COND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "절댓값 두 개 포함 일차부등식",
    "tags": [
      "절댓값",
      "일차부등식",
      "정수해"
    ],
    "content": "부등식 $|x-1|+|x+2|\\le 5$를 만족시키는 모든 정수 $x$의 값의 합은? [4.6점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-3$",
      "$0$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$x=-2$, $x=1$을 기준으로 구간을 나누면\n(i) $x<-2$일 때: $-(x-1)-(x+2)\\le 5 \\implies -2x-1\\le 5 \\implies x\\ge -3$이므로 $-3\\le x<-2$\n(ii) $-2\\le x<1$일 때: $-(x-1)+(x+2)\\le 5 \\implies 3\\le 5$이므로 $-2\\le x<1$\n(iii) $x\\ge 1$일 때: $(x-1)+(x+2)\\le 5 \\implies 2x+1\\le 5 \\implies x\\le 2$이므로 $1\\le x\\le 2$\n따라서 해는 $-3\\le x\\le 2$이고, 정수 $x$는 $-3, -2, -1, 0, 1, 2$이므로 합은 $-3$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 두 개의 구간을 나누어 부등식을 풀고 정수 해의 합을 구하는 2단계 문항이다.",
    "primaryMethod": "$x=-2, 1$을 기준으로 세 구간으로 나누어 해 $-3\\le x\\le 2$를 구한다.",
    "decisiveStep": "$-3\\le x\\le 2$에 속한 정수 $-3$부터 $2$까지의 합 $-3$을 구한다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-045",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원 밖의 점 접선 기울기 곱 유도",
    "tags": [
      "원의방정식",
      "접선",
      "판별식"
    ],
    "content": "다음은 점 $(2, 3)$에서 원 $x^2+y^2=3$에 그은 두 접선의 기울기를 각각 $m_1$, $m_2$라 할 때, $m_1m_2$의 값을 구하는 과정이다. (가), (나), (다)에 알맞은 수를 각각 $a$, $b$, $c$라 할 때, $a+b+c$의 값은? [4.5점]<br><br>점 $(2, 3)$에서 원 $x^2+y^2=3$에 그은 접선의 기울기를 $m$이라 하면, 접선의 방정식은 $y=m(x-2)+\\text{(가)}$이다.<br>이를 원의 방정식에 대입하여 정리하면 $(m^2+1)x^2-2(2m^2-3m)x+4m^2-12m+\\text{(나)}=0$이다.<br>$x$에 대한 이차방정식의 판별식 $D$에서 $\\dfrac{D}{4}=0$, 즉 $m^2-\\text{(다)}m+6=0$이다.<br>따라서 근과 계수의 관계에 의해 $m_1m_2=6$이다.",
    "choices": [
      "$21$",
      "$18$",
      "$15$",
      "$12$",
      "$9$"
    ],
    "answer": "①",
    "solution": "점 $(2, 3)$을 지나고 기울기가 $m$인 접선의 방정식은 $y=m(x-2)+3$이므로 $a=3$이다.\n이를 $x^2+y^2=3$에 대입하면\n$x^2+(mx-2m+3)^2=3 \\implies (m^2+1)x^2-2(2m^2-3m)x+4m^2-12m+6=0$\n이므로 $b=6$이다.\n판별식 $\\dfrac{D}{4}=(2m^2-3m)^2-(m^2+1)(4m^2-12m+6)=0$을 정리하면\n$-m^2+12m-6=0 \\implies m^2-12m+6=0$\n이므로 $c=12$이다.\n따라서 $a+b+c=3+6+12=21$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 밖의 점에서 그은 접선 유도 빈칸에서 방정식 대입과 판별식 정리의 계수를 정확히 찾아내는 3단계 문항이다.",
    "primaryMethod": "접선 $y=m(x-2)+3$을 원에 대입해 상수항과 판별식 $m$의 계수를 차례로 계산한다.",
    "decisiveStep": "상수항 $b=9-3=6$과 판별식 정리 $m^2-12m+6=0$에서 $c=12$를 얻는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 나눗셈 활용",
    "tags": [
      "다항식",
      "나눗셈",
      "부피"
    ],
    "content": "밑면의 반지름의 길이가 $r\\,\\mathrm{cm}$이고 높이가 $(2r+1)\\,\\mathrm{cm}$인 원기둥 모양의 큰 물통에 가득 채워진 물을 밑면의 반지름의 길이가 $2\\,\\mathrm{cm}$이고 높이가 $\\dfrac{1}{4}(r-2)\\,\\mathrm{cm}$인 원기둥 모양의 작은 물통 여러 개에 나누어 담으려 한다. 작은 물통에 물을 가득 채울 때, 가득 채운 작은 물통의 최대 개수를 $r$에 관한 식으로 나타낸 것은? (단, 물통의 두께와 뚜껑 부분은 생각하지 않으며, $r$은 $25$보다 큰 자연수이다.) [4.4점]",
    "choices": [
      "$2r^2+3r+6$",
      "$2r^2+4r+8$",
      "$2r^2+5r+10$",
      "$2r^2+6r+12$",
      "$2r^2+5r+20$"
    ],
    "answer": "③",
    "solution": "큰 물통의 부피는 $\\pi r^2(2r+1)=\\pi(2r^3+r^2)$이고,\n작은 물통 한 개의 부피는 $\\pi\\cdot 2^2\\cdot\\dfrac{1}{4}(r-2)=\\pi(r-2)$이다.\n다항식 $2r^3+r^2$을 $r-2$로 나누면\n$2r^3+r^2=(r-2)(2r^2+5r+10)+20$\n$r>25$이므로 나머지 부피 $20\\pi$는 작은 물통 한 개의 부피 $(r-2)\\pi$보다 작아 한 통을 가득 채울 수 없다.\n따라서 가득 채운 작은 물통의 최대 개수는 $2r^2+5r+10$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부피 식의 나눗셈에서 몫과 나머지를 구한 뒤 나머지 부피가 작은 물통 부피보다 작음을 확인해 몫만 취하는 3단계 문항이다.",
    "primaryMethod": "큰 물통 부피를 작은 물통 부피 $\\pi(r-2)$로 나눈 다항식 나눗셈의 몫 $2r^2+5r+10$을 구한다.",
    "decisiveStep": "$r>25$에서 $0<20<r-2$이므로 나머지 물이 작은 물통 하나를 채우지 못함을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "원점을 꼭짓점으로 하는 삼각형 넓이",
    "tags": [
      "평면좌표",
      "삼각형의넓이"
    ],
    "content": "좌표평면 위의 세 점 $O(0, 0)$, $A(a, 4)$, $B(6, 3)$을 꼭짓점으로 하는 삼각형 $OAB$의 넓이가 $9$일 때, 양수 $a$의 값은? (단, $a<8$) [4.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "원점 $O(0, 0)$과 두 점 $A(a, 4)$, $B(6, 3)$을 꼭짓점으로 하는 삼각형 $OAB$의 넓이가 $9$이므로\n$\\dfrac{1}{2}|3a-24|=9 \\implies |3a-24|=18$\n$a<8$이므로 $24-3a=18 \\implies 3a=6 \\implies a=2$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 포함된 삼각형의 좌표 넓이 공식을 적용해 미지수 $a$를 구하는 2단계 문항이다.",
    "primaryMethod": "삼각형 넓이 공식 $\\dfrac{1}{2}|3a-24|=9$를 세워 $a<8$ 조건으로 $a=2$를 구한다.",
    "decisiveStep": "$|3a-24|=18$에서 $a<8$ 조건으로 $24-3a=18$을 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORDER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "중점 역산과 외분점",
    "tags": [
      "평면좌표",
      "중점",
      "외분점"
    ],
    "content": "삼각형 $ABC$에서 꼭짓점 $A$의 좌표가 $(-1, 2)$이고, 두 변 $AB$, $BC$의 중점의 좌표가 각각 $(-3, 4)$, $(1, 1)$이다. 변 $BC$를 $2:1$로 외분하는 점의 좌표를 $(x, y)$라 할 때, $x+y$의 값은? [4.2점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "변 $AB$의 중점이 $(-3, 4)$이고 $A(-1, 2)$이므로 점 $B$의 좌표는\n$B(2(-3)-(-1), 2(4)-2)=(-5, 6)$\n변 $BC$의 중점이 $(1, 1)$이고 $B(-5, 6)$이므로 점 $C$의 좌표는\n$C(2(1)-(-5), 2(1)-6)=(7, -4)$\n변 $BC$를 $2:1$로 외분하는 점의 좌표는\n$\\left(\\dfrac{2\\cdot 7-1\\cdot(-5)}{2-1}, \\dfrac{2\\cdot(-4)-1\\cdot 6}{2-1}\\right)=(19, -14)$\n따라서 $x=19$, $y=-14$이므로 $x+y=19+(-14)=5$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 변의 중점으로 꼭짓점 $B, C$를 차례로 역산한 뒤 변 $BC$의 외분점을 구하는 3단계 문항이다.",
    "primaryMethod": "중점 공식으로 $B(-5,6)$과 $C(7,-4)$를 차례로 구한 뒤 $2:1$ 외분점을 계산한다.",
    "decisiveStep": "두 중점을 연달아 역산해 $B(-5,6), C(7,-4)$를 얻어 외분점 $(19,-14)$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "켤레복소수 제곱의 합과 이차부등식",
    "tags": [
      "복소수",
      "켤레복소수",
      "이차부등식"
    ],
    "content": "실수 $x$에 대하여 복소수 $z=(3x+1)+(4x-2)i$가 $z^2+(\\overline{z})^2<0$을 만족시킬 때, 실수 $x$의 값의 범위는? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.1점]",
    "choices": [
      "$\\dfrac{1}{7}<x<3$",
      "$-3<x<\\dfrac{1}{7}$",
      "$x<-3$ 또는 $x>\\dfrac{1}{7}$",
      "$x<\\dfrac{1}{7}$ 또는 $x>3$",
      "$-\\dfrac{1}{7}<x<3$"
    ],
    "answer": "④",
    "solution": "$z=a+bi$ ($a=3x+1, b=4x-2$)라 하면 $\\overline{z}=a-bi$이므로\n$z^2+(\\overline{z})^2=(a+bi)^2+(a-bi)^2=2(a^2-b^2)=2(a-b)(a+b)<0$\n$a-b=(3x+1)-(4x-2)=-x+3$, $a+b=(3x+1)+(4x-2)=7x-1$이므로\n$(-x+3)(7x-1)<0 \\implies (x-3)(7x-1)>0$\n따라서 $x<\\dfrac{1}{7}$ 또는 $x>3$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2+(\\overline{z})^2$의 허수부가 소거되어 실수부 제곱과 허수부 제곱의 차로 인수분해되는 성질을 이용한 3단계 문항이다.",
    "primaryMethod": "$z=a+bi$에서 $z^2+(\\overline{z})^2=2(a-b)(a+b)<0$으로 정리해 일차식의 곱 부등식을 푼다.",
    "decisiveStep": "$(-x+3)(7x-1)<0$의 양변에 $-1$을 곱해 부등호 방향을 바꾸어 $x<\\dfrac{1}{7}$ 또는 $x>3$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_SIGN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "역수를 근으로 하는 삼차방정식",
    "tags": [
      "삼차방정식",
      "근과계수의관계"
    ],
    "content": "삼차방정식 $x^3+4x^2-3x-1=0$의 세 근을 $\\alpha$, $\\beta$, $\\gamma$라 할 때, $\\dfrac{1}{\\alpha}$, $\\dfrac{1}{\\beta}$, $\\dfrac{1}{\\gamma}$을 세 근으로 하고 $x^3$의 계수가 $1$인 삼차방정식은? [4.0점]",
    "choices": [
      "$x^3-3x^2+4x+1=0$",
      "$x^3+4x^2-3x-1=0$",
      "$x^3-4x^2+3x+1=0$",
      "$x^3+3x^2-4x-1=0$",
      "$x^3+3x^2+4x-1=0$"
    ],
    "answer": "④",
    "solution": "삼차방정식 $x^3+4x^2-3x-1=0$의 근과 계수의 관계에 의해\n$\\alpha+\\beta+\\gamma=-4$, $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=-3$, $\\alpha\\beta\\gamma=1$\n새로운 세 근의 기본 대칭식을 구하면\n$\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}+\\dfrac{1}{\\gamma}=\\dfrac{\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha}{\\alpha\\beta\\gamma}=-3$\n$\\dfrac{1}{\\alpha\\beta}+\\dfrac{1}{\\beta\\gamma}+\\dfrac{1}{\\gamma\\alpha}=\\dfrac{\\alpha+\\beta+\\gamma}{\\alpha\\beta\\gamma}=-4$\n$\\dfrac{1}{\\alpha\\beta\\gamma}=1$\n따라서 구하는 삼차방정식은 $x^3+3x^2-4x-1=0$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 세 근의 역수에 대한 합, 둘씩 곱의 합, 세 수의 곱을 계산해 삼차방정식을 작성하는 3단계 문항이다.",
    "primaryMethod": "근과 계수의 관계로 $\\alpha+\\beta+\\gamma, \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha, \\alpha\\beta\\gamma$를 구해 역수 대칭식을 계산한다.",
    "decisiveStep": "역수의 합 $-3$, 둘씩 곱의 합 $-4$, 곱 $1$에서 $x^3+3x^2-4x-1=0$을 세운다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "두 원의 교점을 지나는 원",
    "tags": [
      "원의방정식",
      "두원의교점"
    ],
    "content": "좌표평면 위의 두 원 $C_1: x^2+y^2+10x-6y-15=0$, $C_2: x^2+y^2-2x+3y-6=0$의 교점을 지나고 중심이 $x$축 위에 있는 원의 방정식은? [3.9점]",
    "choices": [
      "$x^2+y^2-2x-9=0$",
      "$x^2+y^2+2x+9=0$",
      "$x^2+y^2+6x-9=0$",
      "$x^2+y^2-6x-9=0$",
      "$x^2+y^2+2x-9=0$"
    ],
    "answer": "⑤",
    "solution": "두 원 $C_1$, $C_2$의 교점을 지나는 원의 방정식은 실수 $k$ ($k\\ne -1$)에 대하여\n$(x^2+y^2+10x-6y-15)+k(x^2+y^2-2x+3y-6)=0$\n중심이 $x$축 위에 있으므로 $y$의 계수가 $0$이어야 한다.\n$-6+3k=0 \\implies k=2$\n$k=2$를 대입하면 $3x^2+3y^2+6x-27=0$, 즉 $x^2+y^2+2x-9=0$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 교점을 지나는 원의 방정식 묶음에서 중심이 $x$축 위라는 조건($y$계수 $0$)으로 $k$를 정하는 3단계 문항이다.",
    "primaryMethod": "$C_1+kC_2=0$에서 중심이 $x$축 위에 있을 조건($y$의 계수 $=0$)으로 $k=2$를 구한다.",
    "decisiveStep": "$-6+3k=0$에서 $k=2$를 대입해 양변을 $3$으로 나눈다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AXIS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-073",
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "두 삼각형의 외심과 수선의 발 거리 합",
    "tags": [
      "평면좌표",
      "외심",
      "수직이등분선"
    ],
    "content": "좌표평면 위의 세 점 $A(6, 0)$, $B(0, -5)$, $C(0, 5)$를 꼭짓점으로 하는 삼각형 $ABC$에서 선분 $BC$ 위의 점을 $P(0, t)$라 하자. 삼각형 $ABP$와 삼각형 $APC$의 외심을 각각 $O'$, $O''$이라 하고, $O'$, $O''$에서 $y$축에 내린 수선의 발을 각각 $D$, $E$라 할 때, $\\overline{O'D}+\\overline{O''E}$의 값은? (단, $-5<t<5$) [3.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "외심 $O'(x_1, y_1)$은 선분 $BP$의 수직이등분선 위에 있으므로 $y_1=\\dfrac{t-5}{2}$이고, $\\overline{O'A}^2=\\overline{O'B}^2$에서\n$(x_1-6)^2+\\left(\\dfrac{t-5}{2}\\right)^2=x_1^2+\\left(\\dfrac{t+5}{2}\\right)^2 \\implies -12x_1+36=5t \\implies x_1=3-\\dfrac{5}{12}t$\n$-5<t<5$에서 $x_1>0$이므로 $\\overline{O'D}=x_1=3-\\dfrac{5}{12}t$이다.\n마찬가지로 외심 $O''(x_2, y_2)$는 $y_2=\\dfrac{t+5}{2}$이고 $\\overline{O''A}^2=\\overline{O''C}^2$에서\n$(x_2-6)^2+\\left(\\dfrac{t+5}{2}\\right)^2=x_2^2+\\left(\\dfrac{5-t}{2}\\right)^2 \\implies -12x_2+36=-5t \\implies x_2=3+\\dfrac{5}{12}t$\n$-5<t<5$에서 $x_2>0$이므로 $\\overline{O''E}=x_2=3+\\dfrac{5}{12}t$이다.\n따라서 $\\overline{O'D}+\\overline{O''E}=\\left(3-\\dfrac{5}{12}t\\right)+\\left(3+\\dfrac{5}{12}t\\right)=6$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 삼각형의 외심이 각각 $y$축 위 선분의 수직이등분선 위에 놓임을 이용해 $x$좌표 합이 $t$에 무관한 상수임을 보이는 4단계 문항이다.",
    "primaryMethod": "외심 $O', O''$의 $y$좌표를 각각 $\\dfrac{t-5}{2}, \\dfrac{t+5}{2}$로 구한 뒤 $\\overline{O'A}=\\overline{O'B}$, $\\overline{O''A}=\\overline{O''C}$로 $x$좌표를 구해 더한다.",
    "decisiveStep": "두 외심의 $x$좌표에서 $\\pm\\dfrac{5}{12}t$가 상쇄되어 합이 항상 $6$이 됨을 보인다.",
    "crossConceptKeys": [
      "CC_CIRCUMCENTER"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "이등변삼각형·무게중심·각의 이등분선",
    "tags": [
      "평면좌표",
      "무게중심",
      "각의이등분선"
    ],
    "content": "좌표평면 위의 세 점 $O(0, 0)$, $A(6, 0)$, $B(a, b)$를 꼭짓점으로 하는 삼각형 $OAB$와 점 $C(3, 0)$이 있다. $\\overline{OB}=6\\sqrt{3}$, $\\overline{BC}=3\\sqrt{7}$이고, $\\angle OAB$의 이등분선이 선분 $OB$와 만나는 점을 $D$, 선분 $AD$와 선분 $BC$가 만나는 점을 $P$, $\\angle BPD$의 이등분선이 선분 $OB$와 만나는 점을 $R$이라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $a>0$, $b>0$) [3.7점]<br><br>&lt;보기&gt;<br>ㄱ. 점 $B$의 좌표는 $(9, 3\\sqrt{3})$이다.<br>ㄴ. 점 $P$는 삼각형 $OAB$의 무게중심이다.<br>ㄷ. 삼각형 $PRB$의 넓이는 $\\dfrac{3\\sqrt{21}}{2\\sqrt{7}+1}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $\\overline{OB}^2=a^2+b^2=108$, $\\overline{BC}^2=(a-3)^2+b^2=63$이므로 두 식을 빼면\n$6a-9=45 \\implies 6a=54 \\implies a=9$\n$b>0$이므로 $b=\\sqrt{108-81}=3\\sqrt{3}$, 즉 $B(9, 3\\sqrt{3})$이다. (참)\nㄴ. $\\overline{OA}=6$, $\\overline{AB}=\\sqrt{(9-6)^2+(3\\sqrt{3})^2}=6$이므로 $\\triangle OAB$는 $\\overline{OA}=\\overline{AB}$인 이등변삼각형이다. 따라서 $\\angle OAB$의 이등분선 $AD$는 변 $OB$의 수직이등분선이므로 $D$는 $OB$의 중점이다. 또 $C(3,0)$은 $OA$의 중점이므로 두 중선 $AD, BC$의 교점 $P$는 $\\triangle OAB$의 무게중심이다. (참)\nㄷ. $\\triangle OAB$의 넓이는 $\\dfrac{1}{2}\\cdot 6\\cdot 3\\sqrt{3}=9\\sqrt{3}$이고 $P$가 무게중심, $D$가 $OB$의 중점이므로 $\\triangle PBD$의 넓이는 $\\dfrac{1}{6}\\triangle OAB=\\dfrac{3\\sqrt{3}}{2}$이다.\n한편 $\\overline{PB}=\\dfrac{2}{3}\\overline{BC}=2\\sqrt{7}$이고, $D\\left(\\dfrac{9}{2}, \\dfrac{3\\sqrt{3}}{2}\\right)$에서 $\\overline{AD}=3$이므로 $\\overline{PD}=\\dfrac{1}{3}\\overline{AD}=1$이다.\n각의 이등분선의 정리에 의해 $\\overline{BR}:\\overline{RD}=\\overline{PB}:\\overline{PD}=2\\sqrt{7}:1$이므로\n$\\triangle PRB=\\dfrac{2\\sqrt{7}}{2\\sqrt{7}+1}\\cdot\\dfrac{3\\sqrt{3}}{2}=\\dfrac{3\\sqrt{21}}{2\\sqrt{7}+1}$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 조건으로 점 $B$의 좌표를 구한 뒤 이등변삼각형 성질로 무게중심을 밝히고 각의 이등분선 정리로 부분 넓이를 계산하는 5단계 심화 문항이다.",
    "primaryMethod": "$B(9,3\\sqrt{3})$을 구해 $\\overline{OA}=\\overline{AB}=6$에서 $P$가 무게중심임을 보이고 $\\triangle PBD$에 각의 이등분선 정리를 적용한다.",
    "decisiveStep": "$\\overline{PB}:\\overline{PD}=2\\sqrt{7}:1$을 이용해 $\\triangle PBD$의 넓이를 분할한다.",
    "crossConceptKeys": [
      "CC_CENTROID",
      "CC_ANGLE_BISECTOR",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_SIGN"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 교점 및 대칭점 좌표",
    "tags": [
      "원의방정식",
      "대칭이동",
      "현의길이"
    ],
    "content": "좌표평면에서 중심이 $(k, k)$이고 반지름의 길이가 $k$인 원 $C$와 직선 $y=2x$가 두 점 $A(a, 2a)$, $B(b, 2b)$에서 만나고 다음 조건을 만족시킨다.<br><br>(가) $\\overline{AB}=\\overline{AP}$이고 점 $P$는 점 $B$가 아닌 원 $C$ 위의 점이다.<br>(나) $\\overline{BP}=4$<br><br>점 $P$의 좌표를 $\\left(\\dfrac{p}{10}, \\dfrac{q}{5}\\right)$라 할 때, $p+q$의 값은? (단, $k>0$이고 $0<a<b$이다.) [3.5점]",
    "choices": [
      "$46$",
      "$50$",
      "$54$",
      "$58$",
      "$62$"
    ],
    "answer": "④",
    "solution": "원 $C: (x-k)^2+(y-k)^2=k^2$에 $y=2x$를 대입하면\n$(x-k)^2+(2x-k)^2=k^2 \\implies 5x^2-6kx+k^2=0 \\implies (5x-k)(x-k)=0$\n$0<a<b$이므로 $a=\\dfrac{k}{5}$, $b=k$이고 $A\\left(\\dfrac{k}{5}, \\dfrac{2k}{5}\\right)$, $B(k, 2k)$이다.\n원 중심 $C(k, k)$와 직선 $2x-y=0$ 사이의 거리는 $d=\\dfrac{k}{\\sqrt{5}}$이므로 $\\sin\\angle BAC=\\dfrac{d}{k}=\\dfrac{1}{\\sqrt{5}}$이다.\n조건 (가)에서 $\\overline{AB}=\\overline{AP}$이므로 직선 $AC$는 선분 $BP$의 수직이등분선이다.\n따라서 $\\overline{AB}\\sin\\angle BAC=\\dfrac{1}{2}\\overline{BP}=2$이므로\n$\\overline{AB}=\\sqrt{\\left(\\dfrac{4k}{5}\\right)^2+\\left(\\dfrac{8k}{5}\\right)^2}=\\dfrac{4\\sqrt{5}}{5}k=2\\sqrt{5} \\implies k=\\dfrac{5}{2}$\n즉 $A\\left(\\dfrac{1}{2}, 1\\right)$, $B\\left(\\dfrac{5}{2}, 5\\right)$, $C\\left(\\dfrac{5}{2}, \\dfrac{5}{2}\\right)$이고, 직선 $AC$의 방정식은 $6x-8y+5=0$이다.\n점 $P$는 점 $B\\left(\\dfrac{5}{2}, 5\\right)$를 직선 $6x-8y+5=0$에 대하여 대칭이동한 점이므로\n$\\dfrac{x-\\frac{5}{2}}{6}=\\dfrac{y-5}{-8}=-\\dfrac{2\\left(6\\cdot\\frac{5}{2}-8\\cdot 5+5\\right)}{6^2+(-8)^2}=\\dfrac{40}{100}=\\dfrac{2}{5}$\n따라서 $P\\left(\\dfrac{49}{10}, \\dfrac{9}{5}\\right)$이므로 $p=49$, $q=9$에서 $p+q=58$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원과 직선의 교점을 $k$로 구한 뒤 이등변삼각형 $\\triangle ABP$의 수직이등분선 대칭성으로 $k$와 점 $P$를 순차적으로 구하는 5단계 심화 문항이다.",
    "primaryMethod": "$A\\left(\\dfrac{k}{5},\\dfrac{2k}{5}\\right), B(k,2k)$를 구하고 $\\overline{AB}=\\overline{AP}$ 대칭성으로 $k=\\dfrac{5}{2}$를 찾은 뒤 $B$를 직선 $AC$에 대칭이동해 $P$를 구한다.",
    "decisiveStep": "직선 $AC$가 선분 $BP$의 수직이등분선임을 이용해 $k=\\dfrac{5}{2}$를 먼저 확정한다.",
    "crossConceptKeys": [
      "CC_REFLECTION",
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "마름모의 성질과 꼭짓점 좌표",
    "tags": [
      "평면좌표",
      "마름모"
    ],
    "content": "[서술형 1] 좌표평면 위의 네 점 $A(a, 1)$, $B(b, -2)$, $C(7, 1)$, $D(3, 4)$를 꼭짓점으로 하는 사각형 $ABCD$가 마름모일 때, 상수 $a$, $b$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$a=-1$, $b=3$",
    "solution": "사각형 $ABCD$가 마름모이므로 평행사변형의 성질에 의해 두 대각선 $AC$와 $BD$의 중점이 일치한다.\n$\\dfrac{a+7}{2}=\\dfrac{b+3}{2} \\implies b=a+4$\n또 마름모의 네 변의 길이가 모두 같으므로 $\\overline{AD}=\\overline{CD}$이다.\n$\\overline{CD}=\\sqrt{(7-3)^2+(1-4)^2}=5$이므로\n$\\sqrt{(3-a)^2+(4-1)^2}=5 \\implies (a-3)^2=16 \\implies a=7$ 또는 $a=-1$\n$a=7$이면 점 $A(7, 1)$이 점 $C(7, 1)$과 일치하므로 $a=-1$이고, 따라서 $b=-1+4=3$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 중점 일치와 이웃한 두 변 길이 일치 조건을 연립해 서로 다른 꼭짓점 조건으로 유일한 $a,b$를 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "대각선 중점 일치로 $b=a+4$를 얻고 $\\overline{AD}=\\overline{CD}=5$에서 $a=-1, b=3$을 구한다.",
    "decisiveStep": "$(a-3)^2=16$의 두 근 중 $A\\ne C$ 조건으로 $a=-1$을 확정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "삼차방정식의 세 근과 직각삼각형",
    "tags": [
      "삼차방정식",
      "근과계수의관계",
      "피타고라스정리"
    ],
    "content": "[서술형 2] 삼차방정식 $x^3-30x^2+kx-780=0$의 세 근이 서로 다른 양수이고 직각삼각형의 세 변의 길이일 때, 상수 $k$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$281$",
    "solution": "세 근을 $a, b, c$ ($0<a<b<c$)라 하면 직각삼각형의 세 변의 길이이므로 $a^2+b^2=c^2$이다.\n삼차방정식의 근과 계수의 관계에 의해\n$a+b+c=30$, $ab+bc+ca=k$, $abc=780$\n$a+b=30-c$, $ab=\\dfrac{780}{c}$를 $a^2+b^2=c^2$, 즉 $(a+b)^2-2ab=c^2$에 대입하면\n$(30-c)^2-\\dfrac{1560}{c}=c^2 \\implies 900-60c-\\dfrac{1560}{c}=0 \\implies c^2-15c+26=0$\n$(c-13)(c-2)=0$에서 $c=13$ 또는 $c=2$이다.\n가장 긴 변 $c$는 세 변의 합 $30$의 $\\dfrac{1}{3}$인 $10$보다 커야 하므로 $c=13$이다.\n따라서 $a+b=17$, $ab=60$이므로 $k=ab+c(a+b)=60+13\\cdot 17=281$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 근과 계수의 관계와 피타고라스 정리 $a^2+b^2=c^2$을 연립해 빗변 $c$와 $k$를 구하는 5단계 심화 서술형 문항이다.",
    "primaryMethod": "피타고라스 정리 $(a+b)^2-2ab=c^2$에 $a+b=30-c, ab=\\dfrac{780}{c}$를 대입해 빗변 $c=13$을 구한다.",
    "decisiveStep": "가장 긴 변 $c>10$ 조건으로 $c=13$을 택해 $k=ab+c(a+b)=281$을 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE",
      "COND_SIGN"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "평행하고 거리가 주어진 직선",
    "tags": [
      "직선의방정식",
      "평행",
      "점과직선사이의거리"
    ],
    "content": "[서술형 3] 직선 $2x-2y+5=0$에 평행하고, 점 $(3, -1)$에서의 거리가 $2\\sqrt{2}$인 직선의 방정식을 모두 구하시오. [5.0점]",
    "choices": [],
    "answer": "$x-y=0$, $x-y-8=0$",
    "solution": "직선 $2x-2y+5=0$에 평행한 직선의 방정식을 $x-y+k=0$ ($k\\ne\\dfrac{5}{2}$)이라 하자.\n점 $(3, -1)$과 직선 $x-y+k=0$ 사이의 거리가 $2\\sqrt{2}$이므로\n$\\dfrac{|3-(-1)+k|}{\\sqrt{1^2+(-1)^2}}=2\\sqrt{2} \\implies |k+4|=4$\n따라서 $k=0$ 또는 $k=-8$이므로 구하는 직선의 방정식은 $x-y=0$, $x-y-8=0$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 직선과 평행한 직선 식을 미지수 $k$로 두고 점과 직선 사이 거리 공식을 쓰는 2단계 서술형 문항이다.",
    "primaryMethod": "평행한 직선 $x-y+k=0$과 점 $(3,-1)$ 사이의 거리가 $2\\sqrt{2}$임을 푼다.",
    "decisiveStep": "$|k+4|=4$에서 $k=0, -8$을 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_PARALLEL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "공통현과 넓이가 같은 원 위의 점 개수",
    "tags": [
      "원의방정식",
      "공통현",
      "삼각형의넓이"
    ],
    "content": "[서술형 4] 좌표평면 위의 두 원 $C_1: x^2+y^2=16$과 $C_2: x^2+(y+4)^2=16$이 만나는 두 점을 $A$, $B$라 하자. 점 $P(2t, t)$에 대하여 다음 조건을 만족시키는 점 $D$의 개수를 $f(t)$라 하자.<br><br>(가) 점 $D$는 점 $A$, $B$가 아닌 원 $C_1: x^2+y^2=16$ 위의 점이다.<br>(나) 삼각형 $ABD$의 넓이는 삼각형 $ABP$의 넓이와 같다.<br><br>$f(-1)+f(0)+f(3)$의 값을 구하시오. (단, $t\\ne -2$이고, $-4\\le t\\le 4$이다.) [5.0점]",
    "choices": [],
    "answer": "$9$",
    "solution": "두 원의 방정식을 빼면 공통현 $AB$의 방정식은 $8y+16=0$, 즉 $y=-2$이다.\n점 $P(2t, t)$에서 직선 $AB$ ($y=-2$)까지의 거리는 $h=|t+2|$이다.\n원 $C_1: x^2+y^2=16$ 위의 점 $D(x, y)$ ($y\\ne -2$)에서 직선 $y=-2$까지의 거리는 $|y+2|$이므로 $\\triangle ABD=\\triangle ABP$이려면 $|y+2|=|t+2|$, 즉 $y=-2\\pm |t+2|$이어야 한다.\n원 $C_1$의 중심이 원점이고 반지름이 $4$이므로 $-4\\le y\\le 4$에서 교점의 개수는 $y=\\pm 4$일 때 $1$개, $-4<y<4$ ($y\\ne -2$)일 때 $2$개이다.\n1) $t=-1$일 때: $|t+2|=1$이므로 $y=-1$ ($2$개) 또는 $y=-3$ ($2$개) $\\implies f(-1)=4$\n2) $t=0$일 때: $|t+2|=2$이므로 $y=0$ ($2$개) 또는 $y=-4$ ($1$개) $\\implies f(0)=3$\n3) $t=3$일 때: $|t+2|=5$이므로 $y=3$ ($2$개) 또는 $y=-7$ ($0$개) $\\implies f(3)=2$\n따라서 $f(-1)+f(0)+f(3)=4+3+2=9$이다.",
    "questionPlan": {
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 공통현 직선과 동점 $P$ 사이의 거리를 구해 원 $C_1$ 위의 등거리 평행선 교점 개수를 $t$값별로 세는 5단계 심화 서술형 문항이다.",
    "primaryMethod": "공통현 $y=-2$로부터 $P(2t,t)$까지의 거리 $|t+2|$와 같은 거리의 두 수평선 $y=-2\\pm|t+2|$가 원 $C_1$과 만나는 점의 개수를 센다.",
    "decisiveStep": "수평선 $y=-4$에서 접하므로 $1$개, $-4<y<4$에서 $2$개임을 정확히 구분해 $4+3+2=9$를 얻는다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_EQUAL_AREA"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  }
];
