window.examTitle = "23_강남여고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2023 강남여고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "23_강남여고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/23_강남여고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    1,
    5,
    5,
    1,
    2,
    4,
    1,
    1,
    4,
    3,
    5,
    4,
    3,
    3,
    5,
    2,
    4,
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
    "points": 3.8,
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
    "category": "순열과 조합의 계산",
    "tags": [
      "수학(하)",
      "순열",
      "조합"
    ],
    "content": "등식 ${}_nP_2 + {}_nC_2 = 45$를 만족시키는 자연수 $n$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "${}_nP_2 = n(n-1)$, ${}_nC_2 = \\dfrac{n(n-1)}{2}$이므로\n$n(n-1) + \\dfrac{n(n-1)}{2} = 45 \\implies \\dfrac{3}{2}n(n-1) = 45 \\implies n(n-1) = 30$\n$n$은 $2$ 이상의 자연수이므로 $n = 6$이다.",
    "questionPlan": {
      "reason": "순열과 조합이 같은 $n$으로 결합된 방정식을 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_nP_2$와 ${}_nC_2$를 $n(n-1)$로 묶어 $n(n-1)=30$을 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 조합항 대신 같은 미지수 $n$을 포함한 ${}_nP_2+{}_nC_2=45$ 방정식으로 전환하였다.",
    "primaryMethod": "${}_nP_2=n(n-1)$과 ${}_nC_2=\\dfrac{n(n-1)}{2}$를 합쳐 $n(n-1)=30$을 푼다.",
    "decisiveStep": "양변에 $2$를 곱해 $3n(n-1)=90$을 정리하고 자연수 조건으로 $n=6$을 택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-129",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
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
    "category": "합성함수 함숫값과 미정계수",
    "tags": [
      "수학(하)",
      "합성함수"
    ],
    "content": "두 함수 $f(x)=2x-3$, $g(x)=x^2+k$에 대하여 $(g \\circ f)(2) = 5$일 때, 상수 $k$의 값은? [3.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$f(2) = 2(2) - 3 = 1$이므로\n$(g \\circ f)(2) = g(f(2)) = g(1) = 1^2 + k = 5$\n따라서 $k = 4$이다.",
    "questionPlan": {
      "reason": "합성함수의 함숫값이 주어질 때 미정계수 $k$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(2)=1$을 먼저 구하고 $g(1)=5$에서 $k=4$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 함숫값 계산에서 결과값 $5$를 주고 $g(x)$의 상수항 $k$를 역산하도록 전환하였다.",
    "primaryMethod": "안쪽 함숫값 $f(2)=1$을 구한 뒤 $g(1)=1+k=5$를 푼다.",
    "decisiveStep": "$(g\\circ f)(2)=g(f(2))$ 순서로 대입해 $k$에 관한 일차방정식을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
    "category": "역함수의 성질",
    "tags": [
      "수학(하)",
      "역함수"
    ],
    "content": "일차함수 $f(x)=ax-5$에 대하여 $f^{-1}(7)=3$일 때, $f(5)$의 값은? (단, $a$는 상수이다.) [3.8점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$f^{-1}(7)=3$이므로 역함수의 정의에 의하여 $f(3)=7$이다.\n$3a - 5 = 7 \\implies 3a = 12 \\implies a = 4$\n따라서 $f(x) = 4x - 5$이므로 $f(5) = 4(5) - 5 = 15$이다.",
    "questionPlan": {
      "reason": "역함수 조건으로 일차함수의 기울기를 결정하고 다른 함숫값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(3)=7$에서 $a=4$를 구한 뒤 $f(5)=15$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 $a$에서 멈추지 않고 $f(5)$를 최종 질문으로 설정해 한 단계 더 계산하게 하였다.",
    "primaryMethod": "$f^{-1}(7)=3$을 $f(3)=7$로 바꾸어 $a=4$를 구한 뒤 $f(5)$를 계산한다.",
    "decisiveStep": "역함수를 직접 구하지 않고 $f(3)=7$로 즉시 전환하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_DEFINITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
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
    "category": "특정 조건이 있는 대표 뽑기",
    "tags": [
      "수학(하)",
      "경우의 수",
      "조합"
    ],
    "content": "여학생 $5$명과 남학생 $4$명 중에서 $4$명의 대표를 뽑을 때, 여학생 $2$명과 남학생 $2$명을 뽑되 특정한 남학생 $1$명은 반드시 포함하여 뽑는 방법의 수는? [3.8점]",
    "choices": [
      "$15$",
      "$20$",
      "$24$",
      "$27$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "여학생 $5$명 중에서 $2$명을 뽑는 방법의 수는 ${}_5C_2 = \\dfrac{5 \\times 4}{2 \\times 1} = 10$이다.\n남학생 $4$명 중 특정한 $1$명은 반드시 포함되므로 나머지 $3$명 중에서 $1$명을 더 뽑는 방법의 수는 ${}_3C_1 = 3$이다.\n따라서 곱의 법칙에 의하여 구하는 방법의 수는 $10 \\times 3 = 30$이다.",
    "questionPlan": {
      "reason": "성별 인원 지정에 특정 1명 필수 포함 조건을 결합한 대표 뽑기 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_5C_2 \\times {}_3C_1 = 30$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 성별 조합에 '특정한 남학생 1명 반드시 포함' 조건을 추가해 선택 모수와 뽑는 수를 줄이도록 하였다.",
    "primaryMethod": "여학생 ${}_5C_2$와 특정 남학생을 제외한 나머지 $3$명 중 $1$명을 뽑는 ${}_3C_1$을 곱한다.",
    "decisiveStep": "특정 남학생 $1$명을 미리 확정하여 남학생 선택을 ${}_4C_2$가 아닌 ${}_3C_1$로 처리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MUST_INCLUDE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 그래프 성질",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭성",
      "사분면"
    ],
    "content": "유리함수 $y=\\dfrac{k}{x-1}+2$ ($k<0$)의 그래프에 대한 다음 설명 중 옳지 않은 것은? [3.8점]",
    "choices": [
      "그래프는 제$2, 3, 4$사분면을 지난다.",
      "점근선의 방정식은 $x=1$, $y=2$이다.",
      "점 $(1, 2)$에 대하여 대칭이다.",
      "직선 $y=-x+3$에 대하여 대칭이다.",
      "정의역은 $\\{x \\mid x \\neq 1\\text{인 실수}\\}$이고, 치역은 $\\{y \\mid y \\neq 2\\text{인 실수}\\}$이다."
    ],
    "answer": "①",
    "solution": "$k<0$이므로 $x<1$일 때 $\\dfrac{k}{x-1} > 0$이 되어 $y = \\dfrac{k}{x-1}+2 > 2$이다.\n따라서 $x<0$인 범위에서는 항상 $y>2>0$이므로 그래프는 제$3$사분면을 지나지 않는다.\n($x<1$에서 제$1, 2$사분면, $x>1$에서 제$1, 4$사분면을 지나므로 제$1, 2, 4$사분면을 지난다.)\n한편 점근선은 $x=1, y=2$이고 점 $(1,2)$ 및 직선 $y=-(x-1)+2=-x+3$에 대하여 대칭이며, 정의역은 $x\\neq 1$, 치역은 $y\\neq 2$이다.\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "reason": "평행이동된 유리함수의 점근선, 대칭성, 정의역·치역, 지나는 사분면을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x<1$일 때 $y>2$임을 확인해 제$3$사분면을 지나지 않음을 판별한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본형 $y=k/x$에서 평행이동된 $y=k/(x-1)+2$로 확장해 대칭직선과 제3사분면 미통과를 판별하게 하였다.",
    "primaryMethod": "$k<0$일 때 $x<1$에서 $y>2$임을 확인하여 제$3$사분면을 지날 수 없음을 판별한다.",
    "decisiveStep": "점근선 $y=2$ 위쪽($y>2$)에만 왼쪽 가지가 위치하므로 제$3$사분면에 점이 없음을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SIGN_K_NEG"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-111",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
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
    "category": "무리함수의 그래프 성질",
    "tags": [
      "수학(하)",
      "무리함수",
      "평행이동",
      "사분면"
    ],
    "content": "함수 $f(x)=\\sqrt{-2x+6}-1$에 대한 〈보기〉의 설명 중 옳은 것만을 있는 대로 고른 것은? [4점]<br><br>〈보기〉<br>ㄱ. 정의역은 $\\{x \\mid x \\le 3\\}$이고, 치역은 $\\{y \\mid y \\ge -1\\}$이다.<br>ㄴ. 함수 $y=f(x)$의 그래프는 함수 $y=\\sqrt{-2x}$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 것이다.<br>ㄷ. 함수 $y=f(x)$의 그래프는 제$1, 2, 4$사분면을 지난다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$f(x)=\\sqrt{-2(x-3)}-1$이므로\nㄱ. $-2x+6 \\ge 0 \\implies x \\le 3$이고 $\\sqrt{-2x+6} \\ge 0$이므로 $y \\ge -1$이다. (참)\nㄴ. $y=\\sqrt{-2x}$를 $x$축 방향으로 $3$, $y$축 방향으로 $-1$만큼 평행이동하면 $y=\\sqrt{-2(x-3)}-1=f(x)$이다. (참)\nㄷ. 시작점 $(3, -1)$은 제$4$사분면에 있고 $y$절편은 $f(0)=\\sqrt{6}-1 > 0$이므로 그래프는 제$4$사분면에서 출발해 제$1$사분면과 제$2$사분면을 지난다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "음수 $x$계수를 가진 무리함수의 정의역·치역, 평행이동, 사분면을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(x)=\\sqrt{-2(x-3)}-1$의 시작점 $(3,-1)$과 $f(0)=\\sqrt{6}-1>0$을 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선행 차수와 달리 근호 안 $x$계수를 음수로 바꿔 왼쪽 위로 뻗는 무리함수의 평행이동과 사분면을 판별하게 하였다.",
    "primaryMethod": "$f(x)=\\sqrt{-2(x-3)}-1$로 묶어 시작점 $(3,-1)$과 $y$절편 $f(0)>0$을 확인한다.",
    "decisiveStep": "$y$절편 $f(0)=\\sqrt{6}-1>0$을 계산해 그래프가 제$1$사분면을 거쳐 제$2$사분면으로 진입함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_Y_INTERCEPT_SIGN"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-116",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "대소 조건이 있는 조합",
    "tags": [
      "수학(하)",
      "조합",
      "경우의 수"
    ],
    "content": "남학생 $4$명과 여학생 $5$명으로 이루어진 동아리에서 $4$명을 뽑을 때, 여학생의 수가 남학생의 수보다 많도록 뽑는 경우의 수는? [4점]",
    "choices": [
      "$35$",
      "$40$",
      "$42$",
      "$45$",
      "$50$"
    ],
    "answer": "④",
    "solution": "총 $4$명 중에서 여학생의 수가 남학생의 수보다 많으려면 (여학생 $4$명, 남학생 $0$명) 또는 (여학생 $3$명, 남학생 $1$명)을 뽑아야 한다.\n(i) 여학생 $4$명, 남학생 $0$명: ${}_5C_4 = 5$\n(ii) 여학생 $3$명, 남학생 $1$명: ${}_5C_3 \\times {}_4C_1 = 10 \\times 4 = 40$\n따라서 합의 법칙에 의하여 구하는 경우의 수는 $5 + 40 = 45$이다.",
    "questionPlan": {
      "reason": "여학생 수가 남학생 수보다 많은 경우를 두 가지 구성으로 나누어 세는 조합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(4,0)과 (3,1)의 두 경우로 분류해 ${}_5C_4 + {}_5C_3\\times {}_4C_1 = 45$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 혼합 탑승 여사건 대신 '여학생 수가 남학생 수보다 많을' 부등 조건으로 직접 케이스 분류를 유도하였다.",
    "primaryMethod": "여학생이 더 많은 경우를 (여 $4$, 남 $0$)과 (여 $3$, 남 $1$)로 나누어 조합을 합산한다.",
    "decisiveStep": "동수인 (여 $2$, 남 $2$)를 제외하고 $(4,0)$과 $(3,1)$ 두 경우만 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MAJORITY_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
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
    "category": "비례식의 계산",
    "tags": [
      "수학(하)",
      "유리식",
      "비례식"
    ],
    "content": "$\\dfrac{2x+y}{5}=\\dfrac{y+3z}{6}=\\dfrac{z}{2}=\\dfrac{4x+5y+9z}{a}$를 만족시키는 상수 $a$의 값은? (단, $x, y, z$ 중 적어도 하나는 $0$이 아니다.) [4점]",
    "choices": [
      "$28$",
      "$24$",
      "$22$",
      "$18$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{2x+y}{5}=\\dfrac{y+3z}{6}=\\dfrac{z}{2}=k$ ($k \\neq 0$)라 하자.\n$z = 2k$이고, $y+3z = 6k \\implies y + 6k = 6k \\implies y = 0$이다.\n또한 $2x+y = 5k \\implies 2x = 5k \\implies x = \\dfrac{5}{2}k$이다.\n따라서 $\\dfrac{4x+5y+9z}{a} = k$에 대입하면\n$4\\left(\\dfrac{5}{2}k\\right) + 5(0) + 9(2k) = 10k + 18k = 28k = ak$\n$k \\neq 0$이므로 $a = 28$이다.",
    "questionPlan": {
      "reason": "연립 비례식을 상수 $k$로 두어 각 문자를 $k$로 표현한 뒤 $a$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$z=2k, y=0, x=\\frac{5}{2}k$를 마지막 분자에 대입해 $a=28$을 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 문자 중 하나($y$)가 $0$이 되는 연립 비례식을 설계해 가비의 리 또는 $k$ 치환으로 $a$를 구하게 하였다.",
    "primaryMethod": "비례식의 공통값을 $k\\neq 0$으로 놓고 $z, y, x$를 $k$로 나타낸 뒤 $4x+5y+9z$에 대입한다.",
    "decisiveStep": "$x,y,z$ 중 적어도 하나가 $0$이 아니므로 $k\\neq 0$임을 확인해 양변을 $k$로 나누는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_TRIPLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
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
    "category": "합성함수와 역함수의 성질",
    "tags": [
      "수학(하)",
      "합성함수",
      "역함수"
    ],
    "content": "두 함수 $f(x)=3x-2$, $g(x)=-2x+7$에 대하여 $(f \\circ (f \\circ g)^{-1} \\circ f)(1)$의 값은? [4점]",
    "choices": [
      "$7$",
      "$5$",
      "$3$",
      "$1$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "합성함수의 역함수 성질에 의하여 $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$이므로\n$f \\circ (f \\circ g)^{-1} \\circ f = f \\circ (g^{-1} \\circ f^{-1}) \\circ f = f \\circ g^{-1} \\circ (f^{-1} \\circ f) = f \\circ g^{-1}$\n$g^{-1}(1) = t$라 하면 $g(t) = -2t + 7 = 1 \\implies t = 3$이다.\n따라서 $(f \\circ g^{-1})(1) = f(3) = 3(3) - 2 = 7$이다.",
    "questionPlan": {
      "reason": "안쪽 역함수 식 $(f\\circ g)^{-1}$의 순서를 뒤집어 $f^{-1}\\circ f$를 소거한 뒤 함숫값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f\\circ g^{-1}\\circ f^{-1}\\circ f = f\\circ g^{-1}$로 단순화한 뒤 $f(g^{-1}(1))$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선행 차수의 $(g\\circ f)^{-1}$ 대신 $(f\\circ g)^{-1}$로 순서를 바꾸어 왼쪽이 아닌 오른쪽 $f^{-1}\\circ f$가 소거되도록 설계하였다.",
    "primaryMethod": "$(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$를 적용해 $f^{-1}\\circ f$를 소거하고 $f(g^{-1}(1))$을 구한다.",
    "decisiveStep": "합성의 순서가 뒤집혀 $f\\circ g^{-1}$가 남는다는 점을 정확히 정리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMP_INV_ORDER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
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
    "category": "번분수식의 계산",
    "tags": [
      "수학(하)",
      "유리식",
      "번분수식"
    ],
    "content": "$a = 1+\\sqrt{2}$일 때, $\\dfrac{1}{1-\\dfrac{1}{1-\\dfrac{1}{a}}} - \\dfrac{2}{1-\\dfrac{1}{1+\\dfrac{1}{a}}}$의 값은? [4점]",
    "choices": [
      "$-2-3\\sqrt{2}$",
      "$-3-2\\sqrt{2}$",
      "$-4-2\\sqrt{2}$",
      "$-4-3\\sqrt{2}$",
      "$-5-3\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "첫째 항의 분모부터 차례로 정리하면\n$1 - \\dfrac{1}{a} = \\dfrac{a-1}{a}$, $1 - \\dfrac{1}{\\frac{a-1}{a}} = 1 - \\dfrac{a}{a-1} = \\dfrac{-1}{a-1}$\n이므로 첫째 항은 $-(a-1) = 1-a$이다.\n둘째 항의 분모부터 차례로 정리하면\n$1 + \\dfrac{1}{a} = \\dfrac{a+1}{a}$, $1 - \\dfrac{1}{\\frac{a+1}{a}} = 1 - \\dfrac{a}{a+1} = \\dfrac{1}{a+1}$\n이므로 둘째 항은 $2(a+1)$이다.\n따라서 구하는 식의 값은\n$(1-a) - 2(a+1) = -3a - 1 = -3(1+\\sqrt{2}) - 1 = -4 - 3\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "두 개의 번분수식을 각각 간단히 정리한 뒤 무리수 $a=1+\\sqrt{2}$를 대입하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 번분수식을 $1-a$와 $2(a+1)$로 정리한 뒤 $-3a-1$에 $a=1+\\sqrt{2}$를 대입한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘째 항의 분자를 $2$로 바꾸고 $a=1+\\sqrt{2}$를 대입해 `수학(하)` 유리식 범위 안에서 계수 비대칭 계산을 연습하게 하였다.",
    "primaryMethod": "안쪽 분모부터 번분수식을 $1-a$와 $2(a+1)$로 간단히 한 뒤 $a=1+\\sqrt{2}$를 대입한다.",
    "decisiveStep": "성급히 $a$를 먼저 대입하지 않고 문자 $a$로 번분수를 정리해 $-3a-1$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
    "category": "함수의 개수",
    "tags": [
      "수학(하)",
      "함수",
      "일대일함수",
      "상수함수"
    ],
    "content": "두 집합 $X=\\{1, 2, 3\\}$, $Y=\\{1, 2, 3, 4, 5\\}$에 대하여 $X$에서 $Y$로의 함수 중 함수의 개수를 $a$, 일대일함수의 개수를 $b$, 상수함수의 개수를 $c$라 할 때, $a+b+c$의 값은? [4점]",
    "choices": [
      "$150$",
      "$175$",
      "$190$",
      "$205$",
      "$210$"
    ],
    "answer": "③",
    "solution": "$n(X)=3$, $n(Y)=5$이므로\n- 함수의 개수: $a = 5^3 = 125$\n- 일대일함수의 개수: $b = {}_5P_3 = 5 \\times 4 \\times 3 = 60$\n- 상수함수의 개수: $c = 5$\n따라서 $a+b+c = 125 + 60 + 5 = 190$이다.",
    "questionPlan": {
      "reason": "정의역과 공역의 원소 개수가 다를 때 함수·일대일함수·상수함수의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a=5^3, b={}_5P_3, c=5$를 각각 구해 합한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$X\\to X$에서 정의역과 공역의 크기가 다른 $X\\to Y$로 확장하여 밑과 지수, 순열의 방향을 정확히 구별하게 하였다.",
    "primaryMethod": "$n(X)=3, n(Y)=5$에서 $a=5^3$, $b={}_5P_3$, $c=5$를 계산해 더한다.",
    "decisiveStep": "함수의 개수가 $3^5$이 아니라 공역 원소 수를 밑으로 하는 $5^3$임을 정확히 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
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
    "category": "합성함수 그래프와 방정식",
    "tags": [
      "수학(하)",
      "합성함수",
      "그래프"
    ],
    "content": "집합 $\\{x \\mid 0 \\le x \\le 4\\}$에서 정의된 함수 $y=f(x)$의 그래프가 다음 그림과 같을 때, $(f \\circ f)(a) = 2$를 만족시키는 모든 실수 $a$의 개수는? [4점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 230\" width=\"300\" height=\"230\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"25\" y1=\"200\" x2=\"285\" y2=\"200\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"285,200 277,196 277,204\" fill=\"#222\"/><line x1=\"40\" y1=\"215\" x2=\"40\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"40,20 36,28 44,28\" fill=\"#222\"/><text x=\"288\" y=\"204\" font-size=\"13\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"45\" y=\"25\" font-size=\"13\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"26\" y=\"214\" font-size=\"12\" fill=\"#222\">O</text><line x1=\"95\" y1=\"48\" x2=\"95\" y2=\"200\" stroke=\"#888\" stroke-width=\"1\" stroke-dasharray=\"4,4\"/><line x1=\"40\" y1=\"48\" x2=\"95\" y2=\"48\" stroke=\"#888\" stroke-width=\"1\" stroke-dasharray=\"4,4\"/><line x1=\"260\" y1=\"124\" x2=\"260\" y2=\"200\" stroke=\"#888\" stroke-width=\"1\" stroke-dasharray=\"4,4\"/><line x1=\"40\" y1=\"124\" x2=\"260\" y2=\"124\" stroke=\"#888\" stroke-width=\"1\" stroke-dasharray=\"4,4\"/><text x=\"91\" y=\"215\" font-size=\"12\" fill=\"#222\">1</text><text x=\"146\" y=\"215\" font-size=\"12\" fill=\"#222\">2</text><text x=\"201\" y=\"215\" font-size=\"12\" fill=\"#222\">3</text><text x=\"256\" y=\"215\" font-size=\"12\" fill=\"#222\">4</text><text x=\"25\" y=\"128\" font-size=\"12\" fill=\"#222\">2</text><text x=\"25\" y=\"52\" font-size=\"12\" fill=\"#222\">4</text><polyline fill=\"none\" stroke=\"#111\" stroke-width=\"2.2\" points=\"40,200 95,48 205,200 260,124\"/><circle cx=\"40\" cy=\"200\" r=\"3\" fill=\"#111\"/><circle cx=\"95\" cy=\"48\" r=\"3\" fill=\"#111\"/><circle cx=\"205\" cy=\"200\" r=\"3\" fill=\"#111\"/><circle cx=\"260\" cy=\"124\" r=\"3\" fill=\"#111\"/></svg>",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$f(a) = t$라 하면 주어진 방정식은 $f(t) = 2$이다.\n그래프에서 $y=f(t)$와 직선 $y=2$가 만나는 점의 $t$좌표를 구하면\n- $0 \\le t \\le 1$에서 $y=4t=2 \\implies t=\\dfrac{1}{2}$\n- $1 \\le t \\le 3$에서 $y=-2t+6=2 \\implies t=2$\n- $3 \\le t \\le 4$에서 $y=2t-6=2 \\implies t=4$\n이제 각 $t$에 대하여 방정식 $f(a) = t$의 실근의 개수를 그래프에서 읽으면\n- $f(a) = \\dfrac{1}{2}$: 직선 $y=\\dfrac{1}{2}$과의 교점이 $3$개\n- $f(a) = 2$: 직선 $y=2$와의 교점이 $3$개\n- $f(a) = 4$: 직선 $y=4$와의 교점이 $1$개 ($a=1$)\n따라서 구하는 실수 $a$의 개수는 $3 + 3 + 1 = 7$이다.",
    "questionPlan": {
      "reason": "구간별 일차함수의 그래프에서 y=t와의 교점 x좌표 및 개수를 읽어야 하므로 SVG를 제공한다.",
      "mode": "PIECEWISE_LINEAR_IN_SVG"
    },
    "solutionPlan": {
      "reason": "$f(t)=2$의 해 $t=\\frac{1}{2}, 2, 4$에 대해 각각의 교점 수 $3+3+1=7$을 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 $a$값 구하기에서 모든 실근 $a$의 개수를 세는 문제로 전환해 $y=4$ 꼭짓점 접점 $1$개를 정확히 세게 하였다.",
    "primaryMethod": "$f(a)=t$로 두고 $f(t)=2$의 해 $t=\\frac{1}{2}, 2, 4$를 구한 뒤 각 수평선과 그래프의 교점 수를 더한다.",
    "decisiveStep": "$t=4$일 때 $f(a)=4$를 만족하는 실수 $a$가 최댓값 점 $(1,4)$ 하나뿐임을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GRAPH_INTERSECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4,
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
    "category": "조건부 순열의 합",
    "tags": [
      "수학(하)",
      "순열",
      "경우의 수"
    ],
    "content": "$\\mathrm{A}$를 포함한 남학생 $4$명과 $\\mathrm{B}$를 포함한 여학생 $3$명을 일렬로 세울 때, 다음 보기 조건에 해당하는 경우의 수 $a, b, c$에 대하여 $a+b+c$의 값은? [4점]<br><br>〈보기〉<br>ㄱ. $\\mathrm{A}$와 $\\mathrm{B}$가 양 끝에 서도록 세우는 경우의 수 $a$<br>ㄴ. 양 끝에 모두 여학생이 서도록 세우는 경우의 수 $b$<br>ㄷ. 여학생끼리 서로 이웃하지 않도록 세우는 경우의 수 $c$",
    "choices": [
      "$1920$",
      "$2160$",
      "$2280$",
      "$2400$",
      "$2640$"
    ],
    "answer": "④",
    "solution": "ㄱ. $\\mathrm{A}$와 $\\mathrm{B}$를 양 끝에 세우는 방법의 수는 $2!$, 나머지 $5$명을 가운데에 세우는 방법의 수는 $5!$이므로\n$a = 2! \\times 5! = 2 \\times 120 = 240$\nㄴ. 여학생 $3$명 중 $2$명을 양 끝에 세우는 방법의 수는 ${}_3P_2$, 나머지 $5$명을 가운데에 세우는 방법의 수는 $5!$이므로\n$b = {}_3P_2 \\times 5! = 6 \\times 120 = 720$\nㄷ. 남학생 $4$명을 먼저 일렬로 세우는 방법의 수는 $4!$, 남학생 사이와 양 끝의 $5$개 빈자리에 여학생 $3$명을 세우는 방법의 수는 ${}_5P_3$이므로\n$c = 4! \\times {}_5P_3 = 24 \\times 60 = 1440$\n따라서 $a+b+c = 240 + 720 + 1440 = 2400$이다.",
    "questionPlan": {
      "reason": "양 끝 지정, 양 끝 성별 조건, 비인접 조건의 세 가지 순열 경우의 수를 각각 구해 합하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a=240, b=720, c=1440$을 각각 구해 $2400$을 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남녀 인원을 $4, 3$으로 바꾸고 세 소문항 조건을 양 끝 고정·양 끝 여학생·여학생 비인접으로 재구성하였다.",
    "primaryMethod": "양 끝 배치($2!\\times 5!$, ${}_3P_2\\times 5!$)와 사이 공간 삽입($4!\\times {}_5P_3$)을 각각 계산해 더한다.",
    "decisiveStep": "ㄷ에서 남학생 $4$명이 만드는 빈자리가 양 끝 포함 $5$개임을 정확히 세어 ${}_5P_3$을 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_FIXED",
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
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
    "category": "진열대 배치 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "이웃하지 않음"
    ],
    "content": "서로 다른 노란색 컵 $2$개와 서로 다른 초록색 컵 $3$개를 다음 그림과 같이 $2$행 $5$열로 놓인 진열대 $10$칸에 진열하려고 한다. 서로 다른 색의 컵은 서로 다른 가로줄에 진열하고, 같은 가로줄의 컵끼리는 서로 이웃하지 않도록 진열하는 경우의 수는? [4점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 120\" width=\"280\" height=\"120\" style=\"display:block;margin:10px auto;background:#fff;\"><rect x=\"20\" y=\"15\" width=\"240\" height=\"90\" fill=\"none\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"20\" y1=\"60\" x2=\"260\" y2=\"60\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"68\" y1=\"15\" x2=\"68\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"116\" y1=\"15\" x2=\"116\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"164\" y1=\"15\" x2=\"164\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"212\" y1=\"15\" x2=\"212\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.4\"/></svg>",
    "choices": [
      "$72$",
      "$108$",
      "$144$",
      "$180$",
      "$216$"
    ],
    "answer": "③",
    "solution": "노란색 컵을 놓을 가로줄과 초록색 컵을 놓을 가로줄을 정하는 경우의 수는 $2$이다.\n노란색 컵 $2$개를 $5$칸 중 서로 이웃하지 않게 놓을 $2$칸의 위치는 $(1,3), (1,4), (1,5), (2,4), (2,5), (3,5)$의 $6$가지이고, 서로 다른 $2$개의 컵을 배열하는 방법은 $2! = 2$가지이므로 $6 \\times 2 = 12$가지이다.\n초록색 컵 $3$개를 $5$칸 중 서로 이웃하지 않게 놓을 $3$칸의 위치는 $(1, 3, 5)$의 $1$가지뿐이고, 서로 다른 $3$개의 컵을 배열하는 방법은 $3! = 6$가지이므로 $1 \\times 6 = 6$가지이다.\n따라서 구하는 경우의 수는 $2 \\times 12 \\times 6 = 144$이다.",
    "questionPlan": {
      "reason": "2행 5열 진열대의 가로줄 및 이웃 칸 구조를 보여주기 위해 SVG를 제공한다.",
      "mode": "RACK_GRID_IN_SVG"
    },
    "solutionPlan": {
      "reason": "줄 선택 $2$가지, 노란색 $6\\times 2!$, 초록색 $1\\times 3!$을 곱해 $144$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 같은 줄 배치에 '같은 가로줄 컵끼리 비인접' 조건을 결합해 5칸 중 비인접 자리 선택을 추가하였다.",
    "primaryMethod": "색별 가로줄을 정한 뒤 $5$칸에서 이웃하지 않는 자리($6$가지, $1$가지)와 컵 배열($2!, 3!$)을 곱한다.",
    "decisiveStep": "$5$칸에서 $3$개가 서로 이웃하지 않는 위치가 $1, 3, 5$번 칸 $1$가지뿐임을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_NONADJACENT_SLOT_CHOICE"
    ],
    "conditionKeys": [
      "COND_NON_ADJACENT",
      "COND_ROW_SEPARATION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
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
    "category": "합성된 일차함수의 역함수",
    "tags": [
      "수학(하)",
      "역함수",
      "일차함수"
    ],
    "content": "일차함수 $f(x)$의 역함수를 $g(x)$라 할 때, 함수 $y=f(2x-3)+1$의 역함수를 $g(x)$에 대한 식으로 나타내면 $y=ag(x-1)+b$이다. 두 상수 $a, b$에 대하여 $a+b$의 값은? [4점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$y = f(2x-3)+1$에서 $y-1 = f(2x-3)$이다.\n양변에 $f$의 역함수 $g$를 적용하면\n$2x-3 = g(y-1) \\implies 2x = g(y-1)+3 \\implies x = \\dfrac{1}{2}g(y-1)+\\dfrac{3}{2}$\n$x$와 $y$를 서로 바꾸면 역함수는 $y = \\dfrac{1}{2}g(x-1)+\\dfrac{3}{2}$이다.\n따라서 $a=\\dfrac{1}{2}$, $b=\\dfrac{3}{2}$이므로 $a+b = \\dfrac{1}{2}+\\dfrac{3}{2} = 2$이다.",
    "questionPlan": {
      "reason": "내부와 외부에 평행이동이 함께 있는 함수 $f(2x-3)+1$의 역함수를 $g$로 표현하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y-1=f(2x-3)$에 $g$를 적용해 $x$에 대해 정리한 뒤 $x, y$를 교환한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부 상수 $+1$의 평행이동을 추가하여 $g(x-1)$ 형태의 역함수 표현을 정확히 도출하게 하였다.",
    "primaryMethod": "$y-1=f(2x-3)$으로 이항한 뒤 역함수 $g$를 씌워 $2x-3=g(y-1)$을 $x$에 대해 푼다.",
    "decisiveStep": "외부의 $+1$을 먼저 좌변으로 넘겨 $y-1=f(2x-3)$을 만든 뒤 $g$를 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INVERSE_TRANSFORM"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.2,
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
    "category": "절댓값 함수의 일대일대응 조건",
    "tags": [
      "수학(하)",
      "일대일대응",
      "절댓값"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)=(2a-1)|x-2|+(a-5)x+1$이 일대일대응이 되도록 하는 모든 정수 $a$의 개수는? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$x$의 범위를 $x=2$를 기준으로 나누면\n$f(x) = \\begin{cases} (3a-6)x - 4a + 3 & (x \\ge 2) \\\\ (-a-4)x + 4a - 1 & (x < 2) \\end{cases}$\n$x=2$에서 두 식의 함숫값은 모두 $2a-9$로 연속이다.\n실수 전체의 집합에서 일대일대응이 되려면 $x \\ge 2$일 때와 $x < 2$일 때의 기울기의 부호가 같아야 하므로\n$(3a-6)(-a-4) > 0 \\implies 3(a-2)(a+4) < 0 \\implies -4 < a < 2$\n따라서 정수 $a$는 $-3, -2, -1, 0, 1$의 $5$개이다.",
    "questionPlan": {
      "reason": "절댓값 일차함수가 실수 전체에서 일대일대응이 되기 위한 두 구간 기울기의 동부호 조건을 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 기울기 $(3a-6)(-a-4)>0$에서 $-4<a<2$를 얻고 정수 $5$개를 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유계 범위 $-4<a<2$가 나오도록 계수를 설계하고 최종 목표를 부등식 범위에서 정수 개수로 전환하였다.",
    "primaryMethod": "$x=2$를 경계로 두 직선의 기울기 $(3a-6)$과 $(-a-4)$의 곱이 양수인 정수 $a$를 센다.",
    "decisiveStep": "기울기가 $0$인 경우($a=-4, 2$)는 상수함수가 되어 일대일대응이 아님을 제외하는 단계이다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_SLOPE_SIGN"
    ],
    "conditionKeys": [
      "COND_BIJECTION",
      "COND_SAME_SIGN_SLOPE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.2,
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
    "category": "역함수 관계와 대응 추론",
    "tags": [
      "수학(하)",
      "일대일대응",
      "역함수",
      "항등함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 $X$에서 $X$로의 일대일대응인 두 함수 $f, g$가 다음 조건을 만족시킨다.<br><br>〈조건〉<br>(가) $f(1)=5$, $f(2)+g(4)=5$<br>(나) $f(2)=g(2)$, $f(4)=g(4)$<br>(다) 함수 $(g \\circ f)(x)$는 항등함수이다.<br><br>$f(3)-g(1)$의 값은? [4.2점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "조건 (다)에서 $g = f^{-1}$이다.\n조건 (가)에서 $f(1)=5$이므로 $g(5)=1$이다.\n조건 (가)의 $f(2)+g(4)=5$를 만족시키는 순서쌍 $(f(2), g(4))$는 $(1,4), (2,3), (3,2), (4,1)$이다.\n- $(1, 4)$이면 $f(2)=1$이므로 조건 (나)에서 $g(2)=1$이 되어 $f(1)=2\\neq 5$로 모순이다.\n- $(4, 1)$이면 $g(4)=1$이 되어 $g(5)=1$과 일대일대응에 모순이다.\n- $(3, 2)$이면 $f(2)=g(2)=3$에서 $f(3)=2$이고, $f(4)=g(4)=2$와 일대일대응에 모순이다.\n따라서 $(f(2), g(4)) = (2, 3)$뿐이다.\n그러면 $f(2)=2$, $f(4)=g(4)=3$이므로 $f(3)=4$이고, 남은 원소에서 $f(5)=1$, 즉 $g(1)=5$이다.\n그러므로 $f(3)-g(1) = 4 - 5 = -1$이다.",
    "questionPlan": {
      "reason": "두 역함수 관계 일대일대응에서 합 조건과 대칭 조건으로 전체 대응을 유일 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(2)+g(4)=5$의 $4$가지 후보 중 일대일대응과 $g=f^{-1}$에 모순되지 않는 $(2,3)$을 확정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합 조건 $f(2)+g(4)=5$의 $4$가지 경우를 $g=f^{-1}$과 일대일대응으로 소거해 고정점 $f(2)=2$를 찾아내게 하였다.",
    "primaryMethod": "$(g\\circ f)$가 항등함수이므로 $g=f^{-1}$임을 이용해 $f(2)+g(4)=5$의 후보 $4$쌍을 소거한다.",
    "decisiveStep": "후보 $(1,4), (4,1), (3,2)$가 모두 일대일대응 또는 $f(1)=5$에 모순됨을 밝혀 $(2,3)$을 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_INVOLUTION_FIXED_SWAP"
    ],
    "conditionKeys": [
      "COND_BIJECTION",
      "COND_INV_PAIR"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수의 주기적 합성",
    "tags": [
      "수학(하)",
      "유리함수",
      "합성함수",
      "주기"
    ],
    "content": "함수 $f(x)=-\\dfrac{1}{x+1}$에 대하여 합성함수 $f^{n+1}=f^n \\circ f$ ($n=1, 2, \\cdots$)로 정의한다. 다음 그림에서 점 $\\mathrm{A}$의 좌표가 $(a, 0)$ ($a>0$)일 때, 다음 점 중에서 점 $P(f^{14}(a), f^{20}(a))$와 같은 것은? [4.2점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 290\" width=\"300\" height=\"290\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"150\" x2=\"285\" y2=\"150\" stroke=\"#222\" stroke-width=\"1.2\"/><polygon points=\"285,150 278,146 278,154\" fill=\"#222\"/><line x1=\"150\" y1=\"275\" x2=\"150\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.2\"/><polygon points=\"150,15 146,22 154,22\" fill=\"#222\"/><text x=\"287\" y=\"154\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"155\" y=\"20\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"137\" y=\"163\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"105.0\" y1=\"20\" x2=\"105.0\" y2=\"270\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"42.0\" y1=\"258.0\" x2=\"267.0\" y2=\"33.0\" stroke=\"#555\" stroke-width=\"1.3\"/><text x=\"258\" y=\"42\" font-size=\"11\" font-style=\"italic\" fill=\"#333\">y=x</text><polyline fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\" points=\"37.5,120.0 38.8,119.4 40.1,118.8 41.4,118.2 42.7,117.5 44.0,116.8 45.3,116.1 46.6,115.4 47.8,114.6 49.1,113.7 50.4,112.9 51.7,112.0 53.0,111.0 54.3,110.0 55.6,109.0 56.9,107.9 58.2,106.7 59.5,105.5 60.8,104.2 62.1,102.8 63.4,101.4 64.7,99.8 66.0,98.1 67.3,96.3 68.5,94.4 69.8,92.4 71.1,90.2 72.4,87.8 73.7,85.3 75.0,82.5 76.3,79.4 77.6,76.1 78.9,72.4 80.2,68.4 81.5,63.9 82.8,58.9 84.1,53.2 85.4,46.8 86.7,39.6 88.0,31.2\"/><polyline fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\" points=\"123.8,257.9 126.8,243.0 129.8,231.7 132.8,222.8 135.8,215.7 138.8,209.8 141.9,204.9 144.9,200.8 147.9,197.2 150.9,194.1 153.9,191.4 156.9,189.0 159.9,186.9 163.0,184.9 166.0,183.2 169.0,181.6 172.0,180.2 175.0,178.9 178.0,177.7 181.1,176.6 184.1,175.6 187.1,174.7 190.1,173.8 193.1,173.0 196.1,172.2 199.1,171.5 202.2,170.8 205.2,170.2 208.2,169.6 211.2,169.1 214.2,168.5 217.2,168.0 220.2,167.6 223.3,167.1 226.3,166.7 229.3,166.3 232.3,165.9 235.3,165.5 238.3,165.2 241.4,164.9 244.4,164.5 247.4,164.2 250.4,163.9 253.4,163.6 256.4,163.4 259.4,163.1 262.5,162.9 265.5,162.6 268.5,162.4 271.5,162.2\"/><text x=\"242\" y=\"176\" font-size=\"11\" font-style=\"italic\" fill=\"#111\">y=f(x)</text><polyline fill=\"none\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\" points=\"240.0,150.0 240.0,165.0 135.0,165.0 135.0,217.5 82.5,217.5 82.5,60.0 240.0,60.0 240.0,150.0\"/><circle cx=\"240.0\" cy=\"150.0\" r=\"3\" fill=\"#111\"/><text x=\"244.0\" y=\"146.0\" font-size=\"11\" font-weight=\"bold\" fill=\"#111\">A</text><circle cx=\"135.0\" cy=\"165.0\" r=\"3\" fill=\"#111\"/><text x=\"122.0\" y=\"161.0\" font-size=\"11\" font-weight=\"bold\" fill=\"#111\">B</text><circle cx=\"135.0\" cy=\"217.5\" r=\"3\" fill=\"#111\"/><text x=\"140.0\" y=\"229.5\" font-size=\"11\" font-weight=\"bold\" fill=\"#111\">C</text><circle cx=\"82.5\" cy=\"217.5\" r=\"3\" fill=\"#111\"/><text x=\"68.5\" y=\"229.5\" font-size=\"11\" font-weight=\"bold\" fill=\"#111\">D</text><circle cx=\"82.5\" cy=\"60.0\" r=\"3\" fill=\"#111\"/><text x=\"68.5\" y=\"55.0\" font-size=\"11\" font-weight=\"bold\" fill=\"#111\">E</text><circle cx=\"240.0\" cy=\"60.0\" r=\"3\" fill=\"#111\"/><text x=\"244.0\" y=\"55.0\" font-size=\"11\" font-weight=\"bold\" fill=\"#111\">F</text></svg>",
    "choices": [
      "점 $\\mathrm{B}$",
      "점 $\\mathrm{C}$",
      "점 $\\mathrm{E}$",
      "점 $\\mathrm{D}$",
      "점 $\\mathrm{F}$"
    ],
    "answer": "④",
    "solution": "$f(x)=-\\dfrac{1}{x+1}$을 거듭 합성하면\n$f^2(x) = f(f(x)) = -\\dfrac{1}{-\\frac{1}{x+1}+1} = -\\dfrac{x+1}{x}$\n$f^3(x) = f(f^2(x)) = -\\dfrac{1}{-\\frac{x+1}{x}+1} = -\\dfrac{x}{-1} = x$\n따라서 함수 $f^n$은 주기 $3$으로 반복된다.\n$14 = 3 \\times 4 + 2$, $20 = 3 \\times 6 + 2$이므로 $f^{14}(a) = f^2(a)$, $f^{20}(a) = f^2(a)$이다.\n그림에서 점 $\\mathrm{A}(a, 0)$에서 출발해 직선 $y=x$와 곡선 $y=f(x)$를 따라 이동하면\n$\\mathrm{B}(f(a), f(a))$, $\\mathrm{C}(f(a), f^2(a))$, $\\mathrm{D}(f^2(a), f^2(a))$이므로 점 $P$는 점 $\\mathrm{D}$와 같다.",
    "questionPlan": {
      "reason": "유리함수와 직선 y=x 위의 계단식 점 이동 A~F의 좌표를 시각적으로 대응시켜야 하므로 SVG를 제공한다.",
      "mode": "RATIONAL_STAIRCASE_IN_SVG"
    },
    "solutionPlan": {
      "reason": "주기 $3$을 유도해 $f^{14}(a)=f^{20}(a)=f^2(a)$가 그림의 점 $\\mathrm{D}$임을 판별한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 주기 3 유리함수 $f(x)=-1/(x+1)$과 음의 영역을 거치는 계단식 점 대응을 결합해 좌표를 판독하게 하였다.",
    "primaryMethod": "$f^3(x)=x$의 주기 $3$을 계산해 $f^{14}(a)=f^{20}(a)=f^2(a)$를 얻고 그림에서 $(f^2(a), f^2(a))$ 점을 찾는다.",
    "decisiveStep": "그림의 직선 $y=x$ 위 점들 중 $(f^2(a), f^2(a))$에 해당하는 점이 $\\mathrm{D}$임을 추적하는 단계이다.",
    "crossConceptKeys": [
      "CC_PERIODIC_FUNCTION_MOD"
    ],
    "conditionKeys": [
      "COND_PERIOD_3"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수와 접선, 삼각형 넓이",
    "tags": [
      "수학(하)",
      "무리함수",
      "접선",
      "넓이"
    ],
    "content": "함수 $f(x)=2\\sqrt{a(x+a)}$의 그래프가 $x$축, $y$축과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 함수 $y=f(x)$의 그래프와 직선 $y=3x+b$가 접하는 점을 $\\mathrm{C}$라 하자. 삼각형 $\\mathrm{ABC}$의 넓이가 $2$일 때, $a+b$의 값은? (단, $a, b$는 상수이고, $a>0$이다.) [4.2점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "②",
    "solution": "$a>0$이므로 $\\mathrm{A}(-a, 0)$, $\\mathrm{B}(0, 2a)$이다.\n곡선 $y=2\\sqrt{a(x+a)}$와 직선 $y=3x+b$가 접하므로\n$4a(x+a) = (3x+b)^2 \\implies 9x^2 + (6b-4a)x + b^2 - 4a^2 = 0$\n판별식 $D/4 = (3b-2a)^2 - 9(b^2-4a^2) = -12ab + 40a^2 = 0$\n$a>0$이므로 $b = \\dfrac{10}{3}a$이고, 접점 $\\mathrm{C}$의 좌표는 $x = -\\dfrac{3b-2a}{9} = -\\dfrac{8}{9}a$, $y = 3\\left(-\\dfrac{8}{9}a\\right) + \\dfrac{10}{3}a = \\dfrac{2}{3}a$이다.\n세 점 $\\mathrm{A}(-a, 0)$, $\\mathrm{B}(0, 2a)$, $\\mathrm{C}\\left(-\\dfrac{8}{9}a, \\dfrac{2}{3}a\\right)$가 이루는 삼각형 $\\mathrm{ABC}$의 넓이는\n$\\dfrac{1}{2}|(-a)(2a - \\dfrac{2}{3}a) + (-\\dfrac{8}{9}a)(-2a)| = \\dfrac{1}{2}\\left|-\\dfrac{4}{3}a^2 + \\dfrac{16}{9}a^2\\right| = \\dfrac{2}{9}a^2 = 2$\n따라서 $a^2 = 9$에서 $a=3$($a>0$), $b=10$이므로 $a+b = 13$이다.",
    "questionPlan": {
      "reason": "무리함수의 절편 두 점과 기울기 $3$ 접선이 이루는 삼각형 넓이로부터 $a, b$를 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D/4=0$으로 $b=\\frac{10}{3}a$와 접점 $\\mathrm{C}$를 구하고 넓이 $\\frac{2}{9}a^2=2$를 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 기울기를 $3$으로 바꾸어 접점 좌표 분수 계산과 삼각형 넓이 방정식 $\\frac{2}{9}a^2=2$를 유도하게 하였다.",
    "primaryMethod": "접선 판별식으로 $b=\\frac{10}{3}a$와 접점 $\\mathrm{C}$를 $a$로 나타낸 뒤 $\\triangle\\mathrm{ABC}$ 넓이식으로 $a$를 구한다.",
    "decisiveStep": "접점 $\\mathrm{C}(-\\frac{8}{9}a, \\frac{2}{3}a)$의 $x$좌표가 $-a$보다 크므로 실제 무리함수 곡선 위의 유효 접점임을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_TANGENT",
      "CC_TRIANGLE_COORDINATE_AREA"
    ],
    "conditionKeys": [
      "COND_TANGENT_SLOPE",
      "COND_POSITIVE_PARAM"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "평행이동된 두 유리함수 사이의 넓이",
    "tags": [
      "수학(하)",
      "유리함수",
      "평행이동",
      "넓이"
    ],
    "content": "두 함수 $f(x)=\\dfrac{8}{x}$ ($x>0$), $g(x)=\\dfrac{8}{x-2}$ ($x>2$)의 그래프가 직선 $y=t$ ($t>0$)과 만나는 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하자. 또 점 $\\mathrm{B}$를 지나고 $y$축에 평행한 직선이 함수 $y=f(x)$의 그래프와 만나는 점을 $\\mathrm{C}$, 점 $\\mathrm{C}$를 지나고 $x$축에 평행한 직선이 함수 $y=g(x)$의 그래프와 만나는 점을 $\\mathrm{D}$라 하자. 두 함수 $y=f(x)$, $y=g(x)$의 그래프와 두 직선 $\\mathrm{AB}$, $\\mathrm{CD}$로 둘러싸인 부분의 넓이가 $4$일 때, $t$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$g(x)=f(x-2)$는 $y=f(x)$의 그래프를 $x$축의 방향으로 $2$만큼 평행이동한 것이므로, 임의의 높이 $y>0$에서 두 곡선 사이의 가로 거리는 항상 $2$이다.\n따라서 두 곡선과 두 수평선 $\\mathrm{AB}$($y=t$), $\\mathrm{CD}$($y=y_C$)로 둘러싸인 부분의 넓이는 밑변이 $2$이고 높이가 $t - y_C$인 직사각형의 넓이 $2(t - y_C)$와 같다.\n점 $\\mathrm{B}$의 좌표가 $\\left(\\dfrac{8}{t}+2, t\\right)$이므로 점 $\\mathrm{C}$의 $y$좌표는\n$y_C = f\\left(\\dfrac{8}{t}+2\\right) = \\dfrac{8}{\\frac{8}{t}+2} = \\dfrac{4t}{t+4}$\n따라서 넓이는 $2\\left(t - \\dfrac{4t}{t+4}\\right) = \\dfrac{2t^2}{t+4} = 4$\n$t^2 = 2t + 8 \\implies t^2 - 2t - 8 = 0 \\implies (t-4)(t+2) = 0$\n$t>0$이므로 $t = 4$이다.",
    "questionPlan": {
      "reason": "평행이동된 두 유리함수 사이의 곡선 영역 넓이를 등적변형 직사각형으로 환산해 $t$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "가로 폭 $2$와 높이차 $t-y_C$의 곱 $\\frac{2t^2}{t+4}=4$를 풀어 $t=4$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동량 $2$와 분자 $8$의 조합으로 등적변형 직사각형 넓이 방정식을 세워 이차방정식 해 $t=4$를 찾게 하였다.",
    "primaryMethod": "평행이동의 불변 가로 폭 $2$를 이용해 곡선 사이 넓이를 $2(t-y_C)$로 환산하고 $y_C=\\frac{4t}{t+4}$를 대입한다.",
    "decisiveStep": "곡선으로 둘러싸인 도형의 넓이가 평행이동 등적변형에 의해 직사각형 넓이 $2(t-y_C)$와 같음을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_TRANSLATION_EQUAL_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE_PARAM"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-109",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "일차함수의 역함수",
    "tags": [
      "수학(하)",
      "일차함수",
      "역함수"
    ],
    "content": "[서술형1]<br>일차함수 $f(x)=\\dfrac{1}{4}x+a$의 역함수 $f^{-1}(x)$에 대하여 $y=f^{-1}(x)$의 그래프가 두 점 $(2, 0)$, $(b, 8)$을 지날 때, 두 상수 $a, b$의 값을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "a=2, b=4",
    "solution": "역함수 $y=f^{-1}(x)$의 그래프가 점 $(2, 0)$을 지나므로 $f^{-1}(2)=0$, 즉 $f(0)=2$이다.\n$f(0) = \\dfrac{1}{4}(0) + a = 2$이므로 $a=2$이다.\n따라서 $f(x) = \\dfrac{1}{4}x + 2$이다.\n또한 $y=f^{-1}(x)$의 그래프가 점 $(b, 8)$을 지나므로 $f^{-1}(b)=8$, 즉 $f(8)=b$이다.\n따라서 $b = f(8) = \\dfrac{1}{4}(8) + 2 = 2 + 2 = 4$이다.\n그러므로 $a=2$, $b=4$이다.",
    "questionPlan": {
      "reason": "역함수 식 대신 역함수가 지나는 두 점의 좌표가 주어질 때 미정계수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(0)=2$에서 $a=2$, $f(8)=b$에서 $b=4$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 식 비교 대신 역함수가 지나는 두 점 좌표를 제시해 $f^{-1}(x)=y \\iff f(y)=x$ 대칭성을 활용하게 하였다.",
    "primaryMethod": "$f^{-1}(2)=0 \\iff f(0)=2$에서 $a$를 구하고 $f^{-1}(b)=8 \\iff f(8)=b$에서 $b$를 구한다.",
    "decisiveStep": "역함수의 식을 직접 구하지 않고 두 점의 좌표를 뒤집어 원함수에 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_POINT_SWAP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "유리함수 그래프와 무리함수의 최대·최소",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "최댓값",
      "최솟값"
    ],
    "content": "[서술형2]<br>함수 $y=\\dfrac{ax+b}{x+c}$의 그래프가 점 $(1, 0)$을 지나고 아래 그림과 같을 때, $3 \\le x \\le 9$에서 무리함수 $y=-\\sqrt{ax+b}+c$의 최솟값과 최댓값을 구하는 풀이 과정과 답을 쓰시오. [5점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"130\" x2=\"285\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"285,130 278,126 278,134\" fill=\"#222\"/><line x1=\"150\" y1=\"210\" x2=\"150\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"150,15 146,22 154,22\" fill=\"#222\"/><text x=\"287\" y=\"134\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"155\" y=\"20\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"137\" y=\"143\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"125\" y1=\"20\" x2=\"125\" y2=\"205\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,4\"/><line x1=\"25\" y1=\"80\" x2=\"275\" y2=\"80\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,4\"/><text x=\"110\" y=\"143\" font-size=\"11\" fill=\"#222\">-1</text><text x=\"154\" y=\"76\" font-size=\"11\" fill=\"#222\">2</text><text x=\"172\" y=\"143\" font-size=\"11\" fill=\"#222\">1</text><circle cx=\"175\" cy=\"130\" r=\"3\" fill=\"#111\"/><polyline fill=\"none\" stroke=\"#111\" stroke-width=\"2\" points=\"25.0,55.0 27.1,54.5 29.2,53.9 31.4,53.3 33.5,52.7 35.6,52.0 37.8,51.3 39.9,50.6 42.0,49.9 44.1,49.1 46.2,48.3 48.4,47.4 50.5,46.4 52.6,45.5 54.8,44.4 56.9,43.3 59.0,42.1 61.1,40.9 63.2,39.5 65.4,38.1 67.5,36.5 69.6,34.9 71.8,33.1 73.9,31.1 76.0,29.0 78.1,26.7 80.2,24.1 82.4,21.3 84.5,18.3 86.6,14.9 88.8,11.0 90.9,6.7\"/><polyline fill=\"none\" stroke=\"#111\" stroke-width=\"2\" points=\"146.8,194.9 150.1,179.5 153.5,167.7 156.9,158.4 160.2,150.9 163.6,144.7 167.0,139.5 170.4,135.1 173.8,131.3 177.1,128.0 180.5,125.0 183.9,122.5 187.2,120.2 190.6,118.1 194.0,116.2 197.4,114.5 200.8,113.0 204.1,111.6 207.5,110.3 210.9,109.1 214.2,108.0 217.6,107.0 221.0,106.0 224.4,105.2 227.8,104.3 231.1,103.6 234.5,102.8 237.9,102.1 241.2,101.5 244.6,100.9 248.0,100.3 251.4,99.8 254.8,99.3 258.1,98.8 261.5,98.3 264.9,97.9 268.2,97.5 271.6,97.1 275.0,96.7\"/></svg>",
    "choices": [],
    "answer": "최솟값 -3, 최댓값 -1",
    "solution": "주어진 유리함수 그래프의 두 점근선이 $x=-1$, $y=2$이므로 $c=1$, $a=2$이다.\n또한 그래프가 점 $(1, 0)$을 지나므로 $\\dfrac{2(1)+b}{1+1}=0 \\implies b=-2$이다.\n따라서 무리함수는 $y = -\\sqrt{2x-2} + 1$이다.\n$3 \\le x \\le 9$에서 $y = -\\sqrt{2x-2}+1$은 $x$의 값이 증가할수록 $y$의 값이 감소하는 감소함수이다.\n- $x=3$일 때 최댓값: $-\\sqrt{6-2}+1 = -2+1 = -1$\n- $x=9$일 때 최솟값: $-\\sqrt{18-2}+1 = -4+1 = -3$\n따라서 최솟값은 $-3$, 최댓값은 $-1$이다.",
    "questionPlan": {
      "reason": "유리함수의 점근선과 x절편을 그래프에서 읽어 계수 a, b, c를 결정해야 하므로 SVG를 제공한다.",
      "mode": "RATIONAL_GRAPH_IN_SVG"
    },
    "solutionPlan": {
      "reason": "그래프에서 $a=2, b=-2, c=1$을 구한 뒤 감소하는 무리함수의 양 끝값을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 부호가 붙은 감소 무리함수로 전환하여 구간의 왼쪽 끝에서 최댓값, 오른쪽 끝에서 최솟값이 나옴을 확인하게 하였다.",
    "primaryMethod": "그래프의 점근선 $x=-1, y=2$와 점 $(1,0)$으로 $a,b,c$를 구한 뒤 감소함수 양 끝값을 대입한다.",
    "decisiveStep": "$y=-\\sqrt{2x-2}+1$이 감소함수이므로 $x=3$에서 최댓값, $x=9$에서 최솟값을 가짐을 구분하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_TO_IRRATIONAL_COEFF"
    ],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "주사위와 이차방정식의 실근 조건",
    "tags": [
      "수학(하)",
      "경우의 수",
      "판별식"
    ],
    "content": "[서술형3]<br>서로 다른 두 개의 주사위를 동시에 던져서 나오는 눈의 수를 각각 $a, b$라 할 때, $x$에 대한 이차방정식 $x^2+2ax+3b=0$이 서로 다른 두 실근을 갖도록 하는 $a, b$의 모든 순서쌍 $(a, b)$의 개수를 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "20",
    "solution": "이차방정식 $x^2+2ax+3b=0$이 서로 다른 두 실근을 가지려면 판별식 $D/4 = a^2 - 3b > 0$, 즉 $3b < a^2$이어야 한다.\n$a \\in \\{1, 2, 3, 4, 5, 6\\}$에 대하여 가능한 자연수 $b \\in \\{1, 2, 3, 4, 5, 6\\}$의 개수를 세면\n- $a=1$: $3b < 1 \\implies 0$개\n- $a=2$: $3b < 4 \\implies b=1$ ($1$개)\n- $a=3$: $3b < 9 \\implies b=1, 2$ ($2$개)\n- $a=4$: $3b < 16 \\implies b=1, 2, 3, 4, 5$ ($5$개)\n- $a=5$: $3b < 25 \\implies b=1, 2, 3, 4, 5, 6$ ($6$개)\n- $a=6$: $3b < 36 \\implies b=1, 2, 3, 4, 5, 6$ ($6$개)\n따라서 구하는 모든 순서쌍 $(a, b)$의 개수는 $0+1+2+5+6+6 = 20$이다.",
    "questionPlan": {
      "reason": "짝수 판별식 $a^2-3b>0$을 만족하는 주사위 눈 순서쌍을 $a$값별로 분류해 세는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$3b<a^2$을 $a=1,\\dots,6$별로 나누어 $0+1+2+5+6+6=20$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근을 갖지 않을 조건에서 서로 다른 두 실근 조건으로 전환하고 일차항 계수를 $2a$로 두어 $D/4>0$을 쓰게 하였다.",
    "primaryMethod": "판별식 $D/4=a^2-3b>0$에서 $a=1$부터 $6$까지 가능한 주사위 눈 $b$의 개수를 합산한다.",
    "decisiveStep": "$a=3$일 때 $3b<9$에서 등호 $b=3$을 제외하고 $b=1, 2$의 $2$개만 세는 단계이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_COUNTING"
    ],
    "conditionKeys": [
      "COND_DICE_DOMAIN",
      "COND_STRICT_INEQ"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수와 직선의 위치 관계",
    "tags": [
      "수학(하)",
      "무리함수",
      "직선",
      "교점"
    ],
    "content": "[서술형4]<br>함수 $y=\\sqrt{8x-16}$의 그래프와 직선 $y=ax+3$이 서로 다른 두 점에서 만나도록 하는 실수 $a$의 값의 범위를 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "0 < a < 1/2",
    "solution": "곡선 $y=\\sqrt{8(x-2)}$는 점 $(2, 0)$에서 시작하여 오른쪽 위로 증가한다.\n직선 $y=ax+3$은 $a$의 값에 관계없이 항상 점 $(0, 3)$을 지난다.\n(i) 직선이 곡선과 접할 때: $\\sqrt{8x-16} = ax+3$의 양변을 제곱하면\n$8x-16 = a^2x^2 + 6ax + 9 \\implies a^2x^2 + (6a-8)x + 25 = 0$\n판별식 $D/4 = (3a-4)^2 - 25a^2 = -16a^2 - 24a + 16 = 0 \\implies 2a^2+3a-2=0$\n$(2a-1)(a+2)=0$이고, 접점은 $x \\ge 2$에 있어야 하므로 $a > 0$인 $a=\\dfrac{1}{2}$이다.\n(ii) 직선의 기울기 $a \\le 0$이면 직선은 $(0, 3)$에서 오른쪽 아래로 내려가거나 수평이므로 증가하는 곡선 $y=\\sqrt{8x-16}$과 많아야 한 점에서만 만난다.\n한편 $0 < a < \\dfrac{1}{2}$이면 두 교점의 $x$좌표가 모두 $2$보다 크므로 서로 다른 두 점에서 만난다.\n따라서 구하는 실수 $a$의 값의 범위는 $0 < a < \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "reason": "무리함수와 정점을 지나는 직선이 서로 다른 두 점에서 만날 기울기 범위를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선 기울기 $a=\\frac{1}{2}$와 수평선 경계 $a=0$을 판별해 $0<a<\\frac{1}{2}$을 도출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 교점 존재 범위에서 '서로 다른 두 점' 조건으로 바꾸어 시작점 통과 대신 $a>0$과 접선 $a<\\frac{1}{2}$의 열린 구간을 찾게 하였다.",
    "primaryMethod": "정점 $(0,3)$을 지나는 직선이 곡선에 접할 때 $a=\\frac{1}{2}$을 구하고 $a\\le 0$일 때 교점이 $1$개 이하임을 확인한다.",
    "decisiveStep": "$a\\le 0$에서는 감소/수평 직선이라 증가하는 무리함수와 두 번 만날 수 없음을 밝혀 하한을 $a>0$으로 잡는 단계이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_TANGENT"
    ],
    "conditionKeys": [
      "COND_TWO_INTERSECTIONS",
      "COND_FIXED_POINT_LINE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  }
];
