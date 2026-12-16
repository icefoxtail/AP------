window.examTitle = "21_복성고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2021 복성고 1학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_복성고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/21_복성고_1학기_기말_고1_기출.js",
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
    1,
    1,
    3,
    1,
    2,
    1,
    5,
    3,
    4,
    3,
    2,
    5,
    2,
    4,
    5,
    5,
    2,
    4,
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
    "points": 3.6,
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
    "category": "삼차방정식의 허근과 대칭식",
    "tags": [
      "삼차방정식",
      "허근",
      "근과계수의관계"
    ],
    "content": "삼차방정식 $x^3+3x-4=0$의 서로 다른 두 허근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^3+\\beta^3$의 값은? [3.6점]",
    "choices": [
      "$-13$",
      "$-11$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "인수정리에 의해 $x=1$을 대입하면 $1+3-4=0$이므로\n$x^3+3x-4=(x-1)(x^2+x+4)=0$\n서로 다른 두 허근 $\\alpha$, $\\beta$는 이차방정식 $x^2+x+4=0$의 두 근이므로 근과 계수의 관계에 의해 $\\alpha+\\beta=-1$, $\\alpha\\beta=4$이다.\n따라서 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=(-1)^3-3(4)(-1)=-1+12=11$이다.",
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
    "difficultyReason": "삼차방정식을 인수분해해 허근의 이차방정식을 얻고 근과 계수의 관계로 세제곱 합을 구하는 2단계 문항이다.",
    "primaryMethod": "$x=1$로 인수분해한 $(x-1)(x^2+x+4)=0$에서 $\\alpha+\\beta=-1, \\alpha\\beta=4$를 구해 $\\alpha^3+\\beta^3$을 계산한다.",
    "decisiveStep": "곱셈 공식 변형 $(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=11$을 계산한다.",
    "crossConceptKeys": [
      "CC_VIETA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "삼차방정식의 허근 ω의 거듭제곱",
    "tags": [
      "허근",
      "오메가",
      "주기성"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $\\omega+\\omega^2+\\omega^3+\\cdots+\\omega^{98}$을 간단히 하면? [3.6점]",
    "choices": [
      "$-1$",
      "$-\\omega$",
      "$0$",
      "$1$",
      "$\\omega^2$"
    ],
    "answer": "①",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$이므로 $\\omega^3=1$, $\\omega^2+\\omega+1=0$이다.\n연속한 세 항의 합이 $\\omega^k(1+\\omega+\\omega^2)=0$이므로\n$\\omega+\\omega^2+\\cdots+\\omega^{98}=(\\omega+\\omega^2)+\\omega^3(1+\\omega+\\omega^2)+\\cdots+\\omega^{96}(1+\\omega+\\omega^2)=\\omega+\\omega^2=-1$이다.",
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
    "difficultyReason": "상수항 $1$이 빠진 $\\omega$부터 $\\omega^{98}$까지의 $98$개 항을 주기 $3$으로 묶어 정리하는 2단계 문항이다.",
    "primaryMethod": "$\\omega^3=1$과 $1+\\omega+\\omega^2=0$을 이용해 뒤쪽부터 $3$항씩 소거하고 남은 $\\omega+\\omega^2=-1$을 구한다.",
    "decisiveStep": "항의 개수가 $98$개이므로 $3$개씩 묶으면 $\\omega+\\omega^2=-1$만 남는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PERIODIC"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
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
    "category": "절댓값 일차부등식",
    "tags": [
      "절댓값",
      "일차부등식",
      "정수해"
    ],
    "content": "부등식 $|2x-3|<7$을 만족시키는 정수 $x$의 개수는? [3.6점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$|2x-3|<7$에서 $-7<2x-3<7$이므로 $-4<2x<10$, 즉 $-2<x<5$이다.\n따라서 만족시키는 정수 $x$는 $-1, 0, 1, 2, 3, 4$의 $6$개이다.",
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
    "difficultyReason": "$x$의 계수가 $2$인 절댓값 부등식을 풀어 정수의 개수를 세는 1단계 문항이다.",
    "primaryMethod": "$-7<2x-3<7$을 풀어 $-2<x<5$를 얻고 속하는 정수의 개수를 센다.",
    "decisiveStep": "부등식 해 $-2<x<5$ 안의 정수 $6$개를 센다.",
    "crossConceptKeys": [],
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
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
    "content": "두 점 $A(-3, 2)$, $B(a, -4)$ 사이의 거리가 $10$일 때, 양수 $a$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "두 점 $A(-3, 2)$, $B(a, -4)$ 사이의 거리가 $10$이므로\n$\\sqrt{(a+3)^2+(-4-2)^2}=10 \\implies (a+3)^2+36=100 \\implies (a+3)^2=64$\n$a+3=\\pm 8$에서 $a=5$ 또는 $a=-11$이고, $a>0$이므로 $a=5$이다.",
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
    "difficultyReason": "두 점 사이의 거리 공식을 제곱해 미지수 $a$의 양수 값을 구하는 1단계 문항이다.",
    "primaryMethod": "두 점 사이의 거리 공식을 제곱해 $(a+3)^2=64$를 푼다.",
    "decisiveStep": "$a+3=\\pm 8$ 중 양수 조건 $a>0$에 의해 $a=5$를 고른다.",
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
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "두 점을 지나는 직선",
    "tags": [
      "직선의방정식",
      "기울기"
    ],
    "content": "두 점 $(-1, 5)$, $(2, -4)$를 지나는 직선이 점 $(a, 8)$을 지날 때, 상수 $a$의 값은? [3.6점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "두 점 $(-1, 5)$, $(2, -4)$를 지나는 직선의 기울기는 $\\dfrac{-4-5}{2-(-1)}=-3$이다.\n따라서 직선의 방정식은 $y-5=-3(x+1)$, 즉 $y=-3x+2$이다.\n이 직선이 점 $(a, 8)$을 지나므로 $8=-3a+2 \\implies 3a=-6 \\implies a=-2$이다.",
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
    "difficultyReason": "두 점으로 직선의 방정식을 세운 뒤 한 점의 $y$좌표를 대입해 $x$좌표 $a$를 구하는 1단계 문항이다.",
    "primaryMethod": "기울기 $-3$과 한 점 $(-1,5)$로 $y=-3x+2$를 구하고 $(a,8)$을 대입한다.",
    "decisiveStep": "$8=-3a+2$에서 $a=-2$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "점과 직선 사이의 거리",
    "tags": [
      "직선의방정식",
      "점과직선사이의거리"
    ],
    "content": "점 $(2, -1)$과 직선 $4y=3x+5$ 사이의 거리는? [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "직선 $4y=3x+5$를 일반형으로 정리하면 $3x-4y+5=0$이다.\n점 $(2, -1)$과 직선 $3x-4y+5=0$ 사이의 거리는\n$\\dfrac{|3(2)-4(-1)+5|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{|6+4+5|}{5}=\\dfrac{15}{5}=3$이다.",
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
    "difficultyReason": "직선의 방정식을 일반형으로 바꾼 뒤 점과 직선 사이의 거리 공식을 적용하는 1단계 문항이다.",
    "primaryMethod": "직선 $3x-4y+5=0$과 점 $(2,-1)$ 사이의 거리 공식을 적용한다.",
    "decisiveStep": "분자 $|6+4+5|=15$를 분모 $5$로 나누어 거리 $3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "오직 한 쌍의 해를 갖는 연립방정식",
    "tags": [
      "연립방정식",
      "판별식",
      "근과계수의관계"
    ],
    "content": "연립방정식 $\\begin{cases}x-y=2\\\\x^2-kxy-y^2=12\\end{cases}$이 오직 한 쌍의 해를 갖도록 하는 모든 상수 $k$의 값의 합은? (단, $k\\ne 0$) [4.0점]",
    "choices": [
      "$12$",
      "$10$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$y=x-2$를 둘째 식에 대입하면\n$x^2-kx(x-2)-(x-2)^2=12 \\implies -kx^2+(2k+4)x-16=0$\n$k\\ne 0$이므로 이차방정식 $kx^2-(2k+4)x+16=0$이 중근을 가져야 한다.\n판별식 $\\dfrac{D}{4}=(k+2)^2-16k=0 \\implies k^2-12k+4=0$\n이 방정식의 판별식이 $36-4=32>0$이므로 서로 다른 두 실근을 갖고, $k=0$은 근이 아니다.\n따라서 근과 계수의 관계에 의해 모든 상수 $k$의 값의 합은 $12$이다.",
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
    "difficultyReason": "일차식을 대입해 얻은 이차방정식의 판별식 $D=0$을 세우고 근과 계수의 관계로 $k$의 합을 구하는 3단계 문항이다.",
    "primaryMethod": "$y=x-2$를 대입한 이차방정식의 판별식 $\\dfrac{D}{4}=k^2-12k+4=0$에서 두 실근의 합을 구한다.",
    "decisiveStep": "판별식 방정식 $k^2-12k+4=0$이 두 실근을 가짐을 확인하고 합 $12$를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA"
    ],
    "conditionKeys": [
      "COND_UNIQUE_SOLUTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-041",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.0,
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
    "category": "이차식과 이차식의 연립방정식",
    "tags": [
      "연립방정식",
      "인수분해",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases}x^2-9y^2=0\\\\x^2+xy-3y^2=27\\end{cases}$을 만족시키는 실수 $x$, $y$에 대하여 $x+2y$의 최댓값은? [4.0점]",
    "choices": [
      "$3$",
      "$3\\sqrt{3}$",
      "$6$",
      "$4\\sqrt{3}$",
      "$5\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "첫째 식을 인수분해하면 $(x-3y)(x+3y)=0$이므로 $x=3y$ 또는 $x=-3y$이다.\n(i) $x=3y$일 때: 둘째 식에 대입하면 $9y^2+3y^2-3y^2=27 \\implies 9y^2=27 \\implies y=\\pm\\sqrt{3}$\n이때 $x=\\pm 3\\sqrt{3}$이므로 $x+2y=\\pm 5\\sqrt{3}$이다.\n(ii) $x=-3y$일 때: 둘째 식에 대입하면 $9y^2-3y^2-3y^2=27 \\implies 3y^2=27 \\implies y=\\pm 3$\n이때 $x=\\mp 9$이므로 $x+2y=\\mp 3$이다.\n(i), (ii)에 의해 $x+2y$의 최댓값은 $5\\sqrt{3}$이다.",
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
    "difficultyReason": "상수항이 $0$인 이차식을 인수분해해 두 경우로 나누고 $x+2y$의 최댓값을 비교하는 3단계 문항이다.",
    "primaryMethod": "$x^2-9y^2=0$에서 $x=\\pm 3y$ 두 경우로 나누어 둘째 식에 대입해 해를 모두 구한다.",
    "decisiveStep": "두 경우에서 얻은 $5\\sqrt{3}$과 $3$의 크기를 비교해 최댓값 $5\\sqrt{3}$을 고른다.",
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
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
    "category": "해가 없는 연립일차부등식",
    "tags": [
      "연립부등식",
      "해가없을조건"
    ],
    "content": "연립부등식 $4x-a<2x+3<5x-6$의 해가 없을 때, 정수 $a$의 최댓값은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "주어진 연립부등식은 $\\begin{cases}4x-a<2x+3\\\\2x+3<5x-6\\end{cases}$이다.\n첫째 부등식에서 $2x<a+3 \\implies x<\\dfrac{a+3}{2}$\n둘째 부등식에서 $3x>9 \\implies x>3$\n연립부등식의 해가 없으려면 $\\dfrac{a+3}{2}\\le 3$이어야 하므로 $a+3\\le 6$, 즉 $a\\le 3$이다.\n따라서 정수 $a$의 최댓값은 $3$이다.",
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
    "difficultyReason": "두 일차부등식을 풀어 해가 없을 경계 조건(등호 포함)을 판정하는 2단계 문항이다.",
    "primaryMethod": "$x<\\dfrac{a+3}{2}$와 $x>3$이 겹치지 않을 조건 $\\dfrac{a+3}{2}\\le 3$을 세운다.",
    "decisiveStep": "두 부등호가 모두 엄격 부등호이므로 경계 $\\dfrac{a+3}{2}=3$도 해가 없음을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-045",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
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
    "category": "절댓값 기호를 포함한 이차부등식",
    "tags": [
      "이차부등식",
      "절댓값"
    ],
    "content": "부등식 $x^2-5|x|-6<0$의 해가 $a<x<b$일 때, $b-a$의 값은? [4.0점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$x^2=|x|^2$이므로 주어진 부등식은 $|x|^2-5|x|-6<0$, 즉 $(|x|-6)(|x|+1)<0$이다.\n$|x|+1>0$이므로 $|x|-6<0$, 즉 $|x|<6$에서 $-6<x<6$이다.\n따라서 $a=-6$, $b=6$이므로 $b-a=6-(-6)=12$이다.",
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
    "difficultyReason": "$x^2=|x|^2$ 성질로 절댓값에 관한 이차부등식을 인수분해하는 2단계 문항이다.",
    "primaryMethod": "$|x|^2-5|x|-6<0$을 인수분해해 $|x|<6$을 얻고 구간의 길이를 구한다.",
    "decisiveStep": "$|x|+1>0$이므로 $|x|<6$, 즉 $-6<x<6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SIGN"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-049",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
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
    "category": "선분 위의 동점과 거리 제곱의 합",
    "tags": [
      "평면좌표",
      "이차함수최솟값"
    ],
    "content": "세 점 $A(-3, 0)$, $B(5, 0)$, $C(1, 4)$를 꼭짓점으로 하는 삼각형 $ABC$에서 점 $P$가 변 $AB$ 위를 움직일 때, $\\overline{AP}^2+\\overline{CP}^2$의 최솟값을 $m$, 그때의 점 $P$의 $x$좌표를 $a$라 하자. $m+a$의 값은? [4.0점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "③",
    "solution": "점 $P$가 변 $AB$ 위에 있으므로 $P(x, 0)$ ($-3\\le x\\le 5$)라 할 수 있다.\n$\\overline{AP}^2+\\overline{CP}^2=(x+3)^2+(x-1)^2+4^2=2x^2+4x+26=2(x+1)^2+24$\n$-3\\le -1\\le 5$이므로 $x=-1$일 때 최솟값 $m=24$를 갖고, 이때 $a=-1$이다.\n따라서 $m+a=24+(-1)=23$이다.",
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
    "difficultyReason": "선분 위 동점의 좌표를 두고 거리 제곱의 합을 이차함수의 최솟값으로 구하는 2단계 문항이다.",
    "primaryMethod": "$P(x,0)$ ($-3\\le x\\le 5$)에 대해 $\\overline{AP}^2+\\overline{CP}^2$을 완전제곱식으로 정리한다.",
    "decisiveStep": "꼭짓점 $x=-1$이 구간 $[-3,5]$에 속함을 확인하고 $m=24, a=-1$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [
      "COND_EXTREMUM",
      "COND_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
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
    "category": "내분점과 외분점 사이의 거리",
    "tags": [
      "평면좌표",
      "내분점",
      "외분점"
    ],
    "content": "두 점 $A(1, -4)$, $B(4, 2)$를 이은 선분 $AB$를 $2:1$로 내분하는 점을 $P$, 외분하는 점을 $Q$라 할 때, 선분 $PQ$의 길이는? [4.0점]",
    "choices": [
      "$3\\sqrt{5}$",
      "$4\\sqrt{5}$",
      "$5\\sqrt{5}$",
      "$6\\sqrt{5}$",
      "$8\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "선분 $AB$를 $2:1$로 내분하는 점 $P$의 좌표는\n$P\\left(\\dfrac{2\\cdot 4+1\\cdot 1}{2+1}, \\dfrac{2\\cdot 2+1\\cdot(-4)}{2+1}\\right)=(3, 0)$\n선분 $AB$를 $2:1$로 외분하는 점 $Q$의 좌표는\n$Q\\left(\\dfrac{2\\cdot 4-1\\cdot 1}{2-1}, \\dfrac{2\\cdot 2-1\\cdot(-4)}{2-1}\\right)=(7, 8)$\n따라서 선분 $PQ$의 길이는 $\\overline{PQ}=\\sqrt{(7-3)^2+(8-0)^2}=\\sqrt{16+64}=4\\sqrt{5}$이다.",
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
    "difficultyReason": "선분의 내분점과 외분점 좌표를 각각 구한 뒤 두 점 사이의 거리를 계산하는 2단계 문항이다.",
    "primaryMethod": "$2:1$ 내분점 $P(3,0)$과 외분점 $Q(7,8)$의 좌표를 각각 구해 거리를 계산한다.",
    "decisiveStep": "두 점 $P(3,0), Q(7,8)$ 사이의 거리 $\\sqrt{4^2+8^2}=4\\sqrt{5}$를 구한다.",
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
    "points": 4.0,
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
    "category": "각이 주어진 직선의 방정식",
    "tags": [
      "직선의방정식",
      "기울기",
      "삼각비"
    ],
    "content": "직선 $ax+by-2=0$이 $x$축의 양의 방향과 이루는 각의 크기가 $45^\\circ$이고 점 $(3, 1)$을 지날 때, 상수 $a$, $b$에 대하여 $3a-b$의 값은? [4.0점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "직선이 $x$축의 양의 방향과 이루는 각의 크기가 $45^\\circ$이므로 기울기는 $\\tan 45^\\circ=1$이다.\n기울기가 $1$이고 점 $(3, 1)$을 지나는 직선의 방정식은\n$y-1=1\\cdot(x-3) \\implies x-y-2=0$\n이 직선이 $ax+by-2=0$과 같으므로 $a=1$, $b=-1$이다.\n따라서 $3a-b=3(1)-(-1)=4$이다.",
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
    "difficultyReason": "$x$축 양의 방향과의 각으로 기울기를 읽고 한 점과 상수항을 맞춰 계수를 구하는 2단계 문항이다.",
    "primaryMethod": "기울기 $\\tan 45^\\circ=1$과 점 $(3,1)$로 직선 $x-y-2=0$을 구해 상수항 $-2$를 일치시킨다.",
    "decisiveStep": "$x-y-2=0$에서 $a=1, b=-1$을 읽어 $3a-b=4$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-059",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "내분점과 수직 조건",
    "tags": [
      "평면좌표",
      "직선의방정식",
      "수직조건"
    ],
    "content": "두 점 $A(a, b)$, $B(4, 1)$을 이은 선분 $AB$를 $1:2$로 내분하는 점을 $C$라 하자. 직선 $x+2y+4=0$이 직선 $AB$에 수직이고 점 $C$를 지날 때, 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.0점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "직선 $x+2y+4=0$의 기울기가 $-\\dfrac{1}{2}$이고 직선 $AB$와 수직이므로 직선 $AB$의 기울기는 $2$이다.\n$\\dfrac{1-b}{4-a}=2 \\implies 1-b=8-2a \\implies 2a-b=7$\n또 선분 $AB$를 $1:2$로 내분하는 점 $C$의 좌표는 $\\left(\\dfrac{4+2a}{3}, \\dfrac{1+2b}{3}\\right)$이고, 이 점이 직선 $x+2y+4=0$ 위에 있으므로\n$\\dfrac{4+2a}{3}+2\\cdot\\dfrac{1+2b}{3}+4=0 \\implies 4+2a+2+4b+12=0 \\implies a+2b=-9$\n두 식 $2a-b=7$과 $a+2b=-9$를 연립하면 $b=2a-7$에서 $5a-14=-9$, 즉 $a=1$, $b=-5$이다.\n따라서 $a+b=1+(-5)=-4$이다.",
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
    "difficultyReason": "수직 조건으로 기울기 식을, 내분점 대입으로 일차식을 얻어 $a,b$를 연립으로 구하는 3단계 문항이다.",
    "primaryMethod": "직선 $AB$의 기울기 $2$와 내분점 $C$의 직선 대입 식을 연립해 $a, b$를 구한다.",
    "decisiveStep": "$2a-b=7$과 $a+2b=-9$를 연립해 $a=1, b=-5$를 얻는다.",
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.0,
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
    "content": "두 직선 $3x-4y+5=0$과 $6x-8y+k=0$ 사이의 거리가 $3$일 때, 모든 상수 $k$의 값의 합은? [4.0점]",
    "choices": [
      "$10$",
      "$12$",
      "$16$",
      "$20$",
      "$30$"
    ],
    "answer": "④",
    "solution": "직선 $3x-4y+5=0$의 양변에 $2$를 곱하면 $6x-8y+10=0$이다.\n두 직선 $6x-8y+10=0$과 $6x-8y+k=0$ 사이의 거리가 $3$이므로\n$\\dfrac{|k-10|}{\\sqrt{6^2+(-8)^2}}=3 \\implies \\dfrac{|k-10|}{10}=3 \\implies |k-10|=30$\n따라서 $k=40$ 또는 $k=-20$이므로 모든 상수 $k$의 값의 합은 $40+(-20)=20$이다.",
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
    "difficultyReason": "$x,y$ 계수를 맞춘 뒤 평행한 두 직선 사이의 거리 공식을 적용하는 2단계 문항이다.",
    "primaryMethod": "$3x-4y+5=0$을 $6x-8y+10=0$으로 고친 뒤 평행선 거리 공식을 적용한다.",
    "decisiveStep": "$|k-10|=30$에서 $k=40, -20$의 합 $20$을 구한다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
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
    "category": "연립일차부등식의 활용",
    "tags": [
      "연립부등식",
      "문장제",
      "상자문제"
    ],
    "content": "어느 수학 캠프에서 상자에 기념품을 나누어 담으려 한다. 모든 상자에 $8$개씩 담으면 기념품이 $34$개가 남고, 한 상자에 $11$개씩 담으면 기념품이 $1$개 이상 $10$개 이하인 상자가 $1$개 있고 빈 상자가 $2$개 남는다고 한다. 가능한 상자의 개수의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? [4.5점]",
    "choices": [
      "$37$",
      "$38$",
      "$39$",
      "$40$",
      "$41$"
    ],
    "answer": "⑤",
    "solution": "상자의 개수를 $x$라 하면 기념품의 총개수는 $8x+34$개이다.\n한 상자에 $11$개씩 담을 때 빈 상자가 $2$개, $11$개가 채워지지 않은 상자가 $1$개이므로 $11$개가 모두 담긴 상자는 $(x-3)$개이고 마지막 채워진 상자에는 $1$개 이상 $10$개 이하가 들어 있다.\n따라서 $11(x-3)+1\\le 8x+34\\le 11(x-3)+10$, 즉 $11x-32\\le 8x+34\\le 11x-23$이다.\n왼쪽 부등식에서 $3x\\le 66 \\implies x\\le 22$, 오른쪽 부등식에서 $57\\le 3x \\implies x\\ge 19$이므로 $19\\le x\\le 22$이다.\n따라서 $M=22$, $m=19$이므로 $M+m=41$이다.",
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
    "difficultyReason": "빈 상자와 미완성 상자 개수를 구분해 연립일차부등식을 세워 상자 개수의 최대·최소 합을 구하는 3단계 문항이다.",
    "primaryMethod": "기념품 수 $8x+34$를 $11(x-3)+1$과 $11(x-3)+10$ 사이의 연립부등식으로 세운다.",
    "decisiveStep": "연립부등식을 풀어 $19\\le x\\le 22$를 얻고 $M+m=41$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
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
    "category": "삼각형의 넓이를 이등분하는 직선",
    "tags": [
      "직선의방정식",
      "삼각형의넓이",
      "이등분"
    ],
    "content": "세 점 $O(0, 0)$, $A(6, 0)$, $B(2, 4)$를 꼭짓점으로 하는 삼각형 $OAB$의 넓이를 직선 $y=x+k$가 이등분할 때, 이 직선이 점 $(6, a)$를 지난다. $a^2$의 값은? [4.5점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $OAB$의 넓이는 $\\dfrac{1}{2}\\times 6\\times 4=12$이므로 이등분된 넓이는 $6$이다.\n직선 $y=x$는 변 $AB$와 $(3,3)$에서 만나므로 이 직선 아래쪽의 삼각형 부분은 넓이가 $6\\times 3\\div 2=9$이다. 넓이가 $6$이 되려면 직선을 아래로 옮겨야 하므로 $-6<k<0$이고 두 변 $OA$, $AB$와 만난다.<br>직선 $y=x+k$가 선분 $OA$와 만나는 점 $P(-k, 0)$은 $0\\le -k\\le 6$을 만족해야 한다.\n직선 $AB$의 방정식은 $y-0=\\dfrac{4-0}{2-6}(x-6)$, 즉 $x+y=6$이다.\n두 직선 $y=x+k$와 $x+y=6$의 교점 $Q$의 $y$좌표는 $2y=6+k$에서 $y=\\dfrac{6+k}{2}$이다.\n삼각형 $PAQ$의 밑변 $\\overline{AP}=6-(-k)=6+k$, 높이 $\\dfrac{6+k}{2}$이므로 넓이가 $6$에서\n$\\dfrac{1}{2}(6+k)\\cdot\\dfrac{6+k}{2}=6 \\implies (6+k)^2=24$\n$6+k>0$이므로 $k=2\\sqrt{6}-6$ ($0<-k=6-2\\sqrt{6}<6$ 만족)이다.\n직선 $y=x+k$가 점 $(6, a)$를 지나므로 $a=6+k$이고, 따라서 $a^2=(6+k)^2=24$이다.",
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
    "difficultyReason": "기울기 $1$인 직선이 삼각형의 두 변과 만나 만드는 작은 삼각형 넓이 식으로 $k$를 구하는 3단계 문항이다.",
    "primaryMethod": "직선 $y=x+k$와 $x$축, 선분 $AB$의 교점으로 만든 삼각형 $PAQ$의 넓이가 $6$이 되는 $(6+k)^2=24$를 세운다.",
    "decisiveStep": "$(6+k)^2=24$에서 $a=6+k$이므로 $a^2=24$를 바로 얻는다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_AREA_BISECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-065",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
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
    "category": "내분점과 외분점을 이용한 넓이 비",
    "tags": [
      "평면좌표",
      "외분점",
      "넓이비"
    ],
    "content": "삼각형 $ABC$에서 선분 $BC$를 $1:2$로 내분하는 점을 $D$, 선분 $BC$를 $2:3$으로 외분하는 점을 $E$, 선분 $AB$를 $4:3$으로 외분하는 점을 $F$라 하자. 삼각형 $FEC$의 넓이가 삼각형 $ABC$의 넓이의 $k$배일 때, 상수 $k$의 값은? [4.5점]",
    "choices": [
      "$6$",
      "$9$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": "②",
    "solution": "선분 $BC$를 $2:3$으로 외분하는 점 $E$에 대하여 $\\overline{EB}:\\overline{EC}=2:3$이므로 $\\overline{EB}=2\\overline{BC}$, 즉 $\\overline{EC}=3\\overline{BC}$이다.\n또 선분 $AB$를 $4:3$으로 외분하는 점 $F$에 대하여 $\\overline{FA}:\\overline{FB}=4:3$이므로 $\\overline{FB}=3\\overline{AB}$이다.\n따라서 점 $F$에서 직선 $BC$까지의 거리는 점 $A$에서 직선 $BC$까지의 거리의 $3$배이다.\n그러므로 삼각형 $FEC$의 넓이는 밑변의 길이가 $\\triangle ABC$의 $3$배이고 높이가 $3$배이므로\n$\\triangle FEC=3\\times 3\\times \\triangle ABC=9\\,\\triangle ABC$\n따라서 $k=9$이다.",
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
    "difficultyReason": "두 외분점 $E, F$의 위치 관계로부터 밑변 비와 높이 비를 각각 추론해 넓이 배수 $k$를 구하는 4단계 심화 문항이다.",
    "primaryMethod": "외분비 $\\overline{EB}:\\overline{EC}=2:3$과 $\\overline{FA}:\\overline{FB}=4:3$에서 밑변 비 $3$배, 높이 비 $3$배를 구한다.",
    "decisiveStep": "두 삼각형의 밑변 비 $\\overline{EC}=3\\overline{BC}$와 높이 비 $3$배를 곱해 $k=9$를 얻는다.",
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 대입과 나머지정리",
    "tags": [
      "나머지정리",
      "복소수",
      "인수정리"
    ],
    "content": "$3$ 이상의 자연수 $n$에 대하여 다항식 $P_n(x)=(1+x)(1+x^3)(1+x^5)\\cdots(1+x^{2n-1})-256$이 $x^2+1$로 나누어떨어지도록 하는 자연수 $n$의 값은? [4.5점]",
    "choices": [
      "$8$",
      "$9$",
      "$15$",
      "$16$",
      "$32$"
    ],
    "answer": "④",
    "solution": "다항식 $P_n(x)$가 $x^2+1$로 나누어떨어지므로 $x=i$를 대입하면 $P_n(i)=0$이어야 한다.\n$i^{4k+1}=i$, $i^{4k+3}=-i$이므로 $(1+i)(1-i)=1-i^2=2$가 번갈아 곱해진다.\n(i) $n=2m$ (짝수)일 때: $(1+i)(1-i)$가 $m$쌍 곱해지므로 $P_{2m}(i)=2^m-256=0 \\implies 2^m=2^8 \\implies m=8$, 즉 $n=16$이다.\n(ii) $n=2m+1$ (홀수)일 때: $2^m(1+i)-256=0$은 허수부가 $2^m\\ne 0$이므로 성립할 수 없다.\n따라서 구하는 자연수 $n$의 값은 $16$이다.",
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
    "difficultyReason": "$x=i$를 대입해 홀수 지수 $i$의 주기적 켤레 쌍 $(1+i)(1-i)=2$를 파악하고 짝수·홀수 $n$을 분류하는 4단계 심화 문항이다.",
    "primaryMethod": "$P_n(i)=0$을 세우고 $(1+i)(1-i)=2$의 거듭제곱이 $256=2^8$이 되는 짝수 $n$을 구한다.",
    "decisiveStep": "$n$이 홀수일 때는 허수부가 남아 불가능함을 보이고 $n=2\\times 8=16$을 확정한다.",
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_DIVISIBLE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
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
    "category": "이차부등식의 정수 해 개수 조건",
    "tags": [
      "이차부등식",
      "정수해"
    ],
    "content": "$x$에 대한 이차부등식 $x^2-a^2x+3a^3-9a^2\\le 0$의 해가 $\\alpha\\le x\\le \\beta$이다. 두 실수 $\\alpha$, $\\beta$가 다음 조건을 만족시킬 때, 모든 실수 $a$의 값의 합은? [4.5점]<br><br>(가) $\\beta-\\alpha$는 자연수이다.<br>(나) $\\alpha\\le x\\le \\beta$를 만족시키는 정수 $x$는 $4$개이다.",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "좌변을 인수분해하면 $(x-3a)\\{x-(a^2-3a)\\}\\le 0$이므로 $\\beta-\\alpha=|a^2-6a|$이다.\n$\\beta-\\alpha$가 자연수이고 $\\alpha\\le x\\le \\beta$ 안의 정수가 $4$개이려면 다음 두 경우뿐이다.\n(i) $\\alpha$가 정수일 때: $\\beta-\\alpha=3$이어야 한다. $\\alpha$가 정수이려면 $3a$가 정수여야 하는데, $|a^2-6a|=3$에서 $a=3\\pm 2\\sqrt{3}$ 또는 $a=3\\pm\\sqrt{6}$은 모두 $3a$가 정수가 아니므로 조건을 만족하는 $a$가 없다.\n(ii) $\\alpha$가 정수가 아닐 때: $\\beta-\\alpha=4$여야 한다. $|a^2-6a|=4$에서\n$a^2-6a=4$이면 $a=3\\pm\\sqrt{13}$, $a^2-6a=-4$이면 $a=3\\pm\\sqrt{5}$이다.\n이 $4$개의 실수 $a$는 모두 $3a$가 정수가 아니므로 $\\alpha$도 정수가 아니다.\n따라서 모든 실수 $a$의 값의 합은 $(3+\\sqrt{13})+(3-\\sqrt{13})+(3+\\sqrt{5})+(3-\\sqrt{5})=12$이다.",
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
    "difficultyReason": "자연수 길이 구간 $[\u0007lpha,\beta]$가 정수 $4$개를 포함하는 경우를 $\\alpha$의 정수 여부로 분류해 판정하는 5단계 심화 문항이다.",
    "primaryMethod": "구간 길이 $|a^2-6a|$가 $\\alpha\\in\\mathbb{Z}$일 때 $3$, $\\alpha\\notin\\mathbb{Z}$일 때 $4$임을 분류해 $a$를 구한다.",
    "decisiveStep": "$|a^2-6a|=3$은 $3a\\in\\mathbb{Z}$와 모순됨을 보이고 $|a^2-6a|=4$의 네 실근 합 $12$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "삼차방정식의 중근 조건",
    "tags": [
      "삼차방정식",
      "인수분해",
      "중근"
    ],
    "content": "[서술형 1] 삼차방정식 $x^3+(a-3)x^2-(a-2)=0$이 중근과 다른 한 실근을 갖도록 하는 모든 실수 $a$의 값의 합을 구하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{19}{2}$",
    "solution": "인수정리에 의해 $x=1$을 대입하면 $1+(a-3)-(a-2)=0$이므로 좌변을 인수분해하면\n$(x-1)\\{x^2+(a-2)x+(a-2)\\}=0$\n주어진 삼차방정식이 중근과 다른 한 실근을 가지려면 다음 두 경우가 있다.\n(i) 이차방정식 $x^2+(a-2)x+(a-2)=0$이 $x=1$을 근으로 갖고 나머지 한 근이 $1$이 아닌 경우:\n$1+(a-2)+(a-2)=0 \\implies 2a=3 \\implies a=\\dfrac{3}{2}$\n이때 $x^2-\\dfrac{1}{2}x-\\dfrac{1}{2}=(x-1)\\left(x+\\dfrac{1}{2}\\right)=0$이므로 세 근은 $1, 1, -\\dfrac{1}{2}$로 조건을 만족한다.\n(ii) 이차방정식 $x^2+(a-2)x+(a-2)=0$이 $1$이 아닌 중근을 갖는 경우:\n판별식 $D=(a-2)^2-4(a-2)=(a-2)(a-6)=0$에서 $a=2$ 또는 $a=6$이다.\n$a=2$일 때 $x^2=0$에서 근은 $0, 0, 1$, $a=6$일 때 $(x+2)^2=0$에서 근은 $-2, -2, 1$이므로 모두 조건을 만족한다.\n따라서 구하는 모든 실수 $a$의 값의 합은 $\\dfrac{3}{2}+2+6=\\dfrac{19}{2}$이다.",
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
    "difficultyReason": "삼차방정식을 $(x-1)$과 이차식으로 인수분해한 뒤 $x=1$ 중복근과 이차식의 중근 두 경우를 빠짐없이 나누는 4단계 심화 서술형 문항이다.",
    "primaryMethod": "$(x-1)\\{x^2+(a-2)x+(a-2)\\}=0$에서 이차식이 $x=1$을 근으로 갖는 경우와 $1$이 아닌 중근을 갖는 경우로 나눈다.",
    "decisiveStep": "두 경우에서 $a=\\dfrac{3}{2}, 2, 6$을 모두 구해 삼중근 여부를 확인한 뒤 합 $\\dfrac{19}{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "삼각형의 수심과 넓이",
    "tags": [
      "직선의방정식",
      "수직조건",
      "삼각형의넓이"
    ],
    "content": "[서술형 2] 세 점 $O(0, 0)$, $A(4, 4)$, $B(-5, 10)$을 꼭짓점으로 하는 삼각형 $OAB$가 있다. 두 점 $O$, $A$에서 각각 직선 $AB$, 직선 $OB$에 내린 수선의 교점을 $P$라 할 때, 다음 물음에 답하시오. [10점]<br>1) 교점 $P$의 좌표를 구하시오. [6점]<br>2) 삼각형 $OAP$의 넓이를 구하시오. [4점]",
    "choices": [],
    "answer": "1) $P(2, 3)$  2) $2$",
    "solution": "1) 직선 $AB$의 기울기는 $\\dfrac{10-4}{-5-4}=-\\dfrac{2}{3}$이므로 점 $O(0, 0)$을 지나고 직선 $AB$에 수직인 직선의 방정식은 $y=\\dfrac{3}{2}x$이다.\n직선 $OB$의 기울기는 $\\dfrac{10-0}{-5-0}=-2$이므로 점 $A(4, 4)$를 지나고 직선 $OB$에 수직인 직선의 방정식은 $y-4=\\dfrac{1}{2}(x-4)$, 즉 $y=\\dfrac{1}{2}x+2$이다.\n두 직선을 연립하면 $\\dfrac{3}{2}x=\\dfrac{1}{2}x+2 \\implies x=2$, $y=3$이므로 교점 $P$의 좌표는 $(2, 3)$이다.\n2) 세 점 $O(0, 0)$, $A(4, 4)$, $P(2, 3)$을 꼭짓점으로 하는 삼각형 $OAP$의 넓이는\n$\\dfrac{1}{2}|4\\cdot 3-4\\cdot 2|=\\dfrac{1}{2}|12-8|=2$이다.",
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
    "difficultyReason": "두 변에 수직인 수선의 방정식을 세워 교점(수심) $P$를 구하고 삼각형 $OAP$의 넓이를 계산하는 3단계 서술형 문항이다.",
    "primaryMethod": "수직 조건으로 두 수선의 방정식 $y=\\dfrac{3}{2}x$와 $y=\\dfrac{1}{2}x+2$를 구해 교점 $P(2,3)$을 찾는다.",
    "decisiveStep": "세 점 $O(0,0), A(4,4), P(2,3)$의 좌표로 삼각형 $OAP$의 넓이 $2$를 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_PERPENDICULAR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-062",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  }
];
