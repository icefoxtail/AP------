window.examTitle = "22_강남여고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2022 강남여고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_강남여고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/22_강남여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    3,
    2,
    4,
    2,
    5,
    1,
    2,
    1,
    3,
    2,
    1,
    5,
    5,
    4,
    4,
    1,
    3,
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
    "points": 2.6,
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
    "category": "평면좌표",
    "tags": [
      "두 점 사이의 거리",
      "직선 위의 점"
    ],
    "content": "두 점 $A(1, 2)$, $B(5, 0)$으로부터 같은 거리에 있는 직선 $y=x+1$ 위의 점을 $C(a, a+1)$이라 할 때, 상수 $a$의 값은? [2.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{AC}=\\overline{BC}$이므로 $\\overline{AC}^2=\\overline{BC}^2$이다.\n$$(a-1)^2+(a+1-2)^2=(a-5)^2+(a+1-0)^2$$\n$$2(a-1)^2=(a-5)^2+(a+1)^2$$\n$$2a^2-4a+2=2a^2-8a+26$$\n$$4a=24 \\implies a=6$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "직선 y=x+1 위의 동점 C(a, a+1)에 대해 두 점 사이의 거리 등식을 푸는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 점 사이의 거리 제곱을 전개해 일차방정식 4a=24를 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 수평선 $C(a, 1)$ 대신 직선 $y=x+1$ 위의 점 $C(a, a+1)$로 변형해 거리 등식을 세우게 했다.",
    "primaryMethod": "$\\overline{AC}^2=\\overline{BC}^2$를 전개해 $a$에 대한 일차방정식을 푼다.",
    "decisiveStep": "양변의 $2a^2$을 소거해 $4a=24$에서 $a=6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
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
    "points": 2.8,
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
      "명제의 참, 거짓",
      "실수의 성질"
    ],
    "content": "$x, y$가 실수일 때, 다음 중 참인 명제는? [2.8점]",
    "choices": [
      "$x+y$가 무리수이면 $x, y$는 모두 무리수이다.",
      "$x^2>y^2$이면 $x>y$이다.",
      "$x+y>0$이고 $xy>0$이면 $x>0$이고 $y>0$이다.",
      "$|x|>|y|$이면 $x^2>y$이다.",
      "$x^2=9$이면 $x=3$이다."
    ],
    "answer": "③",
    "solution": "③ $xy>0$이므로 $x, y$의 부호는 같고, $x+y>0$이므로 $x>0$이고 $y>0$이다. (참)\n② [반례] $x=-3, y=1$이면 $x^2=9>1=y^2$이지만 $x<y$이다. (거짓)\n① [반례] $x=1, y=\\sqrt{2}$이면 $x+y=1+\\sqrt{2}$는 무리수이지만 $x=1$은 유리수이다. (거짓)\n④ [반례] $x=\\dfrac{1}{2}, y=\\dfrac{1}{3}$이면 $|x|>|y|$이지만 $x^2=\\dfrac{1}{4}<\\dfrac{1}{3}=y$이다. (거짓)\n⑤ [반례] $x=-3$이면 $x^2=9$이지만 $x\\ne 3$이다. (거짓)\n따라서 참인 명제는 ③이다.",
    "questionPlan": {
      "reason": "실수의 대소, 무리수, 절댓값 조건으로 구성된 5개 명제의 참·거짓을 판별하는 순수 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "참인 명제 증명과 각 오답 보기의 반례를 제시하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수의 부호·대소·무리수·절댓값 명제를 새롭게 구성해 참인 명제와 반례를 판별하게 했다.",
    "primaryMethod": "각 명제의 가정과 결론을 분석해 반례를 찾는다.",
    "decisiveStep": "$xy>0$과 $x+y>0$에서 $x, y$의 부호가 모두 양수임을 판단한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-093",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.0,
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
      "삼차방정식"
    ],
    "content": "정의역이 집합 $X=\\{a, b, c\\}$ ($a<b<c$)인 두 함수 $f(x)=x^3-5x$, $g(x)=-x^2+x$에 대하여 $f=g$일 때, $a^2+b^2+c^2$의 값은? (단, $n(X)=3$) [3점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "②",
    "solution": "$f=g$이므로 정의역 $X$의 모든 원소 $x$에 대하여 $f(x)=g(x)$가 성립해야 한다.\n$$x^3-5x=-x^2+x \\implies x^3+x^2-6x=0$$\n$$x(x+3)(x-2)=0 \\implies x=-3,\\ 0,\\ 2$$\n$n(X)=3$이고 $a<b<c$이므로 $a=-3, b=0, c=2$이다.\n따라서 $a^2+b^2+c^2=(-3)^2+0^2+2^2=9+0+4=13$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "두 함수가 같을 조건으로 삼차방정식 x^3+x^2-6x=0의 세 실근을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=g(x)를 인수분해해 세 원소 -3, 0, 2를 구하고 제곱의 합을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 하나만 미지수로 두던 방식에서 세 원소 $a, b, c$ 전체를 삼차방정식의 근으로 결정하게 발전시켰다.",
    "primaryMethod": "$f(x)=g(x)$에서 $x^3+x^2-6x=0$을 인수분해해 세 근을 구한다.",
    "decisiveStep": "$a<b<c$에 대응시켜 $a^2+b^2+c^2=13$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수",
    "tags": [
      "일차함수",
      "역함수"
    ],
    "content": "일차함수 $f(x)=ax+b$가 $f^{-1}(1)=2$, $(f\\circ f)(2)=3$을 만족시킬 때, $f^{-1}(-3)$의 값은? [3.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$f^{-1}(1)=2$이므로 $f(2)=1$이다.\n이를 $(f\\circ f)(2)=3$에 대입하면 $f(f(2))=f(1)=3$이다.\n$f(x)=ax+b$에 $x=1, 2$를 대입하면\n$$a+b=3,\\quad 2a+b=1$$\n두 식을 연립하여 풀면 $a=-2$, $b=5$이므로 $f(x)=-2x+5$이다.\n$f^{-1}(-3)=k$라 하면 $f(k)=-3$이므로\n$$-2k+5=-3 \\implies 2k=8 \\implies k=4$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "역함수 값과 자기합성 함숫값으로 일차함수를 결정하고 역함수 값을 구하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(2)=1과 f(1)=3으로 a=-2, b=5를 구한 뒤 -2k+5=-3을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 함숫값 대신 $(f\\circ f)(2)=3$을 결합해 $f(1)=3$을 유도하고 $f^{-1}(-3)$을 구하게 했다.",
    "primaryMethod": "$f^{-1}(1)=2$에서 $f(2)=1$을 얻고 $(f\\circ f)(2)=f(1)=3$으로 계수를 정한다.",
    "decisiveStep": "$f(x)=-2x+5$에서 $f(k)=-3$이 되는 $k=4$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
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
    "category": "평면좌표",
    "tags": [
      "선분의 외분점",
      "직선의 방정식"
    ],
    "content": "두 점 $A(-3, 2)$, $B(1, 6)$에 대하여 선분 $AB$를 $k:2$ ($k>2$)로 외분하는 점이 직선 $x-2y+13=0$ 위에 있을 때, 상수 $k$의 값은? [3.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "선분 $AB$를 $k:2$로 외분하는 점의 좌표는\n$$\\left(\\dfrac{k\\cdot 1-2\\cdot(-3)}{k-2},\\ \\dfrac{k\\cdot 6-2\\cdot 2}{k-2}\\right)=\\left(\\dfrac{k+6}{k-2},\\ \\dfrac{6k-4}{k-2}\\right)$$\n이 점이 직선 $x-2y+13=0$ 위에 있으므로 대입하면\n$$\\dfrac{k+6}{k-2}-2\\cdot\\dfrac{6k-4}{k-2}+13=0$$\n양변에 $k-2$ ($>0$)를 곱하면\n$$(k+6)-2(6k-4)+13(k-2)=0$$\n$$2k-12=0 \\implies k=6$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "선분 AB의 k:2 외분점이 직선 x-2y+13=0 위에 있을 조건으로 k를 구하는 순수 좌표 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "외분점 좌표를 직선 방정식에 대입하고 분모 k-2를 곱해 k=6을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 조건 $k>2$를 명시하고 기울기 $\\dfrac{1}{2}$인 직선 $x-2y+13=0$ 위에 외분점이 놓이도록 구성했다.",
    "primaryMethod": "외분점 공식으로 좌표를 구해 직선 $x-2y+13=0$에 대입한다.",
    "decisiveStep": "양변에 $k-2$를 곱해 $2k-12=0$에서 $k=6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-056",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "마름모의 성질",
      "두 점 사이의 거리"
    ],
    "content": "네 점 $A(a, 3)$, $B(b, 1)$, $C(6, 5)$, $D(2, 7)$을 꼭짓점으로 하는 사각형 $ABCD$가 마름모가 될 때, $a+b$의 값으로 가능한 모든 수의 합은? [3.6점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "사각형 $ABCD$가 마름모이므로 먼저 평행사변형이 되어야 한다. 두 대각선 $AC$와 $BD$의 중점이 일치하므로\n$$\\dfrac{a+6}{2}=\\dfrac{b+2}{2},\\quad \\dfrac{3+5}{2}=\\dfrac{1+7}{2}$$\n따라서 $b=a+4$이다.\n또한 이웃하는 두 변의 길이가 같으므로 $\\overline{AD}=\\overline{CD}$, 즉 $\\overline{AD}^2=\\overline{CD}^2$이다.\n$$(a-2)^2+(3-7)^2=(6-2)^2+(5-7)^2$$\n$$(a-2)^2+16=16+4 \\implies (a-2)^2=4$$\n$a-2=2$ 또는 $a-2=-2$이므로 $a=4$ 또는 $a=0$이다.\n(i) $a=4$일 때 $b=8$이므로 $a+b=12$\n(ii) $a=0$일 때 $b=4$이므로 $a+b=4$\n따라서 가능한 모든 $a+b$의 값의 합은 $12+4=16$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "좌표평면 위 네 점이 마름모를 이룰 조건을 대각선 중점 일치와 변의 길이 등식으로 푸는 순수 도형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대각선 중점에서 b=a+4를 얻고 AD=CD에서 (a-2)^2=4를 풀어 두 경우의 합 16을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a>0$ 제한을 제거해 두 개의 마름모가 모두 성립함을 확인하고 가능한 $a+b$의 합을 구하게 했다.",
    "primaryMethod": "대각선 중점 일치로 $b=a+4$를 구한 뒤 $\\overline{AD}^2=\\overline{CD}^2$을 푼다.",
    "decisiveStep": "$(a, b)=(4, 8), (0, 4)$에서 $12+4=16$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-054",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "집합의 표현",
      "부분집합과 원소"
    ],
    "content": "다음 〈보기〉 중 옳은 것을 모두 고른 것은? [3.6점]<br><div class=\"note-box\">ㄱ. $\\varnothing\\in\\{\\varnothing, \\{1\\}\\}$ &nbsp;&nbsp; ㄴ. $\\{\\varnothing\\}\\subset\\{\\varnothing, \\{1\\}\\}$<br>ㄷ. $n(\\{\\varnothing, \\{\\varnothing\\}\\})=1$ &nbsp;&nbsp; ㄹ. $\\{x\\mid x\\text{는 } 6\\text{의 양의 약수}\\}=\\{1, 2, 3, 6\\}$</div>",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. $\\varnothing$은 집합 $\\{\\varnothing, \\{1\\}\\}$의 원소이므로 $\\varnothing\\in\\{\\varnothing, \\{1\\}\\}$은 옳다.\nㄴ. $\\varnothing$이 $\\{\\varnothing, \\{1\\}\\}$의 원소이므로 $\\{\\varnothing\\}\\subset\\{\\varnothing, \\{1\\}\\}$은 옳다.\nㄷ. $\\varnothing$과 $\\{\\varnothing\\}$은 서로 다른 원소이므로 $n(\\{\\varnothing, \\{\\varnothing\\}\\})=2$이다. (거짓)\nㄹ. $6$의 양의 약수는 $1, 2, 3, 6$이므로 옳다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "공집합 기호가 원소 및 부분집합으로 쓰인 표현과 원소의 개수, 조건제시법을 판별하는 순수 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기호 ∈, ⊂의 구분과 원소 개수 2개 판별, 6의 양의 약수 원소나열법 확인으로 ㄱ, ㄴ, ㄹ을 고르는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 원소 포함 대신 $\\varnothing$과 $\\{\\varnothing\\}$의 원소·부분집합 기호 구분을 묻는 보기로 발전시켰다.",
    "primaryMethod": "집합 $\\{\\varnothing, \\{1\\}\\}$의 원소가 $\\varnothing$과 $\\{1\\}$임을 확인한다.",
    "decisiveStep": "ㄷ에서 $\\varnothing\\ne\\{\\varnothing\\}$이므로 원소의 개수가 $2$임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-082",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.7,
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
      "산술평균과 기하평균",
      "최솟값"
    ],
    "content": "$x>1$일 때, $4x+\\dfrac{9}{x-1}$의 최솟값을 $M$, 그때의 $x$의 값을 $m$이라 하자. $M+2m$의 값은? [3.7점]",
    "choices": [
      "$19$",
      "$21$",
      "$23$",
      "$25$",
      "$27$"
    ],
    "answer": "②",
    "solution": "$x>1$이므로 $x-1>0$이다. 식을 변형하여 산술평균과 기하평균의 관계를 적용하면\n$$4x+\\dfrac{9}{x-1}=4(x-1)+\\dfrac{9}{x-1}+4 \\ge 2\\sqrt{4(x-1)\\cdot\\dfrac{9}{x-1}}+4$$\n$$=2\\cdot 6+4=16$$\n등호는 $4(x-1)=\\dfrac{9}{x-1}$일 때 성립하므로 $(x-1)^2=\\dfrac{9}{4}$이고, $x>1$에서 $x-1=\\dfrac{3}{2}$, 즉 $x=\\dfrac{5}{2}$이다.\n따라서 $M=16$, $m=\\dfrac{5}{2}$이므로 $M+2m=16+2\\cdot\\dfrac{5}{2}=21$이며 정답은 ②이다.",
    "questionPlan": {
      "reason": "x>1 조건에서 4x+9/(x-1)을 4(x-1)+9/(x-1)+4로 변형해 산술-기하 평균을 적용하는 순수 부등식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "상수항 +4를 보정해 최솟값 16과 등호 조건 x=5/2를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $2a+5b=100$ 곱 최대에서 식 변형 $4(x-1)+\\dfrac{9}{x-1}+4$을 요구하는 산술·기하 평균 문항으로 발전시켰다.",
    "primaryMethod": "$4x$를 $4(x-1)+4$로 변형한 뒤 산술·기하 평균 부등식을 적용한다.",
    "decisiveStep": "등호 조건 $4(x-1)=\\dfrac{9}{x-1}$에서 $m=\\dfrac{5}{2}$을 구해 $M+2m=21$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 3.8,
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
    "category": "도형의 이동",
    "tags": [
      "대칭이동",
      "평행이동",
      "삼각형의 넓이"
    ],
    "content": "제$1$사분면 위의 점 $A(a, a+2)$를 직선 $y=-x$에 대하여 대칭이동시킨 점을 $B$, 점 $B$를 $x$축의 방향으로 $4$만큼 평행이동시킨 점을 $C$라 하자. 삼각형 $ABC$의 넓이가 $28$일 때, 양수 $a$의 값은? [3.8점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "점 $A(a, a+2)$를 직선 $y=-x$에 대하여 대칭이동시킨 점은 $B(-a-2, -a)$이다.\n점 $B$를 $x$축의 방향으로 $4$만큼 평행이동시킨 점은 $C(-a+2, -a)$이다.\n두 점 $B, C$의 $y$좌표가 모두 $-a$로 같으므로 선분 $BC$의 길이는 $(-a+2)-(-a-2)=4$이다.\n직선 $BC$의 방정식은 $y=-a$이고 $a>0$이므로 점 $A(a, a+2)$에서 직선 $BC$까지의 거리는 $(a+2)-(-a)=2a+2$이다.\n삼각형 $ABC$의 넓이가 $28$이므로\n$$\\dfrac{1}{2}\\times 4\\times (2a+2)=28 \\implies 4(a+1)=28 \\implies a=6$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "직선 y=-x 대칭이동과 x축 평행이동을 거친 세 점 A, B, C가 이루는 삼각형의 넓이로 a를 구하는 도형 이동 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "선분 BC가 y=-a 위에 놓여 밑변 4, 높이 2a+2가 됨을 이용해 a=6을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=x$ 대칭·원점 대칭 조합을 $y=-x$ 대칭과 $x$축 평행이동 조합으로 바꾸어 수평 밑변 $BC=4$를 해석하게 했다.",
    "primaryMethod": "$B(-a-2,-a)$, $C(-a+2,-a)$의 $y$좌표가 같음을 이용해 밑변 $BC=4$를 구한다.",
    "decisiveStep": "높이 $2a+2$와 넓이 $28$에서 $4(a+1)=28$을 풀어 $a=6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "부분집합의 개수",
      "집합의 연산"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 } 10\\text{ 이하의 자연수}\\}$의 두 부분집합 $A=\\{1, 3, 5\\}$, $B=\\{2, 3, 6, 9\\}$에 대하여 $A\\cap X=\\{1, 5\\}$, $(B-A)\\cup X=X$를 만족시키는 $U$의 부분집합 $X$의 개수는? [4점]",
    "choices": [
      "$4$",
      "$8$",
      "$16$",
      "$32$",
      "$64$"
    ],
    "answer": "③",
    "solution": "$A\\cap X=\\{1, 5\\}$에서 $1\\in X$, $5\\in X$이고 $3\\notin X$이다.\n또한 $B-A=\\{2, 6, 9\\}$이고 $(B-A)\\cup X=X$이므로 $B-A\\subset X$, 즉 $2, 6, 9\\in X$이다.\n따라서 집합 $X$는 $1, 2, 5, 6, 9$를 반드시 원소로 포함하고 $3$을 원소로 포함하지 않는 $U$의 부분집합이다.\n나머지 원소 $4, 7, 8, 10$의 $4$개의 원소에 대하여 포함 여부를 선택할 수 있으므로 구하는 부분집합 $X$의 개수는 $2^4=16$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "교집합 조건 A∩X={1,5}와 합집합 조건 (B-A)∪X=X를 동시에 만족하는 부분집합 X의 개수를 구하는 집합 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "필수 포함 원소 {1,2,5,6,9}와 제외 원소 {3}을 제외한 나머지 4개 원소로 2^4=16을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합·교집합 조건을 $A\\cap X=\\{1, 5\\}$와 $(B-A)\\cup X=X$로 역전시켜 필수 포함·제외 원소를 판별하게 했다.",
    "primaryMethod": "$A\\cap X=\\{1, 5\\}$에서 $1, 5\\in X, 3\\notin X$를, $(B-A)\\cup X=X$에서 $2, 6, 9\\in X$를 이끌어 낸다.",
    "decisiveStep": "고정된 $6$개 원소를 제외한 $4$개 원소로 $2^4=16$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "진리집합",
      "명제의 역과 대우"
    ],
    "content": "전체집합 $U$에 대하여 세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하자. 세 명제 $p\\to q$, $q\\to\\sim r$, $\\sim r\\to p$가 모두 참일 때, 〈보기〉 중 항상 옳은 것을 모두 고른 것은? [4.1점]<br><div class=\"note-box\">ㄱ. $P\\cap R=\\varnothing$ &nbsp;&nbsp; ㄴ. $Q\\subset R$ &nbsp;&nbsp; ㄷ. $P\\cup R=U$</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "세 명제 $p\\to q$, $q\\to\\sim r$, $\\sim r\\to p$가 모두 참이므로 진리집합 사이의 포함 관계는\n$$P\\subset Q,\\quad Q\\subset R^C,\\quad R^C\\subset P$$\n이다. 즉, $P\\subset Q\\subset R^C\\subset P$이므로 $P=Q=R^C$이 성립한다.\nㄱ. $P=R^C$이므로 $P\\cap R=R^C\\cap R=\\varnothing$이다. (항상 옳다)\nㄴ. $Q=R^C$이므로 $Q\\subset R$는 $Q=\\varnothing$일 때만 성립하며 항상 옳지는 않다. (거짓)\nㄷ. $P=R^C$이므로 $P\\cup R=R^C\\cup R=U$이다. (항상 옳다)\n따라서 항상 옳은 것은 ㄱ, ㄷ이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "순환 함의 p->q->~r->p로부터 진리집합 상등 P=Q=R^C을 도출해 집합 관계를 판별하는 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "포함 관계 순환으로 P=Q=R^C임을 보이고 교집합과 합집합 성질을 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 명제의 순환 함의 $P\\subset Q\\subset R^C\\subset P$로부터 $P=Q=R^C$을 유도해 여집합 관계를 판별하게 했다.",
    "primaryMethod": "$P\\subset Q\\subset R^C\\subset P$에서 $P=Q=R^C$임을 이끌어 낸다.",
    "decisiveStep": "$P=R^C$을 이용해 $P\\cap R=\\varnothing$과 $P\\cup R=U$가 항상 성립함을 확인한다.",
    "crossConceptKeys": [
      "CC_SET_COMPLEMENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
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
      "일대일대응",
      "합성함수",
      "역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 두 함수 $f, g$가 일대일대응이고, $f(2)=1$, $g(3)=4$, $g^{-1}(2)=1$, $(f\\circ g)(4)=3$, $(g\\circ f)(3)=1$일 때, $f(1)+g^{-1}(3)$의 값은? [4.3점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$g^{-1}(2)=1$에서 $g(1)=2$이고, $g(3)=4$이며 $g$는 일대일대응이므로 $g(2), g(4)$는 $1$ 또는 $3$이다.\n(i) $g(4)=3$이면 $(f\\circ g)(4)=f(3)=3$이고 $g(2)=1$이 된다. 이때 $(g\\circ f)(3)=g(3)=4\\ne 1$이므로 조건에 모순이다.\n(ii) $g(4)=1$이면 $g(2)=3$이고, $(f\\circ g)(4)=f(1)=3$이다. 또한 $(g\\circ f)(3)=1$에서 $g(f(3))=1=g(4)$이므로 $f(3)=4$이다. $f$는 일대일대응이므로 남은 원소에서 $f(4)=2$이다.\n따라서 $f(1)=3$, $g^{-1}(3)=2$이므로 $f(1)+g^{-1}(3)=3+2=5$이며 정답은 ①이다.",
    "questionPlan": {
      "reason": "유한집합 위 두 일대일대응 f, g의 합성 및 역함수 조건으로 대응 관계를 추론하는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(4)의 두 가능성을 분기해 모순을 배제하고 f(1)=3, g^{-1}(3)=2를 결정하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 조건 $g^{-1}(2)=1$과 서로 다른 방향의 합성 $(f\\circ g)(4)=3$, $(g\\circ f)(3)=1$을 조합해 경우 분류를 요구했다.",
    "primaryMethod": "$g(4)\\in\\{1, 3\\}$ 두 경우로 나누어 $(g\\circ f)(3)=1$에 모순되는 경우를 제외한다.",
    "decisiveStep": "$g(4)=1, g(2)=3, f(1)=3$을 확정해 $f(1)+g^{-1}(3)=5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "정점을 지나는 직선",
      "점과 직선 사이의 거리"
    ],
    "content": "점 $A(5, 2)$와 직선 $k(x-1)+(y+1)=0$ 사이의 거리의 최댓값을 $M$, 그때의 상수 $k$의 값을 $k_0$이라 할 때, $k_0 M$의 값은? [4.4점]",
    "choices": [
      "$\\dfrac{10}{3}$",
      "$\\dfrac{14}{3}$",
      "$5$",
      "$\\dfrac{16}{3}$",
      "$\\dfrac{20}{3}$"
    ],
    "answer": "⑤",
    "solution": "직선 $k(x-1)+(y+1)=0$은 $k$의 값에 관계없이 항상 정점 $P(1, -1)$을 지난다.\n점 $A(5, 2)$와 정점 $P(1, -1)$을 지나는 직선 사이의 거리가 최대가 될 때는 이 직선이 직선 $AP$와 수직일 때이다.\n따라서 거리의 최댓값 $M$은 선분 $AP$의 길이와 같으므로\n$$M=\\overline{AP}=\\sqrt{(5-1)^2+(2-(-1))^2}=\\sqrt{16+9}=5$$\n직선 $AP$의 기울기는 $\\dfrac{2-(-1)}{5-1}=\\dfrac{3}{4}$이므로, 구하는 직선의 기울기 $-k_0$은 $-\\dfrac{4}{3}$이어야 한다.\n즉 $k_0=\\dfrac{4}{3}$이므로 $k_0 M=\\dfrac{4}{3}\\times 5=\\dfrac{20}{3}$이며 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "정점 P(1,-1)을 지나는 직선과 점 A(5,2) 사이 거리의 최댓값과 수직 기울기 조건을 구하는 직선 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "피타고라스 수 (3,4,5)로 최댓값 M=5를 구하고 수직 조건에서 k_0=4/3을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선식을 $k(x-1)+(y+1)=0$ 형태로 바꾸고 $(3, 4, 5)$ 직각삼각형 좌표로 깔끔한 유리수 곱 $k_0 M$을 구하게 했다.",
    "primaryMethod": "항등식 정리로 직선이 항상 지나는 정점 $P(1, -1)$을 찾는다.",
    "decisiveStep": "수직 조건으로 $M=\\overline{AP}=5$와 기울기 $-k_0=-\\dfrac{4}{3}$을 구해 곱한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-064",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합",
    "tags": [
      "집합의 연산",
      "이차부등식"
    ],
    "content": "실수 전체의 집합 $\\mathbb{R}$의 세 부분집합 $A=\\{x\\mid x^2-5x-6>0\\}$, $B=\\{x\\mid x^2+ax+b\\le 0\\}$, $C=\\{x\\mid x^2-4x+5>0\\}$에 대하여 $A\\cup B=C$, $A\\cap B=\\{x\\mid 6<x\\le 8\\}$일 때, $ab$의 값은? [4.4점]",
    "choices": [
      "$28$",
      "$35$",
      "$42$",
      "$49$",
      "$56$"
    ],
    "answer": "⑤",
    "solution": "$x^2-5x-6=(x+1)(x-6)>0$이므로 $A=\\{x\\mid x<-1\\text{ 또는 } x>6\\}$이다.\n또한 $x^2-4x+5=(x-2)^2+1>0$은 모든 실수 $x$에 대하여 성립하므로 $C=\\mathbb{R}$이다.\n$A\\cup B=\\mathbb{R}$이고 $A\\cap B=\\{x\\mid 6<x\\le 8\\}$이므로, 수직선에서 집합 $B$는 $[-1, 6]$을 모두 포함하고 $6$보다 큰 쪽에서 $8$까지 겹쳐야 한다.\n즉 $B=\\{x\\mid -1\\le x\\le 8\\}$이므로 이차부등식 $x^2+ax+b\\le 0$의 해가 $-1\\le x\\le 8$이다.\n$$(x+1)(x-8)=x^2-7x-8\\le 0$$\n따라서 $a=-7$, $b=-8$이므로 $ab=(-7)(-8)=56$이며 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "이차부등식 해집합의 합집합이 R이고 교집합이 (6, 8]일 때 다른 이차부등식의 계수를 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "C=R임을 확인하고 수직선 위에서 B=[-1, 8]을 결정해 a=-7, b=-8을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A$의 두 경계가 음수와 양수($-1, 6$)로 갈리도록 바꾸고 $C=\\{x\\mid x^2-4x+5>0\\}=\\mathbb{R}$를 판별하게 했다.",
    "primaryMethod": "$C=\\mathbb{R}$과 $A\\cup B=\\mathbb{R}$, $A\\cap B=(6, 8]$에서 $B=[-1, 8]$을 확정한다.",
    "decisiveStep": "$(x+1)(x-8)=x^2-7x-8$에서 $a=-7, b=-8$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "명제의 참, 거짓",
      "명제의 대우"
    ],
    "content": "서연이는 친구와 함께 다음 규칙으로 카드 게임을 하였다. 각 카드의 한쪽 면에는 한글 자음이나 모음이, 다른 쪽 면에는 자연수가 적혀 있다.<br><div class=\"note-box\">* 「카드의 한쪽 면에 모음이 적혀 있으면 반대쪽 면에는 소수가 적혀 있다.」를 만족하는지 확인한다.<br>* 아래 4장의 카드 중 규칙을 확인하기 위해 반대쪽 면을 반드시 뒤집어 보아야 하는 카드 2장을 고른다.<br><div style=\"text-align:center;font-weight:700;margin-top:6px;\">ㅏ　　ㄱ　　2　　4</div></div>서연이가 반대쪽 면을 반드시 확인해야 하는 카드 2장을 고른 것은? [4.5점]",
    "choices": [
      "ㅏ, ㄱ",
      "ㅏ, 2",
      "ㄱ, 2",
      "ㅏ, 4",
      "2, 4"
    ],
    "answer": "④",
    "solution": "규칙 「모음 $\\to$ 소수」가 참인지 확인하려면 가정(모음)이 참인 카드와 그 대우 「소수가 아니면 자음이다(모음이 아니다)」의 가정(소수가 아님)이 참인 카드를 확인해야 한다.\n- `ㅏ`: 모음이므로 반대쪽 면에 소수가 적혀 있는지 반드시 확인해야 한다.\n- `ㄱ`: 자음이므로 반대쪽 면에 어떤 수가 적혀 있어도 규칙에 위배되지 않는다.\n- `2`: 소수이므로 반대쪽 면에 모음이든 자음이든 규칙에 위배되지 않는다.\n- `4`: 소수가 아니므로 반대쪽 면에 모음이 적혀 있으면 규칙에 위배된다. 따라서 반드시 확인해야 한다.\n그러므로 반드시 확인해야 하는 카드는 `ㅏ, 4`이며 정답은 ④이다.",
    "questionPlan": {
      "reason": "조건 명제 p->q와 대우 ~q->~p를 이용해 4장의 카드 중 확인이 필요한 2장을 고르는 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "모음 카드 ㅏ와 소수가 아닌 카드 4를 각각 가정과 대우의 가정으로 판별하는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건을 「모음 $\\to$ 소수」로 바꾸고 합성수 `4`와 소수 `2`의 대우 판별을 요구하도록 구성했다.",
    "primaryMethod": "명제 $p\\to q$의 진위를 검증하려면 $p$와 $\\sim q$에 해당하는 카드를 확인해야 함을 적용한다.",
    "decisiveStep": "모음인 `ㅏ`와 소수가 아닌 `4`를 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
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
    "category": "원의 방정식",
    "tags": [
      "원의 접선",
      "직선의 기울기"
    ],
    "content": "원 $x^2+y^2=9$ 위의 점 $P(x, y)$에 대하여 $\\dfrac{y}{x+5}$의 값이 최소일 때, 직선 $OP$의 기울기는? (단, $O$는 원점) [4.6점]",
    "choices": [
      "$-\\dfrac{4}{3}$",
      "$-\\dfrac{3}{4}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{y}{x+5}=m$이라 하면 $m$은 두 점 $Q(-5, 0)$과 $P(x, y)$를 지나는 직선의 기울기이다.\n직선 $y=m(x+5)$, 즉 $mx-y+5m=0$이 원 $x^2+y^2=9$와 만나므로 원의 중심 $O(0, 0)$에서 직선까지의 거리는 반지름 $3$ 이하이다.\n$$\\dfrac{|5m|}{\\sqrt{m^2+1}}\\le 3 \\implies 25m^2\\le 9m^2+9 \\implies 16m^2\\le 9 \\implies -\\dfrac{3}{4}\\le m\\le \\dfrac{3}{4}$$\n따라서 $\\dfrac{y}{x+5}$의 최솟값은 $m=-\\dfrac{3}{4}$이고, 이때 직선 $QP$는 원에 접하므로 반지름 $OP$와 접선 $QP$는 서로 수직이다.\n직선 $QP$의 기울기가 $-\\dfrac{3}{4}$이므로 직선 $OP$의 기울기는 $\\dfrac{4}{3}$이며 정답은 ④이다.",
    "questionPlan": {
      "reason": "원 위의 점 P(x,y)에 대한 분수식 y/(x+5)의 최솟값을 접선 기울기와 수직 조건으로 구하는 원 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심과 직선 사이 거리 조건으로 -3/4<=m<=3/4를 얻고 수직 기울기 4/3을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $3$, 정점을 $(-5, 0)$으로 바꾸고 최솟값에서의 접선과 반지름 수직 관계를 이용해 직선 $OP$의 기울기를 구하게 했다.",
    "primaryMethod": "$\\dfrac{y}{x+5}=m$을 점 $(-5, 0)$을 지나는 직선의 기울기로 해석해 접선 조건 $\\dfrac{|5m|}{\\sqrt{m^2+1}}=3$을 푼다.",
    "decisiveStep": "최솟값 $m=-\\dfrac{3}{4}$에 수직인 직선 $OP$의 기울기 $\\dfrac{4}{3}$을 구한다.",
    "crossConceptKeys": [
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-070",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "일대일대응",
      "역함수",
      "경우의 수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 함수 $f: X\\to X$가 일대일대응이고 $f(1)=f^{-1}(1)$, $f(2)\\ne 2$를 모두 만족시킬 때, 함수 $f$의 개수는? [4.7점]",
    "choices": [
      "$36$",
      "$38$",
      "$40$",
      "$42$",
      "$44$"
    ],
    "answer": "①",
    "solution": "$f(1)=f^{-1}(1)$은 $f(f(1))=1$과 동치이므로 $f(1)$의 값에 따라 경우를 나눈다.\n(i) $f(1)=1$인 경우: 남은 $\\{2, 3, 4, 5\\}$에서 자기 자신으로의 일대일대응은 $4!=24$가지이고, 이 중 $f(2)=2$인 경우는 $3!=6$가지이므로 $f(2)\\ne 2$를 만족하는 함수는 $24-6=18$가지이다.\n(ii) $f(1)=2$인 경우: $f(2)=1$이므로 $f(2)\\ne 2$를 자동으로 만족한다. 남은 $\\{3, 4, 5\\}$의 일대일대응은 $3!=6$가지이다.\n(iii) $f(1)=k$ ($k\\in\\{3, 4, 5\\}$)인 경우: $k$를 고르는 방법이 $3$가지이고 $f(k)=1$이다. 남은 $3$개의 원소 중 $2$는 $2$에 대응될 수 없으므로 $2$가 대응될 수 있는 원소는 $2$가지, 나머지 $2$개 원소의 대응은 $2!=2$가지이다. 따라서 $3\\times(2\\times 2)=12$가지이다.\n이상에서 구하는 함수 $f$의 개수는 $18+6+12=36$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "f(1)=f^{-1}(1) 조건에 f(2)!=2 제한을 추가한 일대일대응 함수의 개수를 경우 분류로 세는 순수 함수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(1)=1, f(1)=2, f(1)∈{3,4,5} 세 경우로 나누어 18+6+12=36을 도출하는 순수 경우의 수 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $f(a)=f^{-1}(a)$ 조건에 $f(2)\\ne 2$ 제한을 추가해 $f(1)=2$ 경우와 그 외 경우를 분리해 세게 했다.",
    "primaryMethod": "$f(f(1))=1$을 $f(1)=1$, $f(1)=2$, $f(1)\\in\\{3, 4, 5\\}$의 세 경우로 나눈다.",
    "decisiveStep": "각 경우에서 $f(2)\\ne 2$ 조건을 반영해 $18+6+12=36$을 구한다.",
    "crossConceptKeys": [
      "CC_PERMUTATION_CASE"
    ],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "삼단논법",
      "명제의 대우"
    ],
    "content": "네 조건 $p, q, r, s$에 대하여 세 명제 $p\\to\\sim q$, $r\\to s$와 (가)가 모두 참일 때, 이들로부터 $p\\to\\sim r$가 참임을 보일 수 있다. (가)에 알맞은 것은? [5점]",
    "choices": [
      "$q\\to s$",
      "$\\sim s\\to q$",
      "$s\\to q$",
      "$r\\to\\sim q$",
      "$\\sim p\\to s$"
    ],
    "answer": "③",
    "solution": "$r\\to s$가 참이므로 그 대우인 $\\sim s\\to\\sim r$도 참이다.\n$p\\to\\sim r$가 참임을 삼단논법으로 보이려면 참인 명제 $p\\to\\sim q$와 $\\sim s\\to\\sim r$을 연결하는 명제 $\\sim q\\to\\sim s$가 참이어야 한다.\n명제 $\\sim q\\to\\sim s$와 그 대우 $s\\to q$는 참·거짓이 같으므로 (가)에 알맞은 것은 $s\\to q$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "삼단논법과 대우 명제를 결합해 p->~r을 유도하는 데 필요한 중간 명제 (가)를 찾는 순수 논리 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "r->s의 대우 ~s->~r을 구하고 연결 명제 ~q->~s의 대우 s->q를 찾는 순수 논리 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "결론 $p\\to\\sim r$과 주어진 명제들의 순서를 바꾸어 대우 연결 $\\sim q\\to\\sim s \\iff s\\to q$를 추론하게 했다.",
    "primaryMethod": "$r\\to s$의 대우 $\\sim s\\to\\sim r$을 세우고 $p\\to\\sim q$와 연결할 $\\sim q\\to\\sim s$를 찾는다.",
    "decisiveStep": "대우를 취해 동치인 명제 $s\\to q$를 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "함수의 그래프",
      "부등식"
    ],
    "content": "함수 $y=f(x)$의 그래프가 그림과 같을 때, 부등식 $f(f(x))\\le 0$을 만족시키는 모든 정수 $x$의 값의 합은? [5.1점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 320 250\" width=\"320\" height=\"250\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#374151\"/></marker></defs><g stroke=\"#e5e7eb\" stroke-width=\"1\"><line x1=\"22\" y1=\"50\" x2=\"295\" y2=\"50\"/><line x1=\"22\" y1=\"80\" x2=\"295\" y2=\"80\"/><line x1=\"22\" y1=\"110\" x2=\"295\" y2=\"110\"/><line x1=\"22\" y1=\"140\" x2=\"295\" y2=\"140\"/><line x1=\"22\" y1=\"200\" x2=\"295\" y2=\"200\"/><line x1=\"48\" y1=\"25\" x2=\"48\" y2=\"225\"/><line x1=\"74\" y1=\"25\" x2=\"74\" y2=\"225\"/><line x1=\"126\" y1=\"25\" x2=\"126\" y2=\"225\"/><line x1=\"152\" y1=\"25\" x2=\"152\" y2=\"225\"/><line x1=\"178\" y1=\"25\" x2=\"178\" y2=\"225\"/><line x1=\"204\" y1=\"25\" x2=\"204\" y2=\"225\"/><line x1=\"230\" y1=\"25\" x2=\"230\" y2=\"225\"/><line x1=\"256\" y1=\"25\" x2=\"256\" y2=\"225\"/></g><line x1=\"20\" y1=\"170\" x2=\"300\" y2=\"170\" stroke=\"#374151\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"100\" y1=\"230\" x2=\"100\" y2=\"20\" stroke=\"#374151\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><polyline points=\"22,50 152,200 282,50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"48\" cy=\"80\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"100\" cy=\"140\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"126\" cy=\"170\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"152\" cy=\"200\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"178\" cy=\"170\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"204\" cy=\"140\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"256\" cy=\"80\" r=\"3\" fill=\"#2563eb\"/><g font-family=\"sans-serif\" font-size=\"11\" fill=\"#374151\"><text x=\"303\" y=\"174\" font-style=\"italic\">x</text><text x=\"105\" y=\"22\" font-style=\"italic\">y</text><text x=\"89\" y=\"183\">O</text><text x=\"41\" y=\"184\">-2</text><text x=\"123\" y=\"184\">1</text><text x=\"149\" y=\"184\">2</text><text x=\"175\" y=\"184\">3</text><text x=\"201\" y=\"184\">4</text><text x=\"253\" y=\"184\">6</text><text x=\"86\" y=\"144\">1</text><text x=\"86\" y=\"84\">3</text><text x=\"83\" y=\"204\">-1</text><text x=\"225\" y=\"45\" fill=\"#2563eb\" font-weight=\"bold\">y = f(x)</text></g></svg></div>",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$t=f(x)$로 놓으면 $f(t)\\le 0$이다. 주어진 그래프에서 $f(t)\\le 0$인 $t$의 범위는 $1\\le t\\le 3$이므로\n$$1\\le f(x)\\le 3$$\n이다. 그래프에서 직선 $y=1$과 $y=f(x)$의 교점의 $x$좌표는 $0, 4$이고, 직선 $y=3$과 $y=f(x)$의 교점의 $x$좌표는 $-2, 6$이다.\n따라서 $1\\le f(x)\\le 3$을 만족시키는 $x$의 범위는\n$$-2\\le x\\le 0\\quad\\text{또는}\\quad 4\\le x\\le 6$$\n이므로 구하는 정수 $x$는 $-2, -1, 0, 4, 5, 6$이다.\n그 합은 $(-2)+(-1)+0+4+5+6=12$이므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "V자형 함수 y=f(x)의 그래프를 인라인 SVG로 구현해 발문만으로 독립 판독이 가능하도록 구성함",
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "f(t)<=0의 해 1<=t<=3으로부터 그래프에서 1<=f(x)<=3인 정수 x를 읽어 합을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본과 같은 그래프 판독형으로 복원하되 축 대칭 V자형 그래프($x=2$ 대칭)의 수평선 교점 읽기로 구조를 진화시켰다.",
    "primaryMethod": "$t=f(x)$로 치환해 그래프에서 $f(t)\\le 0$의 범위 $1\\le t\\le 3$을 읽는다.",
    "decisiveStep": "그래프에서 $1\\le f(x)\\le 3$에 해당하는 구간 $[-2, 0]\\cup[4, 6]$의 정수 합 $12$를 구한다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_GRAPH"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "이차함수와 직선",
      "산술평균과 기하평균"
    ],
    "content": "양수 $a$에 대하여 이차함수 $f(x)=x^2-4ax$의 그래프와 직선 $g(x)=\\dfrac{1}{a}x$가 원점 $O$와 점 $A$에서 만난다. 이 이차함수의 꼭짓점을 $B$, 선분 $AB$의 중점을 $C$라 하고 점 $C$에서 $y$축에 내린 수선의 발을 $H$라 할 때, 선분 $CH$의 길이의 최솟값은? [5.2점]",
    "choices": [
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{5}$",
      "$\\sqrt{6}$",
      "$\\sqrt{7}$"
    ],
    "answer": "④",
    "solution": "$f(x)=g(x)$에서 $x^2-4ax=\\dfrac{1}{a}x$, 즉 $x\\left(x-4a-\\dfrac{1}{a}\\right)=0$이므로 점 $A$의 $x$좌표는 $4a+\\dfrac{1}{a}$이다.\n또한 $f(x)=(x-2a)^2-4a^2$이므로 꼭짓점 $B$의 $x$좌표는 $2a$이다.\n선분 $AB$의 중점 $C$의 $x$좌표는\n$$\\dfrac{\\left(4a+\\dfrac{1}{a}\\right)+2a}{2}=3a+\\dfrac{1}{2a}$$\n이고 $a>0$이므로 $C$의 $x$좌표는 양수이다. 따라서 선분 $CH$의 길이는 $3a+\\dfrac{1}{2a}$이다.\n산술평균과 기하평균의 관계에 의하여\n$$\\overline{CH}=3a+\\dfrac{1}{2a}\\ge 2\\sqrt{3a\\cdot\\dfrac{1}{2a}}=2\\sqrt{\\dfrac{3}{2}}=\\sqrt{6}$$\n(등호는 $3a=\\dfrac{1}{2a}$, 즉 $a=\\dfrac{1}{\\sqrt{6}}$일 때 성립)\n따라서 최솟값은 $\\sqrt{6}$이며 정답은 ④이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 교점 A, 꼭짓점 B의 중점 C의 x좌표를 a의 식으로 나타내고 산술-기하 평균을 적용하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x_A=4a+1/a, x_B=2a에서 중점 x_C=3a+1/(2a)를 구하고 최솟값 √6을 도출하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수를 $-4a$로 조정해 중점의 $x$좌표 $3a+\\dfrac{1}{2a}$의 최솟값 $\\sqrt{6}$을 구하게 했다.",
    "primaryMethod": "교점 $A$와 꼭짓점 $B$의 $x$좌표를 구해 중점 $C$의 $x$좌표 $3a+\\dfrac{1}{2a}$를 얻는다.",
    "decisiveStep": "$a>0$에서 산술·기하 평균을 적용해 최솟값 $\\sqrt{6}$을 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTEX",
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "역함수"
    ],
    "content": "[서술형 1] 두 일차함수 $f(x)=ax+b$, $g(x)=2x-a$가 $(g\\circ f)(x)=6x+5$를 만족시킬 때, $f^{-1}(7)$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$1$",
    "solution": "$(g\\circ f)(x)=g(f(x))=2(ax+b)-a=2ax+(2b-a)$이다.\n이 식이 $6x+5$와 같으므로 계수를 비교하면\n$$2a=6,\\quad 2b-a=5$$\n따라서 $a=3$이고 $2b-3=5$에서 $b=4$이므로 $f(x)=3x+4$이다.\n$f^{-1}(7)=k$라 하면 $f(k)=7$이므로\n$$3k+4=7 \\implies k=1$$\n따라서 구하는 값은 $1$이다.",
    "questionPlan": {
      "reason": "두 일차함수의 합성 (g∘f)(x)=6x+5로부터 계수를 결정하고 역함수 함숫값을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "2ax+(2b-a)=6x+5 계수 비교로 f(x)=3x+4를 구하고 f(k)=7에서 k=1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 순서를 $g\\circ f$로 바꾸고 상수항 부호를 $-a$로 두어 계수 비교 후 $f^{-1}(7)$을 구하게 했다.",
    "primaryMethod": "$(g\\circ f)(x)=2ax+(2b-a)=6x+5$의 계수를 비교해 $a=3, b=4$를 구한다.",
    "decisiveStep": "$f(k)=3k+4=7$에서 $f^{-1}(7)=1$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "두 직선의 평행과 일치",
      "두 직선의 수직"
    ],
    "content": "[서술형 2] 두 직선 $(a+1)x+2y+3=0$과 $x+ay-3=0$이 평행하기 위한 상수 $a$의 값을 $\\alpha$, 일치하기 위한 $a$의 값을 $\\beta$, 수직이기 위한 $a$의 값을 $\\gamma$라 할 때, $\\alpha\\beta\\gamma$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{2}{3}$",
    "solution": "두 직선이 평행 또는 일치하려면 $\\dfrac{a+1}{1}=\\dfrac{2}{a}$이어야 하므로\n$$a^2+a-2=0 \\implies (a+2)(a-1)=0 \\implies a=-2\\text{ 또는 } a=1$$\n(i) $a=1$일 때: $\\dfrac{1+1}{1}=\\dfrac{2}{1}=2\\ne\\dfrac{3}{-3}$이므로 두 직선은 평행하다. 따라서 $\\alpha=1$이다.\n(ii) $a=-2$일 때: $\\dfrac{-2+1}{1}=\\dfrac{2}{-2}=\\dfrac{3}{-3}=-1$이므로 두 직선은 일치한다. 따라서 $\\beta=-2$이다.\n(iii) 두 직선이 수직이려면 $(a+1)\\cdot 1+2\\cdot a=0$이어야 하므로 $3a+1=0$, 즉 $\\gamma=-\\dfrac{1}{3}$이다.\n따라서 $\\alpha\\beta\\gamma=1\\cdot(-2)\\cdot\\left(-\\dfrac{1}{3}\\right)=\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "reason": "일반형 두 직선의 평행·일치·수직 조건을 만족하는 매개변수 값을 각각 구해 곱하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수 비와 상수항 비를 비교해 α=1, β=-2를 구하고 내적 조건으로 γ=-1/3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 구성을 $(a+1)x+2y+3=0$, $x+ay-3=0$으로 바꾸어 평행·일치·수직 조건을 모두 판별하게 했다.",
    "primaryMethod": "계수 비 $\\dfrac{a+1}{1}=\\dfrac{2}{a}$에서 $a=1, -2$를 구한 뒤 상수항 비로 $\\alpha=1, \\beta=-2$를 구분한다.",
    "decisiveStep": "수직 조건 $(a+1)+2a=0$에서 $\\gamma=-\\dfrac{1}{3}$을 구해 $\\alpha\\beta\\gamma=\\dfrac{2}{3}$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-307",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PERP_COMBINED"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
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
      "원과 직선의 접선"
    ],
    "content": "[서술형 3] 원 $x^2+y^2-8x+6y+16=0$을 직선 $y=x$에 대하여 대칭이동시킨 원이 직선 $y=mx$에 접할 때, 상수 $m$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-\\dfrac{7}{24}$",
    "solution": "원 $x^2+y^2-8x+6y+16=0$을 표준형으로 고치면\n$$(x-4)^2+(y+3)^2=9$$\n이므로 중심이 $(4, -3)$이고 반지름의 길이가 $3$인 원이다.\n이 원을 직선 $y=x$에 대하여 대칭이동시키면 중심이 $(-3, 4)$이고 반지름의 길이가 $3$인 원이 된다.\n이 원이 직선 $mx-y=0$에 접하므로 원의 중심 $(-3, 4)$와 직선 사이의 거리는 반지름 $3$과 같다.\n$$\\dfrac{|-3m-4|}{\\sqrt{m^2+1}}=3 \\implies (3m+4)^2=9(m^2+1)$$\n$$9m^2+24m+16=9m^2+9 \\implies 24m=-7 \\implies m=-\\dfrac{7}{24}$$\n따라서 구하는 상수 $m$의 값은 $-\\dfrac{7}{24}$이다.",
    "questionPlan": {
      "reason": "원을 직선 y=x에 대칭이동시킨 뒤 원점을 지나는 직선 y=mx와 접할 조건으로 m을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭이동한 중심 (-3,4)와 직선 y=mx 사이 거리=3에서 9m^2이 소거되어 m=-7/24를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭을 직선 $y=x$ 대칭이동으로 바꾸고 반지름과 중심 $x$좌표 절댓값이 같아 일차방정식으로 풀리게 구성했다.",
    "primaryMethod": "표준형에서 중심 $(4, -3)$을 구해 $y=x$ 대칭이동한 중심 $(-3, 4)$를 얻는다.",
    "decisiveStep": "점과 직선 사이 거리 등식 $\\dfrac{|-3m-4|}{\\sqrt{m^2+1}}=3$을 풀어 $m=-\\dfrac{7}{24}$을 구한다.",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6.0,
    "questionType": "서술형",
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
      "구간별 함수",
      "합성함수",
      "역함수"
    ],
    "content": "[서술형 4] 함수 $f(x)=\\begin{cases}x^2+3&(x\\ge 0)\\\\x+3&(x<0)\\end{cases}$와 $g(x)=2x+3$에 대하여 $h=f^{-1}\\circ g\\circ f$라 할 때, $h(-2)+h(-4)$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$\\sqrt{2}-2$",
    "solution": "$f(x)$는 $x\\ge 0$일 때 $f(x)\\ge 3$이고, $x<0$일 때 $f(x)<3$이며 실수 전체의 집합에서 일대일대응이다.\n(i) $h(-2)=f^{-1}(g(f(-2)))$에서 $f(-2)=-2+3=1$이므로\n$$g(f(-2))=g(1)=2\\cdot 1+3=5$$\n$f^{-1}(5)=p$라 하면 $f(p)=5\\ge 3$이므로 $p\\ge 0$이고 $p^2+3=5$, 즉 $p=\\sqrt{2}$이다.\n(ii) $h(-4)=f^{-1}(g(f(-4)))$에서 $f(-4)=-4+3=-1$이므로\n$$g(f(-4))=g(-1)=2\\cdot(-1)+3=1$$\n$f^{-1}(1)=q$라 하면 $f(q)=1<3$이므로 $q<0$이고 $q+3=1$, 즉 $q=-2$이다.\n따라서 $h(-2)+h(-4)=\\sqrt{2}-2$이다.",
    "questionPlan": {
      "reason": "구간별 정의된 일대일대응 f와 일차함수 g의 합성 h=f^{-1}∘g∘f의 함숫값 합을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치역 경계 y=3을 기준으로 x>=0과 x<0 분기를 판별해 √2와 -2를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 경계값과 $g(x)=2x+3$의 기울기를 바꾸어 역함수 치역 분기($y\\ge 3$ vs $y<3$)를 정확히 판단하게 했다.",
    "primaryMethod": "$f(-2)=1$, $f(-4)=-1$과 $g(x)=2x+3$을 차례로 계산해 $f^{-1}(5)$와 $f^{-1}(1)$로 환원한다.",
    "decisiveStep": "치역 경계 $3$을 기준으로 $5\\ge 3$에서 $\\sqrt{2}$, $1<3$에서 $-2$를 구해 더한다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  }
];
