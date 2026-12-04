/* 23_순천고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "23_순천고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_순천고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_순천고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_순천고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100,
  "generatedAt": "2026-11-21",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_IDENTICAL_FLAGS_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_IDENTICAL_FLAGS_PERM"
    ],
    "content": "흰 깃발 $3$개, 파란 깃발 $2$개, 빨간 깃발 $1$개를 모두 일렬로 배열하여 만들 수 있는 신호의 개수는? [3.8점]",
    "choices": [
      "$30$",
      "$60$",
      "$90$",
      "$120$",
      "$180$"
    ],
    "answer": "②",
    "solution": "같은 색의 깃발을 구별하지 않으므로 같은 것이 있는 순열의 수에 의하여 $$\\dfrac{6!}{3!,2!,1!} = \\dfrac{720}{6 \\times 2} = 60$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 것이 있는 순열 공식 6!/(3!2!)에 바로 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "전체 6!을 같은 깃발 수 3!, 2!로 나누어 60을 계산한다.",
    "decisiveStep": "6! / (3! 2!) = 60을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "같은 것이 있는 순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "같은 것이 있는 순열 기본 공식 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "순열",
      "concept": "순열",
      "primaryMethod": "같은 것이 있는 순열 6!/(3!2!) 직접 계산"
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_COEFF_DIRECT",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_COEFF_DIRECT"
    ],
    "content": "다항식 $(x+2)^5$의 전개식에서 $x^2$의 계수는? [3.8점]",
    "choices": [
      "$20$",
      "$40$",
      "$60$",
      "$80$",
      "$100$"
    ],
    "answer": "④",
    "solution": "이항정리에 의해 $(x+2)^5$의 전개식에서 $x^2$항은 ${}_5\\mathrm{C}_2 x^2 \\cdot 2^3$이므로 계수는 $${}_5\\mathrm{C}_2 \\cdot 2^3 = 10 \\times 8 = 80$$ 이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항정리 일반항에서 x^2 항의 계수만 바로 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이항정리 일반항 5C2 x^2 2^3에서 계수 10×8=80을 구한다.",
    "decisiveStep": "5C2 × 2^3 = 80을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식에서 특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리 일반항 계수 직접 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "다항식",
      "primaryMethod": "이항정리 일반항 5C2×2^3 계수 계산"
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_REPEATED_PERM_DIGITS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_DIGITS"
    ],
    "content": "$4$개의 숫자 $1, 2, 3, 4$에서 중복을 허용하여 만들 수 있는 세 자리 자연수의 개수는? [3.8점]",
    "choices": [
      "$64$",
      "$48$",
      "$36$",
      "$24$",
      "$12$"
    ],
    "answer": "①",
    "solution": "세 자리의 각 자리에 $1, 2, 3, 4$ 중 하나를 중복을 허용하여 놓을 수 있으므로 구하는 자연수의 개수는 $${}_4\\Pi_3 = 4^3 = 64$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0이 없는 4개 숫자의 중복순열 4^3을 바로 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "4개 숫자로 만드는 세 자리 자연수를 중복순열 4^3=64로 계산한다.",
    "decisiveStep": "4^3 = 64를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "중복순열로 만드는 자연수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "중복순열 4Π3 직접 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "자연수",
      "primaryMethod": "중복순열 4Π3 = 4^3 직접 계산"
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_TRINOMIAL_TERM_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_TRINOMIAL_TERM_COUNT"
    ],
    "content": "다항식 $(a+b+c)^5$의 전개식에서 서로 다른 항의 개수는? [3.8점]",
    "choices": [
      "$15$",
      "$18$",
      "$21$",
      "$24$",
      "$28$"
    ],
    "answer": "③",
    "solution": "서로 다른 항은 $a^i b^j c^k$ ($i+j+k=5$, $i,j,k\\ge0$)의 개수와 같으므로 중복조합에 의하여 $${}_3\\mathrm{H}_5 = {}_7\\mathrm{C}_5 = {}_7\\mathrm{C}_2 = 21$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복조합 공식 3H5를 바로 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "세 문자의 5차 전개식 항 개수를 중복조합 3H5=7C2=21로 계산한다.",
    "decisiveStep": "3H5 = 7C2 = 21을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "전개식에서 서로 다른 항의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "삼항식 거듭제곱의 항 개수를 중복조합으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "다항식",
      "primaryMethod": "삼항식 5제곱 항 개수 3H5 = 7C2 계산"
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_FUNCTION_DISTINCT_VALUES",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FUNCTION_DISTINCT_VALUES"
    ],
    "content": "집합 $A={1,2,3,4,5}$에 대하여 함수 $f:A\\to A$ 중에서 $f(3)\\ne f(4)$를 만족시키는 함수 $f$의 개수는? [4점]",
    "choices": [
      "$625$",
      "$1000$",
      "$1250$",
      "$1875$",
      "$2500$"
    ],
    "answer": "⑤",
    "solution": "전체 함수 $f:A\\to A$의 개수는 $5^5 = 3125$이다. $f(3) = f(4)$인 함수는 $f(3)$의 값을 정하는 $5$가지와 $f(1), f(2), f(5)$를 정하는 각 $5$가지씩이므로 $5^4 = 625$개이다. 따라서 조건을 만족하는 함수의 개수는 $3125 - 625 = 2500$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 5^5에서 여사건 5^4을 빼서 2500을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "전체 함수 5^5에서 f(3)=f(4)인 여사건 5^4을 빼거나 5×4×5^3으로 계산한다.",
    "decisiveStep": "5^5 - 5^4 = 2500을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "조건을 만족하는 함수의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 두 함숫값이 다른 함수의 개수를 여사건 또는 곱의 법칙으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "함수",
      "concept": "여사건",
      "primaryMethod": "전체 함수 5^5에서 f(3)=f(4)인 5^4 차감"
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_GAP_INSERTION_ORDER_FIXED",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GAP_INSERTION_ORDER_FIXED"
    ],
    "content": "$7$개의 문자 $\\mathrm{A, A, A, B, B, C, D}$를 일렬로 나열할 때, 다음 조건을 만족시키는 경우의 수는? [4.2점]\n\n\n<조건> (가) $\\mathrm{B}$끼리는 서로 이웃하지 않는다. (나) $\\mathrm{C}$가 $\\mathrm{D}$보다 먼저 나열된다.",
    "choices": [
      "$120$",
      "$150$",
      "$180$",
      "$210$",
      "$240$"
    ],
    "answer": "②",
    "solution": "먼저 $\\mathrm{A, A, A, C, D}$를 $\\mathrm{C}$가 $\\mathrm{D}$보다 먼저 오도록 일렬로 나열하는 경우의 수는 $\\mathrm{C, D}$를 같은 문자로 보고 배열하는 것과 같으므로 $$\\dfrac{5!}{3!,2!} = 10$$ 가지이다. 이 $5$개의 문자 사이와 양 끝의 $6$개의 빈자리 중 $2$곳을 택하여 $\\mathrm{B}$를 하나씩 놓으면 $\\mathrm{B}$끼리 이웃하지 않는다. 그 방법의 수는 ${}_6\\mathrm{C}_2 = 15$가지이므로 구하는 경우의 수는 $$10 \\times 15 = 150$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순서 고정(C<D)과 비이웃(B 2개) 조건을 빈자리 삽입으로 결합하는 문항이다.",
    "level": "중",
    "primaryMethod": "C가 D보다 앞서는 A,A,A,C,D 배열 5!/(3!2!)=10의 6개 빈자리에 B 2개를 6C2로 배치한다.",
    "decisiveStep": "순서 고정 배열 10가지와 사이사이 B 배치 6C2=15를 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "같은 것이 있는 순열",
      "l4": "이웃하지 않는 조건과 순서 고정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순서 고정 배열 후 빈틈에 비이웃 문자 삽입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "조합",
      "concept": "순열",
      "primaryMethod": "C<D 순서 고정 배열 후 6개 빈틈에 B 2개 삽입"
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_COUPLE_ALTERNATING",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_COUPLE_ALTERNATING"
    ],
    "content": "$5$쌍의 부부가 같은 간격으로 원탁에 둘러앉을 때, 부부끼리 이웃하여 앉고, 남녀가 교대로 앉는 경우의 수는? [4.3점] (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$48$",
      "$24$",
      "$72$",
      "$96$",
      "$120$"
    ],
    "answer": "①",
    "solution": "다섯 쌍의 부부를 각각 한 묶음으로 보아 원탁에 배열하는 원순열의 수는 $(5-1)! = 4! = 24$가지이다. 원탁 전체에서 남녀가 교대로 앉으려면 다섯 부부 묶음 내부의 성별 순서가 모두 (남-여)이거나 모두 (여-남)이어야 하므로 $2$가지이다. 따라서 구하는 경우의 수는 $24 \\times 2 = 48$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 쌍마다 2!을 곱하는 흔한 오답(24×2^5) 대신 전체 남녀 교대 때문에 2가지만 곱해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "5쌍의 부부 블록 원순열 (5-1)!=24에 전체 남녀 교대 방향 2가지를 곱한다.",
    "decisiveStep": "이웃한 부부 묶음들이 남녀 교대를 이루려면 모든 묶음의 방향이 일치해야 하므로 2가지만 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "원순열",
      "l4": "이웃·교대 조건 원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "부부 묶음 원순열과 교대 배치 방향성 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "곱의법칙",
      "primaryMethod": "5쌍 블록 원순열 4!에 교대 방향 2가지 곱하기"
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_IDENTITY_TRUE_FALSE",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_IDENTITY_TRUE_FALSE"
    ],
    "content": "다음 <보기>의 등식 중 옳은 것을 모두 고르면? [4.4점]\n\n\n<보기> ㄱ. ${}_7\\mathrm{C}_0+{}_7\\mathrm{C}_1+{}_7\\mathrm{C}_2+\\cdots+{}7\\mathrm{C}7=2^7$ ㄴ. ${}{10}\\mathrm{C}0-{}{10}\\mathrm{C}1+{}{10}\\mathrm{C}2-\\cdots+{}{10}\\mathrm{C}{10}=2^9$ ㄷ. ${}_5\\mathrm{C}_0+3\\times{}_5\\mathrm{C}_1+3^2\\times{}_5\\mathrm{C}_2+3^3\\times{}_5\\mathrm{C}_3+3^4\\times{}_5\\mathrm{C}_4+3^5\\times{}_5\\mathrm{C}_5=2^{10}$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "이항정리 $(1+x)^n = \\sum_{k=0}^n {}_n\\mathrm{C}_k x^k$를 이용하면 다음과 같다.\n\n\n* ㄱ. $(1+1)^7 = 2^7$이므로 참이다.\n* ㄴ. $(1-1)^{10} = 0 \\ne 2^9$이므로 거짓이다.\n* ㄷ. $(1+3)^5 = 4^5 = (2^2)^5 = 2^{10}$이므로 참이다.\n\n\n따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(1+x)^n에 x=1, -1, 3을 대입해 각 등식을 판정하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "전개식 (1+x)^n에 x=1, -1, 3을 대입해 ㄱ, ㄴ, ㄷ 등식의 참·거짓을 판별한다.",
    "decisiveStep": "(1-1)^10=0과 (1+3)^5=4^5=2^10을 구분해 판정한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수의 성질",
      "l4": "이항계수 합 진위 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "(1+x)^n 대입을 통한 이항계수 등식 진위 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "대입",
      "primaryMethod": "(1+x)^n에 x=1, -1, 3 대입하여 참·거짓 판정"
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_MULTINOMIAL_TERM_COEFF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_MULTINOMIAL_TERM_COEFF"
    ],
    "content": "$(ax^2-x+1)^6$의 전개식에서 $x^3$의 계수가 $-110$일 때, 상수 $a$의 값은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$(ax^2-x+1)^6$의 전개식에서 $ax^2$을 $k$번, $-x$를 $l$번, $1$을 $(6-k-l)$번 선택하면 $x$의 차수는 $2k+l$이다. $2k + l = 3$을 만족하는 음이 아닌 정수쌍 $(k, l)$은 $(0, 3)$과 $(1, 1)$뿐이다.\n\n\n* $(0, 3)$일 때 계수: $\\dfrac{6!}{0!,3!,3!}(-1)^3 = -20$\n* $(1, 1)$일 때 계수: $\\dfrac{6!}{1!,1!,4!}a(-1) = -30a$\n\n\n따라서 $-20 - 30a = -110 \\implies 30a = 90 \\implies a = 3$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2k+l=3인 두 지수쌍을 찾고 같은 것이 있는 순열로 계수를 합산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "삼항식 일반항에서 2k+l=3인 경우 (0,3), (1,1)의 계수 합 -20-30a=-110을 푼다.",
    "decisiveStep": "2k+l=3의 두 경우 (0,3)과 (1,1) 계수를 빠짐없이 합산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "삼항식의 전개식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "삼항식 거듭제곱에서 특정 차수 계수의 경우 분류"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "다항식",
      "concept": "합의법칙",
      "primaryMethod": "지수 조건 2k+l=3 두 경우 분류 후 계수 합산"
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_LOWER_BOUND_REPEATED_COMB",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_LOWER_BOUND_REPEATED_COMB"
    ],
    "content": "$9$개의 구슬을 $4$개의 주머니 $\\mathrm{A, B, C, D}$에 넣으려고 한다. $\\mathrm{A}$ 주머니에는 $1$개 이상, $\\mathrm{C}$ 주머니에는 $2$개 이상의 구슬을 넣을 때, 구슬을 넣는 방법의 수는? (단, 구슬은 서로 구별하지 않는다.) [4.5점]",
    "choices": [
      "$48$",
      "$56$",
      "$64$",
      "$72$",
      "$84$"
    ],
    "answer": "⑤",
    "solution": "$\\mathrm{A}$ 주머니에 $1$개, $\\mathrm{C}$ 주머니에 $2$개의 구슬을 미리 넣어 두면 남은 $6$개의 구슬을 $4$개의 주머니 $\\mathrm{A, B, C, D}$에 빈 주머니가 있어도 되도록 나누어 넣는 경우의 수와 같다. 따라서 구하는 방법의 수는 중복조합에 의하여 $${}_4\\mathrm{H}_6 = {}_9\\mathrm{C}_6 = {}_9\\mathrm{C}_3 = \\dfrac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$$ 이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "하한 개수 3개를 먼저 빼고 나머지 6개에 중복조합 4H6을 적용하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "A에 1개, C에 2개를 미리 배정한 뒤 남은 6개를 4주머니에 나누는 4H6=9C3을 계산한다.",
    "decisiveStep": "하한 조건 1+2=3을 제외한 나머지 6개로 4H6=84를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "최소 개수가 정해진 분배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "주머니별 최소 하한을 선배정한 뒤 중복조합 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "자연수",
      "primaryMethod": "최소 개수 선배정 후 남은 6개에 중복조합 4H6 적용"
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_MOD3_MULTINOMIAL_SELECTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_MOD3_MULTINOMIAL_SELECTION"
    ],
    "content": "숫자 $1, 2, 3$ 중에서 중복을 허용하여 다음 조건을 만족시키도록 여섯 개를 선택한 후, 선택한 숫자 여섯 개를 모두 일렬로 나열하는 경우의 수를 구하면? [4.6점]\n\n\n<조건> (가) 숫자 $1, 2, 3$을 각각 한 개 이상씩 선택한다. (나) 선택한 여섯 개의 수의 합이 $3$의 배수이다.",
    "choices": [
      "$120$",
      "$150$",
      "$160$",
      "$180$",
      "$210$"
    ],
    "answer": "④",
    "solution": "숫자 $1, 2, 3$의 선택 개수를 각각 $n_1, n_2, n_3$이라 하면 $n_1, n_2, n_3 \\ge 1$이고 $n_1 + n_2 + n_3 = 6$이다. $n_i = 1 + x_i$로 두면 $x_1 + x_2 + x_3 = 3$($x_i \\ge 0$)이고, 여섯 수의 합 $n_1 + 2n_2 + 3n_3 = 6 + x_1 + 2x_2 + 3x_3$이 $3$의 배수가 되려면 $x_1 + 2x_2$가 $3$의 배수이어야 한다. 가능한 $(x_1, x_2, x_3)$와 그때의 $(n_1, n_2, n_3)$ 및 일렬 배열 수는 다음과 같다.\n\n\n* $(3, 0, 0) \\implies (4, 1, 1)$: $\\dfrac{6!}{4!,1!,1!} = 30$\n* $(0, 3, 0) \\implies (1, 4, 1)$: $\\dfrac{6!}{1!,4!,1!} = 30$\n* $(0, 0, 3) \\implies (1, 1, 4)$: $\\dfrac{6!}{1!,1!,4!} = 30$\n* $(1, 1, 1) \\implies (2, 2, 2)$: $\\dfrac{6!}{2!,2!,2!} = 90$\n\n\n따라서 구하는 경우의 수는 $30 + 30 + 30 + 90 = 180$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "하한 조건과 합의 3의 배수 조건을 만족하는 4가지 개수 분할을 찾아 각각 같은 것이 있는 순열을 더하는 문항이다.",
    "level": "상",
    "primaryMethod": "n_i=1+x_i로 치환해 x1+x2+x3=3 중 x1+2x2가 3의 배수인 조합별 같은 것이 있는 순열을 합산한다.",
    "decisiveStep": "합의 3의 배수 조건 x1+2x2≡0(mod 3)을 만족하는 해 (3,0,0),(0,3,0),(0,0,3),(1,1,1)을 모두 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "같은 것이 있는 순열",
      "l4": "배수 조건 선택 후 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "합의 배수 조건을 만족하는 원소 개수 쌍 분류 후 같은 것이 있는 순열 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "합의법칙",
      "concept": "순열",
      "primaryMethod": "3의 배수 조건 만족 개수 분할별 같은 것이 있는 순열 합산"
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_PYRAMID_CIRCULAR_COLORING",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_PYRAMID_CIRCULAR_COLORING"
    ],
    "content": "서로 다른 $6$가지 색으로 오른쪽 그림과 같은 정사각뿔의 각 면을 서로 다른 색으로 칠하는 방법의 수는? [4.7점] (단, 한 면에는 한 가지 색을 칠하고, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$120$",
      "$180$",
      "$240$",
      "$360$",
      "$720$"
    ],
    "answer": "②",
    "solution": "밑면(정사각형)에 칠할 색을 고르는 방법은 $6$가지이다. $4$개의 옆면(삼각형)에 남은 $5$가지 색 중 $4$가지 색을 택하여 원형으로 배열하는 방법은 ${}_5\\mathrm{C}_4 \\times (4-1)! = 5 \\times 6 = 30$가지이다. 따라서 구하는 방법의 수는 $6 \\times 30 = 180$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "SQUARE_PYRAMID_5_FACES",
      "spec": "정사각형 밑면과 4개의 이등변삼각형 옆면으로 이루어진 정사각뿔을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑면 색 선택과 옆면 4면의 원순열 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각뿔의 밑면을 먼저 칠해 기준을 잡고 옆면 4개를 원순열로 처리하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑면 색 6가지를 정한 뒤 옆면 4개에 남은 5색 중 4색을 고르는 조합 5C4와 원순열 3!을 곱한다.",
    "decisiveStep": "밑면 6 × 옆면 선택 5C4 × 원순열 3! = 180을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "원순열",
      "l4": "입체도형의 색칠"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "정사각뿔의 밑면 고정 후 옆면 원순열 색칠"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "조합",
      "primaryMethod": "밑면 6색 고정 후 옆면 4색 선택·원순열 5C4×3! 곱하기"
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_GRID_MEET_HALFWAY",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_MEET_HALFWAY"
    ],
    "content": "민수는 $\\mathrm{A}$지점에서 $\\mathrm{B}$지점으로, 지혜는 $\\mathrm{B}$지점에서 $\\mathrm{A}$지점으로 최단 경로로 간다고 한다. 민수와 지혜가 도중에 만나게 되는 경우의 수는? [4.8점] (단, 민수와 지혜는 동시에 출발했고 움직이는 속도는 같다.)\n\n\nA B",
    "choices": [
      "$70$",
      "$68$",
      "$66$",
      "$64$",
      "$62$"
    ],
    "answer": "①",
    "solution": "그림은 가로 $4$칸, 세로 $4$칸인 정사각형 도로망이므로 $\\mathrm{A}$에서 $\\mathrm{B}$까지의 최단 경로는 총 $8$칸을 이동한다. 두 사람이 같은 속도로 동시에 출발하므로 만날 수 있는 지점은 각자 $4$칸씩 이동한 점, 즉 $\\mathrm{A}(0,0)$ 기준 $x+y=4$인 다섯 교차점 $(0,4), (1,3), (2,2), (3,1), (4,0)$뿐이다. 각 지점 $(k, 4-k)$에서 만나는 경우의 수는 민수 경로 수 ${}_4\\mathrm{C}_k$와 지혜 경로 수 ${}_4\\mathrm{C}_{4-k} = {}_4\\mathrm{C}_k$의 곱이므로 전체 경우의 수는 $$({}_4\\mathrm{C}_0)^2 + ({}_4\\mathrm{C}_1)^2 + ({}_4\\mathrm{C}_2)^2 + ({}_4\\mathrm{C}_3)^2 + ({}_4\\mathrm{C}_4)^2 = 1^2 + 4^2 + 6^2 + 4^2 + 1^2 = 70$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "capability": "lattice-path-figure-v1",
      "lattice": {
        "grid": {
          "cols": 4,
          "rows": 4
        },
        "points": {
          "A": [
            0,
            0
          ],
          "B": [
            4,
            4
          ]
        },
        "from": "A",
        "to": "B",
        "counts": false
      },
      "caption": "가로 4칸, 세로 4칸의 정사각형 격자 도로망에서 A(0,0)와 B(4,4)의 위치"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "같은 거리를 이동해 만나는 중간 지점별 경로 수 제곱의 합으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 속도 조건에서 만날 수 있는 대각선 x+y=4 위의 5점을 특정하고 각 점별 경로 수의 제곱을 합하는 문항이다.",
    "level": "상",
    "primaryMethod": "동시 출발·등속 조건으로 각자 4칸 이동 지점 (k,4-k)별 민수·지혜 최단경로 수의 곱을 합산한다.",
    "decisiveStep": "만남 지점 x+y=4의 5개 교차점별 (4Ck)^2의 합 1+16+36+16+1=70을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "같은 것이 있는 순열",
      "l4": "최단 경로와 만남"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "격자 중간선 교차점별 최단 경로 곱의 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "조합",
      "concept": "합의법칙",
      "primaryMethod": "동일 시각 이동 거리 4칸 교차점별 경로 곱 (4Ck)^2 합산"
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_EVEN_PRODUCT_FUNCTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_EVEN_PRODUCT_FUNCTION"
    ],
    "content": "집합 $X={1,2,3,4,5}$에 대하여 다음 조건을 만족시키는 함수 $f:X\\to X$의 개수는? [4.9점]\n\n\n<조건> 집합 $X$의 모든 원소 $x$에 대하여 $x\\times f(x)$의 값은 짝수",
    "choices": [
      "$125$",
      "$160$",
      "$200$",
      "$250$",
      "$320$"
    ],
    "answer": "③",
    "solution": "홀수 원소 $x\\in{1, 3, 5}$에 대해서는 $x\\times f(x)$가 짝수가 되려면 $f(x)$가 짝수($2$ 또는 $4$)이어야 하므로 각각 $2$가지씩이다. 짝수 원소 $x\\in{2, 4}$에 대해서는 $f(x)$의 값에 관계없이 $x\\times f(x)$가 항상 짝수이므로 각각 $5$가지씩이다. 따라서 구하는 함수 $f$의 개수는 $2^3 \\times 5^2 = 8 \\times 25 = 200$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역의 홀수 원소(2가지)와 짝수 원소(5가지)를 구분해 곱의 법칙을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "홀수 입력 1,3,5는 짝수 함숫값 2가지씩, 짝수 입력 2,4는 전체 5가지씩 선택해 곱의 법칙 2^3×5^2을 적용한다.",
    "decisiveStep": "홀수 입력(2^3)과 짝수 입력(5^2)의 선택지를 곱해 200을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "곱이 짝수인 함수의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "정의역 원소의 홀짝성에 따른 치역 제한 곱의 법칙"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "함수",
      "concept": "곱의법칙",
      "primaryMethod": "홀수 입력 2가지·짝수 입력 5가지 곱의 법칙 2^3×5^2 계산"
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_EVEN_ODD_COEFF_DIFF_SQUARES",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_EVEN_ODD_COEFF_DIFF_SQUARES"
    ],
    "content": "$(x+a)^{15}$의 전개식에서 항의 차수가 홀수인 모든 항의 계수들의 합을 $A$, 상수항을 제외한 짝수 차수 항의 계수들의 합을 $B$, 상수항을 $C$라 할 때, $$(B+C)^2 - A^2 = 15^{15}$$ 을 만족시키는 자연수 $a$의 값은? [5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$x=1$을 대입하면 $A+B+C = (a+1)^{15}$이고, $x=-1$을 대입하면 $B+C-A = (a-1)^{15}$이다. 두 식을 곱하면 $$(B+C)^2 - A^2 = (B+C+A)(B+C-A) = (a+1)^{15}(a-1)^{15} = (a^2-1)^{15}$$ 이다. $(a^2-1)^{15} = 15^{15}$이고 $a$는 자연수이므로 $a^2 - 1 = 15 \\implies a^2 = 16 \\implies a = 4$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 C를 짝수 차수 합 B+C에 포함시켜 x=±1 대입식과 합차 공식을 연결하는 문항이다.",
    "level": "중",
    "primaryMethod": "x=1, -1 대입으로 A+B+C=(a+1)^15, B+C-A=(a-1)^15를 얻어 합차 공식으로 (a^2-1)^15=15^15를 푼다.",
    "decisiveStep": "(B+C)^2-A^2 = (a^2-1)^15 = 15^15에서 a^2=16을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수의 성질",
      "l4": "홀·짝수 차수 계수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "x=1, -1 대입 결과를 합차 공식으로 결합해 미지수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "대입",
      "primaryMethod": "x=±1 대입 후 합차 공식 (a^2-1)^15=15^15 풀이"
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CARD_ENDS_PARITY_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CARD_ENDS_PARITY_PERM"
    ],
    "content": "$1$부터 $6$까지의 자연수가 하나씩 적혀 있는 카드가 각각 $5$장씩 있다. 이 카드 중 $5$장을 뽑아 일렬로 나열할 때, 다음 조건을 만족시키도록 나열하는 경우의 수는? [5점] (단, 같은 숫자가 적혀 있는 카드는 서로 구별하지 않는다.)\n\n\n<조건> (가) 양쪽 끝에는 홀수와 짝수가 적힌 카드를 하나씩 나열한다. (나) 양 끝을 제외한 나머지 세 곳에는 홀수가 적힌 카드를 나열한다.",
    "choices": [
      "$324$",
      "$486$",
      "$512$",
      "$648$",
      "$729$"
    ],
    "answer": "②",
    "solution": "홀수 카드는 $1, 3, 5$의 $3$종류, 짝수 카드는 $2, 4, 6$의 $3$종류가 각각 $5$장씩 있으므로 어떤 조합으로 뽑아도 장수가 부족하지 않다. 조건 (가)에 의해 양 끝에 놓을 홀수를 정하는 방법 $3$가지, 짝수를 정하는 방법 $3$가지, 양 끝의 좌우 순서 $2!$가지를 곱하면 $3 \\times 3 \\times 2 = 18$가지이다. 조건 (나)에 의해 가운데 세 자리에 홀수 $1, 3, 5$ 중 중복을 허용하여 나열하는 방법은 $3^3 = 27$가지이다. 따라서 구하는 경우의 수는 $18 \\times 27 = 486$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "카드가 5장씩 있어 중복 제한이 걸리지 않음을 확인하고 양 끝 배치와 가운데 중복순열을 곱하는 문항이다.",
    "level": "중",
    "primaryMethod": "양 끝 홀수·짝수 선택 및 배열 3×3×2와 가운데 세 자리 홀수 중복순열 3^3을 곱한다.",
    "decisiveStep": "양 끝 18가지와 가운데 27가지를 곱해 486을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "자리별 제한 조건 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "양 끝 홀짝 조건과 내부 홀수 중복순열의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "곱의법칙",
      "primaryMethod": "양 끝 홀짝 배치 3×3×2에 가운데 홀수 3^3 곱하기"
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_PAIR_SUM_ABS_DIFF_COMB",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_PAIR_SUM_ABS_DIFF_COMB"
    ],
    "content": "다음 조건을 만족시키는 음이 아닌 정수 $a, b, c, d$의 모든 순서쌍 $(a,b,c,d)$의 개수는? [5점]\n\n\n<조건> (가) $a+b+c+d=10$ (나) $|a-b+c-d|\\le2$",
    "choices": [
      "$98$",
      "$102$",
      "$104$",
      "$106$",
      "$110$"
    ],
    "answer": "④",
    "solution": "$u = a+c$, $v = b+d$라 두면 $u, v$는 음이 아닌 정수이고 $u + v = 10$이다. 조건 (나)는 $|u - v| = |2u - 10| \\le 2 \\iff 4 \\le u \\le 6$이므로 $u \\in {4, 5, 6}$이다. 각 $u$에 대하여 $a+c=u$인 $(a,c)$는 $(u+1)$가지, $b+d=10-u$인 $(b,d)$는 $(11-u)$가지이므로\n\n\n* $u=4$: $5 \\times 7 = 35$\n* $u=5$: $6 \\times 6 = 36$\n* $u=6$: $7 \\times 5 = 35$\n\n\n따라서 구하는 순서쌍의 개수는 $35 + 36 + 35 = 106$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교대합 조건 |a-b+c-d|<=2를 두 변수 쌍 u=a+c, v=b+d의 차로 재구성해야 풀리는 문항이다.",
    "level": "상",
    "primaryMethod": "u=a+c, v=b+d로 묶어 |2u-10|<=2인 u=4,5,6별로 (u+1)(11-u)를 합산한다.",
    "decisiveStep": "u=4,5,6에 대해 35+36+35=106을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "치환을 이용한 부정방정식 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "변수 쌍 합 u=a+c, v=b+d 치환 후 부등식 범위별 곱의 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부등식",
      "primaryMethod": "u=a+c, v=b+d 치환 후 u=4,5,6별 순서쌍 곱 합산"
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_ALTERNATING_OPPOSITE_DIFF",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_ALTERNATING_OPPOSITE_DIFF"
    ],
    "content": "그림과 같이 $8$개의 작은 원에 $27$의 양의 약수 $4$개와 $2, 2^2, 2^3, 2^4$을 하나씩 적을 때, 다음 조건을 만족시키도록 적는 경우의 수는? [5점] (단, 회전하여 일치하는 것은 같은 것으로 본다.)\n\n\n<조건> (가) 짝수끼리는 서로 이웃하지 않는다. (나) 마주 보는 두 수의 차는 항상 $5$ 이상이다.",
    "choices": [
      "$32$",
      "$16$",
      "$24$",
      "$48$",
      "$64$"
    ],
    "answer": "①",
    "solution": "홀수는 $27$의 양의 약수 $\\{1, 3, 9, 27\\}$, 짝수는 $\\{2, 4, 8, 16\\}$이다. 조건 (가)에 의해 짝수 $4$개와 홀수 $4$개는 원형으로 번갈아 배치되어야 하므로, 마주 보는 자리쌍 $4$개 중 $2$쌍은 홀수끼리, $2$쌍은 짝수끼리 마주 본다. 조건 (나)에 의해 마주 보는 두 수의 차가 $5$ 이상이어야 하므로 - 짝수 $\\{2, 4, 8, 16\\}$에서 차가 $5$ 미만인 쌍은 $\\{2, 4\\}$와 $\\{4, 8\\}$이므로 $4$는 반드시 $16$과 마주 보아야 한다. 원순열의 회전 대칭을 제거하기 위해 $4$의 자리를 고정하면 맞은편은 $16$으로 고정되고, 남은 두 짝수 자리에 $2, 8$을 배치하는 방법은 $2! = 2$가지이다. - 홀수 $\\{1, 3, 9, 27\\}$에서 차가 $5$ 미만인 쌍은 $\\{1, 3\\}$뿐이므로 마주 보는 두 쌍으로 나누는 방법은 $\\{\\{1,9\\},\\{3,27\\}\\}$, $\\{\\{1,27\\},\\{3,9\\}\\}$의 $2$가지이다. 각 경우마다 두 쌍을 두 홀수 자리쌍에 배정($2!$)하고 각 쌍 안의 순서를 정하면($2^2$) $2 \\times 2 \\times 4 = 16$가지이다. 따라서 구하는 경우의 수는 $2 \\times 16 = 32$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "EIGHT_CIRCLE_RING",
      "spec": "원형으로 배치된 8개의 작은 원이 선으로 연결된 고리 그림을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "홀수와 짝수 교대 배치 및 마주 보는 수의 차 조건을 분류해 세는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀짝 교대 배치, 마주 보는 두 수의 차 5 이상 조건에 따른 쌍 분할, 원순열 대칭 제거를 모두 결합하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "짝수 비이웃으로 홀짝 교대 원형 배치를 정한 뒤 4를 기준 고정하여 마주 보는 차 >=5 조건으로 2×16=32를 구한다.",
    "decisiveStep": "짝수 {2,4,8,16}에서 4와 16이 반드시 마주 봐야 하므로 4를 기준으로 고정해 2×16=32를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "원순열",
      "l4": "교대 배치와 마주 보는 조건 원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "원순열 대칭 제거 후 홀짝별 마주 보는 쌍 조건 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "대칭성",
      "primaryMethod": "4 고정 기준 짝수 2×홀수 쌍분할 16=32 계산"
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_IDENTICAL_PERM_NON_ADJACENT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_IDENTICAL_PERM_NON_ADJACENT"
    ],
    "content": "<서술형 1> (1) $\\mathrm{A, A, A, A, B, C}$의 $6$개의 문자를 일렬로 나열하는 경우의 수를 구하시오. [2점, 부분점수 있음.]\n\n\n(2) $\\mathrm{A, A, A, A, B, C}$의 $6$개의 문자를 일렬로 나열할 때, $\\mathrm{B}$와 $\\mathrm{C}$가 서로 이웃하지 않도록 나열하는 방법의 수를 구하시오. [4점, 부분점수 있음.]",
    "choices": [],
    "answer": "(1) 30, (2) 20",
    "solution": "(1) 같은 문자 $\\mathrm{A}$가 $4$개 있으므로 일렬로 나열하는 경우의 수는 $$\\dfrac{6!}{4!} = 6 \\times 5 = 30$$ 이다.\n\n\n(2) 전체 $30$가지 중에서 $\\mathrm{B}$와 $\\mathrm{C}$가 이웃하는 경우는 $\\mathrm{B, C}$를 한 묶음으로 보고 $\\mathrm{A}$ $4$개와 함께 배열한 뒤 묶음 내부 순서를 곱하면 $$\\dfrac{5!}{4!} \\times 2! = 5 \\times 2 = 10$$ 가지이다. 따라서 $\\mathrm{B}$와 $\\mathrm{C}$가 이웃하지 않도록 나열하는 방법의 수는 $30 - 10 = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소문항 (1)의 전체 순열에서 소문항 (2)의 이웃 여사건을 빼는 단계형 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "(1) 같은 것이 있는 순열 6!/4!=30을 구하고, (2) 전체에서 B,C 이웃 여사건 (5!/4!)×2!=10을 뺀다.",
    "decisiveStep": "전체 30에서 B, C 묶음 순열 10을 빼서 20을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "같은 것이 있는 순열",
      "l4": "이웃하지 않는 순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "같은 것이 있는 순열과 두 문자 비이웃 여사건 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "여사건",
      "concept": "순열",
      "primaryMethod": "전체 6!/4!에서 B,C 이웃 여사건 2×5!/4! 차감"
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_COMPOSITE_ORDER_FUNCTION_SPLIT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_COMPOSITE_ORDER_FUNCTION_SPLIT"
    ],
    "content": "<서술형 2> 집합 $X={1,2,3,4,5}$에 대하여 다음 조건을 만족시키는 함수 $f:X\\to X$의 개수를 구하시오. [7점, 부분점수 있음.]\n\n\n<조건> (가) $f(f(5))=3$ (나) $f(5)\\le f(3)\\le f(1)$",
    "choices": [],
    "answer": "$215$",
    "solution": "$k = f(5)$라 두고 조건 (가), (나)에 따라 $k$의 값별로 분류한다. ($f(2), f(4)$는 다른 조건이 없으면 각각 $5$가지씩 선택 가능하다.)\n\n\n* $k=1$: $f(1)=3$이므로 $1 \\le f(3) \\le 3$에서 $f(3)$은 $3$가지이고, $f(2), f(4)$는 각 $5$가지이므로 $3 \\times 5^2 = 75$개이다.\n* $k=2$: $f(2)=3$이므로 $2 \\le f(3) \\le f(1) \\le 5$를 만족하는 $(f(3), f(1))$은 ${}_4\\mathrm{H}_2 = 10$가지, $f(4)$는 $5$가지이므로 $10 \\times 5 = 50$개이다.\n* $k=3$: $f(3)=3$이므로 $3 \\le 3 \\le f(1) \\le 5$에서 $f(1)$은 $3$가지, $f(2), f(4)$는 각 $5$가지이므로 $3 \\times 5^2 = 75$개이다.\n* $k=4$: $f(4)=3$이므로 $4 \\le f(3) \\le f(1) \\le 5$를 만족하는 $(f(3), f(1))$은 ${}_2\\mathrm{H}_2 = 3$가지, $f(2)$는 $5$가지이므로 $3 \\times 5 = 15$개이다.\n* $k=5$: $f(5)=5$이면 $f(f(5))=f(5)=5 \\ne 3$이므로 모순($0$개)이다.\n\n\n따라서 구하는 함수 $f$의 개수는 $75 + 50 + 75 + 15 = 215$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(5)=k에 따라 고정되는 함숫값(f(k)=3)과 부등식(k<=f(3)<=f(1))의 상호작용을 5가지 경우로 분류하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "f(5)=k를 1~5로 분류하여 f(k)=3과 f(5)<=f(3)<=f(1)을 적용하고 k=5 모순을 배제해 합산한다.",
    "decisiveStep": "k=1(75), k=2(50), k=3(75), k=4(15)를 빠짐없이 구해 215를 합산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "합성조건과 부등식 함수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "f(5) 값에 따른 경우 분류로 합성조건·부등식 동시 만족 함수 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "함수",
      "concept": "합의법칙",
      "primaryMethod": "f(5)=k별 경우 분류 및 k=5 모순 배제 후 합산"
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_ADJACENT_TERM_EQUAL",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_ADJACENT_TERM_EQUAL"
    ],
    "content": "<서술형 3> 자연수 $n$에 대하여 $\\left(2x^2+\\dfrac{2}{x^3}\\right)^n$의 전개식에서 상수항과 $\\dfrac{1}{x^5}$의 계수가 같을 때, $\\left(2x^2+\\dfrac{2}{x^3}\\right)^n$의 전개식에서 상수항을 구하시오. (단, 상수항은 $0$이 아니다.) [7점, 부분점수 있음.]",
    "choices": [],
    "answer": "$320$",
    "solution": "$\\left(2x^2+\\dfrac{2}{x^3}\\right)^n$의 일반항은 $${}n\\mathrm{C}r (2x^2)^{n-r} \\left(\\dfrac{2}{x^3}\\right)^r = {}n\\mathrm{C}r 2^n x^{2n-5r}$$ 이다. 상수항과 $\\dfrac{1}{x^5}$항이 모두 존재하려면 $2n - 5r = 0$인 $r$에 대하여 다음 항($r+1$)의 지수가 $2n - 5(r+1) = -5$가 되므로 $n = 5k$, $r = 2k$($k$는 자연수)꼴이어야 한다. 두 항의 계수가 같으므로 $${}{5k}\\mathrm{C}{2k} 2^{5k} = {}{5k}\\mathrm{C}{2k+1} 2^{5k} \\implies {}{5k}\\mathrm{C}{2k} = {}{5k}\\mathrm{C}{2k+1}$$ 조합의 성질에 의하여 $2k + (2k + 1) = 5k \\implies k = 1$이므로 $n = 5$, $r = 2$이다.\n\n\n따라서 구하는 상수항은 ${}_5\\mathrm{C}_2 \\cdot 2^5 = 10 \\times 32 = 320$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반항 지수 조건으로 n=5k를 잡고 조합 대칭성으로 k=1, n=5를 역산하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "일반항 지수 조건 2n-5r=0에서 n=5k, r=2k를 세우고 계수 일치 (5k)C(2k)=(5k)C(2k+1)로 k=1을 구한다.",
    "decisiveStep": "조합 대칭성 2k+(2k+1)=5k에서 k=1, n=5를 결정한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "일반항 계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식에서 인접 두 항의 계수가 같을 조건 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "대칭성",
      "concept": "자연수",
      "primaryMethod": "일반항 지수 조건 n=5k 설정 후 조합 대칭성으로 n=5 도출"
    },
    "hold": ""
  }
];
