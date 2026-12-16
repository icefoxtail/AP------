window.examTitle = "26_매산여고_2학기_중간_고1_유사5";
window.examDisplayTitle = "2026 매산여고 2학기 중간고사 고1 수학 유사5";
window.examMeta = {
  "stem": "26_매산여고_2학기_중간_고1_유사5",
  "sourceArchiveFile": "original/high/h1/2mid/26_매산여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 5,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    3,
    5,
    1,
    4,
    2,
    2,
    4,
    3,
    5,
    1,
    1,
    3,
    2,
    4,
    1,
    2,
    5,
    3,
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
    "points": 3.4,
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
      "차집합",
      "합집합",
      "원소의 합"
    ],
    "content": "두 집합 $A=\\{2,5,9,12\\}$, $B=\\{5,8,12,15\\}$에 대하여 집합 $(A-B)\\cup(B-A)$의 모든 원소의 합은? [3.4점]",
    "choices": [
      "$26$",
      "$28$",
      "$30$",
      "$32$",
      "$34$"
    ],
    "answer": "⑤",
    "solution": "두 집합 $A=\\{2,5,9,12\\}$, $B=\\{5,8,12,15\\}$에 대하여 $A-B=\\{2,9\\}$, $B-A=\\{8,15\\}$이다.\n따라서 $(A-B)\\cup(B-A)=\\{2,8,9,15\\}$이므로 모든 원소의 합은 $2+8+9+15=34$이다.",
    "questionPlan": {
      "reason": "두 유한집합의 대칭차집합의 원소 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차집합 $A-B$와 $B-A$를 각각 구해 합산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $A-B$에서 대칭차집합 $(A-B)\\cup(B-A)$의 원소 합으로 구조를 확장했다.",
    "primaryMethod": "$A-B=\\{2,9\\}$와 $B-A=\\{8,15\\}$를 각각 구한다.",
    "decisiveStep": "합집합 $\\{2,8,9,15\\}$의 원소를 모두 더해 $34$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "삼각형의 무게중심",
      "좌표 역산"
    ],
    "content": "세 점 $A(-4,3)$, $B(6,a)$, $C(b,-7)$을 꼭짓점으로 하는 삼각형 $ABC$의 무게중심이 $G(1,2)$일 때, 실수 $a, b$에 대하여 $a-b$의 값은? [3.4점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "삼각형 $ABC$의 무게중심이 $G(1,2)$이므로\n$$\\dfrac{-4+6+b}{3}=1 \\implies 2+b=3 \\implies b=1$$\n$$\\dfrac{3+a+(-7)}{3}=2 \\implies a-4=6 \\implies a=10$$\n따라서 $a-b=10-1=9$이다.",
    "questionPlan": {
      "reason": "무게중심 좌표를 이용해 꼭짓점의 미지수를 역산하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "무게중심 공식에 대입해 일차방정식을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표와 무게중심을 새로 설정하고 $a+b$ 대신 $a-b$를 구하게 했다.",
    "primaryMethod": "무게중심 공식으로 $b=1$과 $a=10$을 각각 구한다.",
    "decisiveStep": "$a-b=10-1=9$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-208",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "선분의 외분점",
      "좌표 역산"
    ],
    "content": "두 점 $A(2,a)$, $B(b,-3)$에 대하여 선분 $AB$를 $3:1$로 외분하는 점을 $Q(5,-6)$이라 할 때, $a+b$의 값은? (단, $a, b$는 상수이다.) [3.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$를 $3:1$로 외분하는 점의 좌표가 $(5,-6)$이므로\n$$\\dfrac{3b-1\\cdot 2}{3-1}=5 \\implies 3b-2=10 \\implies b=4$$\n$$\\dfrac{3\\cdot(-3)-1\\cdot a}{3-1}=-6 \\implies -9-a=-12 \\implies a=3$$\n따라서 $a+b=3+4=7$이다.",
    "questionPlan": {
      "reason": "외분점의 좌표를 이용해 양 끝점의 미지수를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "외분점 공식을 역으로 적용해 일차방정식을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점을 외분점($3:1$)으로 전환해 외분점 부호 처리를 확인하게 했다.",
    "primaryMethod": "외분점 공식에 $(5,-6)$을 대입해 $b=4$, $a=3$을 구한다.",
    "decisiveStep": "$a+b=3+4=7$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-207",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-LINE_EQUATION",
    "conceptClusterKey": "H22-C2-02-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "직선의 방정식",
      "두 점을 지나는 직선"
    ],
    "content": "두 점 $(-1,4)$, $(3,-4)$를 지나는 직선의 방정식을 $y=ax+b$라 할 때, $a^2+b^2$의 값은? (단, $a, b$는 상수이다.) [3.6점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "①",
    "solution": "두 점 $(-1,4)$, $(3,-4)$를 지나는 직선의 기울기 $a$는\n$$a=\\dfrac{-4-4}{3-(-1)}=\\dfrac{-8}{4}=-2$$\n점 $(-1,4)$를 지나므로 $y-4=-2(x+1) \\implies y=-2x+2$이다.\n따라서 $a=-2$, $b=2$이므로 $a^2+b^2=(-2)^2+2^2=8$이다.",
    "questionPlan": {
      "reason": "두 점을 지나는 직선의 기울기와 $y$절편을 구해 제곱의 합을 계산하는 순수 직선 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점 기울기 공식과 직선의 방정식 정리만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 기울기를 갖는 두 점을 설정하고 일차결합 대신 $a^2+b^2$을 구하게 했다.",
    "primaryMethod": "기울기 $a=-2$를 구하고 직선 $y=-2x+2$에서 $b=2$를 구한다.",
    "decisiveStep": "$a^2+b^2=(-2)^2+2^2=8$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-211",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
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
      "원소와 집합",
      "부분집합",
      "포함 관계"
    ],
    "content": "집합 $A=\\{\\varnothing,2,\\{3\\},\\{2,3\\}\\}$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [3.7점]<br>&lt;보기&gt;<br>ㄱ. $\\varnothing\\subset A$<br>ㄴ. $\\{2\\}\\in A$<br>ㄷ. $\\{3\\}\\in A$<br>ㄹ. $\\{2,\\{3\\}\\}\\subset A$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $2$, $\\{3\\}$, $\\{2,3\\}$의 $4$개이다.\nㄱ. 공집합은 모든 집합의 부분집합이므로 $\\varnothing\\subset A$이다. (참)\nㄴ. $\\{2\\}$는 $A$의 원소가 아니므로 $\\{2\\}\\in A$는 거짓이다. (거짓)\nㄷ. $\\{3\\}$은 $A$의 원소이므로 $\\{3\\}\\in A$이다. (참)\nㄹ. $2\\in A$이고 $\\{3\\}\\in A$이므로 $\\{2,\\{3\\}\\}\\subset A$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "reason": "원소로 집합을 포함하는 집합 $A$에 대해 $\\in$과 $\\subset$ 기호의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 $A$의 원소 목록을 기준으로 각 포함 관계를 판정하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 구성을 바꾸고 $\\{2,\\{3\\}\\}\\subset A$와 같은 복합 부분집합 판별을 포함시켰다.",
    "primaryMethod": "$A$의 원소가 $\\varnothing, 2, \\{3\\}, \\{2,3\\}$임을 정확히 구분한다.",
    "decisiveStep": "ㄱ, ㄷ, ㄹ이 참이고 ㄴ은 거짓임을 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-233",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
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
      "집합의 원소의 개수",
      "조건제시법"
    ],
    "content": "두 집합 $A=\\{1,3,5,a\\}$, $B=\\{1,2,3\\}$에 대하여 집합 $X=\\{x+y\\mid x\\in A,\\ y\\in B\\}$라 할 때, $n(X)=7$이 되도록 하는 모든 자연수 $a$의 값의 합은? (단, $a\\notin\\{1,3,5\\}$이다.) [3.7점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$x\\in\\{1,3,5\\}$와 $y\\in\\{1,2,3\\}$을 더하여 만들 수 있는 값의 집합은 $\\{2,3,4,5,6,7,8\\}$로 이미 원소가 $7$개이다.\n따라서 $n(X)=7$이 되려면 $x=a$일 때의 합 $\\{a+1,a+2,a+3\\}$이 모두 $\\{2,3,4,5,6,7,8\\}$에 포함되어야 한다.\n즉 $a+1\\ge 2$이고 $a+3\\le 8$이므로 $1\\le a\\le 5$이다.\n$a\\notin\\{1,3,5\\}$인 자연수이므로 가능한 $a$는 $2, 4$이다.\n따라서 모든 자연수 $a$의 값의 합은 $2+4=6$이다.",
    "questionPlan": {
      "reason": "두 집합 원소의 합집합 원소 개수가 $7$이 되도록 하는 자연수 $a$의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "고정 원소로 만들어진 $7$개 원소 집합에 추가 원소가 모두 흡수될 조건을 세우는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 원소가 기존 집합에 모두 포함되도록 하는 모든 자연수 $a$의 합을 구하게 했다.",
    "primaryMethod": "$\\{1,3,5\\}+\\{1,2,3\\}$의 합 집합이 이미 $7$개 원소 $\\{2,3,4,5,6,7,8\\}$임을 확인한다.",
    "decisiveStep": "$\\{a+1,a+2,a+3\\}\\subset\\{2,\\dots,8\\}$에서 $a=2, 4$를 구해 합 $6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-232",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "x축에 접하는 원",
      "사분면"
    ],
    "content": "원 $x^2+y^2+kx-6y+4=0$이 $x$축에 접하고 중심이 제$2$사분면 위에 있을 때, 상수 $k$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "원의 방정식을 표준형으로 변형하면\n$$\\left(x+\\dfrac{k}{2}\\right)^2+(y-3)^2=\\dfrac{k^2}{4}+9-4=\\dfrac{k^2}{4}+5$$\n원의 중심은 $\\left(-\\dfrac{k}{2}, 3\\right)$이고, 이 원이 $x$축에 접하므로 반지름의 길이 $r$은 중심의 $y$좌표의 절댓값인 $3$과 같다.\n따라서 $\\dfrac{k^2}{4}+5=3^2=9 \\implies \\dfrac{k^2}{4}=4 \\implies k^2=16$이다.\n중심이 제$2$사분면 위에 있으므로 $-\\dfrac{k}{2}<0$, 즉 $k>0$에서 $k=4$이다.",
    "questionPlan": {
      "reason": "일반형 원이 $x$축에 접하고 중심이 제2사분면에 있을 때 미정계수를 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형 후 $x$축 접 조건 $r^2=3^2$과 사분면 부호 판별만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접하는 축을 $y$축에서 $x$축으로, 중심 사분면을 제2사분면으로 바꾸어 부호 판정을 하게 했다.",
    "primaryMethod": "표준형에서 중심 $\\left(-\\dfrac{k}{2},3\\right)$을 구하고 $x$축 접 조건 $\\dfrac{k^2}{4}+5=9$를 세운다.",
    "decisiveStep": "제$2$사분면 조건 $-\\dfrac{k}{2}<0$에서 $k=4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-218",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.9,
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
      "대칭이동",
      "삼각형의 둘레 최솟값"
    ],
    "content": "두 점 $A(2,5)$, $B(4,1)$과 $y$축 위의 점 $C$에 대하여 삼각형 $ABC$의 둘레의 길이의 최솟값은? [3.9점]",
    "choices": [
      "$2\\sqrt{5}+2\\sqrt{10}$",
      "$2\\sqrt{5}+2\\sqrt{11}$",
      "$2\\sqrt{5}+4\\sqrt{3}$",
      "$2\\sqrt{5}+2\\sqrt{13}$",
      "$2\\sqrt{5}+2\\sqrt{14}$"
    ],
    "answer": "④",
    "solution": "두 점 $A(2,5)$, $B(4,1)$ 사이의 거리는 $\\overline{AB}=\\sqrt{(4-2)^2+(1-5)^2}=\\sqrt{4+16}=2\\sqrt{5}$이다.\n점 $A(2,5)$를 $y$축에 대하여 대칭이동한 점을 $A'(-2,5)$라 하면 $\\overline{AC}=\\overline{A'C}$이므로\n$$\\overline{AC}+\\overline{BC}=\\overline{A'C}+\\overline{BC}\\ge\\overline{A'B}=\\sqrt{(4-(-2))^2+(1-5)^2}=\\sqrt{36+16}=2\\sqrt{13}$$\n따라서 삼각형 $ABC$의 둘레의 길이의 최솟값은 $2\\sqrt{5}+2\\sqrt{13}$이다.",
    "questionPlan": {
      "reason": "$y$축 위의 동점 $C$에 대하여 삼각형 $ABC$의 둘레 최솟값을 대칭이동으로 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선분 $AB$ 길이와 $y$축 대칭점 $A'B$ 길이의 합 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동점이 움직이는 축을 $x$축에서 $y$축으로 전환해 $y$축 대칭이동 최솟값을 구하게 했다.",
    "primaryMethod": "$\\overline{AB}=2\\sqrt{5}$를 구하고, $A(2,5)$를 $y$축 대칭이동한 $A'(-2,5)$를 잡는다.",
    "decisiveStep": "$\\overline{A'B}=2\\sqrt{13}$을 구해 둘레 최솟값 $2\\sqrt{5}+2\\sqrt{13}$을 계산한다.",
    "crossConceptKeys": [
      "CC_REFLECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-209",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "원 밖의 점에서 그은 접선",
      "근과 계수의 관계"
    ],
    "content": "점 $(-1,4)$에서 원 $(x-3)^2+(y-1)^2=4$에 그은 두 접선의 기울기의 곱은? [4.0점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{7}{12}$"
    ],
    "answer": "③",
    "solution": "점 $(-1,4)$를 지나고 기울기가 $m$인 직선의 방정식은 $y-4=m(x+1)$, 즉 $mx-y+m+4=0$이다.\n원의 중심 $(3,1)$과 이 직선 사이의 거리가 반지름 $2$와 같아야 하므로\n$$\\dfrac{|3m-1+m+4|}{\\sqrt{m^2+1}}=2 \\implies |4m+3|=2\\sqrt{m^2+1}$$\n양변을 제곱하여 정리하면\n$$16m^2+24m+9=4m^2+4 \\implies 12m^2+24m+5=0$$\n판별식 $D/4=144-60>0$이므로 서로 다른 두 접선의 기울기의 곱은 근과 계수의 관계에 의하여 $\\dfrac{5}{12}$이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 원에 그은 두 접선의 기울기의 곱을 근과 계수의 관계로 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 거리 등식 제곱 후 이차방정식의 두 근의 곱 공식으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기의 합 대신 기울기의 곱을 묻고 외부 점과 원의 중심을 새로 설정했다.",
    "primaryMethod": "기울기 $m$인 접선 $mx-y+m+4=0$과 중심 $(3,1)$ 사이 거리가 $2$임을 세운다.",
    "decisiveStep": "$12m^2+24m+5=0$에서 근과 계수의 관계로 곱 $\\dfrac{5}{12}$를 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-222",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "원의 평행이동",
      "원과 직선의 접선"
    ],
    "content": "원 $x^2+(y-2)^2=9$를 $y$축의 방향으로 $k$만큼 평행이동하면 직선 $3x-4y+5=0$과 접할 때, 양수 $k$의 값은? [4.0점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "원 $x^2+(y-2)^2=9$를 $y$축의 방향으로 $k$만큼 평행이동한 원의 중심은 $(0, 2+k)$이고 반지름의 길이는 $3$이다.\n이 원이 직선 $3x-4y+5=0$과 접하므로 중심 $(0, 2+k)$에서 직선까지의 거리가 $3$과 같다.\n$$\\dfrac{|-4(2+k)+5|}{\\sqrt{3^2+(-4)^2}}=3 \\implies |-4k-3|=15 \\implies |4k+3|=15$$\n$k>0$이므로 $4k+3=15 \\implies k=3$이다.",
    "questionPlan": {
      "reason": "원을 $y$축 방향으로 평행이동하여 직선과 접하도록 하는 양수 $k$를 구하는 순수 도형의 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이동된 중심과 직선 사이 거리 등식 풀이만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 방향을 $x$축에서 $y$축 방향으로 전환하고 반지름 $3$인 원과 직선의 접선 조건을 풀게 했다.",
    "primaryMethod": "$y$축 방향으로 $k$만큼 이동한 원의 중심 $(0,2+k)$를 구한다.",
    "decisiveStep": "직선 $3x-4y+5=0$과의 거리 $3$에서 $|4k+3|=15$, 양수 $k=3$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-226",
    "problemTypeKey": "PT_MOVE_CIRCLE_TRANSLATION",
    "templateKey": "TT_CIRCLE_TRANSLATION_CENTER"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "집합의 원소의 개수",
      "교집합의 최댓값과 최솟값"
    ],
    "content": "어느 학급의 학생 $36$명 중 수학을 좋아하는 학생이 $22$명, 과학을 좋아하는 학생이 $19$명이다. 두 과목 중 어느 것도 좋아하지 않는 학생이 $4$명 이상일 때, 두 과목을 모두 좋아하는 학생 수의 최댓값과 최솟값의 합은? [4.1점]",
    "choices": [
      "$28$",
      "$29$",
      "$30$",
      "$31$",
      "$32$"
    ],
    "answer": "①",
    "solution": "전체 학생의 집합을 $U$, 수학을 좋아하는 학생의 집합을 $A$, 과학을 좋아하는 학생의 집합을 $B$라 하면 $n(U)=36, n(A)=22, n(B)=19$이다.\n두 과목을 모두 좋아하지 않는 학생 수 $n((A\\cup B)^C)\\ge 4$이므로 $n(A\\cup B)\\le 36-4=32$이다.\n한편 $n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=41-n(A\\cup B)$이고 $n(A\\cup B)\\ge\\max(22,19)=22$이므로\n$$22\\le n(A\\cup B)\\le 32 \\implies 9\\le n(A\\cap B)\\le 19$$\n따라서 최댓값은 $19$, 최솟값은 $9$이므로 합은 $19+9=28$이다.",
    "questionPlan": {
      "reason": "여집합의 하한 조건이 주어진 두 집합의 교집합 원소 수 최댓값과 최솟값의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합집합 원소 수의 상한·하한을 구한 뒤 교집합 원소 수 범위를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 학생 수와 두 과목 선호 학생 수, 여집합 하한 조건을 새로 설정해 교집합 최대·최소 합을 구하게 했다.",
    "primaryMethod": "$n((A\\cup B)^C)\\ge 4$에서 $n(A\\cup B)\\le 32$임을 구한다.",
    "decisiveStep": "$22\\le n(A\\cup B)\\le 32$에서 $n(A\\cap B)$의 최댓값 $19$와 최솟값 $9$의 합 $28$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-238",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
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
      "원의 종이접기",
      "공통현의 길이",
      "x축에 접하는 원"
    ],
    "content": "원 $x^2+y^2=25$의 일부를 접어 접힌 호가 $x$축 위쪽에서 점 $(2,0)$에서 $x$축에 접하도록 할 때, 접는 선과 원의 두 교점을 $A, B$라 하자. 선분 $AB$의 길이는? [4.1점]",
    "choices": [
      "$\\sqrt{71}$",
      "$6\\sqrt{2}$",
      "$\\sqrt{73}$",
      "$\\sqrt{74}$",
      "$5\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2=25$를 접어서 만든 호는 반지름의 길이가 $5$이고 점 $(2,0)$에서 $x$축에 접하는 원의 일부이므로, 이 원의 중심은 $(2,5)$이고 방정식은\n$$(x-2)^2+(y-5)^2=25 \\implies x^2+y^2-4x-10y+4=0$$\n접는 선 $AB$는 두 원의 공통현이므로 두 원의 방정식을 변변 빼면 직선 $AB$의 방정식은\n$$4x+10y-29=0$$\n원 $x^2+y^2=25$의 중심 $(0,0)$에서 직선 $AB$까지의 거리 $d$는\n$$d=\\dfrac{|-29|}{\\sqrt{4^2+10^2}}=\\dfrac{29}{\\sqrt{116}}=\\dfrac{29}{2\\sqrt{29}}=\\dfrac{\\sqrt{29}}{2}$$\n따라서 선분 $AB$의 길이는 $2\\sqrt{5^2-d^2}=2\\sqrt{25-\\dfrac{29}{4}}=2\\cdot\\dfrac{\\sqrt{71}}{2}=\\sqrt{71}$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "접은 호의 접점과 방향 및 접는 선의 두 끝점을 명시했다."
    },
    "solutionPlan": {
      "reason": "접힌 원의 중심 $(2,5)$를 구해 공통현 방정식과 피타고라스 정리로 현의 길이를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 반지름을 $5$, 접점을 $(2,0)$으로 바꾸어 공통현 $4x+10y-29=0$의 길이 $\\sqrt{71}$을 구하게 했다.",
    "primaryMethod": "접힌 원의 방정식 $(x-2)^2+(y-5)^2=25$를 세우고 두 식을 빼 공통현 $4x+10y-29=0$을 구한다.",
    "decisiveStep": "원점 거리 $d=\\dfrac{\\sqrt{29}}{2}$를 구해 $\\overline{AB}=2\\sqrt{25-d^2}=\\sqrt{71}$을 계산한다.",
    "crossConceptKeys": [
      "CC_COMMON_CHORD",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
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
      "서로소",
      "원소의 개수"
    ],
    "content": "세 집합 $A, B, C$가 다음 조건을 만족시킨다.<br>(가) $n(A\\cup B)=n(A)+n(B)$<br>(나) $n((A\\cup C)\\cap(B\\cup C))=4\\times n(B-C)$<br>$n(B\\cup C)=20$일 때, $n(C)$의 값은? [4.2점]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $n(A\\cup B)=n(A)+n(B)$이므로 $n(A\\cap B)=0$, 즉 $A\\cap B=\\varnothing$이다.\n분배법칙에 의하여 $(A\\cup C)\\cap(B\\cup C)=(A\\cap B)\\cup C=\\varnothing\\cup C=C$이다.\n따라서 조건 (나)는 $n(C)=4n(B-C)$이다.\n한편 $n(B\\cup C)=n(B-C)+n(C)=n(B-C)+4n(B-C)=5n(B-C)=20$이므로 $n(B-C)=4$이다.\n그러므로 $n(C)=4\\times 4=16$이다.",
    "questionPlan": {
      "reason": "서로소 조건과 분배법칙으로 식을 간소화해 집합 $C$의 원소 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙 정리 후 $n(B\\cup C)=n(B-C)+n(C)$ 관계식 풀이로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비율 계수를 $4$배, 합집합 원소 수를 $20$으로 변경해 원소 개수 방정식을 풀게 했다.",
    "primaryMethod": "조건 (가)에서 $A\\cap B=\\varnothing$을 얻고 분배법칙으로 $(A\\cup C)\\cap(B\\cup C)=C$를 이끌어낸다.",
    "decisiveStep": "$n(B\\cup C)=5n(B-C)=20$에서 $n(B-C)=4$, $n(C)=16$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "세 직선으로 둘러싸인 삼각형",
      "외접원의 넓이",
      "직각삼각형"
    ],
    "content": "세 직선 $l: x-2y+4=0$, $m: 2x+y-2=0$, $n: 3x-y+12=0$으로 둘러싸인 삼각형의 외접원의 넓이는? [4.2점]",
    "choices": [
      "$8\\pi$",
      "$10\\pi$",
      "$12\\pi$",
      "$14\\pi$",
      "$16\\pi$"
    ],
    "answer": "②",
    "solution": "두 직선 $l: x-2y+4=0$과 $m: 2x+y-2=0$은 $1\\cdot 2+(-2)\\cdot 1=0$이므로 서로 수직이다.\n따라서 세 직선으로 둘러싸인 삼각형은 $l$과 $m$이 만나는 꼭짓점이 직각인 직각삼각형이고, 직선 $n$ 위의 두 교점이 외접원의 지름의 양 끝점이다.\n$l$과 $n$의 교점 $P$는 $x=2y-4$를 $3x-y+12=0$에 대입하면 $5y=0 \\implies P(-4,0)$이고,\n$m$과 $n$의 교점 $Q$는 $y=2-2x$를 $3x-y+12=0$에 대입하면 $5x=-10 \\implies Q(-2,6)$이다.\n따라서 지름의 길이는 $\\overline{PQ}=\\sqrt{(-2-(-4))^2+(6-0)^2}=\\sqrt{40}$이므로 외접원의 반지름을 $r$이라 하면 $r^2=\\dfrac{40}{4}=10$이다.\n그러므로 외접원의 넓이는 $10\\pi$이다.",
    "questionPlan": {
      "reason": "두 직선이 수직인 세 직선으로 둘러싸인 직각삼각형의 외접원 넓이를 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 조건 확인 후 빗변 양 끝 교점 좌표와 지름 길이 계산만으로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 직선의 상수항을 새로 구성해 교점 $P(-4,0), Q(-2,6)$을 구하고 외접원 넓이 $10\\pi$를 도출하게 했다.",
    "primaryMethod": "$l\\perp m$임을 확인해 직선 $n$ 위의 두 교점 $P, Q$가 외접원의 지름 양 끝점임을 파악한다.",
    "decisiveStep": "$P(-4,0), Q(-2,6)$ 사이의 거리 제곱 $40$에서 $r^2=10$, 넓이 $10\\pi$를 계산한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES",
      "CC_DISTANCE_BETWEEN_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "약수의 집합",
      "여집합",
      "원소의 합"
    ],
    "content": "두 자연수 $k, m$ ($k\\ge m$)에 대하여 전체집합 $U=\\{x\\mid x\\text{는 } k\\text{ 이하의 자연수}\\}$의 두 부분집합 $A=\\{x\\mid x\\text{는 } m\\text{의 약수}\\}$, $B$가 다음 조건을 만족시킨다.<br>(가) $B-A=\\{4,7\\}$, $n(A\\cup B^C)=7$<br>(나) 집합 $A$의 모든 원소의 합과 집합 $B$의 모든 원소의 합은 서로 같다.<br>집합 $A^C\\cap B^C$의 모든 원소의 합은? [4.3점]",
    "choices": [
      "$19$",
      "$20$",
      "$21$",
      "$22$",
      "$23$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 $(A\\cup B^C)^C=B-A=\\{4,7\\}$이므로 $n(B-A)=2$이고,\n$n(U)=n(A\\cup B^C)+n(B-A)=7+2=9$에서 $k=9$이다.\n또한 조건 (나)에서 $A$의 원소 합과 $B$의 원소 합이 같으므로 $A-B$의 원소 합과 $B-A$의 원소 합이 같다. 즉 $A-B$의 원소 합은 $4+7=11$이다.\n$4\\notin A, 7\\notin A$이므로 $m$은 $4$와 $7$의 배수가 아닌 $9$ 이하의 자연수($1,2,3,5,6,9$) 중 하나이다.\n이 중 약수의 부분집합 합이 $11$을 만들 수 있는 경우는 $m=6$ ($A=\\{1,2,3,6\\}$, 부분집합 $\\{2,3,6\\}$의 합 $11$)뿐이다.\n($m=9$일 때 $A=\\{1,3,9\\}$로는 합 $11$을 만들 수 없다.)\n따라서 $A\\cup B=A\\cup(B-A)=\\{1,2,3,4,6,7\\}$이므로 $A^C\\cap B^C=(A\\cup B)^C=\\{5,8,9\\}$이고, 모든 원소의 합은 $5+8+9=22$이다.",
    "questionPlan": {
      "reason": "약수 집합과 차집합, 원소 합 일치 조건으로 전체집합 크기와 $m$을 추론해 여집합의 교집합 원소 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "여집합 개수 관계로 $k=9$를 구한 뒤 $A-B$ 합 조건으로 $m=6$을 유일하게 결정하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$B-A=\\{4,7\\}$, $n(A\\cup B^C)=7$로 새로 설계해 $m=6$이 유일하게 결정되도록 구성했다.",
    "primaryMethod": "$n(U)=n(A\\cup B^C)+n(B-A)=9$에서 $k=9$를 구한다.",
    "decisiveStep": "$A-B$의 원소 합이 $11$이 되는 $m\\le 9$는 $m=6$뿐임을 확인해 $(A\\cup B)^C=\\{5,8,9\\}$의 합 $22$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-242",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "conceptClusterKey": "H22-C2-05-CORE",
    "category": "집합",
    "tags": [
      "부분집합",
      "원소 추론",
      "최솟값"
    ],
    "content": "집합 $X=\\{1,2,3,4,5,6,7,8,9,10\\}$의 두 부분집합 $A, B$가 다음 조건을 만족시킨다.<br>(가) $n(A\\cap B)=2$, $n(B-A)=3$<br>(나) $p\\in A\\cap B$이면 $\\dfrac{p+1}{2}\\in B-A$이다.<br>(다) $q\\in B-A$이면 $q+3\\in A$이다.<br>집합 $B-A$의 모든 원소의 합의 최솟값은? [4.3점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "①",
    "solution": "조건 (나)에서 $p\\in A\\cap B$이면 $\\dfrac{p+1}{2}$가 자연수이어야 하므로 $p$는 홀수이다.\n또 $A\\cap B$와 $B-A$는 서로소이므로 $p=1$이면 $\\dfrac{1+1}{2}=1\\in B-A$가 되어 모순이다. 따라서 $A\\cap B\\subset\\{3,5,7,9\\}$이고, 이로부터 얻어지는 $\\dfrac{p+1}{2}\\in\\{2,3,4,5\\}$ 중 서로 다른 $2$개가 $B-A$에 속한다.\n한편 조건 (다)에서 $q\\in B-A$이면 $q+3\\in A$이므로 $q+3\\notin B-A$이다.\n$B-A$의 원소의 개수 $n(B-A)=3$이고 합이 최소가 되도록 작은 자연수부터 확인하면 다음과 같다.\n① 합이 $6$인 $\\{1,2,3\\}$: $2, 3$이 $\\dfrac{p+1}{2}$ 꼴이면 $p=3, 5\\in A\\cap B$가 되어 $3\\in B-A$와 모순이다.\n② 합이 $7$인 $\\{1,2,4\\}$: $1+3=4\\in B-A$이므로 (다)에 모순이다.\n③ 합이 $8$인 $\\{1,2,5\\}$, $\\{1,3,4\\}$: 각각 $2+3=5\\in B-A$, $1+3=4\\in B-A$이므로 (다)에 모순이다.\n④ 합이 $9$인 $\\{2,3,4\\}$: $A\\cap B=\\{5,7\\}$로 두면 $\\dfrac{5+1}{2}=3\\in B-A$, $\\dfrac{7+1}{2}=4\\in B-A$를 만족하고, $q+3\\in\\{5,6,7\\}\\subset A$($6\\in A-B$)가 성립한다.\n따라서 집합 $B-A$의 모든 원소의 합의 최솟값은 $2+3+4=9$이다.",
    "questionPlan": {
      "reason": "두 집합 연산 조건 (가), (나), (다)를 만족시키는 차집합 $B-A$ 원소 합의 최솟값을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "서로소 조건과 $q+3\\notin B-A$ 배제 조건을 이용해 작은 합부터 소거하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건 (다)의 이동량을 $+3$으로 바꾸어 작은 후보 $\\{1,2,3\\}, \\{1,2,4\\}, \\{1,2,5\\}, \\{1,3,4\\}$를 모두 논리적으로 배제하고 $\\{2,3,4\\}$를 찾게 했다.",
    "primaryMethod": "$p\\in\\{3,5,7,9\\}$와 $q\\in B-A \\implies q+3\\notin B-A$ 조건을 도출한다.",
    "decisiveStep": "합 $6, 7, 8$ 후보가 모순임을 확인하고 $B-A=\\{2,3,4\\}$, $A\\cap B=\\{5,7\\}$에서 최솟값 $9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-240",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-CIRCLE_EQUATION",
    "conceptClusterKey": "H22-C2-03-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "중선정리",
      "원 위의 점",
      "거리 제곱의 합의 최솟값"
    ],
    "content": "원 $(x-3)^2+(y-2)^2=4$ 위의 점 $P$와 두 점 $A(0,6)$, $B(-6,-2)$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값은? [4.4점]",
    "choices": [
      "$80$",
      "$82$",
      "$84$",
      "$86$",
      "$88$"
    ],
    "answer": "②",
    "solution": "선분 $AB$의 중점을 $M$이라 하면 $M\\left(\\dfrac{0-6}{2}, \\dfrac{6-2}{2}\\right)=(-3,2)$이고, $\\overline{AM}=\\sqrt{(0-(-3))^2+(6-2)^2}=5$이다.\n파푸스의 중선정리에 의하여\n$$\\overline{AP}^2+\\overline{BP}^2=2(\\overline{PM}^2+\\overline{AM}^2)=2\\overline{PM}^2+50$$\n원의 중심 $C(3,2)$와 점 $M(-3,2)$ 사이의 거리는 $\\overline{CM}=3-(-3)=6$이고, 원의 반지름의 길이는 $2$이므로 선분 $PM$의 길이의 최솟값은 $6-2=4$이다.\n따라서 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값은 $2\\cdot 4^2+50=32+50=82$이다.",
    "questionPlan": {
      "reason": "원 위의 동점 $P$와 두 정점 사이 거리 제곱의 합의 최솟값을 중선정리로 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중선정리 변형 후 원 중심과 중점 사이 거리에서 반지름을 빼는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 $M(-3,2)$와 원 중심 $C(3,2)$가 같은 수평선 위에 놓이도록 좌표를 새로 설계했다.",
    "primaryMethod": "중선정리로 $\\overline{AP}^2+\\overline{BP}^2=2\\overline{PM}^2+50$으로 변형한다.",
    "decisiveStep": "$\\overline{CM}=6$, 반지름 $2$에서 $\\overline{PM}$의 최솟값 $4$를 구해 $2\\cdot 4^2+50=82$를 계산한다.",
    "crossConceptKeys": [
      "CC_PAPPUS_MEDIAN",
      "CC_MIDPOINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-217",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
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
      "원의 접선",
      "수직 조건",
      "점과 직선 사이의 거리"
    ],
    "content": "좌표평면에서 중심이 $(4,3)$이고 반지름의 길이가 $2$인 원과 직선 $y=mx$ ($m>0$)가 서로 다른 두 점 $A, B$에서 만난다. 두 점 $A, B$에서 각각 이 원에 접하는 두 직선이 서로 수직이 되도록 하는 모든 실수 $m$의 값의 합은? [4.4점]",
    "choices": [
      "$\\dfrac{8}{7}$",
      "$\\dfrac{9}{7}$",
      "$\\dfrac{10}{7}$",
      "$\\dfrac{11}{7}$",
      "$\\dfrac{12}{7}$"
    ],
    "answer": "⑤",
    "solution": "원의 중심을 $C(4,3)$이라 하면 반지름의 길이는 $2$이다.\n두 점 $A, B$에서의 두 접선이 서로 수직이고 $\\overline{CA}=\\overline{CB}=2$이므로, 두 접선과 반지름 $CA, CB$로 이루어진 사각형은 한 변의 길이가 $2$인 정사각형이다.\n따라서 $\\angle ACB=90^\\circ$이고, 중심 $C(4,3)$에서 직선 $mx-y=0$까지의 거리 $d$는 $\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$이다.\n$$\\dfrac{|4m-3|}{\\sqrt{m^2+1}}=\\sqrt{2} \\implies 16m^2-24m+9=2m^2+2 \\implies 14m^2-24m+7=0$$\n판별식 $D/4=144-98>0$이고 두 근의 합 $\\dfrac{24}{14}>0$, 곱 $\\dfrac{7}{14}>0$이므로 두 실근이 모두 양수이다.\n따라서 모든 실수 $m$의 값의 합은 $\\dfrac{24}{14}=\\dfrac{12}{7}$이다.",
    "questionPlan": {
      "reason": "원 위의 두 교점에서의 접선이 수직일 때 중심과 직선 사이의 거리를 이용해 기울기 합을 구하는 순수 원의 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정사각형 성질로 거리 $d=\\sqrt{2}$를 구한 뒤 이차방정식 근과 계수의 관계로 완결되는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심과 반지름을 $(4,3), 2$로 바꾸고 모든 실수 $m$의 값의 합을 구하도록 목표를 전환했다.",
    "primaryMethod": "두 접선이 수직이므로 중심 $C(4,3)$과 직선 $mx-y=0$ 사이의 거리가 $\\sqrt{2}$임을 파악한다.",
    "decisiveStep": "$14m^2-24m+7=0$의 두 근이 모두 양수임을 확인하고 근과 계수의 관계로 합 $\\dfrac{12}{7}$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-220",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "두 직선의 교점",
      "도형의 넓이",
      "사각형의 넓이"
    ],
    "content": "제$2$사분면 위의 점 $P$에서 만나고 기울기가 양수인 서로 다른 두 직선 $l, m$에 대하여 직선 $l$이 $y$축, $x$축과 만나는 점을 각각 $A, B$라 하고, 직선 $m$이 $y$축, $x$축과 만나는 점을 각각 $C, D$라 할 때, $\\overline{OC}=2\\overline{OA}$이다. 직선 $l$의 기울기가 $\\dfrac{1}{2}$이고, 사각형 $PDOA$의 넓이와 삼각형 $PCB$의 넓이가 모두 $9$일 때, 점 $P$의 $x$좌표와 $y$좌표의 곱은? (단, $O$는 원점이다.) [4.5점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "③",
    "solution": "점 $A$의 좌표를 $(0,a)$ ($a>0$)라 하면 직선 $l$의 기울기가 $\\dfrac{1}{2}$이므로 $B(-2a,0)$이고, $\\overline{OC}=2\\overline{OA}$이므로 $C(0,2a)$이다.\n점 $P$의 $x$좌표를 $-p$ ($0<p<2a$)라 하면 $P$는 직선 $l: y=\\dfrac{1}{2}x+a$ 위의 점이므로 $P\\left(-p, a-\\dfrac{p}{2}\\right)$이다.\n삼각형 $PCB$의 넓이는 $\\triangle CAB-\\triangle CPA=\\dfrac{1}{2}a\\cdot 2a-\\dfrac{1}{2}a\\cdot p=a^2-\\dfrac{1}{2}ap$이다.\n한편 직선 $m$은 두 점 $C(0,2a)$, $P\\left(-p, a-\\dfrac{p}{2}\\right)$를 지나므로 기울기는 $\\dfrac{a+\\frac{p}{2}}{p}=\\dfrac{2a+p}{2p}$이고 $x$절편 $D(-d,0)$에서 $d=\\dfrac{4ap}{2a+p}$이다.\n따라서 $\\overline{DB}=2a-\\dfrac{4ap}{2a+p}=\\dfrac{2a(2a-p)}{2a+p}$이므로\n$$\\triangle PDB=\\dfrac{1}{2}\\cdot\\dfrac{2a(2a-p)}{2a+p}\\cdot\\dfrac{2a-p}{2}=\\dfrac{a(2a-p)^2}{2(2a+p)}$$\n사각형 $PDOA$의 넓이는 $\\triangle OAB-\\triangle PDB=a^2-\\dfrac{a(2a-p)^2}{2(2a+p)}$이다.\n$\\text{사각형 } PDOA=\\triangle PCB=9$이므로\n$$\\dfrac{1}{2}ap=\\dfrac{a(2a-p)^2}{2(2a+p)} \\implies p(2a+p)=(2a-p)^2 \\implies 6ap=4a^2 \\implies p=\\dfrac{2}{3}a$$\n이를 $a^2-\\dfrac{1}{2}ap=9$에 대입하면 $\\dfrac{2}{3}a^2=9 \\implies a^2=\\dfrac{27}{2}$이다.\n점 $P$의 좌표는 $\\left(-\\dfrac{2}{3}a, \\dfrac{2}{3}a\\right)$이므로 두 좌표의 곱은 $-\\dfrac{4}{9}a^2=-\\dfrac{4}{9}\\cdot\\dfrac{27}{2}=-6$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 직선의 교점, 각 축과의 교점 및 넓이가 주어졌다."
    },
    "solutionPlan": {
      "reason": "매개변수 $a, p$로 두 넓이를 표현하고 등식에서 $p=\\dfrac{2}{3}a$를 도출하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비율 $\\overline{OC}=2\\overline{OA}$, 기울기 $\\dfrac{1}{2}$, 넓이 $9$로 새로 설계해 정수 좌표 곱 $-6$을 구하게 했다.",
    "primaryMethod": "$A(0,a), B(-2a,0), C(0,2a), P(-p,a-\\frac{p}{2})$로 두고 $\\triangle PCB$와 사각형 $PDOA$의 넓이를 $a, p$로 표현한다.",
    "decisiveStep": "두 넓이가 같음에서 $p=\\dfrac{2}{3}a$와 $a^2=\\dfrac{27}{2}$를 구해 $P$의 좌표 곱 $-6$을 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_QUADRANT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-214",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "이등변삼각형",
      "외접원의 둘레"
    ],
    "content": "좌표평면 위에 제$1$사분면의 점 $A$와 $y$축 위의 점 $B$에 대하여 $\\overline{AB}=\\overline{AO}=\\sqrt{10}$인 이등변삼각형 $OAB$가 있다. 점 $A$를 직선 $y=x$에 대하여 대칭이동한 점을 $C$라 하면 점 $C$는 직선 $y=3x$ 위의 점이다. 선분 $AB$가 두 직선 $y=x$, $y=3x$와 만나는 점을 각각 $D, E$라 할 때, 삼각형 $ODE$의 외접원의 둘레의 길이는? (단, $O$는 원점이다.) [4.5점]",
    "choices": [
      "$\\dfrac{\\sqrt{2}}{2}\\pi$",
      "$\\sqrt{2}\\pi$",
      "$\\dfrac{5\\sqrt{2}}{4}\\pi$",
      "$\\dfrac{3\\sqrt{2}}{2}\\pi$",
      "$2\\sqrt{2}\\pi$"
    ],
    "answer": "④",
    "solution": "점 $C$가 직선 $y=3x$ 위의 점이므로 $C(t, 3t)$ ($t>0$)라 하면, 직선 $y=x$에 대하여 대칭인 점 $A$의 좌표는 $A(3t, t)$이다.\n$\\overline{AO}=\\sqrt{10}$이므로 $(3t)^2+t^2=10 \\implies 10t^2=10 \\implies t=1$이고, 따라서 $A(3,1)$이다.\n점 $B$는 $y$축 위의 점이고 $\\overline{AB}=\\overline{AO}$이므로 $B(0,2)$이다. ($\\overline{AB}=\\sqrt{3^2+(1-2)^2}=\\sqrt{10}$)\n두 점 $A(3,1), B(0,2)$를 지나는 직선 $AB$의 방정식은 $y=-\\dfrac{1}{3}x+2$이다.\n직선 $AB$의 기울기가 $-\\dfrac{1}{3}$이고 직선 $OE$($y=3x$)의 기울기가 $3$이므로 $AB\\perp OE$, 즉 $\\angle OED=90^\\circ$이다.\n따라서 $\\triangle ODE$의 외접원의 지름은 $\\overline{OD}$이다.\n직선 $AB$와 직선 $y=x$의 교점 $D$는 $x=-\\dfrac{1}{3}x+2 \\implies x=\\dfrac{3}{2}$이므로 $D\\left(\\dfrac{3}{2},\\dfrac{3}{2}\\right)$이다.\n그러므로 $\\overline{OD}=\\dfrac{3\\sqrt{2}}{2}$이고, 외접원의 둘레의 길이는 $\\dfrac{3\\sqrt{2}}{2}\\pi$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 점의 위치, 길이와 대칭이동 및 각 교점의 정의가 주어졌다."
    },
    "solutionPlan": {
      "reason": "대칭이동으로 $A(3,1)$과 직선 $AB$를 구한 뒤 수직 조건 $\\angle OED=90^\\circ$으로 지름 $\\overline{OD}$를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선을 $y=3x$, $\\overline{AO}=\\sqrt{10}$으로 바꾸어 $AB\\perp OE$ 직각삼각형 외접원 지름 $\\overline{OD}$를 구하게 했다.",
    "primaryMethod": "$C(t,3t)$와 대칭점 $A(3t,t)$에서 $\\overline{AO}=\\sqrt{10}$을 이용해 $A(3,1), B(0,2)$를 구한다.",
    "decisiveStep": "직선 $AB: y=-\\dfrac{1}{3}x+2$가 $y=3x$와 수직이므로 $\\overline{OD}=\\dfrac{3\\sqrt{2}}{2}$가 외접원 지름임을 구한다.",
    "crossConceptKeys": [
      "CC_PERPENDICULAR_LINES",
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [
      "COND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "주관식 1",
    "displayNo": "주관식 1",
    "sourceOrdinal": 21,
    "points": 6.0,
    "questionType": "서술형",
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
      "서술형",
      "부분집합의 개수",
      "포함 관계"
    ],
    "content": "두 집합 $A=\\{1,2,3\\}$, $B=\\{1,2,3,4,5,6,7\\}$에 대하여 $A\\cup X=X$, $B\\cap X=X$를 만족시키고 $X\\ne A$이며 $X\\ne B$인 집합 $X$의 개수를 구하려고 한다. 다음 물음에 답하시오. [6점]<br>(1) 조건 $A\\cup X=X$, $B\\cap X=X$를 이용하여 두 집합 $A, B$와 집합 $X$ 사이의 포함 관계를 기호 $\\subset$를 사용하여 나타내시오. [2점]<br>(2) (1)의 포함 관계를 만족시키는 집합 $X$의 개수를 구하는 풀이과정과 답을 자세히 서술하시오. [2점]<br>(3) 조건 $X\\ne A$이며 $X\\ne B$를 만족시키는 집합 $X$의 개수를 구하는 풀이과정과 답을 자세히 서술하시오. [2점]",
    "choices": [],
    "answer": "(1) $A\\subset X\\subset B$  (2) $16$  (3) $14$",
    "solution": "(1) $A\\cup X=X$에서 $A\\subset X$이고, $B\\cap X=X$에서 $X\\subset B$이므로 $A\\subset X\\subset B$이다.\n(2) 집합 $X$는 $B=\\{1,2,3,4,5,6,7\\}$의 부분집합 중 $A=\\{1,2,3\\}$의 원소 $1, 2, 3$을 모두 포함하는 집합이므로 구하는 개수는 $2^{7-3}=2^4=16$이다.\n(3) (2)의 집합 중 $X=A$인 경우와 $X=B$인 경우의 $2$가지를 제외하면 되므로 구하는 집합 $X$의 개수는 $16-2=14$이다.",
    "questionPlan": {
      "reason": "합집합·교집합 조건을 포함 관계로 해석하고 부분집합 개수를 단계별로 서술하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "포함 관계 판별, $2^{7-3}$ 계산, 양 끝 집합 제외 단계로 완결되는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 구성을 자연수 $1\\sim 7$로 바꾸고 단계별 서술 구조를 유지했다.",
    "primaryMethod": "$A\\cup X=X \\iff A\\subset X$, $B\\cap X=X \\iff X\\subset B$임을 이용한다.",
    "decisiveStep": "$2^{7-3}=16$에서 $X=A, X=B$인 $2$가지를 뺀 $14$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-234",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "주관식 2",
    "displayNo": "주관식 2",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "직선의 방정식",
    "tags": [
      "서술형",
      "두 직선의 수직",
      "삼각형의 넓이"
    ],
    "content": "세 점 $A(0,4)$, $B(2,0)$, $C(-3,0)$에 대하여 점 $P(a,b)$는 직선 $AB$ 위에 있다. 원점 $O$를 지나고 직선 $OP$와 수직인 직선이 직선 $AC$와 만나는 점을 $Q$라 할 때, 삼각형 $COQ$의 넓이가 $12$가 되도록 하는 모든 실수 $a$의 값의 합을 구하는 풀이 과정과 답을 자세히 서술하시오. (단, $ab\\ne 0$) [7점]",
    "choices": [],
    "answer": "$\\dfrac{640}{91}$",
    "solution": "점 $Q$의 좌표를 $(x_Q, y_Q)$라 하면 $\\overline{OC}=3$이고 $\\triangle COQ$의 넓이가 $12$이므로\n$$\\dfrac{1}{2}\\cdot 3\\cdot |y_Q|=12 \\implies |y_Q|=8 \\implies y_Q=8 \\text{ 또는 } y_Q=-8$$\n두 점 $A(0,4)$, $C(-3,0)$을 지나는 직선 $AC$의 방정식은 $\\dfrac{x}{-3}+\\dfrac{y}{4}=1$, 즉 $4x-3y+12=0$이다.\n① $y_Q=8$일 때: $4x_Q-24+12=0 \\implies x_Q=3$이므로 $Q(3,8)$이다. 직선 $OQ$의 기울기가 $\\dfrac{8}{3}$이므로 이에 수직인 직선 $OP$의 기울기는 $-\\dfrac{3}{8}$이다.\n점 $P(a,b)$는 직선 $AB: y=-2x+4$ 위의 점이므로 $b=-2a+4=-\\dfrac{3}{8}a$에서 $\\dfrac{13}{8}a=4 \\implies a=\\dfrac{32}{13}$이다.\n② $y_Q=-8$일 때: $4x_Q+24+12=0 \\implies x_Q=-9$이므로 $Q(-9,-8)$이다. 직선 $OQ$의 기울기가 $\\dfrac{8}{9}$이므로 직선 $OP$의 기울기는 $-\\dfrac{9}{8}$이다.\n$-2a+4=-\\dfrac{9}{8}a$에서 $\\dfrac{7}{8}a=4 \\implies a=\\dfrac{32}{7}$이다.\n두 경우 모두 $ab\\ne 0$을 만족하므로 구하는 모든 실수 $a$의 값의 합은 $\\dfrac{32}{13}+\\dfrac{32}{7}=\\dfrac{640}{91}$이다.",
    "questionPlan": {
      "reason": "삼각형의 넓이 조건으로 교점 $Q$의 좌표를 구한 뒤 수직 직선 $OP$의 기울기를 통해 $a$의 합을 구하는 순수 직선 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "넓이 식에서 $y_Q=\\pm 8$을 구하고 각 경우의 수직 기울기로 $a$를 연립하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점 좌표와 넓이 $12$를 새로 설계해 두 경우 $Q(3,8), Q(-9,-8)$에서 $a$의 합 $\\dfrac{640}{91}$을 도출하게 했다.",
    "primaryMethod": "$\\triangle COQ=12$에서 $y_Q=\\pm 8$을 구하고 직선 $AC$에 대입해 $Q(3,8), Q(-9,-8)$을 구한다.",
    "decisiveStep": "각 $OQ$에 수직인 직선 $OP$와 직선 $AB$를 연립해 $a=\\dfrac{32}{13}, \\dfrac{32}{7}$의 합 $\\dfrac{640}{91}$을 계산한다.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-213",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "주관식 3",
    "displayNo": "주관식 3",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-01",
    "subUnitKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H22-C2-01-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "직각이등변삼각형",
      "최댓값과 최솟값"
    ],
    "content": "좌표평면 위의 세 점 $A, B, C$에 대하여 두 점 $A, B$의 좌표는 각각 $(0,a)$, $(6,0)$이고, 삼각형 $ABC$는 $\\overline{AC}=\\overline{BC}$인 직각이등변삼각형이다. $-3\\le a\\le 3$일 때, 선분 $OC$의 길이의 최댓값과 최솟값을 구하는 풀이 과정과 답을 자세히 서술하시오. (단, $O$는 원점이다.) [7점]",
    "choices": [],
    "answer": "최댓값 $\\dfrac{9\\sqrt{2}}{2}$, 최솟값 $\\dfrac{3\\sqrt{2}}{2}$",
    "solution": "선분 $AB$의 중점을 $M$이라 하면 $M\\left(3, \\dfrac{a}{2}\\right)$이고, $\\triangle ABC$가 $\\overline{AC}=\\overline{BC}$인 직각이등변삼각형이므로 $\\overline{CM}\\perp\\overline{AB}$, $\\overline{CM}=\\overline{MB}$이다.\n점 $C$의 좌표를 $(x,y)$라 하면 $M$에서 $B(6,0)$까지의 $x, y$ 변화량이 $\\left(3, -\\dfrac{a}{2}\\right)$이므로, 이에 수직이고 길이가 같은 두 위치는\n$$C_1\\left(3+\\dfrac{a}{2}, \\dfrac{a}{2}+3\\right) \\quad \\text{또는} \\quad C_2\\left(3-\\dfrac{a}{2}, \\dfrac{a}{2}-3\\right)$$\n각각의 경우 원점 $O$로부터의 거리 $\\overline{OC}$를 구하면\n① $\\overline{OC_1}=\\sqrt{\\left(3+\\dfrac{a}{2}\\right)^2+\\left(3+\\dfrac{a}{2}\\right)^2}=\\sqrt{2}\\left|3+\\dfrac{a}{2}\\right|$\n② $\\overline{OC_2}=\\sqrt{\\left(3-\\dfrac{a}{2}\\right)^2+\\left(\\dfrac{a}{2}-3\\right)^2}=\\sqrt{2}\\left|3-\\dfrac{a}{2}\\right|$\n$-3\\le a\\le 3$일 때 $3+\\dfrac{a}{2}\\in\\left[\\dfrac{3}{2},\\dfrac{9}{2}\\right]$이고 $3-\\dfrac{a}{2}\\in\\left[\\dfrac{3}{2},\\dfrac{9}{2}\\right]$이므로, 두 경우 모두 $\\overline{OC}$의 최댓값은 $\\dfrac{9\\sqrt{2}}{2}$, 최솟값은 $\\dfrac{3\\sqrt{2}}{2}$이다.",
    "questionPlan": {
      "reason": "매개변수 $a$에 따라 변하는 직각이등변삼각형 꼭짓점 $C$의 원점 거리 최대·최소를 구하는 순수 좌표 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중점 $M$에서의 수직 회전으로 두 점 $C_1, C_2$를 표현한 뒤 일차식의 범위로 최대·최소를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정점을 $(6,0)$으로, 범위를 $-3\\le a\\le 3$으로 확장해 두 대칭점의 거리 범위를 비교하게 했다.",
    "primaryMethod": "중점 $M\\left(3,\\dfrac{a}{2}\\right)$에서 수직이고 길이가 같은 두 점 $C_1, C_2$의 좌표를 $a$로 나타낸다.",
    "decisiveStep": "$-3\\le a\\le 3$에서 $\\overline{OC}$의 최댓값 $\\dfrac{9\\sqrt{2}}{2}$와 최솟값 $\\dfrac{3\\sqrt{2}}{2}$를 구한다.",
    "crossConceptKeys": [
      "CC_MIDPOINT",
      "CC_PERPENDICULAR_LINES"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-209",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION"
  }
];
