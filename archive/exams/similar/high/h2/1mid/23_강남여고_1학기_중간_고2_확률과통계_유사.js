/* 23_강남여고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "23_강남여고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_강남여고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_강남여고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_강남여고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 25,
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
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_COMB_AND_REPEATED_PERM_PROD",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_COMB_AND_REPEATED_PERM_PROD"
    ],
    "content": "${}_6\\mathrm{C}_2 \\times {}_2\\Pi_4$의 값은?",
    "choices": [
      "$240$",
      "$180$",
      "$200$",
      "$220$",
      "$260$"
    ],
    "answer": "①",
    "solution": "${}_6\\mathrm{C}_2 = \\frac{6\\times 5}{2\\times 1} = 15$, ${}_2\\Pi_4 = 2^4 = 16$이므로\n\n\n$$\\begin{aligned} {}_6\\mathrm{C}_2 \\times {}_2\\Pi_4 &= 15 \\times 16 = 240 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "단순 공식 대입 후 두 수를 곱하는 1단계 기초 문항이다.",
    "level": "하",
    "primaryMethod": "조합 ${}_6\\mathrm{C}_2=15$와 중복순열 ${}_2\\Pi_4=16$을 각각 계산하여 곱한다.",
    "decisiveStep": "$15\\times 16=240$을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "조합과 중복순열의 기본 계산을 결합한 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "조합",
      "skill": "곱의법칙"
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_H_TO_C_CONVERSION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_H_TO_C_CONVERSION"
    ],
    "content": "${}_3\\mathrm{H}_8 = {}_n\\mathrm{C}_8$를 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "②",
    "solution": "${}_3\\mathrm{H}8 = {}{3+8-1}\\mathrm{C}8 = {}{10}\\mathrm{C}8$이므로 ${}{10}\\mathrm{C}_8 = {}_n\\mathrm{C}_8$에서 $n=10$이다.\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "공식 ${}_n\\mathrm{H}_r={}_{n+r-1}\\mathrm{C}_r$에 바로 대입하면 답이 나온다.",
    "level": "하",
    "primaryMethod": "중복조합 변환 공식 ${}_n\\mathrm{H}_r={}_{n+r-1}\\mathrm{C}_r$로 ${}_3\\mathrm{H}_8={}_{10}\\mathrm{C}_8$을 구한다.",
    "decisiveStep": "$3+8-1=10$으로 아래첨수 $n=10$을 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합을 조합으로 변환하는 기본 공식을 묻는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "조합",
      "skill": "방정식"
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_BASIC_CIRCULAR_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_BASIC_CIRCULAR_PERM"
    ],
    "content": "$\\mathrm{A, B, C, D, E, F}$ 여섯 명의 학생이 원탁에 둘러앉는 방법의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$24$",
      "$60$",
      "$120$",
      "$240$",
      "$720$"
    ],
    "answer": "③",
    "solution": "$6$명이 원탁에 둘러앉는 원순열의 수는 $(6-1)! = 5! = 120$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "제약 조건이 없는 6명 원순열 공식 $(6-1)!$만 계산하면 된다.",
    "level": "하",
    "primaryMethod": "원순열 공식 $(6-1)!=5!$을 적용해 $120$을 구한다.",
    "decisiveStep": "$5!=120$을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "기본 원순열 $(n-1)!$을 계산하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "순열",
      "skill": "대칭성"
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "CC_3DIGIT_WITH_ZERO_REPEATED",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_3DIGIT_WITH_ZERO_REPEATED"
    ],
    "content": "여섯 개의 숫자 $0, 1, 2, 3, 4, 5$에서 중복을 허용하여 $3$개를 뽑아 만들 수 있는 세 자리 자연수의 개수는?",
    "choices": [
      "$120$",
      "$144$",
      "$150$",
      "$180$",
      "$216$"
    ],
    "answer": "④",
    "solution": "백의 자리에는 $0$을 제외한 $5$가지, 십의 자리와 일의 자리에는 각각 $6$가지씩 올 수 있으므로 $5 \\times 6 \\times 6 = 180$개이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "맨 앞자리 $0$ 제외 조건만 챙기면 바로 곱셈으로 구해진다.",
    "level": "하",
    "primaryMethod": "백의 자리($0$ 제외 $5$가지)와 나머지 두 자리($6$가지씩)를 곱의 법칙으로 곱한다.",
    "decisiveStep": "백의 자리에 $0$이 올 수 없음을 반영해 $5\\times 6^2=180$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "0을 포함한 숫자 집합에서 중복순열로 세 자리 자연수를 만드는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "자연수",
      "skill": "곱의법칙"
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
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_WORD_IDENTICAL_PERM_5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_WORD_IDENTICAL_PERM_5"
    ],
    "content": "$\\text{apple}$에 있는 $5$개의 문자를 일렬로 나열하는 방법의 수는?",
    "choices": [
      "$10$",
      "$20$",
      "$30$",
      "$40$",
      "$60$"
    ],
    "answer": "⑤",
    "solution": "$\\text{apple}$에는 $p$가 $2$개 있고 나머지 문자는 서로 다르므로 $\\frac{5!}{2!} = \\frac{120}{2} = 60$가지이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "단일 중복 문자가 2개인 5글자 단어의 같은 것이 있는 순열 공식 적용 문항이다.",
    "level": "하",
    "primaryMethod": "같은 문자 $p$가 $2$개 포함된 $5$문자 단어의 같은 것이 있는 순열 $\\frac{5!}{2!}=60$을 계산한다.",
    "decisiveStep": "중복 문자 $p$ $2$개에 대해 $2!$로 나눈다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "같은 문자가 포함된 영단어의 일렬 배열 수를 구하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "순열",
      "skill": "대칭성"
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_FIXED_ORDER_LETTERS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FIXED_ORDER_LETTERS"
    ],
    "content": "$6$개의 문자 $\\mathrm{S, T, R, E, A, M}$을 일렬로 배열할 때, 세 문자 $\\mathrm{S, A, M}$을 반드시 $\\mathrm{S} \\to \\mathrm{A} \\to \\mathrm{M}$의 순서로 배열하는 모든 방법의 수는?",
    "choices": [
      "$120$",
      "$60$",
      "$90$",
      "$150$",
      "$180$"
    ],
    "answer": "①",
    "solution": "세 문자 $\\mathrm{S, A, M}$의 상대적 순서가 고정되어 있으므로 같은 것으로 취급하여 $6$개를 배열하면 $\\frac{6!}{3!} = \\frac{720}{6} = 120$가지이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "순서 고정 순열 공식 $\\frac{6!}{3!}$을 바로 적용하면 된다.",
    "level": "중",
    "primaryMethod": "순서가 정해진 $3$개의 문자를 같은 것으로 보아 $\\frac{6!}{3!}=120$을 계산한다.",
    "decisiveStep": "전체 $6!$을 순서 고정 문자 $3$개의 배열 수 $3!$로 나눈다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 문자들의 상대적 순서가 고정된 순열을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "순열",
      "skill": "곱의법칙"
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_LOG_BINOMIAL_SUM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_LOG_BINOMIAL_SUM"
    ],
    "content": "$\\log_2\\!\\left(\\binom{23}{0}+\\binom{23}{1}+\\binom{23}{2}+\\cdots+\\binom{23}{23}\\right)$의 값은?",
    "choices": [
      "$21$",
      "$23$",
      "$22$",
      "$24$",
      "$25$"
    ],
    "answer": "②",
    "solution": "이항정리에 의해 $\\displaystyle\\sum_{j=0}^{23}\\binom{23}{j}=(1+1)^{23}=2^{23}$이다. 따라서 구하는 값은 $\\log_2 2^{23}=23$이다.",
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
    "difficultyReason": "이항계수 총합 $2^{23}$을 바로 읽어 로그값을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이항계수의 총합 공식 $\\sum_{k=0}^{23}{}_{23}\\mathrm{C}_k=2^{23}$을 로그에 대입해 $23$을 구한다.",
    "decisiveStep": "이항계수 합이 $2^{23}$임을 파악해 $\\log_2(2^{23})=23$을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수의 총합 $2^n$ 공식을 적용하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "조합",
      "skill": "합의법칙"
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "CC_BINOMIAL_SPECIFIC_COEFF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_SPECIFIC_COEFF"
    ],
    "content": "다항식 $(x^2 + 3)^5$의 전개식에서 $x^6$의 계수는?",
    "choices": [
      "$45$",
      "$60$",
      "$90$",
      "$120$",
      "$135$"
    ],
    "answer": "③",
    "solution": "$(x^2+3)^5$의 전개식에서 $x^6=(x^2)^3$의 계수는 ${}_5\\mathrm{C}_3 \\cdot 3^{5-3} = 10 \\times 9 = 90$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "일반항에 $k=3$을 대입해 계수를 바로 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "일반항 ${}_5\\mathrm{C}_k (x^2)^k 3^{5-k}$에서 $2k=6$, 즉 $k=3$을 대입해 $90$을 구한다.",
    "decisiveStep": "$k=3$일 때 ${}_5\\mathrm{C}_3 \\cdot 3^2 = 90$을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식의 특정 차수 항의 계수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "계수",
      "skill": "전개"
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_DIFF_ENDS_IDENTICAL_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_DIFF_ENDS_IDENTICAL_PERM"
    ],
    "content": "$6$개의 문자 $a, a, b, b, b, c$를 일렬로 나열할 때, 양 끝에 서로 같은 문자가 오지 않도록 나열하는 경우의 수는? (단, 같은 문자는 구별하지 않는다.)",
    "choices": [
      "$36$",
      "$40$",
      "$42$",
      "$44$",
      "$48$"
    ],
    "answer": "④",
    "solution": "전체 배열의 수는 $\\frac{6!}{2!,3!} = 60$이다. 양 끝에 모두 $a$가 오는 경우는 $\\frac{4!}{3!}=4$가지, 양 끝에 모두 $b$가 오는 경우는 $\\frac{4!}{2!}=12$가지이다.\n\n\n$$\\begin{aligned} 60 - (4 + 12) &= 44 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "전체 순열에서 양 끝이 같은 두 가지 여사건을 빼면 바로 구해진다.",
    "level": "중",
    "primaryMethod": "전체 배열 $60$에서 양 끝이 모두 $a$인 $4$가지와 모두 $b$인 $12$가지를 여사건으로 뺀다.",
    "decisiveStep": "양 끝이 같은 두 경우 $4$와 $12$를 전체 $60$에서 빼 $44$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "양 끝 조건이 있는 같은 것이 있는 순열을 여사건으로 푸는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "여사건",
      "skill": "합의법칙"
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
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_CENTROID_INTEGER_SOLUTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_CENTROID_INTEGER_SOLUTION"
    ],
    "content": "좌표평면 위의 한 직선 위에 있지 않은 서로 다른 세 점 $\\mathrm{A, B, C}$의 $x$좌표 $x_1, x_2, x_3$이 다음 조건을 만족시킨다.\n\n\n(가) 세 수 $x_1, x_2, x_3$은 음이 아닌 정수이다. (나) 삼각형 $\\mathrm{ABC}$의 무게중심의 $x$좌표는 $\\dfrac{10}{3}$이다.\n\n\n세 수 $x_1, x_2, x_3$의 모든 순서쌍 $(x_1, x_2, x_3)$의 개수는?",
    "choices": [
      "$55$",
      "$60$",
      "$63$",
      "$65$",
      "$66$"
    ],
    "answer": "⑤",
    "solution": "무게중심의 $x$좌표가 $\\frac{x_1+x_2+x_3}{3}=\\frac{10}{3}$이므로 음이 아닌 정수 $x_1, x_2, x_3$에 대하여 $x_1+x_2+x_3=10$이다. ($x_1=x_2=x_3$인 정수해는 $10$이 $3$의 배수가 아니므로 존재하지 않고, $y$좌표를 적절히 잡으면 한 직선 위에 있지 않게 할 수 있다.)\n\n\n$$\\begin{aligned} {}3\\mathrm{H}{10} &= {}{12}\\mathrm{C}{10} = {}_{12}\\mathrm{C}_2 = \\frac{12\\times 11}{2} = 66 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "무게중심 식을 정리해 음이 아닌 정수해의 중복조합을 구하면 된다.",
    "level": "중",
    "primaryMethod": "무게중심 식에서 $x_1+x_2+x_3=10$을 얻고 음이 아닌 정수해 중복조합 ${}_3\\mathrm{H}_{10}=66$을 구한다.",
    "decisiveStep": "합 $10$이 $3$의 배수가 아니므로 세 $x$좌표가 모두 같은 경우가 없음을 확인하고 ${}_{12}\\mathrm{C}_2=66$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "무게중심 조건을 정수해 방정식으로 바꾸어 중복조합으로 푸는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "정수해",
      "skill": "방정식"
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
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_FLAG_SIGNAL_MIN_N",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FLAG_SIGNAL_MIN_N"
    ],
    "content": "서로 같은 $n$개의 깃발을 일렬로 나열하였을 때, 이 $n$개의 깃발을 들어 올리거나 내려서 $500$개 이상의 서로 다른 신호를 만들려고 한다. 자연수 $n$의 최솟값은?",
    "choices": [
      "$9$",
      "$7$",
      "$8$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "각 깃발마다 들거나 내리는 $2$가지 선택이 있으므로 만들 수 있는 서로 다른 신호는 $2^n$개이다. $2^8 = 256 < 500$이고 $2^9 = 512 \\ge 500$이므로 자연수 $n$의 최솟값은 $9$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "거듭제곱 부등식 $2^n \\ge 500$을 만족하는 최소 정수를 찾으면 된다.",
    "level": "하",
    "primaryMethod": "신호 개수 $2^n \\ge 500$을 만족하는 최소 자연수 $n=9$를 구한다.",
    "decisiveStep": "$2^8=256<500\\le 512=2^9$에서 최솟값 $9$를 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복순열의 개수 $2^n$이 주어진 기준을 넘는 최소 $n$을 구하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "부등식",
      "skill": "최솟값"
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "CC_COLORED_BALL_LOWER_BOUND",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_COLORED_BALL_LOWER_BOUND"
    ],
    "content": "한 상자에 빨간 공, 노란 공, 파란 공이 각각 $7$개씩 들어 있다. 이 상자에서 $10$개의 공을 동시에 꺼낼 때, 각 색깔의 공이 적어도 $2$개씩 나오는 모든 경우의 수는? (단, 같은 색깔의 공은 서로 구별되지 않는다.)",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "세 색의 공 개수를 $r, y, b$라 하면 $r+y+b=10$ ($2\\le r,y,b\\le 7$)이다. $r'=r-2, y'=y-2, b'=b-2 \\ge 0$으로 치환하면 $r'+y'+b'=4$이고, 각 색깔은 최대 $6$개까지 가능해 상한 $7$에 걸리지 않는다.\n\n\n$$\\begin{aligned} {}_3\\mathrm{H}_4 &= {}_6\\mathrm{C}_4 = {}_6\\mathrm{C}_2 = 15 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "최솟값 $2$개씩을 미리 빼고 중복조합 공식을 적용하면 된다.",
    "level": "중",
    "primaryMethod": "각 색에서 $2$개씩 먼저 꺼낸 뒤 남은 $4$개를 $3$색에서 고르는 중복조합 ${}_3\\mathrm{H}_4=15$를 계산한다.",
    "decisiveStep": "치환 후 합 $4$가 상한 $7-2=5$ 이하이므로 추가 제외 없이 ${}_6\\mathrm{C}_2=15$임을 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "최소 개수 조건이 있는 같은 공 뽑기 경우의 수를 중복조합으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "최솟값",
      "skill": "정수해"
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "CC_CIRCULAR_NONADJACENT_PAIR",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_NONADJACENT_PAIR"
    ],
    "content": "$6$명의 학생이 일정한 간격을 두고 원 모양의 탁자에 둘러앉으려고 한다. 이 $6$명의 학생 중에서 $2$명의 학생에게 같은 종류의 빵 $2$개를 하나씩 나누어 주고 빵을 받은 학생끼리는 서로 이웃하지 않도록 $6$명의 학생이 모두 둘러앉는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$960$",
      "$1020$",
      "$1080$",
      "$1140$",
      "$1200$"
    ],
    "answer": "③",
    "solution": "$6$명이 원탁에 둘러앉는 원순열의 수는 $(6-1)! = 120$가지이다. 이 중 서로 이웃하지 않는 두 자리를 고르는 방법은 전체 ${}_6\\mathrm{C}_2 = 15$쌍에서 이웃한 $6$쌍을 뺀 $15 - 6 = 9$가지이다.\n\n\n$$\\begin{aligned} 120 \\times 9 &= 1080 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "원순열 배치와 원형 자리에서의 비이웃 두 자리 선택을 함께 곱해야 한다.",
    "level": "중",
    "primaryMethod": "원순열 $5!=120$가지마다 이웃하지 않는 $2$명 선택 수 ${}_6\\mathrm{C}_2-6=9$를 곱해 $1080$을 구한다.",
    "decisiveStep": "원형 $6$자리에서 이웃한 쌍 $6$개를 제외한 $9$쌍을 곱의 법칙으로 결합한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "원순열과 비이웃 두 자리 선택 조합을 결합한 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "조합",
      "skill": "여사건"
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "CC_GRID_TWO_FORBIDDEN_SEGMENTS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_TWO_FORBIDDEN_SEGMENTS"
    ],
    "content": "가로 $5$칸, 세로 $4$칸인 단위 정사각형 격자 도로망에서 $\\mathrm A=(0,0)$, $\\mathrm B=(5,4)$이다. $(1,2)$와 $(2,2)$를 잇는 한 구간과 $(3,1)$과 $(3,2)$를 잇는 한 구간은 공사로 지나갈 수 없고, 나머지 격자선은 모두 지날 수 있다. $\\mathrm A$에서 출발해 $\\mathrm B$까지 최단 거리로 가는 경우의 수는?",
    "choices": [
      "$64$",
      "$68$",
      "$70$",
      "$72$",
      "$76$"
    ],
    "answer": "④",
    "solution": "가로 $5$칸, 세로 $4$칸의 도로망에서 $\\mathrm{A}(0,0)$에서 $\\mathrm{B}(5,4)$까지 가는 전체 최단 경로는 ${}_9\\mathrm{C}_4 = 126$가지이다.\n\n\n* 첫 번째 금지 구간 $[(1,2),(2,2)]$를 지나는 경로: ${}_3\\mathrm{C}_1 \\times 1 \\times {}_5\\mathrm{C}_2 = 3 \\times 10 = 30$가지.\n* 두 번째 금지 구간 $[(3,1),(3,2)]$를 지나는 경로: ${}_4\\mathrm{C}_1 \\times 1 \\times {}_4\\mathrm{C}_2 = 4 \\times 6 = 24$가지. $(2,2)$에서 $(3,1)$로는 오른쪽·위쪽 최단 이동으로 갈 수 없으므로 두 금지 구간을 동시에 지나는 경로는 없다.\n\n\n$$\\begin{aligned} 126 - 30 - 24 &= 72 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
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
        "forbidden": [
          [
            [
              1,
              2
            ],
            [
              2,
              2
            ]
          ],
          [
            [
              3,
              1
            ],
            [
              3,
              2
            ]
          ]
        ],
        "counts": false
      },
      "caption": "가로 5칸, 세로 4칸 도로망에서 두 금지 구간 [(1,2),(2,2)]와 [(3,1),(3,2)]의 위치",
      "sourceConditions": [
        "가로 5칸, 세로 4칸 도로망",
        "A에서 B까지의 최단 경로",
        "두 금지 구간 존재"
      ],
      "newVisualInformation": [
        "점선으로 표시된 두 금지 구간의 좌표"
      ],
      "status": "ADD"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "금지 구간 여사건 최단경로 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 금지 구간의 상호 배타성을 확인하고 각각의 경유 경로를 빼야 한다.",
    "level": "상",
    "primaryMethod": "전체 최단 경로 $126$에서 두 금지 구간을 각각 지나는 경로 $30$과 $24$를 빼서 $72$를 구한다.",
    "decisiveStep": "두 금지 구간을 동시에 지날 수 없음을 확인하고 각각의 경유 경로를 빼는 여사건 계산을 수행한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "금지 구간이 있는 격자 최단 경로의 수를 여사건으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "최단경로",
      "concept": "여사건",
      "skill": "합의법칙"
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_CONSTANT_DIVISOR_N",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_CONSTANT_DIVISOR_N"
    ],
    "content": "$\\left(x - \\dfrac{2}{x^n}\\right)^{12}$의 전개식에서 상수항이 존재하도록 하는 자연수 $n$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$7$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "일반항에서 $-\\frac{2}{x^n}$을 $k$번 선택하면 $x$의 지수는 $(12-k)-nk = 12-(n+1)k$이다. 상수항이 존재하려면 $(n+1)k = 12$이므로 $n+1$은 $12$의 양의 약수 중 $2$ 이상인 수이다. $n+1 \\in {2, 3, 4, 6, 12} \\implies n \\in {1, 2, 3, 5, 11}$이므로 자연수 $n$은 $5$개이다.\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "일반항 지수 방정식 $(n+1)k=12$를 약수 개수로 연결하고 $n\\ge 1$ 조건을 걸러내야 한다.",
    "level": "중",
    "primaryMethod": "일반항 지수 조건 $(n+1)k=12$에서 $n+1$이 $2$ 이상인 $12$의 약수임을 이용해 $n$의 개수를 센다.",
    "decisiveStep": "$12$의 양의 약수 $6$개 중 $n+1=1$($n=0$)을 제외한 $5$개를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식의 항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "상수항이 존재할 자연수 $n$의 개수를 약수 조건으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "약수",
      "skill": "자연수"
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "CC_SUBSET_PAIR_WITH_DIFF_SIZE",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_SUBSET_PAIR_WITH_DIFF_SIZE"
    ],
    "content": "전체집합 $U=\\{1,2,3,4,5\\}$의 공집합이 아닌 두 부분집합 $A, B$에 대하여 $A \\cap B = A$, $n(B - A)=2$를 만족시키는 집합 $A, B$의 모든 순서쌍 $(A, B)$의 개수는?",
    "choices": [
      "$70$",
      "$50$",
      "$60$",
      "$80$",
      "$90$"
    ],
    "answer": "①",
    "solution": "$A\\cap B=A$이므로 $A\\subseteq B$이고 $n(B-A)=2$이다. $U$의 $5$개 원소 중 $B-A$의 원소 $2$개를 고르는 경우는 ${}_5\\mathrm{C}_2 = 10$가지이다. 남은 $3$개의 원소로 공집합이 아닌 부분집합 $A$를 정하는 경우는 $2^3 - 1 = 7$가지이다.\n\n\n$$\\begin{aligned} 10 \\times 7 &= 70 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "$B-A$ 선택 조합과 $A\\ne\\varnothing$ 부분집합 개수를 결합해 곱해야 한다.",
    "level": "중",
    "primaryMethod": "$B-A$의 원소 $2$개를 ${}_5\\mathrm{C}_2=10$으로 정하고 남은 $3$개 원소로 공집합이 아닌 $A$를 $2^3-1=7$가지로 정해 곱한다.",
    "decisiveStep": "$A\\ne\\varnothing$ 조건으로 $2^3$에서 공집합 $1$가지를 제외한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "포함관계와 차집합 크기 조건을 만족하는 부분집합 순서쌍의 개수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "집합",
      "concept": "조합",
      "skill": "부분집합"
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "CC_SYMMETRIC_COLORING_COMPLEMENT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SYMMETRIC_COLORING_COMPLEMENT"
    ],
    "content": "대칭축 위에 $3$개의 정삼각형이 세로로 놓여 있고, 그 양옆에 좌우 대칭을 이루는 정삼각형 $3$쌍(총 $6$개)이 붙어 모두 $9$개의 정삼각형이 좌우 대칭을 이루며 그려져 있다. 각각의 정삼각형에 빨간색 또는 파란색을 색칠할 때, 색칠한 전체 모양이 좌우 대칭이 아닌 경우의 수는?",
    "choices": [
      "$384$",
      "$448$",
      "$416$",
      "$464$",
      "$480$"
    ],
    "answer": "②",
    "solution": "$9$개의 정삼각형을 각각 $2$가지 색 중 하나로 칠하는 전체 경우의 수는 $2^9 = 512$이다. 좌우 대칭이 되려면 대칭축 위의 $3$개는 자유롭게($2^3$), 좌우 대칭인 $3$쌍은 각 쌍마다 같은 색으로($2^3$) 칠해야 하므로 대칭인 경우의 수는 $2^6 = 64$이다.\n\n\n$$\\begin{aligned} 512 - 64 &= 448 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "대칭 색칠의 자유도를 정확히 세어 전체 중복순열에서 빼야 한다.",
    "level": "중",
    "primaryMethod": "전체 색칠 $2^9=512$에서 좌우 대칭이 되는 독립 선택 $6$곳의 색칠 $2^6=64$를 여사건으로 뺀다.",
    "decisiveStep": "대칭축 $3$개와 대칭 쌍 $3$쌍을 합쳐 대칭인 경우가 $2^6$가지임을 파악한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "도형 색칠에서 대칭이 아닌 경우를 여사건과 중복순열로 구하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "대칭성",
      "skill": "여사건"
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "CC_FIXED_ANCHOR_MONOTONE_FUNC",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_FIXED_ANCHOR_MONOTONE_FUNC"
    ],
    "content": "두 집합 $X=\\{1,2,3,4,5\\}$, $Y=\\{1,2,3,4,5,6,7\\}$에 대하여 $X$에서 $Y$로의 함수 $f$ 중에서 다음 조건을 모두 만족시키는 함수의 개수는?\n\n\n(가) $f(3)=5$, $f(5)=7$ (나) $a \\in X, b \\in X$일 때, $a<b$이면 $f(a) \\le f(b)$이다.",
    "choices": [
      "$30$",
      "$36$",
      "$45$",
      "$50$",
      "$60$"
    ],
    "answer": "③",
    "solution": "$f(1)\\le f(2)\\le f(3)=5$이므로 $f(1), f(2)$를 고르는 경우의 수는 ${}_5\\mathrm{H}_2 = {}_6\\mathrm{C}_2 = 15$이다. $5 = f(3) \\le f(4) \\le f(5) = 7$이므로 $f(4) \\in \\{5,6,7\\}$로 $3$가지이다.\n\n\n$$\\begin{aligned} 15 \\times 3 &= 45 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "경계값 $f(3)=5$를 기준으로 앞뒤를 분리해 중복조합을 곱하면 된다.",
    "level": "중",
    "primaryMethod": "고정값 $f(3)=5, f(5)=7$을 경계로 $f(1),f(2)$의 선택 ${}_5\\mathrm{H}_2=15$와 $f(4)$의 선택 $3$가지를 곱한다.",
    "decisiveStep": "등호 포함 비감소 조건에서 $f(1),f(2)$에 중복조합 ${}_5\\mathrm{H}_2=15$를 적용한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "함숫값이 고정된 비감소 함수의 개수를 중복조합과 곱의 법칙으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "함수",
      "skill": "곱의법칙"
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "CC_PRIME_PRODUCT_SUBSETS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_PRIME_PRODUCT_SUBSETS"
    ],
    "content": "$15$ 이하의 소수 중에서 임의로 $2$개 이상의 수를 한 번씩만 택하여 그들의 곱으로 새로운 수를 만들 때, 만들어진 모든 수의 개수는?",
    "choices": [
      "$55$",
      "$56$",
      "$58$",
      "$57$",
      "$59$"
    ],
    "answer": "④",
    "solution": "$15$ 이하의 소수는 $2, 3, 5, 7, 11, 13$의 $6$개이다. 서로 다른 소수들의 곱은 선택한 부분집합마다 모두 다르므로 $2$개 이상 택하는 부분집합의 개수는\n\n\n$$\\begin{aligned} 2^6 - {}_6\\mathrm{C}_1 - {}_6\\mathrm{C}_0 &= 64 - 6 - 1 = 57 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "소수 개수를 세어 $2^6$에서 공집합과 원소 $1$개 집합을 빼면 된다.",
    "level": "중",
    "primaryMethod": "$15$ 이하의 소수 $6$개 중 원소 $2$개 이상인 부분집합 개수 $2^6-6-1=57$을 구한다.",
    "decisiveStep": "소인수분해의 유일성으로 부분집합과 곱이 일대일 대응됨을 이용해 $2^6-7=57$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "소수의 곱의 개수를 원소 2개 이상인 부분집합 개수로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "조합",
      "concept": "부분집합",
      "skill": "여사건"
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "conceptClusterKey": "CC_ADJACENT_DIFF_STRING_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_ADJACENT_DIFF_STRING_COUNT"
    ],
    "content": "숫자 $1, 2, 4$ 중에서 중복을 허용하여 네 개를 선택한 후 일렬로 나열할 때, 다음 조건을 만족시키도록 나열하는 경우의 수는?\n\n\n(가) 숫자 $2$가 두 번 이상 나온다. (나) 이웃한 두 수의 차는 모두 $2$ 이하이다.",
    "choices": [
      "$23$",
      "$24$",
      "$25$",
      "$26$",
      "$27$"
    ],
    "answer": "⑤",
    "solution": "$1$과 $4$의 차는 $3$이므로 $1$과 $4$는 이웃할 수 없다. 숫자 $2$의 개수에 따라 분류한다.\n\n\n* $2$가 $2$개일 때: 두 $2$의 양 끝과 사이 $3$개 구역 중 $1$개 구역에만 나머지 $2$수가 들어가면 $3\\times 2=6$가지($11$ 또는 $44$), $2$개 구역에 $1$개씩 들어가면 ${}_3\\mathrm{C}_2 \\times 2^2 = 12$가지로 총 $18$가지이다.\n* $2$가 $3$개일 때: 나머지 $1$자리의 위치 $4$곳과 숫자($1$ 또는 $4$)를 정해 $4\\times 2=8$가지이다.\n* $2$가 $4$개일 때: $1$가지이다.\n\n\n$$\\begin{aligned} 18 + 8 + 1 &= 27 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "$1$과 $4$의 비이웃 조건을 $2$가 만드는 구역 분할로 해석하여 모든 경우를 빠짐없이 세어야 한다.",
    "level": "상",
    "primaryMethod": "$1$과 $4$가 이웃할 수 없음을 이용해 $2$의 개수($2,3,4$개)로 나누어 각 구역의 배치 수를 합산한다.",
    "decisiveStep": "$2$가 $2$개일 때 두 $2$로 나뉜 $3$개 구역에 $1,4$가 섞이지 않도록 배치하는 $6+12=18$가지를 정확히 센다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "인접 원소의 차 조건을 $2$의 개수로 케이스 분류해 푸는 고난도 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "이웃",
      "skill": "합의법칙"
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "CC_HEXAGON_EVEN_PRODUCT_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_HEXAGON_EVEN_PRODUCT_PERM"
    ],
    "content": "정육각형의 각 꼭짓점에 $1$부터 $9$까지의 자연수 중 서로 다른 $6$개를 써 넣으려고 한다. 변으로 연결된 두 수의 곱이 항상 짝수가 되도록 수를 써 넣는 경우의 수는? (단, 정육각형을 회전하여 숫자가 일치하면 같은 것으로 본다.)",
    "choices": [
      "$1200$",
      "$1080$",
      "$1140$",
      "$1260$",
      "$1320$"
    ],
    "answer": "①",
    "solution": "변으로 연결된 두 수의 곱이 짝수이려면 홀수끼리 이웃하지 않아야 한다. $1\\sim 9$ 중 홀수는 $5$개, 짝수는 $4$개이므로 $6$개 중 홀수는 $2$개 또는 $3$개만 쓸 수 있다.\n\n\n* 홀수가 $2$개인 경우: $6$개의 원형 자리에서 이웃하지 않는 $2$자리는 ${}_6\\mathrm{C}_2-6=9$가지이므로 $9 \\times {}_5\\mathrm{P}_2 \\times {}_4\\mathrm{P}_4 = 9 \\times 20 \\times 24 = 4320$가지이다.\n* 홀수가 $3$개인 경우: 이웃하지 않는 $3$자리는 $2$가지이므로 $2 \\times {}_5\\mathrm{P}_3 \\times {}_4\\mathrm{P}_3 = 2 \\times 60 \\times 24 = 2880$가지이다. 모두 서로 다른 수를 쓰므로 회전 대칭 $6$으로 나누면\n\n\n$$\\begin{aligned} \\frac{4320 + 2880}{6} &= \\frac{7200}{6} = 1200 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "가능한 홀수 개수를 분류하고 각 경우의 비이웃 자리 선택·순열·원순열 나눗셈을 모두 결합해야 한다.",
    "level": "상",
    "primaryMethod": "홀수 비이웃 조건으로 홀수 $2$개($9\\times {}_5\\mathrm{P}_2\\times {}_4\\mathrm{P}_4$)와 $3$개($2\\times {}_5\\mathrm{P}_3\\times {}_4\\mathrm{P}_3$)를 합해 회전 수 $6$으로 나눈다.",
    "decisiveStep": "짝수가 $4$개뿐이어서 홀수가 $2$개 또는 $3$개만 가능함을 파악하고 각각 비이웃 자리 수와 순열을 곱해 $6$으로 나눈다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "정육각형 원순열에 홀수 비이웃 조건을 결합한 FAMILY_ACTIVE 고난도 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "홀수",
      "skill": "이웃"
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
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_FOUR_COUNTING_MODELS_COMPARE",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_FOUR_COUNTING_MODELS_COMPARE"
    ],
    "content": "[서술형 1] 다음 물음에 답하시오. [5점]\n\n\n(1) 보기에 해당하는 각각의 문제를 수학 기호로 표현하고 식의 값을 계산하여라. [각 1점, 총 4점] (2) $(\\text{가})+(\\text{나})+(\\text{다})+(\\text{라})$의 값을 구하시오. [1점]\n\n\n(가) 서로 다른 $4$개의 상자 $\\mathrm{A, B, C, D}$에 똑같은 $4$개의 공을 넣는 모든 방법의 수 (단, 빈 상자가 있을 수 있다.) (나) 서로 다른 $4$개의 상자 $\\mathrm{A, B, C, D}$에 서로 다른 $2$개의 공을 넣을 때, 각 상자에 많아야 공 $1$개를 넣는 모든 방법의 수 (다) 서로 다른 $4$개의 상자 $\\mathrm{A, B, C, D}$에 서로 다른 $3$개의 공을 넣는 모든 방법의 수 (단, 한 상자에 공을 여러 개 넣을 수 있다.) (라) 서로 다른 $4$개의 상자 $\\mathrm{A, B, C, D}$에 똑같은 공 $2$개를 넣을 때, 각 상자에 많아야 공 $1$개를 넣는 모든 방법의 수",
    "choices": [],
    "answer": "가 35, 나 12, 다 64, 라 6, 합 117",
    "solution": "* (가) ${}_4\\mathrm{H}_4 = {}_7\\mathrm{C}_4 = {}_7\\mathrm{C}_3 = 35$\n* (나) ${}_4\\mathrm{P}_2 = 4\\times 3 = 12$\n* (다) ${}_4\\Pi_3 = 4^3 = 64$\n* (라) ${}_4\\mathrm{C}_2 = 6$\n* 합: $35 + 12 + 64 + 6 = 117$",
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
    "difficultyReason": "네 가지 기본 분배 상황에 알맞은 경우의 수 기호를 대응시켜 계산하면 된다.",
    "level": "중",
    "primaryMethod": "공의 구별 여부와 중복 허용 여부에 따라 (가) 중복조합, (나) 순열, (다) 중복순열, (라) 조합을 각각 대응시켜 계산한다.",
    "decisiveStep": "네 가지 분배 모델(${}_4\\mathrm{H}_4, {}_4\\mathrm{P}_2, {}_4\\Pi_3, {}_4\\mathrm{C}_2$)을 정확히 매칭해 합 $117$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "순열·조합·중복순열·중복조합의 네 가지 상자 분배 모델을 비교하는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "중복순열",
      "skill": "분배"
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
    "conceptClusterKey": "CC_BINOMIAL_COEFF_ZERO_SUM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_COEFF_ZERO_SUM"
    ],
    "content": "[서술형 2] $(x - a)^5$의 전개식에서 $x^3$의 계수와 $x^2$의 계수의 합이 $0$일 때, 양수 $a$의 값을 구하여라. [5점]",
    "choices": [],
    "answer": "1",
    "solution": "$(x-a)^5$의 전개식에서 $x^3$의 계수는 ${}_5\\mathrm{C}_2(-a)^2 = 10a^2$이고, $x^2$의 계수는 ${}_5\\mathrm{C}_3(-a)^3 = -10a^3$이다.\n\n\n$$\\begin{aligned} 10a^2 - 10a^3 &= 0 \\implies 10a^2(1-a) = 0 \\end{aligned}$$\n\n\n$a>0$이므로 $a=1$이다.",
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
    "difficultyReason": "일반항 계수 두 개를 구해 간단한 다항방정식을 풀면 된다.",
    "level": "중",
    "primaryMethod": "$(x-a)^5$에서 $x^3$ 계수 $10a^2$과 $x^2$ 계수 $-10a^3$의 합이 $0$인 방정식을 풀어 양수 $a=1$을 구한다.",
    "decisiveStep": "계수 방정식 $10a^2(1-a)=0$에서 $a>0$ 조건으로 $a=1$을 선택한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식의 두 항 계수의 합이 $0$일 때 미지수를 구하는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "계수",
      "skill": "방정식"
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_INEQUALITY_NONNEG_INT_SOL",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_INEQUALITY_NONNEG_INT_SOL"
    ],
    "content": "[서술형 3] 부등식 $x+y+z<5$를 만족시키는 음이 아닌 정수해의 개수를 구하여라. [5점]",
    "choices": [],
    "answer": "35",
    "solution": "$x, y, z$가 음이 아닌 정수이고 $x+y+z < 5$이므로 $x+y+z \\le 4$이다. 음이 아닌 정수 $w = 4 - (x+y+z)$를 도입하면 $x+y+z+w = 4$이므로 구하는 해의 개수는\n\n\n$$\\begin{aligned} {}_4\\mathrm{H}_4 &= {}_7\\mathrm{C}_4 = {}_7\\mathrm{C}_3 = \\frac{7\\times 6\\times 5}{3\\times 2\\times 1} = 35 \\end{aligned}$$",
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
    "difficultyReason": "여유 변수 하나를 도입해 부등식을 등식으로 바꾸면 기본 중복조합 문제가 된다.",
    "level": "중",
    "primaryMethod": "부등식 $x+y+z\\le 4$에 여유 변수 $w\\ge 0$을 추가하여 방정식 $x+y+z+w=4$의 중복조합 ${}_4\\mathrm{H}_4=35$를 구한다.",
    "decisiveStep": "엄격한 부등식 $<5$를 $\\le 4$로 바꾸고 $w=4-(x+y+z)$를 도입해 ${}_4\\mathrm{H}_4=35$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "부등식의 음이 아닌 정수해 개수를 여유 변수와 중복조합으로 구하는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "부등식",
      "skill": "정수해"
    },
    "hold": ""
  },
  {
    "id": 25,
    "sourceQid": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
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
    "conceptClusterKey": "CC_4DIGIT_THRESHOLD_REPEATED_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_4DIGIT_THRESHOLD_REPEATED_PERM"
    ],
    "content": "[서술형 4] $0, 1, 2, 3, 4$ 중에서 중복을 허용하여 네 개를 택한 후 일렬로 나열하여 네 자리 자연수를 만들 때, $2100$보다 큰 자연수의 개수를 구하여라. [5점]",
    "choices": [],
    "answer": "349",
    "solution": "* 천의 자리가 $3$ 또는 $4$인 경우: $2 \\times 5^3 = 250$개.\n* 천의 자리가 $2$이고 백의 자리가 $2, 3, 4$인 경우: $3 \\times 5^2 = 75$개.\n* 천의 자리가 $2$이고 백의 자리가 $1$인 경우: $2100$을 제외한 $5^2 - 1 = 24$개.\n\n\n$$\\begin{aligned} 250 + 75 + 24 &= 349 \\end{aligned}$$\n\n\n따라서 구하는 자연수의 개수는 $349$이다.",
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
    "difficultyReason": "상위 자릿수별로 구간을 나누고 경계값 $2100$을 제외해 합산해야 한다.",
    "level": "중",
    "primaryMethod": "천의 자리 $3,4$($250$개), $22\\square\\square\\sim 24\\square\\square$($75$개), $21\\square\\square$ 중 $2100$ 제외($24$개)를 합산한다.",
    "decisiveStep": "$2100$보다 커야 하므로 $2100$ 자체를 $1$개 빼고 $250+75+24=349$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "크기 제한이 있는 4자리 자연수의 개수를 자릿수 분류와 중복순열로 구하는 FAMILY_ACTIVE 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "자연수",
      "skill": "합의법칙"
    },
    "hold": ""
  }
];
