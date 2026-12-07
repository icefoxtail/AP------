/* 22_금당고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "22_금당고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "22_금당고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_금당고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/22_금당고_1학기_중간_고2_확률과통계.js",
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
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_REPEATED_PERM_3_4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_3_4"
    ],
    "content": "${}_3\\Pi_4$의 값을 구하시오. [3점]",
    "choices": [
      "$64$",
      "$81$",
      "$100$",
      "$125$",
      "$243$"
    ],
    "answer": "②",
    "solution": "${}_3\\Pi_4 = 3^4 = 81$이므로 정답은 ②이다.",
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
    "difficultyReason": "중복순열 공식 nΠr = n^r에 값을 바로 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "중복순열 공식 3Π4 = 3^4 = 81을 직접 계산한다.",
    "decisiveStep": "3^4 = 81을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복순열 기호 3Π4의 값 직접 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "순열",
      "primaryMethod": "중복순열 3^4 직접 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_FREQ_TABLE_PROB_17_40",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_FREQ_TABLE_PROB_17_40"
    ],
    "content": "어느 고등학교 학생 $200$명의 몸무게를 $50$ 이상 $60$ 미만, $60$ 이상 $70$ 미만, $70$ 이상 $80$ 미만, $80$ 이상 $90$ 미만, $90$ 이상 $100$ 미만(단위: $\\mathrm{kg}$)의 다섯 구간으로 나누었다. 각 구간의 학생 수는 순서대로 $32,68,55,30,15$명이다. 이 중 임의로 택한 한 학생의 몸무게가 $70\\,\\mathrm{kg}$ 이상 $90\\,\\mathrm{kg}$ 미만일 확률을 구하시오. [3점]",
    "choices": [
      "$\\dfrac{7}{40}$",
      "$\\dfrac{11}{40}$",
      "$\\dfrac{13}{40}$",
      "$\\dfrac{17}{40}$",
      "$\\dfrac{21}{40}$"
    ],
    "answer": "④",
    "solution": "전체 $200$명 중 $70,\\mathrm{kg}$ 이상 $90,\\mathrm{kg}$ 미만인 학생 수는 $55 + 30 = 85$명이므로 구하는 확률은 $$\\dfrac{85}{200} = \\dfrac{17}{40}$$ 정답은 ④이다.",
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
    "difficultyReason": "표에서 두 계급의 도수를 읽어 전체 도수로 나누는 기초 확률 문항이다.",
    "level": "하",
    "primaryMethod": "도수분포표에서 70kg 이상 90kg 미만 도수의 합 85를 전체 200으로 나누어 기약분수로 만든다.",
    "decisiveStep": "(55+30)/200 = 17/40을 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "도수분포표에서 해당 계급의 상대도수(확률) 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "수학적확률",
      "concept": "분할표",
      "primaryMethod": "계급 도수 합산 후 전체 도수 나눗셈"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "CC_REPEATED_COMB_DIST_3H9",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_REPEATED_COMB_DIST_3H9"
    ],
    "content": "똑같은 튤립 $9$송이를 $3$명의 학생에게 나누어 주는 모든 방법의 수를 구하시오. (단, 튤립을 받지 못하는 학생이 있을 수 있다.) [3.2점]",
    "choices": [
      "$45$",
      "$55$",
      "$60$",
      "$66$",
      "$72$"
    ],
    "answer": "②",
    "solution": "세 학생이 받는 튤립의 개수를 $x_1, x_2, x_3$ ($x_i \\ge 0$)이라 하면 $x_1 + x_2 + x_3 = 9$이므로 구하는 방법의 수는 $${}_{3}\\mathrm{H}_{9} = {}_{11}\\mathrm{C}_{9} = {}_{11}\\mathrm{C}_{2} = \\dfrac{11 \\times 10}{2 \\times 1} = 55$$ 정답은 ②이다.",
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
    "difficultyReason": "음이 아닌 정수해의 개수 공식 3H9에 바로 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "같은 튤립 9송이를 3명에게 나누어 주는 경우의 수를 중복조합 3H9로 계산한다.",
    "decisiveStep": "3H9 = 11C2 = 55를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "같은 물건을 서로 다른 사람에게 빈 경우 허용해 분배"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부정방정식",
      "primaryMethod": "중복조합 3H9 = 11C2 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_FIXED_ORDER_PROB_5_120",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_FIXED_ORDER_PROB_5_120"
    ],
    "content": "단어 $\\mathrm{problem}$에 있는 $7$개의 문자를 일렬로 나열할 때, 자음은 알파벳 순서대로 나열될 확률을 구하시오. [3.2점]",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{24}$",
      "$\\dfrac{1}{120}$",
      "$\\dfrac{1}{240}$",
      "$\\dfrac{1}{720}$"
    ],
    "answer": "③",
    "solution": "$7$개의 문자 중 자음은 $\\mathrm{p, r, b, l, m}$의 $5$개이고 서로 다르다. 이 $5$개의 자음이 알파벳 순서($\\mathrm{b, l, m, p, r}$)로 나열될 확률은 전체 $5!$가지 순서 중 $1$가지이므로 $\\dfrac{1}{5!} = \\dfrac{1}{120}$이다. 정답은 ③이다.",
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
    "difficultyReason": "자음 5개의 순열 5! 중 유일한 순서 1가지의 확률을 바로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "서로 다른 자음 5개의 상대적 순서 5!가지 중 알파벳 오름차순 1가지의 비율 1/5!을 구한다.",
    "decisiveStep": "1 / 5! = 1/120을 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "문자 배열에서 특정 부분문자 집합이 순서대로 놓일 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "수학적확률",
      "concept": "순열",
      "primaryMethod": "자음 5개 상대 순서 1/5! 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "CC_RECT_TABLE_PERM_8",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_RECT_TABLE_PERM_8"
    ],
    "content": "$8$명의 학생이 정사각형이 아닌 직사각형 탁자의 긴 두 변에 각각 대칭으로 배치된 세 자리씩, 짧은 두 변의 가운데에 한 자리씩 놓인 총 여덟 자리에 둘러앉는 모든 경우의 수를 구하시오. (단, 회전하여 일치하는 경우는 모두 같은 것으로 본다.) [3.4점]",
    "choices": [
      "$10080$",
      "$15120$",
      "$18000$",
      "$19200$",
      "$20160$"
    ],
    "answer": "⑤",
    "solution": "서로 다른 $8$명을 $8$개 좌석에 앉히는 방법의 수는 $8! = 40320$이고, 직사각형 탁자는 $180^\\circ$ 회전할 때만 자기 자신과 겹치므로 구하는 경우의 수는 $$\\dfrac{8!}{2} = 20160$$ 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "RECTANGULAR_TABLE_8_SEATS",
      "spec": "직사각형 모양의 탁자 둘레에 8개의 좌석이 배치된 그림을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직사각형 탁자의 회전 대칭 수를 이용한 원순열 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 탁자의 2회 회전 대칭을 파악해 8!/2를 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "8명의 일렬 배열 8!을 직사각형 탁자의 180도 회전 대칭 수 2로 나눈다.",
    "decisiveStep": "8!/2 = 20160을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "직사각형 탁자의 대칭성을 반영한 원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "대칭성",
      "primaryMethod": "직사각형 탁자 회전 대칭 8!/2 계산"
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "CC_PIN_2_DIGITS_LEN4_8C2",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_PIN_2_DIGITS_LEN4_8C2"
    ],
    "content": "$1$부터 $8$까지의 자연수 중에서 서로 다른 두 개의 숫자를 택한 후 이 두 개의 숫자를 모두 사용하여 비밀번호를 설정하려고 한다. 비밀번호는 네 자리의 수일 때, 만들 수 있는 비밀번호의 개수를 구하시오. [3.4점]",
    "choices": [
      "$336$",
      "$392$",
      "$420$",
      "$448$",
      "$504$"
    ],
    "answer": "②",
    "solution": "$8$개 중 $2$개의 숫자를 고르는 경우의 수는 ${}_8\\mathrm{C}_2 = 28$이다. 고른 두 숫자로 네 자리 비밀번호를 만들 때, 두 숫자를 모두 사용해야 하므로 한 숫자만 $4$번 쓰는 $2$가지를 제외하면 $2^4 - 2 = 14$가지이다. 따라서 구하는 비밀번호의 개수는 $28 \\times 14 = 392$이다. 정답은 ②이다.",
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
    "difficultyReason": "숫자 선택과 여사건(단일 숫자 배열 제외)을 결합해 곱하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "숫자 2개 선택 8C2에 두 숫자를 모두 쓰는 중복순열 2^4-2를 곱한다.",
    "decisiveStep": "28 × (2^4 - 2) = 392를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "조합으로 숫자 2개를 고른 뒤 모두 사용하는 중복순열 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "여사건",
      "primaryMethod": "숫자 2개 선택 8C2와 중복순열 2^4-2 곱셈"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_MULTINOMIAL_TERMS_6_35",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MULTINOMIAL_TERMS_6_35"
    ],
    "content": "$(x+y+z)^6$의 전개식에서 서로 다른 항의 개수를 $a$, $z$를 포함하지 않는 서로 다른 항의 개수를 $b$라고 할 때, $a+b$의 값을 구하시오. [3.6점]",
    "choices": [
      "$28$",
      "$31$",
      "$33$",
      "$35$",
      "$38$"
    ],
    "answer": "④",
    "solution": "$a = {}_3\\mathrm{H}_6 = {}_8\\mathrm{C}_2 = 28$이고, $z$를 포함하지 않는 항은 $(x+y)^6$의 항과 같으므로 $b = {}_2\\mathrm{H}_6 = {}_7\\mathrm{C}_1 = 7$이다. 따라서 $a + b = 28 + 7 = 35$이다. 정답은 ④이다.",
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
    "difficultyReason": "전체 항 3H6과 z 제외 항 2H6을 각각 구해 더하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "전체 서로 다른 항 3H6=28과 z 제외 항 2H6=7을 각각 중복조합으로 구해 더한다.",
    "decisiveStep": "28 + 7 = 35를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "다항식 전개식의 전체 항과 특정 문자 제외 항 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "다항식",
      "primaryMethod": "전체 항 3H6과 z 제외 항 2H6 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "CC_BINOMIAL_COEFF_EQ_6_5",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_COEFF_EQ_6_5"
    ],
    "content": "$\\left(3x+\\dfrac{a}{x}\\right)^6$의 전개식에서 $x^2$의 계수와 $x^4$의 계수가 같을 때, 양수 $a$의 값을 구하시오. [3.6점]",
    "choices": [
      "$\\dfrac{6}{5}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "①",
    "solution": "일반항은 ${}_6\\mathrm{C}_k (3x)^{6-k}\\left(\\dfrac{a}{x}\\right)^k = {}_6\\mathrm{C}_k 3^{6-k}a^k x^{6-2k}$이다.\n\n\n* $x^2$의 계수 ($k=2$): ${}_6\\mathrm{C}_2 \\cdot 3^4 a^2 = 15 \\times 81 a^2 = 1215 a^2$\n* $x^4$의 계수 ($k=1$): ${}_6\\mathrm{C}_1 \\cdot 3^5 a = 6 \\times 243 a = 1458 a$ $a > 0$이고 $1215a^2 = 1458a$이므로 $a = \\dfrac{1458}{1215} = \\dfrac{6}{5}$이다. 정답은 ①이다.",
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
    "difficultyReason": "일반항 공식을 세워 k=1, 2일 때의 계수를 비교하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "이항정리 일반항에서 x^2(k=2)과 x^4(k=1)의 계수를 같게 두어 양수 a를 구한다.",
    "decisiveStep": "15×81 a^2 = 6×243 a에서 a=6/5를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식 두 항의 계수가 같을 때 미지수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "일반항",
      "primaryMethod": "일반항 차수 비교로 두 계수 등식 풀이"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-008"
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
    "conceptClusterKey": "CC_MULT4_5DIGIT_112233",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_MULT4_5DIGIT_112233"
    ],
    "content": "$6$개의 숫자 $1, 1, 2, 2, 3, 3$에서 $5$개의 숫자를 택하여 만들 수 있는 다섯 자리 자연수 중에서 $4$의 배수의 개수를 구하시오. [3.8점]",
    "choices": [
      "$18$",
      "$20$",
      "$24$",
      "$28$",
      "$32$"
    ],
    "answer": "③",
    "solution": "$4$의 배수가 되려면 끝 두 자리가 $4$의 배수이어야 하므로 가능한 끝 두 자리는 $12$ 또는 $32$뿐이다.\n\n\n* 끝 두 자리가 $12$인 경우: 남은 ${1, 2, 3, 3}$에서 $3$개를 택해 배열하면 ${1,2,3}$ ($3!=6$), ${1,3,3}$ ($3$), ${2,3,3}$ ($3$)으로 $12$개이다.\n* 끝 두 자리가 $32$인 경우: 남은 ${1, 1, 2, 3}$에서 $3$개를 택해 배열하면 ${1,2,3}$ ($6$), ${1,1,2}$ ($3$), ${1,1,3}$ ($3$)으로 $12$개이다. 따라서 구하는 개수는 $12 + 12 = 24$이다. 정답은 ③이다.",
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
    "difficultyReason": "끝 두 자리로 4의 배수 케이스를 나누고 남은 중복 숫자 중 3개를 골라 배열해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "4의 배수 조건으로 끝 두 자리(12, 32)를 분류한 뒤 남은 숫자 4개 중 3개를 뽑아 배열한다.",
    "decisiveStep": "끝이 12인 12가지와 32인 12가지를 더해 24를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "4의 배수 판정법과 같은 것이 있는 순열의 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "배수",
      "primaryMethod": "4의 배수 끝 두 자리 분류 후 같은 것이 있는 순열 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_HOCKEY_STICK_X3_COEFF_A5",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_HOCKEY_STICK_X3_COEFF_A5"
    ],
    "content": "$(1+ax)+(1+ax)^2+(1+ax)^3+\\cdots+(1+ax)^8$의 전개식에서 $x^3$의 계수가 $15750$일 때, 실수 $a$의 값을 구하시오. [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$x^3$의 계수는 $a^3 \\sum_{n=3}^{8}{}_n\\mathrm{C}_3 = a^3,{}_9\\mathrm{C}_4 = 126 a^3$이다. $126 a^3 = 15750 \\implies a^3 = 125$이므로 실수 $a = 5$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "각 항의 x^3 계수를 모아 하키스틱 항등식 9C4로 정리한 뒤 세제곱근을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "파스칼 항등식으로 x^3 계수의 합 9C4 a^3 = 126a^3을 구해 15750과 같게 둔다.",
    "decisiveStep": "126 a^3 = 15750에서 a^3=125, a=5를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항식의 합의 전개식에서 특정 차수 계수를 파스칼 항등식으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "파스칼의삼각형",
      "concept": "계수",
      "primaryMethod": "x^3 계수 합 하키스틱 항등식 9C4 적용"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-010"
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
    "conceptClusterKey": "CC_GRID_PATH_5X3_BLOCKED",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_PATH_5X3_BLOCKED"
    ],
    "content": "가로 $5$칸, 세로 $3$칸인 격자 도로망에서 왼쪽 아래 꼭짓점을 원점으로 한다. 가로·세로로 이웃한 점을 잇는 도로의 길이는 모두 같고, 교차점 $(2,1),(3,2)$ 및 이 점들에 연결된 도로는 이용할 수 없다. $\\mathrm{A}=(0,0)$에서 $\\mathrm{B}=(5,3)$까지 최단거리로 가는 경우의 수를 구하시오. [4점]",
    "choices": [
      "$10$",
      "$14$",
      "$18$",
      "$22$",
      "$26$"
    ],
    "answer": "②",
    "solution": "오른쪽과 위쪽으로만 이동할 때, 막힌 교차점을 제외하고 $0$행부터 각 교차점에 도달하는 최단 경로 수를 더하면 다음과 같다.\n\n\n* $0$행: $1,\\ 1,\\ 1,\\ 1,\\ 1,\\ 1$\n* $1$행: $1,\\ 2,\\ -,\\ 1,\\ 2,\\ 3$\n* $2$행: $1,\\ 3,\\ 3,\\ -,\\ 2,\\ 5$\n* $3$행: $1,\\ 4,\\ 7,\\ 7,\\ 9,\\ 14$ 따라서 $\\mathrm{B}$지점까지 가는 최단 경로의 수는 $14$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "IRREGULAR_LATTICE_PATH_GRID",
      "spec": "직사각형 모양으로 연결된 도로망 위에 출발점 A와 도착점 B를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점별 합의 법칙으로 최단 경로 수를 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "막힌 두 교차점을 피해 격자점마다 합의 법칙을 정확히 적용해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "끊어진 교차점 2곳을 제외하고 각 격자점마다 왼쪽과 아래쪽 값을 합산한다.",
    "decisiveStep": "행별 합의 법칙 누적 결과 B의 값 14를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "장애물이 있는 격자 도로망 최단 경로 수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "최단경로",
      "concept": "합의법칙",
      "primaryMethod": "격자 교차점별 최단 경로 수 누적 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_COUNTING_ARRANGEMENT_PATH",
    "image": "assets/images/22_금당고_1학기_중간_고2_확률과통계_유사/q11-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_금당고_1학기_중간_고2_확률과통계_유사/q11-problem.plan.json"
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
    "conceptClusterKey": "CC_BINOMIAL_MOD7_DAY_SAT",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_MOD7_DAY_SAT"
    ],
    "content": "오늘부터 $9^9$일 후는 수요일이다. 오늘부터 $2^{11}$일 후는 무슨 요일인지 구하시오. [4점]",
    "choices": [
      "수요일",
      "목요일",
      "금요일",
      "토요일",
      "일요일"
    ],
    "answer": "④",
    "solution": "$9^9 = (7+2)^9$을 이항정리로 전개하면 $2^9$을 제외한 모든 항이 $7$의 배수이고, $2^9 = (2^3)^3 = (7+1)^3$이므로 $7$로 나눈 나머지가 $1$이다. 따라서 오늘부터 $1$일 후가 수요일이므로 오늘은 화요일이다. 한편 $2^{11} = 2^9 \\cdot 2^2 = (7+1)^3 \\cdot 4$를 $7$로 나눈 나머지는 $4$이므로, 오늘(화요일)부터 $4$일 후는 토요일이다. 정답은 ④이다.",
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
    "difficultyReason": "이항전개식을 이용해 7로 나눈 나머지를 두 번 구해 요일을 연결해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "이항정리로 9^9과 2^11을 7로 나눈 나머지(각각 1, 4)를 구해 오늘 요일과 목표 요일을 추론한다.",
    "decisiveStep": "9^9≡1, 2^11≡4 (mod 7)로부터 화요일+4일=토요일을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식의 항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리를 이용한 거듭제곱의 나머지 및 요일 추론"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "배수",
      "primaryMethod": "이항전개 7의 배수 분리 후 나머지 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_THEOREM_REMAINDER"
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
    "conceptClusterKey": "CC_OCTAGON_COLORING_16_DIV_8",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_OCTAGON_COLORING_16_DIV_8"
    ],
    "content": "정팔각형의 중심을 여덟 꼭짓점에 각각 연결하고, 여덟 꼭짓점을 지나는 외접원을 그렸다. 이 도형의 $16$개의 영역을 서로 다른 $16$가지 색을 모두 사용하여 칠하는 경우의 수는 $\\dfrac{16!}{k}$이다. 상수 $k$의 값을 구하시오. (단, 각 영역에는 한 가지 색만 칠하고, 회전하여 일치하는 것은 같은 것으로 본다.) [4.2점]",
    "choices": [
      "$16$",
      "$14$",
      "$12$",
      "$10$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "도형은 중심에 대하여 $45^\\circ$씩 회전할 때마다 자기 자신과 겹치므로 회전 대칭의 개수는 $8$이다. 따라서 서로 다른 $16$가지 색을 칠하는 경우의 수는 $\\dfrac{16!}{8}$이므로 $k = 8$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "CIRCLE_INSCRIBED_OCTAGON_16_REGIONS",
      "spec": "8등분 된 정팔각형과 그에 외접하는 원이 이루는 16개 영역의 도형을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정팔각형의 회전 대칭 수 8을 이용한 원순열 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형의 회전 대칭 횟수만 파악하면 16!/8을 바로 구할 수 있는 문항이다.",
    "level": "중",
    "primaryMethod": "정팔각형과 외접원의 8회 회전 대칭성을 이용해 16!을 나누는 수 k=8을 결정한다.",
    "decisiveStep": "45도 단위 8회 회전 대칭으로 k=8을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "정다각형 회전 대칭을 이용한 영역 색칠 원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "대칭성",
      "primaryMethod": "정팔각형 8회 회전 대칭으로 16!/8 도출"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_COUNTING_ARRANGEMENT_ROTATION",
    "image": "assets/images/22_금당고_1학기_중간_고2_확률과통계_유사/q13-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_금당고_1학기_중간_고2_확률과통계_유사/q13-problem.plan.json"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "CC_BINOMIAL_IDENTITIES_TF_D",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_IDENTITIES_TF_D"
    ],
    "content": "다음 <보기>에서 옳은 것을 모두 고르시오. [4.2점]\n\n\n<보기> ㄱ. ${}_{20}\\mathrm{C}_{2} + {}_{20}\\mathrm{C}_{4} + {}_{20}\\mathrm{C}_{6} + \\cdots + {}_{20}\\mathrm{C}_{20} = 2^{19}$ ㄴ. ${}_{40}\\mathrm{C}_{1} - {}_{40}\\mathrm{C}_{2} + {}_{40}\\mathrm{C}_{3} - \\cdots + {}_{40}\\mathrm{C}_{39} - {}_{40}\\mathrm{C}_{40} = 0$ ㄷ. ${}_{11}\\mathrm{C}_{1} + 2\\times{}_{11}\\mathrm{C}_{2} + 3\\times{}_{11}\\mathrm{C}_{3} + \\cdots + 11\\times{}_{11}\\mathrm{C}_{11} = 11\\times 2^{10}$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "* ㄱ: ${}_{20}\\mathrm{C}_{0} = 1$이 빠져 있으므로 합은 $2^{19}-1$이다. (거짓)\n* ㄴ: $(1-1)^{40} = {}_{40}\\mathrm{C}_{0} - ({}_{40}\\mathrm{C}_{1} - {}_{40}\\mathrm{C}_{2} + \\cdots - {}_{40}\\mathrm{C}_{40}) = 0$이므로 구하는 값은 $1$이다. (거짓)\n* ㄷ: $k\\cdot{}_{11}\\mathrm{C}_{k} = 11\\cdot{}_{10}\\mathrm{C}_{k-1}$이므로 합은 $11\\sum_{k=1}^{11}{}_{10}\\mathrm{C}_{k-1} = 11\\times 2^{10}$이다. (참) 따라서 옳은 것은 ㄷ뿐이다. 정답은 ③이다.",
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
    "difficultyReason": "nC0=1의 포함 여부를 세밀하게 확인하고 가중이항계수 합 공식을 적용해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수항 합, 교대합, 가중합 k·nCk = n·(n-1)C(k-1) 항등식으로 각 보기의 참·거짓을 판별한다.",
    "decisiveStep": "0항 누락 여부를 확인해 ㄷ만 참임을 판정한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수의 주요 성질 세 가지를 판별하는 합답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수",
      "primaryMethod": "0차항 누락 판별 및 가중합 공식 적용"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-010"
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
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "H15-PS-01-COMBINATION",
    "category": "조건부확률",
    "tags": [
      "H15-PS-04",
      "H15-PS-04-CONDITIONAL_PROBABILITY",
      "CC_INC_FUNC_COND_PROB_19_84"
    ],
    "content": "두 집합 $X = \\{1, 3, 5\\}$, $Y = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$에 대하여 $f(1)<f(3)<f(5)$를 만족하는 $X$에서 $Y$로의 함수 중 하나를 모든 함수가 같은 확률이 되도록 선택할 때, $f(3) \\le 3$일 확률은 $\\dfrac{q}{p}$이다. $p+q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4.5점]",
    "choices": [
      "$95$",
      "$97$",
      "$99$",
      "$101$",
      "$103$"
    ],
    "answer": "⑤",
    "solution": "$f(1) < f(3) < f(5)$를 만족하는 함수의 전체 개수는 ${}_9\\mathrm{C}_3 = 84$이다. $f(3) \\le 3$인 경우를 $f(3)$의 값으로 나누면\n\n\n* $f(3) = 2$: $f(1) \\in \\{1\\}$ ($1$개), $f(5) \\in \\{3, \\dots, 9\\}$ ($7$개) $\\implies 7$가지\n* $f(3) = 3$: $f(1) \\in \\{1, 2\\}$ ($2$개), $f(5) \\in \\{4, \\dots, 9\\}$ ($6$개) $\\implies 12$가지 따라서 구하는 확률은 $\\dfrac{7+12}{84} = \\dfrac{19}{84}$이므로 $p + q = 84 + 19 = 103$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "가운데 함숫값 f(3)의 경우를 나누어 나머지 두 함숫값의 선택 수를 곱해 더해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "순증가 함수 전체 9C3=84 중 f(3)=2, 3일 때의 경우를 각각 곱의 법칙으로 세어 조건부확률을 구한다.",
    "decisiveStep": "(7+12)/84 = 19/84에서 p+q=103을 얻는다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "순증가 함수 집합을 표본공간으로 하는 조건부확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "조건부확률",
      "concept": "경우분류",
      "primaryMethod": "f(3) 값별 경우 분류 후 9C3으로 나눗셈"
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_FUNCTION_COUNT_VALUE_RESTRICTION_AND_ORDER"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "CC_REPEATED_PERM_RANK_200",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_RANK_200"
    ],
    "content": "숫자 $1, 2, 3, 4$ 중에서 중복을 허락하여 만들 수 있는 자연수를 크기 순으로 나열하면 다음과 같다. $$1, 2, 3, 4, 11, 12, 13, 14, 21, 22, 23, 24, \\cdots$$ 이처럼 수를 작은 수부터 나열할 때, $200$번째 수는 무엇인지 구하시오. [4.7점]",
    "choices": [
      "$2412$",
      "$2414$",
      "$2421$",
      "$2423$",
      "$2431$"
    ],
    "answer": "②",
    "solution": "세 자리 이하의 자연수는 $4 + 4^2 + 4^3 = 84$개이므로 $200$번째 수는 네 자리 수 중 $200 - 84 = 116$번째 수이다. $0$-기반 순번 $115$를 $4$진법으로 나타내면 $$115 = 1 \\times 64 + 3 \\times 16 + 0 \\times 4 + 3 = 1303_{(4)}$$ 각 자릿수에 $1$씩 더하면 구하는 수는 $2414$이다. 정답은 ②이다.",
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
    "difficultyReason": "세 자리 이하 개수를 차감한 뒤 4진법으로 자릿수를 결정해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "1~3자리 개수 84를 빼서 116번째 네 자리 수를 4진법 변환으로 구한다.",
    "decisiveStep": "115 = 1303_(4)에 각 자리 +1을 하여 2414를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복순열로 만든 자연수의 200번째 항 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "자연수",
      "primaryMethod": "자릿수 누적 차감 후 4진법 변환"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_H1_ARRANGEMENT_LEXICOGRAPHIC_RANK"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_4DIGIT_PARITY_SUM_LE14",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_4DIGIT_PARITY_SUM_LE14"
    ],
    "content": "다음 조건을 만족시키는 네 자리 자연수의 개수를 구하시오. [4.9점]\n\n\n<조 건> (가) 천의 자리, 백의 자리는 홀수인 자연수이다. (나) 십의 자리, 일의 자리는 짝수인 자연수이다. (다) 각 자릿수의 합이 $14$ 이하이다.",
    "choices": [
      "$56$",
      "$60$",
      "$64$",
      "$68$",
      "$72$"
    ],
    "answer": "④",
    "solution": "십·일의 자리(짝수 $\\in {2, 4, 6, 8}$)의 합 $E$에 따라 순서쌍 개수를 세면\n\n\n* $E=4$ ($1$개): 홀수 합 $O \\le 10$ ($1+2+3+4+5=15$개) $\\implies 15$\n* $E=6$ ($2$개): $O \\le 8$ ($1+2+3+4=10$개) $\\implies 20$\n* $E=8$ ($3$개): $O \\le 6$ ($1+2+3=6$개) $\\implies 18$\n* $E=10$ ($4$개): $O \\le 4$ ($1+2=3$개) $\\implies 12$\n* $E=12$ ($3$개): $O \\le 2$ ($1$개) $\\implies 3$ 따라서 구하는 개수는 $15 + 20 + 18 + 12 + 3 = 68$이다. 정답은 ④이다.",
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
    "difficultyReason": "짝수 자리 합과 홀수 자리 합의 상한을 각각 경우 분류해 곱의 합으로 계산해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "짝수 두 자리의 합 E(4~12)별로 가능한 홀수 두 자리 합 O<=14-E의 순서쌍 개수를 곱해 합산한다.",
    "decisiveStep": "1×15 + 2×10 + 3×6 + 4×3 + 3×1 = 68을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "자릿수 홀짝 조건과 자릿수 합 상한 조건을 결합한 개수 세기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "경우분류",
      "primaryMethod": "짝수 합별 홀수 합 상한 순서쌍 곱합 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_BALLOON_SELECT_9_R2_4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_BALLOON_SELECT_9_R2_4"
    ],
    "content": "빨간색, 파란색, 노란색, 초록색 풍선 중에서 중복을 허용하여 $9$개의 풍선을 택하려고 한다. 빨간색 풍선은 $2$개 이상 $4$개 이하를 선택하고, 파란색 풍선은 빨간색 풍선의 개수 이상 선택하는 경우의 수를 구하시오. (단, 각 종류의 풍선은 $9$개 이상씩 있고, 선택하지 않는 색의 풍선이 있을 수 있다.) [4.9점]",
    "choices": [
      "$34$",
      "$36$",
      "$38$",
      "$40$",
      "$42$"
    ],
    "answer": "①",
    "solution": "빨간색 풍선 개수 $r \\in {2, 3, 4}$에 대하여 파란색 풍선 개수 $b \\ge r$와 나머지 두 색의 합 $9-r-b$의 경우의 수를 세면\n\n\n* $r=2$: $b=2,\\dots,7$에 대해 ${}_{2}\\mathrm{H}_{7-b} = 8-b$의 합 $= 6+5+4+3+2+1 = 21$\n* $r=3$: $b=3,\\dots,6$에 대해 $7-b$의 합 $= 4+3+2+1 = 10$\n* $r=4$: $b=4, 5$에 대해 $6-b$의 합 $= 2+1 = 3$ 따라서 총 $21 + 10 + 3 = 34$가지이다. 정답은 ①이다.",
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
    "difficultyReason": "r의 값 3가지마다 b의 범위를 나누고 각 경우의 중복조합을 합산해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "빨간색 개수 r=2,3,4별로 파란색 개수 b>=r에 따른 나머지 두 색 중복조합 2H_(9-r-b)를 합산한다.",
    "decisiveStep": "21 + 10 + 3 = 34를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "변수 간 대소 조건이 있는 중복조합 선택 수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "경우분류",
      "primaryMethod": "r=2,3,4 및 b>=r 케이스별 2H 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 5.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_DICE_ISOSCELES_Y3_PROB",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_DICE_ISOSCELES_Y3_PROB"
    ],
    "content": "주사위 한 개를 세 번 던져서 나온 눈의 수를 차례로 $a, b, c$라 할 때, 좌표평면의 세 점 $\\mathrm{A}(-a, 0)$, $\\mathrm{B}(b, 0)$, $\\mathrm{C}(c, 3)$을 꼭짓점으로 하는 삼각형 $\\mathrm{ABC}$가 이등변삼각형일 확률을 구하시오. [5.2점]",
    "choices": [
      "$\\dfrac{11}{216}$",
      "$\\dfrac{12}{216}$",
      "$\\dfrac{13}{216}$",
      "$\\dfrac{14}{216}$",
      "$\\dfrac{15}{216}$"
    ],
    "answer": "③",
    "solution": "전체 경우는 $6^3=216$가지이다. 세 변의 길이의 제곱은 $\\overline{\\mathrm{AB}}^2=(a+b)^2$, $\\overline{\\mathrm{AC}}^2=(a+c)^2+9$, $\\overline{\\mathrm{BC}}^2=(b-c)^2+9$이다.\n① $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$이면 $(b-c)(2a+b+c)=9$이다. 둘째 인수가 첫째보다 크므로 인수는 $(1,9)$이고, $(a,b,c)=(1,4,3),(2,3,2),(3,2,1)$이다.\n② $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}$이면 $(a+c)(a+2b-c)=9$이다. $a+c\\ge2$라서 인수는 $(3,3)$ 또는 $(9,1)$이다. 차례로 $(1,2,2),(2,1,1)$ 및 $(3,2,6),(4,1,5)$를 얻는다.\n③ $\\overline{\\mathrm{AC}}=\\overline{\\mathrm{BC}}$이면 $a+c=|b-c|$에서 $b=a+2c$이다. $c=1$일 때 $a=1,2,3,4$, $c=2$일 때 $a=1,2$로 총 여섯 가지이다.\n세 조건이 겹치려면 세 변이 모두 같아야 하는데 ①은 $b=c+1$, ③은 $b\\ge c+2$이므로 불가능하다. 따라서 구하는 확률은 $\\dfrac{3+4+6}{216}=\\dfrac{13}{216}$이다.",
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
    "difficultyReason": "세 가지 이등변 조건마다 부정방정식의 주사위 해를 빠짐없이 나열해 세어야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "세 변 길이의 제곱이 같아지는 세 경우 AB=AC, AB=BC, AC=BC의 주사위 순서쌍 개수를 각각 센다.",
    "decisiveStep": "총 13개의 순서쌍으로부터 13/216을 구한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "좌표평면 위 삼각형이 이등변삼각형일 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "수학적확률",
      "concept": "이등변삼각형",
      "primaryMethod": "세 변 제곱 등식별 주사위 순서쌍 전수 계수"
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 5.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "H15-PS-01-COMBINATION",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_COMP_FUNC_SURJ_PROB_5_4_5"
    ],
    "content": "집합 $X = \\{a, b, c\\}$, $Y = \\{1, 2, 3, 4, 5\\}$, $Z = \\{d, e\\}$에 대하여 조건 (가)를 만족하는 모든 함수 $f: X \\to Y$ 중에서 임의로 하나를 선택하고, 조건 (나)를 만족하는 모든 함수 $g: Y \\to Z$ 중에서 임의로 하나를 선택한다. 두 함수의 선택은 서로 독립이다. 합성함수 $g \\circ f: X \\to Z$를 만들 때, 이 합성함수의 공역과 치역이 같을 확률을 구하시오. [5.4점]\n\n\n<조 건> (가) $X$의 임의의 두 원소 $i, j$에 대하여 $i \\ne j$이면 $f(i) \\ne f(j)$이다. (나) 함수 $g$는 공역과 치역이 같다.",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{7}{10}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "⑤",
    "solution": "일대일함수 $f$의 개수는 ${}_5\\mathrm{P}_3 = 60$, 공역과 치역이 같은 $g$의 개수는 $2^5 - 2 = 30$이므로 전체 쌍 $(f, g)$는 $60 \\times 30 = 1800$가지이다. $g \\circ f$의 치역이 $Z$가 되지 않는 여사건은 $f$의 치역($3$개)이 $g$에 의해 모두 같은 원소로 대응되는 경우이다.\n\n\n* $g$가 한 원소로 $4$개, 다른 원소로 $1$개를 보내는 경우(${}_5\\mathrm{C}_4 \\times 2 = 10$개): $4$개 중 $3$개를 골라 $f$를 정하는 경우 ${}_4\\mathrm{C}_3 \\times 3! = 24$가지 $\\implies 10 \\times 24 = 240$\n* $g$가 한 원소로 $3$개, 다른 원소로 $2$개를 보내는 경우(${}_5\\mathrm{C}_3 \\times 2 = 20$개): $3$개 중 $3$개를 골라 $f$를 정하는 경우 $3! = 6$가지 $\\implies 20 \\times 6 = 120$ 여사건은 $240 + 120 = 360$가지이므로 구하는 확률은 $1 - \\dfrac{360}{1800} = \\dfrac{4}{5}$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "g의 원상 크기 분할 (4,1)과 (3,2)별로 합성함수가 상수함수가 되는 f의 개수를 여사건으로 세어야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "전체 (f,g) 쌍 60×30에서 f의 치역이 g의 단일 원소로 몰리는 여사건 360가지를 빼서 확률을 구한다.",
    "decisiveStep": "1 - (240+120)/1800 = 4/5를 계산한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "일대일함수와 전사함수의 합성이 전사함수가 될 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "여사건",
      "concept": "일대일함수",
      "primaryMethod": "g의 원상 크기별 상수 합성 여사건 계수"
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_CONSTRAINED_FUNCTION_COUNT"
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
    "conceptClusterKey": "CC_DICE_MUTUAL_EX_ADD_8",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_DICE_MUTUAL_EX_ADD_8"
    ],
    "content": "한 개의 주사위를 두 번 던져서 나오는 눈의 수를 차례대로 $a, b$라고 하자. $a^2+b^2=2ab$인 사건을 $A$, $a+b=8$인 사건을 $B$라 할 때, 다음 물음에 답하시오. [총 10점]\n\n\n(1) $\\mathrm{P}(A)$, $\\mathrm{P}(B)$의 값을 구하는 과정을 서술하시오. (답은 기약분수로 나타내시오.) [4점] (2) 사건 $A, B$가 서로 배반사건인지 판정하고 그 이유를 설명하시오. [3점] (3) $\\mathrm{P}(A \\cup B)$의 값을 구하는 과정을 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) P(A)=1/6, P(B)=5/36 (2) 배반사건이 아님 (3) 5/18",
    "solution": "(1) $a^2+b^2=2ab \\iff (a-b)^2=0 \\iff a=b$이므로 $A = {(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)}$이고 $\\mathrm{P}(A) = \\dfrac{6}{36} = \\dfrac{1}{6}$이다. $a+b=8$인 경우는 $B = {(2,6),(3,5),(4,4),(5,3),(6,2)}$이므로 $\\mathrm{P}(B) = \\dfrac{5}{36}$이다. (2) $(4, 4) \\in A \\cap B$이므로 $A \\cap B \\ne \\varnothing$이다. 따라서 두 사건 $A, B$는 서로 배반사건이 아니다. (3) $\\mathrm{P}(A \\cap B) = \\dfrac{1}{36}$이므로 확률의 덧셈정리에 의하여 $$\\mathrm{P}(A \\cup B) = \\mathrm{P}(A) + \\mathrm{P}(B) - \\mathrm{P}(A \\cap B) = \\dfrac{6}{36} + \\dfrac{5}{36} - \\dfrac{1}{36} = \\dfrac{10}{36} = \\dfrac{5}{18}$$",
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
    "difficultyReason": "사건의 원소를 나열해 교집합 유무를 판정하고 덧셈정리를 적용하는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "사건 A(a=b)와 B(a+b=8)의 교집합 (4,4)를 찾아 배반 여부를 판정하고 덧셈정리로 합사건 확률을 구한다.",
    "decisiveStep": "P(A∩B)=1/36을 빼서 P(A∪B)=5/18을 얻는다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "주사위 두 번 시행에서 배반사건 판정 및 확률의 덧셈정리 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "skill": "확률의덧셈정리",
      "concept": "배반사건",
      "primaryMethod": "사건 원소 나열 및 교집합 확인 후 덧셈정리 적용"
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
    "conceptClusterKey": "CC_STR_5_LEN4_A1_NO_AD",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_STR_5_LEN4_A1_NO_AD"
    ],
    "content": "서로 다른 $5$개의 문자 $\\mathrm{A, B, C, D, E}$ 중에서 중복을 허락하여 네 개를 선택한 후 일렬로 나열할 때, 다음 조건을 만족시키도록 나열하는 경우의 수를 구하는 과정을 서술하시오. [10점]\n\n\n<조 건> (가) 문자 $\\mathrm{A}$는 한 번 이상 나온다. (나) 문자 $\\mathrm{A, D}$는 이웃할 수 없다.",
    "choices": [],
    "answer": "241",
    "solution": "$\\mathrm{A}$가 한 번 이상 나오는 문자열의 개수는 전체 $5^4 = 625$개에서 $\\mathrm{A}$가 없는 $4^4 = 256$개를 뺀 $369$개이다. 이 중 $\\mathrm{AD}$ 또는 $\\mathrm{DA}$가 이웃하는 문자열의 개수를 포함·배제의 원리로 세면, 인접 위치 $(1,2),(2,3),(3,4)$에 $\\mathrm{AD}$ 또는 $\\mathrm{DA}$가 오는 사건을 각각 $E_1, E_2, E_3$라 할 때\n\n\n* $n(E_1) = n(E_2) = n(E_3) = 2 \\times 5^2 = 50$ ($합 = 150$)\n* $n(E_1 \\cap E_2) = n(E_2 \\cap E_3) = 2 \\times 5 = 10$ ($\\mathrm{ADA}, \\mathrm{DAD}$ 꼴)\n* $n(E_1 \\cap E_3) = 2 \\times 2 = 4$\n* $n(E_1 \\cap E_2 \\cap E_3) = 2$ ($\\mathrm{ADAD}, \\mathrm{DADA}$) 따라서 이웃하는 금지 문자열은 $150 - 10 - 10 - 4 + 2 = 128$개이고 모두 $\\mathrm{A}$를 포함하므로 구하는 경우의 수는 $$369 - 128 = 241$$",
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
    "difficultyReason": "여사건과 3개 인접 위치 사건의 포함·배제 원리를 정확히 결합해야 하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "A를 포함하는 문자열 5^4-4^4=369에서 AD·DA 인접 문자열 128개를 포함·배제로 뺀다.",
    "decisiveStep": "369 - (150 - 24 + 2) = 241을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 문자 포함 조건과 두 문자 비이웃 조건이 결합된 중복순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "여사건",
      "primaryMethod": "A 포함 여사건 후 AD 인접 포함·배제 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  }
];
