window.examTitle = "24_제일고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2024 제일고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "24_제일고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/24_제일고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    5,
    1,
    4,
    3,
    1,
    5,
    2,
    4,
    3,
    5,
    2,
    1,
    3,
    5,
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
    "category": "약수의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "약수"
    ],
    "content": "$216$의 양의 약수 중에서 짝수의 개수는? [4.0점]",
    "choices": [
      "$9$",
      "$12$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$216 = 2^3 \\times 3^3$이므로 $216$의 양의 약수는 $2^a \\times 3^b$ ($0 \\le a \\le 3$, $0 \\le b \\le 3$)의 꼴이다.\n이 중에서 짝수인 약수는 $2$를 적어도 $1$개 포함해야 하므로 $a$는 $1, 2, 3$ 중 하나($3$가지), $b$는 $0, 1, 2, 3$ 중 하나($4$가지)이다.\n따라서 구하는 짝수인 약수의 개수는 $3 \\times 4 = 12$이다.",
    "questionPlan": {
      "reason": "소인수분해를 이용해 짝수인 양의 약수의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$216=2^3\\times 3^3$에서 지수 $a\\ge 1$ 조건을 적용해 $3\\times 4$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 양의 약수 개수에서 짝수라는 제한 조건을 추가해 소인수 $2$의 지수 범위를 $1 \\le a \\le 3$으로 좁히도록 변형하였다.",
    "primaryMethod": "$216=2^3\\times 3^3$으로 소인수분해한 뒤 $2$의 지수는 $1\\sim 3$, $3$의 지수는 $0\\sim 3$에서 선택한다.",
    "decisiveStep": "짝수가 되려면 소인수 $2$의 지수가 $0$이 될 수 없음을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EVEN_DIVISOR"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "category": "명제와 진리집합",
    "tags": [
      "수학(하)",
      "명제",
      "진리집합"
    ],
    "content": "전체집합 $U$에 대하여 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자. 명제 $\\sim p \\to \\sim q$가 참일 때, 다음 중 항상 옳은 것은? [4.1점]",
    "choices": [
      "$P \\cap Q = \\varnothing$",
      "$P \\subset Q$",
      "$P \\cup Q = Q$",
      "$P - Q = \\varnothing$",
      "$Q - P = \\varnothing$"
    ],
    "answer": "⑤",
    "solution": "명제 $\\sim p \\to \\sim q$가 참이므로 그 대우인 명제 $q \\to p$도 참이다.\n따라서 두 진리집합 사이에 $Q \\subset P$가 성립한다.\n$Q \\subset P$와 동치인 식은 $Q - P = \\varnothing$이다.",
    "questionPlan": {
      "reason": "명제 $\\sim p \\to \\sim q$의 참으로부터 대우와 진리집합 포함관계를 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우 $q \\to p$에서 $Q \\subset P$, 즉 $Q - P = \\varnothing$을 도출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대우를 이용해 $\\sim p \\to \\sim q$를 $Q \\subset P$로 전환하고 집합 연산 동치식 $Q-P=\\varnothing$을 고르게 하였다.",
    "primaryMethod": "$\\sim p \\to \\sim q$의 대우 $q \\to p$로부터 $Q \\subset P$를 얻고 동치인 $Q-P=\\varnothing$을 찾는다.",
    "decisiveStep": "$P^C \\subset Q^C$가 $Q \\subset P$와 같음을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONTRAPOSITIVE"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "category": "삼단논법과 대우",
    "tags": [
      "수학(하)",
      "명제",
      "삼단논법"
    ],
    "content": "네 조건 $p, q, r, s$에 대하여 세 명제 $p \\to q$, $\\sim r \\to \\sim q$, $r \\to s$가 모두 참일 때, 다음 중 항상 참이라고 할 수 없는 것은? [4.2점]",
    "choices": [
      "$s \\to p$",
      "$p \\to r$",
      "$q \\to s$",
      "$\\sim s \\to \\sim q$",
      "$\\sim r \\to \\sim p$"
    ],
    "answer": "①",
    "solution": "$\\sim r \\to \\sim q$가 참이므로 그 대우인 $q \\to r$도 참이다.\n따라서 $p \\to q$, $q \\to r$, $r \\to s$가 모두 참이므로 삼단논법에 의해 $p \\to q \\to r \\to s$가 성립한다.\n그러므로 $p \\to r$, $q \\to s$가 참이고, 각각의 대우인 $\\sim s \\to \\sim q$, $\\sim r \\to \\sim p$도 참이다.\n반면 역인 $s \\to p$는 항상 참이라고 할 수 없다.",
    "questionPlan": {
      "reason": "세 명제와 대우를 연결해 삼단논법 사슬을 만들고 참이 아닌 명제를 고르는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\sim r \\to \\sim q$의 대우 $q \\to r$을 구해 $p \\to q \\to r \\to s$를 연결한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대우 변환을 통해 네 조건이 하나의 연쇄 $p\\to q\\to r\\to s$로 이어지도록 재구성하고 역 명제 $s\\to p$를 오답으로 배치하였다.",
    "primaryMethod": "$\\sim r \\to \\sim q$의 대우 $q \\to r$을 구해 $p \\to q \\to r \\to s$의 연결 관계를 세운다.",
    "decisiveStep": "가운데 조건의 대우를 취해 4개 조건을 한 줄로 연결하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYLLOGISM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-095",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "category": "전칭·특칭 명제의 부정",
    "tags": [
      "수학(하)",
      "명제",
      "이차부등식"
    ],
    "content": "명제 '어떤 실수 $x$에 대하여 $x^2-6x+2k+3 \\le 0$이다.'의 부정이 참이 되도록 하는 정수 $k$의 최솟값은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "주어진 명제의 부정은\n'모든 실수 $x$에 대하여 $x^2-6x+2k+3 > 0$이다.'이다.\n이 이차부등식이 모든 실수 $x$에 대하여 성립하려면 이차방정식 $x^2-6x+2k+3=0$의 판별식 $D < 0$이어야 한다.\n$D/4 = (-3)^2 - (2k+3) = 6-2k < 0 \\implies k > 3$\n따라서 조건을 만족시키는 정수 $k$의 최솟값은 $4$이다.",
    "questionPlan": {
      "reason": "특칭 명제의 부정을 전칭 명제로 바꾼 뒤 절대부등식 판별식을 적용하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부정 '모든 실수 $x$에 대하여 $>0$'에 대해 $D/4 < 0$을 푼다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호에 등호($\\le$)를 포함시켜 부정 시 엄격 부등호($>$)로 전환되고 $k>3$에서 정수 최솟값 $4$를 고르게 하였다.",
    "primaryMethod": "명제의 부정 '모든 실수 $x$에 대하여 $x^2-6x+2k+3 > 0$'에 판별식 $D/4 < 0$을 적용한다.",
    "decisiveStep": "$\\le 0$의 부정이 $> 0$이므로 판별식 조건 $D/4 < 0$에서 등호가 빠짐을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIVERSAL_QUAD"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.4,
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
    "category": "이웃하는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "이웃하는 순열"
    ],
    "content": "남학생 $4$명과 여학생 $2$명, 선생님 $2$명을 합하여 $8$명이 일렬로 줄을 설 때, 남학생 $4$명은 서로 이웃하고 선생님 $2$명도 서로 이웃하도록 세우는 경우의 수는? [4.4점]",
    "choices": [
      "$4! \\times 2!$",
      "$4! \\times 3! \\times 2!$",
      "$4! \\times 4! \\times 2!$",
      "$5! \\times 4! \\times 2!$",
      "$6! \\times 2!$"
    ],
    "answer": "③",
    "solution": "남학생 $4$명을 한 묶음, 선생님 $2$명을 한 묶음으로 생각하면 여학생 $2$명과 함께 총 $4$개의 대상을 일렬로 세우는 경우의 수는 $4!$이다.\n각각의 경우에 대하여 남학생 $4$명이 자리를 바꾸는 경우의 수는 $4!$, 선생님 $2$명이 자리를 바꾸는 경우의 수는 $2!$이다.\n따라서 구하는 경우의 수는 $4! \\times 4! \\times 2!$이다.",
    "questionPlan": {
      "reason": "두 집단이 각각 이웃하는 조건을 묶음 순열로 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 묶음 배열 $4!$과 두 묶음 내부 배열 $4! \\times 2!$를 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집단 인원 구성을 $(4, 2, 2)$로 바꾸어 전체 배열 $4!$과 내부 배열 $4!\\times 2!$의 구분을 확인하게 하였다.",
    "primaryMethod": "남학생 묶음, 선생님 묶음, 여학생 $2$명의 총 $4$개 대상 배열 $4!$에 내부 배열 $4!\\times 2!$를 곱한다.",
    "decisiveStep": "묶음 수와 여학생 수를 합친 전체 배열 대상이 $4$개임을 정확히 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJACENT_PAIR"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "필요조건과 충분조건",
    "tags": [
      "수학(하)",
      "명제",
      "필요조건",
      "부등식"
    ],
    "content": "두 조건 $p: x^2-4x-12 \\le 0$, $q: |x-1| < a$에 대하여 $p$가 $q$이기 위한 필요조건이 되도록 하는 자연수 $a$의 최댓값은? [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면\n$p: (x-6)(x+2) \\le 0 \\implies P = \\{x \\mid -2 \\le x \\le 6\\}$\n$q: -a < x-1 < a \\implies Q = \\{x \\mid 1-a < x < 1+a\\}$ ($a$는 자연수)\n$p$가 $q$이기 위한 필요조건이므로 $Q \\subset P$이어야 한다.\n따라서 $1-a \\ge -2$이고 $1+a \\le 6$이어야 하므로 $a \\le 3$이고 $a \\le 5$, 즉 $a \\le 3$이다.\n그러므로 자연수 $a$의 최댓값은 $3$이다.",
    "questionPlan": {
      "reason": "이차부등식과 절댓값 부등식의 필요조건 관계를 수직선 포함관계로 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$Q \\subset P$에서 $1-a \\ge -2$와 $1+a \\le 6$을 연립한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 일차부등식 $|x-1|<a$와 닫힌구간 이차부등식을 결합해 경계 등호 포함 여부를 판별하도록 발전시켰다.",
    "primaryMethod": "$p$의 진리집합 $[-2, 6]$이 $q$의 진리집합 $(1-a, 1+a)$를 포함하도록 양 끝 부등식을 연립한다.",
    "decisiveStep": "열린구간 $(1-a, 1+a)$가 닫힌구간 $[-2, 6]$에 포함되므로 $1-a=-2$일 때도 성립함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NECESSARY_SUBSET"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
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
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "색칠하기 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "색칠하기"
    ],
    "content": "다음 그림과 같이 중심 원 $A$를 둘러싼 $3$개의 부채꼴 모양 영역 $B, C, D$와 그 바깥 영역 $E$의 총 $5$개 영역에 서로 다른 $5$가지 색 중 일부 또는 전부를 사용하여 인접한 영역은 서로 다른 색으로 칠하는 방법의 수는? (단, 한 점에서만 만나는 영역은 인접하지 않은 것으로 본다.) [4.6점]<br><svg viewBox=\"0 0 210 200\" width=\"195\" height=\"186\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><rect x=\"10\" y=\"10\" width=\"190\" height=\"180\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><circle cx=\"105\" cy=\"100\" r=\"72\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"105\" y1=\"100\" x2=\"105\" y2=\"28\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"105\" y1=\"100\" x2=\"43\" y2=\"136\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"105\" y1=\"100\" x2=\"167\" y2=\"136\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"100\" r=\"24\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"105\" y=\"105\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">A</text><text x=\"64\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">B</text><text x=\"146\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">C</text><text x=\"105\" y=\"152\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">D</text><text x=\"184\" y=\"30\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">E</text></svg>",
    "choices": [
      "$120$",
      "$160$",
      "$180$",
      "$200$",
      "$240$"
    ],
    "answer": "⑤",
    "solution": "세 영역 $B, C, D$는 서로 모두 인접해 있으므로 $5$가지 색 중 서로 다른 $3$가지 색을 칠하는 방법의 수는 ${}_5P_3 = 5 \\times 4 \\times 3 = 60$이다.\n이때 영역 $A$는 $B, C, D$와 모두 인접하므로 $B, C, D$에 칠한 $3$가지 색을 제외한 나머지 $2$가지 색 중 하나를 칠할 수 있다.\n마찬가지로 바깥 영역 $E$도 $B, C, D$와 모두 인접하고 $A$와는 인접하지 않으므로 나머지 $2$가지 색 중 하나를 칠할 수 있다.\n따라서 구하는 방법의 수는 $60 \\times 2 \\times 2 = 240$이다.",
    "questionPlan": {
      "reason": "삼각형 인접 구조를 이루는 $B,C,D$와 양쪽 $A,E$에 $5$가지 색을 칠하는 경우의 수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$B,C,D$에 서로 다른 색을 칠하는 ${}_5P_3$에 $A$의 $2$가지와 $E$의 $2$가지를 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동심원 부채꼴 3개와 내·외부 영역 구조로 바꾸어 $A$와 $E$가 인접하지 않으면서 모두 $B,C,D$와 인접함을 파악하게 하였다.",
    "primaryMethod": "서로 모두 인접한 $B, C, D$를 먼저 ${}_5P_3$으로 칠한 뒤 $A$와 $E$에 각각 남은 $2$가지 색을 칠한다.",
    "decisiveStep": "$A$와 $E$는 서로 인접하지 않으므로 같은 색을 칠할 수 있어 각각 $2$가지씩 선택 가능함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJACENT_DIFF"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.7,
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
    "category": "부분집합의 개수와 명제",
    "tags": [
      "수학(하)",
      "집합",
      "명제",
      "여사건"
    ],
    "content": "전체집합 $U=\\{1,2,3,4,5,6\\}$의 공집합이 아닌 부분집합 $P$에 대하여 명제 '집합 $P$의 모든 원소는 $6$의 약수가 아니다.'가 거짓이 되도록 하는 집합 $P$의 개수는? [4.7점]",
    "choices": [
      "$56$",
      "$60$",
      "$61$",
      "$62$",
      "$63$"
    ],
    "answer": "②",
    "solution": "명제 '집합 $P$의 모든 원소는 $6$의 약수가 아니다.'가 거짓이므로 그 부정인 명제 '집합 $P$의 어떤 원소는 $6$의 약수이다.'가 참이다.\n즉, $P$는 $6$의 약수인 원소 $\\{1, 2, 3, 6\\}$ 중 적어도 하나를 포함해야 한다.\n전체 공집합이 아닌 부분집합의 개수는 $2^6 - 1 = 63$이고,\n$6$의 약수를 하나도 포함하지 않는 공집합이 아닌 부분집합은 $\\{4, 5\\}$의 부분집합 중 공집합을 제외한 $2^2 - 1 = 3$개이다.\n따라서 구하는 집합 $P$의 개수는 $63 - 3 = 60$이다.",
    "questionPlan": {
      "reason": "전칭 명제가 거짓인 조건을 부정으로 해석해 부분집합 개수를 여사건으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 $2^6-1$에서 $\\{4,5\\}$의 공집합 제외 부분집합 $2^2-1$을 뺀다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "참인 특칭 명제를 직접 주던 기존 문항을 '전칭 명제가 거짓'이라는 표현으로 바꾸어 부정 판별을 한 단계 추가하였다.",
    "primaryMethod": "주어진 전칭 명제가 거짓임을 부정해 '$6$의 약수 중 적어도 하나를 포함'으로 바꾼 뒤 여사건으로 센다.",
    "decisiveStep": "공집합을 제외한 전체 $2^6-1$에서 $\\{4,5\\}$의 비공집합 부분집합 $2^2-1$을 빼는 단계이다.",
    "crossConceptKeys": [
      "CC_SET_PROPOSITION"
    ],
    "conditionKeys": [
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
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
      "산술기하평균"
    ],
    "content": "$x > 0$, $y > 0$이고 $2x+3y=12$일 때, $\\dfrac{2}{x}+\\dfrac{3}{y}$의 최솟값은? [4.8점]",
    "choices": [
      "$\\dfrac{13}{12}$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{25}{12}$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "$(2x+3y)\\left(\\dfrac{2}{x}+\\dfrac{3}{y}\\right) = 4 + \\dfrac{6x}{y} + \\dfrac{6y}{x} + 9 = 13 + 6\\left(\\dfrac{x}{y}+\\dfrac{y}{x}\\right)$이다.\n$x > 0$, $y > 0$이므로 산술평균과 기하평균의 관계에 의해\n$\\dfrac{x}{y}+\\dfrac{y}{x} \\ge 2\\sqrt{\\dfrac{x}{y}\\cdot\\dfrac{y}{x}} = 2$\n따라서 $(2x+3y)\\left(\\dfrac{2}{x}+\\dfrac{3}{y}\\right) \\ge 13 + 6 \\times 2 = 25$이다.\n$2x+3y=12$이므로 $\\dfrac{2}{x}+\\dfrac{3}{y} \\ge \\dfrac{25}{12}$이다. (등호는 $x=y=\\dfrac{12}{5}$일 때 성립)\n그러므로 최솟값은 $\\dfrac{25}{12}$이다.",
    "questionPlan": {
      "reason": "두 양수의 일차식 조건과 역수 합의 곱을 전개해 산술기하평균으로 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(2x+3y)(\\frac{2}{x}+\\frac{3}{y})$를 전개해 $13+6(\\frac{x}{y}+\\frac{y}{x})$에 산술기하평균을 쓴다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 비율이 대칭인 $(2x+3y)$와 $(\\frac{2}{x}+\\frac{3}{y})$를 곱해 분수 최솟값 $\\frac{25}{12}$를 구하도록 설계하였다.",
    "primaryMethod": "$(2x+3y)\\left(\\dfrac{2}{x}+\\dfrac{3}{y}\\right)$를 전개한 뒤 $\\dfrac{x}{y}+\\dfrac{y}{x} \\ge 2$를 적용하고 $12$로 나눈다.",
    "decisiveStep": "주어진 식 $2x+3y=12$를 곱해 전개한 뒤 등호 조건까지 확인하고 $12$로 나누는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AMGM_POSITIVE"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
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
    "category": "유리식의 항등식",
    "tags": [
      "수학(하)",
      "유리식",
      "항등식"
    ],
    "content": "$x \\ne 1$, $x \\ne -3$인 모든 실수 $x$에 대하여 등식 $\\dfrac{4}{x-1}-\\dfrac{1}{x+3}-\\dfrac{5}{x^2+2x-3}=\\dfrac{ax+b}{x^2+2x-3}$이 성립할 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4.1점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "③",
    "solution": "$x^2+2x-3 = (x-1)(x+3)$이므로 좌변을 통분하여 정리하면\n$\\dfrac{4(x+3)-(x-1)-5}{(x-1)(x+3)} = \\dfrac{3x+8}{x^2+2x-3}$이다.\n따라서 $a=3$, $b=8$이므로 $a+b=3+8=11$이다.",
    "questionPlan": {
      "reason": "세 유리식을 통분해 분자의 계수를 비교하는 항등식 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(x-1)(x+3)$으로 통분해 분자 $3x+8$을 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 $x^2+2x-3$의 인수분해와 세 분수식의 통분·계수비교를 연습하는 기본 문항이다.",
    "primaryMethod": "$x^2+2x-3=(x-1)(x+3)$으로 통분해 분자를 전개·정리한다.",
    "decisiveStep": "분자 $4(x+3)-(x-1)-5$에서 괄호 앞 음수 부호를 정확히 분배하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL_EXPR"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 4.2,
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
    "category": "유리함수의 대칭성과 역함수",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭성",
      "역함수"
    ],
    "content": "유리함수 $y=\\dfrac{bx+c}{x+a}$의 그래프가 두 직선 $y=x+2$와 $y=-x+6$에 대하여 각각 대칭이고, 그 역함수의 그래프가 점 $(5, 3)$을 지날 때, 상수 $a, b, c$의 곱 $abc$의 값은? [4.2점]",
    "choices": [
      "$-56$",
      "$-28$",
      "$28$",
      "$42$",
      "$56$"
    ],
    "answer": "⑤",
    "solution": "유리함수의 두 대칭 직선의 교점이 두 점근선의 교점이다.\n$x+2 = -x+6$에서 $2x=4 \\implies x=2$, $y=4$이므로 두 점근선은 $x=2$, $y=4$이다.\n따라서 $a=-2$, $b=4$이므로 $y=\\dfrac{4x+c}{x-2}$이다.\n역함수의 그래프가 점 $(5, 3)$을 지나므로 원래 함수의 그래프는 점 $(3, 5)$를 지난다.\n$5 = \\dfrac{4(3)+c}{3-2} = 12+c \\implies c=-7$\n따라서 $abc = (-2) \\times 4 \\times (-7) = 56$이다.",
    "questionPlan": {
      "reason": "두 대칭 직선의 교점으로 점근선을 찾고 역함수가 지나는 점을 대칭시켜 미정계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점 $(2,4)$에서 $a=-2, b=4$를 구하고 정점 $(3,5)$를 대입해 $c=-7$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 대칭 직선의 교점으로 점근선을 얻고 역함수의 정점 $(5,3)$을 $(3,5)$로 바꾸어 대입하는 복합 문항이다.",
    "primaryMethod": "두 대칭 직선 $y=x+2, y=-x+6$의 교점 $(2,4)$로 $a, b$를 구하고 점 $(3,5)$를 대입해 $c$를 찾는다.",
    "decisiveStep": "역함수가 $(5,3)$을 지난다는 조건을 원함수가 $(3,5)$를 지난다는 조건으로 전환하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_INVERSE"
    ],
    "conditionKeys": [
      "COND_SYMMETRY_CENTER",
      "COND_INVERSE_SWAP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 그래프와 성질",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "사분면"
    ],
    "content": "무리함수 $f(x)=-\\sqrt{-2x+6}+2$의 그래프에 대한 설명으로 옳지 않은 것은? [4.3점]",
    "choices": [
      "정의역은 $\\{x \\mid x \\le 3\\}$이다.",
      "제$4$사분면을 지나지 않는다.",
      "치역은 $\\{y \\mid y \\le 2\\}$이다.",
      "함수 $y=-\\sqrt{-2x}$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이다.",
      "$f^{-1}(x)=-\\dfrac{1}{2}(x-2)^2+3$ ($x \\le 2$)이다."
    ],
    "answer": "②",
    "solution": "$f(x)=-\\sqrt{-2(x-3)}+2$이므로 정의역은 $\\{x \\mid x \\le 3\\}$, 치역은 $\\{y \\mid y \\le 2\\}$이다. (①, ③ 참)\n그래프의 시작점이 $(3, 2)$이고 $y=-\\sqrt{-2x}$의 그래프를 $x$축으로 $3$, $y$축으로 $2$만큼 평행이동한 것이다. (④ 참)\n또한 $x=0$일 때 $f(0)=2-\\sqrt{6} < 0$이고 $x=1$일 때 $f(1)=0$이므로, $0 < x < 1$에서 $y < 0$이 되어 제$4$사분면을 지난다. (② 거짓)\n역함수는 $y-2=-\\sqrt{-2x+6}$ ($y \\le 2$)에서 $(y-2)^2=-2x+6 \\implies x=-\\dfrac{1}{2}(y-2)^2+3$이므로 $f^{-1}(x)=-\\dfrac{1}{2}(x-2)^2+3$ ($x \\le 2$)이다. (⑤ 참)\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "reason": "무리함수의 정의역, 치역, 평행이동, 지나는 사분면, 역함수를 종합 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x$절편 $1$과 $y$절편 $2-\\sqrt{6}<0$을 확인해 제4사분면을 지남을 보인다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면에서 시작해 왼쪽 아래로 뻗는 무리함수의 $x$절편과 $y$절편을 계산해 제4사분면 통과 여부를 판별하게 하였다.",
    "primaryMethod": "시작점 $(3,2)$, $x$절편 $(1,0)$, $y$절편 $(0, 2-\\sqrt{6})$을 구해 지나는 사분면과 역함수를 확인한다.",
    "decisiveStep": "$y$절편 $2-\\sqrt{6} < 0$과 $x$절편 $1 > 0$을 비교해 제$4$사분면을 지남을 밝히는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IRRATIONAL_PROPS"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-118",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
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
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수가 지나는 사분면",
    "tags": [
      "수학(하)",
      "유리함수",
      "사분면"
    ],
    "content": "유리함수 $y=\\dfrac{3x+2k-10}{x-2}$의 그래프가 제$3$사분면을 지나지 않도록 하는 모든 자연수 $k$의 개수는? [4.4점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$y=\\dfrac{3(x-2)+2k-4}{x-2}=3+\\dfrac{2k-4}{x-2}$이므로 두 점근선은 $x=2, y=3$이다.\n(i) $2k-4 \\le 0$, 즉 $k \\le 2$인 경우:\n$k=2$이면 $y=3$ ($x \\ne 2$)이고, $k=1$이면 $x<2$에서 $y>3$이므로 두 경우 모두 제$3$사분면을 지나지 않는다.\n(ii) $2k-4 > 0$, 즉 $k > 2$인 경우:\n$x<2$인 부분이 제$3$사분면을 지나지 않으려면 $x=0$일 때의 $y$절편이 $0$ 이상이어야 한다.\n$\\dfrac{2k-10}{-2} = 5-k \\ge 0 \\implies k \\le 5$\n(i), (ii)에 의해 자연수 $k$는 $1, 2, 3, 4, 5$의 $5$개이다.",
    "questionPlan": {
      "reason": "분자의 미정계수 $2k-4$의 부호에 따라 경우를 나누어 제3사분면을 지나지 않을 자연수 $k$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k\\le 2$일 때와 $k>2$일 때로 나누어 $y$절편 $5-k\\ge 0$ 조건을 결합한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 분자 $2k-4$가 $0$ 이하인 경우($k=1,2$)까지 빠뜨리지 않고 점검해야 정답 $5$를 얻는 문항이다.",
    "primaryMethod": "표준형 $3+\\dfrac{2k-4}{x-2}$에서 $2k-4 \\le 0$인 경우와 $2k-4 > 0$인 경우의 $y$절편 조건을 함께 본다.",
    "decisiveStep": "$2k-4 \\le 0$일 때 $x<2$인 그래프가 항상 $y \\ge 3$ 위에 있어 제$3$사분면을 지나지 않음을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AVOID_QUADRANT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-111",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 그래프와 직선의 부등식",
    "tags": [
      "수학(하)",
      "무리함수",
      "직선",
      "최솟값"
    ],
    "content": "$2 \\le x \\le 7$에서 부등식 $ax+2 \\le \\sqrt{x+2}+1 \\le bx+2$가 항상 성립할 때, 상수 $a, b$에 대하여 $b-a$의 최솟값은? [4.5점]",
    "choices": [
      "$\\dfrac{1}{7}$",
      "$\\dfrac{5}{28}$",
      "$\\dfrac{3}{14}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{2}{7}$"
    ],
    "answer": "③",
    "solution": "두 직선 $y=ax+2$와 $y=bx+2$는 모두 점 $(0, 2)$를 지난다.\n함수 $f(x)=\\sqrt{x+2}+1$은 구간 $[2, 7]$에서 증가하며 위로 볼록한 곡선이고, 양 끝점은 $(2, 3)$과 $(7, 4)$이다.\n- $y=ax+2$가 항상 곡선 아래에 있으려면 기울기 $a$는 점 $(0, 2)$와 $(7, 4)$를 잇는 직선의 기울기 이하이어야 하므로 $a \\le \\dfrac{4-2}{7-0} = \\dfrac{2}{7}$이다.\n- $y=bx+2$가 항상 곡선 위에 있으려면 점 $(0, 2)$와 $(2, 3)$을 잇는 직선 $y=\\dfrac{1}{2}x+2$의 기울기 $\\dfrac{1}{2}$에 대해 $\\dfrac{1}{2}x+2 - (\\sqrt{x+2}+1) = \\left(\\dfrac{x}{2}+1\\right)-\\sqrt{x+2} \\ge 0$ ($x \\ge 2$일 때 $\\left(\\dfrac{x}{2}+1\\right)^2-(x+2)=\\dfrac{x^2}{4}-1 \\ge 0$)이므로 $b \\ge \\dfrac{1}{2}$이다.\n따라서 $b-a$의 최솟값은 $\\dfrac{1}{2} - \\dfrac{2}{7} = \\dfrac{3}{14}$이다.",
    "questionPlan": {
      "reason": "정점 $(0,2)$를 지나는 두 직선 사이에 위로 볼록한 무리함수가 끼일 기울기 차의 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양 끝점 $(2,3), (7,4)$와 정점 $(0,2)$ 사이의 기울기를 비교하고 $\\frac{x^2}{4}-1 \\ge 0$으로 위쪽 직선을 검증한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 증가 무리함수 $\\sqrt{x+2}+1$에서 정점 $(0,2)$와 양 끝점의 기울기를 비교해 $b-a$ 최솟값을 구하는 고난도 문항이다.",
    "primaryMethod": "정점 $(0,2)$에서 구간 양 끝점 $(2,3), (7,4)$까지의 기울기 $\\dfrac{1}{2}, \\dfrac{2}{7}$과 곡선의 볼록성을 비교한다.",
    "decisiveStep": "곡선 $\\sqrt{x+2}+1$이 직선 $\\frac{1}{2}x+2$보다 항상 아래에 있음을 $\\left(\\frac{x}{2}+1\\right)^2-(x+2)\\ge 0$으로 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_CONVEX_SLOPE_BOUND"
    ],
    "conditionKeys": [
      "COND_INTERVAL_INEQ"
    ],
    "integrationPattern": "SYNTHESIS",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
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
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 대칭이동과 평행이동",
    "tags": [
      "수학(하)",
      "무리함수",
      "대칭이동",
      "평행이동"
    ],
    "content": "무리함수 $y=\\sqrt{2x-4}$의 그래프를 원점에 대하여 대칭이동한 후, $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 그래프가 점 $(k, 1)$을 지날 때, 상수 $k$의 값은? [4.6점]",
    "choices": [
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "$y=\\sqrt{2x-4}$를 원점에 대하여 대칭이동하면 $-y=\\sqrt{-2x-4}$, 즉 $y=-\\sqrt{-2x-4}$이다.\n이를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동하면\n$y = -\\sqrt{-2(x+2)-4}+3 = -\\sqrt{-2x-8}+3$이다.\n이 그래프가 점 $(k, 1)$을 지나므로\n$1 = -\\sqrt{-2k-8}+3 \\implies \\sqrt{-2k-8} = 2 \\implies -2k-8 = 4 \\implies k = -6$이다.",
    "questionPlan": {
      "reason": "원점 대칭이동 후 평행이동을 적용한 무리함수가 지나는 점의 $x$좌표를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$-y=\\sqrt{-2x-4}$에 $x\\to x+2$, $y\\to y-3$을 대입한 뒤 $(k,1)$을 대입한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 후 축 대칭하던 순서를 '원점 대칭이동 후 평행이동'으로 바꾸어 변환 순서와 부호 처리를 점검하게 하였다.",
    "primaryMethod": "원점 대칭($x\\to -x, y\\to -y$) 후 평행이동($x\\to x+2, y\\to y-3$)을 순서대로 적용하고 $(k,1)$을 대입한다.",
    "decisiveStep": "원점 대칭된 $-2x$에 $x+2$를 대입할 때 괄호 $-2(x+2)$를 정확히 처리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GRAPH_TRANSFORM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-116",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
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
    "category": "유리함수의 평행이동과 계수",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "평행이동"
    ],
    "content": "유리함수 $y=\\dfrac{ax+b}{x+c}$의 그래프의 두 점근선의 방정식이 $x=-2$, $y=4$이고, 평행이동에 의하여 함수 $y=-\\dfrac{5}{x}$의 그래프와 겹쳐질 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.7점]",
    "choices": [
      "$5$",
      "$7$",
      "$8$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "두 점근선이 $x=-2$, $y=4$이고 $y=-\\dfrac{5}{x}$의 그래프와 평행이동에 의해 겹쳐지므로\n$y = -\\dfrac{5}{x+2} + 4 = \\dfrac{4(x+2)-5}{x+2} = \\dfrac{4x+3}{x+2}$이다.\n따라서 $a=4$, $b=3$, $c=2$이므로 $a+b+c=4+3+2=9$이다.",
    "questionPlan": {
      "reason": "점근선과 기본형 계수로부터 일반형 유리함수의 세 계수 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$-\\frac{5}{x+2}+4$를 통분해 $\\frac{4x+3}{x+2}$를 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 겹쳐지는 기본형을 결합해 표준형을 세운 뒤 일반형으로 통분하여 세 상수의 합을 구하는 문항이다.",
    "primaryMethod": "표준형 $y=-\\dfrac{5}{x+2}+4$를 세운 뒤 통분하여 일반형 $\\dfrac{ax+b}{x+c}$와 비교한다.",
    "decisiveStep": "표준형 분자에 $-5$를 그대로 두고 통분해 $b=4(2)-5=3$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GRAPH_TRANSLATION"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-109",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수와 대칭 직선의 교점 거리",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭성",
      "거리"
    ],
    "content": "유리함수 $f(x)=\\dfrac{2x+10}{x-1}$의 그래프가 직선 $y=ax+b$ ($a > 0$)에 대하여 대칭이고, $y=f(x)$의 그래프와 이 직선이 만나는 두 점을 $A, B$라 할 때, 선분 $AB$의 길이는? [4.7점]",
    "choices": [
      "$2\\sqrt{6}$",
      "$4\\sqrt{6}$",
      "$6\\sqrt{3}$",
      "$8\\sqrt{2}$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$f(x)=\\dfrac{2(x-1)+12}{x-1}=2+\\dfrac{12}{x-1}$이므로 두 점근선의 교점은 $(1, 2)$이다.\n기울기 $a > 0$인 대칭 직선은 점 $(1, 2)$를 지나고 기울기가 $1$인 직선이므로 $y=x+1$이다.\n$y=f(x)$와 직선 $y=x+1$의 교점의 $x$좌표는\n$2+\\dfrac{12}{x-1}=x+1 \\implies \\dfrac{12}{x-1}=x-1 \\implies (x-1)^2=12$\n따라서 $x = 1 \\pm 2\\sqrt{3}$이고, 두 점 $A, B$의 $x$좌표의 차는 $4\\sqrt{3}$이다.\n직선의 기울기가 $1$이므로 $y$좌표의 차도 $4\\sqrt{3}$이고,\n$\\overline{AB} = \\sqrt{(4\\sqrt{3})^2 + (4\\sqrt{3})^2} = 4\\sqrt{6}$이다.",
    "questionPlan": {
      "reason": "유리함수의 기울기 1 대칭 직선과 곡선의 두 교점 사이 거리를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭 직선 $y=x+1$과 연립해 $(x-1)^2=12$를 풀고 $\\sqrt{2}\\Delta x$로 거리를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점 $(1,2)$와 표준형 분자 $12$를 구해 대칭 직선과의 두 교점 거리를 $\\sqrt{2}|\\alpha-\\beta|$로 계산하는 문항이다.",
    "primaryMethod": "표준형 $2+\\dfrac{12}{x-1}$에서 대칭 직선 $y=x+1$을 구하고 $(x-1)^2=12$로 두 교점 거리를 계산한다.",
    "decisiveStep": "연립방정식이 $(x-1)^2=12$로 바로 정리되어 두 근의 차 $4\\sqrt{3}$에 $\\sqrt{2}$를 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRY_CENTER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "평행이동된 무리함수와 직선의 비",
    "tags": [
      "수학(하)",
      "무리함수",
      "직선",
      "내분"
    ],
    "content": "다음 그림과 같이 세 곡선 $y=\\sqrt{x}+4$, $y=\\sqrt{x}$, $y=\\sqrt{x-4}$가 직선 $y=-x+k$와 만나는 점을 각각 $A, B, C$라 할 때, $\\overline{AB}=3\\overline{BC}$가 되도록 하는 상수 $k$의 값은? [4.8점]<br><svg viewBox=\"0 0 230 200\" width=\"220\" height=\"190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"15\" y1=\"165\" x2=\"215\" y2=\"165\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"185\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"208\" y=\"159\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"40\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"23\" y=\"177\" font-size=\"10\" fill=\"#475569\">O</text><path d=\"M 35 105 Q 90 70 190 55\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><path d=\"M 35 165 Q 90 130 190 115\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><path d=\"M 95 165 Q 140 135 205 123\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"30\" y1=\"65\" x2=\"145\" y2=\"180\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><circle cx=\"52\" cy=\"87\" r=\"2.8\" fill=\"#0f172a\"/><circle cx=\"95\" cy=\"130\" r=\"2.8\" fill=\"#0f172a\"/><circle cx=\"110\" cy=\"145\" r=\"2.8\" fill=\"#0f172a\"/><text x=\"58\" y=\"84\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">A</text><text x=\"100\" y=\"126\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text><text x=\"115\" y=\"143\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text></svg>",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "세 점 $A, B, C$의 $y$좌표를 각각 $y_A, y_B, y_C$라 하고 $y_B = t$ ($t \\ge 0$)라 하자.\n점 $B(t^2, t)$가 직선 $y=-x+k$ 위의 점이므로 $k = t^2+t$이다.\n점 $A$는 $y=\\sqrt{x}+4$ 위의 점이므로 $y_A = \\sqrt{x_A}+4$에서 $x_A = (y_A-4)^2$이다.\n점 $C$는 $y=\\sqrt{x-4}$ 위의 점이므로 $x_C = y_C^2+4$이다.\n두 점 $A, C$도 직선 $y=-x+k$ 위의 점이므로\n$(y_A-4)^2 + y_A = k = t^2+t$, $y_C^2 + 4 + y_C = k = t^2+t$\n따라서 $(y_A-4)^2 + (y_A-4) = y_C^2 + y_C$이다.\n$y_A - 4 \\ge 0$, $y_C \\ge 0$이므로 $y_A - 4 = y_C$이다.\n한편 직선 $y=-x+k$ 위에서 $\\overline{AB} = 3\\overline{BC}$이므로 $y$좌표의 차에서도 $y_A - y_B = 3(y_B - y_C)$가 성립한다.\n$y_A = y_C + 4$, $y_B = t$를 대입하면 $(y_C+4)-t = 3(t-y_C) \\implies 4y_C = 4t-4 \\implies y_C = t-1$이다.\n이를 $y_C^2+y_C+4 = t^2+t$에 대입하면\n$(t-1)^2+(t-1)+4 = t^2+t \\implies t^2-t+4 = t^2+t \\implies 2t=4 \\implies t=2$\n따라서 $k = 2^2+2 = 6$이다.",
    "questionPlan": {
      "reason": "세 무리곡선과 기울기 $-1$ 직선의 교점 비율 $\\overline{AB}=3\\overline{BC}$로 직선 절편 $k$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y_A-4=y_C$ 항등성과 길이 비 $y_A-y_B=3(y_B-y_C)$를 연립해 $t=2, k=6$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 평행이동 곡선 위의 교점 좌표가 $(y_A-4)^2+(y_A-4)=y_C^2+y_C$로 같아짐을 이용해 $y_A-4=y_C$를 이끌어내는 최고난도 문항이다.",
    "primaryMethod": "직선 $y=-x+k$ 위의 세 교점 식을 비교해 $y_A-4=y_C$를 얻고 $\\overline{AB}=3\\overline{BC}$와 연립한다.",
    "decisiveStep": "$(y_A-4)^2+(y_A-4)=y_C^2+y_C$에서 양수 조건으로 $y_A-4=y_C$를 도출하는 단계이다.",
    "crossConceptKeys": [
      "CC_LINE_SEGMENT_RATIO"
    ],
    "conditionKeys": [
      "COND_SEGMENT_RATIO"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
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
    "category": "코시-슈바르츠 부등식",
    "tags": [
      "수학(하)",
      "절대부등식",
      "코시슈바르츠부등식",
      "서술형"
    ],
    "content": "실수 $x, y$가 $x^2+y^2=13$을 만족시킬 때, $2x-3y$의 최댓값과 최솟값, 그리고 그때의 $x, y$의 값을 각각 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "최댓값 $13$ ($x=2, y=-3$), 최솟값 $-13$ ($x=-2, y=3$)",
    "solution": "$x, y$가 실수이므로 코시-슈바르츠 부등식에 의해\n$(2^2+(-3)^2)(x^2+y^2) \\ge (2x-3y)^2$\n$13 \\times 13 \\ge (2x-3y)^2 \\implies -13 \\le 2x-3y \\le 13$\n등호는 $\\dfrac{x}{2}=\\dfrac{y}{-3}$일 때 성립하므로 $\\dfrac{x}{2}=\\dfrac{y}{-3}=t$라 하면 $x=2t, y=-3t$이다.\n이를 $x^2+y^2=13$에 대입하면 $4t^2+9t^2=13 \\implies t^2=1 \\implies t=\\pm 1$이다.\n- $t=1$일 때: $x=2, y=-3$이고 최댓값은 $13$이다.\n- $t=-1$일 때: $x=-2, y=3$이고 최솟값은 $-13$이다.",
    "questionPlan": {
      "reason": "코시-슈바르츠 부등식을 이용해 일차식의 최대·최소와 등호 조건의 $(x,y)$를 서술하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$13\\cdot 13 \\ge (2x-3y)^2$과 등호 조건 $\\frac{x}{2}=\\frac{y}{-3}=t$를 서술한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값·최솟값과 함께 등호 성립 조건에서의 $(x,y)$ 좌표쌍까지 모두 구해 서술하도록 구성하였다.",
    "primaryMethod": "코시-슈바르츠 부등식 $(2^2+(-3)^2)(x^2+y^2) \\ge (2x-3y)^2$과 등호 조건 $\\dfrac{x}{2}=\\dfrac{y}{-3}$을 연립한다.",
    "decisiveStep": "등호 조건 $x=2t, y=-3t$를 $x^2+y^2=13$에 대입해 $t=\\pm 1$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CAUCHY_EQUALITY"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-099",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "대우를 이용한 증명",
    "tags": [
      "수학(하)",
      "명제",
      "증명",
      "대우",
      "서술형"
    ],
    "content": "명제 '자연수 $n$에 대하여 $n^2$이 짝수이면 $n$도 짝수이다.'가 참임을 대우를 이용하여 증명하시오. [5점]",
    "choices": [],
    "answer": "증명 과정 참조",
    "solution": "주어진 명제의 대우는\n'자연수 $n$에 대하여 $n$이 홀수이면 $n^2$도 홀수이다.'이다.\n자연수 $n$이 홀수이므로 $n = 2k-1$ ($k$는 자연수)로 놓을 수 있다.\n그러면 $n^2 = (2k-1)^2 = 4k^2-4k+1 = 2(2k^2-2k)+1$이다.\n이때 $2k^2-2k$는 $0$ 이상의 정수이므로 $n^2$은 홀수이다.\n따라서 주어진 명제의 대우가 참이므로 원래의 명제도 참이다.",
    "questionPlan": {
      "reason": "짝수 조건 명제를 대우를 이용해 직접 증명하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우 '$n$이 홀수이면 $n^2$도 홀수'에서 $n=2k-1$을 대입해 홀수임을 보인다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "귀류법 대신 대우를 이용한 증명법을 명시해 가정과 결론의 부정 전환 및 $n=2k-1$ 대입 논리를 서술하게 하였다.",
    "primaryMethod": "대우 '$n$이 홀수이면 $n^2$도 홀수이다'를 세우고 $n=2k-1$을 제곱해 $2(2k^2-2k)+1$ 꼴로 정리한다.",
    "decisiveStep": "대우 명제를 정확히 쓰고 $n^2$이 $2(\\text{정수})+1$ 꼴임을 보이는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONTRAPOSITIVE"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
    "templateKey": null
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
    "category": "유리함수의 역함수",
    "tags": [
      "수학(하)",
      "유리함수",
      "역함수",
      "서술형"
    ],
    "content": "유리함수 $f(x)=\\dfrac{4x-1}{3x+6}$의 역함수 $f^{-1}(x)$를 구하는 과정을 서술하고, $f^{-1}(x)$의 정의역과 치역을 각각 구하시오. [5점]",
    "choices": [],
    "answer": "$f^{-1}(x)=\\dfrac{-6x-1}{3x-4}$, 정의역: $\\left\\{x \\,\\middle|\\, x \\ne \\dfrac{4}{3}\\text{인 실수}\\right\\}$, 치역: $\\{y \\mid y \\ne -2\\text{인 실수}\\}$",
    "solution": "$y=\\dfrac{4x-1}{3x+6}$에서 정의역은 $\\{x \\mid x \\ne -2\\text{인 실수}\\}$, 치역은 $\\left\\{y \\,\\middle|\\, y \\ne \\dfrac{4}{3}\\text{인 실수}\\right\\}$이다.\n양변에 $3x+6$을 곱하여 $x$에 대하여 풀면\n$y(3x+6)=4x-1 \\implies (3y-4)x=-6y-1 \\implies x=\\dfrac{-6y-1}{3y-4}$\n$x$와 $y$를 서로 바꾸면 역함수는\n$f^{-1}(x) = \\dfrac{-6x-1}{3x-4}$이다.\n따라서 $f^{-1}(x)$의 정의역은 $\\left\\{x \\,\\middle|\\, x \\ne \\dfrac{4}{3}\\text{인 실수}\\right\\}$, 치역은 $\\{y \\mid y \\ne -2\\text{인 실수}\\}$이다.",
    "questionPlan": {
      "reason": "유리함수의 역함수 식과 정의역·치역을 점근선과 연결해 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x$에 대하여 정리 후 $x, y$를 교환해 역함수 식과 점근선 제외 집합을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모와 분자의 일차항 계수가 $3, 4$로 달라 정의역과 치역의 제외값이 유리수 $\\frac{4}{3}$와 정수 $-2$로 구별되게 설계하였다.",
    "primaryMethod": "$y=\\dfrac{4x-1}{3x+6}$을 $x$에 대하여 정리한 뒤 $x, y$를 바꾸고, 원함수의 치역·정의역을 맞바꾼다.",
    "decisiveStep": "역함수의 정의역과 치역이 원함수의 치역과 정의역임을 정확히 서술하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INVERSE_SWAP"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수의 그래프와 사각형의 넓이",
    "tags": [
      "수학(하)",
      "무리함수",
      "사다리꼴",
      "넓이",
      "서술형"
    ],
    "content": "두 함수 $f(x)=\\sqrt{4x}$, $g(x)=\\sqrt{x}$의 그래프와 직선 $x=n$이 만나는 점을 각각 $A, B$라 하고, 직선 $x=n+5$가 만나는 점을 각각 $C, D$라 하자. 사각형 $ACDB$의 넓이가 $\\dfrac{25}{2}$일 때, 자연수 $n$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$4$",
    "solution": "네 점의 좌표는 각각 $A(n, 2\\sqrt{n})$, $B(n, \\sqrt{n})$, $C(n+5, 2\\sqrt{n+5})$, $D(n+5, \\sqrt{n+5})$이다.\n따라서 $\\overline{AB} = 2\\sqrt{n}-\\sqrt{n} = \\sqrt{n}$, $\\overline{CD} = 2\\sqrt{n+5}-\\sqrt{n+5} = \\sqrt{n+5}$이다.\n사각형 $ACDB$는 선분 $AB$와 선분 $CD$가 평행하고 높이가 $(n+5)-n=5$인 사다리꼴이므로 그 넓이는\n$\\dfrac{1}{2}(\\overline{AB}+\\overline{CD}) \\times 5 = \\dfrac{5}{2}(\\sqrt{n}+\\sqrt{n+5}) = \\dfrac{25}{2}$\n따라서 $\\sqrt{n}+\\sqrt{n+5} = 5$이다.\n$\\sqrt{n+5} = 5-\\sqrt{n}$의 양변을 제곱하면\n$n+5 = 25-10\\sqrt{n}+n \\implies 10\\sqrt{n} = 20 \\implies \\sqrt{n} = 2 \\implies n = 4$이다.\n($5-\\sqrt{4}=3 > 0$이므로 성립한다.)",
    "questionPlan": {
      "reason": "두 무리함수와 두 수직선이 만드는 사다리꼴 넓이 식에서 무리방정식을 풀어 $n$을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\overline{AB}=\\sqrt{n}, \\overline{CD}=\\sqrt{n+5}$로 사다리꼴 넓이 식을 세우고 제곱해 $n=4$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 계수 대신 $\\sqrt{4x}=2\\sqrt{x}$를 사용해 깔끔한 유리수 넓이 $\\frac{25}{2}$로부터 무리방정식을 풀어 $n=4$를 구하게 하였다.",
    "primaryMethod": "두 수직선 위의 선분 길이 $\\sqrt{n}, \\sqrt{n+5}$로 사다리꼴 넓이 식을 세우고 무리방정식 $\\sqrt{n}+\\sqrt{n+5}=5$를 푼다.",
    "decisiveStep": "무리방정식 $\\sqrt{n+5}=5-\\sqrt{n}$을 제곱하여 $10\\sqrt{n}=20$을 얻고 무연근 여부를 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_IRRAT_GEOM_EQ"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  }
];
