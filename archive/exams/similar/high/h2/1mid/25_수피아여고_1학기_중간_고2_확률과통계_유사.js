/* 25_수피아여고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "25_수피아여고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "25_수피아여고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "25_수피아여고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/25_수피아여고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2022",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-20",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "Q01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "서로 다른 귤 $5$개를 원형으로 배열하는 모든 경우의 수는 $120$이다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "②",
    "solution": "서로 다른 $5$개를 원형으로 배열하는 원순열의 수는 $(5-1)!=4!=24$이다. 따라서 $120$이라는 설명은 거짓(X)이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원순열 공식 (n-1)!의 단순 적용으로 참·거짓을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "서로 다른 5개의 원순열 수 (5-1)!=24를 계산해 120과 대조",
    "decisiveStep": "원순열 공식 (n-1)!에 n=5 대입해 참·거짓 판정",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_CIRCULAR_PERMUTATION",
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "원순열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "Q02",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-02",
    "subUnitKey": "H22-PS-02-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "이항정리",
    "tags": [
      "H22-PS-02",
      "H22-PS-02-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "다항식 $(a+b)^n$의 전개식에서 $a^{n-r}b^r$의 계수와 $a^r b^{n-r}$의 계수는 서로 같다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "①",
    "solution": "$a^{n-r}b^r$의 계수는 ${}_n\\mathrm{C}_r$이고 $a^r b^{n-r}$의 계수는 ${}_{n}\\mathrm{C}_{n-r}$이다. 조합의 성질 ${}_n\\mathrm{C}_r={}_{n}\\mathrm{C}_{n-r}$에 의해 두 계수는 항상 같다. 따라서 참(O), 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항정리 계수의 대칭성을 확인하는 개념 문항이다.",
    "level": "하",
    "primaryMethod": "이항계수 대칭성 nCr = nC(n-r)을 이용해 두 항의 계수 일치 판정",
    "decisiveStep": "이항계수 대칭성 nCr=nC(n-r) 적용",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식의 항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리 > 전개식의 항 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "계수"
      ],
      "method": [
        "이항정리",
        "조합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "Q03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "$4$명의 학생이 세 영화 $\\mathrm{A, B, C}$ 중에서 각각 관람할 영화를 $1$편씩 택하는 모든 경우의 수는 $64$이다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "②",
    "solution": "각 학생마다 $3$가지씩 선택할 수 있으므로 전체 경우의 수는 ${}_3\\Pi_4=3^4=81$이다. ($64=4^3$으로 밑과 지수를 바꾼 오산) 따라서 거짓(X), 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복순열에서 밑과 지수의 역할을 혼동하지 않았는지 묻는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "4명이 3편을 중복 선택하는 중복순열 3^4=81을 계산해 64(4^3)와 구별",
    "decisiveStep": "중복순열 밑(선택지 3)과 지수(학생 4)를 구별해 3^4=81 확인",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "중복순열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "Q04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-03",
    "subUnitKey": "H22-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H22-PS-03",
      "H22-PS-03-PROBABILITY_BASIC",
      "PROBABILITY_STATISTICS"
    ],
    "content": "한 개의 주사위를 던질 때 $8$의 눈이 나올 확률은 $0$이다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "①",
    "solution": "주사위의 눈은 $1$부터 $6$까지만 있으므로 $8$의 눈이 나오는 사건은 공사건 $\\varnothing$이다. 따라서 확률은 $P(\\varnothing)=0$이므로 참(O), 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공사건의 확률이 0임을 확인하는 기본 개념 문항이다.",
    "level": "하",
    "primaryMethod": "표본공간 {1..6}에 포함되지 않는 8의 눈 사건이 공사건이므로 확률 0 판정",
    "decisiveStep": "공사건의 확률 P(∅)=0 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "표본공간과 사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 표본공간과 사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "표본공간"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "확률"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "Q05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "네 종류의 과일 사과, 배, 귤, 포도 중에서 중복을 허용하여 $3$개를 택하는 모든 경우의 수는 ${}_6\\mathrm{C}_3$이다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "①",
    "solution": "서로 다른 $4$종류에서 중복을 허용하여 $3$개를 택하는 경우의 수는 ${}_4\\mathrm{H}3={}{4+3-1}\\mathrm{C}_3={}_6\\mathrm{C}_3$이다. 따라서 참(O), 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복조합 기호를 조합 기호로 바꾸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "서로 다른 4종류에서 중복 허용 3개 선택을 중복조합 4H3=6C3으로 변환",
    "decisiveStep": "nHr = (n+r-1)Cr 공식에 n=4, r=3 대입",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 > 중복을 허용한 선택 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "중복조합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "Q06",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-03",
    "subUnitKey": "H22-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H22-PS-03",
      "H22-PS-03-PROBABILITY_BASIC",
      "PROBABILITY_STATISTICS"
    ],
    "content": "특정한 질병에 걸린 $250$명의 환자에게 신약을 투여한 결과 $150$명이 치료되었다. 이 결과에서 구한 치료의 통계적 확률은 $\\frac{2}{5}$이다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "②",
    "solution": "통계적 확률은 $\\frac{150}{250}=\\frac{3}{5}$이다. $\\frac{2}{5}$는 치료되지 않은 환자의 상대도수이므로 거짓(X), 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상대도수로 통계적 확률을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "표본 250명 중 150명의 상대도수 150/250=3/5을 계산해 2/5와 대조",
    "decisiveStep": "상대도수 150/250=3/5 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 확률 계산 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "확률"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "확률"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "Q07",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-03",
    "subUnitKey": "H22-PS-03-PROBABILITY_APPLICATION",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H22-PS-03",
      "H22-PS-03-PROBABILITY_APPLICATION",
      "PROBABILITY_STATISTICS"
    ],
    "content": "두 사건 $A, B$가 서로 배반사건이고, $P(A\\cup B)=4P(B)=1$일 때, $P(A)$의 값은?",
    "choices": [
      "$\\frac{3}{4}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$"
    ],
    "answer": "①",
    "solution": "$4P(B)=1$이므로 $P(B)=\\frac{1}{4}$이다. 두 사건 $A, B$가 서로 배반사건이므로 $P(A\\cup B)=P(A)+P(B)=1$에서 $P(A)=1-\\frac{1}{4}=\\frac{3}{4}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배반사건의 덧셈정리를 바로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "배반사건 합확률 P(A)+P(B)=1과 P(B)=1/4로 P(A)=3/4 계산",
    "decisiveStep": "P(B)=1/4 구한 뒤 배반사건 덧셈정리 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 배반사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "배반사건",
        "합집합",
        "확률"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "확률의덧셈정리"
      ],
      "condition": [
        "배반사건"
      ]
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "Q08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-02",
    "subUnitKey": "H22-PS-02-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "이항정리",
    "tags": [
      "H22-PS-02",
      "H22-PS-02-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "$(x+2)^4$의 전개식에서 나오는 각 항의 계수가 아닌 것은?",
    "choices": [
      "$1$",
      "$12$",
      "$8$",
      "$24$",
      "$32$"
    ],
    "answer": "②",
    "solution": "$(x+2)^4 = x^4 + 4\\cdot 2 x^3 + 6\\cdot 4 x^2 + 4\\cdot 8 x + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16$이므로 각 항의 계수는 $1, 8, 24, 32, 16$이다. 따라서 $12$는 계수가 아니다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4제곱 이항전개의 모든 항 계수를 구해 대조하는 문항이다.",
    "level": "하",
    "primaryMethod": "이항정리로 (x+2)^4의 모든 항 계수 {1,8,24,32,16}을 나열해 12 소거",
    "decisiveStep": "4Cr * 2^r 값을 r=0~4까지 계산해 보기와 대조",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식의 항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리 > 전개식의 항 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "계수"
      ],
      "method": [
        "이항정리"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "Q09",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "서로 다른 $3$개의 상자 $\\mathrm{A, B, C}$에 서로 다른 $4$개의 공을 넣는 모든 방법의 수를 $a$, 서로 다른 $3$개의 상자 $\\mathrm{A, B, C}$에 똑같은 $6$개의 공을 넣는 모든 방법의 수를 $b$라고 할 때, $a, b$의 값은? (단, 빈 상자가 있을 수 있다.)",
    "choices": [
      "$a=28,\\ b=81$",
      "$a=64,\\ b=28$",
      "$a=81,\\ b=28$",
      "$a=81,\\ b=56$",
      "$a=64,\\ b=56$"
    ],
    "answer": "③",
    "solution": "서로 다른 공 $4$개를 서로 다른 $3$개 상자에 넣는 경우의 수는 중복순열 $a={}_3\\Pi_4=3^4=81$이다. 똑같은 공 $6$개를 서로 다른 $3$개 상자에 넣는 경우의 수는 중복조합 $b={}_3\\mathrm{H}_6={}_8\\mathrm{C}_6={}_8\\mathrm{C}_2=28$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복순열과 중복조합의 적용 조건(대상 구별 여부)을 비교하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "서로 다른 공 분배(중복순열 3^4=81)와 같은 공 분배(중복조합 3H6=28)를 구별 계산",
    "decisiveStep": "공의 구별 여부에 따라 중복순열과 중복조합을 정확히 분리 적용",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 > 중복을 허용한 선택 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "중복순열",
        "중복조합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "Q10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "서로 다른 $12$명의 학생이 한 변에 $3$명씩 앉을 수 있는 정사각형 모양의 탁자에 둘러앉는 방법의 수를 $a\\times 11!$이라 하자. 단, 탁자를 회전하여 일치하는 배치는 같은 것으로 본다. 이때 $a$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$3$",
      "$6$"
    ],
    "answer": "④",
    "solution": "12명을 일렬로 배열하는 $12!$가지 중 정사각형 탁자에서 회전하여 일치하는 배치가 $4$가지씩 존재한다. 따라서 경우의 수는 $\\frac{12!}{4}=\\frac{12\\times 11!}{4}=3\\times 11!$이므로 $a=3$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형 탁자의 회전 대칭수 4를 파악해 다각형 원순열을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "정사각형 탁자 다각형 순열 12!/4 = 3*11! 계산",
    "decisiveStep": "정사각형의 회전 대칭 차수 4로 12!을 나누어 3*11! 도출",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "정사각형",
        "개수"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "원순열"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_수피아여고_1학기_중간_고2_확률과통계_유사/q10-solution.svg",
    "solutionImageCaption": "한 변의 가운데 좌석에 있던 기준 학생이 탁자를 90도씩 돌리면 A, B, C, D의 네 좌석으로 이동한다."
  },
  {
    "id": 11,
    "sourceQid": "Q11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-03",
    "subUnitKey": "H22-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H22-PS-03",
      "H22-PS-03-PROBABILITY_BASIC",
      "PROBABILITY_STATISTICS"
    ],
    "content": "$5$개의 문자 $\\mathrm{A, P, P, L, E}$를 일렬로 배열할 때, 모음 두 개가 이웃할 확률을 $a$, 양 끝에 모음 두 개가 올 확률을 $b$라고 하면 $a-b$의 값은?",
    "choices": [
      "$\\frac{1}{10}$",
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{10}$"
    ],
    "answer": "⑤",
    "solution": "전체 배열 수는 $\\frac{5!}{2!}=60$가지이다. 모음은 $\\mathrm{A, E}$의 $2$개다.\n\n\n1. 모음 두 개가 이웃하는 경우: $(\\mathrm{AE})$를 한 묶음으로 보고 $\\mathrm{P, P, L}$과 배열하면 $\\frac{4!}{2!}\\times 2!=24$가지이므로 $a=\\frac{24}{60}=\\frac{2}{5}$이다.\n2. 양 끝에 모음 두 개가 오는 경우: 양 끝에 $\\mathrm{A, E}$를 배열($2!$)하고 가운데에 $\\mathrm{P, P, L}$을 배열($\\frac{3!}{2!}=3$)하므로 $2\\times 3=6$가지여서 $b=\\frac{6}{60}=\\frac{1}{10}$이다.\n\n\n따라서 $a-b=\\frac{2}{5}-\\frac{1}{10}=\\frac{3}{10}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 것이 있는 순열에서 두 가지 조건부 배치 확률을 각각 구해 빼는 문항이다.",
    "level": "중",
    "primaryMethod": "같은 것이 있는 순열(60)을 분모로 하여 모음 이웃 확률(2/5)과 양 끝 배치 확률(1/10) 차 계산",
    "decisiveStep": "P가 2개 중복됨을 반영해 전체·사건 경우의 수 모두 2!로 나눗셈",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 확률 계산 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "순열",
        "확률"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "Q12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "방정식 $x_1-x_2+x_3-x_4=6$을 만족시키는 정수 $x_1, x_2, x_3, x_4$에 대하여 $x_1\\ge 1$, $x_2\\le 2$, $x_3\\ge 2$, $x_4\\le 1$인 정수해의 개수는?",
    "choices": [
      "$56$",
      "$84$",
      "$70$",
      "$35$",
      "$120$"
    ],
    "answer": "②",
    "solution": "$y_1=x_1-1$, $y_2=2-x_2$, $y_3=x_3-2$, $y_4=1-x_4$로 치환하면 $y_1, y_2, y_3, y_4$는 모두 음이 아닌 정수이다. $x_1=y_1+1$, $x_2=2-y_2$, $x_3=y_3+2$, $x_4=1-y_4$를 방정식에 대입하면\n\n\n$$(y_1+1)-(2-y_2)+(y_3+2)-(1-y_4)=6 \\implies y_1+y_2+y_3+y_4=6$$\n\n\n이다. 따라서 정수해의 개수는 ${}_4\\mathrm{H}_6={}_9\\mathrm{C}_6={}_9\\mathrm{C}_3=84$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 -1인 변수들의 상한 조건을 부호 반전 치환해 표준 중복조합으로 바꾸는 문항이다.",
    "level": "중",
    "primaryMethod": "부호와 하한·상한에 맞게 y1=x1-1, y2=2-x2, y3=x3-2, y4=1-x4로 치환해 4H6=84 계산",
    "decisiveStep": "빼지는 변수 x2, x4의 상한을 음이 아닌 변수 y2=2-x2, y4=1-x4로 부호 반전 치환",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 > 정수해 개수 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_DOMAIN"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "정수",
        "합"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "중복조합"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "Q13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "중복을 허용하여 $5$개의 숫자 $0, 1, 2, 3, 4$로 만든 자연수를 크기가 작은 수부터 차례로 나열할 때, $1000$번째인 수는?",
    "choices": [
      "$13000$",
      "$12444$",
      "$13001$",
      "$13010$",
      "$13100$"
    ],
    "answer": "①",
    "solution": "자릿수별로 만들 수 있는 자연수의 개수를 센다. (맨 앞자리에는 $0$이 올 수 없다.)\n\n\n* 한 자리 자연수: $4$개 ($1\\sim 4$, 누적 $4$)\n* 두 자리 자연수: $4\\times 5=20$개 (누적 $24$)\n* 세 자리 자연수: $4\\times 5^2=100$개 (누적 $124$)\n* 네 자리 자연수: $4\\times 5^3=500$개 (누적 $624$)\n\n\n따라서 $1000$번째 수는 다섯 자리 자연수 중에서 $1000-624=376$번째 수이다.\n\n\n* $10\\square\\square\\square$ 꼴: $5^3=125$개 (누적 $125$)\n* $11\\square\\square\\square$ 꼴: $5^3=125$개 (누적 $250$)\n* $12\\square\\square\\square$ 꼴: $5^3=125$개 (누적 $375$)\n\n\n그러므로 $376$번째 수는 $13\\square\\square\\square$ 꼴의 가장 작은 수인 $13000$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자릿수별 중복순열 누적 합산과 사전식 배열 순번 역산이 결합된 문항이다.",
    "level": "중",
    "primaryMethod": "자릿수(1~4자리=624개)와 앞자리 블록(10xxx~12xxx=375개)을 누적 차감해 1000번째 수 결정",
    "decisiveStep": "네 자리까지 합 624와 12xxx까지 합 375를 빼 13xxx의 첫 수 도출",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_LEADING_DIGIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "자연수"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "중복순열",
        "사전식배열"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "Q14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-03",
    "subUnitKey": "H22-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H22-PS-03",
      "H22-PS-03-PROBABILITY_BASIC",
      "PROBABILITY_STATISTICS"
    ],
    "content": "$1$부터 $8$까지의 자연수가 각각 적힌 $8$개의 공이 들어 있는 상자가 있다. 이 상자에서 임의로 $3$개의 공을 동시에 꺼낼 때, 공에 적힌 수를 작은 것부터 차례로 $(a,b,c)$라 하자. 어느 두 수도 연속하지 않을 확률은?",
    "choices": [
      "$\\frac{3}{14}$",
      "$\\frac{2}{7}$",
      "$\\frac{5}{14}$",
      "$\\frac{3}{7}$",
      "$\\frac{1}{2}$"
    ],
    "answer": "③",
    "solution": "전체 경우의 수는 ${}_8\\mathrm{C}_3=56$이다. 어느 두 수도 연속하지 않도록 $1\\le a<b<c\\le 8$을 뽑으려면 $b-a\\ge 2$, $c-b\\ge 2$여야 하므로 $a'=a$, $b'=b-1$, $c'=c-2$로 두면 $1\\le a'<b'<c'\\le 6$을 만족시키는 서로 다른 $3$개의 수의 쌍과 일대일대응된다. 따라서 그 경우의 수는 ${}_6\\mathrm{C}_3=20$이므로 구하는 확률은 $\\frac{20}{56}=\\frac{5}{14}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃하지 않는 자연수 선택의 조합 변환과 확률 계산을 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "전체 8C3=56 중 비연속 3수 선택을 평행이동 (a, b-1, c-2)로 6C3=20으로 세어 확률 계산",
    "decisiveStep": "이웃하지 않는 3수 조건을 1<=a'<b'<c'<=6 조합 6C3으로 변환",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 확률 계산 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "자연수",
        "개수"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "조합",
        "확률"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "Q15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-02",
    "subUnitKey": "H22-PS-02-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "이항정리",
    "tags": [
      "H22-PS-02",
      "H22-PS-02-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "$(x-3)\\left(x-\\dfrac{a}{x}\\right)^5$의 전개식에서 $x^2$의 계수와 $x^3$의 계수의 합이 $220$일 때, 양수 $a$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$\\left(x-\\frac{a}{x}\\right)^5$의 전개식의 일반항은 ${}_5\\mathrm{C}_r x^{5-r}\\left(-\\frac{a}{x}\\right)^r={}_5\\mathrm{C}_r (-a)^r x^{5-2r}$이다.\n\n\n* $x^2$항은 $(x-3)$의 $x$와 뒤 식의 $x^1$항($5-2r=1\\implies r=2$)이 곱해질 때 나오므로 계수는 $1\\cdot{}_5\\mathrm{C}_2(-a)^2=10a^2$이다.\n* $x^3$항은 $(x-3)$의 $-3$과 뒤 식의 $x^3$항($5-2r=3\\implies r=1$)이 곱해질 때 나오므로 계수는 $(-3)\\cdot{}_5\\mathrm{C}_1(-a)^1=15a$이다.\n\n\n따라서 $10a^2+15a=220 \\implies 2a^2+3a-44=0 \\implies (2a+11)(a-4)=0$이다. $a>0$이므로 $a=4$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식과 이항식의 곱에서 두 차수 항의 계수를 각각 추출해 이차방정식을 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "이항정리 일반항에서 x^1항(10a^2)과 x^3항(-5a)을 뽑아 (x-3)과 곱한 계수 합 10a^2+15a=220 풀이",
    "decisiveStep": "앞 괄호 (x-3)의 x와 -3에 대응하는 뒤 식의 차수를 각각 r=2, r=1로 분리",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리 > 특정 항의 계수 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "유리식",
        "곱"
      ],
      "goal": [
        "양수"
      ],
      "method": [
        "이항정리",
        "이차방정식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "Q16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "서로 다른 $4$개의 가방과 똑같은 $4$개의 리본, 똑같은 $4$개의 인형이 있다. 각 가방에 $1$개의 리본과 $1$개의 인형을 달려고 한다. 각 가방마다 반드시 리본을 먼저 단 뒤에 인형을 단다고 할 때, $4$개의 가방에 리본과 인형을 다는 순서를 정하는 모든 경우의 수는? (단, 각 가방에서 리본과 인형을 연속하여 달지 않아도 된다.)",
    "choices": [
      "$1680$",
      "$2160$",
      "$2400$",
      "$2520$",
      "$2880$"
    ],
    "answer": "④",
    "solution": "$4$개의 가방을 각각 $A, B, C, D$라 하면 총 $8$번의 작업 중 $A, B, C, D$에 관한 작업이 각각 $2$번씩(리본 $\\to$ 인형) 순서가 정해져 있다. 즉, 같은 문자 $2$개씩 총 $8$개의 문자 $A,A,B,B,C,C,D,D$를 일렬로 배열한 뒤 각 문자의 첫 번째 위치에 리본, 두 번째 위치에 인형을 다는 경우의 수와 같다. 따라서 경우의 수는 $\\frac{8!}{2!2!2!2!}=\\frac{40320}{16}=2520$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순서가 정해진 쌍들의 인터리빙을 같은 것이 있는 순열로 모델링해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 가방별 순서 고정(리본->인형) 2단계를 같은 문자 2개씩 8개 배열 8!/(2!)^4=2520으로 모델링",
    "decisiveStep": "순서가 정해진 두 작업(리본, 인형)을 같은 문자의 일렬 배열로 대응",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순열 > 일렬 배열 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "순열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "Q17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-02",
    "subUnitKey": "H22-PS-02-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "이항정리",
    "tags": [
      "H22-PS-02",
      "H22-PS-02-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "다음 보기 중 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. ${}7\\mathrm{C}1+{}7\\mathrm{C}2+\\cdots+{}7\\mathrm{C}7=128$ ㄴ. ${}{10}\\mathrm{C}1+{}{10}\\mathrm{C}3+{}{10}\\mathrm{C}5+{}{10}\\mathrm{C}7+{}{10}\\mathrm{C}9=512$ ㄷ. ${}{16}\\mathrm{C}0-{}{16}\\mathrm{C}1+{}{16}\\mathrm{C}2-\\cdots-{}{16}\\mathrm{C}{15}=-1$ ㄹ. ${}{25}\\mathrm{C}{13}+{}{25}\\mathrm{C}{14}+\\cdots+{}{25}\\mathrm{C}{25}=2^{24}$",
    "choices": [
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "이항계수의 성질을 이용해 각 식을 확인한다.\n\n\n* ㄱ. ${}_7\\mathrm{C}_0+\\cdots+{}_7\\mathrm{C}_7=2^7=128$이므로 ${}_7\\mathrm{C}_0=1$이 빠진 좌변은 $128-1=127\\ne 128$이다. (거짓)\n* ㄴ. 홀수 번째 이항계수의 합은 $2^{10-1}=2^9=512$이다. (참)\n* ㄷ. $(1-1)^{16}=0$에서 마지막 항 ${}{16}\\mathrm{C}{16}=1$이 좌변에 없으므로 좌변은 $0-1=-1$이다. (참)\n* ㄹ. ${}{25}\\mathrm{C}r={}{25}\\mathrm{C}{25-r}$이므로 후반부 절반($r=13\\sim 25$)의 합은 전체 $2^{25}$의 절반인 $2^{24}$이다. (참)\n\n\n따라서 옳은 것은 ㄴ, ㄷ, ㄹ이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4개의 이항계수 성질에서 경계항 포함 여부를 각각 확인해야 하는 합답형 문항이다.",
    "level": "중",
    "primaryMethod": "이항계수 전체 합, 홀수항 합, 교대합, 절반 대칭합 공식에서 빠진 양 끝항(nC0, nCn) 확인",
    "decisiveStep": "ㄱ의 7C0 누락(-1)과 ㄷ의 16C16 누락(-1)을 정확히 판별",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 > 이항계수의 성질 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "합"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "이항정리",
        "조합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "Q18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-03",
    "subUnitKey": "H22-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H22-PS-03",
      "H22-PS-03-PROBABILITY_BASIC",
      "PROBABILITY_STATISTICS"
    ],
    "content": "두 집합 $X={1, 3, 5, 7}$, $Y={9\\text{의 약수}}$에 대하여 함수 $f:X\\to Y$가 아래 조건을 모두 만족시킬 확률은?\n\n\n(가) 함수 $f$의 공역과 치역은 같다. (나) $f(1)\\ne f(3)$",
    "choices": [
      "$\\frac{8}{27}$",
      "$\\frac{1}{3}$",
      "$\\frac{10}{27}$",
      "$\\frac{4}{9}$",
      "$\\frac{5}{9}$"
    ],
    "answer": "③",
    "solution": "$Y={1, 3, 9}$이므로 전체 함수 $f:X\\to Y$의 개수는 $3^4=81$이다. (가) 공역과 치역이 같은 함수의 개수는 전체 $3^4$에서 치역의 원소가 $2$개 이하인 경우를 빼면\n\n\n$$3^4 - {}_3\\mathrm{C}_2(2^4-2) - {}_3\\mathrm{C}_1(1^4) = 81 - 42 - 3 = 36$$\n\n\n이다. 이 중 (나)에 반하는 $f(1)=f(3)$인 경우는 ${1,3}, 5, 7$의 3개 원소를 $Y={1,3,9}$에 일대일대응시키는 $3!=6$가지이다. 따라서 두 조건을 모두 만족시키는 함수의 개수는 $36-6=30$이므로 확률은 $\\frac{30}{81}=\\frac{10}{27}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치역=공역 함수 개수(포함배제)와 특정 두 원소 함숫값 불일치 여사건이 결합된 문항이다.",
    "level": "상",
    "primaryMethod": "전사함수 개수(36개)에서 f(1)=f(3)인 전사함수(3!=6개)를 빼서 확률 30/81=10/27 계산",
    "decisiveStep": "포함배제로 치역=공역 함수 36개를 구하고 f(1)=f(3) 여사건 6개 차감",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 확률 계산 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [
      "CC_FUNCTION_COUNT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "함수",
        "집합"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "포함배제의원리",
        "여사건",
        "확률"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_수피아여고_1학기_중간_고2_확률과통계_유사/q18-solution.svg",
    "solutionImageCaption": "두 함수 모두 공역의 모든 원소에 닿지만, 오른쪽 예만 1과 3의 함수값이 같다."
  },
  {
    "id": 19,
    "sourceQid": "Q19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "$1$부터 $6$까지의 자연수가 각각 적힌 $6$장의 카드가 들어 있는 상자에서 카드 한 장을 뽑아 숫자를 확인한 다음 다시 넣기를 $5$번 반복할 때, $k$번째에 뽑힌 카드에 적힌 숫자를 $x_k$ $(k=1,2,3,4,5)$라고 하자. 이때 $x_1<x_2\\le x_3\\le x_4<x_5$인 경우의 수는?",
    "choices": [
      "$42$",
      "$56$",
      "$70$",
      "$84$",
      "$105$"
    ],
    "answer": "②",
    "solution": "$1\\le x_1<x_2\\le x_3\\le x_4<x_5\\le 6$에서 $y_1=x_1$, $y_2=x_2-1$, $y_3=x_3-1$, $y_4=x_4-1$, $y_5=x_5-2$로 치환하면\n\n\n$$1\\le y_1\\le y_2\\le y_3\\le y_4\\le y_5\\le 4$$\n\n\n인 자연수 순서쌍과 일대일대응된다. 따라서 구하는 경우의 수는 ${}_4\\mathrm{H}5={}{4+5-1}\\mathrm{C}_5={}_8\\mathrm{C}_5={}_8\\mathrm{C}_3=56$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "엄격 부등호와 등호 포함 부등호가 섞인 순서 조건을 치환으로 단일 중복조합화하는 문항이다.",
    "level": "중",
    "primaryMethod": "엄격 부등호(<) 두 곳을 1씩 차감 치환(y5=x5-2)해 1<=y1<=...<=y5<=4 중복조합 4H5=56 계산",
    "decisiveStep": "x1<x2와 x4<x5 경계를 평행이동해 등호 포함 비감소 5개(상한 4) 중복조합으로 통일",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 > 중복을 허용한 선택 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER_DOMAIN"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "자연수",
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "중복조합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "Q20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "score": 8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "[서술형 1] $1$부터 $8$까지의 자연수를 원형으로 배열할 때, 이웃한 두 수의 곱이 짝수가 되도록 배열하는 방법의 수를 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "$144$",
    "solution": "이웃한 두 수의 곱이 짝수가 되려면 이웃한 두 수가 모두 홀수인 경우가 없어야 한다. 즉, 홀수 $4$개($1,3,5,7$)가 서로 이웃하지 않아야 한다.\n\n\n1. 먼저 짝수 $4$개($2,4,6,8$)를 원형으로 배열하는 경우의 수는 $(4-1)!=3!=6$가지이다.\n2. 배열된 짝수 사이의 $4$개 자리에 홀수 $4$개를 일렬로 배열하는 경우의 수는 $4!=24$가지이다.\n\n\n따라서 구하는 방법의 수는 $6\\times 24=144$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱의 짝수 조건을 홀수 비이웃 조건으로 바꾸어 원순열과 교대 배열을 결합하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "곱이 짝수 조건을 홀수 비이웃으로 해석해 짝수 4개 원순열(3!) 후 사이 4칸에 홀수 배열(4!) 곱셈",
    "decisiveStep": "이웃한 두 수 곱이 짝수 <=> 두 홀수 이웃 금지 동치 전환",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "원순열",
        "곱의법칙"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "Q21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서술형",
    "score": 8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-03",
    "subUnitKey": "H22-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H22-PS-03",
      "H22-PS-03-PROBABILITY_BASIC",
      "PROBABILITY_STATISTICS"
    ],
    "content": "[서술형 2] 분홍색 구슬이 $6$개, 노란색 구슬이 $n$개 들어 있는 주머니가 있다. 이 주머니에서 임의로 $2$개의 구슬을 동시에 꺼낼 때, 꺼낸 두 개의 구슬이 모두 노란색일 확률이 꺼낸 두 개의 구슬이 모두 분홍색일 확률의 $\\frac{2}{3}$이다. 이 주머니에서 임의로 두 개의 구슬을 꺼낼 때, 꺼낸 두 개의 구슬의 색이 다를 확률을 구하는 풀이 과정과 답을 쓰시오. (단, $n$은 $1$보다 큰 자연수이다.)",
    "choices": [],
    "answer": "$\\frac{6}{11}$",
    "solution": "전체 구슬의 수는 $6+n$개다. 두 개를 꺼낼 때 모두 노란색일 확률과 모두 분홍색일 확률의 비는 각 경우의 수의 비와 같다.\n\n\n$$\\frac{{}_n\\mathrm{C}_2}{{}_6\\mathrm{C}_2} = \\frac{2}{3} \\implies \\frac{n(n-1)}{6\\cdot 5} = \\frac{2}{3} \\implies n(n-1)=20$$\n\n\n$n>1$인 자연수이므로 $n=5$이다. 이제 전체 $6+5=11$개의 구슬 중 $2$개를 꺼낼 때 색이 다를 확률은\n\n\n$$\\frac{{}_6\\mathrm{C}_1\\cdot{}_5\\mathrm{C}1}{{}{11}\\mathrm{C}_2} = \\frac{6\\cdot 5}{55} = \\frac{6}{11}$$\n\n\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률비 방정식으로 구슬 개수 n을 구한 뒤 조합 확률을 계산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "확률비 C(n,2)/C(6,2)=2/3에서 n=5를 구한 뒤 서로 다른 색 2개 추출 확률 C(6,1)C(5,1)/C(11,2) 계산",
    "decisiveStep": "분모 C(n+6,2)가 소거되므로 조합 수 비로 바로 n=5 결정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 확률 계산 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "자연수",
        "확률"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "조합",
        "확률"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "Q22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
    "score": 9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-01",
    "subUnitKey": "H22-PS-01-CORE",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "순열과 조합",
    "tags": [
      "H22-PS-01",
      "H22-PS-01-CORE",
      "PROBABILITY_STATISTICS"
    ],
    "content": "[서술형 3] $1, 2, 3, 4, 5$가 각각 적힌 $5$개의 공을 서로 다른 $3$개의 상자에 넣으려고 한다. 어느 상자에도 공에 적힌 수의 합이 $12$ 이상이 되는 경우가 없도록 공을 넣는 모든 방법의 수를 구하시오. (단, 빈 상자가 있을 수 있다.)",
    "choices": [],
    "answer": "$210$",
    "solution": "$5$개의 공을 서로 다른 $3$개의 상자에 넣는 전체 경우의 수는 $3^5=243$이다. $1+2+3+4+5=15$이므로 두 개 이상의 상자가 동시에 합 $12$ 이상이 될 수는 없다. 한 상자의 합이 $12$ 이상이 되는 상자를 정하는 경우는 $3$가지이고, 그 상자에 들어가는 공의 집합에 따라 여사건을 센다.\n\n\n* 합이 $15$: $\\{1,2,3,4,5\\}$ ($1$가지)\n* 합이 $14$: $\\{2,3,4,5\\}$, 남은 공 $1$을 다른 2상자에 배분 ($2$가지)\n* 합이 $13$: $\\{1,3,4,5\\}$, 남은 공 $2$를 다른 2상자에 배분 ($2$가지)\n* 합이 $12$: $\\{3,4,5\\}$일 때 남은 $\\{1,2\\}$를 2상자에 배분($2^2=4$가지), $\\{1,2,4,5\\}$일 때 남은 $3$을 2상자에 배분($2$가지)\n\n\n따라서 한 상자의 합이 $12$ 이상인 경우의 수는 $3\\times(1+2+2+4+2)=3\\times 11=33$가지이다. 그러므로 구하는 방법의 수는 $243-33=210$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복순열 전체에서 여사건의 부분집합 합(12~15)을 빠짐없이 열거해 차감해야 하는 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "전체 중복순열 3^5=243에서 한 상자 합>=12 여사건(12,13,14,15 부분집합별 남은 공 배분) 33개 차감",
    "decisiveStep": "전체 합이 15여서 합>=12 상자가 최대 1개뿐임을 이용해 여사건 직접 열거",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SUM_BOUND"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "자연수",
        "합"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "여사건",
        "중복순열",
        "합의법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "Q23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서술형",
    "score": 9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H22-PS",
    "curriculum": "2022",
    "standardUnitKey": "H22-PS-03",
    "subUnitKey": "H22-PS-03-PROBABILITY_APPLICATION",
    "conceptClusterKey": "PROBABILITY_STATISTICS",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H22-PS-03",
      "H22-PS-03-PROBABILITY_APPLICATION",
      "PROBABILITY_STATISTICS"
    ],
    "content": "[서술형 4] 주머니에 $1, 2, 3, 4, 5, 6$이 적힌 카드가 $1$장씩 들어 있다. 이 주머니에서 카드를 임의로 $1$장씩 꺼내어 카드에 적힌 수의 합이 $3$의 배수가 될 때까지 꺼내는 시행을 할 때, 카드를 $3$장 이상 꺼낼 확률을 구하는 풀이 과정과 답을 쓰시오. (단, 꺼낸 카드는 다시 넣지 않고, 처음 꺼낸 카드가 $3$의 배수이면 시행을 멈춘다.)",
    "choices": [],
    "answer": "$\\frac{2}{5}$",
    "solution": "주머니의 카드를 $3$으로 나눈 나머지에 따라 분류하면 나머지가 $0$인 카드 $\\{3,6\\}$ ($2$장), 나머지가 $1$인 카드 $\\{1,4\\}$ ($2$장), 나머지가 $2$인 카드 $\\{2,5\\}$ ($2$장)이다. 카드를 $3$장 이상 꺼내는 사건의 여사건은 $1$장 또는 $2$장째에 시행이 멈추는 경우이다.\n\n\n1. $1$장째에 멈추는 경우: 처음 꺼낸 카드가 $3$의 배수($3$ 또는 $6$)인 확률은 $\\frac{2}{6}=\\frac{1}{3}$이다.\n2. $2$장째에 멈추는 경우: 첫째가 나머지 $1$, 둘째가 나머지 $2$이거나 첫째가 나머지 $2$, 둘째가 나머지 $1$이어야 하므로\n\n\n$$\\frac{2}{6}\\cdot\\frac{2}{5} + \\frac{2}{6}\\cdot\\frac{2}{5} = \\frac{8}{30} = \\frac{4}{15}$$\n\n\n이다. 따라서 $3$장 이상 꺼낼 확률은 $1-\\left(\\frac{1}{3}+\\frac{4}{15}\\right)=1-\\frac{9}{15}=\\frac{2}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·경우의 수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 및 조합 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "잉여류 분류, 비복원추출 확률 곱셈정리, 여사건 전환이 결합된 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "카드를 mod 3 잉여류(2장씩)로 분류해 1장·2장 종료 여사건 확률(1/3+4/15)을 1에서 차감",
    "decisiveStep": "비복원추출에서 3장 이상 조건을 1, 2장 종료 여사건으로 전환",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 여사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [
      "CC_MODULAR_CLASSIFICATION"
    ],
    "conditionKeys": [
      "COND_WITHOUT_REPLACEMENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "자연수",
        "합"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "여사건",
        "비복원추출",
        "확률의곱셈정리"
      ],
      "condition": [
        "비복원추출"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/25_수피아여고_1학기_중간_고2_확률과통계_유사/q23-solution.svg",
    "solutionImageCaption": "세 장 이상 꺼내는 사건의 여사건인 세 중단 경로를 표시했다."
  }
];
