/* 24_팔마고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "24_팔마고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "24_팔마고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "24_팔마고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/24_팔마고_1학기_중간_고2_확률과통계.js",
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
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "CC_SQUARE_TABLE_ROTATION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SQUARE_TABLE_ROTATION"
    ],
    "content": "$8$명이 한 변에 $2$명씩 앉을 수 있는 정사각형 모양의 탁자에 둘러앉는 경우의 수를 구하시오. (단, 회전하여 일치하는 경우는 같은 것으로 본다.)",
    "choices": [
      "$2 \\times 7!$",
      "$7!$",
      "$8!$",
      "$2 \\times 6!$",
      "$4 \\times 7!$"
    ],
    "answer": "①",
    "solution": "$8$명을 한 줄로 배열하는 경우의 수는 $8!$이고, 정사각형 탁자의 $90^\\circ$ 회전마다 같은 경우가 $4$번씩 중복된다.\n\n\n$$\\begin{aligned} \\frac{8!}{4} &= \\frac{8 \\times 7!}{4} = 2 \\times 7! \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "다각형 원순열의 회전 대칭 수 $4$로 전체 순열 $8!$을 나누면 바로 답이 나온다.",
    "level": "중",
    "primaryMethod": "$8$명의 일렬 배열 $8!$을 정사각형 탁자의 $4$방향 회전 대칭으로 나누어 $2\\times 7!$을 구한다.",
    "decisiveStep": "정사각형 탁자에서 회전 일치 횟수가 $4$임을 파악해 $\\frac{8!}{4}=2\\times 7!$을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "정다각형 탁자의 회전 대칭 원순열을 구하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "대칭성",
      "skill": "순열"
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "CC_MORSE_CODE_REPEATED_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_MORSE_CODE_REPEATED_PERM"
    ],
    "content": "$\\cdot$와 $-$를 적당히 나열하여 모스부호를 만들려고 한다. $1$자리 이상 $5$자리 이하의 서로 다른 모스부호를 만드는 방법의 수를 구하시오.",
    "choices": [
      "$60$",
      "$62$",
      "$64$",
      "$66$",
      "$68$"
    ],
    "answer": "②",
    "solution": "각 자리마다 $\\cdot$ 또는 $-$의 $2$가지 선택이 가능하므로 $k$자리 모스부호의 개수는 $2^k$이다. $1$자리부터 $5$자리까지 모두 더하면\n\n\n$$\\begin{aligned} 2^1 + 2^2 + 2^3 + 2^4 + 2^5 &= 2 + 4 + 8 + 16 + 32 = 62 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "길이 $1$부터 $5$까지의 중복순열 $2^k$를 그대로 더하면 되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "각 자릿수 $k=1,2,3,4,5$별 중복순열 $2^k$를 합의 법칙으로 모두 더한다.",
    "decisiveStep": "$2+4+8+16+32=62$를 누락 없이 합산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "자릿수별 중복순열의 합을 구하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "합의법칙",
      "skill": "순열"
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_FIXED_ORDER_CARDS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FIXED_ORDER_CARDS"
    ],
    "content": "트럼프 카드의 스페이드 문양 카드는 $\\mathrm{A, J, Q, K}$의 문자 카드 $4$장과 $2 \\sim 10$의 숫자 카드 $9$장으로 이루어져 있다. 스페이드 문양 카드 $13$장을 일렬로 나열할 때, 문자 카드는 왼쪽부터 $\\mathrm{A, J, Q, K}$ 순서대로 나열되는 경우의 수를 구하시오.",
    "choices": [
      "$13!$",
      "$\\dfrac{13!}{9!}$",
      "$\\dfrac{13!}{4!}$",
      "$\\dfrac{13!}{4! \\times 9!}$",
      "$\\dfrac{13!}{4 \\times 9}$"
    ],
    "answer": "③",
    "solution": "문자 카드 $4$장의 상대적 순서가 $\\mathrm{A, J, Q, K}$로 고정되어 있으므로 $4$장의 문자 카드를 같은 것으로 취급하여 $13$장을 배열하면 된다.\n\n\n$$\\begin{aligned} \\frac{13!}{4!} \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "순서가 정해진 순열 공식 $\\frac{n!}{k!}$을 바로 적용하면 된다.",
    "level": "중",
    "primaryMethod": "문자 카드 $4$장의 순서가 고정되어 있으므로 같은 것으로 취급한 순열 $\\frac{13!}{4!}$을 계산한다.",
    "decisiveStep": "전체 $13!$을 순서가 정해진 문자 카드 $4$장의 배열 수 $4!$로 나눈다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "일부 카드의 순서가 고정된 일렬 배열 문항이다."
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
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "CC_CIRCULAR_TWO_ADJACENT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_TWO_ADJACENT"
    ],
    "content": "민지와 서연이를 포함한 $9$명이 원형 탁자에 같은 간격으로 둘러앉으려고 한다. 민지와 서연이가 이웃하여 앉는 경우의 수를 구하시오. (단, 회전하여 일치하는 경우는 같은 것으로 본다.)",
    "choices": [
      "$7!$",
      "$8!$",
      "$9!$",
      "$2 \\times 7!$",
      "$2 \\times 8!$"
    ],
    "answer": "④",
    "solution": "민지와 서연이를 한 묶음으로 보면 묶음과 나머지 $7$명, 총 $8$개 단위를 원형으로 배열하는 원순열은 $(8-1)! = 7!$가지이다. 묶음 안에서 민지와 서연이가 자리를 바꾸는 경우의 수는 $2!$가지이므로\n\n\n$$\\begin{aligned} (8-1)! \\times 2! &= 2 \\times 7! \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "이웃한 두 명을 하나로 묶는 기본 원순열 문제이다.",
    "level": "중",
    "primaryMethod": "이웃한 두 사람을 한 묶음으로 보아 총 $8$단위 원순열 $7!$에 묶음 내 순서 $2!$을 곱한다.",
    "decisiveStep": "원순열 단위가 $8$개이므로 $(8-1)!=7!$에 $2$를 곱해 $2\\times 7!$을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "이웃 조건이 있는 원순열을 구하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "이웃",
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
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_EXCLUDED_VAR_TERM_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_EXCLUDED_VAR_TERM_COUNT"
    ],
    "content": "$(a+b+c)^4 (x+y)^2$의 전개식에서 $c$를 포함하지 않는 서로 다른 항의 개수를 구하시오.",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$c$를 포함하지 않는 항은 $c=0$을 대입한 $(a+b)^4 (x+y)^2$의 전개식에서 나온다. $(a+b)^4$의 서로 다른 항은 ${}_2\\mathrm{H}_4 = 5$개, $(x+y)^2$의 서로 다른 항은 ${}_2\\mathrm{H}_2 = 3$개이고 문자가 서로 다르므로 곱한 항도 모두 다르다.\n\n\n$$\\begin{aligned} 5 \\times 3 &= 15 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "문자를 소거한 두 다항식의 항 개수를 각각 구해 곱하면 된다.",
    "level": "중",
    "primaryMethod": "$c$가 없는 $(a+b)^4$의 항 $5$개와 $(x+y)^2$의 항 $3$개를 곱의 법칙으로 곱해 $15$를 구한다.",
    "decisiveStep": "두 다항식의 문자가 겹치지 않으므로 각각의 항의 개수 $5$와 $3$의 곱이 서로 다른 항의 개수임을 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "특정 문자를 제외한 다항식 곱의 서로 다른 항 개수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "다항식",
      "skill": "곱의법칙"
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_VOWEL_CONSONANT_POSITION_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_VOWEL_CONSONANT_POSITION_PERM"
    ],
    "content": "$\\mathrm{TOMORROW}$에 쓰인 알파벳 $8$개를 일렬로 나열하되, 왼쪽에서 $1 \\sim 3$번째 자리에는 모음이 오도록 나열하는 경우의 수를 구하시오.",
    "choices": [
      "$60$",
      "$30$",
      "$45$",
      "$90$",
      "$120$"
    ],
    "answer": "①",
    "solution": "$\\mathrm{TOMORROW}$에서 모음은 $\\mathrm{O, O, O}$의 $3$개, 자음은 $\\mathrm{T, M, R, R, W}$의 $5$개이다. 앞 $3$자리에 모음을 배열하는 경우의 수는 $\\frac{3!}{3!} = 1$가지, 뒤 $5$자리에 자음을 배열하는 경우의 수는 $\\frac{5!}{2!} = 60$가지이다.\n\n\n$$\\begin{aligned} \\frac{3!}{3!} \\times \\frac{5!}{2!} &= 1 \\times 60 = 60 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "모음과 자음을 구별해 각 구역의 같은 것이 있는 순열을 곱하면 된다.",
    "level": "중",
    "primaryMethod": "앞 $3$자리에 모음 $\\mathrm{O,O,O}$를 배열하는 $1$가지와 뒤 $5$자리에 자음 $\\mathrm{T,M,R,R,W}$를 배열하는 $\\frac{5!}{2!}=60$을 곱한다.",
    "decisiveStep": "단어의 모음($3$개)과 자음($5$개, $\\mathrm{R}$ $2$개)을 정확히 분류해 같은 것이 있는 순열을 적용한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "모음과 자음의 위치 구역이 분리된 같은 것이 있는 순열 문항이다."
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
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_EXPANSION_DIRECT",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_EXPANSION_DIRECT"
    ],
    "content": "$(x-1)^6$의 전개식으로 옳은 것을 고르시오.",
    "choices": [
      "$x^6 + 6x^5 + 15x^4 + 20x^3 + 15x^2 + 6x + 1$",
      "$x^6 - 6x^5 + 15x^4 - 20x^3 + 15x^2 - 6x + 1$",
      "$x^6 + 6x^5 + 12x^4 + 18x^3 + 12x^2 + 6x + 1$",
      "$x^6 - 6x^5 + 12x^4 - 18x^3 + 12x^2 - 6x + 1$",
      "$x^6 - 6x^5 - 15x^4 - 20x^3 - 15x^2 - 6x - 1$"
    ],
    "answer": "②",
    "solution": "이항정리에 의해 $(x-1)^6$의 계수는 ${}_6\\mathrm{C}_0, -{}_6\\mathrm{C}_1, {}_6\\mathrm{C}_2, -{}_6\\mathrm{C}_3, {}_6\\mathrm{C}_4, -{}_6\\mathrm{C}_5, {}_6\\mathrm{C}_6$으로 부호가 교대로 나타난다.\n\n\n$$\\begin{aligned} (x-1)^6 &= x^6 - 6x^5 + 15x^4 - 20x^3 + 15x^2 - 6x + 1 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "이항정리 전개 공식과 부호 규칙을 그대로 확인하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "이항정리로 $(x-1)^6$의 이항계수 $1, 6, 15, 20, 15, 6, 1$과 교대 부호를 확인한다.",
    "decisiveStep": "${}_6\\mathrm{C}_2=15, {}_6\\mathrm{C}_3=20$과 $(-1)^r$의 부호 교대를 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식의 항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리를 이용해 거듭제곱 다항식을 직접 전개하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "다항식",
      "skill": "전개"
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "CC_BINOMIAL_SUM_MINUS_ENDS",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_SUM_MINUS_ENDS"
    ],
    "content": "${}_{37}\\mathrm{C}_{1} + {}_{37}\\mathrm{C}_{2} + {}_{37}\\mathrm{C}_{3} + \\cdots + {}_{37}\\mathrm{C}_{36}$의 값을 구하시오.",
    "choices": [
      "$2^{36}$",
      "$2^{37}$",
      "$2^{37} - 2$",
      "$2^{37} - 1$",
      "$2^{37} - 74$"
    ],
    "answer": "③",
    "solution": "이항계수의 총합 $\\sum_{k=0}^{37} {}_{37}\\mathrm{C}_{k} = 2^{37}$에서 양 끝의 두 항 ${}_{37}\\mathrm{C}_{0} = 1$과 ${}_{37}\\mathrm{C}_{37} = 1$을 뺀다.\n\n\n$$\\begin{aligned} {}_{37}\\mathrm{C}_{1} + {}_{37}\\mathrm{C}_{2} + \\cdots + {}_{37}\\mathrm{C}_{36} &= 2^{37} - ({}_{37}\\mathrm{C}_{0} + {}_{37}\\mathrm{C}_{37}) \\ &= 2^{37} - 2 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "공식 $\\sum_{k=0}^n {}_n\\mathrm{C}_k=2^n$에서 $2$를 빼는 1단계 계산 문항이다.",
    "level": "중",
    "primaryMethod": "전체 이항계수 합 $2^{37}$에서 ${}_{37}\\mathrm{C}_0=1$과 ${}_{37}\\mathrm{C}_{37}=1$을 빼서 $2^{37}-2$를 구한다.",
    "decisiveStep": "양 끝 항 두 개가 빠져 총 $2$를 빼야 함을 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수의 합 공식에서 양 끝 항을 제외하여 계산하는 문항이다."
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
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "CC_POSITIVE_INTEGER_SOLUTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_POSITIVE_INTEGER_SOLUTION"
    ],
    "content": "방정식 $a+b+c+d=11$의 자연수 해의 개수를 구하시오.",
    "choices": [
      "$84$",
      "$96$",
      "$110$",
      "$120$",
      "$165$"
    ],
    "answer": "④",
    "solution": "$a'=a-1, b'=b-1, c'=c-1, d'=d-1$로 치환하면 $a', b', c', d'$는 $0$ 이상의 정수이고 $a'+b'+c'+d' = 11 - 4 = 7$이다.\n\n\n$$\\begin{aligned} {}_4\\mathrm{H}7 &= {}_{4+7-1}\\mathrm{C}_{7} = {}{10}\\mathrm{C}_3 \\ &= \\frac{10\\times 9\\times 8}{3\\times 2\\times 1} = 120 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "자연수 조건을 음이 아닌 정수로 치환한 뒤 중복조합 공식을 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "자연수 해 조건을 $a'=a-1$ 등으로 치환하여 음이 아닌 정수해 $a'+b'+c'+d'=7$의 중복조합 ${}_4\\mathrm{H}_7=120$을 구한다.",
    "decisiveStep": "미지수 $4$개에서 각각 $1$씩 빼 합이 $7$이 됨을 이용해 ${}_{10}\\mathrm{C}_3=120$을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "방정식의 자연수 해의 개수를 중복조합으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "자연수",
      "skill": "정수해"
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "image": "assets/images/24_팔마고_1학기_중간_고2_확률과통계_유사/q10-problem.svg",
    "imageAlt": "가로 5칸, 세로 3칸의 격자 도로망에서 A(0,0), P(2,2), B(5,3)의 위치",
    "imageCaption": "가로 5칸, 세로 3칸의 격자 도로망에서 A(0,0), P(2,2), B(5,3)의 위치",
    "imageSize": "full",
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
    "conceptClusterKey": "CC_GRID_AVOID_POINT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_AVOID_POINT"
    ],
    "content": "가로로 $5$칸, 세로로 $3$칸인 직사각형 격자 도로망에서 이웃한 격자점 사이에 모두 도로가 있다. 오른쪽과 위쪽을 좌표의 양의 방향으로 잡을 때, 점 $A(0,0)$에서 점 $B(5,3)$까지 이동하되 점 $P(2,2)$를 지나지 않는 최단 경로의 수를 구하시오.",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "가로 $5$칸, 세로 $3$칸의 도로망에서 $\\mathrm{A}(0,0)$에서 $\\mathrm{B}(5,3)$까지 가는 전체 최단 경로는 ${}_8\\mathrm{C}_3 = 56$가지이다. $\\mathrm{P}(2,2)$를 거치는 최단 경로는 $\\mathrm{A}\\to\\mathrm{P}$가 ${}_4\\mathrm{C}_2 = 6$가지, $\\mathrm{P}\\to\\mathrm{B}$가 ${}_4\\mathrm{C}_1 = 4$가지이므로 $6\\times 4 = 24$가지이다.\n\n\n$$\\begin{aligned} 56 - 24 &= 32 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "capability": "lattice-path-figure-v1",
      "lattice": {
        "grid": {
          "cols": 5,
          "rows": 3
        },
        "points": {
          "A": [
            0,
            0
          ],
          "P": [
            2,
            2
          ],
          "B": [
            5,
            3
          ]
        },
        "from": "A",
        "to": "B",
        "counts": false
      },
      "caption": "가로 5칸, 세로 3칸의 격자 도로망에서 A(0,0), P(2,2), B(5,3)의 위치",
      "sourceConditions": [
        "가로 5칸, 세로 3칸 격자 도로망",
        "A에서 P를 지나지 않고 B까지 최단 경로"
      ],
      "newVisualInformation": [
        "격자 위 점 A, P, B의 위치"
      ],
      "status": "ADD"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 수식 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 최단 경로에서 경유 경로의 곱을 한 번 빼면 바로 답이 나온다.",
    "level": "중",
    "primaryMethod": "전체 최단 경로 ${}_8\\mathrm{C}_3=56$에서 $\\mathrm{P}(2,2)$를 지나는 경로 ${}_4\\mathrm{C}_2\\times {}_4\\mathrm{C}_1=24$를 여사건으로 뺀다.",
    "decisiveStep": "$\\mathrm{A}\\to\\mathrm{P}$와 $\\mathrm{P}\\to\\mathrm{B}$의 곱 $24$를 전체 $56$에서 빼 $32$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 교차점을 지나지 않는 격자 최단 경로를 여사건으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "최단경로",
      "concept": "여사건",
      "skill": "조합"
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CLUB_ASSIGNMENT_REPEATED_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CLUB_ASSIGNMENT_REPEATED_PERM"
    ],
    "content": "로봇 동아리, 미술 동아리, 과학 동아리, 음악 동아리가 있다. 이들은 모두 같은 시간에 운영되어 한 학생이 여러 개의 동아리에 가입할 수는 없다. $7$명의 학생이 동아리에 가입하는 경우의 수를 구하시오. (단, 동아리에 가입하지 않는 학생은 없다.)",
    "choices": [
      "${}_4\\Pi_7$",
      "${}_4\\mathrm{H}_7$",
      "${}_7\\mathrm{P}_4$",
      "${}_7\\mathrm{C}_4$",
      "$4! \\times 7!$"
    ],
    "answer": "①",
    "solution": "$7$명의 학생이 각각 $4$개의 동아리 중에서 중복을 허락하여 하나를 선택하므로 경우의 수는 $4^7 = {}_4\\Pi_7$이다.\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "$n$과 $r$의 순서를 헷갈리지 않고 중복순열 기호로 바로 나타내면 된다.",
    "level": "중",
    "primaryMethod": "서로 다른 $7$명의 학생이 $4$개 동아리 중 하나씩을 선택하는 중복순열 ${}_4\\Pi_7$로 표현한다.",
    "decisiveStep": "선택하는 주체(학생 $7$명)와 선택 대상(동아리 $4$개)을 구분해 ${}_4\\Pi_7$임을 판별한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복순열의 기호 ${}_n\\Pi_r$을 실생활 상황에 대응시키는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "함수",
      "skill": "순열"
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_TWO_BINOMIAL_COEFF_SUM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_TWO_BINOMIAL_COEFF_SUM"
    ],
    "content": "$(1-x^2)^5$의 전개식에서 $x^4$의 계수를 $a$, $(1-x)(1+x)^5$의 전개식에서 $x^2$의 계수를 $b$라고 할 때, $a+b$의 값을 구하시오.",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$20$",
      "$25$"
    ],
    "answer": "②",
    "solution": "$(1-x^2)^5$의 전개식에서 $x^4 = (x^2)^2$의 계수는 $a = {}_5\\mathrm{C}_2 (-1)^2 = 10$이다. $(1-x)(1+x)^5$의 전개식에서 $x^2$의 계수는 $1 \\cdot {}_5\\mathrm{C}_2 - 1 \\cdot {}_5\\mathrm{C}_1 = 10 - 5 = 5$이므로 $b=5$이다.\n\n\n$$\\begin{aligned} a + b &= 10 + 5 = 15 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "일차식과 이항식의 곱에서 두 항이 결합해 특정 차수를 만드는 계수를 정확히 합산해야 한다.",
    "level": "중",
    "primaryMethod": "$(1-x^2)^5$의 $x^4$ 계수 $a=10$과 $(1-x)(1+x)^5$의 $x^2$ 계수 $b={}_5\\mathrm{C}_2-{}_5\\mathrm{C}_1=5$를 구해 합한다.",
    "decisiveStep": "$(1-x)(1+x)^5$에서 $1\\cdot x^2$ 항과 $(-x)\\cdot x^1$ 항 두 곳에서 $x^2$가 나옴을 반영해 $b=5$를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "두 다항식 전개식의 특정 항 계수를 각각 구하여 합산하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "다항식",
      "skill": "계수"
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "CC_PASSWORD_REPEATED_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_PASSWORD_REPEATED_PERM"
    ],
    "content": "$\\square$에는 알파벳 $\\mathrm{A \\sim D}$를, $\\bigcirc$에는 숫자 $0 \\sim 9$를 대입하여 $6$자리 비밀번호 $\\square\\square\\square\\bigcirc\\bigcirc\\bigcirc$를 생성하는 방법의 수를 구하시오. (단, 사용한 문자나 숫자를 재사용할 수 있다.)",
    "choices": [
      "$16000$",
      "$32000$",
      "$64000$",
      "$128000$",
      "$256000$"
    ],
    "answer": "③",
    "solution": "앞 $3$자리는 각각 $\\mathrm{A, B, C, D}$ 중 $4$가지씩 가능하므로 $4^3 = 64$가지이고, 뒤 $3$자리는 각각 $0 \\sim 9$ 중 $10$가지씩 가능하므로 $10^3 = 1000$가지이다.\n\n\n$$\\begin{aligned} 4^3 \\times 10^3 &= 64 \\times 1000 = 64000 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "각 자리의 가짓수를 그대로 거듭제곱하여 곱하면 된다.",
    "level": "중",
    "primaryMethod": "문자 구역 $3$자리의 중복순열 $4^3$과 숫자 구역 $3$자리의 중복순열 $10^3$을 곱의 법칙으로 곱한다.",
    "decisiveStep": "$4^3=64$와 $10^3=1000$을 곱해 $64000$을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "서로 다른 두 문자 집합의 중복순열을 곱하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "곱의법칙",
      "skill": "순열"
    },
    "hold": ""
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
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_MENU_ORDER_REPEATED_COMB",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MENU_ORDER_REPEATED_COMB"
    ],
    "content": "$5$종류의 메뉴 ‘김밥, 라면, 떡볶이, 순대, 튀김’을 파는 분식점에서 $4$개의 음식을 주문하는 경우의 수를 구하시오.",
    "choices": [
      "$35$",
      "$56$",
      "$65$",
      "$70$",
      "$84$"
    ],
    "answer": "④",
    "solution": "$5$종류의 메뉴에서 중복을 허락하여 순서 없이 $4$개를 주문하는 경우의 수는 ${}_5\\mathrm{H}_4$이다.\n\n\n$$\\begin{aligned} {}_5\\mathrm{H}4 &= {}{5+4-1}\\mathrm{C}_4 = {}_8\\mathrm{C}_4 \\ &= \\frac{8\\times 7\\times 6\\times 5}{4\\times 3\\times 2\\times 1} = 70 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "전형적인 중복조합 문장제에 ${}_5\\mathrm{H}_4$를 바로 대입하면 된다.",
    "level": "하",
    "primaryMethod": "$5$종류에서 중복을 허용해 $4$개를 택하는 중복조합 ${}_5\\mathrm{H}_4={}_8\\mathrm{C}_4=70$을 계산한다.",
    "decisiveStep": "주문 순서가 무관하므로 중복조합 ${}_5\\mathrm{H}_4$를 적용한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "메뉴 주문 상황을 중복조합으로 모델링하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "조합",
      "skill": "분배"
    },
    "hold": ""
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_PASCAL_IDENTITY_TWICE",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_PASCAL_IDENTITY_TWICE"
    ],
    "content": "$({}_7\\mathrm{C}_2 + {}_7\\mathrm{C}_3) + ({}_7\\mathrm{C}_3 + {}_7\\mathrm{C}_4)$을 계산한 값과 같은 것을 구하시오.",
    "choices": [
      "${}_7\\mathrm{C}_5$",
      "${}_8\\mathrm{C}_4$",
      "${}_8\\mathrm{C}_5$",
      "${}_9\\mathrm{C}_3$",
      "${}_9\\mathrm{C}_4$"
    ],
    "answer": "⑤",
    "solution": "파스칼의 삼각형 성질 ${}n\\mathrm{C}r + {}n\\mathrm{C}{r+1} = {}_{n+1}\\mathrm{C}_{r+1}$을 두 번 적용한다.\n\n\n$$\\begin{aligned} ({}_7\\mathrm{C}_2 + {}_7\\mathrm{C}_3) + ({}_7\\mathrm{C}_3 + {}_7\\mathrm{C}_4) &= {}_8\\mathrm{C}_3 + {}_8\\mathrm{C}_4 \\ &= {}_9\\mathrm{C}_4 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "파스칼 항등식을 2단계 연속 적용하면 식이 하나로 정리된다.",
    "level": "중",
    "primaryMethod": "파스칼 항등식 ${}_n\\mathrm{C}_r+{}_n\\mathrm{C}_{r+1}={}_{n+1}\\mathrm{C}_{r+1}$을 두 괄호와 결과 합에 연달아 적용해 ${}_9\\mathrm{C}_4$를 얻는다.",
    "decisiveStep": "${}_8\\mathrm{C}_3+{}_8\\mathrm{C}_4={}_9\\mathrm{C}_4$로 한 번 더 축약한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "파스칼의 삼각형 조합 항등식을 연쇄 적용하는 문항이다."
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
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "CC_INCLUDE_EXCLUDE_REPEATED_COMB",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_INCLUDE_EXCLUDE_REPEATED_COMB"
    ],
    "content": "민트 초코칩과 바닐라를 포함한 $9$가지 맛의 아이스크림 중에서 $5$개를 골라 담아 구매하려고 한다. 민트 초코칩은 담지 않고, 바닐라는 반드시 담도록 구매하는 방법의 수를 구하시오. (단, 담는 순서는 고려하지 않으며, 같은 맛을 여러 번 담을 수 있다.)",
    "choices": [
      "$330$",
      "$210$",
      "$252$",
      "$462$",
      "$495$"
    ],
    "answer": "①",
    "solution": "민트 초코칩을 제외하면 선택 가능한 맛은 $8$가지이고, 바닐라를 $1$개 먼저 담으면 남은 $4$개는 $8$가지 맛 중에서 중복을 허락하여 고르면 된다.\n\n\n$$\\begin{aligned} {}_8\\mathrm{H}4 &= {}_{8+4-1}\\mathrm{C}_{4} = {}{11}\\mathrm{C}_4 \\ &= \\frac{11\\times 10\\times 9\\times 8}{4\\times 3\\times 2\\times 1} = 330 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "선택 후보 수와 선택 개수를 조건에 맞게 동시에 줄여 중복조합을 적용해야 한다.",
    "level": "중",
    "primaryMethod": "제외할 $1$가지 맛을 뺀 $8$가지 맛에서 필수 맛 $1$개를 먼저 담고 남은 $4$개를 고르는 ${}_8\\mathrm{H}_4=330$을 계산한다.",
    "decisiveStep": "후보 종류 수를 $8$로, 추가 선택 개수를 $4$로 동시에 조정해 ${}_{11}\\mathrm{C}_4=330$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "특정 원소의 포함·배제 조건이 붙은 중복조합 선택 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "최솟값",
      "skill": "조합"
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 5.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_RECTANGLE_TABLE_DIFF_SIDE",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_RECTANGLE_TABLE_DIFF_SIDE"
    ],
    "content": "철수와 영희를 포함한 $10$명이 긴 변에 $4$명씩, 짧은 변에 $1$명씩 앉을 수 있는 직사각형 탁자에 둘러앉아 식사를 하려고 한다. 철수와 영희가 탁자의 같은 변에 앉지 않는 경우의 수는 $k \\times 8!$이다. 자연수 $k$의 값을 구하시오. (단, 회전하여 일치하는 경우는 같은 것으로 본다.)",
    "choices": [
      "$28$",
      "$33$",
      "$36$",
      "$40$",
      "$44$"
    ],
    "answer": "②",
    "solution": "고정된 직사각형 탁자의 $10$자리 중 철수와 영희가 앉을 자리의 순서쌍은 $10 \\times 9 = 90$가지이다. 두 사람이 같은 변에 앉는 경우는 두 긴 변($4$자리씩)에서만 가능하므로 $2 \\times (4 \\times 3) = 24$가지이다. 따라서 서로 다른 변에 앉는 자리 쌍은 $90 - 24 = 66$가지이고, 나머지 $8$명을 배치한 뒤 $180^\\circ$ 회전 대칭 $2$로 나누면\n\n\n$$\\begin{aligned} \\frac{66 \\times 8!}{2} &= 33 \\times 8! \\end{aligned}$$\n\n\n이므로 $k = 33$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "자리 쌍 여사건, 나머지 인원 배열, 직사각형 $180^\\circ$ 회전 대칭 나누기를 결합해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "전체 자리 쌍 $90$에서 긴 변에 함께 앉는 $24$가지를 뺀 $66$가지에 $8!$을 곱하고 직사각형 회전 대칭 $2$로 나눈다.",
    "decisiveStep": "짧은 변($1$자리)에서는 같은 변 착석이 불가능하므로 긴 변 두 곳의 $2\\times 4\\times 3=24$만 제외해 $\\frac{66}{2}=33$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "직사각형 탁자 원순열에서 두 사람이 같은 변에 앉지 않을 조건을 여사건으로 푸는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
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
    "score": 5.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_MODULAR_POWER_BINOMIAL_SUM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_MODULAR_POWER_BINOMIAL_SUM"
    ],
    "content": "음이 아닌 정수 $k$에 대해, $2^k$를 $11$로 나눈 나머지를 $a_k$라고 하자. ${}_{11}\\mathrm{C}_{a_0} + {}_{11}\\mathrm{C}_{a_1} + {}_{11}\\mathrm{C}_{a_2} + {}_{11}\\mathrm{C}_{a_3} + {}_{11}\\mathrm{C}_{a_4} + {}_{11}\\mathrm{C}_{a_5}$의 값을 구하시오.",
    "choices": [
      "$2^{10}$",
      "$2^{10} - 1$",
      "$2^{10} + 10$",
      "$2^{10} + 11$",
      "$2^{10} + 12$"
    ],
    "answer": "③",
    "solution": "$k=0, 1, 2, 3, 4, 5$일 때 $2^k$를 $11$로 나눈 나머지 $a_k$를 구하면 각각 $1, 2, 4, 8, 5, 10$이다. ${}_{11}\\mathrm{C}_{r} = {}_{11}\\mathrm{C}_{11-r}$을 이용하면 ${}_{11}\\mathrm{C}_{8} = {}_{11}\\mathrm{C}_{3}$이고 ${}_{11}\\mathrm{C}_{10} = {}_{11}\\mathrm{C}_1$이므로\n\n\n$$\\begin{aligned} \\sum_{k=0}^{5} {}_{11}\\mathrm{C}_{a_k} &= \\left({}_{11}\\mathrm{C}_{1} + {}_{11}\\mathrm{C}_{2} + {}_{11}\\mathrm{C}_{3} + {}_{11}\\mathrm{C}_{4} + {}_{11}\\mathrm{C}_{5}\\right) + {}_{11}\\mathrm{C}_{1} \\ &= \\left(2^{10} - {}{11}\\mathrm{C}_0\\right) + 11 = (2^{10} - 1) + 11 = 2^{10} + 10 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "거듭제곱의 나머지를 모두 구한 뒤 이항계수 대칭성과 반쪽 합 공식으로 식을 재구성해야 한다.",
    "level": "상",
    "primaryMethod": "나머지 $1,2,4,8,5,10$을 대칭성으로 $1,2,4,3,5,1$로 바꾼 뒤 전반부 합 $2^{10}-1$에 ${}_{11}\\mathrm{C}_1=11$을 더한다.",
    "decisiveStep": "$2^3\\equiv 8\\to 3$과 $2^5\\equiv 10\\to 1$을 조합 대칭성으로 변환해 $2^{10}-1+11$을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "나머지 수열과 이항계수의 대칭성을 결합해 합을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "나머지",
      "skill": "대칭성"
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_EQUAL_COEFF_AND_SUM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_EQUAL_COEFF_AND_SUM"
    ],
    "content": "[서답형(서술형) 1] $(3+x)^n$의 전개식에서 $x$의 계수와 $x^2$의 계수가 같게 되는 자연수 $n$에 대하여, $(1+x)^{2n}$의 전개식의 모든 계수의 합을 풀이과정과 함께 구하시오.",
    "choices": [],
    "answer": "16384",
    "solution": "$(3+x)^n$의 전개식에서 $x$의 계수는 ${}_n\\mathrm{C}_1 \\cdot 3^{n-1} = n\\cdot 3^{n-1}$이고, $x^2$의 계수는 ${}_n\\mathrm{C}_2 \\cdot 3^{n-2}$이다.\n\n\n$$\\begin{aligned} n \\cdot 3^{n-1} &= \\frac{n(n-1)}{2} \\cdot 3^{n-2} \\ 3 &= \\frac{n-1}{2} \\implies n = 7 \\end{aligned}$$\n\n\n따라서 $(1+x)^{2n} = (1+x)^{14}$의 전개식의 모든 계수의 합은 $x=1$을 대입한 $2^{14} = 16384$이다.",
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
    "difficultyReason": "계수 방정식으로 $n$을 구하고 다시 이항계수 합 공식을 적용하는 2단계 서술형이다.",
    "level": "중",
    "primaryMethod": "$x$와 $x^2$의 계수 등식에서 $n=7$을 구한 뒤 $(1+x)^{14}$에 $x=1$을 대입해 계수 합 $16384$를 구한다.",
    "decisiveStep": "$n\\cdot 3^{n-1}=\\binom{n}{2}3^{n-2}$에서 $n=7$을 얻고 $2^{14}=16384$를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항계수 등식으로 차수 $n$을 결정하고 계수의 총합을 구하는 서술형 문항이다."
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
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_PASCAL_THREE_SUMS_ORDER",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_PASCAL_THREE_SUMS_ORDER"
    ],
    "content": "[서답형(서술형) 2] 다음을 읽고 물음에 답하시오.\n\n\n갑: 나는 파스칼의 삼각형에서 같은 직선상의 $8$개의 연속된 수 ${}_2\\mathrm{C}_2, {}_3\\mathrm{C}_2, {}_4\\mathrm{C}_2, \\cdots, {}_9\\mathrm{C}_2$를 더했어. 을: 나는 파스칼의 삼각형에서 같은 직선상의 $6$개의 연속된 수 ${}_3\\mathrm{C}_0, {}_4\\mathrm{C}_1, {}_5\\mathrm{C}_2, \\cdots, {}_8\\mathrm{C}_5$를 더했어. 병: 나는 파스칼의 삼각형에서 같은 직선상의 $8$개의 연속된 수 ${}_7\\mathrm{C}_0, {}_7\\mathrm{C}_1, {}_7\\mathrm{C}_2, \\cdots, {}_7\\mathrm{C}_7$을 더했어.\n\n\n갑, 을, 병이 구한 값을 각각 $A, B, C$라 할 때, 각각의 값을 풀이과정과 함께 구하고 $A, B, C$의 대소를 바르게 비교하시오.",
    "choices": [],
    "answer": "A=120, B=126, C=128; A<B<C",
    "solution": "파스칼의 삼각형(하키스틱 항등식)과 이항정리를 각각 적용하면\n\n\n$$\\begin{aligned} A &= \\sum_{r=2}^{9} {}r\\mathrm{C}2 = {}_{10}\\mathrm{C}_{3} = 120 \\ B &= \\sum{r=0}^{5} {}{r+3}\\mathrm{C}_r = {}_9\\mathrm{C}_5 = {}_9\\mathrm{C}4 = 126 \\ C &= \\sum{r=0}^{7} {}_7\\mathrm{C}_r = 2^7 = 128 \\end{aligned}$$\n\n\n따라서 $A=120$, $B=126$, $C=128$이고 대소 관계는 $A < B < C$이다.",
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
    "difficultyReason": "서로 다른 세 방향의 파스칼 삼각형 합 공식을 각각 적용하고 계산해 비교해야 한다.",
    "level": "중",
    "primaryMethod": "갑, 을의 대각선 합에 하키스틱 항등식을, 병의 가로줄 합에 이항계수 총합 공식을 적용해 $120, 126, 128$을 비교한다.",
    "decisiveStep": "두 방향의 하키스틱 항등식 결과 ${}_{10}\\mathrm{C}_3=120$과 ${}_9\\mathrm{C}_5=126$을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "파스칼 삼각형의 세 가지 합 성질을 모두 계산해 대소를 비교하는 서술형 문항이다."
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
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "CC_THREE_FUNCTION_COUNTS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_THREE_FUNCTION_COUNTS"
    ],
    "content": "[서답형(서술형) 3] (가)~(다)는 두 집합 $X={a, b, c, d}$, $Y={1, 2, 3, 4, 5, 6}$에 대하여 자연수 $n_1, n_2, n_3$를 설명한 것이다. $n_1$의 값을 구하고, $n_2, n_3$의 값을 각각 풀이과정과 함께 구하시오.\n\n\n(가) $n_1$은 함수 $f : X \\to Y$의 개수이다. (나) $n_2$는 $f(a) \\times f(b)$의 값이 홀수가 되는 함수 $f : X \\to Y$의 개수이다. (다) $n_3$는 $f(x)=f(y)$를 만족하는 $X$의 서로 다른 어떤 두 원소 $x, y$가 존재하는 함수 $f : X \\to Y$의 개수이다.",
    "choices": [],
    "answer": "n_1=1296, n_2=324, n_3=936",
    "solution": "(가) 전체 함수의 개수는 $n_1 = 6^4 = 1296$이다. (나) $f(a)\\times f(b)$가 홀수이려면 $f(a), f(b)$가 모두 홀수 ${1, 3, 5}$ 중 하나여야 하고 $f(c), f(d)$는 자유이므로 $n_2 = 3^2 \\times 6^2 = 9 \\times 36 = 324$이다. (다) 조건을 만족하는 함수는 일대일함수가 아닌 함수이므로, 전체 함수에서 일대일함수 ${}_6\\mathrm{P}_4 = 6\\times 5\\times 4\\times 3 = 360$을 빼면\n\n\n$$\\begin{aligned} n_3 &= 1296 - 360 = 936 \\end{aligned}$$\n\n\n따라서 $n_1=1296$, $n_2=324$, $n_3=936$이다.",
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
    "difficultyReason": "세 조건에 따라 중복순열과 순열의 여사건을 각각 구분해 계산해야 한다.",
    "level": "중",
    "primaryMethod": "전체 함수 $6^4=1296$, 홀수 곱 $3^2\\times 6^2=324$, 일대일함수의 여사건 $1296-{}_6\\mathrm{P}_4=936$을 각각 구한다.",
    "decisiveStep": "(다)의 조건이 '일대일함수가 아님'을 파악해 $6^4-{}_6\\mathrm{P}_4=936$을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복순열, 홀수 조건 함수, 비일대일함수의 개수를 단계적으로 묻는 FAMILY_ACTIVE 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "함수",
      "concept": "중복순열",
      "skill": "여사건"
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_MIXED_BOX_DISTRIBUTION_3PARTS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MIXED_BOX_DISTRIBUTION_3PARTS"
    ],
    "content": "[서답형(서술형) 4] 서로 다른 상자 $\\mathrm{A, B, C}$에 서로 다른 초콜릿 $3$개와 똑같은 사탕 $3$개를 담으려고 한다. 담는 순서는 고려하지 않고 담긴 결과만을 생각할 때, 다음 물음에 답하시오. [총 6점]\n\n\n1. 초콜릿과 사탕을 자유롭게 상자에 담는 경우의 수를 풀이과정과 함께 구하시오. (단, 빈 상자가 있어도 된다.) [1점]\n2. 각 상자에 초콜릿과 사탕 상관없이 $2$개씩 들어가도록 담는 경우의 수를 풀이과정과 함께 구하시오. [2점]\n3. 빈 상자가 없도록 담는 경우의 수를 풀이과정과 함께 구하시오. [3점]",
    "choices": [],
    "answer": "1. 270, 2) 24, 3) 177",
    "solution": "1. 초콜릿 $3$개를 담는 방법은 $3^3 = 27$가지, 사탕 $3$개를 담는 방법은 ${}_3\\mathrm{H}_3 = {}_5\\mathrm{C}_2 = 10$가지이므로 $27 \\times 10 = 270$가지이다.\n\n\n2. 세 상자에 들어가는 초콜릿 개수의 분할 유형에 따라 사탕 배치가 하나로 정해진다.\n\n\n* 초콜릿 $(3, 0, 0)$형: 한 상자에 $3$개가 들어가므로 $2$개씩 담기 불가능($0$가지).\n* 초콜릿 $(2, 1, 0)$형: $2$개, $1$개, $0$개 상자를 정하는 순열 $3! = 6$가지마다 초콜릿 배정이 ${}_3\\mathrm{C}_2 = 3$가지이므로 $6 \\times 3 = 18$가지(사탕은 자동으로 $0, 1, 2$개).\n* 초콜릿 $(1, 1, 1)$형: 초콜릿 배정이 $3! = 6$가지(사탕은 자동으로 $1, 1, 1$개). 따라서 $18 + 6 = 24$가지이다.\n3. 포함·배제 원리를 적용한다. 정해진 한 상자가 비는 경우는 $2^3 \\times {}_2\\mathrm{H}_3 = 8 \\times 4 = 32$가지이고, 정해진 두 상자가 비는 경우는 $1^3 \\times {}_1\\mathrm{H}_3 = 1$가지이다.\n\n\n$$\\begin{aligned} 270 - {}_3\\mathrm{C}_1 \\times 32 + {}_3\\mathrm{C}_2 \\times 1 &= 270 - 96 + 3 = 177 \\end{aligned}$$\n\n\n따라서 1) $270$, 2) $24$, 3) $177$이다.",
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
    "difficultyReason": "세 개의 하위 문항에서 중복순열·중복조합, 개수 분할, 포함·배제 원리를 모두 적용해야 하는 상 난도 서술형이다.",
    "level": "상",
    "primaryMethod": "자유 분배 $3^3\\cdot{}_3\\mathrm{H}_3=270$, 각 $2$개씩 분배는 초콜릿 $(2,1,0),(1,1,1)$ 분할 합 $24$, 빈 상자 없음은 포함·배제 $270-96+3=177$로 구한다.",
    "decisiveStep": "3)에서 두 상자가 비는 중복 차감 $3\\times 1=3$을 포함·배제로 다시 더해 $177$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "서로 다른 물건과 같은 물건을 상자에 분배하며 개수 제한과 빈 상자 금지 조건을 묻는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "분배",
      "skill": "여사건"
    },
    "hold": ""
  }
];
