/* 23_복성고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "23_복성고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_복성고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_복성고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_복성고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 20,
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
    "conceptClusterKey": "CC_SUM_MULTIPLE_PAIR_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SUM_MULTIPLE_PAIR_COUNT"
    ],
    "content": "집합 $A={1,2,3,4,5,6,7}$에 대하여 집합 $B={(x,y)\\mid x\\in A,\\ y\\in A}$일 때, $x+y$의 값이 $5$의 배수가 되는 집합 $B$의 원소 $(x,y)$의 개수는? [3.9점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$x, y \\in {1, 2, 3, 4, 5, 6, 7}$이므로 $2 \\le x+y \\le 14$이다. 이 범위의 $5$의 배수는 $5$와 $10$뿐이다.\n\n\n* $x+y=5$: $(1,4), (2,3), (3,2), (4,1)$의 $4$개\n* $x+y=10$: $(3,7), (4,6), (5,5), (6,4), (7,3)$의 $5$개\n\n\n두 경우는 서로 배반이므로 구하는 원소 $(x,y)$의 개수는 $4 + 5 = 9$이다. 정답은 ③이다.",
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
    "difficultyReason": "x+y가 5 또는 10이 되는 순서쌍을 직접 나열해 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "x+y의 범위 [2, 14]에서 5의 배수 5, 10을 나누어 순서쌍 (x,y) 개수를 합의 법칙으로 센다.",
    "decisiveStep": "x+y=5(4개)와 x+y=10(5개)을 합산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "경우의 수",
      "l4": "합의 법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순서쌍 합의 배수 조건을 만족하는 경우를 합의 법칙으로 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "합의법칙",
      "concept": "자연수",
      "primaryMethod": "x+y=5, 10인 순서쌍 직접 계수 후 합의 법칙 적용"
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "CC_DIGIT_CONSTRAINTS_COMPLEMENT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_DIGIT_CONSTRAINTS_COMPLEMENT"
    ],
    "content": "십의 자리의 숫자는 홀수이고, 일의 자리의 숫자는 소수인 두 자리의 자연수 중에서 각 자리의 숫자가 서로 다른 두 자리의 자연수의 개수는? [4.1점]",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "③",
    "solution": "십의 자리의 숫자는 한 자리 홀수 $1, 3, 5, 7, 9$의 $5$가지이고, 일의 자리의 숫자는 한 자리 소수 $2, 3, 5, 7$의 $4$가지이다. 전체 경우는 $5 \\times 4 = 20$가지이고, 이 중 두 자리의 숫자가 같은 경우는 $33, 55, 77$의 $3$가지이다. 따라서 구하는 두 자리 자연수의 개수는 $20 - 3 = 17$이다. 정답은 ③이다.",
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
    "difficultyReason": "십의 자리 5가지와 일의 자리 4가지 곱에서 중복되는 3가지만 빼면 되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "십의 자리 홀수 5개와 일의 자리 소수 4개의 곱 20에서 중복 숫자 33, 55, 77의 3개를 뺀다.",
    "decisiveStep": "홀수이면서 소수인 3, 5, 7의 중복 사례 3가지를 제외한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "경우의 수",
      "l4": "곱의 법칙과 여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "자릿수 조건의 곱에서 동일 숫자 여사건 제외"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "곱의법칙",
      "concept": "여사건",
      "primaryMethod": "자리별 선택 곱 20에서 동일 숫자 3가지 여사건 차감"
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "CC_TABLE_PAIR_DISTINCT_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_TABLE_PAIR_DISTINCT_COUNT"
    ],
    "content": "2학년 8반 학생들이 체육대회에서 단체로 맞추어 입을 상의와 반바지의 색을 골라 주문하려고 한다. 주문 가능한 색이 다음 표와 같을 때, 상의와 반바지의 색을 서로 다르게 고르는 경우의 수는? [4.3점]\n\n\n구분\n\t색\n\t상의\n\t흰색, 빨강, 주황, 노랑, 초록, 파랑\n\t반바지\n\t노랑, 파랑, 남색, 보라, 검정",
    "choices": [
      "$25$",
      "$26$",
      "$27$",
      "$28$",
      "$29$"
    ],
    "answer": "④",
    "solution": "상의의 색은 $6$가지, 반바지의 색은 $5$가지이므로 제한 없이 고르는 경우의 수는 $6 \\times 5 = 30$이다. 두 목록에 공통으로 포함된 색은 노랑, 파랑의 $2$가지이므로 상의와 반바지를 같은 색으로 고르는 경우는 $2$가지이다. 따라서 서로 다른 색으로 고르는 경우의 수는 $30 - 2 = 28$이다. 정답은 ④이다.",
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
    "difficultyReason": "표에서 상의 6개, 반바지 5개, 공통 2개를 읽어 6×5-2를 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "상의 6가지와 반바지 5가지의 곱 30에서 공통 색(노랑, 파랑) 쌍 2가지를 뺀다.",
    "decisiveStep": "공통 색 2가지를 찾아 전체 곱 30에서 차감한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "경우의 수",
      "l4": "곱의 법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "두 집합 원소 쌍 중 동일 원소 쌍을 여사건으로 제외"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "곱의법칙",
      "concept": "여사건",
      "primaryMethod": "전체 조합 6×5에서 공통 색 2가지 제외"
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
    "conceptClusterKey": "CC_LINEAR_DIOPHANTINE_CASE_SPLIT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_LINEAR_DIOPHANTINE_CASE_SPLIT"
    ],
    "content": "방정식 $x+2y+3z=14$를 만족시키는 세 자연수 $x, y, z$의 순서쌍 $(x,y,z)$의 개수는? [4점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$x, y, z$가 모두 자연수($\\ge 1$)이므로 $x + 2y \\ge 3$이고, 따라서 $3z = 14 - (x+2y) \\le 11$에서 $z \\in {1, 2, 3}$이다.\n\n\n* $z=1$: $x+2y=11 \\implies 1 \\le y \\le 5$ ($5$가지)\n* $z=2$: $x+2y=8 \\implies 1 \\le y \\le 3$ ($3$가지)\n* $z=3$: $x+2y=5 \\implies 1 \\le y \\le 2$ ($2$가지)\n\n\n따라서 구하는 순서쌍의 개수는 $5 + 3 + 2 = 10$이다. 정답은 ④이다.",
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
    "difficultyReason": "계수가 가장 큰 z를 1, 2, 3으로 분류하여 나머지 두 자연수해 개수를 빠짐없이 세는 문항이다.",
    "level": "하",
    "primaryMethod": "계수가 가장 큰 변수 z=1, 2, 3으로 경우를 나누어 x+2y=14-3z의 자연수해 개수를 센다.",
    "decisiveStep": "z=1(5개), z=2(3개), z=3(2개)로 나누어 합산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "경우의 수",
      "l4": "일차부정방정식의 자연수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "계수가 큰 변수를 기준으로 경우를 분할해 자연수해 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "합의법칙",
      "concept": "자연수",
      "primaryMethod": "계수 최대 변수 z 기준 3가지 경우 분류 후 자연수해 계수"
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_SET_PARTITION_IDENTICAL_PLATES",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_SET_PARTITION_IDENTICAL_PLATES"
    ],
    "content": "서로 다른 사탕 $5$개를 서로 같은 접시 $4$개에 빈 접시가 없도록 나누어 담는 방법의 수를 구하여라. [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "서로 다른 사탕 $5$개를 구별되지 않는 접시 $4$개에 빈 접시 없이 담으려면 각 접시에 들어가는 사탕의 개수는 $(2, 1, 1, 1)$이어야 한다. 접시가 서로 같으므로 $2$개가 함께 들어갈 사탕 한 쌍을 고르면 나머지 $3$개는 각각 $1$개씩 자동으로 배치된다. 따라서 구하는 방법의 수는 ${}_5\\mathrm{C}_2 = \\dfrac{5 \\times 4}{2 \\times 1} = 10$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "접시가 서로 같다는 조건 때문에 분할 후 순열을 곱하지 않아야 하는 핵심 함정을 담은 문항이다.",
    "level": "중",
    "primaryMethod": "같은 접시 4개에 5개를 담는 분할 형태가 (2,1,1,1)뿐임을 확인하고 2개 묶음 선택 조합 5C2를 계산한다.",
    "decisiveStep": "접시가 같으므로 분할 후 4!을 곱하지 않고 5C2=10만 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "집합의 분할"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "서로 다른 원소를 구별되지 않는 그룹으로 분할하는 경우의 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "조합",
      "concept": "조합",
      "primaryMethod": "분할 구조 (2,1,1,1) 파악 후 2개 묶음 선택 5C2 계산"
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
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_DIRECT_PERMUTATION_7P4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_DIRECT_PERMUTATION_7P4"
    ],
    "content": "학급 대표로 이어달리기에 참가하기를 희망하는 학생 $7$명 중에서 $4$명을 뽑아 이어달리는 순서를 정하는 경우의 수는? [4.5점]",
    "choices": [
      "$120$",
      "$210$",
      "$420$",
      "$630$",
      "$840$"
    ],
    "answer": "⑤",
    "solution": "$7$명 중에서 $4$명을 뽑아 달리는 순서를 정하는 것은 서로 다른 $7$개에서 $4$개를 택하여 일렬로 배열하는 순열이므로 $${}_7\\mathrm{P}_4 = 7 \\times 6 \\times 5 \\times 4 = 840$$ 가지이다. 정답은 ⑤이다.",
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
    "difficultyReason": "순서가 있는 선택을 순열 7P4로 바로 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "서로 다른 7명 중 4명을 뽑아 순서대로 배열하는 순열 7P4=840을 계산한다.",
    "decisiveStep": "7×6×5×4=840을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "순열의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "서로 다른 대상 중 일부를 뽑아 일렬 배열하는 기본 순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "순열",
      "concept": "순열",
      "primaryMethod": "7명 중 4명 순서 배열 순열 7P4 계산"
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "CC_AT_LEAST_ONE_END_COMPLEMENT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_AT_LEAST_ONE_END_COMPLEMENT"
    ],
    "content": "$6$명의 학생 $\\mathrm{A, B, C, D, E, F}$를 일렬로 세울 때, $\\mathrm{A}$ 또는 $\\mathrm{B}$ 중에서 적어도 한 명이 한쪽 끝에 오도록 세우는 경우의 수는? [4.5점]",
    "choices": [
      "$432$",
      "$456$",
      "$480$",
      "$504$",
      "$576$"
    ],
    "answer": "①",
    "solution": "전체 $6$명을 일렬로 세우는 경우의 수는 $6! = 720$이다. 여사건은 양 끝에 $\\mathrm{A}$와 $\\mathrm{B}$가 모두 오지 않는 경우이므로 양 끝 자리에 $\\mathrm{C, D, E, F}$ 중 $2$명을 세우는 ${}_4\\mathrm{P}_2 = 12$가지에 나머지 $4$명을 가운데 줄 세우는 $4! = 24$가지를 곱한 $12 \\times 24 = 288$가지이다. 따라서 구하는 경우의 수는 $720 - 288 = 432$이다. 정답은 ①이다.",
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
    "difficultyReason": "적어도 한 명이 끝에 서는 조건을 양 끝 모두 아닌 여사건으로 바꾸어 푸는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "전체 배열 6!에서 양 끝에 A, B가 모두 오지 않는 여사건 4P2×4!을 뺀다.",
    "decisiveStep": "양 끝 제외 여사건 12×24=288을 720에서 차감한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "적어도 ~인 순열(여사건)"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "양 끝 제한 조건의 적어도 한 명 포함을 여사건으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "여사건",
      "concept": "순열",
      "primaryMethod": "전체 6!에서 양 끝 모두 A, B가 아닌 경우 4P2×4! 차감"
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "CC_TWO_VOWELS_NON_ADJACENT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_TWO_VOWELS_NON_ADJACENT"
    ],
    "content": "여섯 개의 알파벳 $\\mathrm{A, B, C, D, E, F}$를 모두 사용하여 일렬로 배열할 때, 모음끼리 이웃하지 않도록 배열하는 방법의 수는? [4.3점]",
    "choices": [
      "$480$",
      "$504$",
      "$528$",
      "$576$",
      "$600$"
    ],
    "answer": "①",
    "solution": "여섯 문자를 일렬로 배열하는 전체 방법의 수는 $6! = 720$이다. 모음은 $\\mathrm{A, E}$의 $2$개뿐이므로 두 모음이 이웃하는 경우를 빼면 된다. $\\mathrm{A, E}$를 한 묶음으로 보고 나머지 $4$개의 자음과 함께 배열하는 방법은 $5! = 120$가지이고, 묶음 내부의 순서가 $2! = 2$가지이므로 이웃하는 경우는 $2 \\times 120 = 240$가지이다. 따라서 구하는 방법의 수는 $720 - 240 = 480$이다. 정답은 ①이다.",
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
    "difficultyReason": "모음이 2개뿐이므로 전체 순열에서 묶음 순열을 빼는 여사건 풀이가 가장 깔끔한 문항이다.",
    "level": "중",
    "primaryMethod": "전체 6!에서 모음 A, E가 이웃하는 여사건 2×5!을 뺀다.",
    "decisiveStep": "720 - 240 = 480을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "이웃하지 않는 순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "2개 원소의 비이웃 조건을 여사건 묶음 순열로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "여사건",
      "concept": "순열",
      "primaryMethod": "전체 6!에서 두 모음 이웃 2×5! 차감"
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "CC_NONDECREASING_RANGE2_FUNCTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_NONDECREASING_RANGE2_FUNCTION"
    ],
    "content": "집합 $X={1,2,3,4,5}$에 대하여 다음 조건을 만족시키는 함수 $f:X\\to X$의 개수는? [4.5점]\n\n\n(가) 함수 $f$의 치역의 원소의 개수는 $2$이다. (나) 집합 $X$의 임의의 두 원소 $x_1, x_2$에 대하여 $x_1\\lt x_2$이면 $f(x_1)\\le f(x_2)$이다.",
    "choices": [
      "$36$",
      "$40$",
      "$44$",
      "$48$",
      "$50$"
    ],
    "answer": "②",
    "solution": "조건 (가)에 의해 치역의 두 원소 $a \\lt b$를 $X={1,2,3,4,5}$에서 선택하는 경우의 수는 ${}_5\\mathrm{C}_2 = 10$이다. 조건 (나)에 의해 $f(1) \\le f(2) \\le f(3) \\le f(4) \\le f(5)$이므로 함숫값은 $a$가 먼저 $k$번 나오고 이어서 $b$가 $(5-k)$번 나와야 한다. 치역이 ${a, b}$가 되려면 $a, b$가 모두 적어도 한 번씩 선택되어야 하므로 $k \\in {1, 2, 3, 4}$의 $4$가지가 가능하다. 따라서 구하는 함수 $f$의 개수는 $10 \\times 4 = 40$이다. 정답은 ②이다.",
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
    "difficultyReason": "치역 선택(5C2)과 비내림차순 함수의 경계 분할 수(4가지)를 곱해 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "치역 원소 2개를 5C2=10으로 고른 뒤 비내림차순 배열에서 전환점 개수 4를 곱한다.",
    "decisiveStep": "치역 {a,b} 모두 포함 조건으로 k=1,2,3,4의 4가지를 결정한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "함수의 개수와 조합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "치역 크기 2인 비내림차순 함수의 개수를 조합으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "함수",
      "concept": "조합",
      "primaryMethod": "치역 2원소 선택 5C2 후 비내림차순 전환점 4가지 곱하기"
    },
    "hold": ""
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_ROW_ALTERNATING_SEATING",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_ROW_ALTERNATING_SEATING"
    ],
    "content": "그림과 같은 $3$좌석씩 $3$줄인 $9$개의 좌석에서 남자 $4$명, 여자 $5$명이 함께 영화를 관람하려 할 때, 남자끼리 좌우에 이웃하여 앉지 않고, 여자끼리 좌우에 이웃하여 앉지 않는 방법의 수를 $N$이라 할 때, $\\dfrac{N}{144}$의 값을 구하시오. [4.3점]\n\n\n7번8번9번 4번5번6번 1번2번3번",
    "choices": [
      "$30$",
      "$60$",
      "$90$",
      "$120$",
      "$180$"
    ],
    "answer": "②",
    "solution": "같은 줄의 좌우에 같은 성별이 이웃하지 않으려면 한 줄의 $3$좌석 성별 배치는 (남-여-남) 또는 (여-남-여)뿐이다. (남-여-남)인 줄의 개수를 $u$라 하면 (여-남-여)인 줄은 $(3-u)$개이므로 전체 남자 수는 $2u + (3-u) = u + 3 = 4$, 즉 $u = 1$이다. $3$줄 중 (남-여-남)이 될 $1$줄을 고르는 방법은 ${}_3\\mathrm{C}_1 = 3$가지이고, 남자 $4$명을 남자 자리에 배열하는 방법은 $4!$, 여자 $5$명을 여자 자리에 배열하는 방법은 $5!$이다. 따라서 $N = 3 \\times 4! \\times 5! = 3 \\times 24 \\times 120 = 8640$이므로 $$\\dfrac{N}{144} = \\dfrac{8640}{144} = 60$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "SEATING_3X3_GRID",
      "spec": "1번부터 9번까지 번호가 붙은 3행 3열의 좌석 배치도를 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 행의 남녀 교대 배치 패턴을 분류해 순열로 계산하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 줄 좌우 교대 패턴에서 남녀 인원수에 맞는 줄 수(1줄/2줄)를 연립하고 개인 순열 4!×5!을 곱하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 줄의 성별 배치가 남-여-남 또는 여-남-여뿐임을 이용해 줄 구성(1줄, 2줄)을 정하고 3×4!×5!을 계산한다.",
    "decisiveStep": "u+3=4에서 (남-여-남) 줄이 1개임을 결정한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "좌석 배치 순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "가로 교대 배치 패턴을 결정한 뒤 사람별 순열 곱하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "순열",
      "concept": "곱의법칙",
      "primaryMethod": "줄별 교대 패턴 u=1 결정 후 성별 자리 순열 3×4!×5! 계산"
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
    "conceptClusterKey": "CC_PRODUCT_EXPANSION_TERM_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_PRODUCT_EXPANSION_TERM_COUNT"
    ],
    "content": "$(a+b+c)^5(x+y)^5$의 전개식에서 서로 다른 항의 개수는? [4점]",
    "choices": [
      "$105$",
      "$112$",
      "$126$",
      "$140$",
      "$150$"
    ],
    "answer": "③",
    "solution": "$(a+b+c)^5$의 전개식에서 서로 다른 항의 개수는 ${}_3\\mathrm{H}_5 = {}_7\\mathrm{C}_2 = 21$이다. $(x+y)^5$의 전개식에서 서로 다른 항의 개수는 ${}_2\\mathrm{H}_5 = {}_6\\mathrm{C}_1 = 6$이다. 두 다항식의 문자가 서로 다르므로 구하는 서로 다른 항의 개수는 $21 \\times 6 = 126$이다. 정답은 ③이다.",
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
    "difficultyReason": "중복조합 공식으로 각 괄호의 항 개수를 구한 뒤 곱의 법칙을 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 다항식의 항 개수를 중복조합 3H5=21과 2H5=6으로 구해 곱한다.",
    "decisiveStep": "21 × 6 = 126을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "전개식에서 항의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "서로 다른 문자 다항식 곱의 항 개수를 중복조합 곱으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "다항식",
      "primaryMethod": "3H5=21과 2H5=6의 곱으로 전개식 항 개수 계산"
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_ODD_SUBSET_BINOMIAL_HALF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_ODD_SUBSET_BINOMIAL_HALF"
    ],
    "content": "집합 ${1,2,3,4,5,6,7,8,9}$의 부분집합 중 원소의 개수가 홀수인 집합의 개수는? [3.9점]",
    "choices": [
      "$256$",
      "$511$",
      "$512$",
      "$128$",
      "$255$"
    ],
    "answer": "①",
    "solution": "$9$개의 원소 중 홀수 개를 택하는 부분집합의 개수는 이항계수의 성질에 의하여 $${}_9\\mathrm{C}_1 + {}_9\\mathrm{C}_3 + {}_9\\mathrm{C}_5 + {}_9\\mathrm{C}_7 + {}_9\\mathrm{C}_9 = 2^{9-1} = 2^8 = 256$$ 이다. 정답은 ①이다.",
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
    "difficultyReason": "원소 9개의 홀수 부분집합 개수가 전체 부분집합의 절반 2^8임을 바로 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "원소가 9개인 집합의 홀수 원소 부분집합 개수가 이항계수 성질에 의해 2^(9-1)=256임을 이용한다.",
    "decisiveStep": "9C1+9C3+...+9C9 = 2^8 = 256을 적용한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수의 성질",
      "l4": "홀수 번째 이항계수의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "홀수 원소 부분집합 개수를 이항계수 합 2^(n-1)로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "부분집합",
      "concept": "이항정리",
      "primaryMethod": "홀수 번째 이항계수 합 2^(n-1) 공식 적용"
    },
    "hold": ""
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
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_SURJECTION_ONE_EMPTY_BOX",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SURJECTION_ONE_EMPTY_BOX"
    ],
    "content": "$1, 2, 3, 4, 5$의 숫자가 각각 하나씩 적혀 있는 $5$개의 공을 $3$개의 상자 $\\mathrm{A, B, C}$에 넣으려고 한다. $3$개의 상자 중 빈 상자가 $1$개 있도록 공을 상자에 넣는 경우의 수는? [4.5점]",
    "choices": [
      "$84$",
      "$86$",
      "$88$",
      "$90$",
      "$92$"
    ],
    "answer": "④",
    "solution": "빈 상자 $1$개를 고르는 방법은 ${}_3\\mathrm{C}_1 = 3$가지이다. 나머지 $2$개의 상자에 서로 다른 $5$개의 공을 넣는 전체 방법은 중복순열로 $2^5 = 32$가지이고, 이 중 한 상자에만 공이 모두 들어가 빈 상자가 $2$개가 되는 $2$가지를 제외해야 한다. 따라서 구하는 경우의 수는 $3 \\times (32 - 2) = 90$이다. 정답은 ④이다.",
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
    "difficultyReason": "빈 상자 1개를 먼저 정하고 2상자에 공 5개를 넣을 때 모두 한쪽으로 몰리는 2가지를 빼는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "빈 상자 1개를 고른 뒤(3가지) 나머지 2상자에 5개 공을 빈 상자 없이 넣는 중복순열 여사건 2^5-2를 곱한다.",
    "decisiveStep": "한 상자 몰빵 2가지를 제외한 2^5-2=30에 3을 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "서로 다른 상자에 넣는 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "구별되는 상자 선택 후 2상자 전사 배정(중복순열 여사건)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "여사건",
      "primaryMethod": "빈 상자 3가지 선택 후 2상자 전사 배정 2^5-2 곱하기"
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "CC_ORDER_FIXED_IDENTICAL_PERM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_ORDER_FIXED_IDENTICAL_PERM"
    ],
    "content": "$8$개의 문자 $\\mathrm{A, A, A, B, B, B, C, D}$를 일렬로 배열할 때, $\\mathrm{A}$가 $\\mathrm{B}$보다 항상 앞에 오는 경우의 수는? [5점]",
    "choices": [
      "$48$",
      "$50$",
      "$52$",
      "$54$",
      "$56$"
    ],
    "answer": "⑤",
    "solution": "모든 $\\mathrm{A}$가 모든 $\\mathrm{B}$보다 앞에 와야 하므로, $8$개의 자리 중 $\\mathrm{A, B}$가 들어갈 $6$개의 자리를 고르면 앞의 $3$자리는 $\\mathrm{A}$, 뒤의 $3$자리는 $\\mathrm{B}$로 유일하게 정해진다. 그 방법의 수는 ${}_8\\mathrm{C}_6 = 28$가지이다. 남은 $2$자리에 $\\mathrm{C, D}$를 배열하는 방법은 $2! = 2$가지이므로 구하는 경우의 수는 $28 \\times 2 = 56$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "모든 A가 모든 B보다 앞이라는 조건을 A, B 6자리 선택 후 자동 결정으로 처리해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "순서가 고정된 A 3개와 B 3개의 자리 6개를 8C6으로 고른 뒤 남은 2자리에 C, D를 2!로 배열한다.",
    "decisiveStep": "A, B의 순서가 고정되므로 8C6=28에 2!=2만 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "같은 것이 있는 순열",
      "l4": "순서가 정해진 순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "문자 집합 간 순서 고정 조건을 자리 선택 조합으로 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "조합",
      "concept": "순열",
      "primaryMethod": "순서 고정 문자군 6자리 선택 8C6 후 나머지 2! 곱하기"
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
    "conceptClusterKey": "CC_HOCKEY_STICK_PASCAL",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_HOCKEY_STICK_PASCAL"
    ],
    "content": "${}_5\\mathrm{C}_0 + {}_6\\mathrm{C}_1 + {}_7\\mathrm{C}_2 + {}_8\\mathrm{C}_3 + {}_9\\mathrm{C}4 + {}{10}\\mathrm{C}_5 = {}_n\\mathrm{C}_r$를 만족시키는 두 자연수 $n, r$에 대하여 $n+r$의 값은? (단, $2r \\lt n \\le 20$) [5점]",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "②",
    "solution": "파스칼의 삼각형 성질 ${}k\\mathrm{C}m + {}k\\mathrm{C}{m+1} = {}{k+1}\\mathrm{C}{m+1}$과 ${}_5\\mathrm{C}_0 = {}_6\\mathrm{C}_0 = 1$을 차례로 적용하면 $$\\begin{aligned} &{}_5\\mathrm{C}_0 + {}_6\\mathrm{C}_1 + {}_7\\mathrm{C}_2 + {}_8\\mathrm{C}_3 + {}_9\\mathrm{C}4 + {}{10}\\mathrm{C}_5 \\ &= ({}_6\\mathrm{C}_0 + {}_6\\mathrm{C}_1) + {}_7\\mathrm{C}_2 + {}_8\\mathrm{C}_3 + {}_9\\mathrm{C}4 + {}{10}\\mathrm{C}_5 \\ &= ({}_7\\mathrm{C}_1 + {}_7\\mathrm{C}_2) + {}_8\\mathrm{C}_3 + {}_9\\mathrm{C}4 + {}{10}\\mathrm{C}5 \\ &= \\cdots = {}{10}\\mathrm{C}4 + {}{10}\\mathrm{C}5 = {}{11}\\mathrm{C}_5 \\end{aligned}$$ 이다. $2r \\lt n \\le 20$을 만족하는 경우는 $n=11, r=5$뿐이므로 $n + r = 11 + 5 = 16$이다. 정답은 ②이다.",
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
    "difficultyReason": "첫 항 5C0을 6C0으로 바꾸어 파스칼의 삼각형 항등식을 연속 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "5C0=6C0으로 치환한 뒤 파스칼 항등식을 연쇄 적용해 11C5를 얻는다.",
    "decisiveStep": "파스칼 항등식 연쇄 적용으로 우변을 11C5로 축약한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수의 성질",
      "l4": "파스칼의 삼각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "파스칼 항등식의 연쇄 축약(하키스틱 항등식)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "조합",
      "concept": "이항정리",
      "primaryMethod": "5C0=6C0 변환 후 파스칼 항등식 연쇄 적용"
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_PASCAL_DOUBLE_STEP",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_PASCAL_DOUBLE_STEP"
    ],
    "content": "$(x+y)^{11}$의 전개식에서 $x^4y^7$의 계수를 $a$라 할 때, $a = {}n\\mathrm{C}r + {}n\\mathrm{C}{r+1} + {}{n+1}\\mathrm{C}{r+2}$를 만족시키는 두 자연수 $n, r$에 대하여 $n+r$의 값은? (단, $3 \\lt r \\lt n \\le 15$) [5점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "①",
    "solution": "$(x+y)^{11}$의 전개식에서 $x^4y^7$의 계수는 $a = {}{11}\\mathrm{C}7$이다. 우변에 파스칼 항등식을 두 번 적용하면 $$({}n\\mathrm{C}r + {}n\\mathrm{C}{r+1}) + {}{n+1}\\mathrm{C}{r+2} = {}{n+1}\\mathrm{C}{r+1} + {}{n+1}\\mathrm{C}{r+2} = {}{n+2}\\mathrm{C}{r+2}$$ 이다. $3 \\lt r \\lt n \\le 15$에서 ${}{n+2}\\mathrm{C}{r+2} = {}_{11}\\mathrm{C}_7$이므로 $n+2=11,\\ r+2=7$ (대칭성 $r+2=4$이면 $r=2$로 조건 위배), 즉 $n = 9, r = 5$이다. 따라서 $n + r = 9 + 5 = 14$이다. 정답은 ①이다.",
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
    "difficultyReason": "파스칼 항등식 2단계 축약 후 조합 대칭성(11C4 vs 11C7)에서 r>3 조건으로 유일해를 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "이항계수 11C7과 파스칼 항등식 두 번 적용 결과 (n+2)C(r+2)를 비교해 n=9, r=5를 구한다.",
    "decisiveStep": "r>3 조건으로 (n+2, r+2)=(11, 7)만 유일하게 선택한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수의 성질",
      "l4": "파스칼의 삼각형 응용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수와 파스칼 항등식 2회 적용 결과를 대응시켜 미지수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "대칭성",
      "concept": "이항정리",
      "primaryMethod": "파스칼 항등식 2회 적용 후 대칭성·범위 조건으로 (n,r) 결정"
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_LINEAR_PRODUCT_COEFF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_LINEAR_PRODUCT_COEFF"
    ],
    "content": "다항식 $(1+2x)^5(1-x)$의 전개식에서 $x^3$의 계수는? [5점]",
    "choices": [
      "$30$",
      "$40$",
      "$50$",
      "$60$",
      "$70$"
    ],
    "answer": "②",
    "solution": "$(1+2x)^5(1-x)$의 전개식에서 $x^3$의 계수는 $(1+2x)^5$의 $x^3$ 계수에 $1$을 곱한 값과 $x^2$ 계수에 $-1$을 곱한 값의 합이다. $$\\begin{aligned} {}_5\\mathrm{C}_3 \\cdot 2^3 \\cdot 1 - {}_5\\mathrm{C}_2 \\cdot 2^2 \\cdot 1 &= 10 \\times 8 - 10 \\times 4 \\ &= 80 - 40 = 40 \\end{aligned}$$ 이다. 정답은 ②이다.",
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
    "difficultyReason": "일차식 (1-x)의 두 항에 맞추어 이항식에서 x^3과 x^2 계수를 각각 뽑아 더하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "(1+2x)^5의 x^3 계수 80과 x^2 계수 40에 각각 1, -1을 곱해 합산한다.",
    "decisiveStep": "5C3*2^3 - 5C2*2^2 = 80 - 40 = 40을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "두 다항식의 곱의 전개식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항식 거듭제곱과 일차식 곱에서 특정 차수 계수 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "다항식",
      "primaryMethod": "분배 전개 후 (1+2x)^5의 x^3, x^2 계수 결합"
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
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_BOUNDED_INTEGER_SUM_DICE",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_BOUNDED_INTEGER_SUM_DICE"
    ],
    "content": "서로 다른 주사위 $4$개를 동시에 던졌을 때 나오는 눈의 수의 합이 $12$가 되는 경우의 수를 구하시오. [5점]",
    "choices": [
      "$115$",
      "$120$",
      "$125$",
      "$130$",
      "$135$"
    ],
    "answer": "③",
    "solution": "네 주사위의 눈을 $x_1, x_2, x_3, x_4$라 하면 $1 \\le x_i \\le 6$이고 $x_1+x_2+x_3+x_4=12$이다. $y_i = x_i - 1$로 치환하면 $0 \\le y_i \\le 5$이고 $y_1+y_2+y_3+y_4=8$이다. 상한 조건을 제외한 음이 아닌 정수해의 개수는 ${}_4\\mathrm{H}8 = {}{11}\\mathrm{C}_3 = 165$이다. 이 중 $y_i \\ge 6$인 변수가 $1$개 있는 경우(두 변수가 동시에 $6$ 이상이면 합이 $12 \\gt 8$이므로 불가능)를 빼면, $6$ 이상인 변수를 고르는 $4$가지에 ${}_4\\mathrm{H}_2 = {}_5\\mathrm{C}_2 = 10$가지를 곱한 $4 \\times 10 = 40$가지이다. 따라서 구하는 경우의 수는 $165 - 40 = 125$이다. 정답은 ③이다.",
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
    "difficultyReason": "하한(1 이상)과 상한(6 이하)을 모두 처리하기 위해 치환과 상한 초과 여사건 차감을 결합하는 문항이다.",
    "level": "상",
    "primaryMethod": "y_i=x_i-1 치환으로 y1+y2+y3+y4=8의 중복조합 11C3=165를 구한 뒤 y_i>=6 여사건 4×5C2=40을 뺀다.",
    "decisiveStep": "상한 초과(y_i>=6) 변수 1개를 정해 6을 빼고 남은 합 2의 중복조합 4H2=10을 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "상한이 있는 부정방정식의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "상한 6 제한이 있는 중복조합을 여사건 차감으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "여사건",
      "primaryMethod": "y_i=x_i-1 치환 후 상한 초과 y_i>=6 여사건 4×4H2 차감"
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "score": 10,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_SURJECTION_DIGIT_END_EQUAL",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SURJECTION_DIGIT_END_EQUAL"
    ],
    "content": "[서술형 1] 숫자 $1, 2, 3$ 중에서 모든 숫자가 한 개 이상씩 포함되도록 중복을 허락하여 $5$개를 선택한 후, 일렬로 나열하여 만들 수 있는 다섯 자리의 자연수 중 일의 자리의 수와 십의 자리의 수가 같은 자연수의 개수를 구하시오. [10점]",
    "choices": [],
    "answer": "$36$",
    "solution": "일의 자리와 십의 자리의 숫자가 같으므로 마지막 두 자리에 들어갈 숫자를 $1, 2, 3$ 중 하나로 정하는 방법은 $3$가지이다. 앞의 세 자리에는 나머지 두 종류의 숫자가 각각 적어도 한 번씩 포함되어야 한다. 앞의 세 자리에 $1, 2, 3$을 중복 허용해 배열하는 전체 경우의 수는 $3^3 = 27$이다. 이 중 나머지 두 숫자 중 특정 숫자 하나가 전혀 나오지 않는 경우는 $2^3 = 8$가지씩 $2$종류이고, 두 숫자가 모두 나오지 않는 경우(마지막 자리 숫자만 $3$번 사용)는 $1$가지가 중복 제외되었다. 따라서 포함·배제의 원리에 의해 앞의 세 자리를 채우는 방법의 수는 $27 - 8 - 8 + 1 = 12$가지이다. 그러므로 구하는 다섯 자리 자연수의 개수는 $3 \\times 12 = 36$이다.",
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
    "difficultyReason": "일의·십의 자리 일치로 한 숫자를 확정한 뒤 남은 두 숫자가 앞 세 자리에 모두 포함되도록 포함·배제를 적용해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "끝 두 자리 숫자를 3가지로 정한 뒤 앞 세 자리에 나머지 두 숫자가 모두 포함되는 경우 3^3-2×2^3+1을 곱한다.",
    "decisiveStep": "앞 3자리에서 나머지 두 숫자 포함 조건을 포함·배제 27-16+1=12로 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "모든 숫자를 포함하는 자연수의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "끝자리 일치 조건과 모든 원소 포함 중복순열의 포함·배제 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "여사건",
      "primaryMethod": "끝 두 자리 3가지 고정 후 앞 세 자리 포함·배제 3^3-2×2^3+1 계산"
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 10,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_INVOLUTION_FUNCTION_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_INVOLUTION_FUNCTION_COUNT"
    ],
    "content": "[서술형 2] 집합 $A={1,2,3,4,5,6}$에 대하여 다음 물음에 답하시오. [10점]\n\n\n$A$에서 $A$로의 함수 $f$에 대하여, $A$의 임의의 원소 $a$에 대하여 $(f\\circ f)(a)=a$를 만족하는 함수 $f$의 개수를 구하시오.",
    "choices": [],
    "answer": "$76$",
    "solution": "모든 $a\\in A$에 대하여 $f(f(a))=a$가 성립하면 $f$는 일대일대응이며, $A$의 각 원소는 자기 자신으로 대응하는 고정점($1$원 순환)이거나 서로 값을 맞바꾸는 $2$원 순환($f(a)=b, f(b)=a,\\ a\\ne b$)에만 속한다. 따라서 $6$개의 원소를 $2$원 묶음(맞바꾸는 쌍)의 개수 $k$에 따라 나누어 센다. (1) $k=0$ (모두 고정점): $1$가지 (2) $k=1$ ($2$원 묶음 $1$개, 고정점 $4$개): ${}_6\\mathrm{C}_2 = 15$가지 (3) $k=2$ ($2$원 묶음 $2$개, 고정점 $2$개): ${}_6\\mathrm{C}_4 \\times \\dfrac{{}_4\\mathrm{C}_2 \\cdot {}_2\\mathrm{C}_2}{2!} = 15 \\times 3 = 45$가지 (4) $k=3$ ($2$원 묶음 $3$개, 고정점 $0$개): $\\dfrac{{}_6\\mathrm{C}_2 \\cdot {}_4\\mathrm{C}_2 \\cdot {}_2\\mathrm{C}_2}{3!} = \\dfrac{15 \\times 6 \\times 1}{6} = 15$가지\n\n\n따라서 구하는 함수 $f$의 개수는 $1 + 15 + 45 + 15 = 76$이다.",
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
    "difficultyReason": "f∘f=id 조건을 1원·2원 순환 분할로 해석하고 2쌍·3쌍 분할의 대칭 중복(2!, 3!)을 정확히 나누어야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "f(f(a))=a를 만족하는 함수가 고정점과 2원 순환(쌍)으로만 분할됨을 이용해 2원 쌍 개수 k=0,1,2,3별 분할 수를 합산한다.",
    "decisiveStep": "k=2, 3에서 같은 크기 쌍의 순서 중복 2!, 3!을 나누어 45, 15를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "합성함수 조건과 분할"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "대합 함수 f(f(a))=a를 1·2원 순환 분할의 수로 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "함수",
      "concept": "대칭성",
      "primaryMethod": "2원 순환 쌍 개수 k=0..3별 분할과 k! 중복 제거 합산"
    },
    "hold": ""
  }
];
