/* 24_순천여고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "24_순천여고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "24_순천여고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "24_순천여고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/24_순천여고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 23,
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
    "score": 3.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_COUNTING_VALUE_COMPARISON",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_COUNTING_VALUE_COMPARISON"
    ],
    "content": "다음 중 값이 가장 큰 것은?",
    "choices": [
      "${}_6\\mathrm{H}_4$",
      "${}_3\\mathrm{H}_6$",
      "${}_7\\mathrm{C}_3$",
      "${}_5\\mathrm{P}_3$",
      "${}_3\\Pi_4$"
    ],
    "answer": "①",
    "solution": "각 보기의 값을 계산하여 비교하면 다음과 같다.\n\n\n$$\\begin{aligned} \\text{① } {}_6\\mathrm{H}_4 &= {}_9\\mathrm{C}_4 = \\frac{9\\times 8\\times 7\\times 6}{4\\times 3\\times 2\\times 1} = 126 \\ \\text{② } {}_3\\mathrm{H}_6 &= {}_8\\mathrm{C}_6 = {}_8\\mathrm{C}_2 = 28 \\ \\text{③ } {}_7\\mathrm{C}_3 &= \\frac{7\\times 6\\times 5}{3\\times 2\\times 1} = 35 \\ \\text{④ } {}_5\\mathrm{P}_3 &= 5\\times 4\\times 3 = 60 \\ \\text{⑤ } {}_3\\Pi_4 &= 3^4 = 81 \\end{aligned}$$\n\n\n따라서 가장 큰 값은 ①이다.",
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
    "difficultyReason": "기본 공식을 각각 대입해 다섯 수의 대소를 비교하는 기초 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 보기의 중복조합, 조합, 순열, 중복순열을 각각 계산해 최댓값 ${}_6\\mathrm{H}_4=126$을 찾는다.",
    "decisiveStep": "각 기호의 정의를 정확히 적용해 ${}_9\\mathrm{C}_4=126$이 $81$보다 큼을 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "여러 경우의 수 연산 기호의 값을 계산하여 크기를 비교하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "순열",
      "skill": "중복순열"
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_SELECT_AND_ADJACENT_CIRCULAR",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SELECT_AND_ADJACENT_CIRCULAR"
    ],
    "content": "두 학생 $A, B$를 포함한 $8$명의 학생이 있다. 이 $8$명의 학생 중에서 $A, B$를 포함하여 $6$명의 학생을 선택 후, 이 $6$명의 학생을 모두 원 모양의 탁자에 일정한 간격으로 둘러앉게 할 때, $A$와 $B$가 이웃하도록 앉는 경우의 수는? (단, 회전하여 일치하는 배치는 같은 것으로 본다.)",
    "choices": [
      "$600$",
      "$720$",
      "$660$",
      "$780$",
      "$840$"
    ],
    "answer": "②",
    "solution": "$A, B$를 제외한 $6$명 중 $4$명을 선택하는 경우의 수는 ${}_6\\mathrm{C}_4 = {}_6\\mathrm{C}_2 = 15$이다. 선택한 $6$명 중 $A, B$를 한 묶음으로 보면 $5$개 단위의 원순열 $(5-1)!$가지에 묶음 내부 순서 $2!$가지를 곱한다.\n\n\n$$\\begin{aligned} {}_6\\mathrm{C}_4 \\times 4! \\times 2! &= 15 \\times 24 \\times 2 = 720 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "인원 선발 조합과 이웃 묶음 원순열을 순서대로 곱하면 된다.",
    "level": "중",
    "primaryMethod": "$A,B$ 외 $6$명 중 $4$명을 ${}_6\\mathrm{C}_4$로 뽑은 뒤 $A,B$를 묶어 $5$단위 원순열 $4!\\times 2!$을 곱한다.",
    "decisiveStep": "조합 선택 ${}_6\\mathrm{C}_4=15$와 묶음 원순열 $4!\\times 2!=48$을 곱해 $720$을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "조합 선택과 이웃 조건 원순열을 결합한 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "조합",
      "skill": "이웃"
    },
    "hold": ""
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
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_ORDERED_AND_ADJACENT_WORD",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_ORDERED_AND_ADJACENT_WORD"
    ],
    "content": "$9$개의 알파벳 $C, O, M, M, U, N, I, T, Y$를 다음 조건에 맞도록 모두 일렬로 나열하는 경우의 수는?\n\n\n(가) $C$는 $N$보다 왼쪽에 위치한다. (나) $T$는 $N$보다 오른쪽에 위치한다. (다) $O$와 $U$는 항상 이웃한다.",
    "choices": [
      "$5720$",
      "$6220$",
      "$6720$",
      "$7220$",
      "$7720$"
    ],
    "answer": "③",
    "solution": "$O$와 $U$를 한 묶음으로 보면 $OU$ 묶음과 나머지 $7$개 문자($M$이 $2$개 포함)의 총 $8$개 대상을 일렬로 배열해야 한다. 이때 조건 (가), (나)에 의해 $C, N, T$의 상대적 순서는 $C \\to N \\to T$로 고정되므로 같은 것으로 취급해 $3!$으로 나눈다.\n\n\n$$\\begin{aligned} \\frac{8!}{2!,3!} \\times 2! &= \\frac{40320}{6} = 6720 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "이웃 묶음, 중복 문자, 상대적 순서 고정의 세 가지 제약을 동시에 수식에 반영해야 한다.",
    "level": "상",
    "primaryMethod": "$O,U$를 한 묶음으로 묶고 $C,N,T$의 순서를 고정해 $\\frac{8!}{2!3!}\\times 2!=6720$을 계산한다.",
    "decisiveStep": "같은 문자 $M$($2$개)과 순서 고정 문자 $C,N,T$($3$개)의 분모 $2!3!$을 묶음 내부 순서 $2!$과 함께 정확히 처리한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "이웃 조건, 같은 것이 있는 순열, 순서 고정 조건이 결합된 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "이웃",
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_NONADJACENT_IDENTICAL_INSERTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_NONADJACENT_IDENTICAL_INSERTION"
    ],
    "content": "$a, a, a, b, b, c, c$의 $7$개의 문자를 일렬로 배열할 때, $a$ 문자는 이웃하지 않는 경우의 수는?",
    "choices": [
      "$48$",
      "$54$",
      "$56$",
      "$60$",
      "$64$"
    ],
    "answer": "④",
    "solution": "먼저 $b, b, c, c$의 $4$개 문자를 일렬로 배열하는 경우의 수는 $\\frac{4!}{2!,2!} = 6$이다. 이 배열의 양 끝과 문자 사이를 합친 $5$개의 빈자리 중 $3$곳을 골라 $a$를 하나씩 놓으면 $a$가 이웃하지 않는다.\n\n\n$$\\begin{aligned} 6 \\times {}_5\\mathrm{C}_3 &= 6 \\times 10 = 60 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "나머지 문자 배열과 빈자리 조합 선택 두 단계를 결합해야 한다.",
    "level": "중",
    "primaryMethod": "$b,b,c,c$를 먼저 $\\frac{4!}{2!2!}=6$가지로 배열한 뒤 $5$개의 사이·양끝 자리 중 $3$곳에 $a$를 끼워 넣어 $6\\times {}_{5}\\mathrm{C}_3=60$을 구한다.",
    "decisiveStep": "같은 문자 $a$ $3$개를 서로 다른 $5$개의 빈자리에 넣는 방법이 순열이 아니라 조합 ${}_5\\mathrm{C}_3$임을 적용한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "같은 것이 있는 순열에서 특정 문자가 이웃하지 않게 끼워 넣는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "조합",
      "skill": "이웃"
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_CONSTANT_TERM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_CONSTANT_TERM"
    ],
    "content": "$\\left(x^2-\\dfrac{3}{x}\\right)^6$의 전개식에서 상수항은?",
    "choices": [
      "$810$",
      "$945$",
      "$1080$",
      "$1145$",
      "$1215$"
    ],
    "answer": "⑤",
    "solution": "일반항에서 $-\\frac{3}{x}$을 $k$번, $x^2$을 $6-k$번 선택하면 $x$의 지수는 $2(6-k)-k = 12-3k$이다. 상수항이 되려면 $12-3k=0$, 즉 $k=4$이어야 한다.\n\n\n$$\\begin{aligned} {}_6\\mathrm{C}_4 (-3)^4 &= 15 \\times 81 = 1215 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "일반항의 지수 방정식 $12-3k=0$을 풀어 계수를 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "일반항 ${}_6\\mathrm{C}_k (x^2)^{6-k}(-3/x)^k$의 차수 $12-3k=0$에서 $k=4$를 구해 상수항 $1215$를 계산한다.",
    "decisiveStep": "$k=4$일 때 $(-3)^4=81$의 부호와 지수를 정확히 계산해 $15\\times 81=1215$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식의 일반항에서 상수항의 차수 조건을 만족하는 항을 구하는 문항이다."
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
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "CC_MIXED_DISTINCT_IDENTICAL_DIST",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MIXED_DISTINCT_IDENTICAL_DIST"
    ],
    "content": "서로 다른 종류의 사탕 $5$개와 같은 종류의 쿠키 $5$개를 다음의 조건에 맞추어 $A, B, C$ 세 사람에게 남김없이 나누어 줄 수 있는 경우의 수는?\n\n\n(가) 사탕을 한 개도 못 받은 사람이 있을 수 있다. (나) 세 사람이 적어도 한 개씩 쿠키를 받는다.",
    "choices": [
      "$1458$",
      "$1215$",
      "$1320$",
      "$1512$",
      "$1620$"
    ],
    "answer": "①",
    "solution": "서로 다른 사탕 $5$개를 $3$명에게 나누어 주는 경우의 수는 중복순열 ${}_3\\Pi_5 = 3^5 = 243$이다. 같은 종류의 쿠키 $5$개를 $3$명에게 적어도 $1$개씩 나누어 주는 경우의 수는 먼저 $1$개씩 주고 남은 $2$개를 분배하는 ${}_3\\mathrm{H}_2 = {}_4\\mathrm{C}_2 = 6$이다.\n\n\n$$\\begin{aligned} 3^5 \\times {}_3\\mathrm{H}_2 &= 243 \\times 6 = 1458 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "구별 여부와 하한 조건에 따라 중복순열과 중복조합을 구분해 적용해야 한다.",
    "level": "중",
    "primaryMethod": "서로 다른 사탕 분배는 중복순열 $3^5=243$으로, 같은 쿠키 분배는 하한 $1$개인 중복조합 ${}_3\\mathrm{H}_2=6$으로 구해 곱한다.",
    "decisiveStep": "사탕(구별됨)과 쿠키(구별 안 됨)에 각각 중복순열과 중복조합을 올바르게 대응시켜 $243\\times 6=1458$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "서로 다른 물건과 같은 물건의 분배를 동시에 수행해 곱하는 문항이다."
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
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "CC_MULTINOMIAL_DISTINCT_TERMS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MULTINOMIAL_DISTINCT_TERMS"
    ],
    "content": "$(x+y+z+w)^n$의 전개식에서 서로 다른 항의 개수가 $84$개가 되도록 하는 자연수 $n$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$(x+y+z+w)^n$의 전개식에서 서로 다른 항의 개수는 ${}_4\\mathrm{H}_n = {}_{n+3}\\mathrm{C}_3$이다.\n\n\n$$\\begin{aligned} \\frac{(n+3)(n+2)(n+1)}{6} &= 84 \\ (n+3)(n+2)(n+1) &= 504 = 9\\times 8\\times 7 \\end{aligned}$$\n\n\n따라서 $n+1 = 7$이므로 $n = 6$이다. 그러므로 정답은 ②이다.",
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
    "difficultyReason": "중복조합 공식 ${}_4\\mathrm{H}_n=84$를 세워 조합 방정식을 풀면 된다.",
    "level": "중",
    "primaryMethod": "다항식 $(x+y+z+w)^n$의 서로 다른 항의 개수 ${}_4\\mathrm{H}_n={}_{n+3}\\mathrm{C}_3=84$로부터 자연수 $n=6$을 역산한다.",
    "decisiveStep": "연속된 세 정수의 곱 $(n+3)(n+2)(n+1)=9\\times 8\\times 7$에서 $n=6$을 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "다항식 전개식의 항 개수를 중복조합으로 구해 지수 $n$을 찾는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "다항식",
      "skill": "방정식"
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
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_HOCKEY_STICK_BINOMIAL_SUM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_HOCKEY_STICK_BINOMIAL_SUM"
    ],
    "content": "다항식 $(1+3x)^1 + (1+3x)^2 + \\cdots + (1+3x)^8$의 전개식에서 $x^2$의 계수는?",
    "choices": [
      "$672$",
      "$714$",
      "$756$",
      "$798$",
      "$840$"
    ],
    "answer": "③",
    "solution": "$(1+3x)^k$ ($k \\ge 2$)의 전개식에서 $x^2$의 계수는 ${}_k\\mathrm{C}_2 \\cdot 3^2 = 9,{}_k\\mathrm{C}_2$이다. 파스칼의 삼각형(하키스틱 정리)을 적용하면\n\n\n$$\\begin{aligned} 9\\sum_{k=2}^{8} {}_k\\mathrm{C}_2 &= 9\\left({}_2\\mathrm{C}_2 + {}_3\\mathrm{C}_2 + \\cdots + {}_8\\mathrm{C}_2\\right) \\ &= 9 \\cdot {}_9\\mathrm{C}_3 = 9 \\times 84 = 756 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "이항계수의 합을 파스칼 항등식 하나로 정리하면 간단히 계산된다.",
    "level": "중",
    "primaryMethod": "각 항 $(1+3x)^k$의 $x^2$ 계수 $9{}_k\\mathrm{C}_2$를 $k=2$부터 $8$까지 합산해 하키스틱 항등식 $9{}_9\\mathrm{C}_3=756$을 적용한다.",
    "decisiveStep": "$\\sum_{k=2}^8 {}_k\\mathrm{C}_2 = {}_9\\mathrm{C}_3 = 84$로 단순화한 뒤 $3^2=9$를 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수의 합(파스칼 삼각형 항등식)을 이용해 다항식 합의 계수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "계수",
      "skill": "다항식"
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "CC_SET_PAIR_PARTITION_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SET_PAIR_PARTITION_COUNT"
    ],
    "content": "다음 조건을 만족시키는 집합 $U=\\{1, 2, 3, 4, 5, 6\\}$의 두 부분집합 $A, B$의 모든 순서쌍 $(A, B)$의 개수는?\n\n\n(가) $n(A \\cup B) = 4$ (나) $A \\cap B \\neq \\varnothing$",
    "choices": [
      "$915$",
      "$935$",
      "$955$",
      "$975$",
      "$995$"
    ],
    "answer": "④",
    "solution": "먼저 $U$의 $6$개 원소 중 $A \\cup B$에 속할 $4$개 원소를 고르는 경우의 수는 ${}_6\\mathrm{C}_4 = 15$이다. 고정된 $A \\cup B$의 각 원소는 $A \\setminus B$, $B \\setminus A$, $A \\cap B$의 $3$가지 영역 중 하나에 속한다. $A \\cap B \\ne \\varnothing$이어야 하므로 $4$개 원소 모두 $A \\setminus B$ 또는 $B \\setminus A$에만 속하는 $2^4$가지를 제외하면 $3^4 - 2^4 = 81 - 16 = 65$가지이다.\n\n\n$$\\begin{aligned} 15 \\times 65 &= 975 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "합집합 크기 결정과 교집합 비공집합 여사건 계산 두 단계가 필요하다.",
    "level": "중",
    "primaryMethod": "합집합 원소 $4$개를 ${}_6\\mathrm{C}_4=15$로 선택한 뒤 각 원소의 $3$영역 배정 중 교집합 공집합인 $2^4$를 뺀 $65$를 곱한다.",
    "decisiveStep": "$A\\cap B\\ne\\varnothing$ 조건을 여사건 $3^4-2^4=65$로 처리한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "집합 원소의 영역 배정 중복순열과 조합을 결합한 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "집합",
      "concept": "중복순열",
      "skill": "여사건"
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_SUM_IDENTITIES",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_SUM_IDENTITIES"
    ],
    "content": "다음 <보기> 중에서 ${}_8\\mathrm{C}_1 + {}_8\\mathrm{C}_2 + {}_8\\mathrm{C}_3 + \\cdots + {}_8\\mathrm{C}_8$의 값과 같은 것만을 있는 대로 고른 것은?\n\n\nㄱ. ${}_9\\mathrm{C}_1 + {}_9\\mathrm{C}_3 + {}_9\\mathrm{C}_5 + {}_9\\mathrm{C}_7 + {}_9\\mathrm{C}_9$ ㄴ. ${}_9\\mathrm{C}_2 + {}_9\\mathrm{C}_4 + {}_9\\mathrm{C}_6 + {}_9\\mathrm{C}_8$ ㄷ. ${}_9\\mathrm{C}_1 + {}_9\\mathrm{C}_2 + {}_9\\mathrm{C}_3 + {}_9\\mathrm{C}_4$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "기준값은 $\\sum_{k=1}^{8} {}_8\\mathrm{C}_k = 2^8 - 1 = 255$이다.\n\n\n* ㄱ. ${}_9\\mathrm{C}_1 + {}_9\\mathrm{C}_3 + {}_9\\mathrm{C}_5 + {}_9\\mathrm{C}_7 + {}_9\\mathrm{C}_9 = 2^{9-1} = 2^8 = 256 \\ne 255$ (거짓)\n* ㄴ. $({}_9\\mathrm{C}_0 + {}_9\\mathrm{C}_2 + {}_9\\mathrm{C}_4 + {}_9\\mathrm{C}_6 + {}_9\\mathrm{C}_8) - {}_9\\mathrm{C}_0 = 2^8 - 1 = 255$ (참)\n* ㄷ. ${}_9\\mathrm{C}k = {}9\\mathrm{C}{9-k}$ 대칭성에 의해 $\\sum{k=0}^{4} {}_9\\mathrm{C}_k = \\frac{2^9}{2} = 2^8$이므로 ${}_9\\mathrm{C}_0$을 뺀 값은 $2^8 - 1 = 255$이다. (참)\n\n\n따라서 옳은 것은 ㄴ, ㄷ이다. 그러므로 정답은 ⑤이다.",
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
    "difficultyReason": "세 개의 보기에 대해 이항계수 전체 합, 홀짝 합, 대칭성 공식을 모두 정확히 적용해야 한다.",
    "level": "상",
    "primaryMethod": "기준값 $2^8-1=255$와 각 보기의 홀·짝수 항 합 및 대칭성($2^8$에서 ${}_9\\mathrm{C}_0=1$ 제외)을 비교한다.",
    "decisiveStep": "ㄴ과 ㄷ이 모두 $2^8 - {}_9\\mathrm{C}_0 = 255$임을 이항계수 성질로 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수의 성질과 대칭성을 이용해 합이 같은 식을 판별하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "합의법칙",
      "skill": "대칭성"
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
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_RANGE_SUM_PARITY_FUNCTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_RANGE_SUM_PARITY_FUNCTION"
    ],
    "content": "집합 $X=\\{1, 2, 3\\}$에 대하여 $X$에서 $X$로의 함수 $f$ 중에서 치역의 모든 원소의 합이 짝수가 되는 함수의 개수는?",
    "choices": [
      "$13$",
      "$11$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "치역의 원소 개수에 따라 합이 짝수인 치역을 분류하면 다음과 같다.\n\n\n$$\\begin{aligned} \\text{(i) 치역 원소 } 1\\text{개} &: {2} \\implies 1\\text{가지} \\ \\text{(ii) 치역 원소 } 2\\text{개} &: {1, 3} \\implies 2^3 - 2 = 6\\text{가지} \\ \\text{(iii) 치역 원소 } 3\\text{개} &: {1, 2, 3};(1+2+3=6) \\implies 3! = 6\\text{가지} \\ \\therefore; 1 + 6 + 6 &= 13 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "치역 크기별로 가능한 치역을 고르고 각 치역에 대한 전사함수 수를 세어야 한다.",
    "level": "중",
    "primaryMethod": "치역의 크기($1, 2, 3$개)별로 원소 합이 짝수인 부분집합($\\{2\\}$, $\\{1,3\\}$, $\\{1,2,3\\}$)을 찾고 전사함수 개수를 합산한다.",
    "decisiveStep": "원소 $2$개인 치역 $\\{1,3\\}$에서 상수함수를 뺀 $2^3-2=6$과 $3$개인 치역 $3!=6$을 모두 더한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "치역 조건이 주어진 함수 개수를 전사함수 포함배제로 세는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "함수",
      "concept": "짝수",
      "skill": "합의법칙"
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "CC_CIRCULAR_INCLUSION_EXCLUSION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_INCLUSION_EXCLUSION"
    ],
    "content": "$1$부터 $7$까지의 자연수가 하나씩 적혀 있는 $7$개의 의자가 있다. 이 $7$개의 의자를 일정한 간격을 두고 원형으로 배열할 때, 서로 이웃한 $2$개의 의자에 적혀 있는 수의 합이 $12$ 이상인 경우가 존재하도록 배열하는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$384$",
      "$432$",
      "$456$",
      "$480$",
      "$504$"
    ],
    "answer": "②",
    "solution": "$1$부터 $7$까지 서로 다른 두 수의 합이 $12$ 이상인 쌍은 ${5, 7}$과 ${6, 7}$뿐이다. $5$와 $7$이 이웃하는 경우의 수는 둘을 한 묶음으로 보아 $(6-1)! \\times 2! = 5! \\times 2 = 240$가지이고, $6$과 $7$이 이웃하는 경우의 수도 $240$가지이다. 두 쌍이 모두 이웃하는 경우는 $5-7-6$ 또는 $6-7-5$가 한 묶음이 되므로 $(5-1)! \\times 2 = 4! \\times 2 = 48$가지이다.\n\n\n$$\\begin{aligned} 240 + 240 - 48 &= 432 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "이웃 합 조건을 만족하는 쌍을 찾고 원순열에서 포함·배제 원리를 적용해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "합이 $12$ 이상인 두 쌍 $\\{5,7\\}$, $\\{6,7\\}$이 이웃하는 경우의 수를 각각 $240$으로 구하고 동시 이웃 $48$을 포함배제로 뺀다.",
    "decisiveStep": "교집합이 $7$을 가운데 둔 $5-7-6$ 또는 $6-7-5$ 묶음($4!\\times 2=48$)임을 파악해 $240+240-48=432$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "원순열과 두 사건의 포함·배제 원리를 결합한 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "이웃",
      "skill": "합의법칙"
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_WEIGHTED_INTEGER_SOLUTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_WEIGHTED_INTEGER_SOLUTION"
    ],
    "content": "다음 조건을 만족시키는 정수 $x, y, z, w$의 모든 순서쌍 $(x, y, z, w)$의 개수는?\n\n\n(가) $x+y+z+3w = 13$ (나) $x \\ge 1$, $y \\ge 2$, $z \\ge 1$, $w \\ge 1$",
    "choices": [
      "$33$",
      "$36$",
      "$39$",
      "$42$",
      "$45$"
    ],
    "answer": "③",
    "solution": "$x_1=x-1, y_1=y-2, z_1=z-1, w_1=w-1$로 치환하면 모두 $0$ 이상의 정수이고,\n\n\n$$\\begin{aligned} x_1 + y_1 + z_1 + 3w_1 &= 13 - (1+2+1+3) = 6 \\end{aligned}$$\n\n\n$w_1$의 값에 따라 경우를 나누면 $w_1 \\in {0, 1, 2}$이다.\n\n\n$$\\begin{aligned} w_1 = 0 &\\implies {}_3\\mathrm{H}_6 = {}_8\\mathrm{C}_2 = 28 \\ w_1 = 1 &\\implies {}_3\\mathrm{H}_3 = {}_5\\mathrm{C}_2 = 10 \\ w_1 = 2 &\\implies {}_3\\mathrm{H}_0 = 1 \\ \\therefore; 28 + 10 + 1 &= 39 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "하한 치환과 $w_1$ 값에 따른 세 번의 중복조합 계산을 합산해야 한다.",
    "level": "중",
    "primaryMethod": "하한 치환 후 $x_1+y_1+z_1+3w_1=6$에서 $w_1=0, 1, 2$일 때의 중복조합 ${}_3\\mathrm{H}_6, {}_3\\mathrm{H}_3, {}_3\\mathrm{H}_0$을 합한다.",
    "decisiveStep": "치환된 우변 $6$에서 계수가 $3$인 $w_1$을 $0,1,2$로 분류해 $28+10+1=39$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "계수가 다른 미지수를 포함한 정수해 방정식을 케이스 분류와 중복조합으로 푸는 문항이다."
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
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_MIXED_INEQUALITY_FUNCTION_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MIXED_INEQUALITY_FUNCTION_COUNT"
    ],
    "content": "두 집합 $X=\\{1, 2, 3, 4, 5\\}$, $Y=\\{1, 2, 3, 4, 5, 6\\}$에 대하여 $X$에서 $Y$로의 함수 $f$ 중에서 다음 조건을 만족시키는 함수의 개수는?\n\n\n$f(1) \\le f(2) < f(3) < f(4) \\le f(5)$",
    "choices": [
      "$48$",
      "$52$",
      "$54$",
      "$56$",
      "$60$"
    ],
    "answer": "④",
    "solution": "$f(2)=a < f(3)=b < f(4)=c$로 두면 $f(1)$은 $1$부터 $a$까지 $a$가지, $f(5)$는 $c$부터 $6$까지 $7-c$가지이다. $c \\in {3, 4, 5, 6}$에 대하여 $1 \\le a < b < c$인 순서쌍 $(a, b)$마다 $a(7-c)$를 합산하면 다음과 같다.\n\n\n$$\\begin{aligned} c=3 &: a=1,;b=2 \\implies 1\\times 4 = 4 \\ c=4 &: \\sum_{b=2}^{3}\\sum_{a=1}^{b-1} a \\times 3 = (1 + 1 + 2)\\times 3 = 12 \\ c=5 &: \\sum_{b=2}^{4}\\sum_{a=1}^{b-1} a \\times 2 = (1 + 3 + 6)\\times 2 = 20 \\ c=6 &: \\sum_{b=2}^{5}\\sum_{a=1}^{b-1} a \\times 1 = (1 + 3 + 6 + 10)\\times 1 = 20 \\ \\therefore; 4 + 12 + 20 + 20 &= 56 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "등호와 부등호가 혼재된 사슬 조건을 중심 변수 기준으로 분해해 합산해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "$f(2)=a<f(3)=b<f(4)=c$를 기준으로 $c=3,4,5,6$마다 $f(1)$의 가짓수 $a$와 $f(5)$의 가짓수 $7-c$를 곱해 합산한다.",
    "decisiveStep": "등호와 부등호가 섞인 조건을 $f(4)=c$ 기준으로 분류해 $4+12+20+20=56$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "부등호와 등호가 혼합된 단조함수의 개수를 경우 분류로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "함수",
      "skill": "부등식"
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_ENDPOINT_PRODUCT_AND_EVEN_MULT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_ENDPOINT_PRODUCT_AND_EVEN_MULT"
    ],
    "content": "다음 조건을 모두 만족시키는 $12$ 이하의 자연수 $a, b, c, d, e$의 순서쌍 $(a, b, c, d, e)$의 개수는?\n\n\n(가) $a \\le b \\le c \\le d \\le e$ (나) $a \\times e = 12$ (다) 세 수 $b, c, d$의 곱은 짝수이다.",
    "choices": [
      "$336$",
      "$338$",
      "$340$",
      "$341$",
      "$342$"
    ],
    "answer": "⑤",
    "solution": "$a \\le e$이고 $ae=12$인 자연수 쌍 $(a, e)$는 $(1, 12)$, $(2, 6)$, $(3, 4)$의 $3$가지이다. 각 경우에 대하여 $a \\le b \\le c \\le d \\le e$인 전체 개수에서 $b, c, d$가 모두 홀수인 경우(곱이 홀수인 여사건)를 뺀다.\n\n\n$$\\begin{aligned} (1, 12) &: {}_{12}\\mathrm{H}_3 - {}_6\\mathrm{H}3 = {}{14}\\mathrm{C}_3 - {}_8\\mathrm{C}_3 = 364 - 56 = 308 \\ (2, 6) &: {}_5\\mathrm{H}_3 - {}_2\\mathrm{H}_3 = {}_7\\mathrm{C}_3 - {}_4\\mathrm{C}_3 = 35 - 4 = 31 \\ (3, 4) &: {}_2\\mathrm{H}_3 - {}_1\\mathrm{H}_3 = {}_4\\mathrm{C}_3 - 1 = 4 - 1 = 3 \\ \\therefore; 308 + 31 + 3 &= 342 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "약수 조건 분류와 각 구간에서의 중복조합 여사건 계산을 세 번 반복해야 한다.",
    "level": "상",
    "primaryMethod": "$ae=12$인 $(a,e)$의 세 경우마다 $[a,e]$ 구간 내 중복조합에서 홀수만으로 만든 중복조합을 여사건으로 빼서 합산한다.",
    "decisiveStep": "세 구간 $[1,12], [2,6], [3,4]$ 안의 홀수 개수($6, 2, 1$개)를 정확히 세어 $308+31+3=342$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "약수 쌍 분류와 짝수 곱 여사건을 중복조합으로 결합해 푸는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "여사건",
      "skill": "부등식"
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "CC_GRID_COLORING_ROTATION_4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_COLORING_ROTATION_4"
    ],
    "content": "[16~17] 정사각형 $4$개로 이루어진 $2\\times 2$ 정사각형에 서로 다른 $5$가지 색을 사용하여 색칠하려고 할 때, 다음 물음에 답하시오. (단, 한 정사각형에는 한 가지 색만 칠하고, 회전하여 일치하는 것은 같은 것으로 본다.)\n\n\n16. 서로 다른 $5$가지 색 중 $4$가지 색을 모두 사용하여 칠하는 경우의 수를 구하면?",
    "choices": [
      "$30$",
      "$24$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "①",
    "solution": "$5$가지 색 중 사용할 $4$가지 색을 선택하는 경우의 수는 ${}_5\\mathrm{C}_4 = 5$이다. 선택된 $4$가지 색을 $2\\times 2$ 정사각형의 $4$칸에 칠할 때, 회전하여 일치하는 것이 같은 것이므로 원순열 $\\frac{4!}{4} = 3! = 6$가지이다.\n\n\n$$\\begin{aligned} {}_5\\mathrm{C}_4 \\times 3! &= 5 \\times 6 = 30 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "색을 고르는 조합과 4칸 원순열을 한 번씩 적용하면 된다.",
    "level": "중",
    "primaryMethod": "$5$가지 색 중 $4$가지를 ${}_5\\mathrm{C}_4=5$로 고른 뒤 $4$칸의 회전 원순열 $(4-1)!=6$을 곱해 $30$을 구한다.",
    "decisiveStep": "색 선택 ${}_5\\mathrm{C}_4=5$와 $4$방향 회전 대칭 원순열 $3!=6$을 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "도형 회전 대칭 원순열과 조합을 결합한 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "조합",
      "skill": "곱의법칙"
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "CC_GRID_COLORING_ROTATION_2",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_COLORING_ROTATION_2"
    ],
    "content": "[16~17] 정사각형 $4$개로 이루어진 $2\\times 2$ 정사각형에 서로 다른 $5$가지 색을 사용하여 색칠하려고 할 때, 다음 물음에 답하시오. (단, 한 정사각형에는 한 가지 색만 칠하고, 회전하여 일치하는 것은 같은 것으로 본다.)\n\n\n17. 서로 다른 $5$가지 색 중 서로 다른 $2$가지 색을 선택하여 두 색을 모두 사용해 칠하는 경우의 수를 구하면? (단, 색을 중복해서 사용할 수 있고, 인접한 영역의 색이 같을 수 있다.)",
    "choices": [
      "$36$",
      "$40$",
      "$44$",
      "$48$",
      "$52$"
    ],
    "answer": "②",
    "solution": "$5$가지 색 중 사용할 $2$가지 색을 선택하는 경우의 수는 ${}_5\\mathrm{C}_2 = 10$이다. 선택된 두 색을 $A, B$라 할 때, $4$칸을 $A, B$를 모두 사용하여 칠하는 회전 동치류는 $(3\\text{칸}, 1\\text{칸})$ $1$가지, $(1\\text{칸}, 3\\text{칸})$ $1$가지, $(2\\text{칸}, 2\\text{칸})$에서 이웃 배치 $1$가지와 대각선 마주 보는 배치 $1$가지로 총 $4$가지이다.\n\n\n$$\\begin{aligned} {}_5\\mathrm{C}_2 \\times 4 &= 10 \\times 4 = 40 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "대칭성이 있는 2색 배치를 회전 동치류별로 빠짐없이 분류해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "$2$가지 색 선택 ${}_5\\mathrm{C}_2=10$에 대해 $(3,1), (1,3)$, $(2,2)$ 이웃·대각선 배치의 $4$가지 회전 동치류를 곱한다.",
    "decisiveStep": "두 색을 $2$칸씩 쓸 때 회전 동치류가 이웃 배치와 대각선 배치의 $2$가지로 나뉨을 구분해 색 쌍당 $4$가지를 센다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복 사용이 허용된 도형 색칠의 회전 동치류를 세는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "대칭성",
      "skill": "조합"
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "CC_BASE4_NATURAL_NUMBER_RANK",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_BASE4_NATURAL_NUMBER_RANK"
    ],
    "content": "[18~19] $0, 1, 2, 3$ 네 개의 숫자 중에서 중복을 허락하여 만들 수 있는 자연수를 아래와 같이 작은 것부터 차례대로 나열했을 때, 다음 물음에 답하시오.\n\n\n$$1,; 2,; 3,; 10,; 11,; 12,; 13,; 20,; \\cdots$$\n\n\n18. ‘$2000$’은 몇 번째 오는 수인지 구하면?",
    "choices": [
      "$125$",
      "$126$",
      "$128$",
      "$129$",
      "$130$"
    ],
    "answer": "③",
    "solution": "자릿수별로 자연수의 개수를 세면 한 자리 수는 $3$개, 두 자리 수는 $3\\times 4 = 12$개, 세 자리 수는 $3\\times 4^2 = 48$개이므로 세 자리 이하의 수는 모두 $3 + 12 + 48 = 63$개이다. 네 자리 수 중 천의 자리가 $1$인 수는 $4^3 = 64$개이고, 그 다음 수가 $2000$이다.\n\n\n$$\\begin{aligned} 63 + 64 + 1 &= 128 \\end{aligned}$$\n\n\n따라서 $2000$은 $128$번째 수이다. 그러므로 정답은 ③이다.",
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
    "difficultyReason": "자릿수별 중복순열 개수를 누적 합산해 특정 수의 순번을 찾아야 한다.",
    "level": "상",
    "primaryMethod": "한·두·세 자리 수의 개수 합 $63$과 천의 자리가 $1$인 네 자리 수 $64$개를 더해 $2000$의 순번 $128$을 구한다.",
    "decisiveStep": "맨 앞자리에 $0$이 올 수 없음을 반영해 $3\\times 4^{k-1}$로 자릿수별 개수를 정확히 합산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복순열로 만든 자연수의 사전식 순번을 세는 FAMILY_ACTIVE 문항이다."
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
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "CC_BASE4_KTH_NUMBER",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_BASE4_KTH_NUMBER"
    ],
    "content": "[18~19] $0, 1, 2, 3$ 네 개의 숫자 중에서 중복을 허락하여 만들 수 있는 자연수를 아래와 같이 작은 것부터 차례대로 나열했을 때, 다음 물음에 답하시오.\n\n\n$$1,; 2,; 3,; 10,; 11,; 12,; 13,; 20,; \\cdots$$\n\n\n19. $100$번째 오는 수는 무엇인지 구하면?",
    "choices": [
      "$1202$",
      "$1203$",
      "$1211$",
      "$1210$",
      "$1212$"
    ],
    "answer": "④",
    "solution": "세 자리 이하의 수가 $63$개이므로 $100$번째 수는 네 자리 수 중에서 $100 - 63 = 37$번째 수이다. 천의 자리가 $1$인 수는 $64$개이므로 천의 자리는 $1$이고, 뒤 세 자리 $000$부터 시작하여 $0$-기준 순번은 $36$이다.\n\n\n$$\\begin{aligned} 36 &= 2\\times 4^2 + 1\\times 4^1 + 0\\times 4^0 \\end{aligned}$$\n\n\n따라서 뒤 세 자리는 $210$이므로 구하는 수는 $1210$이다. 그러므로 정답은 ④이다.",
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
    "difficultyReason": "자릿수 구간 오프셋을 구한 뒤 4진법 위치값으로 각 자릿수를 역산해야 한다.",
    "level": "상",
    "primaryMethod": "$100$번째 수가 네 자리 중 $37$번째임을 구하고 $36=2\\cdot 4^2+1\\cdot 4+0$의 $4$진법 전개로 $1210$을 찾는다.",
    "decisiveStep": "천의 자리 $1$ 구간 내 $37$번째 수가 $0$-기준 $36=(210)_4$에 대응함을 정확히 환산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복순열 자연수 나열에서 $k$번째 수를 역산하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "자연수",
      "skill": "나머지"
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
    "conceptClusterKey": "CC_DIAGONAL_SHORTCUT_GRID_PATH",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_DIAGONAL_SHORTCUT_GRID_PATH"
    ],
    "content": "좌표평면 위에서 $(0,0)$부터 $(4,4)$까지 가로 $4$칸, 세로 $4$칸의 바둑판 모양 도로망에 세 개의 북동쪽 대각선 도로 $(1,2)\\to(2,3)$, $(2,1)\\to(3,2)$, $(3,0)\\to(4,1)$이 추가로 놓여 있다. $A(0,0)$에서 출발하여 $B(4,4)$까지 도로를 따라 최단 거리로 가는 경우의 수는?",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "격자선만 이용하는 경로의 길이는 $8$이고, 대각선 도로를 $1$개 이용하면 길이가 $6+\\sqrt{2}<8$로 더 짧아진다. 또한 세 대각선의 시작점은 모두 $x+y=3$ 위에 있어 한 최단 경로에서 대각선은 최대 $1$개만 지날 수 있다. 따라서 최단 경로는 세 대각선 도로 중 정확히 하나를 지나는 경우이다.\n\n\n$$\\begin{aligned} (1,2)\\to(2,3)\\text{ 이용} &: {}_3\\mathrm{C}_1 \\times {}_3\\mathrm{C}_1 = 3\\times 3 = 9 \\ (2,1)\\to(3,2)\\text{ 이용} &: {}_3\\mathrm{C}_2 \\times {}_3\\mathrm{C}_1 = 3\\times 3 = 9 \\ (3,0)\\to(4,1)\\text{ 이용} &: {}_3\\mathrm{C}_3 \\times {}_3\\mathrm{C}_0 = 1\\times 1 = 1 \\ \\therefore; 9 + 9 + 1 &= 19 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "대각선 사용 개수의 한계를 기하적으로 판정하고 세 경로를 분할 계산해야 한다.",
    "level": "상",
    "primaryMethod": "최단 경로가 세 대각선 도로 중 정확히 하나를 지나야 함을 파악하고 각 대각선 경유 경로 $9, 9, 1$을 합산한다.",
    "decisiveStep": "대각선 하나를 지나는 것이 최단 거리 $6+\\sqrt{2}$임을 알고 세 대각선별 전후 경로의 곱을 더한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "대각선 지름길이 포함된 격자 최단 경로의 수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "최단경로",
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
    "conceptClusterKey": "CC_NO_SAME_ADJACENT_IE",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_NO_SAME_ADJACENT_IE"
    ],
    "content": "[서술형 1] $a, a, b, b, c, d$의 $6$개의 문자를 일렬로 배열할 때, 같은 문자는 서로 이웃하지 않도록 배열하는 경우의 수를 구하시오.",
    "choices": [],
    "answer": "84",
    "solution": "전체 $6$개 문자를 일렬로 배열하는 경우의 수는 $\\frac{6!}{2!,2!} = 180$이다. $a$끼리 이웃하는 경우의 수는 $aa$를 한 묶음으로 보아 $\\frac{5!}{2!} = 60$이고, $b$끼리 이웃하는 경우의 수도 $\\frac{5!}{2!} = 60$이다. $a$끼리도 이웃하고 $b$끼리도 이웃하는 경우의 수는 $aa$와 $bb$를 각각 한 묶음으로 보아 $4! = 24$이다.\n\n\n$$\\begin{aligned} 180 - 60 - 60 + 24 &= 84 \\end{aligned}$$\n\n\n따라서 구하는 경우의 수는 $84$이다.",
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
    "difficultyReason": "같은 것이 있는 순열에 포함·배제 원리를 적용해 중복 차감을 보정해야 한다.",
    "level": "상",
    "primaryMethod": "전체 배열 $\\frac{6!}{2!2!}=180$에서 $aa$ 이웃($60$)과 $bb$ 이웃($60$)을 빼고 동시 이웃($24$)을 더해 $84$를 구한다.",
    "decisiveStep": "포함·배제 원리로 $180 - (60+60-24) = 84$를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "같은 문자 쌍이 모두 이웃하지 않을 조건을 포함·배제로 푸는 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "이웃",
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
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_SUM_AND_SEARCH",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_SUM_AND_SEARCH"
    ],
    "content": "[서술형 2] 자연수 $n, r$ ($1\\le r < n$)가 다음 두 조건을 만족시킨다.\n\n\n(가) $\\displaystyle\\sum_{k=0}^{n} {}_n\\mathrm{C}_k\\,3^k = 1024$ (나) ${}_n\\mathrm{C}_r + 2\\,{}_n\\mathrm{C}_{r+1} = 25$\n\n\n순서쌍 $(n, r)$을 구하시오.",
    "choices": [],
    "answer": "(5, 1)",
    "solution": "조건 (가)에서 이항정리에 의해 $\\sum_{k=0}^{n} {}_n\\mathrm{C}_k\\,3^k = (1+3)^n = 4^n$이므로 $4^n = 1024 = 4^5$에서 $n=5$이다. 조건 (나)에 $n=5$를 대입하여 $1 \\le r < 5$인 자연수 $r$을 차례로 확인한다.\n\n\n$$\\begin{aligned} r=1 &: {}_5\\mathrm{C}_1 + 2\\,{}_5\\mathrm{C}_2 = 5 + 20 = 25 \\ r=2 &: {}_5\\mathrm{C}_2 + 2\\,{}_5\\mathrm{C}_3 = 10 + 20 = 30 \\ r=3 &: {}_5\\mathrm{C}_3 + 2\\,{}_5\\mathrm{C}_4 = 10 + 10 = 20 \\ r=4 &: {}_5\\mathrm{C}_4 + 2\\,{}_5\\mathrm{C}_5 = 5 + 2 = 7 \\end{aligned}$$\n\n\n따라서 만족하는 $r$은 $1$뿐이므로 구하는 순서쌍은 $(5, 1)$이다.",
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
    "difficultyReason": "이항정리 역변환으로 $n$을 먼저 결정하고 조합 방정식의 해를 대입 검증해야 한다.",
    "level": "상",
    "primaryMethod": "조건 (가)의 이항정리 합 $(1+3)^n=1024$에서 $n=5$를 구한 뒤 조건 (나)에 $r=1,2,3,4$를 대입해 $(5,1)$을 찾는다.",
    "decisiveStep": "이항정리로 $4^n=4^5$을 얻고 조합 방정식에서 유일한 해 $r=1$을 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수의 거듭제곱 합 공식과 조합 등식을 결합한 서술형 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "순서쌍",
      "skill": "방정식"
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "conceptClusterKey": "CC_TRIANGLE_TABLE_ROTATION_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_TRIANGLE_TABLE_ROTATION_COUNT"
    ],
    "content": "[서술형 3] 남자 $6$명과 여자 $3$명이 보드게임을 하기 위해 한 변에 $3$명씩 앉을 수 있는 정삼각형 모양의 탁자에 둘러앉으려고 한다. 이때 삼각형의 모든 모서리(변)에 적어도 $1$명의 남자가 앉는 경우의 수가 $n \\times 6!$일 때, 자연수 $n$의 값을 구하시오. (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [],
    "answer": "162",
    "solution": "정삼각형의 세 변에 각각 $3$개씩 총 $9$개의 자리가 있다. 전체 $9$자리 중 남자가 앉을 $6$자리를 고르는 방법은 ${}_9\\mathrm{C}_6 = {}_9\\mathrm{C}_3 = 84$가지이다. 한 변에 남자가 한 명도 앉지 않는 경우는 그 변을 제외한 $6$자리에 남자 $6$명이 모두 앉는 경우이므로 변마다 ${}_6\\mathrm{C}_6 = 1$가지씩 총 $3$가지이다. (두 변이 동시에 빌 수는 없다.) 따라서 남자가 앉을 자리를 정하는 방법은 $84 - 3 = 81$가지이고, 남자 $6$명과 여자 $3$명을 배치한 뒤 정삼각형의 회전 대칭 $3$으로 나누면\n\n\n$$\\begin{aligned} \\frac{81 \\times 6! \\times 3!}{3} &= 81 \\times 2 \\times 6! = 162 \\times 6! \\end{aligned}$$\n\n\n따라서 구하는 자연수 $n$의 값은 $162$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자리 선택의 여사건, 남녀 개별 배열, 정삼각형 회전 대칭 나누기를 모두 결합해야 하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "$9$자리 중 남자 $6$자리 선택 ${}_9\\mathrm{C}_6=84$에서 한 변이 비는 $3$가지를 뺀 $81$에 $6!3!$을 곱하고 회전 수 $3$으로 나눈다.",
    "decisiveStep": "빈 변을 제외한 자리 선택이 $81$가지임을 구하고 정삼각형 회전 대칭 $3$으로 나누어 $162\\times 6!$을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "정삼각형 탁자 원순열에 모서리별 최소 인원 여사건을 결합한 FAMILY_ACTIVE 서술형 문항이다."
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
  }
];
