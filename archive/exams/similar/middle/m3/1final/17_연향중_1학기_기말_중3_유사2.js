window.examTitle = "17_연향중_1학기_기말_중3_유사2";
window.examDisplayTitle = "17_연향중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "17_연향중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/17_연향중_1학기_기말_중3_수학.js",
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
    "conceptClusterKey": "식 정리를 통한 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식의 뜻"
    ],
    "content": "1. 다음 중 $x$에 대한 이차방정식인 것은? [3.0점]",
    "choices": [
      "① $2x + y = 5$",
      "② $(x - 2)(x + 3) = 4$",
      "③ $x^3 - 2x^2 + 1 = 0$",
      "④ $(x + 2)^2 = x^2 - 4x + 1$",
      "⑤ $x^2 - 5x + 6$"
    ],
    "answer": "②",
    "solution": "모든 항을 좌변으로 이항하여 정리했을 때 $(x\\text{에 대한 이차식}) = 0$ 꼴이 되는 것을 찾는다.\n① 미지수가 $2$개인 일차방정식이다.\n② $x^2 + x - 6 = 4 \\implies x^2 + x - 10 = 0$이므로 이차방정식이다.\n③ 삼차방정식이다.\n④ $x^2 + 4x + 4 = x^2 - 4x + 1 \\implies 8x + 3 = 0$이므로 일차방정식이다.\n⑤ 등호가 없는 다항식이므로 방정식이 아니다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개와 이항을 통해 이차항이 남는 방정식을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 전개해 좌변으로 이항한 뒤 $ax^2+bx+c=0$ ($a \\ne 0$) 꼴인지 확인한다.",
    "decisiveStep": "④는 $x^2$이 소거되고 ⑤는 등호가 없음을 구분해 ②를 선택하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻과 풀이",
      "l3": "이차방정식의 뜻",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "전개 시 이차항이 남는지 소거되는지 판별하는 보기로 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "방정식 및 다항식 5개"
        ],
        "condition": [
          "x에 대한 이차방정식"
        ],
        "goal": [
          "이차방정식 선택"
        ],
        "method": [
          "전개·이항 후 차수 확인"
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
    "conceptClusterKey": "대입을 통한 이차방정식의 근 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식의 해"
    ],
    "content": "2. 다음 중 $x = 3$을 근으로 갖는 이차방정식은? [3.0점]",
    "choices": [
      "① $x^2 + 2x - 3 = 0$",
      "② $2x^2 - 3x - 5 = 0$",
      "③ $x^2 - 5x + 4 = 0$",
      "④ $x^2 - x - 6 = 0$",
      "⑤ $3x^2 + x - 12 = 0$"
    ],
    "answer": "④",
    "solution": "각 이차방정식에 $x = 3$을 대입한다.\n① $9 + 6 - 3 = 12 \\ne 0$\n② $18 - 9 - 5 = 4 \\ne 0$\n③ $9 - 15 + 4 = -2 \\ne 0$\n④ $9 - 3 - 6 = 0$ (근이다)\n⑤ $27 + 3 - 12 = 18 \\ne 0$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=3을 각 이차방정식에 대입해 등식 성립 여부를 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기에 $x=3$을 대입한다.",
    "decisiveStep": "④ $3^2 - 3 - 6 = 0$을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻과 풀이",
      "l3": "이차방정식의 해",
      "l4": "근 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "양의 정수 근 x=3을 갖는 식을 찾도록 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "근 x = 3"
        ],
        "condition": [
          "이차방정식 5개"
        ],
        "goal": [
          "성립하는 식 선택"
        ],
        "method": [
          "x=3 대입"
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
    "conceptClusterKey": "무리수 근이 주어진 이차방정식의 계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "무리수 근"
    ],
    "content": "3. 이차방정식 $x^2 + 10x + k = 0$의 한 근이 $x = -5 + \\sqrt{6}$일 때, 상수 $k$의 값은? [4.0점]",
    "choices": [
      "① $11$",
      "② $15$",
      "③ $19$",
      "④ $21$",
      "⑤ $31$"
    ],
    "answer": "③",
    "solution": "$x^2 + 10x + k = 0$을 완전제곱식 꼴로 고치면\n$$(x + 5)^2 = 25 - k$$\n이므로 근은 $x = -5 \\pm \\sqrt{25 - k}$이다.\n한 근이 $-5 + \\sqrt{6}$이므로 $25 - k = 6 \\implies k = 19$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 변형을 이용해 무리수 근으로부터 상수 k를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$(x+5)^2 = 25 - k$로 변형해 근호 내부를 $6$과 같게 둔다.",
    "decisiveStep": "$25 - k = 6$에서 $k = 19$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "완전제곱식 이용 풀이",
      "l4": "상수 k 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "양수 일차항 +10x와 근 -5+√6으로 부호를 반전한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2+10x+k=0",
          "한 근 -5+√6"
        ],
        "condition": [
          "k는 상수"
        ],
        "goal": [
          "k의 값"
        ],
        "method": [
          "완전제곱식 변형 비교"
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
    "conceptClusterKey": "중근을 갖는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근"
    ],
    "content": "4. 다음 <보기>의 이차방정식 중 중근을 갖는 것을 모두 고른 것은? [4.0점]\n\n<보기>\nㄱ. $x^2 - 14x = -49$\nㄴ. $x^2 + 4x + 16 = 0$\nㄷ. $x(x + 10) = -25$\nㄹ. $x^2 - 3x + 8 = -5x + 6$\nㅁ. $4x^2 - 12x + 9 = 0$",
    "choices": [
      "① ㄱ, ㄴ",
      "② ㄱ, ㄷ",
      "③ ㄴ, ㄹ",
      "④ ㄷ, ㅁ",
      "⑤ ㄱ, ㄷ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "각 방정식을 좌변으로 이항하여 정리한다.\nㄱ. $x^2 - 14x + 49 = 0 \\implies (x - 7)^2 = 0$ (중근)\nㄴ. $(x + 2)^2 = -12$ (해가 없다)\nㄷ. $x^2 + 10x + 25 = 0 \\implies (x + 5)^2 = 0$ (중근)\nㄹ. $x^2 + 2x + 2 = 0 \\implies (x + 1)^2 = -1$ (해가 없다)\nㅁ. $(2x - 3)^2 = 0$ (중근)\n따라서 중근을 갖는 것은 ㄱ, ㄷ, ㅁ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항 및 정리를 통해 완전제곱식=0 꼴이 되는 이차방정식을 모두 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 $ax^2+bx+c=0$ 꼴로 정리한 뒤 완전제곱식이 되는지 확인한다.",
    "decisiveStep": "ㅁ의 $4x^2-12x+9=(2x-3)^2=0$을 포함해 ㄱ, ㄷ, ㅁ 3개를 모두 찾는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "이차항 계수가 4인 완전제곱식 ㅁ을 추가해 판별 폭을 넓힌다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "보기 이차방정식 5개"
        ],
        "condition": [
          "중근을 갖는 것"
        ],
        "goal": [
          "해당 보기 모두 고르기"
        ],
        "method": [
          "정리 및 완전제곱식 판별"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "분수 계수 치환형 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "치환",
      "분수 계수"
    ],
    "content": "5. 이차방정식 $\\dfrac{1}{2}(x - 2)^2 - \\dfrac{5}{6}(x - 2) - \\dfrac{1}{3} = 0$의 해는? [4.0점]",
    "choices": [
      "① $x = \\dfrac{1}{3}$ 또는 $x = 2$",
      "② $x = \\dfrac{5}{3}$ 또는 $x = 4$",
      "③ $x = -\\dfrac{1}{3}$ 또는 $x = 4$",
      "④ $x = \\dfrac{5}{3}$ 또는 $x = 2$",
      "⑤ $x = -\\dfrac{5}{3}$ 또는 $x = 4$"
    ],
    "answer": "②",
    "solution": "양변에 $6$을 곱하고 $x - 2 = A$로 치환하면\n$$3A^2 - 5A - 2 = 0 \\implies (3A + 1)(A - 2) = 0$$\n이므로 $A = -\\dfrac{1}{3}$ 또는 $A = 2$이다.\n따라서 $x - 2 = -\\dfrac{1}{3}$에서 $x = \\dfrac{5}{3}$, $x - 2 = 2$에서 $x = 4$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수를 정수로 만든 뒤 공통부분을 치환해 인수분해로 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $6$을 곱하고 $x-2=A$로 치환해 인수분해한다.",
    "decisiveStep": "$A=-\\frac{1}{3}, 2$에서 $+2$를 더해 $x=\\frac{5}{3}, 4$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "치환과 분수 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분모 2, 6, 3의 최소공배수 6을 곱해 새로운 치환 방정식을 풀게 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "1/2(x-2)^2 - 5/6(x-2) - 1/3 = 0"
        ],
        "condition": [
          "이차방정식"
        ],
        "goal": [
          "해 구하기"
        ],
        "method": [
          "분모 없앤 후 치환 인수분해"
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
    "conceptClusterKey": "이차방정식의 활용(일정 높이 이상 유지 시간)",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "시간 구간"
    ],
    "content": "6. 지면으로부터의 높이가 $1200\\text{ m}$인 어느 화산이 폭발하여 초속 $100\\text{ m}$로 용암이 분출되었다. 분출물의 $t$초 후의 높이가 $(-5t^2 + 100t + 1200)\\text{ m}$일 때, 분출물의 높이가 $1520\\text{ m}$ 이상인 것은 몇 초 동안인가? [4.0점]",
    "choices": [
      "① $10$초",
      "② $12$초",
      "③ $14$초",
      "④ $16$초",
      "⑤ $20$초"
    ],
    "answer": "②",
    "solution": "분출물의 높이가 $1520\\text{ m}$가 되는 시각 $t$를 구하면\n$$-5t^2 + 100t + 1200 = 1520$$\n$$5t^2 - 100t + 320 = 0 \\implies t^2 - 20t + 64 = 0$$\n$$(t - 4)(t - 16) = 0 \\implies t = 4 \\text{ 또는 } t = 16$$\n따라서 $4$초 후부터 $16$초 후까지 높이가 $1520\\text{ m}$ 이상이므로 지속 시간은 $16 - 4 = 12$초 동안이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 높이 이상에 머무는 시간 구간의 길이를 두 근의 차로 구하는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "높이 $= 1520$ 방정식의 두 근 $4, 16$을 구하고 두 시각의 차를 계산한다.",
    "decisiveStep": "$t=4$와 $t=16$ 사이 구간 $16 - 4 = 12$초를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "물체의 높이",
      "l4": "유지 시간"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "초기 높이 1200m와 초속 100m/s로 새로운 시간 구간을 계산하게 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "높이 -5t^2+100t+1200",
          "기준 높이 1520m 이상"
        ],
        "condition": [
          "t초 후 높이"
        ],
        "goal": [
          "유지 시간(초)"
        ],
        "method": [
          "이차방정식 두 근의 차"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "유리수 근을 갖도록 하는 자연수 개수",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "유리수 근",
      "제곱수"
    ],
    "content": "7. 이차방정식 $2x^2 - 7x + a - 2 = 0$의 해가 모두 유리수가 되도록 하는 자연수 $a$의 값은 모두 몇 개인가? [5.0점]",
    "choices": [
      "① $1$개",
      "② $2$개",
      "③ $3$개",
      "④ $4$개",
      "⑤ $5$개"
    ],
    "answer": "④",
    "solution": "근의 공식을 적용하면\n$$x = \\dfrac{7 \\pm \\sqrt{(-7)^2 - 4 \\times 2 \\times (a - 2)}}{4} = \\dfrac{7 \\pm \\sqrt{65 - 8a}}{4}$$\n해가 모두 유리수가 되려면 $65 - 8a$가 $0$ 이상의 정수의 제곱이어야 한다.\n$a$가 자연수이므로 $65 - 8a < 65$이고, $65 - 8a$는 홀수이므로 가능한 제곱수는 $1, 9, 25, 49$이다.\n• $65 - 8a = 1 \\implies a = 8$\n• $65 - 8a = 9 \\implies a = 7$\n• $65 - 8a = 25 \\implies a = 5$\n• $65 - 8a = 49 \\implies a = 2$\n따라서 조건을 만족하는 자연수 $a$는 $2, 5, 7, 8$의 $4$개이므로 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식의 근호 안 식 65-8a가 제곱수가 되도록 하는 자연수 a를 모두 찾는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "근호 안 $65-8a$가 $65$ 미만의 홀수 제곱수($1, 9, 25, 49$)가 되는 자연수 $a$를 찾는다.",
    "decisiveStep": "홀수 제곱수 $1, 9, 25, 49$ 각각에서 자연수 $a$가 나오는지 확인해 $4$개를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 조건",
      "l4": "유리수 근과 제곱수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차항 계수 -7과 상수항 a-2로 4개의 자연수 해가 존재하도록 설계한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "2x^2 - 7x + a - 2 = 0"
        ],
        "condition": [
          "해가 모두 유리수",
          "a는 자연수"
        ],
        "goal": [
          "자연수 a의 개수"
        ],
        "method": [
          "근호 안 식의 제곱수 판별"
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
    "conceptClusterKey": "문장제에서 이차함수가 아닌 것 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "8. 다음 중 $y$가 $x$에 관한 이차함수가 <strong>아닌</strong> 것은? [3.0점]",
    "choices": [
      "① 반지름의 길이가 $x\\text{ cm}$인 원의 넓이 $y\\text{ cm}^2$",
      "② 밑면의 반지름의 길이가 $x\\text{ cm}$, 높이가 $4\\text{ cm}$인 원뿔의 부피 $y\\text{ cm}^3$",
      "③ 넓이가 $36\\text{ cm}^2$인 직사각형의 가로의 길이 $x\\text{ cm}$에 따른 세로의 길이 $y\\text{ cm}$",
      "④ 한 모서리의 길이가 $(x + 1)\\text{ cm}$인 정육면체의 겉넓이 $y\\text{ cm}^2$",
      "⑤ $x$각형의 대각선의 개수 $y$개 (단, $x \\ge 4$)"
    ],
    "answer": "③",
    "solution": "① $y = \\pi x^2$ (이차함수)\n② $y = \\dfrac{1}{3} \\pi x^2 \\times 4 = \\dfrac{4}{3}\\pi x^2$ (이차함수)\n③ $y = \\dfrac{36}{x}$ (반비례 관계, 이차함수가 아니다)\n④ $y = 6(x + 1)^2 = 6x^2 + 12x + 6$ (이차함수)\n⑤ $y = \\dfrac{x(x - 3)}{2} = \\dfrac{1}{2}x^2 - \\dfrac{3}{2}x$ (이차함수)\n따라서 이차함수가 아닌 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 도형 공식에서 이차함수가 아닌 반비례 관계식을 가려내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 문장을 $x, y$의 관계식으로 세워 이차식이 아닌 것을 찾는다.",
    "decisiveStep": "③이 $xy=36$, 즉 $y=\\frac{36}{x}$로 분모에 $x$가 있음을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 뜻",
      "l4": "문장형 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "반비례 관계식을 오답(정답)으로 배치하고 원뿔 부피·정육면체 겉넓이를 포함한다."
    },
    "crossConceptKeys": [
      "CC_FUNCTION_DEGREE_CLASSIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "문장형 함수 5개"
        ],
        "condition": [
          "이차함수가 아닌 것"
        ],
        "goal": [
          "이차함수가 아닌 보기 선택"
        ],
        "method": [
          "공식 기반 관계식 작성"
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
    "conceptClusterKey": "함수가 이차함수가 되기 위한 계수 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "9. 다음 중 함수 $y = 4x^2 + x - ax(2x - 3)$이 이차함수가 되기 위한 상수 $a$의 값이 될 수 <strong>없는</strong> 것은? [3.0점]",
    "choices": [
      "① $-2$",
      "② $0$",
      "③ $2$",
      "④ $4$",
      "⑤ $6$"
    ],
    "answer": "③",
    "solution": "주어진 식을 전개하여 정리하면\n$$y = 4x^2 + x - 2ax^2 + 3ax = (4 - 2a)x^2 + (1 + 3a)x$$\n이 함수가 이차함수가 되려면 $x^2$의 계수가 $0$이 아니어야 하므로\n$$4 - 2a \\ne 0 \\implies a \\ne 2$$\n따라서 상수 $a$의 값이 될 수 없는 것은 $2$이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 x^2의 계수가 0이 되는 상수 a의 값을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "괄호를 전개해 $x^2$의 계수 $4-2a$가 $0$이 되는 $a$를 구한다.",
    "decisiveStep": "$4 - 2a = 0$에서 $a = 2$일 때 이차항이 사라짐을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 뜻",
      "l4": "이차항 계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "계수 4와 -2a로 전개 후 이차항 소거 조건을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 4x^2 + x - ax(2x-3)"
        ],
        "condition": [
          "이차함수가 됨"
        ],
        "goal": [
          "될 수 없는 상수 a"
        ],
        "method": [
          "전개 후 x^2 계수 ≠ 0"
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
    "conceptClusterKey": "이차함수의 함숫값 계산",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "함숫값"
    ],
    "content": "10. 이차함수 $f(x) = -x^2 + 3x + 4$에서 $f(-2) - f(2)$의 값은? [3.0점]",
    "choices": [
      "① $-12$",
      "② $-8$",
      "③ $0$",
      "④ $8$",
      "⑤ $12$"
    ],
    "answer": "①",
    "solution": "$f(-2) = -(-2)^2 + 3(-2) + 4 = -4 - 6 + 4 = -6$\n$f(2) = -(2)^2 + 3(2) + 4 = -4 + 6 + 4 = 6$\n따라서 $f(-2) - f(2) = -6 - 6 = -12$이므로 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 이차항 계수를 가진 이차함수의 두 함숫값 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-2$와 $x=2$를 각각 대입하여 뺀다.",
    "decisiveStep": "$-(-2)^2 = -4$ 부호 처리에 유의하여 $-6 - 6 = -12$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "함숫값",
      "l4": "함숫값의 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음수 계수와 차 f(-2)-f(2) 계산으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "f(x) = -x^2 + 3x + 4"
        ],
        "condition": [
          "f(-2) - f(2)"
        ],
        "goal": [
          "식의 값"
        ],
        "method": [
          "대입 후 뺄셈"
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
    "conceptClusterKey": "y=ax² 그래프의 폭과 개형 연결",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax²의 그래프"
    ],
    "content": "11. 다음 그림은 <보기>에 주어진 이차함수의 그래프를 각각 그린 것이다. 아래로 볼록한 세 포물선을 폭이 넓은 것부터 차례로 $a, b, c$라 하고, 위로 볼록한 두 포물선을 폭이 넓은 것부터 $d, e$라 할 때, 기호가 바르게 연결된 것은? [3.0점]\n\n<보기>\nㄱ. $y = \\dfrac{1}{4}x^2$\nㄴ. $y = x^2$\nㄷ. $y = 4x^2$\nㄹ. $y = -\\dfrac{1}{2}x^2$\nㅁ. $y = -3x^2$",
    "choices": [
      "① $a - \\text{ㄴ}$",
      "② $b - \\text{ㄷ}$",
      "③ $c - \\text{ㄱ}$",
      "④ $d - \\text{ㅁ}$",
      "⑤ $e - \\text{ㅁ}$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = ax^2$에서 $a > 0$이면 아래로 볼록하고, $a < 0$이면 위로 볼록하며, $|a|$가 클수록 폭이 좁아진다.\n아래로 볼록한 세 식 중 $\\dfrac{1}{4} < 1 < 4$이므로 $a$는 ㄱ, $b$는 ㄴ, $c$는 ㄷ이다.\n위로 볼록한 두 식 중 $\\left|-\\dfrac{1}{2}\\right| < |-3|$이므로 $d$는 ㄹ, $e$는 ㅁ이다.\n따라서 바르게 연결된 것은 $e - \\text{ㅁ}$이므로 정답은 ⑤이다.",
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 꼭짓점인 여러 포물선의 볼록 방향과 폭의 대소를 비교해 식과 그래프를 짝짓는 문항이다.",
    "level": "하",
    "primaryMethod": "부호로 위·아래 볼록을 나누고 $|a|$ 크기로 폭 순서를 매긴다.",
    "decisiveStep": "위로 볼록 중 폭이 더 좁은 $e$가 절댓값이 더 큰 ㅁ($y=-3x^2$)임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "폭 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "5개의 새로운 계수 쌍으로 폭 비교 연결을 점검한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "5개 포물선 그래프 a~e",
          "5개 식 ㄱ~ㅁ"
        ],
        "condition": [
          "폭과 볼록 방향 비교"
        ],
        "goal": [
          "바르게 연결된 쌍"
        ],
        "method": [
          "a 부호 및 |a| 크기 비교"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/17_연향중_1학기_기말_중3_유사2/q11-problem.svg",
    "imageAlt": "포물선 다섯 개를 같은 좌표축에 그려 위아래 방향과 폭을 비교한다. 발문 기호 외에 식이나 계수는 표시하지 않는다.",
    "imageSize": "tall",
    "imageScale": 100,
    "imageSizeOverride": "tall"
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
    "conceptClusterKey": "x축 대칭 그래프와 지나는 점 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x축 대칭"
    ],
    "content": "12. 이차함수 $y = 3x^2$의 그래프와 $x$축에 서로 대칭인 그래프가 점 $(p, p - 30)$을 지날 때, 양수 $p$의 값은? [4.0점]",
    "choices": [
      "① $\\dfrac{5}{3}$",
      "② $2$",
      "③ $\\dfrac{8}{3}$",
      "④ $3$",
      "⑤ $\\dfrac{10}{3}$"
    ],
    "answer": "④",
    "solution": "$y = 3x^2$의 그래프와 $x$축에 서로 대칭인 그래프의 식은 $y = -3x^2$이다.\n이 그래프가 점 $(p, p - 30)$을 지나므로 대입하면\n$$p - 30 = -3p^2 \\implies 3p^2 + p - 30 = 0$$\n$$(3p + 10)(p - 3) = 0$$\n$p$는 양수이므로 $p = 3$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 대칭 식에 문자 좌표를 대입해 p에 대한 이차방정식을 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-3x^2$에 $(p, p-30)$을 대입해 인수분해한다.",
    "decisiveStep": "$3p^2+p-30=0$에서 양수 해 $p=3$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "x축 대칭과 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "양수에서 음수로의 x축 대칭과 3p^2 방정식으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "y=3x^2과 x축 대칭",
          "점 (p, p-30)"
        ],
        "condition": [
          "p > 0"
        ],
        "goal": [
          "양수 p의 값"
        ],
        "method": [
          "x축 대칭 식에 대입 후 인수분해"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "삼각형 넓이를 이용한 포물선 위의 점 좌표 구하기",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "삼각형 넓이"
    ],
    "content": "13. 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프 위에 점 $\\text{A}$가 있다. 점 $\\text{B}$의 좌표가 $(-6, 0)$이고 $\\triangle\\text{ABO}$의 넓이가 $24$일 때, 점 $\\text{A}$의 좌표는? (단, 점 $\\text{A}$는 제$1$사분면 위의 점이고 $\\text{O}$는 원점이다.) [5.0점]",
    "choices": [
      "① $\\text{A}(2, 2)$",
      "② $\\text{A}(4, 8)$",
      "③ $\\text{A}(4, 16)$",
      "④ $\\text{A}(6, 18)$",
      "⑤ $\\text{A}(8, 32)$"
    ],
    "answer": "②",
    "solution": "점 $\\text{B}$의 좌표가 $(-6, 0)$이므로 $\\overline{\\text{BO}} = 6$이다.\n점 $\\text{A}$의 $y$좌표를 $h$ ($h > 0$)라 하면 $\\triangle\\text{ABO}$의 넓이가 $24$이므로\n$$\\dfrac{1}{2} \\times 6 \\times h = 24 \\implies 3h = 24 \\implies h = 8$$\n점 $\\text{A}$는 이차함수 $y = \\dfrac{1}{2}x^2$ 위의 제$1$사분면의 점이므로\n$$8 = \\dfrac{1}{2}x^2 \\implies x^2 = 16 \\implies x = 4\\ (x > 0)$$\n따라서 점 $\\text{A}$의 좌표는 $\\text{A}(4, 8)$이므로 정답은 ②이다.",
    "questionPlan": {"status":"EXEMPT","reason":"점 A의 좌표는 묻는 값이므로 문제 그림에서 제외한다. 조건은 발문에 충분하다."},
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이로 점 A의 y좌표를 먼저 구한 뒤 포물선 식에 대입해 x좌표를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑변 $\\overline{\\text{BO}}=6$과 넓이 $24$로 높이($y$좌표) $8$을 구하고 식에 대입한다.",
    "decisiveStep": "$y=8$을 $y=\\frac{1}{2}x^2$에 대입해 제1사분면 점 $(4, 8)$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 도형",
      "l4": "삼각형 넓이와 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "분수 계수 포물선 $y=\\frac{1}{2}x^2$과 점 B(-6,0)으로 구성한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 1/2 x^2",
          "B(-6, 0)",
          "삼각형 ABO 넓이 24"
        ],
        "condition": [
          "A는 제1사분면 위"
        ],
        "goal": [
          "점 A의 좌표"
        ],
        "method": [
          "넓이로 y좌표 구한 뒤 x좌표 계산"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/17_연향중_1학기_기말_중3_유사2/q13-solution.svg",
    "solutionImageAlt": "밑변 BO의 길이 6에 대응하는 수직 높이는 점 A의 y좌표 8이다.",
    "solutionImageScale": 95,
    "solutionImageCaption": "밑변 BO의 길이 6에 대응하는 수직 높이는 점 A의 y좌표 8이다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "이차함수 그래프의 평행이동",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "14. 이차함수 $y = -2x^2$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 그래프가 나타내는 이차함수의 식은? [3.0점]",
    "choices": [
      "① $y = -2(x - 3)^2 + 4$",
      "② $y = -2(x + 3)^2 - 4$",
      "③ $y = -2x^2 + 4$",
      "④ $y = 2(x + 3)^2 + 4$",
      "⑤ $y = -2(x + 3)^2 + 4$"
    ],
    "answer": "⑤",
    "solution": "$y = -2x^2$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 그래프의 식은\n$$y = -2\\{x - (-3)\\}^2 + 4 = -2(x + 3)^2 + 4$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본형 그래프를 x축·y축으로 동시에 평행이동한 식을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x$ 대신 $x-(-3)=x+3$을 대입하고 $+4$를 더한다.",
    "decisiveStep": "$x$축 방향 $-3$ 이동 시 괄호 안 부호가 $(x+3)$이 됨을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "평행이동",
      "l4": "식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "y축 단일 이동에서 x축과 y축 동시 평행이동으로 확장한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -2x^2",
          "x축 -3, y축 +4 평행이동"
        ],
        "condition": [
          "표준형 식"
        ],
        "goal": [
          "이동한 이차함수의 식"
        ],
        "method": [
          "평행이동 공식 적용"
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
    "conceptClusterKey": "표준형에서 평행이동량 읽기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "15. 이차함수 $y = 2(x + 5)^2 - 1$의 그래프는 이차함수 $y = 2x^2$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 것이다. 이때 $p - q$의 값은? [3.0점]",
    "choices": [
      "① $6$",
      "② $4$",
      "③ $-1$",
      "④ $-2$",
      "⑤ $-4$"
    ],
    "answer": "⑤",
    "solution": "$y = 2(x + 5)^2 - 1 = 2\\{x - (-5)\\}^2 - 1$이므로 $y = 2x^2$의 그래프를 $x$축의 방향으로 $-5$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 것이다.\n따라서 $p = -5$, $q = -1$이므로\n$$p - q = -5 - (-1) = -4$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 식에서 x축, y축 평행이동량을 읽어 p-q를 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(x+5)$에서 $p=-5$, 상수항에서 $q=-1$을 구해 뺀다.",
    "decisiveStep": "$-5 - (-1) = -4$ 부호 처리를 정확히 하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "평행이동",
      "l4": "평행이동량"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "양수 계수 2와 p-q 목표로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 2(x+5)^2 - 1",
          "y = 2x^2에서 평행이동"
        ],
        "condition": [
          "x축 p, y축 q"
        ],
        "goal": [
          "p - q의 값"
        ],
        "method": [
          "표준형 꼭짓점 읽기"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형의 꼭짓점과 축의 방정식",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "축의 방정식"
    ],
    "content": "16. 이차함수 $y = 2x^2 - 12x + 11$의 그래프의 꼭짓점의 좌표와 축의 방정식을 바르게 나열한 것은? [4.0점]",
    "choices": [
      "① $(-3, -7),\\ x = -3$",
      "② $(3, -7),\\ x = -3$",
      "③ $(-3, 7),\\ x = 3$",
      "④ $(3, -7),\\ x = 3$",
      "⑤ $(3, -7),\\ x = -7$"
    ],
    "answer": "④",
    "solution": "주어진 식을 표준형으로 고치면\n$$y = 2(x^2 - 6x + 9 - 9) + 11 = 2(x - 3)^2 - 18 + 11 = 2(x - 3)^2 - 7$$\n따라서 꼭짓점의 좌표는 $(3, -7)$이고, 축의 방정식은 $x = 3$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 고쳐 꼭짓점 좌표와 축의 방정식을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2$로 묶어 완전제곱식으로 변형한다.",
    "decisiveStep": "$2 \\times (-9) + 11 = -7$을 정확히 계산해 $(3, -7)$을 얻는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "꼭짓점과 축"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "양수 계수 2와 음수 꼭짓점 y좌표 -7이 나오도록 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 2x^2 - 12x + 11"
        ],
        "condition": [
          "꼭짓점과 축"
        ],
        "goal": [
          "올바른 순서쌍"
        ],
        "method": [
          "표준형 변형"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "폭과 x축 교점이 주어진 이차함수 식",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x축 교점",
      "식 구하기"
    ],
    "content": "17. 이차함수 $y = 2x^2$의 그래프와 모양과 폭이 같고, $x$축과 두 점 $(-3, 0)$, $(1, 0)$에서 만나는 포물선을 그래프로 하는 이차함수의 식은? [5.0점]",
    "choices": [
      "① $y = 2x^2 + 4x - 6$",
      "② $y = 2x^2 - 4x - 6$",
      "③ $y = -2x^2 - 4x + 6$",
      "④ $y = 2x^2 + 2x - 6$",
      "⑤ $y = x^2 + 2x - 3$"
    ],
    "answer": "①",
    "solution": "$y = 2x^2$의 그래프와 모양과 폭이 같으므로 $x^2$의 계수는 $2$이다.\n또한 $x$축과 두 점 $(-3, 0)$, $(1, 0)$에서 만나므로 구하는 이차함수의 식은\n$$y = 2(x + 3)(x - 1) = 2(x^2 + 2x - 3) = 2x^2 + 4x - 6$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모양과 폭 조건으로 이차항 계수를 정하고 두 x절편으로 이차함수의 식을 세우는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=2(x+3)(x-1)$을 전개한다.",
    "decisiveStep": "이차항 계수 $2$를 곱해 $2x^2+4x-6$을 얻는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "x축 교점 이용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차항 계수를 2로 바꾸고 x절편 (-3, 0), (1, 0)으로 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "y=2x^2과 모양·폭 동일",
          "x축 교점 (-3, 0), (1, 0)"
        ],
        "condition": [
          "이차함수 식"
        ],
        "goal": [
          "일반형 식 선택"
        ],
        "method": [
          "y=a(x-m)(x-n) 전개"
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
    "conceptClusterKey": "이차함수 그래프의 증가 구간 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "증감 구간"
    ],
    "content": "18. 이차함수 $y = 4(x + 2)^2 - 7$의 그래프에서 $x$의 값이 증가할 때 $y$의 값도 <strong>증가</strong>하는 $x$의 값의 범위는? [3.0점]",
    "choices": [
      "① $x < -2$",
      "② $x < 2$",
      "③ $x > 2$",
      "④ $x > -2$",
      "⑤ $x > -7$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = 4(x + 2)^2 - 7$은 $4 > 0$이므로 아래로 볼록하고, 축의 방정식은 $x = -2$이다.\n아래로 볼록한 포물선은 축의 오른쪽 구간인 $x > -2$에서 $x$의 값이 증가할 때 $y$의 값도 증가한다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 표준형 그래프에서 증가 구간을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "축 $x=-2$와 아래로 볼록 방향을 확인한다.",
    "decisiveStep": "축 $x=-2$의 오른쪽 $x > -2$가 증가 구간임을 판별하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "증감 구간"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_MONOTONICITY",
      "templateKey": null,
      "why": "위로 볼록 감소 구간에서 아래로 볼록 증가 구간으로 방향을 반전한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 4(x+2)^2 - 7"
        ],
        "condition": [
          "x 증가 시 y도 증가"
        ],
        "goal": [
          "x의 값의 범위"
        ],
        "method": [
          "대칭축 및 볼록 방향 확인"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/17_연향중_1학기_기말_중3_유사2/q18-problem.svg",
    "imageAlt": "주어진 이차함수의 개형이다. 축의 방정식, 꼭짓점 좌표와 증가 구간은 표시하지 않는다.",
    "imageSize": "full",
    "imageScale": 95,
    "solutionImage": "assets/images/17_연향중_1학기_기말_중3_유사2/q18-solution.svg",
    "solutionImageAlt": "대칭축의 오른쪽에서 그래프는 올라간다. 연두색 점선이 대칭축이고 주황색 선이 오른쪽 가지이다.",
    "solutionImageScale": 95,
    "solutionImageCaption": "대칭축의 오른쪽에서 그래프는 올라간다. 연두색 점선이 대칭축이고 주황색 선이 오른쪽 가지이다."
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 한 점이 주어진 이차함수 식",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "식 구하기"
    ],
    "content": "19. 꼭짓점의 좌표가 $(-2, 5)$이고, 점 $(0, -7)$을 지나는 포물선을 그래프로 하는 이차함수의 식은? [4.0점]",
    "choices": [
      "① $y = -3x^2 - 12x - 7$",
      "② $y = -3x^2 + 12x - 7$",
      "③ $y = 3x^2 + 12x + 5$",
      "④ $y = -3x^2 - 6x - 7$",
      "⑤ $y = -2x^2 - 8x - 7$"
    ],
    "answer": "①",
    "solution": "꼭짓점이 $(-2, 5)$이므로 $y = a(x + 2)^2 + 5$라 놓을 수 있다.\n점 $(0, -7)$을 지나므로 대입하면\n$$-7 = a(0 + 2)^2 + 5 = 4a + 5 \\implies 4a = -12 \\implies a = -3$$\n따라서 구하는 식을 전개하면\n$$y = -3(x + 2)^2 + 5 = -3(x^2 + 4x + 4) + 5 = -3x^2 - 12x - 7$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 y절편이 주어졌을 때 표준형을 세우고 일반형으로 전개하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=a(x+2)^2+5$에 $(0, -7)$을 대입해 $a$를 구한 뒤 전개한다.",
    "decisiveStep": "$a=-3$을 구해 $-3x^2-12x-7$로 전개하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "꼭짓점과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "꼭짓점 제2사분면, 위로 볼록 식이 나오도록 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (-2, 5)",
          "점 (0, -7)"
        ],
        "condition": [
          "이차함수 식"
        ],
        "goal": [
          "일반형 식 선택"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프 개형을 보고 계수 a, b, c의 부호 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "계수의 부호"
    ],
    "content": "20. 이차함수 $y = ax^2 + bx + c$의 그래프는 위로 볼록하고, 대칭축은 $y$축 왼쪽이며 $y$축의 양의 부분과 만난다. 이때 상수 $a, b, c$의 부호는? [5.0점]",
    "choices": [
      "① $a < 0,\\ b < 0,\\ c > 0$",
      "② $a < 0,\\ b > 0,\\ c > 0$",
      "③ $a < 0,\\ b < 0,\\ c < 0$",
      "④ $a > 0,\\ b < 0,\\ c > 0$",
      "⑤ $a > 0,\\ b > 0,\\ c > 0$"
    ],
    "answer": "①",
    "solution": "그래프가 위로 볼록하므로 $a < 0$이다.\n축이 $y$축의 왼쪽에 있으므로 $a$와 $b$의 부호가 서로 같아 $b < 0$이다.\n또 $y$축과 양의 부분에서 만나므로 $c > 0$이다.\n따라서 $a < 0,\\ b < 0,\\ c > 0$이므로 정답은 ①이다.",
    "questionPlan": {"status":"EXEMPT","reason":"함수의 볼록 방향, 대칭축의 위치 및 y축 교점의 부호가 발문으로 주어져 특정 함수 식을 그리지 않는다."},
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록하고 꼭짓점이 제2사분면에 있는 그래프에서 a, b, c의 부호를 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "볼록 방향으로 $a$, 축의 위치로 $b$, $y$절편으로 $c$의 부호를 각각 정한다.",
    "decisiveStep": "축이 $y$축 왼쪽이므로 $a$와 $b$의 부호가 같아 $b<0$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "위로 볼록·제2사분면 꼭짓점 개형으로 전환한다."
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_SIGN_FROM_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2+bx+c 그래프"
        ],
        "condition": [
          "위로 볼록, 꼭짓점 제2사분면, y절편>0"
        ],
        "goal": [
          "a, b, c의 부호"
        ],
        "method": [
          "볼록·축·y절편 부호 판별"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "모든 사분면을 지나기 위한 계수 k의 범위",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면 조건"
    ],
    "content": "21. 이차함수 $y = kx^2 + 8kx + 16k - 9$의 그래프가 모든 사분면을 지날 때, 상수 $k$의 값의 범위는? [5.0점]",
    "choices": [
      "① $k > \\dfrac{9}{16}$",
      "② $0 < k \\le \\dfrac{9}{16}$",
      "③ $0 < k < \\dfrac{9}{16}$",
      "④ $-\\dfrac{9}{16} < k < 0$",
      "⑤ $k > 0$"
    ],
    "answer": "③",
    "solution": "주어진 식을 표준형으로 고치면\n$$y = k(x^2 + 8x + 16) - 9 = k(x + 4)^2 - 9$$\n이므로 꼭짓점의 좌표는 $(-4, -9)$(제$3$사분면)이다.\n이 그래프가 모든 사분면을 지나려면 아래로 볼록($k > 0$)이면서 제$4$사분면($x > 0, y < 0$)을 지나야 하므로 $x = 0$일 때의 $y$의 값($y$절편)이 $0$보다 작아야 한다.\n$$x = 0 \\implies y = 16k - 9 < 0 \\implies k < \\dfrac{9}{16}$$\n따라서 $0 < k < \\dfrac{9}{16}$이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면에 꼭짓점을 둔 포물선이 모든 사분면을 지나기 위한 k의 범위를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "표준형 $y=k(x+4)^2-9$로 고치고 $k>0$과 $y$절편 $16k-9 < 0$ 조건을 결합한다.",
    "decisiveStep": "등호($k=\\frac{9}{16}$)일 때 원점을 지나 제4사분면을 지나지 않으므로 엄격한 부등호 $<$임을 판별하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "그래프의 위치",
      "l4": "사분면 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
      "templateKey": null,
      "why": "꼭짓점을 제3사분면 (-4, -9)으로 옮겨 아래로 볼록 범위 0 < k < 9/16을 구하게 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          "y = kx^2 + 8kx + 16k - 9"
        ],
        "condition": [
          "모든 사분면을 지남"
        ],
        "goal": [
          "상수 k의 범위"
        ],
        "method": [
          "표준형 변형 후 k>0, y절편<0"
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
    "conceptClusterKey": "이차항 계수에 미지수가 있는 이차방정식의 다른 한 근",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차항 계수 조건",
      "서술형"
    ],
    "content": "서술형 1) $x$에 대한 이차방정식 $(a - 2)x^2 + a^2 x - (6a - 8) = 0$의 한 근이 $x = 1$일 때, 다른 한 근을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$x = -10$",
    "solution": "주어진 방정식에 $x = 1$을 대입하면\n$$(a - 2) + a^2 - (6a - 8) = 0 \\implies a^2 - 5a + 6 = 0$$\n$$(a - 2)(a - 3) = 0 \\implies a = 2 \\text{ 또는 } a = 3$$\n이때 $x$에 대한 이차방정식이므로 $x^2$의 계수 $a - 2 \\ne 0$, 즉 $a \\ne 2$이어야 한다. 따라서 $a = 3$이다.\n$a = 3$을 원래 방정식에 대입하면\n$$x^2 + 9x - 10 = 0 \\implies (x - 1)(x + 10) = 0$$\n이므로 다른 한 근은 $x = -10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근을 대입해 구한 두 a값 중 이차항 계수 조건으로 하나를 제외하고 다른 한 근을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$을 대입해 $a$를 구한 뒤 이차항 계수 $a-2 \\ne 0$ 조건으로 $a=3$만 택한다.",
    "decisiveStep": "$a=2$가 이차항 계수를 $0$으로 만들어 제외됨을 명시하고 $x=-10$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻과 풀이",
      "l3": "이차방정식의 해",
      "l4": "이차항 계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x^2 계수 a-2=0이 되는 함정 근 a=2가 나오도록 설계한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          "(a-2)x^2+a^2x-(6a-8)=0",
          "한 근 x=1"
        ],
        "condition": [
          "x에 대한 이차방정식"
        ],
        "goal": [
          "다른 한 근"
        ],
        "method": [
          "x=1 대입, a-2≠0 확인, 인수분해"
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "좌표평면 위의 두 평행이동 포물선 식 구하기",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "평행이동",
      "서술형"
    ],
    "content": "서술형 2) 다음은 스케이트보드 경기장의 단면도를 좌표평면에 단순화하여 나타낸 것이다. 포물선 $\\text{A}$는 아래쪽 구조물이고, 포물선 $\\text{B}$는 위쪽 보드 판의 곡선이다. 포물선 $\\text{B}$가 세 점 $(-1, 5)$, $(0, 0)$, $(4, 0)$을 지나고, 포물선 $\\text{A}$는 $\\text{B}$와 폭이 같고 같은 방향으로 볼록하며 두 점 $(0, -3)$, $(4, -3)$을 지날 때, 두 곡선 $\\text{A}, \\text{B}$에 해당하는 이차함수의 식을 각각 구하시오. [6.0점]",
    "choices": [],
    "answer": "$\\text{A}:\\ y = x^2 - 4x - 3,\\quad \\text{B}:\\ y = x^2 - 4x$",
    "solution": "포물선 $\\text{B}$는 $x$축과 두 점 $(0, 0)$, $(4, 0)$에서 만나므로 식을 $y = ax(x - 4)$로 놓을 수 있다.\n점 $(-1, 5)$를 지나므로 대입하면\n$$5 = a(-1)(-1 - 4) = 5a \\implies a = 1$$\n따라서 포물선 $\\text{B}$의 식은 $y = x(x - 4) = x^2 - 4x$이다.\n한편 포물선 $\\text{A}$는 $\\text{B}$와 폭이 같고 $(0, 0), (4, 0)$에 대응하는 두 점 $(0, -3), (4, -3)$을 지나므로 $\\text{B}$의 그래프를 $y$축의 방향으로 $-3$만큼 평행이동한 것이다.\n따라서 포물선 $\\text{A}$의 식은 $y = x^2 - 4x - 3$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "동일 폭의 두 포물선 A(y=x^2-4x-3), B(y=x^2-4x)와 x=-1, x=4 세로 경계선으로 둘러싸인 단면도 작도 엔진 연동 대기",
      "diagramType": "two_shifted_parabolas_band",
      "elements": [
        "포물선 B: y=x^2-4x",
        "포물선 A: y=x^2-4x-3",
        "경계선 x=-1, x=4"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점을 지나는 포물선 B의 식을 구하고 y축 평행이동을 이용해 포물선 A의 식을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x$절편 $(0,0), (4,0)$으로 $\\text{B}$의 식을 세우고 $y$축으로 $-3$ 평행이동해 $\\text{A}$의 식을 구한다.",
    "decisiveStep": "$y=ax(x-4)$에 $(-1, 5)$를 대입해 $a=1$을 구하고 $-3$ 평행이동을 적용하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 식",
      "l4": "평행이동 연계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x절편 (0,0), (4,0)과 평행이동량 -3으로 새롭게 구성한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_TRANSLATION_VECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          "B: (-1,5), (0,0), (4,0) 통과",
          "A: B와 폭 같고 (0,-3), (4,-3) 통과"
        ],
        "condition": [
          "서술형"
        ],
        "goal": [
          "A, B의 이차함수 식"
        ],
        "method": [
          "x절편 식 세우기 및 y축 평행이동"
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
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "평행이동한 두 포물선 사이의 넓이(등적변형)",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "평행이동",
      "넓이",
      "서술형"
    ],
    "content": "서술형 3) 위의 문제에서 $x = -1$부터 $x = 4$까지 두 포물선 $\\text{A}, \\text{B}$ 사이의 영역의 넓이를 구하시오. [4.0점]",
    "choices": [],
    "answer": "$15$",
    "solution": "포물선 $\\text{A}$는 포물선 $\\text{B}$의 그래프를 $y$축의 방향으로 $-3$만큼 평행이동한 것이므로, 임의의 $x$에 대하여 두 곡선 사이의 수직 거리는 항상 $3$으로 일정하다.\n따라서 $x = -1$부터 $x = 4$까지 두 곡선으로 둘러싸인 부분의 넓이는 가로의 길이가 $4 - (-1) = 5$이고 세로의 길이가 $3$인 직사각형의 넓이와 같다.\n그러므로 구하는 넓이는 $5 \\times 3 = 15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축 방향으로 평행이동된 두 포물선 사이의 수직 거리가 일정함을 이용해 등적변형으로 넓이를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "두 포물선의 $y$축 평행이동량 $3$이 곧 수직 높이임을 이용해 직사각형 넓이(밑변 $\\times$ 높이)로 환산한다.",
    "decisiveStep": "구간 길이 $4 - (-1) = 5$와 수직 간격 $3$의 곱 $15$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "평행이동과 넓이",
      "l4": "등적변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "구간 [-1, 4]와 수직 이동량 3으로 새로운 넓이 15를 구하게 한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_TRANSLATION_VECTOR",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          "포물선 A, B",
          "구간 x=-1 ~ x=4"
        ],
        "condition": [
          "y축 방향 -3 평행이동"
        ],
        "goal": [
          "두 포물선 사이 넓이"
        ],
        "method": [
          "등적변형(구간 길이 × 수직 간격)"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/17_연향중_1학기_기말_중3_유사2/q24-solution.svg",
    "solutionImageAlt": "두 곡선 사이의 세로 간격은 일정하며, x가 −1에서 4까지인 부분을 색칠했다.",
    "solutionImageScale": 95,
    "solutionImageCaption": "두 곡선 사이의 세로 간격은 일정하며, x가 −1에서 4까지인 부분을 색칠했다."
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "정사각형 위를 움직이는 두 점이 만드는 삼각형 넓이의 최댓값",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "동점",
      "삼각형 넓이 최댓값",
      "서술형"
    ],
    "content": "서술형 4) 한 변의 길이가 $18\\text{ cm}$인 정사각형 $\\text{ABCD}$에서 점 $\\text{P}$는 점 $\\text{A}$를 출발하여 점 $\\text{B}$까지 $\\overline{\\text{AB}}$ 위를 매초 $3\\text{ cm}$의 속력으로, 점 $\\text{Q}$는 점 $\\text{B}$를 출발하여 점 $\\text{C}$까지 $\\overline{\\text{BC}}$ 위를 매초 $2\\text{ cm}$의 속력으로 움직인다. 두 점 $\\text{P}, \\text{Q}$가 동시에 출발할 때, $\\triangle\\text{PBQ}$의 넓이의 최댓값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$27\\text{ cm}^2$",
    "solution": "두 점 $\\text{P}, \\text{Q}$가 출발한 지 $t$초 후의 선분의 길이는\n$$\\overline{\\text{PB}} = 18 - 3t, \\quad \\overline{\\text{BQ}} = 2t$$\n(단, $\\text{P}$가 $\\text{B}$에 도달하는 데 $6$초, $\\text{Q}$가 $\\text{C}$에 도달하는 데 $9$초가 걸리므로 $0 \\le t \\le 6$이다.)\n따라서 $\\triangle\\text{PBQ}$의 넓이 $S$는\n$$S = \\dfrac{1}{2}(18 - 3t)(2t) = t(18 - 3t) = -3t^2 + 18t = -3(t - 3)^2 + 27$$\n$t = 3$은 범위 $0 \\le t \\le 6$ 안에 있으므로 $t = 3$초일 때 $\\triangle\\text{PBQ}$의 넓이의 최댓값은 $27\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 변 18cm 정사각형 ABCD에서 AB 위 점 P와 BC 위 점 Q로 이루어진 직각삼각형 PBQ 작도 엔진 연동 대기",
      "diagramType": "square_moving_points_triangle",
      "elements": [
        "정사각형 ABCD (한 변 18cm)",
        "동점 P, Q",
        "삼각형 PBQ"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형의 두 변 위를 다른 속력으로 움직이는 두 점에 의한 삼각형 넓이의 최댓값을 구하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$t$초 후 $\\overline{\\text{PB}}=18-3t$, $\\overline{\\text{BQ}}=2t$로 넓이 이차식을 세워 표준형으로 고친다.",
    "decisiveStep": "속력 조건 $0 \\le t \\le 6$ 범위 안에 $t=3$이 포함됨을 확인해 최댓값 $27\\text{ cm}^2$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "이차함수의 활용",
      "l4": "동점과 넓이 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
      "templateKey": null,
      "why": "한 변 18cm와 속력 3cm/s, 2cm/s로 새로운 이차함수 최댓값을 구하게 한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_APPLIED_MODEL",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_YH_1F_U2_25",
      "format": "서술형",
      "slots": {
        "given": [
          "한 변 18cm 정사각형",
          "P: A->B 3cm/s",
          "Q: B->C 2cm/s"
        ],
        "condition": [
          "동시 출발"
        ],
        "goal": [
          "삼각형 PBQ 넓이의 최댓값"
        ],
        "method": [
          "t에 대한 넓이 이차함수 표준형 변형"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
