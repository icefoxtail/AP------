/* 2021학년도 왕운중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "21_왕운중_1학기_기말_중3_유사2";
window.examDisplayTitle = "21_왕운중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "21_왕운중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/21_왕운중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "문장 상황의 이차함수 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은? [3점]",
    "choices": [
      "한 개에 $x$원인 지우개 $3$개의 값 $y$원",
      "윗변의 길이가 $x\\text{ cm}$, 아랫변의 길이가 $(x + 4)\\text{ cm}$, 높이가 $x\\text{ cm}$인 사다리꼴의 넓이 $y\\text{ cm}^2$",
      "반지름의 길이가 $x\\text{ cm}$인 원의 둘레의 길이 $y\\text{ cm}$",
      "한 모서리의 길이가 $x\\text{ cm}$인 정육면체의 부피 $y\\text{ cm}^3$",
      "넓이가 $30\\text{ cm}^2$이고 가로의 길이가 $x\\text{ cm}$인 직사각형의 세로의 길이 $y\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "각 상황을 $x, y$의 관계식으로 나타내면\n① $y = 3x$ (일차함수)\n② $y = \\dfrac{1}{2}\\{x + (x + 4)\\}x = x^2 + 2x$ (이차함수)\n③ $y = 2\\pi x$ (일차함수)\n④ $y = x^3$ (삼차함수)\n⑤ $y = \\dfrac{30}{x}$ (분모에 $x$가 있으므로 이차함수가 아니다.)\n따라서 이차함수인 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "각 문장을 관계식으로 세워 $x$의 이차식 $y=ax^2+bx+c\\ (a\\ne 0)$가 되는 것을 고른다.",
    "level": "하",
    "primaryMethod": "다섯 문장을 $y$와 $x$의 식으로 세워 이차함수가 되는 것을 찾는다.",
    "decisiveStep": "사다리꼴의 넓이 식 $\\frac{1}{2}(2x+4)x=x^2+2x$가 이차함수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "문장 상황 중 이차함수인 것 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 문장 상황"
          }
        ],
        "goal": [
          {
            "term": "이차함수인 것"
          }
        ],
        "method": [
          {
            "term": "관계식 세우기"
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
    "conceptClusterKey": "함숫값 조건을 만족하는 정수 해 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "함숫값"
    ],
    "content": "이차함수 $f(x) = 3x^2 - 7x - 1$에서 $f(a) = 5$일 때, 정수 $a$의 값은? [3점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$f(a) = 3a^2 - 7a - 1 = 5$이므로\n$3a^2 - 7a - 6 = (3a + 2)(a - 3) = 0$\n따라서 $a = -\\dfrac{2}{3}$ 또는 $a = 3$이고, $a$는 정수이므로 $a = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "$f(a)=5$를 대입해 이차방정식을 인수분해하고 정수 조건에 맞는 해를 고른다.",
    "level": "하",
    "primaryMethod": "$3a^2-7a-6=0$을 인수분해하여 두 근 중 정수인 것을 선택한다.",
    "decisiveStep": "$(3a+2)(a-3)=0$에서 분수 근을 제외하고 정수 $a=3$을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "함숫값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 함숫값 방정식의 정수 해 구하기"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=3x^2-7x-1, f(a)=5"
          }
        ],
        "goal": [
          {
            "term": "정수 a"
          }
        ],
        "method": [
          {
            "term": "대입·인수분해"
          }
        ],
        "condition": [
          {
            "term": "a 정수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 공식의 진위 판별",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "다항식"
    ],
    "content": "다음 중 인수분해가 옳지 **않은** 것은? [3점]",
    "choices": [
      "$x^2 - 16y^2 = (x + 4y)(x - 4y)$",
      "$3x^2 - 5x - 2 = (3x + 1)(x - 2)$",
      "$x^2 + xy - 2x - 2y = (x - 2)(x + y)$",
      "$4x^2 + 12x + 9 = (2x + 3)^2$",
      "$6x^2 - x - 12 = (2x + 3)(3x - 4)$"
    ],
    "answer": "⑤",
    "solution": "각 선지의 우변을 전개하면\n① $(x + 4y)(x - 4y) = x^2 - 16y^2$ (참)\n② $(3x + 1)(x - 2) = 3x^2 - 5x - 2$ (참)\n③ $(x - 2)(x + y) = x^2 + xy - 2x - 2y$ (참)\n④ $(2x + 3)^2 = 4x^2 + 12x + 9$ (참)\n⑤ $(2x + 3)(3x - 4) = 6x^2 + x - 12 \\ne 6x^2 - x - 12$ (거짓)\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변을 전개해 일차항의 부호까지 좌변과 일치하는지 확인한다.",
    "level": "하",
    "primaryMethod": "각 선지의 우변을 전개하여 좌변의 계수와 부호를 비교한다.",
    "decisiveStep": "⑤에서 일차항이 $-8x+9x=+x$가 되어 좌변의 $-x$와 부호가 반대임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수분해 등식 중 옳지 않은 것 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 인수분해 등식"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 등식"
          }
        ],
        "method": [
          {
            "term": "전개 비교"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수를 이용한 이차식의 미정계수",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "공통인수"
    ],
    "content": "다항식 $3x + 2$가 두 이차식 $9x^2 - a$와 $3x^2 + bx - 10$의 공통인수일 때, 상수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-17$",
      "$-9$",
      "$-5$",
      "$9$",
      "$17$"
    ],
    "answer": "②",
    "solution": "$9x^2 - a$가 $3x + 2$를 인수로 가지므로 합차 공식에 의하여\n$9x^2 - a = (3x + 2)(3x - 2) = 9x^2 - 4 \\implies a = 4$\n또 $3x^2 + bx - 10$이 $3x + 2$를 인수로 가지므로 상수항이 $-10$이 되려면\n$3x^2 + bx - 10 = (3x + 2)(x - 5) = 3x^2 - 13x - 10 \\implies b = -13$\n따라서 $a + b = 4 + (-13) = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 공통인수 $3x+2$로부터 두 다항식의 나머지 인수를 각각 결정해 $a, b$를 구한다.",
    "level": "중",
    "primaryMethod": "합차 공식과 상수항 나눗셈으로 두 다항식의 인수분해를 완성해 $a, b$를 구한다.",
    "decisiveStep": "두 번째 다항식의 나머지 인수가 $x-5$임을 상수항 $-10\\div 2=-5$로 찾는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "공통인수와 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 다항식의 공통인수를 이용한 미정계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "공통인수 3x+2, 두 다항식 9x^2-a, 3x^2+bx-10"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "인수분해 역추적"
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
    "conceptClusterKey": "y=a(x-p)^2 그래프의 성질",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "평행이동"
    ],
    "content": "이차함수 $y = \\dfrac{2}{3}(x - 4)^2$의 그래프에 대한 설명으로 **옳은** 것은? [3점]",
    "choices": [
      "꼭짓점의 좌표는 $(-4, 0)$이다.",
      "위로 볼록한 포물선이다.",
      "$x < 4$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "$y = \\dfrac{2}{3}x^2$의 그래프를 $x$축의 방향으로 $-4$만큼 평행이동한 것이다.",
      "$y$축과 점 $(0, 4)$에서 만난다."
    ],
    "answer": "③",
    "solution": "① 꼭짓점의 좌표는 $(4, 0)$이다. (거짓)\n② $\\dfrac{2}{3} > 0$이므로 아래로 볼록한 포물선이다. (거짓)\n③ 아래로 볼록하고 축이 $x = 4$이므로 $x < 4$일 때 $x$가 증가하면 $y$는 감소한다. (참)\n④ $y = \\dfrac{2}{3}x^2$의 그래프를 $x$축의 방향으로 $+4$만큼 평행이동한 것이다. (거짓)\n⑤ $x = 0$일 때 $y = \\dfrac{2}{3}(-4)^2 = \\dfrac{32}{3}$이므로 점 $\\left(0, \\dfrac{32}{3}\\right)$에서 만난다. (거짓)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "표준형 $y=a(x-p)^2$의 꼭짓점, 볼록 방향, 증감 구간, 평행이동, $y$절편을 판별한다.",
    "level": "하",
    "primaryMethod": "$a=\\frac{2}{3}>0$과 $p=4$를 이용해 각 선지의 참·거짓을 확인한다.",
    "decisiveStep": "아래로 볼록일 때 축 $x=4$의 왼쪽($x<4$)에서 감소함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "표준형 y=a(x-p)^2 그래프 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(2/3)(x-4)^2"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동하여 포갤 수 있는 이차함수",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "이차함수 그래프"
    ],
    "content": "다음 중 이차함수 $y = -\\dfrac{1}{2}x^2 + 3$의 그래프를 평행이동하여 완전히 포갤 수 **있는** 것은? [4점]",
    "choices": [
      "$y = \\dfrac{1}{2}x^2 - 3$",
      "$y = -2(x + 1)^2 + 3$",
      "$y = 2x^2 + 3$",
      "$y = -\\dfrac{1}{2}x^2 + 2x - 1$",
      "$y = \\dfrac{1}{2}(x - 2)^2$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = ax^2 + bx + c$의 그래프를 평행이동하여 완전히 포개려면 $x^2$의 계수 $a$가 같아야 한다.\n주어진 식의 $x^2$의 계수는 $-\\dfrac{1}{2}$이므로 $x^2$의 계수가 $-\\dfrac{1}{2}$인 ④ $y = -\\dfrac{1}{2}x^2 + 2x - 1$만 평행이동하여 포갤 수 있다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동만 허용되므로 부호와 절댓값이 모두 일치하는 $x^2$ 계수 $-\\frac{1}{2}$을 찾는다.",
    "level": "하",
    "primaryMethod": "각 식의 이차항 계수를 확인해 $-\\frac{1}{2}$과 부호·절댓값이 모두 같은 것을 고른다.",
    "decisiveStep": "부호가 반대인 $\\frac{1}{2}$(대칭이동 필요)을 제외하고 $-\\frac{1}{2}$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "평행이동과 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동하여 포갤 수 있는 이차함수 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-(1/2)x^2+3"
          }
        ],
        "goal": [
          {
            "term": "평행이동해 포갤 수 있는 식"
          }
        ],
        "method": [
          {
            "term": "이차항 계수 비교"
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
    "conceptClusterKey": "제곱근을 이용한 풀이와 두 근의 제곱의 합",
    "category": "이차방정식",
    "tags": [
      "제곱근",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $3(x - 2)^2 - 15 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha^2 + \\beta^2$의 값은? [4점]",
    "choices": [
      "$9$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$3(x - 2)^2 = 15$에서 $(x - 2)^2 = 5$이므로 $x - 2 = \\pm\\sqrt{5}$, 즉 두 근은 $2 + \\sqrt{5}$와 $2 - \\sqrt{5}$이다.\n따라서 $\\alpha^2 + \\beta^2 = (2 + \\sqrt{5})^2 + (2 - \\sqrt{5})^2 = (9 + 4\\sqrt{5}) + (9 - 4\\sqrt{5}) = 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 성질로 두 무리근을 구한 뒤 각각의 제곱을 전개하여 합한다.",
    "level": "중",
    "primaryMethod": "$(x-2)^2=5$에서 두 근 $2\\pm\\sqrt{5}$를 구해 제곱의 합을 계산한다.",
    "decisiveStep": "$(2+\\sqrt{5})^2+(2-\\sqrt{5})^2$에서 무리수 항 $\\pm 4\\sqrt{5}$가 소거됨을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "제곱근 이용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "제곱근 풀이 후 두 근의 제곱의 합"
    },
    "crossConceptKeys": [
      "M3-02-MULT_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3(x-2)^2-15=0"
          }
        ],
        "goal": [
          {
            "term": "α^2+β^2"
          }
        ],
        "method": [
          {
            "term": "제곱근·곱셈공식"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주사위 눈 조건과 중근의 경우의 수",
    "category": "이차방정식",
    "tags": [
      "중근",
      "경우의 수"
    ],
    "content": "한 개의 주사위를 두 번 던져서 처음에 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라 하자. 이차방정식 $x^2 - 2bx + 3a + b = 0$이 중근을 가질 경우의 수는? [4점]",
    "choices": [
      "$4$가지",
      "$3$가지",
      "$2$가지",
      "$1$가지",
      "$0$가지"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2 - 2bx + 3a + b = 0$이 중근을 가지려면 좌변이 완전제곱식 $(x - b)^2$이 되어야 하므로\n$3a + b = b^2 \\implies 3a = b^2 - b = b(b - 1)$\n$a, b$는 $1$부터 $6$까지의 자연수이므로 $b$에 값을 대입해 확인하면\n- $b = 1$: $3a = 0$ (불가)\n- $b = 2$: $3a = 2$ (불가)\n- $b = 3$: $3a = 6 \\implies a = 2$ (가능)\n- $b = 4$: $3a = 12 \\implies a = 4$ (가능)\n- $b = 5$: $3a = 20$ (불가)\n- $b = 6$: $3a = 30 \\implies a = 10$ (주사위 눈 범위 초과)\n따라서 구하는 순서쌍 $(a, b)$는 $(2, 3), (4, 4)$의 $2$가지이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건으로 얻은 부정방정식 $3a=b(b-1)$을 주사위 눈의 범위 $1\\le a,b\\le 6$ 안에서 푼다.",
    "level": "상",
    "primaryMethod": "완전제곱식 조건 $3a+b=b^2$을 세우고 $b=1\\sim 6$을 대입해 $1\\le a\\le 6$인 자연수 쌍을 찾는다.",
    "decisiveStep": "$b=6$일 때 $a=10$이 되어 주사위 눈의 범위($a\\le 6$)를 벗어남을 걸러내는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 개수·판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "주사위 두 번 던지기 중근 조건 경우의 수"
    },
    "crossConceptKeys": [
      "M2-07-PROBABILITY"
    ],
    "conditionKeys": [
      "COND_NATURAL",
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위 눈 a, b, x^2-2bx+3a+b=0 중근"
          }
        ],
        "goal": [
          {
            "term": "경우의 수"
          }
        ],
        "method": [
          {
            "term": "중근 조건·자연수 쌍 나열"
          }
        ],
        "condition": [
          {
            "term": "1≤a,b≤6"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 사이에 위치하는 이차함수",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 폭"
    ],
    "content": "다음 이차함수의 그래프 중 **위로 볼록**하고 두 이차함수 $y = -\\dfrac{1}{3}x^2$, $y = -\\dfrac{3}{2}x^2$의 그래프 사이에 있는 것은? [4점]",
    "choices": [
      "$y = -\\dfrac{4}{5}x^2$",
      "$y = -\\dfrac{1}{4}x^2$",
      "$y = -2x^2$",
      "$y = \\dfrac{1}{2}x^2$",
      "$y = \\dfrac{4}{5}x^2$"
    ],
    "answer": "①",
    "solution": "위로 볼록하려면 $x^2$의 계수 $a < 0$이어야 한다.\n두 그래프 $y = -\\dfrac{1}{3}x^2$과 $y = -\\dfrac{3}{2}x^2$ 사이에 있으려면\n$-\\dfrac{3}{2} < a < -\\dfrac{1}{3}$, 즉 $\\dfrac{1}{3} < |a| < \\dfrac{3}{2}$이어야 한다.\n보기 중 이를 만족하는 것은 $a = -\\dfrac{4}{5}$인 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수 구간 $-\\frac{3}{2} < a < -\\frac{1}{3}$에 속하는 식을 찾는다.",
    "level": "중",
    "primaryMethod": "위로 볼록($a<0$)이면서 $\\frac{1}{3}<|a|<\\frac{3}{2}$을 만족하는 식을 고른다.",
    "decisiveStep": "음수의 대소 비교에서 $-\\frac{3}{2}<-\\frac{4}{5}<-\\frac{1}{3}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록한 두 포물선 사이에 있는 그래프 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-(1/3)x^2, y=-(3/2)x^2"
          }
        ],
        "goal": [
          {
            "term": "두 그래프 사이에 있는 식"
          }
        ],
        "method": [
          {
            "term": "계수 범위 비교"
          }
        ],
        "condition": [
          {
            "term": "위로 볼록"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭과 함숫값을 이용한 계수 계산",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "대칭이동"
    ],
    "content": "이차함수 $y = \\dfrac{4}{3}x^2$의 그래프가 점 $(-3, a)$를 지나고, 이차함수 $y = bx^2$의 그래프와 $x$축에 대하여 서로 대칭일 때, $a + 3b$의 값은? (단, $b$는 상수이다.) [4점]",
    "choices": [
      "$16$",
      "$8$",
      "$4$",
      "$-8$",
      "$-16$"
    ],
    "answer": "②",
    "solution": "점 $(-3, a)$를 $y = \\dfrac{4}{3}x^2$에 대입하면 $a = \\dfrac{4}{3}(-3)^2 = 12$이다.\n또 $y = \\dfrac{4}{3}x^2$과 $y = bx^2$이 $x$축에 대하여 대칭이므로 $b = -\\dfrac{4}{3}$이다.\n따라서 $a + 3b = 12 + 3\\left(-\\dfrac{4}{3}\\right) = 12 - 4 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 대입으로 $a$를 구하고 $x$축 대칭으로 $b$를 구해 $a+3b$를 계산한다.",
    "level": "하",
    "primaryMethod": "$(-3, a)$를 대입해 $a=12$를 구하고 $x$축 대칭 성질로 $b=-\\frac{4}{3}$을 구한다.",
    "decisiveStep": "$x$축 대칭일 때 $b=-\\frac{4}{3}$임을 적용해 $a+3b=8$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지나는 점과 x축 대칭 조건을 이용한 계수 연산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(4/3)x^2, 점 (-3,a), x축 대칭 y=bx^2"
          }
        ],
        "goal": [
          {
            "term": "a+3b"
          }
        ],
        "method": [
          {
            "term": "대입·대칭성"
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
    "conceptClusterKey": "분수 계수 이차방정식의 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "복잡한 이차방정식"
    ],
    "content": "이차방정식 $\\dfrac{1}{2}x(x + 2) = \\dfrac{3}{5}$의 두 근의 차는? [4점]",
    "choices": [
      "$\\dfrac{\\sqrt{55}}{10}$",
      "$\\dfrac{2\\sqrt{11}}{5}$",
      "$\\dfrac{\\sqrt{55}}{5}$",
      "$2$",
      "$\\dfrac{2\\sqrt{55}}{5}$"
    ],
    "answer": "⑤",
    "solution": "양변에 $10$을 곱하면 $5x(x + 2) = 6 \\implies 5x^2 + 10x - 6 = 0$이다.\n근의 공식을 적용하면\n$x = \\dfrac{-10 \\pm \\sqrt{10^2 - 4 \\cdot 5 \\cdot (-6)}}{2 \\cdot 5} = \\dfrac{-10 \\pm \\sqrt{220}}{10} = \\dfrac{-10 \\pm 2\\sqrt{55}}{10} = \\dfrac{-5 \\pm \\sqrt{55}}{5}$\n따라서 두 근의 차는\n$\\dfrac{-5 + \\sqrt{55}}{5} - \\dfrac{-5 - \\sqrt{55}}{5} = \\dfrac{2\\sqrt{55}}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 없앤 뒤 근의 공식으로 무리근을 구하고 큰 근에서 작은 근을 뺀다.",
    "level": "중",
    "primaryMethod": "양변에 $10$을 곱해 $5x^2+10x-6=0$을 얻고 근의 공식으로 두 근의 차를 구한다.",
    "decisiveStep": "근의 공식 결과 약분 후 두 근의 차가 $\\frac{2\\sqrt{55}}{5}$임을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "복잡한 이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분수 이차방정식의 두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(1/2)x(x+2)=3/5"
          }
        ],
        "goal": [
          {
            "term": "두 근의 차"
          }
        ],
        "method": [
          {
            "term": "정수화·근의 공식"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "일차함수가 지나는 점과 사분면 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "일차함수"
    ],
    "content": "일차함수 $y = ax - 4$의 그래프가 점 $(a - 1, 2a^2 - 6)$을 지나고 제$2$사분면을 지나지 않을 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "일차함수 $y = ax - 4$의 그래프가 점 $(a - 1, 2a^2 - 6)$을 지나므로 대입하면\n$2a^2 - 6 = a(a - 1) - 4 \\implies 2a^2 - 6 = a^2 - a - 4 \\implies a^2 + a - 2 = 0$\n$(a + 2)(a - 1) = 0$이므로 $a = -2$ 또는 $a = 1$이다.\n한편 $y = ax - 4$는 $y$절편이 $-4 < 0$이므로 제$2$사분면을 지나지 않으려면 기울기 $a > 0$이어야 한다.\n따라서 $a = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 대입으로 얻은 이차방정식의 두 해 중 제$2$사분면을 지나지 않는 기울기 조건으로 하나를 선택한다.",
    "level": "상",
    "primaryMethod": "점 좌표를 대입해 $a^2+a-2=0$을 풀고 $y$절편 $-4$에서 제$2$사분면을 지나지 않는 $a>0$을 고른다.",
    "decisiveStep": "$y$절편이 음수일 때 제$2$사분면을 지나지 않기 위한 기울기 조건 $a>0$을 판단하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "근의 조건과 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차함수 사분면 조건과 이차방정식 해 선택"
    },
    "crossConceptKeys": [
      "M2-03-LINEAR_FUNC"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax-4, 점 (a-1, 2a^2-6), 제2사분면 미통과"
          }
        ],
        "goal": [
          {
            "term": "상수 a"
          }
        ],
        "method": [
          {
            "term": "대입·인수분해·기울기 부호"
          }
        ],
        "condition": [
          {
            "term": "a>0"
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
    "conceptClusterKey": "표준형 이차함수의 증가 구간",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "증가와 감소"
    ],
    "content": "이차함수 $y = \\dfrac{3}{4}\\left(x + \\dfrac{2}{3}\\right)^2 - 5$의 그래프에서 $x$의 값이 증가할 때 $y$의 값도 증가하는 $x$의 값의 범위는? [4점]",
    "choices": [
      "$x > 0$",
      "$x < -\\dfrac{2}{3}$",
      "$x > \\dfrac{2}{3}$",
      "$x > -\\dfrac{2}{3}$",
      "$x > -5$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = \\dfrac{3}{4}\\left(x + \\dfrac{2}{3}\\right)^2 - 5$는 $\\dfrac{3}{4} > 0$이므로 아래로 볼록하고 축의 방정식은 $x = -\\dfrac{2}{3}$이다.\n따라서 $x$의 값이 증가할 때 $y$의 값도 증가하는 $x$의 값의 범위는 $x > -\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/21_왕운중_1학기_기말_중3_유사2/q13-solution.plan.json"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "볼록 방향과 축의 방정식을 읽어 증가 구간을 찾는다.",
    "level": "하",
    "primaryMethod": "축 $x=-\\frac{2}{3}$과 아래로 볼록 조건에서 증가 구간 $x>-\\frac{2}{3}$을 구한다.",
    "decisiveStep": "꼭짓점 $x$좌표 부호 $-\\frac{2}{3}$과 증가 구간 방향($>$)을 정확히 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "증가·감소 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분수 꼭짓점 이차함수의 증가 구간"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(3/4)(x+2/3)^2-5"
          }
        ],
        "goal": [
          {
            "term": "증가하는 x의 범위"
          }
        ],
        "method": [
          {
            "term": "축과 볼록 방향"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/21_왕운중_1학기_기말_중3_유사2/q13-solution.svg",
    "solutionImageAlt": "꼭짓점의 가로 위치는 -2/3이고, 그 오른쪽의 증가 구간을 초록색으로 강조한다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "대칭축 오른쪽에서 x가 늘어날수록 함수값도 커진다."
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
    "conceptClusterKey": "그래프에서 표준형 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "꼭짓점"
    ],
    "content": "꼭짓점이 점 $(-2, 0)$이고 점 $(0, 8)$을 지나는 이차함수의 그래프의 식이 $y = a(x + p)^2$일 때, 상수 $a, p$에 대하여 $a + p$의 값은? [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "꼭짓점이 $(-2, 0)$이므로 $y = a(x + 2)^2$, 즉 $p = 2$이다.\n점 $(0, 8)$을 지나므로 $8 = a(0 + 2)^2 = 4a \\implies a = 2$이다.\n따라서 $a + p = 2 + 2 = 4$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "꼭짓점 (-2,0)에서 x축에 접하고 (0,8)을 지나는 아래로 볼록 포물선 작도 엔진 연동 대기",
      "diagramType": "parabola_tangent_xaxis",
      "elements": [
        "x축, y축, 원점 O",
        "꼭짓점 (-2,0), y축 교점 (0,8)",
        "아래로 볼록 포물선"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 꼭짓점과 $y$절편을 읽어 $p$와 $a$를 구한다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(-2, 0)$으로 $p=2$를 정하고 $(0, 8)$을 대입해 $a=2$를 구한다.",
    "decisiveStep": "$y=a(x+p)^2$의 부호에 주의해 $p=2$로 정확히 읽는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "꼭짓점과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축에 접하는 포물선 그래프에서 계수 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (-2,0), 점 (0,8), y=a(x+p)^2"
          }
        ],
        "goal": [
          {
            "term": "a+p"
          }
        ],
        "method": [
          {
            "term": "꼭짓점·y절편 대입"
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
    "conceptClusterKey": "평행이동 거리의 역추적",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "꼭짓점"
    ],
    "content": "이차함수 $y = a(x + 3)^2 - 2$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $-5$만큼 평행이동하였더니 이차함수 $y = 3(x - 1)^2 + q$의 그래프와 일치하였다. 상수 $a, p, q$에 대하여 $a + p + q$의 값은? [5점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "③",
    "solution": "평행이동하여 두 그래프가 일치하므로 이차항의 계수는 같아야 한다. 즉, $a = 3$이다.\n$y = 3(x + 3)^2 - 2$의 꼭짓점 $(-3, -2)$를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $-5$만큼 평행이동하면 $(-3 + p, -7)$이다.\n이는 $y = 3(x - 1)^2 + q$의 꼭짓점 $(1, q)$와 같으므로\n$-3 + p = 1 \\implies p = 4$, $q = -7$이다.\n따라서 $a + p + q = 3 + 4 + (-7) = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 전후의 꼭짓점 좌표와 이차항 계수를 비교해 $a, p, q$를 구한다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(-3, -2)$의 평행이동 결과 $(-3+p, -7)$을 $(1, q)$와 같다고 놓는다.",
    "decisiveStep": "$x$축 평행이동량 $p$를 $-3+p=1$로 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동 결과 식으로부터 이동 거리와 계수 역추적"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=a(x+3)^2-2, 평행이동 (p, -5), y=3(x-1)^2+q"
          }
        ],
        "goal": [
          {
            "term": "a+p+q"
          }
        ],
        "method": [
          {
            "term": "꼭짓점 이동 비교"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근으로 계수 복원 후 계수 반전 방정식 풀기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "계수 비교"
    ],
    "content": "이차방정식 $x^2 + ax + b = 0$의 두 근이 $x = -2$ 또는 $x = 3$일 때, 이차방정식 $bx^2 + ax + 1 = 0$의 두 근의 차는? [5점]",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{7}{6}$"
    ],
    "answer": "④",
    "solution": "두 근이 $-2, 3$이고 $x^2$의 계수가 $1$인 이차방정식은\n$(x + 2)(x - 3) = x^2 - x - 6 = 0$\n계수를 비교하면 $a = -1$, $b = -6$이다.\n이를 $bx^2 + ax + 1 = 0$에 대입하면 $-6x^2 - x + 1 = 0$, 즉 $6x^2 + x - 1 = 0$이다.\n$(3x - 1)(2x + 1) = 0$이므로 두 근은 $x = \\dfrac{1}{3}$ 또는 $x = -\\dfrac{1}{2}$이다.\n따라서 두 근의 차는 $\\dfrac{1}{3} - \\left(-\\dfrac{1}{2}\\right) = \\dfrac{5}{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근으로 계수 $a, b$를 복원한 뒤 새 방정식을 인수분해하여 두 근의 차를 구한다.",
    "level": "중",
    "primaryMethod": "$(x+2)(x-3)=0$으로 $a=-1, b=-6$을 구해 $6x^2+x-1=0$을 푼다.",
    "decisiveStep": "음수 근 $-\\frac{1}{2}$을 빼어 $\\frac{1}{3}+\\frac{1}{2}=\\frac{5}{6}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근으로 계수 복원 후 계수 반전 방정식의 두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+ax+b=0의 두 근 -2, 3"
          }
        ],
        "goal": [
          {
            "term": "bx^2+ax+1=0의 두 근의 차"
          }
        ],
        "method": [
          {
            "term": "방정식 복원·인수분해"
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
    "conceptClusterKey": "그래프의 볼록 방향과 폭에 따른 이차항 계수",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 폭"
    ],
    "content": "㉠은 이차함수 $y = ax^2$ ($a > 0$)의 그래프이고, ㉡은 꼭짓점이 원점이며 ㉠보다 폭이 좁고 위로 볼록한 포물선이다. 다음 중 ㉡의 그래프로 적당한 것은? (단, $a$는 상수이다.) [5점]",
    "choices": [
      "$y = 3ax^2$",
      "$y = \\dfrac{1}{3}ax^2$",
      "$y = -3ax^2$",
      "$y = -ax^2$",
      "$y = -\\dfrac{1}{3}ax^2$"
    ],
    "answer": "③",
    "solution": "㉠의 그래프 $y = ax^2$ ($a > 0$)은 아래로 볼록하므로 ㉡이 위로 볼록하려면 $x^2$의 계수가 음수여야 한다.\n또한 ㉡이 ㉠보다 폭이 좁으려면 $x^2$ 계수의 절댓값이 $a$보다 커야 한다.\n따라서 계수가 음수이고 그 절댓값이 $a$보다 큰 ③ $y = -3ax^2$이 ㉡의 그래프로 적당하다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "아래로 볼록하고 폭이 넓은 포물선 ㉠과 위로 볼록하고 폭이 좁은 포물선 ㉡ 작도 엔진 연동 대기",
      "diagramType": "two_origin_parabolas_comparison",
      "elements": [
        "x축, y축, 원점 O",
        "㉠ 아래로 볼록·넓은 포물선 y=ax^2",
        "㉡ 위로 볼록·좁은 포물선"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "볼록 방향이 반대이므로 부호가 반대가 되고, 폭이 더 좁으므로 절댓값이 더 큰 계수를 고른다.",
    "level": "중",
    "primaryMethod": "위로 볼록(음의 계수)이면서 ㉠보다 폭이 좁은($|k|>a$) 식을 선택한다.",
    "decisiveStep": "폭이 좁아지려면 절댓값이 $1$보다 큰 수를 곱해야 하므로 $-3a$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭과 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 포물선 그래프의 개형 비교로 식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "㉠ y=ax^2 (a>0), ㉡ 원점 꼭짓점·위로 볼록·폭 더 좁음"
          }
        ],
        "goal": [
          {
            "term": "㉡의 식"
          }
        ],
        "method": [
          {
            "term": "부호·절댓값 비교"
          }
        ],
        "condition": [
          {
            "term": "a>0"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정수 해를 갖도록 하는 두 자리 자연수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "제곱수 조건"
    ],
    "content": "이차방정식 $x^2 - 8x - 5k + 16 = 0$의 두 해가 모두 정수가 되도록 하는 두 자리의 자연수 $k$ 중 가장 작은 수와 가장 큰 수의 합은? [5점]",
    "choices": [
      "$65$",
      "$85$",
      "$90$",
      "$95$",
      "$100$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 8x + 16 = 5k \\implies (x - 4)^2 = 5k$이므로 $x = 4 \\pm \\sqrt{5k}$이다.\n두 해가 모두 정수가 되려면 $5k$가 $0$ 이상의 제곱수여야 하므로 자연수 $m$에 대하여 $k = 5m^2$ 꼴이어야 한다.\n$k$는 두 자리의 자연수($10 \\le 5m^2 \\le 99$)이므로 $2 \\le m^2 \\le 19$이고, 가능한 자연수 $m$은 $2, 3, 4$이다.\n따라서 가능한 $k$는 $20, 45, 80$이므로 가장 작은 수 $20$과 가장 큰 수 $80$의 합은 $20 + 80 = 100$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식으로 변형해 $\\sqrt{5k}$가 정수가 되는 $k=5m^2$ 꼴 중 두 자리 자연수를 모두 찾는다.",
    "level": "상",
    "primaryMethod": "$(x-4)^2=5k$에서 $5k$가 제곱수가 되는 $k=5m^2$ 중 $10\\le k\\le 99$인 최솟값과 최댓값을 구한다.",
    "decisiveStep": "두 자리 자연수 범위 $10\\le 5m^2\\le 99$에서 $m=2, 3, 4$를 정확히 거르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "해의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "정수 근 조건을 만족하는 두 자리 자연수 계수의 최대·최소 합"
    },
    "crossConceptKeys": [
      "M3-01-RADICAL"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-8x-5k+16=0, 두 해 모두 정수"
          }
        ],
        "goal": [
          {
            "term": "두 자리 자연수 k의 최솟값+최댓값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·제곱수 조건"
          }
        ],
        "condition": [
          {
            "term": "10≤k≤99"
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
    "questionType": "단답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용 (높이 이상 체공 시간)",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "단답형"
    ],
    "content": "단답형 1. 지면으로부터 $80\\text{ m}$ 높이의 절벽 위에서 공을 위로 던져 올렸을 때, 발사 후 $t$초일 때 공의 지면으로부터의 높이 $y\\text{ m}$는 $y = -5t^2 + 40t + 80$이라 한다. 이 공이 지면으로부터의 높이가 $140\\text{ m}$ 이상인 곳에 머무르는 시간은 몇 초 동안인지 구하시오. [4점]",
    "choices": [],
    "answer": "$4$초",
    "solution": "높이가 $140\\text{ m}$가 되는 시각을 구하면\n$-5t^2 + 40t + 80 = 140 \\implies -5t^2 + 40t - 60 = 0 \\implies t^2 - 8t + 12 = 0$\n$(t - 2)(t - 6) = 0$이므로 $t = 2$ 또는 $t = 6$이다.\n따라서 $2$초부터 $6$초까지 $140\\text{ m}$ 이상에 머무르므로 구하는 시간은 $6 - 2 = 4$초 동안이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/21_왕운중_1학기_기말_중3_유사2/q19-solution.plan.json"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "높이가 $140\\text{ m}$가 되는 두 시각 $t=2, 6$을 구해 그 차이를 구한다.",
    "level": "중",
    "primaryMethod": "$-5t^2+40t+80=140$을 풀어 두 시각을 구하고 두 시각의 차를 구한다.",
    "decisiveStep": "도달 시각 $2$초가 아니라 머무른 시간 $6-2=4$초를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "높이·낙하 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "특정 높이 이상 머무르는 시간 단답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_19",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "y=-5t^2+40t+80, 기준 높이 140m"
          }
        ],
        "goal": [
          {
            "term": "140m 이상 머무르는 시간"
          }
        ],
        "method": [
          {
            "term": "이차방정식 풀이·시각 차"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/21_왕운중_1학기_기말_중3_유사2/q19-solution.svg",
    "solutionImageAlt": "파란 높이 곡선이 주황 기준선과 t=2 및 t=6에서 만나고, 그 사이에서 높이가 기준 이상이다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "2초부터 6초까지 높이가 140 m 이상이다."
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "단답형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근과 역수의 제곱합",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "곱셈공식 변형",
      "단답형"
    ],
    "content": "단답형 2. 이차방정식 $2x^2 - 8x + 2 = 0$의 한 근이 $x = \\alpha$일 때, $\\alpha^2 + \\dfrac{1}{\\alpha^2}$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$14$",
    "solution": "$\\alpha$가 $2x^2 - 8x + 2 = 0$의 근이므로 $2\\alpha^2 - 8\\alpha + 2 = 0$이고 $\\alpha \\ne 0$이다.\n양변을 $2\\alpha$로 나누면 $\\alpha - 4 + \\dfrac{1}{\\alpha} = 0 \\implies \\alpha + \\dfrac{1}{\\alpha} = 4$이다.\n따라서 $\\alpha^2 + \\dfrac{1}{\\alpha^2} = \\left(\\alpha + \\dfrac{1}{\\alpha}\\right)^2 - 2 = 4^2 - 2 = 14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 등식을 $\\alpha$로 나누어 $\\alpha+\\frac{1}{\\alpha}$를 구한 뒤 곱셈공식 변형으로 제곱합을 구한다.",
    "level": "중",
    "primaryMethod": "$2\\alpha^2-8\\alpha+2=0$의 양변을 $2\\alpha$로 나누어 $\\alpha+\\frac{1}{\\alpha}=4$를 얻고 제곱합을 구한다.",
    "decisiveStep": "곱셈공식 변형 $\\left(\\alpha+\\frac{1}{\\alpha}\\right)^2-2$에서 상수 $-2$를 빼먹지 않는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해의 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 근을 이용한 역수 제곱합 구하기"
    },
    "crossConceptKeys": [
      "M3-02-MULT_FORMULA"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_20",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "2x^2-8x+2=0, 한 근 α"
          }
        ],
        "goal": [
          {
            "term": "α^2+1/α^2"
          }
        ],
        "method": [
          {
            "term": "양변 α 나누기·곱셈공식 변형"
          }
        ],
        "condition": [
          {
            "term": "α≠0"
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식을 이용한 5단계 풀이 서술",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "서술형"
    ],
    "content": "서술형 1. 완전제곱식을 이용하여 이차방정식 $2x^2 + 8x + 3 = 0$의 해를 구하고, 그 풀이과정을 표의 단계에 맞추어 모두 서술하시오. [6점]<br><br><table style=\"border:1px solid black; margin:10px auto; width:95%; text-align:left; border-collapse:collapse;\"><thead><tr style=\"background:#eee;\"><th style=\"border:1px solid black; padding:6px; width:40%; text-align:center;\"></th><th style=\"border:1px solid black; padding:6px; text-align:center;\">$2x^2+8x+3=0$의 풀이</th></tr></thead><tbody><tr><td style=\"border:1px solid black; padding:6px;\">❶ 양변을 $x^2$의 계수로 나누기</td><td style=\"border:1px solid black; padding:6px;\"></td></tr><tr><td style=\"border:1px solid black; padding:6px;\">❷ 상수항을 우변으로 이항하기</td><td style=\"border:1px solid black; padding:6px;\"></td></tr><tr><td style=\"border:1px solid black; padding:6px;\">❸ 좌변을 완전제곱식으로 고치기</td><td style=\"border:1px solid black; padding:6px;\"></td></tr><tr><td style=\"border:1px solid black; padding:6px;\">❹ 제곱근 구하기</td><td style=\"border:1px solid black; padding:6px;\"></td></tr><tr><td style=\"border:1px solid black; padding:6px;\">❺ 해 구하기</td><td style=\"border:1px solid black; padding:6px;\"></td></tr></tbody></table>",
    "choices": [],
    "answer": "$x = \\dfrac{-4 \\pm \\sqrt{10}}{2}$",
    "solution": "❶ 양변을 $2$로 나누면 $x^2 + 4x + \\dfrac{3}{2} = 0$\n❷ 상수항을 우변으로 이항하면 $x^2 + 4x = -\\dfrac{3}{2}$\n❸ 양변에 $\\left(\\dfrac{4}{2}\\right)^2 = 4$를 더하면 $x^2 + 4x + 4 = -\\dfrac{3}{2} + 4 \\implies (x + 2)^2 = \\dfrac{5}{2}$\n❹ 제곱근을 구하면 $x + 2 = \\pm\\sqrt{\\dfrac{5}{2}} = \\pm\\dfrac{\\sqrt{10}}{2}$\n❺ 해를 구하면 $x = -2 \\pm \\dfrac{\\sqrt{10}}{2} = \\dfrac{-4 \\pm \\sqrt{10}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 풀이 5단계에 맞추어 유리화까지 정확히 서술한다.",
    "level": "중",
    "primaryMethod": "양변을 $2$로 나누고 상수항 이항, 반의 제곱 더하기, 제곱근 유리화를 차례로 서술한다.",
    "decisiveStep": "우변 $\\sqrt{\\frac{5}{2}}$를 분모 유리화하여 $\\frac{\\sqrt{10}}{2}$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 5단계 풀이 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "2x^2+8x+3=0"
          }
        ],
        "goal": [
          {
            "term": "5단계 풀이과정과 해"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 공통인 해 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "서술형"
    ],
    "content": "서술형 2. 다음 두 이차방정식의 공통인 해를 구하고, 그 풀이과정을 모두 서술하시오. [7점]<br><br><table style=\"border:1px solid black; margin:10px auto; width:80%; text-align:center;\"><tr><td style=\"padding:12px; line-height:2.2;\">$\\dfrac{x^2}{4}+\\dfrac{x}{8}=\\dfrac{1}{8}$<br><br>$0.4x^2-0.8x=0.2x-0.4$</td></tr></table>",
    "choices": [],
    "answer": "$x = \\dfrac{1}{2}$",
    "solution": "첫 번째 방정식의 양변에 $8$을 곱하면\n$2x^2 + x = 1 \\implies 2x^2 + x - 1 = (2x - 1)(x + 1) = 0$\n따라서 해는 $x = \\dfrac{1}{2}$ 또는 $x = -1$이다.\n두 번째 방정식의 양변에 $10$을 곱하면\n$4x^2 - 8x = 2x - 4 \\implies 4x^2 - 10x + 4 = 0 \\implies 2x^2 - 5x + 2 = (2x - 1)(x - 2) = 0$\n따라서 해는 $x = \\dfrac{1}{2}$ 또는 $x = 2$이다.\n그러므로 두 이차방정식의 공통인 해는 $x = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수와 소수 계수의 두 방정식을 각각 정수화하여 인수분해한 뒤 공통해를 찾는다.",
    "level": "중",
    "primaryMethod": "첫째 식에 $8$, 둘째 식에 $10$을 곱해 정수 계수로 바꾸어 각각 인수분해하고 공통해를 구한다.",
    "decisiveStep": "두 식을 모두 인수분해해 얻은 해 집합에서 유일한 공통해 $\\frac{1}{2}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "복잡한 이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분수·소수 이차방정식의 공통해 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x^2/4+x/8=1/8, 0.4x^2-0.8x=0.2x-0.4"
          }
        ],
        "goal": [
          {
            "term": "공통인 해"
          }
        ],
        "method": [
          {
            "term": "정수화·인수분해"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "다각형의 변과 대각선 개수 합 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "다각형 대각선",
      "서술형"
    ],
    "content": "서술형 3. $1$단계는 삼각형, $2$단계는 사각형, $3$단계는 오각형으로 각 단계마다 변의 개수를 전 단계보다 $1$개씩 늘린 다각형과 그 대각선을 모두 그렸다. 이때, 다각형의 변의 개수와 대각선의 개수의 합이 $78$개인 단계는 몇 단계인지 구하고, 그 풀이과정을 모두 서술하시오. (단, 반드시 이차방정식을 이용하여 풀이하여라.) [7점]",
    "choices": [],
    "answer": "$11$단계",
    "solution": "$1$단계가 삼각형(변 $3$개), $2$단계가 사각형(변 $4$개)이므로 $k$단계 다각형의 변의 개수는 $n = k + 2$개이다.\n$n$각형의 대각선의 개수는 $\\dfrac{n(n - 3)}{2}$개이므로 변의 개수와 대각선의 개수의 합은\n$n + \\dfrac{n(n - 3)}{2} = \\dfrac{2n + n^2 - 3n}{2} = \\dfrac{n(n - 1)}{2}$\n이 합이 $78$이므로\n$\\dfrac{n(n - 1)}{2} = 78 \\implies n^2 - n - 156 = 0 \\implies (n - 13)(n + 12) = 0$\n$n$은 $3$ 이상의 자연수이므로 $n = 13$이다.\n따라서 $k = 13 - 2 = 11$이므로 구하는 단계는 $11$단계이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "1단계 삼각형, 2단계 사각형(대각선 2개), 3단계 오각형(대각선 5개) 도형 시퀀스 작도 엔진 연동 대기",
      "diagramType": "polygon_diagonals_sequence",
      "elements": [
        "1단계: 삼각형",
        "2단계: 사각형과 대각선",
        "3단계: 오각형과 대각선"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단계 번호와 변의 개수 $n=k+2$의 관계를 세운 뒤 대각선 공식으로 이차방정식을 풀어 단계를 구한다.",
    "level": "상",
    "primaryMethod": "$k$단계를 $n=k+2$각형으로 놓고 $\\frac{n(n-1)}{2}=78$을 풀어 $n=13$에서 $k=11$을 구한다.",
    "decisiveStep": "구한 변의 개수 $n=13$을 그대로 답하지 않고 $k=n-2=11$단계로 변환하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "도형·대각선 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "단계별 다각형의 변+대각선 개수 합 이차방정식 활용"
    },
    "crossConceptKeys": [
      "M1-06-POLYGON"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_WW_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "1단계 삼각형, 2단계 사각형..., 변+대각선=78"
          }
        ],
        "goal": [
          {
            "term": "단계 수"
          }
        ],
        "method": [
          {
            "term": "대각선 공식·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "k≥1 자연수"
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
