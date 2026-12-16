window.examTitle = "21_효천고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2021 효천고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "21_효천고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/21_효천고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    3,
    2,
    1,
    2,
    4,
    4,
    2,
    1,
    3,
    3,
    4,
    5,
    2,
    5,
    1,
    5,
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
    "points": 5.3,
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
    "category": "함수의 대응과 역함수",
    "tags": [
      "객관식",
      "함수",
      "합성함수",
      "역함수"
    ],
    "content": "아래 그림과 같은 함수 $f: X\\to X$에 대하여 $f(f(3))+f^{-1}(2)$의 값은? [5.3점]<br><svg viewBox=\"0 0 220 175\" width=\"215\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"arr1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1d4ed8\"/></marker></defs><text x=\"48\" y=\"18\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">X</text><text x=\"163\" y=\"18\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">X</text><text x=\"106\" y=\"18\" font-size=\"12\" font-style=\"italic\" fill=\"#1d4ed8\">f</text><ellipse cx=\"53\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><ellipse cx=\"167\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"49\" y=\"50\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"49\" y=\"74\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"49\" y=\"98\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"49\" y=\"122\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"49\" y=\"146\" font-size=\"12\" fill=\"#0f172a\">5</text><text x=\"163\" y=\"50\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"163\" y=\"74\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"163\" y=\"98\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"163\" y=\"122\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"163\" y=\"146\" font-size=\"12\" fill=\"#0f172a\">5</text><line x1=\"65\" y1=\"46\" x2=\"155\" y2=\"94\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr1)\"/><line x1=\"65\" y1=\"70\" x2=\"155\" y2=\"142\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr1)\"/><line x1=\"65\" y1=\"94\" x2=\"155\" y2=\"46\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr1)\"/><line x1=\"65\" y1=\"118\" x2=\"155\" y2=\"70\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr1)\"/><line x1=\"65\" y1=\"142\" x2=\"155\" y2=\"118\" stroke=\"#1d4ed8\" stroke-width=\"1.4\" marker-end=\"url(#arr1)\"/></svg>",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "주어진 대응 그림에서 $f(1)=3, f(2)=5, f(3)=1, f(4)=2, f(5)=4$이다.\n$f(3)=1$이므로 $f(f(3))=f(1)=3$이다.\n또 $f(4)=2$이므로 역함수에 의해 $f^{-1}(2)=4$이다.\n따라서 $f(f(3))+f^{-1}(2)=3+4=7$이므로 정답은 ③이다.",
    "questionPlan": {
      "reason": "화살표 대응 SVG 그림에서 합성함숫값 f(f(3))과 역함숫값 f^-1(2)의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "그림에서 f(3)=1, f(1)=3, f(4)=2를 읽어 3+4=7을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대응 그림을 SVG로 복원하고 단순 $f(2)$ 읽기에서 합성함수·역함수 함숫값의 합 $f(f(3))+f^{-1}(2)$로 발전시켰다.",
    "primaryMethod": "화살표 대응에서 $f(3)=1$과 $f(4)=2$를 읽는다.",
    "decisiveStep": "$f(f(3))=f(1)=3$과 $f^{-1}(2)=4$를 더해 $7$을 구한다.",
    "crossConceptKeys": [
      "CC_COMPOSITE_FUNCTION"
    ],
    "conditionKeys": [
      "COND_ARROW_DIAGRAM"
    ],
    "integrationPattern": "DIAGRAM_READ",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 5.2,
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
      "서로소"
    ],
    "content": "집합 $A=\\{1, 2, 3, 4, 5, 6, 7\\}$의 부분집합 $X$ 중에서 집합 $\\{2, 4, 6\\}$과 서로소이고, $1$을 반드시 원소로 갖는 집합 $X$의 개수는? [5.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$8$",
      "$16$",
      "$32$"
    ],
    "answer": "③",
    "solution": "집합 $X$가 $\\{2, 4, 6\\}$과 서로소이므로 $2, 4, 6\\notin X$이고, $1$을 반드시 원소로 가지므로 $1\\in X$이다.\n따라서 $A$의 $7$개 원소 중 $1$은 포함하고 $2, 4, 6$은 제외하면 남은 원소는 $3, 5, 7$의 $3$개이다.\n그러므로 구하는 부분집합 $X$의 개수는 $2^{7-3-1}=2^3=8$이다. 정답은 ③이다.",
    "questionPlan": {
      "reason": "서로소 조건과 특정 원소 포함 조건을 동시에 만족하는 부분집합의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제외 원소 {2,4,6}과 필수 원소 1을 뺀 나머지 3개 원소의 부분집합 수 2^3=8을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 서로소 조건에 필수 포함 원소($1\\in X$) 조건을 추가해 이중 제한 부분집합 개수 문제로 발전시켰다.",
    "primaryMethod": "제외할 원소 $\\{2, 4, 6\\}$과 반드시 포함할 원소 $1$을 뺀 나머지 원소 개수를 센다.",
    "decisiveStep": "$3$개 원소 $\\{3, 5, 7\\}$의 부분집합 개수 $2^3=8$을 구한다.",
    "crossConceptKeys": [
      "CC_SET_CONTAINMENT"
    ],
    "conditionKeys": [
      "COND_DISJOINT_AND_INCLUDE"
    ],
    "integrationPattern": "SUBSET_COUNT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 5.1,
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
    "category": "직선의 대칭이동과 평행이동",
    "tags": [
      "객관식",
      "도형의 이동",
      "대칭이동",
      "평행이동"
    ],
    "content": "직선 $y=-2x+3$을 $x$축에 대하여 대칭이동한 후, $x$축의 방향으로 $a$만큼 평행이동한 직선이 점 $(4, 3)$을 지날 때, 상수 $a$의 값은? [5.1점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "직선 $y=-2x+3$을 $x$축에 대하여 대칭이동한 직선의 방정식은 $y$ 대신 $-y$를 대입하여 $-y=-2x+3$, 즉 $y=2x-3$이다.\n이 직선을 $x$축의 방향으로 $a$만큼 평행이동한 직선의 방정식은 $y=2(x-a)-3$이다.\n이 직선이 점 $(4, 3)$을 지나므로 $3=2(4-a)-3 \\implies 6=2(4-a) \\implies 4-a=3 \\implies a=1$이다. 정답은 ②이다.",
    "questionPlan": {
      "reason": "직선에 x축 대칭이동과 평행이동을 연속 적용한 뒤 지난 점의 좌표로 이동량 a를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=2x-3을 x축으로 a만큼 평행이동한 식에 (4,3)을 대입해 a=1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 평행이동에 $x$축 대칭이동 단계를 추가해 부호 변환과 평행이동을 연속 적용하도록 발전시켰다.",
    "primaryMethod": "$x$축 대칭이동으로 $y=2x-3$을 먼저 구한 뒤 $x$ 대신 $x-a$를 대입한다.",
    "decisiveStep": "점 $(4, 3)$을 대입해 $a=1$을 구한다.",
    "crossConceptKeys": [
      "CC_SYMMETRY_X"
    ],
    "conditionKeys": [
      "COND_PASS_POINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 5.0,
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
    "category": "명제의 대우와 미정계수",
    "tags": [
      "객관식",
      "명제",
      "명제의 대우",
      "이차방정식"
    ],
    "content": "명제 '$|x-2|\\ne 3$이면 $x^2-ax+b\\ne 0$이다.'가 참일 때, 두 상수 $a, b$에 대하여 $a+b$의 값은? (단, 이차방정식 $x^2-ax+b=0$은 서로 다른 두 실근을 갖는다.) [5.0점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "주어진 명제가 참이므로 그 대우인 '$x^2-ax+b=0$이면 $|x-2|=3$이다.'도 참이다.\n$|x-2|=3$에서 $x-2=\\pm 3$, 즉 $x=-1$ 또는 $x=5$이다.\n이차방정식 $x^2-ax+b=0$은 서로 다른 두 실근을 가지므로 두 근이 $-1$과 $5$이어야 한다.\n근과 계수의 관계에 의하여 $a=-1+5=4$, $b=(-1)\\times 5=-5$이다.\n따라서 $a+b=4+(-5)=-1$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "대우 명제를 통해 이차방정식 x^2-ax+b=0의 두 실근이 |x-2|=3의 해임을 밝히고 a+b를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우 명제로부터 두 근이 -1, 5임을 확인하고 a=4, b=-5를 구해 a+b=-1을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 $x-a\\ne 0$ 대신 이차방정식 $x^2-ax+b\\ne 0$으로, 전건을 절댓값 방정식으로 바꾸어 대우와 근과 계수의 관계를 결합했다.",
    "primaryMethod": "주어진 명제의 대우 '$x^2-ax+b=0$이면 $|x-2|=3$이다.'가 참임을 이용한다.",
    "decisiveStep": "서로 다른 두 실근이 $-1, 5$이므로 $a=4, b=-5$를 구해 $a+b=-1$을 얻는다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_ROOTS"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "CONTRAPOSITIVE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "원의 대칭이동과 넓이 이등분",
    "tags": [
      "객관식",
      "도형의 이동",
      "원의 방정식",
      "대칭이동"
    ],
    "content": "원 $(x-3)^2+(y+k)^2=4$를 직선 $y=-x$에 대하여 대칭이동한 원 $C$의 넓이를 직선 $2x-y=5$가 이등분할 때, 상수 $k$의 값은? [4.9점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "원 $(x-3)^2+(y+k)^2=4$의 중심의 좌표는 $(3, -k)$이다.\n이 원을 직선 $y=-x$에 대하여 대칭이동한 원 $C$의 중심은 $(k, -3)$이다.\n직선 $2x-y=5$가 원 $C$의 넓이를 이등분하려면 원 $C$의 중심 $(k, -3)$을 지나야 하므로\n$2k-(-3)=5 \\implies 2k+3=5 \\implies 2k=2 \\implies k=1$이다. 정답은 ②이다.",
    "questionPlan": {
      "reason": "원을 직선 y=-x에 대하여 대칭이동한 후 넓이 이등분 직선 조건으로 k를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 (3,-k)를 y=-x 대칭이동한 (k,-3)이 직선 2x-y=5 위에 있음을 이용해 k=1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 직선 $y=x$에서 직선 $y=-x$로 전환하여 부호와 좌표가 동시에 바뀌는 대칭 변환을 적용했다.",
    "primaryMethod": "중심 $(3, -k)$를 직선 $y=-x$에 대하여 대칭이동한 점 $(k, -3)$을 구한다.",
    "decisiveStep": "$(k, -3)$을 직선 $2x-y=5$에 대입해 $k=1$을 얻는다.",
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.8,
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
    "category": "대칭차집합과 미정계수",
    "tags": [
      "객관식",
      "집합",
      "대칭차집합",
      "원소"
    ],
    "content": "두 집합 $A=\\{1, a, a^2-11\\}$, $B=\\{1, 5, a+2\\}$에 대하여 $(A\\cup B)-(A\\cap B)=\\{4, 6\\}$일 때, 자연수 $a$의 값은? [4.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$(A\\cup B)-(A\\cap B)=(A-B)\\cup (B-A)=\\{4, 6\\}$이고 $1\\in A\\cap B$이다.\n집합 $B$의 원소 $5$가 $\\{4, 6\\}$에 포함되지 않으므로 $5\\in A$이어야 한다.\n(i) $a=5$일 때: $A=\\{1, 5, 14\\}$, $B=\\{1, 5, 7\\}$이므로 대칭차집합이 $\\{7, 14\\}$가 되어 조건에 맞지 않는다.\n(ii) $a^2-11=5$일 때: $a$는 자연수이므로 $a=4$이다.\n이때 $A=\\{1, 4, 5\\}$, $B=\\{1, 5, 6\\}$이므로 $(A\\cup B)-(A\\cap B)=\\{4, 6\\}$을 만족시킨다.\n따라서 $a=4$이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "(A∪B)-(A∩B)={4,6} 조건으로부터 교집합에 속해야 하는 원소 5를 추론해 자연수 a를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "5∉{4,6}이므로 5∈A임을 이용해 a=4를 확정하고 A={1,4,5}, B={1,5,6}을 검증하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭차집합 표기를 $(A\\cup B)-(A\\cap B)$로 전환하고 교집합 포함 원소($5\\in A$)를 먼저 추론해 경우를 줄이도록 구성했다.",
    "primaryMethod": "$5\\in B$이고 $5\\notin (A\\cup B)-(A\\cap B)$이므로 $5\\in A$임을 파악한다.",
    "decisiveStep": "$a=5$와 $a^2-11=5$($a=4$) 중 대칭차집합이 $\\{4, 6\\}$이 되는 $a=4$를 선택한다.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_DIFF"
    ],
    "conditionKeys": [
      "COND_NATURAL_A"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.7,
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
    "category": "합성함수의 역함수 성질",
    "tags": [
      "객관식",
      "함수",
      "합성함수",
      "역함수"
    ],
    "content": "두 함수 $f, g$가 $f(x)=2x+4$, $g(x)=\\dfrac{1}{2}x-3$일 때, 다음은 $(g\\circ f)^{-1}$과 $f^{-1}\\circ g^{-1}$을 구하여 비교하는 과정이다. [4.7점]<br>(i) $(g\\circ f)(x)=g(f(x))=g(2x+4)=$ (가), $(g\\circ f)^{-1}(x)=$ (나)<br>(ii) $f^{-1}(x)=\\dfrac{1}{2}x-2$, $g^{-1}(x)=$ (다)이므로 $(f^{-1}\\circ g^{-1})(x)=f^{-1}($ (다) $)=$ (나)<br>위의 (가), (나), (다)에 알맞은 식을 각각 $p(x), q(x), r(x)$라 할 때, $p(2)+q(2)+r(-1)$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "(i) 합성함수 $(g\\circ f)(x)=g(2x+4)=\\dfrac{1}{2}(2x+4)-3=x+2-3=x-1$이므로 $p(x)=x-1$이다.\n$y=x-1$에서 $x=y+1$이므로 역함수는 $(g\\circ f)^{-1}(x)=x+1$, 즉 $q(x)=x+1$이다.\n(ii) $y=\\dfrac{1}{2}x-3$에서 $\\dfrac{1}{2}x=y+3 \\implies x=2y+6$이므로 $g^{-1}(x)=2x+6$, 즉 $r(x)=2x+6$이다.\n실제로 $(f^{-1}\\circ g^{-1})(x)=f^{-1}(2x+6)=\\dfrac{1}{2}(2x+6)-2=x+1=q(x)$로 일치한다.\n따라서 $p(2)+q(2)+r(-1)=(2-1)+(2+1)+\\{2(-1)+6\\}=1+3+4=8$이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "두 일차함수에 대해 (g∘f)^-1=f^-1∘g^-1을 유도하는 과정의 빈칸 식 p, q, r을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "p(x)=x-1, q(x)=x+1, r(x)=2x+6을 각각 구해 p(2)+q(2)+r(-1)=8을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수 계수와 상수를 새로 구성하고 음수 대입 $r(-1)$을 포함해 부호 계산을 점검하도록 했다.",
    "primaryMethod": "$(g\\circ f)(x)$와 그 역함수, 그리고 $g^{-1}(x)$를 차례로 구해 $p(x), q(x), r(x)$를 정한다.",
    "decisiveStep": "$p(2)=1, q(2)=3, r(-1)=4$를 모두 더해 $8$을 얻는다.",
    "crossConceptKeys": [
      "CC_LINEAR_INVERSE"
    ],
    "conditionKeys": [
      "COND_3_EXPRESSION_BLANKS"
    ],
    "integrationPattern": "STEP_FILL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.6,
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
    "category": "도형의 방정식의 평행·대칭이동",
    "tags": [
      "객관식",
      "도형의 이동",
      "도형의 방정식",
      "대칭이동"
    ],
    "content": "아래 그림은 좌표평면 위의 두 삼각형을 각각 도형의 방정식 $f(x, y)=0$과 $g(x, y)=0$으로 나타낸 것이다. 다음 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? [4.6점]<br><svg viewBox=\"0 0 230 185\" width=\"225\" height=\"180\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"125\" x2=\"210\" y2=\"125\" stroke=\"#334155\" stroke-width=\"1.4\"/><line x1=\"115\" y1=\"175\" x2=\"115\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"213\" y=\"129\" font-size=\"11\" fill=\"#0f172a\">x</text><text x=\"111\" y=\"13\" font-size=\"11\" fill=\"#0f172a\">y</text><text x=\"103\" y=\"137\" font-size=\"10\" fill=\"#475569\">O</text><polygon points=\"135,105 175,105 175,45\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><text x=\"148\" y=\"38\" font-size=\"10\" font-weight=\"600\" fill=\"#1d4ed8\">f(x,y)=0</text><polygon points=\"95,145 55,145 55,85\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"1.8\"/><text x=\"24\" y=\"78\" font-size=\"10\" font-weight=\"600\" fill=\"#0f766e\">g(x,y)=0</text><line x1=\"175\" y1=\"125\" x2=\"175\" y2=\"105\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"115\" y1=\"45\" x2=\"175\" y2=\"45\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"55\" y1=\"125\" x2=\"55\" y2=\"145\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><line x1=\"115\" y1=\"85\" x2=\"55\" y2=\"85\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\" stroke-width=\"1\"/><text x=\"132\" y=\"137\" font-size=\"9\" fill=\"#475569\">1</text><text x=\"172\" y=\"137\" font-size=\"9\" fill=\"#475569\">3</text><text x=\"89\" y=\"137\" font-size=\"9\" fill=\"#475569\">-1</text><text x=\"49\" y=\"137\" font-size=\"9\" fill=\"#475569\">-3</text><text x=\"104\" y=\"49\" font-size=\"9\" fill=\"#475569\">4</text><text x=\"104\" y=\"89\" font-size=\"9\" fill=\"#475569\">2</text><text x=\"100\" y=\"149\" font-size=\"9\" fill=\"#475569\">-1</text></svg><br>〈보기〉<br>ㄱ. $f(-x, y)=0$은 $f(x, y)=0$을 $y$축에 대하여 대칭이동한 도형을 나타낸다.<br>ㄴ. $g(x, y)=0$과 $f(-x, y+2)=0$은 같은 도형을 나타낸다.<br>ㄷ. $f(x, y)=0$과 $g(-x, y+2)=0$은 같은 도형을 나타낸다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. 방정식 $f(x, y)=0$에서 $x$ 대신 $-x$를 대입한 $f(-x, y)=0$은 $y$축에 대하여 대칭이동한 도형을 나타낸다. (참)\nㄴ. 도형 $f(x, y)=0$의 세 꼭짓점 $(1, 1), (3, 1), (3, 4)$를 $y$축에 대하여 대칭이동하면 $(-1, 1), (-3, 1), (-3, 4)$이고, 이를 $y$축의 방향으로 $-2$만큼 평행이동하면 $(-1, -1), (-3, -1), (-3, 2)$가 되어 도형 $g(x, y)=0$과 일치한다.\n따라서 ㄴ은 참이다.\nㄷ. $f(x,y)=0$ 위의 점 $(1,1)$에 대응하는 점 $(-1,3)$은 $g(x,y)=0$ 위에 없으므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ②이다.",
    "questionPlan": {
      "reason": "SVG 좌표평면의 두 삼각형 f(x,y)=0과 g(x,y)=0 사이의 y축 대칭 및 평행이동 관계를 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y축 대칭 후 y축 방향 -2 평행이동으로 g(x,y)=f(-x,y+2)임을 보이고 ㄷ의 부호 오류를 짚는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 도형을 SVG로 복원하고 $x$축 대칭에서 $y$축 대칭으로 전환했으며, ㄷ을 거짓 선지로 만들어 부호 함정을 심었다.",
    "primaryMethod": "세 꼭짓점의 이동 경로로 $y$축 대칭과 $y$축 방향 $-2$ 평행이동을 확인한다.",
    "decisiveStep": "두 도형의 대응점은 $(x,y)$와 $(-x,y-2)$이다.",
    "crossConceptKeys": [
      "CC_SYMMETRY_Y"
    ],
    "conditionKeys": [
      "COND_TRIANGLE_TRANSFORM"
    ],
    "integrationPattern": "BOGI_CHECK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "이차함수의 일대일대응",
    "tags": [
      "객관식",
      "함수",
      "일대일대응",
      "이차함수"
    ],
    "content": "집합 $X=\\{x\\mid 1\\le x\\le 2\\}$에 대하여 $X$에서 $X$로의 함수 $f(x)=x^2-2ax+b$가 일대일대응일 때, $a+b$의 값은? (단, $a>1$) [4.5점]",
    "choices": [
      "$7$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "이차함수 $f(x)=(x-a)^2+b-a^2$은 아래로 볼록하고 대칭축이 $x=a$이다.\n정의역 $X=\\{x\\mid 1\\le x\\le 2\\}$에서 $f$가 일대일대응이 되려면 $f$가 구간 $[1, 2]$에서 증가하거나 감소해야 한다.\n(i) $a\\le 1$일 때: $a>1$에 모순이다.\n(ii) $a\\ge 2$일 때: 구간 $[1, 2]$에서 감소하므로 치역이 $X$와 같으려면 $f(1)=2$, $f(2)=1$이어야 한다.\n$f(1)=1-2a+b=2$, $f(2)=4-4a+b=1$을 연립하여 빼면 $-3+2a=1 \\implies 2a=4 \\implies a=2$이다.\n$a=2$를 $1-2a+b=2$에 대입하면 $1-4+b=2 \\implies b=5$이다.\n따라서 $a+b=2+5=7$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "아래로 볼록한 이차함수가 구간 [1,2]에서 일대일대응이 되도록 하는 계수 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a>1 조건과 단조성 조건에서 a≥2, 감소함수임을 파악해 f(1)=2, f(2)=1을 연립해 a=2, b=5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 함수에서 아래로 볼록 함수로, 정의역 구간을 $[1, 2]$로 바꾸어 $a>1$ 조건으로 감소 구간을 선택하게 했다.",
    "primaryMethod": "대칭축 $x=a>1$과 단조성 조건으로부터 $a\\ge 2$이고 $[1, 2]$에서 감소함을 파악한다.",
    "decisiveStep": "$f(1)=2, f(2)=1$을 연립해 $a=2, b=5$를 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_MONOTONIC"
    ],
    "conditionKeys": [
      "COND_A_GT_1"
    ],
    "integrationPattern": "MONOTONE_MATCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "약수의 개수 함수",
    "tags": [
      "객관식",
      "함수",
      "약수의 개수",
      "자연수"
    ],
    "content": "자연수 $x$에 대하여 $f(x)$를 $x$의 양의 약수의 개수라 할 때, $1$ 이상 $20$ 이하의 자연수 $x$ 중에서 $f(x)=4$를 만족시키는 모든 $x$의 값의 합은? [4.4점]",
    "choices": [
      "$39$",
      "$45$",
      "$53$",
      "$57$",
      "$61$"
    ],
    "answer": "③",
    "solution": "자연수 $x$의 양의 약수의 개수가 $4$이려면 소인수분해했을 때 $x=p^3$ ($p$는 소수) 꼴이거나 $x=p\\cdot q$ ($p, q$는 서로 다른 소수) 꼴이어야 한다.\n$1\\le x\\le 20$인 자연수 중\n• $x=p^3$ 꼴: $2^3=8$\n• $x=p\\cdot q$ 꼴: $2\\times 3=6$, $2\\times 5=10$, $2\\times 7=14$, $3\\times 5=15$\n따라서 조건을 만족시키는 $x$는 $6, 8, 10, 14, 15$이므로 그 합은 $6+8+10+14+15=53$이다. 정답은 ③이다.",
    "questionPlan": {
      "reason": "약수의 개수 함수 f(x)=4를 만족시키는 20 이하 자연수 x를 소인수분해 구조로 찾아 합산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "p^3 꼴(8)과 pq 꼴(6,10,14,15)을 모두 찾아 합 53을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 함숫값 합산에서 역상 $f(x)=4$를 만족하는 자연수(소인수분해 $p^3, pq$ 꼴)를 분류해 합을 구하는 문제로 발전시켰다.",
    "primaryMethod": "양의 약수가 $4$개인 자연수의 소인수분해 형태가 $p^3$ 또는 $pq$임을 파악한다.",
    "decisiveStep": "$20$ 이하의 $8, 6, 10, 14, 15$를 빠짐없이 찾아 합 $53$을 구한다.",
    "crossConceptKeys": [
      "CC_PRIME_FACTOR"
    ],
    "conditionKeys": [
      "COND_LEQ_20"
    ],
    "integrationPattern": "CASE_ENUMERATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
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
    "category": "집합의 연산법칙 판별",
    "tags": [
      "객관식",
      "집합",
      "집합의 연산법칙",
      "차집합"
    ],
    "content": "전체집합 $U$의 세 부분집합 $A, B, C$에 대하여 다음 등식 중 옳지 <b>않은</b> 것은? [4.3점]",
    "choices": [
      "$(A-B)-C=A-(B\\cup C)$",
      "$(A\\cap B)-C=(A-C)\\cap (B-C)$",
      "$(A\\cup B)-C=A\\cup (B-C)$",
      "$A-(B\\cup C)=(A-B)\\cap (A-C)$",
      "$(A\\cup B^c)^c\\cap A=\\varnothing$"
    ],
    "answer": "③",
    "solution": "① $(A-B)-C=(A\\cap B^c)\\cap C^c=A\\cap (B\\cup C)^c=A-(B\\cup C)$이므로 참이다.\n② $(A\\cap B)-C=A\\cap B\\cap C^c=(A\\cap C^c)\\cap (B\\cap C^c)=(A-C)\\cap (B-C)$이므로 참이다.\n③ $(A\\cup B)-C=(A-C)\\cup (B-C)$이다. 예를 들어 $A=\\{1\\}, B=\\varnothing, C=\\{1\\}$이면 좌변은 $\\varnothing$이지만 우변은 $\\{1\\}$이므로 거짓이다.\n④ $A-(B\\cup C)=A\\cap (B^c\\cap C^c)=(A\\cap B^c)\\cap (A\\cap C^c)=(A-B)\\cap (A-C)$이므로 참이다.\n⑤ $(A\\cup B^c)^c\\cap A=(A^c\\cap B)\\cap A=(A^c\\cap A)\\cap B=\\varnothing$이므로 참이다.\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "reason": "세 집합의 차집합·여집합 등식 5개 중 거짓인 분배 오류 등식을 찾아내는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "③에서 (A∪B)-C=(A-C)∪(B-C)임을 밝히고 반례 A={1}, B=∅, C={1}을 제시하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존의 결합법칙 오류 대신 합집합과 차집합의 잘못된 결합 $(A\\cup B)-C=A\\cup(B-C)$를 오답 선지로 설계했다.",
    "primaryMethod": "차집합을 교집합과 여집합으로 바꾸어 드모르간의 법칙과 분배법칙으로 각 선지를 검증한다.",
    "decisiveStep": "③에서 $A$에도 $-C$가 적용되어야 함을 확인하고 반례로 거짓임을 밝힌다.",
    "crossConceptKeys": [
      "CC_DEMORGAN_LAW"
    ],
    "conditionKeys": [
      "COND_3SET_IDENTITY"
    ],
    "integrationPattern": "CHOICE_VERIFY",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "진리집합과 부등식의 조건",
    "tags": [
      "객관식",
      "명제",
      "진리집합",
      "부등식"
    ],
    "content": "실수 $x$에 대한 세 조건 $p: x\\le -2\\text{ 또는 }1\\le x\\le 4$, $q: x>a$, $r: x\\le b$에 대하여 두 명제 $\\sim p\\to q$와 $\\sim r\\to \\sim p$가 모두 참일 때, $a$의 최댓값 $M$과 $b$의 최솟값 $m$의 곱 $Mm$의 값은? [4.2점]",
    "choices": [
      "$-16$",
      "$-12$",
      "$-10$",
      "$-8$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하면\n$P=\\{x\\mid x\\le -2\\text{ 또는 }1\\le x\\le 4\\}$이므로 $P^c=\\{x\\mid -2<x<1\\text{ 또는 }x>4\\}$이다.\n$\\sim p\\to q$가 참이므로 $P^c\\subset Q$이다. $Q=\\{x\\mid x>a\\}$가 $P^c$를 포함하려면 $a\\le -2$이어야 하므로 $a$의 최댓값은 $M=-2$이다.\n또 $\\sim r\\to \\sim p$가 참이므로 그 대우 $p\\to r$도 참이며 $P\\subset R$이다.\n$R=\\{x\\mid x\\le b\\}$가 $P$를 포함하려면 $b\\ge 4$이어야 하므로 $b$의 최솟값은 $m=4$이다.\n따라서 $Mm=(-2)\\times 4=-8$이므로 정답은 ④이다.",
    "questionPlan": {
      "reason": "구간이 반전된 조건 p, q, r에 대해 ∼p→q와 ∼r→∼p가 참일 때 최댓값 M과 최솟값 m의 곱을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P^c⊂Q에서 a≤-2(최댓값 -2), P⊂R에서 b≥4(최솟값 4)를 구해 Mm=-8을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향을 $x>a$와 $x\\le b$로 반전시켜 $a$는 최댓값, $b$는 최솟값을 구하도록 경계 방향을 전환했다.",
    "primaryMethod": "$P^c=(-2, 1)\\cup (4, \\infty)$와 $P$를 각각 수직선에 나타내어 $P^c\\subset Q$와 $P\\subset R$을 세운다.",
    "decisiveStep": "$a\\le -2$에서 $M=-2$, $b\\ge 4$에서 $m=4$를 구해 $Mm=-8$을 얻는다.",
    "crossConceptKeys": [
      "CC_NUMBER_LINE"
    ],
    "conditionKeys": [
      "COND_BOTH_IMP_TRUE"
    ],
    "integrationPattern": "INTERVAL_CONTAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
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
    "category": "직선의 방정식과 넓이의 최솟값",
    "tags": [
      "객관식",
      "직선의 방정식",
      "산술평균과 기하평균",
      "삼각형의 넓이"
    ],
    "content": "그림과 같이 좌표평면 위의 점 $A(4, 3)$을 지나고 기울기가 $m\\ (m<0)$인 직선이 $x$축, $y$축과 만나는 점을 각각 $P, Q$라 하고, 점 $A$에서 $x$축, $y$축에 내린 수선의 발을 각각 $R, S$라 하자. 두 삼각형 $APR$과 $ASQ$의 넓이를 각각 $S_1, S_2$라 할 때, $S_1+S_2$의 최솟값은? [4.1점]<br><svg viewBox=\"0 0 200 180\" width=\"195\" height=\"175\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"15\" y1=\"155\" x2=\"185\" y2=\"155\" stroke=\"#334155\" stroke-width=\"1.4\"/><line x1=\"30\" y1=\"170\" x2=\"30\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"187\" y=\"159\" font-size=\"11\" fill=\"#0f172a\">x</text><text x=\"26\" y=\"13\" font-size=\"11\" fill=\"#0f172a\">y</text><text x=\"18\" y=\"167\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"20\" y1=\"47\" x2=\"172\" y2=\"168\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><line x1=\"94\" y1=\"107\" x2=\"94\" y2=\"155\" stroke=\"#475569\" stroke-dasharray=\"3,3\" stroke-width=\"1.2\"/><line x1=\"30\" y1=\"107\" x2=\"94\" y2=\"107\" stroke=\"#475569\" stroke-dasharray=\"3,3\" stroke-width=\"1.2\"/><polyline points=\"86,155 86,147 94,147\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1\"/><polyline points=\"30,115 38,115 38,107\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1\"/><circle cx=\"94\" cy=\"107\" r=\"2.8\" fill=\"#1d4ed8\"/><text x=\"98\" y=\"102\" font-size=\"10\" font-weight=\"600\" fill=\"#1d4ed8\">A(4,3)</text><text x=\"155\" y=\"168\" font-size=\"10\" fill=\"#0f172a\">P</text><text x=\"18\" y=\"61\" font-size=\"10\" fill=\"#0f172a\">Q</text><text x=\"90\" y=\"168\" font-size=\"10\" fill=\"#0f172a\">R</text><text x=\"18\" y=\"111\" font-size=\"10\" fill=\"#0f172a\">S</text></svg>",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "점 $A(4, 3)$을 지나고 기울기가 $m\\ (m<0)$인 직선의 방정식은 $y=m(x-4)+3$이다.\n$k=-m>0$이라 놓으면 직선의 방정식은 $y=-k(x-4)+3$이다.\n점 $P$의 $x$좌표는 $0=-k(x-4)+3$에서 $x=4+\\dfrac{3}{k}$이므로 $\\overline{PR}=4+\\dfrac{3}{k}-4=\\dfrac{3}{k}$이고, $\\overline{AR}=3$이다.\n점 $Q$의 $y$좌표는 $y=4k+3$이므로 $\\overline{SQ}=4k+3-3=4k$이고, $\\overline{AS}=4$이다.\n따라서 $S_1=\\dfrac{1}{2}\\cdot\\dfrac{3}{k}\\cdot 3=\\dfrac{9}{2k}$, $S_2=\\dfrac{1}{2}\\cdot 4\\cdot 4k=8k$이다.\n산술평균과 기하평균의 관계에 의하여\n$S_1+S_2=\\dfrac{9}{2k}+8k\\ge 2\\sqrt{\\dfrac{9}{2k}\\cdot 8k}=2\\sqrt{36}=12$이다.\n(단, 등호는 $\\dfrac{9}{2k}=8k$, 즉 $k=\\dfrac{3}{4}$일 때 성립한다.)\n따라서 $S_1+S_2$의 최솟값은 $12$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "제1사분면 점 A(4,3)과 음수 기울기 직선 SVG로부터 두 직각삼각형 넓이 합 S1+S2의 최솟값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "k=-m>0 치환으로 S1=9/(2k), S2=8k를 세우고 산술·기하 평균으로 최솟값 12를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면·양수 기울기 설정을 제1사분면·음수 기울기($m<0$)로 전환하고 기하 도형을 SVG로 복원했다.",
    "primaryMethod": "기울기를 $-k\\ (k>0)$로 두고 $x$절편 $P$와 $y$절편 $Q$의 좌표를 $k$로 나타낸다.",
    "decisiveStep": "$S_1+S_2=\\dfrac{9}{2k}+8k$에 산술·기하 평균을 적용해 최솟값 $12$를 구한다.",
    "crossConceptKeys": [
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_NEG_SLOPE"
    ],
    "integrationPattern": "GEOMETRY_TO_AMGM",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-065",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "전칭명제의 부정과 진리집합",
    "tags": [
      "객관식",
      "명제",
      "모든과 어떤",
      "진리집합"
    ],
    "content": "실수 $x$에 대한 두 조건 $p: x^2-2kx+k^2-9\\ge 0$, $q: \\left|x-\\dfrac{k}{2}\\right|\\ge 2$에 대하여 명제 '모든 실수 $x$에 대하여 $p$ 또는 $q$이다.'가 거짓이 되도록 하는 모든 자연수 $k$의 값의 합은? [4.0점]",
    "choices": [
      "$36$",
      "$45$",
      "$55$",
      "$28$",
      "$10$"
    ],
    "answer": "②",
    "solution": "주어진 명제가 거짓이므로 그 부정인 '어떤 실수 $x$에 대하여 $\\sim p$이고 $\\sim q$이다.'가 참이어야 한다.\n두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면 $P^c\\cap Q^c\\ne\\varnothing$이어야 한다.\n• $\\sim p: x^2-2kx+k^2-9<0 \\iff (x-k)^2<9 \\iff k-3<x<k+3$\n• $\\sim q: \\left|x-\\dfrac{k}{2}\\right|<2 \\iff \\dfrac{k}{2}-2<x<\\dfrac{k}{2}+2$\n두 열린구간 $(k-3, k+3)$과 $\\left(\\dfrac{k}{2}-2, \\dfrac{k}{2}+2\\right)$의 공통부분이 존재하려면\n$k-3<\\dfrac{k}{2}+2$이고 $\\dfrac{k}{2}-2<k+3$이어야 한다.\n$\\dfrac{k}{2}<5$이고 $-\\dfrac{k}{2}<5$이므로 $-10<k<10$이다.\n따라서 조건을 만족시키는 자연수 $k$는 $1, 2, \\ldots, 9$이므로 그 합은 $\\dfrac{9\\times 10}{2}=45$이다. 정답은 ②이다.",
    "questionPlan": {
      "reason": "전칭명제 '모든 x에 대해 p 또는 q'가 거짓이 되도록 하는 자연수 k의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부정 P^c∩Q^c≠∅에서 -10<k<10을 얻고 1~9까지의 자연수 합 45를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 반지름을 $3, 2$로 조정하고 구하는 목표를 '자연수 $k$의 개수'에서 '자연수 $k$의 값의 합'으로 전환했다.",
    "primaryMethod": "명제의 부정 '어떤 실수 $x$에 대하여 $\\sim p$이고 $\\sim q$이다.'에서 $P^c\\cap Q^c\\ne\\varnothing$을 세운다.",
    "decisiveStep": "$-10<k<10$인 자연수 $1, 2, \\ldots, 9$의 합 $45$를 구한다.",
    "crossConceptKeys": [
      "CC_INTERVAL_OVERLAP"
    ],
    "conditionKeys": [
      "COND_FORALL_FALSE"
    ],
    "integrationPattern": "NEGATION_BOUND",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "역함수가 존재하는 함수의 추론",
    "tags": [
      "객관식",
      "함수",
      "역함수",
      "일대일대응"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 두 함수 $f: X\\to X$, $g: X\\to X$는 각각 역함수가 존재하고 다음 조건을 만족시킨다. [3.9점]<br>(가) $f^{-1}(3)+g(3)=5$<br>(나) $f^{-1}(g(3))+g(f^{-1}(3))=6$<br>$f(1)+g(4)$의 최댓값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "두 함수 $f, g$의 역함수가 존재하므로 $f, g$는 모두 $X=\\{1, 2, 3, 4\\}$에서의 일대일대응이다.\n조건 (가)에서 $f^{-1}(3)+g(3)=5$이므로 $(f^{-1}(3), g(3))$은 $(1, 4), (2, 3), (3, 2), (4, 1)$ 중 하나이다.\n• $(1, 4)$일 때: (나)에서 $f^{-1}(4)+g(1)=6$이고 $g(3)=4$이므로 $(f^{-1}(4), g(1))$은 $(4, 2)$ 또는 $(3, 3)$이다. 이때 $f(1)=3$이므로 $f(1)+g(4)\\le 3+3=6$이다.\n• $(2, 3)$일 때: (나)에서 $f^{-1}(3)+g(2)=2+g(2)=6 \\implies g(2)=4$이다. $g(3)=3, g(2)=4$이므로 $g(4)\\le 2$이고 $f(1)\\le 4$여서 $f(1)+g(4)\\le 6$이다.\n• $(3, 2)$일 때: (나)에서 $f^{-1}(2)+g(3)=f^{-1}(2)+2=6 \\implies f^{-1}(2)=4$, 즉 $f(4)=2$이다. $f(3)=3, f(4)=2$이므로 $f(1)=4$가 가능하고, $g(3)=2$이므로 $g(4)=4$가 가능하다. 이때 $f(1)+g(4)=4+4=8$이다.\n• $(4, 1)$일 때: (나)에서 $f^{-1}(1)+g(4)=6$이고 $f^{-1}(1)=2, g(4)=4, f(1)=4$인 경우가 가능하여 $f(1)+g(4)=8$이다.\n따라서 $f(1)+g(4)$의 최댓값은 $8$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "두 일대일대응 f, g가 조건 (가), (나)를 만족할 때 f(1)+g(4)의 최댓값을 경우 분류로 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(f^-1(3), g(3))의 4가지 경우를 모두 조사해 최댓값 8을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구하는 목표를 최솟값에서 최댓값으로 반전하고 기준 입력을 $3$으로 바꾸어 $4$가지 경우를 체계적으로 비교하도록 했다.",
    "primaryMethod": "조건 (가)의 가능한 순서쌍 $(f^{-1}(3), g(3))$의 $4$가지 경우에 대해 조건 (나)를 대입한다.",
    "decisiveStep": "일대일대응 제약을 만족하면서 $f(1)=4, g(4)=4$가 동시에 가능한 최대 합 $8$을 찾는다.",
    "crossConceptKeys": [
      "CC_ONE_TO_ONE_CORR"
    ],
    "conditionKeys": [
      "COND_2_FUNC_CONDITIONS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.8,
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
    "category": "집합 순서쌍의 개수",
    "tags": [
      "객관식",
      "집합",
      "순서쌍의 개수",
      "부분집합"
    ],
    "content": "전체집합 $U$의 원소의 개수가 $7$일 때, $U$의 세 부분집합 $A, B, X=\\{1, 2, 3, 4\\}$가 다음 조건을 만족시키는 두 집합 $A, B$의 순서쌍 $(A, B)$의 개수는? [3.8점]<br>(가) $X\\cup A=X-B$<br>(나) $n(B^c-A^c)=1$",
    "choices": [
      "$32$",
      "$16$",
      "$24$",
      "$48$",
      "$64$"
    ],
    "answer": "①",
    "solution": "조건 (가)에서 $X\\cup A=X-B\\subset X$이므로 $A\\subset X$이고, $X\\subset X-B$이므로 $X\\cap B=\\varnothing$이다.\n따라서 $A\\subset X$와 $B\\subset U-X$이므로 자동적으로 $A\\cap B=\\varnothing$이다.\n조건 (나)에서 $B^c-A^c=B^c\\cap (A^c)^c=A\\cap B^c=A-B=A$이므로 $n(A)=1$이다.\n$A$는 $X=\\{1, 2, 3, 4\\}$의 원소가 $1$개인 부분집합이므로 $A$의 개수는 $4$이다.\n또 $n(U)=7$이고 $n(X)=4$이므로 $n(U-X)=3$이며, $B$는 $U-X$의 부분집합이므로 $B$의 개수는 $2^3=8$이다.\n따라서 순서쌍 $(A, B)$의 개수는 $4\\times 8=32$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "n(U)=7과 X={1,2,3,4}가 주어졌을 때 조건 (가), (나)를 만족하는 순서쌍 (A,B) 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "A⊂X, B⊂U-X, n(A)=1을 도출해 4×2^3=32를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 값과 미지수의 역할을 전환하여 순서쌍 개수로 $n(U)$를 구하던 문제에서 $n(U)=7$을 주고 순서쌍 $(A, B)$의 개수를 구하게 했다.",
    "primaryMethod": "$X\\cup A=X-B$에서 $A\\subset X$와 $X\\cap B=\\varnothing$을, $B^c-A^c=A$에서 $n(A)=1$을 도출한다.",
    "decisiveStep": "$A$의 가짓수 $4$와 $B\\subset U-X$의 가짓수 $2^3=8$을 곱해 $32$를 구한다.",
    "crossConceptKeys": [
      "CC_DEMORGAN_LAW"
    ],
    "conditionKeys": [
      "COND_NU_7"
    ],
    "integrationPattern": "COUNTING",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "대칭차집합과 원소의 합의 최대·최소",
    "tags": [
      "객관식",
      "집합",
      "대칭차집합",
      "원소의 합"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$의 두 부분집합 $A, B$가 다음 조건을 만족시킨다. [3.7점]<br>(가) $(A-B)\\cup (B-A)=X$이고 $n(A)=n(B)$이다.<br>(나) 두 집합 $A, B$의 원소 중 가장 큰 원소를 각각 $a, b$라 하면 $a=b-2$이다.<br>(다) 집합 $A$의 모든 원소의 합은 집합 $B$의 모든 원소의 합보다 크다.<br>집합 $A$의 모든 원소의 합을 $S(A)$라 할 때, $S(A)$의 최댓값은?",
    "choices": [
      "$26$",
      "$27$",
      "$28$",
      "$29$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $(A-B)\\cup (B-A)=X$이므로 $A\\cap B=\\varnothing$이고 $A\\cup B=X$이며 $n(A)=n(B)=5$이다.\n조건 (나)에서 $a=b-2<b$이므로 $X$의 가장 큰 원소 $10$은 반드시 $B$에 속해야 한다. 즉 $b=10$이고 $a=8$이다.\n또 $a=8$이 $A$의 가장 큰 원소이므로 $9$는 $A$에 속할 수 없어 $9\\in B$이다.\n따라서 $8\\in A$이고 $9, 10\\in B$이며, 남은 원소 $\\{1, 2, 3, 4, 5, 6, 7\\}$ 중 $4$개를 $A$에, $3$개를 $B$에 배정해야 한다.\n$S(A)$가 최대가 되려면 남은 원소 중 가장 큰 $4, 5, 6, 7$을 $A$에 넣어야 한다.\n이때 $A=\\{4, 5, 6, 7, 8\\}$, $B=\\{1, 2, 3, 9, 10\\}$이고 $S(A)=30>S(B)=25$이므로 조건 (다)도 만족시킨다.\n따라서 $S(A)$의 최댓값은 $30$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "X={1..10} 분할 조건과 max A = max B - 2 조건에서 S(A)의 최댓값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "b=10, a=8 및 9∈B를 확정한 뒤 남은 {1..7} 중 큰 4개 {4,5,6,7}을 A에 배정해 30을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합을 $\\{1, \\ldots, 10\\}$으로 확장하고 최대 원소 차이를 $a=b-2$로 바꿔 $9\\in B$를 연쇄 추론하며 최댓값을 구하도록 심화했다.",
    "primaryMethod": "$a=b-2$로부터 $b=10, a=8$ 및 $9\\in B$를 확정한다.",
    "decisiveStep": "남은 원소 중 가장 큰 $4, 5, 6, 7$을 $A$에 넣어 $S(A)=30>S(B)=25$를 얻는다.",
    "crossConceptKeys": [
      "CC_SET_PARTITION"
    ],
    "conditionKeys": [
      "COND_MAX_DIFF_2"
    ],
    "integrationPattern": "OPTIMIZATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-091",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3.5,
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
      "이차함수"
    ],
    "content": "집합 $X=\\{x\\mid 0\\le x\\le 4\\}$에 대하여 $X$에서 $X$로의 함수 $y=f(x)$가<br>$$f(x)=\\begin{cases} 2x(2-x) & (0\\le x<2) \\\\ |2x-6| & (2\\le x\\le 4) \\end{cases}$$<br>로 정의될 때, 방정식 $f(x)+(f\\circ f)(x)=2$의 서로 다른 모든 실근의 합은? [3.5점]",
    "choices": [
      "$8$",
      "$6$",
      "$7$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$f(x)=t$라 하면 $0\\le x\\le 4$에서 $0\\le t\\le 2$이고, 주어진 방정식은 $f(t)=2-t$가 된다.\n(i) $0\\le t<2$일 때: $2t(2-t)=2-t \\implies (2-t)(2t-1)=0$이므로 $t=\\dfrac{1}{2}$이다.\n(ii) $t=2$일 때: $f(2)=|4-6|=2\\ne 2-2=0$이므로 해가 없다.\n따라서 $f(x)=\\dfrac{1}{2}$을 만족시키는 $x$ ($0\\le x\\le 4$)를 구하면\n• $0\\le x<2$일 때: $2x(2-x)=\\dfrac{1}{2} \\implies 4x^2-8x+1=0$\n  이차방정식 $4x^2-8x+1=0$의 판별식 $D/4=16-4=12>0$이고, 대칭축 $x=1$ 및 경계값에서 $f(0)=0, f(1)=2, f(2)=0$이므로 두 실근 모두 $0<x<2$에 속하며, 근과 계수의 관계에 의해 두 근의 합은 $\\dfrac{8}{4}=2$이다.\n• $2\\le x\\le 4$일 때: $|2x-6|=\\dfrac{1}{2} \\implies 2x-6=\\pm\\dfrac{1}{2} \\implies x=\\dfrac{11}{4}$ 또는 $x=\\dfrac{13}{4}$ (모두 구간 $[2, 4]$에 속함)\n  이 두 근의 합은 $\\dfrac{11}{4}+\\dfrac{13}{4}=6$이다.\n따라서 모든 실근의 합은 $2+6=8$이므로 정답은 ①이다.",
    "questionPlan": {
      "reason": "구간별 이차·절댓값 함수 f(x)에 대해 f(x)+f(f(x))=2의 모든 실근의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(t)=2-t의 해 t=1/2를 찾고, 이차방정식 두 근의 합(2)과 절댓값 방정식 두 근의 합(6)을 더하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치역이 $[0, 2]$로 제한된 구간별 함수를 설계해 $f(x)=\\dfrac{1}{2}$의 두 실근 합을 이차방정식 근과 계수의 관계로 구하도록 심화했다.",
    "primaryMethod": "$t=f(x)\\in[0, 2]$로 치환해 $f(t)=2-t$의 해 $t=\\dfrac{1}{2}$을 구한다.",
    "decisiveStep": "$2x(2-x)=\\dfrac{1}{2}$의 두 근의 합 $2$와 $|2x-6|=\\dfrac{1}{2}$의 두 근의 합 $6$을 더해 $8$을 얻는다.",
    "crossConceptKeys": [
      "CC_VIETA_RELATIONS"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_0_4"
    ],
    "integrationPattern": "SUBSTITUTION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "직선의 이동과 교점",
    "tags": [
      "서술형",
      "도형의 이동",
      "평행이동",
      "대칭이동"
    ],
    "content": "[서술형 1] 직선 $l: y=ax-2$를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $3$만큼 평행이동한 후 직선 $y=-x$에 대하여 대칭이동한 직선을 $l'$이라 하자. 두 직선 $l, l'$의 교점이 $x$축 위에 있을 때, 양수 $a$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$2$",
    "solution": "직선 $l: y=ax-2$를 $x$축 방향으로 $1$만큼, $y$축 방향으로 $3$만큼 평행이동한 직선의 방정식은\n$y=a(x-1)-2+3=ax-a+1$이다.\n이 직선을 직선 $y=-x$에 대하여 대칭이동하면 $x$ 대신 $-y$, $y$ 대신 $-x$를 대입하여\n$-x=a(-y)-a+1$, 즉 $ay=x-a+1$이 직선 $l'$의 방정식이다.\n두 직선 $l, l'$의 교점이 $x$축 위에 있으므로 교점의 $y$좌표가 $0$이다.\n직선 $l$의 $x$절편은 $0=ax-2$에서 $x=\\dfrac{2}{a}$이고,\n직선 $l'$의 $x$절편은 $0=x-a+1$에서 $x=a-1$이다.\n따라서 $\\dfrac{2}{a}=a-1 \\implies a^2-a-2=0 \\implies (a-2)(a+1)=0$이다.\n$a$는 양수이므로 $a=2$이다.",
    "questionPlan": {
      "reason": "직선 l을 평행이동 후 y=-x 대칭이동한 직선 l'과의 교점이 x축 위일 때 양수 a를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 직선의 x절편 2/a와 a-1이 같음을 이용해 a^2-a-2=0에서 양수 a=2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 $y=-x$로, 교점 축을 $x$축으로 전환해 이차방정식 $(a-2)(a+1)=0$에서 양수 조건으로 해를 고르게 했다.",
    "primaryMethod": "평행이동과 $y=-x$ 대칭이동을 차례로 적용해 직선 $l'$의 방정식을 구한다.",
    "decisiveStep": "두 직선의 $x$절편이 같음을 세워 $a^2-a-2=0$에서 $a=2$를 구한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_ROOT"
    ],
    "conditionKeys": [
      "COND_MEET_X_AXIS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-078",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": null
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
    "category": "유한집합의 원소의 개수의 최대·최소",
    "tags": [
      "서술형",
      "집합",
      "원소의 개수",
      "실생활 활용"
    ],
    "content": "[서술형 2] 학생 $180$명을 대상으로 봉사활동 $A, B$의 신청 여부를 조사하였더니, 봉사활동 $A$를 신청한 학생이 봉사활동 $B$를 신청한 학생보다 $30$명 많았고, 어느 것도 신청하지 않은 학생 수는 적어도 하나를 신청한 학생 수의 $\\dfrac{1}{5}$이었다. 봉사활동 $A$만 신청한 학생 수의 최댓값과 최솟값을 각각 구하시오. [5점]",
    "choices": [],
    "answer": "최댓값 $90$명, 최솟값 $30$명",
    "solution": "전체 학생 집합을 $U$, 봉사활동 $A, B$를 신청한 학생의 집합을 각각 $A, B$라 하면 $n(U)=180$이다.\n조건에 의하여 $n((A\\cup B)^c)=\\dfrac{1}{5}n(A\\cup B)$이고 $n(A\\cup B)+n((A\\cup B)^c)=180$이므로\n$\\dfrac{6}{5}n(A\\cup B)=180 \\implies n(A\\cup B)=150$이다.\n한편 $n(A)=n(B)+30$이고 $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$이므로\n$150=2n(B)+30-n(A\\cap B) \\implies n(A\\cap B)=2n(B)-120$이다.\n$0\\le n(A\\cap B)\\le n(B)$이므로 $0\\le 2n(B)-120\\le n(B)$에서 $60\\le n(B)\\le 120$이다.\n봉사활동 $A$만 신청한 학생 수는 $n(A-B)=n(A\\cup B)-n(B)=150-n(B)$이므로\n$150-120\\le n(A-B)\\le 150-60$, 즉 $30\\le n(A-B)\\le 90$이다.\n따라서 최댓값은 $90$명, 최솟값은 $30$명이다.",
    "questionPlan": {
      "reason": "두 봉사활동 신청 학생의 차와 여집합 비율 조건에서 A만 신청한 학생 수의 최댓값과 최솟값을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A∪B)=150을 먼저 구한 뒤 0≤n(A∩B)≤n(B) 범위로 n(A-B)=150-n(B)의 최대·최소를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여집합 조건을 차이에서 비율($1/5$)로 바꾸고 최댓값뿐만 아니라 최솟값까지 동시에 구하도록 확장했다.",
    "primaryMethod": "$n((A\\cup B)^c)=\\dfrac{1}{5}n(A\\cup B)$로 $n(A\\cup B)=150$을 먼저 구한다.",
    "decisiveStep": "$0\\le 2n(B)-120\\le n(B)$에서 $60\\le n(B)\\le 120$을 얻어 $n(A-B)=150-n(B)$의 범위 $[30, 90]$을 구한다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION"
    ],
    "conditionKeys": [
      "COND_COMPLEMENT_RATIO"
    ],
    "integrationPattern": "RANGE_BOUND",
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "역함수가 존재할 조건",
    "tags": [
      "서술형",
      "함수",
      "역함수",
      "일대일대응"
    ],
    "content": "[서술형 3] 집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 함수 $f$가 $f(1)=2, f(2)=4, f(3)=a^2-1, f(4)=a+3$이고 역함수가 존재할 때, 상수 $a$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-2$",
    "solution": "함수 $f: X\\to X$의 역함수가 존재하려면 $f$는 일대일대응이어야 한다.\n$f(1)=2, f(2)=4$이므로 치역의 남은 두 원소는 $1$과 $3$이다. 즉 $\\{a^2-1, a+3\\}=\\{1, 3\\}$이어야 한다.\n(i) $a^2-1=1$, $a+3=3$인 경우: $a+3=3$에서 $a=0$이지만 $0^2-1=-1\\ne 1$이므로 성립하지 않는다.\n(ii) $a^2-1=3$, $a+3=1$인 경우: $a+3=1$에서 $a=-2$이고, 이때 $(-2)^2-1=3$이므로 성립한다.\n따라서 상수 $a$의 값은 $-2$이다.",
    "questionPlan": {
      "reason": "유한집합 X에서 역함수가 존재할 조건으로 이차식과 일차식 함숫값의 상수 a를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "{a^2-1, a+3}={1, 3}을 두 경우로 나누어 모순 없이 성립하는 a=-2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 일차식 함숫값에서 이차식 $a^2-1$과 일차식 $a+3$의 조합으로 바꾸어 두 경우를 모두 검증하게 했다.",
    "primaryMethod": "역함수 존재 조건에서 $\\{a^2-1, a+3\\}=\\{1, 3\\}$을 세운다.",
    "decisiveStep": "두 경우 중 $a^2-1=3, a+3=1$을 동시에 만족하는 $a=-2$를 찾는다.",
    "crossConceptKeys": [
      "CC_ONE_TO_ONE_CORR"
    ],
    "conditionKeys": [
      "COND_FINITE_BIJECTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "충분조건과 삼차방정식",
    "tags": [
      "서술형",
      "명제",
      "충분조건",
      "이차방정식의 판별식"
    ],
    "content": "[서술형 4] 실수 $x$에 대한 두 조건 $p: x^3+(4-a)x^2+(2a+24)x-72=0$, $q: |x-4|=b$에 대하여 $p$가 $q$이기 위한 충분조건이 되도록 하는 실수 $a$의 값의 범위를 구하시오. (단, $b$는 상수이다.) [6점]",
    "choices": [],
    "answer": "$-6<a\\le 18$",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자.\n$x=2$를 $x^3+(4-a)x^2+(2a+24)x-72=0$에 대입하면 $8+4(4-a)+2(2a+24)-72=0$이므로 조립제법으로 인수분해하면\n$(x-2)(x^2+(6-a)x+36)=0$이다. 따라서 $2\\in P$이다.\n$p$가 $q$이기 위한 충분조건이므로 $P\\subset Q$이어야 하고, $2\\in Q$에서 $|2-4|=b \\implies b=2$이다.\n$|x-4|=2$에서 $Q=\\{2, 6\\}$이다.\n이제 $x^2+(6-a)x+36=0$의 실근이 없거나 오직 $2$ 또는 $6$만을 실근으로 가져야 $P\\subset \\{2, 6\\}$이 된다.\n(i) $x^2+(6-a)x+36=0$이 허근을 갖는 경우:\n    판별식 $D=(6-a)^2-144<0 \\implies (a-6)^2<12^2 \\implies -12<a-6<12 \\implies -6<a<18$\n(ii) $x=6$을 중근으로 갖는 경우: $(x-6)^2=x^2-12x+36$이므로 $6-a=-12 \\implies a=18$ (이때 $P=\\{2, 6\\}\\subset Q$)\n(iii) $x=2$를 근으로 갖는 경우: $4+2(6-a)+36=0 \\implies a=26$이지만, 나머지 한 근이 $18\\notin Q$이므로 불가능하다.\n따라서 (i), (ii)에 의하여 구하는 실수 $a$의 값의 범위는 $-6<a\\le 18$이다.",
    "questionPlan": {
      "reason": "삼차방정식 조건 p가 절댓값 방정식 q의 충분조건이 되도록 판별식과 중근 경계를 분석하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통근 x=2로 b=2, Q={2,6}을 구한 뒤 D<0과 x=6 중근을 합쳐 -6<a≤18을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정 실근을 $x=2$, 절댓값 중심을 $x=4$로 이동해 $Q=\\{2, 6\\}$과 판별식·중근 경계를 새롭게 도출하도록 구성했다.",
    "primaryMethod": "삼차식을 $(x-2)(x^2+(6-a)x+36)=0$으로 인수분해해 $b=2, Q=\\{2, 6\\}$을 먼저 확정한다.",
    "decisiveStep": "이차방정식이 허근을 갖는 범위 $-6<a<18$과 $x=6$ 중근 $a=18$을 합쳐 $-6<a\\le 18$을 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_P_SUFF_Q"
    ],
    "integrationPattern": "CASE_UNION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  }
];
