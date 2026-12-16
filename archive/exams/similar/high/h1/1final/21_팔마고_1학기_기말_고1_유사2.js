window.examTitle = "21_팔마고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2021 팔마고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_팔마고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/21_팔마고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    4,
    5,
    2,
    2,
    5,
    3,
    2,
    3,
    4,
    4,
    1,
    1
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "삼차방정식의 허근 ω",
    "tags": [
      "허근",
      "오메가",
      "주기성"
    ],
    "content": "방정식 $x^2+x+1=0$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\omega^{2026}}{\\omega^{2024}+1}+\\dfrac{\\omega^{2023}}{\\omega^{2025}+1}$의 값은? [4.6점]",
    "choices": [
      "$-\\dfrac{1}{2}\\omega-1$",
      "$\\dfrac{1}{2}\\omega+1$",
      "$\\dfrac{1}{2}\\omega-1$",
      "$\\omega-1$",
      "$-\\omega$"
    ],
    "answer": "③",
    "solution": "$x^2+x+1=0$의 양변에 $(x-1)$을 곱하면 $x^3-1=0$이므로 $\\omega^3=1$, $\\omega^2+\\omega+1=0$이다.\n$2026=3\\cdot 675+1$, $2025=3\\cdot 675$, $2024=3\\cdot 674+2$, $2023=3\\cdot 674+1$이므로\n$\\omega^{2026}=\\omega$, $\\omega^{2025}=1$, $\\omega^{2024}=\\omega^2$, $\\omega^{2023}=\\omega$이다.\n또 $\\omega^2+1=-\\omega$이므로\n$\\dfrac{\\omega^{2026}}{\\omega^{2024}+1}+\\dfrac{\\omega^{2023}}{\\omega^{2025}+1}=\\dfrac{\\omega}{\\omega^2+1}+\\dfrac{\\omega}{1+1}=\\dfrac{\\omega}{-\\omega}+\\dfrac{\\omega}{2}=\\dfrac{1}{2}\\omega-1$이다.",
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
    "difficultyReason": "$x^2+x+1=0$의 허근 주기 $3$으로 고차 거듭제곱을 축소하고 $\\omega^2+1=-\\omega$로 분수를 간단히 하는 3단계 문항이다.",
    "primaryMethod": "$\\omega^3=1$로 지수를 줄이고 $\\omega^2+1=-\\omega$를 대입해 식을 정리한다.",
    "decisiveStep": "$\\omega^{2024}=\\omega^2, \\omega^{2025}=1$로 바꾼 뒤 $\\dfrac{\\omega}{-\\omega}=-1$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PERIODIC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.6,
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
    "category": "삼차방정식의 허근과 i의 순환성",
    "tags": [
      "삼차방정식",
      "복소수",
      "근과계수의관계"
    ],
    "content": "삼차방정식 $x^3-5x^2+10x-12=0$의 두 허근을 $\\alpha$, $\\beta$라 할 때, $\\left\\{\\left(\\dfrac{\\alpha+\\beta}{2}\\right)i\\right\\}^{4n+1}+\\left\\{\\left(\\dfrac{\\alpha\\beta}{4}\\right)i\\right\\}^{4n+2}$의 값은? (단, $n$은 자연수, $i=\\sqrt{-1}$) [4.6점]",
    "choices": [
      "$-1-i$",
      "$1-i$",
      "$1+i$",
      "$-1+i$",
      "$0$"
    ],
    "answer": "④",
    "solution": "$x=3$을 대입하면 $27-45+30-12=0$이므로 인수분해하면 $(x-3)(x^2-2x+4)=0$이다.\n두 허근 $\\alpha$, $\\beta$는 이차방정식 $x^2-2x+4=0$의 두 근이므로 근과 계수의 관계에 의해 $\\alpha+\\beta=2$, $\\alpha\\beta=4$이다.\n따라서 $\\dfrac{\\alpha+\\beta}{2}=1$, $\\dfrac{\\alpha\\beta}{4}=1$이므로\n$i^{4n+1}+i^{4n+2}=i+i^2=-1+i$이다.",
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
    "difficultyReason": "삼차방정식을 인수분해해 허근의 합·곱을 구하고 허수단위 $i$의 $4$주기 거듭제곱을 계산하는 2단계 문항이다.",
    "primaryMethod": "$(x-3)(x^2-2x+4)=0$에서 $\\alpha+\\beta=2, \\alpha\\beta=4$를 구해 $i^{4n+1}+i^{4n+2}$를 계산한다.",
    "decisiveStep": "근과 계수의 관계로 밑이 모두 $i$임을 확인해 $i+i^2=-1+i$를 얻는다.",
    "crossConceptKeys": [
      "CC_VIETA"
    ],
    "conditionKeys": [
      "COND_PERIODIC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.5,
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
    "category": "연립이차방정식의 해와 최댓값·최솟값",
    "tags": [
      "연립방정식",
      "인수분해"
    ],
    "content": "연립방정식 $\\begin{cases}x^2-xy-2y^2=0\\\\x^2+xy-6=0\\end{cases}$을 만족시키는 실수 $x$, $y$에 대하여 $x+y$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "첫째 식을 인수분해하면 $(x-2y)(x+y)=0$이므로 $x=2y$ 또는 $x=-y$이다.\n(i) $x=-y$일 때: 둘째 식에 대입하면 $y^2-y^2-6=0 \\implies -6=0$이므로 해가 없다.\n(ii) $x=2y$일 때: 둘째 식에 대입하면 $4y^2+2y^2-6=0 \\implies 6y^2=6 \\implies y=\\pm 1$\n따라서 $(x, y)=(2, 1)$ 또는 $(-2, -1)$이므로 $x+y$의 값은 $3$ 또는 $-3$이다.\n그러므로 $M=3$, $m=-3$이고 $M-m=3-(-3)=6$이다.",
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
    "difficultyReason": "동차 이차식을 인수분해해 두 경우 중 실근이 존재하는 경우를 골라 $x+y$의 최대·최소 차를 구하는 3단계 문항이다.",
    "primaryMethod": "$(x-2y)(x+y)=0$에서 $x=-y$일 때 해가 없음을 확인하고 $x=2y$에서 해 $(2,1), (-2,-1)$을 구한다.",
    "decisiveStep": "$x=2y$를 대입해 얻은 두 해에서 $M=3, m=-3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.7,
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
    "category": "삼각형의 내각의 이등분선과 내분점",
    "tags": [
      "평면좌표",
      "각의이등분선",
      "내분점"
    ],
    "content": "세 점 $A(1, 5)$, $B(-3, 2)$, $C(9, -1)$을 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle A$의 이등분선이 변 $BC$와 만나는 점을 $D$라 할 때, 선분 $AD$의 길이는? [4.7점]",
    "choices": [
      "$3$",
      "$4$",
      "$3\\sqrt{2}$",
      "$2\\sqrt{5}$",
      "$5$"
    ],
    "answer": "②",
    "solution": "두 변 $AB$, $AC$의 길이를 각각 구하면\n$\\overline{AB}=\\sqrt{(-3-1)^2+(2-5)^2}=\\sqrt{16+9}=5$\n$\\overline{AC}=\\sqrt{(9-1)^2+(-1-5)^2}=\\sqrt{64+36}=10$\n삼각형의 내각의 이등분선의 성질에 의해 $\\overline{BD}:\\overline{DC}=\\overline{AB}:\\overline{AC}=5:10=1:2$이다.\n따라서 점 $D$는 선분 $BC$를 $1:2$로 내분하는 점이므로\n$D\\left(\\dfrac{1\\cdot 9+2\\cdot(-3)}{1+2}, \\dfrac{1\\cdot(-1)+2\\cdot 2}{1+2}\\right)=(1, 1)$\n그러므로 선분 $AD$의 길이는 $\\overline{AD}=\\sqrt{(1-1)^2+(5-1)^2}=4$이다.",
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
    "difficultyReason": "두 변의 길이 비로 내각의 이등분선이 대변을 내분하는 비율을 구해 내분점 $D$와 거리 $\\overline{AD}$를 계산하는 3단계 문항이다.",
    "primaryMethod": "$\\overline{AB}=5, \\overline{AC}=10$이므로 $D$가 $BC$의 $1:2$ 내분점임을 이용해 $D(1,1)$을 구한다.",
    "decisiveStep": "내각의 이등분선 정리로 $1:2$ 내분점 $D(1,1)$을 구해 $\\overline{AD}=4$를 얻는다.",
    "crossConceptKeys": [
      "CC_ANGLE_BISECTOR"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.9,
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
    "category": "대칭형 연립방정식의 실근 조건",
    "tags": [
      "연립방정식",
      "대칭식",
      "판별식"
    ],
    "content": "$x$, $y$에 대한 연립방정식 $\\begin{cases}xy+4(x+y)=0\\\\xy-4(x+y)=k-16\\end{cases}$을 만족시키는 실수 $x$, $y$가 존재하도록 하는 $100$ 이하의 자연수 $k$의 개수는? [4.9점]",
    "choices": [
      "$15$개",
      "$16$개",
      "$17$개",
      "$18$개",
      "$19$개"
    ],
    "answer": "②",
    "solution": "$u=x+y$, $v=xy$라 하면 주어진 연립방정식은 $\\begin{cases}v+4u=0\\\\v-4u=k-16\\end{cases}$이다.\n두 식을 더하면 $2v=k-16 \\implies v=\\dfrac{k-16}{2}$이고,\n두 식을 빼면 $8u=16-k \\implies u=\\dfrac{16-k}{8}$이다.\n실수 $x, y$는 $t$에 대한 이차방정식 $t^2-ut+v=0$의 두 실근이므로 판별식 $D=u^2-4v\\ge 0$이어야 한다.\n$\\dfrac{(16-k)^2}{64}-2(k-16)\\ge 0 \\implies (k-16)^2-128(k-16)\\ge 0$\n$(k-16)(k-144)\\ge 0 \\implies k\\le 16$ 또는 $k\\ge 144$\n따라서 $100$ 이하의 자연수 $k$는 $1\\le k\\le 16$의 $16$개이다.",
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
    "difficultyReason": "$x+y, xy$를 치환해 구한 뒤 실수 $x, y$ 존재 조건을 이차방정식의 판별식 $D\\ge 0$으로 전환하는 4단계 심화 문항이다.",
    "primaryMethod": "$u=x+y, v=xy$로 치환해 $u,v$를 $k$로 나타낸 뒤 $t^2-ut+v=0$의 판별식 $u^2-4v\\ge 0$을 푼다.",
    "decisiveStep": "판별식 부등식 $(k-16)(k-144)\\ge 0$에서 $100$ 이하 자연수 $k\\le 16$을 얻는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-042",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.3,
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
    "category": "연립일차부등식의 정수 해",
    "tags": [
      "연립부등식",
      "정수해"
    ],
    "content": "연립부등식 $2x-3\\le 3x+1<x+9$를 만족시키는 모든 정수 $x$의 값의 합은? [4.3점]",
    "choices": [
      "$4$",
      "$0$",
      "$-2$",
      "$-3$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "주어진 연립부등식은 $\\begin{cases}2x-3\\le 3x+1\\\\3x+1<x+9\\end{cases}$이다.\n첫째 부등식에서 $x\\ge -4$, 둘째 부등식에서 $2x<8 \\implies x<4$이다.\n따라서 공통 범위는 $-4\\le x<4$이므로 정수 $x$는 $-4, -3, -2, -1, 0, 1, 2, 3$이고, 그 합은 $-4$이다.",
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
    "difficultyReason": "$A\\le B<C$ 꼴의 연립일차부등식을 풀어 정수 해의 합을 구하는 1단계 문항이다.",
    "primaryMethod": "두 부등식으로 분리해 $-4\\le x<4$를 구하고 속하는 정수를 모두 더한다.",
    "decisiveStep": "$-4\\le x<4$에서 $-3$부터 $3$까지 상쇄되어 합 $-4$가 남는다.",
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "두 직선의 교점을 지나는 직선",
    "tags": [
      "직선의방정식",
      "교점",
      "절편"
    ],
    "content": "두 직선 $2x+y-5=0$, $x-y+2=0$의 교점과 점 $(-1, 5)$를 지나는 직선의 $x$절편은? [4.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "두 직선 $2x+y-5=0$과 $x-y+2=0$을 연립하여 더하면 $3x-3=0$에서 $x=1$, $y=3$이므로 교점의 좌표는 $(1, 3)$이다.\n두 점 $(1, 3)$과 $(-1, 5)$를 지나는 직선의 기울기는 $\\dfrac{5-3}{-1-1}=-1$이므로 직선의 방정식은\n$y-3=-(x-1) \\implies y=-x+4$\n$y=0$을 대입하면 $x=4$이므로 $x$절편은 $4$이다.",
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
    "difficultyReason": "두 직선의 교점을 연립해 구한 뒤 다른 한 점을 지나는 직선의 $x$절편을 구하는 2단계 문항이다.",
    "primaryMethod": "두 직선의 교점 $(1,3)$과 $(-1,5)$로 직선 $y=-x+4$를 세워 $x$절편을 구한다.",
    "decisiveStep": "직선 $y=-x+4$에 $y=0$을 대입해 $x=4$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "두 직선의 평행 조건",
    "tags": [
      "직선의방정식",
      "평행조건"
    ],
    "content": "두 직선 $ax+2y+2=0$, $8x+ay-4=0$이 평행할 때, 상수 $a$의 값은? [4.2점]",
    "choices": [
      "$8$",
      "$4$",
      "$2$",
      "$-2$",
      "$-4$"
    ],
    "answer": "②",
    "solution": "두 직선이 평행하므로 계수의 비가 $\\dfrac{a}{8}=\\dfrac{2}{a}\\ne\\dfrac{2}{-4}$를 만족해야 한다.\n$\\dfrac{a}{8}=\\dfrac{2}{a}$에서 $a^2=16$이므로 $a=4$ 또는 $a=-4$이다.\n$a=-4$이면 $\\dfrac{-4}{8}=\\dfrac{2}{-4}=-\\dfrac{1}{2}$이 되어 두 직선이 일치하므로 평행하지 않다.\n따라서 $a=4$이다.",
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
    "difficultyReason": "일반형 두 직선의 평행 조건에서 상수항 비가 다름을 확인해 일치하는 경우($a=-4$)를 제외하는 3단계 문항이다.",
    "primaryMethod": "계수 비 $\\dfrac{a}{8}=\\dfrac{2}{a}\\ne -\\dfrac{1}{2}$을 풀어 일치하는 $a=-4$를 제외한다.",
    "decisiveStep": "$a^2=16$의 두 근 중 상수항 비와 같은 $a=-4$를 소거해 $a=4$를 확정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PARALLEL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-061",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.9,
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
    "category": "삼각형의 수심",
    "tags": [
      "직선의방정식",
      "수직조건",
      "수심"
    ],
    "content": "삼각형 $ABC$의 세 꼭짓점 $A(0, 6)$, $B(3, 0)$, $C(6, 3)$에서 각각의 대변에 내린 세 수선의 교점의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.9점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "직선 $BC$의 기울기는 $\\dfrac{3-0}{6-3}=1$이므로 꼭짓점 $A(0, 6)$에서 변 $BC$에 내린 수선의 기울기는 $-1$이고 방정식은 $y=-x+6$이다.\n직선 $AC$의 기울기는 $\\dfrac{3-6}{6-0}=-\\dfrac{1}{2}$이므로 꼭짓점 $B(3, 0)$에서 변 $AC$에 내린 수선의 기울기는 $2$이고 방정식은 $y=2(x-3)=2x-6$이다.\n두 수선의 교점을 연립하여 구하면 $-x+6=2x-6 \\implies 3x=12 \\implies x=4$, $y=2$이다.\n따라서 $(a, b)=(4, 2)$이므로 $a+b=4+2=6$이다.",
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
    "difficultyReason": "두 변의 기울기로 수직인 두 수선의 방정식을 세워 교점(수심)을 구하는 3단계 문항이다.",
    "primaryMethod": "변 $BC$와 $AC$에 각각 수직인 두 수선의 방정식 $y=-x+6$과 $y=2x-6$을 연립한다.",
    "decisiveStep": "두 수선의 교점 $(4,2)$를 구해 $a+b=6$을 계산한다.",
    "crossConceptKeys": [],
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.7,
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
    "category": "지름 원과 직선의 교점 조건",
    "tags": [
      "원의방정식",
      "원과직선의위치관계"
    ],
    "content": "두 점 $A(2, 8)$, $B(-6, 0)$을 지름의 양 끝점으로 하는 원이 직선 $y=-x+k$와 서로 다른 두 점에서 만날 때, 정수 $k$의 개수는? [4.7점]",
    "choices": [
      "$11$개",
      "$13$개",
      "$14$개",
      "$15$개",
      "$17$개"
    ],
    "answer": "④",
    "solution": "원의 중심은 선분 $AB$의 중점이므로 $\\left(\\dfrac{2-6}{2}, \\dfrac{8+0}{2}\\right)=(-2, 4)$이고,\n반지름의 길이는 $r=\\sqrt{(2-(-2))^2+(8-4)^2}=\\sqrt{16+16}=4\\sqrt{2}$이다.\n원이 직선 $x+y-k=0$과 서로 다른 두 점에서 만나므로 중심 $(-2, 4)$에서 직선까지의 거리가 $4\\sqrt{2}$보다 작아야 한다.\n$\\dfrac{|-2+4-k|}{\\sqrt{1^2+1^2}}<4\\sqrt{2} \\implies |2-k|<8 \\implies -6<k<10$\n따라서 정수 $k$는 $-5, -4, \\dots, 9$의 $15$개이다.",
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
    "difficultyReason": "지름의 양 끝점에서 중심과 반지름을 구한 뒤 중심-직선 거리가 반지름보다 작을 조건으로 정수 개수를 세는 3단계 문항이다.",
    "primaryMethod": "중심 $(-2,4)$, 반지름 $4\\sqrt{2}$인 원과 직선 $x+y-k=0$ 사이 거리가 $4\\sqrt{2}$ 미만인 부등식을 푼다.",
    "decisiveStep": "$|2-k|<8$에서 $-6<k<10$을 얻어 정수 $15$개를 센다.",
    "crossConceptKeys": [
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_INTEGER"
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
    "category": "원의 현의 길이 일치와 직선의 기울기",
    "tags": [
      "원의방정식",
      "현의길이",
      "기울기"
    ],
    "content": "좌표평면에서 원 $x^2+(y-3)^2=9$와 직선 $y=mx-3m+3$이 서로 다른 두 점 $P$, $Q$에서 만난다. 선분 $PQ$와 호 $PQ$로 둘러싸인 도형 중 넓이가 작은 도형의 넓이를 $S_1$, 선분 $OQ$와 호 $OQ$로 둘러싸인 도형 중 넓이가 작은 도형의 넓이를 $S_2$라 하자. $S_1=S_2$를 만족시키는 모든 실수 $m$의 값의 합은? (단, $O$는 원점이고, 점 $P$의 $x$좌표는 점 $Q$의 $x$좌표보다 크다.) [4.9점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$2\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "직선 $y=m(x-3)+3$은 $m$의 값에 관계없이 원 위의 점 $(3, 3)$을 지난다.\n$x_P>x_Q$이므로 $P(3, 3)$이고 $Q$는 $x_Q<3$인 교점이다. (단, $x_Q=3$인 접선 $x=3$은 제외)\n같은 원에서 활꼴의 넓이 $S_1$과 $S_2$가 같으려면 두 현의 길이가 같아야 하므로 $\\overline{PQ}=\\overline{OQ}$이다.\n따라서 점 $Q$는 선분 $OP$의 수직이등분선 위에 있다.\n두 점 $O(0, 0)$, $P(3, 3)$을 이은 선분 $OP$의 수직이등분선은 $x+y=3$이므로 이를 원의 방정식 $x^2+(y-3)^2=9$에 대입하면\n$x^2+(-x)^2=9 \\implies x=\\pm\\dfrac{3}{\\sqrt{2}}$\n두 값 모두 $3$보다 작으므로 $Q_1\\left(\\dfrac{3}{\\sqrt{2}}, 3-\\dfrac{3}{\\sqrt{2}}\\right)$, $Q_2\\left(-\\dfrac{3}{\\sqrt{2}}, 3+\\dfrac{3}{\\sqrt{2}}\\right)$이다.\n각각의 기울기 $m$을 구하면\n$m_1=\\dfrac{-\\frac{3}{\\sqrt{2}}}{\\frac{3}{\\sqrt{2}}-3}=\\dfrac{-1}{1-\\sqrt{2}}=\\sqrt{2}+1$, $m_2=\\dfrac{\\frac{3}{\\sqrt{2}}}{-\\frac{3}{\\sqrt{2}}-3}=\\dfrac{1}{-1-\\sqrt{2}}=1-\\sqrt{2}$\n따라서 모든 실수 $m$의 값의 합은 $(\\sqrt{2}+1)+(1-\\sqrt{2})=2$이다.",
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
    "difficultyReason": "직선의 정점 $P(3,3)$을 찾고 활꼴 넓이 일치를 $\\overline{PQ}=\\overline{OQ}$ 즉 $OP$의 수직이등분선 교점으로 해석하는 5단계 심화 문항이다.",
    "primaryMethod": "정점 $P(3,3)$에 대해 $S_1=S_2$ 조건을 $\\overline{PQ}=\\overline{OQ}$로 바꾸어 $OP$의 수직이등분선 $x+y=3$과 원의 교점 $Q$를 구한다.",
    "decisiveStep": "두 교점 $Q_1, Q_2$의 $x$좌표가 모두 $3$보다 작음을 확인하고 두 기울기의 합 $2$를 계산한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_EQUAL_AREA"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "점과 도형의 평행·대칭이동 판별",
    "tags": [
      "평행이동",
      "대칭이동"
    ],
    "content": "좌표평면에서 점과 도형의 평행이동, 대칭이동에 대한 설명 중 옳지 않은 것은? [4.2점]",
    "choices": [
      "직선 $2x-y+1=0$을 $y$축에 대하여 대칭이동한 직선의 방정식은 $2x+y+1=0$이다.",
      "점 $(-2, 3)$을 원점에 대하여 대칭이동한 점의 좌표는 $(2, -3)$이다.",
      "점 $(-2, 3)$을 직선 $y=x$에 대하여 대칭이동한 점의 좌표는 $(3, -2)$이다.",
      "점 $(-2, 3)$을 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 점의 좌표는 $(1, 2)$이다.",
      "직선 $2x-y+1=0$을 $x$축의 방향으로 $1$만큼 평행이동한 직선의 방정식은 $2x-y-1=0$이다."
    ],
    "answer": "①",
    "solution": "직선 $2x-y+1=0$을 $y$축에 대하여 대칭이동하면 $x$ 대신 $-x$를 대입하므로\n$2(-x)-y+1=0 \\implies 2x+y-1=0$\n따라서 ①의 $2x+y+1=0$은 옳지 않다.",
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
    "difficultyReason": "점과 직선의 평행이동 및 대칭이동 규칙을 정확히 구분해 옳지 않은 선지를 찾는 2단계 문항이다.",
    "primaryMethod": "$y$축 대칭이동은 $x\\mapsto -x$임을 적용해 직선 $2x-y+1=0$의 상을 확인한다.",
    "decisiveStep": "$-2x-y+1=0$을 정리하면 $2x+y-1=0$이므로 상수항 부호가 틀린 ①을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.9,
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
    "category": "대칭이동 최단 거리와 삼각형 넓이",
    "tags": [
      "대칭이동",
      "최단거리",
      "삼각형의넓이"
    ],
    "content": "좌표평면 위에 직선 $y=x$ 위의 한 점 $P$가 있다. 두 점 $A(4, 1)$, $B(7, 4)$에 대하여 $\\overline{AP}+\\overline{BP}$의 값이 최소일 때, 삼각형 $ABP$의 넓이는? [4.9점]",
    "choices": [
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$6$",
      "$9$"
    ],
    "answer": "①",
    "solution": "점 $A(4, 1)$을 직선 $y=x$에 대하여 대칭이동한 점을 $A'(1, 4)$라 하면 $\\overline{AP}=\\overline{A'P}$이다.\n따라서 $\\overline{AP}+\\overline{BP}=\\overline{A'P}+\\overline{BP}\\ge \\overline{A'B}$이고, 등호는 점 $P$가 선분 $A'B$와 직선 $y=x$의 교점일 때 성립한다.\n두 점 $A'(1, 4)$, $B(7, 4)$를 지나는 직선의 방정식은 $y=4$이므로 교점 $P$의 좌표는 $(4, 4)$이다.\n세 점 $A(4, 1)$, $B(7, 4)$, $P(4, 4)$에서 $\\overline{AP}=3$, $\\overline{BP}=3$이고 $\\angle APB=90^\\circ$이므로\n삼각형 $ABP$의 넓이는 $\\dfrac{1}{2}\\times 3\\times 3=\\dfrac{9}{2}$이다.",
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
    "difficultyReason": "$y=x$ 대칭이동으로 최솟값이 되는 점 $P$의 좌표를 구한 뒤 직각삼각형 $ABP$의 넓이를 구하는 3단계 문항이다.",
    "primaryMethod": "점 $A(4,1)$을 $y=x$에 대칭이동한 $A'(1,4)$와 $B(7,4)$를 잇는 직선 $y=4$와 $y=x$의 교점 $P(4,4)$를 구한다.",
    "decisiveStep": "$P(4,4)$에서 $AP\\perp BP$이고 $\\overline{AP}=\\overline{BP}=3$임을 이용해 넓이 $\\dfrac{9}{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "도형 넓이 조건의 연립이차부등식",
    "tags": [
      "이차부등식",
      "도형넓이",
      "연립부등식"
    ],
    "content": "[단답형 1] 변 $AD$의 길이가 변 $AB$의 길이보다 $3$만큼 긴 직사각형 $ABCD$가 있다. 변 $AD$를 삼등분한 점 중 $A$에 가까운 점을 $P_1$, $D$에 가까운 점을 $P_2$라 하고, 변 $DC$를 삼등분한 점 중 $D$에 가까운 점을 $Q_1$, $C$에 가까운 점을 $Q_2$라 하자. 삼각형 $BCP_1$의 넓이를 $S_1$, 사각형 $P_1Q_2Q_1P_2$의 넓이를 $S_2$라 할 때, $36\\le S_1+S_2\\le 180$을 만족시키는 변 $AB$의 길이의 최댓값과 최솟값의 차를 구하시오. [4.5점]",
    "choices": [],
    "answer": "$9$",
    "solution": "변 $AB$의 길이를 $x$ ($x>0$)라 하면 변 $AD$의 길이는 $x+3$이다.\n$S_1=\\dfrac{1}{2}\\cdot \\overline{BC}\\cdot \\overline{AB}=\\dfrac{1}{2}x(x+3)$\n사각형 $P_1Q_2Q_1P_2$의 넓이 $S_2$는 직각삼각형 $DP_1Q_2$에서 직각삼각형 $DP_2Q_1$을 뺀 넓이이므로\n$S_2=\\dfrac{1}{2}\\cdot\\dfrac{2}{3}(x+3)\\cdot\\dfrac{2}{3}x-\\dfrac{1}{2}\\cdot\\dfrac{1}{3}(x+3)\\cdot\\dfrac{1}{3}x=\\dfrac{1}{6}x(x+3)$\n따라서 $S_1+S_2=\\dfrac{2}{3}x(x+3)$이므로\n$36\\le \\dfrac{2}{3}x(x+3)\\le 180 \\implies 54\\le x^2+3x\\le 270$\n왼쪽 부등식 $x^2+3x-54=(x+9)(x-6)\\ge 0$에서 $x\\ge 6$ ($x>0$),\n오른쪽 부등식 $x^2+3x-270=(x+18)(x-15)\\le 0$에서 $0<x\\le 15$이다.\n따라서 $6\\le x\\le 15$이므로 최댓값 $15$와 최솟값 $6$의 차는 $15-6=9$이다.",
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
    "difficultyReason": "직사각형 삼등분점으로 만든 삼각형과 사각형의 넓이를 $x$의 이차식으로 나타내고 연립이차부등식을 푸는 4단계 심화 단답형 문항이다.",
    "primaryMethod": "$S_1=\\dfrac{1}{2}x(x+3)$, $S_2=\\dfrac{1}{6}x(x+3)$을 합쳐 연립이차부등식 $54\\le x^2+3x\\le 270$을 푼다.",
    "decisiveStep": "사각형 $P_1Q_2Q_1P_2$를 두 직각삼각형의 차로 계산해 $S_1+S_2=\\dfrac{2}{3}x(x+3)$을 얻는다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "해가 주어진 연립이차부등식",
    "tags": [
      "연립부등식",
      "이차부등식"
    ],
    "content": "[단답형 2] 연립부등식 $\\begin{cases}x^2-2x-8\\ge 0\\\\x^2-(a+6)x+6a<0\\end{cases}$의 해가 $4\\le x<6$일 때, 실수 $a$의 값의 범위를 구하시오. [3.5점]",
    "choices": [],
    "answer": "$-2\\le a<4$",
    "solution": "첫째 부등식 $(x+2)(x-4)\\ge 0$의 해는 $x\\le -2$ 또는 $x\\ge 4$이다.\n둘째 부등식은 $(x-a)(x-6)<0$이므로 연립부등식의 해가 $4\\le x<6$이 되려면 $a<6$이고 구간 $(a, 6)$과 $(x\\le -2 \\text{ 또는 } x\\ge 4)$의 교집합이 $[4, 6)$이어야 한다.\n따라서 $-2\\le a<4$이다. ($a=-2$일 때 $(-2, 6)$은 $-2$를 포함하지 않으므로 유효하고, $a=4$일 때 $(4, 6)$은 $4$를 포함하지 않으므로 제외한다.)",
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
    "difficultyReason": "연립이차부등식의 해가 $4\\le x<6$이 되도록 미지수 $a$의 경계 등호 포함 여부를 판별하는 3단계 단답형 문항이다.",
    "primaryMethod": "첫째 부등식 해 $x\\le -2$ 또는 $x\\ge 4$와 $(a,6)$의 교집합이 $[4,6)$일 조건으로 $-2\\le a<4$를 구한다.",
    "decisiveStep": "양 경계 $a=-2$와 $a=4$에서 $x=-2, 4$의 포함 여부를 각각 점검한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-047",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "내분점·외분점과 중점",
    "tags": [
      "평면좌표",
      "내분점",
      "외분점",
      "중점"
    ],
    "content": "[단답형 3] 두 점 $A(-1, 2)$, $B(5, 8)$을 이은 선분 $AB$를 $B$ 방향으로 연장한 반직선 위의 점 $Q$가 $\\overline{BQ}=2\\overline{AB}$를 만족시키고, 선분 $AB$를 $2:1$로 내분하는 점을 $P$라 하자. 선분 $PQ$의 중점을 $M(\\alpha, \\beta)$라 할 때, $\\alpha+\\beta$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$23$",
    "solution": "선분 $AB$를 $2:1$로 내분하는 점 $P$의 좌표는\n$P\\left(\\dfrac{2\\cdot 5+1\\cdot(-1)}{2+1}, \\dfrac{2\\cdot 8+1\\cdot 2}{2+1}\\right)=(3, 6)$\n점 $Q$는 선분 $AB$를 $3:2$로 외분하는 점이므로\n$Q\\left(\\dfrac{3\\cdot 5-2\\cdot(-1)}{3-2}, \\dfrac{3\\cdot 8-2\\cdot 2}{3-2}\\right)=(17, 20)$\n선분 $PQ$의 중점 $M(\\alpha, \\beta)$는 $\\left(\\dfrac{3+17}{2}, \\dfrac{6+20}{2}\\right)=(10, 13)$이므로 $\\alpha+\\beta=10+13=23$이다.",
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
    "difficultyReason": "내분점 $P$, 외분점 $Q$를 구한 뒤 두 점의 중점 좌표를 계산하는 2단계 단답형 문항이다.",
    "primaryMethod": "$2:1$ 내분점 $P(3,6)$과 $3:2$ 외분점 $Q(17,20)$의 중점 $M(10,13)$을 구한다.",
    "decisiveStep": "$\\overline{BQ}=2\\overline{AB}$에서 $Q$가 $3:2$ 외분점임을 읽어 좌표를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.7,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원 밖의 점에서 그은 접선",
    "tags": [
      "원의방정식",
      "접선"
    ],
    "content": "[단답형 4] 점 $(2, 3)$에서 원 $x^2+y^2=4$에 그은 두 접선의 방정식을 모두 구하시오. [3.7점]",
    "choices": [],
    "answer": "$x=2$, $5x-12y+26=0$",
    "solution": "구하는 접선이 $x$축에 수직일 때, 직선 $x=2$와 원의 중심 $(0, 0)$ 사이의 거리가 $2$로 반지름과 같으므로 $x=2$는 접선이다.\n기울기가 $m$인 접선의 방정식을 $y-3=m(x-2)$, 즉 $mx-y-2m+3=0$이라 하면 중심 $(0, 0)$과의 거리가 $2$이므로\n$\\dfrac{|-2m+3|}{\\sqrt{m^2+1}}=2 \\implies (3-2m)^2=4(m^2+1) \\implies 9-12m+4m^2=4m^2+4 \\implies m=\\dfrac{5}{12}$\n따라서 구하는 두 접선의 방정식은 $x=2$, $5x-12y+26=0$이다.",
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
    "difficultyReason": "원 밖의 점에서 그은 접선 중 기울기가 없는 수직 접선 $x=2$를 빠뜨리지 않고 구해야 하는 3단계 단답형 문항이다.",
    "primaryMethod": "기울기 $m$의 접선 공식으로 $m=\\dfrac{5}{12}$를 구하고 기울기가 정의되지 않는 $x=2$를 함께 구한다.",
    "decisiveStep": "이차항 $4m^2$이 소거되어 $m$이 하나만 나오므로 수직 접선 $x=2$를 반드시 확인한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형 이동 규칙 추론과 원의 이동",
    "tags": [
      "도형의이동",
      "대칭이동",
      "평행이동"
    ],
    "content": "[단답형 5] 세 점 $A(1, 2)$, $B(4, 2)$, $C(0, 5)$를 꼭짓점으로 하는 삼각형 $ABC$를 세 점 $A'(-2, -4)$, $B'(-5, -4)$, $C'(-1, -7)$을 꼭짓점으로 하는 삼각형 $A'B'C'$으로 옮기는 평행이동과 대칭이동의 규칙에 의하여 원 $(x-3)^2+(y-1)^2=4$가 옮겨진 원의 방정식을 구하시오. [4.3점]",
    "choices": [],
    "answer": "$(x+4)^2+(y+3)^2=4$",
    "solution": "세 점의 좌표 변화를 보면 $A(1, 2)\\mapsto A'(-2, -4)$, $B(4, 2)\\mapsto B'(-5, -4)$, $C(0, 5)\\mapsto C'(-1, -7)$이므로\n이동 규칙은 원점에 대하여 대칭이동한 후 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $-2$만큼 평행이동하는 $(x, y)\\mapsto (-x-1, -y-2)$이다.\n따라서 원 $(x-3)^2+(y-1)^2=4$의 중심 $(3, 1)$이 옮겨진 점은 $(-3-1, -1-2)=(-4, -3)$이고 반지름의 길이는 $2$로 변하지 않으므로\n구하는 원의 방정식은 $(x+4)^2+(y+3)^2=4$이다.",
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
    "difficultyReason": "세 대응점의 방향 변화를 보고 원점 대칭 후 평행이동 규칙을 추론해 원의 중심을 이동시키는 3단계 단답형 문항이다.",
    "primaryMethod": "대응점 좌표에서 규칙 $(x,y)\\mapsto (-x-1, -y-2)$를 추론해 원의 중심 $(3,1)$에 적용한다.",
    "decisiveStep": "선분 $AB$와 $A'B'$의 방향이 반대임을 보고 원점 대칭 후 평행이동 규칙을 찾는다.",
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "두 이차방정식의 실근·허근 조건",
    "tags": [
      "이차방정식",
      "판별식",
      "연립부등식"
    ],
    "content": "[서술형 1] $x$에 대한 이차방정식 $x^2-kx-k(k-3)=0$은 실근을 갖고, 이차방정식 $(k+5)x^2-2(2k+5)x+(k+5)=0$은 허근을 갖도록 하는 정수 $k$의 개수를 구하는 풀이 과정과 답을 서술하시오. [6점]",
    "choices": [],
    "answer": "$3$",
    "solution": "i) 첫째 이차방정식이 실근을 가지므로 판별식 $D_1\\ge 0$이다.\n$D_1=k^2+4k(k-3)=5k^2-12k=k(5k-12)\\ge 0 \\implies k\\le 0$ 또는 $k\\ge\\dfrac{12}{5}$\nii) 둘째 방정식이 이차방정식이므로 $k+5\\ne 0$이고, 허근을 가지므로 판별식 $\\dfrac{D_2}{4}<0$이다.\n$\\dfrac{D_2}{4}=(2k+5)^2-(k+5)^2=3k^2+10k=k(3k+10)<0 \\implies -\\dfrac{10}{3}<k<0$\niii) i)과 ii)의 공통 범위는 $-\\dfrac{10}{3}<k<0$ ($k\\ne -5$)이다.\niv) 따라서 정수 $k$는 $-3, -2, -1$의 $3$개이다.",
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
    "difficultyReason": "두 이차방정식의 판별식 부등식과 이차방정식 최고차항 $0$ 아님 조건을 연립해 정수 해 개수를 구하는 4단계 심화 서술형 문항이다.",
    "primaryMethod": "실근 판별식 $D_1\\ge 0$과 허근 판별식 $D_2<0$ ($k\\ne -5$)을 연립해 $-\\dfrac{10}{3}<k<0$을 구한다.",
    "decisiveStep": "두 이차부등식의 교집합 $-\\dfrac{10}{3}<k<0$에서 정수 $3$개를 센다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "절댓값 두 개 포함 일차부등식",
    "tags": [
      "절댓값",
      "일차부등식"
    ],
    "content": "[서술형 2] 부등식 $|x+4|+|2-x|<10$을 만족시키는 정수 $x$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값을 구하는 풀이 과정과 답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$8$",
    "solution": "절댓값 기호 안의 식이 $0$이 되는 값 $x=-4$, $x=2$를 기준으로 구간을 나눈다.\n(i) $x<-4$일 때: $-(x+4)+(2-x)<10 \\implies -2x-2<10 \\implies x>-6$이므로 $-6<x<-4$\n(ii) $-4\\le x<2$일 때: $(x+4)+(2-x)<10 \\implies 6<10$이므로 $-4\\le x<2$\n(iii) $x\\ge 2$일 때: $(x+4)-(2-x)<10 \\implies 2x+2<10 \\implies x<4$이므로 $2\\le x<4$\n(i)~(iii)을 합하면 부등식의 해는 $-6<x<4$이다.\n따라서 정수 $x$의 최댓값은 $M=3$, 최솟값은 $m=-5$이므로 $M-m=3-(-5)=8$이다.",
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
    "difficultyReason": "두 절댓값 기준점으로 3개 구간을 나누어 부등식을 풀고 정수 최대·최소의 차를 구하는 2단계 서술형 문항이다.",
    "primaryMethod": "$x=-4, 2$를 기준으로 3개 구간을 나누어 해 $-6<x<4$를 구한다.",
    "decisiveStep": "$-6<x<4$에서 최댓값 $3$과 최솟값 $-5$의 차 $8$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-049",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "점과 직선 사이의 거리 활용",
    "tags": [
      "직선의방정식",
      "점과직선사이의거리",
      "실생활활용"
    ],
    "content": "[서술형 3] 지수네 집을 $H(0, 0)$, 우체국을 $P(15, 0)$이라 하자. 좌표의 단위는 $\\text{m}$이다. 도로는 두 점 $R(0, 12)$, $S(16, 0)$을 지나는 직선 전체이며, 택시는 그 직선 위 어느 위치에서든 탈 수 있다. 지수가 집에서 출발하여 우체국에 들렀다가 도로에 도착해 택시를 타기까지 걸어야 하는 최단 거리를 구하는 풀이 과정과 답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$\\dfrac{78}{5}\\text{ m}$",
    "solution": "i) 두 점 $R(0, 12)$, $S(16, 0)$을 지나는 도로의 직선 방정식은\n$\\dfrac{x}{16}+\\dfrac{y}{12}=1 \\implies 3x+4y-48=0$\nii) 우체국 $P(15, 0)$에서 도로 $3x+4y-48=0$까지의 최단 거리는 점과 직선 사이의 거리와 같으므로\n$\\dfrac{|3(15)+4(0)-48|}{\\sqrt{3^2+4^2}}=\\dfrac{3}{5}\\text{ m}$\niii) 집 $H(0, 0)$에서 우체국 $P(15, 0)$까지의 거리는 $15\\text{ m}$이므로 총 최단 거리는\n$15+\\dfrac{3}{5}=\\dfrac{78}{5}\\text{ m}$이다.",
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
    "difficultyReason": "두 절편으로 도로 직선의 방정식을 세우고 우체국에서 직선까지의 수직 거리를 더해 최단 거리를 구하는 2단계 서술형 문항이다.",
    "primaryMethod": "절편 식 $\\dfrac{x}{16}+\\dfrac{y}{12}=1$로 도로 직선을 구하고 $P(15,0)$에서 직선까지의 거리를 더한다.",
    "decisiveStep": "집-우체국 거리 $15$와 우체국-도로 수직 거리 $\\dfrac{3}{5}$을 합해 $\\dfrac{78}{5}\\text{ m}$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  }
];
