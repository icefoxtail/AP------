window.examTitle = "16_은계중_1학기_기말_중3_유사2";
window.examDisplayTitle = "16_은계중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "16_은계중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/16_은계중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100,
  "generatedAt": "2026-12-05"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "식 정리를 통한 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식의 뜻"
    ],
    "content": "1. 다음 <보기>에서 $x$에 대한 이차방정식인 것을 모두 고른 것은? (4.0점)\n\n<보기>\nㄱ. $x^2 + 3x = (x - 1)(x + 4)$\nㄴ. $x(2x - 1) = x^2 + 5$\nㄷ. $4x^2 - 7x + 2$\nㄹ. $2x^3 - x^2 = x(2x^2 + 3)$\nㅁ. $\\dfrac{1}{x} + x^2 = 3$",
    "choices": [
      "① ㄷ, ㄹ",
      "② ㄴ, ㄹ",
      "③ ㄱ, ㄴ, ㄹ",
      "④ ㄴ, ㄷ",
      "⑤ ㄱ, ㄴ"
    ],
    "answer": "②",
    "solution": "ㄱ. $x^2 + 3x = x^2 + 3x - 4 \\implies 4 = 0$ (방정식이 아니다)\nㄴ. $2x^2 - x = x^2 + 5 \\implies x^2 - x - 5 = 0$ (이차방정식)\nㄷ. 등호가 없으므로 방정식이 아니다.\nㄹ. $2x^3 - x^2 = 2x^3 + 3x \\implies -x^2 - 3x = 0$ (이차방정식)\nㅁ. 분모에 $x$가 있으므로 이차방정식이 아니다.\n따라서 $x$에 대한 이차방정식인 것은 ㄴ, ㄹ이므로 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식을 전개·이항하여 ax^2+bx+c=0 (a!=0) 꼴인지 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "괄호를 전개해 모든 항을 좌변으로 이항하고 분모의 미지수 및 등호 유무를 확인한다.",
    "decisiveStep": "ㄹ에서 $2x^3$이 소거되어 이차식이 남고 ㄱ에서 $x^2$이 소거됨을 구분하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DEFINITION",
      "templateKey": null,
      "why": "<보기> 복수 판별 조합 형식으로 발전시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "식 5개"
        ],
        "condition": [
          "이차방정식 모두 고르기"
        ],
        "goal": [
          "이차방정식 조합"
        ],
        "method": [
          "전개 후 이항 정리"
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
    "conceptClusterKey": "두 근이 주어진 이차방정식의 계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "두 근과 계수"
    ],
    "content": "2. 이차방정식 $3x^2 + ax + b = 0$의 두 근이 $x = -\\dfrac{2}{3}$ 또는 $x = 2$일 때, $a - 2b$의 값은? (4.0점)",
    "choices": [
      "① $4$",
      "② $-4$",
      "③ $-12$",
      "④ $12$",
      "⑤ $8$"
    ],
    "answer": "①",
    "solution": "두 근이 $-\\dfrac{2}{3}$, $2$이고 $x^2$의 계수가 $3$인 이차방정식은\n$$3\\left(x + \\dfrac{2}{3}\\right)(x - 2) = 0$$\n$$(3x + 2)(x - 2) = 0 \\implies 3x^2 - 4x - 4 = 0$$\n따라서 $a = -4$, $b = -4$이므로\n$$a - 2b = -4 - 2(-4) = 4$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 3인 이차방정식을 두 근으로 세워 전개하고 계수식을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$3(x+\\frac{2}{3})(x-2)=0$을 전개해 $a, b$를 구한 뒤 $a-2b$를 계산한다.",
    "decisiveStep": "$x^2$의 계수 $3$을 곱해 정수 계수 $(3x+2)(x-2)=0$으로 전개하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최고차항 계수를 3으로, 한 근을 분수로 확장하고 구하는 식을 a-2b로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "3x^2+ax+b=0",
          "두 근 -2/3, 2"
        ],
        "condition": [
          "유리수 근"
        ],
        "goal": [
          "a-2b"
        ],
        "method": [
          "인수분해식 전개 및 계수 비교"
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
    "points": 4.2,
    "score": 4.2,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "미지수가 포함된 이차함수의 함숫값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "함숫값"
    ],
    "content": "3. 이차함수 $f(x) = -2x^2 + 5x + k$에 대하여 $f(1) = 6$일 때, $f(-2) + f(0)$의 값은? (단, $k$는 상수) (4.2점)",
    "choices": [
      "① $-6$",
      "② $-18$",
      "③ $12$",
      "④ $-12$",
      "⑤ $6$"
    ],
    "answer": "④",
    "solution": "$f(1) = -2(1)^2 + 5(1) + k = 3 + k = 6$이므로 $k = 3$이다.\n따라서 $f(x) = -2x^2 + 5x + 3$이므로\n$$f(-2) = -2(-2)^2 + 5(-2) + 3 = -8 - 10 + 3 = -15$$\n$$f(0) = 3$$\n그러므로 $f(-2) + f(0) = -15 + 3 = -12$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 함숫값으로 상수항 k를 먼저 구한 뒤 다른 두 함숫값의 합을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$f(1)=6$으로 $k=3$을 구하고 $f(-2), f(0)$을 계산해 더한다.",
    "decisiveStep": "$-2(-2)^2 = -8$의 부호를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "함숫값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상수항 k 역추적 단계를 결합해 문항을 발전시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "f(x)=-2x^2+5x+k",
          "f(1)=6"
        ],
        "condition": [
          "k는 상수"
        ],
        "goal": [
          "f(-2)+f(0)"
        ],
        "method": [
          "대입 후 k 결정"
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
    "conceptClusterKey": "식 정리 후 인수분해를 이용한 이차방정식의 해",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "인수분해"
    ],
    "content": "4. 이차방정식 $x(2x - 5) = x^2 - 6$의 두 근을 $\\alpha$, $\\beta$($\\alpha > \\beta$)라 할 때, $2\\alpha - \\beta$의 값은? (4.0점)",
    "choices": [
      "① $8$",
      "② $-4$",
      "③ $1$",
      "④ $5$",
      "⑤ $4$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하여 모든 항을 좌변으로 이항하면\n$$2x^2 - 5x = x^2 - 6 \\implies x^2 - 5x + 6 = 0$$\n인수분해하면 $(x - 2)(x - 3) = 0$이므로 $x = 2$ 또는 $x = 3$이다.\n$\\alpha > \\beta$이므로 $\\alpha = 3$, $\\beta = 2$이다.\n따라서 $2\\alpha - \\beta = 2(3) - 2 = 4$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호를 전개하고 이항해 인수분해한 뒤 두 근의 대소를 구분해 식의 값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-5x+6=0$으로 정리해 인수분해한 뒤 $\\alpha=3, \\beta=2$를 대입한다.",
    "decisiveStep": "두 근 중 큰 근 $\\alpha=3$과 작은 근 $\\beta=2$를 정확히 대입하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "이차방정식 정리 후 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "전개·이항 과정과 두 근의 선형결합 2alpha-beta를 추가했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "x(2x-5)=x^2-6"
        ],
        "condition": [
          "alpha > beta"
        ],
        "goal": [
          "2*alpha - beta"
        ],
        "method": [
          "전개 및 인수분해"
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
    "conceptClusterKey": "이차방정식의 중근 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근"
    ],
    "content": "5. $x$에 대한 이차방정식 $x^2 + 8x + 3k - 2 = 0$이 중근 $x = m$을 가질 때, 상수 $k$, $m$에 대하여 $k - m$의 값은? (4.4점)",
    "choices": [
      "① $10$",
      "② $2$",
      "③ $12$",
      "④ $6$",
      "⑤ $-10$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2 + 8x + 3k - 2 = 0$이 중근을 가지려면 좌변이 완전제곱식이 되어야 하므로\n$$3k - 2 = \\left(\\dfrac{8}{2}\\right)^2 = 16$$\n$$3k = 18 \\implies k = 6$$\n이때 방정식은 $(x + 4)^2 = 0$이므로 중근은 $m = -4$이다.\n따라서 $k - m = 6 - (-4) = 10$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 조건으로 상수 k를 구하고 그때의 중근 m까지 찾아 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "상수항 $3k-2 = 4^2$ 조건으로 $k=6$을 구하고 $(x+4)^2=0$에서 $m=-4$를 구한다.",
    "decisiveStep": "중근 $m=-4$의 부호를 실수하지 않고 $k-m$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근을 가질 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상수 k와 중근 m의 차를 묻는 2단계 구조로 발전시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2+8x+3k-2=0"
        ],
        "condition": [
          "중근 x=m"
        ],
        "goal": [
          "k-m"
        ],
        "method": [
          "완전제곱식 조건"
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
    "conceptClusterKey": "완전제곱식 꼴로 변형하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "완전제곱식"
    ],
    "content": "6. 이차방정식 $3x^2 - 12x - 9 = 0$을 $(x + p)^2 = q$의 꼴로 고칠 때, 두 상수 $p$, $q$에 대하여 $q - p$의 값은? (4.4점)",
    "choices": [
      "① $5$",
      "② $9$",
      "③ $-5$",
      "④ $11$",
      "⑤ $-9$"
    ],
    "answer": "②",
    "solution": "양변을 $3$으로 나누면\n$$x^2 - 4x - 3 = 0 \\implies x^2 - 4x = 3$$\n양변에 $\\left(\\dfrac{-4}{2}\\right)^2 = 4$를 더하면\n$$x^2 - 4x + 4 = 3 + 4 \\implies (x - 2)^2 = 7$$\n따라서 $p = -2$, $q = 7$이므로 $q - p = 7 - (-2) = 9$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수로 나눈 뒤 완전제곱식 꼴로 고쳐 두 상수의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변을 $3$으로 나누고 상수항을 이항한 뒤 양변에 $4$를 더한다.",
    "decisiveStep": "$(x-2)^2=7$에서 $p=-2$임을 정확히 읽어 $q-p$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "계수와 상수를 바꾸고 목표를 q-p로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "3x^2-12x-9=0"
        ],
        "condition": [
          "(x+p)^2=q 꼴"
        ],
        "goal": [
          "q-p"
        ],
        "method": [
          "양변 나눗셈 후 완전제곱식"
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
    "conceptClusterKey": "이차함수 그래프의 평행이동",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "7. 이차함수 $y = \\dfrac{1}{3}x^2$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하였더니 이차함수 $y = \\dfrac{1}{3}(x - 5)^2 - 2$의 그래프와 일치하였다. 이때 $p + 2q$의 값은? (4.0점)",
    "choices": [
      "① $3$",
      "② $-9$",
      "③ $1$",
      "④ $9$",
      "⑤ $-1$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = \\dfrac{1}{3}x^2$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 그래프의 식은\n$$y = \\dfrac{1}{3}(x - p)^2 + q$$\n이 식이 $y = \\dfrac{1}{3}(x - 5)^2 - 2$와 일치하므로 $p = 5$, $q = -2$이다.\n따라서 $p + 2q = 5 + 2(-2) = 1$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 전후의 식을 비교해 이동량 p, q를 구하고 선형결합을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=\\frac{1}{3}(x-p)^2+q$와 주어진 식을 비교해 $p=5, q=-2$를 구한다.",
    "decisiveStep": "평행이동한 결과 식에서 $p=5, q=-2$를 부호 실수 없이 읽는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "양의 분수 계수로 바꾸고 평행이동 방향을 역추적하도록 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "y=1/3 x^2",
          "y=1/3 (x-5)^2-2"
        ],
        "condition": [
          "x축 p, y축 q 평행이동"
        ],
        "goal": [
          "p+2q"
        ],
        "method": [
          "평행이동 식 비교"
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
    "points": 4.2,
    "score": 4.2,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근을 이용한 이차방정식의 두 근의 곱",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "제곱근 풀이"
    ],
    "content": "8. 이차방정식 $3(x - 3)^2 - 15 = 0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha\\beta$의 값은? (4.2점)",
    "choices": [
      "① $4$",
      "② $9$",
      "③ $14$",
      "④ $-4$",
      "⑤ $6$"
    ],
    "answer": "①",
    "solution": "$3(x - 3)^2 = 15 \\implies (x - 3)^2 = 5$이므로\n$$x - 3 = \\pm\\sqrt{5} \\implies x = 3 \\pm \\sqrt{5}$$\n따라서 두 근의 곱은\n$$\\alpha\\beta = (3 + \\sqrt{5})(3 - \\sqrt{5}) = 3^2 - (\\sqrt{5})^2 = 9 - 5 = 4$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 풀이로 무리수 근을 구한 뒤 합차 공식을 이용해 두 근의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-3)^2=5$에서 두 근 $3\\pm\\sqrt{5}$를 구해 곱한다.",
    "decisiveStep": "합차 공식 $(3+\\sqrt{5})(3-\\sqrt{5})=9-5=4$를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "두 근의 연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근의 합에서 두 근의 곱으로 목표를 전환해 합차 공식을 결합했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "3(x-3)^2-15=0"
        ],
        "condition": [
          "두 근 alpha, beta"
        ],
        "goal": [
          "alpha * beta"
        ],
        "method": [
          "제곱근 풀이 후 곱"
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
    "conceptClusterKey": "근의 공식을 이용한 미정계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식"
    ],
    "content": "9. 이차방정식 $4x^2 + ax - 3 = 0$의 해가 $x = \\dfrac{5 \\pm \\sqrt{b}}{8}$일 때, 두 유리수 $a$, $b$에 대하여 $a + b$의 값은? (4.4점)",
    "choices": [
      "① $73$",
      "② $78$",
      "③ $63$",
      "④ $68$",
      "⑤ $58$"
    ],
    "answer": "④",
    "solution": "이차방정식 $4x^2 + ax - 3 = 0$에 근의 공식을 적용하면\n$$x = \\dfrac{-a \\pm \\sqrt{a^2 - 4 \\times 4 \\times (-3)}}{2 \\times 4} = \\dfrac{-a \\pm \\sqrt{a^2 + 48}}{8}$$\n이 해가 $\\dfrac{5 \\pm \\sqrt{b}}{8}$과 같고 $a$, $b$가 유리수이므로\n$$-a = 5 \\implies a = -5$$\n$$b = (-5)^2 + 48 = 25 + 48 = 73$$\n따라서 $a + b = -5 + 73 = 68$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 해를 구해 유리수 계수를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "근의 공식 $\\frac{-a\\pm\\sqrt{a^2+48}}{8}$을 주어진 해와 비교해 $a, b$를 구한다.",
    "decisiveStep": "$-a=5$에서 $a=-5$를 구하고 $b=25+48=73$을 얻는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차항 계수 a가 음수가 되도록 설계하고 a+b를 묻도록 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "4x^2+ax-3=0",
          "x=(5±sqrt(b))/8"
        ],
        "condition": [
          "a, b 유리수"
        ],
        "goal": [
          "a+b"
        ],
        "method": [
          "근의 공식 비교"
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
    "points": 4.2,
    "score": 4.2,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 사이의 영역에 있는 이차함수",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax² 그래프"
    ],
    "content": "10. 그림은 두 이차함수 $y = -\\dfrac{1}{3}x^2$과 $y = -3x^2$의 그래프를 나타낸 것이다. 두 그래프 사이의 색칠된 부분(제$3$, $4$사분면)에 있는 이차함수의 그래프의 식은? (단, $\\mathrm{O}$는 원점) (4.2점)",
    "choices": [
      "① $y = -4x^2$",
      "② $y = -\\dfrac{4}{3}x^2$",
      "③ $y = \\dfrac{2}{3}x^2$",
      "④ $y = 2x^2$",
      "⑤ $y = -\\dfrac{1}{4}x^2$"
    ],
    "answer": "②",
    "solution": "색칠된 부분은 제$3$, $4$사분면에 있으며 $y = -3x^2$의 그래프보다 위쪽, $y = -\\dfrac{1}{3}x^2$의 그래프보다 아래쪽에 있는 영역이다.\n따라서 이차함수 $y = ax^2$의 그래프가 이 영역에 있으려면 계수 $a$가\n$$-3 < a < -\\dfrac{1}{3}$$\n를 만족시켜야 한다.\n주어진 선지 중 이를 만족시키는 것은 $a = -\\dfrac{4}{3}$인 $y = -\\dfrac{4}{3}x^2$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -4,
        4
      ],
      "yRange": [
        -6,
        1
      ],
      "curves": [
        {
          "expr": "-3*x^2",
          "label": "y = -3x^2"
        },
        {
          "expr": "-(1/3)*x^2",
          "label": "y = -(1/3)x^2"
        }
      ],
      "shadedRegion": "between y = -(1/3)x^2 and y = -3x^2"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3, 4사분면의 두 포물선 사이 영역 조건을 계수 a의 범위로 해석하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=ax^2$의 그래프가 두 포물선 사이에 놓일 조건 $-3 < a < -\\frac{1}{3}$을 구한다.",
    "decisiveStep": "두 포물선 모두 위로 볼록할 때 폭이 넓을수록 $|a|$가 작음을 이용해 범위를 잡는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 폭과 영역"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제3, 4사분면의 두 위로 볼록 포물선 사이 영역으로 방향을 반전했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-1/3 x^2",
          "y=-3x^2"
        ],
        "condition": [
          "두 그래프 사이 영역"
        ],
        "goal": [
          "해당 이차함수 식"
        ],
        "method": [
          "계수 범위 판별"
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
    "conceptClusterKey": "표준형 이차함수 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 성질"
    ],
    "content": "11. 이차함수 $y = -3(x - 2)^2 + 4$의 그래프에 대한 설명으로 옳은 것은? (4.4점)",
    "choices": [
      "① 꼭짓점의 좌표는 $(-2, 4)$이다.",
      "② $x > 2$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "③ 아래로 볼록한 포물선이다.",
      "④ 직선 $x = -2$를 축으로 한다.",
      "⑤ 제$2$사분면을 지나지 않는다."
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = -3(x - 2)^2 + 4$는 $x^2$의 계수가 $-3 < 0$이므로 위로 볼록하고, 꼭짓점은 $(2, 4)$, 축의 방정식은 $x = 2$이다.\n• 아래로 볼록이 아니라 위로 볼록하다. (거짓)\n• 꼭짓점의 좌표는 $(2, 4)$이다. (거짓)\n• 축의 방정식은 $x = 2$이다. (거짓)\n• 위로 볼록하므로 $x > 2$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓)\n• $x = 0$일 때 $y = -3(-2)^2 + 4 = -8 < 0$이고, 축 $x = 2$의 왼쪽인 $x < 0$에서는 $y < -8 < 0$이므로 제$2$사분면을 지나지 않는다. (참)\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 표준형 이차함수의 꼭짓점, 축, 증감, 지나는 사분면을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형에서 볼록 방향, 꼭짓점, 축, $y$절편을 구해 지나는 사분면을 확인한다.",
    "decisiveStep": "$y$절편 $-8 < 0$과 축 $x=2 > 0$을 통해 제2사분면을 지나지 않음을 판별하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "그래프의 성질 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점이 제1사분면이고 위로 볼록할 때 제2사분면 미통과 여부를 묻도록 구성했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-3(x-2)^2+4"
        ],
        "condition": [
          "옳은 설명 선택"
        ],
        "goal": [
          "참인 성질"
        ],
        "method": [
          "표준형 성질 및 y절편 확인"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편으로 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 식 구하기"
    ],
    "content": "12. 이차함수 $y = ax^2 + bx + c$의 그래프가 그림과 같이 꼭짓점의 좌표가 $(2, -6)$이고 $y$축과 점 $(0, -4)$에서 만날 때, 이 이차함수의 식은? (단, $\\mathrm{O}$는 원점) (4.6점)",
    "choices": [
      "① $y = x^2 - 4x - 4$",
      "② $y = \\dfrac{1}{2}x^2 + 2x - 4$",
      "③ $y = \\dfrac{1}{2}x^2 - 2x - 4$",
      "④ $y = \\dfrac{1}{4}x^2 - x - 4$",
      "⑤ $y = -\\dfrac{1}{2}x^2 + 2x - 4$"
    ],
    "answer": "③",
    "solution": "꼭짓점의 좌표가 $(2, -6)$이므로 이차함수의 식을\n$$y = a(x - 2)^2 - 6$$\n로 놓을 수 있다.\n이 그래프가 점 $(0, -4)$를 지나므로 $x = 0$, $y = -4$를 대입하면\n$$-4 = a(0 - 2)^2 - 6 \\implies 4a = 2 \\implies a = \\dfrac{1}{2}$$\n따라서 구하는 이차함수의 식은\n$$y = \\dfrac{1}{2}(x - 2)^2 - 6 = \\dfrac{1}{2}(x^2 - 4x + 4) - 6 = \\dfrac{1}{2}x^2 - 2x - 4$$\n정답은 ③이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -3,
        7
      ],
      "yRange": [
        -7,
        3
      ],
      "curves": [
        {
          "expr": "0.5*(x-2)^2 - 6",
          "label": ""
        }
      ],
      "points": [
        [
          2,
          -6,
          "(2, -6)"
        ],
        [
          0,
          -4,
          "-4"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 y절편이 주어진 그래프에서 이차함수의 일반형 식을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x-2)^2-6$으로 식을 세우고 $(0, -4)$를 대입해 $a$를 구한 뒤 전개한다.",
    "decisiveStep": "$a=\\frac{1}{2}$을 구한 뒤 일반형으로 전개해 상수항 $-4$를 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 식 구하기",
      "l3": "꼭짓점이 주어진 경우",
      "l4": "일반형 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점 $(2,-6)$과 $y$절편 $(0,-4)$가 주어진 표준형 접근으로 재설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (2, -6)",
          "y절편 (0, -4)"
        ],
        "condition": [
          "y=ax^2+bx+c"
        ],
        "goal": [
          "이차함수 식"
        ],
        "method": [
          "꼭짓점형 식 작성 후 전개"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일차함수 그래프의 부호와 이차함수 그래프 개형",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 부호"
    ],
    "content": "13. <보기>는 일차함수 $y = ax + b$의 그래프를 나타낸 것이다. 이때 이차함수 $y = bx^2 - a$의 그래프의 개형에 대한 설명으로 알맞은 것은? (단, $\\mathrm{O}$는 원점) (4.6점)\n\n<보기>\n일차함수 $y = ax + b$의 그래프는 오른쪽 위로 향하는 직선이고, $y$축과 원점보다 아래쪽에서 만난다.",
    "choices": [
      "① 위로 볼록하고, 꼭짓점이 $y$축의 양의 부분에 있다.",
      "② 아래로 볼록하고, 꼭짓점이 $y$축의 양의 부분에 있다.",
      "③ 아래로 볼록하고, 꼭짓점이 원점이다.",
      "④ 위로 볼록하고, 꼭짓점이 $y$축의 음의 부분에 있다.",
      "⑤ 아래로 볼록하고, 꼭짓점이 $y$축의 음의 부분에 있다."
    ],
    "answer": "④",
    "solution": "일차함수 $y = ax + b$의 그래프가 오른쪽 위로 향하므로 기울기 $a > 0$이고, $y$축과 원점보다 아래쪽에서 만나므로 $y$절편 $b < 0$이다.\n따라서 이차함수 $y = bx^2 - a$에서\n• $x^2$의 계수 $b < 0$이므로 위로 볼록하다.\n• 꼭짓점의 좌표는 $(0, -a)$이고, $a > 0$이므로 $-a < 0$이다. 즉, 꼭짓점이 $y$축의 음의 부분에 있다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -4,
        4
      ],
      "yRange": [
        -4,
        4
      ],
      "lines": [
        {
          "expr": "x - 1.5",
          "label": "y = ax + b"
        }
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수 그래프에서 a, b의 부호를 판별한 뒤 이차함수 y=bx^2-a의 개형을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "직선의 기울기와 $y$절편 부호 $a > 0, b < 0$을 구한 뒤 $-a < 0$을 적용한다.",
    "decisiveStep": "$b < 0$이므로 위로 볼록이고 $a > 0$이므로 $-a < 0$임을 판단하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+q의 그래프",
      "l4": "계수의 부호와 그래프 개형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차함수 부호 조건(a>0, b<0)과 이차함수 식(y=bx^2-a)을 모두 새롭게 바꿨다."
    },
    "crossConceptKeys": [
      "CC_LINEAR_SLOPE_INTERCEPT_SIGN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax+b 그래프(우상향, 음의 y절편)"
        ],
        "condition": [
          "y=bx^2-a"
        ],
        "goal": [
          "포물선 개형"
        ],
        "method": [
          "부호 판별 후 대입"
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
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "이차함수의 최댓값 활용(높이)",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "활용",
      "최댓값"
    ],
    "content": "14. 지면으로부터 높이가 $10\\text{ m}$인 건물 위에서 물체를 똑바로 위로 쏘아 올렸을 때, $t$초 후의 물체의 지면으로부터의 높이 $h\\text{ m}$는 $h = -5t^2 + 30t + 10$이라고 한다. 물체가 가장 높이 올라갔을 때, 지면으로부터의 높이는? (4.8점)",
    "choices": [
      "① $60\\text{ m}$",
      "② $45\\text{ m}$",
      "③ $65\\text{ m}$",
      "④ $50\\text{ m}$",
      "⑤ $55\\text{ m}$"
    ],
    "answer": "⑤",
    "solution": "높이 식을 표준형으로 고치면\n$$h = -5t^2 + 30t + 10 = -5(t^2 - 6t + 9 - 9) + 10 = -5(t - 3)^2 + 55$$\n따라서 $t = 3$초일 때 물체가 가장 높이 올라가며, 그때의 지면으로부터의 높이는 $55\\text{ m}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "높이를 나타내는 이차식을 표준형으로 변형해 최댓값을 구하는 활용 문항이다.",
    "level": "하",
    "primaryMethod": "$-5$로 묶어 완전제곱식으로 변형한 뒤 상수항을 읽는다.",
    "decisiveStep": "$-5 \\times (-9) = +45$에 $10$을 더해 최댓값 $55$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "이차함수의 활용",
      "l4": "물체의 최고 높이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
      "templateKey": null,
      "why": "물체 발사 높이와 일차항 계수를 바꾸어 정수 최댓값 55m를 구하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "h=-5t^2+30t+10"
        ],
        "condition": [
          "가장 높이 올라갔을 때"
        ],
        "goal": [
          "최고 높이"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "도형 변의 길이 변화와 이차방정식 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "도형 넓이"
    ],
    "content": "15. 가로의 길이가 $12\\text{ cm}$, 세로의 길이가 $4\\text{ cm}$인 직사각형 $\\mathrm{ABCD}$가 있다. 가로의 길이는 매초 $2\\text{ cm}$씩 줄어들고, 세로의 길이는 매초 $1\\text{ cm}$씩 늘어날 때, 처음 직사각형과 넓이가 다시 같아지는 것은 몇 초 후인가? (4.8점)",
    "choices": [
      "① $1$초 후",
      "② $3$초 후",
      "③ $4$초 후",
      "④ $2$초 후",
      "⑤ $5$초 후"
    ],
    "answer": "④",
    "solution": "$t$초 후 직사각형의 가로의 길이는 $(12 - 2t)\\text{ cm}$, 세로의 길이는 $(4 + t)\\text{ cm}$이다.\n변의 길이는 양수여야 하므로 $0 < t < 6$이다.\n처음 직사각형의 넓이는 $12 \\times 4 = 48\\text{ cm}^2$이므로\n$$(12 - 2t)(4 + t) = 48$$\n$$48 + 4t - 2t^2 = 48 \\implies 2t^2 - 4t = 0 \\implies 2t(t - 2) = 0$$\n$0 < t < 6$이므로 $t = 2$, 즉 $2$초 후이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로가 줄고 세로가 늘어나는 상황에서 넓이가 처음과 같아지는 시간을 이차방정식으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(12-2t)(4+t)=48$을 세워 풀고 $0 < t < 6$ 범위의 해를 택한다.",
    "decisiveStep": "가로 감소($12-2t$), 세로 증가($4+t$) 방향을 정확히 반영하고 $t>0$을 택하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "길이가 변하는 직사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "가로 감소, 세로 증가로 변화 방향을 반전하고 새로운 직사각형 크기를 설정했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "가로 12cm, 세로 4cm",
          "가로 -2cm/s, 세로 +1cm/s"
        ],
        "condition": [
          "처음 넓이와 같음"
        ],
        "goal": [
          "경과 시간"
        ],
        "method": [
          "이차방정식 세우기 및 풀이"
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
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축과의 두 교점 사이 거리와 이차함수의 최댓값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x축과의 교점",
      "최댓값"
    ],
    "content": "16. 이차함수 $y = -2x^2 - 12x + a$의 그래프가 $x$축과 두 점 $\\mathrm{A}$, $\\mathrm{B}$에서 만난다. $\\overline{\\mathrm{AB}} = 4$일 때, 이 이차함수의 최댓값은? (단, $a$는 상수) (5.0점)",
    "choices": [
      "① $4$",
      "② $8$",
      "③ $6$",
      "④ $12$",
      "⑤ $10$"
    ],
    "answer": "②",
    "solution": "주어진 이차함수를 표준형으로 고치면\n$$y = -2(x^2 + 6x) + a = -2(x + 3)^2 + a + 18$$\n이므로 그래프의 축은 직선 $x = -3$이다.\n포물선은 축 $x = -3$에 대하여 대칭이고 $\\overline{\\mathrm{AB}} = 4$이므로 두 교점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표는 축으로부터 각각 $2$만큼 떨어져 있다.\n즉, 두 교점의 좌표는 $(-3 - 2, 0) = (-5, 0)$과 $(-3 + 2, 0) = (-1, 0)$이다.\n점 $(-1, 0)$이 그래프 위의 점이므로 대입하면\n$$-2(-1 + 3)^2 + a + 18 = 0 \\implies -8 + a + 18 = 0 \\implies a = -10$$\n따라서 이 이차함수의 최댓값은 $a + 18 = -10 + 18 = 8$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 대칭축과 x축 교점 사이 거리를 결합해 최댓값을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "표준형으로 대칭축 $x=-3$을 구하고 $\\overline{\\mathrm{AB}}=4$의 대칭성으로 교점 $(-1,0)$을 찾는다.",
    "decisiveStep": "축의 방정식 $x=-3$과 거리 $4$를 반분해 $x$절편 $-5, -1$을 도출하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "최댓값과 최솟값",
      "l4": "x절편 거리 조건과 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록(-2x^2)으로 방향을 바꾸어 최댓값을 구하도록 재설계했다."
    },
    "crossConceptKeys": [
      "CC_PARABOLA_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-2x^2-12x+a",
          "AB=4"
        ],
        "condition": [
          "x축 교점 A, B"
        ],
        "goal": [
          "이차함수의 최댓값"
        ],
        "method": [
          "대칭축 및 표준형 활용"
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
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 위의 대칭점과 선분의 길이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "두 포물선",
      "좌표와 길이"
    ],
    "content": "17. 그림과 같이 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 이차함수 $y = \\dfrac{1}{3}x^2$의 그래프 위의 점이고, $y$축에 서로 대칭이다. 점 $\\mathrm{B}$에서 $y$축에 평행한 직선을 그어 이차함수 $y = -\\dfrac{1}{6}x^2$의 그래프와 만나는 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$일 때, 점 $\\mathrm{A}$의 좌표는? (단, 점 $\\mathrm{B}$는 제$1$사분면 위의 점이고, $\\mathrm{O}$는 원점이다.) (5.0점)",
    "choices": [
      "① $(-6, 12)$",
      "② $\\left(-2,\\ \\dfrac{4}{3}\\right)$",
      "③ $\\left(-4,\\ \\dfrac{16}{3}\\right)$",
      "④ $\\left(-5,\\ \\dfrac{25}{3}\\right)$",
      "⑤ $(-3, 3)$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{B}$의 $x$좌표를 $t$($t > 0$)라 하면\n$$\\mathrm{B}\\left(t,\\ \\dfrac{1}{3}t^2\\right), \\quad \\mathrm{A}\\left(-t,\\ \\dfrac{1}{3}t^2\\right), \\quad \\mathrm{C}\\left(t,\\ -\\dfrac{1}{6}t^2\\right)$$\n이다.\n따라서\n$$\\overline{\\mathrm{AB}} = t - (-t) = 2t$$\n$$\\overline{\\mathrm{BC}} = \\dfrac{1}{3}t^2 - \\left(-\\dfrac{1}{6}t^2\\right) = \\dfrac{1}{2}t^2$$\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$이므로\n$$2t = \\dfrac{1}{2}t^2 \\implies t^2 - 4t = 0 \\implies t(t - 4) = 0$$\n$t > 0$이므로 $t = 4$이다.\n그러므로 점 $\\mathrm{A}$의 좌표는 $\\left(-4,\\ \\dfrac{1}{3} \\times 4^2\\right) = \\left(-4,\\ \\dfrac{16}{3}\\right)$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -6,
        6
      ],
      "yRange": [
        -4,
        7
      ],
      "curves": [
        {
          "expr": "(1/3)*x^2",
          "label": "y = (1/3)x^2"
        },
        {
          "expr": "-(1/6)*x^2",
          "label": "y = -(1/6)x^2"
        }
      ],
      "segments": [
        [
          "A",
          "B"
        ],
        [
          "B",
          "C"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선 위의 점을 미지수 t로 설정해 두 선분의 길이가 같다는 조건으로 방정식을 푸는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\mathrm{B}(t, \\frac{1}{3}t^2)$로 놓고 $\\overline{\\mathrm{AB}}=2t$, $\\overline{\\mathrm{BC}}=\\frac{1}{2}t^2$이 같다고 놓는다.",
    "decisiveStep": "두 점 $\\mathrm{B, C}$의 $y$좌표 차가 $\\frac{1}{2}t^2$임을 구해 $t=4$를 얻는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프 위의 점과 선분의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 포물선 계수를 1/3, -1/6로 바꾸고 길이 같음(정사각형 변 조건)으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "y=1/3 x^2",
          "y=-1/6 x^2",
          "AB=BC"
        ],
        "condition": [
          "B는 제1사분면",
          "A, B y축 대칭"
        ],
        "goal": [
          "점 A의 좌표"
        ],
        "method": [
          "좌표 미지수 설정 및 이차방정식"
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
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식",
      "서술형"
    ],
    "content": "18. [서술형 1] 근의 공식을 이용하여 이차방정식 $2x^2 + 3 = 6x$의 해를 구하시오. (풀이과정을 서술하시오.) (6.0점)",
    "choices": [],
    "answer": "$x = \\dfrac{3 \\pm \\sqrt{3}}{2}$",
    "solution": "모든 항을 좌변으로 이항하여 일반형으로 정리하면\n$$2x^2 - 6x + 3 = 0$$\n$a = 2$, $b = -6$, $c = 3$이므로 근의 공식 $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$에 대입하면\n$$x = \\dfrac{-(-6) \\pm \\sqrt{(-6)^2 - 4 \\times 2 \\times 3}}{2 \\times 2} = \\dfrac{6 \\pm \\sqrt{36 - 24}}{4}$$\n$$= \\dfrac{6 \\pm \\sqrt{12}}{4} = \\dfrac{6 \\pm 2\\sqrt{3}}{4} = \\dfrac{3 \\pm \\sqrt{3}}{2}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항 정리 후 근의 공식을 적용하고 근호 정리와 약분까지 수행하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$2x^2-6x+3=0$으로 정리한 뒤 근의 공식에 대입해 약분한다.",
    "decisiveStep": "$\\sqrt{12}=2\\sqrt{3}$으로 꺼낸 뒤 분모·분자를 $2$로 약분하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이항 정리와 근호 간단히 하기·약분 단계를 모두 포함시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_18",
      "format": "서술형",
      "slots": {
        "given": [
          "2x^2+3=6x"
        ],
        "condition": [
          "근의 공식 이용"
        ],
        "goal": [
          "방정식의 해"
        ],
        "method": [
          "이항 정리 후 근의 공식"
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
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 평행이동과 지나는 점을 이용한 계수 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "서술형"
    ],
    "content": "19. [서술형 2] 이차함수 $y = ax^2$의 그래프를 $x$축의 방향으로 $-3$만큼 평행이동한 그래프가 점 $(-1, 12)$를 지날 때, 상수 $a$의 값을 구하시오. (풀이과정을 서술하시오.) (6.0점)",
    "choices": [],
    "answer": "$3$",
    "solution": "이차함수 $y = ax^2$의 그래프를 $x$축의 방향으로 $-3$만큼 평행이동한 그래프의 식은\n$$y = a(x + 3)^2$$\n이 그래프가 점 $(-1, 12)$를 지나므로 $x = -1$, $y = 12$를 대입하면\n$$12 = a(-1 + 3)^2 = 4a$$\n따라서 $a = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 방향 평행이동 식을 세우고 지나는 점의 좌표를 대입해 계수 a를 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$y=a(x+3)^2$에 $(-1, 12)$를 대입해 $a$를 구한다.",
    "decisiveStep": "$x$축 방향으로 $-3$만큼 이동 시 $(x+3)^2$으로 식을 올바르게 세우는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²의 그래프",
      "l4": "평행이동과 지나는 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 음의 방향 평행이동과 양수 함숫값으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_19",
      "format": "서술형",
      "slots": {
        "given": [
          "y=ax^2",
          "점 (-1, 12)"
        ],
        "condition": [
          "x축 방향으로 -3만큼 평행이동"
        ],
        "goal": [
          "상수 a"
        ],
        "method": [
          "평행이동 식 대입"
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
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최솟값과 꼭짓점 사분면 조건을 이용한 미지수 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "꼭짓점의 위치",
      "서술형"
    ],
    "content": "20. [서술형 3] 이차함수 $y = x^2 - 2mx + 10$의 최솟값이 $1$이고, 이 그래프의 꼭짓점이 제$1$사분면 위에 있을 때, 상수 $m$의 값을 구하시오. (풀이과정을 서술하시오.) (6.0점)",
    "choices": [],
    "answer": "$3$",
    "solution": "주어진 식을 표준형으로 고치면\n$$y = (x^2 - 2mx + m^2) - m^2 + 10 = (x - m)^2 - m^2 + 10$$\n이므로 꼭짓점의 좌표는 $(m,\\ -m^2 + 10)$이고 최솟값은 $-m^2 + 10$이다.\n최솟값이 $1$이므로\n$$-m^2 + 10 = 1 \\implies m^2 = 9 \\implies m = \\pm 3$$\n꼭짓점 $(m, 1)$이 제$1$사분면 위에 있으려면 $x$좌표가 양수여야 하므로 $m > 0$이다.\n따라서 $m = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수의 최솟값 조건으로 m의 두 값을 구한 뒤 꼭짓점 사분면 조건으로 부호를 결정하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "표준형으로 변형해 $-m^2+10=1$을 풀고 $m > 0$ 조건을 적용한다.",
    "decisiveStep": "꼭짓점 $(m, 1)$이 제1사분면에 있을 조건 $m > 0$에서 $m=3$을 택하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "최댓값과 최솟값",
      "l4": "꼭짓점 사분면 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "아래로 볼록 최솟값 조건과 제1사분면 조건을 결합했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_20",
      "format": "서술형",
      "slots": {
        "given": [
          "y=x^2-2mx+10",
          "최솟값 1"
        ],
        "condition": [
          "꼭짓점 제1사분면"
        ],
        "goal": [
          "상수 m"
        ],
        "method": [
          "표준형 변형 후 사분면 부호 판별"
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
    "points": 7.0,
    "score": 7.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편으로 식 구한 뒤 함숫값에 대응하는 두 x값의 차",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 식",
      "서술형"
    ],
    "content": "21. [서술형 4] 그림과 같이 꼭짓점이 $(4, 0)$이고 $y$축과 점 $(0, -8)$에서 만나는 이차함수의 그래프가 점 $(k, -10)$을 지난다고 할 때, 가능한 두 $k$의 값의 차를 구하시오. (단, 큰 값에서 작은 값을 빼며, 풀이과정을 서술하시오.) (7.0점)",
    "choices": [],
    "answer": "$4\\sqrt{5}$",
    "solution": "꼭짓점의 좌표가 $(4, 0)$이므로 이차함수의 식을\n$$y = a(x - 4)^2$$\n으로 놓을 수 있다.\n이 그래프가 점 $(0, -8)$을 지나므로 $x = 0$, $y = -8$을 대입하면\n$$-8 = a(0 - 4)^2 = 16a \\implies a = -\\dfrac{1}{2}$$\n따라서 이차함수의 식은 $y = -\\dfrac{1}{2}(x - 4)^2$이다.\n이 그래프가 점 $(k, -10)$을 지나므로\n$$-10 = -\\dfrac{1}{2}(k - 4)^2 \\implies (k - 4)^2 = 20$$\n$$k - 4 = \\pm\\sqrt{20} = \\pm 2\\sqrt{5} \\implies k = 4 \\pm 2\\sqrt{5}$$\n따라서 두 $k$의 값의 차는\n$$(4 + 2\\sqrt{5}) - (4 - 2\\sqrt{5}) = 4\\sqrt{5}$$",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -2,
        10
      ],
      "yRange": [
        -12,
        2
      ],
      "curves": [
        {
          "expr": "-0.5*(x-4)^2",
          "label": ""
        }
      ],
      "points": [
        [
          4,
          0,
          "4"
        ],
        [
          0,
          -8,
          "-8"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 y절편으로 위로 볼록한 이차함수 식을 구한 뒤 함숫값이 -10이 되는 두 x값의 차를 구하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$y=a(x-4)^2$에 $(0,-8)$을 대입해 $a=-\\frac{1}{2}$을 구하고 $-\\frac{1}{2}(k-4)^2=-10$을 푼다.",
    "decisiveStep": "두 근 $4+2\\sqrt{5}$와 $4-2\\sqrt{5}$를 구해 큰 값에서 작은 값을 빼는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 식 구하기",
      "l3": "꼭짓점이 주어진 경우",
      "l4": "함숫값 방정식과 두 근의 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록하고 분수 계수(-1/2)를 갖는 포물선으로 재설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_EG_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          "꼭짓점 (4, 0)",
          "y절편 (0, -8)",
          "점 (k, -10)"
        ],
        "condition": [
          "큰 값 - 작은 값"
        ],
        "goal": [
          "두 k값의 차"
        ],
        "method": [
          "꼭짓점형 식 구하기 및 제곱근 풀이"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
