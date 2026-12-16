window.examTitle = "21_제일고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2021 제일고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_제일고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/21_제일고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    4,
    3,
    2,
    3,
    3,
    4,
    5,
    2,
    5,
    4,
    1,
    1,
    2,
    2,
    5,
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
    "points": 3.8,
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
    "content": "연립일차부등식 $x-3\\le 2x-5<-2x+11$을 만족시키는 모든 정수 $x$의 값의 합은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "주어진 연립일차부등식은 $\\begin{cases}x-3\\le 2x-5\\\\2x-5<-2x+11\\end{cases}$이다.\n첫째 부등식에서 $x\\ge 2$, 둘째 부등식에서 $4x<16 \\implies x<4$이다.\n따라서 공통 범위는 $2\\le x<4$이므로 정수 $x$는 $2, 3$이고, 그 합은 $2+3=5$이다.",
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
    "difficultyReason": "$A\\le B<C$ 꼴의 연립부등식을 두 식의 연립으로 분리해 정수 해의 합을 구하는 1단계 문항이다.",
    "primaryMethod": "연립일차부등식을 두 부등식으로 나누어 풀어 공통 범위 $2\\le x<4$의 정수 합을 계산한다.",
    "decisiveStep": "$x\\ge 2$와 $x<4$의 교집합에서 정수 $2,3$을 찾아 합 $5$를 얻는다.",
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "두 점 사이의 거리",
    "tags": [
      "평면좌표",
      "두점사이의거리"
    ],
    "content": "두 점 $A(a, -3)$, $B(4, 5)$ 사이의 거리가 $10$이 되도록 하는 모든 실수 $a$의 값의 곱은? [3.8점]",
    "choices": [
      "$-12$",
      "$-15$",
      "$-18$",
      "$-20$",
      "$-24$"
    ],
    "answer": "④",
    "solution": "두 점 $A(a, -3)$, $B(4, 5)$ 사이의 거리가 $10$이므로\n$\\sqrt{(a-4)^2+(-3-5)^2}=10 \\implies (a-4)^2+64=100 \\implies (a-4)^2=36$\n$a-4=\\pm 6$이므로 $a=10$ 또는 $a=-2$이다.\n따라서 모든 실수 $a$의 값의 곱은 $10\\cdot(-2)=-20$이다.",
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
    "difficultyReason": "두 점 사이의 거리 공식에서 $x$좌표 미지수 $a$의 두 실근을 구해 곱하는 2단계 문항이다.",
    "primaryMethod": "거리 공식을 제곱해 $(a-4)^2=36$을 풀어 두 실수 $a=10, -2$를 곱한다.",
    "decisiveStep": "$(a-4)^2=36$에서 $a=10, -2$를 얻어 곱 $-20$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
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
    "category": "좌표축에 평행한 직선",
    "tags": [
      "직선의방정식",
      "수평선"
    ],
    "content": "두 점 $A(-2, -4)$, $B(5, -4)$를 지나는 직선의 방정식은? [3.7점]",
    "choices": [
      "$x=-4$",
      "$x=4$",
      "$y=-4$",
      "$y=4$",
      "$y=x-4$"
    ],
    "answer": "③",
    "solution": "두 점 $A(-2, -4)$와 $B(5, -4)$의 $y$좌표가 모두 $-4$로 같으므로 두 점을 지나는 직선의 방정식은 $y=-4$이다.",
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
    "difficultyReason": "두 점의 $y$좌표가 같음을 보고 $x$축에 평행한 직선의 방정식을 바로 구하는 1단계 문항이다.",
    "primaryMethod": "두 점의 $y$좌표가 모두 $-4$로 같음을 이용해 직선 $y=-4$를 구한다.",
    "decisiveStep": "$y$좌표가 $-4$로 일정하므로 $y=-4$임을 바로 읽는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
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
    "category": "원 위의 점에서의 접선",
    "tags": [
      "원의방정식",
      "접선"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=25$ 위의 점 $(-2, 2)$에서의 접선의 방정식은? [3.9점]",
    "choices": [
      "$3x-4y-14=0$",
      "$3x-4y+14=0$",
      "$3x+4y-14=0$",
      "$4x-3y+14=0$",
      "$3x-4y+25=0$"
    ],
    "answer": "②",
    "solution": "원 $(x-1)^2+(y+2)^2=25$ 위의 점 $(-2, 2)$에서의 접선의 방정식은\n$(-2-1)(x-1)+(2+2)(y+2)=25$\n$-3x+3+4y+8=25 \\implies 3x-4y+14=0$이다.",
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
    "difficultyReason": "중심이 원점이 아닌 원 위의 한 점에서의 접선 공식을 적용해 일반형으로 정리하는 2단계 문항이다.",
    "primaryMethod": "평행이동된 원 위의 접선 공식 $(-2-1)(x-1)+(2+2)(y+2)=25$를 전개 정리한다.",
    "decisiveStep": "$(x_1-a)(x-a)+(y_1-b)(y-b)=r^2$에 대입해 $3x-4y+14=0$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "절댓값·이차 연립부등식",
    "tags": [
      "연립부등식",
      "절댓값",
      "이차부등식"
    ],
    "content": "연립부등식 $\\begin{cases}|x-2|<3\\\\x(x-5)>x-9\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [4.2점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "첫째 부등식 $|x-2|<3$에서 $-3<x-2<3$, 즉 $-1<x<5$이다.\n둘째 부등식 $x(x-5)>x-9$에서 $x^2-6x+9>0$, 즉 $(x-3)^2>0$이므로 $x\\ne 3$인 모든 실수이다.\n두 부등식의 공통 범위는 $-1<x<3$ 또는 $3<x<5$이므로 만족시키는 정수 $x$는 $0, 1, 2, 4$이다.\n따라서 모든 정수 $x$의 값의 합은 $0+1+2+4=7$이다.",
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
    "difficultyReason": "완전제곱식 이차부등식 $(x-3)^2>0$의 해가 $x\\ne 3$임을 정확히 판정해 정수 합을 구하는 3단계 문항이다.",
    "primaryMethod": "$-1<x<5$와 $(x-3)^2>0$의 해 $x\\ne 3$의 공통 범위에서 정수를 찾는다.",
    "decisiveStep": "$(x-3)^2>0$에서 $x=3$만 제외됨을 확인해 정수 $0,1,2,4$의 합 $7$을 구한다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수와 직선의 위치 관계",
    "tags": [
      "이차함수",
      "이차부등식"
    ],
    "content": "이차함수 $y=x^2+ax+2$의 그래프가 직선 $y=2x-8$보다 위쪽에 있는 부분의 $x$의 값의 범위가 $x<b$ 또는 $x>5$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$3$",
      "$7$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=x^2+ax+2$의 그래프가 직선 $y=2x-8$보다 위쪽에 있으므로\n$x^2+ax+2>2x-8 \\implies x^2+(a-2)x+10>0$\n이 부등식의 해가 $x<b$ 또는 $x>5$이므로 이차식 $x^2+(a-2)x+10$은 $(x-b)(x-5)$와 같다.\n상수항을 비교하면 $5b=10 \\implies b=2$이고,\n일차항의 계수를 비교하면 $a-2=-(b+5)=-7 \\implies a=-5$이다.\n따라서 $a+b=-5+2=-3$이다.",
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
    "difficultyReason": "그래프의 위치 관계를 이차부등식으로 바꾸고 해의 경계를 근과 계수로 비교해 $a,b$를 구하는 3단계 문항이다.",
    "primaryMethod": "부등식 $x^2+(a-2)x+10>0$을 $(x-b)(x-5)>0$과 계수 비교해 $b=2, a=-5$를 구한다.",
    "decisiveStep": "상수항 $5b=10$에서 $b=2$를 먼저 구한 뒤 $a=-5$를 결정한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "해가 없는 절댓값·이차부등식 동치",
    "tags": [
      "절댓값",
      "이차부등식",
      "판별식"
    ],
    "content": "부등식 $|x+3|+|4-x|<5$의 해가 이차부등식 $ax^2+(a+4)x+4<0$의 해와 같을 때, 실수 $a$의 값은? [4.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "삼각부등식에 의해 모든 실수 $x$에 대하여 $|x+3|+|4-x|\\ge |(x+3)+(4-x)|=7$이므로 부등식 $|x+3|+|4-x|<5$의 해는 없다.\n이차부등식 $ax^2+(a+4)x+4<0$의 해가 없으려면 $a>0$이고 판별식 $D\\le 0$이어야 한다.\n$D=(a+4)^2-16a=a^2-8a+16=(a-4)^2\\le 0$\n따라서 $a=4$이다.",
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
    "difficultyReason": "절댓값 합 부등식의 최솟값으로 해가 없음을 파악하고 이차부등식이 해가 없을 판별식 조건을 연결하는 3단계 문항이다.",
    "primaryMethod": "$|x+3|+|4-x|\\ge 7$에서 해가 없음을 밝힌 뒤 $ax^2+(a+4)x+4<0$에서 $a>0, D\\le 0$을 푼다.",
    "decisiveStep": "판별식 $D=(a-4)^2\\le 0$에서 $a=4$를 유일하게 확정한다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE",
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_NO_SOLUTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "새 연산이 정의된 연립이차방정식",
    "tags": [
      "연립방정식",
      "경우분류",
      "정수해"
    ],
    "content": "두 실수 $x$, $y$에 대하여 $x\\Delta y=\\begin{cases}y&(x\\ge y)\\\\x&(x<y)\\end{cases}$라 할 때, 연립이차방정식 $\\begin{cases}xy-2y+2=x\\Delta y\\\\2xy-7y+2=x\\Delta y\\end{cases}$의 정수해를 $x=\\alpha$, $y=\\beta$라 하자. $\\alpha+\\beta$의 값은? [4.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "둘째 식에서 첫째 식을 빼면 $(2xy-7y+2)-(xy-2y+2)=0$, 즉 $y(x-5)=0$이므로 $y=0$ 또는 $x=5$이다.\n(i) $y=0$일 때: 첫째 식에 대입하면 $2=x\\Delta 0$이다.\n$x\\ge 0$이면 $x\\Delta 0=0\\ne 2$이고, $x<0$이면 $x\\Delta 0=x=2$가 되어 모순이다.\n(ii) $x=5$일 때: 첫째 식에 대입하면 $3y+2=5\\Delta y$이다.\n$5\\ge y$이면 $3y+2=y \\implies y=-1$ ($5\\ge -1$ 만족), $5<y$이면 $3y+2=5 \\implies y=1$ (모순)이다.\n따라서 $\\alpha=5$, $\\beta=-1$이므로 $\\alpha+\\beta=5+(-1)=4$이다.",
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
    "difficultyReason": "두 식을 빼서 $y=0$ 또는 $x=5$로 분해한 뒤 최솟값 연산 $x\\Delta y$의 대소 조건을 경우별로 검증하는 4단계 심화 문항이다.",
    "primaryMethod": "두 식의 차 $y(x-5)=0$에서 $y=0, x=5$를 각각 첫째 식에 대입해 대소 조건에 맞는 해를 찾는다.",
    "decisiveStep": "$x=5, y=-1$만 대소 조건 $5\\ge y$를 만족하고 나머지는 모순임을 보인다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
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
    "category": "중점과 무게중심을 이용한 꼭짓점",
    "tags": [
      "평면좌표",
      "중점",
      "무게중심"
    ],
    "content": "삼각형 $ABC$에서 점 $A$의 좌표가 $(-3, 4)$, 변 $AC$의 중점 $M$의 좌표가 $(0, 2)$, 삼각형 $ABC$의 무게중심 $G$의 좌표가 $(2, 4)$일 때, 선분 $OB$의 길이는? (단, $O$는 원점이다.) [4.8점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "점 $C$의 좌표를 $(x_1, y_1)$이라 하면 변 $AC$의 중점이 $M(0, 2)$이므로\n$\\dfrac{-3+x_1}{2}=0 \\implies x_1=3$, $\\dfrac{4+y_1}{2}=2 \\implies y_1=0$\n즉 $C(3, 0)$이다.\n또 점 $B$의 좌표를 $(x_2, y_2)$라 하면 무게중심이 $G(2, 4)$이므로\n$\\dfrac{-3+x_2+3}{3}=2 \\implies x_2=6$, $\\dfrac{4+y_2+0}{3}=4 \\implies y_2=8$\n따라서 $B(6, 8)$이므로 $\\overline{OB}=\\sqrt{6^2+8^2}=10$이다.",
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
    "difficultyReason": "중점 공식으로 꼭짓점 $C$를 먼저 구한 뒤 무게중심 공식으로 $B$의 좌표와 원점까지의 거리를 구하는 3단계 문항이다.",
    "primaryMethod": "중점 $M(0,2)$로 $C(3,0)$을 구하고 무게중심 $G(2,4)$로 $B(6,8)$을 구해 $\\overline{OB}$를 계산한다.",
    "decisiveStep": "$C(3,0)$을 먼저 구해 $B(6,8)$의 원점 거리 $10$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-057",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.9,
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
    "category": "선분 길이 비 조건을 만족하는 두 점",
    "tags": [
      "평면좌표",
      "내분점",
      "외분점"
    ],
    "content": "두 점 $A(-3, 1)$, $B(3, -5)$와 직선 $AB$ 위의 점 $C$에 대하여 $2\\overline{AB}=3\\overline{BC}$를 만족시키는 모든 점 $C$의 $x$좌표의 합을 $M$, $y$좌표의 합을 $N$이라 할 때, $M+N$의 값은? [4.9점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "$2\\overline{AB}=3\\overline{BC}$에서 $\\overline{AB}:\\overline{BC}=3:2$이므로 점 $C$는 다음 두 가지 경우가 있다.\n(i) 점 $C$가 선분 $AB$ 위에 있는 경우: 선분 $AB$를 $1:2$로 내분하는 점이므로\n$C_1\\left(\\dfrac{1\\cdot 3+2\\cdot(-3)}{3}, \\dfrac{1\\cdot(-5)+2\\cdot 1}{3}\\right)=(-1, -1)$\n(ii) 점 $C$가 선분 $AB$의 연장선 위에 있는 경우: 선분 $AB$를 $5:2$로 외분하는 점이므로\n$C_2\\left(\\dfrac{5\\cdot 3-2\\cdot(-3)}{5-2}, \\dfrac{5\\cdot(-5)-2\\cdot 1}{5-2}\\right)=(7, -9)$\n따라서 $M=-1+7=6$, $N=-1+(-9)=-10$이므로 $M+N=6+(-10)=-4$이다.",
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
    "difficultyReason": "직선 $AB$ 위의 점 $C$가 선분 내부(내분점)와 연장선 위(외분점) 두 곳에 존재함을 파악해 좌표를 합하는 3단계 문항이다.",
    "primaryMethod": "$\\overline{AB}:\\overline{BC}=3:2$를 만족하는 $1:2$ 내분점과 $5:2$ 외분점을 각각 구해 합한다.",
    "decisiveStep": "두 점 $C_1(-1,-1), C_2(7,-9)$가 $B(3,-5)$에 대칭임을 확인해 $M=6, N=-10$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 5.2,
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
    "category": "접선의 방정식 유도 빈칸 추론",
    "tags": [
      "원의방정식",
      "접선",
      "판별식"
    ],
    "content": "다음은 원 $x^2+y^2=5$에 대하여 기울기가 $-2$인 접선의 방정식을 구하는 과정이다. (가)~(마)에 알맞지 않은 것은? [5.2점]<br><br>접선의 방정식을 $y=-2x+n$ …… ㉠이라 하고, ㉠을 원의 방정식에 대입하여 정리하면 (가) $=0$이다. 이 이차방정식의 판별식을 $D$라 하면 직선 ㉠이 원에 접하므로 $\\dfrac{D}{4}=$ (나) $=0$이고, 이를 $n$에 대하여 풀면 $n=$ (다)이다. 따라서 구하는 접선의 방정식은 $y=-2x+$ (라) 또는 $y=-2x-$ (마)이다.",
    "choices": [
      "(가) $5x^2-4nx+n^2-5$",
      "(나) $-n^2+25$",
      "(다) $\\pm 5$",
      "(라) $\\sqrt{5}$",
      "(마) $5$"
    ],
    "answer": "④",
    "solution": "$y=-2x+n$을 $x^2+y^2=5$에 대입하면\n$x^2+(-2x+n)^2=5 \\implies 5x^2-4nx+n^2-5=0$ (가 맞음)\n판별식 $\\dfrac{D}{4}=(-2n)^2-5(n^2-5)=-n^2+25=0$ (나 맞음)\n$n^2=25$에서 $n=\\pm 5$이다. (다 맞음)\n따라서 접선의 방정식은 $y=-2x+5$ 또는 $y=-2x-5$이므로 (라)에 알맞은 수는 $5$이다.",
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
    "difficultyReason": "기울기가 주어진 접선 방정식 유도 과정에서 대입, 판별식, 절편 결정 각 단계의 식을 검증하는 3단계 문항이다.",
    "primaryMethod": "$y=-2x+n$을 원에 대입해 판별식 $\\dfrac{D}{4}=-n^2+25=0$을 풀어 각 빈칸을 검증한다.",
    "decisiveStep": "$n=\\pm 5$이므로 (라)의 $\\sqrt{5}$가 틀렸음을 확인한다.",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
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
    "category": "정점을 지나는 넓이 이등분 직선",
    "tags": [
      "직선의방정식",
      "삼각형의넓이",
      "중점"
    ],
    "content": "세 점 $A(2, 6)$, $B(-2, -1)$, $C(6, 3)$을 꼭짓점으로 하는 삼각형 $ABC$의 넓이를 직선 $y=mx+2m-1$이 이등분할 때, 상수 $m$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{11}{12}$",
      "$\\dfrac{13}{12}$",
      "$\\dfrac{11}{6}$",
      "$2$",
      "$\\dfrac{13}{6}$"
    ],
    "answer": "①",
    "solution": "직선 $y=mx+2m-1=m(x+2)-1$은 $m$의 값에 관계없이 항상 꼭짓점 $B(-2, -1)$을 지난다.\n삼각형 $ABC$의 한 꼭짓점 $B$를 지나는 직선이 삼각형의 넓이를 이등분하려면 대변 $AC$의 중점 $M$을 지나야 한다.\n$M\\left(\\dfrac{2+6}{2}, \\dfrac{6+3}{2}\\right)=\\left(4, \\dfrac{9}{2}\\right)$\n따라서 $m$은 두 점 $B(-2, -1)$, $M\\left(4, \\dfrac{9}{2}\\right)$를 지나는 직선의 기울기이므로\n$m=\\dfrac{\\frac{9}{2}-(-1)}{4-(-2)}=\\dfrac{\\frac{11}{2}}{6}=\\dfrac{11}{12}$이다.",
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
    "difficultyReason": "직선이 정점 $B$를 지남을 먼저 발견하고 대변 $AC$의 중점을 지날 때 넓이가 이등분됨을 이용하는 3단계 문항이다.",
    "primaryMethod": "직선 $y=m(x+2)-1$이 꼭짓점 $B(-2,-1)$을 지남을 확인해 변 $AC$의 중점 $M$과의 기울기를 구한다.",
    "decisiveStep": "정점 $B(-2,-1)$과 중점 $M\\left(4,\\dfrac{9}{2}\\right)$을 연결해 기울기 $\\dfrac{11}{12}$를 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_FIXED_POINT",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_AREA_BISECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "세 직선이 삼각형을 이루지 않을 조건",
    "tags": [
      "직선의방정식",
      "평행",
      "교점"
    ],
    "content": "세 직선 $2x-y=0$, $x+y-6=0$, $3x-ky+4=0$이 삼각형을 이루지 않도록 하는 모든 실수 $k$의 값의 합은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "세 직선이 삼각형을 이루지 않으려면 두 직선이 평행하거나 세 직선이 한 점에서 만나야 한다.\n(i) $3x-ky+4=0$이 $2x-y=0$과 평행할 때: $\\dfrac{3}{2}=\\dfrac{-k}{-1}\\ne\\dfrac{4}{0}$에서 $k=\\dfrac{3}{2}$\n(ii) $3x-ky+4=0$이 $x+y-6=0$과 평행할 때: $\\dfrac{3}{1}=\\dfrac{-k}{1}\\ne\\dfrac{4}{-6}$에서 $k=-3$\n(iii) 세 직선이 한 점에서 만날 때: $2x-y=0$과 $x+y-6=0$의 교점 $(2, 4)$가 $3x-ky+4=0$ 위에 있으므로\n$6-4k+4=0 \\implies k=\\dfrac{5}{2}$\n따라서 모든 실수 $k$의 값의 합은 $\\dfrac{3}{2}+(-3)+\\dfrac{5}{2}=1$이다.",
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
    "difficultyReason": "두 직선과의 평행 조건 두 가지와 세 직선의 한 점 교차 조건을 모두 구해 합산하는 4단계 문항이다.",
    "primaryMethod": "세 번째 직선이 앞 두 직선 중 하나와 평행한 경우와 두 직선의 교점 $(2,4)$를 지나는 경우로 나눈다.",
    "decisiveStep": "세 값 $k=\\dfrac{3}{2}, -3, \\dfrac{5}{2}$를 빠짐없이 구해 합 $1$을 얻는다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_CONCURRENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-063",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "x축에 접하는 원의 일반형",
    "tags": [
      "원의방정식",
      "축에접하는원"
    ],
    "content": "중심의 좌표가 $(3, -4)$이고 $x$축에 접하는 원의 방정식이 $x^2+y^2+Ax+By+C=0$일 때, 상수 $A, B, C$에 대하여 $A+B+C$의 값은? [4.9점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "중심이 $(3, -4)$이고 $x$축에 접하는 원의 반지름의 길이는 $|-4|=4$이다.\n따라서 원의 방정식은 $(x-3)^2+(y+4)^2=16$이고, 이를 전개하면\n$x^2+y^2-6x+8y+9=0$\n그러므로 $A=-6$, $B=8$, $C=9$이므로 $A+B+C=-6+8+9=11$이다.",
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
    "difficultyReason": "$x$축에 접하는 원의 반지름이 중심 $y$좌표의 절댓값임을 이용해 일반형 계수를 구하는 2단계 문항이다.",
    "primaryMethod": "반지름 $r=|-4|=4$로 표준형 $(x-3)^2+(y+4)^2=16$을 세운 뒤 전개해 계수를 합한다.",
    "decisiveStep": "일반형 $x^2+y^2-6x+8y+9=0$에서 $A+B+C=11$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.7,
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
    "category": "x축과 직선에 동시에 접하는 원",
    "tags": [
      "원의방정식",
      "접선",
      "점과직선사이의거리"
    ],
    "content": "좌표평면에서 중심이 제$1$사분면 위에 있고 반지름의 길이가 $2$인 원이 $x$축과 직선 $y=\\sqrt{3}x$에 동시에 접한다. 이 원의 중심의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [3.7점]",
    "choices": [
      "$2+\\sqrt{3}$",
      "$2+2\\sqrt{3}$",
      "$4+\\sqrt{3}$",
      "$2+3\\sqrt{3}$",
      "$4+2\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "중심 $(a, b)$가 제$1$사분면 위에 있고 반지름의 길이가 $2$인 원이 $x$축에 접하므로 $a>0$, $b=2$이다.\n이 원이 직선 $\\sqrt{3}x-y=0$에도 접하므로 중심 $(a, 2)$에서 직선까지의 거리가 $2$이다.\n$\\dfrac{|\\sqrt{3}a-2|}{\\sqrt{(\\sqrt{3})^2+(-1)^2}}=2 \\implies |\\sqrt{3}a-2|=4$\n$\\sqrt{3}a-2=4$이면 $a=2\\sqrt{3}>0$이고, $\\sqrt{3}a-2=-4$이면 $a<0$이므로 모순이다.\n따라서 $a=2\\sqrt{3}$, $b=2$이므로 $a+b=2+2\\sqrt{3}$이다.",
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
    "difficultyReason": "제1사분면에서 $x$축과 직선에 동시에 접하는 조건으로 중심 좌표를 구하는 3단계 문항이다.",
    "primaryMethod": "중심 $(a,2)$ ($a>0$)와 직선 $\\sqrt{3}x-y=0$ 사이 거리가 $2$임을 이용해 $a$를 구한다.",
    "decisiveStep": "$|\\sqrt{3}a-2|=4$ 중 $a>0$ 조건에 맞는 $a=2\\sqrt{3}$을 선택한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_TANGENCY",
      "COND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "정사각형 내부 점의 자취의 길이",
    "tags": [
      "평면좌표",
      "자취",
      "원의방정식"
    ],
    "content": "한 변의 길이가 $6$인 정사각형 $ABCD$의 내부의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{CP}^2=38$이 성립할 때, 점 $P$가 나타내는 도형의 길이는? [5.2점]",
    "choices": [
      "$\\pi$",
      "$\\sqrt{2}\\pi$",
      "$\\dfrac{3}{2}\\pi$",
      "$\\sqrt{3}\\pi$",
      "$2\\pi$"
    ],
    "answer": "⑤",
    "solution": "점 $B$를 원점 $(0, 0)$, 변 $BC$를 $x$축, 변 $BA$를 $y$축 위에 놓으면 $A(0, 6)$, $C(6, 0)$이고 점 $P(x, y)$는 $0<x<6$, $0<y<6$을 만족한다.\n$\\overline{AP}^2+\\overline{CP}^2=x^2+(y-6)^2+(x-6)^2+y^2=38$\n$2x^2-12x+2y^2-12y+72=38 \\implies (x-3)^2+(y-3)^2=1$\n중심 $(3, 3)$은 정사각형의 중심이고 반지름의 길이 $1$은 변까지의 거리 $3$보다 작으므로 이 원 전체가 정사각형 내부에 포함된다.\n따라서 점 $P$가 나타내는 도형의 길이는 $2\\pi\\cdot 1=2\\pi$이다.",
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
    "difficultyReason": "정사각형을 좌표평면에 도입해 거리 제곱 합 조건을 원의 방정식으로 정리하고 정사각형 내부 포함 여부까지 확인하는 4단계 심화 문항이다.",
    "primaryMethod": "정사각형에 좌표축을 도입해 $\\overline{AP}^2+\\overline{CP}^2=38$을 $(x-3)^2+(y-3)^2=1$로 정리한다.",
    "decisiveStep": "반지름 $1<3$이므로 원 전체가 정사각형 내부에 놓임을 확인해 둘레 $2\\pi$를 구한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTERIOR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "두 직선의 수직 조건 증명 빈칸 추론",
    "tags": [
      "직선의방정식",
      "수직조건",
      "피타고라스정리"
    ],
    "content": "다음은 두 직선 $y=\\dfrac{1}{4}x$, $y=mx$가 서로 수직일 때, $m=-4$임을 보이는 과정이다. 빈칸에 알맞지 않은 것은? [4.4점]<br><br>두 직선 $y=\\dfrac{1}{4}x$, $y=mx$와 직선 $x=4$의 교점을 각각 $P(4, \\text{(가)})$, $Q(4, 4m)$이라 하자. $\\overline{OP}^2=\\text{(나)}$, $\\overline{OQ}^2=\\text{(다)}$, $\\overline{PQ}^2=\\text{(라)}$이다. 삼각형 $POQ$는 $\\angle POQ=90^\\circ$인 직각삼각형이므로 $\\text{(마)}=\\text{(라)}$이고, 이 식을 정리하면 $m=-4$이다.",
    "choices": [
      "(가) $4$",
      "(나) $17$",
      "(다) $16m^2+16$",
      "(라) $(4m-1)^2$",
      "(마) $16m^2+33$"
    ],
    "answer": "①",
    "solution": "직선 $y=\\dfrac{1}{4}x$에 $x=4$를 대입하면 $y=1$이므로 $P(4, 1)$, 즉 (가)에 알맞은 수는 $1$이다.\n$\\overline{OP}^2=4^2+1^2=17$ (나 맞음)\n$\\overline{OQ}^2=4^2+(4m)^2=16m^2+16$ (다 맞음)\n$\\overline{PQ}^2=(4m-1)^2$ (라 맞음)\n피타고라스 정리에 의해 $\\overline{OP}^2+\\overline{OQ}^2=\\overline{PQ}^2$이므로 (마)는 $17+16m^2+16=16m^2+33$이다. (마 맞음)\n따라서 알맞지 않은 것은 (가)이다.",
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
    "difficultyReason": "직선 수직 조건의 피타고라스 정리 유도 과정에서 교점 좌표와 선분 길이 제곱 식을 단계별로 검증하는 3단계 문항이다.",
    "primaryMethod": "직선 $x=4$와의 교점 $P(4,1), Q(4,4m)$에서 피타고라스 정리 각 항을 확인한다.",
    "decisiveStep": "(가)는 $y=\\dfrac{1}{4}\\cdot 4=1$이므로 $4$가 옳지 않음을 찾는다.",
    "crossConceptKeys": [
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [
      "COND_PERPENDICULAR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-062",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "절대부등식 연립 조건",
    "tags": [
      "이차부등식",
      "판별식",
      "절대부등식"
    ],
    "content": "다음 두 조건을 모두 만족시키는 정수 $k$의 개수는? [5.0점]<br><br>(가) 모든 실수 $x$에 대하여 이차부등식 $k(x^2-2x+5)<2x$가 성립한다.<br>(나) 부등식 $(k+5)x^2-kx+1\\le 0$을 만족시키는 실수 $x$가 존재하지 않는다.",
    "choices": [
      "$6$개",
      "$5$개",
      "$4$개",
      "$3$개",
      "$2$개"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $kx^2-2(k+1)x+5k<0$이 모든 실수 $x$에 대하여 성립하므로 $k<0$이고 판별식 $\\dfrac{D_1}{4}<0$이어야 한다.\n$\\dfrac{D_1}{4}=(k+1)^2-5k^2=-4k^2+2k+1<0 \\implies 4k^2-2k-1>0$\n$k<\\dfrac{1-\\sqrt{5}}{4}$ 또는 $k>\\dfrac{1+\\sqrt{5}}{4}$이고 $k<0$이므로 정수 $k$는 $k\\le -1$이다.\n조건 (나)에서 모든 실수 $x$에 대하여 $(k+5)x^2-kx+1>0$이 성립해야 한다.\n$k=-5$이면 $5x+1>0$으로 모든 실수에서 성립하지 않으므로 $k+5>0$이고 판별식 $D_2<0$이어야 한다.\n$D_2=k^2-4(k+5)=k^2-4k-20<0 \\implies 2-2\\sqrt{6}<k<2+2\\sqrt{6}$\n$2-2\\sqrt{6}\\approx -2.9$이므로 조건 (가), (나)를 모두 만족시키는 정수 $k$는 $-2, -1$의 $2$개이다.",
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
    "difficultyReason": "항상 성립하는 두 이차부등식 조건에서 최고차항 부호, $k+5=0$ 예외, 무리수 근의 어림값 판정까지 결합한 5단계 심화 문항이다.",
    "primaryMethod": "조건 (가)의 $k<0, D_1<0$과 조건 (나)의 $k+5>0, D_2<0$을 각각 풀어 정수 $k$의 교집합을 구한다.",
    "decisiveStep": "$k\\le -1$과 $2-2\\sqrt{6}<k<2+2\\sqrt{6}$을 연립해 정수 $-2, -1$을 찾는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_ALL_REAL",
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "연립방정식의 유일한 해와 원의 접선",
    "tags": [
      "연립방정식",
      "원의방정식",
      "접선"
    ],
    "content": "[서술형 1] 연립방정식 $\\begin{cases}3x-y=k\\\\x^2+y^2=5\\end{cases}$이 오직 한 쌍의 해를 갖도록 하는 양수 $k$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$5\\sqrt{2}$",
    "solution": "연립방정식이 오직 한 쌍의 해를 가지므로 직선 $3x-y-k=0$은 원 $x^2+y^2=5$에 접한다.\n원의 중심 $(0, 0)$에서 직선 $3x-y-k=0$까지의 거리가 반지름 $\\sqrt{5}$와 같으므로\n$\\dfrac{|-k|}{\\sqrt{3^2+(-1)^2}}=\\sqrt{5} \\implies \\dfrac{|k|}{\\sqrt{10}}=\\sqrt{5} \\implies |k|=5\\sqrt{2}$\n$k>0$이므로 $k=5\\sqrt{2}$이다.",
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
    "difficultyReason": "연립방정식의 유일해 조건을 원과 직선의 접선 조건으로 해석해 거리 공식을 쓰는 3단계 서술형 문항이다.",
    "primaryMethod": "직선 $3x-y-k=0$과 원 $x^2+y^2=5$가 접할 조건을 중심 거리 등식으로 세운다.",
    "decisiveStep": "$\\dfrac{|k|}{\\sqrt{10}}=\\sqrt{5}$에서 양수 $k=5\\sqrt{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_UNIQUE_SOLUTION",
      "COND_TANGENCY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "매개변수 연립이차부등식의 정수 해 개수",
    "tags": [
      "연립부등식",
      "이차부등식",
      "정수해"
    ],
    "content": "[서술형 2] 연립이차부등식 $\\begin{cases}x^2-4x-5\\ge 0\\\\x^2+(4-a)x-4a<0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $3$개가 되도록 하는 모든 실수 $a$의 값의 범위를 구하시오. [6점]",
    "choices": [],
    "answer": "$-8\\le a<-7$ 또는 $-1<a\\le 5$",
    "solution": "첫째 부등식 $(x+1)(x-5)\\ge 0$의 해는 $x\\le -1$ 또는 $x\\ge 5$이다.\n둘째 부등식은 $(x+4)(x-a)<0$이므로 $a$의 값에 따라 세 경우로 나눈다.\n(i) $a>-4$일 때: 해는 $-4<x<a$이다. 공통 범위에 정수 $x$가 $3$개 있으려면 $-3, -2, -1$만 포함되어야 하므로 $-1<a\\le 5$이다.\n(ii) $a=-4$일 때: $(x+4)^2<0$이므로 해가 없다.\n(iii) $a<-4$일 때: 해는 $a<x<-4$이고 모두 $x\\le -1$을 만족한다. 정수가 $3$개이려면 $-7, -6, -5$만 포함되어야 하므로 $-8\\le a<-7$이다.\n따라서 구하는 실수 $a$의 값의 범위는 $-8\\le a<-7$ 또는 $-1<a\\le 5$이다.",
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
    "difficultyReason": "미지수 $a$와 $-4$의 대소에 따라 부등식 해의 방향을 분류하고 경계 등호 포함 여부를 정밀하게 판정하는 5단계 심화 서술형 문항이다.",
    "primaryMethod": "$a>-4, a=-4, a<-4$ 세 경우로 나누어 정수 $3$개가 포함되는 경계의 등호 포함 여부를 판정한다.",
    "decisiveStep": "열린구간 $(a,-4)$와 $(-4,a)$의 끝점 등호 포함 여부($-8\\le a<-7$, $-1<a\\le 5$)를 정확히 가린다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "삼각형의 넓이를 이등분하는 직선",
    "tags": [
      "직선의방정식",
      "삼각형의넓이"
    ],
    "content": "[서술형 3] 세 점 $O(0, 0)$, $A(8, 0)$, $B(2, 6)$을 꼭짓점으로 하는 삼각형 $OAB$에 대하여 다음 물음에 답하시오. [5점]<br>(1) 두 점 $A(8, 0)$, $B(2, 6)$을 지나는 직선의 방정식을 구하시오. [2점]<br>(2) 삼각형 $OAB$의 넓이를 직선 $y=2x+k$가 이등분할 때, 상수 $k$의 값을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $y=-x+8$  (2) $k=-4$",
    "solution": "(1) 두 점 $A(8, 0)$, $B(2, 6)$을 지나는 직선의 기울기는 $\\dfrac{6-0}{2-8}=-1$이므로 방정식은 $y=-(x-8)=-x+8$이다.\n(2) 삼각형 $OAB$의 넓이는 $\\dfrac{1}{2}\\times 8\\times 6=24$이므로 이등분된 넓이는 $12$이다.\n$k=0$이면 직선은 $AB$와 $\\left(\\dfrac{8}{3},\\dfrac{16}{3}\\right)$에서 만나고 직선 아래쪽의 넓이는 $\\dfrac{64}{3}>12$이다. 따라서 이등분하려면 직선을 아래로 옮겨야 하며 $-16<k<0$에서 두 변 $OA$, $AB$를 지난다.<br>직선 $y=2x+k$가 선분 $OA$와 만나는 점을 $P\\left(-\\dfrac{k}{2}, 0\\right)$, 선분 $AB$와 만나는 점을 $Q$라 하자.\n$2x+k=-x+8$에서 $3x=8-k$이므로 $Q$의 $y$좌표는 $-\\dfrac{8-k}{3}+8=\\dfrac{16+k}{3}$이다.\n삼각형 $PAQ$의 넓이가 $12$이므로\n$\\dfrac{1}{2}\\left(8+\\dfrac{k}{2}\\right)\\cdot\\dfrac{16+k}{3}=12 \\implies \\dfrac{(16+k)^2}{12}=12 \\implies (16+k)^2=144$\n$16+k>0$이므로 $16+k=12$, 즉 $k=-4$이다. (이때 $P(2, 0)$은 선분 $OA$ 위에 있다.)",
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
    "difficultyReason": "직선 $AB$의 방정식을 구한 뒤 직선 $y=2x+k$가 자르는 삼각형의 넓이 방정식을 세워 $k$를 구하는 4단계 서술형 문항이다.",
    "primaryMethod": "직선 $y=2x+k$와 $x$축, 직선 $AB$의 교점으로 만든 삼각형 넓이가 $12$임을 이차방정식으로 푼다.",
    "decisiveStep": "$(16+k)^2=144$에서 $P$가 선분 $OA$ 위에 놓이는 $k=-4$를 확정한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_AREA_BISECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 현의 길이와 삼각형 넓이의 최댓값",
    "tags": [
      "원의방정식",
      "현의길이",
      "삼각형의넓이"
    ],
    "content": "[서술형 4] 원 $x^2+y^2-4x+6y-87=0$과 직선 $3x-4y+12=0$이 만나는 두 점을 $A$, $B$라 할 때, 다음 물음에 답하시오. [5점]<br>(1) 선분 $AB$의 길이를 구하시오. [3점]<br>(2) 원 위의 한 점 $P$에 대하여 삼각형 $PAB$의 넓이의 최댓값을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $16$  (2) $128$",
    "solution": "(1) 원의 방정식을 표준형으로 변형하면 $(x-2)^2+(y+3)^2=100$이므로 중심은 $C(2, -3)$, 반지름의 길이는 $r=10$이다.\n중심 $C(2, -3)$에서 직선 $3x-4y+12=0$까지의 거리 $d$는\n$d=\\dfrac{|3(2)-4(-3)+12|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{30}{5}=6$\n따라서 현 $AB$의 길이는 $\\overline{AB}=2\\sqrt{r^2-d^2}=2\\sqrt{100-36}=16$이다.\n(2) 삼각형 $PAB$의 높이의 최댓값은 $r+d=10+6=16$이므로 넓이의 최댓값은\n$\\dfrac{1}{2}\\times 16\\times 16=128$이다.",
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
    "difficultyReason": "원의 중심에서 직선까지의 거리를 구해 현의 길이를 계산하고 반지름을 더한 최대 높이로 넓이를 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "중심 $(2,-3)$과 직선 사이 거리 $d=6$으로 현의 길이 $2\\sqrt{r^2-d^2}=16$을 구하고 최대 높이 $r+d=16$으로 넓이를 구한다.",
    "decisiveStep": "현의 길이 $16$과 최대 높이 $16$으로 넓이 최댓값 $128$을 구한다.",
    "crossConceptKeys": [
      "CC_PYTHAGORAS",
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  }
];
