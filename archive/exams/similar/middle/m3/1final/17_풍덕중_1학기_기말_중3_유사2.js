window.examTitle = "17_풍덕중_1학기_기말_중3_유사2";
window.examDisplayTitle = "17_풍덕중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "17_풍덕중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/17_풍덕중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어졌을 때 미지수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 대입"
    ],
    "content": "1. 이차방정식 $x^2 + (a - 1)x - 2a + 3 = 0$의 한 근이 $x = -3$일 때, 상수 $a$의 값은? [3.0점]",
    "choices": [
      "① $5$",
      "② $3$",
      "③ $1$",
      "④ $-3$",
      "⑤ $-5$"
    ],
    "answer": "②",
    "solution": "한 근 $x = -3$을 주어진 이차방정식에 대입하면\n$$(-3)^2 + (a - 1)(-3) - 2a + 3 = 0$$\n$$9 - 3a + 3 - 2a + 3 = 0 \\implies 15 - 5a = 0 \\implies a = 3$$\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 근 x=-3을 대입해 일차방정식을 풀어 상수 a를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-3$을 대입해 $a$에 대한 일차방정식을 푼다.",
    "decisiveStep": "$-3(a-1) = -3a+3$ 부호 전개 후 $15-5a=0$에서 $a=3$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻과 풀이",
      "l3": "이차방정식의 해",
      "l4": "근의 대입"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음수 근 x=-3과 괄호 계수 (a-1)을 도입해 부호 전개를 점검한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2+(a-1)x-2a+3=0",
          "한 근 x=-3"
        ],
        "condition": [
          "a는 상수"
        ],
        "goal": [
          "a의 값"
        ],
        "method": [
          "x=-3 대입"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근의 역수를 근으로 갖는 이차방정식 세우기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "두 근의 역수"
    ],
    "content": "2. 이차방정식 $x^2 + 5x - 6 = 0$의 두 근을 $a, b$라 할 때, $\\dfrac{1}{a}, \\dfrac{1}{b}$을 두 근으로 하고 $x^2$의 계수가 $6$인 이차방정식은? [4.0점]",
    "choices": [
      "① $6x^2 + 5x - 1 = 0$",
      "② $6x^2 - 5x + 1 = 0$",
      "③ $x^2 - 5x - 6 = 0$",
      "④ $5x^2 - 6x - 1 = 0$",
      "⑤ $6x^2 - 5x - 1 = 0$"
    ],
    "answer": "⑤",
    "solution": "$x^2 + 5x - 6 = (x + 6)(x - 1) = 0$이므로 두 근은 $-6$과 $1$이다.\n따라서 $\\dfrac{1}{a}, \\dfrac{1}{b}$은 $-\\dfrac{1}{6}$과 $1$이므로, 이를 두 근으로 하고 $x^2$의 계수가 $6$인 이차방정식은\n$$6\\left(x + \\dfrac{1}{6}\\right)(x - 1) = (6x + 1)(x - 1) = 6x^2 - 5x - 1 = 0$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 근을 구한 뒤 역수를 두 근으로 하는 이차방정식을 세우는 문항이다.",
    "level": "중",
    "primaryMethod": "원래 방정식의 두 근 $-6, 1$의 역수 $-\\frac{1}{6}, 1$로 방정식을 세워 전개한다.",
    "decisiveStep": "$6(x+\\frac{1}{6})(x-1) = 6x^2-5x-1=0$을 전개하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식 구하기",
      "l4": "역수 근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "새로운 인수분해 방정식 $x^2+5x-6=0$에서 출발하도록 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2+5x-6=0",
          "두 근 a, b"
        ],
        "condition": [
          "1/a, 1/b을 두 근",
          "x^2 계수 6"
        ],
        "goal": [
          "이차방정식"
        ],
        "method": [
          "두 근 구한 뒤 역수 근 방정식 작성"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 해 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식"
    ],
    "content": "3. 이차방정식 $5x^2 - 8x + 2 = 0$의 근이 $x = \\dfrac{4 \\pm \\sqrt{A}}{5}$일 때, 유리수 $A$의 값은? [3.0점]",
    "choices": [
      "① $2$",
      "② $3$",
      "③ $4$",
      "④ $5$",
      "⑤ $6$"
    ],
    "answer": "⑤",
    "solution": "일차항의 계수가 짝수이므로 짝수 근의 공식을 적용하면\n$$x = \\dfrac{-(-4) \\pm \\sqrt{(-4)^2 - 5 \\times 2}}{5} = \\dfrac{4 \\pm \\sqrt{16 - 10}}{5} = \\dfrac{4 \\pm \\sqrt{6}}{5}$$\n따라서 $A = 6$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식을 적용해 약분한 뒤 근호 안의 수 A를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근의 공식에 $a=5, b=-8, c=2$를 대입한다.",
    "decisiveStep": "근호 안 $4^2 - 5 \\times 2 = 6$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근호 안의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "짝수 일차항 계수 -8을 도입해 약분 계산을 점검한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "5x^2 - 8x + 2 = 0"
        ],
        "condition": [
          "x = (4 ± √A)/5"
        ],
        "goal": [
          "유리수 A의 값"
        ],
        "method": [
          "근의 공식 적용"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "분수 계수 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "분수 계수"
    ],
    "content": "4. 이차방정식 $\\dfrac{1}{3}x^2 - \\dfrac{4}{3}x = -\\dfrac{2}{3}$를 풀면? [4.0점]",
    "choices": [
      "① $x = -2 \\pm \\sqrt{2}$",
      "② $x = 2 \\pm \\sqrt{6}$",
      "③ $x = 2 \\pm \\sqrt{2}$",
      "④ $x = 4 \\pm \\sqrt{2}$",
      "⑤ $x = \\dfrac{2 \\pm \\sqrt{2}}{3}$"
    ],
    "answer": "③",
    "solution": "양변에 $3$을 곱하여 이항하면\n$$x^2 - 4x + 2 = 0$$\n근의 공식을 적용하면\n$$x = \\dfrac{2 \\pm \\sqrt{2^2 - 1 \\times 2}}{1} = 2 \\pm \\sqrt{2}$$\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수를 정수로 정리한 뒤 근의 공식으로 해를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "양변에 $3$을 곱해 $x^2-4x+2=0$을 만든 뒤 근의 공식을 적용한다.",
    "decisiveStep": "분모가 $1$이 되고 근호 안이 $4-2=2$가 됨을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "분수 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분모 3을 없앤 뒤 짝수 근의 공식을 적용하도록 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "1/3 x^2 - 4/3 x = -2/3"
        ],
        "condition": [
          "이차방정식"
        ],
        "goal": [
          "해 구하기"
        ],
        "method": [
          "양변 ×3 후 근의 공식"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "원의 반지름 증가와 넓이의 배수 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "원의 넓이"
    ],
    "content": "5. 반지름의 길이가 $4\\text{ cm}$인 원에서 반지름의 길이를 $x\\text{ cm}$만큼 늘였더니 늘어난 도넛 모양 부분의 넓이가 처음 원의 넓이의 $2$배가 되었다. 이때 $x$의 값은? [4.0점]",
    "choices": [
      "① $4\\sqrt{3}$",
      "② $4 + 4\\sqrt{3}$",
      "③ $-4 + 4\\sqrt{2}$",
      "④ $-4 + 4\\sqrt{3}$",
      "⑤ $4\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "처음 원의 넓이는 $\\pi \\times 4^2 = 16\\pi\\text{ cm}^2$이고, 늘어난 도넛 모양 부분의 넓이가 처음 원의 넓이의 $2$배이므로 커진 전체 원의 넓이는 처음 원의 넓이의 $3$배이다.\n$$\\pi(4 + x)^2 = 3 \\times 16\\pi = 48\\pi$$\n$$(4 + x)^2 = 48 \\implies 4 + x = \\pm 4\\sqrt{3}$$\n$x > 0$이므로 $x = -4 + 4\\sqrt{3}$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "늘어난 부분의 넓이가 처음 원의 2배일 때 전체 넓이가 3배가 됨을 파악해 제곱근으로 푸는 고난도 활용 문항이다.",
    "level": "상",
    "primaryMethod": "늘어난 부분의 넓이 $=$ 처음 넓이의 $2$배이므로 새 원의 넓이 $=$ 처음 넓이의 $3$배임을 세운다.",
    "decisiveStep": "$\\pi(4+x)^2 = 48\\pi$에서 $x = -4 + 4\\sqrt{3}$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "원의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "반지름 4cm로 바꾸고 늘어난 부분=2배(전체 3배) 관계를 명확히 서술한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "처음 반지름 4cm",
          "반지름 +x cm",
          "늘어난 넓이 = 처음 넓이 × 2"
        ],
        "condition": [
          "x > 0"
        ],
        "goal": [
          "x의 값"
        ],
        "method": [
          "제곱근을 이용한 이차방정식 풀이"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용(물체의 높이)",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "물로켓"
    ],
    "content": "6. 지면에서 초속 $60\\text{ m}$로 똑바로 쏘아 올린 물로켓의 $x$초 후의 지면으로부터의 높이를 $(60x - 5x^2)\\text{ m}$라고 한다. 이 물로켓이 최고 높이를 지나 다시 내려오면서 지면으로부터의 높이가 $100\\text{ m}$가 되는 것은 쏘아 올린 지 몇 초 후인가? [4.0점]",
    "choices": [
      "① $2$초 후",
      "② $4$초 후",
      "③ $6$초 후",
      "④ $8$초 후",
      "⑤ $10$초 후"
    ],
    "answer": "⑤",
    "solution": "높이가 $100\\text{ m}$가 되는 시각 $x$를 구하면\n$$60x - 5x^2 = 100 \\implies 5x^2 - 60x + 100 = 0$$\n$$x^2 - 12x + 20 = 0 \\implies (x - 2)(x - 10) = 0$$\n$x = 2$ 또는 $x = 10$이므로 올라갈 때는 $2$초 후, 최고 높이를 지나 다시 내려올 때는 $10$초 후이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 높이에 도달하는 두 시각 중 다시 내려올 때의 시각을 선택하는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "$60x-5x^2=100$을 풀어 얻은 두 근 $2, 10$ 중 큰 값을 선택한다.",
    "decisiveStep": "'다시 내려오면서' 조건에 의해 $x=10$초를 고르는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "물체의 높이",
      "l4": "하강 시각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "지면에 떨어질 때 대신 특정 높이 100m를 지나 내려올 때의 시각으로 목표를 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "높이 60x-5x^2",
          "목표 높이 100m"
        ],
        "condition": [
          "최고 높이 이후 하강 시"
        ],
        "goal": [
          "도달 시각(초)"
        ],
        "method": [
          "이차방정식 두 근 중 큰 근 선택"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "7. 다음 중에서 $y$가 $x$에 대한 이차함수인 것은? [3.0점]",
    "choices": [
      "① $y = (x - 3)^2 - x^2$",
      "② $y = \\dfrac{3}{x^2} + 1$",
      "③ $y = 2x(x + 1) - 2x^2$",
      "④ $y = (2x - 1)(x + 3)$",
      "⑤ $x^2 - 4x + 3 = 0$"
    ],
    "answer": "④",
    "solution": "① $y = -6x + 9$ (일차함수)\n② 분모에 $x^2$이 있으므로 이차함수가 아니다.\n③ $y = 2x$ (일차함수)\n④ $y = 2x^2 + 5x - 3$ (이차함수)\n⑤ $y$에 대한 함수가 아니라 이차방정식이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 시 이차항이 소거되는 식과 분수식, 방정식 속에서 이차함수를 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 전개해 $y = ax^2 + bx + c$ ($a \\ne 0$) 꼴인지 확인한다.",
    "decisiveStep": "①, ③은 $x^2$이 소거되고 ④만 이차함수임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수가 아닌 것 찾기에서 이차함수인 것 찾기로 목표를 반전한다."
    },
    "crossConceptKeys": [
      "CC_FUNCTION_DEGREE_CLASSIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "식 5개"
        ],
        "condition": [
          "y가 x에 대한 이차함수"
        ],
        "goal": [
          "이차함수 선택"
        ],
        "method": [
          "전개 후 차수 및 등호 형태 확인"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax² 그래프의 폭과 대칭성 종합",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax²의 그래프"
    ],
    "content": "8. 다음 <보기>의 이차함수의 그래프에 대한 설명으로 옳지 <strong>않은</strong> 것은? [4.0점]\n\n(ㄱ) $y = -5x^2$　(ㄴ) $y = 3x^2$　(ㄷ) $y = -\\dfrac{1}{4}x^2$\n(ㄹ) $y = -3x^2$　(ㅁ) $y = \\dfrac{1}{2}x^2$　(ㅂ) $y = x^2$",
    "choices": [
      "① 그래프의 폭이 가장 좁은 것은 (ㄴ)이다.",
      "② (ㄴ)과 (ㄹ)은 $x$축에 대하여 서로 대칭이다.",
      "③ (ㄱ), (ㄷ), (ㄹ)은 모두 위로 볼록한 포물선이다.",
      "④ 모두 원점을 꼭짓점으로 하는 포물선이다.",
      "⑤ 그래프의 폭이 가장 넓은 것은 (ㄷ)이다."
    ],
    "answer": "①",
    "solution": "① $x^2$의 계수의 절댓값이 가장 큰 것은 (ㄱ)($|-5| = 5$)이므로 그래프의 폭이 가장 좁은 것은 (ㄱ)이다. (거짓)\n② (ㄴ) $y = 3x^2$과 (ㄹ) $y = -3x^2$은 $x$축에 대하여 서로 대칭이다. (참)\n③ (ㄱ), (ㄷ), (ㄹ)은 모두 $x^2$의 계수가 음수이므로 위로 볼록하다. (참)\n④ 모두 $y = ax^2$ 꼴이므로 원점 $(0, 0)$을 꼭짓점으로 한다. (참)\n⑤ $|a|$의 값이 가장 작은 것은 (ㄷ)($\\left|-\\dfrac{1}{4}\\right| = \\dfrac{1}{4}$)이므로 폭이 가장 넓다. (참)\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 y=ax^2 그래프의 폭, 대칭성, 볼록 방향을 종합 비교하는 문항이다.",
    "level": "하",
    "primaryMethod": "부호에 관계없이 $|a|$가 클수록 폭이 좁음을 이용해 ①의 오류를 찾는다.",
    "decisiveStep": "음수 계수 $-5$의 절댓값 $5$가 $3$보다 크므로 가장 좁은 것은 (ㄱ)임을 짚어내는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "폭과 대칭성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "음수 계수 -5를 포함해 절댓값 비교 실수를 유도하는 오답을 설계한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2 식 6개"
        ],
        "condition": [
          "옳지 않은 설명"
        ],
        "goal": [
          "거짓 보기 선택"
        ],
        "method": [
          "|a| 크기 및 부호 비교"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "원점이 꼭짓점이고 한 점을 지나는 이차함수 식",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프와 식"
    ],
    "content": "9. 원점을 꼭짓점으로 하고 점 $(-4, 12)$를 지나는 포물선을 그래프로 하는 이차함수의 식은? [4.0점]",
    "choices": [
      "① $y = -\\dfrac{3}{4}x^2$",
      "② $y = \\dfrac{4}{3}x^2$",
      "③ $y = \\dfrac{3}{4}x^2$",
      "④ $y = -\\dfrac{4}{3}x^2$",
      "⑤ $y = 3x^2$"
    ],
    "answer": "③",
    "solution": "원점이 꼭짓점이므로 구하는 이차함수의 식을 $y = ax^2$이라 놓을 수 있다.\n이 그래프가 점 $(-4, 12)$를 지나므로 대입하면\n$$12 = a(-4)^2 = 16a \\implies a = \\dfrac{12}{16} = \\dfrac{3}{4}$$\n따라서 구하는 식은 $y = \\dfrac{3}{4}x^2$이므로 정답은 ③이다.",
    "questionPlan": {
      "capability": "SOURCE_COORDINATE_AXES_v1",
      "curve": "0.75*x^2",
      "points": {
        "O": [
          0,
          0
        ],
        "P": [
          -4,
          12
        ]
      },
      "caption": "원점을 꼭짓점으로 하고 점 (-4, 12)를 지나는 아래로 볼록한 포물선"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 꼭짓점인 아래로 볼록 포물선의 식을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=ax^2$에 $(-4, 12)$를 대입해 $a$를 구한다.",
    "decisiveStep": "$16a=12$에서 약분하여 $a=\\frac{3}{4}$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 식",
      "l4": "계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "아래로 볼록하고 제2사분면 점 (-4, 12)를 지나는 그래프로 전환한다."
    },
    "crossConceptKeys": [
      "CC_POINT_ON_CURVE_SUBSTITUTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (0, 0)",
          "점 (-4, 12)"
        ],
        "condition": [
          "포물선 그래프"
        ],
        "goal": [
          "이차함수의 식"
        ],
        "method": [
          "y=ax^2에 대입"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax²+q 그래프의 성질과 함숫값의 범위",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "함숫값의 범위"
    ],
    "content": "10. 다음 중 이차함수 $y = \\dfrac{1}{2}x^2 - 2$의 그래프에 대한 설명으로 옳지 <strong>않은</strong> 것은? [4.0점]",
    "choices": [
      "① $y$축에 대하여 대칭이다.",
      "② 함숫값의 범위는 $y > -2$이다.",
      "③ 점 $(2, 0)$을 지난다.",
      "④ 모든 사분면을 지난다.",
      "⑤ 꼭짓점의 좌표는 $(0, -2)$이다."
    ],
    "answer": "②",
    "solution": "이차함수 $y = \\dfrac{1}{2}x^2 - 2$는 아래로 볼록하고 꼭짓점이 $(0, -2)$이므로 $x = 0$일 때 최솟값 $-2$를 갖는다.\n따라서 함숫값 $y$의 범위는 $-2$를 포함하여 $y \\ge -2$이어야 하므로, $y > -2$라는 ②는 옳지 않다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 y=ax^2+q 그래프의 치역에서 경계값 등호 포함 여부를 확인하는 문항이다.",
    "level": "하",
    "primaryMethod": "최솟값 $-2$가 함숫값에 포함됨을 확인해 등호 유무를 점검한다.",
    "decisiveStep": "꼭짓점 $y$좌표 $-2$를 포함해 $y \\ge -2$여야 함을 짚어내는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+q의 그래프",
      "l4": "치역과 경계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_RANGE",
      "templateKey": null,
      "why": "아래로 볼록하고 모든 사분면을 지나는 y=1/2x^2-2로 방향을 반전한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 1/2 x^2 - 2"
        ],
        "condition": [
          "옳지 않은 설명"
        ],
        "goal": [
          "거짓 보기 선택"
        ],
        "method": [
          "꼭짓점과 치역 경계 확인"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형에서 최댓값과 x값 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값"
    ],
    "content": "11. 이차함수 $y = -\\dfrac{1}{3}(x - 5)^2 + 4$는 $x = a$일 때, 최댓값 $b$를 갖는다. 이때 $a - b$의 값은? [3.0점]",
    "choices": [
      "① $-9$",
      "② $-1$",
      "③ $0$",
      "④ $1$",
      "⑤ $9$"
    ],
    "answer": "④",
    "solution": "$y = -\\dfrac{1}{3}(x - 5)^2 + 4$는 위로 볼록하고 꼭짓점의 좌표가 $(5, 4)$이므로 $x = 5$일 때 최댓값 $4$를 갖는다.\n따라서 $a = 5$, $b = 4$이므로 $a - b = 5 - 4 = 1$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에서 최댓값을 갖는 x좌표와 최댓값을 읽어 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "꼭짓점 $(5, 4)$로부터 $a=5, b=4$를 구해 뺀다.",
    "decisiveStep": "$a-b = 5-4 = 1$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "표준형과 극값",
      "l4": "최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA",
      "templateKey": null,
      "why": "최솟값에서 최댓값으로, a+b에서 a-b로 목표를 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -1/3(x-5)^2 + 4"
        ],
        "condition": [
          "x=a에서 최댓값 b"
        ],
        "goal": [
          "a - b의 값"
        ],
        "method": [
          "꼭짓점 좌표 읽기"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "증감 구간 조건을 만족하는 이차함수 찾기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "증감 구간"
    ],
    "content": "12. 다음 중 $x > -2$일 때, $x$의 값이 증가함에 따라 $y$의 값은 <strong>감소</strong>하는 이차함수는? [4.0점]",
    "choices": [
      "① $y = 2(x + 2)^2 - 3$",
      "② $y = -(x - 2)^2 + 1$",
      "③ $y = -3(x + 2)^2 + 5$",
      "④ $y = \\dfrac{1}{2}(x + 2)^2$",
      "⑤ $y = -x^2 + 2$"
    ],
    "answer": "③",
    "solution": "$x > -2$일 때 $x$의 값이 증가함에 따라 $y$의 값이 감소하려면 위로 볼록($a < 0$)이고 축이 $x = -2$ (또는 $x \\le -2$)이어야 한다.\n①, ④는 아래로 볼록하므로 $x > -2$에서 증가한다.\n②는 축이 $x = 2$, ⑤는 축이 $x = 0$이므로 $x > -2$ 전체에서 감소하지 않는다.\n③은 위로 볼록($-3 < 0$)이고 축이 $x = -2$이므로 $x > -2$일 때 $x$가 증가하면 $y$는 감소한다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 구간에서 항상 감소하는 이차함수를 볼록 방향과 축의 위치를 통해 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "위로 볼록($a<0$)이면서 축이 $x=-2$ 이하인 식을 찾는다.",
    "decisiveStep": "②, ⑤처럼 축이 $-2$보다 오른쪽에 있으면 증가 구간이 섞여 탈락함을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "증감 구간",
      "l4": "축과 볼록 방향"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_MONOTONICITY",
      "templateKey": null,
      "why": "단일 정답으로 정제하고 x>-2에서 감소하는 조건으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "이차함수 식 5개"
        ],
        "condition": [
          "x>-2에서 x 증가 시 y 감소"
        ],
        "goal": [
          "해당 식 선택"
        ],
        "method": [
          "볼록 방향 및 축 위치 판별"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프를 보고 계수 a, b, c의 부호 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "계수의 부호"
    ],
    "content": "13. 이차함수 $y = ax^2 + bx + c$의 그래프가 위로 볼록하고 꼭짓점은 제1사분면에 있으며 $y$축의 양의 부분을 지날 때, 다음 중 옳지 <strong>않은</strong> 것은? (단, $a, b, c$는 상수) [3.0점]",
    "choices": [
      "① $a < 0$",
      "② $b > 0$",
      "③ $ab > 0$",
      "④ $c > 0$",
      "⑤ $abc < 0$"
    ],
    "answer": "③",
    "solution": "그래프가 위로 볼록하므로 $a < 0$이다.\n축이 $y$축의 오른쪽에 있으므로 $a$와 $b$의 부호가 달라 $b > 0$이다.\n또 $y$축과 양의 부분에서 만나므로 $c > 0$이다.\n따라서 $a < 0, b > 0$이므로 $ab < 0$이고, $abc < 0$이다.\n그러므로 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "capability": "SOURCE_COORDINATE_AXES_v1",
      "curve": "-(x-2)^2+5",
      "points": {},
      "caption": "위로 볼록하고 꼭짓점이 제1사분면에 있으며 y축과 양의 부분에서 만나는 포물선"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록하고 꼭짓점이 제1사분면에 있는 그래프에서 계수 부호와 곱의 부호를 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "볼록 방향, 축 위치, $y$절편으로 $a, b, c$의 부호를 각각 결정한다.",
    "decisiveStep": "$a<0, b>0$에서 $ab < 0$임을 확인해 ③이 거짓임을 찾는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "위로 볼록·제1사분면 꼭짓점 그래프로 개형을 반전한다."
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_SIGN_FROM_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2+bx+c 그래프"
        ],
        "condition": [
          "위로 볼록, 꼭짓점 제1사분면, y절편>0"
        ],
        "goal": [
          "옳지 않은 것 선택"
        ],
        "method": [
          "계수 부호 판별"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편이 주어졌을 때 계수 조합 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "계수의 합차"
    ],
    "content": "14. 이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(-1, 6)$이고, 점 $(0, 4)$를 지날 때, 상수 $a, b, c$에 대하여 $a - b + c$의 값은? [4.0점]",
    "choices": [
      "① $8$",
      "② $6$",
      "③ $2$",
      "④ $-2$",
      "⑤ $-6$"
    ],
    "answer": "②",
    "solution": "꼭짓점의 좌표가 $(-1, 6)$이므로 식을 $y = a(x + 1)^2 + 6$이라 놓을 수 있다.\n점 $(0, 4)$를 지나므로 대입하면\n$$4 = a(0 + 1)^2 + 6 = a + 6 \\implies a = -2$$\n식을 전개하면 $y = -2(x^2 + 2x + 1) + 6 = -2x^2 - 4x + 4$이므로 $a = -2, b = -4, c = 4$이다.\n따라서 $a - b + c = -2 - (-4) + 4 = 6$이다. (이는 $x = -1$일 때의 함숫값과 같다.)\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 y절편으로 식을 구한 뒤 a-b+c 값을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형을 세워 $(0, 4)$를 대입하고 전개하거나, $a-b+c$가 $x=-1$의 함숫값임을 이용한다.",
    "decisiveStep": "$a=-2, b=-4, c=4$에서 $a-b+c=6$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 식",
      "l4": "계수의 합차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SUM",
      "templateKey": null,
      "why": "꼭짓점 (-1, 6)과 a-b+c 목표로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (-1, 6)",
          "점 (0, 4)"
        ],
        "condition": [
          "y=ax^2+bx+c"
        ],
        "goal": [
          "a-b+c의 값"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형에서 축의 방정식과 꼭짓점 좌표 읽기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축과 꼭짓점"
    ],
    "content": "15. 이차함수 $y = 4(x - 3)^2 - 7$의 그래프의 축의 방정식과 꼭짓점의 좌표를 차례로 구한 것은? [3.0점]",
    "choices": [
      "① $x = -3,\\ (3, -7)$",
      "② $x = -3,\\ (-3, -7)$",
      "③ $x = 3,\\ (-3, -7)$",
      "④ $x = 3,\\ (3, -7)$",
      "⑤ $x = -7,\\ (3, -7)$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = 4(x - 3)^2 - 7$의 축의 방정식은 $x = 3$이고, 꼭짓점의 좌표는 $(3, -7)$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에서 축의 방정식과 꼭짓점 좌표의 부호를 정확히 읽는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "표준형 $y=a(x-p)^2+q$에서 축 $x=p$와 꼭짓점 $(p, q)$를 읽는다.",
    "decisiveStep": "$(x-3)$에서 $p=3$의 부호를 정확히 읽어 ④를 고르는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "축과 꼭짓점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "양수 계수 4와 꼭짓점 (3, -7)로 부호를 바꾼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 4(x-3)^2 - 7"
        ],
        "condition": [
          "축의 방정식, 꼭짓점 좌표"
        ],
        "goal": [
          "차례로 구한 보기"
        ],
        "method": [
          "표준형 공식 적용"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "모든 실수 x에 대하여 y<0이 되기 위한 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "절대부등식 조건"
    ],
    "content": "16. 이차함수 $y = -\\dfrac{1}{2}x^2 + 4x + 2k$가 모든 $x$의 값에 대하여 $y < 0$일 때, 상수 $k$의 값의 범위는? [4.0점]",
    "choices": [
      "① $k < -4$",
      "② $k \\le -4$",
      "③ $k > -4$",
      "④ $k < -2$",
      "⑤ $k < 4$"
    ],
    "answer": "①",
    "solution": "주어진 식을 표준형으로 고치면\n$$y = -\\dfrac{1}{2}(x^2 - 8x + 16 - 16) + 2k = -\\dfrac{1}{2}(x - 4)^2 + 8 + 2k$$\n이므로 $x = 4$일 때 최댓값 $8 + 2k$를 갖는다.\n모든 $x$의 값에 대하여 $y < 0$이 성립하려면 최댓값이 $0$보다 작아야 하므로\n$$8 + 2k < 0 \\implies 2k < -8 \\implies k < -4$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수가 항상 x축 아래에 있기 위한 최댓값 < 0 조건을 세우는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "표준형 변형으로 최댓값 $8+2k$를 구하고 $8+2k < 0$ 부등식을 푼다.",
    "decisiveStep": "엄격한 부등호 $y < 0$이므로 최댓값도 $0$이 될 수 없어 $k < -4$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "그래프의 위치",
      "l4": "항상 y<0 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "아래로 볼록 y>0 조건을 위로 볼록 y<0 조건으로 반전한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -1/2 x^2 + 4x + 2k"
        ],
        "condition": [
          "모든 x에 대해 y < 0"
        ],
        "goal": [
          "상수 k의 범위"
        ],
        "method": [
          "표준형 변형 후 최댓값 < 0"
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
    "image": "assets/images/17_풍덕중_1학기_기말_중3_유사2/q17-problem.svg",
    "imageAlt": "직선은 x축과 (-1,0)에서, y축과 (0,3)에서 만난다.",
    "imageScale": 100,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일차함수 계수로 결정되는 이차함수 그래프 개형",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일차함수 연계",
      "그래프 개형"
    ],
    "content": "17. 일차함수 $y = ax + b$의 그래프가 두 점 $(0, 3)$, $(-1, 0)$을 지나는 아래 직선과 같을 때, 이차함수 $y = -x^2 + ax + b$의 그래프로 알맞은 것은? [4.0점]",
    "choices": [
      "① 위로 볼록하고 꼭짓점이 제$1$사분면에 있으며 $y$절편이 $3$인 포물선",
      "② 위로 볼록하고 꼭짓점이 제$2$사분면에 있으며 $y$절편이 $3$인 포물선",
      "③ 아래로 볼록하고 꼭짓점이 제$1$사분면에 있으며 $y$절편이 $3$인 포물선",
      "④ 위로 볼록하고 꼭짓점이 제$1$사분면에 있으며 $y$절편이 $-3$인 포물선",
      "⑤ 아래로 볼록하고 꼭짓점이 제$2$사분면에 있으며 $y$절편이 $-3$인 포물선"
    ],
    "answer": "①",
    "solution": "직선 $y = ax + b$가 점 $(0, 3)$을 지나므로 $b = 3$이고, 점 $(-1, 0)$을 지나므로\n$$0 = -a + 3 \\implies a = 3$$\n이를 이차함수에 대입하면\n$$y = -x^2 + 3x + 3 = -\\left(x - \\dfrac{3}{2}\\right)^2 + \\dfrac{21}{4}$$\n따라서 그래프는 위로 볼록하고, 꼭짓점 $\\left(\\dfrac{3}{2},\\ \\dfrac{21}{4}\\right)$이 제$1$사분면에 있으며, $y$절편이 $3$인 포물선이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사2/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 그래프에서 일차함수 계수 a, b를 구한 뒤 이차함수 식의 개형을 추론하는 문항이다.",
    "level": "중",
    "primaryMethod": "직선의 두 절편으로 $a=3, b=3$을 구해 $y=-x^2+3x+3$의 꼭짓점과 $y$절편을 확인한다.",
    "decisiveStep": "표준형 꼭짓점 $(\\frac{3}{2}, \\frac{21}{4})$이 제1사분면에 있고 위로 볼록임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "일차함수와 이차함수",
      "l4": "그래프 개형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록한 이차함수 $y=-x^2+ax+b$와 새로운 절편으로 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "직선 y=ax+b",
          "점 (0, 3), (-1, 0) 통과"
        ],
        "condition": [
          "이차함수 y=-x^2+ax+b"
        ],
        "goal": [
          "알맞은 그래프 개형"
        ],
        "method": [
          "a, b 구한 뒤 표준형 변형"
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
    "solutionImage": "assets/images/17_풍덕중_1학기_기말_중3_유사2/q18-solution.svg",
    "solutionImageAlt": "높이 9에서 오른쪽의 두 교점 B와 A 사이가 3이다.",
    "solutionImageScale": 100,
    "solutionImageCaption": "높이 9에서 오른쪽의 두 교점 B와 A 사이가 3이다.",
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "두 포물선과 수평선의 교점 사이의 거리",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "교점 거리"
    ],
    "content": "18. 두 이차함수 $y = \\dfrac{1}{4}x^2$, $y = x^2$의 그래프가 직선 $y = k$ ($k > 0$)와 제$1$사분면 위에서 만나는 두 점을 각각 $\\text{A}, \\text{B}$라고 하면 $\\overline{\\text{AB}} = 3$이다. 이때 상수 $k$의 값은? [4.0점]",
    "choices": [
      "① $3$",
      "② $4$",
      "③ $6$",
      "④ $8$",
      "⑤ $9$"
    ],
    "answer": "⑤",
    "solution": "제$1$사분면 위에서 직선 $y = k$ ($k > 0$)와 각 포물선이 만나는 점의 $x$좌표를 구하면\n• $\\dfrac{1}{4}x^2 = k \\implies x^2 = 4k \\implies x = 2\\sqrt{k}$ ($x > 0$)\n• $x^2 = k \\implies x = \\sqrt{k}$ ($x > 0$)\n따라서 $\\overline{\\text{AB}} = 2\\sqrt{k} - \\sqrt{k} = \\sqrt{k}$이므로\n$$\\sqrt{k} = 3 \\implies k = 9$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사2/q18-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선과 직선 y=k의 교점 x좌표를 √k로 표현해 거리가 3일 때 k를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 식에 $y=k$를 대입해 양의 $x$좌표 $2\\sqrt{k}$와 $\\sqrt{k}$의 차를 $3$과 같게 둔다.",
    "decisiveStep": "$2\\sqrt{k} - \\sqrt{k} = \\sqrt{k} = 3$에서 $k=9$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 도형",
      "l4": "교점 간 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 y=1/4x^2과 거리 3 조건으로 새로운 제곱근 방정식을 풀게 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "y=1/4x^2",
          "y=x^2",
          "직선 y=k (k>0)",
          "AB = 3"
        ],
        "condition": [
          "제1사분면 위 교점 A, B"
        ],
        "goal": [
          "상수 k의 값"
        ],
        "method": [
          "x좌표 제곱근 표현 후 차 계산"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "평균·중앙값·최빈값의 대소 관계 비교",
    "category": "통계",
    "tags": [
      "대푯값",
      "평균",
      "중앙값",
      "최빈값"
    ],
    "content": "19. 다음 자료는 지민이네 반 학생 $10$명이 한 달 동안 푼 수학 문제집의 단원 수를 조사하여 나타낸 것이다. 평균, 중앙값, 최빈값의 대소 관계가 옳은 것은? [4.0점]\n\n$$1,\\quad 6,\\quad 7,\\quad 8,\\quad 8,\\quad 9,\\quad 10,\\quad 10,\\quad 10,\\quad 11$$",
    "choices": [
      "① $(\\text{최빈값}) < (\\text{중앙값}) < (\\text{평균})$",
      "② $(\\text{평균}) < (\\text{중앙값}) < (\\text{최빈값})$",
      "③ $(\\text{중앙값}) < (\\text{평균}) < (\\text{최빈값})$",
      "④ $(\\text{평균}) < (\\text{최빈값}) < (\\text{중앙값})$",
      "⑤ $(\\text{중앙값}) < (\\text{최빈값}) < (\\text{평균})$"
    ],
    "answer": "②",
    "solution": "주어진 $10$개의 자료는 작은 값부터 크기순으로 나열되어 있다.\n• 평균 $= \\dfrac{1 + 6 + 7 + 8 + 8 + 9 + 10 + 10 + 10 + 11}{10} = \\dfrac{80}{10} = 8$\n• 중앙값 $= \\dfrac{8 + 9}{2} = 8.5$ ($5$번째 값 $8$과 $6$번째 값 $9$의 평균)\n• 최빈값 $= 10$ ($3$회로 가장 많이 나타남)\n따라서 $(\\text{평균}) < (\\text{중앙값}) < (\\text{최빈값})$이므로 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "작은 극단값이 포함된 자료에서 평균, 중앙값, 최빈값을 각각 구해 대소를 비교하는 문항이다.",
    "level": "하",
    "primaryMethod": "세 대푯값을 각각 계산해 크기순으로 비교한다.",
    "decisiveStep": "작은 값 $1$의 영향으로 평균($8$)이 중앙값($8.5$)보다 작아짐을 확인하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "세 대푯값 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CENTRAL_TENDENCY_MEDIAN_MODE",
      "templateKey": null,
      "why": "큰 극단값 대신 작은 극단값을 배치해 평균 < 중앙값 < 최빈값 순이 되도록 구성한다."
    },
    "crossConceptKeys": [
      "CC_MEAN",
      "CC_MEDIAN",
      "CC_MODE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "10개 자료"
        ],
        "condition": [
          "평균, 중앙값, 최빈값"
        ],
        "goal": [
          "대소 관계 비교"
        ],
        "method": [
          "세 대푯값 계산"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "대푯값의 개념과 성질 판별",
    "category": "통계",
    "tags": [
      "대푯값",
      "개념 이해"
    ],
    "content": "20. 다음 중 대푯값에 대한 설명으로 옳지 <strong>않은</strong> 것은? [3.0점]",
    "choices": [
      "① 최빈값은 항상 단 하나만 존재한다.",
      "② 자료 전체의 특징을 대표적으로 나타내는 값을 대푯값이라 한다.",
      "③ 자료에 매우 크거나 작은 값이 있을 때는 평균보다 중앙값이 대푯값으로 더 적절하다.",
      "④ 자료의 개수가 짝수이면 중앙값은 주어진 자료에 없는 값이 될 수도 있다.",
      "⑤ 평균, 중앙값, 최빈값은 모두 대푯값이다."
    ],
    "answer": "①",
    "solution": "① 최빈값은 자료의 값 중 가장 많이 나타나는 값이므로 자료에 따라 없을 수도 있고 $2$개 이상 존재할 수도 있다. (거짓)\n②, ③, ④, ⑤는 모두 대푯값에 대한 옳은 설명이다.\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대푯값의 정의와 최빈값·중앙값의 존재 성질을 묻는 개념 문항이다.",
    "level": "하",
    "primaryMethod": "최빈값의 유일성 여부 등 각 대푯값의 성질을 점검한다.",
    "decisiveStep": "최빈값이 없거나 여러 개일 수 있음을 짚어내는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "개념 참거짓"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "중앙값 존재 성질 대신 최빈값의 유일성 오류를 거짓 보기로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "대푯값 설명 5개"
        ],
        "condition": [
          "옳지 않은 것"
        ],
        "goal": [
          "거짓 보기 선택"
        ],
        "method": [
          "개념 정의 확인"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "평균과 중앙값이 같을 때 미지 변량 구하기",
    "category": "통계",
    "tags": [
      "대푯값",
      "평균",
      "중앙값"
    ],
    "content": "21. $5$개의 변량을 작은 값부터 크기순으로 나열하면 $6,\\ 9,\\ x,\\ 14,\\ 15$이다. 평균과 중앙값이 같을 때, $x$의 값은? [3.0점]",
    "choices": [
      "① $11$",
      "② $12$",
      "③ $13$",
      "④ $13.5$",
      "⑤ $14$"
    ],
    "answer": "①",
    "solution": "크기순으로 나열된 $5$개의 변량에서 중앙값은 가운데 값인 $x$이다.\n평균과 중앙값이 같으므로\n$$\\dfrac{6 + 9 + x + 14 + 15}{5} = x \\implies 44 + x = 5x \\implies 4x = 44 \\implies x = 11$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개 변량의 중앙값 x와 평균이 같다는 일차방정식을 풀어 x를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "중앙값이 $x$임을 이용해 평균 식 $= x$ 방정식을 푼다.",
    "decisiveStep": "$44 + x = 5x$에서 $x = 11$을 구하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "평균과 중앙값",
      "l4": "미지 변량 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "새로운 5개 변량 배열에서 x=11이 나오도록 구성한다."
    },
    "crossConceptKeys": [
      "CC_MEAN",
      "CC_MEDIAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          "크기순 6, 9, x, 14, 15"
        ],
        "condition": [
          "평균 = 중앙값"
        ],
        "goal": [
          "x의 값"
        ],
        "method": [
          "일차방정식 풀이"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "도수분포표에서 중앙값과 최빈값 구하기",
    "category": "통계",
    "tags": [
      "대푯값",
      "도수분포표",
      "중앙값",
      "최빈값"
    ],
    "content": "22. 다음은 유진네 반 학생 $30$명의 지난 학기 동안 봉사활동 횟수를 조사하여 나타낸 도수분포표이다. 중앙값을 $a$회, 최빈값을 $b$회라 할 때, $a + b$의 값은? (단, 각 계급의 자료는 모두 그 계급값으로 본다.) [4.0점]\n\n| 봉사활동 횟수(회) | 학생 수(명) |\n| :---: | :---: |\n| 0 이상 2 미만 | $4$ |\n| 2 이상 4 미만 | $12$ |\n| 4 이상 6 미만 | $13$ |\n| 6 이상 8 미만 | $1$ |\n| 합계 | $30$ |",
    "choices": [
      "① $5$",
      "② $6$",
      "③ $7$",
      "④ $8$",
      "⑤ $9$"
    ],
    "answer": "④",
    "solution": "전체 학생 수가 $30$명이므로 중앙값은 작은 쪽에서 $15$번째와 $16$번째 자료의 평균이다.\n$0 \\sim 2$ 계급까지 누적 도수가 $4$명이고, $2 \\sim 4$ 계급까지 누적 도수가 $4 + 12 = 16$명이므로 $15$번째와 $16$번째 자료는 모두 $2 \\sim 4$ 계급(계급값 $3$)에 속한다. 따라서 중앙값은 $a = 3$이다.\n한편 학생 수가 가장 많은 계급은 $13$명인 $4 \\sim 6$ 계급(계급값 $5$)이므로 최빈값은 $b = 5$이다.\n그러므로 $a + b = 3 + 5 = 8$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도수분포표에서 누적 도수로 중앙값 계급을 찾고 최빈값 계급의 계급값과 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "누적 도수로 $15, 16$번째 학생이 속한 계급의 계급값 $3$을 찾고 최빈 계급의 계급값 $5$와 더한다.",
    "decisiveStep": "$4+12=16$이므로 $15, 16$번째 모두 계급값 $3$임을 확인하고 최빈 계급값 $5$와 더하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "도수분포표의 대푯값",
      "l4": "중앙값과 최빈값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "30명 봉사활동 횟수 표로 바꾸고 a+b 목표로 전환한다."
    },
    "crossConceptKeys": [
      "CC_MEDIAN",
      "CC_MODE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_22",
      "format": "객관식",
      "slots": {
        "given": [
          "30명 봉사활동 도수분포표"
        ],
        "condition": [
          "계급값 기준",
          "중앙값 a, 최빈값 b"
        ],
        "goal": [
          "a + b의 값"
        ],
        "method": [
          "누적 도수 및 최대 도수 계급 찾기"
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
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 정리와 근의 공식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식",
      "서술형"
    ],
    "content": "서술형 1) 이차방정식 $(x - 2)(x + 5) = 6x - 4$의 해를 구하시오. [5.0점]\n(1) $ax^2 + bx + c = 0$ 꼴로 고치기 [2.0점]\n(2) 해 구하기 [3.0점]",
    "choices": [],
    "answer": "(1) $x^2-3x-6=0$ (2) $x=(3\\pm\\sqrt{33})/2$",
    "solution": "(1) 좌변을 전개하여 모든 항을 좌변으로 이항하면\n$$x^2 + 3x - 10 = 6x - 4 \\implies x^2 - 3x - 6 = 0$$\n(2) 근의 공식을 적용하면\n$$x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 4 \\times 1 \\times (-6)}}{2 \\times 1} = \\dfrac{3 \\pm \\sqrt{9 + 24}}{2} = \\dfrac{3 \\pm \\sqrt{33}}{2}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개와 이항을 거쳐 일반형으로 고친 뒤 근의 공식으로 무리수 근을 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "좌변 전개 후 이항하여 일반형 $x^2-3x-6=0$을 얻고 근의 공식을 적용한다.",
    "decisiveStep": "근호 안 $9 - 4(-6) = 33$ 부호 계산을 정확히 수행하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "전개와 근의 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "무리수 근이 나오는 새로운 전개 방정식으로 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          "(x-2)(x+5) = 6x - 4"
        ],
        "condition": [
          "2단계 서술형"
        ],
        "goal": [
          "일반형 정리 및 해 구하기"
        ],
        "method": [
          "전개·이항 후 근의 공식"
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
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편이 주어진 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프와 식",
      "서술형"
    ],
    "content": "서술형 2) 꼭짓점이 $(-2, 5)$이고 $y$축과 점 $(0, -3)$에서 만나는 포물선을 그래프로 하는 이차함수의 식을 $y = ax^2 + bx + c$의 꼴로 나타내시오. (단, $a, b, c$는 상수) [5.0점]\n(1) $y = a(x - p)^2 + q$ 꼴로 나타내기 [3.0점]\n(2) $y = ax^2 + bx + c$ 꼴로 나타내기 [2.0점]",
    "choices": [],
    "answer": "(1) $y=-2(x+2)^2+5$ (2) $y=-2x^2-8x-3$",
    "solution": "(1) 꼭짓점이 $(-2, 5)$이므로 식을 $y = a(x + 2)^2 + 5$로 놓을 수 있다.\n점 $(0, -3)$을 지나므로 대입하면\n$$-3 = a(0 + 2)^2 + 5 = 4a + 5 \\implies 4a = -8 \\implies a = -2$$\n따라서 표준형은 $y = -2(x + 2)^2 + 5$이다.\n(2) 이를 전개하면\n$$y = -2(x^2 + 4x + 4) + 5 = -2x^2 - 8x - 3$$",
    "questionPlan": {
      "capability": "SOURCE_COORDINATE_AXES_v1",
      "curve": "-2*(x+2)^2+5",
      "points": {
        "V": [
          -2,
          5
        ],
        "B": [
          0,
          -3
        ]
      },
      "caption": "꼭짓점이 (-2, 5)이고 y축과 점 (0, -3)에서 만나는 위로 볼록한 포물선"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 y절편을 이용해 표준형과 일반형 식을 단계별로 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "표준형에 $(0, -3)$을 대입해 $a=-2$를 구한 뒤 전개한다.",
    "decisiveStep": "$-2(x+2)^2+5$를 전개해 $-2x^2-8x-3$을 얻는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 식",
      "l4": "표준형과 일반형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "위로 볼록한 그래프(a=-2)와 제2사분면 꼭짓점으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          "꼭짓점 (-2, 5)",
          "y절편 (0, -3)"
        ],
        "condition": [
          "2단계 서술형"
        ],
        "goal": [
          "표준형 및 일반형 식"
        ],
        "method": [
          "표준형 대입 후 전개"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 25,
    "solutionImage": "assets/images/17_풍덕중_1학기_기말_중3_유사2/q25-solution.svg",
    "solutionImageAlt": "삼각형의 밑변 AB는 6이고, 높이는 C에서 x축까지의 거리인 5이다.",
    "solutionImageScale": 100,
    "solutionImageCaption": "삼각형의 밑변 AB는 6이고, 높이는 C에서 x축까지의 거리인 5이다.",
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 10,
    "score": 10,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "포물선의 꼭짓점·절편과 삼각형 넓이",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "삼각형 넓이",
      "서술형"
    ],
    "content": "서술형 3) 이차함수 $y = x^2 - 4x - 5$의 그래프와 $x$축의 교점을 각각 $\\text{A}, \\text{B}$라 하고, $y$축과의 교점을 $\\text{C}$라 할 때, 꼭짓점의 좌표와 $\\triangle\\text{ABC}$의 넓이를 구하시오. (단, 점 $\\text{A}$의 $x$좌표는 음수, 점 $\\text{B}$의 $x$좌표는 양수이다.) [10.0점]\n(1) 꼭짓점의 좌표 구하기 [3.0점]\n(2) 점 $\\text{A}, \\text{B}, \\text{C}$의 좌표 및 $\\overline{\\text{AB}}$의 길이 구하기 [5.0점]\n(3) $\\triangle\\text{ABC}$의 넓이 구하기 [2.0점]",
    "choices": [],
    "answer": "(1) 꼭짓점 $(2,-9)$ (2) $A(-1,0)$, $B(5,0)$, $C(0,-5)$, $AB=6$ (3) 넓이 $15$",
    "solution": "(1) 식을 표준형으로 고치면\n$$y = (x^2 - 4x + 4 - 4) - 5 = (x - 2)^2 - 9$$\n이므로 꼭짓점의 좌표는 $(2, -9)$이다.\n(2) $y = 0$을 대입하면 $x^2 - 4x - 5 = (x + 1)(x - 5) = 0$이므로 $x = -1$ 또는 $x = 5$이다.\n점 $\\text{A}$의 $x$좌표는 음수, 점 $\\text{B}$의 $x$좌표는 양수이므로 $\\text{A}(-1, 0)$, $\\text{B}(5, 0)$이고, $x = 0$을 대입하면 $y = -5$이므로 $\\text{C}(0, -5)$이다.\n따라서 $\\overline{\\text{AB}} = 5 - (-1) = 6$이다.\n(3) $\\triangle\\text{ABC}$의 높이는 $|-5| = 5$이므로\n$$\\triangle\\text{ABC} = \\dfrac{1}{2} \\times 6 \\times 5 = 15$$",
    "questionPlan": {
      "mode": "NONE",
      "reason": "학생이 교점 좌표와 꼭짓점을 직접 구하는 문제이므로 그림에 답을 제시하지 않는다."
    },
    "solutionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사2/q25-solution.plan.json"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수의 꼭짓점, x절편, y절편을 구해 세 절편으로 이루어진 삼각형의 넓이를 구하는 종합 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "표준형으로 꼭짓점을 구하고 인수분해와 $x=0$ 대입으로 세 절편을 구해 넓이를 계산한다.",
    "decisiveStep": "높이가 꼭짓점의 $y$좌표($9$)가 아니라 $y$절편 $\\text{C}$의 $y$좌표 절댓값($5$)임을 정확히 구분하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 도형",
      "l4": "세 절편 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "아래로 볼록 포물선 y=x^2-4x-5로 방향을 반전한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_PD_1F_U2_25",
      "format": "서술형",
      "slots": {
        "given": [
          "y = x^2 - 4x - 5"
        ],
        "condition": [
          "A, B x절편, C y절편"
        ],
        "goal": [
          "꼭짓점, A·B·C 좌표, AB 길이, 넓이"
        ],
        "method": [
          "표준형, 인수분해, 삼각형 넓이"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
