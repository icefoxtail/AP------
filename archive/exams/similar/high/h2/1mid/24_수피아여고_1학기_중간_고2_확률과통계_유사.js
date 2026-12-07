/* 24_수피아여고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "24_수피아여고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "24_수피아여고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "24_수피아여고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/24_수피아여고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 25,
  "totalScore": 100,
  "generatedAt": "2026-11-20",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "Q01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "COMBINATORICS"
    ],
    "content": "$2$명의 학생이 원탁에 둘러앉는 모든 경우의 수는 $2$이다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "②",
    "solution": "$n$명이 원탁에 둘러앉는 원순열의 수는 $(n-1)!$이므로 $2$명이 원탁에 둘러앉는 경우의 수는 $(2-1)! = 1! = 1$이다. 따라서 거짓(X), 정답은 ②이다.",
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
    "difficultyReason": "원순열 공식 (n-1)!을 n=2에 바로 적용해 참·거짓을 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "2명의 원순열 수 (2-1)!=1을 계산해 2와 대조하여 거짓 판정",
    "decisiveStep": "(2-1)! = 1 != 2",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "원순열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "Q02",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "COMBINATORICS"
    ],
    "content": "서로 다른 $4$개의 가방에 똑같은 $6$권의 책을 넣는 모든 방법의 수는 ${}_{4}\\mathrm{H}_{6}$이다. (단, 빈 가방이 있을 수 있다.) (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "①",
    "solution": "서로 다른 $4$개의 가방에서 중복을 허용하여 $6$개를 선택하는 중복조합의 수와 같으므로 ${}_{4}\\mathrm{H}_{6}$이다. 따라서 참(O), 정답은 ①이다.",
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
    "difficultyReason": "같은 물건을 서로 다른 상자에 넣는 경우의 수가 중복조합임을 확인하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "서로 다른 4개 가방에 같은 책 6권을 넣는 분배를 중복조합 4H6으로 판정",
    "decisiveStep": "같은 물건 분배 -> 중복조합 4H6",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 > 중복을 허용한 선택 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "중복조합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "Q03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "BINOMIAL_THEOREM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "BINOMIAL_THEOREM"
    ],
    "content": "다항식 $(a+2b)^n$의 전개식에서 $a^{n-r}b^r$의 계수는 ${}_{n}\\mathrm{C}_{r}$과 같다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "②",
    "solution": "이항정리에 의하여 $(a+2b)^n$의 전개식의 일반항은 ${}_{n}\\mathrm{C}_{r}, a^{n-r}(2b)^r = {}_{n}\\mathrm{C}_{r}\\cdot 2^r, a^{n-r}b^r$이므로 $a^{n-r}b^r$의 계수는 ${}_{n}\\mathrm{C}_{r}\\cdot 2^r$이다. 따라서 거짓(X), 정답은 ②이다.",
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
    "difficultyReason": "이항정리 일반항에서 상수배 2^r가 계수에 포함됨을 확인하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "(a+2b)^n 일반항 nCr*2^r*a^(n-r)b^r에서 2^r 인자가 빠진 명제를 거짓으로 판정",
    "decisiveStep": "(a+2b)^n 일반항 계수 = nCr * 2^r",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식의 항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리 > 전개식의 항 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "계수"
      ],
      "method": [
        "이항정리"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "Q04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "PROBABILITY"
    ],
    "content": "주사위 한 개를 던질 때 $6$ 이하의 자연수의 눈이 나올 확률은 $1$이다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "①",
    "solution": "주사위 한 개를 던져서 나오는 눈은 모두 $1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6$이므로 반드시 일어나는 전사건이다. 따라서 확률은 $1$이므로 참(O), 정답은 ①이다.",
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
    "difficultyReason": "반드시 일어나는 사건의 확률이 1임을 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "주사위 눈 {1..6} 전체에 해당하는 전사건의 확률 P(S)=1 판정",
    "decisiveStep": "전사건의 확률 P(S) = 1",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "표본공간과 사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 표본공간과 사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "주사위",
        "사건"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "수학적확률"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "Q05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "PROBABILITY"
    ],
    "content": "두 사건 $A,\\ B$가 서로 배반사건이면 $\\mathrm{P}(A\\cup B)=\\mathrm{P}(A)+\\mathrm{P}(B)-1$이다. (O, X 중 선택)",
    "choices": [
      "O",
      "X"
    ],
    "answer": "②",
    "solution": "두 사건 $A,\\ B$가 서로 배반사건이면 $\\mathrm{P}(A\\cap B)=0$이므로 $\\mathrm{P}(A\\cup B)=\\mathrm{P}(A)+\\mathrm{P}(B)$이다. 따라서 거짓(X), 정답은 ②이다.",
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
    "difficultyReason": "배반사건의 덧셈정리 공식을 확인하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "배반사건 A∩B=∅에서 합사건 확률 P(A∪B)=P(A)+P(B)임을 이용해 -1 식을 거짓 판정",
    "decisiveStep": "P(A∩B)=0 -> P(A∪B)=P(A)+P(B)",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 배반사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "사건"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "확률의덧셈정리"
      ],
      "condition": [
        "배반사건"
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "Q06",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "COMBINATORICS"
    ],
    "content": "$5$명의 가족이 세 영화 $A,\\ B,\\ C$ 중에서 각각 관람할 영화 $1$편씩을 택하는 모든 경우의 수는? (단, 아무도 관람하지 않는 영화가 있을 수 있다.)",
    "choices": [
      "$125$",
      "$180$",
      "$243$",
      "$256$",
      "$729$"
    ],
    "answer": "③",
    "solution": "$5$명 각각이 $3$편의 영화 중 하나를 독립적으로 선택할 수 있으므로 ${}_{3}\\Pi_{5} = 3^5 = 243$이다. 정답은 ③이다.",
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
    "difficultyReason": "중복순열의 밑과 지수를 구별해 3^5을 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "5명이 3편의 영화를 중복 선택하는 중복순열 3^5=243 계산",
    "decisiveStep": "3Pi5 = 3^5 = 243",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "중복순열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "Q07",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "COMBINATORICS"
    ],
    "content": "$6$개의 문자 $s,\\ u,\\ m,\\ m,\\ e,\\ r$를 일렬로 나열하는 모든 경우의 수는?",
    "choices": [
      "$120$",
      "$180$",
      "$240$",
      "$360$",
      "$720$"
    ],
    "answer": "④",
    "solution": "$6$개의 문자 중 $m$이 $2$개 있으므로 같은 것이 있는 순열의 수는 $\\dfrac{6!}{2!} = \\dfrac{720}{2} = 360$이다. 정답은 ④이다.",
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
    "difficultyReason": "같은 문자가 포함된 문자열의 배열 수를 팩토리얼 나눗셈으로 바로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "6개 문자 중 중복 문자 m 2개를 나누는 같은 것이 있는 순열 6!/2!=360 계산",
    "decisiveStep": "6! / 2! = 360",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순열 > 일렬 배열 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "같은것이있는순열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "Q08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 2.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "PROBABILITY"
    ],
    "content": "서로 다른 $4$개의 동전을 동시에 던지는 시행에서 모두 같은 면이 나올 확률은?",
    "choices": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{8}$"
    ],
    "answer": "⑤",
    "solution": "전체 경우의 수는 $2^4 = 16$가지이고, 모두 같은 면이 나오는 경우는 모두 앞면 또는 모두 뒷면인 $2$가지이다. 따라서 확률은 $\\dfrac{2}{16} = \\dfrac{1}{8}$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "동전 4개 시행의 표본공간 크기 16과 사건 크기 2로 확률을 계산하는 기초 문항이다.",
    "level": "중",
    "primaryMethod": "동전 4개 전체 경우 2^4=16 중 모두 같은 면 2가지의 비율 1/8 계산",
    "decisiveStep": "2 / 2^4 = 1/8",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 확률 계산 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "사건"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "중복순열",
        "수학적확률"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "Q09",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 2.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "PROBABILITY"
    ],
    "content": "두 사건 $A,\\ B$에 대하여 $\\mathrm{P}(A)=\\dfrac{1}{3}$, $\\mathrm{P}(B)=\\dfrac{1}{2}$, $\\mathrm{P}(A\\cap B)=\\dfrac{1}{6}$일 때, $\\mathrm{P}(A\\cup B)$의 값은?",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "①",
    "solution": "확률의 덧셈정리에 의하여\n\n\n$$\\mathrm{P}(A\\cup B) = \\mathrm{P}(A) + \\mathrm{P}(B) - \\mathrm{P}(A\\cap B) = \\frac{1}{3} + \\frac{1}{2} - \\frac{1}{6} = \\frac{2+3-1}{6} = \\frac{2}{3}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "확률의 덧셈정리 공식에 세 확률값을 바로 대입하는 기초 문항이다.",
    "level": "중",
    "primaryMethod": "확률의 덧셈정리 P(A∪B)=1/3+1/2-1/6=2/3 계산",
    "decisiveStep": "1/3 + 1/2 - 1/6 = 2/3",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 배반사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "사건",
        "교집합"
      ],
      "goal": [
        "합집합",
        "확률"
      ],
      "method": [
        "확률의덧셈정리"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "Q10",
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "COMBINATORICS"
    ],
    "content": "네 변에 좌석이 각각 두 개씩 같은 방식으로 놓인 정사각형 모양의 탁자에 $8$명의 학생이 둘러앉는 경우의 수를 $k\\times 6!$이라 할 때, $k$의 값은? (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "$8$명을 일렬로 배열하는 경우의 수는 $8!$이고, 정사각형 탁자는 $90^\\circ$ 회전할 때마다 $4$가지 배치가 일치하므로 구하는 경우의 수는\n\n\n$$\\frac{8!}{4} = \\frac{8\\times 7\\times 6!}{4} = 14\\times 6!$$\n\n\n따라서 $k = 14$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "POLYGON_TABLE_SEATING",
      "spec": "각 변에 2명씩 총 8명이 둘러앉을 수 있는 정사각형 모양의 탁자와 좌석 8개를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원순열과 대칭성 수식 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형 탁자의 4회 회전 대칭수를 파악해 원순열을 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "정사각형 탁자 4회 회전 대칭으로 8!/4 = 14*6!을 계산해 k=14 산출",
    "decisiveStep": "8! / 4 = 14 * 6!",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "정사각형",
        "대칭성"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "원순열",
        "순열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "Q11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "COMBINATORICS"
    ],
    "content": "좌표평면 위에서 상하 방향으로는 한 번에 $1$만큼씩, 좌우 방향으로는 한 번에 $2$만큼씩 움직이는 점 $P$가 있다. 원점을 출발한 점 $P$가 $6$번 움직여서 도착한 최종 위치가 점 $A(4,\\ 2)$가 되는 경우의 수는?",
    "choices": [
      "$60$",
      "$90$",
      "$120$",
      "$150$",
      "$180$"
    ],
    "answer": "③",
    "solution": "오른쪽($+2$), 왼쪽($-2$), 위쪽($+1$), 아래쪽($-1$)으로 이동한 횟수를 각각 $R,\\ L,\\ U,\\ D$라 하면\n\n\n$$R+L+U+D=6, \\qquad 2R-2L=4 \\implies R=L+2, \\qquad U-D=2 \\implies U=D+2$$\n\n\n첫째 식에 대입하면 $(L+2)+L+(D+2)+D = 6 \\implies L+D = 1$이다.\n\n\n* $(L, D)=(1, 0)$일 때 $(R, U)=(3, 2)$: $\\dfrac{6!}{3!,1!,2!} = 60$\n* $(L, D)=(0, 1)$일 때 $(R, U)=(2, 3)$: $\\dfrac{6!}{2!,3!,1!} = 60$\n\n\n따라서 구하는 경우의 수는 $60+60 = 120$이다. 정답은 ③이다.",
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
    "difficultyReason": "보폭이 다른 4방향 이동의 연립방정식을 풀어 가능한 이동 횟수 쌍별 같은 것이 있는 순열을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "2R-2L=4, U-D=2, 합=6 연립으로 L+D=1을 구하고 (1,0),(0,1)별 같은 것이 있는 순열 60+60=120 합산",
    "decisiveStep": "L+D=1 -> 6!/(3!1!2!) + 6!/(2!3!1!) = 120",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순열 > 일렬 배열 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "원점",
        "방정식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "같은것이있는순열",
        "합의법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "Q12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "COMBINATORICS"
    ],
    "content": "방정식 $x+y+z=16$을 만족시키는 $x,\\ y,\\ z$가 모두 짝수인 자연수 해의 개수는?",
    "choices": [
      "$15$",
      "$18$",
      "$28$",
      "$36$",
      "$21$"
    ],
    "answer": "⑤",
    "solution": "$x=2a,\\ y=2b,\\ z=2c$ ($a,\\ b,\\ c$는 자연수)로 놓으면 $a+b+c=8$이다.\n\n\n$a=A+1,\\ b=B+1,\\ c=C+1$ ($A,\\ B,\\ C \\ge 0$)으로 치환하면 $A+B+C=5$이므로 해의 개수는\n\n\n$${}_{3}\\mathrm{H}_{5} = {}_{7}\\mathrm{C}_{5} = {}_{7}\\mathrm{C}_{2} = \\frac{7\\times 6}{2} = 21$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "짝수 자연수 해를 2A+2 치환으로 음이 아닌 정수해 중복조합으로 바꾸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "x=2(A+1) 등 짝수 자연수 치환으로 A+B+C=5를 얻어 중복조합 3H5=7C2=21 계산",
    "decisiveStep": "a+b+c=8 (자연수) -> 3H5 = 21",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 > 정수해 개수 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "방정식",
        "자연수"
      ],
      "goal": [
        "정수해",
        "개수"
      ],
      "method": [
        "중복조합"
      ],
      "condition": [
        "짝수"
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "Q13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "BINOMIAL_THEOREM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "BINOMIAL_THEOREM"
    ],
    "content": "다항식 $(1+x)^5(1+x^2)^4$의 전개식에서 $x^5$의 계수는?",
    "choices": [
      "$65$",
      "$71$",
      "$75$",
      "$81$",
      "$85$"
    ],
    "answer": "②",
    "solution": "$(1+x)^5$에서 $x^r$의 계수는 ${}_{5}\\mathrm{C}_{r}$, $(1+x^2)^4$에서 $x^{2k}$의 계수는 ${}_{4}\\mathrm{C}_{k}$이다. 합이 $5$차가 되는 $(r,\\ 2k)$는 $(5,0),\\ (3,2),\\ (1,4)$이다.\n\n\n$${}_{5}\\mathrm{C}_{5},{}_{4}\\mathrm{C}_{0} + {}_{5}\\mathrm{C}_{3},{}_{4}\\mathrm{C}_{1} + {}_{5}\\mathrm{C}_{1},{}_{4}\\mathrm{C}_{2} = 1\\cdot 1 + 10\\cdot 4 + 5\\cdot 6 = 1 + 40 + 30 = 71$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "두 이항식 곱의 전개식에서 x^5항을 만드는 모든 차수 쌍을 찾아 계수를 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "곱 (1+x)^5(1+x^2)^4에서 x^5가 되는 차수 조합 (5,0),(3,2),(1,4) 계수 곱을 합산해 71 산출",
    "decisiveStep": "5C5*4C0 + 5C3*4C1 + 5C1*4C2 = 71",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리 > 특정 항의 계수 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "계수"
      ],
      "method": [
        "이항정리",
        "합의법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "Q14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "PROBABILITY"
    ],
    "content": "어느 양궁 선수가 활을 $400$번 쏘아 각 점수를 맞힌 횟수를 다음 표와 같이 나타냈다.\n\n<div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>점수(점)</th><th>맞힌 횟수(회)</th></tr></thead><tbody><tr><td>7</td><td>76</td></tr><tr><td>8</td><td>132</td></tr><tr><td>9</td><td>108</td></tr><tr><td>10</td><td>84</td></tr></tbody></table></div>\n\n이 자료의 상대도수로 추정한 $8$점 또는 $9$점을 맞힐 확률은?",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{11}{20}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{7}{10}$"
    ],
    "answer": "④",
    "solution": "전체 $400$회 중 $8$점 또는 $9$점을 맞힌 횟수는 $132 + 108 = 240$회이다. 따라서 구하는 통계적 확률은 $\\dfrac{240}{400} = \\dfrac{3}{5}$이다. 정답은 ④이다.",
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
    "difficultyReason": "도수분포표에서 두 점수의 횟수를 합산해 통계적 확률을 구하는 기초 문항이다.",
    "level": "중",
    "primaryMethod": "전체 400회 중 8점(132회)과 9점(108회)의 합 240회의 상대도수 3/5 계산",
    "decisiveStep": "(132 + 108) / 400 = 3/5",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 확률 계산 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "사건"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "통계적확률"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "Q15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "PROBABILITY"
    ],
    "content": "표본공간을 $S$, 절대로 일어나지 않을 사건을 $\\varnothing$이라 할 때, 임의의 두 사건 $A,\\ B$에 대하여 다음 <보기>에서 옳은 것만으로 짝지어진 것은?\n\n\n(ㄱ) $\\mathrm{P}(S)+\\mathrm{P}(\\varnothing)=1$ (ㄴ) $0\\le \\mathrm{P}(A\\cap B)\\le 1$ (ㄷ) $\\mathrm{P}(A)=\\mathrm{P}(B)$이면 $A=B$이다.",
    "choices": [
      "(ㄱ)",
      "(ㄷ)",
      "(ㄱ), (ㄴ)",
      "(ㄴ), (ㄷ)",
      "(ㄱ), (ㄴ), (ㄷ)"
    ],
    "answer": "③",
    "solution": "* (ㄱ): $\\mathrm{P}(S)=1,\\ \\mathrm{P}(\\varnothing)=0$이므로 $1+0=1$이다. (참)\n* (ㄴ): $A\\cap B$도 표본공간 $S$의 부분집합인 사건이므로 $0\\le \\mathrm{P}(A\\cap B)\\le 1$이다. (참)\n* (ㄷ): 확률이 같더라도 두 사건의 원소가 다를 수 있으므로 $A=B$라고 할 수 없다. (거짓)\n\n\n따라서 옳은 것은 (ㄱ), (ㄴ)이므로 정답은 ③이다.",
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
    "difficultyReason": "확률의 기본 성질과 사건의 상등 관계에 대한 개념 오인을 점검하는 문항이다.",
    "level": "중",
    "primaryMethod": "전사건·공사건 확률 합(ㄱ)과 교사건 확률 범위(ㄴ) 참, 확률 일치=사건 일치 오류(ㄷ) 거짓 판별",
    "decisiveStep": "(ㄱ),(ㄴ) 참 및 (ㄷ) 반례 판별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "표본공간과 사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 표본공간과 사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "표본공간",
        "사건",
        "교집합"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "수학적확률"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "Q16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "PROBABILITY"
    ],
    "content": "어느 분식집의 고객 중에서 $\\dfrac{3}{5}$이 여학생이며, $\\dfrac{4}{5}$가 떡볶이를 시키거나 여학생이고, $\\dfrac{1}{2}$이 떡볶이를 시킨다. 이 분식집의 고객 중에서 임의로 한 명을 택할 때, 그 사람이 떡볶이를 시킨 여학생일 확률은?",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{10}$"
    ],
    "answer": "⑤",
    "solution": "여학생인 사건을 $W$, 떡볶이를 시킨 사건을 $T$라 하면 $\\mathrm{P}(W)=\\dfrac{3}{5},\\ \\mathrm{P}(T)=\\dfrac{1}{2},\\ \\mathrm{P}(W\\cup T)=\\dfrac{4}{5}$이다.\n\n\n$$\\mathrm{P}(W\\cap T) = \\mathrm{P}(W)+\\mathrm{P}(T)-\\mathrm{P}(W\\cup T) = \\frac{3}{5}+\\frac{1}{2}-\\frac{4}{5} = \\frac{6+5-8}{10} = \\frac{3}{10}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "실생활 문장에서 합사건과 두 사건의 확률을 읽어 덧셈정리로 교사건 확률을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "문장 조건을 P(W)=3/5, P(T)=1/2, P(W∪T)=4/5로 세워 덧셈정리로 P(W∩T)=3/10 계산",
    "decisiveStep": "3/5 + 1/2 - 4/5 = 3/10",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 배반사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "사건",
        "합집합"
      ],
      "goal": [
        "교집합",
        "확률"
      ],
      "method": [
        "확률의덧셈정리"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "Q17",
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "PROBABILITY"
    ],
    "content": "$5$명의 남학생과 $3$명의 여학생이 일렬로 줄을 설 때, 양 끝자리 중 적어도 한 자리에 여학생이 설 확률은?",
    "choices": [
      "$\\dfrac{9}{14}$",
      "$\\dfrac{5}{14}$",
      "$\\dfrac{4}{7}$",
      "$\\dfrac{5}{7}$",
      "$\\dfrac{11}{14}$"
    ],
    "answer": "①",
    "solution": "여사건은 양 끝에 모두 남학생이 서는 경우이다.\n\n\n전체 $8$명이 일렬로 서는 경우의 수는 $8!$이고, 양 끝에 남학생 $5$명 중 $2$명을 세우고 나머지 $6$명을 배열하는 경우의 수는 ${}_{5}\\mathrm{P}_{2}\\times 6! = 20\\times 6!$이다.\n\n\n여사건의 확률은 $\\dfrac{20\\times 6!}{8!} = \\dfrac{20}{8\\times 7} = \\dfrac{5}{14}$이므로 구하는 확률은 $1 - \\dfrac{5}{14} = \\dfrac{9}{14}$이다. 정답은 ①이다.",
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
    "difficultyReason": "'적어도 1명' 조건을 양 끝 모두 남학생인 여사건의 순열 확률로 전환해 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "양 끝에 모두 남학생이 서는 여사건 확률 (5P2*6!)/8!=5/14를 1에서 빼서 9/14 산출",
    "decisiveStep": "1 - (5P2 * 6!) / 8! = 1 - 5/14 = 9/14",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 여사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "사건"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "여사건",
        "순열",
        "수학적확률"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "Q18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 5.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "COMBINATORICS"
    ],
    "content": "빨간색, 노란색, 파란색의 깃발이 각각 한 개씩 있다. 한 번에 $1$개의 깃발만을 들어 올린다고 할 때, 이 깃발들을 $4$번 들어 올리는데 빨간색 깃발은 연속해서 들어 올릴 수 없다. 이때 만들 수 있는 서로 다른 신호의 개수는? (단, 세 종류의 깃발을 모두 들어 올릴 필요는 없고, 깃발을 $1$개도 들어 올리지 않는 경우는 생각하지 않는다.)",
    "choices": [
      "$48$",
      "$54$",
      "$58$",
      "$60$",
      "$64$"
    ],
    "answer": "④",
    "solution": "$k$번 들어 올렸을 때 마지막이 빨간색($R$)인 경우의 수를 $r_k$, 빨간색이 아닌 색($N$, $2$가지)인 경우의 수를 $n_k$라 하자.\n\n\n* $1$회: $r_1=1,\\ n_1=2$ (합 $3$)\n* $2$회: $r_2=n_1=2,\\ n_2=2(r_1+n_1)=6$ (합 $8$)\n* $3$회: $r_3=n_2=6,\\ n_3=2(r_2+n_2)=16$ (합 $22$)\n* $4$회: $r_4=n_3=16,\\ n_4=2(r_3+n_3)=44$\n\n\n따라서 $4$번 들어 올려 만들 수 있는 신호의 개수는 $16+44 = 60$이다. 정답은 ④이다.",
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
    "difficultyReason": "특정 색의 연속 금지 조건을 마지막 색 상태에 따른 단계별 전이 또는 수형도로 세어야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "빨간색 끝 r_k와 비빨간색 끝 n_k의 점화 전이를 1~4회까지 추적해 16+44=60 계산",
    "decisiveStep": "(1,2)->(2,6)->(6,16)->(16,44), 합=60",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "개수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "중복순열",
        "합의법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "Q19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 5.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "BINOMIAL_THEOREM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "BINOMIAL_THEOREM"
    ],
    "content": "전체집합 $U=\\{1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 8\\}$의 두 부분집합 $A,\\ B$에 대하여 부분집합 $B$의 원소의 개수는 짝수이고 $A\\subseteq B$ ($A=B$도 허용)를 만족시키도록 두 집합 $A,\\ B$를 정하는 모든 경우의 수는? (단, 부분집합 $B$가 공집합인 것은 제외한다.)",
    "choices": [
      "$\\dfrac{3^8+1}{2}$",
      "$3^8-1$",
      "$\\dfrac{3^8-1}{2}$",
      "$3^8$",
      "$\\dfrac{3^7-1}{2}$"
    ],
    "answer": "③",
    "solution": "$B$의 원소의 개수가 $k$ ($k=2,\\ 4,\\ 6,\\ 8$)일 때 $B$를 고르는 방법은 ${}_{8}\\mathrm{C}_{k}$가지이고, 각 $B$에 대하여 $A\\subseteq B$인 $A$는 $2^k$가지이다.\n\n\n따라서 구하는 경우의 수는 $\\sum_{k=2,4,6,8} {}_{8}\\mathrm{C}_{k}, 2^k$이다. 이항정리에서\n\n\n$$(1+2)^8 = \\sum_{k=0}^{8} {}_{8}\\mathrm{C}_{k}, 2^k = 3^8, \\qquad (1-2)^8 = \\sum_{k=0}^{8} {}_{8}\\mathrm{C}_{k}, (-2)^k = 1$$\n\n\n두 식을 더하여 $2$로 나눈 뒤 $k=0$인 경우(${}_{8}\\mathrm{C}_{0},2^0=1$)를 빼면\n\n\n$$\\frac{3^8+1}{2} - 1 = \\frac{3^8-1}{2}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "부분집합 포함관계 경우의 수를 짝수 항 이항급수로 세운 뒤 (1+2)^8과 (1-2)^8을 결합해 공집합을 제외해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 크기 k별 8Ck*2^k 합을 (1+2)^8과 (1-2)^8의 평균에서 k=0을 빼 (3^8-1)/2로 산출",
    "decisiveStep": "((1+2)^8 + (1-2)^8)/2 - 1 = (3^8-1)/2",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 > 이항계수의 성질 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "집합"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "이항정리",
        "조합"
      ],
      "condition": [
        "부분집합",
        "짝수"
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "Q20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 5.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "PROBABILITY"
    ],
    "content": "$6$개의 문자 $o,\\ r,\\ a,\\ n,\\ g,\\ e$를 일렬로 나열할 때, 모음끼리 이웃하지 않을 확률은?",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "⑤",
    "solution": "전체 배열의 수는 $6! = 720$가지이다.\n\n\n모음 $o,\\ a,\\ e$ ($3$개)가 이웃하지 않도록 자음 $r,\\ n,\\ g$ ($3$개)를 먼저 배열($3!=6$가지)한 뒤 양 끝과 사이 $4$개의 빈자리에 모음 $3$개를 배열(${}_{4}\\mathrm{P}_{3}=24$가지)하면 $6\\times 24 = 144$가지이다.\n\n\n따라서 구하는 확률은 $\\dfrac{144}{720} = \\dfrac{1}{5}$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "비이웃 순열(자음 먼저 배열 후 사이 끼워넣기)과 전체 순열의 비로 확률을 계산하는 문항이다.",
    "level": "상",
    "primaryMethod": "자음 3!과 빈 4자리에 모음 3개 배치 4P3의 곱 144를 전체 6!=720으로 나누어 1/5 산출",
    "decisiveStep": "(3! * 4P3) / 6! = 144/720 = 1/5",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 확률 계산 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "사건"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "순열",
        "수학적확률"
      ],
      "condition": [
        "이웃"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "Q21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "score": 5.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "PROBABILITY"
    ],
    "content": "청색 바지 $3$벌, 흰색 바지 $2$벌, 청색 치마 $2$벌, 흰색 치마 $3$벌이 있는 옷장에서 임의로 $3$벌을 동시에 고를 때, 적어도 $1$벌은 바지이고 적어도 $1$벌은 청색일 확률은?",
    "choices": [
      "$\\dfrac{97}{120}$",
      "$\\dfrac{33}{40}$",
      "$\\dfrac{103}{120}$",
      "$\\dfrac{101}{120}$",
      "$\\dfrac{107}{120}$"
    ],
    "answer": "④",
    "solution": "전체 $10$벌 중 $3$벌을 고르는 경우의 수는 ${}_{10}\\mathrm{C}_{3} = 120$가지이다.\n\n\n여사건은 '모두 치마이거나 모두 흰색인 경우'이다.\n\n\n* 모두 치마($5$벌 중 $3$벌): ${}_{5}\\mathrm{C}_{3} = 10$\n* 모두 흰색($5$벌 중 $3$벌): ${}_{5}\\mathrm{C}_{3} = 10$\n* 모두 흰색 치마($3$벌 중 $3$벌): ${}_{3}\\mathrm{C}_{3} = 1$\n\n\n여사건의 경우의 수는 $10 + 10 - 1 = 19$가지이므로 구하는 확률은 $1 - \\dfrac{19}{120} = \\dfrac{101}{120}$이다. 정답은 ④이다.",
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
    "difficultyReason": "두 개의 '적어도' 조건의 여사건을 합사건 덧셈정리로 세어 중복을 빼야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "여사건(모두 치마 5C3=10 또는 모두 흰색 5C3=10, 중복 3C3=1 제외) 19/120을 1에서 빼 101/120 산출",
    "decisiveStep": "1 - (10 + 10 - 1)/120 = 101/120",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 여사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "사건"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "여사건",
        "확률의덧셈정리",
        "조합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "Q22",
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
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "COMBINATORICS"
    ],
    "content": "부모와 할머니, 할아버지를 포함한 $10$명의 가족이 원형 탁자에 둘러앉아 식사를 하려고 할 때, 각 물음에 풀이 과정과 답을 쓰시오. (1) 할머니, 할아버지가 마주 보고 앉는 모든 경우의 수를 구하시오. [3점] (2) 할머니 양 옆에 부모가 이웃하여 앉는 모든 경우의 수를 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $40320$, (2) $10080$",
    "solution": "(1) 할머니를 고정하면 할아버지는 맞은편 자리에 고정되므로 남은 $8$명을 배열하는 경우의 수는 $8! = 40320$이다.\n\n\n(2) (부모-할머니-부모) $3$명을 한 묶음으로 보면 묶음과 나머지 $7$명, 총 $8$개 단위의 원순열은 $(8-1)! = 7! = 5040$가지이고, 할머니 양 옆 부모의 순서가 $2!$가지이므로 $2! \\times 7! = 2 \\times 5040 = 10080$이다.",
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
    "difficultyReason": "원순열의 대칭 고정과 3인 묶음 조건을 각각 적용하는 기본 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "10명 원탁에서 맞은편 고정 8!=40320과 (부모-할머니-부모) 묶음 2!*7!=10080 계산",
    "decisiveStep": "(1) 8!=40320, (2) 2!*7!=10080",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열 (FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "원"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "원순열",
        "순열"
      ],
      "condition": [
        "이웃"
      ]
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "Q23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "conceptClusterKey": "COMBINATORICS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "COMBINATORICS"
    ],
    "content": "두 집합 $X={1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6}$, $Y={1,\\ 2,\\ 4,\\ 8,\\ 16}$에 대하여 함수 $f:X\\to Y$ 중에서 다음 조건을 만족시키는 함수의 개수를 구하는 풀이 과정과 답을 쓰시오.\n\n\n(가) $f(3)\\times f(4)=8$ (나) $X$의 임의의 두 원소 $i,\\ j$에 대하여 $i\\le j$이면 $f(i)\\le f(j)$이다.",
    "choices": [],
    "answer": "21",
    "solution": "조건 (나)에서 $f(3)\\le f(4)$이고 조건 (가)에서 $f(3)\\times f(4)=8$이므로 가능한 $(f(3),\\ f(4))$는 $(1,\\ 8)$ 또는 $(2,\\ 4)$이다.\n\n\n1. $(f(3),\\ f(4))=(1,\\ 8)$일 때: $f(1),\\ f(2)\\in{1}$ ($1$가지), $f(5),\\ f(6)\\in{8,\\ 16}$ (${}_{2}\\mathrm{H}_{2}=3$가지) $\\implies 1\\times 3 = 3$가지\n2. $(f(3),\\ f(4))=(2,\\ 4)$일 때: $f(1),\\ f(2)\\in{1,\\ 2}$ (${}_{2}\\mathrm{H}_{2}=3$가지), $f(5),\\ f(6)\\in{4,\\ 8,\\ 16}$ (${}_{3}\\mathrm{H}_{2}=6$가지) $\\implies 3\\times 6 = 18$가지\n\n\n따라서 구하는 함수의 개수는 $3 + 18 = 21$이다.",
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
    "difficultyReason": "곱 조건으로 중간 함숫값 쌍을 분류하고 앞뒤 구간의 단조비감소 선택을 중복조합 곱으로 계산하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "f(3)*f(4)=8인 (1,8),(2,4)별로 f(1),f(2)와 f(5),f(6)의 중복조합 곱 1*3+3*6=21 산출",
    "decisiveStep": "(1,8) 1*2H2 + (2,4) 2H2*3H2 = 3+18 = 21",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 > 중복을 허용한 선택 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "집합",
        "함수",
        "부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "중복조합",
        "곱의법칙",
        "합의법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "Q24",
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "PROBABILITY"
    ],
    "content": "$1$부터 $40$까지의 자연수 중 하나를 같은 확률로 선택하여 $n$이라 한다. $x$에 대한 이차방정식 $12x^2-7nx+n^2=0$의 정수해가 존재할 확률을 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "$\\dfrac{1}{2}$",
    "solution": "방정식을 인수분해하면 $(3x-n)(4x-n)=0$이므로 두 근은 $x=\\dfrac{n}{3}$ 또는 $x=\\dfrac{n}{4}$이다.\n\n\n정수해가 존재하려면 $n$이 $3$의 배수이거나 $4$의 배수여야 한다. $40$ 이하의 자연수 중 $3$의 배수는 $13$개, $4$의 배수는 $10$개, $12$의 배수는 $3$개이므로 조건을 만족시키는 $n$의 개수는 $13+10-3 = 20$개이다.\n\n\n따라서 구하는 확률은 $\\dfrac{20}{40} = \\dfrac{1}{2}$이다.",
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
    "difficultyReason": "이차방정식을 인수분해해 정수해 조건을 두 배수의 합집합으로 바꾼 뒤 덧셈정리로 확률을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "12x^2-7nx+n^2=(3x-n)(4x-n)=0에서 3 또는 4의 배수 개수 13+10-3=20을 구해 확률 1/2 산출",
    "decisiveStep": "(13 + 10 - 3) / 40 = 1/2",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 배반사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "이차방정식",
        "자연수",
        "배수"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "인수분해",
        "확률의덧셈정리"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 25,
    "sourceQid": "Q25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "questionType": "서답형",
    "score": 8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "PROBABILITY"
    ],
    "content": "주머니에 $1$부터 $9$까지 자연수가 각각 적힌 $9$장의 카드가 들어 있다. 이 주머니에서 카드를 임의로 $1$장씩 꺼내어 카드에 적힌 수의 합이 $6$의 배수가 되거나 카드가 모두 없어지면 멈추는 시행을 할 때, 카드를 $3$장 이상 꺼낼 확률을 구하는 풀이 과정과 답을 쓰시오. (단, 꺼낸 카드는 다시 넣지 않고, 처음 꺼낸 카드에 적힌 수가 $6$이면 시행을 멈춘다.)",
    "choices": [],
    "answer": "$\\dfrac{3}{4}$",
    "solution": "여사건인 $1$장 또는 $2$장 만에 시행이 멈추는 확률을 구한다.\n\n\n1. $1$장 만에 멈추는 경우: 처음 꺼낸 카드가 $6$일 확률은 $\\dfrac{1}{9}$이다.\n2. $2$장 만에 멈추는 경우: $1$부터 $9$까지의 수를 $6$으로 나눈 나머지별로 분류하면 나머지 $0$은 $\\{6\\}$, 나머지 $1$은 $\\{1,7\\}$, 나머지 $2$는 $\\{2,8\\}$, 나머지 $3$은 $\\{3,9\\}$, 나머지 $4$는 $\\{4\\}$, 나머지 $5$는 $\\{5\\}$이다. 두 수의 합이 $6$의 배수가 되는 순서쌍은\n   * 나머지 $(1,5)$ 및 $(5,1)$: $2\\times 1 + 1\\times 2 = 4$가지\n   * 나머지 $(2,4)$ 및 $(4,2)$: $2\\times 1 + 1\\times 2 = 4$가지\n   * 나머지 $(3,3)$: $(3,9),\\ (9,3)$의 $2$가지 전체 $9\\times 8 = 72$가지 중 $4+4+2 = 10$가지이므로 확률은 $\\dfrac{10}{72} = \\dfrac{5}{36}$이다.\n\n\n따라서 여사건의 확률은 $\\dfrac{1}{9}+\\dfrac{5}{36}=\\dfrac{1}{4}$이므로 구하는 확률은 $1-\\dfrac{1}{4} = \\dfrac{3}{4}$이다.",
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
    "difficultyReason": "나머지 동치류 분류를 통해 2장 이내 종료 여사건의 순서쌍을 빠짐없이 세어 확률을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "1장 멈춤 1/9과 6으로 나눈 나머지 분류로 구한 2장 멈춤 10/72=5/36을 합산해 여사건 1-1/4=3/4 산출",
    "decisiveStep": "1 - (1/9 + 10/72) = 3/4",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 여사건 (DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "배수",
        "나머지",
        "사건"
      ],
      "goal": [
        "확률"
      ],
      "method": [
        "여사건",
        "수학적확률",
        "합의법칙"
      ],
      "condition": []
    },
    "hold": ""
  }
];
