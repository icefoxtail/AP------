/* 22_순천고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "22_순천고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "22_순천고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_순천고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/22_순천고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 21,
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
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_REPEATED_COMB_4H4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_REPEATED_COMB_4H4"
    ],
    "content": "${}_4\\mathrm{H}_4$의 값은? [3.8점]",
    "choices": [
      "$84$",
      "$70$",
      "$56$",
      "$35$",
      "$20$"
    ],
    "answer": "④",
    "solution": "${}_4\\mathrm{H}_{4} = {}_{4+4-1}\\mathrm{C}_4 = {}_7\\mathrm{C}_4 = {}_7\\mathrm{C}_3 = 35$이므로 정답은 ④이다.",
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
    "difficultyReason": "중복조합 공식에 값을 바로 대입해 구하는 기초 문항이다.",
    "primaryMethod": "중복조합 공식 4H4 = 7C4 = 7C3을 직접 계산한다.",
    "decisiveStep": "7C3 = 35를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 4H4 직접 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "조합",
      "primaryMethod": "중복조합 4H4 = 7C3 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-005"
  },
  {
    "id": 2,
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT",
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "CC_FUNC_FIXED_VAL_6_3",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FUNC_FIXED_VAL_6_3"
    ],
    "content": "두 집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{1, 2, 3, 4, 5, 6\\}$에 대하여 함수 $f: X \\to Y$ 중에서 $f(2)=3$인 함수의 개수는? [3.8점]",
    "choices": [
      "$64$",
      "$125$",
      "$196$",
      "$216$",
      "$256$"
    ],
    "answer": "④",
    "solution": "$f(2)=3$으로 고정되어 있고 나머지 원소 $1, 3, 4$의 함숫값은 각각 $6$가지씩 선택할 수 있으므로 $$6^3 = 216$$ 정답은 ④이다.",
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
    "difficultyReason": "고정된 함숫값을 제외한 3개 원소의 선택 수 6^3을 구하는 기초 문항이다.",
    "primaryMethod": "f(2)=3을 고정한 뒤 나머지 정의역 원소 3개의 함숫값을 중복순열 6^3으로 계산한다.",
    "decisiveStep": "6^3 = 216을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "한 원소의 함숫값이 고정된 함수의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "순열",
      "primaryMethod": "나머지 3원소 중복순열 6^3 계산"
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "CC_SAME_PERM_FRONT1_30",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SAME_PERM_FRONT1_30"
    ],
    "content": "$6$개의 숫자 $1, 1, 2, 2, 3, 3$을 일렬로 나열할 때, $1$이 가장 앞에 놓이는 방법의 수는? [3.8점]",
    "choices": [
      "$120$",
      "$90$",
      "$60$",
      "$45$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "맨 앞자리에 $1$을 고정하면 나머지 $5$자리에 $1, 2, 2, 3, 3$을 배열하는 경우의 수와 같으므로 $$\\dfrac{5!}{2!\\cdot 2!} = \\dfrac{120}{4} = 30$$ 정답은 ⑤이다.",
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
    "difficultyReason": "맨 앞자리를 고정하고 남은 5개 숫자의 같은 것이 있는 순열을 구하는 기초 문항이다.",
    "primaryMethod": "맨 앞에 1을 고정한 뒤 남은 1,2,2,3,3을 같은 것이 있는 순열 5!/(2!2!)로 배열한다.",
    "decisiveStep": "5!/(2!2!) = 30을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "첫 자리가 고정된 같은 것이 있는 순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "순열",
      "primaryMethod": "첫 자리 1 고정 후 5!/(2!2!) 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H2-PS-RPM-001"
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
    "conceptClusterKey": "CC_GRID_VIA_P_6X3_40",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_VIA_P_6X3_40"
    ],
    "content": "가로 $6$칸, 세로 $3$칸인 직사각형 격자의 가로·세로로 이웃한 점을 같은 길이의 도로로 모두 연결한다. 왼쪽 아래 꼭짓점을 원점으로 하고, $\\mathrm{A}=(0,0)$에서 출발하여 $\\mathrm{P}=(3,2)$를 거쳐 $\\mathrm{B}=(6,3)$로 가는 최단 경로의 수는? [3.8점]",
    "choices": [
      "$20$",
      "$30$",
      "$40$",
      "$60$",
      "$80$"
    ],
    "answer": "③",
    "solution": "좌표를 보면 $\\mathrm{A} \\to \\mathrm{P}$는 오른쪽 $3$칸, 위쪽 $2$칸이므로 ${}_5\\mathrm{C}_2 = 10$가지이고, $\\mathrm{P} \\to \\mathrm{B}$는 오른쪽 $3$칸, 위쪽 $1$칸이므로 ${}_4\\mathrm{C}_1 = 4$가지이다. 따라서 구하는 최단 경로의 수는 $10 \\times 4 = 40$이다. 정답은 ③이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A-P와 P-B 최단 경로 수의 곱으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경유지 P 전후의 직사각형 격자 최단 경로 수를 각각 구해 곱하는 기초 문항이다.",
    "primaryMethod": "경유지 P를 기준으로 A->P(5C2=10)와 P->B(4C1=4)의 최단 경로 수를 곱한다.",
    "decisiveStep": "5C2 × 4C1 = 10 × 4 = 40을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 교차점 P를 반드시 거치는 격자 최단 경로 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "최단경로",
      "concept": "조합",
      "primaryMethod": "A->P와 P->B 최단 경로 수 곱셈"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H2-PS-RPM-001"
  },
  {
    "id": 5,
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_CIRCULAR_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002",
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "CC_SQUARE_COUPLE_4_96",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SQUARE_COUPLE_4_96"
    ],
    "content": "$4$쌍의 부부가 정사각형 모양의 탁자의 각 변에 서로 구별되는 두 자리씩, 총 여덟 자리에 둘러앉을 때, 부부끼리는 같은 변에 앉는 방법의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.) [4점]",
    "choices": [
      "$48$",
      "$64$",
      "$72$",
      "$84$",
      "$96$"
    ],
    "answer": "⑤",
    "solution": "$4$쌍의 부부를 정사각형의 네 변에 원형으로 배치하는 방법의 수는 $(4-1)! = 3! = 6$이고, 각 변에 앉은 부부끼리 자리를 바꾸는 경우의 수는 각각 $2!$가지씩이므로 $$3! \\times 2^4 = 6 \\times 16 = 96$$ 정답은 ⑤이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4쌍의 부부를 4변에 원순열로 배열하고 각 변 내 자리 바꿈을 곱하는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4쌍을 묶어 원순열 3!을 적용하고 각 쌍 내부의 배열 2^4을 곱하는 표준 문항이다.",
    "primaryMethod": "4쌍의 부부를 정사각형 네 변에 원순열 (4-1)!로 배치하고 각 부부의 좌우 자리 바꿈 2^4을 곱한다.",
    "decisiveStep": "3! × 2^4 = 96을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "같은 변에 이웃해 앉는 부부 쌍의 정사각형 원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "이웃",
      "primaryMethod": "4쌍 원순열 3! 후 각 부부 내부 2^4 배열"
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "CC_HOCKEY_STICK_9_15_16C6",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_HOCKEY_STICK_9_15_16C6"
    ],
    "content": "${}_9\\mathrm{C}9 + {}{10}\\mathrm{C}9 + {}{11}\\mathrm{C}9 + \\cdots + {}{15}\\mathrm{C}_9$의 값과 같은 것은? [4점]",
    "choices": [
      "${}_{15}\\mathrm{C}6$",
      "${}{16}\\mathrm{C}6$",
      "${}{16}\\mathrm{C}7$",
      "${}{17}\\mathrm{C}6$",
      "${}{17}\\mathrm{C}_7$"
    ],
    "answer": "②",
    "solution": "파스칼의 삼각형 항등식에 의하여 ${}9\\mathrm{C}9 + {}{10}\\mathrm{C}9 + \\cdots + {}{15}\\mathrm{C}9 = {}{16}\\mathrm{C}{10} = {}_{16}\\mathrm{C}_6$이다. 정답은 ②이다.",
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
    "difficultyReason": "하키스틱 항등식을 바로 적용하고 nCr=nC(n-r)로 변환하는 기초 문항이다.",
    "primaryMethod": "파스칼의 삼각형 하키스틱 항등식으로 합을 16C10으로 정리한 뒤 여조합 16C6으로 바꾼다.",
    "decisiveStep": "16C10 = 16C6임을 도출한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "파스칼의 삼각형 하키스틱 항등식과 조합의 대칭성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "파스칼의삼각형",
      "concept": "이항정리",
      "primaryMethod": "하키스틱 항등식 16C10 = 16C6 적용"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-010"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "CC_VOTE_ANON_NAMED_3_5",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_VOTE_ANON_NAMED_3_5"
    ],
    "content": "$3$명의 후보가 출마한 선거에서 $5$명의 유권자가 한 명의 후보에게 각각 투표할 때, 무기명으로 투표하는 방법의 수를 $a$, 기명으로 투표하는 방법의 수를 $b$라 하자. 이때 $a+b$의 값은? (단, 기권은 없다.) [4.2점]",
    "choices": [
      "$125$",
      "$216$",
      "$243$",
      "$264$",
      "$270$"
    ],
    "answer": "④",
    "solution": "무기명 투표는 후보별 득표수만 구별하므로 $a = {}_3\\mathrm{H}_5 = {}_7\\mathrm{C}_2 = 21$이고, 기명 투표는 각 유권자의 선택을 구별하므로 $b = 3^5 = 243$이다. 따라서 $a + b = 21 + 243 = 264$이다. 정답은 ④이다.",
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
    "difficultyReason": "무기명과 기명 투표의 구별 여부에 따라 중복조합과 중복순열을 각각 적용하는 표준 문항이다.",
    "primaryMethod": "무기명 투표를 중복조합 3H5=21로, 기명 투표를 중복순열 3^5=243으로 구해 더한다.",
    "decisiveStep": "3H5 + 3^5 = 21 + 243 = 264를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "무기명 투표(중복조합)와 기명 투표(중복순열) 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "중복순열",
      "primaryMethod": "무기명 3H5와 기명 3^5 계산 후 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-005"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_PROP_TF_G",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_PROP_TF_G"
    ],
    "content": "다음 <보기>의 등식 중 옳은 것을 모두 고르면? [4.2점]\n\n\n<보기> ㄱ. ${}_8\\mathrm{C}_1 + {}_8\\mathrm{C}_2 + \\cdots + {}_8\\mathrm{C}_8 = 255$ ㄴ. ${}_6\\mathrm{C}_0 + {}_6\\mathrm{C}_2 + {}_6\\mathrm{C}_4 = {}_6\\mathrm{C}_1 + {}_6\\mathrm{C}_3 + {}_6\\mathrm{C}_5$ ㄷ. ${}_4\\mathrm{C}_0 - {}_4\\mathrm{C}_1 + {}_4\\mathrm{C}_2 - {}_4\\mathrm{C}_3 + {}_4\\mathrm{C}_4 = 1$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "* ㄱ: $2^8 - {}_8\\mathrm{C}_0 = 256 - 1 = 255$이므로 참이다.\n* ㄴ: 좌변에 ${}_6\\mathrm{C}_6 = 1$이 빠져 있으므로 좌변은 $31$, 우변은 $32$이다. (거짓)\n* ㄷ: $(1-1)^4 = 0$이므로 거짓이다. 따라서 옳은 것은 ㄱ뿐이다. 정답은 ①이다.",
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
    "difficultyReason": "이항계수의 합 공식에서 첫 항과 끝 항의 포함 여부를 확인하는 표준 문항이다.",
    "primaryMethod": "이항계수의 전체 합, 짝·홀수항 합, 교대합 성질과 누락 항을 점검해 참·거짓을 판별한다.",
    "decisiveStep": "ㄴ의 6C6 누락과 ㄷ의 교대합 0을 확인해 ㄱ만 참임을 판정한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 성질 세 가지의 참·거짓 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수",
      "primaryMethod": "이항계수 합·교대합 항 누락 여부 판별"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-009"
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_FUNC_MIXED_INEQ_5_500",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_FUNC_MIXED_INEQ_5_500"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 다음 조건을 만족시키는 함수 $f: X \\to X$의 개수는? [4.2점]\n\n\n$$f(1) < f(2) \\le f(3)$$",
    "choices": [
      "$400$",
      "$450$",
      "$500$",
      "$550$",
      "$600$"
    ],
    "answer": "③",
    "solution": "$f(2)$의 값에 따라 $f(1), f(3)$을 정하는 경우의 수는\n\n\n* $f(2)=2$: $1 \\times 4 = 4$\n* $f(2)=3$: $2 \\times 3 = 6$\n* $f(2)=4$: $3 \\times 2 = 6$\n* $f(2)=5$: $4 \\times 1 = 4$ 따라서 $(f(1), f(2), f(3))$의 개수는 $4 + 6 + 6 + 4 = 20$가지이고, $f(4), f(5)$는 각각 $5$가지씩이므로 구하는 함수의 개수는 $20 \\times 5^2 = 500$이다. 정답은 ③이다.",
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
    "difficultyReason": "f(2)의 값으로 케이스를 나누어 f(1), f(3)을 세고 나머지 함숫값 선택을 곱하는 문항이다.",
    "primaryMethod": "가운데 값 f(2)=2~5별로 f(1), f(3)의 선택 수를 구해 더한 뒤 자유로운 f(4), f(5)의 5^2을 곱한다.",
    "decisiveStep": "(4+6+6+4) × 5^2 = 500을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "부등호가 섞인 함수의 개수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "경우분류",
      "primaryMethod": "f(2) 기준 경우 분류 후 나머지 5^2 곱셈"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-005"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_EVEN_SUBSET_BOUND_8_127",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_EVEN_SUBSET_BOUND_8_127"
    ],
    "content": "같은 종류의 음료수 $8$개와 서로 다른 종류의 아이스크림 $8$개 중에서 $10$개를 택할 때, 택한 아이스크림의 개수가 짝수인 경우의 수는? [4.2점]",
    "choices": [
      "$63$",
      "$64$",
      "$125$",
      "$126$",
      "$127$"
    ],
    "answer": "⑤",
    "solution": "택한 아이스크림의 개수를 $k$라 하면 음료수가 $8$개뿐이므로 $10 - k \\le 8 \\implies k \\ge 2$이다. $k$가 짝수이므로 $k = 2, 4, 6, 8$이고 각 경우의 수는 ${}_8\\mathrm{C}_k$이다. 따라서 구하는 경우의 수는 $${}_8\\mathrm{C}_2 + {}_8\\mathrm{C}_4 + {}_8\\mathrm{C}_6 + {}_8\\mathrm{C}_8 = 2^7 - {}_8\\mathrm{C}_0 = 128 - 1 = 127$$ 정답은 ⑤이다.",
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
    "difficultyReason": "음료수 개수의 상한 때문에 k=0이 제외됨을 파악해 짝수항 합에서 1을 빼야 하는 문항이다.",
    "primaryMethod": "음료수 상한 8개로 인해 아이스크림 0개 선택이 불가능하므로 짝수 이항계수 합 2^7에서 8C0=1을 뺀다.",
    "decisiveStep": "2^7 - 1 = 127을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "동종·이종 혼합 선택에서 짝수 개 선택의 이항계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "조합",
      "concept": "여사건",
      "primaryMethod": "k=0 제외 짝수 이항계수 합 2^7-1 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-009"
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
    "conceptClusterKey": "CC_INEQ_INT_SOL_LE6_210",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_INEQ_INT_SOL_LE6_210"
    ],
    "content": "부등식 $x+y+z+w \\le 6$에 대하여 $x, y, z, w$가 모두 음이 아닌 정수인 해의 개수는? [4.4점]",
    "choices": [
      "$126$",
      "$210$",
      "$252$",
      "$330$",
      "$462$"
    ],
    "answer": "②",
    "solution": "$u = 6 - (x+y+z+w)$라 두면 $u \\ge 0$인 정수이고 $x+y+z+w+u = 6$이므로 구하는 해의 개수는 $${}_5\\mathrm{H}_{6} = {}_{10}\\mathrm{C}_{6} = {}_{10}\\mathrm{C}_4 = 210$$ 정답은 ②이다.",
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
    "difficultyReason": "여유 변수를 추가해 부등식을 방정식으로 바꾼 뒤 중복조합 공식을 적용하는 표준 문항이다.",
    "primaryMethod": "여유 변수 u=6-(x+y+z+w) >= 0을 도입해 방정식 x+y+z+w+u=6의 해 개수 5H6을 구한다.",
    "decisiveStep": "5H6 = 10C4 = 210을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "부등식 형태의 음이 아닌 정수해 개수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부정방정식",
      "primaryMethod": "여유 변수 u 도입 후 5H6 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 12,
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT",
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_REPEATED_PERM_RANK_4000",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_REPEATED_PERM_RANK_4000"
    ],
    "content": "$5$개의 수 $0, 1, 2, 3, 4$에서 중복을 허용하여 만들 수 있는 자연수를 크기가 작은 수부터 순서대로 나열할 때, $4000$은 몇 번째에 오는 수인지 구하면? [4.4점]",
    "choices": [
      "$498$",
      "$499$",
      "$500$",
      "$501$",
      "$502$"
    ],
    "answer": "③",
    "solution": "$4000$보다 작은 자연수의 개수는\n\n\n* 한 자리: $4$개\n* 두 자리: $4 \\times 5 = 20$개\n* 세 자리: $4 \\times 5^2 = 100$개\n* 천의 자리가 $1, 2, 3$인 네 자리: $3 \\times 5^3 = 375$개 따라서 $4000$보다 작은 수는 $4+20+100+375 = 499$개이므로 $4000$은 $500$번째 수이다. 정답은 ③이다.",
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
    "difficultyReason": "최고 자리 0 제외 규칙을 적용해 자릿수별 개수를 누적하는 표준 문항이다.",
    "primaryMethod": "0 포함 5개 숫자로 만든 세 자리 이하 자연수와 앞자리 1,2,3인 네 자리 수의 합 499에 1을 더한다.",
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
      "why": "0이 포함된 중복순열 자연수의 순번 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "자연수",
      "primaryMethod": "자릿수별 중복순열 누적 합산"
    },
    "hold": ""
  },
  {
    "id": 13,
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT",
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "CC_5DIGIT_135_ALL_POS13_EQ",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_5DIGIT_135_ALL_POS13_EQ"
    ],
    "content": "숫자 $1, 3, 5$ 중에서 모든 숫자가 한 개 이상씩 포함되도록 중복을 허락하여 $5$개를 선택한 후, 일렬로 나열하여 만들 수 있는 다섯 자리의 자연수 중 일의 자리의 수와 백의 자리의 수가 같은 자연수의 개수를 구하면? [5점]",
    "choices": [
      "$36$",
      "$42$",
      "$48$",
      "$54$",
      "$60$"
    ],
    "answer": "①",
    "solution": "일의 자리와 백의 자리에 공통으로 들어갈 숫자를 고르는 경우의 수는 $3$가지이다. 나머지 $3$자리에는 나머지 두 숫자가 각각 적어도 한 번 이상 포함되어야 하므로 포함·배제의 원리에 의하여 $3^3 - 2 \\times 2^3 + 1^3 = 27 - 16 + 1 = 12$가지이다. 따라서 구하는 자연수의 개수는 $3 \\times 12 = 36$이다. 정답은 ①이다.",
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
    "difficultyReason": "공통 자릿수를 고정한 뒤 남은 자리에 두 숫자가 모두 등장하도록 포함·배제를 적용해야 하는 문항이다.",
    "primaryMethod": "일의·백의 자리 공통 숫자 3가지를 정한 뒤 나머지 3자리에 남은 두 숫자를 모두 포함하는 경우를 포함·배제로 구한다.",
    "decisiveStep": "3 × (3^3 - 2·2^3 + 1) = 36을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 자릿수 일치와 전 숫자 포함 조건이 결합된 중복순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "여사건",
      "primaryMethod": "공통 자리 선택 후 나머지 3자리 포함·배제 계산"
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
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_MOD25_4_6_POW10",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_MOD25_4_6_POW10"
    ],
    "content": "$4^{10} + 6^{10}$을 $25$로 나누었을 때의 나머지를 구하면? [5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "이항정리를 이용하여 전개하면 $$4^{10} = (5-1)^{10} = \\sum_{k=0}^{9}{}_{10}\\mathrm{C}_{k} 5^{10-k}(-1)^k + 1$$ $$6^{10} = (5+1)^{10} = \\sum_{k=0}^{9}{}_{10}\\mathrm{C}_k 5^{10-k} + 1$$ 두 식에서 $k \\le 8$인 항은 모두 $5^2 = 25$의 배수이고, $k=9$인 항은 각각 $-10\\times 5 = -50$, $+10\\times 5 = 50$으로 $25$의 배수이다. 따라서 $4^{10}$과 $6^{10}$을 $25$로 나눈 나머지는 모두 $1$이므로 $4^{10}+6^{10}$을 $25$로 나눈 나머지는 $1 + 1 = 2$이다. 정답은 ③이다.",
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
    "difficultyReason": "5^2=25의 배수 항과 1차항(10×5)까지 모두 25로 나누어떨어짐을 이항정리로 확인해야 하는 문항이다.",
    "primaryMethod": "4^10=(5-1)^10과 6^10=(5+1)^10을 이항정리로 전개해 25의 배수가 아닌 상수항의 합을 구한다.",
    "decisiveStep": "(5-1)^10과 (5+1)^10의 25로 나눈 나머지 1+1=2를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식의 항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리를 이용한 거듭제곱 합의 나머지 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "배수",
      "primaryMethod": "(5±1)^10 이항전개 후 25의 배수 분리"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-007"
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
    "conceptClusterKey": "CC_VANDERMONDE_SQ_8_16C8",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_VANDERMONDE_SQ_8_16C8"
    ],
    "content": "다음을 이용하여 $({}_8\\mathrm{C}_0)^2 + ({}_8\\mathrm{C}_1)^2 + ({}_8\\mathrm{C}_2)^2 + \\cdots + ({}_8\\mathrm{C}_8)^2$을 간단히 하면? [5점]\n\n\n(가) $(1+x)^{2n} = (1+x)^n (1+x)^n$ (나) ${}_n\\mathrm{C}_r = {}_{n}\\mathrm{C}_{n-r}$ ($n$은 자연수, $r$는 정수, $0 \\le r \\le n$)",
    "choices": [
      "$2^8$",
      "${}_{16}\\mathrm{C}7$",
      "${}{16}\\mathrm{P}8$",
      "${}{17}\\mathrm{C}8$",
      "${}{16}\\mathrm{C}_8$"
    ],
    "answer": "⑤",
    "solution": "(가)에 $n=8$을 대입한 $(1+x)^{16} = (1+x)^8(1+x)^8$의 양변에서 $x^8$의 계수를 비교하고 (나)를 적용하면 $$\\sum_{k=0}^{8}{}_8\\mathrm{C}k,{}8\\mathrm{C}{8-k} = \\sum{k=0}^{8}({}_8\\mathrm{C}k)^2 = {}{16}\\mathrm{C}_8$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "제시된 항등식 (가), (나)를 연결해 x^8의 계수 비교로 답을 구하는 문항이다.",
    "primaryMethod": "(1+x)^16 = (1+x)^8(1+x)^8의 양변에서 x^8의 계수를 비교해 제곱합을 16C8로 간단히 한다.",
    "decisiveStep": "우변 x^8 계수 16C8과 좌변 제곱합을 동일시한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 제곱합 항등식의 계수 비교 유도"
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
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-010"
  },
  {
    "id": 16,
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT",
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_DIVISIBILITY_TRIPLE_1TO5_69",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_DIVISIBILITY_TRIPLE_1TO5_69"
    ],
    "content": "상자 속에 다섯 개의 숫자 $1, 2, 3, 4, 5$가 각각 하나씩 적혀 있는 공 $5$개가 들어 있다. 이 상자에서 $1$개의 공을 꺼내어 공에 적혀 있는 수를 확인한 후 다시 넣는다. 이 과정을 $3$번 반복할 때, 꺼낸 공에 적혀 있는 수를 차례로 $a, b, c$라 하자. $\\dfrac{ac}{b}$가 정수가 되도록 하는 모든 순서쌍 $(a, b, c)$의 개수는? [5점]",
    "choices": [
      "$67$",
      "$69$",
      "$71$",
      "$73$",
      "$75$"
    ],
    "answer": "②",
    "solution": "$b$의 값에 따라 $ac$가 $b$의 배수가 되는 순서쌍 $(a, c)$의 개수를 세면\n\n\n* $b=1$: 모든 $(a, c)$ 가능 $\\implies 25$개\n* $b=2$: $ac$가 짝수 ($25 - 3^2 = 16$개)\n* $b=3$: $a$ 또는 $c$가 $3$ ($5 + 5 - 1 = 9$개)\n* $b=4$: $(1,4),(2,2),(2,4),(3,4),(4,1),(4,2),(4,3),(4,4),(4,5),(5,4)$의 $10$개\n* $b=5$: $a$ 또는 $c$가 $5$ ($5 + 5 - 1 = 9$개) 따라서 총 $25 + 16 + 9 + 10 + 9 = 69$개이다. 정답은 ②이다.",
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
    "difficultyReason": "b=1~5 각각의 배수 조건(특히 합성수 b=4의 2×2 포함)을 빠짐없이 세어야 하는 고난도 문항이다.",
    "primaryMethod": "분모 b=1~5별로 분자 ac가 b의 배수가 되는 순서쌍 (a,c)의 개수를 각각 세어 합산한다.",
    "decisiveStep": "25 + 16 + 9 + 10 + 9 = 69를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "복원추출 3수의 곱이 분모로 나누어떨어지는 순서쌍 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "경우분류",
      "concept": "배수",
      "primaryMethod": "b=1~5별 ac 배수 순서쌍 여사건·직접 계수"
    },
    "hold": ""
  },
  {
    "id": 17,
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_CIRCULAR_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002",
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 5.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_3CLASS_10_2304",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_3CLASS_10_2304"
    ],
    "content": "$\\mathrm{A}$학급 학생 $2$명, $\\mathrm{B}$학급 학생 $4$명, $\\mathrm{C}$학급 학생 $4$명이 원 모양의 탁자에 일정한 간격으로 놓인 열 개의 자리에 다음 조건을 만족시키도록 모두 둘러앉는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.) [5.6점]\n\n\n(가) 같은 학급 학생끼리는 서로 이웃하여 앉지 않는다. (나) 같은 학급 학생끼리는 서로 마주보고 앉지 않는다.",
    "choices": [
      "$1152$",
      "$1536$",
      "$1920$",
      "$2304$",
      "$2880$"
    ],
    "answer": "④",
    "solution": "$\\mathrm{A}$학급 학생 한 명의 자리를 $0$으로 고정하고 나머지 자리를 시계 방향으로 $1,\\dots,9$라 하자. 두 번째 $\\mathrm{A}$ 학생의 자리는 $2,3,4,6,7,8$ 중 하나이다. 대칭 위치는 같은 방식으로 셀 수 있으므로 $2,3,4$를 먼저 본다.\n두 $\\mathrm{A}$ 자리 사이의 각 구간에서 $\\mathrm{B}$와 $\\mathrm{C}$가 번갈아 앉는다. 두 번째 $\\mathrm{A}$가 $2$번이나 $4$번이면 두 구간의 길이가 모두 홀수여서 $\\mathrm{B},\\mathrm{C}$의 수를 같게 하려면 두 구간의 첫 학급이 달라야 한다. 그런데 이 경우 맞은편인 $1$번과 $6$번이 같은 학급이 된다.\n두 번째 $\\mathrm{A}$가 $3$번이면 두 구간의 길이는 짝수이다. $1$번의 학급을 고르면 $6$번은 다른 학급이어야 하므로 두 구간의 배치가 모두 정해지고, 나머지 맞은편 쌍도 서로 다른 학급이다. $7$번도 대칭적으로 가능하다.\n따라서 두 번째 $\\mathrm{A}$ 자리 $2$가지, 첫 학급 $2$가지, 실제 $\\mathrm{B},\\mathrm{C}$ 학생을 배정하는 방법이 각각 $4!$가지이므로 $2\\cdot2\\cdot4!\\cdot4!=2304$이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이웃·맞은편 금지 조건에 따라 좌석 배치를 분류해 순열로 계산하는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "10석 원탁에서 두 제약 조건을 동시에 만족하는 학급 배치가 거리 3뿐임을 추론해야 하는 최고난도 문항이다.",
    "primaryMethod": "10석 원탁에서 A학급 2명의 가능 거리가 3뿐임을 판별한 뒤 B,C 학급 배치와 학생 순열을 곱해 10으로 나눈다.",
    "decisiveStep": "유효 학급 배치 20가지에 2!4!4!/10을 곱해 2304를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "이웃 금지와 대향 금지 조건이 결합된 10인 원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "이웃하지않음",
      "primaryMethod": "A학급 거리 3 추론 후 학급·학생 배치 원순열"
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 5.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_ABS_NONDEC_MAX2_384",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_ABS_NONDEC_MAX2_384"
    ],
    "content": "집합 $X=\\{-3, -2, -1, 1, 2, 3\\}$에 대하여 다음 조건을 만족시키는 함수 $f: X \\to X$의 개수는? [5.6점]\n\n\n(가) 함수 $|f(x)|$의 최댓값은 $2$이다. (나) 집합 $X$의 임의의 두 원소 $x_1, x_2$에 대하여 $x_1 < x_2$이면 $|f(x_1)| \\le |f(x_2)|$이다.",
    "choices": [
      "$1024$",
      "$768$",
      "$640$",
      "$512$",
      "$384$"
    ],
    "answer": "⑤",
    "solution": "절댓값 $|f(x)|$는 비감소 수열이고 최댓값이 $2$이므로 $|f(3)| = 2$로 고정되며, 나머지 $5$개 원소의 절댓값은 $\\{1, 2\\}$에서 중복을 허용해 비감소로 정하는 ${}_2\\mathrm{H}_5 = {}_6\\mathrm{C}_1 = 6$가지이다. 각 $6$개의 함숫값마다 부호($+$ 또는 $-$)를 $2$가지씩 정할 수 있으므로 구하는 함수의 개수는 $$6 \\times 2^6 = 6 \\times 64 = 384$$ 정답은 ⑤이다.",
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
    "difficultyReason": "절댓값 수열의 최댓값 고정과 중복조합, 그리고 부호 선택 2^6을 결합해야 하는 고난도 문항이다.",
    "primaryMethod": "|f(3)|=2를 고정하고 앞 5개 원소의 절댓값 비감소 수열을 2H5로 센 뒤 부호 선택 2^6을 곱한다.",
    "decisiveStep": "2H5 × 2^6 = 6 × 64 = 384를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "절댓값 함숫값의 비감소 조건과 최댓값 조건을 만족하는 함수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "절댓값",
      "primaryMethod": "최댓값 |f(3)|=2 고정 후 2H5×2^6 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-005"
  },
  {
    "id": 19,
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_CIRCULAR_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002",
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "CC_CIRCULAR_NONADJ_5_2",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_NONADJ_5_2"
    ],
    "content": "[서술형 1] (1) 일본인 $5$명과 중국인 $2$명이 원탁에 둘러앉는 방법의 수를 구하시오. (단, 회전하여 일치하는 것은 같은 것으로 본다.) [2점] (2) 일본인 $5$명과 중국인 $2$명이 원탁에 둘러앉을 때, 중국인끼리 이웃하지 않게 앉는 방법의 수를 구하시오. (단, 회전하여 일치하는 것은 같은 것으로 본다.) [4점]",
    "choices": [],
    "answer": "(1) 720, (2) 480",
    "solution": "(1) $7$명의 원순열이므로 $(7-1)! = 6! = 720$ (2) 일본인 $5$명을 원탁에 앉히는 방법은 $(5-1)! = 24$가지이고, 사이 $5$개의 자리 중 중국인 $2$명이 앉을 자리를 정해 배열하는 방법은 ${}_5\\mathrm{P}_2 = 20$가지이므로 $24 \\times 20 = 480$이다.",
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
    "difficultyReason": "전체 원순열과 사이 자리 순열 배치 두 단계를 차례로 계산하는 표준 서술형 문항이다.",
    "primaryMethod": "전체 원순열 6!과 일본인 5명 원순열 4! 사이 자리에 중국인 2명을 5P2로 배치하는 방법을 계산한다.",
    "decisiveStep": "(1) 6!=720, (2) 4!×5P2 = 480을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "기본 원순열과 이웃 금지 원순열 단계별 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "이웃하지않음",
      "primaryMethod": "원순열 4! 후 사이 자리 5P2 배치"
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_PROD_X2_X_SUM800",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_PROD_X2_X_SUM800"
    ],
    "content": "[서술형 2] $(1+x)^4(2+x)^5$의 전개식에서 $x^2$의 계수를 $a$, $x$의 계수를 $b$라 할 때, $a+b$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "800",
    "solution": "* $x^2$의 계수 $a$: ${}_4\\mathrm{C}_0\\cdot {}_5\\mathrm{C}_2\\cdot 2^3 + {}_4\\mathrm{C}_1\\cdot {}_5\\mathrm{C}_1\\cdot 2^4 + {}_4\\mathrm{C}_2\\cdot {}_5\\mathrm{C}_0\\cdot 2^5 = 80 + 320 + 192 = 592$\n* $x$의 계수 $b$: ${}_4\\mathrm{C}_0\\cdot {}_5\\mathrm{C}_1\\cdot 2^4 + {}_4\\mathrm{C}_1\\cdot {}_5\\mathrm{C}_0\\cdot 2^5 = 80 + 128 = 208$ 따라서 $a + b = 592 + 208 = 800$이다.",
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
    "difficultyReason": "두 인수의 차수 조합을 빠짐없이 나누어 계수를 정확히 계산해야 하는 서술형 문항이다.",
    "primaryMethod": "두 이항식의 곱에서 x^2(차수합 2)와 x(차수합 1)가 되는 조합별 계수를 각각 구해 더한다.",
    "decisiveStep": "a=592, b=208을 구해 a+b=800을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "두 이항식 곱의 전개식에서 일차·이차항 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "계수",
      "primaryMethod": "차수 분할별 두 이항계수 곱 합산"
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_BOX_STACK_6_CHOOSE_3_52",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_BOX_STACK_6_CHOOSE_3_52"
    ],
    "content": "[서술형 3] 흰색 상자 $3$개와 검은색 상자 $3$개에 각각 $1, 2, 3$의 숫자가 하나씩 적혀 있다. 이 $6$개의 상자 중에서 $3$개를 택하여 다음 규칙에 따라 사각기둥을 쌓는 경우의 수를 구하시오. (단, 상자의 크기는 모두 같고, 상자의 두 밑면은 서로 구별하지 않는다.) [7점]\n\n\n(가) 선택된 $3$개의 상자 중 같은 숫자가 적힌 상자가 있으면 같은 숫자가 적힌 상자끼리는 흰색 상자가 검은색 상자보다 위에 놓이도록 쌓는다. (나) 선택된 $3$개의 상자 중 같은 숫자가 적힌 상자가 없으면 $3$이 적힌 상자가 맨 아래에 놓이도록 쌓는다.",
    "choices": [],
    "answer": "52",
    "solution": "* 같은 숫자가 적힌 상자 쌍이 있는 경우: 쌍이 될 숫자($3$가지), 나머지 $1$개 상자의 숫자($2$가지)와 색($2$가지)을 고르면 $3 \\times 2 \\times 2 = 12$가지 선택이 있고, 각 선택마다 쌍의 상하 순서가 고정되므로 배열은 $\\dfrac{3!}{2!} = 3$가지이다. $\\implies 12 \\times 3 = 36$가지\n* 같은 숫자가 적힌 상자 쌍이 없는 경우: 숫자 $1, 2, 3$을 하나씩 고르고 색을 정하는 방법은 $2^3 = 8$가지이며, $3$을 맨 아래에 고정하고 나머지 $2$개를 쌓는 방법은 $2! = 2$가지이다. $\\implies 8 \\times 2 = 16$가지 따라서 구하는 경우의 수는 $36 + 16 = 52$이다.",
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
    "difficultyReason": "같은 숫자 쌍의 존재 여부로 케이스를 분류하고 각 규칙에 맞는 순서 고정 배열을 곱해 합산해야 하는 고난도 서술형 문항이다.",
    "primaryMethod": "같은 숫자 쌍 유무에 따라 (가) 쌍 순서 고정 3!/2!와 (나) 3 바닥 고정 2!로 나누어 계산한다.",
    "decisiveStep": "쌍 있음 36가지 + 쌍 없음 16가지 = 52를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "같은 숫자 쌍의 유무에 따라 배열 규칙이 달라지는 상자 쌓기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "같은것이있는순열",
      "concept": "경우분류",
      "primaryMethod": "같은 숫자 쌍 유무 분류 후 순서 고정 배열 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H2-PS-RPM-001"
  }
];
