/* 22_매산고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "22_매산고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "22_매산고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_매산고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/22_매산고_1학기_중간_고2_확률과통계.js",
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
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_SAME_PERM_ENDS_VOWEL_6",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SAME_PERM_ENDS_VOWEL_6"
    ],
    "content": "여섯 개의 문자 $a, a, b, b, c, c$를 일렬로 배열할 때, 양 끝에 모음이 오는 경우의 수는? [3.4점]",
    "choices": [
      "$3$",
      "$6$",
      "$8$",
      "$9$",
      "$12$"
    ],
    "answer": "②",
    "solution": "모음은 $a$뿐이므로 양 끝에 $a$를 하나씩 놓고, 가운데 네 자리에 $b, b, c, c$를 배열하면 되므로 $$\\dfrac{4!}{2!\\,2!} = \\dfrac{24}{4} = 6$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "양 끝을 모음 a로 고정한 뒤 남은 4문자의 같은 것이 있는 순열을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "양 끝에 모음 a 두 개를 고정하고 가운데 4자리에 b,b,c,c를 같은 것이 있는 순열 4!/(2!2!)로 배열한다.",
    "decisiveStep": "4!/(2!2!) = 6을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "양 끝 위치 조건이 있는 같은 것이 있는 순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "순열",
      "primaryMethod": "양 끝 고정 후 4!/(2!2!) 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "CC_SQUARE_4_COLOR_8C4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SQUARE_4_COLOR_8C4"
    ],
    "content": "정사각형의 중심을 지나 두 인접한 변에 각각 평행한 두 직선으로 $4$등분한 $4$개의 영역을 서로 다른 $8$가지 색 중에서 $4$가지 색을 택하여 칠하는 경우의 수는? (단, 각 영역에는 한 가지 색만 칠하고, 회전하여 일치하는 것은 같은 것으로 본다.) [3.4점]",
    "choices": [
      "$210$",
      "$280$",
      "$350$",
      "$420$",
      "$840$"
    ],
    "answer": "④",
    "solution": "$8$가지 색 중 $4$가지를 택하는 경우의 수는 ${}_8\\mathrm{C}_4 = 70$이고, 택한 $4$가지 색을 정사각형의 $4$개 영역에 원순열로 칠하는 경우의 수는 $(4-1)! = 6$이다. 따라서 구하는 경우의 수는 $70 \\times 6 = 420$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "SQUARE_4_QUADRANTS",
      "spec": "두 대각선 또는 십자선으로 4등분된 정사각형 영역 그림을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "8색 중 4색을 선택해 4등분 정사각형에 원순열로 칠하는 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합으로 4색을 고르고 4회 회전 대칭을 원순열 3!로 처리하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "8가지 색 중 4가지를 8C4로 고른 뒤 정사각형 4등분 영역에 원순열 (4-1)!로 칠한다.",
    "decisiveStep": "8C4 × 3! = 70 × 6 = 420을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "색 선택(조합)과 정사각형 회전 대칭(원순열) 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "조합",
      "primaryMethod": "색 선택 8C4와 원순열 3! 곱셈"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_COUNTING_ARRANGEMENT_ROTATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "CC_ALT_CIRCULAR_5_5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_ALT_CIRCULAR_5_5"
    ],
    "content": "남학생 $5$명과 여학생 $5$명이 원탁에 둘러앉을 때, 남학생과 여학생이 교대로 앉는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.) [3.5점]",
    "choices": [
      "$2880$",
      "$3600$",
      "$4320$",
      "$5760$",
      "$14400$"
    ],
    "answer": "①",
    "solution": "남학생 $5$명을 원탁에 앉히는 경우의 수는 $(5-1)! = 4! = 24$이고, 남학생 사이사이의 $5$자리에 여학생 $5$명을 앉히는 경우의 수는 $5! = 120$이다. 따라서 구하는 경우의 수는 $24 \\times 120 = 2880$이다. 정답은 ①이다.",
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
    "difficultyReason": "한 집단을 원순열로 고정한 뒤 다른 집단을 사이 자리에 순열로 배치하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "남학생 5명을 원순열 4!로 먼저 앉힌 뒤 사이 5자리에 여학생 5명을 5!로 교대 배열한다.",
    "decisiveStep": "4! × 5! = 2880을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "남녀 5명씩 원형 교대 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "순열",
      "primaryMethod": "남학생 원순열 4! 후 여학생 5! 교대 배치"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_CIRCULAR_PERMUTATION"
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
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_POS_INT_SOL_SUM9",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_POS_INT_SOL_SUM9"
    ],
    "content": "방정식 $x+y+z=9$에 대하여 양의 정수해의 개수는? [3.5점]",
    "choices": [
      "$21$",
      "$24$",
      "$28$",
      "$36$",
      "$45$"
    ],
    "answer": "③",
    "solution": "$x'=x-1,\\ y'=y-1,\\ z'=z-1$로 놓으면 $x', y', z'$은 음이 아닌 정수이고 $x'+y'+z'=6$이다. 따라서 구하는 해의 개수는 ${}_3\\mathrm{H}_6 = {}_8\\mathrm{C}_2 = 28$이다. 정답은 ③이다.",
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
    "difficultyReason": "양의 정수해 조건을 1씩 치환해 중복조합 공식에 바로 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "x,y,z >= 1 조건을 1씩 빼서 음이 아닌 정수해 x'+y'+z'=6의 개수 3H6으로 구한다.",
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
      "why": "방정식 x+y+z=9의 양의 정수해 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부정방정식",
      "primaryMethod": "양의 정수해 치환 후 3H6 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "CC_BINOMIAL_COEFF_X8_720",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_COEFF_X8_720"
    ],
    "content": "$(2x^2-3x)^5$의 전개식에서 $x^8$의 계수는? [3.6점]",
    "choices": [
      "$-720$",
      "$-360$",
      "$360$",
      "$540$",
      "$720$"
    ],
    "answer": "⑤",
    "solution": "일반항은 ${}_5\\mathrm{C}_k (2x^2)^{5-k}(-3x)^k = {}_5\\mathrm{C}_k 2^{5-k}(-3)^k x^{10-k}$이다. $10-k=8$에서 $k=2$이므로 구하는 계수는 $${}_5\\mathrm{C}_2 \\cdot 2^3 \\cdot (-3)^2 = 10 \\times 8 \\times 9 = 720$$ 정답은 ⑤이다.",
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
    "difficultyReason": "일반항 공식을 세워 k=2를 대입해 계산하는 기초 이항정리 문항이다.",
    "level": "하",
    "primaryMethod": "이항정리 일반항에서 지수 10-k=8이 되는 k=2를 대입해 계수를 구한다.",
    "decisiveStep": "5C2 × 2^3 × (-3)^2 = 720을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식 일반항을 이용한 특정 차수 항의 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "일반항",
      "primaryMethod": "일반항 지수 10-k=8 조건 계수 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "CC_FIXED_ORDER_4NUM_3LET_210",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FIXED_ORDER_4NUM_3LET_210"
    ],
    "content": "$4$개의 숫자 $1, 2, 3, 4$와 $3$개의 문자 $a, b, c$를 일렬로 나열할 때, $c12a34b$, $1ab23c4$와 같이 숫자는 크기가 작은 것부터 순서대로 나열하는 경우의 수는? [3.7점]",
    "choices": [
      "$140$",
      "$210$",
      "$280$",
      "$350$",
      "$420$"
    ],
    "answer": "②",
    "solution": "$7$개의 자리 중 숫자 $4$개가 들어갈 자리를 고르면 숫자 순서가 자동으로 정해지고, 나머지 $3$자리에 $a, b, c$를 배열하면 되므로 $${}_7\\mathrm{C}_4 \\times 3! = 35 \\times 6 = 210$$ 정답은 ②이다.",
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
    "difficultyReason": "순서 고정 숫자의 자리를 조합으로 고르고 문자를 배열하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "7자리 중 순서가 고정된 숫자 4개의 자리를 7C4로 고르고 나머지 3자리에 문자를 3!로 배열한다.",
    "decisiveStep": "7C4 × 3! = 210을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "상대 순서가 고정된 원소가 포함된 일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "조합",
      "primaryMethod": "숫자 자리 선택 7C4와 문자 배열 3! 곱셈"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_BLOOD_TYPE_PROB_11_20",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_BLOOD_TYPE_PROB_11_20"
    ],
    "content": "학생 $40$명의 혈액형을 조사하였더니 $\\mathrm{A}$형 $12$명, $\\mathrm{B}$형 $10$명, $\\mathrm{AB}$형 $8$명, $\\mathrm{O}$형 $10$명이었다. 이 중에서 임의로 한 명을 뽑을 때 혈액형이 $\\mathrm{A}$형 또는 $\\mathrm{B}$형일 확률은? [3.7점]",
    "choices": [
      "$\\dfrac{3}{10}$",
      "$\\dfrac{9}{20}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{11}{20}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "④",
    "solution": "$\\mathrm{A}$형 또는 $\\mathrm{B}$형인 학생 수는 $12 + 10 = 22$명이므로 구하는 확률은 $\\dfrac{22}{40} = \\dfrac{11}{20}$이다. 정답은 ④이다.",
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
    "difficultyReason": "표에서 두 항목의 도수를 더해 전체로 나누는 기초 확률 문항이다.",
    "level": "하",
    "primaryMethod": "혈액형 조사표에서 A형과 B형 학생 수의 합 22를 전체 40으로 나누어 기약분수로 구한다.",
    "decisiveStep": "(12+10)/40 = 11/20을 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "표에서 배반인 두 사건의 합사건 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "수학적확률",
      "concept": "배반사건",
      "primaryMethod": "A형·B형 학생 수 합산 후 전체 나눗셈"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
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
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_GRID_5X4_BLOCKED_PQ",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_5X4_BLOCKED_PQ"
    ],
    "content": "가로 $5$칸, 세로 $4$칸의 격자 도로망에서 왼쪽 아래 꼭짓점을 원점으로 한다. 가로·세로로 이웃한 점을 잇는 도로의 길이는 모두 같고, 교차점 $(3,2)$와 이 점에 연결된 도로는 이용할 수 없다. $\\mathrm{P}=(0,0)$에서 $\\mathrm{Q}=(5,4)$까지 가는 최단 경로의 수는? [3.8점]",
    "choices": [
      "$82$",
      "$78$",
      "$74$",
      "$70$",
      "$66$"
    ],
    "answer": "⑤",
    "solution": "오른쪽과 위쪽으로만 이동할 때, 막힌 교차점을 제외하고 $0$행부터 각 교차점에 도달하는 최단 경로 수를 더하면 다음과 같다.\n\n\n* $0$행: $1,\\ 1,\\ 1,\\ 1,\\ 1,\\ 1$\n* $1$행: $1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6$\n* $2$행: $1,\\ 3,\\ 6,\\ -,\\ 5,\\ 11$\n* $3$행: $1,\\ 4,\\ 10,\\ 10,\\ 15,\\ 26$\n* $4$행: $1,\\ 5,\\ 15,\\ 25,\\ 40,\\ 66$ 따라서 $\\mathrm{Q}$까지 가는 최단 경로의 수는 $66$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "IRREGULAR_LATTICE_PATH_GRID",
      "spec": "지점 P에서 지점 Q까지 가는 변형 격자 도로망을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점별 합의 법칙으로 최단 경로 수를 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "끊어진 교차점을 피해 각 격자점의 최단 경로 수를 차례로 누적해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "끊어진 교차점을 0으로 두고 격자점마다 왼쪽과 아래쪽 값을 더해 나가는 합의 법칙을 적용한다.",
    "decisiveStep": "행별 누적 합산 결과 Q의 값 66를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "끊어진 교차점이 있는 격자 도로망 최단 경로 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "최단경로",
      "concept": "합의법칙",
      "primaryMethod": "격자 교차점별 경로 수 누적 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_매산고_1학기_중간_고2_확률과통계_유사/q08-solution.plan.json",
    "solutionImage": "assets/images/22_매산고_1학기_중간_고2_확률과통계_유사/q08-solution.svg"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "CC_TRIANGLE_TABLE_9",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_TRIANGLE_TABLE_9"
    ],
    "content": "$9$명의 학생을 정삼각형 모양의 탁자 각 변의 꼭짓점이 아닌 자리 세 곳에 모두 앉히는 방법의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.) [3.8점]",
    "choices": [
      "$8!$",
      "$8! \\times 2$",
      "$8! \\times 3$",
      "$8! \\times 6$",
      "$9!$"
    ],
    "answer": "③",
    "solution": "$9$명을 $9$자리에 배열하는 방법의 수는 $9!$이고, 정삼각형 탁자는 $120^\\circ$씩 회전하는 $3$가지가 일치하므로 구하는 방법의 수는 $$\\dfrac{9!}{3} = 8! \\times 3$$ 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "TRIANGLE_TABLE_9_SEATS",
      "spec": "정삼각형 모양의 탁자 각 변에 3명씩 총 9명이 앉는 좌석 배치도를 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정삼각형 탁자의 회전 대칭 수 3을 이용한 원순열 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형 탁자의 회전 대칭 수 3으로 9!을 나누는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "9명의 일렬 배열 9!을 정삼각형 탁자의 3회 회전 대칭으로 나누어 8!×3을 구한다.",
    "decisiveStep": "9!/3 = 8! × 3을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "정삼각형 탁자의 3회 회전 대칭을 이용한 다각형 원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "대칭성",
      "primaryMethod": "정삼각형 탁자 3회 회전 대칭 9!/3 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_COUNTING_ARRANGEMENT_ROTATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_PROB_AXIOMS_TF_GN",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_PROB_AXIOMS_TF_GN"
    ],
    "content": "표본공간을 $S$, 절대로 일어나지 않을 사건을 $\\varnothing$이라 할 때, 임의의 두 사건 $A, B$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은? [3.9점]\n\n\n<보기> ㄱ. $0 \\le \\mathrm{P}(A) \\le 1$ ㄴ. $\\mathrm{P}(S) - \\mathrm{P}(\\varnothing) = 1$ ㄷ. $\\mathrm{P}(A) + \\mathrm{P}(B) \\le 1$ ㄹ. $A \\cup B = S$이면, $\\mathrm{P}(A) + \\mathrm{P}(B) = 1$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "* ㄱ: 확률의 기본 성질에 의해 $0 \\le \\mathrm{P}(A) \\le 1$이다. (참)\n* ㄴ: $\\mathrm{P}(S)=1,\\ \\mathrm{P}(\\varnothing)=0$이므로 $\\mathrm{P}(S)-\\mathrm{P}(\\varnothing)=1$이다. (참)\n* ㄷ: $A=B=S$이면 $\\mathrm{P}(A)+\\mathrm{P}(B)=2$이므로 거짓이다.\n* ㄹ: $A=B=S$이면 $A\\cup B=S$이지만 $\\mathrm{P}(A)+\\mathrm{P}(B)=2$이므로 거짓이다. 따라서 옳은 것은 ㄱ, ㄴ이다. 정답은 ⑤이다.",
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
    "difficultyReason": "확률의 공리와 합사건·전사건에 대한 반례를 정확히 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "확률의 공리와 전사건·공사건 성질 및 반례 A=B=S를 적용해 참·거짓을 판별한다.",
    "decisiveStep": "반례 A=B=S로 ㄷ, ㄹ이 거짓이고 ㄱ, ㄴ만 참임을 판정한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "표본공간과 사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 성질 참·거짓 판별 합답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "수학적확률",
      "concept": "확률",
      "primaryMethod": "확률의 기본 성질 및 반례 판별"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "CC_REPEATED_PERM_INC_1_2_302",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_INC_1_2_302"
    ],
    "content": "$6$개의 숫자 $1, 2, 3, 5, 7, 9$ 중에서 중복을 허용하여 네 자리 자연수를 만들 때, 숫자 $1$과 숫자 $2$를 반드시 포함하는 것의 개수는? [3.9점]",
    "choices": [
      "$256$",
      "$302$",
      "$348$",
      "$396$",
      "$420$"
    ],
    "answer": "②",
    "solution": "전체 네 자리 수는 $6^4 = 1296$개, $1$이 없는 수는 $5^4 = 625$개, $2$가 없는 수는 $5^4 = 625$개, $1$과 $2$가 모두 없는 수는 $4^4 = 256$개이다. 포함·배제의 원리에 의하여 구하는 개수는 $$6^4 - 2 \\times 5^4 + 4^4 = 1296 - 1250 + 256 = 302$$ 정답은 ②이다.",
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
    "difficultyReason": "전체 중복순열에서 두 여사건의 합집합을 포함·배제의 원리로 빼야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "전체 중복순열 6^4에서 1 제외와 2 제외를 각각 뺀 뒤 둘 다 제외한 4^4을 더하는 포함·배제를 적용한다.",
    "decisiveStep": "6^4 - 2·5^4 + 4^4 = 302를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 두 숫자를 반드시 포함하는 중복순열 포함·배제"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "여사건",
      "primaryMethod": "두 필수 숫자 포함 조건 포함·배제 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_EQ_COEFF_2SQRT2",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_EQ_COEFF_2SQRT2"
    ],
    "content": "$(2x-a)^5$의 전개식에서 $x$의 계수와 $x^3$의 계수가 서로 같을 때, 양수 $a$의 값은? [4점]",
    "choices": [
      "$\\sqrt{2}$",
      "$2$",
      "$\\sqrt{6}$",
      "$2\\sqrt{2}$",
      "$3$"
    ],
    "answer": "④",
    "solution": "* $x$의 계수: ${}_5\\mathrm{C}_1 (2x)^1 (-a)^4$의 계수 $= 10a^4$\n* $x^3$의 계수: ${}_5\\mathrm{C}_3 (2x)^3 (-a)^2$의 계수 $= 10 \\times 8 \\times a^2 = 80a^2$ $a > 0$이고 $10a^4 = 80a^2$이므로 $a^2 = 8$, 즉 $a = 2\\sqrt{2}$이다. 정답은 ④이다.",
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
    "difficultyReason": "일반항에서 두 항의 계수를 각각 구해 방정식을 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "일반항에서 x항(10a^4)과 x^3항(80a^2)의 계수를 같게 두어 양수 a=2sqrt(2)를 구한다.",
    "decisiveStep": "10a^4 = 80a^2에서 a^2=8, a=2sqrt(2)를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식 두 항의 계수 일치 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수",
      "primaryMethod": "두 항 계수 등식 10a^4=80a^2 풀이"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT"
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
    "conceptClusterKey": "CC_STR_3_LEN5_AT_LEAST_2A",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_STR_3_LEN5_AT_LEAST_2A"
    ],
    "content": "세 문자 $a, b, c$ 중에서 중복을 허락하여 $5$개를 택해 일렬로 나열할 때, 문자 $a$가 두 번 이상 나오는 경우의 수는? [4점]",
    "choices": [
      "$131$",
      "$145$",
      "$163$",
      "$179$",
      "$211$"
    ],
    "answer": "①",
    "solution": "전체 경우의 수는 $3^5 = 243$이다.\n\n\n* $a$가 $0$번 나오는 경우: $2^5 = 32$\n* $a$가 $1$번 나오는 경우: ${}_5\\mathrm{C}_1 \\times 2^4 = 5 \\times 16 = 80$ 따라서 구하는 경우의 수는 $243 - (32 + 80) = 131$이다. 정답은 ①이다.",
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
    "difficultyReason": "전체에서 a가 0회, 1회인 여사건을 빼는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "전체 중복순열 3^5에서 a가 0번 또는 1번 나오는 여사건을 빼서 구한다.",
    "decisiveStep": "243 - (32 + 80) = 131을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 문자가 2회 이상 등장하는 중복순열 여사건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "여사건",
      "primaryMethod": "전체 3^5에서 a 0회·1회 여사건 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "CC_BINOMIAL_DIGIT_SUM_8_72",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_DIGIT_SUM_8_72"
    ],
    "content": "자연수 $N$에 대하여 $$N = 9^2\\times{}_8\\mathrm{C}_1 + 9^3\\times{}_8\\mathrm{C}_2 + 9^4\\times{}_8\\mathrm{C}_3 + \\cdots + 9^9\\times{}_8\\mathrm{C}_8$$ 일 때, $N$의 각 자리의 숫자의 합을 구하면? [4.1점]",
    "choices": [
      "$18$",
      "$54$",
      "$72$",
      "$81$",
      "$90$"
    ],
    "answer": "③",
    "solution": "주어진 식을 $9$로 묶어 이항정리를 적용하면 $$N = 9\\sum_{k=1}^{8}{}_8\\mathrm{C}_k 9^k = 9{(1+9)^8 - 1} = 9(10^8 - 1) = 899999991$$ 따라서 각 자리의 숫자의 합은 $8 + 9 \\times 7 + 1 = 72$이다. 정답은 ③이다.",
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
    "difficultyReason": "0차항이 빠진 이항전개 합을 9(10^8-1)로 정리해 실제 자릿수 합을 구해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "9를 묶어낸 뒤 이항정리 (1+9)^8 - 1 = 10^8 - 1로 N의 자릿수를 직접 구해 합산한다.",
    "decisiveStep": "9(10^8-1) = 899999991의 자릿수 합 72를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 거듭제곱 합을 10^n 꼴로 변환해 자릿수 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "자연수",
      "primaryMethod": "9(10^8-1) 전개 후 자릿수 합 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "CC_EVEN_BINOMIAL_PROB_SUM_13",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_EVEN_BINOMIAL_PROB_SUM_13"
    ],
    "content": "$x = 0, 1, 2, \\dots, 13$에 대하여 $f(x) = {}_{13}\\mathrm{C}_x\\left(\\dfrac{1}{4}\\right)^{13-x}\\left(\\dfrac{3}{4}\\right)^x$이라 할 때, $f(0) + f(2) + f(4) + \\cdots + f(12)$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{1}{2}\\left(1 - \\dfrac{1}{2^{12}}\\right)$",
      "$\\dfrac{1}{2}\\left(1 - \\dfrac{1}{2^{13}}\\right)$",
      "$\\dfrac{1}{2}\\left(1 + \\dfrac{1}{2^{13}}\\right)$",
      "$1 - \\dfrac{1}{2^{13}}$",
      "$1 - \\dfrac{1}{4^{13}}$"
    ],
    "answer": "②",
    "solution": "$p = \\dfrac{3}{4},\\ q = \\dfrac{1}{4}$이라 두면 구하는 합은 $(q+p)^{13}$과 $(q-p)^{13}$의 전개식에서 지수 $x$가 짝수인 항만의 합이므로 $$\\dfrac{(q+p)^{13} + (q-p)^{13}}{2} = \\dfrac{1^{13} + \\left(-\\dfrac{1}{2}\\right)^{13}}{2} = \\dfrac{1}{2}\\left(1 - \\dfrac{1}{2^{13}}\\right)$$ 정답은 ②이다.",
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
    "difficultyReason": "(q+p)^13과 (q-p)^13의 평균을 취해 짝수 항만 남기는 이항계수 성질을 적용해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "이항전개식 (q+p)^13과 (q-p)^13을 더하고 2로 나누어 짝수 차수 항만의 합을 구한다.",
    "decisiveStep": "{1 + (-1/2)^13}/2 = 1/2(1 - 1/2^13)을 도출한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항정리를 이용한 짝수 번째 항의 확률 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "대칭성",
      "primaryMethod": "(q+p)^13과 (q-p)^13 평균으로 짝수 항 합 도출"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "CC_PROB_DEMORGAN_PB_04",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_PROB_DEMORGAN_PB_04"
    ],
    "content": "두 사건 $A, B$에 대하여 $$\\mathrm{P}(A^C \\cap B) = 0.15,\\quad \\mathrm{P}(A^C \\cup B^C) = 0.75,\\quad \\mathrm{P}(A) = 0.55$$ 일 때, $\\mathrm{P}(B)$는? [4.2점]",
    "choices": [
      "$0.3$",
      "$0.4$",
      "$0.5$",
      "$0.6$",
      "$0.7$"
    ],
    "answer": "②",
    "solution": "드모르간의 법칙에 의하여 $\\mathrm{P}(A\\cap B) = 1 - \\mathrm{P}(A^C \\cup B^C) = 1 - 0.75 = 0.25$이다. 또한 $\\mathrm{P}(B) = \\mathrm{P}(A\\cap B) + \\mathrm{P}(A^C\\cap B) = 0.25 + 0.15 = 0.4$이다. 정답은 ②이다.",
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
    "difficultyReason": "드모르간 법칙으로 교집합 확률을 구하고 B를 두 배반사건으로 분할해 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "드모르간 법칙으로 P(A∩B)=0.25를 구한 뒤 P(A^C∩B)=0.15를 더해 P(B)를 구한다.",
    "decisiveStep": "P(A∩B)=0.25에 P(A^C∩B)=0.15를 더해 0.4를 얻는다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "드모르간 법칙과 차집합 확률을 이용한 사건 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "드모르간법칙",
      "concept": "확률",
      "primaryMethod": "드모르간 법칙 및 B=(A∩B)∪(A^C∩B) 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_QUAD_NO_REAL_ROOT_DICE_2_3",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_QUAD_NO_REAL_ROOT_DICE_2_3"
    ],
    "content": "한 개의 주사위를 두 번 던져서 첫 번째 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라 할 때, 방정식 $$x^2 - (a+b)x + ab + 2 = 0$$ 의 실근이 존재하지 않을 확률은? [4.3점]",
    "choices": [
      "$\\dfrac{4}{9}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{7}{12}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "④",
    "solution": "이차방정식의 판별식 $D = (a+b)^2 - 4(ab+2) = (a-b)^2 - 8 < 0$이어야 하므로 $|a-b| \\le 2$이다.\n\n\n* $|a-b|=0$: $6$개\n* $|a-b|=1$: $10$개\n* $|a-b|=2$: $8$개 따라서 조건을 만족하는 순서쌍은 $6+10+8 = 24$개이고 구하는 확률은 $\\dfrac{24}{36} = \\dfrac{2}{3}$이다. 정답은 ④이다.",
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
    "difficultyReason": "판별식을 (a-b)^2-8로 변형하여 |a-b|<=2인 주사위 순서쌍을 세어야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 D=(a-b)^2-8<0에서 |a-b|<=2인 주사위 순서쌍 24개를 세어 36으로 나눈다.",
    "decisiveStep": "(6+10+8)/36 = 2/3을 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "이차방정식 허근 조건(판별식)과 주사위 확률 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "판별식",
      "concept": "이차방정식",
      "primaryMethod": "판별식 (a-b)^2<8 부등식 만족 순서쌍 계수"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "CC_FUNC_COUNT_5P3_5C3_5H3",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_FUNC_COUNT_5P3_5C3_5H3"
    ],
    "content": "집합 $X=\\{1, 2, 3\\}$에서 집합 $Y=\\{1, 2, 3, 4, 5\\}$로의 함수 $f$ 중에서 다음 조건을 만족시키는 함수의 개수를 구하시오. [5점] (1) $x_1 \\ne x_2$이면 $f(x_1) \\ne f(x_2)$인 함수의 개수 (2) $x_1 < x_2$이면 $f(x_1) < f(x_2)$인 함수의 개수 (3) $x_1 < x_2$이면 $f(x_1) \\le f(x_2)$인 함수의 개수",
    "choices": [],
    "answer": "(1) 60, (2) 10, (3) 35",
    "solution": "(1) 일대일함수의 개수이므로 ${}_5\\mathrm{P}_3 = 5 \\times 4 \\times 3 = 60$ (2) 순증가함수의 개수이므로 ${}_5\\mathrm{C}_3 = 10$ (3) 비감소함수의 개수이므로 ${}_5\\mathrm{H}_3 = {}_7\\mathrm{C}_3 = 35$",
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
    "difficultyReason": "일대일, 순증가, 비감소 함수에 각각 순열, 조합, 중복조합을 대응시키는 기본 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "일대일함수(5P3), 순증가함수(5C3), 비감소함수(5H3) 공식을 각각 적용해 구한다.",
    "decisiveStep": "5P3=60, 5C3=10, 5H3=35를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "세 가지 조건별 함수의 개수 비교 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "일대일함수",
      "primaryMethod": "함수 조건별 순열·조합·중복조합 적용"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_HOCKEY_STICK_4H0_4H4_70",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_HOCKEY_STICK_4H0_4H4_70"
    ],
    "content": "${}_4\\mathrm{H}_0 + {}_4\\mathrm{H}_1 + {}_4\\mathrm{H}_2 + {}_4\\mathrm{H}_3 + {}_4\\mathrm{H}_4$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "70",
    "solution": "${}_4\\mathrm{H}_k = {}_{k+3}\\mathrm{C}_3$이므로 구하는 합은 $${}_3\\mathrm{C}_3 + {}_4\\mathrm{C}_3 + {}_5\\mathrm{C}_3 + {}_6\\mathrm{C}_3 + {}_7\\mathrm{C}_3 = {}_8\\mathrm{C}_4 = \\dfrac{8\\times 7\\times 6\\times 5}{4\\times 3\\times 2\\times 1} = 70$$",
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
    "difficultyReason": "중복조합을 조합으로 변환해 파스칼 항등식을 적용하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "중복조합을 조합으로 바꾼 뒤 파스칼의 삼각형 하키스틱 항등식으로 합 8C4=70을 구한다.",
    "decisiveStep": "3C3+4C3+...+7C3 = 8C4 = 70을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "중복조합의 합을 하키스틱 항등식으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "파스칼의삼각형",
      "concept": "중복조합",
      "primaryMethod": "조합 변환 후 하키스틱 항등식 8C4 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_MUTUALLY_EX_COUNT_12",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_MUTUALLY_EX_COUNT_12"
    ],
    "content": "표본공간 $S=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$에 대하여 두 사건 $A, B$가 $A=\\{1, 2, 3, 4\\}$, $B=\\{2, 4, 6, 8\\}$일 때, 다음 조건을 만족시키는 사건 $C$의 개수를 구하시오. [5점]\n\n\n(가) $A$와 $C$는 서로 배반사건이다. (나) $B$와 $C$는 서로 배반사건이 아니다.",
    "choices": [],
    "answer": "12",
    "solution": "(가)에 의하여 $C \\subset S \\setminus A = {5, 6, 7, 8}$이다. (나)에 의하여 $B \\cap C \\ne \\varnothing$이므로 $C$는 $6$ 또는 $8$을 적어도 하나 포함해야 한다. 따라서 ${5, 6, 7, 8}$의 전체 부분집합 $2^4 = 16$개에서 $6, 8$을 모두 포함하지 않는 ${5, 7}$의 부분집합 $2^2 = 4$개를 빼면 $16 - 4 = 12$개이다.",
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
    "difficultyReason": "배반 조건으로 여집합을 제한하고 비배반 조건을 여사건으로 제외해야 하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "A와의 배반 조건으로 C를 {5,6,7,8}의 부분집합으로 제한하고 B와 교집합이 공집합인 4개를 뺀다.",
    "decisiveStep": "2^4 - 2^2 = 12를 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "배반사건 조건과 비배반사건 조건을 만족하는 사건(부분집합) 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "배반사건",
      "concept": "부분집합",
      "primaryMethod": "S\\A 부분집합에서 B와 배반인 경우 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 10,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_COMP_SURJ_FIXED_F_4_5",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_COMP_SURJ_FIXED_F_4_5"
    ],
    "content": "세 집합 $X=\\{1, 2, 3\\}$, $Y=\\{1, 2, 3, 4, 5\\}$, $Z=\\{0, 1\\}$에 대하여 조건 (가)를 만족시키는 모든 함수 $f: X \\to Y$ 중에서 임의로 하나를 택하고, 조건 (나)를 만족시키는 모든 함수 $g: Y \\to Z$ 중에서 임의로 하나를 택한다. 두 함수의 선택은 서로 독립이다. 합성함수 $g \\circ f: X \\to Z$를 만든다. 다음 물음에 답하시오. [총 10점]\n\n\n(가) 정의역 $X$의 두 원소 $x_1, x_2$에 대하여 $x_1 \\ne x_2$이면 $f(x_1) \\ne f(x_2)$ (나) 함수 $g$의 치역은 $Z$이다.\n\n\n(1) 고정된 하나의 함수 $f$에 대하여 만들 수 있는 서로 다른 합성함수 $g \\circ f$의 개수를 서술하시오. [6점] (2) 합성함수 $g \\circ f$의 치역이 $Z$일 확률을 서술하시오. [4점]",
    "choices": [],
    "answer": "(1) 8, (2) 4/5",
    "solution": "(1) $f$는 일대일함수이므로 $f(1), f(2), f(3)$은 $Y$의 서로 다른 $3$개 원소이다. 이 $3$개 원소에서의 $g$의 함숫값을 순서대로 적은 세 값 $(g(f(1)), g(f(2)), g(f(3)))$이 모두 $0$이거나 모두 $1$이더라도 나머지 $Y$의 $2$개 원소 중 적어도 하나를 반대 값으로 정하면 $g$의 치역은 $Z$가 된다. 따라서 가능한 서로 다른 합성함수 $g \\circ f$의 개수는 $2^3 = 8$이다. (2) 전사함수 $g: Y \\to Z$의 개수는 $2^5 - 2 = 30$이다. 고정된 $f$에 대하여 $g \\circ f$의 치역이 $Z$가 아닌 경우(상수함수)는 $f(1), f(2), f(3)$의 함숫값이 모두 $0$이고 나머지 $2$개 원소의 함숫값이 모두 $0$은 아닌 $2^2 - 1 = 3$가지, 모두 $1$이고 나머지 $2$개 원소의 함숫값이 모두 $1$은 아닌 $3$가지로 총 $6$가지이다. 따라서 구하는 확률은 $\\dfrac{30 - 6}{30} = \\dfrac{24}{30} = \\dfrac{4}{5}$이다.",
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
    "difficultyReason": "전사함수 g의 조건 하에서 f의 치역 3원소 외부의 2원소 배정 자유도를 따져 여사건 확률을 구해야 하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "고정된 단사 f의 치역 3원소 위에서의 g의 이진 배열 2^3을 세고, 상수함수가 되는 g의 개수 6을 30에서 빼서 확률을 구한다.",
    "decisiveStep": "(30 - 6)/30 = 4/5를 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "합성함수의 개수와 치역이 공역과 같을 확률 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "여사건",
      "concept": "일대일함수",
      "primaryMethod": "f 치역 외 2원소 전사 제약 기반 여사건 확률"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "CC_DIST_DIFF_CANDY_6_A1_BLE2",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_DIST_DIFF_CANDY_6_A1_BLE2"
    ],
    "content": "세 명의 학생 $A, B, C$에게 서로 다른 종류의 사탕 $6$개를 다음 규칙에 따라 남김없이 나누어 주는 경우의 수를 서술하시오. (단, 사탕을 받지 못하는 학생이 있을 수 있다.) [10점]\n\n\n(가) 학생 $A$는 적어도 하나의 사탕을 받는다. (나) 학생 $B$가 받는 사탕의 개수는 $2$ 이하이다.",
    "choices": [],
    "answer": "474",
    "solution": "학생 $B$가 받는 사탕의 개수를 $k$ ($k = 0, 1, 2$)라 하자. $6$개의 사탕 중 $B$에게 줄 $k$개를 고르는 경우의 수는 ${}_6\\mathrm{C}_k$이고, 나머지 $6-k$개의 사탕은 각각 $A$ 또는 $C$에게 나누어 주되 모두 $C$에게 가는 $1$가지를 제외해야 하므로 $2^{6-k} - 1$가지이다.\n\n\n* $k=0$: ${}_6\\mathrm{C}_0 (2^6 - 1) = 1 \\times 63 = 63$\n* $k=1$: ${}_6\\mathrm{C}_1 (2^5 - 1) = 6 \\times 31 = 186$\n* $k=2$: ${}_6\\mathrm{C}_2 (2^4 - 1) = 15 \\times 15 = 225$ 따라서 구하는 경우의 수는 $63 + 186 + 225 = 474$이다.",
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
    "difficultyReason": "B의 개수 k=0,1,2로 분류하고 각 경우마다 조합과 여사건 중복순열(2^(6-k)-1)을 곱해 합산해야 하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "B가 받는 사탕 개수 k=0,1,2별로 B의 사탕을 고른 뒤 나머지를 A>=1 조건으로 A,C에 분배하는 중복순열을 합산한다.",
    "decisiveStep": "63 + 186 + 225 = 474를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "서로 다른 사탕 분배에서 상한과 최소 개수 조건 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "경우분류",
      "primaryMethod": "B 개수 k=0,1,2 분류 후 조합×(2^(6-k)-1) 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  }
];
