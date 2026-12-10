window.examTitle = "23_제일고_1학기_중간_고2_확률과통계_유사";

window.examDisplayTitle = "23_제일고_1학기_중간_고2_확률과통계_유사";

window.examMeta = {
  "stem": "23_제일고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_제일고_1학기_중간_고2_확률과통계.js",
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
    "score": 2.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_PERM_6",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_PERM_6"
    ],
    "content": "$6$명의 학생이 원탁에 둘러앉는 경우의 수를 구하면? [2.8점] (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$120$",
      "$240$",
      "$360$",
      "$720$",
      "$5040$"
    ],
    "answer": "①",
    "solution": "6명의 원순열의 수는 한 사람을 고정하고 나머지 5명을 일렬로 배열하는 경우의 수와 같으므로 $$(6-1)! = 5! = 120$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "원순열 공식 (n-1)!에 n=6을 바로 대입해 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "6명의 원순열의 수를 공식 (6-1)!=5!로 계산한다.",
    "decisiveStep": "(6-1)! = 5! = 120을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "서로 다른 6명을 원형으로 배열하는 기본 원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "순열",
      "primaryMethod": "원순열 공식 (6-1)! 적용"
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 2.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_REPEATED_PERM_RPS_5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_RPS_5"
    ],
    "content": "$5$명이 가위바위보를 한 번 할 때, 나오는 모든 경우의 수는? [2.9점]",
    "choices": [
      "$15$",
      "$125$",
      "$243$",
      "$343$",
      "$729$"
    ],
    "answer": "③",
    "solution": "각 사람은 가위, 바위, 보의 $3$가지 중 하나를 선택할 수 있고, $5$명의 선택은 서로 독립적이므로 구하는 경우의 수는 $$3^5 = 243$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "서로 다른 3개에서 중복을 허락하여 5개를 택해 나열하는 기본 중복순열 문항이다.",
    "level": "하",
    "primaryMethod": "5명이 3가지 중 하나씩 고르는 중복순열 3^5을 계산한다.",
    "decisiveStep": "3^5 = 243을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "3가지 선택을 5명이 중복 허용해 택하는 중복순열"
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
    "conceptClusterKey": "CC_SAME_THING_PERM_7",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SAME_THING_PERM_7"
    ],
    "content": "$7$개의 문자 $\\mathrm{A, A, A, B, B, B, C}$를 일렬로 나열하는 모든 경우의 수를 구하면? [3점]",
    "choices": [
      "$70$",
      "$105$",
      "$120$",
      "$140$",
      "$210$"
    ],
    "answer": "④",
    "solution": "같은 문자 $\\mathrm{A}$가 $3$개, $\\mathrm{B}$가 $3$개, $\\mathrm{C}$가 $1$개 있으므로 구하는 경우의 수는 $$\\dfrac{7!}{3!\\cdot 3!} = \\dfrac{5040}{6 \\times 6} = 140$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "같은 것이 있는 순열의 기본 공식을 직접 적용하는 문항이다.",
    "level": "하",
    "primaryMethod": "같은 것이 있는 순열 공식 7!/(3!3!)을 적용해 배열 수를 구한다.",
    "decisiveStep": "7!/(3!3!) = 140을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "같은 문자 A 3개와 B 3개가 포함된 일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "순열",
      "primaryMethod": "같은 것이 있는 순열 7!/(3!3!) 계산"
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_REPEATED_COMB_DIRECT_3H4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_REPEATED_COMB_DIRECT_3H4"
    ],
    "content": "${}_{3}\\mathrm{H}_{4}$의 값을 구하면? [3.1점]",
    "choices": [
      "$12$",
      "$15$",
      "$20$",
      "$24$",
      "$35$"
    ],
    "answer": "②",
    "solution": "중복조합의 성질에 의하여 $${}_{3}\\mathrm{H}_{4} = \\binom{3+4-1}{4} = \\binom{6}{4} = \\binom{6}{2} = \\dfrac{6 \\times 5}{2 \\times 1} = 15$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "중복조합을 조합으로 바꾸어 계산하는 단순 연산 문항이다.",
    "level": "하",
    "primaryMethod": "중복조합 공식 3H4 = 6C4 = 6C2를 직접 계산한다.",
    "decisiveStep": "6C2 = 15를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 기호 3H4의 값을 조합으로 변환하여 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "조합",
      "primaryMethod": "중복조합 3H4 = 6C2 계산"
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "CC_MULTINOMIAL_TERM_COUNT_4_3",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MULTINOMIAL_TERM_COUNT_4_3"
    ],
    "content": "$(a+b+c+d)^3$의 전개식에서 서로 다른 항의 개수를 구하면? [3.2점]",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$18$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "전개식의 각 항은 $a^p b^q c^r d^s$ ($p, q, r, s$는 음이 아닌 정수) 꼴이고 $p+q+r+s=3$을 만족하므로 서로 다른 항의 개수는 $${}_{4}\\mathrm{H}_{3} = \\binom{4+3-1}{3} = \\binom{6}{3} = \\dfrac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "전개식의 항의 개수를 중복조합 4H3으로 바로 연결하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "다항식 (a+b+c+d)^3의 서로 다른 항의 개수를 음이 아닌 정수해 4H3으로 구한다.",
    "decisiveStep": "4H3 = 6C3 = 20을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "4개 문자의 3제곱 전개식의 서로 다른 항의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "다항식",
      "primaryMethod": "음이 아닌 정수해 개수 4H3 계산"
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
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_RECT_TABLE_CIRCULAR_PERM_10",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_RECT_TABLE_CIRCULAR_PERM_10"
    ],
    "content": "정사각형이 아닌 직사각형 탁자의 긴 변에 각각 $4$자리, 짧은 변에 각각 $1$자리씩 총 $10$자리가 있으며, 좌석 배치는 $180^\\circ$ 회전하면 겹친다. 이 탁자에 $10$명이 둘러앉는 방법의 수는? [3.8점] (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$8! \\times 5$",
      "$9! \\times 2$",
      "$9! \\times 5$",
      "$10!$",
      "$10! \\times 2$"
    ],
    "answer": "③",
    "solution": "이 직사각형 탁자는 긴 변에 $4$자리씩, 짧은 변에 $1$자리씩 총 $10$자리가 있으며 $180^\\circ$ 회전할 때만 자기 자신과 겹친다. $10$명을 원형으로 앉히는 경우의 수는 $(10-1)! = 9!$이고, 한 원순열에 대하여 서로 다른 배치가 $5$가지씩 생기므로 $$9! \\times 5$$ (또는 $\\dfrac{10!}{2} = \\dfrac{10 \\times 9!}{2} = 9! \\times 5$) 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "RECTANGULAR_TABLE_10_SEATS",
      "spec": "직사각형 모양의 탁자 둘레에 10개의 좌석이 배치된 그림을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직사각형 탁자의 회전 대칭 수를 이용한 원순열 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 탁자의 대칭성을 파악하여 10!/2로 나누는 표준 유형이다.",
    "level": "중",
    "primaryMethod": "10명의 원순열 9!에 직사각형 탁자의 대칭성으로 생기는 서로 다른 자리 수 5를 곱한다.",
    "decisiveStep": "10!/2 = 9! × 5임을 파악한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "직사각형 탁자의 2회 회전 대칭을 이용한 다각형 원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "대칭성",
      "primaryMethod": "직사각형 탁자의 회전 대칭 10!/2 계산"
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
    "conceptClusterKey": "CC_FUNC_COUNT_NONDEC_5H5_X6",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_FUNC_COUNT_NONDEC_5H5_X6"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5, 6\\}$에 대하여 함수 $f: X \\to X$ 중에서 다음 조건을 만족시키는 함수 $f$의 개수를 구하면? [3.8점]\n\n\n$$f(1) \\le f(2) \\le f(3) \\le f(4) \\le f(5) < 6$$",
    "choices": [
      "$720$",
      "$756$",
      "$780$",
      "$810$",
      "$840$"
    ],
    "answer": "②",
    "solution": "$f(1) \\le f(2) \\le f(3) \\le f(4) \\le f(5) < 6$이므로 $f(1), f(2), f(3), f(4), f(5)$는 ${1, 2, 3, 4, 5}$에서 중복을 허락하여 $5$개를 뽑는 경우의 수와 같다. $${}_{5}\\mathrm{H}_{5} = \\binom{9}{5} = \\binom{9}{4} = \\dfrac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1} = 126$$ 한편 $f(6)$은 집합 $X$의 원소 $6$개 중 어느 것이든 될 수 있으므로 구하는 함수의 개수는 $$126 \\times 6 = 756$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "제약이 있는 함숫값 5개에 중복조합을 적용하고 나머지 1개의 선택을 곱하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "f(1)~f(5)의 순서를 5H5로 세고 자유로운 f(6)의 6가지를 곱한다.",
    "decisiveStep": "5H5 × 6 = 126 × 6 = 756을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "부등식 조건이 걸린 함수의 개수를 중복조합으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부등식",
      "primaryMethod": "부등식 조건 함수 개수 5H5×6 계산"
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "CC_CIRCULAR_NONADJ_5M_3W",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_NONADJ_5M_3W"
    ],
    "content": "$3$명의 여학생과 $5$명의 남학생이 원탁에 둘러앉을 때, 여학생끼리 이웃하지 않게 앉는 방법의 수는? [3.9점] (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$720$",
      "$960$",
      "$1200$",
      "$1440$",
      "$1920$"
    ],
    "answer": "④",
    "solution": "먼저 남학생 $5$명을 원탁에 앉히는 경우의 수는 $$(5-1)! = 4! = 24$$ 남학생 $5$명 사이사이의 $5$개의 자리에 여학생 $3$명을 앉히는 경우의 수는 $${}_{5}\\mathrm{P}_{3} = 5 \\times 4 \\times 3 = 60$$ 따라서 구하는 방법의 수는 $$24 \\times 60 = 1440$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "남학생을 원순열로 배치한 후 사이 공간에 여학생을 순열로 배치하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "남학생 5명을 원순열 4!로 먼저 앉힌 뒤 사이 5자리에 여학생 3명을 5P3으로 배열한다.",
    "decisiveStep": "4! × 5P3 = 24 × 60 = 1440을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "이웃하지 않는 조건이 있는 원순열 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "이웃하지않음",
      "primaryMethod": "남학생 원순열 4! 후 사이자리 5P3 배치"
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
    "conceptClusterKey": "CC_REPEATED_PERM_RANK_90",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_RANK_90"
    ],
    "content": "$4$개의 숫자 $1, 2, 3, 4$에서 중복을 허용하여 만들 수 있는 자연수를 크기가 작은 것부터 차례로 나열할 때, $90$번째 수는? [3.9점]",
    "choices": [
      "$1122$",
      "$1123$",
      "$1124$",
      "$1131$",
      "$1132$"
    ],
    "answer": "①",
    "solution": "각 자리의 숫자가 $1, 2, 3, 4$ 중 하나인 자연수의 개수는\n\n\n* 한 자리 자연수: $4$개\n* 두 자리 자연수: $4^2 = 16$개\n* 세 자리 자연수: $4^3 = 64$개 세 자리 이하의 자연수는 모두 $4 + 16 + 64 = 84$개이므로, $90$번째 수는 네 자리 자연수 중 $90 - 84 = 6$번째 수이다. 네 자리 자연수를 작은 것부터 나열하면 $$1111,\\ 1112,\\ 1113,\\ 1114,\\ 1121,\\ 1122$$ 이므로 $90$번째 수는 $1122$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "1~3자리 개수를 합산해 차감한 뒤 네 자리 수를 순서대로 나열하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "자릿수별 중복순열 개수 4+16+64=84를 빼서 네 자리 수의 6번째 항을 찾는다.",
    "decisiveStep": "90 - 84 = 6번째 네 자리 자연수가 1122임을 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복순열로 만든 자연수의 크기순 나열 순번 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "자연수",
      "primaryMethod": "자릿수별 개수 누적 후 순번 추적"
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_HOCKEY_STICK_4H_SUM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_HOCKEY_STICK_4H_SUM"
    ],
    "content": "${}_{4}\\mathrm{H}_{0} + {}_{4}\\mathrm{H}_{1} + {}_{4}\\mathrm{H}_{2} + \\cdots + {}_{4}\\mathrm{H}_{8}$의 값과 같은 것은? [4점]",
    "choices": [
      "$\\binom{11}{3}$",
      "$\\binom{11}{4}$",
      "$\\binom{12}{3}$",
      "$\\binom{13}{3}$",
      "$\\binom{12}{4}$"
    ],
    "answer": "⑤",
    "solution": "${}_{4}\\mathrm{H}_{k} = \\binom{k+3}{k} = \\binom{k+3}{3}$이므로 주어진 합은 $$\\begin{aligned} \\sum_{k=0}^{8} {}_{4}\\mathrm{H}_{k} &= \\binom{3}{3} + \\binom{4}{3} + \\binom{5}{3} + \\cdots + \\binom{11}{3} \\\\ &= \\binom{4}{4} + \\binom{4}{3} + \\binom{5}{3} + \\cdots + \\binom{11}{3} \\\\ &= \\binom{12}{4} \\end{aligned}$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "중복조합을 조합으로 변환하고 파스칼 항등식을 연쇄 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "중복조합을 조합으로 변환한 뒤 파스칼의 삼각형 하키스틱 성질로 합을 정리한다.",
    "decisiveStep": "3C3+4C3+...+11C3 = 12C4임을 도출한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "중복조합의 합을 조합으로 바꾸어 파스칼 항등식 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "파스칼의삼각형",
      "concept": "이항정리",
      "primaryMethod": "조합 변환 후 하키스틱 항등식 적용"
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
    "conceptClusterKey": "CC_STRICT_INEQ_SHIFT_5H5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_STRICT_INEQ_SHIFT_5H5"
    ],
    "content": "$1$부터 $6$까지의 자연수가 각각 적힌 $6$장의 카드가 들어 있는 상자에서 카드 한 장을 뽑아 카드에 적힌 숫자를 확인한 다음 다시 상자에 넣기를 $5$번 반복할 때, $k$번째에 뽑은 카드에 적힌 숫자를 $x_k\\ (k=1, 2, 3, 4, 5)$라고 하자. 이때 $x_1 \\le x_2 < x_3 \\le x_4 \\le x_5$인 경우의 수는? [4점]",
    "choices": [
      "$70$",
      "$126$",
      "$140$",
      "$210$",
      "$252$"
    ],
    "answer": "②",
    "solution": "$1 \\le x_1 \\le x_2 < x_3 \\le x_4 \\le x_5 \\le 6$에서 $$y_1 = x_1,\\ y_2 = x_2,\\ y_3 = x_3 - 1,\\ y_4 = x_4 - 1,\\ y_5 = x_5 - 1$$ 으로 놓으면 $1 \\le y_1 \\le y_2 \\le y_3 \\le y_4 \\le y_5 \\le 5$이고, 이는 $(x_1, x_2, x_3, x_4, x_5)$와 일대일대응한다. 따라서 구하는 경우의 수는 $1$부터 $5$까지 $5$개의 수에서 중복을 허락하여 $5$개를 택하는 경우의 수와 같으므로 $${}_{5}\\mathrm{H}_{5} = \\binom{9}{5} = \\binom{9}{4} = 126$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "엄격한 부등호를 치환을 통해 중복조합 표준형으로 변환해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "엄격한 부등호 x2 < x3을 치환 y_k = x_k - 1 (k>=3)으로 등호 포함 부등식으로 바꾼 뒤 5H5를 계산한다.",
    "decisiveStep": "1 <= y1 <= ... <= y5 <= 5로 변환해 5H5 = 126을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "등호와 부등호가 섞인 비내림차순 수열의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "치환",
      "primaryMethod": "부등호 치환 후 중복조합 5H5 계산"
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
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_INT_SOL_MIN3_SUM16",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_INT_SOL_MIN3_SUM16"
    ],
    "content": "같은 모양의 사탕 $16$개를 $3$명의 학생에게 나누어 주려고 할 때, 각 학생에게 적어도 $3$개씩 나누어 주는 방법의 수를 구하면? [4.1점]",
    "choices": [
      "$28$",
      "$32$",
      "$36$",
      "$40$",
      "$45$"
    ],
    "answer": "③",
    "solution": "세 학생이 받는 사탕의 개수를 각각 $x, y, z$라 하면 $x \\ge 3, y \\ge 3, z \\ge 3$이고 $x+y+z=16$이다. $x' = x-3,\\ y' = y-3,\\ z' = z-3$으로 놓으면 $x', y', z'$은 음이 아닌 정수이고 $$x' + y' + z' = 16 - 9 = 7$$ 따라서 구하는 방법의 수는 $${}_{3}\\mathrm{H}_{7} = \\binom{9}{7} = \\binom{9}{2} = \\dfrac{9 \\times 8}{2 \\times 1} = 36$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "최소 조건을 치환으로 제거한 뒤 부정방정식의 음이 아닌 정수해 개수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "각 학생에게 사탕 3개씩을 미리 배분한 뒤 남은 7개를 3명에게 나누는 3H7을 계산한다.",
    "decisiveStep": "x'+y'+z'=7에서 3H7 = 9C2 = 36을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "최소 개수 제한이 있는 같은 사탕의 분배"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부정방정식",
      "primaryMethod": "최소값 치환 후 정수해 개수 3H7 계산"
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "CC_BINOMIAL_SUM_POWER4_9",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_SUM_POWER4_9"
    ],
    "content": "$$\\binom{9}{0} \\times 4 + \\binom{9}{1} \\times 4^2 + \\binom{9}{2} \\times 4^3 + \\cdots + \\binom{9}{9} \\times 4^{10} = 4 \\times p^q$$ 을 만족시키는 자연수 $p, q$ ($p$는 소수)에 대하여 $p+q$의 값을 구하면? [4.1점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "④",
    "solution": "주어진 식의 좌변을 $4$로 묶어 이항정리를 적용하면 $$\\begin{aligned} 4\\left(\\binom{9}{0} + \\binom{9}{1} \\cdot 4 + \\binom{9}{2} \\cdot 4^2 + \\cdots + \\binom{9}{9} \\cdot 4^9\\right) &= 4(1+4)^9 \\\\ &= 4 \\times 5^9 \\end{aligned}$$ $p$는 소수이므로 $p=5,\\ q=9$이고 $p+q = 5+9 = 14$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "4를 묶어낸 뒤 이항정리 (1+4)^9를 역으로 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "공통인수 4를 묶어낸 뒤 이항정리 (1+4)^9 = 5^9 형태로 정리한다.",
    "decisiveStep": "4(1+4)^9 = 4×5^9에서 p=5, q=9를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수와 거듭제곱의 합을 (1+x)^n 꼴로 역변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "이항정리",
      "primaryMethod": "공통인수 4 분리 후 (1+4)^9 적용"
    },
    "hold": ""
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_FIXED_ORDER_PERM_8_3_2",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FIXED_ORDER_PERM_8_3_2"
    ],
    "content": "$8$개의 숫자 $1, 2, 3, 4, 5, 6, 7, 8$을 일렬로 배열할 때, $7$은 $4$보다 앞에 오고, $6$은 $4$보다 뒤에, $2$는 $5$보다 앞에 오도록 배열하는 방법의 수는? [4.2점]",
    "choices": [
      "$3360$",
      "$4200$",
      "$5040$",
      "$6720$",
      "$10080$"
    ],
    "answer": "①",
    "solution": "$7, 4, 6$의 상대적 순서가 $7 \\to 4 \\to 6$으로 정해져 있으므로 이 세 숫자를 같은 문자로 보고, $2, 5$의 상대적 순서가 $2 \\to 5$로 정해져 있으므로 이 두 숫자를 또 다른 같은 문자로 보면 구하는 경우의 수는 $$\\dfrac{8!}{3!\\cdot 2!} = \\dfrac{40320}{6 \\times 2} = 3360$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "두 개의 순서 고정 조건을 각각 같은 것이 있는 순열의 나눗셈으로 처리하는 문항이다.",
    "level": "중",
    "primaryMethod": "순서가 정해진 원소들을 각각 같은 문자로 취급하여 같은 것이 있는 순열 8!/(3!2!)을 계산한다.",
    "decisiveStep": "8!/(3!2!) = 3360을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "서로소인 두 부분집합의 상대적 순서가 고정된 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "순열",
      "primaryMethod": "순서 고정 조건을 8!/(3!2!)로 환산"
    },
    "hold": ""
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
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_GRID_SHORTEST_PATH_6X4_BLOCKED",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_SHORTEST_PATH_6X4_BLOCKED"
    ],
    "content": "가로 $6$칸, 세로 $4$칸인 단위 정사각형 격자 도로망이 있다. 왼쪽 아래 지점은 $\\mathrm A=(0,0)$, 오른쪽 위 지점은 $\\mathrm B=(6,4)$이다. 교차점 $(2,1)$과 $(3,1)$ 및 각각에 닿는 도로는 이용할 수 없다. $\\mathrm A$에서 $\\mathrm B$까지 가는 최단 경로의 수는? [4.2점]",
    "choices": [
      "$69$",
      "$73$",
      "$77$",
      "$81$",
      "$85$"
    ],
    "answer": "⑤",
    "solution": "오른쪽과 위쪽으로만 이동하므로 각 교차점에 도달하는 최단 경로의 수는 왼쪽과 아래쪽 교차점의 경로 수를 더하여 구한다. 막힌 두 교차점을 제외하고 아래쪽 행($0$행)부터 차례로 적으면 다음과 같다.\n\n| $y$ 행 / $x$ 열 | 0 | 1 | 2 | 3 | 4 | 5 | 6 |\n | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | \n | 1 | 1 | 2 | — | — | 1 | 2 | 3 | \n | 2 | 1 | 3 | 3 | 3 | 4 | 6 | 9 | \n | 3 | 1 | 4 | 7 | 10 | 14 | 20 | 29 | \n | 4 | 1 | 5 | 12 | 22 | 36 | 56 | 85 | \n\n따라서 $\\mathrm{B}$에 도달하는 최단 경로의 수는 $85$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "IRREGULAR_LATTICE_PATH_GRID",
      "spec": "지점 A에서 지점 B까지 가는 변형 격자 도로망을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점별 합의 법칙으로 최단 경로 수를 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "막힌 교차점이 있는 격자에서 합의 법칙을 행별로 정확히 누적해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "끊어진 교차점을 0으로 두고 각 격자점마다 왼쪽과 아래쪽 값을 더해 나가는 합의 법칙을 적용한다.",
    "decisiveStep": "막힌 두 교차점을 제외한 격자점 누적 합으로 B의 값 85를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "장애물이 있는 격자 도로망의 최단 경로 수 계산"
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
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_PROD_TERM_X3Y",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_PROD_TERM_X3Y"
    ],
    "content": "$(x+y)^6 \\left(1+\\dfrac{1}{xy}\\right)^6$의 전개식에서 $x^3 y$의 계수를 구하면? [4.9점]",
    "choices": [
      "$72$",
      "$90$",
      "$96$",
      "$108$",
      "$120$"
    ],
    "answer": "②",
    "solution": "$(x+y)^6$의 일반항은 $\\binom{6}{i}\\cdot x^i y^{6-i}$ ($0 \\le i \\le 6$)이고, $\\left(1+\\dfrac{1}{xy}\\right)^6$의 일반항은 $\\binom{6}{j}\\cdot (xy)^{-j}$ ($0 \\le j \\le 6$)이다. 두 항의 곱은 $\\binom{6}{i}\\cdot \\binom{6}{j}\\cdot x^{i-j} y^{6-i-j}$이므로 $x^3 y$의 항이 되려면 $$i - j = 3,\\quad 6 - i - j = 1$$ 두 식을 연립하면 $i + j = 5,\\ i - j = 3$이므로 $i = 4,\\ j = 1$이다. 따라서 구하는 계수는 $$\\binom{6}{4} \\times \\binom{6}{1} = 15 \\times 6 = 90$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "두 인수의 일반항을 결합해 지수 조건에 대한 연립일차방정식을 세워야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 이항식의 일반항을 곱해 지수 연립방정식 i-j=3, 6-i-j=1을 풀어 계수를 구한다.",
    "decisiveStep": "i=4, j=1을 얻어 6C4×6C1 = 90을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "두 다항식의 곱의 전개식에서 특정 항의 계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "일반항",
      "primaryMethod": "두 일반항의 곱과 지수 연립방정식 풀이"
    },
    "hold": ""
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
    "conceptClusterKey": "CC_SIGN_CHANGE_4_RUNS_6_5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_SIGN_CHANGE_4_RUNS_6_5"
    ],
    "content": "$6$개의 양의 부호 $+$가 적힌 카드와 $5$개의 음의 부호 $-$가 적힌 카드를 일렬로 나열할 때, 왼쪽부터 부호의 변화가 $4$번 일어나도록 하는 방법의 수는? (단, 같은 부호가 적힌 카드끼리는 구별하지 않는다.) [4.9점]",
    "choices": [
      "$55$",
      "$60$",
      "$65$",
      "$70$",
      "$75$"
    ],
    "answer": "④",
    "solution": "부호 변화가 $4$번 일어나면 같은 부호로 이루어진 연속된 묶음이 총 $5$개 생긴다. (i) $+$로 시작하는 경우: $+$ 묶음이 $3$개, $-$ 묶음이 $2$개이다. $6$개의 $+$를 $3$개의 묶음으로 나누는 방법은 $\\binom{5}{2} = 10$가지, $5$개의 $-$를 $2$개의 묶음으로 나누는 방법은 $\\binom{4}{1} = 4$가지이므로 $10 \\times 4 = 40$가지이다. (ii) $-$로 시작하는 경우: $-$ 묶음이 $3$개, $+$ 묶음이 $2$개이다. $5$개의 $-$를 $3$개의 묶음으로 나누는 방법은 $\\binom{4}{2} = 6$가지, $6$개의 $+$를 $2$개의 묶음으로 나누는 방법은 $\\binom{5}{1} = 5$가지이므로 $6 \\times 5 = 30$가지이다. 따라서 구하는 방법의 수는 $40 + 30 = 70$이다. 정답은 ④이다.",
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
    "difficultyReason": "부호 변화 횟수를 묶음 개수로 모델링하고 시작 부호에 따른 대칭 케이스를 분류해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "부호 변화 4회를 연속 묶음 5개로 해석하고 시작 부호에 따라 두 경우로 나누어 중복조합으로 센다.",
    "decisiveStep": "5C2×4C1 + 4C2×5C1 = 40 + 30 = 70을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "부호 변화 횟수를 연속 구간 분할로 바꾸어 경우의 수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "경우분류",
      "primaryMethod": "연속 묶음 5개 분할 모델링 및 합산"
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
    "conceptClusterKey": "CC_NONADJ_SYMBOL_LEN5_4SYM",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_NONADJ_SYMBOL_LEN5_4SYM"
    ],
    "content": "$\\diamondsuit, \\spadesuit, \\heartsuit, \\clubsuit$의 네 개의 기호를 중복을 허락하여 $5$개를 뽑아 일렬로 나열하려고 한다. $\\clubsuit$은 연속하여 사용하지 않고 만들 수 있는 기호열의 개수를 구하면? [5점] (단, 네 개의 기호를 모두 사용할 필요는 없다.)",
    "choices": [
      "$729$",
      "$783$",
      "$801$",
      "$810$",
      "$819$"
    ],
    "answer": "⑤",
    "solution": "길이 $5$인 기호열에서 $\\clubsuit$이 연속하지 않도록 $\\clubsuit$을 $k$개 사용하는 경우의 수는 다음과 같다.\n\n\n* $k=0$: $3^5 = 243$\n* $k=1$: $\\binom{5}{1} \\times 3^4 = 5 \\times 81 = 405$\n* $k=2$: $\\binom{4}{2} \\times 3^3 = 6 \\times 27 = 162$\n* $k=3$: $\\binom{3}{3} \\times 3^2 = 1 \\times 9 = 9$ ($k \\ge 4$이면 $\\clubsuit$이 반드시 연속한다.) 따라서 구하는 기호열의 개수는 $$243 + 405 + 162 + 9 = 819$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "특정 기호의 개수 k로 케이스를 나누고 조합으로 비연속 위치를 정한 뒤 중복순열을 곱해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "특정 기호 클럽의 사용 개수 k(0~3)별로 이웃하지 않게 자리를 고르고 나머지를 3가지로 채운다.",
    "decisiveStep": "3^5 + 5C1·3^4 + 4C2·3^3 + 3C3·3^2 = 819를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 기호가 연속하지 않는 중복순열의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "이웃하지않음",
      "primaryMethod": "특정 기호 개수별 비연속 자리 선택 후 합산"
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "CC_CIRCULAR_FORBID_PROD12_7",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_FORBID_PROD12_7"
    ],
    "content": "$1$부터 $7$까지의 자연수를 일정한 간격을 두고 원형으로 배열할 때, 서로 이웃한 $2$개의 수의 곱이 $12$가 되지 않도록 배열하는 경우의 수를 구하면? [5.1점] (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$288$",
      "$312$",
      "$336$",
      "$360$",
      "$384$"
    ],
    "answer": "③",
    "solution": "$1$부터 $7$까지의 자연수를 원형으로 배열하는 전체 경우의 수는 $(7-1)! = 6! = 720$이다. 곱이 $12$가 되는 두 수의 쌍은 ${2, 6}$과 ${3, 4}$이다.\n\n\n* $2$와 $6$이 이웃하는 경우의 수: 두 수를 한 묶음으로 보면 $2! \\times (6-1)! = 2 \\times 120 = 240$\n* $3$과 $4$가 이웃하는 경우의 수: 마찬가지로 $2! \\times (6-1)! = 240$\n* ${2, 6}$과 ${3, 4}$가 모두 각각 이웃하는 경우의 수: $2! \\times 2! \\times (5-1)! = 4 \\times 24 = 96$ 포함·배제의 원리에 의하여 구하는 경우의 수는 $$720 - 240 - 240 + 96 = 336$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "여사건과 두 금지 쌍의 교집합까지 포함·배제의 원리로 처리해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "전체 원순열 6!에서 곱이 12인 두 쌍 (2,6), (3,4)가 이웃하는 경우를 포함·배제로 뺀다.",
    "decisiveStep": "720 - 240 - 240 + 96 = 336을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "서로소인 두 금지 이웃 쌍이 있는 원순열 여사건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "여사건",
      "primaryMethod": "원순열 전체에서 이웃 금지 두 쌍 포함·배제"
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 5.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_VANDERMONDE_SQUARE_8",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_VANDERMONDE_SQUARE_8"
    ],
    "content": "다음을 이용하여 $$(\\binom{8}{0})^2 + (\\binom{8}{1})^2 + (\\binom{8}{2})^2 + \\cdots + (\\binom{8}{8})^2$$ 을 간단히 하면? [5.1점]\n\n\n(가) $(1+x)^{16} = (1+x)^{8}(1+x)^{8}$ (나) $\\binom{n}{r} = \\binom{n}{n-r}$ ($n$은 자연수, $r$는 정수, $0 \\le r \\le n$)",
    "choices": [
      "$\\binom{16}{8}$",
      "$8^{16}$",
      "${}_{16}\\mathrm{P}_{8}$",
      "$({}_{16}\\mathrm{P}_{8})^2$",
      "$(\\binom{16}{8})^2$"
    ],
    "answer": "①",
    "solution": "(가)의 우변 $(1+x)^8(1+x)^8$에서 $x^8$의 계수는 $$\\sum_{k=0}^{8} \\binom{8}{k} \\cdot \\binom{8}{8-k}$$ (나)에 의하여 $\\binom{8}{8-k} = \\binom{8}{k}$이므로 이 계수는 $$(\\binom{8}{0})^2 + (\\binom{8}{1})^2 + (\\binom{8}{2})^2 + \\cdots + (\\binom{8}{8})^2$$ 한편 (가)의 좌변 $(1+x)^{16}$에서 $x^8$의 계수는 $\\binom{16}{8}$이므로 구하는 식은 $\\binom{16}{8}$과 같다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "제시된 조건 (가), (나)를 연결하여 x^8의 계수 비교로 항등식을 완성하는 문항이다.",
    "level": "중",
    "primaryMethod": "항등식 (1+x)^16 = (1+x)^8(1+x)^8의 양변에서 x^8의 계수를 비교한다.",
    "decisiveStep": "좌변 x^8 계수 16C8과 우변 제곱합을 동일시한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 제곱의 합을 다항식 곱의 계수 비교로 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수비교",
      "primaryMethod": "양변 x^8 계수 비교로 16C8 도출"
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
    "conceptClusterKey": "CC_BOX_SUM_CAP22_EVEN5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_BOX_SUM_CAP22_EVEN5"
    ],
    "content": "[서술형 1] $5$개의 자연수 $2, 4, 6, 8, 10$이 각각 적힌 공 $5$개를 서로 다른 $3$개의 상자에 넣으려고 한다. 각 상자에 넣은 공에 적힌 수의 합이 모두 $22$ 이하가 되도록 공을 상자에 넣는 방법의 수를 구하시오. (6점) (단, 빈 상자인 경우에는 넣은 공에 적힌 수의 합을 $0$으로 한다.)",
    "choices": [],
    "answer": "210",
    "solution": "공 $5$개를 서로 다른 $3$개의 상자에 넣는 전체 경우의 수는 $3^5 = 243$이다. 공에 적힌 모든 수의 합은 $2+4+6+8+10 = 30$이므로, 어떤 상자의 합이 $22$를 초과하려면 그 상자 밖에 있는 공들의 합이 $7$ 이하($30 - 24 = 6$ 이하, 모두 짝수이므로)여야 한다. 따라서 합이 $22$를 초과하는 상자는 최대 $1$개뿐이다. 그 상자 밖에 남는 공들의 집합이 될 수 있는 경우는 다음과 같다.\n\n\n* $\\emptyset$ (합 $0$): $1$가지\n* $\\{2\\}$ (합 $2$): 나머지 $2$개의 상자 중 하나를 고르므로 $2$가지\n* $\\{4\\}$ (합 $4$): $2$가지\n* $\\{6\\}$ (합 $6$): $2$가지\n* $\\{2, 4\\}$ (합 $6$): $2$와 $4$가 각각 나머지 $2$개의 상자 중 하나에 들어가므로 $2^2 = 4$가지 합이 $22$를 초과하는 상자 $1$개를 고르는 경우가 $3$가지이고 각 상자마다 $1+2+2+2+4 = 11$가지이므로 여사건의 경우의 수는 $3 \\times 11 = 33$이다. 따라서 구하는 방법의 수는 $$243 - 33 = 210$$",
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
    "difficultyReason": "합이 상한을 넘는 상자가 유일함을 보이고 바깥 부분집합의 배정 수를 빠짐없이 세어야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "전체 중복순열 3^5에서 한 상자의 합이 22를 초과하는 여사건을 바깥 공의 합(6 이하)으로 분류해 뺀다.",
    "decisiveStep": "위반 상자당 1+2+2+2+4 = 11가지임을 구해 243 - 3×11 = 210을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "상자 합 상한 조건을 여사건으로 처리하는 중복순열 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "여사건",
      "primaryMethod": "여사건 바깥 공 합 <= 6 케이스 분류"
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
    "conceptClusterKey": "CC_SIGNED_INT_SOL_SUM5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_SIGNED_INT_SOL_SUM5"
    ],
    "content": "[서술형 2] 방정식 $x_1 - x_2 + x_3 = 6$을 만족시키는 정수 $x_1, x_2, x_3$에 대하여 $x_1 \\ge 1, x_2 \\le 2, x_3 \\ge 2$인 해의 개수를 구하시오. (6점)",
    "choices": [],
    "answer": "21",
    "solution": "$a = x_1 - 1,\\ b = 2 - x_2,\\ c = x_3 - 2$로 놓으면 $a, b, c$는 음이 아닌 정수이고 $$x_1 = a+1,\\quad x_2 = 2-b,\\quad x_3 = c+2$$ 이를 주어진 방정식에 대입하면 $$(a+1) - (2-b) + (c+2) = 6 \\iff a + b + c = 5$$ 따라서 구하는 정수해의 개수는 $${}_{3}\\mathrm{H}_{5} = \\binom{7}{5} = \\binom{7}{2} = \\dfrac{7 \\times 6}{2 \\times 1} = 21$$",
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
    "difficultyReason": "음의 계수를 가진 변수의 부등호 방향에 맞춰 치환한 뒤 중복조합으로 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "부호가 반대인 x2의 상한 조건을 b=2-x2로 치환해 a+b+c=5의 음이 아닌 정수해 개수 3H5를 구한다.",
    "decisiveStep": "치환을 통해 a+b+c=5로 바꾸어 3H5 = 21을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "상한과 하한이 섞인 계수 ±1 부정방정식의 정수해 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "치환",
      "primaryMethod": "음계수 변수 치환 후 정수해 3H5 계산"
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
    "score": 8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_CANDY_5_BOX_3_EXACT1_COMP",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_CANDY_5_BOX_3_EXACT1_COMP"
    ],
    "content": "[서술형 3] 서로 다른 사탕 $5$개를 남김없이 서로 다른 상자 $3$개에 나누어 넣으려고 할 때, 넣은 사탕의 개수가 $1$인 상자가 있도록 넣는 경우의 수를 구하시오. (8점) (단, 사탕을 하나도 넣지 않은 상자가 있을 수 있다.)",
    "choices": [],
    "answer": "180",
    "solution": "사탕 $5$개를 서로 다른 상자 $3$개에 나누어 넣는 전체 경우의 수는 $3^5 = 243$이다. 여사건으로 사탕이 $1$개 들어 있는 상자가 없는 경우를 세면, 각 상자에 들어간 사탕 개수의 분할은 $(5, 0, 0)$ 또는 $(3, 2, 0)$뿐이다.\n\n\n* $(5, 0, 0)$인 경우: $5$개를 모두 넣을 상자 $1$개를 고르는 $3$가지\n* $(3, 2, 0)$인 경우: $3$개를 넣을 상자와 $2$개를 넣을 상자를 정하는 경우의 수 $3 \\times 2 = 6$가지에 $3$개의 사탕을 고르는 경우의 수 $\\binom{5}{3} = 10$을 곱하여 $6 \\times 10 = 60$가지 여사건의 경우의 수는 $3 + 60 = 63$이므로 구하는 경우의 수는 $$243 - 63 = 180$$",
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
    "difficultyReason": "전체 배분에서 크기 1인 부분이 없는 분할 (5,0,0)과 (3,2,0)의 분배 수를 정확히 빼야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "전체 3^5에서 사탕이 1개인 상자가 없는 분할 (5,0,0)과 (3,2,0)의 여사건을 빼서 구한다.",
    "decisiveStep": "여사건 3 + 6×10 = 63을 구해 243 - 63 = 180을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "분할·분배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "원소 1인 상자가 존재하도록 하는 집합 분할·분배 여사건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "분할",
      "concept": "여사건",
      "primaryMethod": "크기 1 제외 분할 (5,0,0), (3,2,0) 여사건 계산"
    },
    "hold": ""
  }
];
