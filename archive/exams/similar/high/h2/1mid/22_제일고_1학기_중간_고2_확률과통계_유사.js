/* 22_제일고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "22_제일고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "22_제일고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_제일고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/22_제일고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 24,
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
    "score": 3.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_PERM_ADJACENT_PAIR",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_PERM_ADJACENT_PAIR"
    ],
    "content": "부모를 포함한 $7$명의 가족이 원형 탁자에 둘러앉아 식사를 하려고 한다. 부모가 이웃하여 앉는 모든 경우의 수를 구하면?",
    "choices": [
      "$120$",
      "$180$",
      "$240$",
      "$360$",
      "$480$"
    ],
    "answer": "③",
    "solution": "부모 $2$명을 한 묶음으로 보면 총 $6$개의 대상을 원형으로 배열하는 원순열의 수는 $$(6-1)! = 5! = 120$$ 이다. 묶음 안에서 부모가 자리를 바꾸는 경우의 수는 $2! = 2$이므로 구하는 경우의 수는 $$120 \\times 2 = 240$$ 이다. 정답은 ③이다.",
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
    "difficultyReason": "이웃하는 두 사람을 하나로 묶어 원순열 공식을 바로 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "부모를 한 묶음으로 묶어 6개의 원순열 (6-1)!에 묶음 내부 배열 2!을 곱한다.",
    "decisiveStep": "(6-1)! × 2! = 240을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_CIRCULAR_PERMUTATION",
      "why": "이웃 조건이 있는 원순열 배열 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "이웃",
      "primaryMethod": "묶음 처리 후 원순열 계산"
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_REPEATED_PERM_FOUR_DIGIT_ODD",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_FOUR_DIGIT_ODD"
    ],
    "content": "$0, 1, 2, 3, 4, 5$의 $6$개의 숫자에서 중복을 허용하여 만들 수 있는 네 자리 홀수의 개수를 구하면?",
    "choices": [
      "$540$",
      "$600$",
      "$648$",
      "$720$",
      "$1080$"
    ],
    "answer": "①",
    "solution": "네 자리 홀수가 되려면 천의 자리에는 $0$이 올 수 없고, 일의 자리에는 홀수가 와야 한다.\n\n\n* 천의 자리: $1, 2, 3, 4, 5$ 중 $5$가지\n* 백의 자리: $0\\sim 5$ 중 $6$가지\n* 십의 자리: $0\\sim 5$ 중 $6$가지\n* 일의 자리: $1, 3, 5$ 중 $3$가지 따라서 구하는 네 자리 홀수의 개수는 $$5 \\times 6 \\times 6 \\times 3 = 540$$ 이다. 정답은 ①이다.",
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
    "difficultyReason": "천의 자리 0 제한과 일의 자리 홀수 제한을 각 자리에 반영하는 기초 중복순열 문항이다.",
    "level": "하",
    "primaryMethod": "천의 자리 0 제외(5가지)와 일의 자리 홀수(3가지)를 제한한 뒤 중복순열 곱의 법칙을 적용한다.",
    "decisiveStep": "5 × 6 × 6 × 3 = 540을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "0 포함 숫자의 중복 허용 네 자리 홀수 개수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "자연수",
      "primaryMethod": "자릿수 제약 반영 중복순열 곱셈"
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_IDENTICAL_PERM_FIXED_ENDS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_IDENTICAL_PERM_FIXED_ENDS"
    ],
    "content": "$7$개의 문자 $a, a, a, b, b, c, c$를 일렬로 배열할 때, 양 끝에 모두 $a$가 오도록 배열하는 경우의 수는?",
    "choices": [
      "$10$",
      "$15$",
      "$20$",
      "$25$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "양 끝에 $a$를 $1$개씩 고정하면 가운데 $5$개의 자리에 남은 $a, b, b, c, c$를 일렬로 배열하면 된다. 같은 문자가 포함된 순열의 수에 의해 $$\\frac{5!}{2!\\cdot2!} = \\frac{120}{4} = 30$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "양 끝 문자를 고정한 뒤 남은 문자들에 같은 것이 있는 순열 공식을 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "양 끝에 a를 고정하고 남은 5개 문자(a,b,b,c,c)를 같은 것이 있는 순열로 배열한다.",
    "decisiveStep": "5! / (2!2!) = 30을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
      "why": "양 끝 문자가 고정된 같은 것이 있는 순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "순열",
      "primaryMethod": "양 끝 고정 후 같은 것이 있는 순열"
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_EXPANSION_TERM_COUNT_CONTAINING_A",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_EXPANSION_TERM_COUNT_CONTAINING_A"
    ],
    "content": "$(a+b+c)^5(x+y)^3$의 전개식에서 $a$를 포함하는 서로 다른 항의 개수는?",
    "choices": [
      "$45$",
      "$60$",
      "$75$",
      "$80$",
      "$90$"
    ],
    "answer": "②",
    "solution": "$(a+b+c)^5$의 전개식에서 $a$를 포함하는 항은 $a$를 적어도 $1$개 이상 선택해야 하므로 나머지 $4$개의 인수를 $a, b, c$ 중에서 중복을 허용하여 택하는 경우의 수와 같다. 즉 ${}_{3}\\mathrm{H}_{4} = {}_{6}\\mathrm{C}_{4} = 15$개이다. 또한 $(x+y)^3$의 전개식에서 서로 다른 항의 개수는 ${}_{2}\\mathrm{H}_{3} = {}_{4}\\mathrm{C}_{3} = 4$개이다. 따라서 구하는 서로 다른 항의 개수는 $15 \\times 4 = 60$이다. 정답은 ②이다.",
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
    "difficultyReason": "특정 문자 포함 조건을 중복조합의 지수 분배로 바꾸고 곱의 법칙을 적용하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "a를 1개 이상 포함한 항의 수를 중복조합 3H4로 세고 (x+y)^3의 항의 수 4를 곱한다.",
    "decisiveStep": "3H4 × 2H3 = 15 × 4 = 60을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "다항식 곱의 전개식에서 특정 문자를 포함하는 항의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "다항식",
      "primaryMethod": "특정 문자 포함 항 개수를 중복조합으로 계산"
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_SINGLE_TERM_COEFF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_SINGLE_TERM_COEFF"
    ],
    "content": "$(2x-3)^4$의 전개식에서 $x^3$의 계수를 구하면?",
    "choices": [
      "$-216$",
      "$-192$",
      "$-144$",
      "$-96$",
      "$96$"
    ],
    "answer": "④",
    "solution": "$(2x-3)^4$의 전개식의 일반항은 ${}_{4}\\mathrm{C}_{r}(2x)^{r}(-3)^{4-r}$이다. $x^3$의 항은 $r=3$일 때이므로 계수는 $${}_{4}\\mathrm{C}_{3} \\cdot 2^3 \\cdot (-3)^1 = 4 \\times 8 \\times (-3) = -96$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "이항정리 일반항 공식에 r=3을 바로 대입해 부호까지 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이항정리의 일반항 4Cr (2x)^r (-3)^{4-r}에서 r=3을 대입해 계수를 구한다.",
    "decisiveStep": "4C3 × 2^3 × (-3) = -96을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식 일반항을 이용한 특정 차수 계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수",
      "primaryMethod": "이항정리 일반항으로 특정 항 계수 계산"
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_PRODUCT_BINOMIAL_X5_COEFF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_PRODUCT_BINOMIAL_X5_COEFF"
    ],
    "content": "$(1+x^2)^5(1+x^3)^n$의 전개식에서 $x^5$의 계수가 $40$일 때, 자연수 $n$의 값을 구하면?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$(1+x^2)^5$의 일반항은 ${}_{5}\\mathrm{C}_{p}x^{2p}$($0 \\le p \\le 5$), $(1+x^3)^n$의 일반항은 ${}_{n}\\mathrm{C}_{q}x^{3q}$($0 \\le q \\le n$)이다. $2p+3q=5$를 만족하는 음이 아닌 정수 쌍 $(p, q)$는 $(1, 1)$뿐이다. 따라서 $x^5$의 계수는 $${}_{5}\\mathrm{C}_{1} \\cdot {}_{n}\\mathrm{C}_{1} = 5n$$ 이다. $5n=40$이므로 $n=8$이다. 정답은 ③이다.",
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
    "difficultyReason": "두 이항식 곱에서 차수 부정방정식 2p+3q=5를 만족하는 항을 찾아 n을 구하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "두 이항전개식의 지수 합 2p+3q=5의 해 (1,1)을 찾아 계수 방정식 5n=40을 푼다.",
    "decisiveStep": "5C1 × nC1 = 5n = 40에서 n=8을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "두 다항식 곱의 이항전개에서 특정 항 계수로 미지수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "부정방정식",
      "primaryMethod": "차수 부정방정식 해로 계수 등식 계산"
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_ALTERNATING_SUM_TRUNC",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_ALTERNATING_SUM_TRUNC"
    ],
    "content": "${}_{14}\\mathrm{C}_{1} - {}_{14}\\mathrm{C}_{2} + {}_{14}\\mathrm{C}_{3} - {}_{14}\\mathrm{C}_{4} + \\cdots + {}_{14}\\mathrm{C}_{13}$의 값을 구하면?",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "이항정리에 의하여 $$(1-1)^{14} = \\sum_{k=0}^{14} (-1)^k {}_{14}\\mathrm{C}_{k} = {}_{14}\\mathrm{C}_{0} - {}_{14}\\mathrm{C}_{1} + {}_{14}\\mathrm{C}_{2} - \\cdots - {}_{14}\\mathrm{C}_{13} + {}_{14}\\mathrm{C}_{14} = 0$$ 이다. 여기서 ${}_{14}\\mathrm{C}_{0} = {}_{14}\\mathrm{C}_{14} = 1$이므로 구하는 식을 $S$라 하면 $$1 - S + 1 = 0 \\implies S = 2$$ 이다. 정답은 ①이다.",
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
    "difficultyReason": "(1-1)^n=0 항등식에서 누락된 양 끝 두 항의 값을 보정해 부호를 맞추는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "(1-1)^14=0 전개식에서 양 끝항 14C0과 14C14를 분리해 교대합의 값을 구한다.",
    "decisiveStep": "1 - S + 1 = 0에서 S = 2를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "양 끝 항이 빠진 이항계수 교대합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "항등식",
      "concept": "계수",
      "primaryMethod": "(1-1)^n 전개식에서 양 끝항 분리 계산"
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "CC_RECTANGULAR_TABLE_8_SEATS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_RECTANGULAR_TABLE_8_SEATS"
    ],
    "content": "$8$명의 학생이 정사각형이 아닌 직사각형 탁자의 가장자리에 탁자 중심에 대해 대칭으로 놓인 여덟 자리에 각각 둘러앉는 모든 경우의 수를 구하면? (단, 회전하여 일치하는 경우는 모두 같은 것으로 본다.)",
    "choices": [
      "$20160$",
      "$16800$",
      "$13440$",
      "$10080$",
      "$5040$"
    ],
    "answer": "①",
    "solution": "$8$명의 서로 다른 학생을 직사각형 탁자의 $8$개 자리에 배정하는 총 경우의 수는 $8!$이다. 직사각형 탁자를 $180^\\circ$ 회전할 때마다 같은 배열이 $2$번씩 중복되므로 구하는 경우의 수는 $$\\frac{8!}{2} = \\frac{40320}{2} = 20160$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_제일고_1학기_중간_고2_확률과통계_유사/q8-problem.plan.json",
      "reason": "정사각형이 아닌 직사각형의 둘레에 표시한 여덟 좌석은 탁자 중심에 대해 대칭이다."
    },
    "image": "assets/images/22_제일고_1학기_중간_고2_확률과통계_유사/q8-problem.svg",
    "imageAlt": "정사각형이 아닌 직사각형의 둘레에 표시한 여덟 좌석은 탁자 중심에 대해 대칭이다.",
    "imageCaption": "중심에 대해 대칭인 좌석 여덟 개의 배치 예",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직사각형 탁자의 회전 대칭 수를 이용한 원순열 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 탁자의 회전 대칭이 2회임을 그림에서 파악해 8!을 2로 나누는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "8명의 순열 8!을 직사각형 탁자의 회전 대칭 횟수 2로 나눈다.",
    "decisiveStep": "8! / 2 = 40320 / 2 = 20160을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_CIRCULAR_PERMUTATION",
      "why": "직사각형 탁자의 다각형 순열(회전 대칭수 2) 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "대칭성",
      "primaryMethod": "직사각형 회전 대칭수 2로 나눗셈"
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_REPEATED_PERM_CHOICE_3_POW_5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_CHOICE_3_POW_5"
    ],
    "content": "$5$명의 학생이 각각 초코우유, 딸기우유, 바나나우유 중에서 $1$개의 우유를 택하는 모든 경우의 수를 구하면? (단, 각 우유는 $5$개 이상 있다.)",
    "choices": [
      "$125$",
      "$243$",
      "$256$",
      "$312$",
      "$625$"
    ],
    "answer": "②",
    "solution": "$5$명의 학생이 각각 $3$종류의 우유 중에서 중복을 허용하여 $1$개씩 선택하므로 구하는 경우의 수는 $${}{3}\\Pi{5} = 3^5 = 243$$ 이다. 정답은 ②이다.",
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
    "difficultyReason": "서로 다른 5명이 3가지 중 하나를 고르는 기본 중복순열 문항이다.",
    "level": "하",
    "primaryMethod": "학생 5명이 3종류의 우유 중 하나씩 독립적으로 고르는 중복순열 3^5을 계산한다.",
    "decisiveStep": "3Π5 = 3^5 = 243을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "서로 다른 대상이 중복 허용 선택을 하는 중복순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "순열",
      "primaryMethod": "중복순열 3^5 계산"
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_IDENTICAL_PERM_BANANA",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_IDENTICAL_PERM_BANANA"
    ],
    "content": "$6$개의 문자 $B, A, N, A, N, A$를 일렬로 배열하는 모든 경우의 수를 구하면?",
    "choices": [
      "$30$",
      "$40$",
      "$50$",
      "$60$",
      "$120$"
    ],
    "answer": "④",
    "solution": "$6$개의 문자 중 $A$가 $3$개, $N$이 $2$개 같으므로 일렬로 배열하는 경우의 수는 $$\\frac{6!}{3!\\cdot2!} = \\frac{720}{6 \\times 2} = 60$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "6개 문자 중 3개와 2개가 같은 순열의 개수를 공식으로 바로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "6개 문자 중 중복 문자 A(3개), N(2개)의 팩토리얼로 나누어 같은 것이 있는 순열을 구한다.",
    "decisiveStep": "6! / (3!2!) = 60을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
      "why": "중복 문자가 여러 종류인 같은 것이 있는 순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "순열",
      "primaryMethod": "같은 것이 있는 순열 공식 적용"
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_EVEN_POSITIVE_INT_SOLUTION_3H6",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_EVEN_POSITIVE_INT_SOLUTION_3H6"
    ],
    "content": "방정식 $x+y+z=18$을 만족시키는 $x, y, z$가 모두 짝수인 양의 정수해의 개수를 구하면?",
    "choices": [
      "$21$",
      "$24$",
      "$28$",
      "$32$",
      "$36$"
    ],
    "answer": "③",
    "solution": "$x, y, z$가 모두 양의 짝수이므로 $x=2a$, $y=2b$, $z=2c$ ($a, b, c$는 양의 정수)라 놓으면 $$2a+2b+2c=18 \\implies a+b+c=9$$ 이다. $a, b, c \\ge 1$이므로 $a'=a-1$, $b'=b-1$, $c'=c-1$이라 두면 $a'+b'+c'=6$ ($a',b',c' \\ge 0$)이 되어 구하는 해의 개수는 $${}_{3}\\mathrm{H}_{6} = {}_{8}\\mathrm{C}_{6} = {}_{8}\\mathrm{C}_{2} = 28$$ 이다. 정답은 ③이다.",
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
    "difficultyReason": "짝수 조건을 2a로 치환하고 양의 정수 조건을 1씩 미리 배분해 중복조합으로 푸는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "x=2a, y=2b, z=2c로 치환해 a+b+c=9(a,b,c>=1)의 중복조합 3H6을 계산한다.",
    "decisiveStep": "3H6 = 8C2 = 28을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "짝수인 양의 정수해 개수를 치환 후 중복조합으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부정방정식",
      "primaryMethod": "짝수 치환 후 양의 정수해 중복조합"
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_SUBSET_INCLUSION_PAIR_3_POW_N",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SUBSET_INCLUSION_PAIR_3_POW_N"
    ],
    "content": "전체집합 $U=\\{1,2,3,\\cdots,7\\}$의 두 부분집합 $A, B$가 $A \\subseteq B$를 만족시키도록 두 집합 $A, B$를 정하는 모든 경우의 수를 구하면?",
    "choices": [
      "$3^7$",
      "$2^7$",
      "$3^8$",
      "$2^8$",
      "$3^6$"
    ],
    "answer": "①",
    "solution": "전체집합 $U$의 각 원소 $k \\in\\{1,2,\\dots,7\\}$에 대하여 $A \\subseteq B$를 만족시키는 소속 상태는 다음 $3$가지 중 하나이다.\n\n\n1. $k \\in A$이고 $k \\in B$\n2. $k \\notin A$이고 $k \\in B$\n3. $k \\notin A$이고 $k \\notin B$ $7$개의 원소마다 독립적으로 $3$가지씩 선택할 수 있으므로 구하는 경우의 수는 $3^7$이다. 정답은 ①이다.",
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
    "difficultyReason": "각 원소가 들어갈 영역 3가지를 파악해 중복순열 3^7로 계산하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "원소마다 벤다이어그램 영역(A 내부, B\\A, B 여집합) 3곳 중 하나를 고르는 중복순열 3^7을 적용한다.",
    "decisiveStep": "각 원소당 3가지 배정으로 3^7을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "부분집합 포함 관계 A⊂B를 만족하는 순서쌍 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "부분집합",
      "primaryMethod": "원소별 3영역 배정 중복순열"
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "CC_FUNCTION_COUNT_FIXED_TWO_VALUES",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FUNCTION_COUNT_FIXED_TWO_VALUES"
    ],
    "content": "두 집합 $X=\\{1, 2, 3, 4, 5\\}$, $Y=\\{2, 4, 6, 8\\}$에 대하여 $X$에서 $Y$로의 함수 $f$ 중에서 $f(1)=f(3)=2$인 함수의 개수를 구하면?",
    "choices": [
      "$16$",
      "$27$",
      "$32$",
      "$48$",
      "$64$"
    ],
    "answer": "⑤",
    "solution": "$f(1)=f(3)=2$로 고정되어 있으므로 나머지 정의역의 원소 $2, 4, 5$의 함숫값만 각각 공역 $Y$의 $4$개 원소 중에서 선택하면 된다. 따라서 구하는 함수의 개수는 $$4 \\times 4 \\times 4 = 4^3 = 64$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "함숫값이 고정된 원소를 제외하고 남은 원소들의 대응을 거듭제곱으로 세는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "함숫값이 고정된 1, 3을 제외한 나머지 3개 원소의 공역 대응을 중복순열 4^3으로 센다.",
    "decisiveStep": "4^3 = 64를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 함숫값이 지정된 함수의 개수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "부분집합",
      "primaryMethod": "고정 원소 제외 후 함수 개수 계산"
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "CC_SIX_DIGIT_WITH_ZERO_IDENTICAL",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SIX_DIGIT_WITH_ZERO_IDENTICAL"
    ],
    "content": "여섯 개의 숫자 $0, 1, 1, 1, 2, 3$을 모두 사용하여 만들 수 있는 여섯 자리의 자연수의 개수를 구하면?",
    "choices": [
      "$160$",
      "$140$",
      "$120$",
      "$100$",
      "$80$"
    ],
    "answer": "④",
    "solution": "여섯 개의 숫자를 일렬로 나열하는 전체 경우의 수는 $$\\frac{6!}{3!} = 120$$ 이다. 이 중 맨 앞자리에 $0$이 오는 경우는 $0$을 고정하고 나머지 $1, 1, 1, 2, 3$을 배열하는 경우이므로 $$\\frac{5!}{3!} = 20$$ 가지이다. 따라서 여섯 자리 자연수의 개수는 $120 - 20 = 100$이다. 정답은 ④이다.",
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
    "difficultyReason": "같은 것이 있는 순열에서 맨 앞자리 0을 여사건으로 제외하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "전체 배열 6!/3!에서 맨 앞이 0인 배열 5!/3!을 여사건으로 뺀다.",
    "decisiveStep": "120 - 20 = 100을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
      "why": "0을 포함한 같은 것이 있는 숫자로 만드는 여섯 자리 자연수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "자연수",
      "primaryMethod": "전체 배열에서 맨 앞 0인 경우 차감"
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_ORDERED_ODD_IDENTICAL_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_ORDERED_ODD_IDENTICAL_PERM"
    ],
    "content": "$7$개의 숫자 $1, 1, 2, 2, 2, 3, 4$를 일렬로 나열할 때, 홀수는 크기가 작은 것이 앞에 오도록 나열하는 경우의 수를 구하면?",
    "choices": [
      "$70$",
      "$105$",
      "$120$",
      "$140$",
      "$210$"
    ],
    "answer": "④",
    "solution": "홀수 $1, 1, 3$은 크기가 작은 것이 앞에 오도록 나열해야 하므로 순서는 $1, 1, 3$의 $1$가지로 고정된다. 따라서 $1, 1, 3$을 같은 문자로 취급하여 $7$개의 숫자를 나열하는 경우의 수와 같으므로 $$\\frac{7!}{3!\\cdot3!} = \\frac{5040}{36} = 140$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "특정 숫자들의 상대적 크기 순서 고정을 같은 것이 있는 순열로 환원해 푸는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "크기 순서가 정해진 홀수 1,1,3을 같은 문자로 보고 7!/(3!3!)을 계산한다.",
    "decisiveStep": "7! / (3!3!) = 140을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
      "why": "순서가 정해진 원소들을 같은 것으로 취급하는 순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "순열",
      "primaryMethod": "순서 고정 원소를 동일 문자로 치환"
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_TRIANGLE_CIRCLE_7_REGIONS_COLOR",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_TRIANGLE_CIRCLE_7_REGIONS_COLOR"
    ],
    "content": "원에 내접하는 정삼각형의 세 변의 중점을 서로 이어 정삼각형 내부를 네 영역으로 나눈다. 정삼각형 바깥쪽과 원 사이의 세 영역까지 합하면 원 내부는 모두 일곱 영역으로 나뉜다. 서로 다른 $7$가지 색을 모두 사용하여 이 $7$개의 영역을 칠하는 경우의 수를 구하면? (단, 각 영역에는 한 가지 색만 칠하고, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$1440$",
      "$1560$",
      "$1680$",
      "$1800$",
      "$2520$"
    ],
    "answer": "③",
    "solution": "가운데 정삼각형을 포함한 $7$개의 영역에 서로 다른 $7$가지 색을 일렬로 배정하는 경우의 수는 $7! = 5040$이다. 도형을 $120^\\circ$씩 회전할 때마다 같은 배색이 $3$번씩 중복되므로 구하는 경우의 수는 $$\\frac{7!}{3} = \\frac{5040}{3} = 1680$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_제일고_1학기_중간_고2_확률과통계_유사/q16-problem.plan.json",
      "reason": "원에 내접한 정삼각형의 변의 중점을 이었다. 원 안에는 색을 칠하지 않은 일곱 영역이 있다."
    },
    "image": "assets/images/22_제일고_1학기_중간_고2_확률과통계_유사/q16-problem.svg",
    "imageAlt": "원에 내접한 정삼각형의 변의 중점을 이었다. 원 안에는 색을 칠하지 않은 일곱 영역이 있다.",
    "imageCaption": "정삼각형과 세 중점 선분으로 나뉜 원",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중앙 삼각형 색 선택과 회전 대칭(3배수) 원순열 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7개 영역의 회전 대칭이 120도 회전 3가지임을 파악해 7!을 3으로 나누는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "7개 영역에 7색을 배정하는 7!을 정삼각형의 3회전 대칭수 3으로 나눈다.",
    "decisiveStep": "7! / 3 = 5040 / 3 = 1680을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_CIRCULAR_PERMUTATION",
      "why": "정삼각형 분할 도형의 3회전 대칭 색칠 경우의 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "대칭성",
      "primaryMethod": "7!을 정삼각형 회전 대칭수 3으로 나눗셈"
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_PEN_DIST_AT_LEAST_ONE_EMPTY",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_PEN_DIST_AT_LEAST_ONE_EMPTY"
    ],
    "content": "같은 종류의 펜 $8$자루를 $4$명에게 나누어 줄 때, 펜을 받지 못하는 사람이 생기는 경우의 수를 구하면?",
    "choices": [
      "$130$",
      "$135$",
      "$140$",
      "$145$",
      "$150$"
    ],
    "answer": "①",
    "solution": "전체 경우의 수는 $4$명에게 $8$자루를 중복 허용해 나누어 주는 ${}_{4}\\mathrm{H}_{8} = {}_{11}\\mathrm{C}_{3} = 165$이다. 모두가 적어도 $1$자루씩 받는 경우의 수는 각자에게 $1$자루씩 미리 준 뒤 남은 $4$자루를 나누는 ${}_{4}\\mathrm{H}_{4} = {}_{7}\\mathrm{C}_{3} = 35$이다. 따라서 펜을 받지 못하는 사람이 생기는 경우의 수는 여사건에 의해 $$165 - 35 = 130$$ 이다. 정답은 ①이다.",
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
    "difficultyReason": "적어도 한 명이 못 받는 경우를 전체 중복조합에서 전원 수령 경우를 빼서 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "전체 분배 4H8에서 모두 1자루 이상 받는 경우 4H4를 여사건으로 뺀다.",
    "decisiveStep": "11C3 - 7C3 = 165 - 35 = 130을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "여사건을 이용한 중복조합 분배 조건 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "여사건",
      "primaryMethod": "전체 중복조합에서 양의 정수해 차감"
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_MONOTONE_FUNC_EVEN_F3_CASES",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MONOTONE_FUNC_EVEN_F3_CASES"
    ],
    "content": "두 집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{1, 2, 3, 4, 5, 6\\}$에 대하여 $X$에서 $Y$로의 함수 $f$ 중에서 다음 조건을 모두 만족시키는 함수의 개수를 구하면?\n\n\n(가) $f(3)$의 값은 짝수이다. (나) $x_1 \\in X$, $x_2 \\in X$일 때, $x_1 < x_2$이면 $f(x_1) \\le f(x_2)$이다.",
    "choices": [
      "$58$",
      "$60$",
      "$62$",
      "$64$",
      "$66$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의해 $f(3)=c \\in \\{2, 4, 6\\}$이다. 조건 (나)에 의해 $f(1) \\le f(2) \\le c \\le f(4) \\le 6$이므로 각 $c$에 대한 경우의 수는 다음과 같다.\n\n\n* $c=2$: $f(1), f(2) \\in \\{1, 2\\}$에서 ${}_{2}\\mathrm{H}_{2} = 3$가지, $f(4) \\in \\{2, 3, 4, 5, 6\\}$에서 $5$가지이므로 $3 \\times 5 = 15$\n* $c=4$: $f(1), f(2) \\in \\{1, 2, 3, 4\\}$에서 ${}_{4}\\mathrm{H}_{2} = 10$가지, $f(4) \\in \\{4, 5, 6\\}$에서 $3$가지이므로 $10 \\times 3 = 30$\n* $c=6$: $f(1), f(2) \\in \\{1, \\dots, 6\\}$에서 ${}_{6}\\mathrm{H}_{2} = 21$가지, $f(4) = 6$에서 $1$가지이므로 $21 \\times 1 = 21$ 따라서 구하는 함수의 개수는 $15 + 30 + 21 = 66$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "f(3)의 짝수 값에 따라 앞뒤 정의역의 선택 범위를 나누어 중복조합으로 합산하는 중상 문항이다.",
    "level": "중상",
    "primaryMethod": "f(3)=2, 4, 6으로 경우를 나눈 뒤 f(1)<=f(2)<=f(3)은 중복조합, f(4)>=f(3)은 곱의 법칙으로 센다.",
    "decisiveStep": "15 + 30 + 21 = 66을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "특정 함숫값이 짝수로 제한된 비감소 함수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "경우분류",
      "primaryMethod": "f(3) 기준 경우 분류 후 비감소 함수 계산"
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_HOCKEY_STICK_SUM_TO_9C7",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_HOCKEY_STICK_SUM_TO_9C7"
    ],
    "content": "${}_{3}\\mathrm{C}_{1} + {}_{4}\\mathrm{C}_{2} + {}_{5}\\mathrm{C}_{3} + {}_{6}\\mathrm{C}_{4} + {}_{7}\\mathrm{C}_{5} + {}_{8}\\mathrm{C}_{6} + {}_{9}\\mathrm{C}_{7}$의 값을 구하면?",
    "choices": [
      "$118$",
      "$119$",
      "$120$",
      "$121$",
      "$122$"
    ],
    "answer": "②",
    "solution": "하키스틱 항등식에 의해 ${}_{2}\\mathrm{C}_{0} = 1$을 더하면 $${}_{2}\\mathrm{C}_{0} + {}_{3}\\mathrm{C}_{1} + {}_{4}\\mathrm{C}_{2} + \\cdots + {}_{9}\\mathrm{C}_{7} = {}_{10}\\mathrm{C}_{7} = {}_{10}\\mathrm{C}_{3} = 120$$ 이다. 따라서 구하는 값은 ${}_{10}\\mathrm{C}_{3} - {}_{2}\\mathrm{C}_{0} = 120 - 1 = 119$이다. 정답은 ②이다.",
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
    "difficultyReason": "누락된 시작항 2C0=1을 보완해 하키스틱 항등식으로 일괄 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "첫 항 2C0=1을 보태 하키스틱 항등식으로 10C7=120을 구한 뒤 1을 뺀다.",
    "decisiveStep": "10C3 - 1 = 120 - 1 = 119를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "하키스틱 항등식을 이용한 대각선 조합 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "하키스틱항등식",
      "concept": "계수",
      "primaryMethod": "2C0 보완 후 하키스틱 항등식 적용"
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_HALF_BINOMIAL_SUM_11_ELEMENTS",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_HALF_BINOMIAL_SUM_11_ELEMENTS"
    ],
    "content": "집합 $A = \\{1, 2, 3, \\cdots, 11\\}$의 부분집합 중에서 원소의 개수가 $5$개 이하인 것의 개수를 구하면?",
    "choices": [
      "$128$",
      "$256$",
      "$512$",
      "$1024$",
      "$2048$"
    ],
    "answer": "④",
    "solution": "원소의 개수가 $5$개 이하인 부분집합의 개수는 $$S = {}_{11}\\mathrm{C}_{0} + {}_{11}\\mathrm{C}_{1} + {}_{11}\\mathrm{C}_{2} + {}_{11}\\mathrm{C}_{3} + {}_{11}\\mathrm{C}_{4} + {}_{11}\\mathrm{C}_{5}$$ 이다. ${}_{11}\\mathrm{C}_{r} = {}_{11}\\mathrm{C}_{11-r}$의 대칭성에 의해 $S$는 전체 이항계수 합 $2^{11}$의 절반이므로 $$S = \\frac{2^{11}}{2} = 2^{10} = 1024$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "홀수 n=11에서 이항계수 전반부 합이 전체 부분집합 개수의 절반임을 이용하는 기본 문항이다.",
    "level": "중하",
    "primaryMethod": "원소 11개 집합의 부분집합 중 크기 0~5의 합이 이항계수 대칭성으로 전체 2^11의 절반임을 이용한다.",
    "decisiveStep": "2^11 / 2 = 2^10 = 1024를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수의 대칭성을 이용한 절반 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "대칭성",
      "concept": "부분집합",
      "primaryMethod": "이항계수 대칭성으로 2^11의 절반 계산"
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_GRID_SHORTEST_PATH_DIAGONAL_SHORTCUT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_SHORTEST_PATH_DIAGONAL_SHORTCUT"
    ],
    "content": "가로 $4$칸, 세로 $3$칸인 단위 격자 도로망에서 $\\mathrm{A}=(0,0)$, $\\mathrm{B}=(4,3)$이다. 가로·세로로 이웃한 모든 격자점을 도로로 잇고 이 도로에서는 오른쪽이나 위쪽으로만 간다. $(1,1)$에서 $(2,2)$로 가는 한 방향의 대각선 도로도 하나 있다. $\\mathrm{A}$에서 $\\mathrm{B}$까지 최단거리로 가는 경우의 수와 풀이를 쓰시오.",
    "choices": [],
    "answer": "6",
    "solution": "$\\mathrm{A}(0,0)$에서 $\\mathrm{B}(4,3)$까지 가로·세로로만 갈 때 거리는 $7$이고 대각선을 거치면 $5+\\sqrt2<7$이다. 따라서 대각선 구간 $(1,1) \\to (2,2)$를 반드시 통과해야 한다.\n\n\n* $\\mathrm{A}(0,0)$에서 $(1,1)$까지 최단 경로의 수: $\\frac{2!}{1!\\cdot1!} = 2$\n* $(1,1)$에서 $(2,2)$까지 대각선 화살표로 이동하는 경우의 수: $1$\n* $(2,2)$에서 $\\mathrm{B}(4,3)$까지 최단 경로의 수: $\\frac{3!}{2!\\cdot1!} = 3$ 따라서 구하는 최단 경로의 수는 $2 \\times 1 \\times 3 = 6$이다. 정답은 $6$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_제일고_1학기_중간_고2_확률과통계_유사/q21-problem.plan.json",
      "reason": "왼쪽 아래 A에서 오른쪽 위 B까지의 격자 도로망이다. 가로는 오른쪽, 세로는 위쪽으로 가며 대각선 화살표는 (1,1)에서 (2,2)로 간다."
    },
    "image": "assets/images/22_제일고_1학기_중간_고2_확률과통계_유사/q21-problem.svg",
    "imageAlt": "왼쪽 아래 A에서 오른쪽 위 B까지의 격자 도로망이다. 가로는 오른쪽, 세로는 위쪽으로 가며 대각선 화살표는 (1,1)에서 (2,2)로 간다.",
    "imageCaption": "가로 4칸, 세로 3칸 격자 도로망",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각선 이동 횟수에 따른 경우를 나누어 경로 수를 합산하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 구간이 최단 거리를 주므로 경유점을 고정해 같은 것이 있는 순열을 곱하는 중급 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "최단 거리를 위해 대각선 화살표 구간을 반드시 경유하도록 경로를 세 구간으로 분할해 곱한다.",
    "decisiveStep": "(2!/(1!1!)) × 1 × (3!/(2!1!)) = 2 × 1 × 3 = 6을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
      "why": "대각선 지름길이 있는 격자 도로망의 최단 경로 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "거리",
      "primaryMethod": "대각선 지름길 경유 분할 후 순열 곱셈"
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_FLAG_SIGNAL_ALL_COLORS_MIN_N",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FLAG_SIGNAL_ALL_COLORS_MIN_N"
    ],
    "content": "흰색, 노란색, 분홍색, 하늘색의 $4$가지 색 깃발이 각각 한 개씩 있다. 이 깃발들을 합해서 $n$번 이하로 들어 올려서 $200$개 이상의 서로 다른 신호를 만들려고 할 때, $n$의 최솟값을 구하는 풀이과정과 답을 쓰시오. (단, 각 색의 깃발은 적어도 $1$번 이상 들어 올려야 하고, 두 개 이상의 깃발을 동시에 들어 올리지 않는다.)",
    "choices": [],
    "answer": "5",
    "solution": "각 색의 깃발을 적어도 $1$번 이상 들어 올려야 하므로 신호의 길이 $k$는 $4$ 이상이다.\n\n\n* $k=4$일 때: $4$개의 깃발을 모두 $1$번씩 들어 올리는 경우의 수는 $4! = 24$이다.\n* $k=5$일 때: $5$번 들어 올려 $4$가지 색이 모두 포함되는 경우의 수는 포함배제의 원리에 의해 $$4^5 - {}_{4}\\mathrm{C}_{1}\\cdot 3^5 + {}_{4}\\mathrm{C}_{2}\\cdot 2^5 - {}_{4}\\mathrm{C}_{3}\\cdot 1^5 = 1024 - 972 + 192 - 4 = 240$$ 이다. 따라서 $n=4$일 때 신호는 $24 < 200$개이고, $n=5$일 때 신호는 $24 + 240 = 264 \\ge 200$개이므로 구하는 최솟값은 $n=5$이다. 정답은 $5$이다.",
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
    "difficultyReason": "길이 4와 5에서 전사 조건을 만족하는 신호 개수를 포함배제로 세어 누적 비교하는 중상 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "길이 k=4부터 k=5까지 4가지 색을 모두 사용하는 신호 수를 포함배제로 누적 합산해 200 이상이 되는 최소 n을 찾는다.",
    "decisiveStep": "k=4에서 24개, k=5에서 240개로 누적 264>=200이 됨을 확인해 n=5를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "모든 원소를 최소 1회 사용하는 길이별 신호 개수 누적 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "여사건",
      "concept": "중복순열",
      "primaryMethod": "길이별 전사 중복순열 포함배제 누적"
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_TWO_TERMS_RATIO_A",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_TWO_TERMS_RATIO_A"
    ],
    "content": "$(x+a)^9$의 전개식에서 $x^7$의 계수가 $x^8$의 계수의 $12$배일 때, 양수 $a$의 값을 구하는 풀이과정과 답을 쓰시오.",
    "choices": [],
    "answer": "3",
    "solution": "$(x+a)^9$의 전개식에서\n\n\n* $x^7$의 계수는 ${}_{9}\\mathrm{C}_{7}a^2 = 36a^2$\n* $x^8$의 계수는 ${}_{9}\\mathrm{C}_{8}a = 9a$ 이다. 문제의 조건에서 $36a^2 = 12 \\cdot 9a = 108a$이고 $a>0$이므로 양변을 $36a$로 나누면 $a=3$이다. 정답은 $3$이다.",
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
    "difficultyReason": "이항정리로 두 항의 계수를 구해 일차방정식으로 양수 a를 구하는 기본 서술형 문항이다.",
    "level": "중하",
    "primaryMethod": "x^7과 x^8의 계수를 각각 이항정리로 구해 비례 방정식 36a^2=108a를 푼다.",
    "decisiveStep": "9C7 a^2 = 12 × 9C8 a에서 a=3을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식 두 항의 계수 비율로부터 상수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수",
      "primaryMethod": "두 항 계수 비교 방정식으로 상수 계산"
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_MOD_900_REMAINDER",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_MOD_900_REMAINDER"
    ],
    "content": "$31^{40}$을 $900$으로 나누었을 때의 나머지를 구하는 풀이과정과 답을 쓰시오.",
    "choices": [],
    "answer": "301",
    "solution": "$31^{40} = (1+30)^{40}$이므로 이항정리에 의하여 $$31^{40} = \\sum_{k=0}^{40} {}_{40}\\mathrm{C}_{k} \\cdot 30^k = 1 + {}_{40}\\mathrm{C}_{1}\\cdot 30 + \\sum_{k=2}^{40} {}_{40}\\mathrm{C}_{k}\\cdot 30^k$$ 이다. $k \\ge 2$인 모든 항은 $30^2 = 900$을 인수로 가지므로 $900$으로 나누어떨어진다. 따라서 $31^{40}$을 $900$으로 나눈 나머지는 $$1 + 40 \\times 30 = 1201 = 900 \\times 1 + 301$$ 을 $900$으로 나눈 나머지인 $301$이다. 정답은 $301$이다.",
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
    "difficultyReason": "밑을 1+30으로 분해해 900의 배수 항을 소거한 뒤 나머지 항을 900으로 다시 나누는 중급 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "31^40=(1+30)^40을 이항전개해 30^2=900의 배수인 k>=2 항을 소거하고 k=0,1 항만 계산한다.",
    "decisiveStep": "1 + 40×30 = 1201 ≡ 301 (mod 900)을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식의 항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리를 이용한 거듭제곱의 나머지 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "나머지",
      "primaryMethod": "(1+30)^40 이항전개로 900 나머지 계산"
    },
    "hold": ""
  }
];
