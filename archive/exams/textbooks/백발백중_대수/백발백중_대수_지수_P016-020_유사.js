window.examTitle = "백발백중_대수_지수_P016-020_유사";
window.examDisplayTitle = "백발백중_대수_지수_P016-020_유사";
window.examMeta = {
  "stem": "백발백중_대수_지수_P016-020_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P016-020",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 20,
  "generatedAt": "2026-11-28",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P016-Q01",
    "sourceLocation": "P016 #1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$n$이 $1<n<10$인 자연수일 때, $n^2-11n+24$의 $n$제곱근 중에서 음의 실수가 존재하도록 하는 모든 $n$의 값의 합을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$14$",
    "solution": "$n^2-11n+24=(n-3)(n-8)$이라 두고 $n$이 짝수일 때와 홀수일 때로 나누어 구한다. (i) $n$이 짝수일 때: $n^2-11n+24$의 $n$제곱근 중 음의 실수가 존재하려면 $n^2-11n+24>0$이어야 하므로 $$(n-3)(n-8)>0 \\implies n<3;\\text{또는}; n>8$$ 이때 $n$은 $1<n<10$인 짝수이므로 $$n=2$$ (ii) $n$이 홀수일 때: $n^2-11n+24$의 $n$제곱근 중에서 음의 실수가 존재하려면 $n^2-11n+24<0$이어야 하므로 $$(n-3)(n-8)<0 \\implies 3<n<8$$ 이때 $n$은 $1<n<10$인 홀수이므로 $$n=5;\\text{또는}; n=7$$\n\n\n(i), (ii)에서 조건을 만족시키는 자연수 $n$은 $2,5,7$이므로 모든 $n$의 값의 합은 $$2+5+7=14$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "n의 홀짝에 따라 n^2-11n+24의 n제곱근 중 음의 실수가 존재할 조건을 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n이 짝수일 때 >0, 홀수일 때 <0인 이차부등식을 풀어 자연수 n을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근 중 음의 실수가 존재할 부호 조건을 지수 n의 홀짝에 따라 이차부등식으로 분기하여 푸는 3단계 서술형 문항이다.",
    "primaryMethod": "n이 짝수일 때는 n^2-11n+24>0(n=2), 홀수일 때는 n^2-11n+24<0(n=5, 7)임을 이용해 1<n<10에서 음의 실수 거듭제곱근이 존재하는 n의 합 14를 구한다.",
    "decisiveStep": "음의 실수인 n제곱근이 존재할 조건이 n이 짝수이면 a>0, n이 홀수이면 a<0으로 갈림을 구분해 이차부등식을 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_068",
    "rpmPrimaryRecordId": "H2-M1-RPM-068"
  },
  {
    "id": 2,
    "sourceQid": "P016-Q02",
    "sourceLocation": "P016 #2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$n$이 $2\\le n\\le 12$인 자연수일 때, $-n^2+14n-45$의 $n$제곱근 중에서 음의 실수가 존재하도록 하는 $n$의 개수를 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$4$",
    "solution": "$-n^2+14n-45=-(n-5)(n-9)$이라 두고 $n$이 짝수일 때와 홀수일 때로 나누어 구한다. (i) $n$이 짝수일 때: $-n^2+14n-45$의 $n$제곱근 중 음의 실수가 존재하려면 $-n^2+14n-45>0$이어야 하므로 $$-(n-5)(n-9)>0 \\implies (n-5)(n-9)<0 \\implies 5<n<9$$ 이때 $n$은 $2\\le n\\le 12$인 짝수이므로 $$n=6;\\text{또는}; n=8$$ (ii) $n$이 홀수일 때: $-n^2+14n-45$의 $n$제곱근 중에서 음의 실수가 존재하려면 $-n^2+14n-45<0$이어야 하므로 $$-(n-5)(n-9)<0 \\implies (n-5)(n-9)>0 \\implies n<5;\\text{또는}; n>9$$ 이때 $n$은 $2\\le n\\le 12$인 홀수이므로 $$n=3;\\text{또는}; n=11$$\n\n\n(i), (ii)에서 조건을 만족시키는 자연수 $n$은 $3,6,8,11$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "n의 홀짝에 따라 -n^2+14n-45의 n제곱근 중 음의 실수가 존재할 자연수 n의 개수를 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n이 짝수일 때 >0, 홀수일 때 <0인 이차부등식을 풀어 n=6, 8과 n=3, 11을 찾는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 음수인 이차식의 거듭제곱근 중 음의 실수 존재 조건을 지수 n의 홀짝으로 나누어 부등식을 푸는 3단계 서술형 문항이다.",
    "primaryMethod": "n이 짝수일 때는 -n^2+14n-45>0(n=6, 8), 홀수일 때는 -n^2+14n-45<0(n=3, 11)임을 이용해 2<=n<=12에서 조건을 만족하는 자연수 n의 개수 4를 구한다.",
    "decisiveStep": "음의 이차계수를 가진 -n^2+14n-45의 부호 조건을 n이 짝수일 때 (n-5)(n-9)<0, 홀수일 때 (n-5)(n-9)>0으로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_068",
    "rpmPrimaryRecordId": "H2-M1-RPM-068"
  },
  {
    "id": 3,
    "sourceQid": "P017-Q01",
    "sourceLocation": "P017 #3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "세 양수 $a$, $b$, $c$에 대하여 $a^2=3$, $b^3=5$, $c^5=7$일 때, $(abc)^n$이 자연수가 되도록 하는 $100$ 이하의 자연수 $n$의 개수를 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$3$",
    "solution": "$a^2=3$에서 $a=3^{\\frac{1}{2}}$, $b^3=5$에서 $b=5^{\\frac{1}{3}}$, $c^5=7$에서 $c=7^{\\frac{1}{5}}$이므로 $$(abc)^n=\\left(3^{\\frac{1}{2}}\\times 5^{\\frac{1}{3}}\\times 7^{\\frac{1}{5}}\\right)^n=3^{\\frac{n}{2}}\\times 5^{\\frac{n}{3}}\\times 7^{\\frac{n}{5}}$$ 이때 $(abc)^n$이 자연수가 되려면 지수 $\\dfrac{n}{2}$, $\\dfrac{n}{3}$, $\\dfrac{n}{5}$이 모두 음이 아닌 정수이어야 하므로 자연수 $n$은 $2$, $3$, $5$의 공배수이어야 한다. 즉, $n$은 $2$, $3$, $5$의 최소공배수인 $30$의 배수이므로 $100$ 이하의 자연수 $n$은 $$30,60,90$$ 의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 거듭제곱 등식에서 (abc)^n이 자연수가 될 100 이하의 자연수 n의 개수를 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a, b, c를 분수 지수로 나타내어 (abc)^n=3^{n/2}*5^{n/3}*7^{n/5}에서 최소공배수 30의 배수를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 거듭제곱 조건을 유리수 지수로 표현해 곱의 거듭제곱이 자연수가 될 최소공배수 조건을 구하는 2단계 서술형 문항이다.",
    "primaryMethod": "a=3^{1/2}, b=5^{1/3}, c=7^{1/5}에서 (abc)^n=3^{n/2}*5^{n/3}*7^{n/5}이 자연수가 되도록 2, 3, 5의 최소공배수 30의 배수 중 100 이하인 개수 3을 구한다.",
    "decisiveStep": "서로 다른 소수 밑 3, 5, 7의 분수 지수 n/2, n/3, n/5가 모두 정수가 되려면 n이 2, 3, 5의 최소공배수 30의 배수여야 함을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
    "rpmPrimaryRecordId": "H2-M1-RPM-069"
  },
  {
    "id": 4,
    "sourceQid": "P017-Q02",
    "sourceLocation": "P017 #4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "세 양수 $a$, $b$, $c$에 대하여 $a^3=5$, $b^4=7$, $c^6=11$일 때, $(abc)^n$이 자연수가 되도록 하는 자연수 $n$의 최솟값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "$a^3=5$에서 $a=5^{\\frac{1}{3}}$, $b^4=7$에서 $b=7^{\\frac{1}{4}}$, $c^6=11$에서 $c=11^{\\frac{1}{6}}$이므로 $$(abc)^n=\\left(5^{\\frac{1}{3}}\\times 7^{\\frac{1}{4}}\\times 11^{\\frac{1}{6}}\\right)^n=5^{\\frac{n}{3}}\\times 7^{\\frac{n}{4}}\\times 11^{\\frac{n}{6}}$$ 이때 $(abc)^n$이 자연수가 되려면 지수 $\\dfrac{n}{3}$, $\\dfrac{n}{4}$, $\\dfrac{n}{6}$이 모두 음이 아닌 정수이어야 하므로 자연수 $n$은 $3$, $4$, $6$의 공배수이어야 한다. 따라서 자연수 $n$의 최솟값은 $3$, $4$, $6$의 최소공배수인 $12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 거듭제곱 등식에서 (abc)^n이 자연수가 되도록 하는 최소 자연수 n을 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(abc)^n=5^{n/3}*7^{n/4}*11^{n/6}에서 3, 4, 6의 최소공배수 12를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 거듭제곱 조건을 분수 지수로 변환하고 곱의 거듭제곱이 자연수가 되는 최소공배수를 구하는 2단계 서술형 문항이다.",
    "primaryMethod": "a=5^{1/3}, b=7^{1/4}, c=11^{1/6}에서 (abc)^n=5^{n/3}*7^{n/4}*11^{n/6}이 자연수가 되도록 하는 최소 자연수 n으로 3, 4, 6의 최소공배수 12를 구한다.",
    "decisiveStep": "세 지수 n/3, n/4, n/6이 모두 자연수가 될 조건으로 3, 4, 6의 최소공배수 12를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
    "rpmPrimaryRecordId": "H2-M1-RPM-069"
  },
  {
    "id": 5,
    "sourceQid": "P018-Q01",
    "sourceLocation": "P018 #01",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "다음 중 거듭제곱근에 대한 설명으로 옳은 것은?",
    "choices": [
      "$32$의 네제곱근 중에서 실수인 것은 $\\sqrt[4]{32}$뿐이다.",
      "$-64$의 세제곱근 중에서 실수인 것은 $2$개이다.",
      "$n$이 홀수일 때, $12$의 $n$제곱근 중에서 실수인 것은 $1$개이다.",
      "$n$이 짝수일 때, $-9$의 $n$제곱근 중에서 실수인 것은 $2$개이다.",
      "$a<0$일 때, $(\\sqrt[3]{-a})^3=a$이다."
    ],
    "answer": "③",
    "solution": "* ① $32>0$이고 $4$는 짝수이므로 $32$의 네제곱근 중 실수인 것은 $\\sqrt[4]{32}$와 $-\\sqrt[4]{32}$의 $2$개이다. (거짓)\n* ② $3$은 홀수이므로 $-64$의 세제곱근 중 실수인 것은 $\\sqrt[3]{-64}=-4$의 $1$개이다. (거짓)\n* ③ $n$이 홀수이면 $12$의 $n$제곱근 중 실수인 것은 $\\sqrt[n]{12}$의 $1$개이다. (참)\n* ④ $n$이 짝수일 때, $-9<0$이므로 $-9$의 $n$제곱근 중 실수인 것은 없다. (거짓)\n* ⑤ $a<0$일 때, $-a>0$이므로 $(\\sqrt[3]{-a})^3=-a$이다. (거짓)\n\n\n따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 정의와 실수인 거듭제곱근의 개수에 관한 참·거짓 판별 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 보기의 부호와 홀짝 조건을 거듭제곱근 정의에 대조해 정오를 판별하는 논리 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 실수 개수와 세제곱근의 부호에 대한 5가지 명제의 참·거짓을 판별하는 1단계 기본 문항이다.",
    "primaryMethod": "양수 12의 홀수 n제곱근 중 실수인 것은 \\sqrt[n]{12} 1개뿐임을 판별하고, 짝수제곱근의 ±2개 및 음수의 짝수제곱근 0개·세제곱근 부호를 대조해 ③을 고른다.",
    "decisiveStep": "a<0일 때 (\\sqrt[3]{-a})^3=-a임을 구분하고 양수의 홀수제곱근 실수 개수가 1개임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "JUDGMENT",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_068",
    "rpmPrimaryRecordId": "H2-M1-RPM-068"
  },
  {
    "id": 6,
    "sourceQid": "P018-Q02",
    "sourceLocation": "P018 #02",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "세 수 $A=\\sqrt[3]{4}$, $B=\\sqrt{7}$, $C=\\sqrt{\\sqrt[3]{20}}$의 대소 관계는?",
    "choices": [
      "$A<C<B$",
      "$A<B<C$",
      "$B<A<C$",
      "$B<C<A$",
      "$C<A<B$"
    ],
    "answer": "①",
    "solution": "세 수 $A$, $B$, $C$를 모두 $6$제곱근으로 통일하면 $$A=\\sqrt[3]{4}=\\sqrt[6]{4^2}=\\sqrt[6]{16}$$ $$B=\\sqrt{7}=\\sqrt[6]{7^3}=\\sqrt[6]{343}$$ $$C=\\sqrt{\\sqrt[3]{20}}=\\sqrt[6]{20}$$ 이때 $16<20<343$이므로 $$\\sqrt[6]{16}<\\sqrt[6]{20}<\\sqrt[6]{343}$$ $$\\therefore  A<C<B$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 거듭제곱근의 대소를 비교하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 수를 모두 6제곱근으로 고쳐 근호 안의 수 16, 20, 343을 비교하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근 지수를 최소공배수로 통일하여 세 실수의 대소를 비교하는 1~2단계 기본 문항이다.",
    "primaryMethod": "세 수를 모두 6제곱근으로 통일하여 A=\\sqrt[6]{16}, B=\\sqrt[6]{343}, C=\\sqrt[6]{20}을 얻고 근호 안의 수 대소 비교로 A<C<B를 구한다.",
    "decisiveStep": "서로 다른 근호 지수 3, 2, 6을 최소공배수 6으로 통일하여 근호 안의 자연수 16, 343, 20을 비교하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_067",
    "rpmPrimaryRecordId": "H2-M1-RPM-067"
  },
  {
    "id": 7,
    "sourceQid": "P018-Q03",
    "sourceLocation": "P018 #03",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$a>1$일 때, $\\sqrt[3]{a\\sqrt{a\\times\\sqrt[4]{a^3}}}\\div\\sqrt[6]{a\\times\\sqrt[3]{a^k}}\\times\\left(a^{\\sqrt{3}}\\right)^{\\frac{1}{\\sqrt{12}}}=1$을 만족시키는 실수 $k$의 값은?",
    "choices": [
      "$-\\dfrac{69}{4}$",
      "$-\\dfrac{23}{4}$",
      "$\\dfrac{23}{8}$",
      "$\\dfrac{23}{2}$",
      "$\\dfrac{69}{4}$"
    ],
    "answer": "⑤",
    "solution": "거듭제곱근을 유리수 지수로 고쳐 좌변을 정리하면\n\n\n* $\\sqrt[3]{a\\sqrt{a\\times\\sqrt[4]{a^3}}}=\\sqrt[3]{a}\\times\\sqrt[6]{a}\\times\\sqrt[24]{a^3}=a^{\\frac{1}{3}}\\times a^{\\frac{1}{6}}\\times a^{\\frac{3}{24}}=a^{\\frac{1}{3}+\\frac{1}{6}+\\frac{1}{8}}=a^{\\frac{15}{24}}=a^{\\frac{5}{8}}$\n* $\\sqrt[6]{a\\times\\sqrt[3]{a^k}}=\\sqrt[6]{a}\\times\\sqrt[18]{a^k}=a^{\\frac{1}{6}+\\frac{k}{18}}$\n* $\\left(a^{\\sqrt{3}}\\right)^{\\frac{1}{\\sqrt{12}}}=a^{\\frac{\\sqrt{3}}{2\\sqrt{3}}}=a^{\\frac{1}{2}}$\n\n\n따라서 좌변은 $$a^{\\frac{5}{8}-\\left(\\frac{1}{6}+\\frac{k}{18}\\right)+\\frac{1}{2}}=a^{\\frac{15-4+12}{24}-\\frac{k}{18}}=a^{\\frac{23}{24}-\\frac{k}{18}}$$ 주어진 등식에서 $a^{\\frac{23}{24}-\\frac{k}{18}}=1=a^0$이고 $a>1$이므로 $$\\frac{23}{24}-\\frac{k}{18}=0 \\implies \\frac{k}{18}=\\frac{23}{24}$$ $$\\therefore  k=\\frac{23}{24}\\times 18=\\frac{69}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복합 거듭제곱근과 실수 지수의 곱셈·나눗셈 등식에서 지수 k를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 인수를 밑이 a인 유리수 지수로 고쳐 지수의 합을 0으로 놓고 방정식을 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼중 근호, 미지수를 포함한 이중 근호, 무리수 지수가 결합된 식을 모두 단일 밑의 지수로 정리하여 방정식을 푸는 3단계 문항이다.",
    "primaryMethod": "좌변의 세 인수를 각각 a^{5/8}, a^{1/6+k/18}, a^{1/2}로 정리하여 a^{23/24-k/18}=1로부터 23/24-k/18=0, k=69/4를 구한다.",
    "decisiveStep": "세 덩어리의 중첩 근호와 무리수 지수를 모두 밑이 a인 지수 하나로 통합한 뒤 우변 1=a^0과 지수를 비교하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_070",
    "rpmPrimaryRecordId": "H2-M1-RPM-070"
  },
  {
    "id": 8,
    "sourceQid": "P018-Q04",
    "sourceLocation": "P018 #04",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$a=\\sqrt[3]{9}$, $b=\\sqrt{2}$일 때, $\\sqrt[6]{6}$을 $a$, $b$에 대한 식으로 나타내면?",
    "choices": [
      "$a^{\\frac{1}{4}}b^{\\frac{1}{6}}$",
      "$a^{\\frac{1}{4}}b^{\\frac{1}{3}}$",
      "$a^{\\frac{1}{3}}b^{\\frac{1}{4}}$",
      "$a^{\\frac{1}{2}}b^{\\frac{1}{3}}$",
      "$a^{\\frac{1}{2}}b^{\\frac{2}{3}}$"
    ],
    "answer": "②",
    "solution": "$a=\\sqrt[3]{9}=\\sqrt[3]{3^2}=3^{\\frac{2}{3}}$이므로 $$3=a^{\\frac{3}{2}}$$ 또 $b=\\sqrt{2}=2^{\\frac{1}{2}}$이므로 $$2=b^2$$ 따라서 $$\\sqrt[6]{6}=6^{\\frac{1}{6}}=(2\\times 3)^{\\frac{1}{6}}=\\left(b^2\\times a^{\\frac{3}{2}}\\right)^{\\frac{1}{6}}=a^{\\frac{3}{2}\\times\\frac{1}{6}}b^{2\\times\\frac{1}{6}}=a^{\\frac{1}{4}}b^{\\frac{1}{3}}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 거듭제곱근을 문자로 치환하여 \\sqrt[6]{6}을 나타내는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3=a^{3/2}, 2=b^2을 (2×3)^{1/6}에 대입하여 지수법칙을 적용하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근으로 주어진 두 조건에서 소인수를 유리수 지수로 풀어 목표 근호 식에 대입하는 2단계 문항이다.",
    "primaryMethod": "a=3^{2/3}에서 3=a^{3/2}, b=2^{1/2}에서 2=b^2을 구하고 \\sqrt[6]{6}=(2*3)^{1/6}에 대입하여 a^{1/4}b^{1/3}을 구한다.",
    "decisiveStep": "소인수 3과 2를 각각 a^{3/2}, b^2으로 역표현한 뒤 (2×3)^{1/6}에 대입해 지수를 곱하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 9,
    "sourceQid": "P018-Q05",
    "sourceLocation": "P018 #05",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$2\\le n\\le 200$인 자연수 $n$에 대하여 $\\left(\\sqrt[4]{7^3}\\right)^{\\frac{1}{2}}$이 어떤 자연수의 $n$제곱근이 되도록 하는 $n$의 개수는?",
    "choices": [
      "$22$",
      "$23$",
      "$24$",
      "$25$",
      "$26$"
    ],
    "answer": "④",
    "solution": "$\\left(\\sqrt[4]{7^3}\\right)^{\\frac{1}{2}}$이 어떤 자연수 $x$의 $n$제곱근이라 하면 $$x=\\left\\{\\left(\\sqrt[4]{7^3}\\right)^{\\frac{1}{2}}\\right\\}^n=\\left\\{\\left(7^{\\frac{3}{4}}\\right)^{\\frac{1}{2}}\\right\\}^n=\\left(7^{\\frac{3}{8}}\\right)^n=7^{\\frac{3}{8}n}$$ 이다. $7^{\\frac{3}{8}n}$이 자연수가 되려면 지수 $\\dfrac{3}{8}n$이 음이 아닌 정수이어야 하고, $3$과 $8$은 서로소이므로 자연수 $n$은 $8$의 배수이어야 한다. $2\\le n\\le 200$인 $8$의 배수는 $$8,16,24,\\cdots,200$$ 이므로 그 개수는 $\\dfrac{200}{8}=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 수가 어떤 자연수의 n제곱근이 되도록 하는 자연수 n의 개수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=7^{3n/8}에서 n이 8의 배수임을 이용해 2<=n<=200 범위의 배수 개수를 세는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 정의를 거듭제곱의 자연수 조건으로 전환하여 일정 범위 내 배수의 개수를 구하는 2단계 문항이다.",
    "primaryMethod": "주어진 수의 n제곱 x=7^{3n/8}이 자연수가 되려면 n이 8의 배수여야 함을 이용해 2<=n<=200인 8의 배수의 개수 25를 구한다.",
    "decisiveStep": "'A가 어떤 자연수 x의 n제곱근'을 x=A^n=7^{3n/8}이 자연수라는 지수 조건으로 바꾸어 8의 배수를 세는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
    "rpmPrimaryRecordId": "H2-M1-RPM-069"
  },
  {
    "id": 10,
    "sourceQid": "P018-Q06",
    "sourceLocation": "P018 #06",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$2$ 이상의 자연수 $n$에 대하여 $5^{144}$의 $n^2$제곱근 전체의 집합을 $A_n$, 자연수 전체의 집합을 $N$이라 할 때, $A_n\\cap N\\ne\\varnothing$을 만족시키는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$27$",
      "$29$",
      "$31$",
      "$33$",
      "$35$"
    ],
    "answer": "①",
    "solution": "$A_n\\cap N\\ne\\varnothing$이므로 집합 $A_n$의 원소 중 자연수인 것이 적어도 하나 존재해야 한다. $5^{144}>0$이므로 $5^{144}$의 양의 $n^2$제곱근 $$\\sqrt[n^2]{5^{144}}=5^{\\frac{144}{n^2}}$$ 이 자연수이어야 한다. 따라서 지수 $\\dfrac{144}{n^2}$이 음이 아닌 정수이어야 하므로 $n^2$은 $144$의 양의 약수이어야 한다. $144=2^4\\times 3^2=12^2$의 양의 약수 중 자연수의 제곱인 수는 $$1^2,; 2^2,; 3^2,; 4^2,; 6^2,; 12^2$$ 이고 $n\\ge 2$에서 $n^2\\ge 4$이므로 $$n=2,3,4,6,12$$ 따라서 구하는 모든 자연수 $n$의 값의 합은 $$2+3+4+6+12=27$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "5^{144}의 n^2제곱근 중 자연수가 존재할 2 이상의 자연수 n의 합을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "5^{144/n^2}이 자연수가 되도록 144의 약수 중 제곱수 n^2을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합 교집합 조건을 양의 거듭제곱근이 자연수가 될 약수·제곱수 조건으로 해석하여 모든 n을 찾는 3단계 문항이다.",
    "primaryMethod": "A_n∩N!=∅으로부터 5^{144}의 양의 n^2제곱근 5^{144/n^2}이 자연수여야 함을 도출하고, 144의 약수 중 제곱수(n>=2)인 n=2, 3, 4, 6, 12의 합 27을 구한다.",
    "decisiveStep": "집합 조건 A_n∩N!=∅을 양의 n^2제곱근 5^{144/n^2}이 자연수(n^2이 144=12^2의 약수)라는 조건으로 번역하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
    "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
    "rpmPrimaryRecordId": "H2-M1-RPM-069"
  },
  {
    "id": 11,
    "sourceQid": "P019-Q07",
    "sourceLocation": "P019 #07",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$a^4=5$일 때, $\\dfrac{a^{-2}+a^{-4}+a^{-6}}{a^2+a^4+a^6}$의 값은?",
    "choices": [
      "$\\dfrac{1}{125}$",
      "$\\dfrac{1}{50}$",
      "$\\dfrac{1}{25}$",
      "$\\dfrac{1}{5}$",
      "$25$"
    ],
    "answer": "③",
    "solution": "분자의 각 항에서 $a^{-8}$을 묶어 내어 정리하면 $$\\frac{a^{-2}+a^{-4}+a^{-6}}{a^2+a^4+a^6}=\\frac{a^{-8}(a^6+a^4+a^2)}{a^2+a^4+a^6}=a^{-8}$$ 따라서 $a^4=5$이므로 $$a^{-8}=\\left(a^4\\right)^{-2}=5^{-2}=\\frac{1}{25}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "a^4=5 조건을 이용해 대칭 형태의 분수 지수식 값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분자에서 a^{-8}을 묶어 분모와 약분한 뒤 (a^4)^{-2}=5^{-2}을 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자에서 적절한 음의 지수 인수를 묶어 내어 분모와 약분한 뒤 주어진 거듭제곱 값을 대입하는 2단계 문항이다.",
    "primaryMethod": "분자 a^{-2}+a^{-4}+a^{-6}에서 a^{-8}을 묶어 내어 분모와 약분하고 a^{-8}=(a^4)^{-2}=5^{-2}=1/25를 구한다.",
    "decisiveStep": "분자에서 공통인수 a^{-8}을 묶어 내어 분모 a^2+a^4+a^6과 약분해 식을 단일 거듭제곱 a^{-8}로 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 12,
    "sourceQid": "P019-Q08",
    "sourceLocation": "P019 #08",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "이차방정식 $x^2-6x+3=0$의 두 근을 $2^a$, $2^b$이라 할 때, $8^a+8^b$의 값은?",
    "choices": [
      "$144$",
      "$150$",
      "$154$",
      "$158$",
      "$162$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2-6x+3=0$의 두 근이 $2^a$, $2^b$이므로 근과 계수의 관계에 의하여 $$2^a+2^b=6,\\quad 2^a\\times 2^b=3$$ 한편 $8^a+8^b=(2^3)^a+(2^3)^b=(2^a)^3+(2^b)^3$이므로 곱셈 공식의 변형에 의하여 $$8^a+8^b=(2^a)^3+(2^b)^3=\\left(2^a+2^b\\right)^3-3\\times 2^a\\times 2^b\\left(2^a+2^b\\right)$$ $$=6^3-3\\times 3\\times 6=216-54=162$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근 2^a, 2^b와 근과 계수의 관계를 이용해 8^a+8^b의 값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2^a+2^b=6, 2^a*2^b=3을 세제곱 곱셈 공식 변형에 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근과 계수의 관계로 두 거듭제곱의 합·곱을 구하고 세제곱 곱셈 공식 변형으로 연결하는 2단계 문항이다.",
    "primaryMethod": "이차방정식 x^2-6x+3=0의 근과 계수의 관계 2^a+2^b=6, 2^a*2^b=3을 이용해 8^a+8^b=(2^a)^3+(2^b)^3=6^3-3*3*6=162를 구한다.",
    "decisiveStep": "8^a+8^b을 (2^a)^3+(2^b)^3으로 바꾸어 근과 계수의 관계로 구한 합과 곱을 세제곱 변형 공식에 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 13,
    "sourceQid": "P019-Q09",
    "sourceLocation": "P019 #09",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "양수 $a$에 대하여 $a-\\dfrac{1}{a}=76$일 때, $\\sqrt[3]{a}-\\dfrac{1}{\\sqrt[3]{a}}$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$a-\\dfrac{1}{a}=\\left(\\sqrt[3]{a}\\right)^3-\\left(\\dfrac{1}{\\sqrt[3]{a}}\\right)^3=76$이므로 곱셈 공식의 변형에 의하여 $$\\left(\\sqrt[3]{a}-\\frac{1}{\\sqrt[3]{a}}\\right)^3+3\\left(\\sqrt[3]{a}-\\frac{1}{\\sqrt[3]{a}}\\right)=76$$ 이때 $\\sqrt[3]{a}-\\dfrac{1}{\\sqrt[3]{a}}=A$ ($A$는 실수)라 놓으면 $$A^3+3A=76,\\quad A^3+3A-76=0$$ 인수정리를 이용하여 인수분해하면 $$(A-4)(A^2+4A+19)=0$$ 여기서 $A^2+4A+19=(A+2)^2+15>0$이므로 실수 $A$의 값은 $A=4$뿐이다. $$\\therefore  \\sqrt[3]{a}-\\frac{1}{\\sqrt[3]{a}}=4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "a-1/a=76으로부터 세제곱근 차 \\sqrt[3]{a}-1/\\sqrt[3]{a}의 값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A=\\sqrt[3]{a}-1/\\sqrt[3]{a}로 치환하여 삼차방정식 A^3+3A-76=(A-4)(A^2+4A+19)=0을 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱근의 차를 치환하여 곱셈 공식 변형으로 삼차방정식을 세우고 이차인수의 양수성으로 유일한 실근을 구하는 3단계 문항이다.",
    "primaryMethod": "A=\\sqrt[3]{a}-1/\\sqrt[3]{a}로 치환해 A^3+3A-76=(A-4)(A^2+4A+19)=0을 세우고, A^2+4A+19>0이므로 실근 A=4를 구한다.",
    "decisiveStep": "a-1/a를 세제곱 차 (\\sqrt[3]{a})^3-(1/\\sqrt[3]{a})^3으로 보고 치환한 삼차방정식 A^3+3A-76=0의 유일한 실근 A=4를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 14,
    "sourceQid": "P019-Q10",
    "sourceLocation": "P019 #10",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "실수 $x$에 대하여 $\\dfrac{3^{3x}+3^{-3x}}{3^x+3^{-x}}=\\dfrac{7}{3}$일 때, $3^{4x}$의 값은? (단, $3^x>1$)",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$9$",
      "$16$"
    ],
    "answer": "④",
    "solution": "곱셈 공식 $A^3+B^3=(A+B)(A^2-AB+B^2)$을 이용하여 좌변의 분자를 인수분해하면 $$\\frac{3^{3x}+3^{-3x}}{3^x+3^{-x}}=\\frac{(3^x+3^{-x})(3^{2x}-1+3^{-2x})}{3^x+3^{-x}}=3^{2x}-1+3^{-2x}=\\frac{7}{3}$$ $$\\therefore  3^{2x}+3^{-2x}=\\frac{10}{3}$$ $3^{2x}=t$로 놓으면 $t+\\dfrac{1}{t}=\\dfrac{10}{3}$이므로 양변에 $3t$를 곱하여 정리하면 $$3t^2-10t+3=0,\\quad (3t-1)(t-3)=0$$ $$\\therefore  t=\\frac{1}{3};\\text{또는}; t=3$$ 이때 $3^x>1$에서 $t=3^{2x}=(3^x)^2>1$이므로 $t=3$, 즉 $3^{2x}=3$이다. $$\\therefore  3^{4x}=(3^{2x})^2=3^2=9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 합 인수분해와 치환으로 3^{4x}의 값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3^{2x}-1+3^{-2x}=7/3에서 3t^2-10t+3=0을 풀어 t=3^{2x}=3을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수식의 세제곱 합 인수분해, 역수 치환 이차방정식, 밑 조건(3^x>1)에 따른 근 선택을 결합하는 3단계 문항이다.",
    "primaryMethod": "분자를 세제곱 합 공식으로 인수분해해 약분한 3^{2x}+3^{-2x}=10/3에서 t=3^{2x}>1로 치환해 3t^2-10t+3=0의 해 t=3을 얻고 3^{4x}=3^2=9를 구한다.",
    "decisiveStep": "세제곱 합 인수분해로 분모를 약분해 3^{2x}+3^{-2x}=10/3을 얻고 3^x>1 조건으로 3^{2x}=3만 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 15,
    "sourceQid": "P019-Q11",
    "sourceLocation": "P019 #11",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "세 실수 $x$, $y$, $z$에 대하여 $4^x=6^y=12^z=k$, $\\dfrac{1}{x}-\\dfrac{1}{y}+\\dfrac{1}{z}=2$일 때, 양수 $k$의 값은?",
    "choices": [
      "$2$",
      "$2\\sqrt{2}$",
      "$3$",
      "$2\\sqrt{3}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$4^x=6^y=12^z=k$ ($k>0$)에서 $$4=k^{\\frac{1}{x}},\\quad 6=k^{\\frac{1}{y}},\\quad 12=k^{\\frac{1}{z}}$$ 이다. 지수법칙에 의하여 $$k^{\\frac{1}{x}-\\frac{1}{y}+\\frac{1}{z}}=\\frac{k^{\\frac{1}{x}}\\times k^{\\frac{1}{z}}}{k^{\\frac{1}{y}}}=\\frac{4\\times 12}{6}=8$$ 이때 $\\dfrac{1}{x}-\\dfrac{1}{y}+\\dfrac{1}{z}=2$이므로 $$k^2=8 \\implies k=2\\sqrt{2}\\quad (\\because k>0)$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립 지수 등식 4^x=6^y=12^z=k와 지수의 역수 관계로부터 k를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4=k^{1/x}, 6=k^{1/y}, 12=k^{1/z}로부터 k^{1/x-1/y+1/z}=4*12/6=8을 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 지수 등식을 공통 상수 k의 거듭제곱으로 통일하여 지수의 선형결합으로부터 k의 값을 역산하는 2단계 문항이다.",
    "primaryMethod": "4=k^{1/x}, 6=k^{1/y}, 12=k^{1/z}로 고치고 k^{1/x-1/y+1/z}=4*12/6=8과 지수 조건 1/x-1/y+1/z=2로부터 k^2=8, k=2\\sqrt{2}를 구한다.",
    "decisiveStep": "세 밑 4, 6, 12를 공통 밑 k의 유리수 지수 1/x, 1/y, 1/z로 나타낸 뒤 곱셈·나눗셈으로 1/x-1/y+1/z를 조립하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 16,
    "sourceQid": "P019-Q12",
    "sourceLocation": "P019 #12",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$12^a=2$, $12^b=3$인 두 실수 $a$, $b$에 대하여 $16^{\\frac{3(1-a-b)}{1-b}}$의 값은?",
    "choices": [
      "$64$",
      "$32$",
      "$16$",
      "$8$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$12^a=2$, $12^b=3$이므로 $$12=2^2\\times 3=(12^a)^2\\times 12^b=12^{2a+b}$$ $$\\therefore  2a+b=1$$ 즉, $2a=1-b$이므로 $a=\\dfrac{1-b}{2}$이다. 이를 구하는 식의 지수에 대입하면 $$\\frac{3(1-a-b)}{1-b}=\\frac{3\\left\\{(1-b)-\\dfrac{1-b}{2}\\right\\}}{1-b}=\\frac{3\\times\\dfrac{1-b}{2}}{1-b}=\\frac{3}{2}$$ 따라서 구하는 값은 $$16^{\\frac{3(1-a-b)}{1-b}}=16^{\\frac{3}{2}}=(2^4)^{\\frac{3}{2}}=2^6=64$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "12^a=2, 12^b=3 조건으로부터 a, b의 관계식을 구해 거듭제곱의 값을 계산하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "12=2^2*3에서 2a+b=1을 유도하고 지수 3(1-a-b)/(1-b)=3/2로 약분하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 소인수분해로 두 지수 변수 사이의 선형 관계식 2a+b=1을 찾고 이를 복잡한 분수 지수에 대입해 상수 지수를 구하는 3단계 문항이다.",
    "primaryMethod": "12=2^2*3=(12^a)^2*12^b에서 2a+b=1(1-b=2a)을 유도한 뒤 지수 3(1-a-b)/(1-b)=3a/(2a)=3/2를 대입하여 16^{3/2}=64를 구한다.",
    "decisiveStep": "밑 12를 2^2×3으로 소인수분해하여 두 지수 조건을 2a+b=1이라는 일차관계식으로 연결하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  },
  {
    "id": 17,
    "sourceQid": "P020-Q13",
    "sourceLocation": "P020 #13",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "건반에 번호가 적힌 피아노에서 $n$번 건반의 진동수 $f_n(\\mathrm{Hz})$는\n$$f_n=F\\times 2^{\\frac{n-1}{12}}\\quad (F\\text{는 상수})$$\n\n\n이다. $11$번 건반의 진동수는 $3$번 건반의 진동수의 몇 배인가? (단, $1\\le n\\le 13$)",
    "choices": [
      "$\\sqrt{2}$",
      "$\\sqrt[3]{2}$",
      "$\\sqrt{3}$",
      "$\\sqrt[3]{4}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$11$번 건반의 진동수를 $f_{11}$, $3$번 건반의 진동수를 $f_3$이라 하면 $$f_{11}=F\\times 2^{\\frac{11-1}{12}}=2^{\\frac{5}{6}}F$$ $$f_3=F\\times 2^{\\frac{3-1}{12}}=2^{\\frac{1}{6}}F$$ 이므로 $$\\frac{f_{11}}{f_3}=\\frac{2^{\\frac{5}{6}}F}{2^{\\frac{1}{6}}F}=2^{\\frac{5}{6}-\\frac{1}{6}}=2^{\\frac{2}{3}}=\\sqrt[3]{4}$$ 따라서 $11$번 건반의 진동수는 $3$번 건반의 진동수의 $\\sqrt[3]{4}$배이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "1~13번 번호가 표시된 피아노 건반(흰 건반 8개, 검은 건반 5개) 도식 렌더링",
      "reason": "현재 SVG 엔진은 좌표 기반 함수 그래프·기하 도형·집합·통계 차트 전용이므로, 피아노 건반(1,3,5,6,8,10,12,13 흰 건반과 2,4,7,9,11 검은 건반 번호 배치) 도식을 직접 렌더링할 수 없음.",
      "spec": {
        "diagramType": "piano-keyboard-1-to-13",
        "whiteKeys": [
          1,
          3,
          5,
          6,
          8,
          10,
          12,
          13
        ],
        "blackKeys": [
          {
            "number": 2,
            "between": [
              1,
              3
            ]
          },
          {
            "number": 4,
            "between": [
              3,
              5
            ]
          },
          {
            "number": 7,
            "between": [
              6,
              8
            ]
          },
          {
            "number": 9,
            "between": [
              8,
              10
            ]
          },
          {
            "number": 11,
            "between": [
              10,
              12
            ]
          }
        ]
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진동수 식에 n=11과 n=3을 각각 대입해 f_{11}/f_3=2^{5/6-1/6}=2^{2/3}을 계산하는 대수 풀이이므로 별도의 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 실생활 지수 공식에 두 번호를 대입하고 비율을 지수법칙으로 계산하는 1~2단계 기본 문항이다.",
    "primaryMethod": "진동수 공식 f_n=F*2^{(n-1)/12}에 n=11과 n=3을 대입하여 f_{11}/f_3=2^{5/6}/2^{1/6}=2^{2/3}=\\sqrt[3]{4}를 구한다.",
    "decisiveStep": "n=11과 n=3에서의 진동수 비 f_{11}/f_3에서 상수 F를 소거하고 지수법칙으로 2^{5/6-1/6}=2^{2/3}을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_071",
    "rpmPrimaryRecordId": "H2-M1-RPM-071"
  },
  {
    "id": 18,
    "sourceQid": "P020-Q14",
    "sourceLocation": "P020 #14",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "최대 충전 용량이 $Q(\\mathrm{kWh})$인 어떤 전기 자동차 배터리를 완전히 방전시킨 후 $t$시간 동안 충전했을 때의 충전 용량을 $H_t(\\mathrm{kWh})$라 하면\n$$H_t=Q\\times\\left(1-2^{-\\frac{t}{4}}\\right)$$\n\n\n인 관계가 성립한다. 이 배터리를 완전히 방전시킨 후 $24$시간 동안 충전했을 때의 충전 용량은 완전히 방전시킨 후 $12$시간 동안 충전했을 때의 충전 용량의 몇 배인가?",
    "choices": [
      "$\\dfrac{17}{16}$",
      "$\\dfrac{15}{14}$",
      "$\\dfrac{9}{8}$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{11}{8}$"
    ],
    "answer": "③",
    "solution": "배터리를 완전히 방전시킨 후 $24$시간, $12$시간 동안 충전했을 때의 충전 용량을 각각 $H_{24}$, $H_{12}$라 하면 $$H_{24}=Q\\times\\left(1-2^{-\\frac{24}{4}}\\right)=Q\\times\\left(1-2^{-6}\\right)$$ $$H_{12}=Q\\times\\left(1-2^{-\\frac{12}{4}}\\right)=Q\\times\\left(1-2^{-3}\\right)$$ 이므로 $$\\frac{H_{24}}{H_{12}}=\\frac{Q\\times\\left(1-2^{-6}\\right)}{Q\\times\\left(1-2^{-3}\\right)}=\\frac{1-2^{-6}}{1-2^{-3}}$$ $$=\\frac{\\left(1+2^{-3}\\right)\\left(1-2^{-3}\\right)}{1-2^{-3}}=1+2^{-3}=1+\\frac{1}{8}=\\frac{9}{8}$$ 따라서 $24$시간 동안 충전했을 때의 충전 용량은 $12$시간 동안 충전했을 때의 충전 용량의 $\\dfrac{9}{8}$배이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "배터리 충전 용량 공식에 두 시간 값을 대입해 비율을 구하는 실생활 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(1-2^{-6})/(1-2^{-3})을 합차 공식으로 약분해 1+2^{-3}=9/8을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 지수 관계식에 두 시각을 대입한 뒤 합차 곱셈 공식을 이용해 지수식의 비율을 간단히 구하는 2단계 문항이다.",
    "primaryMethod": "관계식 H_t=Q(1-2^{-t/4})에 t=24, t=12를 대입하고 H_{24}/H_{12}=(1-2^{-6})/(1-2^{-3})을 합차 공식으로 약분하여 1+2^{-3}=9/8을 구한다.",
    "decisiveStep": "분자 1-2^{-6}을 합차 공식 (1+2^{-3})(1-2^{-3})으로 인수분해해 분모 1-2^{-3}과 약분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_071",
    "rpmPrimaryRecordId": "H2-M1-RPM-071"
  },
  {
    "id": 19,
    "sourceQid": "P020-Q15",
    "sourceLocation": "P020 #15",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "실수 $a$의 $n$제곱근 중 실수인 것의 개수를 $R_n(a)$라 할 때,\n$$R_4(-5)+R_3(-7)+R_2(9)+R_6(5)$$\n\n\n의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $n\\ge 2$인 자연수이다.)",
    "choices": [],
    "answer": "$5$",
    "solution": "* $-5<0$이고 $4$는 짝수이므로 $-5$의 네제곱근 중 실수인 것은 없다. $$\\therefore  R_4(-5)=0$$\n* $-7<0$이고 $3$은 홀수이므로 $-7$의 세제곱근 중 실수인 것은 $\\sqrt[3]{-7}$의 $1$개이다. $$\\therefore  R_3(-7)=1$$\n* $9>0$이고 $2$는 짝수이므로 $9$의 제곱근 중 실수인 것은 $\\pm 3$의 $2$개이다. $$\\therefore  R_2(9)=2$$\n* $5>0$이고 $6$은 짝수이므로 $5$의 여섯제곱근 중 실수인 것은 $\\pm\\sqrt[6]{5}$의 $2$개이다. $$\\therefore  R_6(5)=2$$\n\n\n따라서 구하는 값은 $$R_4(-5)+R_3(-7)+R_2(9)+R_6(5)=0+1+2+2=5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수인 거듭제곱근의 개수 함수 R_n(a)의 네 함숫값의 합을 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "네 항의 밑의 부호와 n의 홀짝에 따라 각각 0, 1, 2, 2를 구해 더하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수인 거듭제곱근의 개수를 나타내는 함수 R_n(a)의 함숫값을 부호와 지수 홀짝에 따라 구해 합산하는 1~2단계 서술형 문항이다.",
    "primaryMethod": "실수 거듭제곱근의 개수 정의에 따라 R_4(-5)=0, R_3(-7)=1, R_2(9)=2, R_6(5)=2를 각각 구해 합 5를 얻는다.",
    "decisiveStep": "음수의 짝수제곱근(0개), 음수의 홀수제곱근(1개), 양수의 짝수제곱근(2개)을 부호와 홀짝에 맞추어 정확히 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_068",
    "rpmPrimaryRecordId": "H2-M1-RPM-068"
  },
  {
    "id": 20,
    "sourceQid": "P020-Q16",
    "sourceLocation": "P020 #16",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "두 양수 $a$, $b$에 대하여 $2^a=5^b$, $(a-2)(b-2)=4$일 때, $2^{a-2}-5^{b-2}$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$21$",
    "solution": "$(a-2)(b-2)=4$를 전개하여 정리하면 $$ab-2(a+b)+4=4 \\implies ab=2(a+b)$$ $a>0$, $b>0$이므로 양변을 $2ab$로 나누면 $$\\frac{a+b}{ab}=\\frac{1}{2} \\implies \\frac{1}{a}+\\frac{1}{b}=\\frac{1}{2}\\quad\\cdots\\cdots;\\text{㉠}$$ 한편 $2^a=5^b=k$ ($k>1$)라 놓으면 $$2=k^{\\frac{1}{a}},\\quad 5=k^{\\frac{1}{b}}$$ 두 식을 변끼리 곱하면 지수법칙과 ㉠에 의하여 $$10=k^{\\frac{1}{a}+\\frac{1}{b}}=k^{\\frac{1}{2}}$$ 양변을 제곱하면 $k=10^2=100$, 즉 $2^a=5^b=100$이다. 따라서 구하는 값은 $$2^{a-2}-5^{b-2}=\\frac{1}{4}\\times 2^a-\\frac{1}{25}\\times 5^b=\\frac{1}{4}\\times 100-\\frac{1}{25}\\times 100=25-4=21$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수 등식과 관계식 (a-2)(b-2)=4로부터 2^{a-2}-5^{b-2}의 값을 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1/a+1/b=1/2를 유도해 2^a=5^b=k에서 k^{1/2}=10, k=100을 구한 뒤 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대수식 (a-2)(b-2)=4의 전개를 역수 합 1/a+1/b=1/2로 변형하고 연립 지수 등식 2^a=5^b=k와 결합하여 값을 역산하는 4단계 심화 서술형 문항이다.",
    "primaryMethod": "(a-2)(b-2)=4에서 1/a+1/b=1/2을 유도하고 2^a=5^b=k에서 10=k^{1/a+1/b}=k^{1/2}(k=100)을 구한 뒤 2^{a-2}-5^{b-2}=100/4-100/25=21을 구한다.",
    "decisiveStep": "(a-2)(b-2)=4를 정리해 얻은 ab=2(a+b)로부터 1/a+1/b=1/2을 도출해 2^a=5^b=k의 역수 지수 합과 연결하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
    "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
    "rpmPrimaryRecordId": "H2-M1-RPM-072"
  }
];
