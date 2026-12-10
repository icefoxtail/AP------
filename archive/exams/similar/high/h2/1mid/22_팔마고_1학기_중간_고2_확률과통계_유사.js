/* 22_팔마고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "22_팔마고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "22_팔마고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_팔마고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/22_팔마고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-21",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT",
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_REPEATED_PERM_FOUR_DIGIT_NAT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_FOUR_DIGIT_NAT"
    ],
    "content": "중복을 허용하여 $4$개의 숫자 $0, 1, 2, 3$으로 만들 수 있는 네 자리의 자연수의 개수는?",
    "choices": [
      "$144$",
      "$192$",
      "$216$",
      "$243$",
      "$256$"
    ],
    "answer": "②",
    "solution": "천의 자리에는 $0$이 올 수 없으므로 $1, 2, 3$ 중 $3$가지이고, 백·십·일의 자리에는 각각 $0, 1, 2, 3$ 중 $4$가지가 올 수 있다. 따라서 구하는 자연수의 개수는 $$3 \\times 4^3 = 3 \\times 64 = 192$$ 이다. 정답은 ②이다.",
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
    "difficultyReason": "천의 자리 0 제한만 반영하여 중복순열 곱셈을 수행하는 기초 문항이다.",
    "primaryMethod": "천의 자리 0 제외(3가지)와 나머지 3자리 중복순열 4^3을 곱한다.",
    "decisiveStep": "3 × 4^3 = 192를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "0 포함 숫자의 중복 허용 자연수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "자연수",
      "primaryMethod": "천의 자리 제한 후 중복순열 계산"
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "CC_BINOMIAL_A3B2_COEFF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_A3B2_COEFF"
    ],
    "content": "$(a+3b)^5$의 전개식에서 $a^3b^2$의 계수는?",
    "choices": [
      "$10$",
      "$30$",
      "$45$",
      "$90$",
      "$270$"
    ],
    "answer": "④",
    "solution": "$(a+3b)^5$의 전개식에서 $a^3b^2$의 항은 $a$를 $3$번, $3b$를 $2$번 택한 항이므로 계수는 $${}_{5}\\mathrm{C}_{2} \\cdot 3^2 = 10 \\times 9 = 90$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "이항정리 일반항에 지수를 바로 대입해 계수를 구하는 기초 문항이다.",
    "primaryMethod": "이항정리 일반항 5C2 a^3 (3b)^2에서 계수 10×9를 계산한다.",
    "decisiveStep": "5C2 × 3^2 = 90을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식 특정 항의 계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수",
      "primaryMethod": "이항정리 일반항으로 계수 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-008"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_IDENTICAL_PERM_BOTH_ENDS_A",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_IDENTICAL_PERM_BOTH_ENDS_A"
    ],
    "content": "$8$개의 문자 $a, a, a, b, b, b, c, c$를 일렬로 배열할 때, 양 끝에 $a$가 오는 모든 경우의 수는?",
    "choices": [
      "$30$",
      "$45$",
      "$60$",
      "$90$",
      "$120$"
    ],
    "answer": "③",
    "solution": "양 끝에 $a$를 $1$개씩 고정하면 가운데 $6$개의 자리에 남은 $a, b, b, b, c, c$를 일렬로 배열하면 된다. 따라서 구하는 경우의 수는 $$\\frac{6!}{3!\\cdot2!} = \\frac{720}{6 \\times 2} = 60$$ 이다. 정답은 ③이다.",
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
    "difficultyReason": "양 끝에 a 두 개를 고정한 뒤 남은 문자에 같은 것이 있는 순열 공식을 적용하는 기초 문항이다.",
    "primaryMethod": "양 끝에 a를 고정하고 남은 6개 문자(a,b,b,b,c,c)를 같은 것이 있는 순열로 배열한다.",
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
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002"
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_SUM_2_POW_7",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_SUM_2_POW_7"
    ],
    "content": "${}{7}\\mathrm{C}{0} + {}{7}\\mathrm{C}{1} + {}{7}\\mathrm{C}{2} + {}{7}\\mathrm{C}{3} + {}{7}\\mathrm{C}{4} + {}{7}\\mathrm{C}{5} + {}{7}\\mathrm{C}{6} + {}{7}\\mathrm{C}{7}$의 값은?",
    "choices": [
      "$64$",
      "$84$",
      "$96$",
      "$112$",
      "$128$"
    ],
    "answer": "⑤",
    "solution": "이항계수의 성질에 의하여 $$\\sum_{k=0}^{7} {}{7}\\mathrm{C}{k} = (1+1)^7 = 2^7 = 128$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "이항계수 전체 합이 2^7임을 바로 적용하는 기초 문항이다.",
    "primaryMethod": "이항계수의 전체 합 공식 2^n에 n=7을 대입한다.",
    "decisiveStep": "(1+1)^7 = 2^7 = 128을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수의 총합 공식 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "항등식",
      "concept": "계수",
      "primaryMethod": "이항계수 총합 2^7 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-009"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_PARTITION_PROB_B_SUM",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_PARTITION_PROB_B_SUM"
    ],
    "content": "두 사건 $A, B$에 대하여 $$P(A \\cap B) = \\frac{1}{6}, \\quad P(A^C \\cap B) = \\frac{1}{4}$$ 일 때, $P(B)$의 값은? (단, $A^C$은 $A$의 여사건이다.)",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{3}$",
      "$\\frac{5}{12}$",
      "$\\frac{7}{12}$",
      "$\\frac{2}{3}$"
    ],
    "answer": "③",
    "solution": "$B = (A \\cap B) \\cup (A^C \\cap B)$이고 두 사건 $A \\cap B$와 $A^C \\cap B$는 서로 배반사건이므로 $$P(B) = P(A \\cap B) + P(A^C \\cap B) = \\frac{1}{6} + \\frac{1}{4} = \\frac{5}{12}$$ 이다. 정답은 ③이다.",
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
    "difficultyReason": "사건 B가 A와 A^C에 의해 두 배반사건으로 나뉨을 이용해 바로 더하는 기초 문항이다.",
    "primaryMethod": "사건 B를 서로 배반인 A∩B와 A^C∩B로 분할해 확률을 더한다.",
    "decisiveStep": "1/6 + 1/4 = 5/12를 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "사건의 배반 분할을 이용한 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "확률의덧셈정리",
      "concept": "배반사건",
      "primaryMethod": "배반사건 분할 덧셈으로 P(B) 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-013"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_DISJOINT_CONDITIONAL_PROB",
    "category": "조건부확률",
    "tags": [
      "H15-PS-04",
      "H15-PS-04-CONDITIONAL_PROBABILITY",
      "CC_DISJOINT_CONDITIONAL_PROB"
    ],
    "content": "두 사건 $A, B$가 서로 배반사건이고 $$3P(A) = 2P(A^C), \\quad P(B) = \\frac{1}{4}$$ 일 때, $P(B|A^C)$의 값은? (단, $A^C$은 $A$의 여사건이다.)",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{5}{12}$",
      "$\\frac{1}{2}$",
      "$\\frac{7}{12}$",
      "$\\frac{3}{4}$"
    ],
    "answer": "②",
    "solution": "$3P(A) = 2P(A^C)$와 $P(A)+P(A^C)=1$을 연립하면 $\\frac{2}{3}P(A^C)+P(A^C)=1$이므로 $P(A^C)=\\frac{3}{5}$이다. 두 사건 $A, B$가 서로 배반사건이므로 $B \\subset A^C$, 즉 $B \\cap A^C = B$이다. 따라서 $$P(B|A^C) = \\frac{P(B \\cap A^C)}{P(A^C)} = \\frac{P(B)}{P(A^C)} = \\frac{\\frac{1}{4}}{\\frac{3}{5}} = \\frac{5}{12}$$ 이다. 정답은 ②이다.",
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
    "difficultyReason": "배반사건이면 B가 A^C의 부분사건임을 파악해 조건부확률을 구하는 기본 문항이다.",
    "primaryMethod": "여사건 관계로 P(A^C)를 구하고 배반사건 조건 B⊂A^C를 이용해 P(B|A^C)를 계산한다.",
    "decisiveStep": "P(A^C)=3/5와 P(B∩A^C)=P(B)=1/4로 (1/4)/(3/5)=5/12를 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "배반사건 관계가 포함된 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "여사건",
      "concept": "배반사건",
      "primaryMethod": "배반사건 포함 관계로 조건부확률 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_PROB_ONE_PERSON_BETWEEN_TWO",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_PROB_ONE_PERSON_BETWEEN_TWO"
    ],
    "content": "반장과 부반장을 포함한 $8$명의 학생을 임의로 일렬로 세울 때, 반장과 부반장 사이에 한 사람이 있을 확률은?",
    "choices": [
      "$\\frac{1}{14}$",
      "$\\frac{1}{7}$",
      "$\\frac{5}{28}$",
      "$\\frac{3}{14}$",
      "$\\frac{2}{7}$"
    ],
    "answer": "④",
    "solution": "전체 경우의 수는 $8!$이다. 반장과 부반장 사이에 들어갈 $1$명을 고르는 방법은 $6$가지, 반장과 부반장이 양 끝에 서는 방법은 $2!$가지이며, 이 $3$명을 한 묶음으로 보고 나머지 $5$명과 함께 일렬로 세우는 방법은 $6!$가지이다. 따라서 구하는 확률은 $$\\frac{6 \\times 2 \\times 6!}{8!} = \\frac{12}{8 \\times 7} = \\frac{3}{14}$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "사이에 들어갈 학생 선택과 묶음 배열을 조합해 순열 확률을 구하는 기본 문항이다.",
    "primaryMethod": "반장·부반장 사이 1명을 고른 뒤 3인 묶음과 나머지 5명을 일렬 배열해 8!로 나눈다.",
    "decisiveStep": "(6 × 2 × 6!) / 8! = 3/14를 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "특정 두 사람 사이에 1명이 배치될 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "순열",
      "concept": "이웃",
      "primaryMethod": "3인 묶음 순열 경우의 수를 전체 8!로 나눗셈"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_AT_LEAST_ONE_KENYA_COMPLEMENT",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_AT_LEAST_ONE_KENYA_COMPLEMENT"
    ],
    "content": "$9$가지의 원두 중에서 $4$가지는 에티오피아산이고, $5$가지는 케냐산이다. 이 중에서 임의로 $2$가지를 동시에 택할 때, 적어도 $1$가지는 케냐산일 확률은?",
    "choices": [
      "$\\frac{1}{6}$",
      "$\\frac{2}{3}$",
      "$\\frac{7}{9}$",
      "$\\frac{5}{6}$",
      "$\\frac{8}{9}$"
    ],
    "answer": "④",
    "solution": "적어도 $1$가지가 케냐산인 사건의 여사건은 $2$가지 모두 에티오피아산인 경우이다. 따라서 구하는 확률은 $$1 - \\frac{{}_{4}\\mathrm{C}_{2}}{{}_{9}\\mathrm{C}_{2}} = 1 - \\frac{6}{36} = 1 - \\frac{1}{6} = \\frac{5}{6}$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "적어도 1가지 조건을 여사건 조합 확률로 바로 계산하는 기초 문항이다.",
    "primaryMethod": "여사건(모두 에티오피아산)의 확률 4C2/9C2를 1에서 뺀다.",
    "decisiveStep": "1 - 6/36 = 5/6을 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "여사건을 이용한 적어도 한 개 포함 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "여사건",
      "concept": "조합",
      "primaryMethod": "1에서 모두 에티오피아산일 확률 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-014"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_HOCKEY_STICK_X4_TO_9",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_HOCKEY_STICK_X4_TO_9"
    ],
    "content": "$(x+1) + (x+1)^2 + (x+1)^3 + \\cdots + (x+1)^9$의 전개식에서 $x^4$의 계수는?",
    "choices": [
      "$210$",
      "$220$",
      "$232$",
      "$242$",
      "$252$"
    ],
    "answer": "⑤",
    "solution": "$k \\ge 4$일 때 $(x+1)^k$의 전개식에서 $x^4$의 계수는 ${}_{k}\\mathrm{C}_{4}$이다. 따라서 구하는 $x^4$의 계수는 하키스틱 항등식에 의하여 $${}_{4}\\mathrm{C}_{4} + {}_{5}\\mathrm{C}_{4} + {}_{6}\\mathrm{C}_{4} + {}_{7}\\mathrm{C}_{4} + {}_{8}\\mathrm{C}_{4} + {}_{9}\\mathrm{C}_{4} = {}_{10}\\mathrm{C}_{5} = 252$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "각 항의 x^4 계수를 조합으로 표현한 뒤 하키스틱 항등식으로 일괄 합산하는 기본 문항이다.",
    "primaryMethod": "각 항의 x^4 계수 kC4를 모아 하키스틱 항등식으로 10C5=252를 계산한다.",
    "decisiveStep": "sum_{k=4}^9 kC4 = 10C5 = 252를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "거듭제곱 합 전개식 계수에 하키스틱 항등식 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "하키스틱항등식",
      "concept": "계수",
      "primaryMethod": "x^4 계수 합에 하키스틱 항등식 적용"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-010"
  },
  {
    "id": 10,
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT",
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_NONEMPTY_SUBSET_INCLUSION_6",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_NONEMPTY_SUBSET_INCLUSION_6"
    ],
    "content": "전체집합 $U=\\{1,2,3,4,5,6\\}$의 공집합이 아닌 두 부분집합 $A, B$가 $A \\subseteq B$를 만족시키도록 두 집합 $A, B$를 정하는 모든 경우의 수를 구하면?",
    "choices": [
      "$663$",
      "$664$",
      "$665$",
      "$666$",
      "$667$"
    ],
    "answer": "③",
    "solution": "전체집합 $U$의 각 원소가 $A$, $B \\setminus A$, $U \\setminus B$의 $3$개 영역 중 한 곳에 속하도록 정하면 $A \\subseteq B$를 만족하므로 전체 경우의 수는 $3^6 = 729$이다. 이 중 $A = \\varnothing$인 경우는 모든 원소가 $B \\setminus A$ 또는 $U \\setminus B$에 속하는 경우이므로 $2^6 = 64$가지이다. ($A \\ne \\varnothing$이면 $A \\subseteq B$이므로 $B \\ne \\varnothing$도 자동 성립한다.) 따라서 구하는 경우의 수는 $729 - 64 = 665$이다. 정답은 ③이다.",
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
    "difficultyReason": "A⊂B 조건에서 A≠∅이면 B≠∅이 자동 만족됨을 파악해 3^6-2^6을 계산하는 기본 문항이다.",
    "primaryMethod": "전체 포함 쌍 3^6에서 A가 공집합인 경우 2^6을 뺀다.",
    "decisiveStep": "3^6 - 2^6 = 729 - 64 = 665를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "공집합 제외 조건이 있는 부분집합 포함 순서쌍 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "부분집합",
      "primaryMethod": "전체 포함 쌍에서 A 공집합 경우 차감"
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "CC_CIRCULAR_AB_ADJ_CD_NOT_ADJ",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_AB_ADJ_CD_NOT_ADJ"
    ],
    "content": "네 학생 $\\mathrm{A, B, C, D}$를 포함한 $7$명의 학생이 일정한 간격을 두고 원 모양의 탁자에 둘러앉을 때, $\\mathrm{A}$와 $\\mathrm{B}$는 이웃하고 $\\mathrm{C}$와 $\\mathrm{D}$는 이웃하지 않도록 앉는 경우의 수는?",
    "choices": [
      "$120$",
      "$144$",
      "$168$",
      "$192$",
      "$216$"
    ],
    "answer": "②",
    "solution": "$\\mathrm{A, B}$를 한 묶음으로 보면 $6$개의 대상을 원형으로 배열하고 $\\mathrm{A, B}$가 자리를 바꾸는 경우의 수는 $$(6-1)! \\times 2! = 120 \\times 2 = 240$$ 이다. 이 중에서 $\\mathrm{C, D}$까지 이웃하는 경우는 $(\\mathrm{AB})$ 묶음과 $(\\mathrm{CD})$ 묶음 및 나머지 $3$명, 총 $5$개를 원형으로 배열하고 각 묶음 내부 순서를 정하는 경우이므로 $$(5-1)! \\times 2! \\times 2! = 24 \\times 4 = 96$$ 가지이다. 따라서 구하는 경우의 수는 $240 - 96 = 144$이다. 정답은 ②이다.",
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
    "difficultyReason": "이웃 조건을 먼저 묶어 원순열로 구한 뒤 여사건으로 비이웃 조건을 처리하는 중급 문항이다.",
    "primaryMethod": "AB 이웃 원순열 5!×2!에서 AB, CD 모두 이웃하는 원순열 4!×2!×2!을 뺀다.",
    "decisiveStep": "240 - 96 = 144를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_CIRCULAR_PERMUTATION",
      "why": "이웃 조건과 비이웃 조건이 결합된 원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "이웃하지않음",
      "primaryMethod": "AB 이웃 원순열에서 CD 이웃 경우 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_CIRCULAR_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_INT_SOL_PROB_DEMORGAN_COMP",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_INT_SOL_PROB_DEMORGAN_COMP"
    ],
    "content": "방정식 $a+b+c+d=9$를 만족시키는 음이 아닌 정수 $a, b, c, d$의 모든 순서쌍 $(a, b, c, d)$ 중에서 임의로 한 개를 선택할 때, 선택한 순서쌍 $(a, b, c, d)$가 $$a < 2 \\text{ 또는 } c < 3$$ 를 만족시킬 확률은?",
    "choices": [
      "$\\frac{7}{44}$",
      "$\\frac{29}{44}$",
      "$\\frac{33}{44}$",
      "$\\frac{37}{44}$",
      "$\\frac{39}{44}$"
    ],
    "answer": "④",
    "solution": "전체 음이 아닌 정수해의 개수는 ${}_{4}\\mathrm{H}_{9} = {}_{12}\\mathrm{C}_{3} = 220$이다. 사건 '$a<2$ 또는 $c<3$'의 여사건은 '$a \\ge 2$이고 $c \\ge 3$'이다. $a'=a-2$, $c'=c-3$이라 두면 $a'+b+c'+d=4$($a',b,c',d \\ge 0$)이므로 여사건의 경우의 수는 ${}_{4}\\mathrm{H}_{4} = {}_{7}\\mathrm{C}_{3} = 35$이다. 따라서 구하는 확률은 $1 - \\frac{35}{220} = 1 - \\frac{7}{44} = \\frac{37}{44}$이다. 정답은 ④이다.",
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
    "difficultyReason": "'또는' 조건을 드모르간 법칙으로 뒤집어 중복조합 확률을 구하는 중급 문항이다.",
    "primaryMethod": "드모르간 법칙으로 여사건(a>=2, c>=3)의 중복조합 4H4를 구해 전체 4H9에 대한 확률을 1에서 뺀다.",
    "decisiveStep": "1 - 7C3 / 12C3 = 1 - 35/220 = 37/44를 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "부등식 부정 여사건과 중복조합을 결합한 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "중복조합",
      "concept": "드모르간법칙",
      "primaryMethod": "여사건 치환 중복조합으로 확률 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-014"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "CC_MONOTONE_RANGE5_GAP2_FUNC",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MONOTONE_RANGE5_GAP2_FUNC"
    ],
    "content": "집합 $X=\\{1,2,3,4,5,6\\}$에 대하여 다음 조건을 만족시키는 $X$에서 $X$로의 함수 $f$의 개수는?\n\n\n(가) 함수 $f$의 치역의 원소의 개수는 $5$이다. (나) 집합 $X$의 임의의 두 원소 $a, b$에 대하여 $a < b$이면 $f(a) \\le f(b)$이다. (다) 어떤 $x\\in\\{1,2,3,4,5\\}$에 대하여 $f(x+1) = f(x)+2$이다.",
    "choices": [
      "$20$",
      "$24$",
      "$30$",
      "$36$",
      "$40$"
    ],
    "answer": "①",
    "solution": "조건 (가), (나)에 의해 치역은 $X$에서 원소 $1$개를 제외한 $5$개의 원소로 이루어지며, $f$는 비감소 함수이므로 $5$개의 치역 원소 중 정확히 $1$개만 $2$번 선택된다. 조건 (다)에서 연속한 함숫값의 차가 $2$가 되는 구간이 존재해야 하므로 제외되는 원소는 양 끝값 $1, 6$이 아닌 내부 원소 $2, 3, 4, 5$ 중 하나여야 한다($4$가지). 각 경우마다 $2$번 선택할 치역의 원소를 정하는 방법이 $5$가지이므로 구하는 함수의 개수는 $4 \\times 5 = 20$이다. 정답은 ①이다.",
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
    "difficultyReason": "비감소 함수에서 치역 5개와 인접 함숫값 차 2 조건을 동시에 만족하는 구조를 파악해야 하는 중상 문항이다.",
    "primaryMethod": "치역 크기 5와 간격 2 조건으로 제외할 내부 원소 4가지를 고르고 중복 선택될 값 5가지를 곱한다.",
    "decisiveStep": "제외 원소 {2,3,4,5} 4가지 × 반복 치역 원소 5가지 = 20을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "치역 크기와 계단 차 조건이 있는 비감소 함수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "경우분류",
      "concept": "부등식",
      "primaryMethod": "간격 2 조건 치역 선택 후 중복값 결정"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-003"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_BAYES_REVERSE_RATE_SHOPPING_MALL",
    "category": "조건부확률",
    "tags": [
      "H15-PS-04",
      "H15-PS-04-CONDITIONAL_PROBABILITY",
      "CC_BAYES_REVERSE_RATE_SHOPPING_MALL"
    ],
    "content": "세 쇼핑몰 $A, B, C$에서만 판매되는 어떤 화장품은 각 쇼핑몰에서 판매되는 양의 순서대로 $2\\%, 1\\%, 3\\%$가 반품된다고 한다. 반품된 화장품 중 하나를 선택했을 때, 이것이 쇼핑몰 $A$ 또는 $B$에서 판매되었을 확률은 $\\frac{1}{2}$이라고 한다. 이 화장품 총 판매량의 $40\\%$가 쇼핑몰 $A$에서 판매되었을 때, 총 판매량의 몇 $\\%$가 쇼핑몰 $C$에서 판매되었는가?",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$35$"
    ],
    "answer": "⑤",
    "solution": "쇼핑몰 $A, B, C$의 판매량 비율을 각각 $0.4, x, 0.6-x$라 하자. 반품된 화장품 중 $A$ 또는 $B$에서 판매되었을 조건부확률이 $\\frac{1}{2}$이므로 $A, B$의 반품량 합과 $C$의 반품량이 같다. 즉 $$0.02(0.4) + 0.01x = 0.03(0.6-x)$$ 이다. 정리하면 $0.008 + 0.01x = 0.018 - 0.03x$, 즉 $0.04x = 0.010$이므로 $x = 0.25$이다. 따라서 쇼핑몰 $C$의 판매 비율은 $0.6 - 0.25 = 0.35$, 즉 $35\\%$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "사후 조건부확률 1/2를 이용해 미지수인 사전 판매 비율 x를 역산하는 중급 문항이다.",
    "primaryMethod": "반품된 상품 중 A 또는 B일 조건부확률 1/2로부터 A,B 반품량 합=C 반품량 방정식을 세운다.",
    "decisiveStep": "0.02(0.4)+0.01x = 0.03(0.6-x)를 풀어 x=0.25, C=0.35를 구한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "조건부확률 값으로부터 사전 판매 비율 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "방정식",
      "concept": "일차방정식",
      "primaryMethod": "조건부확률 1/2 등식으로 판매 비율 역산"
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "rpmPrimaryRecordId": "H2-PS-RPM-066"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "CC_INT_SOL_NON_COLLINEAR_POINTS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_INT_SOL_NON_COLLINEAR_POINTS"
    ],
    "content": "다음 조건을 모두 만족시키는 자연수 $a, b, c$의 모든 순서쌍 $(a, b, c)$의 개수는?\n\n\n(가) $a+b+c=12$ (나) 좌표평면에서 세 점 $(1, a), (2, b), (3, c)$는 한 직선 위에 있지 않다.",
    "choices": [
      "$44$",
      "$46$",
      "$48$",
      "$50$",
      "$52$"
    ],
    "answer": "③",
    "solution": "조건 (가)를 만족하는 자연수 순서쌍 $(a, b, c)$의 개수는 ${}_{3}\\mathrm{H}_{9} = {}_{11}\\mathrm{C}_{2} = 55$이다. 세 점 $(1, a), (2, b), (3, c)$가 한 직선 위에 있으려면 두 점 $(1, a), (2, b)$의 기울기와 $(2, b), (3, c)$의 기울기가 같아야 하므로 $b-a = c-b$, 즉 $a+c = 2b$이다. 이를 $a+b+c=12$에 대입하면 $3b=12$에서 $b=4$이고 $a+c=8$이다. 이를 만족하는 자연수 쌍 $(a, c)$는 $(1,7), (2,6), \\dots, (7,1)$의 $7$가지이다. 따라서 세 점이 한 직선 위에 있지 않은 순서쌍의 개수는 $55 - 7 = 48$이다. 정답은 ③이다.",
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
    "difficultyReason": "세 점의 일직선 조건을 등차중항 2b=a+c로 해석해 여사건으로 빼는 중급 문항이다.",
    "primaryMethod": "전체 양의 정수해 3H9=55에서 세 점이 한 직선 위(a+c=2b)에 있는 경우 7가지를 여사건으로 뺀다.",
    "decisiveStep": "3b=12에서 b=4, a+c=8(7가지)을 찾아 55-7=48을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "기하적 공선 조건을 여사건으로 제외한 정수해 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "여사건",
      "primaryMethod": "기울기 일치 공선 조건 여사건 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_EVEN_SUM_MULT_OF_3_PROB",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_EVEN_SUM_MULT_OF_3_PROB"
    ],
    "content": "숫자 $1, 2, 3, 4, 5, 6, 8, 9, 10$이 하나씩 적혀 있는 $9$개의 공이 들어 있는 상자에서 임의로 $3$개의 공을 동시에 꺼낼 때, 공에 적힌 수를 작은 것부터 차례로 $a, b, c$라고 하자. 다음 조건을 만족시킬 확률은?\n\n\n(가) $a+b+c$는 짝수이다. (나) $a \\times b \\times c$는 $3$의 배수이다.",
    "choices": [
      "$\\frac{1}{3}$",
      "$\\frac{8}{21}$",
      "$\\frac{3}{7}$",
      "$\\frac{10}{21}$",
      "$\\frac{11}{21}$"
    ],
    "answer": "②",
    "solution": "전체 경우의 수는 ${}_{9}\\mathrm{C}_{3} = 84$이다. $9$개의 수 중 홀수는 $\\{1, 3, 5, 9\\}$($4$개), 짝수는 $\\{2, 4, 6, 8, 10\\}$($5$개)이다. 합 $a+b+c$가 짝수가 되는 경우는 (짝, 짝, 짝) 또는 (홀, 홀, 짝)이므로 $${}_{5}\\mathrm{C}_{3} + {}_{4}\\mathrm{C}_{2}\\cdot {}_{5}\\mathrm{C}_{1} = 10 + 30 = 40$$ 가지이다. 이 중 곱 $abc$가 $3$의 배수가 아닌 경우는 $3$의 배수 $\\{3, 6, 9\\}$를 하나도 뽑지 않는 경우이다. 남은 홀수 $\\{1, 5\\}$($2$개)와 짝수 $\\{2, 4, 8, 10\\}$($4$개)에서 합이 짝수가 되도록 $3$개를 뽑는 경우의 수는 $${}_{4}\\mathrm{C}_{3} + {}_{2}\\mathrm{C}_{2}\\cdot {}_{4}\\mathrm{C}_{1} = 4 + 4 = 8$$ 가지이다. 따라서 구하는 확률은 $\\frac{40 - 8}{84} = \\frac{32}{84} = \\frac{8}{21}$이다. 정답은 ②이다.",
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
    "difficultyReason": "합이 짝수라는 사건 내부에서 3의 배수 미포함 여사건을 다시 세어 빼야 하는 중상 문항이다.",
    "primaryMethod": "합이 짝수인 경우 40가지에서 3의 배수 {3,6,9}를 제외한 채 합이 짝수인 8가지를 여사건으로 뺀다.",
    "decisiveStep": "(40 - 8) / 84 = 32/84 = 8/21을 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "합의 짝수 조건과 곱의 3의 배수 조건의 결합 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "경우분류",
      "concept": "여사건",
      "primaryMethod": "짝수 합 경우에서 3배수 미포함 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-014"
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_COMPLEX_BINOMIAL_REAL_PART_17",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_COMPLEX_BINOMIAL_REAL_PART_17"
    ],
    "content": "${}{17}\\mathrm{C}{0} - {}{17}\\mathrm{C}{2} + {}{17}\\mathrm{C}{4} - {}{17}\\mathrm{C}{6} + \\cdots + {}{17}\\mathrm{C}{16}$의 값을 $a$라 할 때, $\\frac{1}{2^5}a$의 값은?",
    "choices": [
      "$16$",
      "$8$",
      "$4$",
      "$2$",
      "$1$"
    ],
    "answer": "②",
    "solution": "이항정리에 의하여 $(1+i)^{17}$의 실수부는 $${}{17}\\mathrm{C}{0} - {}{17}\\mathrm{C}{2} + {}{17}\\mathrm{C}{4} - \\cdots + {}{17}\\mathrm{C}{16} = a$$ 이다. 한편 $(1+i)^2 = 2i$이므로 $$(1+i)^{17} = (2i)^8(1+i) = 2^8(1+i) = 2^8 + 2^8 i$$ 이다. 따라서 실수부 $a = 2^8$이고, $\\frac{1}{2^5}a = \\frac{2^8}{2^5} = 2^3 = 8$이다. 정답은 ②이다.",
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
    "difficultyReason": "복소수 (1+i)^17의 실수부와 짝수항 교대합을 연결해 (2i)^8로 간단히 계산하는 중급 문항이다.",
    "primaryMethod": "(1+i)^17의 이항전개식 실수부가 구하는 교대합임을 이용하고 (1+i)^2=2i로 거듭제곱을 계산한다.",
    "decisiveStep": "(1+i)^17 = (2i)^8(1+i) = 2^8(1+i)에서 실수부 a=2^8을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "허수단위 i를 대입한 이항계수 짝수항 교대합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "항등식",
      "concept": "계수",
      "primaryMethod": "(1+i)^17 전개식 실수부 비교"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-009"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_SURVEY_CONTINGENCY_COND_PROB",
    "category": "조건부확률",
    "tags": [
      "H15-PS-04",
      "H15-PS-04-CONDITIONAL_PROBABILITY",
      "CC_SURVEY_CONTINGENCY_COND_PROB"
    ],
    "content": "$100$명의 학생을 대상으로 조사해 본 결과, 수학에 관심이 있는 학생이 $50$명, 영어에 관심이 있는 학생이 $40$명, 수학과 영어 둘 다 관심이 없는 학생이 $30$명이었다. 이 조사에 참여한 학생 중 임의로 선택한 $1$명이 수학과 영어에 모두 관심이 있는 학생일 때, 이 학생이 여학생일 확률은 $\\frac{2}{5}$이고, 수학에 관심이 있는 남학생의 수와 여학생의 수는 같다. 이 조사에 참여한 학생 중에서 임의로 선택한 $1$명이 수학에는 관심이 있고, 영어에는 관심이 없는 학생일 때, 이 학생이 남학생일 확률은? (단, 조사에서 모든 학생은 수학이나 영어에 각각 관심이 있다, 없다 둘 중 하나로만 대답하였다.)",
    "choices": [
      "$\\frac{3}{5}$",
      "$\\frac{17}{30}$",
      "$\\frac{1}{2}$",
      "$\\frac{7}{15}$",
      "$\\frac{13}{30}$"
    ],
    "answer": "⑤",
    "solution": "전체 $100$명 중 수학 또는 영어에 관심이 있는 학생은 $100 - 30 = 70$명이므로, 수학과 영어에 모두 관심이 있는 학생은 $$50 + 40 - 70 = 20\\text{명}$$ 이다. 이 중 여학생은 $20 \\times \\frac{2}{5} = 8$명이다. 수학에 관심이 있는 학생 $50$명은 남녀 수가 같으므로 수학에 관심이 있는 여학생은 $25$명이다. 따라서 수학에만 관심이 있고 영어에는 관심이 없는 여학생은 $25 - 8 = 17$명이다. 수학에만 관심이 있는 전체 학생은 $50 - 20 = 30$명이므로 그중 남학생은 $30 - 17 = 13$명이다. 그러므로 구하는 조건부확률은 $\\frac{13}{30}$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "포함배제와 주어진 조건부확률로부터 교집합 및 차집합의 남녀 인원을 차례로 구하는 중급 문항이다.",
    "primaryMethod": "포함배제로 교집합 인원 20명을 구한 뒤 여학생·남학생 분할표 인원을 채워 조건부확률을 계산한다.",
    "decisiveStep": "수학만 관심 30명 중 여학생 25-8=17명을 빼서 남학생 13명을 구한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "집합 포함배제와 분할표 인원 추론을 통한 조건부확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "경우분류",
      "concept": "부분집합",
      "primaryMethod": "포함배제 후 남녀 분할표 인원 역산"
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_FOUR_DIGIT_MULT6_SUM21_COMP",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_FOUR_DIGIT_MULT6_SUM21_COMP"
    ],
    "content": "$7$개의 정수 $0, 1, 2, 3, 4, 5, 6$ 중에서 중복을 허락하여 택한 $4$개의 수를 일렬로 나열하여 네 자리의 자연수를 만들 때, 다음 조건을 만족시키는 모든 네 자리의 자연수의 개수는?\n\n\n(가) $6$의 배수이다. (나) 각 자리의 수의 합은 $18$보다 크고 $23$보다 작다.",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "③",
    "solution": "네 자리 자연수를 $\\overline{abcd}$($a \\in \\{1..6\\}$, $b,c,d \\in \\{0..6\\}$)라 하자. $6$의 배수이므로 각 자리 합 $a+b+c+d$는 $3$의 배수이고 $d \\in \\{0, 2, 4, 6\\}$이다. 조건 (나)에 의해 $18 < a+b+c+d < 23$인 $3$의 배수는 $21$뿐이다. $a'=6-a \\in \\{0..5\\}$, $b'=6-b \\in \\{0..6\\}$, $c'=6-c \\in \\{0..6\\}$으로 치환하면 $a'+b'+c' = 18 - (21-d) = d - 3$이다.\n\n\n* $d=0, 2$일 때: $d-3 < 0$이므로 해가 없다.\n* $d=4$일 때: $a'+b'+c'=1$이므로 ${}_{3}\\mathrm{H}_{1} = 3$개이다.\n* $d=6$일 때: $a'+b'+c'=3$이므로 ${}_{3}\\mathrm{H}_{3} = {}_{5}\\mathrm{C}_{3} = 10$개이다. 따라서 구하는 자연수의 개수는 $3 + 10 = 13$이다. 정답은 ③이다.",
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
    "difficultyReason": "6의 배수 조건과 자릿수 합 범위로 합을 21로 좁히고 상한 6에 대한 여변수 치환 중복조합을 쓰는 중상 문항이다.",
    "primaryMethod": "6의 배수 조건으로 합=21과 끝자리 짝수를 확정하고 6-x 치환 후 중복조합으로 센다.",
    "decisiveStep": "d=4일 때 3H1=3, d=6일 때 3H3=10을 구해 13을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "상한 제약이 있는 자릿수 합 조건의 여변수 치환 중복조합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부정방정식",
      "primaryMethod": "6의 배수 판별 후 여변수 치환 중복조합"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "conceptClusterKey": "CC_PRODUCT_BINOMIAL_X2_COEFF_N",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_PRODUCT_BINOMIAL_X2_COEFF_N"
    ],
    "content": "$(1+x)^7(1+x^2)^n$의 전개식에서 $x^2$의 계수가 $33$일 때, $n$을 구하는 풀이 과정을 채점 기준에 알맞게 서술하시오.",
    "choices": [],
    "answer": "12",
    "solution": "$(1+x)^7(1+x^2)^n$의 전개식에서 $x^2$ 항이 나오는 경우는 다음 두 가지이다.\n\n\n1. $(1+x)^7$에서 $x^2$ 항을, $(1+x^2)^n$에서 상수항을 택할 때: 계수는 ${}_{7}\\mathrm{C}_{2} \\cdot 1 = 21$\n2. $(1+x)^7$에서 상수항을, $(1+x^2)^n$에서 $x^2$ 항을 택할 때: 계수는 $1 \\cdot {}_{n}\\mathrm{C}_{1} = n$ 따라서 $x^2$의 계수는 $21+n$이고, $21+n=33$이므로 $n=12$이다. 정답은 $12$이다.",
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
    "difficultyReason": "x^2 항을 만드는 두 조합의 계수를 더해 일차방정식을 푸는 기본 서술형 문항이다.",
    "primaryMethod": "두 이항전개식에서 x^2을 만드는 (2,0)과 (0,2) 항의 계수 합 21+n=33을 푼다.",
    "decisiveStep": "7C2 + nC1 = 21 + n = 33에서 n=12를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "두 다항식 곱에서 이차항 계수 방정식으로 지수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수",
      "primaryMethod": "두 곱 항의 계수 합산 방정식 풀이"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-008"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_MAX8_OR_MIN4_CARD_PROB",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_MAX8_OR_MIN4_CARD_PROB"
    ],
    "content": "$1$부터 $10$까지의 자연수가 하나씩 적혀 있는 $10$장의 카드가 들어 있는 주머니에서 임의로 $3$장의 카드를 동시에 꺼낼 때, 꺼낸 카드에 적혀 있는 수의 최댓값이 $8$이거나 최솟값이 $4$일 확률이 $\\frac{q}{p}$이다. 이때 $p+q$의 값을 구하는 풀이 과정을 채점 기준에 알맞게 서술하시오. (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [],
    "answer": "51",
    "solution": "전체 경우의 수는 ${}_{10}\\mathrm{C}_{3} = 120$이다.\n\n\n* 최댓값이 $8$인 사건 $A$: $8$을 뽑고 $1\\sim 7$ 중 $2$장을 뽑으므로 $n(A) = {}_{7}\\mathrm{C}_{2} = 21$\n* 최솟값이 $4$인 사건 $B$: $4$를 뽑고 $5\\sim 10$ 중 $2$장을 뽑으므로 $n(B) = {}_{6}\\mathrm{C}_{2} = 15$\n* 최댓값이 $8$이고 최솟값이 $4$인 사건 $A \\cap B$: $4, 8$을 뽑고 $5, 6, 7$ 중 $1$장을 뽑으므로 $n(A \\cap B) = {}_{3}\\mathrm{C}_{1} = 3$ 확률의 덧셈정리에 의하여 $$P(A \\cup B) = \\frac{21 + 15 - 3}{120} = \\frac{33}{120} = \\frac{11}{40}$$ 이므로 $p=40, q=11$이고 $p+q = 40+11 = 51$이다. 정답은 $51$이다.",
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
    "difficultyReason": "두 사건의 경우의 수와 교집합을 정확히 세어 확률의 덧셈정리를 적용하는 중급 서술형 문항이다.",
    "primaryMethod": "최댓값 8 사건(7C2)과 최솟값 4 사건(6C2)에서 교집합(3C1)을 빼서 덧셈정리로 확률을 구한다.",
    "decisiveStep": "(21 + 15 - 3) / 120 = 11/40에서 p+q=51을 구한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "최댓값 또는 최솟값 사건의 확률 덧셈정리 서술"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "확률의덧셈정리",
      "concept": "조합",
      "primaryMethod": "합사건 덧셈정리와 교집합 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-013"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_GRID_STRAIGHT_SEGMENT_GE4_PATHS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_STRAIGHT_SEGMENT_GE4_PATHS"
    ],
    "content": "이웃한 두 교차로 사이의 거리가 모두 $1$인 가로 $5$칸, 세로 $4$칸의 바둑판 모양의 도로망이 있다. 왼쪽 위 꼭짓점은 $\\mathrm{A}$, 오른쪽 아래 꼭짓점은 $\\mathrm{B}$이다. $\\mathrm{A}$ 지점에서 $\\mathrm{B}$ 지점까지 최단 거리로 가는 경로 중에서 가로 또는 세로의 길이가 $4$ 이상인 직선 구간을 포함하는 경로의 수를 구하는 풀이 과정을 채점 기준에 알맞게 서술하시오.",
    "choices": [],
    "answer": "27",
    "solution": "$\\mathrm{A}$에서 $\\mathrm{B}$로 최단 거리로 이동하려면 오른쪽($R$) $5$번, 아래($D$) $4$번을 배열해야 한다.\n\n\n1. 가로 직선 구간의 길이가 $4$ 이상인 경우 ($R$이 $4$번 이상 연속):\n* $R$이 $5$번 모두 연속인 경우: $4$개의 $D$ 사이와 양 끝 $5$곳의 위치 중 한 곳에 $RRRRR$를 넣는 $5$가지\n* $R$이 정확히 $4$번만 연속인 경우: $5$곳 중 한 곳에 $RRRR$을 넣고 나머지 $4$곳 중 한 곳에 $R$을 넣는 $5 \\times 4 = 20$가지 따라서 가로 조건을 만족하는 경로는 $5 + 20 = 25$가지이다.\n2. 세로 직선 구간의 길이가 $4$ 이상인 경우 ($D$가 $4$번 모두 연속): $5$개의 $R$ 사이와 양 끝 $6$곳의 위치 중 한 곳에 $DDDD$를 넣는 $6$가지이다.\n3. 가로·세로 조건을 모두 만족하는 경우: $DDDD$의 앞과 뒤에 $5$개의 $R$을 나누어 배치할 때 한쪽에 $4$개 이상 몰려야 하므로 $(0, 5), (1, 4), (4, 1), (5, 0)$의 $4$가지이다. 따라서 포함배제의 원리에 의해 구하는 경로의 수는 $25 + 6 - 4 = 27$이다. 정답은 $27$이다.",
    "questionPlan": {
      "status": "ADD",
      "capability": "lattice-path-figure-v1",
      "lattice": {
        "grid": {
          "cols": 5,
          "rows": 4
        },
        "points": {
          "A": [
            0,
            0
          ],
          "B": [
            5,
            4
          ]
        },
        "from": "A",
        "to": "B",
        "counts": false
      },
      "caption": "가로 5칸, 세로 4칸의 바둑판 모양 도로망에서 A(0,0)와 B(5,4)의 위치"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "길이 4 이상 직선 구간을 포함하는 경우를 분류해 조합으로 계산하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로·세로 연속 길이 4 이상인 경로를 각각 경우 분류로 세고 교집합을 빼야 하는 중상 서술형 문항이다.",
    "primaryMethod": "가로 4이상 연속(25가지)과 세로 4이상 연속(6가지)을 각각 세고 동시 만족(4가지)을 포함배제로 뺀다.",
    "decisiveStep": "25 + 6 - 4 = 27을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
      "why": "격자 최단 경로에서 연속 직선 구간 길이 조건의 포함배제"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "경우분류",
      "concept": "같은것이있는순열",
      "primaryMethod": "연속 구간 길이 4 이상 포함배제 계수"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002"
  }
];
