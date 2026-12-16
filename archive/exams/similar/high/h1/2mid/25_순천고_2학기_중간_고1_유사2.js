window.examTitle = "25_순천고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2025 순천고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "25_순천고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/25_순천고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    4,
    2,
    3,
    3,
    5,
    3,
    2,
    5,
    1,
    1,
    5,
    4,
    2,
    5,
    4,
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
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "집합의 연산",
      "약수와 배수",
      "원소의 개수"
    ],
    "content": "두 집합 $A=\\{x\\mid x\\text{는 }36\\text{의 양의 약수}\\}$, $B=\\{x\\mid x\\text{는 }2\\text{의 배수}\\}$에 대하여 집합 $A\\cap B$의 원소의 개수는? [3.2점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "집합 $A$는 $36$의 양의 약수의 집합이므로\n$$A=\\{1, 2, 3, 4, 6, 9, 12, 18, 36\\}$$\n이 중 $2$의 배수인 원소를 모두 고르면\n$$A\\cap B=\\{2, 4, 6, 12, 18, 36\\}$$\n따라서 집합 $A\\cap B$의 원소의 개수는 $6$이다.",
    "questionPlan": {
      "reason": "양의 약수 집합과 배수 집합의 교집합 원소 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "약수 나열 후 짝수 원소 개수 카운팅만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 약수 집합 원소 개수에서 약수 집합과 배수 집합의 교집합 원소 개수로 발전시켰다.",
    "primaryMethod": "$36$의 양의 약수 중 $2$의 배수인 원소를 나열한다.",
    "decisiveStep": "$A\\cap B=\\{2,4,6,12,18,36\\}$에서 개수 $6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-237",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "원소와 부분집합",
      "포함 관계 기호"
    ],
    "content": "집합 $A=\\{\\varnothing, a, \\{b\\}\\}$에 대하여 다음 중 옳지 않은 것은? [3.2점]",
    "choices": [
      "$\\varnothing\\in A$",
      "$\\varnothing\\subset A$",
      "$\\{\\varnothing\\}\\subset A$",
      "$\\{b\\}\\subset A$",
      "$\\{\\{b\\}\\}\\subset A$"
    ],
    "answer": "④",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $a$, $\\{b\\}$의 $3$개이다.\n① $\\varnothing$은 $A$의 원소이므로 $\\varnothing\\in A$는 옳다.\n② 공집합 $\\varnothing$은 모든 집합의 부분집합이므로 $\\varnothing\\subset A$는 옳다.\n③ $\\varnothing\\in A$이므로 $\\{\\varnothing\\}\\subset A$는 옳다.\n④ $\\{b\\}\\subset A$이려면 $b\\in A$이어야 하나 $b$는 $A$의 원소가 아니므로 $\\{b\\}\\subset A$는 옳지 않다.\n⑤ $\\{b\\}\\in A$이므로 $\\{\\{b\\}\\}\\subset A$는 옳다.\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "reason": "공집합과 집합을 원소로 갖는 집합에서 원소·부분집합 기호의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A의 3개 원소와 부분집합 정의 대조만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 부분집합 고르기에서 $\\varnothing$과 $\\{b\\}$를 원소로 갖는 집합의 $\\in, \\subset$ 기호 판별로 심화했다.",
    "primaryMethod": "집합 $A$의 원소가 $\\varnothing, a, \\{b\\}$임을 구분한다.",
    "decisiveStep": "$b\\notin A$이므로 $\\{b\\}\\subset A$가 거짓임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-233",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "평행사변형",
      "중점"
    ],
    "content": "네 점 $A(-2, 3)$, $B(1, -1)$, $C(a, b)$, $D(3, 5)$를 꼭짓점으로 하는 사각형 $ABCD$가 평행사변형일 때, 대각선 $BD$의 중점의 좌표를 $(p, q)$라 하자. $a+b+p+q$의 값은? [3.3점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "사각형 $ABCD$가 평행사변형이므로 두 대각선 $AC$와 $BD$의 중점은 서로 일치한다.\n대각선 $BD$의 중점의 좌표는\n$$\\left(\\dfrac{1+3}{2},\\ \\dfrac{-1+5}{2}\\right)=(2, 2)$$\n이므로 $p=2, q=2$이다.\n대각선 $AC$의 중점도 $(2, 2)$이므로\n$$\\dfrac{-2+a}{2}=2 \\implies a=6, \\quad \\dfrac{3+b}{2}=2 \\implies b=1$$\n따라서 $a+b+p+q=6+1+2+2=11$이다.",
    "questionPlan": {
      "reason": "평행사변형의 두 대각선이 서로 이등분하는 성질로 미지 꼭짓점과 대각선 교점 좌표를 구하는 순수 평면좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대각선 BD의 중점 계산 후 대각선 AC 중점 비교만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 사분면 곱 $ab$에서 대각선 중점 $(p,q)$와 꼭짓점 $(a,b)$의 합을 구하는 구조로 변형했다.",
    "primaryMethod": "대각선 $BD$의 중점 $(2,2)$를 구해 $p=2, q=2$를 정한다.",
    "decisiveStep": "대각선 $AC$의 중점이 $(2,2)$임에서 $a=6, b=1$을 구해 합 $11$을 계산한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-206",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_INTERNAL"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "교집합",
      "합집합",
      "이차방정식"
    ],
    "content": "두 집합 $A=\\{1, 3, a^2-2\\}$, $B=\\{2, 3, a+3\\}$에 대하여 $A\\cap B=\\{2, 3\\}$일 때, 집합 $A\\cup B$의 모든 원소의 합은? (단, $a$는 양수이다.) [3.3점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$A\\cap B=\\{2, 3\\}$이므로 $2\\in A$이어야 한다.\n$a^2-2=2$에서 $a^2=4$이고 $a>0$이므로 $a=2$이다.\n따라서 $A=\\{1, 2, 3\\}$, $B=\\{2, 3, 5\\}$이므로 $A\\cap B=\\{2, 3\\}$이 성립한다.\n그러므로 $A\\cup B=\\{1, 2, 3, 5\\}$이고 모든 원소의 합은 $1+2+3+5=11$이다.",
    "questionPlan": {
      "reason": "교집합 조건에서 양수 매개변수를 결정한 뒤 합집합 원소의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원소 2의 소속으로부터 이차방정식 양수 해를 구해 합집합 원소를 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 원소를 이차식 $a^2-2$로 바꾸고 양수 조건과 합집합 원소 합으로 목표를 전환했다.",
    "primaryMethod": "$2\\in A$에서 $a^2-2=2$, $a>0$이므로 $a=2$를 구한다.",
    "decisiveStep": "$A\\cup B=\\{1,2,3,5\\}$의 원소를 모두 더해 $11$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-237",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "진부분집합",
      "부분집합의 개수"
    ],
    "content": "$12$의 양의 약수 전체의 집합 $A$의 부분집합 중 원소 $1$과 $12$를 모두 포함하고, $A$ 자신은 아닌 부분집합의 개수는? [3.5점]",
    "choices": [
      "$7$",
      "$14$",
      "$15$",
      "$30$",
      "$31$"
    ],
    "answer": "③",
    "solution": "$12$의 양의 약수 전체의 집합은 $A=\\{1, 2, 3, 4, 6, 12\\}$이므로 $n(A)=6$이다.\n집합 $A$의 부분집합 중 $1$과 $12$를 반드시 포함하는 부분집합의 개수는 $2^{6-2}=2^4=16$이다.\n이 중 $A$ 자신($1$과 $12$를 모두 포함)을 제외해야 하므로 구하는 부분집합의 개수는 $16-1=15$이다.",
    "questionPlan": {
      "reason": "약수 집합에서 특정 두 원소를 포함하는 진부분집합의 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "필수 포함 원소 2개를 제외한 $2^{6-2}$에서 자기 자신 1개를 빼는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 진부분집합 개수에 특정 두 원소 $1, 12$를 반드시 포함해야 하는 조건을 추가했다.",
    "primaryMethod": "$A=\\{1,2,3,4,6,12\\}$에서 $1, 12$를 포함하는 부분집합 개수 $2^{6-2}=16$을 구한다.",
    "decisiveStep": "자기 자신 $A$를 제외한 $16-1=15$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "평행한 두 직선 사이의 거리"
    ],
    "content": "두 직선 $2x-y+3=0$, $4x+ay+b=0$이 서로 평행하고 두 직선 사이의 거리가 $\\sqrt{5}$일 때, 실수 $a, b$에 대하여 $a+b$의 최댓값은? [3.5점]",
    "choices": [
      "$-6$",
      "$4$",
      "$8$",
      "$12$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "두 직선 $2x-y+3=0$, $4x+ay+b=0$이 서로 평행하므로\n$$\\dfrac{4}{2}=\\dfrac{a}{-1} \\implies a=-2$$\n직선 $4x-2y+b=0$의 양변을 $2$로 나누면 $2x-y+\\dfrac{b}{2}=0$이다.\n평행한 두 직선 $2x-y+3=0$과 $2x-y+\\dfrac{b}{2}=0$ 사이의 거리가 $\\sqrt{5}$이므로\n$$\\dfrac{\\left|3-\\dfrac{b}{2}\\right|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5} \\implies \\left|3-\\dfrac{b}{2}\\right|=5$$\n따라서 $3-\\dfrac{b}{2}=5$에서 $b=-4$, $3-\\dfrac{b}{2}=-5$에서 $b=16$이다.\n그러므로 $a+b$의 최댓값은 $-2+16=14$이다.",
    "questionPlan": {
      "reason": "두 직선의 평행 조건과 평행선 사이 거리 조건으로 미지수의 최댓값을 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행 계수비로 a를 결정하고 거리 공식으로 b 두 값을 구해 최댓값을 택하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 계수를 맞추는 단계와 평행선 사이 거리에서 $a+b$ 최댓값을 고르는 단계를 결합했다.",
    "primaryMethod": "평행 조건에서 $a=-2$를 구하고 직선식을 $2x-y+\\dfrac{b}{2}=0$으로 맞춘다.",
    "decisiveStep": "거리 식 $\\left|3-\\dfrac{b}{2}\\right|=5$에서 $b=16$일 때 최댓값 $a+b=14$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "원과 직선의 위치 관계",
      "자연수 조건"
    ],
    "content": "원 $x^2+y^2-6x+4y+13-r^2=0$ ($r>0$)과 직선 $3x+4y+19=0$이 만나지 않도록 하는 자연수 $r$의 최댓값은? [3.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "주어진 원의 방정식을 정리하면 $(x-3)^2+(y+2)^2=r^2$이므로 중심은 $(3, -2)$, 반지름의 길이는 $r$이다.\n원과 직선 $3x+4y+19=0$이 만나지 않으려면 중심 $(3, -2)$에서 직선까지의 거리가 반지름의 길이 $r$보다 커야 한다.\n$$\\dfrac{|3\\cdot 3+4(-2)+19|}{\\sqrt{3^2+4^2}}>r \\implies \\dfrac{20}{5}>r \\implies r<4$$\n따라서 자연수 $r$의 최댓값은 $3$이다.",
    "questionPlan": {
      "reason": "일반형 원과 직선이 만나지 않기 위한 거리 부등식에서 자연수 반지름 최댓값을 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변환 후 중심-직선 거리 > 반지름 부등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 점에서 만날 조건을 만나지 않을 조건으로 바꾸고 일반형 원에서 최댓값을 찾게 했다.",
    "primaryMethod": "원 $(x-3)^2+(y+2)^2=r^2$의 중심 $(3,-2)$와 직선 사이 거리 $4$를 구한다.",
    "decisiveStep": "만나지 않을 조건 $r<4$에서 자연수 $r$의 최댓값 $3$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-219",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "평행이동",
      "대칭이동",
      "수직인 직선"
    ],
    "content": "직선 $y=ax+b$를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 후 $y$축에 대하여 대칭이동하였더니 직선 $x+2y-4=0$과 $x$축 위의 한 점에서 수직으로 만났다. 상수 $a, b$에 대하여 $a+b$의 값은? [3.6점]",
    "choices": [
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "직선 $y=ax+b$를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동하면\n$$y-3=a(x+2)+b \\implies y=ax+2a+b+3$$\n이를 $y$축에 대하여 대칭이동하면 $x$ 대신 $-x$를 대입하므로\n$$y=-ax+2a+b+3$$\n한편 직선 $x+2y-4=0$, 즉 $y=-\\dfrac{1}{2}x+2$는 $x$축과 점 $(4, 0)$에서 만나고 기울기가 $-\\dfrac{1}{2}$이다.\n따라서 이동한 직선의 기울기는 $-a=2 \\implies a=-2$이고 점 $(4, 0)$을 지나므로\n$$0=2(4)+2(-2)+b+3 \\implies 0=7+b \\implies b=-7$$\n그러므로 $a+b=-2+(-7)=-9$이다.",
    "questionPlan": {
      "reason": "직선의 평행이동과 y축 대칭이동 합성 결과가 다른 직선과 x축 위에서 수직으로 만나는 조건을 푸는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이동 변환을 차례로 적용한 식에 수직 기울기와 x절편 대입만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 뒤에 $y$축 대칭이동을 추가해 합성 변환의 부호 처리를 점검하게 했다.",
    "primaryMethod": "평행이동과 $y$축 대칭이동으로 직선 $y=-ax+2a+b+3$을 구한다.",
    "decisiveStep": "직선 $x+2y-4=0$과의 수직 기울기 $-a=2$와 $x$절편 $(4,0)$ 대입으로 $a=-2, b=-7$을 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-229",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "축에 동시에 접하는 원",
      "두 점 사이의 거리"
    ],
    "content": "점 $(-2, 4)$를 지나고 $x$축과 $y$축에 동시에 접하는 두 원의 중심 사이의 거리는? [3.9점]",
    "choices": [
      "$4\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$7\\sqrt{2}$",
      "$8\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "점 $(-2, 4)$가 제$2$사분면 위에 있으므로 $x$축과 $y$축에 동시에 접하는 원의 중심을 $(-r, r)$ ($r>0$), 반지름의 길이를 $r$라 할 수 있다.\n원의 방정식은 $(x+r)^2+(y-r)^2=r^2$이고 점 $(-2, 4)$를 지나므로\n$$(-2+r)^2+(4-r)^2=r^2 \\implies r^2-12r+20=0 \\implies (r-2)(r-10)=0$$\n따라서 두 원의 반지름은 $r=2, 10$이고 중심은 각각 $(-2, 2)$, $(-10, 10)$이다.\n그러므로 두 원의 중심 사이의 거리는\n$$\\sqrt{(-10-(-2))^2+(10-2)^2}=\\sqrt{64+64}=8\\sqrt{2}$$",
    "questionPlan": {
      "reason": "제2사분면 한 점을 지나며 두 좌표축에 동시에 접하는 두 원의 중심 사이 거리를 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제2사분면 접원 방정식에서 이차방정식으로 두 중심을 구한 뒤 거리 계산으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 반지름의 합 대신 제2사분면에서 두 원의 중심 사이의 거리를 구하도록 목표를 전환했다.",
    "primaryMethod": "제$2$사분면 접원 $(x+r)^2+(y-r)^2=r^2$에 $(-2,4)$를 대입해 $r=2, 10$을 구한다.",
    "decisiveStep": "두 중심 $(-2,2)$와 $(-10,10)$ 사이의 거리 $8\\sqrt{2}$를 계산한다.",
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "현의 길이",
      "점과 직선 사이의 거리"
    ],
    "content": "원 $x^2+y^2-4x+2y-11=0$과 직선 $3x-4y+k=0$이 만나서 생기는 현의 길이가 $4\\sqrt{3}$일 때, 모든 실수 $k$의 값의 합은? [3.9점]",
    "choices": [
      "$-20$",
      "$-16$",
      "$-12$",
      "$-8$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2-4x+2y-11=0$을 표준형으로 고치면 $(x-2)^2+(y+1)^2=16$이므로 중심은 $(2, -1)$, 반지름의 길이는 $4$이다.\n현의 길이가 $4\\sqrt{3}$이므로 원의 중심 $(2, -1)$에서 직선 $3x-4y+k=0$까지의 거리를 $d$라 하면\n$$d=\\sqrt{4^2-(2\\sqrt{3})^2}=\\sqrt{16-12}=2$$\n따라서\n$$\\dfrac{|3\\cdot 2-4(-1)+k|}{\\sqrt{3^2+(-4)^2}}=2 \\implies |10+k|=10$$\n$10+k=10$에서 $k=0$, $10+k=-10$에서 $k=-20$이므로 모든 실수 $k$의 값의 합은 $-20$이다.",
    "questionPlan": {
      "reason": "현의 길이가 주어진 원과 미지 상수항 직선의 위치 관계에서 상수 k의 합을 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "피타고라스 정리로 중심-직선 거리 d=2를 구한 뒤 절댓값 방정식을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 직선과의 현의 길이 계산을 역설계하여 현의 길이 $4\\sqrt{3}$을 만드는 직선 상수 $k$의 합을 구하게 했다.",
    "primaryMethod": "현의 길이 $4\\sqrt{3}$과 반지름 $4$에서 중심-직선 거리 $d=2$를 구한다.",
    "decisiveStep": "거리 식 $|10+k|=10$에서 $k=0, -20$의 합 $-20$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-220",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "벤다이어그램",
      "집합의 연산"
    ],
    "content": "다음 벤다이어그램의 색칠한 부분을 나타내는 집합과 항상 같은 집합은? [3.9점]",
    "choices": [
      "$(A-C)\\cup(B-C)$",
      "$(A\\cup B)-(A\\cap C)$",
      "$A\\cup(B-C)$",
      "$(A\\cap B)-C$",
      "$A-(B\\cup C)$"
    ],
    "answer": "①",
    "solution": "주어진 벤다이어그램에서 색칠한 부분은 두 집합 $A, B$의 합집합에서 집합 $C$에 속하는 부분을 제외한 영역인 $(A\\cup B)-C$이다.\n드모르간의 법칙과 분배법칙을 이용하면\n$$(A\\cup B)-C=(A\\cup B)\\cap C^c=(A\\cap C^c)\\cup(B\\cap C^c)=(A-C)\\cup(B-C)$$\n따라서 색칠한 부분을 나타내는 집합과 항상 같은 것은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "set-diagram-figure-v1",
      "planPath": "25_순천고_2학기_중간_고1_유사2_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "색칠된 영역 (A∪B)-C에 분배법칙을 적용해 동치식을 찾는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "색칠 영역을 $(A\\cup B)-C$로 바꾸고 분배법칙으로 변환된 $(A-C)\\cup(B-C)$를 고르게 했다.",
    "primaryMethod": "색칠한 영역이 $(A\\cup B)-C$임을 읽는다.",
    "decisiveStep": "$(A\\cup B)\\cap C^c=(A\\cap C^c)\\cup(B\\cap C^c)=(A-C)\\cup(B-C)$로 변형한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_순천고_2학기_중간_고1_유사2/q11-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "정점을 지나는 직선",
      "거리의 최댓값",
      "삼각형의 넓이"
    ],
    "content": "점 $P(1, 1)$과 직선 $(k+2)x+(k-1)y-2k-7=0$ 사이의 거리가 최대일 때의 직선을 $l$이라 하자. 직선 $l$과 $x$축, $y$축으로 둘러싸인 삼각형의 넓이는? [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "주어진 직선의 방정식을 $k$에 대하여 정리하면\n$$k(x+y-2)+(2x-y-7)=0$$\n$x+y-2=0$과 $2x-y-7=0$을 연립하여 풀면 $x=3, y=-1$이므로 이 직선은 실수 $k$의 값에 관계없이 항상 점 $Q(3, -1)$을 지난다.\n점 $P(1, 1)$과 점 $Q(3, -1)$을 지나는 직선 $PQ$의 기울기는 $\\dfrac{-1-1}{3-1}=-1$이다.\n점 $P$와 직선 사이의 거리가 최대가 되려면 직선 $l$이 점 $Q(3, -1)$을 지나면서 직선 $PQ$에 수직이어야 하므로 직선 $l$의 기울기는 $1$이다.\n따라서 직선 $l$의 방정식은 $y+1=1\\cdot(x-3) \\implies y=x-4$이다.\n직선 $l$의 $x$절편은 $4$, $y$절편은 $-4$이므로 구하는 삼각형의 넓이는 $\\dfrac{1}{2}\\times 4\\times 4=8$이다.",
    "questionPlan": {
      "reason": "k에 대한 항등식으로 정점을 찾고 한 점으로부터의 거리 최대 조건으로 직선 l을 구해 삼각형 넓이를 구하는 순수 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정점 Q 결정 후 수직 직선 방정식과 절편 넓이 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준점을 원점에서 $P(1,1)$로 옮기고 직선의 정점 $Q(3,-1)$과의 수직 조건으로 직선 $l$을 찾게 했다.",
    "primaryMethod": "$k$에 대해 정리해 정점 $Q(3,-1)$을 구하고 $PQ$에 수직인 기울기 $1$을 구한다.",
    "decisiveStep": "직선 $l: y=x-4$의 두 절편 $4, -4$로 삼각형 넓이 $8$을 계산한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-216",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "집합의 연산 법칙",
      "보기"
    ],
    "content": "전체집합 $U$의 세 부분집합 $A, B, C$에 대하여 &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? [4.2점]<div class=\"note-box\"><div style=\"text-align:center;font-weight:600;margin-bottom:4px;\">&lt;보기&gt;</div>ㄱ. $(A\\cup B)-B=A-B$<br>ㄴ. $(A-B)-C=A-(B\\cap C)$<br>ㄷ. $A-(B-C)=(A-B)\\cup(A\\cap C)$</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "집합의 연산 법칙을 이용해 각 보기의 참, 거짓을 판별한다.\nㄱ. $(A\\cup B)-B=(A\\cup B)\\cap B^c=(A\\cap B^c)\\cup(B\\cap B^c)=A\\cap B^c=A-B$이므로 항상 옳다.\nㄴ. $(A-B)-C=(A\\cap B^c)\\cap C^c=A\\cap(B^c\\cap C^c)=A\\cap(B\\cup C)^c=A-(B\\cup C)$이므로 일반적으로 $A-(B\\cap C)$와 같지 않다. (거짓)\nㄷ. $A-(B-C)=A\\cap(B\\cap C^c)^c=A\\cap(B^c\\cup C)=(A\\cap B^c)\\cup(A\\cap C)=(A-B)\\cup(A\\cap C)$이므로 항상 옳다.\n따라서 항상 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "차집합 성질과 드모르간 법칙, 분배법칙으로 세 집합 연산 등식의 항등 여부를 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교집합과 여집합 표기로 전환한 뒤 연산 법칙 적용만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 보기 모두 차집합과 드모르간·분배법칙이 결합된 새로운 등식으로 교체했다.",
    "primaryMethod": "모든 차집합 $X-Y$를 $X\\cap Y^c$로 고쳐 연산 법칙을 적용한다.",
    "decisiveStep": "ㄴ이 $A-(B\\cup C)$임을 밝혀 거짓으로 판별하고 ㄱ, ㄷ만 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "배수의 집합",
      "약수와 배수",
      "포함 관계"
    ],
    "content": "자연수 $n$의 양의 배수를 원소로 하는 집합을 $A_n$이라 하자. $(A_6\\cap A_9)\\subseteq A_n$이고 $A_n\\subseteq(A_3\\cup A_6)$을 만족시키는 모든 자연수 $n$의 값의 합은? [4.2점]",
    "choices": [
      "$27$",
      "$36$",
      "$42$",
      "$45$",
      "$54$"
    ],
    "answer": "②",
    "solution": "$A_6\\cap A_9$는 $6$과 $9$의 공배수의 집합이므로 최소공배수 $18$의 배수의 집합 $A_{18}$과 같다.\n또 $6$은 $3$의 배수이므로 $A_6\\subset A_3$이고, 따라서 $A_3\\cup A_6=A_3$이다.\n주어진 조건은 $A_{18}\\subset A_n\\subset A_3$이므로\n$n$은 $18$의 약수이면서 동시에 $3$의 배수이어야 한다.\n$18$의 약수 $1, 2, 3, 6, 9, 18$ 중 $3$의 배수는 $3, 6, 9, 18$이다.\n따라서 구하는 모든 자연수 $n$의 값의 합은 $3+6+9+18=36$이다.",
    "questionPlan": {
      "reason": "배수 집합의 교집합·합집합 포함 관계로부터 조건을 만족하는 자연수들의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최소공배수와 포함 관계 정리를 통해 $A_18⊂A_n⊂A_3$ 조건으로 약수·배수 필터링하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포함 방향을 역전시켜 $A_{18}\\subset A_n\\subset A_3$ 구조를 만들고 $18$의 약수 중 $3$의 배수 합을 구하게 했다.",
    "primaryMethod": "$A_6\\cap A_9=A_{18}$과 $A_3\\cup A_6=A_3$을 구한다.",
    "decisiveStep": "$A_{18}\\subset A_n\\subset A_3$에서 $18$의 약수이자 $3$의 배수인 $3,6,9,18$의 합 $36$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-235",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "평행이동",
      "접하는 원",
      "최댓값"
    ],
    "content": "원 $x^2+y^2+4x-2y+1=0$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 원이 $y$축과 직선 $y=x$에 동시에 접할 때, 두 실수 $a, b$에 대하여 $a+b$의 최댓값은? [4.5점]",
    "choices": [
      "$1+2\\sqrt{2}$",
      "$2+2\\sqrt{2}$",
      "$3+2\\sqrt{2}$",
      "$4+2\\sqrt{2}$",
      "$5+2\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "원 $x^2+y^2+4x-2y+1=0$을 표준형으로 고치면 $(x+2)^2+(y-1)^2=4$이므로 중심은 $(-2, 1)$, 반지름의 길이는 $2$이다.\n이 원을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 원의 중심을 $(p, q)$라 하면 $p=a-2$, $q=b+1$이다.\n이동한 원이 $y$축과 직선 $y=x$에 동시에 접하므로 반지름 $2$에 대하여\n$$|p|=2, \\quad \\dfrac{|p-q|}{\\sqrt{2}}=2$$\n따라서 $p=\\pm 2$이고 $|p-q|=2\\sqrt{2}$, 즉 $q=p\\pm 2\\sqrt{2}$이다.\n$a+b=(p+2)+(q-1)=p+q+1$이 최대가 되려면 $p=2$이고 $q=2+2\\sqrt{2}$이어야 하므로\n$a+b$의 최댓값은 $2+(2+2\\sqrt{2})+1=5+2\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "평행이동한 원이 y축과 직선 y=x에 동시에 접할 조건에서 이동량 합의 최댓값을 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이동된 중심 좌표를 (p,q)로 치환해 접선 조건으로부터 최댓값을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접하는 축을 $y$축으로 바꾸고 목표를 $a+b$의 최댓값으로 전환해 두 부호 선택을 모두 확인하게 했다.",
    "primaryMethod": "이동된 중심 $(p,q)=(a-2,b+1)$이 $|p|=2$, $|p-q|=2\\sqrt{2}$를 만족함을 세운다.",
    "decisiveStep": "$a+b=p+q+1$이 최대가 되는 $p=2, q=2+2\\sqrt{2}$를 택해 $5+2\\sqrt{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-226",
    "problemTypeKey": "PT_MOVE_CIRCLE_TRANSLATION",
    "templateKey": "TT_CIRCLE_TRANSLATION_CENTER"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "두 원의 교점",
      "공통현의 길이",
      "직각삼각형 외접원"
    ],
    "content": "두 점 $O(0, 0)$, $A(10, 0)$과 원 $C_1: (x-5)^2+(y-5)^2=10$ 위의 점 $P$에 대하여 $\\angle APO=90^\\circ$일 때, 직각삼각형 $APO$의 외접원을 $C_2$라 하자. 두 원 $C_1$과 $C_2$의 두 교점 $P, Q$ 사이의 거리는? [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$\\angle APO=90^\\circ$이므로 직각삼각형 $APO$의 외접원 $C_2$는 선분 $OA$를 지름으로 하는 원이다.\n따라서 $C_2$의 중심은 $(5, 0)$, 반지름의 길이는 $5$이므로 방정식은\n$$(x-5)^2+y^2=25 \\implies x^2-10x+y^2=0$$\n한편 원 $C_1$의 방정식을 전개하면 $x^2-10x+y^2-10y+40=0$이다.\n두 원 $C_1, C_2$의 공통현 $PQ$를 포함하는 직선의 방정식은 두 식을 변끼리 빼서 얻으므로\n$$-10y+40=0 \\implies y=4$$\n원 $C_2$의 중심 $(5, 0)$에서 직선 $y=4$까지의 거리는 $4$이고 $C_2$의 반지름의 길이가 $5$이므로\n$$\\overline{PQ}=2\\sqrt{5^2-4^2}=2\\cdot 3=6$$",
    "questionPlan": {
      "reason": "직각삼각형 외접원의 성질로 원 C2를 정하고 두 원의 공통현 길이를 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 원 방정식의 차로 공통현 직선 y=4를 구한 뒤 피타고라스 정리로 현 길이를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 $C_1$과 $OA$를 재설계하여 공통현이 $y=4$로 깔끔하게 나오도록 하고 반지름 $5$와의 직각삼각형으로 현 길이를 구하게 했다.",
    "primaryMethod": "$\\angle APO=90^\\circ$에서 $C_2$가 $(x-5)^2+y^2=25$임을 파악한다.",
    "decisiveStep": "두 원 식을 빼서 공통현 $y=4$를 구하고 $\\overline{PQ}=2\\sqrt{5^2-4^2}=6$을 계산한다.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-224",
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": null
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "극선의 방정식",
      "접점 좌표의 합"
    ],
    "content": "점 $A(2, 13)$에서 원 $(x-2)^2+(y-3)^2=16$에 그은 두 접선의 접점을 각각 $P, Q$라 할 때, 두 점 $P, Q$의 $y$좌표의 합은? [4.5점]",
    "choices": [
      "$\\dfrac{38}{5}$",
      "$\\dfrac{42}{5}$",
      "$\\dfrac{44}{5}$",
      "$\\dfrac{46}{5}$",
      "$\\dfrac{48}{5}$"
    ],
    "answer": "④",
    "solution": "접점 $P(x_1, y_1)$, $Q(x_2, y_2)$에서의 접선의 방정식은 각각\n$$(x_1-2)(x-2)+(y_1-3)(y-3)=16, \\quad (x_2-2)(x-2)+(y_2-3)(y-3)=16$$\n두 접선이 모두 점 $A(2, 13)$을 지나므로 대입하면\n$$(x_1-2)(2-2)+(y_1-3)(13-3)=16 \\implies 10(y_1-3)=16 \\implies y_1=\\dfrac{23}{5}$$\n같은 방법으로 $y_2=\\dfrac{23}{5}$이다.\n따라서 두 점 $P, Q$의 $y$좌표의 합은 $\\dfrac{23}{5}+\\dfrac{23}{5}=\\dfrac{46}{5}$이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 두 접선의 접점을 지나는 극선 성질을 이용해 두 접점 y좌표의 합을 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 접선 방정식에 외부 점 A를 대입해 두 접점의 y좌표를 직접 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심과 같은 $x$좌표를 갖는 점 $A(2,13)$을 설정해 극선이 수평선이 되도록 하고 두 접점 $y$좌표의 합을 묻게 했다.",
    "primaryMethod": "접점 $P, Q$에서의 접선이 모두 $A(2,13)$을 지남을 이용해 $10(y-3)=16$을 얻는다.",
    "decisiveStep": "$y_1=y_2=\\dfrac{23}{5}$에서 두 $y$좌표의 합 $\\dfrac{46}{5}$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "단답형 1",
    "displayNo": "단답형 1",
    "sourceOrdinal": 18,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "단답형",
      "무게중심",
      "점과 직선 사이의 거리"
    ],
    "content": "서답형 1. (단답형)<br>삼각형 $ABC$의 무게중심 $G$의 좌표가 $(2, -1)$이고, 직선 $BC$의 방정식이 $2x+y-8=0$이다. 점 $A$에서 직선 $BC$에 내린 수선의 발을 $H$라 할 때, 선분 $AH$의 길이는 $a\\sqrt{5}$이다. 유리수 $a$에 대하여 $5a$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$15$",
    "solution": "변 $BC$의 중점을 $M$이라 하면 무게중심 $G$는 선분 $AM$을 $2:1$로 내분한다.\n따라서 점 $A$에서 직선 $BC$까지의 거리 $\\overline{AH}$는 무게중심 $G$에서 직선 $BC$까지의 거리의 $3$배이다.\n점 $G(2, -1)$과 직선 $2x+y-8=0$ 사이의 거리는\n$$\\dfrac{|2\\cdot 2+(-1)-8|}{\\sqrt{2^2+1^2}}=\\dfrac{|-5|}{\\sqrt{5}}=\\sqrt{5}$$\n그러므로 $\\overline{AH}=3\\sqrt{5}$이고 $a=3$이다.\n따라서 $5a=5\\cdot 3=15$이다.",
    "questionPlan": {
      "reason": "삼각형 무게중심이 중선을 2:1로 내분하는 성질을 이용해 꼭짓점에서 대변까지의 거리를 구하는 순수 도형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심에서 직선 BC까지의 거리 계산 후 3배 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 무게중심 좌표를 바꾸고 $a\\sqrt{5}$ 형태로 정리해 $5a$를 구하게 했다.",
    "primaryMethod": "무게중심 $G$에서 직선 $BC$까지의 거리가 $\\overline{AH}$의 $\\dfrac{1}{3}$임을 파악한다.",
    "decisiveStep": "$G(2,-1)$과 $2x+y-8=0$의 거리 $\\sqrt{5}$의 $3$배에서 $a=3$, $5a=15$를 구한다.",
    "crossConceptKeys": [
      "CC_CENTROID"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-215",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "단답형 2",
    "displayNo": "단답형 2",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-INTERSECTION",
    "conceptClusterKey": "H22-C2-03-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "단답형",
      "원과 직선의 교점",
      "이차방정식 근과 계수의 관계"
    ],
    "content": "서답형 2. (단답형)<br>원 $x^2+y^2-4x+6y-12=0$의 내부의 점 $A(1, 1)$을 지나는 직선 $y-1=m(x-1)$이 원과 만나는 두 점을 $P, Q$라 할 때, $\\overline{AP}\\cdot\\overline{AQ}$의 값을 구하시오. (단, $m$은 실수이다.) [5점]",
    "choices": [],
    "answer": "$8$",
    "solution": "직선 $y-1=m(x-1)$, 즉 $y=m(x-1)+1$을 원의 방정식 $(x-2)^2+(y+3)^2=25$에 대입하고 $x-1=t$라 놓으면\n$$(t-1)^2+(mt+4)^2=25 \\implies (1+m^2)t^2+(8m-2)t-8=0$$\n두 점 $P, Q$에 대응하는 $t$의 값을 각각 $t_1, t_2$라 하면 이차방정식의 근과 계수의 관계에 의하여 $t_1 t_2=-\\dfrac{8}{1+m^2}$이다.\n한편 점 $A(1, 1)$에서 점 $P(1+t_1, 1+mt_1)$, $Q(1+t_2, 1+mt_2)$까지의 거리는 각각 $\\overline{AP}=\\sqrt{1+m^2}|t_1|$, $\\overline{AQ}=\\sqrt{1+m^2}|t_2|$이므로\n$$\\overline{AP}\\cdot\\overline{AQ}=(1+m^2)|t_1 t_2|=(1+m^2)\\cdot\\dfrac{8}{1+m^2}=8$$",
    "questionPlan": {
      "reason": "원 내부의 정점 A(1,1)을 지나는 임의의 직선과 원의 두 교점까지의 거리 곱을 구하는 순수 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 매개변수 치환 후 이차방정식 근과 계수의 관계 적용만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준점을 원점 $O$에서 원 내부의 점 $A(1,1)$로 옮겨 평행이동 치환과 근과 계수의 관계를 결합하게 했다.",
    "primaryMethod": "$x-1=t, y=1+mt$를 $(x-2)^2+(y+3)^2=25$에 대입해 $t$에 대한 이차방정식을 세운다.",
    "decisiveStep": "$t_1 t_2=-\\dfrac{8}{1+m^2}$에서 $\\overline{AP}\\cdot\\overline{AQ}=(1+m^2)|t_1 t_2|=8$을 계산한다.",
    "crossConceptKeys": [
      "CC_VIETA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-220",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "단답형 3",
    "displayNo": "단답형 3",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "단답형",
      "약수의 집합",
      "부분집합의 개수"
    ],
    "content": "서답형 3. (단답형)<br>집합 $A$를 $72$의 양의 약수 전체의 집합, 집합 $B$를 $48$의 양의 약수 전체의 집합이라 하자. 다음 조건을 만족시키는 집합 $X$의 개수를 구하시오. [5점]<div class=\"note-box\">(가) $X\\subset A$<br>(나) $(A\\cap B)\\subset X$<br>(다) $X\\ne A$이고 $X\\ne A\\cap B$이다.</div>",
    "choices": [],
    "answer": "$14$",
    "solution": "$72=2^3\\times 3^2$이므로 집합 $A$의 원소의 개수는 $(3+1)(2+1)=12$이다.\n$A\\cap B$는 $72$와 $48$의 공약수, 즉 최대공약수 $24=2^3\\times 3$의 양의 약수 전체의 집합이므로\n$$n(A\\cap B)=(3+1)(1+1)=8$$\n조건 (가), (나)에서 $(A\\cap B)\\subset X\\subset A$이므로 이를 만족시키는 집합 $X$의 개수는 $2^{12-8}=2^4=16$이다.\n조건 (다)에서 $X=A$와 $X=A\\cap B$인 $2$가지 경우를 제외해야 하므로 구하는 집합 $X$의 개수는 $16-2=14$이다.",
    "questionPlan": {
      "reason": "두 자연수의 양의 약수 집합과 공약수 집합 사이의 부분집합 X 중 양 끝 집합을 제외한 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수분해로 원소 개수를 구한 뒤 $2^{n(A)-n(A∩B)}-2$ 계산만으로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 개수를 $72, 48$의 약수로 확장하고 양 끝 집합 $A, A\\cap B$를 모두 제외하는 조건을 적용했다.",
    "primaryMethod": "$72$의 약수 $12$개와 최대공약수 $24$의 약수 $8$개를 소인수분해로 구한다.",
    "decisiveStep": "$2^{12-8}=16$에서 $X=A$와 $X=A\\cap B$ 두 개를 빼 $14$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "서술형",
      "수선의 발",
      "직선에 대한 대칭이동"
    ],
    "content": "서답형 4. (서술형)<br>점 $A(-1, 4)$에서 직선 $l: 2x+y-7=0$에 내린 수선의 발을 $H(a, b)$, 점 $A$를 직선 $l$에 대하여 대칭이동한 점을 $A'(p, q)$라 할 때, $a+b+p+q$의 값을 구하는 풀이과정과 답을 서술하시오. [6점]",
    "choices": [],
    "answer": "$15$",
    "solution": "직선 $l: 2x+y-7=0$의 기울기가 $-2$이므로 직선 $AH$의 기울기는 $\\dfrac{1}{2}$이다.\n점 $A(-1, 4)$를 지나고 기울기가 $\\dfrac{1}{2}$인 직선 $AH$의 방정식은\n$$y-4=\\dfrac{1}{2}(x+1) \\implies x-2y+9=0$$\n두 직선 $2x+y-7=0$과 $x-2y+9=0$을 연립하여 풀면 $x=1, y=5$이므로 수선의 발은 $H(1, 5)$이다. 즉, $a=1, b=5$이다.\n한편 점 $H(1, 5)$는 선분 $AA'$의 중점이므로\n$$\\dfrac{-1+p}{2}=1 \\implies p=3, \\quad \\dfrac{4+q}{2}=5 \\implies q=6$$\n따라서 $a+b+p+q=1+5+3+6=15$이다.",
    "questionPlan": {
      "reason": "점에서 직선에 내린 수선의 발과 직선 대칭점 좌표를 구해 합을 계산하는 순수 직선 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 직선 연립으로 수선의 발 H를 구한 뒤 중점 공식으로 대칭점 A'을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 $c$ 대신 직선 $l$에 대한 대칭이동 점 $A'(p,q)$까지 연결하여 수선의 발 중점 성질을 서술하게 했다.",
    "primaryMethod": "수직 직선 $x-2y+9=0$과 $l$을 연립해 수선의 발 $H(1,5)$를 구한다.",
    "decisiveStep": "$H$가 $AA'$의 중점임을 이용해 $A'(3,6)$을 구하고 $a+b+p+q=15$를 계산한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES",
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원 밖의 점 접선",
      "축에 접하는 원"
    ],
    "content": "서답형 5. (서술형)<br>점 $(7, 0)$에서 원 $(x-2)^2+(y-3)^2=9$에 그은 두 접선을 구하려고 한다. 다음 물음에 답하시오. [7점]<br><br>(1) 주어진 원이 어느 좌표축에 접하는지 밝히고, 그 이유를 서술하시오. [2점]<br>(2) 점 $(7, 0)$을 지나고 기울기가 $m$인 직선의 방정식을 일반형으로 쓰시오. [2점]<br>(3) 원의 중심과 접선 사이의 거리가 반지름의 길이와 같음을 이용하여 기울기 $m$과 두 접선의 방정식을 모두 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $x$축 (중심의 $y$좌표의 절댓값이 반지름의 길이 $3$과 같음) (2) $mx-y-7m=0$ (3) $m=0$ 또는 $m=-\\dfrac{15}{8}$, 두 접선: $y=0$, $15x+8y-105=0$",
    "solution": "(1) 원 $(x-2)^2+(y-3)^2=9$의 중심은 $(2, 3)$이고 반지름의 길이는 $3$이다. 중심의 $y$좌표의 절댓값 $|3|=3$이 반지름의 길이와 같으므로 주어진 원은 $x$축에 접한다.\n(2) 점 $(7, 0)$을 지나고 기울기가 $m$인 직선의 방정식은 $y=m(x-7)$이므로 일반형으로 쓰면\n$$mx-y-7m=0$$\n(3) 원의 중심 $(2, 3)$에서 직선 $mx-y-7m=0$까지의 거리가 반지름의 길이 $3$과 같으므로\n$$\\dfrac{|2m-3-7m|}{\\sqrt{m^2+1}}=3 \\implies |-5m-3|=3\\sqrt{m^2+1}$$\n양변을 제곱하면\n$$25m^2+30m+9=9m^2+9 \\implies 16m^2+30m=0 \\implies m(16m+30)=0$$\n따라서 $m=0$ 또는 $m=-\\dfrac{15}{8}$이다.\n$m=0$일 때 접선은 $y=0$($x$축)이고, $m=-\\dfrac{15}{8}$일 때 접선은 $-\\dfrac{15}{8}x-y+\\dfrac{105}{8}=0$, 즉 $15x+8y-105=0$이다.",
    "questionPlan": {
      "reason": "축에 접하는 원의 외부 점에서 그은 두 접선의 방정식을 단계적으로 유도하는 순수 원 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원의 축 접선 판별 후 점-직선 거리=반지름 방정식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접하는 축을 $x$축으로 바꾸고 외부 점 $(7,0)$에서 $m=0$을 포함한 두 접선식을 모두 구하도록 했다.",
    "primaryMethod": "중심 $(2,3)$의 $y$좌표 절댓값이 반지름 $3$과 같아 $x$축에 접함을 밝힌다.",
    "decisiveStep": "점 $(2,3)$과 $mx-y-7m=0$ 사이 거리가 $3$임에서 $m=0, -\\dfrac{15}{8}$을 구해 두 접선을 적는다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-222",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "서술형",
      "유한집합 원소의 개수",
      "최댓값과 최솟값"
    ],
    "content": "서답형 6. (서술형)<br>어느 학교 학생을 대상으로 두 체험 활동 $A, B$의 신청 여부를 조사한 결과가 다음과 같을 때, $A$와 $B$를 모두 신청한 학생 수의 최댓값과 최솟값의 합을 구하는 풀이과정과 답을 서술하시오. [7점]<div class=\"note-box\">(가) 전체 조사 대상 학생은 $45$명이다.<br>(나) $A$를 신청한 학생은 $28$명, $B$를 신청한 학생은 $23$명이다.<br>(다) $A$만 신청하거나 $B$만 신청한 학생은 $35$명 이하이다.</div>",
    "choices": [],
    "answer": "$31$",
    "solution": "전체 학생 집합을 $U$, 체험 활동 $A, B$를 신청한 학생 집합을 각각 $A, B$라 하면\n$$n(U)=45, \\quad n(A)=28, \\quad n(B)=23$$\n$A$와 $B$를 모두 신청한 학생 수를 $x=n(A\\cap B)$라 하자.\n$n(A\\cup B)=n(A)+n(B)-x=28+23-x=51-x$이고 $n(A\\cup B)\\le n(U)=45$이므로\n$$51-x\\le 45 \\implies x\\ge 6$$\n또한 $x=n(A\\cap B)\\le n(B)=23$이므로 기본적으로 $6\\le x\\le 23$이다.\n한편 조건 (다)에서 $A$만 신청하거나 $B$만 신청한 학생 수는 $n(A-B)+n(B-A)$이므로\n$$n(A-B)+n(B-A)=(28-x)+(23-x)=51-2x\\le 35$$\n$$2x\\ge 16 \\implies x\\ge 8$$\n두 부등식 $6\\le x\\le 23$과 $x\\ge 8$을 동시에 만족시키는 범위는 $8\\le x\\le 23$이다.\n따라서 $A$와 $B$를 모두 신청한 학생 수의 최댓값은 $23$, 최솟값은 $8$이므로 그 합은 $23+8=31$이다.",
    "questionPlan": {
      "reason": "전체 인원과 두 집합 크기, 대칭차집합 상한 조건으로부터 교집합 크기의 최댓값과 최솟값 합을 구하는 순수 집합 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합집합 상한과 대칭차집합 부등식을 연립해 교집합 범위 8≤x≤23을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합 크기 대신 전체 인원 $45$명 조건을 주고 교집합 $n(A\\cap B)$의 최대·최소 합을 구하도록 목표를 전환했다.",
    "primaryMethod": "$n(A\\cup B)\\le 45$와 $n(A\\cap B)\\le 23$에서 기본 범위 $6\\le x\\le 23$을 구한다.",
    "decisiveStep": "대칭차집합 조건 $51-2x\\le 35 \\implies x\\ge 8$과 결합해 $8\\le x\\le 23$, 합 $31$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  }
];
