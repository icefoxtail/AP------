/* 23_팔마고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "23_팔마고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_팔마고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_팔마고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_팔마고_1학기_중간_고2_확률과통계.js",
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
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_H_TO_C_AND_PI_5_3",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_H_TO_C_AND_PI_5_3"
    ],
    "content": "등식 ${}_{2}\\mathrm{H}_{4} = \\binom{n}{4}$를 만족시키는 자연수 $n$에 대하여 중복순열 ${}_n\\Pi_3$의 값은? [3.5점]",
    "choices": [
      "$64$",
      "$125$",
      "$216$",
      "$243$",
      "$625$"
    ],
    "answer": "②",
    "solution": "${}_{2}\\mathrm{H}_{4} = \\binom{2+4-1}{4} = \\binom{5}{4} = 5$이므로 $\\binom{n}{4} = 5$에서 자연수 $n = 5$이다. 따라서 $${}_5\\Pi_3 = 5^3 = 125$$ 정답은 ②이다.",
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
    "difficultyReason": "중복조합과 중복순열의 기본 공식만 순차 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "중복조합 2H4=5C4=5로부터 n=5를 구한 뒤 중복순열 5Π3=5^3을 계산한다.",
    "decisiveStep": "n=5를 구해 5^3=125를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 등식에서 n을 구한 뒤 중복순열 값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "중복순열",
      "primaryMethod": "2H4=nC4에서 n=5 결정 후 5Π3 계산"
    },
    "hold": "",
    "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION"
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
    "conceptClusterKey": "CC_ALT_CIRCULAR_PERM_4_4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_ALT_CIRCULAR_PERM_4_4"
    ],
    "content": "서로 다른 노란 공 $4$개와 서로 다른 빨간 공 $4$개를 일정한 간격을 두고 원형으로 나열할 때, 노란 공과 빨간 공을 교대로 나열하는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.) [3.6점]",
    "choices": [
      "$48$",
      "$72$",
      "$96$",
      "$144$",
      "$288$"
    ],
    "answer": "④",
    "solution": "노란 공 $4$개를 원형으로 나열하는 경우의 수는 $(4-1)! = 3! = 6$이다. 노란 공 사이사이의 $4$개의 자리에 빨간 공 $4$개를 나열하는 경우의 수는 $4! = 24$이다. 따라서 구하는 경우의 수는 $$6 \\times 24 = 144$$ 정답은 ④이다.",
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
    "difficultyReason": "한 색을 원순열로 고정한 뒤 나머지 색을 사이 자리에 일렬 배열하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "노란 공 4개를 원순열 3!로 먼저 배열하고 사이 4자리에 빨간 공 4개를 4!로 배열한다.",
    "decisiveStep": "3! × 4! = 144를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "두 색의 공을 원형으로 교대 배열하는 원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "순열",
      "primaryMethod": "노란 공 원순열 3! 후 빨간 공 4! 교대 배치"
    },
    "hold": "",
    "templateKey": "TPL_CIRCULAR_PERMUTATION",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT"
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_PASCAL_HOCKEY_STICK_4_TO_10",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_PASCAL_HOCKEY_STICK_4_TO_10"
    ],
    "content": "$\\binom{4}{4} + \\binom{5}{4} + \\binom{6}{4} + \\cdots + \\binom{10}{4}$의 값은? [3.7점]",
    "choices": [
      "$\\binom{11}{5}$",
      "$\\binom{11}{6}$",
      "$\\binom{12}{4}$",
      "$\\binom{12}{5}$",
      "$\\binom{12}{6}$"
    ],
    "answer": "①",
    "solution": "파스칼의 삼각형 성질 $\\binom{k}{4} + \\binom{k}{5} = \\binom{k+1}{5}$에 의하여 $\\binom{4}{4} = \\binom{5}{5}$이므로 $$\\begin{aligned} \\binom{4}{4} + \\binom{5}{4} + \\binom{6}{4} + \\cdots + \\binom{10}{4} &= \\binom{5}{5} + \\binom{5}{4} + \\binom{6}{4} + \\cdots + \\binom{10}{4} \\\\ &= \\binom{6}{5} + \\binom{6}{4} + \\cdots + \\binom{10}{4} \\\\ &= \\binom{11}{5} \\end{aligned}$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "파스칼의 삼각형 성질을 바로 적용해 조합의 합을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "파스칼의 항등식 kC4 + kC5 = (k+1)C5를 연쇄 적용하여 합을 하나의 조합으로 줄인다.",
    "decisiveStep": "4C4=5C5로 바꾸어 연쇄 소거하면 11C5가 된다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "파스칼의 삼각형 하키스틱 항등식 직접 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "파스칼의삼각형",
      "concept": "이항정리",
      "primaryMethod": "파스칼 항등식 연쇄 적용"
    },
    "hold": "",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "problemTypeKey": "PT_BINOMIAL_THEOREM"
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
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_FIXED_ORDER_4NUM_3LET",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FIXED_ORDER_4NUM_3LET"
    ],
    "content": "네 개의 숫자 $1$, $2$, $3$, $4$와 세 개의 문자 $a$, $b$, $c$를 모두 일렬로 나열할 때, $1a23bc4$, $ba12c34$와 같이 숫자가 작은 수부터 차례로 나열되는 경우의 수는? [3.8점]",
    "choices": [
      "$\\dfrac{7!}{4!\\,3!}$",
      "$\\dfrac{7!}{5!}$",
      "$\\dfrac{7!}{4!}$",
      "$\\dfrac{7!}{2!}$",
      "$7!$"
    ],
    "answer": "③",
    "solution": "숫자 $1, 2, 3, 4$의 상대적 순서가 고정되어 있으므로 이를 같은 문자로 취급하여 $7$개를 일렬로 나열하면 된다. 따라서 구하는 경우의 수는 $$\\dfrac{7!}{4!}$$ 정답은 ③이다.",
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
    "difficultyReason": "순서 고정 조건을 같은 것이 있는 순열로 환산해 7!/4!을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "순서가 정해진 4개의 숫자를 같은 문자로 보아 같은 것이 있는 순열 7!/4!을 구한다.",
    "decisiveStep": "4개 숫자의 순열 4!로 나누어 7!/4!을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "상대적 순서가 고정된 원소가 포함된 일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "순열",
      "primaryMethod": "순서 고정 4개 원소를 4!로 나누어 계산"
    },
    "hold": "",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT"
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
    "conceptClusterKey": "CC_MUTUALLY_EXCEP_SUBSET_12",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_MUTUALLY_EXCEP_SUBSET_12"
    ],
    "content": "한 상자에 $1$부터 $12$까지의 자연수가 각각 적힌 $12$개의 공이 들어 있다. 이 상자에서 $1$개의 공을 임의로 꺼내는 시행에서 공에 적힌 수가 $2$의 배수이거나 $5$의 배수인 사건을 $A$라 할 때, 사건 $A$와 배반인 사건 $B$의 개수는? (단, $B \\ne \\varnothing$) [3.9점]",
    "choices": [
      "$15$",
      "$16$",
      "$24$",
      "$30$",
      "$31$"
    ],
    "answer": "⑤",
    "solution": "표본공간 $S = {1, 2, \\dots, 12}$에서 $A = {2, 4, 5, 6, 8, 10, 12}$이므로 $$A^C = {1, 3, 7, 9, 11}$$ 사건 $B$가 $A$와 배반이려면 $B \\subset A^C$이어야 하고 $B \\ne \\varnothing$이므로 구하는 사건 $B$의 개수는 $$2^5 - 1 = 31$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "배반사건 조건을 여집합의 부분집합 개수로 연결하는 문항이다.",
    "level": "중",
    "primaryMethod": "사건 A의 여사건 A^C의 원소 5개를 구한 뒤 공집합을 제외한 부분집합 개수 2^5-1을 계산한다.",
    "decisiveStep": "n(A^C)=5로부터 2^5-1=31을 구한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "특정 사건과 배반인 비공집합 사건의 개수 세기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "배반사건",
      "concept": "부분집합",
      "primaryMethod": "여사건 A^C의 공집합 제외 부분집합 수 계산"
    },
    "hold": "",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_PROB_ADD_DEMORGAN_5_6_3_4",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_PROB_ADD_DEMORGAN_5_6_3_4"
    ],
    "content": "두 사건 $A$, $B$에 대하여 $\\mathrm{P}(A \\cup B) = \\dfrac{5}{6}$, $\\mathrm{P}(A^C \\cup B^C) = \\dfrac{3}{4}$일 때, $\\mathrm{P}(A) + \\mathrm{P}(B)$의 값은? [3.9점]",
    "choices": [
      "$\\dfrac{11}{12}$",
      "$\\dfrac{13}{12}$",
      "$\\dfrac{7}{6}$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "②",
    "solution": "드모르간의 법칙에 의하여 $A^C \\cup B^C = (A \\cap B)^C$이므로 $$\\mathrm{P}(A \\cap B) = 1 - \\mathrm{P}(A^C \\cup B^C) = 1 - \\dfrac{3}{4} = \\dfrac{1}{4}$$ 확률의 덧셈정리에 의하여 $$\\mathrm{P}(A) + \\mathrm{P}(B) = \\mathrm{P}(A \\cup B) + \\mathrm{P}(A \\cap B) = \\dfrac{5}{6} + \\dfrac{1}{4} = \\dfrac{13}{12}$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "드모르간 법칙과 덧셈정리 공식에 값을 바로 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "드모르간 법칙으로 교집합 확률 1/4을 구한 뒤 확률의 덧셈정리로 P(A)+P(B)를 계산한다.",
    "decisiveStep": "P(A∩B)=1/4을 구해 5/6 + 1/4 = 13/12를 얻는다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "드모르간 법칙과 확률의 덧셈정리를 결합한 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "확률의덧셈정리",
      "concept": "드모르간법칙",
      "primaryMethod": "드모르간 법칙으로 교집합 구한 뒤 덧셈정리 적용"
    },
    "hold": "",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_DRAWING_LOTS_SECOND_4_16",
    "category": "조건부확률",
    "tags": [
      "H15-PS-04",
      "H15-PS-04-CONDITIONAL_PROBABILITY",
      "CC_DRAWING_LOTS_SECOND_4_16"
    ],
    "content": "$4$개의 당첨 제비를 포함하여 $16$개의 제비가 들어 있는 상자에서 두 사람 $A$, $B$가 $A$, $B$의 순서로 제비를 임의로 $1$개씩 뽑을 때, $B$가 당첨 제비를 뽑을 확률은? (단, 뽑은 제비는 다시 넣지 않는다.) [4점]",
    "choices": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{16}$"
    ],
    "answer": "④",
    "solution": "$A$가 당첨 제비를 뽑고 $B$가 당첨 제비를 뽑을 확률과 $A$가 꽝을 뽑고 $B$가 당첨 제비를 뽑을 확률을 더하면 $$\\dfrac{4}{16} \\times \\dfrac{3}{15} + \\dfrac{12}{16} \\times \\dfrac{4}{15} = \\dfrac{12 + 48}{240} = \\dfrac{60}{240} = \\dfrac{1}{4}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "제비뽑기 확률의 대칭성 또는 두 경우의 곱셈정리로 바로 계산되는 문항이다.",
    "level": "하",
    "primaryMethod": "A의 당첨 여부에 따라 두 배반사건으로 나누어 B가 당첨 제비를 뽑을 확률을 합산한다.",
    "decisiveStep": "(4/16)(3/15) + (12/16)(4/15) = 1/4을 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "비복원 제비뽑기에서 두 번째 사람이 당첨될 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "조건부확률",
      "concept": "수학적확률",
      "primaryMethod": "A의 결과별 비복원 곱셈정리 합산"
    },
    "hold": "",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_REPEATED_PERM_ZERO_4000",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_ZERO_4000"
    ],
    "content": "중복을 허용하여 $5$개의 숫자 $0, 1, 2, 3, 4$로 만든 자연수를 크기가 작은 수부터 차례로 나열할 때, $4000$은 몇 번째 수인가? [4.1점]",
    "choices": [
      "$500$",
      "$501$",
      "$524$",
      "$624$",
      "$625$"
    ],
    "answer": "①",
    "solution": "$4000$보다 작은 자연수의 개수를 자릿수별로 구하면\n\n\n* 한 자리 자연수: $4$개\n* 두 자리 자연수: $4 \\times 5 = 20$개\n* 세 자리 자연수: $4 \\times 5^2 = 100$개\n* 맨 앞자리 숫자가 $1, 2, 3$인 네 자리 자연수: $3 \\times 5^3 = 375$개 모두 $4 + 20 + 100 + 375 = 499$개이고, $4000$은 맨 앞자리가 $4$인 네 자리 자연수 중 가장 작은 수이므로 $500$번째 수이다. 정답은 ①이다.",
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
    "difficultyReason": "최고 자리에 0이 올 수 없는 조건을 반영해 자릿수별 개수를 누적하는 문항이다.",
    "level": "중",
    "primaryMethod": "0을 포함한 5개 숫자로 만든 세 자리 이하 자연수와 앞자리 1,2,3인 네 자리 수의 합에 1을 더한다.",
    "decisiveStep": "4+20+100+375+1 = 500을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "0을 포함한 중복순열 자연수의 크기순 순번 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "자연수",
      "primaryMethod": "최고자리 0 제외 자릿수별 중복순열 합산"
    },
    "hold": "",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT",
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_PROB_COMPLEMENT_DRAW2_N6",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_PROB_COMPLEMENT_DRAW2_N6"
    ],
    "content": "파란 공 $4$개, 빨간 공 $n$개가 들어 있는 바구니에서 임의로 공 $2$개를 동시에 꺼낼 때, 파란 공이 $1$개 이하로 나올 확률이 $\\dfrac{13}{15}$이다. 이때 자연수 $n$의 값은? [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "파란 공이 $1$개 이하로 나올 확률은 $1 - (\\text{파란 공이 } 2\\text{개 나올 확률})$이므로 $$1 - \\dfrac{\\binom{4}{2}}{\\binom{n+4}{2}} = \\dfrac{13}{15}$$ 따라서 $\\dfrac{6}{\\binom{n+4}{2}} = \\dfrac{2}{15}$이므로 $\\binom{n+4}{2} = 45$이다. $$\\dfrac{(n+4)(n+3)}{2} = 45 \\implies (n+4)(n+3) = 90 = 10 \\times 9$$ $n$은 자연수이므로 $n+4 = 10$, 즉 $n = 6$이다. 정답은 ③이다.",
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
    "difficultyReason": "여사건 확률로 등식을 세우고 이차방정식을 풀어 자연수 n을 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "파란 공이 2개 나올 여사건의 확률을 이용해 조합 방정식 (n+4)C2 = 45를 세워 푼다.",
    "decisiveStep": "(n+4)(n+3) = 90에서 n=6을 구한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "여사건의 확률 방정식에서 미지수 n 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "여사건",
      "concept": "조합",
      "primaryMethod": "여사건 확률 등식 6/(n+4)C2 = 2/15 풀이"
    },
    "hold": "",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 10,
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_PROD_X2_6_8",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_PROD_X2_6_8"
    ],
    "content": "$(1+x)^6(1+x^2)^8$의 전개식에서 $x^2$의 계수는? [4.3점]",
    "choices": [
      "$18$",
      "$20$",
      "$21$",
      "$23$",
      "$24$"
    ],
    "answer": "④",
    "solution": "$x^2$의 항이 나오는 경우는 다음의 두 가지이다.\n\n\n* $(1+x)^6$에서 $x^2$항, $(1+x^2)^8$에서 상수항을 택하는 경우: $\\binom{6}{2} \\times \\binom{8}{0} = 15 \\times 1 = 15$\n* $(1+x)^6$에서 상수항, $(1+x^2)^8$에서 $x^2$항을 택하는 경우: $\\binom{6}{0} \\times \\binom{8}{1} = 1 \\times 8 = 8$ 따라서 $x^2$의 계수는 $15 + 8 = 23$이다. 정답은 ④이다.",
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
    "difficultyReason": "두 인수에서 차수가 2가 되는 두 경우를 나누어 이항계수를 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "두 이항식의 곱에서 x^2가 되는 차수 조합 (2,0)과 (0,2)의 계수를 각각 구해 더한다.",
    "decisiveStep": "6C2×8C0 + 6C0×8C1 = 15 + 8 = 23을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "두 이항식의 곱 전개식에서 x^2 항의 계수 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수",
      "primaryMethod": "차수 분할 (2,0), (0,2)별 계수 합산"
    },
    "hold": "",
    "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
    "problemTypeKey": "PT_BINOMIAL_THEOREM"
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
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_MULTINOMIAL_CONTAIN_W_5_4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MULTINOMIAL_CONTAIN_W_5_4"
    ],
    "content": "$(w+x+y+z)^5(a+b)^4$의 전개식에서 $w$를 포함하는 서로 다른 항의 개수는? [4.4점]",
    "choices": [
      "$140$",
      "$175$",
      "$210$",
      "$245$",
      "$280$"
    ],
    "answer": "②",
    "solution": "$(w+x+y+z)^5$의 전개식에서 $w$를 포함하는 항은 $w^1(\\text{나머지 } 4\\text{차})$ 꼴이므로 $w$를 한 개 먼저 뽑아 둔 뒤 $w, x, y, z$ 중 중복을 허락하여 $4$개를 택하는 경우의 수와 같다. $${}_{4}\\mathrm{H}_{4} = \\binom{7}{4} = \\binom{7}{3} = 35$$ 한편 $(a+b)^4$의 전개식에서 서로 다른 항의 개수는 ${}_{2}\\mathrm{H}_{4} = \\binom{5}{4} = 5$이다. 따라서 구하는 서로 다른 항의 개수는 $$35 \\times 5 = 175$$ 정답은 ②이다.",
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
    "difficultyReason": "앞 식에서 특정 문자가 1차 이상 포함되는 조건을 중복조합으로 처리하고 뒤 식의 항 수를 곱해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "w를 포함하는 항의 개수 4H4=35에 (a+b)^4의 항의 개수 2H4=5를 곱한다.",
    "decisiveStep": "4H4 × 2H4 = 35 × 5 = 175를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "두 다항식의 곱에서 특정 문자를 포함하는 항의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "다항식",
      "primaryMethod": "w 포함 항 수 4H4에 2H4 곱셈"
    },
    "hold": "",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION"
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
    "conceptClusterKey": "CC_PROB_NONADJ_SAME_NUM_8",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_PROB_NONADJ_SAME_NUM_8"
    ],
    "content": "숫자 $1, 2, 3, 4$가 하나씩 적혀 있는 흰 공 $4$개와 숫자 $4, 5, 6, 7$이 하나씩 적혀 있는 검은 공 $4$개가 있다. 이 $8$개의 공을 임의로 일렬로 나열할 때, 같은 숫자가 적혀 있는 공이 서로 이웃하지 않게 나열될 확률은? [4.4점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{7}{8}$"
    ],
    "answer": "④",
    "solution": "$8$개의 공을 일렬로 나열하는 전체 경우의 수는 $8!$이다. 같은 숫자는 $4$뿐이므로 숫자 $4$가 적힌 두 공이 이웃하는 경우의 수는 두 공을 한 묶음으로 보아 $2! \\times 7!$이다. 따라서 같은 숫자가 적힌 공이 서로 이웃하지 않을 확률은 $$1 - \\dfrac{2! \\times 7!}{8!} = 1 - \\dfrac{2}{8} = \\dfrac{3}{4}$$ 정답은 ④이다.",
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
    "difficultyReason": "여사건을 이용해 이웃하는 경우의 확률을 전체 1에서 빼는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "유일하게 중복되는 숫자 4의 두 공이 이웃하는 여사건의 확률 2!7!/8!을 1에서 뺀다.",
    "decisiveStep": "1 - 2!7!/8! = 3/4를 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "서로 다른 색이지만 같은 숫자가 적힌 공이 이웃하지 않을 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "여사건",
      "concept": "이웃하지않음",
      "primaryMethod": "같은 숫자 4의 이웃 확률 2/8을 1에서 차감"
    },
    "hold": "",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_QUAD_INT_ROOT_PROB_40",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_QUAD_INT_ROOT_PROB_40"
    ],
    "content": "$1$부터 $40$까지의 자연수 중 한 수를 같은 확률로 뽑아 $n$이라 할 때, $x$에 대한 이차방정식 $15x^2 - 8nx + n^2 = 0$의 정수해가 존재할 확률은? [4.5점]",
    "choices": [
      "$\\dfrac{19}{40}$",
      "$\\dfrac{21}{40}$",
      "$\\dfrac{11}{20}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{5}{8}$"
    ],
    "answer": "①",
    "solution": "주어진 이차방정식을 인수분해하면 $$(3x - n)(5x - n) = 0 \\implies x = \\dfrac{n}{3} \\text{ 또는 } x = \\dfrac{n}{5}$$ 정수해가 존재하려면 $n$이 $3$의 배수이거나 $5$의 배수이어야 한다. $40$ 이하의 자연수 중 $3$의 배수는 $13$개, $5$의 배수는 $8$개, $15$의 배수는 $2$개이므로 구하는 자연수 $n$의 개수는 $$13 + 8 - 2 = 19$$ 따라서 구하는 확률은 $\\dfrac{19}{40}$이다. 정답은 ①이다.",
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
    "difficultyReason": "이차방정식의 근을 n의 식으로 구한 뒤 합집합 원소 개수로 확률을 구하는 융합 문항이다.",
    "level": "중",
    "primaryMethod": "이차방정식을 인수분해해 두 근 n/3, n/5를 구한 뒤 40 이하 3 또는 5의 배수 개수를 센다.",
    "decisiveStep": "13 + 8 - 2 = 19개로부터 확률 19/40을 구한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "이차방정식의 정수해 조건을 배수의 합집합 확률로 연결"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "수학적확률",
      "concept": "이차방정식",
      "primaryMethod": "인수분해 후 3 또는 5의 배수 개수 19/40 계산"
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
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_EMPTY_SEATS_7_5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_EMPTY_SEATS_7_5"
    ],
    "content": "원탁에 $7$개의 의자가 같은 간격으로 둥글게 놓여 있을 때, $5$명이 두 자리를 비워두고 의자에 앉는 방법의 수는? (단, 회전하여 일치하는 경우는 모두 같은 것으로 본다.) [4.5점]",
    "choices": [
      "$240$",
      "$300$",
      "$360$",
      "$420$",
      "$480$"
    ],
    "answer": "③",
    "solution": "빈 의자 $2$개를 포함하여 총 $7$개의 대상을 원형으로 배열하는 전체 순열에서 회전하여 같은 $7$가지씩을 하나로 보고, 빈 의자 $2$개는 구별하지 않으므로 $2!$로 나누어야 한다. (또는 $7$개 의자 중 $5$명이 앉을 자리와 순서를 정한 뒤 $7$로 나눈다.) $$\\dfrac{\\binom{7}{5} \\times 5!}{7} = \\dfrac{21 \\times 120}{7} = 360$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "빈 자리를 포함해 회전 동치를 처리해야 하는 원순열 응용 문항이다.",
    "level": "중",
    "primaryMethod": "7개 의자 중 5명이 앉을 자리를 택해 배열하는 7P5를 회전 대칭 7로 나눈다.",
    "decisiveStep": "7P5 / 7 = 6P4 = 360을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "빈 의자가 포함된 원순열 배치 수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "대칭성",
      "primaryMethod": "빈 자리 포함 원순열 7P5/7 계산"
    },
    "hold": "",
    "templateKey": "TPL_COUNTING_ARRANGEMENT_ROTATION",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT"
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
    "conceptClusterKey": "CC_DIST_MIN2_ASYM_12",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_DIST_MIN2_ASYM_12"
    ],
    "content": "세 명의 학생 $A$, $B$, $C$에게 같은 종류의 마스크 $12$개를 다음 규칙에 따라 남김없이 나누어 주는 경우의 수는? [4.5점]\n\n\n(가) 각 학생은 적어도 $2$개의 마스크를 받는다. (나) 학생 $A$는 학생 $B$보다 더 많은 마스크를 받는다.",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "세 학생이 받는 마스크 개수를 $x, y, z$라 하고 $x' = x-2,\\ y' = y-2,\\ z' = z-2$로 놓으면 $x', y', z'$은 음이 아닌 정수이고 $$x' + y' + z' = 12 - 6 = 6$$ 전체 음이 아닌 정수해의 개수는 ${}_{3}\\mathrm{H}_{6} = \\binom{8}{2} = 28$이다. 이 중 $x' = y'$인 경우는 $2x' + z' = 6$에서 $x' = 0, 1, 2, 3$의 $4$가지이다. 나머지 $28 - 4 = 24$가지는 $x' > y'$인 경우와 $x' < y'$인 경우가 대칭으로 절반씩이므로 구하는 경우의 수는 $$\\dfrac{24}{2} = 12$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "중복조합 전체에서 두 변수가 같은 경우를 제외하고 대칭성을 이용해 절반을 취하는 문항이다.",
    "level": "중",
    "primaryMethod": "최소 2개씩 배분한 3H6=28에서 x'=y'인 4가지를 빼고 대칭성으로 2로 나눈다.",
    "decisiveStep": "(28 - 4)/2 = 12를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "부등호 조건과 최소 조건이 결합된 분배의 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "대칭성",
      "primaryMethod": "전체 3H6에서 동수 경우 제외 후 2로 나눔"
    },
    "hold": "",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_COND_PROB_2X2_60_45",
    "category": "조건부확률",
    "tags": [
      "H15-PS-04",
      "H15-PS-04-CONDITIONAL_PROBABILITY",
      "CC_COND_PROB_2X2_60_45"
    ],
    "content": "순천의 어느 고등학교 $2$학년 학생은 남학생 수와 여학생 수가 같다. 이 고등학교 $2$학년 학생 전체를 대상으로 확률과 통계 과목의 수강 현황을 조사하였더니 확률과 통계 과목을 수강하는 학생이 $60\\%$이고, 확률과 통계 과목을 수강하는 학생 중 $45\\%$가 여학생이었다. 이 고등학교 $2$학년 학생 중에서 임의로 선택한 한 명이 확률과 통계를 수강하지 않는 학생일 때, 이 학생이 남학생일 확률은? [4.6점]",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{17}{40}$",
      "$\\dfrac{9}{20}$",
      "$\\dfrac{19}{40}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "전체 학생 비율을 $1$로 두면 남학생과 여학생은 각각 $0.5$이다. 수강하는 학생은 $0.6$이고, 이 중 여학생이 $45\\%$이므로 여학생 수강자는 $0.6 \\times 0.45 = 0.27$, 남학생 수강자는 $0.6 - 0.27 = 0.33$이다. 따라서 남학생 미수강자는 $0.5 - 0.33 = 0.17$이고, 전체 미수강자는 $1 - 0.6 = 0.4$이므로 구하는 조건부확률은 $$\\dfrac{0.17}{0.4} = \\dfrac{17}{40}$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "문장제 비율 조건을 2×2 표로 정리하여 미수강 남학생의 조건부확률을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "남녀 각 0.5, 수강 0.6 조건에서 여학생 수강자 0.27과 남학생 미수강자 0.17을 구해 0.4로 나눈다.",
    "decisiveStep": "0.17 / 0.4 = 17/40을 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "2×2 분할 비율표에서 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "조건부확률",
      "concept": "분할표",
      "primaryMethod": "비율 분할표 작성 후 미수강 남학생 확률 계산"
    },
    "hold": "",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_BAYES_REVIEW_60_80_50",
    "category": "조건부확률",
    "tags": [
      "H15-PS-04",
      "H15-PS-04-CONDITIONAL_PROBABILITY",
      "CC_BAYES_REVIEW_60_80_50"
    ],
    "content": "학생 $A$가 인터넷으로 어느 맛집에 대한 후기를 검색하면 $60\\%$는 여자가 작성한 후기라고 한다. 이때 여자가 후기를 작성하였을 때 단어 '제공'이 포함될 확률은 $0.8$이고, 남자가 후기를 작성하였을 때 '제공'이 포함되지 않을 확률은 $0.5$라고 한다. 학생 $A$가 '제공'이 포함된 후기를 찾았을 때, 이 후기가 여자가 작성한 후기일 확률은? [4.6점]",
    "choices": [
      "$\\dfrac{5}{17}$",
      "$\\dfrac{7}{17}$",
      "$\\dfrac{10}{17}$",
      "$\\dfrac{12}{17}$",
      "$\\dfrac{14}{17}$"
    ],
    "answer": "④",
    "solution": "여자가 작성하고 '제공'이 포함될 확률은 $0.6 \\times 0.8 = 0.48$이다. 남자가 작성하고 '제공'이 포함될 확률은 $0.4 \\times (1 - 0.5) = 0.20$이다. 따라서 '제공'이 포함된 후기일 때 여자가 작성하였을 확률은 $$\\dfrac{0.48}{0.48 + 0.20} = \\dfrac{48}{68} = \\dfrac{12}{17}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "남자 후기의 여사건 확률(1-0.5)을 파악해 전확률과 역조건부확률을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "전확률 0.6×0.8 + 0.4×0.5 = 0.68을 분모로 하여 베이즈 정리로 사후확률을 구한다.",
    "decisiveStep": "0.48 / (0.48 + 0.20) = 12/17을 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "원인-결과 역방향 조건부확률(베이즈 정리) 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "조건부확률",
      "concept": "전확률",
      "primaryMethod": "전확률 0.68 분모로 역조건부확률 계산"
    },
    "hold": "",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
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
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_MULT9_4DIGIT_123",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_MULT9_4DIGIT_123"
    ],
    "content": "세 개의 숫자 $1$, $2$, $3$을 이용하여 네 자리 자연수를 만들 때, $9$의 배수의 개수는? (단, 각 자리의 숫자는 서로 같아도 된다.) [4.7점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$1, 2, 3$으로 만든 네 자리 자연수의 각 자리 숫자의 합은 최소 $4$에서 최대 $12$이므로, $9$의 배수가 되려면 각 자리 숫자의 합이 $9$이어야 한다. $2$의 개수를 $a$, $3$의 개수를 $b$라 하면 $1$의 개수는 $4 - a - b$이고 $$1(4-a-b) + 2a + 3b = 9 \\iff a + 2b = 5$$\n\n\n* $(a, b) = (3, 1)$일 때: $1$이 $0$개, $2$가 $3$개, $3$이 $1$개이므로 $\\dfrac{4!}{3!,1!} = 4$개\n* $(a, b) = (1, 2)$일 때: $1$이 $1$개, $2$가 $1$개, $3$이 $2$개이므로 $\\dfrac{4!}{1!,1!,2!} = 12$개 따라서 구하는 자연수의 개수는 $4 + 12 = 16$이다. 정답은 ①이다.",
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
    "difficultyReason": "자릿수 합이 9의 배수인 조합을 먼저 찾고 각 경우마다 같은 것이 있는 순열을 계산해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "네 자리 수의 자릿수 합이 9인 경우를 (a,b) 순서쌍으로 분류해 같은 것이 있는 순열로 합산한다.",
    "decisiveStep": "a+2b=5의 해 (3,1), (1,2)별 4+12=16을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "9의 배수 판정법과 같은 것이 있는 순열의 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "배수",
      "primaryMethod": "자릿수 합=9 케이스 분류 후 배열 수 합산"
    },
    "hold": "",
    "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT"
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
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_MEET_AT_C_FIRST_8X3",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_MEET_AT_C_FIRST_8X3"
    ],
    "content": "가로 $8$칸, 세로 $3$칸인 단위 정사각형 격자 도로망에서 $A$는 왼쪽 위 꼭짓점, $B$는 오른쪽 위 꼭짓점, $C$는 아래쪽 변의 가운데 점이다. 모든 격자선을 이용할 수 있다. 이 도로망을 따라 형은 $A$ 지점에서 출발하여 $C$ 지점까지, 동생은 $B$ 지점에서 출발하여 $C$ 지점까지 각각 최단 거리로 이동한다. 형과 동생이 동시에 출발하여 서로 같은 속력으로 이동할 때, 두 사람이 $C$ 지점에서 처음으로 만나는 경우의 수는? [4.8점]",
    "choices": [
      "$840$",
      "$920$",
      "$1000$",
      "$1080$",
      "$1225$"
    ],
    "answer": "③",
    "solution": "형과 동생 각각의 최단 경로 수는 가로 $4$칸, 세로 $3$칸을 배열하는 수이므로 $\\binom{7}{3} = 35$가지이다. 두 사람이 같은 속력으로 이동하므로 $C$보다 위쪽의 중앙 세로선 교차점에 두 사람 모두 들어오면 $C$에 도착하기 전에 반드시 만난다. 따라서 $C$에서 처음으로 만나려면 적어도 한 사람은 중앙 세로선을 거치지 않고 $C$의 바로 왼쪽(또는 오른쪽) 꼭짓점을 지나 $C$로 들어와야 한다. 형(또는 동생)이 중앙 세로선 없이 $C$로 들어오는 경로 수는 가로 $3$칸, 세로 $3$칸을 이동한 뒤 마지막 가로 $1$칸으로 들어오는 경우이므로 $\\binom{6}{3} = 20$가지이다. 포함·배제의 원리에 의하여 구하는 경우의 수는 $$20 \\times 35 + 35 \\times 20 - 20 \\times 20 = 700 + 700 - 400 = 1000$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "LATTICE_PATH_MEET_AT_C",
      "spec": "정사각형 모양으로 연결된 도로망에서 출발점 A, B와 만남 지점 C를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "같은 속력으로 이동해 C에서 처음으로 만나는 최단 경로 수 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동시 출발·동일 속력 조건에서 중간 조우 불가능 조건을 중앙선 직전 진입으로 해석하고 포함·배제를 적용해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "중앙 세로선 진입 여부를 기준으로 C 직전 진입 경로 6C3=20가지를 구해 포함·배제를 적용한다.",
    "decisiveStep": "20×35 + 35×20 - 20×20 = 1000을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "동일 속력 두 이동자의 종점 최초 조우 최단 경로 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "최단경로",
      "concept": "경우분류",
      "primaryMethod": "중앙선 비경유 경로 20가지 기반 포함·배제"
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_팔마고_1학기_중간_고2_확률과통계_유사/q19-solution.plan.json",
    "solutionImage": "assets/images/23_팔마고_1학기_중간_고2_확률과통계_유사/q19-solution.svg",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT"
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
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_ODD_HALF_BINOMIAL_SUM_255",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_ODD_HALF_BINOMIAL_SUM_255"
    ],
    "content": "[서술형 1] $\\binom{2n+1}{1} + \\binom{2n+1}{2} + \\binom{2n+1}{3} + \\cdots + \\binom{2n+1}{n} = 255$를 만족시키는 자연수 $n$의 값을 구하고, 그 풀이과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "4",
    "solution": "이항계수의 성질 $\\sum_{k=0}^{2n+1} \\binom{2n+1}{k} = 2^{2n+1}$과 대칭성 $\\binom{2n+1}{k} = \\binom{2n+1}{2n+1-k}$에 의하여 $$\\binom{2n+1}{0} + \\binom{2n+1}{1} + \\cdots + \\binom{2n+1}{n} = \\dfrac{2^{2n+1}}{2} = 2^{2n}$$ $\\binom{2n+1}{0} = 1$이므로 주어진 식은 $$2^{2n} - 1 = 255 \\implies 2^{2n} = 256 = 2^8$$ 따라서 $2n = 8$, 즉 $n = 4$이다.",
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
    "difficultyReason": "이항계수 절반의 합에서 C(2n+1,0)=1을 빼는 공식을 적용하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "홀수 차수 이항계수의 절반 합 공식 2^(2n)-1 = 255를 이용해 지수방정식을 푼다.",
    "decisiveStep": "2^(2n) = 256 = 2^8에서 n=4를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "홀수 이항계수의 절반 합 공식으로 자연수 n 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "대칭성",
      "primaryMethod": "홀수 차수 이항계수 절반 합 2^(2n)-1 적용"
    },
    "hold": "",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "problemTypeKey": "PT_BINOMIAL_THEOREM"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_FUNC_COUNT_COND_PROB_12",
    "category": "조건부확률",
    "tags": [
      "H15-PS-04",
      "H15-PS-04-CONDITIONAL_PROBABILITY",
      "CC_FUNC_COUNT_COND_PROB_12"
    ],
    "content": "[서술형 2] 아래 표는 두 집합 $X = \\{1, 2, 3, 4, 5\\}$, $Y = \\{1, 2, 3, 4, 5, 6\\}$에 대하여 각 조건과 각 조건을 만족하는 함수 $f : X \\to Y$의 개수를 나타낸 것이다. 다음 물음에 답하시오. (단, $a, b, c, d$는 자연수) [총 7점]\n\n| 조건 | 함수의 개수 |\n| --- | --- |\n| (가) $f(2)f(5)=12$ | $a$ |\n| (나) $x_1\\ne x_2$이면 $f(x_1)\\ne f(x_2)$ | $b$ |\n| (다) $x_1\\lt x_2$이면 $f(x_1)\\lt f(x_2)$ | $c$ |\n| (라) $x_1\\lt x_2$이면 $f(x_1)\\le f(x_2)$ | $d$ |\n\n(나)~(라)의 $x_1,x_2$는 모두 $X$의 임의의 원소이다.\n\n(1) 각 조건을 만족하는 함수의 개수 $a, b, c, d$의 값을 구하고, 그 풀이과정을 서술하시오. [4점] (2) 함수 $f : X \\to Y$ 중에서 임의로 선택한 $1$개가 조건 (라)를 만족하는 함수일 때, 그 함수가 조건 (가)를 만족하는 함수일 확률을 구하고, 그 풀이과정을 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) $a=864, b=720, c=6, d=252$ (2) $\\dfrac{13}{84}$",
    "solution": "(1)\n\n\n* (가) $f(2)f(5) = 12$인 순서쌍 $(f(2), f(5))$는 $(2,6), (6,2), (3,4), (4,3)$의 $4$가지이고, 나머지 $f(1), f(3), f(4)$는 각각 $6$가지씩 선택 가능하므로 $$a = 4 \\times 6^3 = 864$$\n* (나) 일대일함수의 개수이므로 $b = {}_{6}\\mathrm{P}_{5} = 720$\n* (다) 순증가함수의 개수이므로 $c = \\binom{6}{5} = 6$\n* (라) 비감소함수의 개수이므로 $d = {}_{6}\\mathrm{H}_{5} = \\binom{10}{5} = 252$\n\n\n(2) 조건 (라)를 만족하면서 $f(2)f(5) = 12$이려면 $f(2) \\le f(5)$이므로 $(f(2), f(5))$는 $(2, 6)$ 또는 $(3, 4)$이다.\n\n\n* $(f(2), f(5)) = (2, 6)$일 때: $f(1) \\in \\{1, 2\\}$ ($2$가지), $2 \\le f(3) \\le f(4) \\le 6$ (${}_{5}\\mathrm{H}_{2} = \\binom{6}{2} = 15$가지) $\\implies 2 \\times 15 = 30$개\n* $(f(2), f(5)) = (3, 4)$일 때: $f(1) \\in \\{1, 2, 3\\}$ ($3$가지), $3 \\le f(3) \\le f(4) \\le 4$ (${}_{2}\\mathrm{H}_{2} = \\binom{3}{2} = 3$가지) $\\implies 3 \\times 3 = 9$개 따라서 구하는 조건부확률은 $$\\dfrac{30 + 9}{252} = \\dfrac{39}{252} = \\dfrac{13}{84}$$",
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
    "difficultyReason": "네 가지 함수 유형을 모두 계산하고 비감소 조건과 곱 조건의 교집합을 케이스별로 세어야 하는 복합 문항이다.",
    "level": "상",
    "primaryMethod": "순열·조합·중복조합으로 함수 개수 a,b,c,d를 구한 뒤 비감소 조건 하에서 f(2)f(5)=12인 경우를 세어 조건부확률을 구한다.",
    "decisiveStep": "(2,6) 30가지와 (3,4) 9가지를 합해 39/252 = 13/84를 구한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "함수 개수(순열·조합·중복조합)와 조건부확률의 결합 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "조건부확률",
      "concept": "일대일함수",
      "primaryMethod": "함수 개수 유형별 계산 및 교집합 조건부확률 도출"
    },
    "hold": "",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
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
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_PARITY_INT_SOL_SUM18",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_PARITY_INT_SOL_SUM18"
    ],
    "content": "[서술형 3] 다음 <조건>을 만족시키는 양의 정수 $x, y, z, w$의 모든 순서쌍 $(x, y, z, w)$의 개수를 구하고, 그 풀이과정을 서술하시오. [7점]\n\n\n<조건> (가) $x + y + z + w = 18$ (나) $x$와 $y$는 짝수, $z$와 $w$는 홀수 (다) $1 \\le w \\le 9$",
    "choices": [],
    "answer": "80",
    "solution": "$x, y$는 양의 짝수, $z, w$는 양의 홀수이므로 음이 아닌 정수 $a', b', c$와 $d \\in {0, 1, 2, 3, 4}$에 대하여 $$x = 2a'+2,\\quad y = 2b'+2,\\quad z = 2c+1,\\quad w = 2d+1$$ 이를 (가)에 대입하면 $$(2a'+2)+(2b'+2)+(2c+1)+(2d+1) = 18 \\iff a' + b' + c = 6 - d$$ 각 $d \\in {0, 1, 2, 3, 4}$에 대하여 음이 아닌 정수해 $(a', b', c)$의 개수는 ${}_{3}\\mathrm{H}_{6-d} = \\binom{8-d}{2}$이므로 구하는 순서쌍의 개수는 $$\\begin{aligned} \\sum_{d=0}^{4} \\binom{8-d}{2} &= \\binom{8}{2} + \\binom{7}{2} + \\binom{6}{2} + \\binom{5}{2} + \\binom{4}{2} \\\\ &= 28 + 21 + 15 + 10 + 6 = 80 \\end{aligned}$$",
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
    "difficultyReason": "홀짝 치환 후 상한이 있는 변수 d에 대해 중복조합을 합산해야 하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "짝수·홀수 조건을 치환해 a'+b'+c = 6-d로 정리한 뒤 d=0~4별 중복조합을 합산한다.",
    "decisiveStep": "8C2+7C2+6C2+5C2+4C2 = 80을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "홀짝 조건과 상한이 결합된 부정방정식의 정수해 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부정방정식",
      "primaryMethod": "홀짝 치환 후 d별 3H_(6-d) 합산"
    },
    "hold": "",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION"
  }
];
