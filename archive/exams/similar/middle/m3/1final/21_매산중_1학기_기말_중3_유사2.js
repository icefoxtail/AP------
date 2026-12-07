/* 2021학년도 매산중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "21_매산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "21_매산중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "21_매산중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/21_매산중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-12-03"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주어진 두 유리수 근을 갖는 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "다음 중 $x = -\\dfrac{1}{2}$ 또는 $x = \\dfrac{3}{4}$을 해로 갖는 이차방정식은? [3점]",
    "choices": [
      "$(2x - 1)(4x + 3) = 0$",
      "$(x + 2)(3x - 4) = 0$",
      "$(2x + 1)(4x + 3) = 0$",
      "$(2x - 1)(4x - 3) = 0$",
      "$(2x + 1)(4x - 3) = 0$"
    ],
    "answer": "⑤",
    "solution": "$(2x + 1)(4x - 3) = 0$에서 $2x + 1 = 0$ 또는 $4x - 3 = 0$이므로\n$x = -\\dfrac{1}{2}$ 또는 $x = \\dfrac{3}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 두 유리수 근에 대응하는 일차인수를 찾는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "각 일차인수가 $0$이 되는 $x$의 값을 확인해 $-\\frac{1}{2}$과 $\\frac{3}{4}$을 갖는 식을 고른다.",
    "decisiveStep": "근의 부호와 역수 착오 없이 $2x+1=0$, $4x-3=0$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해의 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "두 분수 근을 갖는 이차방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "해 x=-1/2, x=3/4"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
          }
        ],
        "method": [
          {
            "term": "일차인수 확인"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식 판별"
    ],
    "content": "다음 중 $x$에 대한 이차방정식이 **아닌** 것은? [4점]",
    "choices": [
      "$(x - 2)(x + 3) = 2x^2 - 1$",
      "$4x^2 - 3x = (2x - 1)^2$",
      "$\\dfrac{x^2 + 1}{2} = 3x - 4$",
      "$x(x + 5) = 2(x - 1)$",
      "$3x^2 = 5$"
    ],
    "answer": "②",
    "solution": "각 식을 전개하여 한쪽으로 이항하면\n① $x^2 + x - 6 = 2x^2 - 1 \\implies x^2 - x + 5 = 0$ (이차방정식)\n② $4x^2 - 3x = 4x^2 - 4x + 1 \\implies x - 1 = 0$ (일차방정식)\n③ $x^2 + 1 = 6x - 8 \\implies x^2 - 6x + 9 = 0$ (이차방정식)\n④ $x^2 + 3x + 2 = 0$ (이차방정식)\n⑤ $3x^2 - 5 = 0$ (이차방정식)\n따라서 이차방정식이 아닌 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "각 식을 전개·이항하여 $x^2$항이 소거되는 식을 가려낸다.",
    "level": "하",
    "primaryMethod": "모든 항을 한쪽으로 이항해 최고차항이 $x^2$으로 남는지 확인한다.",
    "decisiveStep": "②의 우변 $(2x-1)^2=4x^2-4x+1$에서 $4x^2$이 좌변과 소거됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식이 아닌 것 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 등식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식이 아닌 것"
          }
        ],
        "method": [
          {
            "term": "전개·이항"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 가질 조건과 중근의 합",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $4x^2 - 12x + a + 3 = 0$이 중근 $x = m$을 가질 때, $a + m$의 값은? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$\\dfrac{9}{2}$",
      "$\\dfrac{13}{2}$",
      "$7$",
      "$\\dfrac{15}{2}$",
      "$\\dfrac{21}{2}$"
    ],
    "answer": "④",
    "solution": "$4x^2 - 12x + a + 3 = (2x - 3)^2 - 9 + a + 3 = (2x - 3)^2 + a - 6 = 0$\n중근을 가지려면 상수 부분이 $0$이어야 하므로 $a - 6 = 0 \\implies a = 6$이다.\n이때 $(2x - 3)^2 = 0$에서 중근은 $m = \\dfrac{3}{2}$이다.\n따라서 $a + m = 6 + \\dfrac{3}{2} = \\dfrac{15}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $4$인 식을 완전제곱식으로 변형해 $a$와 중근 $m$을 함께 구한다.",
    "level": "중",
    "primaryMethod": "$4x^2-12x+9=(2x-3)^2$을 이용해 $a+3=9$와 중근 $m=\\frac{3}{2}$을 구한다.",
    "decisiveStep": "중근 $m$의 부호를 $-\\frac{3}{2}$이 아닌 $+\\frac{3}{2}$로 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 개수·판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "이차항 계수가 1이 아닌 식의 중근 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2-12x+a+3=0"
          }
        ],
        "goal": [
          {
            "term": "a+m"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          }
        ],
        "condition": [
          {
            "term": "중근 x=m"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "제곱근",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $4(x + 1)^2 - 12 = 0$의 해가 $x = p \\pm \\sqrt{q}$일 때, 두 유리수 $p, q$에 대하여 $p + q$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$4(x + 1)^2 = 12$의 양변을 $4$로 나누면 $(x + 1)^2 = 3$이다.\n제곱근의 성질에 의하여 $x + 1 = \\pm\\sqrt{3} \\implies x = -1 \\pm \\sqrt{3}$이다.\n따라서 $p = -1$, $q = 3$이므로 $p + q = -1 + 3 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "완전제곱식 꼴로 정리한 뒤 제곱근을 취해 $p, q$를 비교한다.",
    "level": "하",
    "primaryMethod": "양변을 $4$로 나누어 $(x+1)^2=3$을 만들고 제곱근을 구한다.",
    "decisiveStep": "$p=1$이 아니라 $x+1=\\pm\\sqrt{3}$에서 $p=-1$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "제곱근 이용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "제곱근 성질로 해의 형태 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4(x+1)^2-12=0"
          }
        ],
        "goal": [
          {
            "term": "p+q"
          }
        ],
        "method": [
          {
            "term": "제곱근 이용"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 풀이 과정 추론",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "풀이 과정"
    ],
    "content": "다음은 완전제곱식을 이용하여 이차방정식 $2x^2 + 8x - 5 = 0$을 푸는 과정이다. ①~⑤에 들어갈 수로 옳지 **않은** 것은? [4점]\n\n<div class='note-box'>$2x^2 + 8x - 5 = 0$에서<br>&nbsp;&nbsp;&nbsp;&nbsp;$x^2 + 4x = \\boxed{\\text{①}}$<br>&nbsp;&nbsp;&nbsp;&nbsp;$x^2 + 4x + \\boxed{\\text{②}} = \\boxed{\\text{①}} + \\boxed{\\text{②}}$<br>&nbsp;&nbsp;&nbsp;&nbsp;$(x + \\boxed{\\text{③}})^2 = \\boxed{\\text{④}}$<br>&nbsp;&nbsp;&nbsp;&nbsp;$x = \\boxed{\\text{⑤}}$</div>",
    "choices": [
      "① $\\dfrac{5}{2}$",
      "② $4$",
      "③ $2$",
      "④ $\\dfrac{9}{2}$",
      "⑤ $-2 \\pm \\dfrac{\\sqrt{26}}{2}$"
    ],
    "answer": "④",
    "solution": "$2x^2 + 8x - 5 = 0$의 양변을 $2$로 나누어 상수항을 이항하면 $x^2 + 4x = \\dfrac{5}{2}$ (① $= \\dfrac{5}{2}$)\n양변에 $\\left(\\dfrac{4}{2}\\right)^2 = 4$를 더하면 (② $= 4$)\n$x^2 + 4x + 4 = \\dfrac{5}{2} + 4 \\implies (x + 2)^2 = \\dfrac{13}{2}$ (③ $= 2$, ④ $= \\dfrac{13}{2}$)\n따라서 $x = -2 \\pm \\sqrt{\\dfrac{13}{2}} = -2 \\pm \\dfrac{\\sqrt{26}}{2}$ (⑤ $= -2 \\pm \\dfrac{\\sqrt{26}}{2}$)이다.\n그러므로 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $2$인 식의 완전제곱식 풀이 과정에서 우변 상수항 덧셈의 오류를 찾아낸다.",
    "level": "중",
    "primaryMethod": "양변을 $2$로 나눈 뒤 반의 제곱 $4$를 양변에 더해 각 단계의 빈칸 값을 검증한다.",
    "decisiveStep": "④의 우변이 $\\frac{5}{2}+2=\\frac{9}{2}$가 아니라 $\\frac{5}{2}+4=\\frac{13}{2}$임을 찾아내는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 풀이 과정 빈칸 오류 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+8x-5=0 풀이 과정"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 빈칸"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 이차방정식 해 비교",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $3x^2 - 4x - 2 = 0$의 해가 $x = \\dfrac{a \\pm \\sqrt{b}}{3}$일 때, 유리수 $a, b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$20$",
      "$18$",
      "$12$",
      "$10$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $3x^2 - 4x - 2 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4 \\cdot 3 \\cdot (-2)}}{2 \\cdot 3} = \\dfrac{4 \\pm \\sqrt{16 + 24}}{6} = \\dfrac{4 \\pm 2\\sqrt{10}}{6} = \\dfrac{2 \\pm \\sqrt{10}}{3}$\n따라서 $a = 2$, $b = 10$이므로 $b - a = 10 - 2 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 적용 후 분모·분자의 공약수 $2$를 약분해야 $a, b$를 정확히 구할 수 있다.",
    "level": "중",
    "primaryMethod": "근의 공식으로 해를 구한 뒤 분자·분모를 $2$로 약분해 $\\frac{a\\pm\\sqrt{b}}{3}$ 꼴과 비교한다.",
    "decisiveStep": "근호 안 $40=2^2\\cdot 10$에서 $2$를 꺼내 약분해 $a=2, b=10$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 적용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근의 공식 약분과 무리근 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-4x-2=0"
          }
        ],
        "goal": [
          {
            "term": "b-a"
          }
        ],
        "method": [
          {
            "term": "근의 공식"
          }
        ],
        "condition": [
          {
            "term": "a, b 유리수"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근을 이용해 다른 이차방정식 풀기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $2x^2 + ax - 3 = 0$의 한 근이 $x = 3$일 때, 이차방정식 $x^2 + ax - 6 = 0$의 두 근 중 음수인 근은? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-5$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "$2x^2 + ax - 3 = 0$에 $x = 3$을 대입하면\n$2 \\cdot 9 + 3a - 3 = 0 \\implies 15 + 3a = 0 \\implies a = -5$\n$a = -5$를 두 번째 이차방정식에 대입하면\n$x^2 - 5x - 6 = (x - 6)(x + 1) = 0$\n따라서 두 근은 $x = 6$ 또는 $x = -1$이므로 음수인 근은 $-1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 방정식에서 $a$를 구해 두 번째 방정식을 풀고 부호 조건에 맞는 근을 고른다.",
    "level": "중",
    "primaryMethod": "$x=3$을 대입해 $a=-5$를 구한 뒤 $x^2-5x-6=0$을 인수분해한다.",
    "decisiveStep": "두 근 $6, -1$ 중 음수인 근 $-1$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "한 근으로 계수 결정 후 연동 방정식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+ax-3=0의 한 근 3, x^2+ax-6=0"
          }
        ],
        "goal": [
          {
            "term": "음수인 근"
          }
        ],
        "method": [
          {
            "term": "대입·인수분해"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "공통근을 이용한 다른 한 근 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $x^2 - 5x - 14 = 0$의 두 근 중 작은 근이 이차방정식 $3x^2 + kx - 2 = 0$의 한 근일 때, 이차방정식 $3x^2 + kx - 2 = 0$의 다른 한 근은? (단, $k$는 상수이다.) [4점]",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{3}$",
      "$-\\dfrac{1}{3}$",
      "$-1$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "$x^2 - 5x - 14 = (x - 7)(x + 2) = 0$이므로 두 근은 $7$과 $-2$이다.\n이 중 작은 근 $x = -2$가 $3x^2 + kx - 2 = 0$의 근이므로 대입하면\n$3(-2)^2 - 2k - 2 = 0 \\implies 12 - 2k - 2 = 0 \\implies k = 5$\n$k = 5$를 대입하면 $3x^2 + 5x - 2 = (3x - 1)(x + 2) = 0$이므로 다른 한 근은 $\\dfrac{1}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 방정식의 작은 근을 구해 두 번째 방정식의 $k$를 정하고 나머지 한 근까지 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-5x-14=0$의 작은 근 $-2$를 대입해 $k=5$를 구하고 $3x^2+5x-2=0$을 푼다.",
    "decisiveStep": "$k=5$에서 멈추지 않고 인수분해 $(3x-1)(x+2)=0$으로 다른 한 근 $\\frac{1}{3}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "근의 조건과 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 이차방정식의 근 연동 후 다른 근 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-5x-14=0, 3x^2+kx-2=0"
          }
        ],
        "goal": [
          {
            "term": "다른 한 근"
          }
        ],
        "method": [
          {
            "term": "인수분해·대입"
          }
        ],
        "condition": [
          {
            "term": "작은 근 공유"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 활용 (도로 폭 구하기)",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형의 넓이"
    ],
    "content": "가로의 길이가 $18\\text{ m}$, 세로의 길이가 $12\\text{ m}$인 직사각형 모양의 땅에 가로 방향으로 폭이 $x\\text{ m}$인 도로 $1$개와 세로 방향으로 폭이 $x\\text{ m}$인 도로 $2$개를 만들려고 한다. 각 도로는 땅의 해당 방향 양쪽 경계를 잇고, 두 세로 방향 도로는 서로 겹치지 않는다. 도로를 제외한 땅의 넓이가 $140\\text{ m}^2$일 때, 도로의 폭 $x$의 값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "도로를 제외한 부분을 한쪽으로 모으면 가로의 길이가 $(18 - 2x)\\text{ m}$, 세로의 길이가 $(12 - x)\\text{ m}$인 직사각형이 된다.\n넓이가 $140\\text{ m}^2$이므로\n$(18 - 2x)(12 - x) = 140 \\implies 216 - 42x + 2x^2 = 140 \\implies 2x^2 - 42x + 76 = 0$\n$x^2 - 21x + 38 = (x - 2)(x - 19) = 0$이므로 $x = 2$ 또는 $x = 19$이다.\n$0 < x < 9$이어야 하므로 $x = 2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "직사각형 땅(18m×12m)과 가로 1줄·세로 2줄 도로 폭 x 정밀 작도 엔진 연동 대기",
      "diagramType": "rectangle_road_strips",
      "elements": [
        "가로 18m, 세로 12m 직사각형",
        "가로 방향 도로 1개(폭 x)",
        "세로 방향 도로 2개(각 폭 x)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세로 방향 도로가 $2$개이므로 가로 길이에서 $2x$를 빼야 함을 놓치지 않아야 한다.",
    "level": "중",
    "primaryMethod": "도로를 한쪽으로 모아 $(18-2x)(12-x)=140$을 세워 인수분해하고 범위로 해를 선택한다.",
    "decisiveStep": "세로 도로 $2$개에 맞춰 가로를 $18-2x$로 세우고 $0<x<9$ 조건으로 $x=2$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "도형·넓이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "가로 1줄, 세로 2줄 도로 폭 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "18m×12m 직사각형, 가로 도로 1개, 세로 도로 2개, 남은 넓이 140"
          }
        ],
        "goal": [
          {
            "term": "도로의 폭 x"
          }
        ],
        "method": [
          {
            "term": "평행이동 합치기·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "0<x<9"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "계수를 바꾸어 푼 이차방정식과 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "계수 착오"
    ],
    "content": "이차방정식 $x^2 + (a + 1)x - 2a = 0$에서 일차항의 계수와 상수항을 바꾸어 풀었더니 한 근이 $x = 3$이었다. 이때 처음 이차방정식의 두 근의 차는? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "일차항의 계수와 상수항을 바꾸어 만든 이차방정식은\n$x^2 - 2ax + (a + 1) = 0$\n한 근이 $x = 3$이므로 대입하면\n$3^2 - 2a \\cdot 3 + a + 1 = 0 \\implies 10 - 5a = 0 \\implies a = 2$\n$a = 2$를 처음 이차방정식에 대입하면\n$x^2 + 3x - 4 = (x + 4)(x - 1) = 0$\n두 근은 $-4$와 $1$이므로 두 근의 차는 $1 - (-4) = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수와 상수항을 맞바꾼 식에 근을 대입해 $a$를 구하고, 처음 방정식을 풀어 두 근의 차를 구한다.",
    "level": "상",
    "primaryMethod": "계수를 바꾼 식 $x^2-2ax+(a+1)=0$에 $x=3$을 대입해 $a=2$를 구한 뒤 처음 식을 푼다.",
    "decisiveStep": "두 근 $-4, 1$의 차를 큰 근에서 작은 근을 뺀 $1-(-4)=5$로 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "근의 조건과 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "계수 교환 방정식의 근에서 원 방정식 두 근의 차 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+(a+1)x-2a=0, 계수 교환 시 근 3"
          }
        ],
        "goal": [
          {
            "term": "처음 방정식 두 근의 차"
          }
        ],
        "method": [
          {
            "term": "계수 교환·대입·인수분해"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 함숫값 연산",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "함숫값"
    ],
    "content": "이차함수 $f(x) = 2x^2 - 5x + 1$에 대하여 $f(2) - f(-1)$의 값은? [3점]",
    "choices": [
      "$7$",
      "$-7$",
      "$-9$",
      "$-11$",
      "$-13$"
    ],
    "answer": "③",
    "solution": "$f(2) = 2 \\cdot 2^2 - 5 \\cdot 2 + 1 = 8 - 10 + 1 = -1$\n$f(-1) = 2(-1)^2 - 5(-1) + 1 = 2 + 5 + 1 = 8$\n따라서 $f(2) - f(-1) = -1 - 8 = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "두 함숫값을 각각 계산해 뺄셈하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x=2$와 $x=-1$을 각각 대입해 $f(2)$와 $f(-1)$을 구하고 뺀다.",
    "decisiveStep": "$f(-1)$ 계산 시 $(-1)^2=1$과 $-5(-1)=+5$의 부호에 주의하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "함숫값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 함숫값의 차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=2x^2-5x+1"
          }
        ],
        "goal": [
          {
            "term": "f(2)-f(-1)"
          }
        ],
        "method": [
          {
            "term": "대입"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 폭 비교",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 폭"
    ],
    "content": "다음 중 이차함수의 그래프의 폭이 **가장 좁은** 것은? [4점]",
    "choices": [
      "$y = -\\dfrac{7}{2}x^2 + 4$",
      "$y = 3(x - 2)^2 - 1$",
      "$y = -2x^2 + 5x$",
      "$y = \\dfrac{1}{2}(x + 1)^2$",
      "$y = -\\dfrac{3}{4}x^2 - 2$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = ax^2 + bx + c$의 그래프의 폭은 $|a|$의 값이 클수록 좁아진다.\n각 보기의 $|a|$의 값은 ① $\\dfrac{7}{2} = 3.5$, ② $3$, ③ $2$, ④ $\\dfrac{1}{2}$, ⑤ $\\dfrac{3}{4}$이다.\n$|a|$의 값이 가장 큰 것은 ①이므로 그래프의 폭이 가장 좁은 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|a|$가 클수록 그래프의 폭이 좁아진다는 성질을 이용해 5개 식의 이차항 계수 절댓값을 비교한다.",
    "level": "하",
    "primaryMethod": "각 이차함수의 이차항 계수의 절댓값 $|a|$를 비교하여 가장 큰 것을 고른다.",
    "decisiveStep": "음수 부호와 평행이동에 현혹되지 않고 $|-\\frac{7}{2}|=3.5$가 최대임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 그래프의 폭이 가장 좁은 식 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차함수 식"
          }
        ],
        "goal": [
          {
            "term": "폭이 가장 좁은 그래프"
          }
        ],
        "method": [
          {
            "term": "|a| 비교"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 성질",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프 성질"
    ],
    "content": "다음 중 이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프에 대한 설명으로 **옳은** 것은? [4점]",
    "choices": [
      "아래로 볼록한 포물선이다.",
      "점 $(-2, 2)$를 지난다.",
      "$x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "$y = x^2$의 그래프보다 폭이 좁다.",
      "$y = \\dfrac{1}{2}x^2$의 그래프와 $x$축에 대하여 대칭이다."
    ],
    "answer": "⑤",
    "solution": "① $a = -\\dfrac{1}{2} < 0$이므로 위로 볼록한 포물선이다. 따라서 ①은 거짓이다.\n② $x = -2$일 때 $y = -\\dfrac{1}{2}(-2)^2 = -2$이므로 점 $(-2, -2)$를 지난다. 따라서 ②는 거짓이다.\n③ 위로 볼록하고 축이 $x = 0$이므로 $x > 0$일 때 $x$가 증가하면 $y$는 감소한다. 따라서 ③은 거짓이다.\n④ $\\left|-\\dfrac{1}{2}\\right| < |1|$이므로 $y = x^2$의 그래프보다 폭이 넓다. 따라서 ④는 거짓이다.\n⑤ $y = -\\dfrac{1}{2}x^2$은 $y = \\dfrac{1}{2}x^2$과 $x$축에 대하여 대칭이다. (참)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "$y=ax^2$ 그래프의 볼록 방향, 대입, 증감 구간, 폭, 대칭성을 종합 판별한다.",
    "level": "하",
    "primaryMethod": "$a=-\\frac{1}{2}$의 부호와 절댓값을 기준으로 각 선지의 참·거짓을 확인한다.",
    "decisiveStep": "음수 계수의 증감 방향 및 $|a|$의 크기와 폭의 관계를 정확히 구분하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 $y=-\\frac{1}{2}x^2$ 그래프의 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-(1/2)x^2"
          }
        ],
        "goal": [
          {
            "term": "옳은 설명"
          }
        ],
        "method": [
          {
            "term": "성질 판별"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 한 점이 주어진 이차함수의 x축 교점",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "x축과의 교점"
    ],
    "content": "꼭짓점의 좌표가 $(-1, 8)$이고 점 $(1, 0)$을 지나는 이차함수의 그래프가 $x$축과 만나는 다른 한 점의 좌표는? [4점]",
    "choices": [
      "$(-2, 0)$",
      "$(-3, 0)$",
      "$(-4, 0)$",
      "$(0, 6)$",
      "$(3, 0)$"
    ],
    "answer": "②",
    "solution": "꼭짓점의 좌표가 $(-1, 8)$이므로 이차함수의 식을 $y = a(x + 1)^2 + 8$이라 하자.\n점 $(1, 0)$을 지나므로 $0 = a(1 + 1)^2 + 8 \\implies 4a + 8 = 0 \\implies a = -2$\n따라서 $y = -2(x + 1)^2 + 8$이고 $y = 0$을 대입하면\n$-2(x + 1)^2 + 8 = 0 \\implies (x + 1)^2 = 4 \\implies x + 1 = \\pm 2$\n$x = 1$ 또는 $x = -3$이므로 다른 한 점의 좌표는 $(-3, 0)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 식을 세워 $a$를 구한 뒤 $y=0$을 풀어 다른 $x$절편을 찾거나 대칭축 $x=-1$을 이용한다.",
    "level": "중",
    "primaryMethod": "$y=a(x+1)^2+8$에 $(1, 0)$을 대입해 $a=-2$를 구하고 $y=0$인 다른 점을 찾는다.",
    "decisiveStep": "축 $x=-1$에 대한 대칭성 또는 방정식 $(x+1)^2=4$로 $(-3, 0)$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "꼭짓점과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점과 한 점 조건으로 다른 x축 교점 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (-1, 8), 점 (1, 0)"
          }
        ],
        "goal": [
          {
            "term": "x축과의 다른 교점"
          }
        ],
        "method": [
          {
            "term": "표준형·대칭성"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 이차함수 그래프의 성질",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "이차함수 그래프"
    ],
    "content": "이차함수 $y = 3x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 그래프에 대한 설명으로 **옳지 않은** 것은? [5점]",
    "choices": [
      "꼭짓점의 좌표는 $(-2, -5)$이다.",
      "아래로 볼록한 포물선이다.",
      "축의 방정식은 $x = 2$이다.",
      "$y$축과 점 $(0, 7)$에서 만난다.",
      "$x > 2$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "①",
    "solution": "평행이동한 그래프의 식은 $y = 3(x - 2)^2 - 5$이다.\n①의 $(-2,-5)$가 아니라 $(2,-5)$가 꼭짓점이므로 ①은 거짓이다.\n② $a = 3 > 0$이므로 아래로 볼록한 포물선이다. (참)\n③ 축의 방정식은 $x = 2$이다. (참)\n④ $x = 0$일 때 $y = 3(-2)^2 - 5 = 7$이므로 점 $(0, 7)$에서 만난다. (참)\n⑤ 아래로 볼록하고 축이 $x = 2$이므로 $x > 2$일 때 $x$가 증가하면 $y$도 증가한다. (참)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 부호 규칙과 꼭짓점·축·y절편·증감 구간을 모두 확인한다.",
    "level": "중",
    "primaryMethod": "평행이동 식 $y=3(x-2)^2-5$를 세우고 각 성질을 확인한다.",
    "decisiveStep": "$x$축 방향으로 $+2$ 평행이동 시 $(x-2)^2$이 되어 꼭짓점이 $(2, -5)$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "평행이동과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동한 이차함수 그래프의 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=3x^2, x축 +2, y축 -5 평행이동"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 설명"
          }
        ],
        "method": [
          {
            "term": "평행이동 식 세우기"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 그래프 특징 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "표준형 변환"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}x^2 - 3x + \\dfrac{5}{2}$의 그래프에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 아래로 볼록한 포물선이다.<br>\nㄴ. 꼭짓점은 제$4$사분면 위에 있다.<br>\nㄷ. $y$축과 만나는 점의 $y$좌표는 음수이다.<br>\nㄹ. $x$축과 두 점 $(1, 0)$, $(5, 0)$에서 만난다.\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "$y = \\dfrac{1}{2}x^2 - 3x + \\dfrac{5}{2} = \\dfrac{1}{2}(x^2 - 6x + 9) - \\dfrac{9}{2} + \\dfrac{5}{2} = \\dfrac{1}{2}(x - 3)^2 - 2$\nㄱ. $\\dfrac{1}{2} > 0$이므로 아래로 볼록한 포물선이다. (참)\nㄴ. 꼭짓점의 좌표가 $(3, -2)$이므로 제$4$사분면 위에 있다. (참)\nㄷ. $x = 0$일 때 $y = \\dfrac{5}{2} > 0$이므로 $y$축과 만나는 점의 $y$좌표는 양수이다. (거짓)\nㄹ. $y = 0$을 대입하면 $\\dfrac{1}{2}(x - 1)(x - 5) = 0$이므로 $x$축과 $(1, 0), (5, 0)$에서 만난다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 고쳐 꼭짓점 사분면과 볼록 방향, 절편을 모두 확인한다.",
    "level": "중",
    "primaryMethod": "식을 $\\frac{1}{2}(x-3)^2-2$로 변형하고 $x=0$, $y=0$을 대입해 〈보기〉를 검증한다.",
    "decisiveStep": "꼭짓점 $(3, -2)$의 사분면과 $y$절편 $\\frac{5}{2}$의 부호를 모두 정확히 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프의 개형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수의 그래프 특징 〈보기〉 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(1/2)x^2-3x+5/2"
          }
        ],
        "goal": [
          {
            "term": "옳은 보기 조합"
          }
        ],
        "method": [
          {
            "term": "표준형 변형·절편 구하기"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프 개형과 계수 부호",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "계수의 부호"
    ],
    "content": "이차함수 $y = a(x - p)^2 + q$의 그래프가 위로 볼록하고 꼭짓점이 제$2$사분면 위에 있을 때, 상수 $a, p, q$의 부호는? (단, $a, p, q$는 $0$이 아니다.) [4점]",
    "choices": [
      "$a > 0,\\ p < 0,\\ q > 0$",
      "$a < 0,\\ p > 0,\\ q > 0$",
      "$a < 0,\\ p < 0,\\ q < 0$",
      "$a < 0,\\ p < 0,\\ q > 0$",
      "$a > 0,\\ p > 0,\\ q < 0$"
    ],
    "answer": "④",
    "solution": "그래프가 위로 볼록하므로 $a < 0$이다.\n이차함수 $y = a(x - p)^2 + q$의 꼭짓점의 좌표는 $(p, q)$이다.\n꼭짓점이 제$2$사분면 위에 있으므로 $x$좌표는 음수, $y$좌표는 양수이다.\n따라서 $p < 0$, $q > 0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "좌표평면 위 위로 볼록하고 꼭짓점이 제2사분면인 포물선 작도 엔진 연동 대기",
      "diagramType": "quadratic_parabola_signs",
      "elements": [
        "x축, y축, 원점 O",
        "위로 볼록한 포물선",
        "제2사분면 위 꼭짓점 (p, q) 표시"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "그래프의 볼록 방향과 꼭짓점의 사분면 위치로부터 $a, p, q$의 부호를 판별한다.",
    "level": "하",
    "primaryMethod": "위로 볼록에서 $a<0$을, 제2사분면 꼭짓점 $(p, q)$에서 $p<0, q>0$을 구한다.",
    "decisiveStep": "꼭짓점 좌표 $(p, q)$의 부호와 제2사분면 부호 $(-, +)$를 연결하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "그래프 개형에서 표준형 계수 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=a(x-p)^2+q, 위로 볼록, 꼭짓점 제2사분면"
          }
        ],
        "goal": [
          {
            "term": "a, p, q의 부호"
          }
        ],
        "method": [
          {
            "term": "개형·꼭짓점 부호 판별"
          }
        ],
        "condition": [
          {
            "term": "a,p,q≠0"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동 후 x 증가 시 y 감소 구간",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "증가와 감소"
    ],
    "content": "이차함수 $y = 2(x - 1)^2 + 4$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $2$만큼 평행이동한 그래프에서 $x$의 값이 증가할 때 $y$의 값은 **감소**하는 $x$의 값의 범위는? [4점]",
    "choices": [
      "$x > -2$",
      "$x < 2$",
      "$x < -2$",
      "$x > 2$",
      "$x < -4$"
    ],
    "answer": "③",
    "solution": "주어진 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $2$만큼 평행이동한 그래프의 식은\n$y = 2\\{x - 1 - (-3)\\}^2 + 4 + 2 = 2(x + 2)^2 + 6$\n$a = 2 > 0$이므로 아래로 볼록하고 축의 방정식은 $x = -2$이다.\n따라서 $x$의 값이 증가할 때 $y$의 값은 감소하는 범위는 $x < -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionImage": "assets/images/21_매산중_1학기_기말_중3_유사2/q18-solution.svg",
    "solutionImageAlt": "원래 파란 포물선의 꼭짓점은 (1,4), 옮긴 주황색 점선 포물선의 꼭짓점은 (−2,6)이다. 옮긴 포물선은 x가 −2보다 작은 쪽에서 감소한다.",
    "solutionImageCaption": "파란 포물선의 꼭짓점 (1, 4)가 주황 포물선의 꼭짓점 (−2, 6)으로 이동한다.",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/21_매산중_1학기_기말_중3_유사2/q18-solution.plan.json",
      "reason": "원래 파란 포물선의 꼭짓점은 (1,4), 옮긴 주황색 점선 포물선의 꼭짓점은 (−2,6)이다. 옮긴 포물선은 x가 −2보다 작은 쪽에서 감소한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 식의 축을 구하고 아래로 볼록일 때 감소 구간이 축의 왼쪽임을 판별한다.",
    "level": "중",
    "primaryMethod": "평행이동 식 $y=2(x+2)^2+6$의 축 $x=-2$를 구해 아래로 볼록의 감소 구간 $x<-2$를 찾는다.",
    "decisiveStep": "아래로 볼록이므로 증가 구간($x>-2$)이 아니라 감소 구간($x<-2$)을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "증가·감소 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동 후 이차함수의 감소 구간 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2(x-1)^2+4, 평행이동 (-3, +2)"
          }
        ],
        "goal": [
          {
            "term": "감소하는 x의 범위"
          }
        ],
        "method": [
          {
            "term": "평행이동·축 기준 증감"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 교점과 y절편으로 이차함수 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "x축과의 교점"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 $x$축과 두 점 $(-2, 0)$, $(4, 0)$에서 만나고, $y$축과 점 $(0, -16)$에서 만날 때, $a + b + c$의 값은? (단, $a, b, c$는 상수이다.) [4점]",
    "choices": [
      "$-10$",
      "$-14$",
      "$-18$",
      "$-22$",
      "$-26$"
    ],
    "answer": "③",
    "solution": "$x$축과 두 점 $(-2, 0), (4, 0)$에서 만나므로 이차함수의 식을\n$y = a(x + 2)(x - 4)$라 하자.\n점 $(0, -16)$을 지나므로 $-16 = a \\cdot 2 \\cdot (-4) = -8a \\implies a = 2$\n따라서 $y = 2(x + 2)(x - 4) = 2(x^2 - 2x - 8) = 2x^2 - 4x - 16$이므로\n$a = 2, b = -4, c = -16$이고 $a + b + c = 2 - 4 - 16 = -18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편 꼴로 식을 세운 뒤 $y$절편을 대입해 $a$를 구하고 전개해 $a+b+c$를 계산한다.",
    "level": "중",
    "primaryMethod": "$y=a(x+2)(x-4)$에 $(0, -16)$을 대입해 $a=2$를 구하고 전개해 계수 합을 구한다.",
    "decisiveStep": "부호에 주의해 $b=-4, c=-16$을 얻어 $a+b+c=-18$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "x절편과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 교점과 y절편이 주어진 이차함수 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x축 교점 (-2,0), (4,0), y축 교점 (0,-16)"
          }
        ],
        "goal": [
          {
            "term": "a+b+c"
          }
        ],
        "method": [
          {
            "term": "인수분해 꼴 식 세우기"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "서로의 꼭짓점을 지나는 두 이차함수",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "꼭짓점"
    ],
    "content": "두 이차함수 $y = a(x - 1)^2 + 4$와 $y = 2(x - p)^2 - 4$의 그래프가 서로의 꼭짓점을 지날 때, 상수 $a, p$에 대하여 $a + p$의 값은? (단, $p > 1$이다.) [5점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "두 이차함수의 꼭짓점은 각각 $(1, 4)$, $(p, -4)$이다.\n$y = 2(x - p)^2 - 4$의 그래프가 $(1, 4)$를 지나므로\n$4 = 2(1 - p)^2 - 4 \\implies 2(1 - p)^2 = 8 \\implies (1 - p)^2 = 4$\n$1 - p = \\pm 2$에서 $p = -1$ 또는 $p = 3$이고, $p > 1$이므로 $p = 3$이다.\n한편 $y = a(x - 1)^2 + 4$의 그래프가 $(3, -4)$를 지나므로\n$-4 = a(3 - 1)^2 + 4 \\implies 4a = -8 \\implies a = -2$\n따라서 $a + p = -2 + 3 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 그래프에 각각 미지수가 포함되어 있어 한쪽의 꼭짓점을 대입해 $p$를 먼저 정한 뒤 $a$를 구해야 한다.",
    "level": "상",
    "primaryMethod": "$(1, 4)$를 두 번째 식에 대입해 $p>1$인 $p=3$을 구하고, $(3, -4)$를 첫 번째 식에 대입해 $a$를 구한다.",
    "decisiveStep": "$(1-p)^2=4$의 두 해 중 $p>1$ 조건으로 $p=3$을 가려낸 뒤 연쇄적으로 $a$를 푸는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "꼭짓점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "서로의 꼭짓점을 지나는 두 이차함수의 미정계수"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=a(x-1)^2+4, y=2(x-p)^2-4, 서로의 꼭짓점 지남"
          }
        ],
        "goal": [
          {
            "term": "a+p"
          }
        ],
        "method": [
          {
            "term": "꼭짓점 대입·연쇄 풀이"
          }
        ],
        "condition": [
          {
            "term": "p>1"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근을 이용한 식의 값 (수준별)",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "서술형"
    ],
    "content": "【서답형 1】 [서술형]<br><br><b>【수준별 1-①】</b> (4점)<br>이차방정식 $x^2 - 4x - 7 = 0$의 한 근을 $k$라고 할 때, $(k - 2)^2 - 5$의 값을 구하시오.<br><br><b>【수준별 1-②】</b> (5점)<br>$x = \\alpha$가 이차방정식 $x^2 - 3x - 5 = 0$의 한 근일 때, $\\alpha^2 - 2\\alpha - \\dfrac{5}{\\alpha}$의 값을 구하시오.",
    "choices": [],
    "answer": "① $6$; ② $8$",
    "solution": "【수준별 1-①】 $k$가 $x^2 - 4x - 7 = 0$의 근이므로 $k^2 - 4k = 7$이다.\n따라서 $(k - 2)^2 - 5 = k^2 - 4k + 4 - 5 = 7 - 1 = 6$이다.\n\n【수준별 1-②】 $\\alpha$가 $x^2 - 3x - 5 = 0$의 근이므로 $\\alpha^2 - 3\\alpha - 5 = 0$, 즉 $\\alpha^2 - 3\\alpha = 5$이다.\n$\\alpha \\ne 0$이므로 양변을 $\\alpha$로 나누면 $\\alpha - 3 - \\dfrac{5}{\\alpha} = 0 \\implies \\alpha - \\dfrac{5}{\\alpha} = 3$이다.\n따라서 $\\alpha^2 - 2\\alpha - \\dfrac{5}{\\alpha} = (\\alpha^2 - 3\\alpha) + \\left(\\alpha - \\dfrac{5}{\\alpha}\\right) = 5 + 3 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근을 대입한 관계식을 전개식 및 분수식에 대입하여 식의 값을 구한다.",
    "level": "중",
    "primaryMethod": "근 대입 관계식에서 1-①은 $k^2-4k=7$을, 1-②는 $\\alpha^2-3\\alpha=5$와 $\\alpha-\\frac{5}{\\alpha}=3$을 사용한다.",
    "decisiveStep": "1-②에서 주어진 식을 $(\\alpha^2-3\\alpha)+(\\alpha-\\frac{5}{\\alpha})$로 쪼개어 대입하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해의 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "수준별 한 근 대입 식의 값 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x^2-4x-7=0 근 k / x^2-3x-5=0 근 α"
          }
        ],
        "goal": [
          {
            "term": "(k-2)^2-5 / α^2-2α-5/α"
          }
        ],
        "method": [
          {
            "term": "관계식 대입"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "황금비와 정오각형 대각선 길이 (수준별)",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "근의 공식",
      "서술형"
    ],
    "content": "【서답형 2】 [서술형]<br><br><b>【수준별 2-①】</b> (4점)<br>선분 $\\mathrm{AB}$ 위의 점 $\\mathrm{C}$에 대하여 $\\overline{\\mathrm{AC}} > \\overline{\\mathrm{BC}}$이고 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = \\overline{\\mathrm{AC}} : \\overline{\\mathrm{BC}}$가 성립한다. $\\overline{\\mathrm{AB}} = 4$일 때, $\\overline{\\mathrm{AC}}$의 길이를 구하시오.<br><br><b>【수준별 2-②】</b> (5점)<br>한 변의 길이가 $4\\text{ cm}$인 정오각형의 한 대각선의 길이를 구하시오.",
    "choices": [],
    "answer": "① $-2 + 2\\sqrt{5}$; ② $(2 + 2\\sqrt{5})\\text{ cm}$",
    "solution": "【수준별 2-①】 $\\overline{\\mathrm{AC}} = x$라 하면 $\\overline{\\mathrm{BC}} = 4 - x$이다.\n$4 : x = x : (4 - x)$에서 $x^2 = 4(4 - x)$, 즉 $x^2 + 4x - 16 = 0$이다.\n근의 공식을 쓰면 $x = -2 \\pm \\sqrt{4 + 16} = -2 \\pm 2\\sqrt{5}$이고 $x > 0$이므로 $\\overline{\\mathrm{AC}} = -2 + 2\\sqrt{5}$이다.\n\n【수준별 2-②】 정오각형 $\\mathrm{ABCDE}$에서 대각선 $\\mathrm{AC}$와 $\\mathrm{BE}$의 교점을 $\\mathrm{P}$라 하고 대각선의 길이를 $d\\text{ cm}$라 하자.\n$\\angle PBC=72^\\circ$, $\\angle BCP=36^\\circ$, $\\angle CPB=72^\\circ$이므로 $CP=BC=4$이다. 또 $\\angle BAP=\\angle ABP=36^\\circ$이므로 $AP=PB=d-4$이다. $\\triangle ABC\\sim\\triangle APB$ (AA 닮음)이므로\n$d : 4 = 4 : (d - 4) \\implies d^2 - 4d - 16 = 0$\n$d = 2 \\pm \\sqrt{4 + 16} = 2 \\pm 2\\sqrt{5}$이고 $d > 4$이므로 구하는 대각선의 길이는 $(2 + 2\\sqrt{5})\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "황금비 선분 AB-C와 대각선이 그어진 정오각형 작도 엔진 연동 대기",
      "diagramType": "golden_ratio_segment_and_pentagon",
      "elements": [
        "선분 AB 위의 점 C",
        "정오각형 ABCDE와 대각선 AC, BE"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 비례식과 정오각형 대각선 닮음을 이차방정식으로 세워 근의 공식으로 길이를 구한다.",
    "level": "상",
    "primaryMethod": "비례식과 닮음비로 이차방정식을 세우고 근의 공식과 양수·길이 조건으로 해를 고른다.",
    "decisiveStep": "2-②에서 대각선 교점 $\\mathrm{P}$를 잡아 $\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{APB}$ 비례식을 세우는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "도형·닮음 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "황금비 선분 분할과 정오각형 대각선 길이"
    },
    "crossConceptKeys": [
      "M2-06-SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "AB=4, AB:AC=AC:BC / 한 변 4cm 정오각형"
          }
        ],
        "goal": [
          {
            "term": "AC 길이 / 대각선 길이"
          }
        ],
        "method": [
          {
            "term": "비례식·근의 공식"
          }
        ],
        "condition": [
          {
            "term": "길이 양수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "조건이 주어진 이차함수 식 구하기 (수준별)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "서술형"
    ],
    "content": "【서답형 3】 [서술형]<br><br><b>【수준별 3-①】</b> (4점)<br>꼭짓점의 좌표가 $(2, -6)$이고 점 $(4, 2)$를 지나는 이차함수의 식을 $y = a(x - p)^2 + q$라 할 때, 상수 $a, p, q$에 대하여 $a + p + q$의 값을 구하시오.<br><br><b>【수준별 3-②】</b> (5점)<br>이차함수 $y = \\dfrac{1}{2}(x - p)^2 + q$의 그래프의 축의 방정식이 $x = 4$이고, 꼭짓점이 직선 $y = 2x - 3$ 위에 있을 때, 상수 $p, q$에 대하여 $p + q$의 값을 구하시오.",
    "choices": [],
    "answer": "① $-2$; ② $9$",
    "solution": "【수준별 3-①】 꼭짓점이 $(2, -6)$이므로 $p = 2$, $q = -6$이고 식은 $y = a(x - 2)^2 - 6$이다.\n점 $(4, 2)$를 대입하면 $2 = a(4 - 2)^2 - 6 \\implies 4a = 8 \\implies a = 2$이다.\n따라서 $a + p + q = 2 + 2 + (-6) = -2$이다.\n\n【수준별 3-②】 축의 방정식이 $x = 4$이므로 $p = 4$이다.\n꼭짓점 $(4, q)$가 직선 $y = 2x - 3$ 위에 있으므로 대입하면 $q = 2 \\cdot 4 - 3 = 5$이다.\n따라서 $p + q = 4 + 5 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 식에서 꼭짓점·축의 방정식·지나는 점 조건을 차례로 적용한다.",
    "level": "중",
    "primaryMethod": "3-①은 표준형에 점을 대입해 $a$를 구하고, 3-②는 축 $p=4$를 직선에 대입해 $q$를 구한다.",
    "decisiveStep": "3-①에서 $q=-6$의 부호와 3-②에서 $(4, q)$를 직선에 대입하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "꼭짓점과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "수준별 이차함수 표준형 계수 결정 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (2,-6), 점 (4,2) / 축 x=4, 직선 y=2x-3 위 꼭짓점"
          }
        ],
        "goal": [
          {
            "term": "a+p+q / p+q"
          }
        ],
        "method": [
          {
            "term": "표준형 대입"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프와 도형의 넓이 (수준별)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "도형의 넓이",
      "서술형"
    ],
    "content": "【서답형 4】 [서술형]<br><br><b>【수준별 4-①】</b> (4점)<br>아래 그림과 같은 이차함수 $y = x^2 - 4x + 3$의 그래프에서 꼭짓점을 $\\mathrm{A}$, 그래프의 축과 $x$축의 교점을 $\\mathrm{B}$, 그래프와 $y$축의 교점을 $\\mathrm{C}$라 할 때, 사다리꼴 $\\mathrm{ABOC}$의 넓이를 구하시오. (단, $\\mathrm{O}$는 원점이다.)<br><img src=\"assets/images/21_매산중_1학기_기말_중3_유사2/q24-a-problem.svg\" alt=\"수준별 4-①: 포물선의 꼭짓점 A, 축과 가로축의 교점 B, 세로축 교점 C, 원점 O로 이루어진 사다리꼴.\" data-scale=\"62\"><br><br><b>【수준별 4-②】</b> (5점)<br>아래 그림은 이차함수 $y = \\dfrac{1}{3}x^2 - n$ ($n > 0$)의 그래프이다. $x$축과의 교점을 $\\mathrm{A, B}$라 하고, 꼭짓점을 $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$가 정삼각형이 되도록 하는 $n$의 값을 구하시오.<br><img src=\"assets/images/21_매산중_1학기_기말_중3_유사2/q24-b-problem.svg\" alt=\"수준별 4-②: 포물선의 두 가로축 교점 A와 B, 꼭짓점 C로 이루어진 삼각형.\" data-scale=\"62\"><br>",
    "choices": [],
    "answer": "① $4$; ② $9$",
    "solution": "【수준별 4-①】 $y = x^2 - 4x + 3 = (x - 2)^2 - 1$이므로 꼭짓점은 $\\mathrm{A}(2, -1)$, 축과 $x$축의 교점은 $\\mathrm{B}(2, 0)$, $y$축과의 교점은 $\\mathrm{C}(0, 3)$이다.\n사다리꼴 $\\mathrm{ABOC}$에서 $\\overline{\\mathrm{AB}} = 1$, $\\overline{\\mathrm{OC}} = 3$, 높이 $\\overline{\\mathrm{OB}} = 2$이므로 넓이는\n$\\dfrac{1}{2} \\times (1 + 3) \\times 2 = 4$이다.\n\n【수준별 4-②】 $y = 0$을 대입하면 $\\dfrac{1}{3}x^2 - n = 0 \\implies x^2 = 3n \\implies x = \\pm\\sqrt{3n}$이다.\n따라서 $\\overline{\\mathrm{AB}} = 2\\sqrt{3n}$이고, 꼭짓점 $\\mathrm{C}(0, -n)$까지의 높이 $\\overline{\\mathrm{OC}} = n$이다.\n$\\triangle\\mathrm{ABC}$가 정삼각형이므로 높이 공식에 의하여\n$n = \\dfrac{\\sqrt{3}}{2} \\times 2\\sqrt{3n} = 3\\sqrt{n}$\n양변을 제곱하면 $n^2 = 9n$이고 $n > 0$이므로 $n = 9$이다.",
    "layoutForce": "subjective-2up",
    "questionPlan": {"status":"ATTACHED","capability":"multi-curve-figure-v1","paths":["archive/tools/geometry-equation/production/plans/21_매산중_1학기_기말_중3_유사2/q24-a-problem.plan.json","archive/tools/geometry-equation/production/plans/21_매산중_1학기_기말_중3_유사2/q24-b-problem.plan.json"],"reason":"두 수준별 문항의 독립 원문 위치에 연결된 공식 SVG"},
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 꼭짓점·절편 좌표를 구해 사다리꼴 넓이 및 정삼각형 조건을 방정식으로 푼다.",
    "level": "상",
    "primaryMethod": "4-①은 세 점 좌표로 사다리꼴 길이를 구하고, 4-②는 정삼각형 높이 관계식 $n=3\\sqrt{n}$을 푼다.",
    "decisiveStep": "4-②에서 $\\overline{\\mathrm{AB}}=2\\sqrt{3n}$과 정삼각형 높이 $\\frac{\\sqrt{3}}{2}\\overline{\\mathrm{AB}}=n$을 등치시키는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 그래프 위 사다리꼴 넓이와 정삼각형 조건"
    },
    "crossConceptKeys": [
      "M3-01-RADICAL",
      "M2-06-TRIANGLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_MS_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=x^2-4x+3, A, B, O, C / y=(1/3)x^2-n, 정삼각형 ABC"
          }
        ],
        "goal": [
          {
            "term": "사다리꼴 ABOC 넓이 / 상수 n"
          }
        ],
        "method": [
          {
            "term": "표준형·절편·정삼각형 높이"
          }
        ],
        "condition": [
          {
            "term": "n>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
