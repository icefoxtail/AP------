window.examTitle = "21_제일고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2021 제일고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_제일고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/21_제일고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    3,
    2,
    5,
    3,
    2,
    4,
    5,
    1,
    3,
    4,
    5,
    2,
    4,
    1,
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
    "points": 4.0,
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
    "category": "점의 대칭이동과 평행이동",
    "tags": [
      "객관식",
      "도형의 이동",
      "대칭이동",
      "평행이동"
    ],
    "content": "점 $(a, b)$를 직선 $y=x$에 대하여 대칭이동한 후, $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 점의 좌표가 $(2, -1)$일 때, $ab$의 값은? [4.0점]",
    "choices": [
      "$-30$",
      "$-25$",
      "$-20$",
      "$20$",
      "$25$"
    ],
    "answer": "②",
    "solution": "점 $(a, b)$를 직선 $y=x$에 대하여 대칭이동한 점의 좌표는 $(b, a)$이다.\n이 점을 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 점의 좌표는 $(b-3, a+4)$이다.\n이동한 점이 $(2, -1)$과 일치하므로 $b-3=2$, $a+4=-1$에서 $a=-5$, $b=5$이다.\n따라서 $ab=(-5)\\times 5=-25$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "직선 y=x 대칭이동과 평행이동을 연속 적용한 점의 좌표로 ab를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(a,b)를 (b,a)로 대칭이동한 뒤 (-3,4) 평행이동하여 a=-5, b=5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 평행이동에서 직선 $y=x$ 대칭이동을 선행 단계로 추가해 합성 이동으로 발전시켰다.",
    "primaryMethod": "점 $(a, b)$를 직선 $y=x$에 대하여 대칭이동한 점 $(b, a)$에 평행이동을 적용한다.",
    "decisiveStep": "$(b-3, a+4)=(2, -1)$에서 $a=-5, b=5$를 구해 $ab=-25$를 계산한다.",
    "crossConceptKeys": [
      "CC_SYMMETRY_YX"
    ],
    "conditionKeys": [
      "COND_TARGET_POINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "category": "도형의 대칭이동과 원의 넓이",
    "tags": [
      "객관식",
      "도형의 이동",
      "대칭이동",
      "원의 방정식"
    ],
    "content": "직선 $2x-3y+4=0$을 직선 $y=x$에 대하여 대칭이동한 직선을 $l$, 원 $(x-2)^2+(y+k)^2=9$를 $x$축에 대하여 대칭이동한 원을 $C$라 하자. 직선 $l$이 원 $C$의 넓이를 이등분할 때, 상수 $k$의 값은? [4.2점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "직선 $2x-3y+4=0$을 직선 $y=x$에 대하여 대칭이동한 직선 $l$의 방정식은 $x$와 $y$를 바꾸어\n$2y-3x+4=0$, 즉 $3x-2y-4=0$이다.\n원 $(x-2)^2+(y+k)^2=9$의 중심 $(2, -k)$를 $x$축에 대하여 대칭이동한 원 $C$의 중심은 $(2, k)$이다.\n직선 $l$이 원 $C$의 넓이를 이등분하려면 원 $C$의 중심 $(2, k)$를 지나야 하므로\n$3\\times 2-2k-4=0 \\implies 2-2k=0 \\implies k=1$이다. 정답은 ③이다.",
    "questionPlan": {
      "reason": "직선의 y=x 대칭이동과 원의 x축 대칭이동을 결합해 넓이 이등분 조건으로 k를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 l: 3x-2y-4=0이 원 C의 중심 (2,k)를 지남을 이용해 k=1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동의 축을 각각 $y=x$와 $x$축으로 바꾸어 대칭 변환의 다양성을 높였다.",
    "primaryMethod": "직선 $l$의 방정식과 원 $C$의 중심 좌표를 각각의 대칭이동 규칙으로 구한다.",
    "decisiveStep": "직선 $3x-2y-4=0$에 원 $C$의 중심 $(2, k)$를 대입해 $k=1$을 얻는다.",
    "crossConceptKeys": [
      "CC_CIRCLE_CENTER"
    ],
    "conditionKeys": [
      "COND_AREA_BISECT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.3,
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
    "category": "서로 같은 함수",
    "tags": [
      "객관식",
      "함수",
      "서로 같은 함수",
      "정의역"
    ],
    "content": "집합 $X=\\{-1, 2\\}$를 정의역으로 하는 두 함수 $f(x)=x^3-4x+5$, $g(x)=ax^2+bx+1$에 대하여 $f=g$일 때, $ab$의 값은? (단, $a, b$는 상수이다.) [4.3점]",
    "choices": [
      "$-15$",
      "$-12$",
      "$-8$",
      "$8$",
      "$12$"
    ],
    "answer": "②",
    "solution": "두 함수 $f$와 $g$가 서로 같으므로 정의역 $X$의 모든 원소에 대하여 함숫값이 같아야 한다.\n$f(-1)=(-1)^3-4(-1)+5=8$, $g(-1)=a-b+1$이므로 $a-b=7$이다.\n$f(2)=2^3-4\\cdot 2+5=5$, $g(2)=4a+2b+1$이므로 $4a+2b=4$, 즉 $2a+b=2$이다.\n두 식을 연립하여 더하면 $3a=9 \\implies a=3$이고, $b=3-7=-4$이다.\n따라서 $ab=3\\times(-4)=-12$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "정의역 {-1,2}에서 삼차함수와 이차함수가 같을 조건으로 계수 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(-1)=g(-1)과 f(2)=g(2)를 연립해 a=3, b=-4를 구하고 ab=-12를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수와 이차함수의 비교에서 삼차함수와 이차함수의 계수 연립으로 식의 차수를 높였다.",
    "primaryMethod": "정의역의 원소 $-1, 2$에 대하여 $f(-1)=g(-1)$, $f(2)=g(2)$를 세운다.",
    "decisiveStep": "연립방정식 $a-b=7, 2a+b=2$를 풀어 $a=3, b=-4$를 얻는다.",
    "crossConceptKeys": [
      "CC_LINEAR_SYSTEM"
    ],
    "conditionKeys": [
      "COND_EQUAL_FUNC"
    ],
    "integrationPattern": "SYSTEM_SOLVE",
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
    "category": "집합의 뜻",
    "tags": [
      "객관식",
      "집합",
      "집합의 뜻",
      "공집합"
    ],
    "content": "〈보기〉에서 집합인 것만을 있는 대로 고른 것은? [4.0점]<br>〈보기〉<br>ㄱ. 방정식 $x^2+2x+5=0$의 실수인 해의 모임<br>ㄴ. $1$에 가까운 무리수의 모임<br>ㄷ. 키가 큰 학생들의 모임<br>ㄹ. $15$ 이하의 소수의 모임<br>ㅁ. $10$보다 작은 $3$의 양의 배수의 모임",
    "choices": [
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄹ, ㅁ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄹ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. 방정식 $x^2+2x+5=0$의 판별식 $D/4=1-5=-4<0$이므로 실수인 해는 없으며, 원소가 없는 공집합 $\\varnothing$은 집합이다.\nㄴ. '가까운'의 기준이 명확하지 않으므로 집합이 아니다.\nㄷ. '큰'의 기준이 명확하지 않으므로 집합이 아니다.\nㄹ. $2, 3, 5, 7, 11, 13$으로 대상이 분명하므로 집합이다.\nㅁ. $3, 6, 9$로 대상이 분명하므로 집합이다.\n따라서 집합인 것은 ㄱ, ㄹ, ㅁ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "공집합을 포함하여 집합인 모임을 〈보기〉에서 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식으로 공집합 ㄱ이 집합임을 확인하고 주관적 기준 ㄴ, ㄷ을 제외하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 개수 세기에서 〈보기〉 조합 선택으로 바꾸고 이차방정식 판별식과 연결한 공집합(ㄱ)을 넣었다.",
    "primaryMethod": "각 모임의 조건이 객관적으로 판별 가능한지 확인하되 공집합도 집합임에 유의한다.",
    "decisiveStep": "ㄱ(공집합), ㄹ, ㅁ이 명확한 기준을 가지므로 정답 ⑤를 선택한다.",
    "crossConceptKeys": [
      "CC_EMPTY_SET"
    ],
    "conditionKeys": [
      "COND_WELL_DEFINED"
    ],
    "integrationPattern": "BOGI_CHECK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-080",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.3,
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
    "category": "부분집합의 개수",
    "tags": [
      "객관식",
      "집합",
      "부분집합",
      "진부분집합"
    ],
    "content": "집합 $A=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$의 진부분집합 $X$ 중에서 $1, 2$를 원소로 갖지 않고, $\\{3, 4, 5\\}$의 원소를 적어도 하나 이상 포함하는 집합 $X$의 개수는? [4.3점]",
    "choices": [
      "$48$",
      "$55$",
      "$56$",
      "$63$",
      "$64$"
    ],
    "answer": "③",
    "solution": "집합 $X$는 $1, 2$를 원소로 갖지 않으므로 $A$의 부분집합 중 $\\{3, 4, 5, 6, 7, 8\\}$의 부분집합이어야 하며, 이미 $1, 2\\notin X$이므로 $X=A$인 경우는 자동으로 제외된다.\n$\\{3, 4, 5, 6, 7, 8\\}$의 부분집합의 개수는 $2^6=64$이다.\n이 중에서 $\\{3, 4, 5\\}$의 원소를 하나도 포함하지 않는 집합은 $\\{6, 7, 8\\}$의 부분집합이므로 그 개수는 $2^3=8$이다.\n따라서 구하는 집합 $X$의 개수는 $64-8=56$이므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "제외 원소와 '적어도 하나 포함' 조건을 만족하는 진부분집합의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지 6개 원소 부분집합 64개에서 {3,4,5} 미포함 8개를 빼 56을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 2개의 '또는' 조건을 원소 3개의 '적어도 하나 포함' 여사건 조건으로 확장했다.",
    "primaryMethod": "$1, 2$를 제외한 $6$개 원소의 부분집합 수 $2^6$에서 $\\{3, 4, 5\\}$를 모두 제외한 경우 $2^3$을 뺀다.",
    "decisiveStep": "이미 $X \\ne A$이므로 진부분집합 $1$을 추가로 빼지 않고 $64-8=56$을 구한다.",
    "crossConceptKeys": [
      "CC_COMPLEMENT_COUNT"
    ],
    "conditionKeys": [
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "COMPLEMENTARY",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산법칙",
    "tags": [
      "객관식",
      "집합",
      "집합의 연산법칙",
      "드모르간의 법칙"
    ],
    "content": "다음은 전체집합 $U$의 두 부분집합 $A, B$에 대하여 $(B\\cup A^c)^c\\cup (A\\cap B)=A$가 성립함을 보이는 과정이다. ㉠, ㉡, ㉢에 사용된 집합의 연산법칙을 차례로 나열한 것은? [4.2점]<br>$$\\begin{aligned}(B\\cup A^c)^c\\cup (A\\cap B) &= (B^c\\cap A)\\cup (A\\cap B) && \\cdots\\text{㉠} \\\\ &= (A\\cap B^c)\\cup (A\\cap B) && \\cdots\\text{㉡} \\\\ &= A\\cap (B^c\\cup B) && \\cdots\\text{㉢} \\\\ &= A\\cap U = A\\end{aligned}$$",
    "choices": [
      "교환-드모르간-분배",
      "드모르간-교환-분배",
      "드모르간-분배-교환",
      "분배-교환-드모르간",
      "교환-결합-분배"
    ],
    "answer": "②",
    "solution": "㉠: $(B\\cup A^c)^c=B^c\\cap (A^c)^c=B^c\\cap A$는 드모르간의 법칙을 적용한 것이다.\n㉡: $B^c\\cap A=A\\cap B^c$는 교집합에 대한 교환법칙을 적용한 것이다.\n㉢: $(A\\cap B^c)\\cup (A\\cap B)=A\\cap (B^c\\cup B)$는 분배법칙을 적용한 것이다.\n따라서 ㉠, ㉡, ㉢에 사용된 연산법칙은 차례로 드모르간-교환-분배이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "새로운 집합 항등식 증명 과정에서 빈칸 ㉠, ㉡, ㉢의 연산법칙을 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "드모르간의 법칙, 교환법칙, 분배법칙의 적용 위치를 각각 확인하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존의 $(A\\cup B)\\cap(B\\cap A^c)^c=A$ 대신 $(B\\cup A^c)^c\\cup(A\\cap B)=A$로 항등식을 교체했다.",
    "primaryMethod": "각 등호 단계에서 괄호 전개, 순서 바꿈, 공통 인수 묶기 중 무엇이 일어났는지 살핀다.",
    "decisiveStep": "드모르간의 법칙(㉠), 교환법칙(㉡), 분배법칙(㉢) 순서임을 확인한다.",
    "crossConceptKeys": [
      "CC_DEMORGAN_LAW"
    ],
    "conditionKeys": [
      "COND_IDENTITY_PROOF"
    ],
    "integrationPattern": "STEP_MATCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-090",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_COMPOSITE"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산",
    "tags": [
      "객관식",
      "집합",
      "약수와 서로소",
      "대칭차집합"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 }14\\text{ 이하의 자연수}\\}$의 두 부분집합 $A=\\{x\\mid x\\text{는 }14\\text{의 양의 약수}\\}$, $B=\\{x\\mid x\\text{는 }12\\text{와 서로소인 수}\\}$에 대하여 다음 중 옳은 것은? [4.6점]",
    "choices": [
      "$(A\\cup B)^c=\\{3, 4, 6, 8, 9, 12\\}$",
      "$A-B=\\{2, 7, 14\\}$",
      "$B\\cap A^c=\\{5, 7, 11, 13\\}$",
      "$(A-B)\\cup (B-A)=\\{2, 5, 11, 13, 14\\}$",
      "$A\\cap B^c=\\{1, 2, 14\\}$"
    ],
    "answer": "④",
    "solution": "$U=\\{1, 2, 3, \\ldots, 14\\}$에서\n$A=\\{1, 2, 7, 14\\}$, $B=\\{1, 5, 7, 11, 13\\}$이다.\n① $A\\cup B=\\{1, 2, 5, 7, 11, 13, 14\\}$이므로 $(A\\cup B)^c=\\{3, 4, 6, 8, 9, 10, 12\\}$이다. (거짓)\n② $A-B=\\{2, 14\\}$이다. (거짓)\n③ $B\\cap A^c=B-A=\\{5, 11, 13\\}$이다. (거짓)\n④ $(A-B)\\cup (B-A)=\\{2, 14\\}\\cup \\{5, 11, 13\\}=\\{2, 5, 11, 13, 14\\}$이다. (참)\n⑤ $A\\cap B^c=A-B=\\{2, 14\\}$이다. (거짓)\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "reason": "약수 집합과 서로소 집합의 대칭차집합을 포함한 집합 연산 선지를 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A={1,2,7,14}, B={1,5,7,11,13}을 구해 각 선지의 연산 결과를 대조하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합을 $14$ 이하 자연수로 바꾸고 정답 선지를 대칭차집합 $(A-B)\\cup(B-A)$로 발전시켰다.",
    "primaryMethod": "$A=\\{1, 2, 7, 14\\}$와 $B=\\{1, 5, 7, 11, 13\\}$을 원소나열법으로 정확히 구한다.",
    "decisiveStep": "$A-B=\\{2, 14\\}$와 $B-A=\\{5, 11, 13\\}$의 합집합을 구해 ④를 선택한다.",
    "crossConceptKeys": [
      "CC_COPRIME_DEF"
    ],
    "conditionKeys": [
      "COND_SET_ELEMENTS"
    ],
    "integrationPattern": "CHOICE_VERIFY",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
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
    "category": "배수의 집합과 원소의 개수",
    "tags": [
      "객관식",
      "집합",
      "배수의 집합",
      "원소의 개수"
    ],
    "content": "$100$ 이하의 자연수 전체의 집합에서 $k$의 배수의 집합을 $A_k$라 할 때, 집합 $(A_6\\cup A_{10})\\cap A_4$의 원소의 개수는? [4.4점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "분배법칙에 의하여\n$(A_6\\cup A_{10})\\cap A_4 = (A_6\\cap A_4)\\cup (A_{10}\\cap A_4)$이다.\n$6$과 $4$의 최소공배수는 $12$, $10$과 $4$의 최소공배수는 $20$이므로\n$(A_6\\cap A_4)\\cup (A_{10}\\cap A_4) = A_{12}\\cup A_{20}$이다.\n$100$ 이하의 자연수 중 $12$의 배수는 $8$개($12, 24, \\ldots, 96$), $20$의 배수는 $5$개($20, 40, \\ldots, 100$)이고,\n$12$와 $20$의 최소공배수인 $60$의 배수 $A_{12}\\cap A_{20}=A_{60}$의 원소는 $1$개($60$)이다.\n따라서 $n(A_{12}\\cup A_{20})=8+5-1=12$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "배수 집합의 합집합과 교집합에 분배법칙과 포함-배제 원리를 적용해 원소 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(A_6 ∪ A_10) ∩ A_4 = A_12 ∪ A_20으로 정리한 뒤 8+5-1=12를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 교집합-합집합 구조에서 분배법칙으로 $A_{12}\\cup A_{20}$이 도출되어 포함-배제를 쓰도록 발전시켰다.",
    "primaryMethod": "분배법칙과 최소공배수를 이용해 $(A_6\\cup A_{10})\\cap A_4=A_{12}\\cup A_{20}$으로 변형한다.",
    "decisiveStep": "$n(A_{12})+n(A_{20})-n(A_{60})=8+5-1=12$를 계산한다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION"
    ],
    "conditionKeys": [
      "COND_LEQ_100"
    ],
    "integrationPattern": "DISTRIBUTIVE_COUNT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
    "category": "명제의 역과 대우",
    "tags": [
      "객관식",
      "명제",
      "명제의 역과 대우",
      "진리집합"
    ],
    "content": "$x, y$가 실수일 때, 두 조건 $p, q$에 대하여 명제 $p\\to q$의 대우는 참이고 역은 거짓인 것은? [4.2점]",
    "choices": [
      "$p: x=2,\\ q: x^2-3x+2=0$",
      "$p: x^2=9,\\ q: x=3$",
      "$p: x^3=1,\\ q: x=1$",
      "$p: x^2+y^2=0,\\ q: |x|+|y|=0$",
      "$p: xy>0,\\ q: x>0\\text{이고 }y>0$"
    ],
    "answer": "①",
    "solution": "명제 $p\\to q$의 대우가 참이라는 것은 $p\\to q$가 참임을 뜻하고, 역 $q\\to p$가 거짓이므로 두 조건의 진리집합 $P, Q$에 대하여 $P\\subset Q$이고 $P\\neq Q$이어야 한다.\n① $P=\\{2\\}$, $Q=\\{1, 2\\}$이므로 $P\\subset Q$이고 $P\\neq Q$이다. (참)\n② $P=\\{-3, 3\\}$, $Q=\\{3\\}$이므로 $Q\\subset P$이다. (대우 거짓, 역 참)\n③ $x$가 실수이므로 $P=Q=\\{1\\}$이다. (대우 참, 역 참)\n④ $x, y$가 실수이므로 $P=Q=\\{(0, 0)\\}$이다. (대우 참, 역 참)\n⑤ $x<0, y<0$일 때 $xy>0$이므로 반례가 존재해 대우가 거짓이다.\n따라서 조건을 만족시키는 것은 ①이다.",
    "questionPlan": {
      "reason": "명제 p→q의 대우는 참이고 역은 거짓인 조건 쌍을 찾는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우 참(=원명제 참)과 역 거짓을 P⊂Q, P≠Q로 해석해 각 선지를 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존의 '역 참·대우 거짓'에서 '대우 참·역 거짓'으로 판별 방향을 반전하고 새로운 조건 쌍을 배치했다.",
    "primaryMethod": "대우가 참이고 역이 거짓인 조건을 진리집합 포함 관계 $P \\subsetneq Q$로 바꾼다.",
    "decisiveStep": "①에서 $P=\\{2\\} \\subsetneq \\{1, 2\\}=Q$임을 확인해 정답을 고른다.",
    "crossConceptKeys": [
      "CC_TRUTH_SET"
    ],
    "conditionKeys": [
      "COND_CONTRA_TRUE"
    ],
    "integrationPattern": "TRUTH_TABLE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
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
    "category": "충분조건과 필요조건",
    "tags": [
      "객관식",
      "명제",
      "충분조건",
      "필요조건",
      "벤다이어그램"
    ],
    "content": "전체집합 $U$의 세 조건 $p, q, r$의 진리집합 $P, Q, R$의 포함 관계가 아래 그림과 같을 때, 다음 중 항상 옳은 것은? [4.4점]<br><svg viewBox=\"0 0 280 165\" width=\"260\" height=\"153\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><rect x=\"10\" y=\"10\" width=\"260\" height=\"145\" rx=\"8\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"20\" y=\"28\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\">U</text><ellipse cx=\"95\" cy=\"86\" rx=\"64\" ry=\"48\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.7\"/><text x=\"48\" y=\"54\" font-size=\"13\" font-weight=\"600\" fill=\"#1d4ed8\">P</text><circle cx=\"105\" cy=\"92\" r=\"27\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"1.7\"/><text x=\"100\" y=\"96\" font-size=\"13\" font-weight=\"600\" fill=\"#0f766e\">R</text><circle cx=\"212\" cy=\"86\" r=\"40\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"1.7\"/><text x=\"207\" y=\"90\" font-size=\"13\" font-weight=\"600\" fill=\"#b91c1c\">Q</text></svg>",
    "choices": [
      "$p$는 $r$이기 위한 충분조건이다.",
      "$q$는 $r$이기 위한 필요조건이다.",
      "$\\sim q$는 $r$이기 위한 필요조건이다.",
      "$p$는 $\\sim q$이기 위한 필요조건이다.",
      "$\\sim r$은 $\\sim p$이기 위한 충분조건이다."
    ],
    "answer": "③",
    "solution": "주어진 벤다이어그램에서 $R\\subset P$이고 $P\\cap Q=\\varnothing$이다.\n$P\\cap Q=\\varnothing$이므로 $R\\subset P\\subset Q^c$가 성립한다.\n① $P\\not\\subset R$이므로 $p$는 $r$이기 위한 충분조건이 아니다. (거짓)\n② $R\\not\\subset Q$이므로 $q$는 $r$이기 위한 필요조건이 아니다. (거짓)\n③ $R\\subset Q^c$이므로 $r\\implies \\sim q$가 성립하여 $\\sim q$는 $r$이기 위한 필요조건이다. (참)\n④ $Q^c\\not\\subset P$이므로 $p$는 $\\sim q$이기 위한 필요조건이 아니다. (거짓)\n⑤ $R\\subset P$에서 $P^c\\subset R^c$이지만 $R^c\\not\\subset P^c$이므로 거짓이다.\n따라서 항상 옳은 것은 ③이다.",
    "questionPlan": {
      "reason": "SVG 벤다이어그램(R⊂P, P∩Q=∅)으로부터 충분·필요조건을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "그림에서 R⊂P⊂Q^c를 읽어 r⇒∼q, 즉 ∼q가 r의 필요조건임을 보이는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 벤다이어그램 구조를 $R\\subset P$, $P\\cap Q=\\varnothing$으로 재설계하고 SVG 시각 자료를 구현했다.",
    "primaryMethod": "벤다이어그램에서 $R\\subset P$와 $P\\cap Q=\\varnothing$, 즉 $R\\subset P\\subset Q^c$를 읽어 낸다.",
    "decisiveStep": "$R\\subset Q^c$로부터 $r\\implies \\sim q$, 즉 $\\sim q$가 $r$의 필요조건임을 판정한다.",
    "crossConceptKeys": [
      "CC_SET_COMPLEMENT"
    ],
    "conditionKeys": [
      "COND_VENN_DIAGRAM"
    ],
    "integrationPattern": "DIAGRAM_INFER",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.7,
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
    "category": "귀류법을 이용한 증명",
    "tags": [
      "객관식",
      "명제",
      "귀류법",
      "무리수"
    ],
    "content": "다음은 명제 '$a^2$이 $5$의 배수이면 $a$도 $5$의 배수이다.'(단, $a$는 자연수)가 참임을 이용하여 $\\sqrt{5}$가 무리수임을 귀류법으로 증명한 과정이다. 다음 과정 중 잘못된 부분은? [4.7점]<br>$\\sqrt{5}$가 (가) 유리수라고 가정하면 $\\sqrt{5}=\\dfrac{a}{b}$ ($a, b$는 (나) 서로소인 자연수)로 나타낼 수 있다. 양변을 제곱하여 정리하면 $a^2=5b^2$이다. 이때 $a^2$이 $5$의 배수이므로 $a$도 (다) $5$의 배수이다. $a=5k$ ($k$는 자연수)로 놓고 위의 식에 대입하면 (라) $b^2=25k^2$이다. 따라서 $b$도 $5$의 배수가 되어 $a, b$가 서로소라는 가정에 모순이다.",
    "choices": [
      "(가) 유리수",
      "(나) 서로소인 자연수",
      "(다) $5$의 배수",
      "(라) $b^2=25k^2$",
      "(마) 서로소라는 가정에 모순"
    ],
    "answer": "④",
    "solution": "$a=5k$ ($k$는 자연수)를 $a^2=5b^2$에 대입하면 $(5k)^2=5b^2$, 즉 $25k^2=5b^2$이다.\n양변을 $5$로 나누면 $b^2=5k^2$이 되어야 한다.\n따라서 (라)의 $b^2=25k^2$은 잘못된 식이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "√5의 무리수 귀류법 증명에서 식 대입 오류를 찾아내는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(5k)^2=5b^2의 양변을 5로 나눈 올바른 식이 b^2=5k^2임을 짚어 (라)의 오류를 밝히는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순한 정수 범위 함정 대신 $a=5k$ 대입 후 약분 오류($b^2=25k^2$)를 판별하도록 오류 포인트를 전환했다.",
    "primaryMethod": "귀류법의 각 단계에서 가정, 약수 성질, 대입 식의 동치 변형을 순서대로 검산한다.",
    "decisiveStep": "$a=5k$를 $a^2=5b^2$에 대입해 얻는 식이 $b^2=5k^2$임을 확인해 (라)를 고른다.",
    "crossConceptKeys": [
      "CC_IRRATIONAL_PROOF"
    ],
    "conditionKeys": [
      "COND_COPRIME_NATURAL"
    ],
    "integrationPattern": "PROOF_AUDIT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-098",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "절대부등식과 최솟값",
    "tags": [
      "객관식",
      "명제",
      "산술평균과 기하평균",
      "코시-슈바르츠 부등식"
    ],
    "content": "$x>0$, $y>0$이고 $2x+y=3$일 때, $\\left(2x+\\dfrac{1}{x}\\right)^2+\\left(y+\\dfrac{2}{y}\\right)^2$의 최솟값은? [5.2점]",
    "choices": [
      "$14$",
      "$\\dfrac{137}{9}$",
      "$\\dfrac{277}{18}$",
      "$16$",
      "$\\dfrac{289}{18}$"
    ],
    "answer": "⑤",
    "solution": "$a=2x$, $b=y$라 두면 $a>0$, $b>0$이고 $a+b=3$이며,\n$\\left(2x+\\dfrac{1}{x}\\right)^2+\\left(y+\\dfrac{2}{y}\\right)^2=\\left(a+\\dfrac{2}{a}\\right)^2+\\left(b+\\dfrac{2}{b}\\right)^2=a^2+b^2+4\\left(\\dfrac{1}{a^2}+\\dfrac{1}{b^2}\\right)+8$이다.\n코시-슈바르츠 부등식에 의하여 $(1^2+1^2)(a^2+b^2)\\ge (a+b)^2=9$이므로 $a^2+b^2\\ge \\dfrac{9}{2}$이다.\n또 산술평균과 기하평균의 관계에 의하여 $3=a+b\\ge 2\\sqrt{ab}$이므로 $ab\\le \\dfrac{9}{4}$이고,\n$\\dfrac{1}{a^2}+\\dfrac{1}{b^2}\\ge \\dfrac{2}{ab}\\ge \\dfrac{2}{9/4}=\\dfrac{8}{9}$이다.\n두 부등식의 등호는 모두 $a=b=\\dfrac{3}{2}$, 즉 $x=\\dfrac{3}{4}, y=\\dfrac{3}{2}$일 때 동시에 성립한다.\n따라서 구하는 최솟값은 $\\dfrac{9}{2}+4\\times\\dfrac{8}{9}+8=\\dfrac{81+64+144}{18}=\\dfrac{289}{18}$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "2x+y=3 조건에서 치환과 코시-슈바르츠, 산술·기하 평균을 결합해 제곱합의 최솟값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a=2x, b=y 치환 후 코시-슈바르츠와 산술·기하 부등식의 동시 등호 조건으로 289/18을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비대칭 계수 $2x+y=3$을 치환 $a=2x, b=y$로 정규화한 뒤 완전제곱식 전개와 이중 절대부등식을 결합했다.",
    "primaryMethod": "$a=2x, b=y$로 치환하여 식을 $a^2+b^2+4\\left(\\dfrac{1}{a^2}+\\dfrac{1}{b^2}\\right)+8$로 정리한다.",
    "decisiveStep": "코시-슈바르츠 부등식과 산술·기하 평균의 등호가 $a=b=\\dfrac{3}{2}$에서 동시에 성립함을 이용해 $\\dfrac{289}{18}$을 구한다.",
    "crossConceptKeys": [
      "CC_CAUCHY_SCHWARZ",
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_2X_PLUS_Y_3"
    ],
    "integrationPattern": "DUAL_INEQUALITY",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수의 치역",
    "tags": [
      "객관식",
      "함수",
      "정의역",
      "치역"
    ],
    "content": "집합 $X=\\{x\\mid |x-1|\\le 2\\}$ (단, $x$는 정수)를 정의역으로 하고 공역이 실수 전체의 집합인 함수 $f(x)=|x^2-4|$의 치역의 모든 원소의 합은? [4.0점]",
    "choices": [
      "$9$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$|x-1|\\le 2$에서 $-2\\le x-1\\le 2$, 즉 $-1\\le x\\le 3$이므로 정수 $x$의 집합은 $X=\\{-1, 0, 1, 2, 3\\}$이다.\n각 원소에 대한 함숫값을 구하면\n$f(-1)=|1-4|=3$, $f(0)=|0-4|=4$, $f(1)=|1-4|=3$, $f(2)=|4-4|=0$, $f(3)=|9-4|=5$이다.\n치역은 중복된 원소를 한 번씩만 쓰므로 $\\{0, 3, 4, 5\\}$이다.\n따라서 치역의 모든 원소의 합은 $0+3+4+5=12$이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "평행이동된 절댓값 정의역과 이차 절댓값 함수의 치역 원소 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "X={-1,0,1,2,3}에서 함숫값 중 중복되는 3을 제거한 치역 {0,3,4,5}의 합 12를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역 부등식을 $|x-1|\\le 2$로, 함수식을 $|x^2-4|$로 바꾸어 중복 원소 제거를 명확히 요구했다.",
    "primaryMethod": "$|x-1|\\le 2$를 만족하는 정수 $X=\\{-1, 0, 1, 2, 3\\}$의 함숫값을 모두 구한다.",
    "decisiveStep": "중복된 함숫값 $3$을 제외한 치역 $\\{0, 3, 4, 5\\}$의 합 $12$를 계산한다.",
    "crossConceptKeys": [
      "CC_ABS_VALUE"
    ],
    "conditionKeys": [
      "COND_INTEGER_DOMAIN"
    ],
    "integrationPattern": "SET_AGGREGATE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-101",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "직선의 연속 이동과 교점",
    "tags": [
      "객관식",
      "도형의 이동",
      "평행이동",
      "대칭이동"
    ],
    "content": "직선 $y=2x-1$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $3$만큼 평행이동한 직선을 $l$, 직선 $l$을 $y$축에 대하여 대칭이동한 직선을 $m$, 직선 $m$을 직선 $y=x$에 대하여 대칭이동한 직선을 $n$이라 하자. 두 직선 $l, n$의 교점이 직선 $y=3$ 위에 있을 때, 상수 $a$의 값은? [4.6점]",
    "choices": [
      "$-\\dfrac{5}{2}$",
      "$-2$",
      "$-1$",
      "$-\\dfrac{3}{2}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "직선 $y=2x-1$을 $x$축 방향으로 $a$만큼, $y$축 방향으로 $3$만큼 평행이동한 직선 $l$의 방정식은\n$y=2(x-a)-1+3$, 즉 $y=2x-2a+2$이다.\n직선 $l$을 $y$축에 대하여 대칭이동한 직선 $m$의 방정식은 $x$ 대신 $-x$를 대입하여 $y=-2x-2a+2$이다.\n직선 $m$을 직선 $y=x$에 대하여 대칭이동한 직선 $n$의 방정식은 $x$와 $y$를 바꾸어\n$x=-2y-2a+2$, 즉 $y=-\\dfrac{1}{2}x-a+1$이다.\n두 직선 $l, n$의 교점이 직선 $y=3$ 위에 있으므로 교점의 $y$좌표가 $3$이다.\n직선 $l$에서 $3=2x-2a+2 \\implies x=a+\\dfrac{1}{2}$이고,\n직선 $n$에서 $3=-\\dfrac{1}{2}x-a+1 \\implies x=-2a-4$이다.\n두 $x$좌표가 같아야 하므로 $a+\\dfrac{1}{2}=-2a-4 \\implies 3a=-\\dfrac{9}{2} \\implies a=-\\dfrac{3}{2}$이다. 정답은 ④이다.",
    "questionPlan": {
      "reason": "직선 l→m→n의 3단계 이동 후 l과 n의 교점이 직선 y=3 위에 있을 조건으로 a를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "l과 n의 방정식에 y=3을 대입해 구한 두 x좌표가 일치함을 이용해 a=-3/2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 위치를 $y$축 위에서 일반 수평선 $y=3$ 위로 변경하여 연립 방정식 풀이 단계를 심화했다.",
    "primaryMethod": "$l, m, n$의 직선 방정식을 차례로 구한 뒤 교점의 $y$좌표가 $3$임을 이용한다.",
    "decisiveStep": "$y=3$을 $l$과 $n$에 각각 대입한 $x=a+\\dfrac{1}{2}$과 $x=-2a-4$를 같게 두어 $a=-\\dfrac{3}{2}$을 구한다.",
    "crossConceptKeys": [
      "CC_LINE_INTERSECTION"
    ],
    "conditionKeys": [
      "COND_MEET_ON_Y3"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.6,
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
    "category": "일대일대응",
    "tags": [
      "객관식",
      "함수",
      "일대일대응",
      "이차함수"
    ],
    "content": "집합 $X=\\{x\\mid 2\\le x\\le a\\}$에 대하여 $X$에서 $X$로의 함수 $f(x)=-(x-2)^2+b$가 일대일대응일 때, $ab$의 값은? (단, $a>2$) [4.6점]",
    "choices": [
      "$9$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "이차함수 $f(x)=-(x-2)^2+b$는 대칭축이 $x=2$이고 위로 볼록하므로 $x\\ge 2$에서 감소하는 함수이다.\n정의역과 공역이 모두 $X=\\{x\\mid 2\\le x\\le a\\}$이므로 $f$가 일대일대응이 되려면 치역이 $X$와 같아야 한다.\n따라서 최댓값 $f(2)=a$이고 최솟값 $f(a)=2$이어야 한다.\n$f(2)=b=a$이고, $f(a)=-(a-2)^2+b=2$에 $b=a$를 대입하면\n$-(a^2-4a+4)+a=2 \\implies a^2-5a+6=0 \\implies (a-2)(a-3)=0$이다.\n$a>2$이므로 $a=3$, $b=3$이다. 따라서 $ab=3\\times 3=9$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "위로 볼록한 이차함수가 감소 구간에서 일대일대응이 되도록 하는 a, b의 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "감소함수이므로 f(2)=a, f(a)=2가 성립함을 이용해 a=3, b=3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 증가함수에서 위로 볼록 감소함수 $f(x)=-(x-2)^2+b$로 전환해 양 끝점 대응이 뒤바뀌도록 구성했다.",
    "primaryMethod": "$x\\ge 2$에서 $f(x)$가 감소함수이므로 $f(2)=a$, $f(a)=2$임을 세운다.",
    "decisiveStep": "$b=a$를 $-(a-2)^2+b=2$에 대입해 $a=3, b=3$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_MONOTONIC"
    ],
    "conditionKeys": [
      "COND_BIJECTION_SELF"
    ],
    "integrationPattern": "MONOTONE_MATCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "일대일대응·상수함수·항등함수",
    "tags": [
      "객관식",
      "함수",
      "항등함수",
      "상수함수",
      "합성함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 서로 다른 세 함수 $f, g, h$는 일대일대응, 상수함수, 항등함수를 순서 없이 하나씩 나타낸다. 다음 조건을 모두 만족시킬 때, $f(3)+f(4)+g(4)+h(1)$의 값은? [4.6점]<br>(가) $f(1)=g(2)=h(3)$<br>(나) $f(2)+f(4)=g(1)$<br>(다) $h(2)=2$<br>(라) $(f\\circ f)(2)=3$",
    "choices": [
      "$10$",
      "$7$",
      "$8$",
      "$9$",
      "$11$"
    ],
    "answer": "①",
    "solution": "만약 $h$가 상수함수라면 (다)에서 $h(x)=2$이므로 (가)에 의해 $f(1)=g(2)=2$이다. 이때 $g$가 항등함수이면 $g(1)=1$이 되어 (나)에서 $f(2)+f(4)=1$이 되는데, 치역의 원소가 $1$ 이상이므로 불가능하다. 또 $g$가 일대일대응이면 $f$가 항등함수여야 하는데 $f(1)=2\\ne 1$이므로 모순이다. 따라서 $h$는 상수함수가 아니다.\n만약 $g$가 항등함수라면 $g(1)=1$이 되어 (나)에서 $f(2)+f(4)=1$이 되므로 역시 불가능하다.\n따라서 $g$는 상수함수, $h$는 항등함수, $f$는 일대일대응이다.\n$h$가 항등함수이므로 $h(1)=1$, $h(3)=3$이고, (가)에서 $f(1)=g(2)=3$이다. 즉 상수함수 $g$는 $g(x)=3$이다.\n(나)에서 $f(2)+f(4)=g(1)=3$이므로 $\\{f(2), f(4)\\}=\\{1, 2\\}$이고, $f$가 일대일대응이므로 $f(3)=4$이다.\n(라)에서 $f(f(2))=3=f(1)$이고 $f$는 일대일대응이므로 $f(2)=1$, $f(4)=2$이다.\n따라서 $f(3)+f(4)+g(4)+h(1)=4+2+3+1=10$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "f, g, h의 함수 종류를 비공개로 두고 4개 조건으로 종류와 대응을 추론하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "모순 배제를 통해 g=상수함수, h=항등함수, f=일대일대응을 확정한 뒤 함숫값을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 함수의 종류를 직접 주지 않고 조건 (가)~(라)의 논리적 배제로 함수 유형을 먼저 추론하도록 고도화했다.",
    "primaryMethod": "조건 (나)의 $f(2)+f(4)=g(1)\\ge 2$와 (다) $h(2)=2$를 이용해 $g$가 상수함수, $h$가 항등함수, $f$가 일대일대응임을 밝힌다.",
    "decisiveStep": "$f(1)=3, f(3)=4$와 $(f\\circ f)(2)=3$에서 $f(2)=1, f(4)=2$를 확정한다.",
    "crossConceptKeys": [
      "CC_COMPOSITE_FUNCTION"
    ],
    "conditionKeys": [
      "COND_UNLABELED_TYPES"
    ],
    "integrationPattern": "CASE_ELIMINATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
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
    "category": "합성함수의 방정식",
    "tags": [
      "객관식",
      "함수",
      "합성함수",
      "구간별 함수"
    ],
    "content": "정의역이 $\\{x\\mid 0\\le x\\le 6\\}$인 함수<br>$$f(x)=\\begin{cases} 2x & (0\\le x\\le 2) \\\\ 6-x & (2<x\\le 6) \\end{cases}$$<br>에 대하여 방정식 $(f\\circ f)(x)=f(x)$의 모든 실근의 합은? [4.9점]",
    "choices": [
      "$9$",
      "$\\dfrac{19}{2}$",
      "$10$",
      "$\\dfrac{21}{2}$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$f(x)=t$로 놓으면 $0\\le x\\le 6$에서 $0\\le t\\le 4$이다.\n방정식 $(f\\circ f)(x)=f(x)$는 $f(t)=t$ ($0\\le t\\le 4$)가 된다.\n(i) $0\\le t\\le 2$일 때: $2t=t \\implies t=0$\n(ii) $2<t\\le 4$일 때: $6-t=t \\implies t=3$\n이제 $f(x)=0$ 또는 $f(x)=3$을 만족시키는 $x$ ($0\\le x\\le 6$)를 구하면\n• $f(x)=0$: $0\\le x\\le 2$에서 $2x=0 \\implies x=0$, $2<x\\le 6$에서 $6-x=0 \\implies x=6$\n• $f(x)=3$: $0\\le x\\le 2$에서 $2x=3 \\implies x=\\dfrac{3}{2}$, $2<x\\le 6$에서 $6-x=3 \\implies x=3$\n따라서 모든 실근은 $0, \\dfrac{3}{2}, 3, 6$이므로 그 합은 $0+\\dfrac{3}{2}+3+6=\\dfrac{21}{2}$이다. 정답은 ④이다.",
    "questionPlan": {
      "reason": "비대칭 구간별 함수 f(x)에 대하여 합성방정식 f(f(x))=f(x)의 모든 실근의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=t 치환으로 f(t)=t의 해 t=0, 3을 구한 뒤 각 경우에 대해 x값을 구해 합산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 절댓값 함수에서 대칭성이 깨진 구간별 일차함수로 바꾸어 대칭 합 트릭 없이 직접 실근을 구하도록 심화했다.",
    "primaryMethod": "$t=f(x)\\in[0, 4]$로 치환해 $f(t)=t$의 해 $t=0, 3$을 먼저 구한다.",
    "decisiveStep": "$f(x)=0$과 $f(x)=3$의 모든 해 $0, \\dfrac{3}{2}, 3, 6$을 더해 $\\dfrac{21}{2}$를 얻는다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNC"
    ],
    "conditionKeys": [
      "COND_DOMAIN_0_TO_6"
    ],
    "integrationPattern": "SUBSTITUTION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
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
    "category": "명제와 원과 직선의 위치 관계",
    "tags": [
      "객관식",
      "원의 방정식",
      "명제",
      "원과 직선의 위치 관계"
    ],
    "content": "두 실수 $x, y$에 대한 두 조건 $p: (x-2)^2+(y+3)^2=r^2$, $q: 3x-4y+9=0$에 대하여 명제 '어떤 실수 $x, y$에 대하여 $p$이고 $q$이다.'가 거짓이 되도록 하는 자연수 $r$의 최댓값은? [4.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "명제 '어떤 실수 $x, y$에 대하여 $p$이고 $q$이다.'가 거짓이 되려면 원 $(x-2)^2+(y+3)^2=r^2$과 직선 $3x-4y+9=0$이 만나지 않아야 한다.\n원의 중심 $(2, -3)$과 직선 $3x-4y+9=0$ 사이의 거리 $d$는\n$$d=\\dfrac{|3\\cdot 2-4\\cdot(-3)+9|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{|6+12+9|}{5}=\\dfrac{27}{5}=5.4$$\n원과 직선이 만나지 않기 위한 조건은 $r<d=5.4$이다.\n따라서 자연수 $r$의 최댓값은 $5$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "존재 명제 '어떤 x,y에 대하여 p이고 q이다'가 거짓이 되는 조건을 원과 직선의 비접촉으로 해석하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "원의 중심 (2,-3)에서 직선까지의 거리 d=5.4보다 r이 작아야 함을 보여 최댓값 5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "존재 명제가 '참'이 되는 조건에서 '거짓'이 되는 조건으로 전환하고 점과 직선 거리 공식을 정수로 떨어지지 않게 설계했다.",
    "primaryMethod": "존재 명제가 거짓이므로 원과 직선의 교점이 없어야 함($r<d$)을 파악한다.",
    "decisiveStep": "중심 $(2, -3)$과 직선 $3x-4y+9=0$ 사이의 거리 $d=5.4$를 구해 자연수 $r$의 최댓값 $5$를 구한다.",
    "crossConceptKeys": [
      "CC_EXISTENTIAL_NEGATION"
    ],
    "conditionKeys": [
      "COND_NO_INTERSECTION"
    ],
    "integrationPattern": "GEOMETRIC_BOUND",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "대칭이동을 이용한 최단 거리",
    "tags": [
      "서술형",
      "도형의 이동",
      "대칭이동",
      "최단 거리"
    ],
    "content": "[서술형 1] 두 점 $A(1, 4)$, $B(5, 8)$과 직선 $y=x$ 위의 점 $P$에 대하여 $\\overline{AP}+\\overline{BP}$의 최솟값과 그때 점 $P$의 좌표를 구하시오. [5점]",
    "choices": [],
    "answer": "최솟값 $5\\sqrt{2}$, $P\\left(\\dfrac{9}{2}, \\dfrac{9}{2}\\right)$",
    "solution": "두 점 $A(1, 4)$, $B(5, 8)$은 모두 $y>x$인 영역에 있으므로 직선 $y=x$에 대하여 같은 쪽에 있다.\n점 $A(1, 4)$를 직선 $y=x$에 대하여 대칭이동한 점을 $A'$이라 하면 $A'(4, 1)$이다.\n직선 $y=x$ 위의 임의의 점 $P$에 대하여 $\\overline{AP}=\\overline{A'P}$이므로\n$\\overline{AP}+\\overline{BP}=\\overline{A'P}+\\overline{BP}\\ge \\overline{A'B}$이다.\n따라서 최솟값은 $\\overline{A'B}=\\sqrt{(5-4)^2+(8-1)^2}=\\sqrt{1+49}=\\sqrt{50}=5\\sqrt{2}$이다.\n등호는 세 점 $A', P, B$가 일직선 위에 있을 때 성립하므로, 직선 $A'B$의 방정식을 구하면\n기울기가 $\\dfrac{8-1}{5-4}=7$이고 점 $(4, 1)$을 지나므로 $y-1=7(x-4)$, 즉 $y=7x-27$이다.\n이 직선과 직선 $y=x$의 교점을 구하면 $x=7x-27 \\implies 6x=27 \\implies x=\\dfrac{9}{2}$이다.\n따라서 그때의 점 $P$의 좌표는 $\\left(\\dfrac{9}{2}, \\dfrac{9}{2}\\right)$이다.",
    "questionPlan": {
      "reason": "직선 y=x 위의 동점 P에 대해 AP+BP의 최솟값과 P의 좌표를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A를 y=x 대칭한 A'(4,1)과 B의 거리 5√2를 구하고 직선 A'B와 y=x의 교점을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동점 $P$의 자취를 $x$축에서 직선 $y=x$ 위로 변경하여 대칭이동과 직선 교점 구하기의 난도를 높였다.",
    "primaryMethod": "점 $A(1, 4)$를 직선 $y=x$에 대하여 대칭이동한 점 $A'(4, 1)$을 구한다.",
    "decisiveStep": "선분 $A'B$의 길이 $5\\sqrt{2}$와 직선 $A'B$, $y=x$의 교점 $\\left(\\dfrac{9}{2}, \\dfrac{9}{2}\\right)$를 구한다.",
    "crossConceptKeys": [
      "CC_SYMMETRY_YX"
    ],
    "conditionKeys": [
      "COND_ON_Y_EQ_X"
    ],
    "integrationPattern": "GEOMETRIC_REFLECTION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-077",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "유한집합의 원소의 개수 활용",
    "tags": [
      "서술형",
      "집합",
      "원소의 개수",
      "실생활 활용"
    ],
    "content": "[서술형 2] 어느 학급 학생들에게 방과 후 보충 수업으로 영어와 과학에 대한 참가 신청을 받았다. 영어를 신청한 학생 수는 학급 전체 학생 수의 $\\dfrac{5}{8}$, 과학을 신청한 학생 수는 학급 전체 학생 수의 $\\dfrac{1}{2}$이고, 영어와 과학을 모두 신청한 학생 수는 학급 전체 학생 수의 $\\dfrac{3}{10}$이었다. 영어와 과학 중 어느 과목도 신청하지 않은 학생이 $7$명일 때, 과학만 신청한 학생 수를 구하시오. [5점]",
    "choices": [],
    "answer": "$8$명",
    "solution": "학급 전체 학생 수를 $N$이라 하고, 영어를 신청한 학생의 집합을 $E$, 과학을 신청한 학생의 집합을 $S$라 하자.\n조건에 의하여 $n(E)=\\dfrac{5}{8}N$, $n(S)=\\dfrac{1}{2}N$, $n(E\\cap S)=\\dfrac{3}{10}N$이다.\n적어도 한 과목을 신청한 학생 수는\n$$n(E\\cup S)=n(E)+n(S)-n(E\\cap S)=\\left(\\dfrac{5}{8}+\\dfrac{1}{2}-\\dfrac{3}{10}\\right)N=\\dfrac{25+20-12}{40}N=\\dfrac{33}{40}N$$\n어느 과목도 신청하지 않은 학생 수가 $N-\\dfrac{33}{40}N=\\dfrac{7}{40}N=7$이므로 $N=40$이다.\n따라서 과학만 신청한 학생 수는 차집합의 원소의 개수로\n$$n(S-E)=n(S)-n(E\\cap S)=\\dfrac{1}{2}\\times 40-\\dfrac{3}{10}\\times 40=20-12=8\\text{(명)}$$이다.",
    "questionPlan": {
      "reason": "전체 학생 수의 분수 비율이 주어진 두 집합에서 차집합(과학만 신청)의 원소 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 학생 수 N=40을 구한 뒤 n(S-E)=n(S)-n(E∩S)=8을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 합집합 인원 구하기에서 전체 인원을 먼저 역산한 뒤 차집합 $n(S-E)$를 구하도록 목표를 발전시켰다.",
    "primaryMethod": "포함-배제 원리로 $n(E\\cup S)=\\dfrac{33}{40}N$을 구해 전체 학생 수 $N=40$을 먼저 찾는다.",
    "decisiveStep": "과학만 신청한 학생 수 $n(S)-n(E\\cap S)=20-12=8$을 계산한다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION"
    ],
    "conditionKeys": [
      "COND_NEITHER_7"
    ],
    "integrationPattern": "RATIO_TO_COUNT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "코시-슈바르츠 부등식의 증명과 활용",
    "tags": [
      "서술형",
      "명제",
      "절대부등식",
      "코시-슈바르츠 부등식"
    ],
    "content": "[서술형 3] 실수 $a, b, x, y$에 대하여 부등식 $(a^2+b^2)(x^2+y^2)\\ge (ax+by)^2$이 성립함을 증명하고, $a^2+4b^2=16$일 때 $2a+3b$의 최댓값 $M$, 최솟값 $m$에 대하여 $M-m$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$20$",
    "solution": "[1단계: 부등식의 증명]\n$(a^2+b^2)(x^2+y^2)-(ax+by)^2=a^2x^2+a^2y^2+b^2x^2+b^2y^2-(a^2x^2+2abxy+b^2y^2)$\n$=a^2y^2-2abxy+b^2x^2=(ay-bx)^2\\ge 0$ (단, 등호는 $ay=bx$일 때 성립)\n따라서 $(a^2+b^2)(x^2+y^2)\\ge (ax+by)^2$이 성립한다.\n[2단계: $M-m$의 값 구하기]\n$2a+3b=2\\cdot a+\\dfrac{3}{2}\\cdot (2b)$로 두고 위 부등식을 적용하면\n$$\\left\\{2^2+\\left(\\dfrac{3}{2}\\right)^2\\right\\}\\{a^2+(2b)^2\\}\\ge (2a+3b)^2$$\n$\\dfrac{25}{4}\\times 16\\ge (2a+3b)^2$, 즉 $(2a+3b)^2\\le 100$이므로 $-10\\le 2a+3b\\le 10$이다.\n등호는 $\\dfrac{a}{2}=\\dfrac{2b}{3/2}$이고 $a^2+4b^2=16$일 때 성립하므로 최댓값 $M=10$, 최솟값 $m=-10$이다.\n따라서 $M-m=10-(-10)=20$이다.",
    "questionPlan": {
      "reason": "코시-슈바르츠 부등식 증명 후 분수 계수 조정을 통해 2a+3b의 최댓값과 최솟값 차이를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(ay-bx)^2≥0으로 증명한 뒤 2a+3b=2a+(3/2)(2b)에 적용해 M=10, m=-10을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 비가 정수로 바로 맞아떨어지지 않고 $\\dfrac{3}{2}\\cdot(2b)$ 형태로 분수 계수를 맞추도록 발전시켰다.",
    "primaryMethod": "좌변에서 우변을 빼 $(ay-bx)^2\\ge 0$으로 증명한다.",
    "decisiveStep": "$2a+3b=2a+\\dfrac{3}{2}(2b)$에 코시-슈바르츠 부등식을 적용해 $M=10, m=-10$을 구한다.",
    "crossConceptKeys": [
      "CC_ABSOLUTE_INEQ"
    ],
    "conditionKeys": [
      "COND_PROOF_AND_MAXMIN"
    ],
    "integrationPattern": "PROOF_AND_APPLY",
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수와 미정계수",
    "tags": [
      "서술형",
      "함수",
      "합성함수",
      "일차함수"
    ],
    "content": "[서술형 4] 두 함수 $f(x)=2x+3$, $g(x)=-6x+5$에 대하여 $(g\\circ f)(a)=17$인 상수 $a$와 $f\\circ h=g$를 만족시키는 일차함수 $h(x)$를 구하시오. [5점]",
    "choices": [],
    "answer": "$a=-\\dfrac{5}{2}$, $h(x)=-3x+1$",
    "solution": "[1단계: $a$의 값 구하기]\n$(g\\circ f)(a)=g(f(a))=g(2a+3)=-6(2a+3)+5=-12a-13$이다.\n$-12a-13=17$에서 $-12a=30$이므로 $a=-\\dfrac{5}{2}$이다.\n[2단계: 일차함수 $h(x)$ 구하기]\n$h(x)=px+q$ ($p, q$는 상수, $p\\ne 0$)라 하면 $(f\\circ h)(x)=f(h(x))=g(x)$에서\n$2(px+q)+3=-6x+5$, 즉 $2px+2q+3=-6x+5$이다.\n이 등식이 모든 실수 $x$에 대하여 성립하므로 계수를 비교하면 $2p=-6$, $2q+3=5$이다.\n따라서 $p=-3$, $q=1$이므로 $h(x)=-3x+1$이다.",
    "questionPlan": {
      "reason": "합성함수 (g∘f)(a)=17과 f∘h=g를 만족하는 미정계수 a 및 일차함수 h(x)를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "g(f(a))=17에서 a=-5/2를 구하고, f(h(x))=g(x)의 계수 비교로 h(x)=-3x+1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 순서를 $f\\circ g$에서 $g\\circ f$로, $h\\circ f=g$에서 $f\\circ h=g$로 뒤집어 합성 방향을 구분하도록 변형했다.",
    "primaryMethod": "$(g\\circ f)(a)=g(2a+3)=17$에서 $a=-\\dfrac{5}{2}$를 먼저 구한다.",
    "decisiveStep": "$h(x)=px+q$를 $f(h(x))=g(x)$에 대입해 항등식 계수 비교로 $h(x)=-3x+1$을 구한다.",
    "crossConceptKeys": [
      "CC_LINEAR_IDENTITY"
    ],
    "conditionKeys": [
      "COND_F_COMP_H_EQ_G"
    ],
    "integrationPattern": "LINEAR_COEFF_MATCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  }
];
