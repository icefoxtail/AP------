window.examTitle = "26_복성고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2026 복성고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_복성고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/26_복성고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    3,
    5,
    2,
    1,
    3,
    1,
    1,
    3,
    1,
    4,
    5,
    4,
    2,
    4,
    2,
    4,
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
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선",
    "tags": [
      "이차함수의 그래프와 직선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-4x+7$의 그래프와 만나는 직선만 &lt;보기&gt;에서 있는 대로 고른 것은? [3.2점]<br>&lt;보기&gt;<br>(가) $y=-2x+5$ &nbsp;&nbsp; (나) $y=2x-2$ &nbsp;&nbsp; (다) $y=4x-7$",
    "choices": [
      "(가)",
      "(나), (다)",
      "(가), (다)",
      "(나)",
      "(가), (나), (다)"
    ],
    "answer": "②",
    "solution": "이차함수 $y=x^2-4x+7$의 그래프와 직선 $y=mx+n$이 만나려면 이차방정식 $x^2-4x+7=mx+n$이 실근을 가져야 한다.\n(가) $x^2-4x+7=-2x+5 \\implies x^2-2x+2=0$에서 $\\dfrac{D}{4}=(-1)^2-2=-1<0$이므로 만나지 않는다.\n(나) $x^2-4x+7=2x-2 \\implies x^2-6x+9=0$에서 $(x-3)^2=0$이므로 한 점에서 만난다(접한다).\n(다) $x^2-4x+7=4x-7 \\implies x^2-8x+14=0$에서 $\\dfrac{D}{4}=(-4)^2-14=2>0$이므로 서로 다른 두 점에서 만난다.\n따라서 그래프와 만나는 직선은 (나), (다)이다.",
    "questionPlan": {
      "reason": "이차함수와 세 일차함수의 교점 유무를 판별식으로 판정하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 직선과의 연립방정식 판별식 부호를 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 세 개와 이차함수 $y=x^2-4x+7$의 교점 존재 여부를 판별식으로 판정하게 했다.",
    "primaryMethod": "이차식과 직선 식을 연립해 판별식 $D \\ge 0$ 여부를 확인한다.",
    "decisiveStep": "(나)에서 $D=0$, (다)에서 $D>0$임을 확인해 (나), (다)를 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "다항식의 덧셈과 뺄셈",
      "다항식 X 구하기"
    ],
    "content": "두 다항식 $A=x^2+3x-2$, $B=2x^2-x+4$에 대하여 $2(X-A)=4B$를 만족시키는 다항식 $X$는? [3.3점]",
    "choices": [
      "$5x^2-x+6$",
      "$5x^2+x-6$",
      "$5x^2+x+6$",
      "$3x^2+x+6$",
      "$5x^2+5x+6$"
    ],
    "answer": "③",
    "solution": "주어진 등식 $2(X-A)=4B$의 양변을 $2$로 나누면\n$$X-A=2B \\implies X=A+2B$$\n여기에 $A=x^2+3x-2$, $B=2x^2-x+4$를 대입하면\n$$X=(x^2+3x-2)+2(2x^2-x+4)$$\n$$=(1+4)x^2+(3-2)x+(-2+8)=5x^2+x+6$$",
    "questionPlan": {
      "reason": "등식 2(X-A)=4B를 정리해 다항식 X를 구하는 순수 연산 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양변을 2로 나눈 뒤 $X=A+2B$에 대입해 동류항을 정리하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2(X-A)=4B$를 $X=A+2B$로 정리한 뒤 동류항 계산으로 $5x^2+x+6$을 구하게 했다.",
    "primaryMethod": "$2(X-A)=4B$를 $X=A+2B$로 변형한다.",
    "decisiveStep": "$A+2B$의 동류항을 정리해 $5x^2+x+6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-135",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의 전개",
      "미정계수"
    ],
    "content": "다항식 $(x+a)(3x-2)+(x^2+1)(x-b)$의 전개식에서 $x^2$의 계수가 $5$, 상수항이 $-10$일 때, $2a+b$의 값은? (단, $a, b$는 상수) [3.3점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "주어진 식에서 $x^2$의 계수는 $3-b$이므로\n$$3-b=5 \\implies b=-2$$\n상수항은 $-2a-b$이므로\n$$-2a-(-2)=-10 \\implies -2a=-12 \\implies a=6$$\n따라서 $2a+b=2\\cdot 6+(-2)=10$이다.",
    "questionPlan": {
      "reason": "두 다항식 곱의 합에서 x^2 계수와 상수항으로 미정계수 a, b를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x^2$ 계수 $3-b=5$와 상수항 $-2a-b=-10$을 연립하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$의 계수와 상수항 조건으로 $b=-2, a=6$을 구해 $2a+b=10$을 계산하게 했다.",
    "primaryMethod": "선택 전개로 $x^2$의 계수 $3-b$와 상수항 $-2a-b$를 구한다.",
    "decisiveStep": "$b=-2, a=6$을 구해 $2a+b=10$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-134",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 연산",
    "tags": [
      "복소수의 거듭제곱",
      "분모의 실수화"
    ],
    "content": "$(1-i)^4+\\left(\\dfrac{2}{1+i}\\right)^3+\\left(\\dfrac{1+i}{1-i}\\right)^7=a+bi$일 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$이고 $a, b$는 실수) [3.5점]",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "②",
    "solution": "각 항을 간단히 하면 다음과 같다.\n$(1-i)^2=-2i$이므로 $(1-i)^4=(-2i)^2=-4$\n$\\dfrac{2}{1+i}=\\dfrac{2(1-i)}{(1+i)(1-i)}=1-i$이므로 $\\left(\\dfrac{2}{1+i}\\right)^3=(1-i)^2(1-i)=-2i(1-i)=-2-2i$\n$\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$이므로 $\\left(\\dfrac{1+i}{1-i}\\right)^7=i^7=-i$\n따라서 좌변은\n$$-4+(-2-2i)-i=-6-3i$$\n$a, b$가 실수이므로 $a=-6, b=-3$이고 $a+b=-9$이다.",
    "questionPlan": {
      "reason": "복소수 거듭제곱과 분모 실수화 세 항을 합산해 a+b를 구하는 순수 연산 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 복소수 거듭제곱을 각각 간단히 한 뒤 실수부·허수부를 비교하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 복소수 항의 지수를 바꾸고 목표를 $a^2+b^2$ 대신 $a+b=-9$로 전환했다.",
    "primaryMethod": "$(1-i)^2=-2i$, $\\frac{2}{1+i}=1-i$, $\\frac{1+i}{1-i}=i$로 각각 정리한다.",
    "decisiveStep": "합 $-6-3i$에서 $a=-6, b=-3$을 얻어 $a+b=-9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-156",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형",
    "tags": [
      "직육면체",
      "곱셈 공식"
    ],
    "content": "겉넓이가 $88$이고, 대각선의 길이가 $9$인 직육면체의 모든 모서리의 길이의 합은? [3.5점]",
    "choices": [
      "$52$",
      "$54$",
      "$56$",
      "$58$",
      "$60$"
    ],
    "answer": "①",
    "solution": "직육면체의 가로, 세로, 높이를 각각 $a, b, c$라 하면\n겉넓이가 $88$이므로 $2(ab+bc+ca)=88$\n대각선의 길이가 $9$이므로 $\\sqrt{a^2+b^2+c^2}=9 \\implies a^2+b^2+c^2=81$\n곱셈 공식에 의하여\n$$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)=81+88=169$$\n$a+b+c>0$이므로 $a+b+c=13$이다.\n따라서 모든 모서리의 길이의 합은 $4(a+b+c)=4\\cdot 13=52$이다.",
    "questionPlan": {
      "reason": "직육면체의 겉넓이와 대각선 길이로부터 모든 모서리 길이의 합을 역산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$로 $a+b+c=13$을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존의 모서리 합으로 겉넓이를 구하던 방향을 역전시켜 겉넓이와 대각선으로 모서리 합 $52$를 구하게 했다.",
    "primaryMethod": "$2(ab+bc+ca)=88$과 $a^2+b^2+c^2=81$을 세운다.",
    "decisiveStep": "$(a+b+c)^2=169$에서 $a+b+c=13$을 구해 $4(a+b+c)=52$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식",
    "tags": [
      "항등식",
      "수치대입법"
    ],
    "content": "등식 $a(x+1)(x-4)+b(x-4)=cx(x+1)+15x-20$이 $x$에 대한 항등식이 되도록 하는 실수 $a, b, c$에 대하여 $a^2+b^2+c^2$의 값은? [3.5점]",
    "choices": [
      "$53$",
      "$55$",
      "$57$",
      "$59$",
      "$61$"
    ],
    "answer": "③",
    "solution": "주어진 등식은 $x$에 대한 항등식이므로\n$x=-1$을 대입하면 $-5b=-15-20=-35 \\implies b=7$\n$x=4$를 대입하면 $0=20c+60-20 \\implies 20c=-40 \\implies c=-2$\n양변의 $x^2$의 계수를 비교하면 $a=c=-2$이다.\n따라서 $a^2+b^2+c^2=(-2)^2+7^2+(-2)^2=4+49+4=57$이다.",
    "questionPlan": {
      "reason": "수치대입법과 계수비교법을 병행해 항등식의 미정계수 제곱합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=-1, 4$ 대입으로 $b, c$를 구하고 $x^2$ 계수 비교로 $a$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수치대입으로 $b=7, c=-2$를 구하고 계수비교로 $a=-2$를 얻어 $a^2+b^2+c^2=57$을 계산하게 했다.",
    "primaryMethod": "$x=-1, x=4$를 대입해 $b=7, c=-2$를 구한다.",
    "decisiveStep": "$x^2$의 계수 비교로 $a=-2$를 구하고 $a^2+b^2+c^2=57$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선",
    "tags": [
      "이차함수와 직선의 위치 관계",
      "정수 k의 합"
    ],
    "content": "직선 $y=3x+k$가 이차함수 $y=x^2-x+6$의 그래프와 만나고, 이차함수 $y=-x^2+5x+5$의 그래프와도 만나도록 하는 모든 정수 $k$의 값의 합은? [3.8점]",
    "choices": [
      "$20$",
      "$21$",
      "$22$",
      "$23$",
      "$24$"
    ],
    "answer": "①",
    "solution": "직선 $y=3x+k$가 이차함수 $y=x^2-x+6$의 그래프와 만나려면 이차방정식 $x^2-x+6=3x+k$, 즉 $x^2-4x+6-k=0$의 판별식 $D_1 \\ge 0$이어야 한다.\n$$\\dfrac{D_1}{4}=(-2)^2-(6-k)=k-2 \\ge 0 \\implies k \\ge 2$$\n또 직선 $y=3x+k$가 이차함수 $y=-x^2+5x+5$의 그래프와 만나려면 이차방정식 $-x^2+5x+5=3x+k$, 즉 $x^2-2x+k-5=0$의 판별식 $D_2 \\ge 0$이어야 한다.\n$$\\dfrac{D_2}{4}=(-1)^2-(k-5)=6-k \\ge 0 \\implies k \\le 6$$\n따라서 $2 \\le k \\le 6$을 만족시키는 정수 $k$는 $2, 3, 4, 5, 6$이므로 모든 정수 $k$의 값의 합은\n$$2+3+4+5+6=20$$",
    "questionPlan": {
      "reason": "두 이차함수의 그래프와 동시에 만나는 직선 절편 k의 정수 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 연립방정식의 판별식 조건 $k\\ge 2$와 $k\\le 6$을 결합하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선과 동시에 만나는 조건 $2\\le k\\le 6$에서 정수 $k$의 합 $20$을 구하도록 전환했다.",
    "primaryMethod": "두 연립이차방정식의 판별식 $D_1\\ge 0, D_2\\ge 0$을 각각 세운다.",
    "decisiveStep": "$2\\le k\\le 6$인 정수 $2, 3, 4, 5, 6$의 합 $20$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나머지정리의 활용",
    "tags": [
      "나머지정리",
      "거듭제곱의 나머지"
    ],
    "content": "오늘이 금요일일 때, 오늘로부터 $15^{12}+9^7$일 후는 무슨 요일인가? [4.0점]",
    "choices": [
      "월요일",
      "화요일",
      "수요일",
      "목요일",
      "금요일"
    ],
    "answer": "①",
    "solution": "$15=7\\cdot 2+1$이고 $9=7+2$이므로, $15^{12}+9^7$을 $7$로 나눈 나머지는 $1^{12}+2^7$을 $7$로 나눈 나머지와 같다.\n$2^3=8=7+1$이므로\n$$2^7=(2^3)^2\\cdot 2=(7+1)^2\\cdot 2$$\n다항식 $(x+1)^{12}$과 $(x+1)^2\\cdot 2$에서 $x=7$을 대입한 관점으로 보면, $7$로 나눈 나머지는 각각 $1$과 $1^2\\cdot 2=2$이다.\n따라서 $15^{12}+9^7$을 $7$로 나눈 나머지는 $1+2=3$이므로, 금요일로부터 $3$일 후인 월요일이다.",
    "questionPlan": {
      "reason": "두 거듭제곱의 합을 7로 나눈 나머지를 나머지정리로 구해 요일을 판정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$15=2\\cdot 7+1$과 $2^3=7+1$을 이용해 $7$로 나눈 나머지 $3$을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 거듭제곱 대신 두 거듭제곱 $15^{12}+9^7$의 합을 $7$로 나눈 나머지로 요일을 구하게 했다.",
    "primaryMethod": "$15\\equiv 1$, $9^7\\equiv 2^7=(8)^2\\cdot 2$에서 $7$로 나눈 나머지를 각각 구한다.",
    "decisiveStep": "나머지의 합 $1+2=3$으로 금요일에서 $3$일 후인 월요일을 찾는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "두 이차함수의 교점",
      "제한 범위 최대·최소"
    ],
    "content": "두 이차함수 $f(x)=x^2-3x+2$, $g(x)=-x^2+5x+12$의 그래프의 두 교점의 $x$좌표를 $\\alpha, \\beta$ ($\\alpha<\\beta$)라 하자. $\\alpha \\le x \\le \\beta+1$에서 함수 $h(x)=g(x)-f(x)$의 최댓값과 최솟값의 합은? [4.0점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "두 그래프의 교점의 $x$좌표는 $f(x)=g(x)$의 실근이므로\n$$x^2-3x+2=-x^2+5x+12 \\implies 2x^2-8x-10=0 \\implies x^2-4x-5=0$$\n$$(x+1)(x-5)=0 \\implies \\alpha=-1, \\quad \\beta=5$$\n따라서 주어진 구간은 $-1 \\le x \\le 6$이다.\n한편 $h(x)=g(x)-f(x)=-2x^2+8x+10=-2(x-2)^2+18$이므로\n$-1 \\le x \\le 6$에서 최댓값은 $h(2)=18$, 최솟값은 꼭짓점에서 가장 먼 $x=6$일 때 $h(6)=-2(6-2)^2+18=-14$이다.\n그러므로 최댓값과 최솟값의 합은 $18+(-14)=4$이다.",
    "questionPlan": {
      "reason": "두 이차함수의 교점으로 구간을 정하고 차함수의 최대·최소 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점 $\\alpha=-1, \\beta=5$로 구간 $[-1, 6]$을 정해 $h(x)$의 최대·최소를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간을 $\\alpha\\le x\\le\\beta+1$로 확장해 최댓값과 최솟값의 합 $4$를 구하게 했다.",
    "primaryMethod": "$f(x)=g(x)$를 풀어 교점의 $x$좌표 $\\alpha=-1, \\beta=5$를 구한다.",
    "decisiveStep": "구간 $[-1, 6]$에서 $h(x)=-2(x-2)^2+18$의 최댓값 $18$과 최솟값 $-14$를 더한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "몫의 나머지"
    ],
    "content": "다항식 $f(x)$를 $x-3$으로 나누었을 때의 몫은 $Q(x)$, 나머지는 $-2$이다. $Q(x)$를 $x^2-1$로 나누었을 때의 나머지가 $2x+5$이고, $f(x)$를 $x^2-2x-3$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값은? [4.1점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "①",
    "solution": "조건에 의하여\n$$f(x)=(x-3)Q(x)-2$$\n$Q(x)$를 $x^2-1=(x-1)(x+1)$로 나누었을 때의 몫을 $Q_1(x)$라 하면\n$$Q(x)=(x-1)(x+1)Q_1(x)+2x+5$$\n따라서 $Q(-1)=2(-1)+5=3$이므로\n$$f(-1)=(-1-3)Q(-1)-2=-4\\cdot 3-2=-14, \\quad f(3)=-2$$\n$f(x)$를 $x^2-2x-3=(x-3)(x+1)$로 나누었을 때의 나머지를 $R(x)=ax+b$라 하면\n$3a+b=-2$, $-a+b=-14$이므로 두 식을 빼면 $4a=12 \\implies a=3$, $b=-11$이다.\n그러므로 $R(x)=3x-11$이고, $R(2)=3\\cdot 2-11=-5$이다.",
    "questionPlan": {
      "reason": "몫 Q(x)의 나머지 조건을 이용해 이차식으로 나눈 나머지를 구하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(-1)=-14, f(3)=-2$를 연립해 $R(x)=3x-11$을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫 $Q(x)$의 나눗셈 조건에서 $f(-1)=-14$를 추출해 $R(2)=-5$를 구하게 했다.",
    "primaryMethod": "$f(x)=(x-3)Q(x)-2$에 $x=-1$과 $x=3$을 대입해 $f(-1)=-14, f(3)=-2$를 얻는다.",
    "decisiveStep": "$R(x)=ax+b$에 대입해 $R(x)=3x-11$을 구하고 $R(2)=-5$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식의 판별식",
    "tags": [
      "판별식",
      "항상 실근 조건"
    ],
    "content": "이차방정식 $x^2-2(2k+a)x+4k^2-12k+b=0$이 모든 실수 $k$에 대하여 실근을 갖도록 하는 두 정수 $a, b$에 대하여 $a-b$의 최솟값은? [4.1점]",
    "choices": [
      "$-15$",
      "$-14$",
      "$-13$",
      "$-12$",
      "$-11$"
    ],
    "answer": "④",
    "solution": "주어진 이차방정식이 실근을 가지므로 판별식 $D \\ge 0$이어야 한다.\n$$\\dfrac{D}{4}=(2k+a)^2-(4k^2-12k+b)=(4a+12)k+(a^2-b) \\ge 0$$\n이 부등식이 모든 실수 $k$에 대하여 항상 성립해야 하므로 $k$의 계수는 $0$이고 상수항은 $0$ 이상이어야 한다.\n$$4a+12=0 \\implies a=-3$$\n$$a^2-b \\ge 0 \\implies 9-b \\ge 0 \\implies b \\le 9$$\n정수 $b$의 최댓값이 $9$이므로 $a-b=-3-b \\ge -3-9=-12$이다.\n따라서 $a-b$의 최솟값은 $-12$이다.",
    "questionPlan": {
      "reason": "모든 실수 k에 대해 이차방정식이 실근을 가질 조건으로 a-b의 최솟값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $(4a+12)k+(a^2-b)\\ge 0$의 항등 성립 조건으로 $a, b$ 범위를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 $a+b$의 최댓값 대신 $a-b$의 최솟값 $-12$를 구하도록 목표를 전환했다.",
    "primaryMethod": "판별식 $D/4=(4a+12)k+(a^2-b)\\ge 0$을 $k$에 대해 정리한다.",
    "decisiveStep": "$4a+12=0$에서 $a=-3$, $b\\le 9$를 얻어 $a-b$의 최솟값 $-12$를 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱",
    "tags": [
      "복소수의 주기성",
      "최소공배수"
    ],
    "content": "$120$ 이하의 자연수 $n$에 대하여 $\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^{2n}+\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)^n=2$를 만족시키는 모든 자연수 $n$의 개수는? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$z_1=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{-2i}{2}=-i$이고, $z_2=\\dfrac{-1+\\sqrt{3}i}{2}$라 하면\n$z_2^2=\\dfrac{-2-2\\sqrt{3}i}{4}=\\dfrac{-1-\\sqrt{3}i}{2}$, $z_2^3=1$이다.\n주어진 방정식은 $(-i)^n+z_2^n=2$이고, $n$이 자연수일 때 $(-i)^n \\in \\{-i, -1, i, 1\\}$, $z_2^n \\in \\{z_2, z_2^2, 1\\}$이다.\n두 수의 합이 $2$가 되려면 $(-i)^n=1$이고 동시에 $z_2^n=1$이어야 한다.\n$(-i)^n=1$은 $n$이 $4$의 배수일 때 성립하고, $z_2^n=1$은 $n$이 $3$의 배수일 때 성립하므로 $n$은 $12$의 배수여야 한다.\n$120$ 이하의 자연수 중 $12$의 배수는 $10$개다.",
    "questionPlan": {
      "reason": "두 단위복소수 거듭제곱의 합이 2가 되는 자연수 n의 개수를 주기성으로 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$-i$의 주기 $4$와 $\\omega$의 주기 $3$의 최소공배수 $12$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수단위 $-i$와 세제곱근 $\\omega$의 합이 $2$가 되는 $12$의 배수 개수를 구하게 했다.",
    "primaryMethod": "$(-i)^n=1$과 $\\left(\\frac{-1+\\sqrt{3}i}{2}\\right)^n=1$이 동시에 성립해야 함을 확인한다.",
    "decisiveStep": "$4$와 $3$의 최소공배수 $12$의 배수가 $120$ 이하에 $10$개 있음을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 대칭축",
      "근과 대칭"
    ],
    "content": "최고차항의 계수가 $1$인 이차함수 $f(x)$의 그래프와 $x$축의 두 교점의 $x$좌표를 각각 $\\alpha, \\beta$ ($0<\\alpha<\\beta$)라 하자. $f\\left(\\dfrac{\\alpha+\\beta}{2}\\right)=-4$이고 $f(0)=5$일 때, $f(7)$의 값은? [4.2점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "이차함수 $f(x)$의 그래프의 축의 방정식은 $x=\\dfrac{\\alpha+\\beta}{2}$이므로 $m=\\dfrac{\\alpha+\\beta}{2}$라 하면 꼭짓점의 좌표는 $(m, -4)$이다.\n최고차항의 계수가 $1$이므로 $f(x)=(x-m)^2-4$이다.\n이때 $\\alpha=m-2, \\beta=m+2$이고 $0<\\alpha<\\beta$이므로 $m-2>0$, 즉 $m>2$이다.\n$f(0)=5$이므로 $(0-m)^2-4=5 \\implies m^2=9$이고 $m>2$에서 $m=3$이다.\n따라서 $f(x)=(x-3)^2-4$이므로 $f(7)=(7-3)^2-4=12$이다.",
    "questionPlan": {
      "reason": "이차함수의 꼭짓점 y좌표와 y절편 조건으로 대칭축을 구한 뒤 함숫값을 계산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(x)=(x-m)^2-4$에 $f(0)=5$와 $m>2$를 적용해 $m=3$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0<\\alpha<\\beta$ 조건으로 $m>2$를 이끌어내 $f(0)=5$에서 $m=3$을 유일하게 결정하게 했다.",
    "primaryMethod": "대칭축 $m=\\frac{\\alpha+\\beta}{2}$에 대해 $f(x)=(x-m)^2-4$와 $m>2$를 세운다.",
    "decisiveStep": "$f(0)=m^2-4=5$에서 $m=3$을 구해 $f(7)=12$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "음수의 제곱근과 경우의 수",
    "tags": [
      "음수의 제곱근",
      "절댓값 조건",
      "경우의 수"
    ],
    "content": "그림과 같이 $-3$부터 $3$까지의 정수가 각각 하나씩 적혀 있는 $7$장의 카드가 있다.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 72\" width=\"420\" height=\"72\" style=\"display:block;margin:8px 0;max-width:100%;height:auto;\"><rect x=\"10\" y=\"10\" width=\"46\" height=\"52\" rx=\"6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"33\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-family=\"serif\">-3</text><rect x=\"68\" y=\"10\" width=\"46\" height=\"52\" rx=\"6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"91\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-family=\"serif\">-2</text><rect x=\"126\" y=\"10\" width=\"46\" height=\"52\" rx=\"6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"149\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-family=\"serif\">-1</text><rect x=\"184\" y=\"10\" width=\"46\" height=\"52\" rx=\"6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"207\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-family=\"serif\">0</text><rect x=\"242\" y=\"10\" width=\"46\" height=\"52\" rx=\"6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"265\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-family=\"serif\">1</text><rect x=\"300\" y=\"10\" width=\"46\" height=\"52\" rx=\"6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"323\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-family=\"serif\">2</text><rect x=\"358\" y=\"10\" width=\"46\" height=\"52\" rx=\"6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"381\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-family=\"serif\">3</text></svg>이 중 서로 다른 $3$장의 카드를 한 장씩 뽑아 카드에 적힌 숫자를 차례로 $a, b, c$라 할 때, 다음 &lt;조건&gt;을 만족시키는 순서쌍 $(a, b, c)$의 개수는? [4.2점]<br>&lt;조건&gt;<br>(가) $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$<br>(나) $|b-c|=c-b$",
    "choices": [
      "$24$",
      "$27$",
      "$30$",
      "$33$",
      "$36$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$이고 $a, b$는 서로 다른 정수이므로 $a<0$이고 $b<0$이어야 한다.\n따라서 $a, b \\in \\{-3, -2, -1\\}$ ($a \\neq b$)이다.\n조건 (나)에서 $|b-c|=c-b$이고 $b \\neq c$이므로 $b<c$이다.\n$b$의 값에 따라 경우를 나누면 다음과 같다.\n(i) $b=-3$일 때: $a \\in \\{-2, -1\\}$ ($2$가지), $c \\in \\{-2, -1, 0, 1, 2, 3\\} \\setminus \\{a\\}$ ($5$가지)이므로 $2\\cdot 5=10$가지\n(ii) $b=-2$일 때: $a=-3$이면 $c \\in \\{-1, 0, 1, 2, 3\\}$ ($5$가지), $a=-1$이면 $c \\in \\{0, 1, 2, 3\\}$ ($4$가지)이므로 $5+4=9$가지\n(iii) $b=-1$일 때: $a \\in \\{-3, -2\\}$ ($2$가지), $c \\in \\{0, 1, 2, 3\\}$ ($4$가지)이므로 $2\\cdot 4=8$가지\n따라서 구하는 순서쌍 $(a, b, c)$의 개수는 $10+9+8=27$이다.",
    "questionPlan": {
      "diagramType": "CARD_STRIP",
      "items": [
        -3,
        -2,
        -1,
        0,
        1,
        2,
        3
      ],
      "layout": "horizontal-7-cards",
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "b의 값 -3, -2, -1에 따른 a, c의 경우의 수를 분류해 더하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 곱 조건 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$와 $|b-c|=c-b$를 결합해 $27$가지를 세게 했다.",
    "primaryMethod": "$a<0, b<0$과 $b<c$ 조건을 해석해 $b\\in\\{-3,-2,-1\\}$로 경우를 나눈다.",
    "decisiveStep": "각 경우의 $(a, c)$ 쌍을 세어 $10+9+8=27$을 구한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_SIGN",
      "CC_COUNTING"
    ],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해의 활용",
    "tags": [
      "복이차식 인수분해",
      "소인수분해"
    ],
    "content": "두 자리의 자연수 $a, b, c$에 대하여 $17^4+6\\times 17^2+25=a\\times b\\times c$ ($a<b<c$)를 만족시키는 모든 순서쌍 $(a, b, c)$의 개수는? [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$x=17$이라 두면\n$$x^4+6x^2+25=(x^2+5)^2-4x^2=(x^2-2x+5)(x^2+2x+5)$$\n$x=17$을 대입하면\n$$17^2-2\\cdot 17+5=289-34+5=260=2^2\\times 5\\times 13$$\n$$17^2+2\\cdot 17+5=289+34+5=328=2^3\\times 41$$\n따라서 $17^4+6\\times 17^2+25=2^5\\times 5\\times 13\\times 41$이다.\n세 인수 $a, b, c$가 모두 두 자리 자연수($10\\le a<b<c\\le 99$)이므로 소인수 $41$은 $41$ 또는 $82$에 포함된다.\n(i) $c=82=2\\times 41$일 때: $ab=2^4\\times 5\\times 13=1040$이고 $10\\le a<b<82$이므로 $(a, b)=(13, 80), (16, 65), (20, 52), (26, 40)$의 $4$쌍이다.\n(ii) $b=41$일 때: $ac=2^5\\times 5\\times 13=2080$이고 $10\\le a<41<c\\le 99$이므로 $(a, c)=(26, 80), (32, 65), (40, 52)$의 $3$쌍이다.\n($c=41$이면 $ab=2080>41^2$이라 불가, $a=41$이면 $41<b<c\\le 99$에서 $2080$의 약수가 없음)\n따라서 모든 순서쌍 $(a, b, c)$의 개수는 $4+3=7$이다.",
    "questionPlan": {
      "reason": "복이차식 인수분해로 큰 수를 소인수분해한 뒤 두 자리 자연수 3곱 순서쌍을 세는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수분해 $2^5\\cdot 5\\cdot 13\\cdot 41$에서 소인수 $41$의 배치를 기준으로 7쌍을 세는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식 $x^4+6x^2+25$의 인수분해와 소수 $41$의 위치 분류로 $7$쌍을 찾게 했다.",
    "primaryMethod": "$17^4+6\\cdot 17^2+25=(17^2-34+5)(17^2+34+5)=2^5\\cdot 5\\cdot 13\\cdot 41$로 소인수분해한다.",
    "decisiveStep": "$c=82$인 $4$쌍과 $b=41$인 $3$쌍을 합쳐 $7$개를 구한다.",
    "crossConceptKeys": [
      "CC_COUNTING"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-152",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소 활용",
    "tags": [
      "도형 넓이의 최댓값",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-7x+5=0$의 두 실근을 $\\alpha, \\beta$ ($\\alpha<\\beta$)라 하자. 그림과 같이 $\\angle B=90^\\circ$이고 $\\overline{AB}=\\alpha$, $\\overline{BC}=\\beta$인 직각삼각형 $ABC$에 대하여, 두 변이 선분 $AB$와 선분 $BC$ 위에 있고 한 꼭짓점 $D$가 선분 $AC$ 위에 있는 직사각형의 넓이의 최댓값은? [4.3점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 190\" width=\"260\" height=\"190\" style=\"display:block;margin:8px 0;max-width:100%;height:auto;\"><polygon points=\"40,30 40,150 220,150\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><polyline points=\"40,138 52,138 52,150\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\"/><rect x=\"40\" y=\"90\" width=\"90\" height=\"60\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"130\" cy=\"90\" r=\"2.8\" fill=\"#2563eb\"/><text x=\"26\" y=\"30\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"26\" y=\"156\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"226\" y=\"156\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"136\" y=\"85\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"22\" y=\"95\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">α</text><text x=\"128\" y=\"172\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">β</text></svg>",
    "choices": [
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$"
    ],
    "answer": "②",
    "solution": "직사각형의 세로의 길이를 $t$ ($0<t<\\alpha$), 가로의 길이를 $s$라 하면 닮음비에 의하여\n$$\\dfrac{\\alpha-t}{\\alpha}=\\dfrac{s}{\\beta} \\implies s=\\beta\\left(1-\\dfrac{t}{\\alpha}\\right)$$\n따라서 직사각형의 넓이 $S(t)$는\n$$S(t)=t\\cdot \\beta\\left(1-\\dfrac{t}{\\alpha}\\right)=-\\dfrac{\\beta}{\\alpha}t^2+\\beta t=-\\dfrac{\\beta}{\\alpha}\\left(t-\\dfrac{\\alpha}{2}\\right)^2+\\dfrac{\\alpha\\beta}{4}$$\n그러므로 $t=\\dfrac{\\alpha}{2}$일 때 넓이의 최댓값은 $\\dfrac{\\alpha\\beta}{4}$이다.\n이차방정식 $x^2-7x+5=0$에서 근과 계수의 관계에 의하여 $\\alpha\\beta=5$이므로 넓이의 최댓값은 $\\dfrac{5}{4}$이다.",
    "questionPlan": {
      "diagramType": "RIGHT_TRIANGLE_INSCRIBED_RECT",
      "vertices": {
        "A": [
          40,
          30
        ],
        "B": [
          40,
          150
        ],
        "C": [
          220,
          150
        ],
        "D": [
          130,
          90
        ]
      },
      "rightAngleAt": "B",
      "labels": {
        "AB": "α",
        "BC": "β"
      },
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "닮음비로 직사각형 넓이 이차함수를 세워 최댓값 $\\frac{\\alpha\\beta}{4}$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근을 변의 길이로 하는 직각삼각형 내접 직사각형 넓이 최댓값 $\\frac{5}{4}$를 구하게 했다.",
    "primaryMethod": "닮음비 $\\frac{\\alpha-t}{\\alpha}=\\frac{s}{\\beta}$로 넓이 $S(t)$를 이차함수로 나타낸다.",
    "decisiveStep": "최댓값 $\\frac{\\alpha\\beta}{4}$에 근과 계수의 관계 $\\alpha\\beta=5$를 대입한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "복소수와 이차방정식",
    "tags": [
      "켤레복소수 근",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2+mx+n=0$ ($m, n$은 실수)의 한 근인 복소수 $z$가 다음 &lt;조건&gt;을 만족시킬 때, $m^2+n^2$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.3점]<br>&lt;조건&gt;<br>(가) $z^2+\\overline{z}^2+z\\overline{z}=0$<br>(나) $z$의 실수부분과 허수부분을 각각 $a, b$라 할 때, $a^2+b^2=4$이다.",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "④",
    "solution": "$m, n$이 실수이고 $z$가 $x^2+mx+n=0$의 한 근이므로 $\\overline{z}$도 이 이차방정식의 근이다.\n근과 계수의 관계에 의하여\n$$z+\\overline{z}=-m, \\quad z\\overline{z}=n$$\n조건 (나)에서 $z=a+bi$ ($a, b$는 실수)에 대하여 $z\\overline{z}=a^2+b^2=4$이므로 $n=4$이다.\n한편 조건 (가)에서\n$$z^2+\\overline{z}^2+z\\overline{z}=(z+\\overline{z})^2-z\\overline{z}=(-m)^2-n=m^2-n=0$$\n따라서 $m^2=n=4$이므로\n$$m^2+n^2=4+4^2=20$$",
    "questionPlan": {
      "reason": "실계수 이차방정식의 켤레복소수 근과 대칭식 조건으로 계수 제곱합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(z+\\overline{z})^2-z\\overline{z}=0$에 $m=- (z+\\overline{z}), n=z\\overline{z}=4$를 대입하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건을 $z^2+\\overline{z}^2+z\\overline{z}=0$과 $a^2+b^2=4$로 변형해 $m^2+n^2=20$을 구하게 했다.",
    "primaryMethod": "실계수 이차방정식의 두 근 $z, \\overline{z}$에 대해 $z+\\overline{z}=-m, z\\overline{z}=n$을 세운다.",
    "decisiveStep": "$n=a^2+b^2=4$와 $m^2-n=0$에서 $m^2+n^2=20$을 구한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE",
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-164",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 넓이",
    "tags": [
      "이차함수와 직선",
      "도형의 넓이 비"
    ],
    "content": "양수 $a, b$에 대하여 이차함수 $y=x^2+(2-a)x-2a$의 그래프와 직선 $y=-2x+b$가 서로 다른 두 점 $A(a, 0)$, $C$에서 만난다. 이차함수의 그래프의 다른 $x$절편을 $B$, 직선의 $y$절편을 $D$, 원점을 $O$라 할 때, 삼각형 $AOD$의 넓이를 $S_1$, 사각형 $BODC$의 넓이를 $S_2$라 하자. $S_1:S_2=1:5$가 되도록 하는 양수 $a$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$1$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y=x^2+(2-a)x-2a=(x-a)(x+2)$이므로 다른 $x$절편은 $B(-2, 0)$이다.\n직선 $y=-2x+b$가 점 $A(a, 0)$을 지나므로 $0=-2a+b \\implies b=2a$이고, $y$절편은 $D(0, 2a)$이다.\n포물선과 직선의 교점 $C$의 $x$좌표는\n$$x^2+(2-a)x-2a=-2x+2a \\implies x^2+(4-a)x-4a=0 \\implies (x-a)(x+4)=0$$\n따라서 $C(-4, 2a+8)$이다.\n원점 $O(0, 0)$, $A(a, 0)$, $D(0, 2a)$에서\n$$S_1=\\dfrac{1}{2}\\cdot a\\cdot 2a=a^2$$\n사각형 $BODC$는 두 삼각형 $BOC$와 $COD$로 나눌 수 있으므로\n$$S_2=\\triangle BOC+\\triangle COD=\\dfrac{1}{2}\\cdot 2\\cdot(2a+8)+\\dfrac{1}{2}\\cdot 2a\\cdot 4=2a+8+4a=6a+8$$\n$S_1:S_2=1:5$에서 $5S_1=S_2$이므로\n$$5a^2=6a+8 \\implies 5a^2-6a-8=0 \\implies (5a+4)(a-2)=0$$\n$a>0$이므로 $a=2$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 절편 및 교점으로 이루어진 삼각형과 사각형의 넓이 비 조건을 푸는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점 $C(-4, 2a+8)$을 구해 $S_2=\\triangle BOC+\\triangle COD=6a+8$로 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비를 $1:5$로 설정해 $5a^2-6a-8=0$에서 유일한 양수해 $a=2$를 구하도록 구성했다.",
    "primaryMethod": "직선이 $A(a, 0)$을 지남을 이용해 $D(0, 2a)$와 교점 $C(-4, 2a+8)$을 구한다.",
    "decisiveStep": "$S_1=a^2$, $S_2=6a+8$을 넓이 비 $1:5$에 대입해 $a=2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION_APPLICATION",
    "conceptClusterKey": "H22-C-06-EQUATION_APPLICATION",
    "category": "이차방정식과 도형",
    "tags": [
      "정사각형과 원",
      "피타고라스 정리",
      "차수 낮추기"
    ],
    "content": "한 변의 길이가 $7$인 정사각형 $ABCD$에서 원 $O$는 변 $AB$, 변 $AD$에 접하고 변 $BC$, 변 $DC$와 각각 서로 다른 두 점에서 만난다. 원 $O$와 변 $BC$의 두 교점을 $P, Q$ ($\\overline{BP}<\\overline{BQ}$)라 하고 $\\overline{BP}=2$, 원 $O$의 반지름의 길이를 $x$라 하자. $x^3-16x^2+20x+116=p+q\\sqrt{7}$일 때, $p+q$의 값은? (단, 원 $O$의 중심은 정사각형 $ABCD$의 내부에 있고, $p, q$는 정수이다.) [4.8점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 230\" width=\"240\" height=\"230\" style=\"display:block;margin:8px 0;max-width:100%;height:auto;\"><rect x=\"40\" y=\"30\" width=\"150\" height=\"150\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"120\" cy=\"110\" r=\"80\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"120\" cy=\"110\" r=\"2.5\" fill=\"#111\"/><line x1=\"120\" y1=\"110\" x2=\"83\" y2=\"180\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><circle cx=\"83\" cy=\"180\" r=\"2.5\" fill=\"#111\"/><circle cx=\"157\" cy=\"180\" r=\"2.5\" fill=\"#111\"/><text x=\"26\" y=\"28\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"26\" y=\"192\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"195\" y=\"192\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"195\" y=\"28\" font-size=\"14\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"124\" y=\"106\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"76\" y=\"197\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">P</text><text x=\"153\" y=\"197\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">Q</text><text x=\"95\" y=\"146\" font-size=\"13\" font-family=\"serif\" font-style=\"italic\">x</text></svg>",
    "choices": [
      "$27$",
      "$29$",
      "$31$",
      "$33$",
      "$35$"
    ],
    "answer": "③",
    "solution": "원 $O$가 변 $AB$와 변 $AD$에 모두 접하고 반지름의 길이가 $x$이므로 원의 중심 $O$에서 변 $AB$, 변 $AD$까지의 거리는 모두 $x$이다.\n정사각형의 한 변의 길이가 $7$이므로 점 $O$에서 변 $BC$에 내린 수선의 발을 $H$라 하면 $\\overline{BH}=x$, $\\overline{OH}=7-x$이다.\n원 $O$가 변 $BC$와 두 점 $P, Q$에서 만나므로 중심 $O$는 변 $BC$보다 변 $AD$에 가깝거나 직각삼각형 $OHP$에서 $\\overline{PH}=x-2$이다. (만약 $x<2$이면 중심 $O$에서 $BC$까지의 거리 $7-x>5>x$가 되어 원이 $BC$와 만나지 못한다.)\n직각삼각형 $OHP$에서 피타고라스 정리에 의하여\n$$(x-2)^2+(7-x)^2=x^2 \\implies x^2-18x+53=0$$\n근의 공식으로 $x=9\\pm 2\\sqrt{7}$이고, 중심이 정사각형 내부에 있으며 변 $BC$와 두 점에서 만나려면 $7-x<x<7$, 즉 $3.5<x<7$이어야 하므로 $x=9-2\\sqrt{7}$이다.\n한편 $x^2-18x+53=0$을 이용해 다항식을 나눗셈으로 정리하면\n$$x^3-16x^2+20x+116=(x+2)(x^2-18x+53)+3x+10=3x+10$$\n여기에 $x=9-2\\sqrt{7}$을 대입하면\n$$3(9-2\\sqrt{7})+10=37-6\\sqrt{7}$$\n$p, q$가 정수이므로 $p=37, q=-6$이고 $p+q=31$이다.",
    "questionPlan": {
      "diagramType": "SQUARE_TANGENT_CIRCLE",
      "squareSide": 7,
      "tangentSides": [
        "AB",
        "AD"
      ],
      "secantSides": [
        "BC",
        "DC"
      ],
      "points": [
        "A",
        "B",
        "C",
        "D",
        "O",
        "P",
        "Q"
      ],
      "mode": "READY"
    },
    "solutionPlan": {
      "reason": "피타고라스 정리로 이차방정식 $x^2-18x+53=0$을 세워 삼차식의 차수를 낮추는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변 $7$, $\\overline{BP}=2$ 조건으로 $x^2-18x+53=0$을 도출하고 차수 낮추기로 $p+q=31$을 구하게 했다.",
    "primaryMethod": "직각삼각형 $OHP$에서 $(x-2)^2+(7-x)^2=x^2$을 세워 $x^2-18x+53=0$과 $x=9-2\\sqrt{7}$을 얻는다.",
    "decisiveStep": "삼차식을 $x^2-18x+53$으로 나눈 나머지 $3x+10$에 $x=9-2\\sqrt{7}$을 대입한다.",
    "crossConceptKeys": [
      "CC_PYTHAGORAS",
      "CC_DEGREE_DOWN"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-177",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해와 이차방정식",
    "tags": [
      "다항식의 인수분해",
      "중근 조건"
    ],
    "content": "최고차항의 계수가 정수인 두 이차다항식 $P(x), Q(x)$에 대하여 $P(x)Q(x)=-x(x-1)(x-2)(x-3)+8$이고, 방정식 $P(x)=Q(x+k)$는 중근을 갖는다. $P(2)<Q(2)$일 때, 모든 실수 $k$의 값의 곱은? [4.9점]",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "$t=x(x-3)=x^2-3x$라 두면 $(x-1)(x-2)=x^2-3x+2=t+2$이므로\n$$P(x)Q(x)=-t(t+2)+8=-(t^2+2t-8)=-(t+4)(t-2)$$\n$$=-(x^2-3x+4)(x^2-3x-2)$$\n$x^2-3x+4$와 $x^2-3x-2$는 서로소이고 첫 번째 이차식은 판별식이 음수여서 실수 범위에서 인수분해되지 않는다. 따라서 이 식은 두 이차다항식 중 하나의 상수배이다. 또한 두 최고차항의 계수의 곱이 $-1$이고 $P(x), Q(x)$의 최고차항의 계수가 정수이므로 가능한 두 이차다항식은 부호를 포함해 다음 중 하나이다.\n$x=2$일 때 $x^2-3x+4=2$, $x^2-3x-2=-4$이므로 $P(2)<Q(2)$를 만족시키는 경우는 두 가지다.\n(i) $P(x)=x^2-3x+4$, $Q(x)=-(x^2-3x-2)$ ($P(2)=2<4=Q(2)$)\n이때 $P(x)-Q(x+k)=0$은\n$$(x^2-3x+4)+\\{(x+k)^2-3(x+k)-2\\}=0$$\n$$2x^2+(2k-6)x+(k^2-3k+2)=0$$\n이 이차방정식이 중근을 가지므로 판별식 $D=0$에서\n$$(2k-6)^2-8(k^2-3k+2)=0 \\implies -4k^2+20=0 \\implies k^2=5 \\implies k=\\pm\\sqrt{5}$$\n(ii) $P(x)=x^2-3x-2$, $Q(x)=-(x^2-3x+4)$ ($P(2)=-4<-2=Q(2)$)\n마찬가지로 $P(x)-Q(x+k)=0$을 정리하면\n$$2x^2+(2k-6)x+(k^2-3k+2)=0$$\n되어 동일하게 $k=\\pm\\sqrt{5}$를 얻는다.\n따라서 구하는 모든 실수 $k$의 값의 곱은 $\\sqrt{5}\\cdot(-\\sqrt{5})=-5$이다.",
    "questionPlan": {
      "reason": "연속된 네 일차식의 곱을 치환해 인수분해한 뒤 평행이동 중근 조건을 푸는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x^2-3x=t$ 치환으로 $P(x), Q(x)$를 정하고 판별식 $20-4k^2=0$을 푸는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $+8$을 이용해 $P(x)Q(x)=-(x^2-3x+4)(x^2-3x-2)$로 인수분해하고 $k$의 곱 $-5$를 구하게 했다.",
    "primaryMethod": "$t=x^2-3x$로 치환해 $P(x)Q(x)=-(x^2-3x+4)(x^2-3x-2)$로 인수분해한다.",
    "decisiveStep": "$P(2)<Q(2)$인 두 경우 모두 $P(x)-Q(x+k)=0$의 판별식에서 $k^2=5$를 얻어 곱 $-5$를 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계",
    "tags": [
      "서술형",
      "근과 계수의 관계",
      "이차방정식 작성"
    ],
    "content": "[서술형 1] 이차방정식 $2x^2-8x+3=0$의 두 근을 $\\alpha, \\beta$라 할 때, $x^2$의 계수가 $9$이고 두 수 $\\dfrac{1}{\\alpha^2}, \\dfrac{1}{\\beta^2}$을 근으로 하는 이차방정식을 풀이과정과 함께 구하시오. [4.0점, 부분점수 있음]",
    "choices": [],
    "answer": "$9x^2-52x+4=0$",
    "solution": "이차방정식 $2x^2-8x+3=0$에서 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=4, \\quad \\alpha\\beta=\\dfrac{3}{2}$$\n두 근 $\\dfrac{1}{\\alpha^2}, \\dfrac{1}{\\beta^2}$의 합과 곱을 구하면\n$$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=\\dfrac{4^2-2\\cdot\\frac{3}{2}}{\\left(\\frac{3}{2}\\right)^2}=\\dfrac{13}{\\frac{9}{4}}=\\dfrac{52}{9}$$\n$$\\dfrac{1}{\\alpha^2}\\cdot\\dfrac{1}{\\beta^2}=\\dfrac{1}{(\\alpha\\beta)^2}=\\dfrac{1}{\\frac{9}{4}}=\\dfrac{4}{9}$$\n따라서 $x^2$의 계수가 $9$인 이차방정식은\n$$9\\left(x^2-\\dfrac{52}{9}x+\\dfrac{4}{9}\\right)=0 \\implies 9x^2-52x+4=0$$",
    "questionPlan": {
      "reason": "근과 계수의 관계로 두 역수 제곱근의 합과 곱을 구해 이차방정식을 작성하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\alpha+\\beta=4, \\alpha\\beta=\\frac{3}{2}$으로 역수 제곱의 합 $\\frac{52}{9}$와 곱 $\\frac{4}{9}$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 $\\alpha^3, \\beta^3$ 대신 $\\frac{1}{\\alpha^2}, \\frac{1}{\\beta^2}$을 두 근으로 하는 이차방정식을 작성하게 했다.",
    "primaryMethod": "$\\alpha+\\beta=4, \\alpha\\beta=\\frac{3}{2}$으로 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}=\\frac{52}{9}$와 곱 $\\frac{4}{9}$를 구한다.",
    "decisiveStep": "$x^2$의 계수 $9$를 곱해 $9x^2-52x+4=0$을 구한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "서술형",
      "미정계수 축",
      "구간별 최대·최소"
    ],
    "content": "[서술형 2] $2 \\le x \\le 5$에서 이차함수 $f(x)=-x^2+8ax$의 최댓값이 $55$일 때, 이 구간에서 $f(x)$의 최솟값을 풀이과정과 함께 구하시오. (단, $a>1$) [5.0점, 부분점수 있음]",
    "choices": [],
    "answer": "$28$",
    "solution": "$f(x)=-x^2+8ax=-(x-4a)^2+16a^2$이므로 그래프는 위로 볼록하고 축은 $x=4a$이다.\n$a>1$이므로 $4a>4$이다. 구간 $2 \\le x \\le 5$에서 축의 위치에 따라 경우를 나누면 다음과 같다.\n(i) $4 < 4a < 5$, 즉 $1 < a < \\dfrac{5}{4}$일 때: 최댓값은 $f(4a)=16a^2=55$인데, $a<\\dfrac{5}{4}$에서 $16a^2 < 16\\cdot\\dfrac{25}{16}=25$이므로 모순이다.\n(ii) $4a \\ge 5$, 즉 $a \\ge \\dfrac{5}{4}$일 때: 구간 $2 \\le x \\le 5$에서 $f(x)$는 증가하므로 최댓값은 $x=5$일 때 $f(5)=-25+40a=55$이다.\n따라서 $40a=80 \\implies a=2$이고, 이는 $a \\ge \\dfrac{5}{4}$를 만족시킨다.\n그러므로 $f(x)=-x^2+16x$이고, $2 \\le x \\le 5$에서 최솟값은 $f(2)=-2^2+16\\cdot 2=28$이다.",
    "questionPlan": {
      "reason": "축 x=4a의 위치에 따라 구간 [2, 5]에서의 최댓값 조건을 분류해 최솟값을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$4<4a<5$일 때 모순임을 보이고 $4a\\ge 5$에서 $a=2$를 구하는 경우 분류 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 $[2, 5]$와 $a>1$ 조건에서 $4<4a<5$ 모순을 판별한 뒤 최솟값 $28$을 구하게 했다.",
    "primaryMethod": "$f(x)=-(x-4a)^2+16a^2$에서 $4<4a<5$와 $4a\\ge 5$로 경우를 나눈다.",
    "decisiveStep": "$f(5)=-25+40a=55$에서 $a=2$를 구해 최솟값 $f(2)=28$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_INTERVAL"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "서술형",
      "이차함수의 축 결정",
      "다중 구간 최대·최소"
    ],
    "content": "[서술형 3] 이차함수 $f(x)=-(x-p)^2+q$ (단, $p, q$는 양수이고 $m$은 실수)가 다음 &lt;조건&gt;을 만족시킬 때, $f(7)$의 값을 풀이과정과 함께 구하시오. [5.0점, 부분점수 있음]<br>&lt;조건&gt;<br>(가) $0 \\le x \\le 2$에서 함수 $f(x)$의 최솟값은 $m+1$이고, 최댓값은 $m+5$이다.<br>(나) $0 \\le x \\le 6$에서 함수 $f(x)$의 최솟값은 $-m-3$이고, 최댓값은 $m+5$이다.",
    "choices": [],
    "answer": "$-16$",
    "solution": "이차함수 $f(x)=-(x-p)^2+q$의 그래프는 위로 볼록하고 꼭짓점은 $(p, q)$이다.\n두 구간 $0 \\le x \\le 2$와 $0 \\le x \\le 6$에서의 최댓값이 모두 $m+5$로 같으므로, 만약 $p>2$라면 $0 \\le x \\le 2$에서의 최댓값 $f(2)$보다 $0 \\le x \\le 6$에서의 최댓값이 더 커져 조건에 모순이다. 따라서 $0 < p \\le 2$이고 $q=m+5$이다.\n(i) $0 < p \\le 1$일 때: $0 \\le x \\le 2$에서 최솟값은 $f(2)=-(2-p)^2+m+5=m+1$이므로 $(2-p)^2=4 \\implies 2-p=2 \\implies p=0$ (이는 $p>0$에 모순).\n(ii) $1 < p \\le 2$일 때: $0 \\le x \\le 2$에서 최솟값은 $f(0)=-p^2+m+5=m+1$이므로 $p^2=4 \\implies p=2$.\n이제 $p=2$일 때 구간 $0 \\le x \\le 6$에서 최솟값은 축 $x=2$에서 가장 먼 $x=6$에서 나타나므로\n$$f(6)=-(6-2)^2+m+5=m-11$$\n조건 (나)에서 $m-11=-m-3 \\implies 2m=8 \\implies m=4$이다.\n따라서 $q=m+5=9$이므로 $f(x)=-(x-2)^2+9$이고,\n$$f(7)=-(7-2)^2+9=-25+9=-16$$",
    "questionPlan": {
      "reason": "두 구간의 최댓값이 같다는 조건으로 꼭짓점 p를 결정하고 m, q를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$p>2$ 모순을 보인 뒤 $0<p\\le 2$에서 $p=2, m=4, q=9$를 구하는 경우 분류 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확장 구간을 $[0, 6]$으로 바꾸고 최솟값 조건을 $-m-3$으로 설정해 $f(7)=-16$을 구하게 했다.",
    "primaryMethod": "두 구간의 최댓값이 같으므로 $0<p\\le 2, q=m+5$임을 보이고 $p=2$를 구한다.",
    "decisiveStep": "$f(6)=m-11=-m-3$에서 $m=4, q=9$를 구해 $f(7)=-16$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "다항식의 나눗셈 심화",
    "tags": [
      "서술형",
      "다항식의 나눗셈",
      "차수 비교",
      "항등식"
    ],
    "content": "[서술형 4] 두 실수 계수 다항식 $f(x)$와 $g(x)$가 다음 &lt;조건&gt;을 만족시킨다. [6.0점, 부분점수 있음]<br>&lt;조건&gt;<br>(가) $\\{f(x)\\}^2$을 $x^2g(x)-54$로 나누었을 때의 몫은 $Q(x)$이고, 나머지는 $-45\\{g(x)-2x\\}^2$이다.<br>(나) $g(x)Q(x)$는 $(x-1)(x-3)$으로 나누어떨어진다.<br>(다) $|g(1)|<|g(3)|$이다.<br>$f(x)$는 최고차항의 계수가 $3$인 이차다항식일 때, $\\{f(4)\\}^2$의 값을 풀이과정과 함께 구하시오.",
    "choices": [],
    "answer": "$225$",
    "solution": "조건 (가)에 의하여\n$$\\{f(x)\\}^2=(x^2g(x)-54)Q(x)-45\\{g(x)-2x\\}^2$$\n$f(x)$가 최고차항의 계수가 $3$인 이차다항식이므로 $\\{f(x)\\}^2$은 최고차항의 계수가 $9$인 사차다항식이다.\n나머지 $-45\\{g(x)-2x\\}^2$의 차수는 나누는 식 $x^2g(x)-54$의 차수보다 작아야 하므로 $g(x)$의 차수는 $1$ 이하이다.\n(만약 $g(x)$가 이차 이상이면 $\\{g(x)-2x\\}^2$의 차수가 $2\\deg g \\ge \\deg g + 2$가 되어 모순이다.)\n또 $g(x)$가 $0$차 상수 $c$라면 조건 (다)에서 $|c|<|c|$가 되어 모순이므로 $g(x)$는 일차다항식이고, $\\deg(x^2g(x)-54)=3$이므로 $\\deg Q=1$이다.\n따라서 $g(x)$와 $Q(x)$는 각각 일차식이고 최고차항의 계수의 곱이 $9$이다.\n조건 (나)에서 $g(x)Q(x)$가 $(x-1)(x-3)$으로 나누어떨어지고 조건 (다)에서 $|g(1)|<|g(3)|$이므로 $g(1)=0, Q(3)=0$이어야 한다.\n따라서 $g(x)=a(x-1)$, $Q(x)=\\dfrac{9}{a}(x-3)$ ($a\\neq 0$)이라 두면\n$$\\{f(x)\\}^2=\\{a x^2(x-1)-54\\}\\cdot\\dfrac{9}{a}(x-3)-45\\{a(x-1)-2x\\}^2$$\n우변을 전개해 정리하면\n$$9x^4-36x^3+\\left(-45a^2+180a-153\\right)x^2+\\left(90a^2-180a-\\dfrac{486}{a}\\right)x+\\left(-45a^2+\\dfrac{1458}{a}\\right)$$\n$f(x)=3x^2+px+q$라 하면 $\\{f(x)\\}^2=9x^4+6px^3+(p^2+6q)x^2+2pqx+q^2$이다.\n$x^3$의 계수 비교에서 $6p=-36 \\implies p=-6$이고,\n$x^2$의 계수 비교에서 $36+6q=-45a^2+180a-153 \\implies 6q=-45a^2+180a-189$\n상수항과 $x$의 계수 비교가 일치하도록 $a$를 구하면 $a=3$일 때\n$6q=-405+540-189=-54 \\implies q=-9$,\n$2pq=108$ (우변 $x$의 계수 $810-540-162=108$), $q^2=81$ (우변 상수항 $-405+486=81$)로 모두 성립한다.\n(참고: $a=3$일 때 $g(x)=3(x-1)$, $Q(x)=3(x-3)$이고, $x$의 계수 조건 $2(-6)q=90a^2-180a-\\frac{486}{a}$에서 $a=3$만 유일한 실수해이다.)\n따라서 $f(x)=3x^2-6x-9$이므로 $f(4)=3\\cdot 16-6\\cdot 4-9=15$이고, $\\{f(4)\\}^2=15^2=225$이다.",
    "questionPlan": {
      "reason": "다항식 나눗셈의 차수 조건과 완전제곱식 계수 비교를 결합해 f(x)를 결정하는 최고난도 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 판정으로 $g(x)=a(x-1), Q(x)=\\frac{9}{a}(x-3)$을 세운 뒤 계수 비교로 $a=3$을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 차수 비교와 $(x-1)(x-3)$ 인수 배분을 통해 $f(x)=3x^2-6x-9$를 유일하게 결정하게 했다.",
    "primaryMethod": "차수 조건과 $|g(1)|<|g(3)|$으로 $g(x)=a(x-1), Q(x)=\\frac{9}{a}(x-3)$을 세운다.",
    "decisiveStep": "완전제곱식 계수 비교로 $a=3, f(x)=3x^2-6x-9$를 구하고 $\\{f(4)\\}^2=225$를 계산한다.",
    "crossConceptKeys": [
      "CC_DEGREE_ANALYSIS"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  }
];
