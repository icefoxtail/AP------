/* 2019학년도 서울가산중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "19_서울가산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "19_서울가산중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "19_서울가산중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/19_서울가산중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해된 이차방정식의 두 근의 곱",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $(3x + 6)(2x - 8) = 0$의 두 해를 $a, b$라 할 때, $ab$의 값은? [5점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$2$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$(3x + 6)(2x - 8) = 0$에서 $3x + 6 = 0$ 또는 $2x - 8 = 0$이므로\n$x = -2$ 또는 $x = 4$\n따라서 두 해는 $-2$와 $4$이므로 $ab = (-2) \\times 4 = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식 인수를 각각 $0$으로 놓아 해를 구하고 곱한다.",
    "level": "하",
    "primaryMethod": "$AB=0$ 성질로 두 해 $-2, 4$를 구해 곱한다.",
    "decisiveStep": "두 해 $-2$와 $4$의 곱이 $-8$임을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "두 근의 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수분해된 이차방정식 두 근의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(3x+6)(2x-8)=0"
          }
        ],
        "goal": [
          {
            "term": "ab"
          }
        ],
        "method": [
          {
            "term": "AB=0 성질"
          }
        ],
        "condition": []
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 가지는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "다음 중 중근을 가지는 이차방정식은? [5점]",
    "choices": [
      "$x(x - 4) = 12$",
      "$9x^2 + 6x = -1$",
      "$x^2 + 8x = 0$",
      "$(x - 3)^2 = 4$",
      "$(3x - 2)(x + 5) = 0$"
    ],
    "answer": "②",
    "solution": "각 방정식을 좌변으로 이항하여 정리하면 다음과 같다.\n① $x^2 - 4x - 12 = 0 \\implies (x - 6)(x + 2) = 0$ (두 근 $6, -2$)\n② $9x^2 + 6x + 1 = 0 \\implies (3x + 1)^2 = 0$ (중근 $x = -\\dfrac{1}{3}$)\n③ $x(x + 8) = 0$ (두 근 $0, -8$)\n④ $x - 3 = \\pm 2$ (두 근 $5, 1$)\n⑤ $(3x - 2)(x + 5) = 0$ (두 근 $\\dfrac{2}{3}, -5$)\n따라서 중근을 가지는 이차방정식은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항 후 완전제곱식 $=0$ 꼴이 되는 이차방정식을 찾는다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 모아 $(3x+1)^2=0$ 꼴을 찾는다.",
    "decisiveStep": "$9x^2+6x+1=(3x+1)^2=0$을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "중근을 갖는 이차방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "중근을 가지는 식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 판별"
          }
        ],
        "condition": []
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
    "conceptClusterKey": "일차방정식이 되기 위한 이차항 계수 조건과 상수의 곱",
    "category": "이차방정식",
    "tags": [
      "일차방정식 조건",
      "이차항 계수"
    ],
    "content": "등식 $(2x + 1)(8x - 3) = (a - 2)^2 x^2 + 4x$가 $x$에 대한 일차방정식이 되도록 하는 모든 상수 $a$의 값의 곱은? [4점]",
    "choices": [
      "$8$",
      "$4$",
      "$-4$",
      "$-8$",
      "$-12$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하여 모든 항을 좌변으로 이항하면\n$16x^2 + 2x - 3 = (a - 2)^2 x^2 + 4x$\n$\\{16 - (a - 2)^2\\}x^2 - 2x - 3 = 0$\n$x$에 대한 일차방정식이 되려면 $x^2$의 계수가 $0$이고 $x$의 계수가 $0$이 아니어야 한다.\n$x$의 계수가 $-2 \\neq 0$이므로\n$16 - (a - 2)^2 = 0 \\implies (a - 2)^2 = 16 \\implies a - 2 = \\pm 4$\n따라서 $a = 6$ 또는 $a = -2$이고, 모든 상수 $a$의 값의 곱은 $6 \\times (-2) = -12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항 후 $x^2$의 계수가 $0$이 되도록 하는 두 $a$의 값을 구해 곱한다.",
    "level": "중",
    "primaryMethod": "전개·이항으로 $16-(a-2)^2=0$을 세워 두 $a$의 값을 모두 구한다.",
    "decisiveStep": "$(a-2)^2=16$에서 $a=6$과 $a=-2$를 모두 구해 곱하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 정의",
      "l4": "차수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차방정식 조건 미지수 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x+1)(8x-3)=(a-2)^2x^2+4x"
          }
        ],
        "goal": [
          {
            "term": "모든 상수 a의 곱"
          }
        ],
        "method": [
          {
            "term": "이항 후 x^2 계수 0"
          }
        ],
        "condition": [
          {
            "term": "x에 대한 일차방정식"
          }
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
    "conceptClusterKey": "두 근이 주어진 이차방정식의 미정계수 식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식 세우기",
      "계수 비교"
    ],
    "content": "이차방정식 $4x^2 + ax + b = 0$의 두 근이 $-1, 5$일 때, $2a + b$의 값은? [4점]",
    "choices": [
      "$-84$",
      "$-68$",
      "$-52$",
      "$-36$",
      "$-20$"
    ],
    "answer": "③",
    "solution": "두 근이 $-1, 5$이고 $x^2$의 계수가 $4$인 이차방정식은\n$4(x + 1)(x - 5) = 0 \\implies 4(x^2 - 4x - 5) = 0 \\implies 4x^2 - 16x - 20 = 0$\n$4x^2 + ax + b = 0$과 계수를 비교하면 $a = -16, \\; b = -20$이다.\n따라서 $2a + b = 2(-16) + (-20) = -32 - 20 = -52$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4(x+1)(x-5)=0$을 전개해 $a, b$를 구하고 $2a+b$를 계산한다.",
    "level": "하",
    "primaryMethod": "두 근과 이차항 계수 $4$로 식을 세운 뒤 전개해 $a, b$를 찾는다.",
    "decisiveStep": "$a=-16, b=-20$의 부호에 유의해 $2a+b=-52$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식 구하기",
      "l4": "계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근이 주어진 이차방정식 계수 식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2+ax+b=0, 두 근 -1, 5"
          }
        ],
        "goal": [
          {
            "term": "2a + b"
          }
        ],
        "method": [
          {
            "term": "이차방정식 작성 후 전개"
          }
        ],
        "condition": []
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
    "conceptClusterKey": "분수 계수 이차방정식의 근의 공식",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "분수 계수"
    ],
    "content": "이차방정식 $\\dfrac{1}{2}x^2 + \\dfrac{3}{2}x - 1 = 0$의 근이 $x = \\dfrac{a \\pm \\sqrt{b}}{2}$일 때, $a + b$의 값은? (단, $a, b$는 유리수) [4점]",
    "choices": [
      "$11$",
      "$14$",
      "$17$",
      "$20$",
      "$23$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{1}{2}x^2 + \\dfrac{3}{2}x - 1 = 0$의 양변에 $2$를 곱하면\n$x^2 + 3x - 2 = 0$\n근의 공식에 대입하면\n$x = \\dfrac{-3 \\pm \\sqrt{3^2 - 4 \\cdot 1 \\cdot (-2)}}{2 \\cdot 1} = \\dfrac{-3 \\pm \\sqrt{17}}{2}$\n따라서 $a = -3, \\; b = 17$이므로 $a + b = -3 + 17 = 14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 $2$를 곱해 정수 계수로 만든 뒤 근의 공식을 적용한다.",
    "level": "중",
    "primaryMethod": "$2$를 곱해 $x^2+3x-2=0$을 얻고 근의 공식으로 $a, b$를 구한다.",
    "decisiveStep": "$a=-3, b=17$에서 $a+b=14$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "계수가 분수인 이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분수 계수 이차방정식 근의 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(1/2)x^2+(3/2)x-1=0"
          }
        ],
        "goal": [
          {
            "term": "a + b"
          }
        ],
        "method": [
          {
            "term": "정수화 후 근의 공식"
          }
        ],
        "condition": []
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 변형 후 계수 합",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $2x^2 - 20x + 14 = 0$을 $(x + p)^2 = q$의 꼴로 고칠 때, $p + q$의 값은? (단, $p, q$는 상수) [4점]",
    "choices": [
      "$-13$",
      "$13$",
      "$18$",
      "$23$",
      "$28$"
    ],
    "answer": "②",
    "solution": "$2x^2 - 20x + 14 = 0$의 양변을 $2$로 나누면\n$x^2 - 10x + 7 = 0 \\implies x^2 - 10x = -7$\n양변에 $\\left(\\dfrac{-10}{2}\\right)^2 = 25$를 더하면\n$x^2 - 10x + 25 = -7 + 25 \\implies (x - 5)^2 = 18$\n$(x + p)^2 = q$와 비교하면 $p = -5, \\; q = 18$이므로 $p + q = -5 + 18 = 13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 $2$로 나누고 완전제곱식으로 고쳐 $p=-5, q=18$을 구한다.",
    "level": "중",
    "primaryMethod": "이차항 계수 $2$로 나눈 뒤 상수항을 이항해 완전제곱식으로 변형한다.",
    "decisiveStep": "$p=-5$와 $q=18$을 정확히 읽어 $p+q=13$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 변형 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-20x+14=0"
          }
        ],
        "goal": [
          {
            "term": "p + q"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "(x+p)^2=q 꼴"
          }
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근 대입과 분수식 변형 계산",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "이차방정식 $x^2 - 4x - 16 = 0$의 한 근을 $a$라고 할 때, $\\sqrt{a(a - 4)} + \\dfrac{a^2 - 16}{a}$의 값은? [3점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$a$가 $x^2 - 4x - 16 = 0$의 한 근이므로 $a^2 - 4a - 16 = 0$이다.\n상수항을 이항하면 $a^2 - 4a = 16$, 즉 $a(a - 4) = 16$이다.\n일차항을 이항하면 $a^2 - 16 = 4a$이고, $a = 0$이면 $-16 = 0$으로 모순이므로 $a \\neq 0$이다.\n따라서 구하는 식의 값은\n$\\sqrt{a(a - 4)} + \\dfrac{a^2 - 16}{a} = \\sqrt{16} + \\dfrac{4a}{a} = 4 + 4 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2-4a=16$과 $a^2-16=4a$를 이용해 식을 간단히 한다.",
    "level": "중",
    "primaryMethod": "등식 $a^2-4a-16=0$을 두 방향으로 이항해 대입한다.",
    "decisiveStep": "$\\sqrt{16}=4$와 $\\frac{4a}{a}=4$를 각각 얻어 더하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "근을 이용한 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근의 조건 이항 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-4x-16=0의 한 근 a"
          }
        ],
        "goal": [
          {
            "term": "√(a(a-4)) + (a^2-16)/a"
          }
        ],
        "method": [
          {
            "term": "이항 변형 대입"
          }
        ],
        "condition": []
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직사각형 변 길이 증감과 넓이 증가 방정식 세우기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형의 넓이"
    ],
    "content": "가로와 세로의 길이가 각각 $10\\text{ m}, 6\\text{ m}$인 직사각형 모양의 정원이 있다. 가로는 $x\\text{ m}$만큼 줄이고, 세로는 $2x\\text{ m}$만큼 늘였더니 정원의 넓이가 처음보다 $12\\text{ m}^2$만큼 더 넓어졌다. $x$를 구하는 식으로 옳은 것은? (단, $0 < x < 10$) [5점]",
    "choices": [
      "$(10 + x)(6 - 2x) - 60 = 12$",
      "$(10 - x)(6 - 2x) - 60 = 12$",
      "$(10 - x)(6 + 2x) + 60 = 12$",
      "$(10 - x)(6 + 2x) - 60 = 12$",
      "$60 - (10 - x)(6 + 2x) = 12$"
    ],
    "answer": "④",
    "solution": "처음 정원의 넓이는 $10 \\times 6 = 60\\text{ m}^2$이다.\n가로를 $x\\text{ m}$ 줄이고 세로를 $2x\\text{ m}$ 늘인 후의 넓이는 $(10 - x)(6 + 2x)\\text{ m}^2$이다.\n새로운 넓이가 처음 넓이보다 $12\\text{ m}^2$만큼 더 넓어졌으므로\n$(10 - x)(6 + 2x) - 60 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변화 후 넓이에서 처음 넓이 $60$을 뺀 값이 $12$임을 등식으로 나타낸다.",
    "level": "하",
    "primaryMethod": "새로운 가로 $(10-x)$와 세로 $(6+2x)$의 곱에서 $60$을 뺀 식을 세운다.",
    "decisiveStep": "가로 감소($10-x$), 세로 $2x$ 증가($6+2x$), 넓이 증가($-60=12$)를 모두 맞추는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "식 세우기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "도형 넓이 변화 이차방정식 입식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "가로 10m, 세로 6m"
          }
        ],
        "goal": [
          {
            "term": "x를 구하는 방정식"
          }
        ],
        "method": [
          {
            "term": "넓이 차 식 세우기"
          }
        ],
        "condition": [
          {
            "term": "가로 -x, 세로 +2x, 넓이 +12"
          }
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "잘못 계산한 수의 곱에서 원래 곱 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "수 문제"
    ],
    "content": "어떤 자연수와 그 수보다 $6$만큼 더 큰 수의 곱을 구하려다 잘못하여 $4$만큼 더 작은 수와의 곱을 구하였더니 $77$이 되었다. 처음에 구하려고 했던 두 수의 곱은? [4점]",
    "choices": [
      "$187$",
      "$170$",
      "$121$",
      "$110$",
      "$77$"
    ],
    "answer": "①",
    "solution": "어떤 자연수를 $n$이라 하면 잘못 계산한 식은\n$n(n - 4) = 77 \\implies n^2 - 4n - 77 = 0 \\implies (n - 11)(n + 7) = 0$\n$n$은 자연수이므로 $n = 11$이다.\n따라서 처음 구하려고 했던 두 수는 $11$과 $11 + 6 = 17$이므로 두 수의 곱은 $11 \\times 17 = 187$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "잘못 구한 식 $n(n-4)=77$에서 $n=11$을 구한 뒤 $n(n+6)$을 계산한다.",
    "level": "중",
    "primaryMethod": "방정식을 풀어 자연수 $n$을 구하고 원래 두 수 $n, n+6$을 곱한다.",
    "decisiveStep": "자연수 조건으로 $n=11$을 택한 뒤 $11 \\times 17 = 187$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "수 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "잘못 계산한 곱 역추적"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "잘못 구한 곱 77"
          }
        ],
        "goal": [
          {
            "term": "처음 두 수의 곱"
          }
        ],
        "method": [
          {
            "term": "이차방정식 풀이"
          }
        ],
        "condition": [
          {
            "term": "어떤 수는 자연수"
          }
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "끈을 잘라 만든 두 정사각형의 넓이비와 큰 변의 길이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "유리화",
      "넓이의 비"
    ],
    "content": "길이가 $24\\text{ cm}$인 끈을 두 도막으로 잘라서 정사각형 두 개를 만들었다. 만들어진 두 정사각형의 넓이의 비가 $1 : 2$일 때, 큰 정사각형의 한 변의 길이는? [3점]",
    "choices": [
      "$6 - 2\\sqrt{2}$",
      "$9 - 4\\sqrt{2}$",
      "$12 - 6\\sqrt{2}$",
      "$3 + \\dfrac{\\sqrt{2}}{2}$",
      "$3 + \\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "작은 정사각형의 한 변의 길이를 $x\\text{ cm}$, 큰 정사각형의 한 변의 길이를 $y\\text{ cm}$라 하면\n둘레의 합이 $24\\text{ cm}$이므로 $4x + 4y = 24 \\implies x + y = 6$\n넓이의 비가 $x^2 : y^2 = 1 : 2$이고 $x > 0, \\; y > 0$이므로 $y = \\sqrt{2}x$, 즉 $x = \\dfrac{y}{\\sqrt{2}}$이다.\n이를 $x + y = 6$에 대입하면\n$\\left(\\dfrac{1}{\\sqrt{2}} + 1\\right)y = 6 \\implies \\dfrac{\\sqrt{2} + 1}{\\sqrt{2}}y = 6$\n따라서 $y = \\dfrac{6\\sqrt{2}}{\\sqrt{2} + 1} = \\dfrac{6\\sqrt{2}(\\sqrt{2} - 1)}{2 - 1} = 12 - 6\\sqrt{2}\\text{ (cm)}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 합 $x+y=6$과 넓이비 $1:2$를 연립해 큰 정사각형의 한 변 길이를 유리화로 구한다.",
    "level": "상",
    "primaryMethod": "$x+y=6$과 $y=\\sqrt{2}x$를 $y$로 정리한 뒤 분모를 유리화한다.",
    "decisiveStep": "큰 변 $y$를 구하기 위해 $\\frac{6\\sqrt{2}}{\\sqrt{2}+1}$의 분모를 유리화하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "넓이의 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 정사각형 넓이비 조건에서 큰 변 구하기"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZING_DENOMINATOR"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "끈 길이 24cm, 넓이의 비 1:2"
          }
        ],
        "goal": [
          {
            "term": "큰 정사각형의 한 변의 길이"
          }
        ],
        "method": [
          {
            "term": "연립식과 분모의 유리화"
          }
        ],
        "condition": [
          {
            "term": "x, y > 0"
          }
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
    "conceptClusterKey": "이차방정식의 해를 계수로 하는 이차함수의 꼭짓점",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 꼭짓점",
      "이차방정식의 해"
    ],
    "content": "이차방정식 $x^2 - 12x + 32 = 0$의 두 해를 $a, b$ ($a < b$)라 할 때, 이차함수 $y = ax^2 + bx$의 그래프의 꼭짓점의 좌표는? [4점]",
    "choices": [
      "$(1, -4)$",
      "$(-1, -4)$",
      "$(-1, 4)$",
      "$(1, 4)$",
      "$(-2, -4)$"
    ],
    "answer": "②",
    "solution": "$x^2 - 12x + 32 = (x - 4)(x - 8) = 0$이므로 두 해는 $x = 4$ 또는 $x = 8$이다.\n$a < b$이므로 $a = 4, \\; b = 8$이고, 이차함수의 식은\n$y = 4x^2 + 8x = 4(x^2 + 2x + 1) - 4 = 4(x + 1)^2 - 4$\n따라서 꼭짓점의 좌표는 $(-1, -4)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 풀어 $a=4, b=8$을 구한 뒤 $y=4x^2+8x$를 표준형으로 고친다.",
    "level": "중",
    "primaryMethod": "인수분해로 $a, b$를 정하고 완전제곱식으로 표준형을 만든다.",
    "decisiveStep": "$4(x^2+2x+1)-4=4(x+1)^2-4$에서 꼭짓점 $(-1, -4)$를 읽는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "꼭짓점의 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 근과 이차함수 꼭짓점 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-12x+32=0의 두 해 a, b"
          }
        ],
        "goal": [
          {
            "term": "y=ax^2+bx의 꼭짓점"
          }
        ],
        "method": [
          {
            "term": "인수분해 후 표준형 변형"
          }
        ],
        "condition": [
          {
            "term": "a < b"
          }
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
    "conceptClusterKey": "y=ax^2 그래프의 위로 볼록 방향 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "위로 볼록"
    ],
    "content": "다음 〈보기〉의 이차함수 중 그래프가 위로 볼록한 것만을 있는 대로 고른 것은? [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $y = -\\dfrac{2}{5}x^2$ &nbsp;&nbsp; ㄴ. $y = 6x^2$ &nbsp;&nbsp; ㄷ. $y = -x^2$<br>\nㄹ. $y = \\dfrac{1}{4}x^2$ &nbsp;&nbsp; ㅁ. $y = -9x^2$\n</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㅁ",
      "ㄱ, ㄷ, ㅁ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "④",
    "solution": "이차함수 $y = ax^2$의 그래프는 $a < 0$일 때 위로 볼록하다.\n$x^2$의 계수가 음수인 것은 ㄱ($-\\dfrac{2}{5} < 0$), ㄷ($-1 < 0$), ㅁ($-9 < 0$)이다.\n따라서 그래프가 위로 볼록한 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2$에서 $a<0$인 식만을 〈보기〉에서 고른다.",
    "level": "하",
    "primaryMethod": "$x^2$의 계수 부호가 음수인지 확인한다.",
    "decisiveStep": "계수가 $-1$인 ㄷ($y=-x^2$)을 포함해 ㄱ, ㄷ, ㅁ을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 모양"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 조합형 위로 볼록 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 y=ax^2 식"
          }
        ],
        "goal": [
          {
            "term": "위로 볼록한 것"
          }
        ],
        "method": [
          {
            "term": "a < 0 판별"
          }
        ],
        "condition": []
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭인 이차함수 그래프와 함숫값",
    "category": "이차함수와 그래프",
    "tags": [
      "x축 대칭",
      "이차함수의 그래프"
    ],
    "content": "이차함수 $y = \\dfrac{5}{2}x^2$의 그래프와 $x$축에 대하여 대칭인 그래프가 점 $(-2, k)$를 지날 때, $k$의 값은? [5점]",
    "choices": [
      "$-10$",
      "$-5$",
      "$0$",
      "$5$",
      "$10$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = \\dfrac{5}{2}x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은\n$y = -\\dfrac{5}{2}x^2$\n이 그래프가 점 $(-2, k)$를 지나므로 $x = -2, \\; y = k$를 대입하면\n$k = -\\dfrac{5}{2} \\times (-2)^2 = -\\dfrac{5}{2} \\times 4 = -10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭 식 $y=-\\frac{5}{2}x^2$을 구한 뒤 $(-2, k)$를 대입한다.",
    "level": "중",
    "primaryMethod": "$x^2$ 계수의 부호를 반대로 바꾼 식에 좌표를 대입한다.",
    "decisiveStep": "$(-2)^2=4$에 $-\\frac{5}{2}$를 곱해 부호 $-10$을 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "x축 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 대칭 이차함수 식과 점 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=5/2 x^2, 점 (-2, k)"
          }
        ],
        "goal": [
          {
            "term": "k의 값"
          }
        ],
        "method": [
          {
            "term": "x축 대칭 식 대입"
          }
        ],
        "condition": []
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
    "conceptClusterKey": "이차함수 그래프의 폭 비교",
    "category": "이차함수와 그래프",
    "tags": [
      "그래프의 폭",
      "절댓값"
    ],
    "content": "다음 이차함수 중 그래프의 폭이 가장 넓은 것은? [5점]",
    "choices": [
      "$y = -4x^2$",
      "$y = \\dfrac{3}{4}x^2$",
      "$y = -2x^2$",
      "$y = \\dfrac{1}{8}x^2$",
      "$y = -\\dfrac{1}{3}x^2$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 작을수록 폭이 넓어진다.\n각 보기의 $x^2$ 계수의 절댓값은\n① $|-4| = 4$, ② $\\left|\\dfrac{3}{4}\\right| = \\dfrac{3}{4}$, ③ $|-2| = 2$, ④ $\\left|\\dfrac{1}{8}\\right| = \\dfrac{1}{8}$, ⑤ $\\left|-\\dfrac{1}{3}\\right| = \\dfrac{1}{3}$\n절댓값이 가장 작은 것은 ④이므로 그래프의 폭이 가장 넓은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|a|$가 작을수록 폭이 넓어짐을 이용해 절댓값이 가장 작은 ④를 고른다.",
    "level": "하",
    "primaryMethod": "다섯 식의 $x^2$ 계수의 절댓값을 비교해 최솟값을 찾는다.",
    "decisiveStep": "$\\frac{1}{8} < \\frac{1}{3}$을 비교해 가장 작은 절댓값을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 폭이 가장 넓은 그래프 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 y=ax^2 식"
          }
        ],
        "goal": [
          {
            "term": "폭이 가장 넓은 그래프"
          }
        ],
        "method": [
          {
            "term": "|a| 크기 비교"
          }
        ],
        "condition": []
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION",
    "conceptClusterKey": "이차함수의 함숫값 차 계산",
    "category": "이차함수와 그래프",
    "tags": [
      "함숫값",
      "이차함수"
    ],
    "content": "이차함수 $f(x) = -3x^2 + 4x + 2$에 대하여 $f(1) - f(-2)$의 값은? [4점]",
    "choices": [
      "$-21$",
      "$-15$",
      "$15$",
      "$19$",
      "$21$"
    ],
    "answer": "⑤",
    "solution": "$f(1) = -3(1)^2 + 4(1) + 2 = -3 + 4 + 2 = 3$\n$f(-2) = -3(-2)^2 + 4(-2) + 2 = -12 - 8 + 2 = -18$\n따라서 $f(1) - f(-2) = 3 - (-18) = 21$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(1)$과 $f(-2)$를 각각 계산한 뒤 차를 구한다.",
    "level": "하",
    "primaryMethod": "주어진 $x$값을 대입하여 두 함숫값을 구하고 뺄셈 부호에 유의해 계산한다.",
    "decisiveStep": "$3 - (-18) = 21$의 부호 처리를 정확히 하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수와 함숫값",
      "l4": "함숫값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 함숫값 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-3x^2+4x+2"
          }
        ],
        "goal": [
          {
            "term": "f(1) - f(-2)"
          }
        ],
        "method": [
          {
            "term": "대입 계산"
          }
        ],
        "condition": []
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "위로 볼록한 포물선의 x축 교점과 꼭짓점 삼각형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "x절편",
      "꼭짓점",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y = -2x^2 + 4x + 16$의 그래프가 $x$축과 만나는 두 점을 각각 $\\mathrm{A, B}$라 하고 꼭짓점을 $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이는? [4점]",
    "choices": [
      "$27$",
      "$36$",
      "$54$",
      "$72$",
      "$108$"
    ],
    "answer": "③",
    "solution": "$y = 0$을 대입하면\n$-2x^2 + 4x + 16 = 0 \\implies x^2 - 2x - 8 = 0 \\implies (x - 4)(x + 2) = 0$\n$x = -2$ 또는 $x = 4$이므로 $\\mathrm{A}(-2, 0), \\; \\mathrm{B}(4, 0)$이고 $\\overline{\\mathrm{AB}} = 4 - (-2) = 6$이다.\n식을 표준형으로 변형하면\n$y = -2(x^2 - 2x + 1) + 2 + 16 = -2(x - 1)^2 + 18$\n꼭짓점은 $\\mathrm{C}(1, 18)$이므로 삼각형의 높이는 $18$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 18 = 54$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 교점 거리 $6$과 꼭짓점 $y$좌표 $18$을 구해 삼각형 넓이를 계산한다.",
    "level": "상",
    "primaryMethod": "$y=0$ 방정식으로 밑변 길이를 구하고, 표준형 변형으로 높이를 구한다.",
    "decisiveStep": "표준형 $-2(x-1)^2+18$에서 상수항 $+2+16=18$을 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 절편과 꼭짓점 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_ROOTS_INTERCEPTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2+4x+16"
          }
        ],
        "goal": [
          {
            "term": "삼각형 ABC의 넓이"
          }
        ],
        "method": [
          {
            "term": "x절편 및 표준형 변형"
          }
        ],
        "condition": []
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
    "conceptClusterKey": "최댓값·축·y절편 조건에서 이차함수 계수 합 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "최댓값"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프는 $x = 2$일 때 최댓값 $7$을 가지고, $y$절편이 $-5$이다. 이때 $a + b + c$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$2$",
      "$4$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$x = 2$일 때 최댓값 $7$을 가지므로 꼭짓점은 $(2, 7)$이고 $a < 0$이다.\n식을 $y = a(x - 2)^2 + 7$이라 두고 $y$절편 $(0, -5)$를 대입하면\n$-5 = a(0 - 2)^2 + 7 \\implies 4a = -12 \\implies a = -3$\n전개하면\n$y = -3(x - 2)^2 + 7 = -3(x^2 - 4x + 4) + 7 = -3x^2 + 12x - 5$\n따라서 $a = -3, \\; b = 12, \\; c = -5$이므로 $a + b + c = -3 + 12 - 5 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(2, 7)$과 $(0, -5)$로 식을 구한 뒤 $a+b+c$를 계산한다.",
    "level": "중",
    "primaryMethod": "$y=a(x-2)^2+7$에 $(0, -5)$를 대입해 $a$를 구하고 전개한다.",
    "decisiveStep": "$a=-3, b=12, c=-5$를 구해 합산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 식 구하기",
      "l4": "최댓값 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점과 y절편으로 이차함수 계수 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=2 최댓값 7, y절편 -5"
          }
        ],
        "goal": [
          {
            "term": "a + b + c"
          }
        ],
        "method": [
          {
            "term": "표준형 작성 후 전개"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "사분면 미통과 조건을 만족하는 이차항 계수 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "사분면 조건"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 최솟값이 $-6$이고, 대칭축이 $x = 3$이다. 이 그래프가 제$3$사분면을 지나지 않을 때, $a$의 값의 범위는? [4점]",
    "choices": [
      "$a \\ge \\dfrac{2}{3}$",
      "$a > \\dfrac{2}{3}$",
      "$a \\le \\dfrac{2}{3}$",
      "$a \\ge \\dfrac{3}{2}$",
      "$a > \\dfrac{3}{2}$"
    ],
    "answer": "①",
    "solution": "최솟값이 $-6$이고 대칭축이 $x = 3$이므로 꼭짓점은 $(3, -6)$이고 그래프는 아래로 볼록하여 $a > 0$이다.\n이차함수의 식은 $y = a(x - 3)^2 - 6$이다.\n꼭짓점 $(3, -6)$이 제$4$사분면에 있고 $a > 0$이므로 $x < 3$에서 그래프는 감소한다.\n제$3$사분면($x < 0, \\; y < 0$)을 지나지 않으려면 $y$절편이 $0$ 이상이어야 한다.\n$x = 0$일 때 $y = 9a - 6 \\ge 0 \\implies a \\ge \\dfrac{2}{3}$\n이 범위는 $a > 0$ 조건을 자동으로 만족하므로 구하는 $a$의 범위는 $a \\ge \\dfrac{2}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면에 꼭짓점이 있는 아래로 볼록 포물선이 제3사분면을 피할 조건($y$절편 $\\ge 0$)을 푼다.",
    "level": "상",
    "primaryMethod": "$y=a(x-3)^2-6$의 $y$절편 $9a-6$이 $0$ 이상(원점 포함)여야 함을 세운다.",
    "decisiveStep": "원점 $(0, 0)$을 지날 때도 제3사분면을 지나지 않으므로 등호($\\ge$)가 포함됨을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 사분면"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제3사분면 미통과 조건 부등식"
    },
    "crossConceptKeys": [
      "CC_QUADRANT_Y_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_NONNEGATIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "최솟값 -6, 대칭축 x=3"
          }
        ],
        "goal": [
          {
            "term": "a의 범위"
          }
        ],
        "method": [
          {
            "term": "y절편 >= 0 조건"
          }
        ],
        "condition": [
          {
            "term": "제3사분면 미통과"
          }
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION",
    "conceptClusterKey": "차가 일정한 두 수의 곱의 최솟값",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 최대·최소",
      "활용"
    ],
    "content": "차가 $12$인 두 수 중 그 곱이 최소가 되는 두 수를 $a, b$라 할 때, $|a| + |b|$의 값은? [4점]",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$30$",
      "$36$"
    ],
    "answer": "①",
    "solution": "두 수를 $x, \\; x + 12$이라 하면 두 수의 곱 $P(x)$는\n$P(x) = x(x + 12) = x^2 + 12x = (x + 6)^2 - 36$\n따라서 $x = -6$일 때 곱이 최소가 되며, 이때 두 수는 $-6$과 $6$이다.\n그러므로 $|a| + |b| = |-6| + |6| = 6 + 6 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 곱 $x(x+12)$를 표준형으로 변형해 최솟값일 때의 두 수를 구한다.",
    "level": "중",
    "primaryMethod": "$x(x+12)=(x+6)^2-36$에서 $x=-6$일 때 두 수 $-6, 6$을 구한다.",
    "decisiveStep": "두 수의 절댓값의 합 $|-6|+|6|=12$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "수 문제 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "차가 일정한 두 수의 곱 최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두 수의 차 12"
          }
        ],
        "goal": [
          {
            "term": "|a| + |b|"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 최소"
          }
        ],
        "condition": [
          {
            "term": "곱이 최소"
          }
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
    "points": 20,
    "score": 20,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "위로 볼록한 이차함수의 그래프 해석·평행이동·등적변형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "평행이동",
      "넓이",
      "서술형"
    ],
    "content": "[서술형 1번] 이차함수 $y=ax^2+bx+c$의 그래프가 $(0,1)$, $(4,1)$, $(1,4)$를 지난다. 다음 물음에 답하여라. [총 20점]\n\n(1) 꼭짓점의 좌표를 구하여라. (3점)\n(2) 축의 방정식을 구하여라. (3점)\n(3) 최댓값 또는 최솟값을 구하여라. (3점)\n(4) $a, b, c$의 값을 구하여라. (풀이과정을 쓰시오.) (6점)\n(5) 위에 주어진 이차함수 $y = ax^2 + bx + c$의 그래프를 $x$축 방향으로 $-4$만큼, $y$축 방향으로 $2$만큼 평행이동하면 점 $(-1, k)$를 지난다. 이때 $k$의 값을 구하여라. (풀이과정을 쓰시오.) (3점)\n(6) 위에 주어진 이차함수 $y = ax^2 + bx + c$ 그래프의 $x \\le 2$ 부분과 이 부분을 $x$축 방향으로 $-3$만큼 평행이동한 그래프 및 $y = 1, \\; y = 5$로 둘러싸인 부분의 넓이를 구하여라. (풀이과정을 쓰시오.) (2점)",
    "choices": [],
    "answer": "(1) $(2, 5)$, (2) $x = 2$, (3) $x = 2$일 때 최댓값 $5$, (4) $a = -1, b = 4, c = 1$, (5) $k = 6$, (6) $12$",
    "solution": "$(0,1)$과 $(4,1)$의 높이가 같으므로 대칭축은 $x=2$이다. $y=a(x-2)^2+d$에 $(0,1)$과 $(1,4)$를 대입하면 $4a+d=1$, $a+d=4$이므로 $a=-1$, $d=5$이다. 따라서 꼭짓점은 $(2,5)$이다.\n(1) 꼭짓점의 좌표는 $(2, 5)$이다.\n(2) 축의 방정식은 $x = 2$이다.\n(3) 위로 볼록하므로 $x = 2$일 때 최댓값 $5$를 가지며, 최솟값은 없다.\n(4) 꼭짓점이 $(2, 5)$이므로 $y = a(x - 2)^2 + 5$라 두고 $y$절편 $(0, 1)$을 대입하면\n$1 = a(0 - 2)^2 + 5 \\implies 4a = -4 \\implies a = -1$\n전개하면 $y = -(x - 2)^2 + 5 = -x^2 + 4x + 1$이므로 $a = -1, \\; b = 4, \\; c = 1$이다.\n(5) $y = -(x - 2)^2 + 5$의 그래프를 $x$축 방향으로 $-4$만큼, $y$축 방향으로 $2$만큼 평행이동하면\n$y = -(x + 4 - 2)^2 + 5 + 2 = -(x + 2)^2 + 7$\n이 그래프가 점 $(-1, k)$를 지나므로 $k = -(-1 + 2)^2 + 7 = -1 + 7 = 6$이다.\n(6) 그래프를 $x$축 방향으로 $-3$만큼 평행이동하였으므로 $1 \\le y \\le 5$의 모든 $y$에 대하여 두 곡선 사이의 가로 거리는 항상 $3$으로 일정하고, 세로 높이는 $5 - 1 = 4$이다.\n따라서 둘러싸인 부분의 넓이는 가로가 $3$, 세로가 $4$인 직사각형의 넓이와 같으므로 $3 \\times 4 = 12$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선 그래프에서 식 결정, 평행이동, 등적변형 넓이를 단계적으로 서술한다.",
    "level": "상",
    "primaryMethod": "꼭짓점 $(2, 5)$와 $y$절편 $(0, 1)$로 식을 구한 뒤 평행이동과 등적변형을 적용한다.",
    "decisiveStep": "곡선 영역을 $x$축 방향 평행이동 거리 $3$과 높이 $5-1=4$의 직사각형 넓이로 바꾸는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프 해석과 평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 그래프 종합 서술형"
    },
    "crossConceptKeys": [
      "CC_CAVALIERI_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_SGS_1F_U2_20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (2, 5), y절편 (0, 1)인 포물선"
          }
        ],
        "goal": [
          {
            "term": "(1)~(6) 소문항 풀이"
          }
        ],
        "method": [
          {
            "term": "표준형 결정·평행이동·등적변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/19_서울가산중_1학기_기말_중3_유사2/q20-solution.svg",
    "solutionImageAlt": "파란 그래프가 원래 함수이고 주황 그래프 g는 원래 함수의 왼쪽 이동이다. 같은 높이의 가로 길이는 일정하다.",
    "solutionImageCaption": "파란 그래프가 원래 함수이고 주황 그래프 g는 원래 함수의 왼쪽 이동이다. 같은 높이의 가로 길이는 일정하다."
  }
];
