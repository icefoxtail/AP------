window.examTitle = "17_대구오성중_1학기_기말_중3_유사2";
window.examDisplayTitle = "17_대구오성중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "17_대구오성중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/17_대구오성중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-12-04"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "세 다항식의 인수분해와 공통인수",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공통인수"
    ],
    "content": "1. 다음 세 다항식의 $1$이 아닌 공통인수는? [4.0점]\n\n$\\circ$ $x^3y - 5x^2y + 4xy$\n$\\circ$ $(2x - 3)xy - 8xy + 12y$\n$\\circ$ $(x - 2)^2 - 6(x - 1) + 14$",
    "choices": [
      "① $x$",
      "② $y$",
      "③ $x - 1$",
      "④ $2x - 3$",
      "⑤ $x - 4$"
    ],
    "answer": "⑤",
    "solution": "각 다항식을 인수분해하면 다음과 같다.\n$x^3y - 5x^2y + 4xy = xy(x^2 - 5x + 4) = xy(x - 1)(x - 4)$\n$(2x - 3)xy - 8xy + 12y = y\\{x(2x - 3) - 4(2x - 3)\\} = y(2x - 3)(x - 4)$\n$(x - 2)^2 - 6(x - 1) + 14 = x^2 - 4x + 4 - 6x + 6 + 14 = x^2 - 10x + 24 = (x - 4)(x - 6)$\n따라서 세 다항식의 $1$이 아닌 공통인수는 $x - 4$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복잡한 세 다항식을 각각 전개·정리해 인수분해한 뒤 공통인수를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "각 식을 공통인수로 묶거나 전개·정리하여 완전히 인수분해한 후 공통 인수를 찾는다.",
    "decisiveStep": "두 번째 식에서 $-8xy+12y = -4y(2x-3)$으로 묶어 공통인수 $(2x-3)$을 끌어내는 단계",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "복잡한 식의 인수분해",
      "l4": "공통인수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "세 다항식의 공통인수를 x-4로 새롭게 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "다항식 3개"
        ],
        "condition": [
          "1이 아닌 공통인수"
        ],
        "goal": [
          "공통인수 선택"
        ],
        "method": [
          "각 식의 인수분해"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 계수 이차식의 인수분해 가능 조건",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "정수 조건"
    ],
    "content": "2. 다항식 $x^2 - 5x - k$가 $(x + a)(x + b)$로 인수분해될 때, $k$의 값이 될 수 있는 $60$ 이하의 자연수의 개수는? (단, $a, b$는 정수) [4.6점]",
    "choices": [
      "① $3$개",
      "② $4$개",
      "③ $5$개",
      "④ $6$개",
      "⑤ $7$개"
    ],
    "answer": "③",
    "solution": "$(x + a)(x + b) = x^2 + (a + b)x + ab$이므로 $a + b = -5$, $ab = -k$이다.\n$k$가 자연수이므로 $ab < 0$이고, $a > b$라 하면 $a$는 양의 정수, $b = -5 - a$는 음의 정수이다.\n$k = -ab = a(a + 5) \\le 60$을 만족시키는 양의 정수 $a$를 구하면\n$a = 1 \\implies k = 6$, $a = 2 \\implies k = 14$, $a = 3 \\implies k = 24$, $a = 4 \\implies k = 36$, $a = 5 \\implies k = 50$\n($a = 6$이면 $k = 66 > 60$이므로 조건을 만족하지 않는다.)\n따라서 구하는 자연수 $k$의 개수는 $5$개이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 -5이고 곱이 -k인 두 정수를 순서쌍으로 나열해 범위 내 자연수 k의 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$a+b=-5$와 $k=a(a+5) \\le 60$을 만족하는 양의 정수 $a$를 차례로 대입한다.",
    "decisiveStep": "$a=5$일 때 $k=50$, $a=6$일 때 $k=66$으로 경계를 확인해 $5$개를 세는 단계",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차항 계수를 홀수 -5로 바꾸고 범위를 60 이하로 조정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2 - 5x - k = (x+a)(x+b)"
        ],
        "condition": [
          "a, b 정수",
          "k는 60 이하 자연수"
        ],
        "goal": [
          "가능한 k의 개수"
        ],
        "method": [
          "합·곱 정수쌍 나열"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식이 되기 위한 미지수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식의 뜻"
    ],
    "content": "3. $x(16x - 5) = (a + 3)^2 x^2 + 3x$가 $x$에 관한 이차방정식이 되도록 하는 $a$의 값의 조건은? [3.8점]",
    "choices": [
      "① $a \\ne 1$",
      "② $a \\ne -7$",
      "③ $a = 1$이고 $a = -7$",
      "④ $a \\ne -7$이고 $a \\ne 1$",
      "⑤ $a \\ne -7$ 또는 $a \\ne 1$"
    ],
    "answer": "④",
    "solution": "모든 항을 좌변으로 이항하여 정리하면\n$$\\{16 - (a + 3)^2\\}x^2 - 8x = 0$$\n이 식이 $x$에 관한 이차방정식이 되려면 $x^2$의 계수가 $0$이 아니어야 하므로\n$$(a + 3)^2 \\ne 16 \\implies a + 3 \\ne \\pm 4$$\n따라서 $a \\ne 1$이고 $a \\ne -7$이어야 하므로 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^2 계수가 0이 되지 않을 조건에서 '이고'와 '또는'의 논리 연결을 정확히 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "이항 후 $x^2$ 계수 $16-(a+3)^2 \\ne 0$을 푼다.",
    "decisiveStep": "$(a+3)^2 \\ne 16$에서 두 값 모두 제외해야 하므로 '이고'를 선택하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻과 풀이",
      "l3": "이차방정식의 뜻",
      "l4": "이차항 계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제곱수 16과 (a+3)^2 조건으로 수치를 변경한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "x(16x-5) = (a+3)^2 x^2 + 3x"
        ],
        "condition": [
          "x에 관한 이차방정식"
        ],
        "goal": [
          "a의 값의 조건"
        ],
        "method": [
          "x^2 계수 ≠ 0 조건"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "분수와 소수가 섞인 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "계수가 분수·소수인 풀이"
    ],
    "content": "4. 이차방정식 $\\dfrac{1}{4}x^2 - 0.25x - \\dfrac{3}{2} = 0$의 해는? [4.0점]",
    "choices": [
      "① $x = -3$ 또는 $x = 2$",
      "② $x = -2$ 또는 $x = 3$",
      "③ $x = -6$ 또는 $x = 1$",
      "④ $x = -1$ 또는 $x = 6$",
      "⑤ $x = 2$ 또는 $x = 3$"
    ],
    "answer": "②",
    "solution": "양변에 $4$를 곱해 계수를 정수로 만들면\n$$x^2 - x - 6 = 0 \\implies (x - 3)(x + 2) = 0$$\n따라서 $x = -2$ 또는 $x = 3$이므로 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수와 소수를 정수 계수로 바꾼 뒤 인수분해로 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "소수 $0.25 = \\frac{1}{4}$을 확인해 양변에 $4$를 곱한 뒤 인수분해한다.",
    "decisiveStep": "$x^2-x-6=0$을 $(x-3)(x+2)=0$으로 푸는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "분수·소수 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "계수 1/4과 0.25를 조합해 정수 계수화를 점검한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "1/4 x^2 - 0.25x - 3/2 = 0"
        ],
        "condition": [
          "이차방정식"
        ],
        "goal": [
          "해 구하기"
        ],
        "method": [
          "양변에 4를 곱한 뒤 인수분해"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식이 완전제곱식이 될 미지수 조건",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "완전제곱식"
    ],
    "content": "5. 다항식 $16x^2 - (k - 4)x + 9$가 완전제곱식일 때, 상수 $k$의 값을 모두 구하면? [3.8점]",
    "choices": [
      "① $k = 28$",
      "② $k = -20$",
      "③ $k = 20$",
      "④ $k = -28$ 또는 $k = 20$",
      "⑤ $k = -20$ 또는 $k = 28$"
    ],
    "answer": "⑤",
    "solution": "다항식 $16x^2 - (k - 4)x + 9$가 완전제곱식이 되려면 $(4x \\pm 3)^2 = 16x^2 \\pm 24x + 9$와 같아야 한다.\n따라서 $-(k - 4) = \\pm 24$, 즉 $k - 4 = \\pm 24$이므로\n$$k = 4 + 24 = 28 \\text{ 또는 } k = 4 - 24 = -20$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항과 상수항이 모두 제곱수일 때 일차항 계수의 ± 두 가지 경우를 모두 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$(4x \\pm 3)^2$의 일차항 계수 $\\pm 24$와 비교한다.",
    "decisiveStep": "복부호 $\\pm 24$를 빠짐없이 고려해 $k=-20, 28$ 두 값을 모두 구하는 단계",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "완전제곱식",
      "l4": "미지수 k 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "16x^2과 9의 조합으로 새로운 부호 판별을 수행한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "16x^2 - (k-4)x + 9"
        ],
        "condition": [
          "완전제곱식"
        ],
        "goal": [
          "모든 상수 k"
        ],
        "method": [
          "(4x±3)^2 계수 비교"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식"
    ],
    "content": "6. 이차방정식 $4x^2 + 8x - a = 0$의 근이 $x = \\dfrac{b \\pm \\sqrt{19}}{2}$일 때, $a - b$의 값은? (단, $a, b$는 유리수) [3.8점]",
    "choices": [
      "① $11$",
      "② $13$",
      "③ $14$",
      "④ $15$",
      "⑤ $17$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $4x^2 + 8x - a = 0$의 양변을 $4$로 나누어 완전제곱식 꼴로 변형하거나 근의 공식을 적용하면\n$$x = \\dfrac{-4 \\pm \\sqrt{16 + 4a}}{4} = \\dfrac{-4 \\pm 2\\sqrt{4 + a}}{4} = \\dfrac{-2 \\pm \\sqrt{4 + a}}{2}$$\n따라서 $b = -2$, $4 + a = 19 \\implies a = 15$이다.\n그러므로 $a - b = 15 - (-2) = 17$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식을 약분하여 주어진 근의 형태와 비교해 미지수 a, b를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "근의 공식으로 해를 구하고 분모가 $2$가 되도록 약분해 비교한다.",
    "decisiveStep": "$\\frac{-4 \\pm 2\\sqrt{4+a}}{4} = \\frac{-2 \\pm \\sqrt{4+a}}{2}$로 약분해 $b=-2, a=15$를 얻는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차항 계수 4에서 약분 후 분모 2가 나오는 구조로 설계한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "4x^2 + 8x - a = 0",
          "x = (b ± √19)/2"
        ],
        "condition": [
          "a, b 유리수"
        ],
        "goal": [
          "a - b의 값"
        ],
        "method": [
          "근의 공식 후 약분 비교"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 공통근과 미지수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "공통근"
    ],
    "content": "7. $x$에 관한 이차방정식 $x^2 - 2ax - 3a^2 + 20 = 0$의 두 근 중 **큰** 근이 이차방정식 $x^2 - 5x - 14 = 0$의 두 근 중 **큰** 근과 같을 때, 자연수 $a$의 값은? [4.4점]",
    "choices": [
      "① $2$",
      "② $3$",
      "③ $4$",
      "④ $5$",
      "⑤ $6$"
    ],
    "answer": "②",
    "solution": "$x^2 - 5x - 14 = (x - 7)(x + 2) = 0$의 두 근은 $x = -2$ 또는 $x = 7$이므로 큰 근은 $x = 7$이다.\n$x = 7$을 $x^2 - 2ax - 3a^2 + 20 = 0$에 대입하면\n$$49 - 14a - 3a^2 + 20 = 0 \\implies 3a^2 + 14a - 69 = 0$$\n$$(3a + 23)(a - 3) = 0$$\n$a$는 자연수이므로 $a = 3$이다.\n실제로 $a = 3$을 대입하면 $x^2 - 6x - 7 = (x - 7)(x + 1) = 0$이므로 두 근은 $-1, 7$이고 큰 근이 $7$로 일치한다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 번째 방정식의 큰 근을 구해 첫 번째 방정식에 대입하여 자연수 a를 구하고 조건 일치 여부를 확인하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-5x-14=0$의 큰 근 $7$을 대입해 $a$에 대한 이차방정식을 푼다.",
    "decisiveStep": "자연수 $a=3$일 때 실제로 $7$이 큰 근이 됨을 검증하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "공통근",
      "l4": "근의 대입"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "작은 근 조건을 큰 근 일치 조건으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2-2ax-3a^2+20=0",
          "x^2-5x-14=0"
        ],
        "condition": [
          "두 방정식의 큰 근이 같음",
          "a는 자연수"
        ],
        "goal": [
          "자연수 a의 값"
        ],
        "method": [
          "큰 근 구한 뒤 대입"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정수 근을 갖기 위한 두 자리 자연수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "정수 근",
      "제곱수"
    ],
    "content": "8. 이차방정식 $(x - 3)^2 = \\dfrac{k}{5} + 12$의 두 근이 모두 정수가 되도록 하는 두 자리 자연수 $k$의 값을 모두 더하면? [4.8점]",
    "choices": [
      "① $65$",
      "② $75$",
      "③ $85$",
      "④ $95$",
      "⑤ $105$"
    ],
    "answer": "③",
    "solution": "$(x - 3)^2 = \\dfrac{k}{5} + 12$의 두 근이 모두 정수가 되려면 우변 $\\dfrac{k}{5} + 12$가 $0$ 이상의 정수의 제곱이 되어야 한다.\n$k$는 두 자리 자연수($10 \\le k \\le 99$)이면서 $5$의 배수이므로 $2 \\le \\dfrac{k}{5} \\le 19$이고,\n$$14 \\le \\dfrac{k}{5} + 12 \\le 31$$\n이 범위 안에 있는 제곱수는 $16$($=4^2$)과 $25$($=5^2$)이다.\n(i) $\\dfrac{k}{5} + 12 = 16 \\implies \\dfrac{k}{5} = 4 \\implies k = 20$\n(ii) $\\dfrac{k}{5} + 12 = 25 \\implies \\dfrac{k}{5} = 13 \\implies k = 65$\n따라서 조건을 만족하는 모든 $k$의 합은 $20 + 65 = 85$이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 자리 자연수 범위에서 우변이 제곱수가 되도록 하는 5의 배수 k를 모두 찾아 합산하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$10 \\le k \\le 99$로부터 $\\frac{k}{5}+12$의 범위를 구하고 그 안의 제곱수 $16, 25$를 찾는다.",
    "decisiveStep": "범위 $14 \\le \\frac{k}{5}+12 \\le 31$ 내의 제곱수 $16, 25$로부터 $k=20, 65$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 조건",
      "l4": "정수 근과 제곱수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분모 5와 상수 12를 도입해 두 자리 자연수 범위 탐색을 새롭게 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "(x-3)^2 = k/5 + 12"
        ],
        "condition": [
          "두 근이 모두 정수",
          "k는 두 자리 자연수"
        ],
        "goal": [
          "가능한 모든 k의 합"
        ],
        "method": [
          "우변 제곱수 범위 탐색"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일차함수 그래프와 도형 넓이를 이용한 이차방정식 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "일차함수와 넓이"
    ],
    "content": "9. 아래 그림과 같이 직선 $y = \\dfrac{1}{2}x + 4$ 위의 제$1$사분면 위의 한 점 $\\text{P}(a, b)$에서 $x$축에 내린 수선의 발을 $\\text{A}$, 직선과 $y$축의 교점을 $\\text{B}$, 원점을 $\\text{O}$라 하자. 사각형 $\\text{PBOA}$의 넓이가 $65$일 때, $a + b$의 값은? [4.6점]",
    "choices": [
      "① $15$",
      "② $17$",
      "③ $19$",
      "④ $21$",
      "⑤ $23$"
    ],
    "answer": "③",
    "solution": "직선 $y = \\dfrac{1}{2}x + 4$의 $y$절편이 $4$이므로 $\\text{B}(0, 4)$이고, $\\text{P}(a, b)$는 직선 위의 점이므로 $b = \\dfrac{1}{2}a + 4$ ($a > 0$)이다.\n사다리꼴 $\\text{PBOA}$의 넓이가 $65$이므로\n$$\\dfrac{1}{2}\\left(4 + \\dfrac{1}{2}a + 4\\right) \\times a = 65 \\implies a\\left(\\dfrac{1}{2}a + 8\\right) = 130$$\n$$a^2 + 16a - 260 = 0 \\implies (a - 10)(a + 26) = 0$$\n$a > 0$이므로 $a = 10$이고, $b = \\dfrac{1}{2} \\times 10 + 4 = 9$이다.\n따라서 $a + b = 10 + 9 = 19$이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 y=1/2x+4와 y축 교점 B(0,4), 제1사분면 위 점 P(a,b), x축 수선의 발 A(a,0), 원점 O로 이루어진 사다리꼴 PBOA 작도 엔진 연동 대기",
      "diagramType": "line_trapezoid_PBOA",
      "elements": [
        "직선 y=1/2x+4",
        "점 B, P, A, O",
        "사다리꼴 PBOA"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 위의 점 좌표를 미지수로 두고 사다리꼴 넓이 방정식을 세워 좌표를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$b = \\frac{1}{2}a + 4$를 이용해 사다리꼴 넓이 식을 $a$의 이차방정식으로 세운다.",
    "decisiveStep": "$a^2+16a-260=0$을 인수분해해 $a=10, b=9$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "그래프 활용",
      "l4": "사다리꼴 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "직선 $y=\\frac{1}{2}x+4$와 사다리꼴 넓이 65로 수치를 새롭게 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "직선 y = 1/2 x + 4",
          "사다리꼴 PBOA 넓이 65"
        ],
        "condition": [
          "P(a, b) 제1사분면 위"
        ],
        "goal": [
          "a + b의 값"
        ],
        "method": [
          "사다리꼴 넓이 이차방정식 풀이"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.6,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "식 정리를 통한 이차함수 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "10. <보기>에서 이차함수인 것을 모두 고른 것은? [3.6점]\n\n<보기>\nㄱ. $y = -2x + \\dfrac{1}{4}x^2$ \\qquad ㄴ. $y = \\dfrac{3}{4}x - 2$\nㄷ. $y = x^3 - 3x^2 + 1$ \\qquad ㄹ. $y = (x - 1)(x + 4) + 3$\nㅁ. $y = \\dfrac{5}{x^2}$ \\qquad ㅂ. $y = (2x + 3)^2 - 4x^2$",
    "choices": [
      "① ㄱ, ㄹ",
      "② ㄱ, ㄹ, ㅂ",
      "③ ㄴ, ㄹ",
      "④ ㄱ, ㅁ",
      "⑤ ㄷ, ㄹ, ㅂ"
    ],
    "answer": "①",
    "solution": "ㄱ. $y = \\dfrac{1}{4}x^2 - 2x$ (이차함수)\nㄴ. 일차함수이다.\nㄷ. 삼차함수이다.\nㄹ. $y = x^2 + 3x - 1$ (이차함수)\nㅁ. 분모에 $x^2$이 있으므로 이차함수가 아니다.\nㅂ. $y = 4x^2 + 12x + 9 - 4x^2 = 12x + 9$이므로 일차함수이다.\n따라서 이차함수인 것은 ㄱ, ㄹ이므로 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 시 x^2항이 소거되는 함정(ㅂ)과 분수식(ㅁ), 삼차식(ㄷ)을 가려내어 이차함수를 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 전개해 $y = ax^2 + bx + c$ ($a \\ne 0$) 꼴인지 확인한다.",
    "decisiveStep": "ㅂ의 $(2x+3)^2 - 4x^2$에서 $4x^2$이 소거됨을 정확히 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "ㅂ에서 이차항이 소거되도록 계수를 조정해 함정 판별력을 점검한다."
    },
    "crossConceptKeys": [
      "CC_FUNCTION_DEGREE_CLASSIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "함수식 6개"
        ],
        "condition": [
          "이차함수인 것 모두 고르기"
        ],
        "goal": [
          "이차함수 조합 선택"
        ],
        "method": [
          "전개 및 동류항 정리"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.6,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭인 이차함수의 그래프와 점 대입",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x축 대칭"
    ],
    "content": "11. 이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프와 $x$축에 대하여 서로 대칭인 그래프가 점 $(k, 8)$을 지날 때, $k$의 값은? (단, $k < 0$) [3.6점]",
    "choices": [
      "① $-16$",
      "② $-8$",
      "③ $-6$",
      "④ $-4$",
      "⑤ $-2$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프와 $x$축에 대하여 서로 대칭인 그래프의 식은\n$$y = \\dfrac{1}{2}x^2$$\n이 그래프가 점 $(k, 8)$을 지나므로 대입하면\n$$8 = \\dfrac{1}{2}k^2 \\implies k^2 = 16$$\n$k < 0$이므로 $k = -4$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 대칭인 포물선의 식을 세운 뒤 음수 x좌표를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x$축 대칭으로 부호를 바꾼 식 $y = \\frac{1}{2}x^2$에 $(k, 8)$을 대입한다.",
    "decisiveStep": "$k^2 = 16$에서 조건 $k < 0$에 따라 $k = -4$를 선택하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "x축 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "음수 계수에서 양수 계수로의 x축 대칭으로 방향을 반전한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -1/2 x^2",
          "점 (k, 8)"
        ],
        "condition": [
          "x축 대칭",
          "k < 0"
        ],
        "goal": [
          "상수 k의 값"
        ],
        "method": [
          "x축 대칭 식에 점 대입"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.6,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=a(x-p)² 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "12. 이차함수 $y = 3(x - 2)^2$의 그래프에 대한 설명으로 옳지 않은 것은? [3.6점]",
    "choices": [
      "① 최솟값은 $0$이다.",
      "② $y = -3x^2$의 그래프와 폭이 같다.",
      "③ 꼭짓점의 좌표는 $(2, 0)$이다.",
      "④ $y$축과 만나는 점의 좌표는 $(0, 4)$이다.",
      "⑤ $y = 3x^2$의 그래프를 $x$축의 방향으로 $2$만큼 평행이동한 그래프이다."
    ],
    "answer": "④",
    "solution": "이차함수 $y = 3(x - 2)^2$은 아래로 볼록하고 꼭짓점이 $(2, 0)$이므로 최솟값은 $0$이며, $y = -3x^2$과 $|3| = |-3|$으로 폭이 같다.\n$y$축과 만나는 점의 좌표는 $x = 0$을 대입하면 $y = 3(0 - 2)^2 = 12$이므로 $(0, 12)$이다.\n따라서 $(0, 4)$라는 ④는 옳지 않다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=a(x-p)^2 형태의 꼭짓점, 최솟값, 폭, y절편을 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x=0$을 대입해 $y$절편을 계산한다.",
    "decisiveStep": "$3(-2)^2 = 12$이므로 $(0, 4)$가 아님을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "아래로 볼록 함수로 방향을 바꾸어 y절편을 판별하게 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 3(x-2)^2"
        ],
        "condition": [
          "옳지 않은 설명"
        ],
        "goal": [
          "거짓 보기 선택"
        ],
        "method": [
          "x=0 대입 및 성질 점검"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.6,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax²+q의 그래프와 꼭짓점 좌표",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점"
    ],
    "content": "13. 이차함수 $y = \\dfrac{3}{5}x^2 + q$의 그래프가 점 $(-5, 11)$을 지날 때, 꼭짓점의 좌표는? [3.6점]",
    "choices": [
      "① $(0, 4)$",
      "② $(-4, 0)$",
      "③ $(0, -4)$",
      "④ $(0, -5)$",
      "⑤ $(4, 0)$"
    ],
    "answer": "③",
    "solution": "$y = \\dfrac{3}{5}x^2 + q$에 점 $(-5, 11)$을 대입하면\n$$11 = \\dfrac{3}{5}(-5)^2 + q = 15 + q \\implies q = -4$$\n따라서 $y = \\dfrac{3}{5}x^2 - 4$이므로 꼭짓점의 좌표는 $(0, -4)$이다. 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=ax^2+q에 한 점을 대입해 q를 구하고 꼭짓점 좌표를 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(-5, 11)$을 대입해 $q=-4$를 구하고 꼭짓점 $(0, q)$를 읽는다.",
    "decisiveStep": "꼭짓점이 $(-4, 0)$이 아니라 $(0, -4)$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+q의 그래프",
      "l4": "꼭짓점 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "양수 분수 계수와 음수 q값으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 3/5 x^2 + q",
          "점 (-5, 11)"
        ],
        "condition": [
          "이차함수 그래프"
        ],
        "goal": [
          "꼭짓점의 좌표"
        ],
        "method": [
          "점 대입 후 꼭짓점 읽기"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편 조건을 이용한 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프와 식"
    ],
    "content": "14. 이차함수 $y = -2(x + 1)^2 + 3$의 그래프와 꼭짓점의 좌표가 같고, 이차함수 $y = \\dfrac{1}{3}x^2 - 4x + 5$의 그래프와 $y$축에서 만나는 포물선을 그래프로 갖는 이차함수의 식은? [4.0점]",
    "choices": [
      "① $y = 2x^2 + 4x + 5$",
      "② $y = 2x^2 - 4x + 5$",
      "③ $y = -2x^2 - 4x + 5$",
      "④ $y = 2x^2 + 2x + 5$",
      "⑤ $y = x^2 + 2x + 5$"
    ],
    "answer": "①",
    "solution": "구하는 이차함수의 꼭짓점이 $(-1, 3)$이므로 식을 $y = a(x + 1)^2 + 3$으로 놓을 수 있다.\n또 $y = \\dfrac{1}{3}x^2 - 4x + 5$의 그래프와 $y$축에서 만나므로 점 $(0, 5)$를 지난다.\n이를 대입하면\n$$5 = a(0 + 1)^2 + 3 = a + 3 \\implies a = 2$$\n따라서 구하는 이차함수의 식은\n$$y = 2(x + 1)^2 + 3 = 2(x^2 + 2x + 1) + 3 = 2x^2 + 4x + 5$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수에서 꼭짓점과 y절편 조건을 각각 추출해 새로운 이차함수의 식을 세우는 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(-1, 3)$으로 표준형을 세우고 $y$절편 $(0, 5)$를 대입해 $a$를 구한 뒤 전개한다.",
    "decisiveStep": "$a=2$를 구하고 $2(x+1)^2+3$을 전개해 $2x^2+4x+5$를 얻는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "꼭짓점과 y절편"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "꼭짓점을 제2사분면으로 옮기고 아래로 볼록 식이 나오도록 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (-1, 3) 동일",
          "y절편 (0, 5) 동일"
        ],
        "condition": [
          "이차함수 식 구하기"
        ],
        "goal": [
          "일반형 이차함수 식"
        ],
        "method": [
          "표준형 결정 후 전개"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축의 방정식과 한 점이 주어진 일반형 계수 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일반형 계수"
    ],
    "content": "15. 이차함수 $y = -\\dfrac{1}{2}x^2 + bx + c$의 그래프가 점 $(1, 0)$을 지나고, 직선 $x = -3$을 축으로 할 때, $b + c$의 값은? [4.0점]",
    "choices": [
      "① $\\dfrac{1}{2}$",
      "② $-\\dfrac{1}{2}$",
      "③ $\\dfrac{5}{2}$",
      "④ $\\dfrac{7}{2}$",
      "⑤ $\\dfrac{13}{2}$"
    ],
    "answer": "①",
    "solution": "축의 방정식이 $x = -3$이고 $x^2$의 계수가 $-\\dfrac{1}{2}$이므로\n$$y = -\\dfrac{1}{2}(x + 3)^2 + q$$\n로 놓을 수 있다. 점 $(1, 0)$을 지나므로 대입하면\n$$0 = -\\dfrac{1}{2}(1 + 3)^2 + q = -8 + q \\implies q = 8$$\n식을 전개하면\n$$y = -\\dfrac{1}{2}(x^2 + 6x + 9) + 8 = -\\dfrac{1}{2}x^2 - 3x + \\dfrac{7}{2}$$\n이므로 $b = -3$, $c = \\dfrac{7}{2}$이다. 따라서 $b + c = -3 + \\dfrac{7}{2} = \\dfrac{1}{2}$이다. 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축의 방정식으로 표준형을 세우고 한 점을 대입해 전개한 뒤 계수 b, c의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-\\frac{1}{2}(x+3)^2+q$에 $(1, 0)$을 대입해 $q$를 구하고 전개한다.",
    "decisiveStep": "상수항 $-\\frac{9}{2} + 8 = \\frac{7}{2}$을 정확히 계산해 $b+c = \\frac{1}{2}$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "축과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음수 계수 -1/2과 축 x=-3으로 전환해 분수 상수항 계산을 점검한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -1/2 x^2 + bx + c",
          "점 (1, 0)",
          "축 x = -3"
        ],
        "condition": [
          "이차함수 그래프"
        ],
        "goal": [
          "b + c의 값"
        ],
        "method": [
          "표준형 세우기 후 전개"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값 조건과 한 점을 이용한 표준형 계수 곱",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "표준형"
    ],
    "content": "16. 이차함수 $y = a(x - p)^2 + q$의 그래프는 점 $(-1, 1)$을 지나고, $x = -3$일 때 최댓값이 $9$이다. 이때 $apq$의 값은? [4.0점]",
    "choices": [
      "① $27$",
      "② $54$",
      "③ $-54$",
      "④ $36$",
      "⑤ $-27$"
    ],
    "answer": "②",
    "solution": "$x = -3$일 때 최댓값이 $9$이므로 꼭짓점의 좌표는 $(-3, 9)$이고 $p = -3$, $q = 9$이다.\n$y = a(x + 3)^2 + 9$가 점 $(-1, 1)$을 지나므로 대입하면\n$$1 = a(-1 + 3)^2 + 9 = 4a + 9 \\implies 4a = -8 \\implies a = -2$$\n따라서 $apq = (-2) \\times (-3) \\times 9 = 54$이므로 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값 조건으로 꼭짓점 (p, q)를 먼저 결정하고 한 점을 대입해 a를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "꼭짓점 $(-3, 9)$로 $p, q$를 정하고 $(-1, 1)$을 대입해 $a$를 구한다.",
    "decisiveStep": "$p=-3$의 부호에 주의하여 $apq = (-2)(-3)(9) = 54$를 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "표준형 결정",
      "l4": "최댓값과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "최솟값 조건을 최댓값 조건으로 반전한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "y=a(x-p)^2+q",
          "점 (-1, 1)",
          "x=-3에서 최댓값 9"
        ],
        "condition": [
          "이차함수 그래프"
        ],
        "goal": [
          "apq의 값"
        ],
        "method": [
          "꼭짓점 결정 후 대입"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.8,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "계수 부호 판별을 통한 새로운 이차함수 개형 추론",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "계수의 부호"
    ],
    "content": "17. 이차함수 $y = ax^2 + bx + c$의 그래프가 오른쪽 그림과 같을 때, 이차함수 $y = cx^2 + ax - b$의 그래프로 알맞은 것은? [3.8점]",
    "choices": [
      "① 위로 볼록하고 꼭짓점이 제$2$사분면에 있으며 $y$절편이 양수인 포물선",
      "② 위로 볼록하고 꼭짓점이 제$1$사분면에 있으며 $y$절편이 양수인 포물선",
      "③ 위로 볼록하고 꼭짓점이 제$1$사분면에 있으며 $y$절편이 음수인 포물선",
      "④ 아래로 볼록하고 꼭짓점이 제$4$사분면에 있으며 $y$절편이 양수인 포물선",
      "⑤ 아래로 볼록하고 꼭짓점이 제$3$사분면에 있으며 $y$절편이 음수인 포물선"
    ],
    "answer": "②",
    "solution": "주어진 그래프가 아래로 볼록하므로 $a > 0$, 축이 $y$축의 오른쪽에 있으므로 $a$와 $b$의 부호가 달라 $b < 0$, $y$축과 음의 부분에서 만나므로 $c < 0$이다.\n이제 새로운 이차함수 $y = cx^2 + ax - b$의 그래프를 판단하면\n• $x^2$의 계수 $c < 0$이므로 위로 볼록하다.\n• 축의 방정식 $x = -\\dfrac{a}{2c}$에서 $a > 0$, $c < 0$이므로 $-\\dfrac{a}{2c} > 0$, 즉 축이 $y$축의 오른쪽에 있다. (위로 볼록하고 $y$절편이 양수이며 축이 $y$축 오른쪽이므로 꼭짓점은 제$1$사분면에 있다.)\n• $y$절편 $-b > 0$이므로 $y$축과 양의 부분에서 만난다.\n따라서 알맞은 것은 ②이다.",
    "questionPlan": {
      "capability": "SOURCE_COORDINATE_AXES_v1",
      "curve": "(x-2)^2-5",
      "points": {},
      "caption": "아래로 볼록하고 꼭짓점이 제4사분면에 있으며 y축과 음의 부분에서 만나는 포물선"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 볼록 방향, 축의 위치, y절편으로 계수 부호를 구한 뒤 계수를 재배치한 새 포물선의 개형을 추론하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a>0, b<0, c<0$을 구해 $y=cx^2+ax-b$의 볼록 방향, 축 부호, $y$절편 부호를 판별한다.",
    "decisiveStep": "축 $x=-\\frac{a}{2c} > 0$과 $y$절편 $-b > 0$으로부터 꼭짓점이 제1사분면임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "계수의 부호",
      "l4": "새 그래프 개형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "원래 그래프를 아래로 볼록·제4사분면 꼭짓점으로 바꾸어 새 그래프가 위로 볼록이 되게 한다."
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_SIGN_FROM_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2+bx+c 그래프"
        ],
        "condition": [
          "아래로 볼록, 축 x>0, y절편<0"
        ],
        "goal": [
          "y=cx^2+ax-b 개형"
        ],
        "method": [
          "계수 부호 판별 및 대칭축 부호 확인"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "포물선 위의 꼭짓점과 절편으로 이루어진 사각형 넓이",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "사각형 넓이"
    ],
    "content": "18. 이차함수 $y = -x^2 - 6x + 7$의 그래프에서 꼭짓점을 $\\text{A}$, $x$축의 음의 부분과의 교점을 $\\text{B}$, $y$축과의 교점을 $\\text{C}$라 할 때, 사각형 $\\text{ABOC}$의 넓이는? (단, 점 $\\text{O}$는 원점이다.) [4.6점]",
    "choices": [
      "① $\\dfrac{115}{2}$",
      "② $\\dfrac{121}{2}$",
      "③ $\\dfrac{127}{2}$",
      "④ $\\dfrac{133}{2}$",
      "⑤ $\\dfrac{141}{2}$"
    ],
    "answer": "④",
    "solution": "$y = -x^2 - 6x + 7 = -(x + 3)^2 + 16$이므로 꼭짓점 $\\text{A}$의 좌표는 $(-3, 16)$이다.\n$y = 0$을 대입하면 $-(x + 7)(x - 1) = 0$이므로 $x$축의 음의 부분과의 교점은 $\\text{B}(-7, 0)$이고, $y$축과의 교점은 $\\text{C}(0, 7)$이다.\n사각형 $\\text{ABOC}$의 넓이는 $\\triangle\\text{OAB}$와 $\\triangle\\text{OAC}$의 넓이의 합과 같으므로\n$$\\triangle\\text{OAB} = \\dfrac{1}{2} \\times 7 \\times 16 = 56, \\quad \\triangle\\text{OAC} = \\dfrac{1}{2} \\times 7 \\times 3 = \\dfrac{21}{2}$$\n$$\\square\\text{ABOC} = 56 + \\dfrac{21}{2} = \\dfrac{133}{2}$$\n정답은 ④이다.",
    "questionPlan": {
      "capability": "SOURCE_COORDINATE_AXES_v1",
      "curve": "-x^2-6*x+7",
      "points": {
        "A": [
          -3,
          16
        ],
        "B": [
          -7,
          0
        ],
        "C": [
          0,
          7
        ]
      },
      "caption": "이차함수 y=-x^2-6x+7의 꼭짓점 A, 음의 x절편 B, y절편 C와 원점 O"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면에 위치한 사각형 ABOC를 두 삼각형으로 분할해 넓이를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형과 인수분해로 $\\text{A}, \\text{B}, \\text{C}$ 좌표를 구한 뒤 $\\overline{\\text{OA}}$로 분할해 넓이를 구한다.",
    "decisiveStep": "$\\triangle\\text{OAB} = 56$과 $\\triangle\\text{OAC} = \\frac{21}{2}$을 합산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 도형",
      "l4": "사각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "계수를 -6x+7로 확장해 큰 정수 좌표에서 넓이를 계산하게 한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -x^2 - 6x + 7"
        ],
        "condition": [
          "A 꼭짓점, B 음의 x절편, C y절편"
        ],
        "goal": [
          "사각형 ABOC의 넓이"
        ],
        "method": [
          "좌표 구하기 및 삼각형 분할"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "정사각형과 원점을 지나는 포물선의 식 결정",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "정사각형",
      "그래프와 식"
    ],
    "content": "19. 아래 그림은 이차함수 $y = a(x - p)^2 + q$의 그래프와 한 변의 길이가 $2$인 정사각형 $\\text{ABCD}$를 제$1$사분면 위에 그린 것이다. 포물선이 원점 $\\text{O}(0, 0)$과 정사각형의 두 꼭짓점 $\\text{A}, \\text{D}$를 지나고, 점 $\\text{B}$의 좌표가 $(1, 0)$일 때, $a + p + q$의 값은? [4.6점]",
    "choices": [
      "① $2$",
      "② $3$",
      "③ $4$",
      "④ $5$",
      "⑤ $6$"
    ],
    "answer": "③",
    "solution": "정사각형 $\\text{ABCD}$의 한 변의 길이가 $2$이고 $\\text{B}(1, 0)$이므로 $\\text{C}(3, 0)$, $\\text{A}(1, 2)$, $\\text{D}(3, 2)$이다.\n포물선이 $y$좌표가 같은 두 점 $\\text{A}(1, 2)$, $\\text{D}(3, 2)$를 지나므로 대칭축은 $x = \\dfrac{1 + 3}{2} = 2$, 즉 $p = 2$이다.\n식 $y = a(x - 2)^2 + q$가 두 점 $(0, 0)$과 $(1, 2)$를 지나므로 각각 대입하면\n$$0 = 4a + q, \\quad 2 = a + q$$\n두 식을 연립하여 풀면 $3a = -2 \\implies a = -\\dfrac{2}{3}$, $q = \\dfrac{8}{3}$이다.\n따라서 $a + p + q = -\\dfrac{2}{3} + 2 + \\dfrac{8}{3} = 4$이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원점 O(0,0)과 제1사분면 위 정사각형 ABCD(B(1,0), 한 변 2)의 두 꼭짓점 A(1,2), D(3,2)를 지나는 위로 볼록 포물선 작도 엔진 연동 대기",
      "diagramType": "origin_square_parabola",
      "elements": [
        "정사각형 ABCD (B(1,0), 한 변 2)",
        "원점 O",
        "포물선 y=-2/3(x-2)^2+8/3"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형의 두 꼭짓점 대칭성으로 축을 구하고 원점과 꼭짓점을 대입해 연립방정식으로 식을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\text{A}(1, 2), \\text{D}(3, 2)$의 중점으로 축 $p=2$를 구하고 $(0, 0), (1, 2)$를 대입해 연립한다.",
    "decisiveStep": "$4a+q=0$과 $a+q=2$를 연립해 $a=-\\frac{2}{3}, q=\\frac{8}{3}$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 도형",
      "l4": "정사각형과 포물선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "한 변의 길이 2와 B(1,0) 조건으로 분수 계수 a=-2/3이 나오는 새로운 조합을 구성한다."
    },
    "crossConceptKeys": [
      "CC_PARABOLA_AXIS_SYMMETRY",
      "CC_SYSTEM_OF_EQUATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "한 변 2 정사각형 ABCD",
          "B(1, 0)",
          "O(0,0), A, D 통과"
        ],
        "condition": [
          "제1사분면 위"
        ],
        "goal": [
          "a + p + q의 값"
        ],
        "method": [
          "대칭축 p 결정 후 연립방정식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직사각형 꽃밭의 길이 증감 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "직사각형"
    ],
    "content": "20. 가로의 길이가 $14\\text{ m}$, 세로의 길이가 $9\\text{ m}$인 직사각형 모양의 꽃밭이 있다. 가로의 길이를 $x\\text{ m}$ 늘이고 세로의 길이를 $x\\text{ m}$ 줄였더니 그 넓이가 처음보다 $24\\text{ m}^2$만큼 작아졌다. $x$의 값은? (단, $0 < x < 9$) [4.4점]",
    "choices": [
      "① $3$",
      "② $4$",
      "③ $5$",
      "④ $6$",
      "⑤ $7$"
    ],
    "answer": "①",
    "solution": "변화 후의 가로의 길이는 $(14 + x)\\text{ m}$, 세로의 길이는 $(9 - x)\\text{ m}$이고 처음 넓이는 $14 \\times 9 = 126\\text{ m}^2$이다.\n넓이가 처음보다 $24\\text{ m}^2$만큼 작아졌으므로\n$$(14 + x)(9 - x) = 126 - 24 = 102$$\n$$126 - 5x - x^2 = 102 \\implies x^2 + 5x - 24 = 0$$\n$$(x - 3)(x + 8) = 0$$\n$0 < x < 9$이므로 $x = 3$이다. 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로 증가·세로 감소에 따른 넓이 감소 조건으로 이차방정식을 세워 푸는 활용 문항이다.",
    "level": "하",
    "primaryMethod": "$(14+x)(9-x) = 126 - 24$ 식을 세워 정리하고 인수분해한다.",
    "decisiveStep": "$x^2+5x-24=0$에서 $0<x<9$를 만족하는 $x=3$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "직사각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "가로·세로 모두 늘리는 대신 가로는 늘리고 세로는 줄이는 조건으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "가로 14m, 세로 9m",
          "가로 +x, 세로 -x",
          "넓이 24 감소"
        ],
        "condition": [
          "0 < x < 9"
        ],
        "goal": [
          "x의 값"
        ],
        "method": [
          "이차방정식 세우기 및 인수분해"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "모든 사분면을 지나기 위한 계수 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면 조건"
    ],
    "content": "21. 이차함수 $y = ax^2 + 4ax + 4a + 8$의 그래프가 모든 사분면을 지날 때, 상수 $a$의 값으로 **옳지 않은** 것은? [4.4점]",
    "choices": [
      "① $-\\dfrac{3}{2}$",
      "② $-2$",
      "③ $-1$",
      "④ $-\\dfrac{1}{2}$",
      "⑤ $-\\dfrac{1}{4}$"
    ],
    "answer": "②",
    "solution": "주어진 식을 표준형으로 고치면\n$$y = a(x^2 + 4x + 4) + 8 = a(x + 2)^2 + 8$$\n이므로 꼭짓점의 좌표는 $(-2, 8)$(제$2$사분면)이다.\n이 그래프가 모든 사분면을 지나려면 위로 볼록($a < 0$)이면서 제$1$사분면($x > 0, y > 0$)을 지나야 하므로 $x = 0$일 때의 $y$의 값($y$절편)이 $0$보다 커야 한다.\n$$x = 0 \\implies y = 4a + 8 > 0 \\implies a > -2$$\n따라서 $-2 < a < 0$이어야 하므로 $a$의 값으로 옳지 않은 것은 경계값인 $-2$이다. 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면에 꼭짓점을 둔 포물선이 모든 사분면을 지나기 위한 a의 범위(-2 < a < 0)를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형으로 꼭짓점 $(-2, 8)$을 구하고 $a < 0$과 $y$절편 $4a+8 > 0$ 조건을 결합한다.",
    "decisiveStep": "경계값 $a = -2$일 때 원점 $(0, 0)$을 지나 제1사분면을 지나지 않음을 판별하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "그래프의 위치",
      "l4": "사분면 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "아래로 볼록·제4사분면 꼭짓점 대신 위로 볼록·제2사분면 꼭짓점으로 방향을 반전한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          "y = ax^2 + 4ax + 4a + 8"
        ],
        "condition": [
          "모든 사분면을 지남"
        ],
        "goal": [
          "a의 값으로 옳지 않은 것"
        ],
        "method": [
          "표준형 변형 후 a<0, y절편>0 조건"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "포물선과 직선 사이의 수평 선분 길이의 최솟값",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "선분 길이의 최솟값"
    ],
    "content": "22. 아래 그림과 같이 이차함수 $y = x^2 - 6x + 5$의 그래프 위의 한 점 $\\text{P}$에서 $x$축에 평행한 직선을 그어 직선 $y = 2x - 13$과 만나는 점을 $\\text{Q}$라 하자. 선분 $\\text{PQ}$의 길이가 최소가 되는 점 $\\text{Q}$의 좌표를 $(a, b)$라 할 때, $ab$의 값은? [4.8점]",
    "choices": [
      "① $-15$",
      "② $-12$",
      "③ $-10$",
      "④ $-8$",
      "⑤ $-5$"
    ],
    "answer": "①",
    "solution": "점 $\\text{P}$의 $x$좌표를 $t$라 하면 $\\text{P}(t,\\ t^2 - 6t + 5)$이다.\n선분 $\\text{PQ}$가 $x$축에 평행하므로 점 $\\text{Q}$의 $y$좌표도 $t^2 - 6t + 5$이고, 직선 $y = 2x - 13$ 위의 점이므로\n$$2x - 13 = t^2 - 6t + 5 \\implies x = \\dfrac{t^2 - 6t + 18}{2}$$\n이때 선분 $\\text{PQ}$의 길이는\n$$\\overline{\\text{PQ}} = \\dfrac{t^2 - 6t + 18}{2} - t = \\dfrac{t^2 - 8t + 18}{2} = \\dfrac{(t - 4)^2 + 2}{2}$$\n따라서 $t = 4$일 때 $\\overline{\\text{PQ}}$가 최소($1$)가 되며, 이때 점 $\\text{Q}$의 좌표는\n$$b = 4^2 - 6 \\times 4 + 5 = -3, \\quad a = \\dfrac{-3 + 13}{2} = 5$$\n이므로 $\\text{Q}(5, -3)$이다. 그러므로 $ab = 5 \\times (-3) = -15$이다. 정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y=x^2-6x+5 위의 점 P와 직선 y=2x-13 위의 점 Q를 잇는 x축에 평행한 수평 선분 PQ 작도 엔진 연동 대기",
      "diagramType": "parabola_line_horizontal_segment",
      "elements": [
        "포물선 y=x^2-6x+5",
        "직선 y=2x-13",
        "수평 선분 PQ"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축에 평행한 선분 PQ의 길이를 y좌표 일치를 이용해 x좌표의 차로 표현하고 최솟값을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$y_P = y_Q$ 조건으로 점 $\\text{Q}$의 $x$좌표를 $t$로 나타낸 뒤 $x_Q - x_P$의 최솟값을 구한다.",
    "decisiveStep": "$\\overline{\\text{PQ}} = \\frac{(t-4)^2+2}{2}$에서 $t=4$일 때 $\\text{Q}(5, -3)$을 구해 $ab=-15$를 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "이차함수의 활용",
      "l4": "수평 선분 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA",
      "templateKey": null,
      "why": "포물선 y=x^2-6x+5와 직선 y=2x-13으로 새로운 정수 좌표 Q(5, -3)을 구성한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_APPLIED_MODEL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_22",
      "format": "객관식",
      "slots": {
        "given": [
          "y = x^2 - 6x + 5",
          "y = 2x - 13",
          "PQ // x축"
        ],
        "condition": [
          "PQ 길이 최소"
        ],
        "goal": [
          "Q(a, b)에 대해 ab의 값"
        ],
        "method": [
          "y좌표 일치 이용 x좌표 차 표준형 변형"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "삼각형에 내접하는 직사각형의 최대 넓이와 둘레",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "내접 직사각형",
      "최대 넓이"
    ],
    "content": "23. 아래 그림과 같은 $\\triangle\\text{ABC}$에서 꼭짓점 $\\text{A}$에서 변 $\\text{BC}$에 내린 수선의 발을 $\\text{H}$라 할 때, $\\overline{\\text{AH}} = 8$, $\\overline{\\text{BC}} = 20$이다. 변 $\\text{BC}$ 위에 두 꼭짓점 $\\text{Q}, \\text{R}$가 있고 두 변 $\\text{AB}, \\text{AC}$ 위에 각각 꼭짓점 $\\text{P}, \\text{S}$가 있는 직사각형 $\\text{PQRS}$의 넓이가 최대일 때, 직사각형 $\\text{PQRS}$의 둘레의 길이는? [4.8점]",
    "choices": [
      "① $20$",
      "② $24$",
      "③ $26$",
      "④ $28$",
      "⑤ $32$"
    ],
    "answer": "④",
    "solution": "직사각형 $\\text{PQRS}$의 세로의 길이를 $\\overline{\\text{PQ}} = x$ ($0 < x < 8$)라 하면 $\\triangle\\text{APS} \\sim \\triangle\\text{ABC}$이므로\n$$\\overline{\\text{PS}} : 20 = (8 - x) : 8 \\implies \\overline{\\text{PS}} = \\dfrac{5}{2}(8 - x)$$\n따라서 직사각형 $\\text{PQRS}$의 넓이 $S$는\n$$S = x \\cdot \\dfrac{5}{2}(8 - x) = -\\dfrac{5}{2}(x^2 - 8x) = -\\dfrac{5}{2}(x - 4)^2 + 40$$\n$x = 4$일 때 넓이 $S$가 최대가 되며, 이때 $\\overline{\\text{PQ}} = 4$, $\\overline{\\text{PS}} = \\dfrac{5}{2}(8 - 4) = 10$이다.\n그러므로 직사각형 $\\text{PQRS}$의 둘레의 길이는 $2(4 + 10) = 28$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "밑변 BC=20, 높이 AH=8인 삼각형 ABC 내부에 내접하는 직사각형 PQRS 작도 엔진 연동 대기",
      "diagramType": "triangle_inscribed_rectangle",
      "elements": [
        "삼각형 ABC (BC=20, AH=8)",
        "내접 직사각형 PQRS"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 닮음을 이용해 내접 직사각형의 넓이를 이차함수로 세우고 최대 넓이일 때의 둘레를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\triangle\\text{APS} \\sim \\triangle\\text{ABC}$ 닮음비로 가로를 $x$로 표현하고 넓이 이차함수의 최댓값을 찾는다.",
    "decisiveStep": "$x=4$일 때 가로 $10$, 세로 $4$임을 구해 둘레 $28$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "이차함수의 활용",
      "l4": "삼각형 내접 직사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA",
      "templateKey": null,
      "why": "높이 8, 밑변 20의 삼각형으로 바꾸어 새로운 둘레 28을 구하게 한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_APPLIED_MODEL",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_23",
      "format": "객관식",
      "slots": {
        "given": [
          "삼각형 ABC",
          "AH=8, BC=20",
          "내접 직사각형 PQRS"
        ],
        "condition": [
          "넓이가 최대"
        ],
        "goal": [
          "직사각형 PQRS의 둘레"
        ],
        "method": [
          "닮음비 이용 이차함수 표준형 변형"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "자료의 평균·중앙값·최빈값 계산",
    "category": "통계",
    "tags": [
      "대푯값",
      "평균",
      "중앙값",
      "최빈값"
    ],
    "content": "24. 다음 변량의 평균을 $a$, 중앙값을 $b$, 최빈값을 $c$라고 할 때, $a + b + c$의 값은? [4.4점]\n\n$$4,\\quad 8,\\quad 5,\\quad 4,\\quad 9,\\quad 4,\\quad 7,\\quad 6,\\quad 4,\\quad 9$$",
    "choices": [
      "① $13.5$",
      "② $14$",
      "③ $14.5$",
      "④ $15$",
      "⑤ $15.5$"
    ],
    "answer": "⑤",
    "solution": "주어진 $10$개의 변량을 작은 값부터 크기순으로 나열하면\n$$4,\\ 4,\\ 4,\\ 4,\\ 5,\\ 6,\\ 7,\\ 8,\\ 9,\\ 9$$\n• 평균 $a = \\dfrac{4 \\times 4 + 5 + 6 + 7 + 8 + 9 \\times 2}{10} = \\dfrac{60}{10} = 6$\n• 중앙값 $b$는 $5$번째 값 $5$와 $6$번째 값 $6$의 평균이므로 $b = \\dfrac{5 + 6}{2} = 5.5$\n• 최빈값 $c$는 $4$번으로 가장 많이 나타난 $4$이다.\n따라서 $a + b + c = 6 + 5.5 + 4 = 15.5$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "10개 변량의 평균, 중앙값, 최빈값을 모두 구해 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "크기순으로 정렬한 뒤 평균, 5·6번째 평균(중앙값), 최빈값을 각각 구해 더한다.",
    "decisiveStep": "짝수 개 자료의 중앙값 $\\frac{5+6}{2}=5.5$를 정확히 계산해 합 $15.5$를 구하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "평균·중앙값·최빈값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CENTRAL_TENDENCY_MEDIAN_MODE",
      "templateKey": null,
      "why": "새로운 10개 자료에서 평균이 정수 6, 중앙값이 5.5가 되도록 구성한다."
    },
    "crossConceptKeys": [
      "CC_MEAN",
      "CC_MEDIAN",
      "CC_MODE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGOS_1F_U2_24",
      "format": "객관식",
      "slots": {
        "given": [
          "10개 변량"
        ],
        "condition": [
          "평균 a, 중앙값 b, 최빈값 c"
        ],
        "goal": [
          "a+b+c의 값"
        ],
        "method": [
          "크기순 정렬 후 세 대푯값 계산"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
