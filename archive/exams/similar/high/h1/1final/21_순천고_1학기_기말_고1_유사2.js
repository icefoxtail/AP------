window.examTitle = "21_순천고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2021 순천고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_순천고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/21_순천고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    2,
    1,
    3,
    4,
    2,
    5,
    3,
    5,
    2,
    5,
    1,
    2,
    4,
    1,
    4,
    1,
    4,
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "양변 절댓값 부등식",
    "tags": [
      "절댓값",
      "이차부등식",
      "정수해"
    ],
    "content": "부등식 $|2x-5|\\le |x+1|$을 만족시키는 모든 정수 $x$의 값의 합은? [3.9점]",
    "choices": [
      "$14$",
      "$18$",
      "$20$",
      "$21$",
      "$24$"
    ],
    "answer": "③",
    "solution": "양변이 음이 아니므로 양변을 제곱하면\n$(2x-5)^2\\le (x+1)^2 \\implies 4x^2-20x+25\\le x^2+2x+1$\n$3x^2-22x+24\\le 0 \\implies (3x-4)(x-6)\\le 0$\n따라서 $\\dfrac{4}{3}\\le x\\le 6$이므로 정수 $x$는 $2, 3, 4, 5, 6$이다.\n구하는 합은 $2+3+4+5+6=20$이다.",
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
    "difficultyReason": "양변에 절댓값이 있는 부등식을 제곱해 이차부등식으로 바꾼 뒤 정수 해의 합을 구하는 2단계 문항이다.",
    "primaryMethod": "양변을 제곱해 얻은 이차부등식 $(3x-4)(x-6)\\le 0$을 풀어 정수 해를 더한다.",
    "decisiveStep": "부등식 해 $\\dfrac{4}{3}\\le x\\le 6$에서 정수 $2,3,4,5,6$을 찾아 합 $20$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-049",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.4,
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
    "category": "이차부등식의 해와 계수",
    "tags": [
      "이차부등식",
      "근과계수의관계"
    ],
    "content": "이차부등식 $x^2-ax+b<0$의 해가 $-1<x<4$일 때, 이차부등식 $bx^2+ax+1<0$의 해는? [3.4점]",
    "choices": [
      "$-\\dfrac{1}{4}<x<1$",
      "$x<-\\dfrac{1}{4}$ 또는 $x>1$",
      "$-1<x<\\dfrac{1}{4}$",
      "$x<-1$ 또는 $x>\\dfrac{1}{4}$",
      "해가 없다"
    ],
    "answer": "②",
    "solution": "해가 $-1<x<4$이고 $x^2$의 계수가 $1$인 이차부등식은 $(x+1)(x-4)<0$, 즉 $x^2-3x-4<0$이다.\n계수를 비교하면 $a=3$, $b=-4$이다.\n이를 $bx^2+ax+1<0$에 대입하면 $-4x^2+3x+1<0$, 즉 $4x^2-3x-1>0$이다.\n$(4x+1)(x-1)>0$이므로 구하는 해는 $x<-\\dfrac{1}{4}$ 또는 $x>1$이다.",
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
    "difficultyReason": "주어진 해로 미정계수 $a,b$를 구한 뒤 음수 최고차항 계수 $b$를 대입해 부등호 방향을 바꾸어 푸는 2단계 문항이다.",
    "primaryMethod": "$(x+1)(x-4)<0$에서 $a=3, b=-4$를 구하고 $-4x^2+3x+1<0$의 양변에 $-1$을 곱해 인수분해한다.",
    "decisiveStep": "최고차항 계수 $b=-4$가 음수이므로 부등호 방향이 바뀌어 $x<-\\dfrac{1}{4}$ 또는 $x>1$이 된다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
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
    "category": "삼각형의 무게중심",
    "tags": [
      "평면좌표",
      "무게중심"
    ],
    "content": "세 점 $A(3, a)$, $B(-5, 7)$, $C(b, -4)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심 $G$의 좌표가 $(2, 1)$일 때, $a+b$의 값은? [3.5점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "①",
    "solution": "삼각형 $ABC$의 무게중심 $G$의 좌표가 $(2, 1)$이므로\n$\\dfrac{3-5+b}{3}=2 \\implies b-2=6 \\implies b=8$\n$\\dfrac{a+7-4}{3}=1 \\implies a+3=3 \\implies a=0$\n따라서 $a+b=0+8=8$이다.",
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
    "difficultyReason": "무게중심 좌표 공식에 세 꼭짓점의 좌표를 대입해 미지수 $a,b$를 구하는 1단계 문항이다.",
    "primaryMethod": "무게중심의 $x, y$좌표 공식으로 $b=8$, $a=0$을 각각 구한다.",
    "decisiveStep": "두 좌표 식에서 $a=0, b=8$을 바로 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-057",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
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
    "category": "선분의 수직이등분선",
    "tags": [
      "직선의방정식",
      "수직이등분선"
    ],
    "content": "두 점 $A(-2, 5)$, $B(4, -1)$을 이은 선분 $AB$의 수직이등분선이 점 $(k, 4)$를 지날 때, 상수 $k$의 값은? [3.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "선분 $AB$의 중점의 좌표는 $\\left(\\dfrac{-2+4}{2}, \\dfrac{5-1}{2}\\right)=(1, 2)$이고,\n직선 $AB$의 기울기는 $\\dfrac{-1-5}{4-(-2)}=-1$이므로 수직이등분선의 기울기는 $1$이다.\n따라서 수직이등분선의 방정식은 $y-2=x-1$, 즉 $y=x+1$이다.\n이 직선이 점 $(k, 4)$를 지나므로 $4=k+1 \\implies k=3$이다.",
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
    "difficultyReason": "선분의 수직이등분선 방정식을 구한 뒤 지나는 점의 $y$좌표를 대입해 $k$를 구하는 2단계 문항이다.",
    "primaryMethod": "중점 $(1,2)$와 수직 기울기 $1$로 수직이등분선 $y=x+1$을 구해 $(k,4)$를 대입한다.",
    "decisiveStep": "수직이등분선 $y=x+1$에 $y=4$를 대입해 $k=3$을 구한다.",
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "원점을 지나고 점과의 거리가 주어진 직선",
    "tags": [
      "직선의방정식",
      "점과직선사이의거리"
    ],
    "content": "원점을 지나고 점 $(2, 3)$에서의 거리가 $2$인 직선의 방정식을 &lt;보기&gt;에서 있는 대로 고른 것은? [3.6점]<br><br>&lt;보기&gt;<br>ㄱ. $y=\\dfrac{5}{12}x$    ㄴ. $y=\\dfrac{12}{5}x$    ㄷ. $x=0$    ㄹ. $y=0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ"
    ],
    "answer": "④",
    "solution": "원점을 지나는 직선은 $y=mx$ 또는 $x=0$의 꼴이다.\n(i) 직선 $x=0$과 점 $(2, 3)$ 사이의 거리는 $|2|=2$이므로 조건을 만족한다. (ㄷ 참)\n(ii) 직선 $mx-y=0$과 점 $(2, 3)$ 사이의 거리가 $2$이므로\n$\\dfrac{|2m-3|}{\\sqrt{m^2+1}}=2 \\implies (2m-3)^2=4(m^2+1) \\implies 4m^2-12m+9=4m^2+4$\n$12m=5 \\implies m=\\dfrac{5}{12}$\n따라서 직선 $y=\\dfrac{5}{12}x$도 조건을 만족한다. (ㄱ 참)\n그러므로 옳은 것은 ㄱ, ㄷ이다.",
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
    "difficultyReason": "$y=mx$ 꼴뿐 아니라 $y$축($x=0$)의 가능성까지 빠짐없이 확인해야 하는 2단계 문항이다.",
    "primaryMethod": "$y=mx$에 거리 공식을 적용해 $m=\\dfrac{5}{12}$를 구하고, 기울기가 정의되지 않는 $x=0$도 거리가 $2$임을 확인한다.",
    "decisiveStep": "이차항 $4m^2$이 소거될 때 누락되는 직선 $x=0$을 함께 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.3,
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
    "category": "원이 될 조건과 반지름 범위",
    "tags": [
      "원의방정식",
      "표준형"
    ],
    "content": "방정식 $x^2+y^2-4x+6y+k=0$이 반지름의 길이가 $2$ 이상인 원을 나타내도록 하는 실수 $k$의 값의 범위는? [3.3점]",
    "choices": [
      "$k<9$",
      "$k\\le 9$",
      "$k>9$",
      "$k\\ge 9$",
      "$k\\le 13$"
    ],
    "answer": "②",
    "solution": "주어진 방정식을 표준형으로 변형하면\n$(x-2)^2+(y+3)^2=13-k$\n반지름의 길이가 $2$ 이상인 원을 나타내려면 $13-k\\ge 2^2=4$이어야 하므로 $k\\le 9$이다.",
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
    "difficultyReason": "일반형을 표준형으로 변형한 뒤 반지름의 길이 $2$ 이상 조건을 부등식으로 푸는 2단계 문항이다.",
    "primaryMethod": "표준형 $(x-2)^2+(y+3)^2=13-k$에서 우변이 $4$ 이상일 조건을 푼다.",
    "decisiveStep": "반지름 $r\\ge 2$에서 $13-k\\ge 4$, 즉 $k\\le 9$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-067",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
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
    "category": "두 좌표축에 동시에 접하는 원",
    "tags": [
      "원의방정식",
      "축에접하는원"
    ],
    "content": "점 $(-1, 2)$를 지나고 $x$축과 $y$축에 동시에 접하는 두 원이 있다. 이 두 원의 중심 사이의 거리는? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$3\\sqrt{2}$",
      "$5$",
      "$4\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "점 $(-1, 2)$가 제$2$사분면 위의 점이므로 $x$축과 $y$축에 동시에 접하는 원의 반지름의 길이를 $r$ ($r>0$)라 하면 중심의 좌표는 $(-r, r)$이다.\n원 $(x+r)^2+(y-r)^2=r^2$이 점 $(-1, 2)$를 지나므로\n$(-1+r)^2+(2-r)^2=r^2 \\implies r^2-6r+5=0 \\implies (r-1)(r-5)=0$\n따라서 두 원의 중심은 $(-1, 1)$과 $(-5, 5)$이므로 두 중심 사이의 거리는\n$\\sqrt{(-5+1)^2+(5-1)^2}=\\sqrt{16+16}=4\\sqrt{2}$이다.",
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
    "difficultyReason": "제2사분면에서 두 축에 동시에 접하는 원의 중심을 $(-r, r)$로 설정해 두 중심 사이 거리를 구하는 3단계 문항이다.",
    "primaryMethod": "제2사분면 동시 접원 $(x+r)^2+(y-r)^2=r^2$에 $(-1,2)$를 대입해 두 반지름을 구한다.",
    "decisiveStep": "두 중심 $(-1,1), (-5,5)$ 사이의 거리 $4\\sqrt{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_COORDINATE_METRIC"
    ],
    "conditionKeys": [
      "COND_TANGENCY",
      "COND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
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
    "category": "이차함수와 직선의 위치 관계(절대부등식)",
    "tags": [
      "이차함수",
      "이차부등식",
      "판별식"
    ],
    "content": "모든 실수 $x$에서 이차함수 $y=(k-1)x^2+2x+7$의 그래프가 직선 $y=2kx-1$보다 항상 위쪽에 있도록 하는 정수 $k$의 개수는? [4.3점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "모든 실수 $x$에 대하여 $(k-1)x^2+2x+7>2kx-1$, 즉 $(k-1)x^2+2(1-k)x+8>0$이 성립해야 한다.\n이차함수이므로 $k-1\\ne 0$이고, 모든 실수 $x$에서 항상 양수이려면 $k-1>0$ 및 판별식 $\\dfrac{D}{4}<0$이어야 한다.\n$\\dfrac{D}{4}=(1-k)^2-8(k-1)=(k-1)(k-9)<0$\n따라서 $1<k<9$이므로 정수 $k$는 $2, 3, 4, 5, 6, 7, 8$의 $7$개이다.",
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
    "difficultyReason": "그래프의 상하 관계 부등식을 정리해 최고차항 양수 조건과 판별식 $D<0$을 적용하는 3단계 문항이다.",
    "primaryMethod": "부등식 $(k-1)x^2+2(1-k)x+8>0$에서 $k-1>0$과 $\\dfrac{D}{4}=(k-1)(k-9)<0$을 연립한다.",
    "decisiveStep": "판별식 부등식 $1<k<9$에서 정수 $k$가 $7$개임을 센다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_ALL_REAL",
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.6,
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
    "category": "수직선 위 내분점과 외분점의 관계",
    "tags": [
      "평면좌표",
      "내분점",
      "외분점"
    ],
    "content": "수직선 위의 서로 다른 세 점 $A(a)$, $B(b)$, $C(c)$에 대하여 선분 $AB$를 $m:n$으로 내분하는 점 $P(p)$가 선분 $BC$를 $m:n$으로 외분하는 점이 될 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $m\\ne n$, $m>0$, $n>0$) [4.6점]<br><br>&lt;보기&gt;<br>ㄱ. $a=1$, $b=7$, $m=1$, $n=2$이면 $c=11$이다.<br>ㄴ. $a<b$이고 $m>n$이면 $a<p<c<b$이다.<br>ㄷ. $m=2n$이면 $c=\\dfrac{a+3b}{4}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "점 $P(p)$는 선분 $AB$의 $m:n$ 내분점이자 선분 $BC$의 $m:n$ 외분점이므로\n$p=\\dfrac{mb+na}{m+n}=\\dfrac{mc-nb}{m-n}$\nㄱ. $a=1, b=7, m=1, n=2$를 대입하면 $p=\\dfrac{7+2}{3}=3$이고, $3=\\dfrac{c-14}{-1}$에서 $c=11$이다. (참)\nㄴ. $a<b$이면 내분점 $P$는 $a<p<b$에 놓인다. 또 $m>n$일 때 $P$가 선분 $BC$를 $m:n$으로 외분하므로 $\\overline{PB}:\\overline{PC}=m:n$에서 $\\overline{PB}>\\overline{PC}$이고 $P$는 선분 $BC$의 연장선 위 $C$ 쪽에 있다. 따라서 $C$는 $P$와 $B$ 사이에 있으므로 $a<p<c<b$이다. (참)\nㄷ. $m=2n$을 대입하면 $p=\\dfrac{2b+a}{3}=\\dfrac{2c-b}{1}=2c-b$이므로 $2c=\\dfrac{a+5b}{3}$, 즉 $c=\\dfrac{a+5b}{6}$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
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
    "difficultyReason": "수직선 위의 내분점과 외분점이 일치할 때의 대수식과 기하적 점의 순서 관계를 함께 판정하는 5단계 심화 문항이다.",
    "primaryMethod": "내분점과 외분점 식 $\\dfrac{mb+na}{m+n}=\\dfrac{mc-nb}{m-n}$을 세워 ㄱ, ㄷ을 대수적으로, ㄴ을 선분 길이 비로 판정한다.",
    "decisiveStep": "$m>n$일 때 $\\overline{PB}>\\overline{PC}$이므로 $C$가 $P$와 $B$ 사이에 놓임을 파악한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORDER",
      "COND_DISTINCT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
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
    "category": "두 점에서 같은 거리에 있는 직선 위의 점",
    "tags": [
      "평면좌표",
      "두점사이의거리"
    ],
    "content": "두 점 $A(-1, 2)$, $B(3, 4)$에서 같은 거리에 있고 직선 $y=x-4$ 위에 있는 점 $P$의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "점 $P(a, b)$가 직선 $y=x-4$ 위에 있으므로 $b=a-4$이다.\n$\\overline{PA}=\\overline{PB}$에서 $\\overline{PA}^2=\\overline{PB}^2$이므로\n$(a+1)^2+(a-6)^2=(a-3)^2+(a-8)^2$\n$2a^2-10a+37=2a^2-22a+73 \\implies 12a=36 \\implies a=3$\n따라서 $b=3-4=-1$이므로 $a+b=3+(-1)=2$이다.",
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
    "difficultyReason": "직선 위의 점 좌표를 $a$ 하나로 두고 거리 제곱 등식을 풀어 교점을 구하는 2단계 문항이다.",
    "primaryMethod": "$P(a, a-4)$로 두고 $\\overline{PA}^2=\\overline{PB}^2$을 정리해 $a=3, b=-1$을 구한다.",
    "decisiveStep": "양변의 $2a^2$이 소거되어 $12a=36$에서 $a=3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-053",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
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
    "category": "넓이 비를 이용한 외분점",
    "tags": [
      "평면좌표",
      "외분점",
      "넓이비"
    ],
    "content": "두 점 $A(-1, 3)$, $B(3, 5)$를 이은 선분 $AB$의 연장선 위에 점 $P$가 있다. 삼각형 $OBP$의 넓이가 삼각형 $OAP$의 넓이의 $3$배일 때, 점 $P$의 좌표를 $(a, b)$라 하자. $a+b$의 값은? (단, $O$는 원점이다.) [4.4점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "점 $P$가 선분 $AB$의 연장선 위에 있으므로 두 삼각형 $OBP$와 $OAP$는 원점 $O$에서 직선 $AB$에 내린 높이가 같다.\n넓이의 비가 $\\triangle OBP:\\triangle OAP=3:1$이므로 $\\overline{BP}:\\overline{AP}=3:1$이다.\n점 $P$가 선분 $AB$ 밖에 있으므로 $P$는 선분 $AB$를 $1:3$으로 외분하는 점이다.\n$P\\left(\\dfrac{1\\cdot 3-3\\cdot(-1)}{1-3}, \\dfrac{1\\cdot 5-3\\cdot 3}{1-3}\\right)=(-3, 2)$\n따라서 $a=-3$, $b=2$이므로 $a+b=-1$이다.",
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
    "difficultyReason": "선분의 연장선 위라는 조건과 넓이 비를 연결해 외분점 공식을 적용하는 3단계 문항이다.",
    "primaryMethod": "높이가 같으므로 $\\overline{AP}:\\overline{BP}=1:3$이고 연장선 위이므로 $1:3$ 외분점 공식을 쓴다.",
    "decisiveStep": "연장선 위이므로 내분점이 아니라 $1:3$ 외분점 $(-3,2)$임을 확정한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_RATIO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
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
    "category": "삼각형의 넓이 비와 내분점 직선",
    "tags": [
      "평면좌표",
      "내분점",
      "직선의방정식"
    ],
    "content": "세 점 $A(2, 7)$, $B(-1, 1)$, $C(5, 4)$에 대하여 점 $A$를 지나는 직선 $l$이 선분 $BC$와 만나는 점을 $D$라 하자. $\\triangle ABD:\\triangle ADC=1:2$일 때, 직선 $l$의 방정식은? [4.2점]",
    "choices": [
      "$y=5x-3$",
      "$y=5x+3$",
      "$y=3x+1$",
      "$y=2x+3$",
      "$y=4x-1$"
    ],
    "answer": "①",
    "solution": "두 삼각형 $ABD$와 $ADC$는 꼭짓점 $A$를 공유하므로 높이가 같다.\n넓이의 비가 $1:2$이므로 $\\overline{BD}:\\overline{DC}=1:2$, 즉 점 $D$는 선분 $BC$를 $1:2$로 내분하는 점이다.\n$D\\left(\\dfrac{1\\cdot 5+2\\cdot(-1)}{1+2}, \\dfrac{1\\cdot 4+2\\cdot 1}{1+2}\\right)=(1, 2)$\n직선 $l$은 두 점 $A(2, 7)$, $D(1, 2)$를 지나므로 기울기는 $\\dfrac{7-2}{2-1}=5$이고, 방정식은 $y-2=5(x-1)$, 즉 $y=5x-3$이다.",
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
    "difficultyReason": "넓이 비를 밑변의 내분비로 바꿔 내분점 $D$를 구한 뒤 직선 $AD$의 방정식을 세우는 3단계 문항이다.",
    "primaryMethod": "$1:2$ 내분점 $D(1,2)$를 구하고 두 점 $A(2,7), D(1,2)$를 지나는 직선을 세운다.",
    "decisiveStep": "$D(1,2)$와 $A(2,7)$의 기울기 $5$로 $y=5x-3$을 구한다.",
    "crossConceptKeys": [
      "CC_LINE_EQUATION",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_RATIO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.7,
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
    "category": "직각삼각형의 외심",
    "tags": [
      "평면좌표",
      "직각삼각형",
      "외심"
    ],
    "content": "자연수 $n$에 대하여 좌표평면에서 점 $A(0, 1)$을 지나는 직선과 점 $B(n, 1)$을 지나는 직선이 점 $P(2, 5)$에서 서로 수직으로 만날 때, 삼각형 $ABP$의 외심의 좌표를 $(a, b)$라 하자. $ab$의 값은? [4.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "직선 $AP$와 직선 $BP$가 서로 수직이므로 기울기의 곱이 $-1$이다.\n직선 $AP$의 기울기는 $\\dfrac{5-1}{2-0}=2$이므로 직선 $BP$의 기울기는 $-\\dfrac{1}{2}$이다.\n$\\dfrac{5-1}{2-n}=-\\dfrac{1}{2} \\implies 2-n=-8 \\implies n=10$\n한편 $\\angle APB=90^\\circ$인 직각삼각형 $ABP$의 외심은 빗변 $AB$의 중점이므로\n$(a, b)=\\left(\\dfrac{0+10}{2}, \\dfrac{1+1}{2}\\right)=(5, 1)$\n따라서 $ab=5\\cdot 1=5$이다.",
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
    "difficultyReason": "수직 조건으로 $n$을 구한 뒤 직각삼각형의 외심이 빗변의 중점임을 이용해 좌표를 구하는 3단계 문항이다.",
    "primaryMethod": "기울기 곱이 $-1$임을 이용해 $n=10$을 구하고, 직각삼각형 외심이 빗변 $AB$의 중점임을 쓴다.",
    "decisiveStep": "빗변 $AB$의 중점 $(5,1)$이 외심임을 이용해 $ab=5$를 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-057",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평행선과 삼각형의 넓이",
    "tags": [
      "직선의방정식",
      "평행선",
      "삼각형의넓이"
    ],
    "content": "두 점 $O(0, 0)$, $A(3, 4)$와 직선 $4x-3y+15=0$ 위의 한 점 $P$를 꼭짓점으로 하는 삼각형 $OAP$의 넓이는? [4.0점]",
    "choices": [
      "$5$",
      "$6$",
      "$\\dfrac{13}{2}$",
      "$\\dfrac{15}{2}$",
      "$15$"
    ],
    "answer": "④",
    "solution": "두 점 $O(0, 0)$, $A(3, 4)$를 지나는 직선 $OA$의 방정식은 $4x-3y=0$이므로 직선 $4x-3y+15=0$과 평행하다.\n따라서 점 $P$의 위치에 관계없이 삼각형 $OAP$의 높이는 평행한 두 직선 사이의 거리와 같다.\n높이 $h=\\dfrac{|15-0|}{\\sqrt{4^2+(-3)^2}}=\\dfrac{15}{5}=3$, 밑변 $\\overline{OA}=\\sqrt{3^2+4^2}=5$이므로\n삼각형 $OAP$의 넓이는 $\\dfrac{1}{2}\\times 5\\times 3=\\dfrac{15}{2}$이다.",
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
    "difficultyReason": "직선 $OA$와 주어진 직선이 평행함을 파악해 평행선 거리로 삼각형의 높이를 구하는 2단계 문항이다.",
    "primaryMethod": "직선 $OA: 4x-3y=0$과 평행한 직선 $4x-3y+15=0$ 사이의 거리 $3$을 높이로 쓴다.",
    "decisiveStep": "밑변 $\\overline{OA}=5$와 평행선 거리 $3$으로 넓이 $\\dfrac{15}{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "category": "두 접선이 이루는 각이 60°인 점의 자취",
    "tags": [
      "원의방정식",
      "접선",
      "자취"
    ],
    "content": "원 $x^2+y^2=12$ 밖의 점 $P(a, b)$에서 이 원에 그은 두 접선의 접점을 각각 $A$, $B$라 하자. $\\angle APB$의 크기가 $60^\\circ$일 때, 점 $P$가 나타내는 도형의 길이는? [4.5점]",
    "choices": [
      "$8\\sqrt{3}\\pi$",
      "$12\\pi$",
      "$6\\sqrt{3}\\pi$",
      "$8\\pi$",
      "$4\\sqrt{3}\\pi$"
    ],
    "answer": "①",
    "solution": "원의 중심을 $O$, 한 접점을 $A$라 하면 $\\angle OAP=90^\\circ$이고 $\\angle OPA=30^\\circ$이다.\n반지름의 길이가 $\\overline{OA}=\\sqrt{12}=2\\sqrt{3}$이므로\n$\\overline{OP}=\\dfrac{\\overline{OA}}{\\sin 30^\\circ}=\\dfrac{2\\sqrt{3}}{\\frac{1}{2}}=4\\sqrt{3}$\n따라서 점 $P$가 나타내는 도형은 중심이 원점이고 반지름의 길이가 $4\\sqrt{3}$인 원이므로 그 길이는\n$2\\pi\\cdot 4\\sqrt{3}=8\\sqrt{3}\\pi$이다.",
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
    "difficultyReason": "두 접선 사잇각 $60^\\circ$의 절반 $30^\\circ$ 직각삼각형에서 $\\overline{OP}$ 길이를 구해 원의 둘레를 계산하는 3단계 문항이다.",
    "primaryMethod": "직각삼각형 $OAP$에서 $\\angle OPA=30^\\circ$를 이용해 $\\overline{OP}=4\\sqrt{3}$을 구한다.",
    "decisiveStep": "반지름 $4\\sqrt{3}$인 원의 둘레 $8\\sqrt{3}\\pi$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.9,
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
    "category": "지름의 원주각과 현의 길이",
    "tags": [
      "원의방정식",
      "현의길이",
      "원주각"
    ],
    "content": "좌표평면 위의 두 점 $A(-2, -1)$, $B(4, 5)$와 직선 $y=x-1$ 위의 서로 다른 두 점 $P$, $Q$에 대하여 $\\angle APB=\\angle AQB=90^\\circ$일 때, 선분 $PQ$의 길이를 $l$이라 하자. $l^2$의 값은? [4.9점]",
    "choices": [
      "$32$",
      "$48$",
      "$56$",
      "$64$",
      "$72$"
    ],
    "answer": "④",
    "solution": "$\\angle APB=\\angle AQB=90^\\circ$이므로 두 점 $P$, $Q$는 선분 $AB$를 지름으로 하는 원과 직선 $y=x-1$의 두 교점이다.\n원의 중심 $M$은 선분 $AB$의 중점이므로 $M\\left(\\dfrac{-2+4}{2}, \\dfrac{-1+5}{2}\\right)=(1, 2)$이고,\n반지름의 길이는 $r=\\sqrt{(4-1)^2+(5-2)^2}=3\\sqrt{2}$ ($r^2=18$)이다.\n중심 $M(1, 2)$에서 직선 $x-y-1=0$까지의 거리 $d$는\n$d=\\dfrac{|1-2-1|}{\\sqrt{1^2+(-1)^2}}=\\sqrt{2}$\n피타고라스 정리에 의해 현 $PQ$의 길이 $l$은\n$l=2\\sqrt{r^2-d^2}=2\\sqrt{18-2}=8$\n따라서 $l^2=64$이다.",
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
    "difficultyReason": "직각 원주각 조건을 지름 원과 직선의 교점 현으로 해석해 피타고라스 정리로 현의 길이 제곱을 구하는 4단계 심화 문항이다.",
    "primaryMethod": "$\\angle APB=\\angle AQB=90^\\circ$에서 $P,Q$가 $AB$를 지름으로 하는 원과 직선의 교점임을 파악해 현의 길이를 구한다.",
    "decisiveStep": "원 중심 $M(1,2)$에서 직선까지의 거리 $d=\\sqrt{2}$와 반지름 $r=3\\sqrt{2}$로 $l=8$을 얻는다.",
    "crossConceptKeys": [
      "CC_PYTHAGORAS",
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원 위의 점과 중선정리",
    "tags": [
      "원의방정식",
      "중선정리",
      "최댓값최솟값"
    ],
    "content": "원 $x^2+y^2+4x-2y-4=0$ 위를 움직이는 점 $P$와 두 점 $A(1, 7)$, $B(3, 1)$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값과 최댓값의 합은? [4.8점]",
    "choices": [
      "$176$",
      "$168$",
      "$160$",
      "$156$",
      "$148$"
    ],
    "answer": "①",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x+2)^2+(y-1)^2=9$이므로 중심은 $C(-2, 1)$, 반지름의 길이는 $r=3$이다.\n선분 $AB$의 중점 $M$의 좌표는 $(2, 4)$이고, $\\overline{AM}^2=(1-2)^2+(7-4)^2=10$이다.\n파푸스의 중선정리에 의해 $\\overline{AP}^2+\\overline{BP}^2=2(\\overline{PM}^2+\\overline{AM}^2)=2(\\overline{PM}^2+10)$이다.\n두 점 $C(-2, 1)$, $M(2, 4)$ 사이의 거리는 $\\overline{CM}=\\sqrt{(2+2)^2+(4-1)^2}=5$이므로\n$\\overline{PM}$의 최댓값은 $5+3=8$, 최솟값은 $5-3=2$이다.\n따라서 $\\overline{AP}^2+\\overline{BP}^2$의 최댓값은 $2(8^2+10)=148$, 최솟값은 $2(2^2+10)=28$이므로 그 합은 $148+28=176$이다.",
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
    "difficultyReason": "중선정리로 $\\overline{PM}$의 최대·최소 문제로 변환하고 원 중심과 중점 사이 거리로 계산하는 3단계 문항이다.",
    "primaryMethod": "중점 $M(2,4)$에 대한 중선정리 식 $2(\\overline{PM}^2+10)$에서 $\\overline{PM}$의 최대 $8$, 최소 $2$를 대입한다.",
    "decisiveStep": "중심 거리 $\\overline{CM}=5$와 반지름 $3$으로 $\\overline{PM}$의 최대·최소를 구해 합 $176$을 얻는다.",
    "crossConceptKeys": [
      "CC_COORDINATE_METRIC"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수와 직선의 교점 무게중심",
    "tags": [
      "이차함수",
      "근과계수의관계",
      "무게중심"
    ],
    "content": "좌표평면에서 실수 $a$에 대하여 직선 $a(x-2)-y+3=0$과 이차함수 $y=x^2-4x+5$의 그래프가 서로 다른 두 점 $A$, $B$에서 만난다. 이차함수 그래프의 꼭짓점을 $C$라 하고 삼각형 $ABC$의 무게중심을 $G(m, n)$이라 할 때, $m-n$의 최댓값을 $k$라 하자. $|k+1|$의 값은? [5.1점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$1$"
    ],
    "answer": "④",
    "solution": "이차함수 $y=(x-2)^2+1$의 꼭짓점은 $C(2, 1)$이다.\n직선 $y=ax-2a+3$과 이차함수 $y=x^2-4x+5$를 연립하면\n$x^2-(a+4)x+(2a+2)=0$\n판별식 $D=(a+4)^2-4(2a+2)=a^2+8>0$이므로 항상 서로 다른 두 실근을 갖는다.\n두 교점 $A(x_1, y_1), B(x_2, y_2)$에 대하여 근과 계수의 관계에 의해 $x_1+x_2=a+4$이고,\n$y_1+y_2=a(x_1+x_2)-4a+6=a(a+4)-4a+6=a^2+6$\n무게중심 $G(m, n)$의 좌표는\n$m=\\dfrac{x_1+x_2+2}{3}=\\dfrac{a+6}{3}$, $n=\\dfrac{y_1+y_2+1}{3}=\\dfrac{a^2+7}{3}$\n따라서 $m-n=\\dfrac{-a^2+a-1}{3}=-\\dfrac{1}{3}\\left(a-\\dfrac{1}{2}\\right)^2-\\dfrac{1}{4}$이므로 최댓값은 $k=-\\dfrac{1}{4}$이다.\n그러므로 $|k+1|=\\left|-\\dfrac{1}{4}+1\\right|=\\dfrac{3}{4}$이다.",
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
    "difficultyReason": "두 교점 좌표를 직접 구하지 않고 근과 계수의 관계로 무게중심 좌표를 $a$의 식으로 표현해 이차식의 최댓값을 구하는 5단계 심화 문항이다.",
    "primaryMethod": "연립방정식 $x^2-(a+4)x+2a+2=0$에서 $x_1+x_2, y_1+y_2$를 구해 무게중심 $m-n$을 $a$의 이차식으로 나타낸다.",
    "decisiveStep": "$m-n=-\\dfrac{1}{3}\\left(a-\\dfrac{1}{2}\\right)^2-\\dfrac{1}{4}$에서 최댓값 $k=-\\dfrac{1}{4}$을 구한다.",
    "crossConceptKeys": [
      "CC_VIETA",
      "CC_CENTROID",
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.2,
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
    "category": "거리의 차의 최댓값",
    "tags": [
      "평면좌표",
      "삼각부등식",
      "최댓값"
    ],
    "content": "좌표평면 위의 두 점 $A(12, 0)$, $B(4, 6)$과 $y$축 위의 점 $P$에 대하여 $\\overline{AP}-\\overline{BP}$의 최댓값을 $a$, 그때의 점 $P$의 좌표를 $(b, c)$라 할 때, $a+b+c$의 값은? [5.2점]",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "두 점 $A(12, 0)$, $B(4, 6)$은 모두 $y$축의 오른쪽($x>0$)에 있으므로 삼각부등식에 의해\n$\\overline{AP}-\\overline{BP}\\le \\overline{AB}=\\sqrt{(12-4)^2+(0-6)^2}=\\sqrt{64+36}=10$\n등호는 세 점 $A, B, P$가 일직선 위에 있고 점 $B$가 선분 $AP$ 위에 있을 때 성립한다.\n직선 $AB$의 기울기는 $\\dfrac{6-0}{4-12}=-\\dfrac{3}{4}$이므로 방정식은 $y=-\\dfrac{3}{4}(x-12)=-\\dfrac{3}{4}x+9$이다.\n점 $P$는 직선 $AB$의 $y$절편이므로 $P(0, 9)$이다.\n따라서 $a=10$, $b=0$, $c=9$이므로 $a+b+c=19$이다.",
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
    "difficultyReason": "같은 영역에 있는 두 점에 대해 $\\overline{AP}-\\overline{BP}\\le \\overline{AB}$의 등호 성립 조건이 직선 $AB$와 $y$축의 교점임을 이용하는 3단계 문항이다.",
    "primaryMethod": "$A, B$가 $y$축 같은 쪽에 있으므로 최댓값 $a=\\overline{AB}=10$이고, 등호 성립점 $P$는 직선 $AB$의 $y$절편이다.",
    "decisiveStep": "직선 $AB: y=-\\dfrac{3}{4}x+9$의 $y$절편 $P(0,9)$를 구해 $a+b+c=19$를 계산한다.",
    "crossConceptKeys": [
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 접선과 다른 원의 접점 조건",
    "tags": [
      "원의방정식",
      "접선",
      "점과직선사이의거리"
    ],
    "content": "[서술형 1] 원 $x^2+y^2=25$ 위의 점 $(-3, 4)$에서의 접선이 원 $(x-1)^2+(y-2)^2=k$에 접할 때, 양수 $k$의 값을 구하는 풀이 과정과 답을 서술하시오. [6점]",
    "choices": [],
    "answer": "$16$",
    "solution": "원 $x^2+y^2=25$ 위의 점 $(-3, 4)$에서의 접선의 방정식은\n$-3x+4y=25 \\implies 3x-4y+25=0$\n이 직선이 원 $(x-1)^2+(y-2)^2=k$에 접하므로 원의 중심 $(1, 2)$에서 직선까지의 거리가 반지름 $\\sqrt{k}$와 같다.\n$\\dfrac{|3(1)-4(2)+25|}{\\sqrt{3^2+(-4)^2}}=\\sqrt{k} \\implies \\dfrac{20}{5}=\\sqrt{k} \\implies \\sqrt{k}=4$\n따라서 $k=16$이다.",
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
    "difficultyReason": "원 위의 점에서의 접선 방정식을 세우고 다른 원의 중심과의 거리가 반지름과 같음을 이용하는 2단계 서술형 문항이다.",
    "primaryMethod": "접선 $3x-4y+25=0$과 중심 $(1,2)$ 사이의 거리가 $\\sqrt{k}$임을 계산한다.",
    "decisiveStep": "거리 $\\dfrac{20}{5}=4=\\sqrt{k}$에서 $k=16$을 얻는다.",
    "crossConceptKeys": [
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "연립부등식의 정수 해 개수 조건",
    "tags": [
      "연립부등식",
      "이차부등식",
      "절댓값"
    ],
    "content": "[서술형 2] 다음 조건을 만족시키는 정수 $p$, $q$의 모든 순서쌍 $(p, q)$의 개수를 구하는 풀이 과정과 답을 서술하시오. [7점]<br><br>(가) $-9\\le p\\le 9$, $1\\le q\\le 9$<br>(나) $x$에 대한 연립부등식 $\\begin{cases}x^2+4x-12\\le 0\\\\|x+p|\\le q\\end{cases}$를 만족시키는 정수 $x$의 개수는 $6$이다.",
    "choices": [],
    "answer": "$13$",
    "solution": "첫째 부등식 $x^2+4x-12=(x+6)(x-2)\\le 0$에서 $-6\\le x\\le 2$이고, 둘째 부등식 $|x+p|\\le q$에서 $-p-q\\le x\\le -p+q$이다.\n두 정수로 이루어진 닫힌구간 $[-6, 2]$와 $[-p-q, -p+q]$의 교집합에 정수가 $6$개 있으려면 교집합 구간의 길이가 $5$여야 한다.\n(i) 교집합이 $[-6, -1]$인 경우: $-p-q\\le -6$이고 $-p+q=-1$이어야 한다.\n$p=q+1$이므로 $-q-1-q\\le -6 \\implies 2q\\ge 5$, 즉 $q\\ge 3$이다.\n$p=q+1\\le 9$에서 $q\\le 8$이므로 $3\\le q\\le 8$인 $(p, q)$는 $(4,3),(5,4),(6,5),(7,6),(8,7),(9,8)$의 $6$개이다.\n(ii) 교집합이 $[-5, 0]$ 또는 $[-4, 1]$인 경우: 양 끝점이 모두 $-6$과 $2$ 안쪽에 있어 $-p-q$와 $-p+q$가 동시에 경계와 일치해야 하므로 $(-p+q)-(-p-q)=2q=5$가 되어 정수 $q$가 존재하지 않는다.\n(iii) 교집합이 $[-3, 2]$인 경우: $-p-q=-3$이고 $-p+q\\ge 2$여야 한다.\n$p=3-q$이므로 $-3+q+q\\ge 2 \\implies q\\ge 3$이고, $p=3-q\\ge -9$에서 $q\\le 12$이므로 $3\\le q\\le 9$인 $(p, q)$는 $(0,3),(-1,4),\\dots,(-6,9)$의 $7$개이다.\n따라서 모든 순서쌍 $(p, q)$의 개수는 $6+7=13$개이다.",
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
    "difficultyReason": "두 정수 닫힌구간의 교집합이 $6$개의 정수를 가질 조건을 경계 위치별로 분류해 기우성 모순까지 가려내는 4단계 심화 서술형 문항이다.",
    "primaryMethod": "구간 $[-6,2]$와 $[-p-q, -p+q]$의 교집합이 $6$개 정수를 갖도록 왼쪽 끝 일치, 내부 포함(불가능), 오른쪽 끝 일치로 나누어 센다.",
    "decisiveStep": "내부 포함 시 구간 길이 $2q=5$가 되어 정수 $q$가 불가능함을 밝히고 양 끝 경계에서 $6+7=13$개를 얻는다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "세 직선으로 둘러싸인 삼각형의 넓이",
    "tags": [
      "직선의방정식",
      "연립방정식",
      "삼각형의넓이"
    ],
    "content": "[서술형 3] 세 직선 $x+y=0$, $2x-y-6=0$, $x-2y+6=0$으로 둘러싸인 삼각형의 넓이를 구하는 풀이 과정과 답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$24$",
    "solution": "세 직선의 교점을 각각 구하면 다음과 같다.\n1) $x+y=0$과 $2x-y-6=0$을 연립하면 $3x=6 \\implies A(2, -2)$\n2) $x+y=0$과 $x-2y+6=0$을 연립하면 $3y=6 \\implies B(-2, 2)$\n3) $2x-y-6=0$과 $x-2y+6=0$을 연립하면 $x=2y-6$을 대입해 $3y=18 \\implies C(6, 6)$\n따라서 삼각형 $ABC$의 넓이는\n$\\dfrac{1}{2}|(-2-2)(6-(-2))-(6-2)(2-(-2))|=\\dfrac{1}{2}|-32-16|=24$이다.",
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
    "difficultyReason": "세 직선을 두 개씩 연립해 세 꼭짓점의 좌표를 구한 뒤 삼각형의 넓이를 계산하는 3단계 서술형 문항이다.",
    "primaryMethod": "세 직선을 연립해 세 꼭짓점 $A(2,-2), B(-2,2), C(6,6)$을 구하고 좌표 넓이 공식을 적용한다.",
    "decisiveStep": "세 교점 좌표를 구해 사선(신발끈) 넓이 식으로 $24$를 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  }
];
