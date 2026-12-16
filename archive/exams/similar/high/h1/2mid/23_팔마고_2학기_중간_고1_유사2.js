window.examTitle = "23_팔마고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2023 팔마고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "23_팔마고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/23_팔마고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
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
    1,
    3,
    2,
    5,
    5,
    2,
    3,
    4,
    1,
    2,
    4,
    5,
    1,
    5,
    2,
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
    "points": 3.7,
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
      "원소와 부분집합",
      "기호 판별"
    ],
    "content": "집합 $A=\\{\\varnothing, 1, \\{2\\}, \\{1, 2\\}\\}$에 대하여 다음 중 옳은 것은? [3.7점]",
    "choices": [
      "$\\{2\\}\\subset A$",
      "$2\\in A$",
      "$\\{\\varnothing\\}\\in A$",
      "$\\{\\varnothing, \\{2\\}\\}\\subset A$",
      "$n(A)=5$"
    ],
    "answer": "④",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $1$, $\\{2\\}$, $\\{1, 2\\}$의 $4$개이다.\n① $2\\notin A$이므로 $\\{2\\}\\not\\subset A$이다. ($\\{2\\}\\in A$)\n② $2\\notin A$이다.\n③ $\\{\\varnothing\\}$은 $A$의 원소가 아니므로 $\\{\\varnothing\\}\\subset A$이다.\n④ $\\varnothing\\in A$이고 $\\{2\\}\\in A$이므로 $\\{\\varnothing, \\{2\\}\\}\\subset A$는 옳다.\n⑤ $n(A)=4$이다.\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "reason": "공집합과 중첩 집합을 원소로 갖는 집합에서 원소·부분집합 기호의 참·거짓을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A의 원소 4개를 확인해 ④만 참인 포함관계임을 보이는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기에서 옳은 것 고르기로 바꾸고 원소 $2$와 $\\{2\\}$를 구별하게 했다.",
    "primaryMethod": "$A$의 원소가 $\\varnothing, 1, \\{2\\}, \\{1, 2\\}$의 $4$개임을 확인한다.",
    "decisiveStep": "$\\varnothing\\in A$이고 $\\{2\\}\\in A$이므로 $\\{\\varnothing, \\{2\\}\\}\\subset A$가 참임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-082",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "서로 같은 함수",
      "일차함수"
    ],
    "content": "집합 $X=\\{-1, 2\\}$를 정의역으로 하는 두 함수 $f(x)=ax+b$, $g(x)=x^2+2$에 대하여 $f=g$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$f=g$이므로 $f(-1)=g(-1)$, $f(2)=g(2)$이어야 한다.\n$$-a+b=(-1)^2+2=3,\\quad 2a+b=2^2+2=6$$\n두 식을 연립하여 빼면 $3a=3$이므로 $a=1$이고, $b=4$이다.\n따라서 $a+b=1+4=5$이다.",
    "questionPlan": {
      "reason": "유한 정의역 {-1, 2} 위에서 두 함수가 같을 조건으로 계수를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(-1)=g(-1)과 f(2)=g(2)를 연립해 a=1, b=4를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역에서 $0$을 제거해 음수 $-1$과 양수 $2$에서의 연립일차방정식으로 계수를 구하게 했다.",
    "primaryMethod": "$f(-1)=g(-1)$과 $f(2)=g(2)$의 연립방정식을 세운다.",
    "decisiveStep": "$a=1, b=4$를 구해 $a+b=5$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "점의 평행이동",
      "역산"
    ],
    "content": "평행이동 $(x, y)\\mapsto (x-2, y+a)$에 의하여 점 $(b, 1)$이 점 $(5, -3)$으로 옮겨질 때, $a+b$의 값은? [3.7점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "점 $(b, 1)$이 평행이동 $(x, y)\\mapsto (x-2, y+a)$에 의하여 옮겨진 점의 좌표는 $(b-2, 1+a)$이다.\n따라서 $b-2=5$, $1+a=-3$이므로 $b=7$, $a=-4$이다.\n그러므로 $a+b=-4+7=3$이다.",
    "questionPlan": {
      "reason": "평행이동 규칙에 미지수 a와 이동 전 x좌표 b가 포함된 등식을 풀어 합을 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "b-2=5, 1+a=-3을 풀어 a=-4, b=7을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이동 전 점과 이동량에 미지수를 양쪽으로 나누어 배치해 역산을 수행하게 했다.",
    "primaryMethod": "$(b-2, 1+a)=(5, -3)$에서 $a, b$를 각각 구한다.",
    "decisiveStep": "$a=-4, b=7$을 더해 $3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-074",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "함수의 개수",
      "일대일함수"
    ],
    "content": "두 집합 $X=\\{1, 2, 3\\}$, $Y=\\{a, b, c, d\\}$에 대하여 $X$에서 $Y$로의 함수의 개수를 $p$, 일대일함수의 개수를 $q$, 상수함수의 개수를 $r$이라 할 때, $p+q+r$의 값은? [3.7점]",
    "choices": [
      "$76$",
      "$84$",
      "$92$",
      "$96$",
      "$100$"
    ],
    "answer": "③",
    "solution": "(1) 함수의 개수: $p=4^3=64$\n(2) 일대일함수의 개수: $q=4\\times 3\\times 2=24$\n(3) 상수함수의 개수: $r=4$\n따라서 $p+q+r=64+24+4=92$이다.",
    "questionPlan": {
      "reason": "원소 개수가 다른 두 집합 X, Y 사이의 함수, 일대일함수, 상수함수의 개수를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(X)=3, n(Y)=4에 대해 4^3, 4×3×2, 4를 계산해 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자기 자신으로의 대응($X\\to X$)과 일대일대응 대신 서로 다른 집합 $X\\to Y$의 함수·일대일함수·상수함수 개수로 전환했다.",
    "primaryMethod": "$n(X)=3, n(Y)=4$이므로 $p=4^3$, $q=4\\times 3\\times 2$, $r=4$를 구한다.",
    "decisiveStep": "$64+24+4=92$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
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
      "교집합",
      "이차방정식"
    ],
    "content": "두 집합 $A=\\{2, 3, a^2-4a\\}$, $B=\\{2, a, a+3\\}$에 대하여 $A\\cap B=\\{2, 5\\}$가 되도록 하는 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$-1$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$A\\cap B=\\{2, 5\\}$이므로 $5\\in A$이다. 따라서 $a^2-4a=5$, 즉\n$$(a-5)(a+1)=0 \\implies a=5 \\quad \\text{또는}\\quad a=-1$$\n(1) $a=-1$일 때: $B=\\{2, -1, 2\\}=\\{2, -1\\}$이므로 $5\\notin B$가 되어 모순이다.\n(2) $a=5$일 때: $A=\\{2, 3, 5\\}$, $B=\\{2, 5, 8\\}$이므로 $A\\cap B=\\{2, 5\\}$로 성립한다.\n따라서 상수 $a$의 값은 $5$이다.",
    "questionPlan": {
      "reason": "교집합 {2, 5} 조건으로부터 이차방정식을 풀어 두 후보 중 모순을 제거해 a를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a^2-4a=5의 두 근 5, -1 중 B에 대입해 5∈B가 되는 a=5만 남기는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 원소를 $5$로 두고 음수 근 $a=-1$이 $B$에 $5$를 포함하지 않아 탈락하도록 설계했다.",
    "primaryMethod": "$5\\in A$에서 $a^2-4a=5$의 두 근 $a=-1, 5$를 구한다.",
    "decisiveStep": "$a=-1$일 때 $5\\notin B$이므로 $a=5$만 성립함을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-085",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "귀류법",
      "무리수 증명"
    ],
    "content": "다음은 $\\sqrt{5}$가 유리수가 아님을 증명한 것이다. (가), (나), (다)에 알맞은 말을 순서대로 고른 것은? [3.8점]<br>$\\sqrt{5}$를 유리수라고 가정하면 $\\sqrt{5}=\\dfrac{q}{p}$ ($p, q$는 (가)인 자연수이다.)<br>양변을 제곱하면 $5p^2=q^2$이므로 $q^2$은 $5$의 배수이고, 따라서 $q$는 (나)이다.<br>$q=5k$ ($k$는 자연수)로 놓으면 $5p^2=25k^2$, 즉 $p^2=5k^2$이므로 $p$도 (다)이다.<br>이는 $p, q$가 (가)이라는 가정에 모순이다.<br>즉, $\\sqrt{5}$는 유리수가 아니다.",
    "choices": [
      "양수, 짝수, $5$의 배수",
      "서로소, 짝수, 짝수",
      "서로소, $5$의 배수, 홀수",
      "양수, $5$의 배수, $5$의 배수",
      "서로소, $5$의 배수, $5$의 배수"
    ],
    "answer": "⑤",
    "solution": "유리수를 기약분수 $\\dfrac{q}{p}$로 나타내므로 $p, q$는 서로소인 자연수이다. 따라서 (가)는 ‘서로소’이다.\n$5p^2=q^2$에서 $q^2$이 $5$의 배수이고 $5$는 소수이므로 $q$도 $5$의 배수이다. 따라서 (나)는 ‘$5$의 배수’이다.\n$q=5k$를 대입하면 $p^2=5k^2$이므로 같은 이유로 $p$도 $5$의 배수이다. 따라서 (다)는 ‘$5$의 배수’이다.",
    "questionPlan": {
      "reason": "귀류법을 이용해 √5가 무리수임을 증명하는 과정의 빈칸을 채우는 순수 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기약분수 가정의 서로소와 5의 배수 연쇄 추론으로 빈칸 (가), (나), (다)를 채우는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증명 대상을 $\\sqrt{5}$로 바꾸고 $q=5k$ 치환 단계를 추가해 $5$의 배수 추론을 묻게 했다.",
    "primaryMethod": "기약분수 가정에서 (가) 서로소를 채우고 $5p^2=q^2$에서 $q$가 $5$의 배수임을 얻는다.",
    "decisiveStep": "$p^2=5k^2$에서 $p$도 $5$의 배수임을 확인해 (나), (다)를 채운다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-098",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.3,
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
      "이차함수와 직선의 접선"
    ],
    "content": "직선 $y=-2x+1$을 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $a$만큼 평행이동하면 이차함수 $y=x^2-2x+5$의 그래프와 접한다. 상수 $a$의 값은? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "직선 $y=-2x+1$을 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $a$만큼 평행이동한 직선의 방정식은\n$$y-a=-2(x+1)+1 \\implies y=-2x+a-1$$\n이다. 이 직선이 이차함수 $y=x^2-2x+5$의 그래프와 접하므로 방정식\n$$x^2-2x+5=-2x+a-1 \\implies x^2+(6-a)=0$$\n이 중근을 가져야 한다.\n따라서 $6-a=0$이므로 $a=6$이다.",
    "questionPlan": {
      "reason": "평행이동한 음의 기울기 직선이 아래로 볼록 이차함수와 접할 조건으로 상수 a를 구하는 순수 도형·방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이동된 직선 y=-2x+a-1과 이차함수를 연립해 x^2+6-a=0의 중근 조건 6-a=0을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 기울기를 $-2$로, 포물선을 아래로 볼록($y=x^2-2x+5$)으로 반전시켜 중근 조건을 적용하게 했다.",
    "primaryMethod": "평행이동한 직선 $y=-2x+a-1$과 $y=x^2-2x+5$를 연립한다.",
    "decisiveStep": "$x^2+(6-a)=0$이 중근을 가질 조건 $6-a=0$에서 $a=6$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUAD_DISC"
    ],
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "명제의 증명",
      "배수와 나머지"
    ],
    "content": "자연수 $n$에 대하여 명제 ‘$n^2+1$은 $4$의 배수가 아니다.’를 증명하는 과정에서 (가), (나), (다)에 알맞은 것을 순서대로 고른 것은? [4.3점]<br>(i) $n=2k$ ($k$는 자연수)일 때, $n^2+1=4k^2+1$이므로 $4$로 나눈 나머지가 $1$이다.<br>(ii) $n=$(가) ($k$는 자연수)일 때, $n^2+1=($ (가) $)^2+1=4($ (나) $)+$ (다)이므로 $4$의 배수가 아니다.<br>따라서 모든 자연수 $n$에 대하여 $n^2+1$은 $4$의 배수가 아니다.",
    "choices": [
      "$2k-1$, $k^2-k$, $1$",
      "$2k-1$, $k^2-k$, $2$",
      "$2k-1$, $k^2+k$, $2$",
      "$2k+1$, $k^2+k$, $1$",
      "$2k+1$, $k^2+k$, $3$"
    ],
    "answer": "②",
    "solution": "(i)에서 $n$이 짝수인 경우를 다루었으므로 (ii)는 $n$이 홀수인 경우이다. $k$가 자연수이므로 $n=2k-1$로 놓을 수 있다. 따라서 (가)는 $2k-1$이다.\n이를 대입하여 전개하면\n$$n^2+1=(2k-1)^2+1=4k^2-4k+2=4(k^2-k)+2$$\n이므로 (나)는 $k^2-k$, (다)는 $2$이다.",
    "questionPlan": {
      "reason": "짝수와 홀수 두 경우로 나누어 n^2+1이 4의 배수가 아님을 증명하는 빈칸 추론 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "자연수 k에 대해 홀수 2k-1을 대입해 (2k-1)^2+1=4(k^2-k)+2를 전개하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3$의 배수 대우 증명 대신 짝수·홀수 분류를 통한 ‘$n^2+1$은 $4$의 배수가 아니다’ 증명 빈칸으로 전환했다.",
    "primaryMethod": "$n$이 홀수이므로 $k$가 자연수일 때 (가)는 $2k-1$임을 확인한다.",
    "decisiveStep": "$(2k-1)^2+1=4(k^2-k)+2$에서 (나) $k^2-k$, (다) $2$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "이차방정식과 부등식",
      "서로소와 포함관계"
    ],
    "content": "실수 전체의 집합 $\\mathbb{R}$에 대하여 두 집합 $A=\\{x\\in\\mathbb{R}\\mid x^2+2x-24=0\\}$, $B=\\{x\\in\\mathbb{R}\\mid x^2-a\\le 0\\}$이 있다. $A$와 $B$가 서로소일 때 자연수 $a$의 최댓값을 $m$, $A\\subset B$일 때 자연수 $a$의 최솟값을 $n$이라 하자. $m+n$의 값은? [4.5점]",
    "choices": [
      "$49$",
      "$50$",
      "$51$",
      "$52$",
      "$53$"
    ],
    "answer": "③",
    "solution": "$x^2+2x-24=(x+6)(x-4)=0$이므로 $A=\\{-6, 4\\}$이다.\n또한 자연수 $a$에 대하여 $B=\\{x\\in\\mathbb{R}\\mid -\\sqrt{a}\\le x\\le \\sqrt{a}\\}$이다.\n(1) $A$와 $B$가 서로소이려면 $4\\notin B$이어야 하므로 $\\sqrt{a}<4$, 즉 $a<16$이다. 따라서 자연수 $a$의 최댓값은 $m=15$이다.\n(2) $A\\subset B$이려면 $-6\\in B$이고 $4\\in B$이어야 하므로 $\\sqrt{a}\\ge 6$, 즉 $a\\ge 36$이다. 따라서 자연수 $a$의 최솟값은 $n=36$이다.\n그러므로 $m+n=15+36=51$이다.",
    "questionPlan": {
      "reason": "절댓값이 다른 두 근 {-6, 4}를 갖는 집합 A와 닫힌구간 B의 서로소·포함관계 조건에서 자연수 경계 합을 구하는 순수 집합·부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A={-6, 4}와 B=[-√a, √a]에서 √a<4(m=15)와 √a>=6(n=36)을 구해 더하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합 $A$에 음수 근 $-6$을 넣고 $B$를 닫힌구간($\\le 0$)으로 바꾸어 경계 등호 판별을 강화했다.",
    "primaryMethod": "$A=\\{-6, 4\\}$와 $B=[-\\sqrt{a}, \\sqrt{a}]$에서 서로소 조건 $\\sqrt{a}<4$와 포함 조건 $\\sqrt{a}\\ge 6$을 세운다.",
    "decisiveStep": "$m=15, n=36$을 구해 $m+n=51$을 계산한다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQ"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-085",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "나머지와 주기"
    ],
    "content": "정의역 $X=\\{0, 1, 2, \\ldots, 9\\}$에 대하여 함수 $f(x)$의 값을 $x^2+1$을 $10$으로 나눈 나머지라고 정의하자. 또한 $f^1(x)=f(x)$, $f^{n+1}(x)=(f\\circ f^n)(x)$ ($n$은 자연수)로 정의할 때, $f^{99}(2)$의 값은? [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$2$부터 차례로 함숫값을 구하면\n$f(2)$는 $2^2+1=5$를 $10$으로 나눈 나머지이므로 $5$,\n$f^2(2)=f(5)$는 $5^2+1=26$을 $10$으로 나눈 나머지이므로 $6$,\n$f^3(2)=f(6)$은 $6^2+1=37$을 $10$으로 나눈 나머지이므로 $7$,\n$f^4(2)=f(7)$은 $7^2+1=50$을 $10$으로 나눈 나머지이므로 $0$,\n$f^5(2)=f(0)$은 $0^2+1=1$을 $10$으로 나눈 나머지이므로 $1$,\n$f^6(2)=f(1)$은 $1^2+1=2$를 $10$으로 나눈 나머지이므로 $2$이다.\n따라서 $f^n(2)$는 주기 $6$으로 순환한다.\n$99=6\\times 16+3$이므로 $f^{99}(2)=f^3(2)=7$이다.",
    "questionPlan": {
      "reason": "이차식의 10으로 나눈 나머지 함수의 거듭합성이 주기 6으로 순환함을 이용해 f^99(2)를 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2→5→6→7→0→1→2의 주기 6 순환을 구한 뒤 99를 6으로 나눈 나머지 3으로 f^3(2)=7을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식($7x, 3x$) 나머지 함수에서 이차식 $x^2+1$ 나머지 함수의 주기 $6$ 순환으로 발전시켰다.",
    "primaryMethod": "$f(2)=5, f^2(2)=6, \\dots, f^6(2)=2$까지 계산해 주기 $6$ 순환을 확인한다.",
    "decisiveStep": "$99=6\\times 16+3$에서 $f^{99}(2)=f^3(2)=7$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합",
    "tags": [
      "집합의 원소 개수",
      "최댓값과 최솟값"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $n(U)=40$, $n(A)=24$, $n(B)=18$일 때, $n(A^C\\cap B^C)$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값은? [4.5점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "①",
    "solution": "드모르간 법칙에 의하여 $n(A^C\\cap B^C)=n((A\\cup B)^C)=n(U)-n(A\\cup B)=40-n(A\\cup B)$이다.\n한편 $n(A)\\le n(A\\cup B)\\le n(U)$이고 $n(B)\\le n(A\\cup B)$이므로\n$$24\\le n(A\\cup B)\\le 40$$\n이다. 따라서 $n(A^C\\cap B^C)=40-n(A\\cup B)$는\n- $n(A\\cup B)=24$일 때 최댓값 $M=40-24=16$\n- $n(A\\cup B)=40$일 때 최솟값 $m=40-40=0$\n을 갖는다. 그러므로 $M+m=16+0=16$이다.",
    "questionPlan": {
      "reason": "두 집합 크기가 주어졌을 때 여집합 교집합 n(A^C∩B^C)의 최댓값과 최솟값의 합을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "드모르간 법칙으로 40-n(A∪B)를 구하고 n(A∪B) 범위 [24, 40]에서 M=16, m=0을 도출하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "목표를 $n(B-A)$에서 여집합 교집합 $n(A^C\\cap B^C)$의 최댓값·최솟값 합으로 바꾸었다.",
    "primaryMethod": "$n(A^C\\cap B^C)=40-n(A\\cup B)$와 $24\\le n(A\\cup B)\\le 40$을 세운다.",
    "decisiveStep": "$M=16, m=0$을 구해 $M+m=16$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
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
      "충분조건과 필요조건",
      "필요충분조건"
    ],
    "content": "조건 $p, q, r, s, t$에 대하여 $q$는 $r$이기 위한 충분조건, $\\sim q$는 $\\sim r$이기 위한 충분조건, $p$는 $q$이기 위한 충분조건, $r$은 $s$이기 위한 충분조건, $s$는 $t$이기 위한 충분조건일 때, $p, q, s, t$ 중 $r$과 반드시 필요충분조건인 것의 개수는? [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "주어진 조건을 화살표로 나타내면 다음과 같다.\n- $q$는 $r$이기 위한 충분조건 $\\implies q\\Rightarrow r$\n- $\\sim q$는 $\\sim r$이기 위한 충분조건 $\\implies \\sim q\\Rightarrow \\sim r$, 즉 대우에 의해 $r\\Rightarrow q$\n- $p$는 $q$이기 위한 충분조건 $\\implies p\\Rightarrow q$\n- $r$은 $s$이기 위한 충분조건 $\\implies r\\Rightarrow s$\n- $s$는 $t$이기 위한 충분조건 $\\implies s\\Rightarrow t$\n이를 연결하면 $p\\Rightarrow q\\iff r\\Rightarrow s\\Rightarrow t$이다.\n예를 들어 실수 $x$에 대하여 $p:x>2$, $q:x>1$, $r:x>1$, $s:x>0$, $t:x>-1$이면 $p,s,t$는 모두 $r$과 동치가 아니다.<br>따라서 $p, q, s, t$ 중 $r$과 반드시 필요충분조건인 것은 $q$의 $1$개뿐이다.",
    "questionPlan": {
      "reason": "다섯 조건의 함의 관계로부터 r과 필요충분조건인 조건의 개수를 판별하는 순수 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "p⇒q⇔r⇒s⇒t 연쇄를 구성해 q만 r과 동치임을 밝히는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모두 동치로 묶이던 사슬 구조를 $p\\Rightarrow q\\iff r\\Rightarrow s\\Rightarrow t$로 바꾸어 $q$ $1$개만 동치가 되게 했다.",
    "primaryMethod": "$\\sim q\\Rightarrow\\sim r$의 대우 $r\\Rightarrow q$와 $q\\Rightarrow r$에서 $q\\iff r$을 얻는다.",
    "decisiveStep": "$p\\Rightarrow q\\iff r\\Rightarrow s\\Rightarrow t$에서 $r$과 필요충분조건인 것은 $q$ ($1$개)임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5.0,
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
      "직선에 대한 대칭이동",
      "최단 거리"
    ],
    "content": "두 점 $A(0, 4)$, $B(1, 7)$과 직선 $y=2x-1$ 위의 점 $P$에 대하여 $\\overline{AP}+\\overline{BP}$의 최솟값은? [5.0점]",
    "choices": [
      "$5$",
      "$\\sqrt{29}$",
      "$\\sqrt{31}$",
      "$\\sqrt{34}$",
      "$6$"
    ],
    "answer": "④",
    "solution": "두 점 $A(0, 4)$, $B(1, 7)$을 직선 $2x-y-1=0$의 좌변에 대입하면 각각 $0-4-1=-5<0$, $2-7-1=-6<0$이므로 두 점은 직선 $y=2x-1$에 대하여 같은 쪽에 있다.\n점 $A(0, 4)$를 직선 $y=2x-1$에 대하여 대칭이동한 점을 $A'(a, b)$라 하면\n(1) 수직 조건: $\\dfrac{b-4}{a-0}=-\\dfrac{1}{2} \\implies a+2b=8$\n(2) 중점 조건: 선분 $AA'$의 중점 $\\left(\\dfrac{a}{2},\\ \\dfrac{b+4}{2}\\right)$가 직선 $y=2x-1$ 위에 있으므로 $\\dfrac{b+4}{2}=a-1 \\implies 2a-b=6$\n두 식을 연립하면 $a=4, b=2$, 즉 $A'(4, 2)$이다.\n따라서 $\\overline{AP}+\\overline{BP}=\\overline{A'P}+\\overline{BP}\\ge \\overline{A'B}$이므로 구하는 최솟값은\n$$\\overline{A'B}=\\sqrt{(4-1)^2+(2-7)^2}=\\sqrt{9+25}=\\sqrt{34}$$",
    "questionPlan": {
      "reason": "직선 y=2x-1의 같은 쪽에 있는 두 점과 직선 위 점 P까지 거리 합의 최솟값을 대칭이동으로 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직 조건과 중점 조건으로 대칭점 A'(4,2)를 구한 뒤 A'B 거리 √34를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 직선을 $y=2x-1$로 바꾸고 수직·중점 조건을 연립해 대칭점 $A'(4, 2)$를 직접 구하게 했다.",
    "primaryMethod": "수직 조건 $a+2b=8$과 중점 조건 $2a-b=6$을 연립해 $A'(4, 2)$를 구한다.",
    "decisiveStep": "$\\overline{A'B}=\\sqrt{(4-1)^2+(2-7)^2}=\\sqrt{34}$를 계산한다.",
    "crossConceptKeys": [
      "CC_PERP_BISECTOR"
    ],
    "conditionKeys": [],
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
    "points": 5.0,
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
      "모든과 어떤"
    ],
    "content": "공집합이 아닌 전체집합 $U$에 대하여 조건 $p$의 진리집합을 $P$라 할 때, &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? [5.0점]<br>ㄱ. $P=\\varnothing$이면 ‘어떤 $x$에 대하여 $p$이다’는 거짓이다.<br>ㄴ. $P\\ne U$이면 ‘모든 $x$에 대하여 $p$이다’는 거짓이다.<br>ㄷ. $P=\\varnothing$이면 ‘모든 $x$에 대하여 $\\sim p$이다’는 참이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. ‘어떤 $x$에 대하여 $p$이다’가 참이려면 $P\\ne\\varnothing$이어야 하므로 $P=\\varnothing$이면 거짓이다. (참)\nㄴ. ‘모든 $x$에 대하여 $p$이다’가 참이려면 $P=U$이어야 하므로 $P\\ne U$이면 거짓이다. (참)\nㄷ. $P=\\varnothing$이면 $\\sim p$의 진리집합은 $P^C=U$이므로 ‘모든 $x$에 대하여 $\\sim p$이다’는 참이다. (참)\n따라서 항상 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "전칭·특칭 명제의 참·거짓을 진리집합 P=∅, P≠U 조건으로 판별하는 순수 명제 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 전칭·특칭 명제의 진리집합 판정 기준 P=U, P≠∅을 적용해 ㄱ, ㄴ, ㄷ 모두 참임을 확인하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진리집합 조건을 $P=\\varnothing$과 $P\\ne U$ 중심으로 바꾸어 전칭·특칭 판정 기준을 새로 묻게 했다.",
    "primaryMethod": "‘어떤 $x$에 대하여 $p$’는 $P\\ne\\varnothing$, ‘모든 $x$에 대하여 $p$’는 $P=U$일 때 참임을 적용한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄷ이 모두 참임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONEMPTY_U"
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
    "points": 5.0,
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
    "category": "도형의 방정식",
    "tags": [
      "원과 직선",
      "삼각형의 넓이"
    ],
    "content": "기울기가 $-2$인 직선 $l$이 원 $x^2+y^2=10$과 제$2$사분면의 점 $A$, 제$3$사분면의 점 $B$에서 만나고 $\\overline{AB}=2\\sqrt{5}$이다. 직선 $OA$가 원과 만나는 점 중 $A$가 아닌 점을 $C$라 하고, 점 $C$를 지나고 $x$축과 평행한 직선이 $l$과 만나는 점을 $D$라 할 때, 삼각형 $ACD$의 넓이는? (단, $O$는 원점이다.) [5.0점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "원점 $O(0, 0)$에서 현 $AB$에 내린 수선의 발을 $M$이라 하면 $\\overline{OA}=\\sqrt{10}$, $\\overline{AM}=\\sqrt{5}$이므로\n$$\\overline{OM}=\\sqrt{10-5}=\\sqrt{5}$$\n이다. 직선 $l$의 기울기가 $-2$이고 제$2$, $3$사분면을 지나므로 $l$의 방정식을 $2x+y+k=0$ ($k>0$)이라 하면\n$$\\dfrac{k}{\\sqrt{2^2+1^2}}=\\sqrt{5} \\implies k=5$$\n즉, 직선 $l$은 $y=-2x-5$이다. 이를 원의 방정식 $x^2+y^2=10$에 대입하면\n$$x^2+(-2x-5)^2=10 \\implies 5x^2+20x+15=0 \\implies (x+3)(x+1)=0$$\n이므로 제$2$사분면의 점은 $A(-3, 1)$, 제$3$사분면의 점은 $B(-1, -3)$이다.\n점 $C$는 점 $A$와 원점에 대하여 대칭이므로 $C(3, -1)$이다.\n점 $C(3, -1)$을 지나고 $x$축과 평행한 직선 $y=-1$과 직선 $l: y=-2x-5$의 교점 $D$는 $-1=-2x-5$에서 $x=-2$, 즉 $D(-2, -1)$이다.\n따라서 $\\overline{CD}=3-(-2)=5$이고, 점 $A(-3, 1)$에서 직선 $CD$ ($y=-1$)까지의 높이는 $1-(-1)=2$이므로 삼각형 $ACD$의 넓이는\n$$\\dfrac{1}{2}\\times 5\\times 2=5$$",
    "questionPlan": {
      "reason": "기울기가 -2인 직선과 원의 교점 A, 대칭점 C, 평행선 교점 D가 이루는 삼각형의 넓이를 구하는 순수 좌표기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "현의 거리 √5로 직선 2x+y+5=0을 구해 A(-3,1), C(3,-1), D(-2,-1)을 찾아 넓이 5를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 기울기를 $-2$로 반전하고 구하는 목표를 $\\overline{OD}$ 길이에서 $\\triangle ACD$의 넓이로 전환했다.",
    "primaryMethod": "원점-현 거리 $\\sqrt{5}$로 직선 $2x+y+5=0$을 구하고 교점 $A(-3, 1)$을 찾는다.",
    "decisiveStep": "$C(3, -1)$과 $D(-2, -1)$을 구해 밑변 $5$, 높이 $2$인 $\\triangle ACD$의 넓이 $5$를 구한다.",
    "crossConceptKeys": [
      "CC_CHORD_DIST",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_QUADRANT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-069",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "원과 최단 거리"
    ],
    "content": "두 원 $C_1: (x-10)^2+(y-2)^2=4$, $C_2: (x-4)^2+(y-2)^2=1$과 직선 $y=x$가 있다. 점 $A$는 원 $C_1$ 위에 있고, 점 $B$는 원 $C_2$ 위에 있다. 점 $P$는 $x$축 위에 있고, 점 $Q$는 직선 $y=x$ 위에 있을 때, $\\overline{AP}+\\overline{PQ}+\\overline{QB}$의 최솟값은? (단, 세 점 $A, P, Q$는 서로 다른 점이다.) [5.0점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "원 $C_1$의 중심 $O_1(10, 2)$ (반지름 $2$)을 $x$축에 대하여 대칭이동한 점을 $O_1'(10, -2)$라 하고,\n원 $C_2$의 중심 $O_2(4, 2)$ (반지름 $1$)을 직선 $y=x$에 대하여 대칭이동한 점을 $O_2'(2, 4)$라 하자.\n그러면\n$$\\overline{O_1P}+\\overline{PQ}+\\overline{QO_2}=\\overline{O_1'P}+\\overline{PQ}+\\overline{QO_2'}\\ge \\overline{O_1'O_2'}$$\n이고, 선분 $O_1'O_2'$의 방정식 $3x+4y=22$는 $x$축과 점 $P\\left(\\dfrac{22}{3}, 0\\right)$에서, 직선 $y=x$와 점 $Q\\left(\\dfrac{22}{7}, \\dfrac{22}{7}\\right)$에서 만나며 두 점 모두 각 원의 밖에 있으므로 등호가 성립한다.\n두 중심 $O_1'(10, -2)$와 $O_2'(2, 4)$ 사이의 거리는\n$$\\overline{O_1'O_2'}=\\sqrt{(10-2)^2+(-2-4)^2}=\\sqrt{64+36}=10$$\n이므로 구하는 $\\overline{AP}+\\overline{PQ}+\\overline{QB}$의 최솟값은\n$$10-2-1=7$$",
    "questionPlan": {
      "reason": "두 원 위의 점과 x축, 직선 y=x를 차례로 거치는 최단 경로의 길이를 두 중심의 대칭이동으로 구하는 순수 좌표기하 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "O1을 x축 대칭, O2를 y=x 대칭한 두 점 사이 거리 10에서 두 반지름 2, 1을 빼서 최솟값 7을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경유 축을 ($y=x$, $y$축)에서 ($x$축, $y=x$)로 바꾸고 피타고라스 수 $(8, 6, 10)$을 이루는 두 원으로 재설계했다.",
    "primaryMethod": "$O_1(10, 2)$를 $x$축 대칭한 $O_1'(10, -2)$와 $O_2(4, 2)$를 $y=x$ 대칭한 $O_2'(2, 4)$ 사이의 거리 $10$을 구한다.",
    "decisiveStep": "두 원의 반지름 $2, 1$을 빼서 $10-2-1=7$을 얻는다.",
    "crossConceptKeys": [
      "CC_CIRCLE_DIST"
    ],
    "conditionKeys": [
      "COND_DISTINCT_POINTS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합",
    "tags": [
      "집합의 연산",
      "원소의 합"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 자연수}\\}$의 부분집합 $A$의 원소의 개수가 $4$이고, 모든 원소의 합은 $28$이다. 상수 $k$에 대하여 $B=\\{x\\in\\mathbb{R}\\mid x+k\\in A\\}$가 다음 조건을 만족시킨다.<br>(가) $A\\cap B=\\{6, 7\\}$<br>(나) $A\\cup B$의 모든 원소의 합은 $47$이다.<br>집합 $B$의 모든 원소의 합을 $m$이라 할 때, $k+m$의 값은? [5.5점]",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "②",
    "solution": "집합 $B=\\{x\\mid x+k\\in A\\}$이므로 $B$의 각 원소는 $A$의 원소에서 $k$를 뺀 값이고 $n(B)=4$이다.\n(단, $B\\subset U$이므로 $A$의 모든 원소는 $k$보다 크다.)\n집합 $A, B, A\\cup B, A\\cap B$의 모든 원소의 합을 각각 $S(A), S(B), S(A\\cup B), S(A\\cap B)$라 하면\n$$S(A\\cup B)=S(A)+S(B)-S(A\\cap B)$$\n이므로 $47=28+S(B)-(6+7)$, 즉 $S(B)=32$이다.\n한편 $S(B)=S(A)-4k$이므로\n$$32=28-4k \\implies 4k=-4 \\implies k=-1$$\n(실제로 $A=\\{5, 6, 7, 10\\}$, $B=\\{6, 7, 8, 11\\}$로 조건을 만족시킨다.)\n따라서 $m=32$, $k=-1$이므로 $k+m=-1+32=31$이다.",
    "questionPlan": {
      "reason": "평행이동된 집합 B와 합집합·교집합 원소 합 조건을 연립해 이동 상수 k와 B의 원소 합 m을 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "포함·배제 원소 합 등식으로 S(B)=32를 구하고 S(B)=S(A)-4k에서 k=-1을 도출하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합 원소를 $\\{6, 7\\}$로 옮기고 $A=\\{5, 6, 7, 10\\}$이 유일 성립하도록 원소 합을 재조정했다.",
    "primaryMethod": "$S(A\\cup B)=S(A)+S(B)-S(A\\cap B)$로 $S(B)=32$를 구한다.",
    "decisiveStep": "$32=28-4k$에서 $k=-1$을 구해 $k+m=31$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "도형의 방정식",
    "tags": [
      "원의 평행이동",
      "접선"
    ],
    "content": "중심이 직선 $y=x$ 위에 있고 반지름의 길이가 $r$인 원 $C$가 있다. 중심이 원 $C$ 위에 있고 반지름의 길이가 $3$인 원 중에서 다음 조건을 만족시키는 중심이 서로 다른 원의 개수는 $4$개이다.<br>‘원을 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $m$만큼 평행이동한 원이 $x$축과 $y$축에 동시에 접하도록 하는 실수 $m$의 값이 $1$개 이상 존재한다.’<br>원 $C$의 반지름의 길이 $r$에 대하여 $r^2$의 값은? [5.5점]",
    "choices": [
      "$9$",
      "$12$",
      "$18$",
      "$24$",
      "$36$"
    ],
    "answer": "③",
    "solution": "원 $C$ 위의 점 $(a, b)$를 중심으로 하고 반지름의 길이가 $3$인 원을 $x$축, $y$축의 방향으로 각각 $m$만큼 평행이동한 원의 중심은 $(a+m, b+m)$이다.\n이 원이 $x$축과 $y$축에 동시에 접하려면 $|a+m|=3$이고 $|b+m|=3$이어야 하므로\n$$a+m=\\pm 3,\\quad b+m=\\pm 3$$\n두 식을 빼면 $b-a$의 값은 $-6, 0, 6$ 중 하나이다.\n즉, 중심 $(a, b)$는 세 직선 $y=x-6$, $y=x$, $y=x+6$ 위에 있어야 한다.\n원 $C$의 중심이 직선 $y=x$ 위에 있으므로 직선 $y=x$는 원 $C$와 항상 서로 다른 $2$개의 점에서 만난다.\n따라서 원 $C$와 세 직선의 교점의 총 개수가 $4$개가 되려면, 직선 $y=x+6$과 직선 $y=x-6$이 각각 원 $C$에 접해야 한다.\n원 $C$의 중심 $(t, t)$에서 직선 $x-y+6=0$까지의 거리가 반지름 $r$과 같으므로\n$$r=\\dfrac{|t-t+6|}{\\sqrt{1^2+(-1)^2}}=\\dfrac{6}{\\sqrt{2}}=3\\sqrt{2}$$\n따라서 $r^2=(3\\sqrt{2})^2=18$이다.",
    "questionPlan": {
      "reason": "평행이동한 원이 두 좌표축에 동시에 접할 중심 자취와 원 C의 교점 개수가 4개가 되도록 반지름 제곱을 구하는 순수 도형 방정식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "b-a가 -6, 0, 6임을 유도하고 y=x와의 2교점 외에 y=x±6이 접해야 함을 이용해 r=3√2를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $3$으로 바꾸어 두 접선 $y=x\\pm 6$과의 거리에서 $r^2=18$을 도출하게 했다.",
    "primaryMethod": "$|a+m|=|b+m|=3$에서 $b-a\\in\\{-6, 0, 6\\}$임을 유도한다.",
    "decisiveStep": "$y=x$와의 $2$교점 외에 $y=x\\pm 6$에 접해야 하므로 $r=\\dfrac{6}{\\sqrt{2}}=3\\sqrt{2}$, $r^2=18$을 구한다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_TANGENT_BOTH_AXES"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-071",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "서술형",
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
      "원소나열법",
      "진부분집합"
    ],
    "content": "[서술형 1] 집합 $A=\\{x\\mid x\\text{는 }36\\text{의 양의 약수}\\}$를 원소나열법으로 나타내고, $A$의 진부분집합 중 적어도 한 개의 짝수를 원소로 갖는 집합의 개수를 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$A=\\{1, 2, 3, 4, 6, 9, 12, 18, 36\\}$, $503$개",
    "solution": "$36$의 양의 약수를 원소나열법으로 나타내면\n$$A=\\{1, 2, 3, 4, 6, 9, 12, 18, 36\\}$$\n이므로 $n(A)=9$이다.\n따라서 집합 $A$의 진부분집합의 개수는 $2^9-1=511$개이다.\n이 중 홀수인 원소 $1, 3, 9$만으로 이루어진 부분집합의 개수는 $2^3=8$개이다.\n그러므로 적어도 한 개의 짝수를 원소로 갖는 진부분집합의 개수는\n$$511-8=503\\text{(개)}$$",
    "questionPlan": {
      "reason": "36의 양의 약수 집합을 원소나열법으로 쓰고 적어도 하나의 짝수를 포함하는 진부분집합 개수를 구하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "9개 원소를 나열한 뒤 전체 진부분집합 511개에서 홀수 3개의 부분집합 8개를 빼는 순수 조합·집합 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 진부분집합 개수 구하기에 ‘적어도 한 개의 짝수 포함’이라는 여사건 조건을 결합했다.",
    "primaryMethod": "$A=\\{1,2,3,4,6,9,12,18,36\\}$에서 진부분집합 $2^9-1=511$개를 구한다.",
    "decisiveStep": "홀수 $\\{1,3,9\\}$의 부분집합 $2^3=8$개를 빼서 $503$개를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서술형",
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
      "원의 대칭이동",
      "수직이등분선"
    ],
    "content": "[서술형 2] 원 $x^2+y^2+4x-2y-4=0$을 직선 $ax+by-10=0$에 대하여 대칭이동한 원의 방정식이 $x^2+y^2-8x+6y+c=0$일 때, 상수 $a, b, c$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$a=6,\\ b=-4,\\ c=16$",
    "solution": "원 $x^2+y^2+4x-2y-4=0$을 표준형으로 고치면\n$$(x+2)^2+(y-1)^2=9$$\n이므로 중심은 $O_1(-2, 1)$이고 반지름의 길이는 $3$이다.\n대칭이동한 원 $x^2+y^2-8x+6y+c=0$을 표준형으로 고치면\n$$(x-4)^2+(y+3)^2=25-c$$\n이므로 중심은 $O_2(4, -3)$이고, 반지름의 길이는 변하지 않으므로 $25-c=9$, 즉 $c=16$이다.\n대칭축인 직선 $ax+by-10=0$은 선분 $O_1O_2$의 수직이등분선이다.\n선분 $O_1O_2$의 중점은 $\\left(\\dfrac{-2+4}{2},\\ \\dfrac{1-3}{2}\\right)=(1, -1)$이고,\n직선 $O_1O_2$의 기울기는 $\\dfrac{-3-1}{4-(-2)}=-\\dfrac{2}{3}$이므로 수직이등분선의 기울기는 $\\dfrac{3}{2}$이다.\n따라서 수직이등분선의 방정식은\n$$y+1=\\dfrac{3}{2}(x-1) \\implies 3x-2y-5=0$$\n상수항을 $-10$으로 맞추기 위해 양변에 $2$를 곱하면 $6x-4y-10=0$이므로 $a=6$, $b=-4$이다.",
    "questionPlan": {
      "reason": "원을 직선에 대칭이동한 원의 방정식으로부터 수직이등분선 계수와 상수항을 결정하는 순수 도형 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 원의 중심 (-2,1), (4,-3)과 반지름 3을 비교해 c=16과 수직이등분선 6x-4y-10=0을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심을 $(-2, 1)$과 $(4, -3)$으로 바꾸고 직선 상수항 $-10$에 맞추어 배수 비교를 하게 했다.",
    "primaryMethod": "반지름 보존으로 $25-c=9$ ($c=16$)을 구하고 두 중심의 수직이등분선을 세운다.",
    "decisiveStep": "$3x-2y-5=0$에 $2$를 곱해 $6x-4y-10=0$에서 $a=6, b=-4$를 얻는다.",
    "crossConceptKeys": [
      "CC_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "절대부등식",
      "부등식의 증명"
    ],
    "content": "[서술형 3] $a>0$, $b>0$일 때, 부등식 $\\sqrt{\\dfrac{a^2+b^2}{2}}\\ge \\dfrac{a+b}{2}$가 성립함을 증명하고, 등호가 성립하는 조건을 명시하시오. [4점]",
    "choices": [],
    "answer": "증명 참조 (등호는 $a=b$일 때 성립)",
    "solution": "$a>0$, $b>0$이므로 $\\sqrt{\\dfrac{a^2+b^2}{2}}>0$, $\\dfrac{a+b}{2}>0$이다.\n두 식의 제곱의 차를 구하면\n$$\\left(\\sqrt{\\dfrac{a^2+b^2}{2}}\\right)^2-\\left(\\dfrac{a+b}{2}\\right)^2=\\dfrac{a^2+b^2}{2}-\\dfrac{a^2+2ab+b^2}{4}$$\n$$=\\dfrac{2a^2+2b^2-a^2-2ab-b^2}{4}=\\dfrac{(a-b)^2}{4}\\ge 0$$\n이다. 따라서 $\\left(\\sqrt{\\dfrac{a^2+b^2}{2}}\\right)^2\\ge \\left(\\dfrac{a+b}{2}\\right)^2$이고 두 식이 모두 양수이므로\n$$\\sqrt{\\dfrac{a^2+b^2}{2}}\\ge \\dfrac{a+b}{2}$$\n가 성립한다. (단, 등호는 $a=b$일 때 성립한다.)",
    "questionPlan": {
      "reason": "제곱평균과 산술평균 사이의 대소 부등식을 제곱의 차로 증명하고 등호 조건을 밝히는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 양수 식의 제곱 차가 (a-b)^2/4>=0임을 보이고 등호 조건 a=b를 명시하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조화평균 부등식 증명에서 제곱평균-산술평균 부등식 $\\sqrt{\\dfrac{a^2+b^2}{2}}\\ge \\dfrac{a+b}{2}$ 증명으로 주제를 바꾸었다.",
    "primaryMethod": "두 양수 식의 제곱의 차를 계산해 $\\dfrac{(a-b)^2}{4}\\ge 0$임을 보인다.",
    "decisiveStep": "양수 조건과 함께 등호가 $a=b$일 때 성립함을 명시한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제",
    "tags": [
      "코시-슈바르츠 부등식",
      "최댓값과 최솟값"
    ],
    "content": "[서술형 4] 원 $x^2+y^2=13$ 위의 임의의 점 $P(x, y)$에 대하여 $2x+3y$의 값을 $k$라 하자.<br>(1) 코시-슈바르츠 부등식 $(a^2+b^2)(x^2+y^2)\\ge (ax+by)^2$을 사용하여 $k$의 최댓값과 최솟값을 구하시오. [3점]<br>(2) $x>0$, $y>0$일 때, $k$의 최댓값과 최솟값이 존재하는지 각각 판단하고 그 이유를 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) 최댓값 $13$, 최솟값 $-13$ (2) 최댓값 $13$, 최솟값은 존재하지 않음",
    "solution": "(1) $a=2, b=3$을 코시-슈바르츠 부등식에 대입하면\n$$(2^2+3^2)(x^2+y^2)\\ge (2x+3y)^2$$\n$$13\\times 13=169\\ge k^2 \\implies -13\\le k\\le 13$$\n등호는 $\\dfrac{x}{2}=\\dfrac{y}{3}$일 때, 즉 $(x, y)=(2, 3)$일 때 $k=13$, $(x, y)=(-2, -3)$일 때 $k=-13$이므로\n최댓값은 $13$, 최솟값은 $-13$이다.\n(2) $x>0, y>0$일 때 점 $(2, 3)$은 제$1$사분면 위의 점이므로 $k=2x+3y$는 $(2, 3)$에서 최댓값 $13$을 갖는다.\n한편 $x>0, y>0$인 원 $x^2+y^2=13$ 위의 점에 대하여 $(2x+3y)^2-4(x^2+y^2)=12xy+5y^2>0$이므로 $2x+3y>2\\sqrt{13}$이다. 한편, 점 $(x, y)$가 $(\\sqrt{13}, 0)$에 한없이 가까워질수록 $k$의 값은 $2\\sqrt{13}$에 한없이 가까워진다. 그러나 $y>0$이므로 $k=2\\sqrt{13}$이 되는 점이 존재하지 않아 최솟값은 존재하지 않는다.",
    "questionPlan": {
      "reason": "원 위의 점에 대한 일차식의 최대·최소를 코시-슈바르츠 부등식으로 구하고 제1사분면 개구간에서 최솟값 비존재를 판별하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "13*13>=k^2에서 ±13을 구하고 제1사분면 경계 (√13, 0)이 제외되어 최솟값이 없음을 논증하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 계수를 $(2, 3)$으로, 반지름 제곱을 $13$으로 바꾸어 최댓값 $13$과 개구간 최솟값 비존재를 논증하게 했다.",
    "primaryMethod": "(1) $(2^2+3^2)(x^2+y^2)\\ge (2x+3y)^2$으로 $-13\\le k\\le 13$을 구한다.",
    "decisiveStep": "(2) $(2,3)$은 $x>0,y>0$에 속하므로 최댓값 $13$이 존재하고, $(\\sqrt{13},0)$이 제외되어 최솟값은 없음을 보인다.",
    "crossConceptKeys": [
      "CC_CIRCLE_Q1"
    ],
    "conditionKeys": [
      "COND_Q1_OPEN"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  }
];
