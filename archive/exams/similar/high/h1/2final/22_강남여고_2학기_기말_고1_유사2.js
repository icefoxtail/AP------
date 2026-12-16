window.examTitle = "22_강남여고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2022 강남여고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_강남여고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/22_강남여고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    2,
    1,
    5,
    2,
    1,
    5,
    2,
    3,
    1,
    4,
    3,
    1,
    5,
    2,
    4,
    5,
    3,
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
    "points": 2.6,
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
    "category": "집합의 원소와 부분집합 기호",
    "tags": [
      "수학(하)",
      "집합",
      "원소",
      "부분집합"
    ],
    "content": "집합 $A=\\{x\\mid x\\text{는 } 20\\text{ 이하의 } 3\\text{의 양의 배수}\\}$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고르면? [2.6점]<br>&lt;보기&gt;<br>ㄱ. $9\\in A$<br>ㄴ. $14\\notin A$<br>ㄷ. $\\{6, 12\\}\\in A$<br>ㄹ. $\\varnothing\\subset A$<br>ㅁ. $\\{3, 15, 21\\}\\subset A$<br>ㅂ. $\\{18\\}\\not\\subset A$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㅁ",
      "ㄹ, ㅁ, ㅂ"
    ],
    "answer": "③",
    "solution": "집합 $A$를 원소나열법으로 나타내면 $A=\\{3, 6, 9, 12, 15, 18\\}$이다.\nㄱ. $9$는 $A$의 원소이므로 $9\\in A$는 옳다.\nㄴ. $14$는 $3$의 배수가 아니므로 $14\\notin A$는 옳다.\nㄷ. $\\{6, 12\\}$는 $A$의 부분집합이지 원소가 아니므로 $\\{6, 12\\}\\subset A$여야 옳다. 따라서 ㄷ은 거짓이다.\nㄹ. 공집합 $\\varnothing$은 모든 집합의 부분집합이므로 $\\varnothing\\subset A$는 옳다.\nㅁ. $21\\notin A$이므로 $\\{3, 15, 21\\}\\not\\subset A$이다. 따라서 ㅁ은 거짓이다.\nㅂ. $18\\in A$이므로 $\\{18\\}\\subset A$이다. 따라서 ㅂ은 거짓이다.\n그러므로 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "reason": "조건제시법 집합에서 원소 기호와 부분집합 기호의 옳고 그름을 판별하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 $A$의 원소를 나열한 뒤 각 보기의 기호 사용이 맞는지 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 소수 집합에서 배수 조건과 부정 기호($\\notin, \\not\\subset$) 혼합 판별로 변형해 기호 구분을 확인하도록 구성하였다.",
    "primaryMethod": "조건제시법으로 주어진 집합 $A$의 원소를 나열한 뒤 원소 기호($\\in, \\notin$)와 부분집합 기호($\\subset, \\not\\subset$)를 판별한다.",
    "decisiveStep": "$\\{6, 12\\}$와 같이 중괄호로 묶인 집합은 원소가 아니라 부분집합 기호 $\\subset$을 써야 함을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SET_BUILDER"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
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
    "points": 2.8,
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
    "category": "서로 같은 집합과 이차방정식",
    "tags": [
      "수학(하)",
      "집합",
      "서로 같은 집합"
    ],
    "content": "두 집합 $A=\\{x\\mid (x-1)(x^2+ax+b)=0\\}$, $B=\\{1, -3, 4\\}$에 대하여 $A\\subset B$이고 $B\\subset A$일 때, 상수 $a, b$에 대하여 $b-a$의 값은? [2.8점]",
    "choices": [
      "$-13$",
      "$-11$",
      "$-9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$A\\subset B$이고 $B\\subset A$이므로 $A=B=\\{1, -3, 4\\}$이다.\n방정식 $(x-1)(x^2+ax+b)=0$의 해가 $1, -3, 4$여야 하므로, 이차방정식 $x^2+ax+b=0$의 두 근이 $-3$과 $4$이다.\n근과 계수의 관계에 의하여\n$a = -(-3+4) = -1$, $b = (-3)\\times 4 = -12$이다.\n따라서 $b-a = -12 - (-1) = -11$이다.",
    "questionPlan": {
      "reason": "삼차방정식의 해집합과 주어진 원소 3개 집합이 서로 같을 조건을 이용해 계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$A=B$로부터 이차방정식 $x^2+ax+b=0$의 두 근을 $-3, 4$로 결정해 $a, b$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 이차방정식 해집합 상등에서 일차인수 $(x-1)$을 추가해 나머지 이차방정식의 두 근을 결정하도록 진화시켰다.",
    "primaryMethod": "$A\\subset B$이고 $B\\subset A$이면 $A=B$임을 이용해 $x^2+ax+b=0$의 두 근을 결정한다.",
    "decisiveStep": "방정식 $(x-1)(x^2+ax+b)=0$의 해가 $1, -3, 4$이므로 $x^2+ax+b=0$의 두 근이 $-3, 4$임을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SET_EQUAL"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-085",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수의 그래프와 점근선",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "절편"
    ],
    "content": "유리함수 $y=\\dfrac{ax+b}{x+c}$의 그래프가 오른쪽 그림과 같고, 두 점근선의 교점이 $(-2, 3)$이며 점 $(0, 1)$을 지날 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [3점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 240\" width=\"260\" height=\"240\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"15\" y1=\"145\" x2=\"245\" y2=\"145\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"245,145 238,141 238,149\" fill=\"#222\"/><line x1=\"130\" y1=\"230\" x2=\"130\" y2=\"12\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"130,12 126,19 134,19\" fill=\"#222\"/><text x=\"247\" y=\"149\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"136\" y=\"18\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"116\" y=\"159\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"86\" y1=\"18\" x2=\"86\" y2=\"228\" stroke=\"#666\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"20\" y1=\"79\" x2=\"240\" y2=\"79\" stroke=\"#666\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"72\" y=\"159\" font-size=\"11\" fill=\"#333\">-2</text><text x=\"135\" y=\"75\" font-size=\"11\" fill=\"#333\">3</text><circle cx=\"130\" cy=\"123\" r=\"3\" fill=\"#1a5fb4\"/><text x=\"136\" y=\"127\" font-size=\"11\" fill=\"#1a5fb4\">1</text><polyline fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\" points=\"9.0,53.9 10.2,53.5 11.3,53.1 12.5,52.7 13.7,52.2 14.9,51.8 16.0,51.3 17.2,50.9 18.4,50.4 19.6,49.9 20.7,49.3 21.9,48.8 23.1,48.2 24.3,47.6 25.4,47.0 26.6,46.4 27.8,45.7 29.0,45.1 30.1,44.3 31.3,43.6 32.5,42.8 33.7,42.0 34.8,41.2 36.0,40.3 37.2,39.3 38.4,38.4 39.5,37.3 40.7,36.2 41.9,35.1 43.1,33.9 44.2,32.6 45.4,31.3 46.6,29.9 47.8,28.4 48.9,26.8 50.1,25.1 51.3,23.2 52.5,21.3 53.6,19.2 54.8,16.9 56.0,14.5\"/><polyline fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\" points=\"99.1,226.7 100.9,208.9 102.7,194.9 104.5,183.6 106.3,174.3 108.1,166.6 109.9,160.0 111.7,154.3 113.5,149.4 115.3,145.0 117.1,141.2 118.9,137.8 120.7,134.8 122.5,132.0 124.3,129.5 126.1,127.2 127.9,125.2 129.7,123.3 131.5,121.5 133.3,119.9 135.1,118.4 136.9,117.0 138.7,115.7 140.5,114.5 142.3,113.4 144.1,112.3 145.9,111.3 147.7,110.4 149.5,109.5 151.3,108.6 153.1,107.8 154.9,107.1 156.8,106.4 158.6,105.7 160.4,105.0 162.2,104.4 164.0,103.8 165.8,103.3 167.6,102.7 169.4,102.2 171.2,101.7 173.0,101.3 174.8,100.8 176.6,100.4 178.4,100.0 180.2,99.6 182.0,99.2 183.8,98.8 185.6,98.4 187.4,98.1 189.2,97.8 191.0,97.4 192.8,97.1 194.6,96.8 196.4,96.5 198.2,96.3 200.0,96.0 201.8,95.7 203.6,95.5 205.4,95.2 207.2,95.0 209.0,94.7 210.8,94.5 212.6,94.3 214.4,94.1 216.2,93.9 218.0,93.7\"/></svg>",
    "choices": [
      "$7$",
      "$5$",
      "$3$",
      "$-1$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "유리함수 $y=\\dfrac{ax+b}{x+c}$의 두 점근선의 방정식은 $x=-c$, $y=a$이다.\n그림에서 두 점근선의 교점이 $(-2, 3)$이므로\n$-c=-2 \\implies c=2$, $a=3$이다.\n또한 그래프가 점 $(0, 1)$을 지나므로 $x=0, y=1$을 대입하면\n$\\dfrac{b}{2}=1 \\implies b=2$이다.\n따라서 $a+b+c = 3+2+2 = 7$이다.",
    "questionPlan": {
      "reason": "유리함수 그래프의 두 점근선과 $y$절편을 읽어 미정계수 $a, b, c$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직점근선 $x=-2$와 수평점근선 $y=3$으로 $c, a$를 정하고 $y$절편 $(0, 1)$로 $b$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선의 위치($-2, 3$)와 기준점을 $x$절편에서 $y$절편 $(0, 1)$으로 바꾸어 그래프 해석을 확인하도록 하였다.",
    "primaryMethod": "유리함수 $y=\\dfrac{ax+b}{x+c}$의 점근선 $x=-c, y=a$와 $y$절편 $(0, 1)$을 대입해 계수를 결정한다.",
    "decisiveStep": "점근선의 교점 $(-2, 3)$에서 $c=2, a=3$을 먼저 확정한 뒤 $(0, 1)$을 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "이웃·비이웃 조건이 있는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "이웃",
      "비이웃"
    ],
    "content": "서로 다른 시집 $3$권과 서로 다른 소설책 $4$권을 책장에 일렬로 꽂으려고 한다. 시집 $3$권끼리는 서로 이웃하고, 소설책 중 특정한 $2$권은 서로 이웃하지 않도록 꽂는 모든 경우의 수는? [3.3점]",
    "choices": [
      "$144$",
      "$216$",
      "$288$",
      "$360$",
      "$432$"
    ],
    "answer": "⑤",
    "solution": "시집 $3$권을 하나로 묶으면 묶음 내부에서 자리를 바꾸는 경우의 수는 $3! = 6$이다.\n이 묶음 $1$개와 특정한 $2$권을 제외한 나머지 소설책 $2$권, 총 $3$개를 먼저 일렬로 배열하는 경우의 수는 $3! = 6$이다.\n이제 배열된 $3$개의 양 끝과 사이사이의 $4$개의 자리 중에서 $2$개의 자리를 택하여 특정한 소설책 $2$권을 배열하는 경우의 수는 ${}_4P_2 = 4\\times 3 = 12$이다.\n따라서 구하는 모든 경우의 수는 $6 \\times 6 \\times 12 = 432$이다.",
    "questionPlan": {
      "reason": "이웃하는 묶음 처리와 이웃하지 않는 배열 처리를 동시에 적용하는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시집 3권을 하나로 묶어 나머지 소설책 2권과 배열한 뒤 사이 자리에 특정 소설책 2권을 배치한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 2개 이웃 배열에서 시집 3권 이웃과 특정 소설책 2권 비이웃 조건을 결합해 단계적 순열 사고를 요구하였다.",
    "primaryMethod": "이웃해야 하는 시집 $3$권을 하나로 묶어 먼저 배열한 뒤, 그 사이와 양 끝 자리에 비이웃 대상 $2$권을 배치한다.",
    "decisiveStep": "시집 묶음 1개와 일반 소설책 2권(총 3개)의 사이·양 끝 4자리에 특정 소설책 2권을 ${}_4P_2$로 배치하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJACENT",
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산 법칙",
    "tags": [
      "수학(하)",
      "집합",
      "여집합",
      "차집합"
    ],
    "content": "전체집합 $U$의 세 부분집합 $A, B, C$에 대하여 다음 중 집합 $\\{(A-B)\\cup(A\\cap C)\\}^C \\cap A$와 항상 같은 집합은? [3.4점]",
    "choices": [
      "$(A\\cap C)-B$",
      "$(A\\cap B)-C$",
      "$A-(B\\cup C)$",
      "$A-(B\\cap C)$",
      "$(B\\cap C)-A$"
    ],
    "answer": "②",
    "solution": "차집합의 성질과 분배법칙을 이용하면\n$(A-B)\\cup(A\\cap C) = (A\\cap B^C)\\cup(A\\cap C) = A\\cap(B^C\\cup C)$이다.\n여기에 드모르간의 법칙을 적용하면\n$\\{(A-B)\\cup(A\\cap C)\\}^C = A^C \\cup (B^C\\cup C)^C = A^C \\cup (B\\cap C^C)$이다.\n따라서 구하는 집합은\n$\\{A^C \\cup (B\\cap C^C)\\} \\cap A = (A^C\\cap A) \\cup (A\\cap B\\cap C^C) = \\varnothing \\cup \\{(A\\cap B)-C\\} = (A\\cap B)-C$이다.",
    "questionPlan": {
      "reason": "여집합과 교집합이 결합된 세 집합의 연산식을 간단히 정리하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙과 드모르간의 법칙을 차례로 적용하여 $(A\\cap B)-C$로 정리한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 분배법칙 1회 적용에서 여집합과 $\\cap A$를 추가해 드모르간의 법칙과 흡수 소거까지 연결하도록 진화시켰다.",
    "primaryMethod": "차집합을 여집합과 교집합으로 바꾼 뒤 분배법칙과 드모르간의 법칙을 적용해 식을 간단히 한다.",
    "decisiveStep": "$A^C \\cap A = \\varnothing$을 이용해 식을 (A\\cap B)-C로 축약하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SET_LAW"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제의 참·거짓과 진리집합",
    "tags": [
      "수학(하)",
      "명제",
      "진리집합",
      "대우"
    ],
    "content": "전체집합 $U$에 대하여 세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하자. 두 명제 $p\\to \\sim q$와 $r\\to q$가 모두 참일 때, 다음 중 항상 옳은 것은? [3.5점]",
    "choices": [
      "$P-R=P$",
      "$P\\cap R=R$",
      "$Q\\cup R=R$",
      "$P\\cup R=U$",
      "$P^C\\cap R=\\varnothing$"
    ],
    "answer": "①",
    "solution": "명제 $p\\to \\sim q$가 참이므로 $P\\subset Q^C$, 즉 $P\\cap Q=\\varnothing$이다.\n명제 $r\\to q$가 참이므로 $R\\subset Q$이다.\n따라서 $R\\subset Q \\subset P^C$이므로 $P\\cap R=\\varnothing$이다.\n두 집합 $P, R$이 서로소이므로 $P-R=P$가 항상 성립한다.",
    "questionPlan": {
      "reason": "두 참인 명제로부터 세 진리집합 사이의 포함 관계와 서로소 관계를 추론하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$P\\subset Q^C$와 $R\\subset Q$를 결합해 $P\\cap R=\\varnothing$임을 보이고 동치인 $P-R=P$를 고른다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 명제의 진리집합 해석에서 두 명제의 연쇄 추론($p\\to\\sim q$와 $r\\to q$의 대우 $\\sim q\\to\\sim r$)으로 확장하였다.",
    "primaryMethod": "각 참인 명제를 진리집합의 포함 관계($P\\subset Q^C$, $R\\subset Q$)로 바꾸어 삼단논법으로 연결한다.",
    "decisiveStep": "$R\\subset Q$와 $P\\subset Q^C$에서 $P\\cap R=\\varnothing$을 이끌어내어 $P-R=P$를 찾는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TRUTH_SET"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "합의 법칙과 곱의 법칙",
    "tags": [
      "수학(하)",
      "경우의 수",
      "합의 법칙",
      "곱의 법칙"
    ],
    "content": "세 지점 $\\mathrm{A, B, C}$에 대하여 $\\mathrm{A}$와 $\\mathrm{B}$를 연결하는 도로는 $3$가지, $\\mathrm{B}$와 $\\mathrm{C}$를 연결하는 도로는 $n$가지, $\\mathrm{A}$와 $\\mathrm{C}$를 직접 연결하는 도로는 $2$가지가 있다. $\\mathrm{A}$지점을 출발하여 $\\mathrm{C}$지점을 거쳐 다시 $\\mathrm{A}$지점으로 돌아올 때, $\\mathrm{B}$지점을 정확히 한 번만 지나는 경우의 수가 $120$가지이다. 자연수 $n$의 값은? [3.6점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$\\mathrm{A}$를 출발하여 $\\mathrm{C}$를 거쳐 $\\mathrm{A}$로 돌아오는 경로 중 $\\mathrm{B}$를 정확히 한 번만 지나는 경우는 다음의 두 가지이다.\n(i) $\\mathrm{A}\\to\\mathrm{B}\\to\\mathrm{C}\\to\\mathrm{A}$ 순서로 이동하는 경우:\n$3 \\times n \\times 2 = 6n$가지\n(ii) $\\mathrm{A}\\to\\mathrm{C}\\to\\mathrm{B}\\to\\mathrm{A}$ 순서로 이동하는 경우:\n$2 \\times n \\times 3 = 6n$가지\n두 경우는 동시에 일어날 수 없으므로 합의 법칙에 의하여 전체 경우의 수는 $6n + 6n = 12n$가지이다.\n$12n = 120$이므로 $n = 10$이다.",
    "questionPlan": {
      "reason": "왕복 경로에서 특정 지점을 정확히 한 번만 거치는 두 경우를 나누어 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\mathrm{A}\\to\\mathrm{B}\\to\\mathrm{C}\\to\\mathrm{A}$와 $\\mathrm{A}\\to\\mathrm{C}\\to\\mathrm{B}\\to\\mathrm{A}$ 두 경로의 경우의 수를 더해 $12n=120$을 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일방향+편도 복귀에서 A-C 직통로를 추가해 B를 갈 때 지나는 경우와 올 때 지나는 경우로 합의 법칙을 쓰게 하였다.",
    "primaryMethod": "$\\mathrm{B}$지점을 가는 길에 지나는 경우와 돌아오는 길에 지나는 경우로 나누어 각각의 곱의 법칙 결과를 더한다.",
    "decisiveStep": "$\\mathrm{A}\\to\\mathrm{B}\\to\\mathrm{C}\\to\\mathrm{A}$와 $\\mathrm{A}\\to\\mathrm{C}\\to\\mathrm{B}\\to\\mathrm{A}$의 두 가지 경우로 분류하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ROUTE_EXACT_ONCE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "완전순열(교란순열)",
    "tags": [
      "수학(하)",
      "순열",
      "완전순열",
      "조합"
    ],
    "content": "다섯 개의 숫자 $1, 2, 3, 4, 5$를 일렬로 나열하여 다섯 자리 자연수를 만들 때, 적어도 $4$개의 숫자가 자신의 자리 번호와 다른 자리에 오도록 나열하는 모든 경우의 수는? (단, 왼쪽에서부터 $i$번째 자리를 $i$번 자리라 한다.) [3.6점]",
    "choices": [
      "$45$",
      "$89$",
      "$90$",
      "$109$",
      "$119$"
    ],
    "answer": "②",
    "solution": "적어도 $4$개의 숫자가 자기 번호와 다른 자리에 오는 경우는 다음의 두 가지이다.\n(i) $5$개 모두 자기 번호와 다른 자리에 오는 경우:\n$5$개의 완전순열(교란순열)의 수는 수형도로 세면 $44$가지이다.\n(ii) 정확히 $1$개의 숫자만 자기 자리에 오고 나머지 $4$개는 모두 자기 번호와 다른 자리에 오는 경우:\n자기 자리에 올 숫자 $1$개를 택하는 방법은 ${}_5C_1 = 5$가지이고, 나머지 $4$개의 숫자가 모두 다른 자리에 오는 경우의 수는 $4$개의 완전순열의 수인 $9$가지이다.\n따라서 $5 \\times 9 = 45$가지이다.\n(i), (ii)에 의하여 구하는 모든 경우의 수는 $44 + 45 = 89$이다.",
    "questionPlan": {
      "reason": "교란순열에서 '적어도 4개가 다른 자리' 조건을 두 경우로 나누어 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "5개 모두 다른 자리($44$)와 정확히 1개만 자기 자리(${}_5C_1 \\times 9=45$)를 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 고정점 2명 선택 후 3명 교란($10\\times 2$)에서 '적어도 4개 다른 자리'로 바꾸어 4개와 5개 교란을 함께 쓰도록 진화시켰다.",
    "primaryMethod": "'적어도 $4$개'를 $5$개 모두 다른 자리에 오는 경우와 $1$개만 자기 자리에 오는 경우로 나누어 계산한다.",
    "decisiveStep": "$5$개의 교란($44$)과 $1$개 고정 후 $4$개의 교란(${}_5C_1\\times 9$) 두 경우로 분해하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "필요조건과 충분조건",
    "tags": [
      "수학(하)",
      "명제",
      "필요조건",
      "충분조건"
    ],
    "content": "다음 중 두 조건 $p, q$에 대하여 $p$가 $q$이기 위한 <b>충분조건이지만 필요조건은 아닌</b> 것은? (단, $x, y$는 실수이다.) [3.8점]",
    "choices": [
      "$p: x+y>2$, $q: x>1\\text{ 이고 } y>1$",
      "$p: |x+y|=|x-y|$, $q: xy=0$",
      "$p: x^2+y^2=0$, $q: xy=0$",
      "$p: x^2=9$, $q: |x|=3$",
      "$p: xy>0$, $q: x>0\\text{ 이고 } y>0$"
    ],
    "answer": "③",
    "solution": "각 선지의 진리집합 포함 관계를 확인하자.\n① $x=3, y=0$이면 $p$는 참이지만 $q$는 거짓이므로 $p\\not\\Rightarrow q$이다. 반면 $q\\Rightarrow p$는 참이므로 필요조건이다.\n② $|x+y|=|x-y|$의 양변을 제곱하면 $(x+y)^2=(x-y)^2 \\iff 4xy=0 \\iff xy=0$이므로 필요충분조건이다.\n③ $x^2+y^2=0 \\iff x=0\\text{ 이고 } y=0$이므로 $xy=0$이 성립한다($p\\Rightarrow q$). 그러나 $x=1, y=0$이면 $xy=0$이지만 $x^2+y^2\\ne 0$이므로 $q\\not\\Rightarrow p$이다. 따라서 충분조건이지만 필요조건은 아니다.\n④ $x^2=9 \\iff x=\\pm 3 \\iff |x|=3$이므로 필요충분조건이다.\n⑤ $x=-1, y=-2$이면 $xy>0$이지만 $q$는 거짓이므로 $p\\not\\Rightarrow q$이고, $q\\Rightarrow p$는 참이므로 필요조건이다.",
    "questionPlan": {
      "reason": "실수 조건 $p, q$ 사이의 충분·필요·필요충분관계를 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "반례와 동치 변형을 이용해 $p\\Rightarrow q$는 성립하고 $q\\Rightarrow p$는 성립하지 않는 선지를 찾는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필요충분조건 탐색에서 '충분조건이지만 필요조건은 아닌 것'으로 발문 구조를 바꾸고 5개 선지 모두 새 대수식으로 구성하였다.",
    "primaryMethod": "각 선지에 대해 $p\\Rightarrow q$와 $q\\Rightarrow p$의 성립 여부를 반례 또는 동치 변형으로 판정한다.",
    "decisiveStep": "$|x+y|=|x-y|$를 양변 제곱하여 $xy=0$과 동치임을 밝히고, $x^2+y^2=0$과 $xy=0$의 포함 차이를 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IMPLICATION"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "일대일대응과 함숫값 추론",
    "tags": [
      "수학(하)",
      "함수",
      "일대일대응",
      "함숫값"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 함수 $f: X\\to X$는 일대일대응이다. $f(1)+f(2)=4$, $f(3)-f(4)=3$, $f(1)+f(3)=8$일 때, $f(2)\\times f(4)+f(5)$의 값은? [4점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "①",
    "solution": "집합 $X=\\{1, 2, 3, 4, 5\\}$에서 서로 다른 두 원소의 합이 $4$가 되는 쌍은 $\\{1, 3\\}$뿐이므로 $\\{f(1), f(2)\\}=\\{1, 3\\}$이다.\n남은 치역의 원소 $\\{2, 4, 5\\}$ 중에서 차가 $3$이 되는 순서쌍 $(f(3), f(4))$는 $(5, 2)$뿐이므로 $f(3)=5$, $f(4)=2$이다.\n따라서 자동으로 $f(5)=4$가 된다.\n한편 $f(1)+f(3)=8$이므로 $f(1)=8-5=3$이고, 따라서 $f(2)=1$이다.\n그러므로 $f(2)\\times f(4)+f(5) = 1\\times 2 + 4 = 6$이다.",
    "questionPlan": {
      "reason": "5개 원소 집합 위의 일대일대응에서 합과 차 조건으로 모든 함숫값을 유일하게 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(1)+f(2)=4$로 $\\{1, 3\\}$을 분리한 뒤 남은 원소에서 $f(3)-f(4)=3$으로 $(5, 2)$를 결정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4원소 일대일대응에 1개 함숫값을 직접 주는 대신 5원소 집합에서 합·차 연립 조건으로 5개 함숫값을 모두 추론하게 진화시켰다.",
    "primaryMethod": "일대일대응이므로 치역의 원소가 중복되지 않음을 이용해 합이 $4$인 쌍과 차가 $3$인 쌍을 차례로 확정한다.",
    "decisiveStep": "$\\{f(1), f(2)\\}=\\{1, 3\\}$을 먼저 분리해 남은 $\\{2, 4, 5\\}$에서 $f(3)=5, f(4)=2$를 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "무리함수와 역함수의 교점",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "교점"
    ],
    "content": "무리함수 $f(x)=\\sqrt{3x-k}+2$ ($k$는 상수)의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 서로 다른 두 점에서 만나고, 이 두 점 사이의 거리가 $3\\sqrt{2}$일 때, 상수 $k$의 값은? [4.1점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "함수 $f(x)=\\sqrt{3x-k}+2$는 정의역 $\\left\\{x\\,\\middle|\\,x\\ge \\dfrac{k}{3}\\right\\}$에서 증가하는 함수이므로 $y=f(x)$의 그래프와 역함수 $y=f^{-1}(x)$의 그래프의 교점은 직선 $y=x$ 위에 있다.\n$\\sqrt{3x-k}+2=x$에서 $\\sqrt{3x-k}=x-2$ ($x\\ge 2$)이고, 양변을 제곱하면\n$3x-k = x^2-4x+4 \\implies x^2-7x+4+k=0$이다.\n이 이차방정식의 두 실근을 $\\alpha, \\beta$ ($2\\le \\alpha < \\beta$)라 하면 두 교점은 $(\\alpha, \\alpha)$, $(\\beta, \\beta)$이다.\n두 점 사이의 거리가 $\\sqrt{2}(\\beta-\\alpha) = 3\\sqrt{2}$이므로 $\\beta-\\alpha = 3$이다.\n근과 계수의 관계에서 $\\alpha+\\beta = 7$이므로 $\\alpha=2, \\beta=5$ (모두 $x\\ge 2$를 만족)이다.\n따라서 $\\alpha\\beta = 4+k = 10$이므로 $k=6$이다.",
    "questionPlan": {
      "reason": "무리함수와 역함수의 두 교점 사이 거리가 주어졌을 때 미정계수 $k$를 역추적하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(x)=x$로 만든 이차방정식의 두 근 $\\alpha, \\beta$에 대해 $\\alpha+\\beta=7, \\beta-\\alpha=3$을 풀어 $k$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 거리를 직접 구하는 순방향 문항에서 거리가 $3\\sqrt{2}$로 주어졌을 때 미지수 $k$를 역산하는 형태로 구조를 전환하였다.",
    "primaryMethod": "증가하는 무리함수와 역함수의 교점이 $y=x$ 위에 있음을 이용해 $\\alpha+\\beta$와 $\\beta-\\alpha$로부터 $k$를 구한다.",
    "decisiveStep": "두 교점 사이의 거리 $3\\sqrt{2}$가 $\\sqrt{2}(\\beta-\\alpha)$임을 이용해 $\\alpha=2, \\beta=5$를 결정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_ON_YEQX"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "양 끝 조건이 있는 순열의 역산",
    "tags": [
      "수학(하)",
      "순열",
      "방정식"
    ],
    "content": "남학생 $n$명과 여학생 $(7-n)$명, 총 $7$명을 일렬로 세울 때, 양 끝에 서로 다른 성별의 학생이 서는 경우의 수가 $2880$이었다. 남학생의 수가 여학생의 수보다 많을 때, 남학생의 수 $n$은? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "양 끝에 서로 다른 성별이 서는 경우는 (남, 여) 또는 (여, 남)의 $2$가지이다.\n남학생 $1$명과 여학생 $1$명을 각각 양 끝에 세우는 방법은 $n\\times (7-n)$가지이고, 나머지 $5$명을 가운데에 일렬로 세우는 방법은 $5! = 120$가지이다.\n따라서 전체 경우의 수는\n$2 \\times n(7-n) \\times 120 = 240n(7-n) = 2880$이다.\n양변을 $240$으로 나누면 $n(7-n) = 12$, 즉 $n^2 - 7n + 12 = (n-3)(n-4) = 0$이므로 $n=3$ 또는 $n=4$이다.\n남학생의 수가 여학생의 수보다 많으므로 $n > 7-n \\implies n > 3.5$이고, 따라서 $n=4$이다.",
    "questionPlan": {
      "reason": "양 끝에 서로 다른 성별이 서는 경우의 수로부터 인원수 $n$에 대한 이차방정식을 세워 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$2\\cdot n(7-n)\\cdot 5! = 2880$을 정리해 $n=3, 4$ 중 $n>7-n$을 만족하는 $n=4$를 택한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'적어도 한쪽 끝이 홀수' 여사건에서 '양 끝에 서로 다른 성별' 조건으로 바꾸어 대칭적인 이차방정식과 대소 조건을 결합하였다.",
    "primaryMethod": "양 끝 배열 순서(2가지)와 양 끝 인원 선택, 가운데 $5!$ 배열의 곱으로 이차방정식을 세운다.",
    "decisiveStep": "$n(7-n)=12$에서 얻은 $n=3, 4$ 중 '남학생이 여학생보다 많다'는 조건으로 $n=4$를 고르는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOTH_ENDS"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "산술평균과 기하평균의 관계",
    "tags": [
      "수학(하)",
      "절대부등식",
      "산술평균",
      "기하평균"
    ],
    "content": "$a>0, b>0$일 때, $\\left(2a+\\dfrac{1}{b}\\right)\\left(b+\\dfrac{8}{a}\\right)$의 최솟값은? [4.4점]",
    "choices": [
      "$25$",
      "$29$",
      "$33$",
      "$37$",
      "$41$"
    ],
    "answer": "①",
    "solution": "주어진 식을 전개하면\n$\\left(2a+\\dfrac{1}{b}\\right)\\left(b+\\dfrac{8}{a}\\right) = 2ab + 16 + 1 + \\dfrac{8}{ab} = 17 + 2ab + \\dfrac{8}{ab}$이다.\n$a>0, b>0$이므로 $2ab>0, \\dfrac{8}{ab}>0$이고, 산술평균과 기하평균의 관계에 의하여\n$2ab + \\dfrac{8}{ab} \\ge 2\\sqrt{2ab\\cdot\\dfrac{8}{ab}} = 2\\sqrt{16} = 8$이다.\n(단, 등호는 $2ab = \\dfrac{8}{ab}$, 즉 $ab=2$일 때 성립한다.)\n따라서 구하는 최솟값은 $17 + 8 = 25$이다.",
    "questionPlan": {
      "reason": "두 양수 식의 곱을 전개한 뒤 역수 꼴 항에 산술·기하평균의 관계를 적용해 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개식 $17 + 2ab + \\frac{8}{ab}$에서 $2ab + \\frac{8}{ab}\\ge 8$을 얻어 최솟값 $25$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 등식 치환형($ab+a+b=k$)에서 곱의 전개 후 산술·기하평균을 적용해야 하는 표준 절대부등식 구조로 진화시켰다.",
    "primaryMethod": "식을 먼저 전개하여 상수항과 역수 관계의 두 양수 항으로 정리한 뒤 산술·기하평균의 관계를 적용한다.",
    "decisiveStep": "각 괄호에 따로 산술·기하를 쓰지 않고 식을 전개해 $2ab+\\dfrac{8}{ab}$를 만드는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "category": "합성함수의 치역",
    "tags": [
      "수학(하)",
      "함수",
      "합성함수",
      "치역"
    ],
    "content": "실수 전체의 집합 $R$에서 $R$로의 두 함수 $f, g$를 다음과 같이 정의하자.<br>$f(x)=\\begin{cases} 1 & (x\\text{는 유리수}) \\\\ \\sqrt{2} & (x\\text{는 무리수}) \\end{cases}$, $\\quad g(x)=x^2+x$<br>이때 합성함수 $(f\\circ g\\circ f)(x)$의 치역은? [4.5점]",
    "choices": [
      "$\\{1\\}$",
      "$\\{\\sqrt{2}\\}$",
      "$\\{2\\}$",
      "$\\{2, 2+\\sqrt{2}\\}$",
      "$\\{1, \\sqrt{2}\\}$"
    ],
    "answer": "⑤",
    "solution": "임의의 실수 $x$를 유리수인 경우와 무리수인 경우로 나누어 $(f\\circ g\\circ f)(x) = f(g(f(x)))$의 값을 구하자.\n(i) $x$가 유리수일 때:\n$f(x)=1$이므로 $g(f(x)) = g(1) = 1^2+1 = 2$이다.\n$2$는 유리수이므로 $f(2) = 1$이다.\n(ii) $x$가 무리수일 때:\n$f(x)=\\sqrt{2}$이므로 $g(f(x)) = g(\\sqrt{2}) = (\\sqrt{2})^2+\\sqrt{2} = 2+\\sqrt{2}$이다.\n$2+\\sqrt{2}$는 무리수이므로 $f(2+\\sqrt{2}) = \\sqrt{2}$이다.\n따라서 $(f\\circ g\\circ f)(x)$가 가질 수 있는 값은 $1$과 $\\sqrt{2}$뿐이므로 치역은 $\\{1, \\sqrt{2}\\}$이다.",
    "questionPlan": {
      "reason": "유리수·무리수 구분 함수 $f$와 다항함수 $g$의 3단 합성함수 치역을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x$가 유리수일 때와 무리수일 때 각각 $g(f(x))$의 유리수·무리수 여부를 판별해 f(g(f(x)))를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 $f\\circ f$ 합성에서 중간 함수 $g(x)=x^2+x$를 끼워 넣어 3단 합성과 유리수/무리수 판별을 결합하였다.",
    "primaryMethod": "$x$를 유리수와 무리수로 나누어 $f(x)\\to g(f(x))\\to f(g(f(x)))$ 순서로 값을 추적한다.",
    "decisiveStep": "$g(\\sqrt{2})=2+\\sqrt{2}$가 무리수임을 확인해 $f(2+\\sqrt{2})=\\sqrt{2}$를 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PIECEWISE_RATIONAL"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 그래프 성질",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭",
      "평행이동"
    ],
    "content": "함수 $y=\\dfrac{-2x+5}{x-3}$의 그래프에 대한 &lt;보기&gt;의 설명 중 옳은 것만을 있는 대로 고르면? [4.5점]<br>&lt;보기&gt;<br>ㄱ. 두 점근선의 교점은 $(3, -2)$이다.<br>ㄴ. 제$2$사분면을 지나지 않는다.<br>ㄷ. 직선 $y=-x+1$에 대하여 대칭이다.<br>ㄹ. 함수 $y=\\dfrac{1}{x}$의 그래프를 평행이동하여 겹칠 수 있다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "$y=\\dfrac{-2x+5}{x-3} = \\dfrac{-2(x-3)-1}{x-3} = \\dfrac{-1}{x-3}-2$이다.\nㄱ. 두 점근선은 $x=3$, $y=-2$이므로 교점은 $(3, -2)$이다. (참)\nㄴ. $x<0$이면 분자 $-2x+5>0$, 분모 $x-3<0$이므로 $y<0$이다. 즉 $x<0$인 모든 구간에서 $y<0$이므로 제$2$사분면을 지나지 않는다. (참)\nㄷ. 기울기가 $-1$이고 점근선의 교점 $(3, -2)$를 지나는 직선은 $y=-(x-3)-2=-x+1$이므로 대칭축이 맞다. (참)\nㄹ. 표준형의 분자 상수가 $-1$이므로 $y=\\dfrac{-1}{x}$의 그래프를 평행이동한 것이며, $y=\\dfrac{1}{x}$과는 겹칠 수 없다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "유리함수 표준형 변형을 바탕으로 점근선, 지나는 사분면, 대칭직선, 평행이동 일치 여부를 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y=\\frac{-1}{x-3}-2$로 변형해 4개 보기의 참·거짓을 각각 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3개 보기(ㄱ,ㄴ,ㄷ)에 평행이동 일치 여부(분자 상수 부호 함정 ㄹ)를 추가해 4개 보기로 정교화하였다.",
    "primaryMethod": "유리함수를 $y=\\dfrac{k}{x-p}+q$ 꼴로 변형해 점근선, 부호, 대칭직선, $k$의 값을 확인한다.",
    "decisiveStep": "ㄹ에서 분자 상수 $k=-1\\ne 1$이므로 $y=\\dfrac{1}{x}$과 평행이동으로 겹치지 않음을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE",
      "COND_SYMMETRY"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "H15-SB-08-COMBINATION_BASIC",
    "category": "이항계수(조합)의 비례식",
    "tags": [
      "수학(하)",
      "조합",
      "방정식"
    ],
    "content": "두 자연수 $n, r$ ($1\\le r\\le n-1$)에 대하여 ${}_nC_{r-1} : {}_nC_r : {}_nC_{r+1} = 3 : 5 : 5$가 성립할 때, $n\\times r$의 값은? [4.6점]",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$21$",
      "$24$"
    ],
    "answer": "④",
    "solution": "조합의 정의에 의하여\n$\\dfrac{{}_nC_r}{{}_nC_{r-1}} = \\dfrac{n-r+1}{r} = \\dfrac{5}{3}$이므로 $3(n-r+1) = 5r \\implies 3n+3 = 8r$이다.\n또한 $\\dfrac{{}_nC_{r+1}}{{}_nC_r} = \\dfrac{n-r}{r+1} = \\dfrac{5}{5} = 1$이므로 $n-r = r+1 \\implies n = 2r+1$이다.\n이를 앞의 식에 대입하면\n$3(2r+1) + 3 = 8r \\implies 6r + 6 = 8r \\implies 2r = 6 \\implies r = 3$이다.\n따라서 $n = 2(3)+1 = 7$이므로 $n\\times r = 7\\times 3 = 21$이다.",
    "questionPlan": {
      "reason": "연속한 세 조합의 비가 주어졌을 때 조합의 성질로 $n, r$을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인접 두 조합의 비 $\\frac{n-r+1}{r}=\\frac{5}{3}$과 ${}_nC_r={}_nC_{r+1}$을 연립해 $r=3, n=7$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 등식에서 비례식으로 표기를 바꾸고 ${}_nC_r={}_nC_{r+1}$ 대칭 조건이 자연스럽게 연립되도록 구성하였다.",
    "primaryMethod": "연속한 조합의 비 \\dfrac{{}_nC_r}{{}_nC_{r-1}} = \\dfrac{n-r+1}{r}을 이용해 $n, r$의 일차연립방정식을 세운다.",
    "decisiveStep": "${}_nC_r = {}_nC_{r+1}$에서 n = 2r+1을 즉시 얻어 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMB_RATIO"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-128",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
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
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "수형도와 경로의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "수형도",
      "도형"
    ],
    "content": "그림과 같이 $8$개의 정육각형이 변을 공유하며 이웃해 있다. $1$의 정육각형을 출발하여 이웃한 정육각형으로만 이동하면서 모든 정육각형을 한 번씩만 지나는 방법의 수는? [4.7점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 200\" width=\"230\" height=\"200\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"91.7,54.5 70.0,67.0 48.3,54.5 48.3,29.5 70.0,17.0 91.7,29.5\" fill=\"#e8f0fe\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"70.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">1</text><polygon points=\"135.0,54.5 113.3,67.0 91.7,54.5 91.7,29.5 113.3,17.0 135.0,29.5\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"113.3\" y=\"47.0\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">2</text><polygon points=\"113.3,92.0 91.7,104.5 70.0,92.0 70.0,67.0 91.7,54.5 113.3,67.0\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"91.7\" y=\"84.5\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">3</text><polygon points=\"156.6,92.0 135.0,104.5 113.3,92.0 113.3,67.0 135.0,54.5 156.6,67.0\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"135.0\" y=\"84.5\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">4</text><polygon points=\"91.7,129.5 70.0,142.0 48.3,129.5 48.3,104.5 70.0,92.0 91.7,104.5\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"70.0\" y=\"122.0\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">5</text><polygon points=\"135.0,129.5 113.3,142.0 91.7,129.5 91.7,104.5 113.3,92.0 135.0,104.5\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"113.3\" y=\"122.0\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">6</text><polygon points=\"113.3,167.0 91.7,179.5 70.0,167.0 70.0,142.0 91.7,129.5 113.3,142.0\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"91.7\" y=\"159.5\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">7</text><polygon points=\"156.6,167.0 135.0,179.5 113.3,167.0 113.3,142.0 135.0,129.5 156.6,142.0\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"135.0\" y=\"159.5\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">8</text></svg>",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "$1$에서 출발하여 모든 정육각형을 한 번씩 지나도록 첫 이동별로 수형도를 그려 세어 보자.\n(i) $1\\to 2\\to 3$으로 시작하는 경우 ($4, 5, 6, 7, 8$ 방문):\n$1-2-3-4-6-5-7-8$, $1-2-3-4-6-8-7-5$, $1-2-3-5-7-8-6-4$의 $3$가지이다.\n(ii) $1\\to 2\\to 4$로 시작하는 경우:\n$1-2-4-3-5-6-7-8$, $1-2-4-3-5-6-8-7$, $1-2-4-3-5-7-6-8$, $1-2-4-3-5-7-8-6$, $1-2-4-3-6-5-7-8$, $1-2-4-3-6-8-7-5$, $1-2-4-6-3-5-7-8$, $1-2-4-6-8-7-5-3$의 $8$가지이다.\n(iii) $1\\to 3$으로 시작하는 경우:\n$1-3-2-4-6-5-7-8$, $1-3-2-4-6-8-7-5$, $1-3-5-7-8-6-4-2$의 $3$가지이다.\n따라서 전체 방법의 수는 $3 + 8 + 3 = 14$가지이다.",
    "questionPlan": {
      "reason": "8개의 정육각형으로 이루어진 4행 2열 벌집 격자에서 1번 출발 해밀턴 경로의 수를 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$1\\to 2\\to 3$, $1\\to 2\\to 4$, $1\\to 3$의 세 가지 첫 구간으로 나누어 빠짐없이 완주 경로를 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7칸 대칭 벌집(18가지)에서 4행 2열 비대칭 8칸 벌집으로 도형 구조를 확장해 단절(고립 칸)을 피하는 경로를 세도록 진화시켰다.",
    "primaryMethod": "첫 번째와 두 번째 이동에 따라 $1\\to 2\\to 3$, $1\\to 2\\to 4$, $1\\to 3$으로 분류하고 수형도로 완주 경로를 센다.",
    "decisiveStep": "$8$번 칸은 $6, 7$하고만 이웃하므로 $5, 6, 7, 8$ 구간의 막다른 길(고립)을 피해 경로를 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_HAMILTON_PATH"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수 그래프와 식의 값",
    "tags": [
      "수학(하)",
      "무리함수",
      "무리식",
      "소거"
    ],
    "content": "다음 그림과 같이 두 무리함수 $y=\\sqrt{2x+1}$, $y=\\sqrt{2x-1}$의 그래프가 $y$축에 평행한 직선 $x=k$ ($k=1, 2, 3, \\cdots$)와 만나는 점을 각각 $P_k, Q_k$라 하자. $\\overline{P_1Q_1}+\\overline{P_2Q_2}+\\overline{P_3Q_3}+\\cdots+\\overline{P_{22}Q_{22}} = a+b\\sqrt{5}$일 때, 유리수 $a, b$에 대하여 $ab$의 값은? [5점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 215\" width=\"260\" height=\"215\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"12\" y1=\"185\" x2=\"245\" y2=\"185\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"245,185 238,181 238,189\" fill=\"#222\"/><line x1=\"38\" y1=\"205\" x2=\"38\" y2=\"12\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"38,12 34,19 42,19\" fill=\"#222\"/><text x=\"247\" y=\"189\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"44\" y=\"18\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"24\" y=\"199\" font-size=\"11\" fill=\"#222\">O</text><polyline fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\" points=\"21.0,185.0 24.3,170.1 27.6,163.9 30.9,159.1 34.1,155.1 37.4,151.6 40.7,148.4 44.0,145.5 47.3,142.7 50.6,140.2 53.8,137.7 57.1,135.4 60.4,133.2 63.7,131.1 67.0,129.1 70.3,127.1 73.6,125.2 76.8,123.4 80.1,121.6 83.4,119.9 86.7,118.2 90.0,116.5 93.3,114.9 96.5,113.3 99.8,111.8 103.1,110.3 106.4,108.8 109.7,107.3 113.0,105.9 116.3,104.5 119.5,103.1 122.8,101.8 126.1,100.5 129.4,99.1 132.7,97.9 136.0,96.6 139.3,95.3 142.5,94.1 145.8,92.9 149.1,91.7 152.4,90.5 155.7,89.3 159.0,88.1 162.2,87.0 165.5,85.9 168.8,84.7 172.1,83.6 175.4,82.5 178.7,81.5 182.0,80.4 185.2,79.3 188.5,78.3 191.8,77.2 195.1,76.2 198.4,75.2 201.7,74.2 204.9,73.2 208.2,72.2 211.5,71.2 214.8,70.2\"/><polyline fill=\"none\" stroke=\"#c01c28\" stroke-width=\"2\" points=\"55.0,185.0 57.7,171.4 60.4,165.8 63.1,161.5 65.8,157.9 68.5,154.7 71.3,151.8 74.0,149.1 76.7,146.6 79.4,144.3 82.1,142.1 84.8,140.0 87.5,138.0 90.2,136.1 92.9,134.2 95.6,132.4 98.3,130.7 101.0,129.0 103.8,127.4 106.5,125.8 109.2,124.3 111.9,122.8 114.6,121.3 117.3,119.9 120.0,118.5 122.7,117.1 125.4,115.8 128.1,114.5 130.8,113.2 133.5,111.9 136.3,110.7 139.0,109.4 141.7,108.2 144.4,107.0 147.1,105.9 149.8,104.7 152.5,103.6 155.2,102.4 157.9,101.3 160.6,100.2 163.3,99.2 166.0,98.1 168.8,97.0 171.5,96.0 174.2,95.0 176.9,94.0 179.6,93.0 182.3,92.0 185.0,91.0 187.7,90.0 190.4,89.0 193.1,88.1 195.8,87.1 198.5,86.2 201.3,85.3 204.0,84.4 206.7,83.4 209.4,82.5 212.1,81.6 214.8,80.8\"/><line x1=\"146.8\" y1=\"22\" x2=\"146.8\" y2=\"185\" stroke=\"#555\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><circle cx=\"146.8\" cy=\"92.5\" r=\"3.2\" fill=\"#1a5fb4\"/><circle cx=\"146.8\" cy=\"106.0\" r=\"3.2\" fill=\"#c01c28\"/><text x=\"151.8\" y=\"88.5\" font-size=\"11\" fill=\"#1a5fb4\">P<tspan dy=\"3\" font-size=\"8\">k</tspan></text><text x=\"151.8\" y=\"118.0\" font-size=\"11\" fill=\"#c01c28\">Q<tspan dy=\"3\" font-size=\"8\">k</tspan></text><text x=\"136.8\" y=\"199\" font-size=\"11\" font-style=\"italic\" fill=\"#333\">x = k</text><text x=\"175\" y=\"45\" font-size=\"11\" fill=\"#1a5fb4\">y = √(2x+1)</text><text x=\"175\" y=\"135\" font-size=\"11\" fill=\"#c01c28\">y = √(2x-1)</text></svg>",
    "choices": [
      "$-9$",
      "$-5$",
      "$-3$",
      "$3$",
      "$9$"
    ],
    "answer": "③",
    "solution": "직선 $x=k$와 두 곡선의 교점은 $P_k(k, \\sqrt{2k+1})$, $Q_k(k, \\sqrt{2k-1})$이므로\n$\\overline{P_kQ_k} = \\sqrt{2k+1} - \\sqrt{2k-1}$이다.\n$k=1$부터 $22$까지 차례로 대입하여 더하면\n$\\sum_{k=1}^{22} \\overline{P_kQ_k} = (\\sqrt{3}-1) + (\\sqrt{5}-\\sqrt{3}) + (\\sqrt{7}-\\sqrt{5}) + \\cdots + (\\sqrt{45}-\\sqrt{43})$\n중간의 항들이 연속하여 모두 소거되므로\n$= \\sqrt{45} - 1 = 3\\sqrt{5} - 1 = -1 + 3\\sqrt{5}$이다.\n$a, b$가 유리수이므로 $a=-1$, $b=3$이고, 따라서 $ab = -3$이다.",
    "questionPlan": {
      "reason": "두 무리함수의 세로 선분 길이를 구해 연속 소거되는 합을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\overline{P_kQ_k}=\\sqrt{2k+1}-\\sqrt{2k-1}$의 합에서 중간 항을 소거해 $\\sqrt{45}-1$을 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차계수 $1$의 평행 곡선($\\sqrt{x+1}, \\sqrt{x}$)에서 계수 $2$인 곡선($\\sqrt{2x+1}, \\sqrt{2x-1}$)으로 바꾸어 홀수 제곱근의 망원 소거를 확인하게 하였다.",
    "primaryMethod": "선분 길이 $\\overline{P_kQ_k} = \\sqrt{2k+1}-\\sqrt{2k-1}$을 나열하여 앞뒤 항을 연속 소거한다.",
    "decisiveStep": "$\\sqrt{45}=3\\sqrt{5}$로 정리한 뒤 유리수 $a=-1, b=3$을 비교하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TELESCOPING"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-115",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "합집합의 원소의 개수와 순열",
    "tags": [
      "수학(하)",
      "집합",
      "원소의 개수",
      "순열"
    ],
    "content": "$6$개의 숫자 $0, 1, 2, 3, 4, 5$ 중에서 서로 다른 $3$개의 숫자를 택하여 만들 수 있는 세 자리 자연수의 집합을 $A$, $5$개의 숫자 $0, 1, 2, 6, 7$ 중에서 서로 다른 $3$개의 숫자를 택하여 만들 수 있는 세 자리 자연수의 집합을 $B$라 하자. $n(A\\cup B)$의 값은? [5.1점]",
    "choices": [
      "$132$",
      "$136$",
      "$140$",
      "$144$",
      "$148$"
    ],
    "answer": "④",
    "solution": "세 자리 자연수는 백의 자리에 $0$이 올 수 없다.\n먼저 $n(A)$를 구하면, 백의 자리에 $1, 2, 3, 4, 5$ 중 $5$가지, 십의 자리에 남은 $5$가지, 일의 자리에 남은 $4$가지이므로\n$n(A) = 5 \\times 5 \\times 4 = 100$이다.\n다음으로 $n(B)$를 구하면, 백의 자리에 $1, 2, 6, 7$ 중 $4$가지, 십의 자리에 $4$가지, 일의 자리에 $3$가지이므로\n$n(B) = 4 \\times 4 \\times 3 = 48$이다.\n한편 $A\\cap B$는 두 집합의 공통 숫자 $\\{0, 1, 2\\}$를 모두 사용하여 만들 수 있는 세 자리 자연수의 집합이므로\n$n(A\\cap B) = 2 \\times 2 \\times 1 = 4$이다.\n따라서 $n(A\\cup B) = n(A) + n(B) - n(A\\cap B) = 100 + 48 - 4 = 144$이다.",
    "questionPlan": {
      "reason": "숫자 0이 포함된 두 숫자 모임으로 만든 세 자리 자연수 집합의 합집합 원소 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "백의 자리 0 제외 조건을 적용해 $n(A)=100, n(B)=48, n(A\\cap B)=4$를 구한 뒤 포함·배제 원리를 쓴다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0이 없는 단순 ${}_nP_3$ 구조에서 숫자 $0$을 공통 원소에 포함시켜 백의 자리 제한을 세 집합($A, B, A\\cap B$)에 모두 적용하게 진화시켰다.",
    "primaryMethod": "백의 자리에 $0$이 올 수 없음을 반영하여 $n(A), n(B), n(A\\cap B)$를 구한 뒤 $n(A)+n(B)-n(A\\cap B)$를 계산한다.",
    "decisiveStep": "공통 숫자 $\\{0, 1, 2\\}$에서도 백의 자리에 $0$을 제외해 $n(A\\cap B)=2\\times 2\\times 1=4$를 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_SET_PERM_MIX"
    ],
    "conditionKeys": [
      "COND_LEADING_NONZERO"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "유리함수의 합성과 방정식",
    "tags": [
      "수학(하)",
      "유리함수",
      "합성함수",
      "판별식"
    ],
    "content": "유리함수 $f(x)=\\dfrac{ax-1}{x+2}$에 대하여 $(f\\circ f)(k)=k$를 만족시키는 실수 $k$가 오직 한 개 존재할 때, $a+k$의 값은? (단, $a>0$이다.) [5.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "합성함수 $(f\\circ f)(x)$를 구하면\n$(f\\circ f)(x) = \\dfrac{a\\cdot\\dfrac{ax-1}{x+2}-1}{\\dfrac{ax-1}{x+2}+2} = \\dfrac{a(ax-1)-(x+2)}{(ax-1)+2(x+2)} = \\dfrac{(a^2-1)x-(a+2)}{(a+2)x+3}$이다.\n여기서 $x\\ne -2$이고 $f(x)\\ne -2$여야 한다.\n방정식 $(f\\circ f)(x)=x$를 정리하면\n$(a^2-1)x-(a+2) = x\\{(a+2)x+3\\}$\n$(a+2)x^2 - (a^2-4)x + (a+2) = 0$\n$a>0$이므로 $a+2>0$이고, 양변을 $a+2$로 나누면\n$x^2 - (a-2)x + 1 = 0$이다.\n이 이차방정식이 중근을 가질 조건은 판별식 $D = (a-2)^2 - 4 = 0$이므로 $a-2=2$ 또는 $a-2=-2$, 즉 $a=4$ 또는 $a=0$이다.\n$a>0$이므로 $a=4$이고, 이때 방정식은 $x^2-2x+1=(x-1)^2=0$이므로 $k=1$이다.\n실제 $k=1\\ne -2$이고 $f(1)=\\dfrac{4-1}{1+2}=1\\ne -2$이므로 정의역 조건을 만족한다.\n(참고로 $x=-2$ 또는 $f(x)=-2$인 값이 근이 될 수 있는지 확인하면, $x=-2$일 때 $4+2(a-2)+1=2a+1>0$이므로 근이 아니다.)\n따라서 $a+k = 4+1 = 5$이다.",
    "questionPlan": {
      "reason": "분자 일차항 계수에 미지수 $a$가 있는 유리함수의 자기합성 고정점 방정식이 유일한 실근을 가질 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(f\\circ f)(x)=x$를 인수 $(a+2)$로 약분해 $x^2-(a-2)x+1=0$을 얻고 $D=0$으로 $a=4, k=1$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모·분자 상수 미지수형에서 분자 일차항 계수 $a$를 미지수로 두어 자기합성 방정식 인수분해와 정의역 검산까지 수행하게 진화시켰다.",
    "primaryMethod": "$(f\\circ f)(x)=x$를 유리식으로 전개한 뒤 $(a+2)$로 약분하여 얻은 이차방정식에 판별식 $D=0$을 적용한다.",
    "decisiveStep": "방정식에서 공통인수 $(a+2)>0$을 약분해 $x^2-(a-2)x+1=0$을 얻고 정의역 제외값($x=-2, f(x)=-2$)을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_QUAD_DISC"
    ],
    "conditionKeys": [
      "COND_DOMAIN_EXCL",
      "COND_UNIQUE_ROOT"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "여집합과 차집합의 원소 추론",
    "tags": [
      "수학(하)",
      "집합",
      "여집합",
      "차집합"
    ],
    "content": "[서술형 1] 전체집합 $U=\\{x\\mid x\\text{는 } 30\\text{의 양의 약수}\\}$의 두 부분집합 $A, B$에 대하여 $(A\\cup B)^C = \\{1, 30\\}$, $(A-B)^C = \\{1, 2, 3, 5, 10, 30\\}$, $A\\cap B = \\{2, 5\\}$일 때, 집합 $B$의 모든 원소들의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$20$",
    "solution": "$30$의 양의 약수를 모두 구하면 전체집합은 $U=\\{1, 2, 3, 5, 6, 10, 15, 30\\}$이다.\n$(A\\cup B)^C = \\{1, 30\\}$이므로\n$A\\cup B = U - \\{1, 30\\} = \\{2, 3, 5, 6, 10, 15\\}$이다.\n또한 $(A-B)^C = \\{1, 2, 3, 5, 10, 30\\}$이므로\n$A-B = U - \\{1, 2, 3, 5, 10, 30\\} = \\{6, 15\\}$이다.\n집합 $B$는 $(A\\cup B) - (A-B)$와 같으므로\n$B = \\{2, 3, 5, 6, 10, 15\\} - \\{6, 15\\} = \\{2, 3, 5, 10\\}$이다.\n(이때 $A\\cap B = \\{2, 5\\}$도 조건에 부합한다.)\n따라서 집합 $B$의 모든 원소들의 합은 $2 + 3 + 5 + 10 = 20$이다.",
    "questionPlan": {
      "reason": "여집합으로 주어진 합집합과 차집합을 복원하여 집합 $B$의 원소 합을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$U$에서 두 여집합을 빼 $A\\cup B$와 $A-B$를 구한 뒤 $B=(A\\cup B)-(A-B)$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 차집합 $(B\\cup C)-A$ 계산에서 $(A\\cup B)^C$와 $(A-B)^C$로부터 집합 $B$ 자체를 역복원하도록 진화시켰다.",
    "primaryMethod": "전체집합 $U$에서 주어진 여집합을 빼 $A\\cup B$와 $A-B$를 구한 뒤 $B=(A\\cup B)-(A-B)$를 이용한다.",
    "decisiveStep": "집합 $B$가 $(A\\cup B)-(A-B)$임을 파악해 $\\{2, 3, 5, 10\\}$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SET_COMPLEMENT"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "무리함수의 역함수와 정의역",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "정의역"
    ],
    "content": "[서술형 2] 함수 $f(x)=-\\sqrt{2x-a}+3$의 그래프가 점 $(4, 1)$을 지날 때, 상수 $a$의 값과 $f(x)$의 역함수 $f^{-1}(x)$ 및 역함수의 정의역을 구하시오. [5점]",
    "choices": [],
    "answer": "$a=4$, $f^{-1}(x)=\\dfrac{1}{2}x^2-3x+\\dfrac{13}{2}$, 정의역 $\\{x\\mid x\\le 3\\}$",
    "solution": "함수 $f(x)=-\\sqrt{2x-a}+3$의 그래프가 점 $(4, 1)$을 지나므로\n$f(4) = -\\sqrt{8-a}+3 = 1 \\implies \\sqrt{8-a}=2$이다.\n양변을 제곱하면 $8-a=4$이므로 $a=4$이다.\n이제 $y = -\\sqrt{2x-4}+3$에서 $\\sqrt{2x-4}\\ge 0$이므로 치역은 $\\{y\\mid y\\le 3\\}$이다.\n$3-y = \\sqrt{2x-4}$의 양변을 제곱하면\n$(y-3)^2 = 2x-4 \\implies 2x = y^2-6y+13 \\implies x = \\dfrac{1}{2}y^2-3y+\\dfrac{13}{2}$이다.\n$x$와 $y$를 서로 바꾸고 원래 함수의 치역을 역함수의 정의역으로 잡으면\n$f^{-1}(x) = \\dfrac{1}{2}x^2-3x+\\dfrac{13}{2}$, 정의역은 $\\{x\\mid x\\le 3\\}$이다.",
    "questionPlan": {
      "reason": "근호 앞 부호가 음수인 무리함수의 미정계수 $a$, 역함수 식, 역함수의 정의역을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(4, 1)$ 대입으로 $a=4$를 구하고, 치역 $y\\le 3$을 확인한 뒤 $x$에 대해 정리해 역함수를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 부호 무리함수에서 근호 앞 부호를 음수($-\\sqrt{2x-a}$)로 바꾸어 치역 및 역함수 정의역의 부등호 방향($x\\le 3$)을 주의하게 하였다.",
    "primaryMethod": "주어진 점을 대입해 $a$를 구한 뒤 원래 함수의 치역 $y\\le 3$을 역함수의 정의역으로 삼아 역함수를 구한다.",
    "decisiveStep": "근호 앞의 음수 부호 때문에 원래 함수의 치역이 $y\\le 3$임을 파악해 역함수의 정의역을 $\\{x\\mid x\\le 3\\}$으로 적는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_DOMAIN"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "여사건을 이용한 순열",
    "tags": [
      "수학(하)",
      "순열",
      "여사건"
    ],
    "content": "[서술형 3] 회장과 부회장을 포함하여 회원이 $\\mathrm{A}$동아리 $5$명, $\\mathrm{B}$동아리 $5$명이 오른쪽 그림과 같이 위쪽 $5$석, 아래쪽 $5$석에 정면으로 마주 보도록 배치된 고정된 좌석에서 모임을 가지려 한다. <b>회장은 회장끼리 정면으로 마주 보고, 부회장은 부회장끼리 정면으로 마주 보지 않도록</b> 앉는 경우의 수를 구하시오. (단, 두 동아리의 회장과 부회장은 각각 $1$명씩이며, $\\mathrm{A}$동아리는 위쪽, $\\mathrm{B}$동아리는 아래쪽에 앉는다.) [5점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 272 150\" width=\"272\" height=\"150\" style=\"display:block;margin:10px auto;background:#fff;\"><text x=\"136\" y=\"14\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">A동아리 (5석)</text><rect x=\"24\" y=\"54\" width=\"224\" height=\"42\" rx=\"6\" fill=\"#f3f4f6\" stroke=\"#888\" stroke-width=\"1.3\"/><text x=\"136\" y=\"79\" text-anchor=\"middle\" font-size=\"12\" fill=\"#555\">탁자</text><text x=\"136\" y=\"143\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#c01c28\">B동아리 (5석)</text><rect x=\"34\" y=\"22\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#e8f0fe\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/><rect x=\"34\" y=\"106\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#fde8e8\" stroke=\"#c01c28\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"22\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#e8f0fe\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"106\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#fde8e8\" stroke=\"#c01c28\" stroke-width=\"1.4\"/><rect x=\"122\" y=\"22\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#e8f0fe\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/><rect x=\"122\" y=\"106\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#fde8e8\" stroke=\"#c01c28\" stroke-width=\"1.4\"/><rect x=\"166\" y=\"22\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#e8f0fe\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/><rect x=\"166\" y=\"106\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#fde8e8\" stroke=\"#c01c28\" stroke-width=\"1.4\"/><rect x=\"210\" y=\"22\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#e8f0fe\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/><rect x=\"210\" y=\"106\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#fde8e8\" stroke=\"#c01c28\" stroke-width=\"1.4\"/></svg>",
    "choices": [],
    "answer": "$2160$",
    "solution": "회장이 정면으로 마주 보는 좌석쌍 $5$개 중 $1$개를 고르는 경우의 수는 $5$가지이다.\n남은 $4$쌍의 좌석에 대하여 두 부회장이 마주 보지 않게 앉으려면,\n(전체 경우의 수) $-$ (부회장도 마주 보는 경우의 수)로 구할 수 있다.\n(i) 회장이 마주 보고 나머지 $4$명씩 자유롭게 앉는 전체 경우의 수는\n$5 \\times 4! \\times 4! = 5 \\times 24 \\times 24 = 2880$가지이다.\n(ii) 회장도 마주 보고 부회장도 마주 보는 경우의 수는\n$5 \\times 4 \\times 3! \\times 3! = 20 \\times 6 \\times 6 = 720$가지이다.\n따라서 구하는 경우의 수는 $2880 - 720 = 2160$이다.",
    "questionPlan": {
      "reason": "마주 보는 좌석 배치에서 회장은 마주 보고 부회장은 마주 보지 않도록 앉는 경우의 수를 여사건으로 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "회장이 마주 보는 전체 $5\\times 4!\\times 4!$에서 부회장도 마주 보는 $5\\times 4\\times 3!\\times 3!$을 뺀다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "회장·부회장 모두 마주 보는 단순 배치에서 '회장은 마주 보고 부회장은 마주 보지 않는' 여사건 구조로 진화시켰다.",
    "primaryMethod": "회장이 마주 보는 전체 배열 수에서 부회장까지 마주 보는 경우의 수를 빼는 여사건으로 계산한다.",
    "decisiveStep": "회장이 마주 본 상태에서 나머지 A 4명·B 4명의 $4!\\times 4!$ 중 부회장이 마주 보는 $4\\times 3!\\times 3!$을 빼는 단계이다.",
    "crossConceptKeys": [
      "CC_PERM_COMPLEMENT"
    ],
    "conditionKeys": [
      "COND_NOT_FACING"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "같은 물건을 나누어 넣는 조합",
    "tags": [
      "수학(하)",
      "조합",
      "분할"
    ],
    "content": "[서술형 4] 서로 다른 $5$개의 상자 $\\mathrm{A, B, C, D, E}$가 일렬로 놓여 있다. 여기에 같은 종류의 구슬 $12$개를 나누어 넣으려고 한다. 각 상자에 적어도 $1$개의 구슬을 넣고, 특히 상자 $\\mathrm{A}$에는 $3$개 이상의 구슬을 넣는 방법의 수를 구하시오. [5점]",
    "choices": [],
    "answer": "$126$",
    "solution": "상자 $\\mathrm{A}$에는 $3$개 이상, 나머지 $4$개의 상자 $\\mathrm{B, C, D, E}$에는 각각 $1$개 이상의 구슬을 넣어야 하므로,\n먼저 $\\mathrm{A}$에 $2$개의 구슬을 미리 넣어 두고 시작하면 남은 $12 - 2 = 10$개의 구슬을 서로 다른 $5$개의 상자 $\\mathrm{A, B, C, D, E}$에 각각 적어도 $1$개씩 넣는 문제와 같아진다.\n$10$개의 구슬을 일렬로 놓으면 구슬과 구슬 사이의 틈은 $9$개이다.\n이 $9$개의 틈 중에서 $4$곳을 경계로 고르면 $10$개의 구슬이 순서대로 $5$개의 비어 있지 않은 묶음으로 나뉘며, 각 묶음의 구슬 개수가 상자 $\\mathrm{A, B, C, D, E}$에 들어갈 구슬의 수가 된다.\n따라서 구하는 방법의 수는 ${}_9C_4 = \\dfrac{9\\times 8\\times 7\\times 6}{4\\times 3\\times 2\\times 1} = 126$이다.",
    "questionPlan": {
      "reason": "특정 상자에 3개 이상이라는 하한 조건이 추가된 같은 구슬 분배의 수를 미리 배분 후 틈새 조합으로 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "상자 A에 2개를 미리 넣어 남은 10개를 5상자에 1개 이상씩 넣는 ${}_9C_4=126$으로 변환한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 상자 1개 이상 조건에 상자 A만 3개 이상 조건을 추가해 사전 2개 배분으로 표준 틈새 조합으로 환원하게 하였다.",
    "primaryMethod": "상자 $\\mathrm{A}$에 구슬 $2$개를 미리 넣어 두어 남은 $10$개를 $5$개 상자에 각각 $1$개 이상 넣는 조합 ${}_9C_4$로 바꾼다.",
    "decisiveStep": "상자 $\\mathrm{A}$의 $3$개 이상 조건을 $2$개 사전 배분으로 처리해 $10$개 구슬 사이의 $9$개 틈 중 $4$곳을 고르는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MIN_PER_BOX"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-133",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION"
  }
];
