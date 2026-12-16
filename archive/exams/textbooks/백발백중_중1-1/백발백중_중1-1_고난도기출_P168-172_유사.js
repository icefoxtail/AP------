window.examTitle = "백발백중 중1-1 중간 고난도 기출문제 P168-172 유사";
window.examDisplayTitle = "2022 개정 백발백중 중1-1 중간 고난도 기출문제 P168-172 유사 20문항";
window.examMeta = {
  "stem": "백발백중_중1-1_고난도기출_P168-172_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "2022 개정 100발100중 중등수학 기출 1-1 중간 [본문].pdf",
  "sourcePdfFileId": "1dQzyPeS2uM_ZHbUaRbjPb3hOMwkzw89E",
  "pageRange": "P168-172",
  "grade": "중1",
  "subject": "중1 수학",
  "curriculum": "2022",
  "questionCount": 20,
  "generatedAt": "2026-12-12"
};
window.questionBank = [
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-01",
    "subUnitKey": "M1-01-GCD_LCM",
    "conceptClusterKey": "M1-01-GCD_LCM",
    "category": "최대공약수와 최소공배수",
    "crossConceptKeys": [],
    "conditionKeys": [
      "연산정의_최대공약수최소공배수"
    ],
    "integrationPattern": "새로 정의된 최대공약수·최소공배수 연산을 순서대로 계산하기",
    "id": 1,
    "sourceQid": "P168-고난도09",
    "sourceLocation": "P168 고난도 #09",
    "displayNo": 1,
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "최대공약수",
      "최소공배수",
      "자연수"
    ],
    "content": "두 자연수 $a$, $b$에 대하여 $a \\triangle b$는 두 자연수의 최대공약수를, $a \\nabla b$는 두 자연수의 최소공배수를 나타낸다고 할 때, $(84 \\triangle 60) \\nabla 45$의 값은?",
    "choices": [
      "$120$",
      "$150$",
      "$180$",
      "$240$",
      "$360$"
    ],
    "answer": "③",
    "solution": "$84 = 2^2 \\times 3 \\times 7$, $60 = 2^2 \\times 3 \\times 5$이므로 $84 \\triangle 60 = 2^2 \\times 3 = 12$이다.\n$45 = 3^2 \\times 5$이므로 $12 \\nabla 45 = 2^2 \\times 3^2 \\times 5 = 180$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 기호 연산의 정의를 파악해 최대공약수와 최소공배수를 연속 계산하는 문항",
    "primaryMethod": "괄호 안의 최대공약수(84△60=12)를 먼저 구한 뒤 45와의 최소공배수 구하기",
    "decisiveStep": "12▽45 = 180 산출",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-122",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-01",
    "subUnitKey": "M1-01-GCD_LCM",
    "conceptClusterKey": "M1-01-GCD_LCM",
    "category": "최대공약수와 최소공배수",
    "crossConceptKeys": [],
    "conditionKeys": [
      "세수최소공배수_제곱수지수"
    ],
    "integrationPattern": "세 수의 최소공배수가 제곱수가 되도록 미지 지수 a, b 결정하기",
    "id": 2,
    "sourceQid": "P168-고난도10",
    "sourceLocation": "P168 고난도 #10",
    "displayNo": 2,
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "variationType": "CONDITION",
    "tags": [
      "최소공배수",
      "지수",
      "거듭제곱",
      "자연수"
    ],
    "content": "세 자연수 $2^5 \\times 3$, $2^a \\times 3^2 \\times 7$, $2^2 \\times 5^b \\times 7^2$의 최소공배수가 어떤 자연수의 제곱이 되도록 하는 가장 작은 자연수 $a$, $b$에 대하여 $a \\times b$의 값은?",
    "choices": [
      "$12$",
      "$6$",
      "$8$",
      "$10$",
      "$16$"
    ],
    "answer": "①",
    "solution": "세 수의 최소공배수에서 각 소인수의 지수는 세 수에 나타난 지수 중 가장 큰 값이다.\n최소공배수가 어떤 자연수의 제곱이 되려면 모든 소인수의 지수가 짝수여야 한다.\n소인수 $2$의 최대 지수는 $5$ 이상이면서 짝수여야 하므로 가장 작은 자연수 $a = 6$이다.\n소인수 $5$의 지수 $b$는 짝수여야 하므로 가장 작은 자연수 $b = 2$이다. (소인수 $3$과 $7$의 최대 지수는 이미 $2$로 짝수이다.)\n따라서 $a \\times b = 6 \\times 2 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "최소공배수의 최대 지수 조건과 제곱수의 짝수 지수 조건을 결합한 문항",
    "primaryMethod": "소인수 2의 최대 지수가 5 이상 짝수(a=6), 소인수 5의 지수가 짝수(b=2)임을 판별하기",
    "decisiveStep": "a=6, b=2로 a×b=12 도출",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-123",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-01",
    "subUnitKey": "M1-01-GCD_LCM",
    "conceptClusterKey": "M1-01-GCD_LCM",
    "category": "최대공약수와 최소공배수",
    "crossConceptKeys": [],
    "conditionKeys": [
      "분모분자_최대최소공배수"
    ],
    "integrationPattern": "두 분수를 자연수로 만드는 분모 최댓값과 분자 최솟값의 합 구하기",
    "id": 3,
    "sourceQid": "P168-고난도11",
    "sourceLocation": "P168 고난도 #11",
    "displayNo": 3,
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "최대공약수",
      "최소공배수",
      "분수",
      "자연수"
    ],
    "content": "두 분수 $\\dfrac{48}{a}$, $\\dfrac{72}{a}$를 모두 자연수가 되도록 하는 자연수 $a$의 값 중에서 가장 큰 수를 $A$, 두 분수 $\\dfrac{b}{48}$, $\\dfrac{b}{72}$를 모두 자연수가 되도록 하는 자연수 $b$의 값 중에서 가장 작은 수를 $B$라 할 때, $A + B$의 값은?",
    "choices": [
      "$96$",
      "$120$",
      "$144$",
      "$156$",
      "$168$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{48}{a}$, $\\dfrac{72}{a}$가 모두 자연수가 되려면 $a$는 $48$과 $72$의 공약수여야 하므로 가장 큰 수 $A$는 $48$과 $72$의 최대공약수인 $24$이다.\n$\\dfrac{b}{48}$, $\\dfrac{b}{72}$가 모두 자연수가 되려면 $b$는 $48$과 $72$의 공배수여야 하므로 가장 작은 수 $B$는 $48$과 $72$의 최소공배수인 $144$이다.\n따라서 $A + B = 24 + 144 = 168$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "분모 조건은 공약수(GCD), 분자 조건은 공배수(LCM)로 연결해 합을 구하는 문항",
    "primaryMethod": "48과 72의 최대공약수 A=24와 최소공배수 B=144를 각각 구해 더하기",
    "decisiveStep": "24 + 144 = 168 산출",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-124",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-01",
    "subUnitKey": "M1-01-GCD_LCM",
    "conceptClusterKey": "M1-01-GCD_LCM",
    "category": "최대공약수와 최소공배수",
    "crossConceptKeys": [],
    "conditionKeys": [
      "두자리자연수_최대최소합"
    ],
    "integrationPattern": "최대공약수와 최소공배수가 주어진 두 자리 자연수 쌍의 합 모두 찾기",
    "id": 4,
    "sourceQid": "P168-고난도12",
    "sourceLocation": "P168 고난도 #12",
    "displayNo": 4,
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "variationType": "CONDITION",
    "tags": [
      "최대공약수",
      "최소공배수",
      "자연수"
    ],
    "content": "두 자리 자연수 $A$, $B$의 최대공약수가 $8$이고 최소공배수가 $240$일 때, $A + B$의 값이 될 수 있는 것을 모두 고르면? (정답 2개)",
    "choices": [
      "$88$",
      "$96$",
      "$104$",
      "$112$",
      "$136$"
    ],
    "answer": "①, ③",
    "solution": "$A = 8a$, $B = 8b$($a$, $b$는 서로소인 자연수, $a \\le b$)라 하면 최소공배수가 $8ab = 240$이므로 $ab = 30$이다.\n$ab = 30$인 서로소인 자연수 쌍 $(a,\\ b)$는 $(1,\\ 30)$, $(2,\\ 15)$, $(3,\\ 10)$, $(5,\\ 6)$이다.\n각각에 대하여 $(A,\\ B)$를 구하면 $(8,\\ 240)$, $(16,\\ 120)$, $(24,\\ 80)$, $(40,\\ 48)$이고, 이 중 $A$, $B$가 모두 두 자리 자연수인 경우는 $(24,\\ 80)$과 $(40,\\ 48)$이다.\n따라서 $A + B$는 $24 + 80 = 104$ 또는 $40 + 48 = 88$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "A=Ga, B=Gb 서로소 분해 후 두 자리 자연수 범위 조건으로 유효한 쌍을 걸러내는 문항",
    "primaryMethod": "ab=30인 서로소 쌍 4개 중 8a, 8b가 모두 두 자리인 쌍만 골라 합 구하기",
    "decisiveStep": "(24,80) 합 104와 (40,48) 합 88 선택",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-121",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-01",
    "subUnitKey": "M1-01-GCD_LCM",
    "conceptClusterKey": "M1-01-GCD_LCM",
    "category": "최대공약수와 최소공배수",
    "crossConceptKeys": [],
    "conditionKeys": [
      "운동장둘레_나무심기"
    ],
    "integrationPattern": "직사각형 운동장의 두 변에 일정한 간격으로 나무를 심을 때 추가 나무 수 구하기",
    "id": 5,
    "sourceQid": "P169-고난도13",
    "sourceLocation": "P169 고난도 #13",
    "displayNo": 5,
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "variationType": "CONTEXT",
    "tags": [
      "최대공약수",
      "자연수"
    ],
    "content": "가로의 길이가 $120\\text{ m}$, 세로의 길이가 $84\\text{ m}$인 직사각형 모양의 학교 운동장의 귀퉁이(왼쪽 위, 왼쪽 아래, 오른쪽 위)에 세 그루의 나무가 있다. 나무 사이의 간격이 모두 같도록 건물이 없는 왼쪽 변과 위쪽 변의 둘레에 나무를 심는데 나무를 되도록 적게 심으려고 한다. 이때 몇 그루의 나무를 더 심어야 하는가? (단, 건물의 둘레에는 나무를 심지 않는다.)",
    "choices": [
      "$12$그루",
      "$15$그루",
      "$17$그루",
      "$18$그루",
      "$20$그루"
    ],
    "answer": "②",
    "solution": "나무를 되도록 적게 심으려면 나무 사이의 간격이 최대여야 하므로 간격은 $120$과 $84$의 최대공약수인 $12\\text{ m}$이다.\n나무를 심는 두 변의 전체 길이는 $120 + 84 = 204(\\text{m})$이므로 구간 수는 $204 \\div 12 = 17$개이다.\n양 끝에 모두 나무가 있으므로 필요한 전체 나무는 $17 + 1 = 18$그루이고, 이미 세 그루가 심어져 있으므로 더 심어야 하는 나무는 $18 - 3 = 15$그루이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 변의 최대공약수 간격으로 구간 수를 구하고 양 끝+1 및 기식재 3그루 차감을 처리하는 문항",
    "primaryMethod": "120과 84의 최대공약수 12m 간격으로 전체 필요 그루 수(17+1)를 구한 뒤 3그루 빼기",
    "decisiveStep": "18 - 3 = 15그루 도출",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-125",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-01",
    "subUnitKey": "M1-01-GCD_LCM",
    "conceptClusterKey": "M1-01-GCD_LCM",
    "category": "최대공약수와 최소공배수",
    "crossConceptKeys": [],
    "conditionKeys": [
      "부족수1_최소공배수활용"
    ],
    "integrationPattern": "4, 6, 9로 나눈 나머지가 모두 1씩 부족한 학생 수 구하기",
    "id": 6,
    "sourceQid": "P169-고난도14",
    "sourceLocation": "P169 고난도 #14",
    "displayNo": 6,
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "variationType": "CONTEXT",
    "tags": [
      "최소공배수",
      "자연수"
    ],
    "content": "어느 중학교 $1$학년 수련회에 $130$명보다 많고 $160$명보다 적은 학생이 참여한다고 한다. 모둠의 학생 수가 모두 같도록 $4$명씩 배정하면 $3$명이 남고, $6$명씩 배정하면 $5$명이 남으며 $9$명씩 배정하면 $8$명이 남는다고 한다. 이 수련회에 참여한 학생 수는 $a$명이고 $7$명씩 배정하면 $b$명이 남는다고 할 때, $a + b$의 값은?",
    "choices": [
      "$143$",
      "$144$",
      "$145$",
      "$146$",
      "$147$"
    ],
    "answer": "④",
    "solution": "$4$명씩 배정하면 $3$명이 남고($1$명 부족), $6$명씩 배정하면 $5$명이 남고($1$명 부족), $9$명씩 배정하면 $8$명이 남으므로($1$명 부족) $a + 1$은 $4$, $6$, $9$의 공배수이다.\n$4$, $6$, $9$의 최소공배수는 $36$이므로 $130 < 36k - 1 < 160$을 만족시키는 자연수는 $k = 4$일 때 $a = 144 - 1 = 143$이다.\n$143 = 7 \\times 20 + 3$이므로 $7$명씩 배정하면 $b = 3$명이 남는다.\n따라서 $a + b = 143 + 3 = 146$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "나머지가 모두 나누는 수보다 1 작은 조건을 (공배수-1)로 변환해 범위 내 수를 찾는 문항",
    "primaryMethod": "학생 수+1이 4, 6, 9의 최소공배수 36의 배수임을 이용해 a=143을 구하고 7로 나눈 나머지 더하기",
    "decisiveStep": "143 + 3 = 146 산출",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-124",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-INTEGER_RATIONAL_NUMBER",
    "conceptClusterKey": "M1-02-INTEGER_RATIONAL_NUMBER",
    "category": "정수와 유리수의 뜻",
    "crossConceptKeys": [],
    "conditionKeys": [
      "위치차이_순서추론"
    ],
    "integrationPattern": "거리 조건과 중점 조건을 수직선에 대응시켜 5명의 순위 나열하기",
    "id": 7,
    "sourceQid": "P169-고난도15",
    "sourceLocation": "P169 고난도 #15",
    "displayNo": 7,
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "variationType": "CONTEXT",
    "tags": [
      "유리수",
      "대소비교"
    ],
    "content": "$A$, $B$, $C$, $D$, $E$ $5$명의 학생이 직선 도로를 따라 달리기를 하는데 어느 순간에서의 위치가 다음과 같았다. 이때 앞에 있는 학생부터 차례대로 나열하면?\n\n(가) $C$는 $A$보다 $2\\text{ m}$ 뒤에 있다.\n(나) $C$는 $B$보다 $9\\text{ m}$ 앞에 있다.\n(다) $D$는 $C$보다 $5\\text{ m}$ 뒤에 있다.\n(라) $E$는 맨 앞에 있는 학생과 맨 뒤에 있는 학생의 한가운데에 있다.",
    "choices": [
      "$A$, $C$, $E$, $D$, $B$",
      "$A$, $C$, $B$, $E$, $D$",
      "$A$, $D$, $E$, $B$, $C$",
      "$B$, $D$, $E$, $C$, $A$",
      "$C$, $A$, $E$, $D$, $B$"
    ],
    "answer": "①",
    "solution": "앞쪽을 양의 방향, $A$의 위치를 $0$이라 하면 각 학생의 위치는 다음과 같다.\n(가) $C$: $-2$, (나) $B$: $-2 - 9 = -11$, (다) $D$: $-2 - 5 = -7$\n맨 앞은 $A(0)$, 맨 뒤는 $B(-11)$이므로 (라)에서 $E$의 위치는 $\\dfrac{0 + (-11)}{2} = -5.5$이다.\n위치 값을 큰 수부터 나열하면 $0 > -2 > -5.5 > -7 > -11$이므로 앞부터 $A$, $C$, $E$, $D$, $B$ 순서이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "기준점 0을 잡아 5명의 상대 위치를 음수로 수치화해 순서를 정하는 문항",
    "primaryMethod": "A=0으로 두고 C=-2, B=-11, D=-7, 중점 E=-5.5로 좌표화해 비교하기",
    "decisiveStep": "0 > -2 > -5.5 > -7 > -11 순으로 A, C, E, D, B 확정",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-129",
    "problemTypeKey": "PT_M1_RATIONAL_VALUE_COMPARISON",
    "templateKey": "TPL_M1_RATIONAL_VALUE_COMPARISON_SIGNED_NUMBER_ORDER"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-INTEGER_RATIONAL_NUMBER",
    "conceptClusterKey": "M1-02-INTEGER_RATIONAL_NUMBER",
    "category": "정수와 유리수의 뜻",
    "crossConceptKeys": [],
    "conditionKeys": [
      "절댓값연산_중괄호"
    ],
    "integrationPattern": "절댓값 크고 작은 수 선택 연산을 괄호 순서대로 계산하기",
    "id": 8,
    "sourceQid": "P169-고난도16",
    "sourceLocation": "P169 고난도 #16",
    "displayNo": 8,
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "절댓값",
      "유리수",
      "분수",
      "대소비교"
    ],
    "content": "서로 다른 두 유리수 $a$, $b$에 대하여\n$a \\star b = (a,\\ b\\text{ 중 절댓값이 큰 수})$, $a \\heartsuit b = (a,\\ b\\text{ 중 절댓값이 작은 수})$\n라 할 때, $\\dfrac{4}{3} \\heartsuit \\left[\\left\\{\\left(-\\dfrac{7}{2}\\right) \\star \\dfrac{5}{6}\\right\\} \\heartsuit \\dfrac{2}{5}\\right]$의 값은?",
    "choices": [
      "$-\\dfrac{7}{2}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "③",
    "solution": "$\\left|-\\dfrac{7}{2}\\right| = 3.5 > \\left|\\dfrac{5}{6}\\right|$이므로 $\\left(-\\dfrac{7}{2}\\right) \\star \\dfrac{5}{6} = -\\dfrac{7}{2}$이다.\n$\\left|-\\dfrac{7}{2}\\right| = 3.5 > \\left|\\dfrac{2}{5}\\right| = 0.4$이므로 $\\left(-\\dfrac{7}{2}\\right) \\heartsuit \\dfrac{2}{5} = \\dfrac{2}{5}$이다.\n$\\left|\\dfrac{4}{3}\\right| > \\left|\\dfrac{2}{5}\\right|$이므로 $\\dfrac{4}{3} \\heartsuit \\dfrac{2}{5} = \\dfrac{2}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "소괄호·중괄호·대괄호 순으로 두 수의 절댓값 대소를 비교해 선택하는 문항",
    "primaryMethod": "안쪽 괄호부터 절댓값을 비교해 원래의 수(부호 포함)를 그대로 반환하기",
    "decisiveStep": "2/5를 최종 선택",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-131",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-INTEGER_RATIONAL_NUMBER",
    "conceptClusterKey": "M1-02-INTEGER_RATIONAL_NUMBER",
    "category": "정수와 유리수의 뜻",
    "crossConceptKeys": [],
    "conditionKeys": [
      "절댓값_수직선위치추론"
    ],
    "integrationPattern": "원점 기준 거리와 좌우 위치 조건으로 네 정수의 대소 관계 결정하기",
    "id": 9,
    "sourceQid": "P170-고난도17",
    "sourceLocation": "P170 고난도 #17",
    "displayNo": 9,
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "variationType": "CONDITION",
    "tags": [
      "정수",
      "절댓값",
      "대소비교"
    ],
    "content": "다음 조건을 모두 만족시키는 서로 다른 네 정수 $A$, $B$, $C$, $D$의 대소 관계를 부등호를 사용하여 나타내면?\n\n(가) $C$는 $B$보다 작다.\n(나) 수직선 위에서 $D$를 나타내는 점은 $A$를 나타내는 점의 오른쪽에 있다.\n(다) 수직선 위에서 $A$를 나타내는 점은 $C$를 나타내는 점보다 원점에 가깝다.\n(라) 수직선 위에서 $A$를 나타내는 점과 $D$를 나타내는 점은 원점에서 같은 거리에 있다.\n(마) $B$는 모든 정수 중에서 절댓값이 가장 작은 정수이다.",
    "choices": [
      "$A < B < C < D$",
      "$A < C < D < B$",
      "$B < D < C < A$",
      "$D < A < B < C$",
      "$C < A < B < D$"
    ],
    "answer": "⑤",
    "solution": "(마) 절댓값이 가장 작은 정수는 $0$이므로 $B = 0$이다.\n(가) $C < B = 0$이므로 $C$는 음수이다.\n(나), (라) $A$와 $D$는 원점에서 같은 거리에 있고 $D$가 $A$의 오른쪽에 있으므로 $A < 0 < D$이다.\n(다) $A$가 $C$보다 원점에 가까우므로 $|A| < |C|$이고, $A$, $C$ 모두 음수이므로 $C < A < 0$이다.\n따라서 네 정수의 대소 관계는 $C < A < B < D$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "절댓값 최소 조건(B=0)과 원점 대칭 조건으로 수직선 순서를 확정하는 문항",
    "primaryMethod": "B=0을 먼저 확정하고 (나),(라)로 A<0<D, (다)로 C<A<0 추론하기",
    "decisiveStep": "C < A < B < D 확정",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-129",
    "problemTypeKey": "PT_M1_RATIONAL_VALUE_COMPARISON",
    "templateKey": "TPL_M1_RATIONAL_VALUE_COMPARISON_SIGNED_NUMBER_ORDER"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "category": "정수와 유리수의 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "높이차이_최대최소차"
    ],
    "integrationPattern": "4개 건물의 높이 차 조건으로 가장 높은 건물과 낮은 건물의 차 구하기",
    "id": 10,
    "sourceQid": "P170-고난도18",
    "sourceLocation": "P170 고난도 #18",
    "displayNo": 10,
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "variationType": "CONTEXT",
    "tags": [
      "유리수",
      "분수",
      "대소비교",
      "사칙연산"
    ],
    "content": "다음은 $4$개의 건물 $A$, $B$, $C$, $D$의 높이에 대한 설명이다. 이때 가장 높은 건물과 가장 낮은 건물의 높이의 차는?\n\n(가) 건물 $A$는 건물 $B$보다 $\\dfrac{17}{3}\\text{ m}$ 높다.\n(나) 건물 $B$는 건물 $C$보다 $\\dfrac{9}{2}\\text{ m}$ 낮다.\n(다) 건물 $C$는 건물 $D$보다 $\\dfrac{23}{6}\\text{ m}$ 낮다.",
    "choices": [
      "$\\dfrac{17}{3}\\text{ m}$",
      "$\\dfrac{25}{3}\\text{ m}$",
      "$\\dfrac{23}{3}\\text{ m}$",
      "$9\\text{ m}$",
      "$10\\text{ m}$"
    ],
    "answer": "②",
    "solution": "건물 $B$의 높이를 기준 $0$으로 놓으면\n$A$: $+\\dfrac{17}{3} = +\\dfrac{34}{6}$, $C$: $+\\dfrac{9}{2} = +\\dfrac{27}{6}$, $D$: $+\\dfrac{27}{6} + \\dfrac{23}{6} = +\\dfrac{50}{6} = +\\dfrac{25}{3}$이다.\n가장 높은 건물은 $D$, 가장 낮은 건물은 $B$이므로 높이의 차는 $\\dfrac{25}{3}\\text{ m}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "기준 건물 B를 0으로 두고 분수 차이를 통분해 최고·최저 건물 차를 구하는 문항",
    "primaryMethod": "B=0을 기준으로 A, C, D의 상대 높이를 분모 6으로 통분해 비교하기",
    "decisiveStep": "D(25/3) - B(0) = 25/3 m 산출",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-134",
    "problemTypeKey": "PT_M1_RATIONAL_ARITHMETIC",
    "templateKey": "TPL_M1_RATIONAL_ARITHMETIC_MIXED_ORDER"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "category": "정수와 유리수의 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "다섯수중세수곱_극값합"
    ],
    "integrationPattern": "다섯 유리수에서 세 수 곱의 최댓값과 최솟값 합 구하기",
    "id": 11,
    "sourceQid": "P170-고난도19",
    "sourceLocation": "P170 고난도 #19",
    "displayNo": 11,
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "유리수",
      "최댓값",
      "최솟값",
      "부호"
    ],
    "content": "다섯 개의 유리수 $-3$, $\\dfrac{5}{2}$, $-\\dfrac{3}{4}$, $\\dfrac{8}{5}$, $-4$ 중에서 서로 다른 세 수를 뽑아 곱한 값 중 가장 큰 값을 $a$, 가장 작은 값을 $b$라 할 때, $a + b$의 값은?",
    "choices": [
      "$6$",
      "$10$",
      "$12$",
      "$14$",
      "$21$"
    ],
    "answer": "④",
    "solution": "세 수의 곱이 가장 큰 양수 $a$가 되려면 음수 $2$개와 양수 $1$개를 뽑아 절댓값이 가장 크게 만들어야 하므로\n$a = (-4) \\times (-3) \\times \\dfrac{5}{2} = 30$이다.\n세 수의 곱이 가장 작은 음수 $b$가 되려면 양수 $2$개와 음수 $1$개를 뽑거나 음수 $3$개를 뽑아야 한다.\n양수 $2$개와 음수 $1$개: $(-4) \\times \\dfrac{5}{2} \\times \\dfrac{8}{5} = -16$, 음수 $3$개: $(-4) \\times (-3) \\times \\left(-\\dfrac{3}{4}\\right) = -9$이므로 가장 작은 값 $b = -16$이다.\n따라서 $a + b = 30 + (-16) = 14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "양수 2개·음수 3개에서 세 수 곱의 최대·최소를 부호별로 나누어 비교하는 문항",
    "primaryMethod": "양수 최대(음2×양1=30)와 음수 최소(음1×양2=-16 vs 음3=-9) 비교하기",
    "decisiveStep": "30 + (-16) = 14 산출",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-135",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-INTEGER_RATIONAL_NUMBER",
    "conceptClusterKey": "M1-02-INTEGER_RATIONAL_NUMBER",
    "category": "정수와 유리수의 뜻",
    "crossConceptKeys": [],
    "conditionKeys": [
      "문자대소_여섯식정렬"
    ],
    "integrationPattern": "a>0, b<0, a+b<0 조건에서 여섯 문자식의 대소 순서 판별하기",
    "id": 12,
    "sourceQid": "P170-고난도20",
    "sourceLocation": "P170 고난도 #20",
    "displayNo": 12,
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "variationType": "CONDITION",
    "tags": [
      "유리수",
      "대소비교",
      "음수",
      "양수"
    ],
    "content": "두 유리수 $a$, $b$가 $a > 0$, $b < 0$, $a + b < 0$을 만족시킬 때, 다음 중 세 번째로 작은 수는?\n\n$$a, \\quad b, \\quad -a, \\quad -b, \\quad a - b, \\quad b - a$$",
    "choices": [
      "$-a$",
      "$a$",
      "$b$",
      "$-b$",
      "$a - b$"
    ],
    "answer": "①",
    "solution": "$a > 0$, $b < 0$이고 $a + b < 0$이므로 $|b| > |a|$이다. (예: $a = 1$, $b = -3$)\n여섯 수의 크기를 비교하면 $b - a < b < -a < 0 < a < -b < a - b$이다.\n따라서 세 번째로 작은 수는 $-a$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "a+b<0 조건에서 |b|>|a|를 이끌어 내어 여섯 수의 부등식 순서를 세우는 문항",
    "primaryMethod": "a+b<0으로부터 -a>b, -b>a임을 확인해 6개 식을 크기순으로 나열하기",
    "decisiveStep": "b-a < b < -a < a < -b < a-b에서 -a 확정",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-129",
    "problemTypeKey": "PT_M1_RATIONAL_VALUE_COMPARISON",
    "templateKey": "TPL_M1_RATIONAL_VALUE_COMPARISON_SIGNED_NUMBER_ORDER"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "category": "정수와 유리수의 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "세정수_부호추론"
    ],
    "integrationPattern": "나눗셈·곱셈·덧셈 부호 조건 세 개를 결합해 a, b, c 부호 결정하기",
    "id": 13,
    "sourceQid": "P171-고난도21",
    "sourceLocation": "P171 고난도 #21",
    "displayNo": 13,
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "variationType": "CONDITION",
    "tags": [
      "부호",
      "정수",
      "양수",
      "음수"
    ],
    "content": "세 정수 $a$, $b$, $c$에 대하여 $\\dfrac{a}{b} < 0$, $c \\times (b - a) > 0$, $b + c < 0$일 때, 다음 중 옳은 것은?",
    "choices": [
      "$a < 0,\\ b > 0,\\ c < 0$",
      "$a < 0,\\ b > 0,\\ c > 0$",
      "$a > 0,\\ b < 0,\\ c < 0$",
      "$a > 0,\\ b < 0,\\ c > 0$",
      "$a > 0,\\ b > 0,\\ c > 0$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{a}{b} < 0$이므로 $a$와 $b$는 서로 다른 부호이다.\n(i) $a < 0$, $b > 0$이면 $b - a > 0$이므로 $c \\times (b - a) > 0$에서 $c > 0$이 된다. 이때 $b > 0$, $c > 0$이면 $b + c > 0$이 되어 조건 $b + c < 0$에 모순이다.\n(ii) $a > 0$, $b < 0$이면 $b - a < 0$이므로 $c \\times (b - a) > 0$에서 $c < 0$이 된다. 이때 $b < 0$, $c < 0$이므로 $b + c < 0$을 만족한다.\n따라서 $a > 0$, $b < 0$, $c < 0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.89,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 부호 경우를 나누어 c의 부호를 결정한 뒤 합 조건(b+c<0)으로 모순을 제거하는 문항",
    "primaryMethod": "a<0, b>0 가정의 모순(b+c>0)을 보여 a>0, b<0, c<0을 유일 결정하기",
    "decisiveStep": "a>0, b<0, c<0 확정",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-135",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "category": "정수와 유리수의 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "분모별묶기_분수합"
    ],
    "integrationPattern": "분모가 같은 분수끼리 재배열하여 1부터 11까지 분수 합 계산하기",
    "id": 14,
    "sourceQid": "P171-고난도22",
    "sourceLocation": "P171 고난도 #22",
    "displayNo": 14,
    "sourceOrdinal": 22,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "분수",
      "교환법칙",
      "결합법칙",
      "유리수"
    ],
    "content": "다음을 계산하면?\n\n$$\\left(\\dfrac{1}{1} + \\dfrac{1}{2} + \\dfrac{1}{3} + \\cdots + \\dfrac{1}{11}\\right) + \\left(\\dfrac{2}{2} + \\dfrac{2}{3} + \\cdots + \\dfrac{2}{11}\\right) + \\cdots + \\left(\\dfrac{10}{10} + \\dfrac{10}{11}\\right) + \\dfrac{11}{11}$$",
    "choices": [
      "$38$",
      "$\\dfrac{77}{2}$",
      "$39$",
      "$\\dfrac{79}{2}$",
      "$40$"
    ],
    "answer": "②",
    "solution": "덧셈의 교환법칙과 결합법칙을 이용하여 분모가 같은 분수끼리 묶어 계산하면 다음과 같다.\n분모가 $1$인 항: $\\dfrac{1}{1} = 1$\n분모가 $2$인 항: $\\dfrac{1+2}{2} = \\dfrac{3}{2}$\n분모가 $3$인 항: $\\dfrac{1+2+3}{3} = 2$\n$\\vdots$\n분모가 $11$인 항: $\\dfrac{1+2+\\cdots+11}{11} = \\dfrac{66}{11} = 6$\n따라서 구하는 합은 $1 + \\dfrac{3}{2} + 2 + \\dfrac{5}{2} + \\cdots + 6 = \\dfrac{2 + 3 + 4 + \\cdots + 12}{2} = \\dfrac{77}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "분자가 아닌 분모가 같은 항끼리 묶어 0.5 간격의 등차 합으로 단순화하는 문항",
    "primaryMethod": "분모 k(1~11)별로 묶어 (1+2+…+k)/k = (k+1)/2 규칙을 이끌어 내기",
    "decisiveStep": "(2+3+…+12)/2 = 77/2 산출",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-134",
    "problemTypeKey": "PT_M1_RATIONAL_ARITHMETIC",
    "templateKey": "TPL_M1_RATIONAL_ARITHMETIC_MIXED_ORDER"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "category": "정수와 유리수의 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "양옆합규칙_주기수열"
    ],
    "integrationPattern": "가운데 수가 양옆 두 수의 합인 수열의 6주기성을 이용해 16번째 수 구하기",
    "id": 15,
    "sourceQid": "P171-고난도23",
    "sourceLocation": "P171 고난도 #23",
    "displayNo": 15,
    "sourceOrdinal": 23,
    "questionType": "객관식",
    "variationType": "CONDITION",
    "tags": [
      "정수",
      "사칙연산",
      "부호"
    ],
    "content": "$+2$, $-3$, $-5$에서 가운데에 있는 $-3$은 $+2$와 $-5$의 합이다. 이와 같은 규칙으로 다음과 같이 계속해서 수를 적어 나갈 때, $16$번째에 나오는 수는?\n\n$$+2, \\quad -3, \\quad -5, \\quad -2, \\quad +3, \\quad +5, \\quad \\cdots$$",
    "choices": [
      "$-5$",
      "$-3$",
      "$+2$",
      "$+3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "규칙에 따라 $7$번째 수부터 계속 구해 보면\n$7$번째 수: $5 - 3 = +2$, $8$번째 수: $2 - 5 = -3$, $\\cdots$\n따라서 $+2$, $-3$, $-5$, $-2$, $+3$, $+5$의 $6$개의 수가 차례대로 반복된다.\n$16 = 6 \\times 2 + 4$이므로 $16$번째에 나오는 수는 $4$번째 수와 같은 $-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이웃한 세 항의 합 규칙으로 수열을 전개해 6개 주기를 발견하는 문항",
    "primaryMethod": "7번째, 8번째 항을 직접 구해 6개 주기 반복을 확인하고 16÷6의 나머지(4) 적용하기",
    "decisiveStep": "4번째 수와 같은 -2 도출",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-134",
    "problemTypeKey": "PT_M1_RATIONAL_ARITHMETIC",
    "templateKey": "TPL_M1_RATIONAL_ARITHMETIC_MIXED_ORDER"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "category": "정수와 유리수의 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "절댓값순서_곱합조건"
    ],
    "integrationPattern": "절댓값 크기순과 곱·합 조건을 만족하는 세 정수 a, b, c 구하기",
    "id": 16,
    "sourceQid": "P171-고난도24",
    "sourceLocation": "P171 고난도 #24",
    "displayNo": 16,
    "sourceOrdinal": 24,
    "questionType": "객관식",
    "variationType": "CONDITION",
    "tags": [
      "절댓값",
      "정수",
      "부호",
      "사칙연산"
    ],
    "content": "세 정수 $a$, $b$, $c$에 대하여 다음 조건을 모두 만족시킬 때, $a + b - c$의 값은?\n\n(가) $|a| < |b| < |c|$   (나) $a \\times b \\times c = 24$   (다) $a + b + c = -11$",
    "choices": [
      "$-13$",
      "$-11$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "④",
    "solution": "조건 (나)에서 $a \\times b \\times c = 24 > 0$이고 (다)에서 $a + b + c = -11 < 0$이므로 세 정수 중 음수는 $2$개, 양수는 $1$개이다.\n조건 (가)를 만족시키는 $|a|$, $|b|$, $|c|$의 쌍은 $(1, 2, 12)$, $(1, 3, 8)$, $(1, 4, 6)$, $(2, 3, 4)$이다.\n이 중 음수 $2$개, 양수 $1$개로 합이 $-11$이 되는 경우는 $(-1) + 2 + (-12) = -11$뿐이므로 $a = -1$, $b = 2$, $c = -12$이다.\n따라서 $a + b - c = -1 + 2 - (-12) = 13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "곱의 부호와 합의 부호로 음수 2개·양수 1개를 판별한 뒤 24의 세 약수 분해를 탐색하는 문항",
    "primaryMethod": "24를 |a|<|b|<|c|인 세 자연수 곱 4가지로 분해해 합이 -11이 되는 부호 조합 찾기",
    "decisiveStep": "a=-1, b=2, c=-12에서 13 산출",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-135",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "category": "정수와 유리수의 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "거듭제곱혼합_네모역산"
    ],
    "integrationPattern": "거듭제곱과 중괄호가 포함된 등식에서 빈칸 □에 알맞은 유리수 역산하기",
    "id": 17,
    "sourceQid": "P172-고난도25",
    "sourceLocation": "P172 고난도 #25",
    "displayNo": 17,
    "sourceOrdinal": 25,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "거듭제곱",
      "유리수",
      "사칙연산",
      "역수"
    ],
    "content": "$\\left(-\\dfrac{1}{2}\\right)^3 \\div \\left(-\\dfrac{1}{4}\\right)^2 - \\square \\times \\left\\{(-3)^2 \\div \\dfrac{9}{4} + (-2)^2 \\times \\dfrac{7}{4}\\right\\} = \\dfrac{7}{2}$을 만족시키는 $\\square$ 안에 알맞은 수는?",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-1$",
      "$-\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "①",
    "solution": "앞의 나눗셈을 계산하면 $\\left(-\\dfrac{1}{8}\\right) \\div \\dfrac{1}{16} = \\left(-\\dfrac{1}{8}\\right) \\times 16 = -2$이다.\n중괄호 안을 계산하면 $9 \\times \\dfrac{4}{9} + 4 \\times \\dfrac{7}{4} = 4 + 7 = 11$이다.\n따라서 $-2 - \\square \\times 11 = \\dfrac{7}{2}$이므로 $\\square \\times 11 = -2 - \\dfrac{7}{2} = -\\dfrac{11}{2}$, 즉 $\\square = -\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "앞 항과 중괄호 항을 각각 정리한 뒤 등식 역산으로 □를 구하는 문항",
    "primaryMethod": "거듭제곱과 나눗셈을 먼저 계산해 -2 - 11×□ = 7/2 꼴로 단순화하기",
    "decisiveStep": "□ = -1/2 산출",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-139",
    "problemTypeKey": "PT_M1_RATIONAL_ARITHMETIC",
    "templateKey": "TPL_M1_RATIONAL_ARITHMETIC_MIXED_ORDER"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "category": "정수와 유리수의 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "대소비교_조건분기연산"
    ],
    "integrationPattern": "두 수의 대소에 따라 식이 달라지는 연산 △의 중첩 계산",
    "id": 18,
    "sourceQid": "P172-고난도26",
    "sourceLocation": "P172 고난도 #26",
    "displayNo": 18,
    "sourceOrdinal": 26,
    "questionType": "객관식",
    "variationType": "CONDITION",
    "tags": [
      "대소비교",
      "정수",
      "사칙연산",
      "부호"
    ],
    "content": "두 수 $x$, $y$에 대하여 기호 $\\triangle$를 다음과 같이 약속하자.\n$x > y$일 때 $x \\triangle y = x \\times y - x + y$,\\quad $x < y$일 때 $x \\triangle y = x \\times y + x - y$\n이때 $\\{(-4) \\triangle 2\\} \\triangle \\{4 \\triangle (-3)\\}$을 계산하면?",
    "choices": [
      "$251$",
      "$257$",
      "$261$",
      "$266$",
      "$271$"
    ],
    "answer": "③",
    "solution": "$-4 < 2$이므로 $(-4) \\triangle 2 = (-4) \\times 2 + (-4) - 2 = -8 - 4 - 2 = -14$이다.\n$4 > -3$이므로 $4 \\triangle (-3) = 4 \\times (-3) - 4 + (-3) = -12 - 4 - 3 = -19$이다.\n$-14 > -19$이므로 $(-14) \\triangle (-19) = (-14) \\times (-19) - (-14) + (-19) = 266 + 14 - 19 = 261$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.91,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "각 단계마다 두 수의 대소를 판별해 알맞은 정의식에 대입하는 문항",
    "primaryMethod": "세 번의 △ 연산마다 x>y인지 x<y인지 먼저 확인해 식 선택하기",
    "decisiveStep": "(-14)△(-19) = 261 산출",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-138",
    "problemTypeKey": "PT_M1_RATIONAL_ARITHMETIC",
    "templateKey": "TPL_M1_RATIONAL_ARITHMETIC_MIXED_ORDER"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-02",
    "subUnitKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M1-02-RATIONAL_NUMBER_OPERATIONS",
    "category": "정수와 유리수의 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "가위바위보_계단위치차"
    ],
    "integrationPattern": "승·패별 계단 이동 규칙과 승리 횟수 표로 두 사람의 거리 구하기",
    "id": 19,
    "sourceQid": "P172-고난도27",
    "sourceLocation": "P172 고난도 #27",
    "displayNo": 19,
    "sourceOrdinal": 27,
    "questionType": "객관식",
    "variationType": "CONTEXT",
    "tags": [
      "정수",
      "부호",
      "사칙연산"
    ],
    "content": "민수와 서연이가 계단에서 가위바위보를 하는데 가위로 이기면 $1$칸, 바위로 이기면 $2$칸, 보로 이기면 $3$칸 올라가고, 지면 $1$칸 내려가기로 하였다. 두 사람은 같은 위치에서 시작하고, $1$칸 올라가는 것을 $+1$, $1$칸 내려가는 것을 $-1$이라 하자. 가위바위보를 $10$번 하였을 때 두 사람이 이긴 횟수가 아래 표와 같다면, 두 사람이 떨어져 있는 계단 수는? (단, 계단의 칸은 오르내리기 충분하다.)\n\n| 이름 | 가위 | 바위 | 보 |\n| :---: | :---: | :---: | :---: |\n| 민수 | $2$ | $3$ | $1$ |\n| 서연 | $1$ | $1$ | $1$ |",
    "choices": [
      "$6$칸",
      "$8$칸",
      "$9$칸",
      "$10$칸",
      "$11$칸"
    ],
    "answer": "②",
    "solution": "민수가 이긴 횟수는 $2 + 3 + 1 = 6$번, 서연이가 이긴 횟수(=민수가 진 횟수)는 $1 + 1 + 1 = 3$번이다.\n민수의 위치: $2 \\times (+1) + 3 \\times (+2) + 1 \\times (+3) + 3 \\times (-1) = 2 + 6 + 3 - 3 = +8$\n서연의 위치: $1 \\times (+1) + 1 \\times (+2) + 1 \\times (+3) + 6 \\times (-1) = 1 + 2 + 3 - 6 = 0$\n따라서 두 사람이 떨어져 있는 계단 수는 $8 - 0 = 8$칸이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "상대방의 승리 횟수가 자신의 패배 횟수임을 이용해 두 사람의 최종 위치를 구하는 문항",
    "primaryMethod": "민수(6승 3패)와 서연(3승 6패)의 이동 칸수를 각각 계산해 차 구하기",
    "decisiveStep": "+8과 0의 차 8칸 도출",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-138",
    "problemTypeKey": "PT_M1_RATIONAL_ARITHMETIC",
    "templateKey": "TPL_M1_RATIONAL_ARITHMETIC_MIXED_ORDER"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-03",
    "subUnitKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "conceptClusterKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "category": "문자의 사용과 식의 값",
    "crossConceptKeys": [],
    "conditionKeys": [
      "음수1대입_교대급수"
    ],
    "integrationPattern": "x=-1을 80차 다항식에 대입해 두 항씩 묶어 합 구하기",
    "id": 20,
    "sourceQid": "P172-고난도28",
    "sourceLocation": "P172 고난도 #28",
    "displayNo": 20,
    "sourceOrdinal": 28,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "대입",
      "거듭제곱",
      "식의값",
      "부호"
    ],
    "content": "$x = -1$일 때, $x + 2x^2 + 3x^3 + 4x^4 + \\cdots + 79x^{79} + 80x^{80}$의 값은?",
    "choices": [
      "$-40$",
      "$-39$",
      "$39$",
      "$41$",
      "$40$"
    ],
    "answer": "⑤",
    "solution": "$x = -1$을 대입하면 홀수 차수 항은 $-1$, 짝수 차수 항은 $+1$이 되므로\n$(-1 + 2) + (-3 + 4) + (-5 + 6) + \\cdots + (-79 + 80)$이다.\n괄호 안의 값이 모두 $1$이고, $1$부터 $80$까지 두 수씩 묶으면 $80 \\div 2 = 40$쌍이 되므로 구하는 값은 $1 \\times 40 = 40$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "x=-1 대입 후 홀짝 부호 교대 항을 2개씩 묶어 규칙적 합을 구하는 문항",
    "primaryMethod": "x=-1 대입 후 (-1+2), (-3+4), … 로 2항씩 묶어 40쌍 계산하기",
    "decisiveStep": "1 × 40 = 40 산출",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-142",
    "problemTypeKey": "PT_M1_LITERAL_EXPRESSION_EVALUATION",
    "templateKey": "TPL_M1_LITERAL_EXPRESSION_NUMERIC_SUBSTITUTION"
  }
];
