window.examTitle = "21_매산여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2021 매산여고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_매산여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/21_매산여고_1학기_기말_고1_기출.js",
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
    2,
    5,
    2,
    3,
    4,
    4,
    5,
    1,
    3,
    4,
    2,
    2,
    1,
    5,
    3,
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "연립이차방정식",
    "tags": [
      "연립방정식",
      "대입법",
      "대소조건"
    ],
    "content": "연립방정식 $\\begin{cases}3x+y=5\\\\x^2+y^2=5\\end{cases}$을 만족시키는 두 실수 $x$, $y$에 대하여 $2y-x$의 값은? (단, $x<y$) [3.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$3x+y=5$에서 $y=5-3x$를 $x^2+y^2=5$에 대입하면\n$x^2+(5-3x)^2=5 \\implies 10x^2-30x+20=0 \\implies x^2-3x+2=0$\n$(x-1)(x-2)=0$이므로 $x=1$ 또는 $x=2$이다.\n(i) $x=1$이면 $y=2$이므로 $x<y$를 만족한다.\n(ii) $x=2$이면 $y=-1$이므로 $x<y$에 모순이다.\n따라서 $x=1$, $y=2$이므로 $2y-x=2(2)-1=3$이다.",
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
    "difficultyReason": "일차식을 원 형태의 이차식에 대입해 인수분해한 뒤 $x<y$ 조건으로 해를 고르는 2단계 문항이다.",
    "primaryMethod": "일차식 $y=5-3x$를 이차식 $x^2+y^2=5$에 대입해 $x^2-3x+2=0$을 푼 뒤 $x<y$인 해를 선택한다.",
    "decisiveStep": "두 해 $(1,2)$와 $(2,-1)$ 중 $x<y$를 만족하는 $(1,2)$를 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORDER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.1,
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
    "category": "이차부등식",
    "tags": [
      "이차부등식",
      "인수분해",
      "정수해"
    ],
    "content": "이차부등식 $2x^2-3x-5<0$을 만족시키는 모든 정수 $x$의 값의 합은? [3.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "좌변을 인수분해하면 $(2x-5)(x+1)<0$이므로 $-1<x<\\dfrac{5}{2}$이다.\n이를 만족시키는 정수 $x$는 $0$, $1$, $2$이므로 모든 정수 $x$의 값의 합은 $0+1+2=3$이다.",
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
    "difficultyReason": "이차항의 계수가 $2$인 이차부등식을 인수분해해 구간 안의 정수 합을 구하는 1단계 문항이다.",
    "primaryMethod": "$(2x-5)(x+1)<0$으로 인수분해하여 $-1<x<\\dfrac{5}{2}$에 속하는 정수의 합을 구한다.",
    "decisiveStep": "부등식 해 $-1<x<\\dfrac{5}{2}$에서 정수 $0,1,2$의 합 $3$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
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
    "points": 4.1,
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
    "category": "외분점과 내분점",
    "tags": [
      "평면좌표",
      "외분점",
      "내분점"
    ],
    "content": "두 점 $A(2, -1)$, $B(a, 7)$에 대하여 선분 $AB$를 $b:1$로 외분하는 점 $Q$의 좌표가 $(8, 11)$일 때, 선분 $AB$를 $b:1$로 내분하는 점 $P$의 좌표는? (단, $b>1$) [4.1점]",
    "choices": [
      "$(3, 3)$",
      "$(4, 3)$",
      "$(4, 5)$",
      "$(5, 3)$",
      "$(5, 5)$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$를 $b:1$로 외분하는 점 $Q$의 좌표가 $(8, 11)$이므로\n$y$좌표: $\\dfrac{7b-(-1)}{b-1}=11 \\implies 7b+1=11b-11 \\implies 4b=12 \\implies b=3$\n$x$좌표: $\\dfrac{3a-2}{3-1}=8 \\implies 3a-2=16 \\implies a=6$\n따라서 $B(6, 7)$이고, 선분 $AB$를 $3:1$로 내분하는 점 $P$의 좌표는\n$P\\left(\\dfrac{3\\cdot 6+1\\cdot 2}{3+1}, \\dfrac{3\\cdot 7+1\\cdot (-1)}{3+1}\\right)=(5, 5)$이다.",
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
    "difficultyReason": "외분점 좌표에서 비 $b$와 좌표 $a$를 순서대로 역산한 뒤 내분점 좌표를 구하는 3단계 문항이다.",
    "primaryMethod": "외분점 $Q(8,11)$의 $y,x$좌표 식에서 $b=3, a=6$을 역산한 뒤 $3:1$ 내분점 $P$를 구한다.",
    "decisiveStep": "$\\dfrac{7b+1}{b-1}=11$에서 $b=3$을 먼저 확정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORDER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "세 점이 한 직선 위에 있을 조건",
    "tags": [
      "평면좌표",
      "기울기",
      "일직선조건"
    ],
    "content": "세 점 $A(1, 2)$, $B(2, 4-k)$, $C(1-k, 5)$가 한 직선 위에 있도록 하는 모든 실수 $k$의 값의 합은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "세 점 $A, B, C$가 한 직선 위에 있으므로 직선 $AB$의 기울기와 직선 $AC$의 기울기가 같다.\n$\\dfrac{(4-k)-2}{2-1}=\\dfrac{5-2}{(1-k)-1}$ ($k\\ne 0$)\n$2-k=-\\dfrac{3}{k} \\implies k^2-2k-3=0 \\implies (k-3)(k+1)=0$\n따라서 $k=3$ 또는 $k=-1$이므로 모든 실수 $k$의 값의 합은 $3+(-1)=2$이다.",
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
    "difficultyReason": "두 선분의 기울기가 같음을 이용해 이차방정식을 풀고 두 근의 합을 구하는 2단계 문항이다.",
    "primaryMethod": "직선 $AB$와 $AC$의 기울기가 같다는 방정식 $2-k=-\\dfrac{3}{k}$을 세워 $k$를 구한다.",
    "decisiveStep": "$k^2-2k-3=0$의 두 근 $3, -1$의 합 $2$를 계산한다.",
    "crossConceptKeys": [
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "정사각형 내부 교점과 사각형 넓이",
    "tags": [
      "평면좌표",
      "내분점",
      "넓이"
    ],
    "content": "한 변의 길이가 $6$인 정사각형 $ABCD$에서 변 $AB$를 $1:2$로 내분하는 점을 $E$, 변 $BC$를 $1:2$로 내분하는 점을 $F$라 하자. 선분 $AF$가 두 선분 $DE$, $DB$와 만나는 점을 각각 $P$, $Q$라 할 때, 사각형 $EBQP$의 넓이는 $\\dfrac{p}{q}$이다. $p+q$의 값은? (단, $p$, $q$는 서로소인 자연수이다.) [4.9점]",
    "choices": [
      "$39$",
      "$43$",
      "$49$",
      "$51$",
      "$53$"
    ],
    "answer": "③",
    "solution": "점 $B$를 원점 $(0, 0)$, 변 $BC$를 $x$축, 변 $BA$를 $y$축 위에 놓으면 $A(0, 6)$, $B(0, 0)$, $C(6, 0)$, $D(6, 6)$이고, $E(0, 4)$, $F(2, 0)$이다.\n직선 $AF$의 방정식은 $y=-3x+6$, 직선 $DE$의 방정식은 $y=\\dfrac{1}{3}x+4$, 직선 $DB$의 방정식은 $y=x$이다.\n두 직선 $AF$와 $DE$를 연립하면 $-3x+6=\\dfrac{1}{3}x+4$에서 $x=\\dfrac{3}{5}$, $y=\\dfrac{21}{5}$이므로 $P\\left(\\dfrac{3}{5}, \\dfrac{21}{5}\\right)$이다.\n두 직선 $AF$와 $DB$를 연립하면 $-3x+6=x$에서 $x=\\dfrac{3}{2}$, $y=\\dfrac{3}{2}$이므로 $Q\\left(\\dfrac{3}{2}, \\dfrac{3}{2}\\right)$이다.\n사각형 $EBQP$의 넓이는 대각선 $EQ$에 의해 $\\triangle EBQ$와 $\\triangle EQP$로 나누어 구하면\n$\\triangle EBQ=\\dfrac{1}{2}\\times 4\\times \\dfrac{3}{2}=3$\n$\\triangle EQP$는 세 점 $E(0, 4)$, $Q\\left(\\dfrac{3}{2}, \\dfrac{3}{2}\\right)$, $P\\left(\\dfrac{3}{5}, \\dfrac{21}{5}\\right)$에서\n$\\dfrac{1}{2}\\left|\\dfrac{3}{2}\\left(\\dfrac{21}{5}-4\\right)-\\dfrac{3}{5}\\left(\\dfrac{3}{2}-4\\right)\\right|=\\dfrac{1}{2}\\left|\\dfrac{3}{10}+\\dfrac{3}{2}\\right|=\\dfrac{9}{10}$\n따라서 사각형 $EBQP$의 넓이는 $3+\\dfrac{9}{10}=\\dfrac{39}{10}$이므로 $p=39, q=10$에서 $p+q=49$이다.",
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
    "difficultyReason": "정사각형을 좌표평면에 도입해 $1:2$ 내분점과 교점 $P,Q$의 좌표를 구하고 사각형을 두 삼각형으로 분할해 넓이를 계산하는 4단계 문항이다.",
    "primaryMethod": "정사각형에 좌표축을 설정해 $P\\left(\\dfrac{3}{5},\\dfrac{21}{5}\\right)$와 $Q\\left(\\dfrac{3}{2},\\dfrac{3}{2}\\right)$를 구한 뒤 대각선 $EQ$로 사각형 넓이를 분할 계산한다.",
    "decisiveStep": "$\\triangle EBQ=3$과 $\\triangle EQP=\\dfrac{9}{10}$을 더해 $\\dfrac{39}{10}$을 얻는다.",
    "crossConceptKeys": [
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [
      "COND_COPRIME"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.4,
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
    "category": "수직인 직선의 방정식",
    "tags": [
      "직선의방정식",
      "수직조건"
    ],
    "content": "점 $(2, -3)$을 지나고 직선 $2x-6y+7=0$에 수직인 직선의 방정식은? [3.4점]",
    "choices": [
      "$3x+y+3=0$",
      "$3x-y-9=0$",
      "$x+3y+7=0$",
      "$3x+y-3=0$",
      "$x-3y-11=0$"
    ],
    "answer": "④",
    "solution": "직선 $2x-6y+7=0$, 즉 $y=\\dfrac{1}{3}x+\\dfrac{7}{6}$의 기울기가 $\\dfrac{1}{3}$이므로 이에 수직인 직선의 기울기는 $-3$이다.\n점 $(2, -3)$을 지나고 기울기가 $-3$인 직선의 방정식은\n$y+3=-3(x-2) \\implies 3x+y-3=0$이다.",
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
    "difficultyReason": "일반형 직선에서 기울기를 구해 수직 기울기와 한 점 공식을 적용하는 2단계 문항이다.",
    "primaryMethod": "기울기 $\\dfrac{1}{3}$에 수직인 기울기 $-3$과 점 $(2,-3)$으로 직선의 방정식을 세운다.",
    "decisiveStep": "$y+3=-3(x-2)$를 일반형 $3x+y-3=0$으로 정리한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-059",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.8,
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
    "category": "매개변수 내분·외분점의 사분면 조건",
    "tags": [
      "평면좌표",
      "내분점",
      "외분점",
      "사분면"
    ],
    "content": "두 점 $A(1, -1)$, $B(7, 3)$에 대하여 선분 $AB$를 $t:(2-t)$ ($0<t<1$)로 내분하는 점이 제$1$사분면에 속할 때 $t$의 값의 범위는 $a<t<b$이고, 선분 $AB$를 $t:(2-t)$ ($0<t<1$)로 외분하는 점이 제$3$사분면에 속할 때 $t$의 값의 범위는 $c<t<d$이다. 상수 $a, b, c, d$에 대하여 $\\dfrac{1}{ac}+\\dfrac{1}{bd}$의 값은? [4.8점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "선분 $AB$를 $t:(2-t)$로 내분하는 점의 좌표는\n$\\left(\\dfrac{7t+1(2-t)}{2}, \\dfrac{3t+(-1)(2-t)}{2}\\right)=(3t+1, 2t-1)$\n이 점이 제$1$사분면에 속하므로 $3t+1>0$이고 $2t-1>0$이다.\n$0<t<1$이므로 $\\dfrac{1}{2}<t<1$, 즉 $a=\\dfrac{1}{2}$, $b=1$이다.\n한편 선분 $AB$를 $t:(2-t)$로 외분하는 점의 좌표는\n$\\left(\\dfrac{7t-1(2-t)}{t-(2-t)}, \\dfrac{3t-(-1)(2-t)}{t-(2-t)}\\right)=\\left(\\dfrac{4t-1}{t-1}, \\dfrac{t+1}{t-1}\\right)$\n이 점이 제$3$사분면에 속하므로 $\\dfrac{4t-1}{t-1}<0$이고 $\\dfrac{t+1}{t-1}<0$이다.\n$0<t<1$에서 $t-1<0$, $t+1>0$이므로 $4t-1>0$, 즉 $\\dfrac{1}{4}<t<1$이다.\n따라서 $c=\\dfrac{1}{4}$, $d=1$이므로 $\\dfrac{1}{ac}+\\dfrac{1}{bd}=\\dfrac{1}{\\frac{1}{8}}+\\dfrac{1}{1}=8+1=9$이다.",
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
    "difficultyReason": "매개변수 비 $t:(2-t)$로 내분점과 외분점을 각각 표현하고 $0<t<1$ 범위에서 분모 부호를 판정해 두 사분면 연립부등식을 푸는 5단계 심화 문항이다.",
    "primaryMethod": "내분점 $(3t+1, 2t-1)$의 제1사분면 조건과 외분점 $\\left(\\dfrac{4t-1}{t-1}, \\dfrac{t+1}{t-1}\\right)$의 제3사분면 조건을 $0<t<1$에서 푼다.",
    "decisiveStep": "$0<t<1$에서 분모 $t-1<0$임을 이용해 외분점 조건을 $4t-1>0$으로 정리한다.",
    "crossConceptKeys": [
      "CC_SYSTEM_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_QUADRANT",
      "COND_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.5,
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
    "category": "마름모의 대각선 방정식",
    "tags": [
      "평면좌표",
      "마름모",
      "수직이등분선"
    ],
    "content": "좌표평면 위에 마름모 $ABCD$가 있다. 두 점 $A$, $C$의 좌표가 각각 $(1, 2)$, $(7, 4)$이고, 두 점 $B$, $D$를 지나는 직선 $l$의 방정식이 $ax+y+b=0$일 때, $ab$의 값은? (단, $a$, $b$는 상수이다.) [4.5점]",
    "choices": [
      "$-15$",
      "$-25$",
      "$-30$",
      "$-35$",
      "$-45$"
    ],
    "answer": "⑤",
    "solution": "마름모의 두 대각선은 서로 다른 것을 수직이등분하므로 직선 $BD$는 선분 $AC$의 수직이등분선이다.\n선분 $AC$의 중점의 좌표는 $\\left(\\dfrac{1+7}{2}, \\dfrac{2+4}{2}\\right)=(4, 3)$이고,\n직선 $AC$의 기울기는 $\\dfrac{4-2}{7-1}=\\dfrac{1}{3}$이므로 직선 $BD$의 기울기는 $-3$이다.\n따라서 직선 $l$의 방정식은 $y-3=-3(x-4)$, 즉 $3x+y-15=0$이다.\n그러므로 $a=3$, $b=-15$이고 $ab=3\\cdot(-15)=-45$이다.",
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
    "difficultyReason": "마름모의 대각선 직교·이등분 성질로 선분 $AC$의 수직이등분선 방정식을 구하는 3단계 문항이다.",
    "primaryMethod": "선분 $AC$의 중점 $(4,3)$과 수직 기울기 $-3$을 이용해 직선 $l$의 방정식 $3x+y-15=0$을 구한다.",
    "decisiveStep": "직선 $AC$ 기울기 $\\dfrac{1}{3}$에서 수직 기울기 $-3$을 얻어 $3x+y-15=0$을 세운다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-055",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.7,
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
    "category": "평행한 두 직선 사이의 거리",
    "tags": [
      "직선의방정식",
      "평행선사이의거리"
    ],
    "content": "평행한 두 직선 $x-\\sqrt{3}y-4=0$과 $x-\\sqrt{3}y+8=0$ 사이의 거리는? [3.7점]",
    "choices": [
      "$6$",
      "$4\\sqrt{3}$",
      "$8$",
      "$6\\sqrt{3}$",
      "$12$"
    ],
    "answer": "①",
    "solution": "두 직선 $x-\\sqrt{3}y-4=0$과 $x-\\sqrt{3}y+8=0$ 사이의 거리는\n$\\dfrac{|8-(-4)|}{\\sqrt{1^2+(-\\sqrt{3})^2}}=\\dfrac{12}{2}=6$이다.",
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
    "difficultyReason": "무리수 계수를 포함한 평행한 두 직선 사이의 거리 공식을 적용하는 2단계 문항이다.",
    "primaryMethod": "평행선 사이의 거리 공식 $\\dfrac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$을 바로 적용한다.",
    "decisiveStep": "분모 $\\sqrt{1+3}=2$와 분자 $|8-(-4)|=12$로 거리 $6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.6,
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
    "category": "원 위의 점과 삼각형 넓이의 차",
    "tags": [
      "원의방정식",
      "삼각형의넓이",
      "최댓값최솟값"
    ],
    "content": "원 $(x+2)^2+(y+2)^2=8$ 위의 점 $P$와 두 점 $A(0, 3)$, $B(3, 0)$에 대하여 삼각형 $PAB$의 넓이의 최댓값과 최솟값의 차는? [4.6점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "두 점 $A(0, 3)$, $B(3, 0)$ 사이의 거리는 $\\overline{AB}=\\sqrt{3^2+(-3)^2}=3\\sqrt{2}$이고, 직선 $AB$의 방정식은 $x+y-3=0$이다.\n원의 중심 $(-2, -2)$에서 직선 $AB$까지의 거리 $d$는\n$d=\\dfrac{|-2-2-3|}{\\sqrt{1^2+1^2}}=\\dfrac{7}{\\sqrt{2}}$\n원의 반지름의 길이가 $r=2\\sqrt{2}=\\dfrac{4}{\\sqrt{2}}$이므로 $d>r$이다.\n따라서 삼각형 $PAB$의 넓이의 최댓값은 $\\dfrac{1}{2}\\overline{AB}(d+r)$, 최솟값은 $\\dfrac{1}{2}\\overline{AB}(d-r)$이므로 그 차는\n$\\dfrac{1}{2}\\overline{AB}\\{(d+r)-(d-r)\\}=\\overline{AB}\\cdot r=3\\sqrt{2}\\cdot 2\\sqrt{2}=12$이다.",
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
    "difficultyReason": "직선과 원이 만나지 않음을 확인한 뒤 삼각형 넓이의 최댓값과 최솟값의 차를 $\\overline{AB}\\cdot r$로 구하는 3단계 문항이다.",
    "primaryMethod": "중심과 직선 $AB$ 사이 거리 $d>r$임을 확인해 넓이의 최댓값과 최솟값의 차가 $\\overline{AB}\\cdot r$임을 이용한다.",
    "decisiveStep": "$\\overline{AB}=3\\sqrt{2}$와 $r=2\\sqrt{2}$를 곱해 넓이 차 $12$를 얻는다.",
    "crossConceptKeys": [
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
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
    "category": "직선과 두 원의 위치 관계",
    "tags": [
      "원의방정식",
      "직선의방정식",
      "위치관계"
    ],
    "content": "직선 $y=2x+k$가 다음 두 조건을 모두 만족시킬 때, 정수 $k$의 개수는? [4.5점]<br><br>(가) 원 $x^2+y^2=5$와 서로 다른 두 점에서 만난다.<br>(나) 원 $(x-2)^2+y^2=5$와 만나지 않는다.",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "직선 $2x-y+k=0$이 조건 (가)를 만족시키려면 원점 $(0, 0)$과의 거리가 $\\sqrt{5}$보다 작아야 하므로\n$\\dfrac{|k|}{\\sqrt{5}}<\\sqrt{5} \\implies |k|<5 \\implies -5<k<5$\n조건 (나)를 만족시키려면 원의 중심 $(2, 0)$과의 거리가 $\\sqrt{5}$보다 커야 하므로\n$\\dfrac{|4+k|}{\\sqrt{5}}>\\sqrt{5} \\implies |k+4|>5 \\implies k<-9$ 또는 $k>1$\n두 범위의 공통 범위는 $1<k<5$이므로 이를 만족시키는 정수 $k$는 $2, 3, 4$의 $3$개이다.",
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
    "difficultyReason": "두 원 각각에 대한 교점 개수 조건을 거리 부등식으로 세워 공통 정수 해를 찾는 3단계 문항이다.",
    "primaryMethod": "두 원의 중심과 직선 사이 거리를 각각 반지름 $\\sqrt{5}$와 비교한 두 부등식의 교집합을 구한다.",
    "decisiveStep": "$-5<k<5$와 $k>1$ 또는 $k<-9$의 교집합 $1<k<5$에서 정수 $3$개를 센다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_DISJOINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원 위의 점과 원점 사이 거리",
    "tags": [
      "원의방정식",
      "최댓값최솟값"
    ],
    "content": "원 $(x-3)^2+(y+4)^2=9$ 위의 점 $P(a, b)$에 대하여 $a^2+b^2$의 최댓값과 최솟값의 합은? [4.6점]",
    "choices": [
      "$58$",
      "$68$",
      "$72$",
      "$76$",
      "$80$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{a^2+b^2}$은 원점 $O(0, 0)$과 원 위의 점 $P(a, b)$ 사이의 거리 $\\overline{OP}$이다.\n원의 중심 $C(3, -4)$와 원점 사이의 거리는 $\\overline{OC}=\\sqrt{3^2+(-4)^2}=5$이고 반지름의 길이는 $r=3$이다.\n따라서 $\\overline{OP}$의 최댓값은 $5+3=8$, 최솟값은 $5-3=2$이므로\n$a^2+b^2=\\overline{OP}^2$의 최댓값은 $8^2=64$, 최솟값은 $2^2=4$이다.\n그러므로 최댓값과 최솟값의 합은 $64+4=68$이다.",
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
    "difficultyReason": "$a^2+b^2$을 원점으로부터의 거리 제곱으로 해석해 최대·최소를 구하는 2단계 문항이다.",
    "primaryMethod": "$a^2+b^2=\\overline{OP}^2$임을 이용해 중심 거리 $5$와 반지름 $3$으로 $\\overline{OP}$의 최대·최소를 구한다.",
    "decisiveStep": "거리가 최대 $8$, 최소 $2$이므로 제곱의 합은 $64+4=68$이다.",
    "crossConceptKeys": [
      "CC_COORDINATE_METRIC"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.8,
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
    "category": "서로 수직인 두 접선의 교점의 자취",
    "tags": [
      "원의방정식",
      "접선",
      "자취"
    ],
    "content": "원 밖의 한 점 $P(a, b)$에서 원 $(x-1)^2+(y+2)^2=16$에 그은 두 접선이 서로 수직일 때, 점 $P$가 나타내는 도형의 길이는? [4.8점]",
    "choices": [
      "$4\\sqrt{2}\\pi$",
      "$8\\sqrt{2}\\pi$",
      "$12\\pi$",
      "$16\\pi$",
      "$16\\sqrt{2}\\pi$"
    ],
    "answer": "②",
    "solution": "원의 중심을 $C(1, -2)$, 두 접점을 각각 $A, B$라 하면 사각형 $PACB$는 세 각이 직각이고 $\\overline{CA}=\\overline{CB}=4$이므로 한 변의 길이가 $4$인 정사각형이다.\n따라서 $\\overline{CP}=4\\sqrt{2}$이므로 점 $P$가 나타내는 도형은 중심이 $C(1, -2)$이고 반지름의 길이가 $4\\sqrt{2}$인 원이다.\n그러므로 구하는 도형의 길이는 $2\\pi\\cdot 4\\sqrt{2}=8\\sqrt{2}\\pi$이다.",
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
    "difficultyReason": "두 접선이 수직일 때 중심·접점·외부점이 정사각형을 이룸을 이용해 동심원의 둘레를 구하는 3단계 문항이다.",
    "primaryMethod": "두 접선이 수직이므로 중심과 접점이 한 변 $4$인 정사각형을 이루어 $\\overline{CP}=4\\sqrt{2}$인 원을 구한다.",
    "decisiveStep": "반지름이 $4\\sqrt{2}$인 원의 둘레 $8\\sqrt{2}\\pi$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PERPENDICULAR"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.2,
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
    "category": "점의 연속 대칭이동",
    "tags": [
      "대칭이동",
      "좌표"
    ],
    "content": "점 $A(-3, 5)$를 $x$축에 대하여 대칭이동한 다음, 직선 $y=-x$에 대하여 대칭이동한 점의 좌표는? [3.2점]",
    "choices": [
      "$(5, 3)$",
      "$(-5, -3)$",
      "$(3, 5)$",
      "$(-3, 5)$",
      "$(5, -3)$"
    ],
    "answer": "①",
    "solution": "점 $A(-3, 5)$를 $x$축에 대하여 대칭이동한 점의 좌표는 $(-3, -5)$이다.\n이 점을 직선 $y=-x$에 대하여 대칭이동한 점의 좌표는 $(5, 3)$이다.",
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
    "difficultyReason": "$x$축 대칭이동과 $y=-x$ 대칭이동을 차례로 적용하는 1단계 문항이다.",
    "primaryMethod": "$x$축 대칭으로 $(-3,-5)$를 얻은 뒤 $y=-x$ 대칭으로 $(5,3)$을 구한다.",
    "decisiveStep": "$y=-x$ 대칭이동 $(x,y)\\mapsto(-y,-x)$을 적용한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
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
    "category": "평행이동한 원과 직선의 접선",
    "tags": [
      "원의방정식",
      "평행이동",
      "접선"
    ],
    "content": "원 $(x+1)^2+(y-5)^2=4$를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 원이 직선 $3x+ay-8=0$에 접할 때, 양수 $a$의 값은? [4.3점]",
    "choices": [
      "$1$",
      "$\\dfrac{8}{5}$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "원 $(x+1)^2+(y-5)^2=4$의 중심 $(-1, 5)$를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-2$만큼 평행이동하면 옮겨진 원의 중심은 $(2, 3)$이고 반지름의 길이는 $2$이다.\n이 원이 직선 $3x+ay-8=0$에 접하므로 중심 $(2, 3)$에서 직선까지의 거리가 $2$이다.\n$\\dfrac{|3(2)+3a-8|}{\\sqrt{3^2+a^2}}=2 \\implies |3a-2|=2\\sqrt{9+a^2}$\n양변을 제곱하면 $9a^2-12a+4=36+4a^2 \\implies 5a^2-12a-32=0$\n$(5a+8)(a-4)=0$에서 $a>0$이므로 $a=4$이다.",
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
    "difficultyReason": "원을 평행이동한 뒤 직선과의 접선 조건을 거리 등식으로 풀어 이차방정식에서 양수 근을 구하는 3단계 문항이다.",
    "primaryMethod": "이동된 원의 중심 $(2,3)$과 직선 사이 거리가 반지름 $2$와 같다는 식 $|3a-2|=2\\sqrt{9+a^2}$을 푼다.",
    "decisiveStep": "$5a^2-12a-32=0$을 인수분해해 양수 $a=4$를 선택한다.",
    "crossConceptKeys": [
      "CC_TRANSLATION"
    ],
    "conditionKeys": [
      "COND_TANGENCY",
      "COND_SIGN"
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
    "points": 5.0,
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
    "category": "선분과 원 위를 움직이는 점의 최단 거리",
    "tags": [
      "도형의이동",
      "대칭이동",
      "최단거리"
    ],
    "content": "좌표평면 위의 두 점 $A(-8, 0)$, $B(0, 6)$과 원 $C: x^2+(y-2)^2=1$이 있다. 선분 $AB$ 위의 점 $P$, 선분 $OA$ 위의 점 $Q$, 원 $C$ 위의 점 $R$에 대하여 $\\overline{PQ}+\\overline{QR}$의 최솟값은? (단, $O$는 원점이다.) [5.0점]",
    "choices": [
      "$\\dfrac{22}{5}$",
      "$5$",
      "$\\dfrac{27}{5}$",
      "$6$",
      "$\\dfrac{32}{5}$"
    ],
    "answer": "③",
    "solution": "원 $C$의 중심 $(0, 2)$를 $x$축(선분 $OA$를 포함하는 직선)에 대하여 대칭이동한 점을 $C'(0, -2)$라 하면, 원 $C$를 $x$축에 대하여 대칭이동한 원 $C_1$의 반지름의 길이는 $1$이다.\n대칭이동의 성질에 의해 $\\overline{QR}$의 최솟값은 $\\overline{QC'}-1$이므로\n$\\overline{PQ}+\\overline{QR}\\ge \\overline{PQ}+\\overline{QC'}-1\\ge \\overline{PC'}-1$\n직선 $AB$의 방정식은 $\\dfrac{x}{-8}+\\dfrac{y}{6}=1$, 즉 $3x-4y+24=0$이다.\n점 $C'(0, -2)$에서 직선 $AB$까지의 거리는\n$\\dfrac{|3(0)-4(-2)+24|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{32}{5}$\n이때 점 $C'(0, -2)$에서 직선 $AB$에 내린 수선의 발 $P$의 $x$좌표는 음수이고 $-8$보다 크므로 $P$는 선분 $AB$ 위에 있고, 선분 $PC'$과 $x$축의 교점 $Q$도 선분 $OA$ 위에 있다.\n따라서 $\\overline{PQ}+\\overline{QR}$의 최솟값은 $\\dfrac{32}{5}-1=\\dfrac{27}{5}$이다.",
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
    "difficultyReason": "원 $C$를 $x$축에 대칭이동한 중심 $C'$에서 선분 $AB$까지의 수직 거리를 구해 반지름을 빼고 선분 내부 포함 여부까지 확인하는 5단계 심화 문항이다.",
    "primaryMethod": "원 $C$의 중심 $(0,2)$를 $x$축에 대칭이동한 $C'(0,-2)$에서 직선 $AB$까지의 거리에서 반지름 $1$을 뺀다.",
    "decisiveStep": "직선 $AB: 3x-4y+24=0$과 $C'(0,-2)$ 사이 거리 $\\dfrac{32}{5}$에서 반지름 $1$을 빼 $\\dfrac{27}{5}$를 얻는다.",
    "crossConceptKeys": [
      "CC_REFLECTION",
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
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
    "points": 4.2,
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
    "category": "직선의 이동과 축 위의 교점",
    "tags": [
      "직선의방정식",
      "평행이동",
      "대칭이동"
    ],
    "content": "직선 $l: x+ay+6=0$을 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 후 직선 $y=x$에 대하여 대칭이동한 직선을 $l'$이라 하자. 두 직선 $l$, $l'$의 교점이 $y$축 위에 있을 때, 상수 $a$의 값은? (단, 두 직선 $l$, $l'$은 한 점에서 만난다.) [4.2점]",
    "choices": [
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "직선 $l: x+ay+6=0$을 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 직선의 방정식은\n$(x-1)+a(y+1)+6=0 \\implies x+ay+a+5=0$\n이를 직선 $y=x$에 대하여 대칭이동한 직선 $l'$의 방정식은\n$y+ax+a+5=0$, 즉 $ax+y+a+5=0$\n두 직선 $l$, $l'$의 교점이 $y$축 위에 있으므로 $x=0$을 대입한 $y$값이 서로 같다.\n직선 $l$에서 $ay+6=0 \\implies y=-\\dfrac{6}{a}$ ($a\\ne 0$)\n직선 $l'$에서 $y+a+5=0 \\implies y=-a-5$\n따라서 $-\\dfrac{6}{a}=-a-5$에서 $a^2+5a-6=0$, 즉 $(a+6)(a-1)=0$이다.\n$a=1$이면 두 직선 $l, l'$이 모두 $x+y+6=0$으로 일치하므로 한 점에서 만나지 않는다.\n따라서 $a=-6$이다.",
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
    "difficultyReason": "직선의 평행·대칭이동 후 $y$절편 일치 방정식을 풀고 일치하는 경우($a=1$)를 제외하는 4단계 문항이다.",
    "primaryMethod": "이동된 직선 $l': ax+y+a+5=0$과 $l$의 $y$절편이 같다는 방정식 $a^2+5a-6=0$을 세운다.",
    "decisiveStep": "두 근 $1, -6$ 중 두 직선이 일치하는 $a=1$을 제외해 $a=-6$을 확정한다.",
    "crossConceptKeys": [
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTERSECTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "좌표축에 접하는 원의 판별",
    "tags": [
      "원의방정식",
      "축에접하는원"
    ],
    "content": "[단답형 1] 다음 원의 방정식 중 $y$축에 접하고 $x$축에는 접하지 않는 원을 찾아 그 기호를 쓰고, 그 반지름의 길이를 구하시오. (단, $a$, $b$는 모두 양수이고 $a\\ne b$이다.) [4점]<br><br>㉠ $(x-a)^2+(y-a)^2=a^2$<br>㉡ $(x-a)^2+(y-b)^2=b^2$<br>㉢ $(x-a)^2+(y-b)^2=a^2$<br>㉣ $(x+b)^2+(y-b)^2=b^2$",
    "choices": [],
    "answer": "㉢, $a$",
    "solution": "원의 중심이 $(p, q)$이고 반지름의 길이가 $r$일 때, $y$축에 접하면 $|p|=r$, $x$축에 접하면 $|q|=r$이다.\n- ㉠: 중심 $(a, a)$, 반지름 $a$이므로 $x$축과 $y$축에 모두 접한다.\n- ㉡: 중심 $(a, b)$, 반지름 $b$이므로 $x$축에 접하고 $y$축에는 접하지 않는다($a\\ne b$).\n- ㉢: 중심 $(a, b)$, 반지름 $a$이므로 $y$축에 접하고 $x$축에는 접하지 않는다($a\\ne b$).\n- ㉣: 중심 $(-b, b)$, 반지름 $b$이므로 $x$축과 $y$축에 모두 접한다.\n따라서 구하는 원은 ㉢이고, 반지름의 길이는 $a$이다.",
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
    "difficultyReason": "원의 중심 좌표 절댓값과 반지름의 일치 여부로 $y$축 접원만을 판별하는 2단계 단답형 문항이다.",
    "primaryMethod": "중심의 $x$좌표 절댓값이 반지름과 같고 $y$좌표 절댓값은 반지름과 다른 원 ㉢을 찾는다.",
    "decisiveStep": "㉢에서 $|a|=r$이고 $|b|\\ne r$임을 확인해 반지름 $a$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENCY",
      "COND_DISTINCT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-066",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "공통근과 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "공통근",
      "근과계수의관계"
    ],
    "content": "[단답형 2] 이차방정식 $x^2+ax-2b=0$의 두 근을 $\\alpha$, $\\beta$라 하고, 이차방정식 $x^2+bx-2a=0$의 두 근을 $\\alpha$, $\\gamma$라 할 때, $\\beta+\\gamma$의 값을 구하시오. (단, $a$, $b$는 $a\\ne b$인 상수이다.) [4점]",
    "choices": [],
    "answer": "$2$",
    "solution": "공통근 $\\alpha$를 두 방정식에 각각 대입하면\n$\\alpha^2+a\\alpha-2b=0$, $\\alpha^2+b\\alpha-2a=0$\n두 식을 변끼리 빼면 $(a-b)\\alpha+2(a-b)=0$, 즉 $(a-b)(\\alpha+2)=0$이다.\n$a\\ne b$이므로 $\\alpha=-2$이고, 이를 첫째 식에 대입하면 $4-2a-2b=0 \\implies a+b=2$이다.\n근과 계수의 관계에 의해 $\\alpha+\\beta=-a$, $\\alpha+\\gamma=-b$이므로\n$\\beta=-a-\\alpha=-a+2$, $\\gamma=-b-\\alpha=-b+2$\n따라서 $\\beta+\\gamma=4-(a+b)=4-2=2$이다.",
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
    "difficultyReason": "공통근을 대입해 두 식을 빼서 $\\alpha=-2$와 $a+b=2$를 구하고 근과 계수의 관계로 연결하는 3단계 단답형 문항이다.",
    "primaryMethod": "두 식을 빼서 $(a-b)(\\alpha+2)=0$으로부터 공통근 $\\alpha=-2$와 $a+b=2$를 구한다.",
    "decisiveStep": "근과 계수의 관계로 $\\beta+\\gamma=4-(a+b)=2$를 계산한다.",
    "crossConceptKeys": [
      "CC_VIETA"
    ],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7.0,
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
    "category": "대칭이동한 두 원 위의 점 사이 거리",
    "tags": [
      "원의방정식",
      "대칭이동",
      "최댓값최솟값"
    ],
    "content": "[서술형 1] 원 $(x-3)^2+(y-2)^2=26$ 위를 움직이는 두 점 $P$, $Q$에 대하여 점 $P$를 $y$축에 대하여 대칭이동한 점을 $P'$, 점 $Q$를 직선 $y=-x$에 대하여 대칭이동한 점을 $Q'$이라 하자. 두 점 $P'$, $Q'$ 사이의 거리의 최댓값과 최솟값의 합을 구하고 그 과정을 자세히 서술하시오. [7점]",
    "choices": [],
    "answer": "$3\\sqrt{26}$",
    "solution": "원 $(x-3)^2+(y-2)^2=26$의 중심은 $(3, 2)$이고 반지름의 길이는 $r=\\sqrt{26}$이다.\n점 $P'$은 이 원을 $y$축에 대하여 대칭이동한 원 $C_1: (x+3)^2+(y-2)^2=26$ 위의 점이고, 중심은 $O_1(-3, 2)$이다.\n점 $Q'$은 원래의 원을 직선 $y=-x$에 대하여 대칭이동한 원 $C_2: (x+2)^2+(y+3)^2=26$ 위의 점이고, 중심은 $O_2(-2, -3)$이다.\n두 원 $C_1$, $C_2$의 중심 사이의 거리 $d$는\n$d=\\overline{O_1O_2}=\\sqrt{(-3-(-2))^2+(2-(-3))^2}=\\sqrt{1+25}=\\sqrt{26}$\n$d=\\sqrt{26}<2\\sqrt{26}=2r$이므로 두 원 $C_1$, $C_2$는 서로 다른 두 점에서 만난다.\n따라서 두 점 $P'$, $Q'$ 사이의 거리의 최솟값은 $0$이고, 최댓값은 $d+2r=\\sqrt{26}+2\\sqrt{26}=3\\sqrt{26}$이다.\n그러므로 최댓값과 최솟값의 합은 $3\\sqrt{26}+0=3\\sqrt{26}$이다.",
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
    "difficultyReason": "대칭이동한 두 원이 서로 만남($d<2r$)을 확인해 최솟값이 $0$임을 밝히고 최댓값 $d+2r$을 구하는 4단계 심화 서술형 문항이다.",
    "primaryMethod": "대칭이동한 두 원의 중심 거리 $d=\\sqrt{26}<2r$임을 확인해 최솟값 $0$, 최댓값 $d+2r$을 구한다.",
    "decisiveStep": "두 원이 교차하므로 최솟값이 $0$이 되고 최댓값 $3\\sqrt{26}$만 남는다.",
    "crossConceptKeys": [
      "CC_REFLECTION"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-072",
    "problemTypeKey": null,
    "templateKey": null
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "넓이 비로 정한 내분점과 직선의 교점",
    "tags": [
      "평면좌표",
      "내분점",
      "직선의방정식"
    ],
    "content": "[서술형 2] 세 점 $O(0, 0)$, $A(0, 10)$, $B(5, 0)$을 꼭짓점으로 하는 삼각형 $OAB$의 넓이를 $S$라 할 때, 다음 조건이 성립한다.<br><br>(가) 선분 $AB$ 위의 점 $P$에 대하여 삼각형 $BPO$의 넓이는 $\\dfrac{3}{5}S$이다.<br>(나) 선분 $OB$ 위의 점 $Q$에 대하여 삼각형 $AOQ$의 넓이는 $\\dfrac{2}{5}S$이다.<br><br>두 직선 $OP$, $AQ$의 교점을 $T$라 할 때, 삼각형 $OTB$의 넓이를 구하시오. [7점]",
    "choices": [],
    "answer": "$\\dfrac{75}{8}$",
    "solution": "조건 (가)에서 $\\triangle BPO$와 $\\triangle BAO$는 높이가 같으므로 $\\overline{BP}:\\overline{BA}=3:5$, 즉 점 $P$는 선분 $AB$를 $2:3$으로 내분하는 점이다.\n$P\\left(\\dfrac{2\\cdot 5+3\\cdot 0}{5}, \\dfrac{2\\cdot 0+3\\cdot 10}{5}\\right)=(2, 6)$이므로 직선 $OP$의 방정식은 $y=3x$이다.\n조건 (나)에서 $\\triangle AOQ$와 $\\triangle AOB$는 높이가 같으므로 $\\overline{OQ}:\\overline{OB}=2:5$, 즉 $Q(2, 0)$이다.\n두 점 $A(0, 10)$, $Q(2, 0)$을 지나는 직선 $AQ$의 방정식은 $y=-5x+10$이다.\n두 직선 $y=3x$와 $y=-5x+10$을 연립하면 $8x=10$에서 $x=\\dfrac{5}{4}$, $y=\\dfrac{15}{4}$이므로 $T\\left(\\dfrac{5}{4}, \\dfrac{15}{4}\\right)$이다.\n따라서 삼각형 $OTB$의 넓이는 $\\dfrac{1}{2}\\times \\overline{OB}\\times \\dfrac{15}{4}=\\dfrac{1}{2}\\times 5\\times \\dfrac{15}{4}=\\dfrac{75}{8}$이다.",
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
    "difficultyReason": "넓이 비를 선분 내분비로 해석해 $P, Q$ 좌표를 구하고 두 직선의 교점 $T$의 $y$좌표로 넓이를 구하는 4단계 서술형 문항이다.",
    "primaryMethod": "넓이 비에서 $P$의 내분비 $2:3$과 $Q(2,0)$을 구한 뒤 두 직선 $OP, AQ$의 교점 $T$를 연립으로 찾는다.",
    "decisiveStep": "교점 $T$의 $y$좌표 $\\dfrac{15}{4}$를 $\\triangle OTB$의 높이로 써서 넓이 $\\dfrac{75}{8}$을 구한다.",
    "crossConceptKeys": [
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차방정식의 실근 조건과 삼각형의 외심",
    "tags": [
      "이차부등식",
      "판별식",
      "외심"
    ],
    "content": "[서술형 3] 실수 $a$, $b$, $m$에 대하여 $x$에 대한 이차방정식 $x^2-2(m+a)x+2m^2+4m+2b=0$이 실근을 갖도록 하는 실수 $m$의 값의 범위가 $-3\\le m\\le 5$일 때, 상수 $a$, $b$의 값을 구하고 세 점 $A(a, b)$, $B(-a, 0)$, $C(0, -b)$를 꼭짓점으로 하는 삼각형 $ABC$의 외심의 좌표를 구하시오. [7점]",
    "choices": [],
    "answer": "$a=3$, $b=-3$, 외심 $\\left(\\dfrac{1}{2}, -\\dfrac{1}{2}\\right)$",
    "solution": "$x$에 대한 이차방정식 $x^2-2(m+a)x+2m^2+4m+2b=0$이 실근을 가지므로 판별식 $\\dfrac{D}{4}\\ge 0$이다.\n$\\dfrac{D}{4}=(m+a)^2-(2m^2+4m+2b)\\ge 0 \\implies m^2-(2a-4)m+(2b-a^2)\\le 0$\n이 이차부등식의 해가 $-3\\le m\\le 5$이므로 $(m+3)(m-5)\\le 0$, 즉 $m^2-2m-15\\le 0$과 계수가 일치한다.\n$2a-4=2 \\implies a=3$, $2b-9=-15 \\implies b=-3$\n따라서 세 꼭짓점은 $A(3, -3)$, $B(-3, 0)$, $C(0, 3)$이다.\n외심의 좌표를 $O'(p, q)$라 하면 $\\overline{O'B}^2=\\overline{O'C}^2$에서\n$(p+3)^2+q^2=p^2+(q-3)^2 \\implies 6p+9=-6q+9 \\implies q=-p$\n또 $\\overline{O'A}^2=\\overline{O'C}^2$에서\n$(p-3)^2+(q+3)^2=p^2+(q-3)^2 \\implies -6p+12q+9=0$\n$q=-p$를 대입하면 $-18p+9=0$에서 $p=\\dfrac{1}{2}$, $q=-\\dfrac{1}{2}$이다.\n그러므로 $a=3$, $b=-3$이고 외심의 좌표는 $\\left(\\dfrac{1}{2}, -\\dfrac{1}{2}\\right)$이다.",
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
    "difficultyReason": "실근 판별식으로 $m$의 이차부등식을 세워 $a,b$를 역산한 뒤 세 꼭짓점의 외심 좌표까지 연립으로 구하는 5단계 심화 서술형 문항이다.",
    "primaryMethod": "판별식 $\\dfrac{D}{4}\\ge 0$에서 얻은 $m$의 이차부등식을 $(m+3)(m-5)\\le 0$과 비교해 $a,b$를 구하고 $\\overline{O'A}^2=\\overline{O'B}^2=\\overline{O'C}^2$을 연립한다.",
    "decisiveStep": "계수 비교로 $a=3, b=-3$을 구한 뒤 외심 연립식에서 $q=-p$를 대입해 $\\left(\\dfrac{1}{2}, -\\dfrac{1}{2}\\right)$을 얻는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CIRCUMCENTER"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  }
];
