window.examTitle = "22_금당고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2022 금당고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_금당고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/22_금당고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    3,
    5,
    4,
    2,
    1,
    4,
    3,
    4,
    5,
    1,
    2,
    2,
    4,
    5,
    1,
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 점근선과 평행이동",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "평행이동"
    ],
    "content": "유리함수 $y=\\dfrac{-3x+5}{x+2}$의 그래프를 평행이동하여 $y=\\dfrac{k}{x}$의 그래프와 겹칠 수 있을 때, 두 점근선의 교점 $(p, q)$와 상수 $k$에 대하여 $p+q+k$의 값은? [3.8점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "유리함수를 표준형으로 변형하면\n$y = \\dfrac{-3(x+2)+11}{x+2} = \\dfrac{11}{x+2} - 3$이다.\n따라서 두 점근선의 방정식은 $x=-2$, $y=-3$이므로 교점은 $(-2, -3)$, 즉 $p=-2$, $q=-3$이다.\n또한 $y=\\dfrac{11}{x}$의 그래프를 $x$축 방향으로 $-2$만큼, $y$축 방향으로 $-3$만큼 평행이동한 것이므로 $k=11$이다.\n그러므로 $p+q+k = -2 + (-3) + 11 = 6$이다.",
    "questionPlan": {
      "reason": "일반형 유리함수를 표준형으로 변형해 점근선 교점과 평행이동 상수 $k$를 구하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y=\\frac{11}{x+2}-3$으로 고쳐 $p=-2, q=-3, k=11$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에서 점근선만 읽는 대신 일반형에서 표준형 변형을 거쳐 점근선 교점과 분자 상수 $k$를 함께 구하게 하였다.",
    "primaryMethod": "일반형 유리함수를 $y=\\dfrac{k}{x-p}+q$ 꼴로 변형해 점근선 교점 $(p, q)$와 $k$를 읽는다.",
    "decisiveStep": "분자를 분모 $(x+2)$로 나누어 $y=\\dfrac{11}{x+2}-3$으로 변형하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-109",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "무리함수와 역함수의 함숫값",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "함숫값"
    ],
    "content": "무리함수 $f(x)=\\sqrt{2x+a}-1$의 역함수 $f^{-1}(x)$가 $f^{-1}(3)=1$을 만족시킬 때, 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "역함수의 성질에 의하여 $f^{-1}(3)=1$은 $f(1)=3$과 같다.\n$f(1) = \\sqrt{2\\cdot 1 + a} - 1 = 3$이므로 $\\sqrt{2+a} = 4$이다.\n양변을 제곱하면 $2+a = 16$이므로 $a=14$이다.\n($x=1$일 때 근호 안이 $2+14=16\\ge 0$이므로 정의역 조건을 만족한다.)",
    "questionPlan": {
      "reason": "역함수의 함숫값 조건 $f^{-1}(3)=1$을 $f(1)=3$으로 바꾸어 무리함수의 상수 $a$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(1)=3$을 대입해 $\\sqrt{2+a}=4$에서 $a=14$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 함숫값 $f(c)$ 대입에서 역함수 함숫값 $f^{-1}(3)=1$ 조건으로 바꾸어 역함수의 성질을 먼저 적용하게 하였다.",
    "primaryMethod": "역함수의 성질 $f^{-1}(b)=a \\iff f(a)=b$를 이용해 $f(1)=3$으로 바꾼 뒤 대입한다.",
    "decisiveStep": "$f^{-1}(3)=1$을 $f(1)=3$으로 전환하여 역함수를 직접 구하지 않고 푸는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_PROPERTY"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.0,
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
    "category": "자릿수 제한이 있는 자연수의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "곱의 법칙"
    ],
    "content": "숫자 $0, 1, 2, 3, 4$가 각각 적힌 카드 $5$장이 있다. 이 중에서 서로 다른 $2$장을 뽑아 두 자리 자연수를 만들 때, 홀수의 개수는? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "두 자리 자연수가 홀수이려면 일의 자리 숫자가 홀수($1$ 또는 $3$)여야 하므로 일의 자리를 정하는 경우의 수는 $2$가지이다.\n십의 자리에는 $0$이 올 수 없고 일의 자리에 사용한 숫자도 사용할 수 없으므로, 남은 숫자 중 $0$을 제외한 $3$가지 중 하나를 선택해야 한다.\n따라서 구하는 홀수의 개수는 $2 \\times 3 = 6$개이다.",
    "questionPlan": {
      "reason": "0이 포함된 5장의 카드로 두 자리 홀수를 만드는 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일의 자리 홀수($1, 3$) 2가지와 십의 자리($0$ 제외 3가지)를 곱해 $6$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0이 없는 짝수 개수 문제에 숫자 $0$을 추가하고 홀수 조건으로 바꾸어 십의 자리 $0$ 제외 제한을 확인하게 하였다.",
    "primaryMethod": "제한 조건이 있는 일의 자리(홀수)를 먼저 정한 뒤, 십의 자리에서 $0$과 이미 쓴 숫자를 제외한다.",
    "decisiveStep": "십의 자리에 $0$이 올 수 없으므로 $4$가지가 아니라 $3$가지임을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LEADING_NONZERO"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "제한 조건이 있는 순열",
    "tags": [
      "수학(하)",
      "순열"
    ],
    "content": "이어달리기 선수 $6$명 중에서 $4$명을 뽑아 달리기 순서를 정할 때, 특정한 $1$명이 반드시 첫 번째 또는 마지막 주자로 달리는 모든 경우의 수는? [4점]",
    "choices": [
      "$60$",
      "$80$",
      "$100$",
      "$120$",
      "$140$"
    ],
    "answer": "④",
    "solution": "특정한 $1$명이 첫 번째 또는 마지막($4$번째) 주자 자리에 배정되는 경우의 수는 $2$가지이다.\n나머지 $3$개의 자리에 남은 $5$명 중 $3$명을 뽑아 순서대로 세우는 경우의 수는 ${}_5P_3 = 5 \\times 4 \\times 3 = 60$가지이다.\n따라서 구하는 모든 경우의 수는 $2 \\times 60 = 120$가지이다.",
    "questionPlan": {
      "reason": "특정 1명이 첫 번째 또는 마지막 자리에 고정될 때의 순열의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "특정 선수의 위치 $2$가지와 나머지 3자리 배열 ${}_5P_3=60$을 곱해 $120$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 ${}_6P_4$ 계산에서 특정 선수의 양 끝 고정 조건을 추가해 자리 제한 순열로 발전시켰다.",
    "primaryMethod": "특정한 $1$명의 위치를 먼저 정한 뒤($2$가지), 남은 $5$명 중 $3$명을 나머지 $3$자리에 순열로 배치한다.",
    "decisiveStep": "특정 $1$명이 이미 포함되므로 나머지 자리는 ${}_5P_3$으로 계산하는 단계이다.",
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.0,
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
    "category": "조합의 성질",
    "tags": [
      "수학(하)",
      "조합"
    ],
    "content": "등식 ${}_8C_2 + {}_8C_3 + {}_9C_4 = {}_{10}C_a$를 만족시키는 모든 자연수 $a$의 값의 합은? [4점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "조합의 성질 ${}_nC_r + {}_nC_{r-1} = {}_{n+1}C_r$을 연속하여 적용하면\n${}_8C_2 + {}_8C_3 = {}_9C_3$이고,\n${}_9C_3 + {}_9C_4 = {}_{10}C_4$이다.\n따라서 ${}_{10}C_a = {}_{10}C_4$이다.\n조합의 대칭성 ${}_nC_r = {}_nC_{n-r}$에 의하여 $a=4$ 또는 $a = 10-4 = 6$이다.\n그러므로 모든 자연수 $a$의 값의 합은 $4 + 6 = 10$이다.",
    "questionPlan": {
      "reason": "조합의 합 성질을 두 번 연쇄 적용한 뒤 대칭성으로 모든 자연수 해의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_8C_2+{}_8C_3={}_9C_3$, ${}_9C_3+{}_9C_4={}_{10}C_4$로부터 $a=4, 6$을 모두 찾는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개별 등식 2개 계산에서 연쇄 합 공식 적용과 ${}_nC_r={}_nC_{n-r}$의 두 해를 모두 찾는 발문으로 발전시켰다.",
    "primaryMethod": "조합의 성질 ${}_nC_r + {}_nC_{r-1} = {}_{n+1}C_r$을 두 번 적용하고 ${}_{10}C_4 = {}_{10}C_6$을 찾는다.",
    "decisiveStep": "$a=4$뿐 아니라 ${}_{10}C_4 = {}_{10}C_6$에서 $a=6$도 해가 됨을 놓치지 않는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMB_IDENTITY"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-128",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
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
    "category": "유리함수와 역함수의 일치 조건",
    "tags": [
      "수학(하)",
      "유리함수",
      "역함수"
    ],
    "content": "유리함수 $f(x)=\\dfrac{ax-1}{x+b}$의 그래프가 점 $(3, 5)$를 지나고, $f(x)=f^{-1}(x)$가 성립할 때, 상수 $a, b$에 대하여 $a-b$의 값은? [4점]",
    "choices": [
      "$4$",
      "$2$",
      "$0$",
      "$-2$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "유리함수 $f(x)=\\dfrac{ax-1}{x+b}$의 역함수는 $f^{-1}(x)=\\dfrac{-bx-1}{x-a}$이다.\n$f(x)=f^{-1}(x)$가 성립하려면 $b=-a$여야 한다. (즉 두 점근선의 교점 $(-b, a)$가 직선 $y=x$ 위에 있어야 한다.)\n한편 그래프가 점 $(3, 5)$를 지나므로 $b=-a$를 대입하면\n$\\dfrac{3a-1}{3-a} = 5 \\implies 3a-1 = 15-5a \\implies 8a=16 \\implies a=2$이다.\n따라서 $b = -2$이므로 $a-b = 2 - (-2) = 4$이다.",
    "questionPlan": {
      "reason": "유리함수가 자기 자신의 역함수와 같을 조건($f=f^{-1}$)과 지나는 한 점으로 계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f=f^{-1}$에서 $b=-a$를 얻고 $(3, 5)$를 대입해 $a=2, b=-2$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 역함수 식 구하기에서 $f=f^{-1}$ 조건(점근선 교점이 $y=x$ 위)과 지나는 점 대입을 결합한 구조로 진화시켰다.",
    "primaryMethod": "유리함수가 자기 자신의 역함수와 같으면 점근선의 교점 $(-b, a)$가 직선 $y=x$ 위에 있음을 이용한다.",
    "decisiveStep": "$f=f^{-1}$로부터 $b=-a$를 먼저 이끌어내어 미지수를 하나로 줄이는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SELF_INVERSE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "부분분수 분해와 유리식의 합",
    "tags": [
      "수학(하)",
      "유리식",
      "소거"
    ],
    "content": "함수 $f(x)=4x^2-1$에 대하여 $\\dfrac{1}{f(1)}+\\dfrac{1}{f(2)}+\\dfrac{1}{f(3)}+\\cdots+\\dfrac{1}{f(15)}$의 값은? [4점]",
    "choices": [
      "$\\dfrac{13}{31}$",
      "$\\dfrac{14}{31}$",
      "$\\dfrac{15}{32}$",
      "$\\dfrac{15}{31}$",
      "$\\dfrac{16}{31}$"
    ],
    "answer": "④",
    "solution": "$f(k) = 4k^2-1 = (2k-1)(2k+1)$이므로 부분분수로 분해하면\n$\\dfrac{1}{f(k)} = \\dfrac{1}{(2k-1)(2k+1)} = \\dfrac{1}{2}\\left(\\dfrac{1}{2k-1} - \\dfrac{1}{2k+1}\\right)$이다.\n$k=1$부터 $15$까지 차례로 대입하여 더하면\n$\\sum_{k=1}^{15} \\dfrac{1}{f(k)} = \\dfrac{1}{2}\\left\\{\\left(1-\\dfrac{1}{3}\\right)+\\left(\\dfrac{1}{3}-\\dfrac{1}{5}\\right)+\\cdots+\\left(\\dfrac{1}{29}-\\dfrac{1}{31}\\right)\\right\\}$\n$= \\dfrac{1}{2}\\left(1 - \\dfrac{1}{31}\\right) = \\dfrac{1}{2}\\times \\dfrac{30}{31} = \\dfrac{15}{31}$이다.",
    "questionPlan": {
      "reason": "합차 공식으로 인수분해되는 유리식의 역수 합을 부분분수 분해로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\frac{1}{(2k-1)(2k+1)} = \\frac{1}{2}(\\frac{1}{2k-1}-\\frac{1}{2k+1})$로 분해해 소거한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차이가 $1$인 연속 정수 인수분해에서 차이가 $2$인 홀수 인수분해($4x^2-1$)로 바꾸어 앞 계수 $\\frac{1}{2}$ 처리를 확인하게 하였다.",
    "primaryMethod": "$4k^2-1=(2k-1)(2k+1)$로 인수분해한 뒤 부분분수 공식의 $\\dfrac{1}{B-A}=\\dfrac{1}{2}$을 곱해 연속 소거한다.",
    "decisiveStep": "분모 두 인수의 차 $(2k+1)-(2k-1)=2$에 의해 앞에 $\\dfrac{1}{2}$이 붙는 것을 빠뜨리지 않는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TELESCOPING"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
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
    "content": "무리함수 $f(x)=\\sqrt{4x-11}+2$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 만나는 서로 다른 두 점을 $\\mathrm{A, B}$라 하자. 선분 $\\mathrm{AB}$의 중점의 좌표를 $(p, q)$, 선분 $\\mathrm{AB}$의 길이를 $d$라 할 때, $p+q+d^2$의 값은? [4.2점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "함수 $f(x)=\\sqrt{4x-11}+2$는 정의역 $\\left\\{x\\,\\middle|\\,x\\ge \\dfrac{11}{4}\\right\\}$에서 증가하는 함수이므로, 역함수와의 교점 $\\mathrm{A, B}$는 직선 $y=x$ 위에 있다.\n$\\sqrt{4x-11}+2 = x$에서 $\\sqrt{4x-11} = x-2$ ($x\\ge 2$)의 양변을 제곱하면\n$4x-11 = x^2-4x+4 \\implies x^2-8x+15 = (x-3)(x-5) = 0$이다.\n두 해 $x=3, 5$는 모두 $x\\ge \\dfrac{11}{4}$ 및 $x\\ge 2$를 만족하므로 두 교점은 $(3, 3)$, $(5, 5)$이다.\n따라서 선분 $\\mathrm{AB}$의 중점은 $(p, q) = (4, 4)$이고,\n$d = \\sqrt{(5-3)^2+(5-3)^2} = 2\\sqrt{2}$이므로 $d^2 = 8$이다.\n그러므로 $p+q+d^2 = 4 + 4 + 8 = 16$이다.",
    "questionPlan": {
      "reason": "무리함수와 역함수의 두 교점으로부터 선분 $\\mathrm{AB}$의 중점과 길이를 함께 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y=x$와의 교점 $(3, 3), (5, 5)$를 구해 중점 $(4, 4)$와 거리 $d=2\\sqrt{2}$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$ 기울기($m=1$)를 묻는 대신 일차계수 $4$인 무리함수의 두 교점 중점 $(p, q)$와 거리 제곱 $d^2$을 함께 구하게 하였다.",
    "primaryMethod": "증가하는 무리함수와 역함수의 교점이 $y=x$ 위에 있음을 이용해 두 교점을 구하고 중점과 거리를 계산한다.",
    "decisiveStep": "방정식 $x^2-8x+15=0$의 두 근 $3, 5$가 정의역 $x\\ge \\dfrac{11}{4}$ 안에 모두 들어감을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_ON_YEQX"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 평행이동과 점대칭",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭",
      "평행이동"
    ],
    "content": "유리함수 $y=f(x)=\\dfrac{ax+b}{x+c}$의 그래프를 $x$축 방향으로 $-1$만큼, $y$축 방향으로 $-4$만큼 평행이동하면 원점에 대하여 대칭인 그래프가 된다. 원래 함수 $y=f(x)$의 그래프가 점 $(2, 6)$을 지날 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.2점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "④",
    "solution": "평행이동한 그래프가 원점 $(0, 0)$에 대하여 대칭이므로, 원래 유리함수 $y=f(x)$의 그래프의 대칭점(두 점근선의 교점)은 $(1, 4)$이다.\n$f(x)=\\dfrac{ax+b}{x+c}$의 두 점근선은 $x=-c$, $y=a$이므로 $-c=1 \\implies c=-1$, $a=4$이다.\n즉 $f(x)=\\dfrac{4x+b}{x-1}$이고, 이 그래프가 점 $(2, 6)$을 지나므로\n$f(2) = \\dfrac{8+b}{2-1} = 6 \\implies b=-2$이다.\n따라서 $a+b+c = 4 + (-2) + (-1) = 1$이다.",
    "questionPlan": {
      "reason": "평행이동 후 원점 대칭이 된다는 조건으로부터 원래 유리함수의 점근선 교점을 역추적하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동의 역으로 대칭점 $(1, 4)$를 구해 $c=-1, a=4$를 얻고 $(2, 6)$으로 $b=-2$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수방정식 $f(2-x)+f(2+x)=6$ 표현을 평행이동 후 원점 대칭 표현으로 전환해 대칭점 $(1, 4)$를 해석하게 하였다.",
    "primaryMethod": "평행이동 후 원점 대칭이 되려면 원래 점근선의 교점이 $(1, 4)$여야 함을 이용해 $a, c$를 먼저 정한다.",
    "decisiveStep": "$-1, -4$ 평행이동 후 원점 대칭 $\\iff$ 원래 점근선 교점 $(1, 4)$임을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-109",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "category": "조 나누기와 분배",
    "tags": [
      "수학(하)",
      "조합",
      "순열"
    ],
    "content": "서로 다른 공 $5$개를 서로 다른 $3$개의 상자 $\\mathrm{A, B, C}$에 남김없이 나누어 넣을 때, 빈 상자가 없도록 넣는 모든 방법의 수는? [4.2점]",
    "choices": [
      "$90$",
      "$110$",
      "$120$",
      "$140$",
      "$150$"
    ],
    "answer": "⑤",
    "solution": "공 $5$개를 빈 상자 없이 $3$개의 묶음으로 나누는 방법은 $(3, 1, 1)$ 또는 $(2, 2, 1)$이다.\n(i) $(3, 1, 1)$로 나누어 $3$개의 상자에 배분하는 경우:\n조를 나누는 방법은 ${}_5C_3 \\times {}_2C_1 \\times {}_1C_1 \\times \\dfrac{1}{2!} = 10$가지이고, $3$개 상자에 배분하는 방법은 $3! = 6$가지이므로 $10 \\times 6 = 60$가지이다.\n(ii) $(2, 2, 1)$로 나누어 $3$개의 상자에 배분하는 경우:\n조를 나누는 방법은 ${}_5C_2 \\times {}_3C_2 \\times {}_1C_1 \\times \\dfrac{1}{2!} = 15$가지이고, $3$개 상자에 배분하는 방법은 $3! = 6$가지이므로 $15 \\times 6 = 90$가지이다.\n따라서 구하는 모든 방법의 수는 $60 + 90 = 150$가지이다.",
    "questionPlan": {
      "reason": "서로 다른 5개의 공을 서로 다른 3개의 상자에 빈 상자 없이 나누어 담는 분할·분배 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "개수 분할 $(3, 1, 1)$과 $(2, 2, 1)$로 조를 나눈 뒤 $3!$을 곱해 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빈 상자 개수를 직접 지정해 상자를 먼저 고르는 대신, 3개 상자에 빈 상자 없이 두 가지 분할 $(3,1,1)$과 $(2,2,1)$을 모두 세게 하였다.",
    "primaryMethod": "공 $5$개를 $3$개 묶음으로 분할하는 $(3, 1, 1)$과 $(2, 2, 1)$의 조 나누기 수에 $3!$을 곱해 더한다.",
    "decisiveStep": "같은 크기의 묶음이 $2$개 있을 때 \\dfrac{1}{2!}로 중복을 나눈 뒤 상자 배분 $3!$을 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NO_EMPTY_BOX"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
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
    "category": "이웃·비이웃 순열의 비교",
    "tags": [
      "수학(하)",
      "순열",
      "조합",
      "이웃"
    ],
    "content": "남학생 $4$명과 여학생 $n$명($n\\ge 4$)이 일렬로 줄을 설 때, 남학생끼리 서로 이웃하지 않도록 서는 경우의 수가 남학생 $4$명이 모두 이웃하여 서는 경우의 수의 $5$배이다. 자연수 $n$의 값은? [4.2점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "남학생 $4$명이 모두 이웃하여 서는 경우의 수는 남학생 $4$명을 하나로 묶어 여학생 $n$명과 함께 배열하므로 $4! \\cdot (n+1)!$이다.\n한편 남학생끼리 서로 이웃하지 않도록 서는 경우의 수는 여학생 $n$명을 먼저 세우고($n!$), 그 사이와 양 끝 $n+1$개의 자리 중 $4$자리에 남학생 $4$명을 세우므로 $n! \\cdot {}_{n+1}P_4 = \\dfrac{n!\\cdot (n+1)!}{(n-3)!}$이다.\n조건에 의하여\n$\\dfrac{n!\\cdot (n+1)!}{(n-3)!} = 5 \\cdot 4! \\cdot (n+1)!$\n양변을 $(n+1)!$로 나누고 정리하면\n$\\dfrac{n(n-1)(n-2)}{4!} = 5 \\implies {}_nC_3 \\cdot \\dfrac{3!}{4!} = 5 \\implies \\dfrac{{}_nC_3}{4} = 5 \\implies {}_nC_3 = 20$이다.\n$\\dfrac{n(n-1)(n-2)}{6} = 20 \\implies n(n-1)(n-2) = 120 = 6\\times 5\\times 4$이므로 $n = 6$이다.",
    "questionPlan": {
      "reason": "남학생 비이웃 배열 수와 남학생 전체 이웃 배열 수의 비율로부터 여학생 수 $n$을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$n!\\cdot {}_{n+1}P_4 = 5\\cdot 4!\\cdot (n+1)!$을 약분해 {}_nC_3 = 20에서 $n=6$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여학생 양 끝 조건에서 남학생 비이웃 조건으로 바꾸어 팩토리얼 약분 후 삼차방정식 ${}_nC_3=20$을 풀게 하였다.",
    "primaryMethod": "비이웃 순열 $n!\\cdot {}_{n+1}P_4$와 이웃 순열 $4!(n+1)!$의 비를 세워 $(n+1)!$을 약분한다.",
    "decisiveStep": "식 정리 후 $n(n-1)(n-2)=120$을 만족하는 자연수 $n=6$을 찾는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT",
      "COND_ADJACENT"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
    "category": "제한 조건이 있는 나열",
    "tags": [
      "수학(하)",
      "순열",
      "수형도"
    ],
    "content": "주머니 속에 서로 다른 사탕 $4$개와 서로 같은 초콜릿 $2$개가 있다. 이 주머니에서 다음 조건을 만족시키면서 $6$개의 간식을 차례로 모두 꺼내는 방법의 수는? [4.4점]<br>(가) 초콜릿은 연속하여 꺼내지 않는다.<br>(나) 사탕은 $2$개까지만 연속하여 꺼낼 수 있다.",
    "choices": [
      "$96$",
      "$120$",
      "$144$",
      "$168$",
      "$192$"
    ],
    "answer": "②",
    "solution": "초콜릿($\\mathrm{C}$) $2$개가 연속하지 않으므로 두 초콜릿 사이에는 반드시 $1$개 이상의 사탕($\\mathrm{S}$)이 들어가야 한다.\n두 초콜릿의 앞, 사이, 뒤에 놓이는 사탕의 개수를 각각 $a, b, c$라 하면 $a+b+c=4$이고, 조건 (가)에 의해 $b\\ge 1$, 조건 (나)에 의해 $0\\le a\\le 2$, $1\\le b\\le 2$, $0\\le c\\le 2$이다.\n가능한 순서쌍 $(a, b, c)$를 나누면 다음과 같다.\n(i) $b=1$일 때: $a+c=3$이므로 $(a, c) = (1, 2), (2, 1)$의 $2$가지이다.\n(ii) $b=2$일 때: $a+c=2$이므로 $(a, c) = (0, 2), (1, 1), (2, 0)$의 $3$가지이다.\n따라서 초콜릿과 사탕의 자리 배치 유형은 모두 $2 + 3 = 5$가지이다.\n각 유형마다 사탕 $4$개는 서로 다르므로 사탕을 배정하는 방법은 $4! = 24$가지이고, 초콜릿 $2$개는 서로 같으므로 $1$가지이다.\n그러므로 구하는 방법의 수는 $5 \\times 24 = 120$가지이다.",
    "questionPlan": {
      "reason": "서로 다른 사탕 4개와 같은 초콜릿 2개를 모두 꺼낼 때 연속 제한 조건을 만족하는 배열 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "초콜릿 앞·중간·뒤 사탕 개수 $(a, b, c)$의 가능한 5가지 틀에 서로 다른 사탕 $4!$을 배정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개만 꺼내는 부분 선택에서 $6$개 모두 꺼내기로 바꾸어 초콜릿 사이·양 끝의 사탕 개수 분할 $(a, b, c)$을 정확히 세게 하였다.",
    "primaryMethod": "초콜릿 $2$개 사이의 사탕 개수 $b\\in\\{1, 2\\}$로 분류해 가능한 배치 틀을 구한 뒤 서로 다른 사탕 $4!$을 곱한다.",
    "decisiveStep": "조건 (나)로 인해 $b=1, 2$일 때만 $(a, c)$가 존재함을 확인해 배치 틀 $5$가지를 빠짐없이 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT",
      "COND_MAX_RUN"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수와 직선의 위치 관계",
    "tags": [
      "수학(하)",
      "유리함수",
      "집합",
      "판별식"
    ],
    "content": "두 집합 $A=\\left\\{(x, y)\\,\\middle|\\,y=\\dfrac{2x-5}{x-1},\\;x\\ge 2\\right\\}$, $B=\\{(x, y)\\mid y=mx\\}$에 대하여 $A\\cap B\\ne \\varnothing$일 때, 실수 $m$의 값의 범위는? [4.4점]",
    "choices": [
      "$-1\\le m\\le 8-2\\sqrt{15}$",
      "$-\\dfrac{1}{2}\\le m\\le 8-2\\sqrt{15}$",
      "$-\\dfrac{1}{2}< m\\le 8-2\\sqrt{15}$",
      "$0\\le m\\le 8-2\\sqrt{15}$",
      "$-\\dfrac{1}{2}\\le m\\le 8+2\\sqrt{15}$"
    ],
    "answer": "②",
    "solution": "집합 $A$의 그래프는 $y = \\dfrac{2x-5}{x-1} = 2 - \\dfrac{3}{x-1}$ ($x\\ge 2$)이므로 시작점 $(2, -1)$에서 출발하여 $x$가 커질수록 증가하며 점근선 $y=2$에 가까워진다.\n직선 $y=mx$는 항상 원점 $(0, 0)$을 지난다.\n(i) 직선이 시작점 $(2, -1)$을 지날 때: $-1 = 2m \\implies m = -\\dfrac{1}{2}$이다.\n$m < -\\dfrac{1}{2}$이면 $x\\ge 2$에서 $mx < -1 \\le y$이므로 만나지 않는다.\n$-\\dfrac{1}{2} \\le m \\le 0$이면 $x=2$에서 직선이 $(2, -1)$ 위쪽에 있거나 지나고, $x\\to\\infty$일 때 $mx\\le 0 < 2$이므로 반드시 한 점에서 만난다.\n(ii) $m > 0$일 때: $\\dfrac{2x-5}{x-1} = mx$를 정리하면 $mx^2 - (m+2)x + 5 = 0$이다.\n이 이차방정식이 $x\\ge 2$에서 실근을 가지려면 판별식 $D = (m+2)^2 - 20m = m^2 - 16m + 4 \\ge 0$이어야 하므로 $m \\le 8-2\\sqrt{15}$ 또는 $m \\ge 8+2\\sqrt{15}$이다.\n그런데 $x=2$에서 좌변이 $4m-2m-4+5=2m+1>0$이고 대칭축 $\\dfrac{m+2}{2m}$이 $2$ 이상이려면 $m+2\\ge 4m \\implies m\\le \\dfrac{2}{3}$여야 한다.\n$8+2\\sqrt{15} > \\dfrac{2}{3}$일 때는 두 근이 모두 $2$보다 작아 해가 없으므로, $0 < m \\le 8-2\\sqrt{15}$만 가능하다.\n따라서 $A\\cap B\\ne \\varnothing$인 $m$의 범위는 $-\\dfrac{1}{2}\\le m\\le 8-2\\sqrt{15}$이다.",
    "questionPlan": {
      "reason": "정의역이 제한된 유리함수와 원점을 지나는 직선이 만날 실수 $m$의 범위를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경계점 $(2, -1)$ 기울기 $-\\frac{1}{2}$과 접선 조건 $D=0$ 및 대칭축 $x\\ge 2$ 조건을 함께 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 유리함수 교집합 공집합($A\\cap B=\\varnothing$)에서 $x\\ge 2$ 정의역 제한 유리함수와의 교점 존재($A\\cap B\\ne\\varnothing$) 및 대칭축 경계 판별로 진화시켰다.",
    "primaryMethod": "경계점 $(2, -1)$을 지나는 기울기와 접하는 기울기($D=0$)를 구한 뒤, 이차방정식의 대칭축이 $x\\ge 2$에 속하는지 확인한다.",
    "decisiveStep": "$D\\ge 0$에서 나온 두 범위 중 $m\\ge 8+2\\sqrt{15}$는 대칭축이 $2$보다 작아 $x\\ge 2$에 근이 없음을 걸러내는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_QUAD_AXIS"
    ],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICT",
      "COND_TANGENT"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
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
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "영역 색칠하기",
    "tags": [
      "수학(하)",
      "경우의 수",
      "도형"
    ],
    "content": "다음 그림과 같이 $6$개의 영역 $\\mathrm{A, B, C, D, E, F}$로 나누어진 연을 서로 다른 $4$가지 색의 일부 또는 전부를 사용하여 색칠하려고 한다. 인접한 영역은 서로 다른 색을 칠할 때, 색칠하는 모든 경우의 수는? (단, 각 영역에는 한 가지 색만 칠한다.) [4.4점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 240\" width=\"220\" height=\"240\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"110,16 24,96 110,226 196,96\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.8\"/><line x1=\"52\" y1=\"70\" x2=\"168\" y2=\"70\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"41\" y1=\"122\" x2=\"179\" y2=\"122\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"75\" y1=\"174\" x2=\"145\" y2=\"174\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"110\" y1=\"70\" x2=\"110\" y2=\"174\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"110\" y=\"54\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">A</text><text x=\"76\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">B</text><text x=\"144\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">C</text><text x=\"82\" y=\"153\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">D</text><text x=\"138\" y=\"153\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">E</text><text x=\"110\" y=\"200\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#222\">F</text></svg>",
    "choices": [
      "$240$",
      "$288$",
      "$312$",
      "$336$",
      "$384$"
    ],
    "answer": "④",
    "solution": "위쪽 세 영역 $\\mathrm{A, B, C}$는 서로 모두 인접해 있으므로\n$\\mathrm{A}$에 $4$가지, $\\mathrm{B}$에 $3$가지, $\\mathrm{C}$에 $2$가지를 칠할 수 있어 $4\\times 3\\times 2 = 24$가지이다.\n이제 $\\mathrm{B, C}$의 색이 서로 다르게 정해진 상태에서 아래쪽 세 영역 $\\mathrm{D, E, F}$를 칠하자.\n$\\mathrm{D}$는 $\\mathrm{B}$와 다른 색이므로 $3$가지 색을 칠할 수 있는데, 이를 $\\mathrm{C}$와 같은 색인지 여부로 나눈다.\n(i) $\\mathrm{D}$가 $\\mathrm{C}$와 같은 색인 경우 ($1$가지):\n$\\mathrm{E}$는 $\\mathrm{C(=D)}$와 다른 색이면 되므로 $3$가지이고, $\\mathrm{F}$는 $\\mathrm{D}$와 $\\mathrm{E}$의 두 색과 달라야 하므로 $2$가지이다. 따라서 $1\\times 3\\times 2 = 6$가지이다.\n(ii) $\\mathrm{D}$가 $\\mathrm{C}$와 다른 색인 경우 ($2$가지):\n$\\mathrm{E}$는 $\\mathrm{C}$와 $\\mathrm{D}$의 두 색과 달라야 하므로 $2$가지이고, $\\mathrm{F}$는 $\\mathrm{D}$와 $\\mathrm{E}$의 두 색과 달라야 하므로 $2$가지이다. 따라서 $2\\times 2\\times 2 = 8$가지이다.\n그러므로 아래쪽 세 영역을 칠하는 방법은 $6 + 8 = 14$가지이고, 구하는 전체 경우의 수는 $24 \\times 14 = 336$가지이다.",
    "questionPlan": {
      "reason": "6개 영역이 분할된 가오리연 도형에서 인접 영역 색칠 경우의 수를 분류하여 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "위쪽 삼각형 $\\mathrm{A, B, C}$를 $24$가지로 칠한 뒤 $\\mathrm{D}$가 $\\mathrm{C}$와 같을 때와 다를 때로 나누어 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원래의 원+사각형 혼합 6영역에서 위·아래 대칭형 가오리연 6영역($\\mathrm{A\\sim F}$)으로 도형 인접 구조를 바꾸어 $\\mathrm{D}$와 $\\mathrm{C}$의 색 일치 여부를 분류하게 하였다.",
    "primaryMethod": "서로 인접한 $\\mathrm{A, B, C}$를 먼저 칠한 뒤, $\\mathrm{D}$의 색이 $\\mathrm{C}$와 같은 경우와 다른 경우로 나누어 $\\mathrm{E, F}$를 칠한다.",
    "decisiveStep": "$\\mathrm{E}$의 선택지가 $\\mathrm{C}$와 $\\mathrm{D}$의 색이 같은지 다른지에 따라 $3$가지와 $2$가지로 갈림을 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJ_DIFF_COLOR"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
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
    "points": 4.4,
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
    "category": "유리함수와 일차함수의 부등식",
    "tags": [
      "수학(하)",
      "유리함수",
      "부등식"
    ],
    "content": "$2\\le x\\le 5$인 모든 실수 $x$에 대하여 부등식<br>$$ax+3 \\le \\dfrac{3x+1}{x-1} \\le bx+3$$<br>이 항상 성립할 때, 실수 $a$의 최댓값을 $M$, 실수 $b$의 최솟값을 $m$이라 하자. $M+m$의 값은? [4.4점]",
    "choices": [
      "$\\dfrac{7}{5}$",
      "$\\dfrac{8}{5}$",
      "$\\dfrac{9}{5}$",
      "$2$",
      "$\\dfrac{11}{5}$"
    ],
    "answer": "⑤",
    "solution": "유리식을 표준형으로 변형하면 $\\dfrac{3x+1}{x-1} = 3 + \\dfrac{4}{x-1}$이다.\n주어진 부등식의 각 변에서 $3$을 빼면\n$ax \\le \\dfrac{4}{x-1} \\le bx$이다.\n$2\\le x\\le 5$에서 $x>0$이므로 양변을 $x$로 나누면\n$a \\le \\dfrac{4}{x(x-1)} \\le b$이다.\n$2\\le x\\le 5$에서 분모 $x(x-1)$은 $x$가 증가할수록 커지므로(양수), $\\dfrac{4}{x(x-1)}$은 감소한다.\n따라서 구간 $[2, 5]$에서 $\\dfrac{4}{x(x-1)}$의 최댓값은 $x=2$일 때 $\\dfrac{4}{2\\cdot 1} = 2$이고, 최솟값은 $x=5$일 때 $\\dfrac{4}{5\\cdot 4} = \\dfrac{1}{5}$이다.\n그러므로 $a\\le \\dfrac{1}{5}$에서 $M = \\dfrac{1}{5}$, $b\\ge 2$에서 $m = 2$이고,\n$M+m = \\dfrac{1}{5} + 2 = \\dfrac{11}{5}$이다.",
    "questionPlan": {
      "reason": "닫힌구간에서 유리함수를 위아래로 끼워 넣는 두 일차함수의 기울기 최댓값과 최솟값의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양변에서 $3$을 빼고 $x>0$으로 나누어 $a\\le \\frac{4}{x(x-1)}\\le b$의 최솟값·최댓값을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식으로 조이는 부등식에서 직선 $kx+3$으로 조이는 구조로 바꾸어, $x>0$ 나눗셈을 통해 $\\frac{4}{x(x-1)}$의 단조감소로 풀게 하였다.",
    "primaryMethod": "유리식을 $3+\\dfrac{4}{x-1}$로 고쳐 상수 $3$을 소거한 뒤 $x>0$으로 나누어 $\\dfrac{4}{x(x-1)}$의 최댓값과 최솟값을 구한다.",
    "decisiveStep": "부등식 양변에서 $3$을 뺀 뒤 $x>0$으로 나누어 $a, b$를 분리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTERVAL_ALL_X"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-113",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": null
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "좌석 배치와 이웃·비이웃 순열",
    "tags": [
      "수학(하)",
      "순열",
      "조합",
      "이웃",
      "도형"
    ],
    "content": "여학생 $2$명과 남학생 $3$명이 함께 독서실에 등록하려고 한다. 다음 그림과 같이 일렬로 놓인 $9$개의 좌석 중 이미 예약된 좌석($4, 7$번)을 제외한 남은 $7$개의 좌석($1, 2, 3, 5, 6, 8, 9$번)에 자리를 배정할 때, 여학생끼리는 이웃하고 남학생끼리는 서로 이웃하지 않도록 배정하는 모든 방법의 수는? [4.5점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 74\" width=\"310\" height=\"74\" style=\"display:block;margin:10px auto;background:#fff;\"><rect x=\"12\" y=\"22\" width=\"28\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><text x=\"26\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#222\">1</text><rect x=\"44\" y=\"22\" width=\"28\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><text x=\"58\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#222\">2</text><rect x=\"76\" y=\"22\" width=\"28\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><text x=\"90\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#222\">3</text><rect x=\"108\" y=\"22\" width=\"28\" height=\"32\" rx=\"4\" fill=\"#d1d5db\" stroke=\"#6b7280\" stroke-width=\"1.5\"/><line x1=\"114\" y1=\"28\" x2=\"130\" y2=\"48\" stroke=\"#6b7280\" stroke-width=\"1.5\"/><line x1=\"130\" y1=\"28\" x2=\"114\" y2=\"48\" stroke=\"#6b7280\" stroke-width=\"1.5\"/><rect x=\"140\" y=\"22\" width=\"28\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><text x=\"154\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#222\">5</text><rect x=\"172\" y=\"22\" width=\"28\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><text x=\"186\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#222\">6</text><rect x=\"204\" y=\"22\" width=\"28\" height=\"32\" rx=\"4\" fill=\"#d1d5db\" stroke=\"#6b7280\" stroke-width=\"1.5\"/><line x1=\"210\" y1=\"28\" x2=\"226\" y2=\"48\" stroke=\"#6b7280\" stroke-width=\"1.5\"/><line x1=\"226\" y1=\"28\" x2=\"210\" y2=\"48\" stroke=\"#6b7280\" stroke-width=\"1.5\"/><rect x=\"236\" y=\"22\" width=\"28\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><text x=\"250\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#222\">8</text><rect x=\"268\" y=\"22\" width=\"28\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#1a5fb4\" stroke-width=\"1.5\"/><text x=\"282\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#222\">9</text><text x=\"155\" y=\"14\" text-anchor=\"middle\" font-size=\"11\" fill=\"#444\">남은 좌석: 1, 2, 3, 5, 6, 8, 9 (×는 이미 예약된 좌석)</text></svg>",
    "choices": [
      "$144$",
      "$168$",
      "$192$",
      "$216$",
      "$240$"
    ],
    "answer": "①",
    "solution": "남은 좌석은 연속된 $3$석 $\\{1, 2, 3\\}$, 연속된 $2$석 $\\{5, 6\\}$, 연속된 $2$석 $\\{8, 9\\}$의 세 묶음으로 나뉘어 있다.\n여학생 $2$명이 서로 이웃하여 앉을 수 있는 좌석쌍은 $(1, 2)$, $(2, 3)$, $(5, 6)$, $(8, 9)$의 $4$가지이다.\n각 경우에 대하여 남학생 $3$명이 서로 이웃하지 않도록 좌석 $3$개를 고르는 경우의 수를 세자.\n(i) 여학생이 $(1, 2)$ 또는 $(2, 3)$에 앉는 경우:\n남은 좌석은 단독 $1$석($3$번 또는 $1$번)과 연속된 $2$석 $\\{5, 6\\}$, $\\{8, 9\\}$이다. 남학생 $3$명이 이웃하지 않으려면 단독 $1$석을 반드시 택하고, $\\{5, 6\\}$에서 $1$석, $\\{{8, 9\\}}$에서 $1$석을 택해야 하므로 각각 $1\\times 2\\times 2 = 4$가지이다.\n(ii) 여학생이 $(5, 6)$ 또는 $(8, 9)$에 앉는 경우:\n남은 좌석은 $\\{1, 2, 3\\}$과 나머지 연속된 $2$석(예: $\\{8, 9\\}$)이다. 남학생 $3$명이 이웃하지 않으려면 $\\{1, 2, 3\\}$에서 양 끝 $1, 3$번 $2$석을 반드시 택하고, 나머지 $2$석 묶음에서 $1$석을 택해야 하므로 각각 $1\\times 2 = 2$가지이다.\n따라서 좌석 조합의 수는 $4 + 4 + 2 + 2 = 12$가지이고, 여학생 $2$명과 남학생 $3$명을 각 자리에 배열하는 방법은 $2!\\times 3! = 12$가지이므로\n구하는 모든 방법의 수는 $12 \\times 12 = 144$가지이다.",
    "questionPlan": {
      "reason": "예약된 좌석으로 끊어진 7개 좌석 블록에 여학생 2명 이웃, 남학생 3명 비이웃 조건으로 배정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "여학생 이웃 쌍 4가지 각각에 대해 남은 좌석에서 남학생 비이웃 3좌석 선택 수($4+4+2+2=12$)를 구해 $2!3!$을 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남학생 2명·여학생 3명 구성을 여학생 2명 이웃·남학생 3명 비이웃으로 바꾸고 좌석 블록 구조를 $\\{1,2,3\\}, \\{5,6\\}, \\{8,9\\}$로 재설계하였다.",
    "primaryMethod": "이웃한 여학생 좌석쌍 $4$가지로 케이스를 나눈 뒤, 각 경우마다 남은 블록에서 남학생 $3$명이 비이웃으로 앉을 좌석 수를 센다.",
    "decisiveStep": "예약된 $4, 7$번 좌석이 블록을 분리하므로 서로 다른 블록의 좌석($3$번과 $5$번 등)은 이웃하지 않음을 반영하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJACENT",
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "유리함수와 무리함수의 교점",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "교점"
    ],
    "content": "유리함수 $y=\\dfrac{3x}{x-2}$의 그래프와 무리함수 $y=\\sqrt{x-2t}-t$의 그래프가 서로 다른 두 점에서 만날 때, 실수 $t$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $2M-3m$의 값은? [4.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "유리함수 $y = \\dfrac{3x}{x-2} = 3 + \\dfrac{6}{x-2}$의 점근선은 $x=2$, $y=3$이고, $x<2$ 구간과 $x>2$ 구간에서 각각 감소한다.\n무리함수 $y=\\sqrt{x-2t}-t$의 시작점은 $(2t, -t)$이며, $x\\ge 2t$에서 증가하여 $x\\to\\infty$일 때 $y\\to\\infty$이다.\n(i) $2t \\ge 2$ 즉 $t \\ge 1$인 경우: 무리함수는 $x\\ge 2$ 구간에만 그려지므로 $x<2$의 유리함수와 만나지 않으며, $x>2$의 감소하는 유리함수와는 오직 $1$개의 점에서만 만난다.\n(ii) $2t < 2$ 즉 $t < 1$인 경우: $x>2$ 구간에서는 증가하는 무리함수와 감소하는 유리함수가 항상 $1$개의 점에서 만난다.\n따라서 전체 교점이 $2$개가 되려면 $x<2$ 구간에서 감소하는 유리함수와 증가하는 무리함수가 만나야 하며, 이는 무리함수의 시작점 $(2t, -t)$가 $x<2$인 유리함수 그래프 위 또는 아래쪽에 있을 때이다.\n즉 $-t \\le \\dfrac{3(2t)}{2t-2} = \\dfrac{3t}{t-1}$이 성립해야 한다.\n$t<1$이므로 $t-1 < 0$이고, 양변에 $t-1$을 곱하면 부등호 방향이 바뀌어\n$-t(t-1) \\ge 3t \\implies -t^2 + t \\ge 3t \\implies t^2 + 2t \\le 0 \\implies -2 \\le t \\le 0$이다.\n따라서 최댓값 $M=0$, 최솟값 $m=-2$이므로 $2M-3m = 0 - 3(-2) = 6$이다.",
    "questionPlan": {
      "reason": "점근선 $x=2$인 유리함수와 시작점이 직선 $x+2y=0$ 위를 움직이는 무리함수가 두 점에서 만날 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x>2$에서 항상 1개 교점이 생기므로 $x<2$에서 1개 교점이 생길 조건 $-t \\le \\frac{3t}{t-1}$ ($t<1$)을 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 $x=2$ 유리함수로 그래프 영역을 옮기고 무리함수 시작점 $(2t, -t)$의 경계 부등식 $-2\\le t\\le 0$을 도출하게 하였다.",
    "primaryMethod": "$x>2$ 구간에서 교점이 $1$개 고정됨을 파악한 뒤, $x<2$ 구간에서 시작점 $(2t, -t)$가 유리함수 그래프 아래에 있을 조건을 세운다.",
    "decisiveStep": "$t<1$이므로 분모 $t-1<0$을 곱할 때 부등호 방향이 반대로 바뀌어 $-2\\le t\\le 0$이 됨을 처리하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_IRRATIONAL_MIX"
    ],
    "conditionKeys": [
      "COND_MOVING_VERTEX",
      "COND_TWO_INTERSECTIONS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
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
    "category": "이차함수와 무리함수의 교점",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "판별식"
    ],
    "content": "[단답형 1] 두 집합 $A=\\left\\{(x, y)\\,\\middle|\\,y=\\dfrac{x^2+n}{10},\\;x\\ge 0\\right\\}$, $B=\\left\\{(x, y)\\,\\middle|\\,y=\\sqrt{10x-n}\\right\\}$에 대하여 $n(A\\cap B)=2$가 되도록 하는 자연수 $n$의 개수를 구하시오. [4점]",
    "choices": [],
    "answer": "$24$",
    "solution": "두 함수 $y=\\dfrac{x^2+n}{10}$ ($x\\ge 0$)과 $y=\\sqrt{10x-n}$은 서로 역함수 관계이고, 모두 정의역에서 증가하는 함수이다.\n따라서 두 그래프의 교점은 직선 $y=x$ 위에 있다.\n$\\dfrac{x^2+n}{10} = x$에서 $x^2 - 10x + n = 0$이다.\n$n(A\\cap B)=2$가 되려면 이 이차방정식이 $x\\ge 0$에서 서로 다른 두 실근을 가져야 한다.\n두 근의 합이 $10>0$이고 두 근의 곱이 $n>0$이므로, 판별식 $\\dfrac{D}{4} = 25 - n > 0$만 성립하면 두 근 모두 양수가 된다.\n따라서 $n < 25$이고, 이를 만족하는 자연수 $n$은 $1, 2, \\cdots, 24$로 모두 $24$개이다.",
    "questionPlan": {
      "reason": "서로 역함수인 이차함수와 무리함수가 서로 다른 두 점에서 만나도록 하는 자연수 $n$의 개수를 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x^2-10x+n=0$이 $x\\ge 0$에서 서로 다른 두 실근을 가질 조건 $25-n>0$에서 $n<25$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접하는 단일 교점($n(A\\cap B)=1$) 값을 구하는 문항에서 두 교점($n(A\\cap B)=2$)을 만족하는 자연수 개수로 목표를 전환하였다.",
    "primaryMethod": "두 함수가 서로 역함수임을 파악해 $y=x$와의 교점 방정식 $x^2-10x+n=0$에 판별식 $D>0$을 적용한다.",
    "decisiveStep": "두 근의 합 $10>0$과 곱 $n>0$이 이미 양수이므로 $D>0$만으로 두 근 모두 $x\\ge 0$에 속함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_ON_YEQX",
      "COND_TWO_INTERSECTIONS"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "category": "직선으로 만들어지는 삼각형의 개수",
    "tags": [
      "수학(하)",
      "조합",
      "도형"
    ],
    "content": "[단답형 2] 평면 위에 서로 다른 $10$개의 직선이 있다. 이 중에서 $3$개의 직선은 서로 평행하고, 다른 $4$개의 직선은 한 점 $\\mathrm{P}$에서 만난다. 그 외에는 어느 두 직선도 평행하지 않고 어느 세 직선도 한 점에서 만나지 않을 때, 이 $10$개의 직선으로 만들어지는 삼각형의 개수를 구하시오. (단, 평행한 $3$개의 직선 중 어느 것도 점 $\\mathrm{P}$를 지나지 않는다.) [5점]",
    "choices": [],
    "answer": "$94$",
    "solution": "$10$개의 직선 중에서 서로 다른 $3$개의 직선을 택하는 모든 경우의 수는 ${}_{10}C_3 = \\dfrac{10\\times 9\\times 8}{3\\times 2\\times 1} = 120$가지이다.\n이 중에서 삼각형이 만들어지지 않는 경우는 다음의 두 가지이다.\n(i) 평행한 $3$개의 직선 중에서 $2$개 이상을 택하면 삼각형이 만들어지지 않으므로\n${}_3C_2 \\times {}_7C_1 + {}_3C_3 = 3\\times 7 + 1 = 22$가지이다.\n(ii) 한 점 $\\mathrm{P}$에서 만나는 $4$개의 직선 중 $3$개를 택하는 경우:\n${}_4C_3 = 4$가지이다.\n(참고: 평행한 직선들은 서로 만나지 않으므로 $\\mathrm{P}$를 지나는 직선들과 겹쳐 삼각형이 안 되는 추가 경우는 없다.)\n따라서 구하는 삼각형의 개수는 $120 - 22 - 4 = 94$이다.",
    "questionPlan": {
      "reason": "평행한 직선 3개와 한 점 P에서 만나는 직선 4개가 함께 있을 때 만들어지는 삼각형의 개수를 여사건으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 ${}_{10}C_3=120$에서 평행직선 2개 이상 선택($22$)과 한 점 공선 3직선 선택($4$)을 뺀다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 직선 조건만 있던 원문에서 '평행 3직선 + 한 점 P 교차 4직선'의 복합 예외 조건으로 확장하였다.",
    "primaryMethod": "전체 ${}_{10}C_3$에서 평행한 $3$개 직선 중 $2$개 이상을 뽑는 경우와 한 점 $\\mathrm{P}$에서 만나는 $4$개 중 $3$개를 뽑는 경우를 뺀다.",
    "decisiveStep": "평행한 직선은 $3$개를 모두 뽑을 때뿐 아니라 $2$개만 뽑고 다른 $1$개를 뽑아도 삼각형이 되지 않음을 빼먹지 않는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PARALLEL_LINES",
      "COND_CONCURRENT_LINES"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-131",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합의 원소의 합과 순서쌍의 개수",
    "tags": [
      "수학(하)",
      "집합",
      "여집합",
      "조합"
    ],
    "content": "[서술형 1] 전체집합 $U=\\{x\\mid x\\text{는 } 8\\text{ 이하의 자연수}\\}$의 두 부분집합 $A, B$가 다음 조건을 만족시킨다.<br>(가) 집합 $A^C\\cap B^C$의 모든 원소의 합은 집합 $(A-B)\\cup(B-A)$의 모든 원소의 합의 $2$배이다.<br>(나) $n(A\\cap B)=1$<br>$3\\le n(A\\cup B)\\le 4$일 때, 두 집합 $A, B$의 순서쌍 $(A, B)$의 개수를 구하고 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$64$",
    "solution": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$의 모든 원소의 합은 $\\dfrac{8\\times 9}{2} = 36$이다.\n$A\\cap B = \\{x\\}$라 두고, $A\\cup B$의 모든 원소의 합을 $S$라 하자.\n그러면 $(A\\cup B)^C = A^C\\cap B^C$의 모든 원소의 합은 $36 - S$이고, $(A-B)\\cup(B-A) = (A\\cup B) - (A\\cap B)$의 모든 원소의 합은 $S - x$이다.\n조건 (가)에 의하여\n$36 - S = 2(S - x) \\implies 3S = 36 + 2x \\implies 2x = 3(S - 12)$이다.\n따라서 $x$는 $3$의 배수여야 하므로 $x = 3$ 또는 $x = 6$이다.\n(i) $x=3$일 때: $S = 14$이므로 $(A-B)\\cup(B-A)$의 원소의 합은 $14 - 3 = 11$이다.\n$n(A\\cup B)=3$이면 $U-\\{3\\}$에서 합이 $11$인 $2$원소 집합은 $\\{4, 7\\}, \\{5, 6\\}$의 $2$개이고, 각 원소를 $A-B$ 또는 $B-A$에 배정하는 방법은 $2^2=4$가지이므로 $2\\times 4 = 8$개이다.\n$n(A\\cup B)=4$이면 $U-\\{3\\}$에서 합이 $11$인 $3$원소 집합은 $\\{1, 2, 8\\}, \\{1, 4, 6\\}, \\{2, 4, 5\\}$의 $3$개이고, 배정 방법은 $2^3=8$가지이므로 $3\\times 8 = 24$개이다.\n(ii) $x=6$일 때: $S = 16$이므로 $(A-B)\\cup(B-A)$의 원소의 합은 $16 - 6 = 10$이다.\n$n(A\\cup B)=3$이면 $U-\\{6\\}$에서 합이 $10$인 $2$원소 집합은 $\\{2, 8\\}, \\{3, 7\\}$의 $2$개이므로 $2\\times 4 = 8$개이다.\n$n(A\\cup B)=4$이면 $U-\\{6\\}$에서 합이 $10$인 $3$원소 집합은 $\\{1, 2, 7\\}, \\{1, 4, 5\\}, \\{2, 3, 5\\}$의 $3$개이므로 $3\\times 8 = 24$개이다.\n따라서 구하는 순서쌍 $(A, B)$의 개수는 $8 + 24 + 8 + 24 = 64$이다.",
    "questionPlan": {
      "reason": "여집합의 원소 합과 대칭차집합의 원소 합 비율로부터 교집합 원소의 배수 조건을 유도해 순서쌍을 세는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$3S = 36+2x$에서 $x\\in\\{3, 6\\}$을 유도하고 $n(A\\cup B)=3, 4$일 때의 대칭차집합 조합과 $2^{k}$ 배정을 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합 $U=\\{1..8\\}$과 원소 합 $2$배 조건으로 재설계하여 $3S=36+2x$에서 교집합 원소 $x$가 $3$의 배수임을 직접 도출하게 하였다.",
    "primaryMethod": "$A\\cap B=\\{x\\}$, $A\\cup B$의 합을 $S$로 두어 $3S=36+2x$에서 $x\\in\\{3, 6\\}$을 얻은 뒤, 대칭차집합의 원소 조합마다 $2^{n(A\\cup B)-1}$을 곱한다.",
    "decisiveStep": "부정방정식 $2x=3(S-12)$로부터 교집합의 원소 $x$가 $3$의 배수($3$ 또는 $6$)임을 이끌어내는 단계이다.",
    "crossConceptKeys": [
      "CC_SET_COUNT_PERM"
    ],
    "conditionKeys": [
      "COND_ELEMENT_SUM",
      "COND_PAIR_COUNT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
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
    "points": 10.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수의 대칭성과 접하는 원",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭",
      "원"
    ],
    "content": "[서술형 2] 유리함수 $f(x)=\\dfrac{ax+b}{x+c}$의 그래프가 두 직선 $y=x+1$, $y=-x+5$에 대하여 대칭이고 점 $(3, 5)$를 지난다. 함수 $y=f(x)$의 그래프와 접점의 $x$좌표가 양수인 서로 다른 두 점에서 접하는 원이 있다. $4$보다 큰 양수 $k$에 대하여 점 $(2, 3)$과 원의 중심 사이의 거리가 $k$이고 중심이 두 대칭축 중 하나 위에 있으며 중심의 $x$좌표가 $2$보다 큰 두 원의 넓이를 큰 것부터 각각 $g(k)$, $h(k)$라 할 때, $g(5)+h(5)$의 값을 구하고 그 과정을 서술하시오. (단, $a, b, c$는 상수이다.) [10점]",
    "choices": [],
    "answer": "$25\\pi$",
    "solution": "두 대칭축 $y=x+1$과 $y=-x+5$의 교점은 $x+1=-x+5 \\implies x=2, y=3$이므로 점근선의 교점은 $(2, 3)$이다.\n따라서 $c=-2$, $a=3$이고, $f(x)=3+\\dfrac{b+6}{x-2}$이다.\n그래프가 점 $(3, 5)$를 지나므로 $3+\\dfrac{b+6}{1}=5 \\implies b=-4$이고, 즉 $y-3 = \\dfrac{2}{x-2}$이다.\n$X=x-2$, $Y=y-3$으로 평행이동하면 쌍곡선 $XY=2$가 되고, 점 $(2, 3)$은 원점 $(0, 0)$이 된다.\n두 대칭축 $Y=X$와 $Y=-X$ 위에서 원점과의 거리가 $k$인 중심은 $p=\\dfrac{k}{\\sqrt{2}}$ ($k>4\\implies p>2\\sqrt{2}$)일 때 $(p, p)$와 $(p, -p)$이다.\n(i) 중심이 $(p, p)$인 원: 쌍곡선 $XY=2$ 위의 점 $(X, Y)$까지 거리의 제곱은\n$d_1^2 = (X-p)^2+(Y-p)^2 = X^2+Y^2-2p(X+Y)+2p^2 = (X+Y)^2-4-2p(X+Y)+2p^2 = (X+Y-p)^2 + p^2 - 4 \\ge p^2 - 4$.\n반지름 제곱이 $r_1^2 = p^2-4$일 때 $X+Y=p, XY=2$ 즉 $X^2-pX+2=0$에서 $D=p^2-8>0$이므로 양의 $X$ 두 개($x=X+2>0$)에서 접한다.\n(ii) 중심이 $(p, -p)$인 원: 거리의 제곱은\n$d_2^2 = (X-p)^2+(Y+p)^2 = (X-Y)^2+4-2p(X-Y)+2p^2 = (X-Y-p)^2 + p^2 + 4 \\ge p^2 + 4$.\n반지름 제곱이 $r_2^2 = p^2+4$일 때 $X-Y=p, XY=2$ 즉 $X^2-pX-2=0$에서 두 근 중 작은 근 $X_- = \\dfrac{p-\\sqrt{p^2+8}}{2} = \\dfrac{-4}{p+\\sqrt{p^2+8}} > -1$ ($\\because p>2\\sqrt{2}$일 때 $p+\\sqrt{p^2+8}>2\\sqrt{2}+4>4$)이므로 두 접점 모두 $x=X+2>1>0$이다.\n따라서 $g(k) = \\pi(p^2+4)$, $h(k) = \\pi(p^2-4)$이다.\n$k=5$일 때 $p^2 = \\dfrac{k^2}{2} = \\dfrac{25}{2}$이므로\n$g(5)+h(5) = \\pi(p^2+4) + \\pi(p^2-4) = 2\\pi p^2 = 2\\pi \\cdot \\dfrac{25}{2} = 25\\pi$이다.",
    "questionPlan": {
      "reason": "유리함수의 두 대칭축과 접하는 두 원의 반지름을 평행이동 및 완전제곱식으로 유도해 넓이의 합 $g(5)+h(5)$를 구하는 고난도 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$XY=2$로 옮겨 중심 $(p, p), (p, -p)$에 대한 거리 최솟값 $r_1^2=p^2-4, r_2^2=p^2+4$를 구한 뒤 $k=5$에서 $2\\pi p^2=25\\pi$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점을 $(2, 3)$으로 옮겨 $XY=2$ 곡선으로 바꾸고, 넓이 차($g-h$) 대신 실제 거리 $k=5$에 의존하는 넓이 합 $g(5)+h(5)$를 구하게 하였다.",
    "primaryMethod": "대칭축 교점 $(2, 3)$을 원점으로 평행이동해 $XY=2$로 만든 뒤, 대칭축 위 중심 $(p, \\pm p)$에서 곡선까지 거리의 제곱을 완전제곱식으로 최소화한다.",
    "decisiveStep": "두 중심 $(p, p), (p, -p)$에서 $XY=2$까지 거리 최솟값의 제곱이 각각 $p^2-4, p^2+4$이고 $x=X+2>0$ 조건을 모두 만족함을 보이는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_CIRCLE_SYM"
    ],
    "conditionKeys": [
      "COND_SYMMETRY",
      "COND_TANGENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  }
];
