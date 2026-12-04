/* 2024학년도 신흥중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "24_신흥중_1학기_기말_중3_유사2";
window.examDisplayTitle = "24_신흥중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "24_신흥중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/24_신흥중_1학기_기말_중3_기출c.js",
  examFolder: "1final",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
  totalScore: 100,
  generatedAt: "2026-12-03"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "다항식의 인수 판별",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "인수 판별"
    ],
    "content": "다음 중 다항식 $2x^2 - 5x - 12$의 인수가 **아닌** 것은? [3점]",
    "choices": [
      "$x + 4$",
      "$1$",
      "$2x + 3$",
      "$x - 4$",
      "$2x^2 - 5x - 12$"
    ],
    "answer": "①",
    "solution": "$2x^2 - 5x - 12 = (2x + 3)(x - 4)$이므로 인수는 $1$, $2x + 3$, $x - 4$, $2x^2 - 5x - 12$ 등이다.\n따라서 인수가 아닌 것은 $x + 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "크로스 인수분해 후 인수가 아닌 일차식을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(2x+3)(x-4)$로 인수분해해 인수가 아닌 것을 고른다.",
    "decisiveStep": "부호가 반대인 $x+4$를 가려내는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_DEFINITION",
      "templateKey": null,
      "why": "인수 아닌 것"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-5x-12"
          }
        ],
        "goal": [
          {
            "term": "인수아닌것"
          }
        ],
        "method": [
          {
            "term": "크로스인수분해"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "정수 인수분해와 일차항 계수의 순서",
    "category": "인수분해",
    "tags": [
      "정수 인수분해",
      "계수의 순서"
    ],
    "content": "$a, b$가 정수일 때, 등식 $x^2 + px + 18 = (x + a)(x + b)$를 만족시키는 수 $p$의 값 중 **두 번째**로 큰 값은? [4점]",
    "choices": [
      "$9$",
      "$15$",
      "$18$",
      "$19$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$ab = 18$을 만족하는 두 정수 $(a, b)$에 대하여 $p = a + b$를 구하면\n• $(1, 18) \\implies p = 19$\n• $(2, 9) \\implies p = 11$\n• $(3, 6) \\implies p = 9$\n음의 정수 쌍에서는 $p < 0$이므로 두 번째로 큰 $p$의 값은 $11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$ab=18$의 약수 쌍에서 가능한 $p$를 모두 구해 두 번째로 큰 값을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$ab=18$인 양의 정수 쌍의 합 $19, 11, 9$를 구해 두 번째 큰 값을 고른다.",
    "decisiveStep": "$(1, 18)$ 다음으로 합이 큰 $(2, 9)$에서 $p=11$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "두 번째 큰 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "ab=18"
          },
          {
            "term": "정수a,b"
          }
        ],
        "goal": [
          {
            "term": "두번째큰p"
          }
        ],
        "method": [
          {
            "term": "약수쌍나열"
          }
        ],
        "condition": [
          {
            "term": "정수조건"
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "인수분해 전개 계수 비교",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "계수 비교"
    ],
    "content": "$10x^2 + bx - 6$을 인수분해하면 $(2x + 3)(5x + a)$가 될 때, 상수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-13$",
      "$9$",
      "$-9$",
      "$7$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$(2x + 3)(5x + a) = 10x^2 + (2a + 15)x + 3a$이므로\n$3a = -6 \\implies a = -2$\n$b = 2(-2) + 15 = 11$\n따라서 $a + b = -2 + 11 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 식을 전개해 계수를 비교하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "상수항 $3a=-6$으로 $a=-2$를 구하고 $b=2a+15$를 계산한다.",
    "decisiveStep": "$a=-2, b=11$에서 $a+b=9$를 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "인수분해 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x+3)(5x+a)"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "전개계수비교"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 뜻과 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이항 정리"
    ],
    "content": "다음 중 $x$에 대한 이차방정식이 **아닌** 것은? [4점]",
    "choices": [
      "$x^2 - 5x = 0$",
      "$2x^2 + 1 = x^2 - 3x$",
      "$x(2x - 1) = 7$",
      "$(x + 3)(x - 3) = x^2 + 4x$",
      "$(x - 1)^2 = 3x + 2$"
    ],
    "answer": "④",
    "solution": "• $(x + 3)(x - 3) = x^2 + 4x \\implies x^2 - 9 = x^2 + 4x \\implies -4x - 9 = 0$ ($x^2$이 소거되어 일차방정식이다.)\n• 나머지 네 식은 모두 정리했을 때 $x^2$항이 남는 이차방정식이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변 전개 후 $x^2$항이 소거되는 식을 가려내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 이항해 $x^2$항의 잔존 여부를 확인한다.",
    "decisiveStep": "합차 공식 전개로 $x^2$이 소거되는 ①을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 아닌 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개등식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식아닌것"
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
    "conceptClusterKey": "주어진 수가 해인 이차방정식 찾기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "대입"
    ],
    "content": "다음 중 $x = \\dfrac{1}{2}$을 해로 갖는 이차방정식은? [4점]",
    "choices": [
      "$2x^2 + 3x - 2 = 0$",
      "$x^2 - 2x = 0$",
      "$4x^2 + 4x + 1 = 0$",
      "$(2x + 1)(x - 3) = 0$",
      "$2x^2 - 5x + 3 = 0$"
    ],
    "answer": "①",
    "solution": "각 방정식에 $x = \\dfrac{1}{2}$을 대입해 등식이 성립하는지 확인한다.\n• $2\\left(\\dfrac{1}{2}\\right)^2 + 3\\left(\\dfrac{1}{2}\\right) - 2 = \\dfrac{1}{2} + \\dfrac{3}{2} - 2 = 0$ (참)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 $x=\\frac{1}{2}$을 대입해 등식이 성립하는 방정식을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x=\\frac{1}{2}$을 각 방정식에 대입하거나 인수분해한다.",
    "decisiveStep": "$2x^2+3x-2=(2x-1)(x+2)=0$이 $x=\\frac{1}{2}$을 해로 가짐을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "분수 해 확인"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=1/2"
          }
        ],
        "goal": [
          {
            "term": "해로갖는방정식"
          }
        ],
        "method": [
          {
            "term": "대입확인"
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식을 이용한 이차방정식 풀이 과정",
    "category": "이차방정식",
    "tags": [
      "완전제곱식 풀이",
      "빈칸 추론"
    ],
    "content": "다음은 이차방정식 $x^2 - 10x + 7 = 0$을 완전제곱식을 이용하여 푸는 과정이다. ㉠~㉤에 들어갈 수 또는 식으로 알맞지 **않은** 것은? [4점]<br><div class='note-box'>$x^2 - 10x = -7$<br>$x^2 - 10x + \\text{㉠} = -7 + \\text{㉠}$<br>$(x - \\text{㉡})^2 = \\text{㉢}$<br>$x - \\text{㉡} = \\text{㉣}$<br>$x = \\text{㉤}$</div>",
    "choices": [
      "㉠ $25$",
      "㉡ $5$",
      "㉢ $18$",
      "㉣ $\\pm 3\\sqrt{2}$",
      "㉤ $-5 \\pm 3\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 10x = -7$의 양변에 $\\left(-\\dfrac{10}{2}\\right)^2 = 25$를 더하면\n$x^2 - 10x + 25 = -7 + 25 \\implies (x - 5)^2 = 18$\n$x - 5 = \\pm 3\\sqrt{2} \\implies x = 5 \\pm 3\\sqrt{2}$\n따라서 ㉠ $25$, ㉡ $5$, ㉢ $18$, ㉣ $\\pm 3\\sqrt{2}$, ㉤ $5 \\pm 3\\sqrt{2}$이므로 알맞지 않은 것은 ㉤ $-5 \\pm 3\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 풀이 단계별 빈칸 중 부호가 잘못된 이항 결과를 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "완전제곱식 풀이 절차를 따라 ㉠~㉤을 채우고 부호를 확인한다.",
    "decisiveStep": "$x-5=\\pm 3\\sqrt{2}$에서 $-5$를 이항하면 $+5$가 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "완전제곱식 풀이 과정"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-10x+7=0"
          }
        ],
        "goal": [
          {
            "term": "알맞지않은빈칸"
          }
        ],
        "method": [
          {
            "term": "완전제곱식풀이"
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
    "conceptClusterKey": "한 근이 주어질 때 두 이차방정식의 계수",
    "category": "이차방정식",
    "tags": [
      "한 근 대입",
      "미정계수"
    ],
    "content": "이차방정식 $x^2 + ax - 12 = 0$의 한 근이 $3$이고, 이차방정식 $3x^2 - 2x - b = 0$의 한 근이 $-1$일 때, 상수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$x = 3$을 $x^2 + ax - 12 = 0$에 대입하면 $9 + 3a - 12 = 0 \\implies 3a = 3 \\implies a = 1$이다.\n$x = -1$을 $3x^2 - 2x - b = 0$에 대입하면 $3 + 2 - b = 0 \\implies b = 5$이다.\n따라서 $a - b = 1 - 5 = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식에 주어진 근을 각각 대입해 $a, b$를 구하고 차를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x=3$과 $x=-1$을 각각 대입해 $a=1, b=5$를 구한다.",
    "decisiveStep": "$a-b=1-5=-4$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "두 방정식 계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "한근3,-1"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "근대입"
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
    "conceptClusterKey": "제곱근을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "이차방정식의 해"
    ],
    "content": "이차방정식 $4(x + 3)^2 - 36 = 0$을 풀면? [4점]",
    "choices": [
      "$x = -6$ 또는 $x = 0$",
      "$x = -3$ 또는 $x = 3$",
      "$x = -6$ 또는 $x = 6$",
      "$x = 0$ 또는 $x = 6$",
      "$x = -9$ 또는 $x = 3$"
    ],
    "answer": "①",
    "solution": "$4(x + 3)^2 = 36 \\implies (x + 3)^2 = 9 \\implies x + 3 = \\pm 3$\n따라서 $x = -3 + 3 = 0$ 또는 $x = -3 - 3 = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 이항하고 $4$로 나눈 뒤 제곱근으로 해를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(x+3)^2=9$에서 $x+3=\\pm 3$을 푼다.",
    "decisiveStep": "$x=-3\\pm 3$에서 $-6$과 $0$을 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "제곱근 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4(x+3)^2-36=0"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "제곱근풀이"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "두 자리 자연수 조건과 중근",
    "category": "이차방정식",
    "tags": [
      "중근 조건",
      "두 자리 자연수"
    ],
    "content": "두 자리 자연수 $a, b$에 대하여 이차방정식 $x^2 - ax + 16b = 0$이 중근을 가진다. $a$의 값이 최소가 되도록 $b$의 값을 정할 때, $a + b$의 값은? [5점]",
    "choices": [
      "$48$",
      "$24$",
      "$32$",
      "$40$",
      "$65$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2 - ax + 16b = 0$이 중근을 가지므로\n$\\left(-\\dfrac{a}{2}\\right)^2 = 16b \\implies a^2 = 64b \\implies a = 8\\sqrt{b}$ ($a > 0$)\n$a$가 자연수가 되려면 $b$는 제곱수이어야 하고, $b$는 두 자리 자연수($10 \\le b \\le 99$)이므로 가능한 $b$는 $16, 25, 36, 49, 64, 81$이다.\n이 중 $a$가 최소가 되려면 $b$가 가장 작은 $b = 16$이어야 하며, 이때 $a = 8\\sqrt{16} = 32$로 두 자리 자연수 조건을 만족한다.\n따라서 $a + b = 32 + 16 = 48$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건 $a=8\\sqrt{b}$에서 두 자리 자연수 조건과 최솟값 조건을 결합해 $a, b$를 결정하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a^2=64b$에서 $b$가 두 자리 제곱수여야 함을 파악해 최소인 $b=16$을 택한다.",
    "decisiveStep": "$b=1, 4, 9$는 한 자리이므로 제외하고 $b=16, a=32$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "두 자리 자연수 중근"
    },
    "crossConceptKeys": [
      "CC_SQUARE_ROOT_PERFECT_SQUARE"
    ],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION",
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두자리자연수a,b"
          },
          {
            "term": "중근"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·제곱수"
          }
        ],
        "condition": [
          {
            "term": "최소a"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식과 계수 합",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $5x^2 - 12x + 3 = 0$의 해가 $x = \\dfrac{A \\pm \\sqrt{B}}{5}$일 때, $A + B$의 값은? (단, $A, B$는 유리수이다.) [4점]",
    "choices": [
      "$15$",
      "$21$",
      "$27$",
      "$25$",
      "$33$"
    ],
    "answer": "③",
    "solution": "근의 공식에 대입하여 약분하면\n$x = \\dfrac{12 \\pm \\sqrt{(-12)^2 - 4 \\cdot 5 \\cdot 3}}{10} = \\dfrac{12 \\pm \\sqrt{84}}{10} = \\dfrac{12 \\pm 2\\sqrt{21}}{10} = \\dfrac{6 \\pm \\sqrt{21}}{5}$\n따라서 $A = 6$, $B = 21$이므로 $A + B = 6 + 21 = 27$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 결과를 $2$로 약분한 뒤 유리수 $A, B$의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근의 공식 적용 후 $2$로 약분해 $\\frac{6\\pm\\sqrt{21}}{5}$를 얻는다.",
    "decisiveStep": "$A=6, B=21$에서 $A+B=27$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "근의 공식 약분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5x^2-12x+3=0"
          }
        ],
        "goal": [
          {
            "term": "A+B"
          }
        ],
        "method": [
          {
            "term": "근의공식·약분"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "문장제에서 이차함수 찾기",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻",
      "문장제"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은? [4점]",
    "choices": [
      "$x$각형의 내각의 크기의 합 $y^\\circ$",
      "시속 $5\\text{ km}$로 $x$시간 동안 달린 거리 $y\\text{ km}$",
      "한 모서리의 길이가 $x\\text{ cm}$인 정육면체의 부피 $y\\text{ cm}^3$",
      "반지름의 길이가 $x\\text{ cm}$이고 중심각의 크기가 $60^\\circ$인 부채꼴의 넓이 $y\\text{ cm}^2$",
      "넓이가 $30\\text{ cm}^2$이고 밑변이 $x\\text{ cm}$인 직사각형의 높이 $y\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "각 문장을 식으로 나타내면\n• 부채꼴의 넓이: $y = \\pi x^2 \\times \\dfrac{60}{360} = \\dfrac{1}{6}\\pi x^2$ (이차함수)\n• 내각의 합: $y = 180(x - 2)$ (일차함수)\n• 달린 거리: $y = 5x$ (일차함수)\n• 정육면체 부피: $y = x^3$ (삼차함수)\n• 직사각형 높이: $y = \\dfrac{30}{x}$ (반비례 관계)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기하·속력 문장을 관계식으로 세워 이차함수인 것을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 문장의 관계식을 세워 $y=ax^2+bx+c\\;(a\\ne 0)$ 꼴을 찾는다.",
    "decisiveStep": "부채꼴의 넓이 $y=\\frac{1}{6}\\pi x^2$이 $x$에 대한 이차함수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "문장제 이차함수"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개문장"
          }
        ],
        "goal": [
          {
            "term": "이차함수"
          }
        ],
        "method": [
          {
            "term": "관계식작성"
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
    "conceptClusterKey": "이차함수 함숫값 계산",
    "category": "이차함수",
    "tags": [
      "함숫값",
      "계산"
    ],
    "content": "이차함수 $f(x) = -x^2 + 3x - 4$에 대하여 $f(2) - f(-2)$의 값은? [3점]",
    "choices": [
      "$-16$",
      "$-12$",
      "$10$",
      "$16$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$f(2) = -(2)^2 + 3(2) - 4 = -4 + 6 - 4 = -2$\n$f(-2) = -(-2)^2 + 3(-2) - 4 = -4 - 6 - 4 = -14$\n따라서 $f(2) - f(-2) = -2 - (-14) = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 이차항 계수 식에서 $f(2)$와 $f(-2)$의 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$f(2)$와 $f(-2)$를 각각 구해 뺀다.",
    "decisiveStep": "$-(-14)=+14$ 부호 처리에 주의해 $12$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VALUE",
      "templateKey": null,
      "why": "함숫값의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-x^2+3x-4"
          }
        ],
        "goal": [
          {
            "term": "f(2)-f(-2)"
          }
        ],
        "method": [
          {
            "term": "함숫값대입"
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
    "category": "이차함수",
    "tags": [
      "이차함수 성질",
      "그래프 폭"
    ],
    "content": "다음 중 이차함수 $y = -5x^2$의 그래프에 대한 설명으로 **옳지 않은** 것은? [4점]",
    "choices": [
      "점 $(-1, -5)$를 지난다.",
      "꼭짓점의 좌표는 $(0, 0)$이다.",
      "이차함수 $y = 2x^2$의 그래프보다 폭이 넓다.",
      "위로 볼록한 포물선이다.",
      "축의 방정식은 $x = 0$이다."
    ],
    "answer": "③",
    "solution": "$|-5| = 5 > |2| = 2$이므로 $y = -5x^2$의 그래프는 $y = 2x^2$의 그래프보다 폭이 **좁다**.\n따라서 폭이 넓다고 한 설명은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=-5x^2$ 그래프의 폭, 꼭짓점, 볼록 방향, 축을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "계수의 절댓값 $|-5|>|2|$를 비교해 폭의 대소를 판별한다.",
    "decisiveStep": "절댓값이 클수록 폭이 좁아짐을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "기본형 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-5x^2"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "절댓값폭비교"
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
    "conceptClusterKey": "y축 평행이동과 계수 구하기",
    "category": "이차함수",
    "tags": [
      "y축 평행이동",
      "점 대입"
    ],
    "content": "이차함수 $y = ax^2$의 그래프를 $y$축의 방향으로 $-2$만큼 평행이동하면 점 $(4, 6)$을 지날 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$y = ax^2$을 $y$축의 방향으로 $-2$만큼 평행이동한 식은 $y = ax^2 - 2$이다.\n점 $(4, 6)$을 지나므로 $6 = 16a - 2 \\implies 16a = 8 \\implies a = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 평행이동 식에 점을 대입해 $a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=ax^2-2$에 $(4, 6)$을 대입해 $a$를 구한다.",
    "decisiveStep": "$16a=8$에서 $a=\\frac{1}{2}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "y축 이동 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y축이동-2"
          },
          {
            "term": "점(4,6)"
          }
        ],
        "goal": [
          {
            "term": "상수a"
          }
        ],
        "method": [
          {
            "term": "평행이동·대입"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동량 합 구하기",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = 4x^2$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 이차함수 $y = 4(x - 5)^2 - 2$의 그래프와 일치하였다. 이때 $m + n$의 값은? [4점]",
    "choices": [
      "$-7$",
      "$3$",
      "$-3$",
      "$2$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$y = 4x^2$을 $x$축 방향으로 $m$만큼, $y$축 방향으로 $n$만큼 평행이동하면 $y = 4(x - m)^2 + n$이다.\n$y = 4(x - 5)^2 - 2$와 비교하면 $m = 5$, $n = -2$이므로 $m + n = 5 + (-2) = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 식에서 $x$축·$y$축 평행이동량을 읽어 합하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=4(x-m)^2+n$과 $y=4(x-5)^2-2$를 비교해 $m, n$을 구한다.",
    "decisiveStep": "$m=5, n=-2$에서 $m+n=3$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동량 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=4(x-5)^2-2"
          }
        ],
        "goal": [
          {
            "term": "m+n"
          }
        ],
        "method": [
          {
            "term": "평행이동비교"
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
    "conceptClusterKey": "일차함수 개형과 이차함수 개형 연결",
    "category": "이차함수",
    "tags": [
      "일차함수 연계",
      "꼭짓점 사분면"
    ],
    "content": "일차함수 $y = ax + b$의 그래프가 오른쪽 그림과 같이 오른쪽 아래로 향하고 $y$축의 양의 부분과 만날 때, 이차함수 $y = (x - a)^2 - b$의 그래프에 대한 설명으로 **옳은** 것은? [4점]",
    "choices": [
      "아래로 볼록하고 꼭짓점이 제$1$사분면 위에 있다.",
      "아래로 볼록하고 꼭짓점이 제$3$사분면 위에 있다.",
      "아래로 볼록하고 꼭짓점이 제$2$사분면 위에 있다.",
      "위로 볼록하고 꼭짓점이 제$3$사분면 위에 있다.",
      "위로 볼록하고 꼭짓점이 제$4$사분면 위에 있다."
    ],
    "answer": "②",
    "solution": "일차함수 $y = ax + b$의 그래프가 오른쪽 아래로 향하므로 $a < 0$이고, $y$축의 양의 부분과 만나므로 $b > 0$이다.\n이차함수 $y = (x - a)^2 - b$는 $x^2$의 계수가 $1 > 0$이므로 아래로 볼록하고,\n꼭짓점 $(a, -b)$에서 $a < 0$, $-b < 0$이므로 꼭짓점은 제$3$사분면 위에 있다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "linear_graph_to_parabola_quadrant",
      "description": "오른쪽 아래로 향하고 양의 y절편을 갖는 일차함수 y=ax+b 그래프",
      "labels": [
        "O",
        "x",
        "y"
      ],
      "reason": "일차함수 개형에서 이차함수 꼭짓점 사분면을 추론하는 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수 그래프에서 $a, b$ 부호를 읽고 이차함수 꼭짓점 $(a, -b)$의 사분면을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a<0, b>0$을 구한 뒤 꼭짓점 $(a, -b)$의 부호 $(-, -)$를 확인한다.",
    "decisiveStep": "꼭짓점 $y$좌표가 $-b<0$임을 확인해 제3사분면을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "일차-이차함수 연계"
    },
    "crossConceptKeys": [
      "CC_LINEAR_FUNCTION_GRAPH"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax+b개형"
          }
        ],
        "goal": [
          {
            "term": "이차함수설명"
          }
        ],
        "method": [
          {
            "term": "부호판별·꼭짓점"
          }
        ],
        "condition": [
          {
            "term": "a<0,b>0"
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
    "conceptClusterKey": "사분면을 지나지 않을 계수의 최댓값",
    "category": "이차함수",
    "tags": [
      "사분면 조건",
      "부등식"
    ],
    "content": "이차함수 $y = a(x - 3)^2 + 4$의 그래프가 제$2$사분면을 지나지 않도록 하는 음수 $a$의 최댓값은? [4점]",
    "choices": [
      "$-\\dfrac{9}{4}$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{4}{9}$",
      "$-\\dfrac{1}{9}$"
    ],
    "answer": "④",
    "solution": "꼭짓점 $(3, 4)$가 제$1$사분면 위에 있고 $a < 0$이므로 위로 볼록하다.\n그래프가 제$2$사분면을 지나지 않으려면 $x \\le 0$일 때 $y \\le 0$, 즉 $y$절편이 $0$ 이하이어야 한다.\n$x = 0$을 대입하면 $y = 9a + 4 \\le 0 \\implies 9a \\le -4 \\implies a \\le -\\dfrac{4}{9}$\n따라서 음수 $a$의 최댓값은 $-\\dfrac{4}{9}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면을 지나지 않도록 $y$절편 $\\le 0$ 조건을 세워 $a$의 최댓값을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y$절편 $9a+4\\le 0$ 부등식을 풀어 최댓값을 구한다.",
    "decisiveStep": "원점 $(0,0)$ 통과 시 제2사분면을 지나지 않으므로 등호가 포함됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
      "templateKey": null,
      "why": "제2사분면 제외 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=a(x-3)^2+4"
          }
        ],
        "goal": [
          {
            "term": "음수a최댓값"
          }
        ],
        "method": [
          {
            "term": "y절편<=0"
          }
        ],
        "condition": [
          {
            "term": "제2사분면제외"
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
    "conceptClusterKey": "분수 계수 일반형 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수 성질",
      "표준형 변환"
    ],
    "content": "다음 중에서 이차함수 $y = \\dfrac{1}{2}x^2 + 3x + 4$의 그래프에 대한 설명으로 **옳지 않은** 것은? [4점]",
    "choices": [
      "$y$절편은 $4$이다.",
      "꼭짓점의 좌표는 $\\left(-3, -\\dfrac{1}{2}\\right)$이다.",
      "$x$축과의 교점의 좌표는 $(-4, 0)$, $(-2, 0)$이다.",
      "$x > -3$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "제$4$사분면을 지난다."
    ],
    "answer": "⑤",
    "solution": "$y = \\dfrac{1}{2}(x^2 + 6x) + 4 = \\dfrac{1}{2}(x + 3)^2 - \\dfrac{9}{2} + 4 = \\dfrac{1}{2}(x + 3)^2 - \\dfrac{1}{2}$\n• $y$절편은 $4$, 꼭짓점은 $\\left(-3, -\\dfrac{1}{2}\\right)$이다. (참)\n• $\\dfrac{1}{2}x^2 + 3x + 4 = 0 \\implies x^2 + 6x + 8 = (x + 4)(x + 2) = 0$이므로 $x$축과의 교점은 $(-4, 0), (-2, 0)$이다. (참)\n• 축 $x = -3$의 오른쪽에서 증가하므로 $x \\ge 0$일 때 $y \\ge 4 > 0$이다. 따라서 제$4$사분면은 지나지 않는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수 이차함수의 꼭짓점, 절편, 증감, 지나는 사분면을 종합 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "표준형과 $x$절편, $y$절편을 모두 구해 사분면 통과 여부를 확인한다.",
    "decisiveStep": "$x\\ge 0$에서 항상 $y\\ge 4>0$이므로 제4사분면을 지나지 않음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "분수 계수 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/2x^2+3x+4"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "표준형·절편·사분면"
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
    "conceptClusterKey": "꼭짓점과 y절편으로 일반형 계수 곱 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "계수의 곱"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 다음 그림과 같이 꼭짓점이 $(-2, 3)$이고 $y$축과 점 $(0, -1)$에서 만날 때, $abc$의 값은? (단, $a, b, c$는 상수이다.) [4점]",
    "choices": [
      "$-8$",
      "$-2$",
      "$2$",
      "$-4$",
      "$4$"
    ],
    "answer": "④",
    "solution": "꼭짓점이 $(-2, 3)$이므로 $y = a(x + 2)^2 + 3$이라 하자.\n점 $(0, -1)$을 지나므로 $-1 = a(0 + 2)^2 + 3 = 4a + 3 \\implies 4a = -4 \\implies a = -1$이다.\n전개하면 $y = -(x^2 + 4x + 4) + 3 = -x^2 - 4x - 1$이므로 $a = -1, b = -4, c = -1$이다.\n따라서 $abc = (-1) \\times (-4) \\times (-1) = -4$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_vertex_y_intercept_abc",
      "description": "꼭짓점이 (-2, 3)이고 y축과 (0, -1)에서 만나는 위로 볼록 포물선",
      "labels": [
        "-2",
        "3",
        "-1",
        "O"
      ],
      "reason": "꼭짓점과 y절편이 표시된 포물선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 $y$절편으로 일반형을 구해 세 계수의 곱 $abc$를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+2)^2+3$에 $(0,-1)$을 대입해 $a=-1$을 구하고 전개한다.",
    "decisiveStep": "음수 세 개 $(-1)(-4)(-1)=-4$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "why": "계수의 곱 abc"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-2,3)"
          },
          {
            "term": "점(0,-1)"
          }
        ],
        "goal": [
          {
            "term": "abc"
          }
        ],
        "method": [
          {
            "term": "표준형→일반형"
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
    "conceptClusterKey": "대칭축과 x절편 거리를 이용한 삼각형 넓이",
    "category": "이차함수",
    "tags": [
      "대칭축",
      "삼각형 넓이"
    ],
    "content": "다음 그림과 같은 이차함수 $y = 2x^2 - 8x + k$의 그래프에서 꼭짓점을 $\\mathrm{A}$라 하고, $x$축과의 두 교점을 각각 $\\mathrm{B, C}$라 하자. $\\overline{\\mathrm{BC}} = 6$일 때, $\\triangle\\mathrm{ABC}$의 넓이는? (단, $k$는 상수이다.) [5점]",
    "choices": [
      "$27$",
      "$36$",
      "$54$",
      "$48$",
      "$72$"
    ],
    "answer": "③",
    "solution": "$y = 2x^2 - 8x + k = 2(x - 2)^2 - 8 + k$이므로 대칭축은 $x = 2$이다.\n두 교점 $\\mathrm{B, C}$는 축 $x = 2$에 대하여 대칭이고 $\\overline{\\mathrm{BC}} = 6$이므로 축으로부터 각각 $3$만큼 떨어져 있다.\n따라서 두 교점의 좌표는 $(-1, 0)$, $(5, 0)$이다.\n$y = 2(x + 1)(x - 5) = 2x^2 - 8x - 10$이므로 $k = -10$이고, 꼭짓점 $\\mathrm{A}$의 $y$좌표는 $-8 + (-10) = -18$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 18 = 54$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_axis_bc_length_triangle",
      "description": "y=2x^2-8x+k 그래프의 꼭짓점 A와 x축 교점 B, C(BC=6)로 이루어진 삼각형 ABC",
      "labels": [
        "A",
        "B",
        "C",
        "O"
      ],
      "reason": "포물선 대칭축과 x절편 거리 조건 삼각형 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축과 두 $x$절편 사이의 거리로 교점 좌표를 구한 뒤 $k$와 꼭짓점 높이를 역산해 삼각형 넓이를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "대칭축 $x=2$에서 양쪽으로 $3$만큼 떨어진 두 교점 $(-1,0), (5,0)$을 구해 식을 완성한다.",
    "decisiveStep": "꼭짓점 $(2, -18)$의 높이 $18$을 구해 넓이 $\\frac{1}{2}\\times 6\\times 18=54$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "대칭축 x절편 거리 넓이"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-8x+k"
          },
          {
            "term": "BC=6"
          }
        ],
        "goal": [
          {
            "term": "삼각형ABC넓이"
          }
        ],
        "method": [
          {
            "term": "대칭축·교점역산"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 계수 찾기 실생활 문항",
    "category": "인수분해",
    "tags": [
      "서술형",
      "크로스 인수분해"
    ],
    "content": "다음 서연이와 지호의 대화를 읽고, 서연이네 집 현관문의 비밀번호 `ⓐⓑⓒⓓ` 네 자리 숫자를 구하는 과정을 서술하시오. [4점]<br><div class='note-box'>서연: 우리 집 현관문의 비밀번호는 ⓐⓑⓒⓓ 네 개의 숫자로 이루어져 있어. 알아맞혀 봐.<br>지호: 힌트 좀 줘.<br>서연: $12x^2 - 11x + 2$를 인수분해하면 $(3x - 2)(\\text{ⓐ}x - \\text{ⓑ})$이고, $x^2 + 5x - 36$을 인수분해하면 $(x - \\text{ⓒ})(x + \\text{ⓓ})$야.</div>",
    "choices": [],
    "answer": "$4149$",
    "solution": "$12x^2 - 11x + 2 = (3x - 2)(4x - 1)$이므로 ⓐ $= 4$, ⓑ $= 1$이다.\n$x^2 + 5x - 36 = (x - 4)(x + 9)$이므로 ⓒ $= 4$, ⓓ $= 9$이다.\n따라서 현관문의 비밀번호는 $4149$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식을 각각 인수분해해 네 자리 숫자를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "두 다항식을 크로스 인수분해해 각 자리 계수를 읽는다.",
    "decisiveStep": "ⓐ=4, ⓑ=1, ⓒ=4, ⓓ=9를 순서대로 배열해 4149를 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "인수분해 비밀번호"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "두이차식인수분해"
          }
        ],
        "goal": [
          {
            "term": "비밀번호"
          }
        ],
        "method": [
          {
            "term": "크로스인수분해"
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
    "conceptClusterKey": "유리수 해를 갖기 위한 자연수 조건",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "유리수 해",
      "제곱수"
    ],
    "content": "이차방정식 $x^2 - 10x + a + 4 = 0$의 해가 모두 유리수가 되도록 하는 자연수 $a$의 값을 모두 구하고, 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$5, 12, 17, 20, 21$",
    "solution": "근의 공식을 이용하면 $x = 5 \\pm \\sqrt{25 - (a + 4)} = 5 \\pm \\sqrt{21 - a}$이다.\n해가 모두 유리수가 되려면 근호 안의 수 $21 - a$가 $0$ 이상의 제곱수이어야 한다.\n$a$는 자연수이므로 $21 - a < 21$이고, 가능한 제곱수는 $0, 1, 4, 9, 16$이다.\n• $21 - a = 0 \\implies a = 21$\n• $21 - a = 1 \\implies a = 20$\n• $21 - a = 4 \\implies a = 17$\n• $21 - a = 9 \\implies a = 12$\n• $21 - a = 16 \\implies a = 5$\n따라서 구하는 자연수 $a$의 값은 $5, 12, 17, 20, 21$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 식이 $0$ 이상의 제곱수가 되는 자연수 $a$를 빠짐없이 구하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "근의 공식 $x=5\\pm\\sqrt{21-a}$에서 $21-a$가 $0, 1, 4, 9, 16$이 되는 $a$를 모두 구한다.",
    "decisiveStep": "$21-a=0$인 경우($a=21$)까지 빠짐없이 포함하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "유리수 해 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION",
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x^2-10x+a+4=0"
          }
        ],
        "goal": [
          {
            "term": "자연수a모두"
          }
        ],
        "method": [
          {
            "term": "근의공식·제곱수"
          }
        ],
        "condition": [
          {
            "term": "유리수해"
          },
          {
            "term": "자연수a"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "나이의 곱 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "나이 활용"
    ],
    "content": "여섯 살 차이가 나는 두 자매의 나이의 곱이 $112$일 때, 언니의 나이를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$14$세",
    "solution": "동생의 나이를 $x$세 $(x > 0)$라 하면 언니의 나이는 $(x + 6)$세이다.\n두 자매의 나이의 곱이 $112$이므로\n$x(x + 6) = 112 \\implies x^2 + 6x - 112 = 0 \\implies (x - 8)(x + 14) = 0$\n$x > 0$이므로 동생의 나이는 $x = 8$세이다.\n따라서 언니의 나이는 $8 + 6 = 14$세이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나이 차와 곱 조건으로 이차방정식을 풀어 언니의 나이까지 구하는 서술형 활용 문항이다.",
    "level": "중",
    "primaryMethod": "동생 나이를 $x$로 놓고 $x(x+6)=112$를 풀어 $x=8$을 구한 뒤 $x+6$을 계산한다.",
    "decisiveStep": "동생 나이 $8$에서 멈추지 않고 언니 나이 $14$세를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "나이 차 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "6살차이"
          },
          {
            "term": "나이곱112"
          }
        ],
        "goal": [
          {
            "term": "언니나이"
          }
        ],
        "method": [
          {
            "term": "이차방정식활용"
          }
        ],
        "condition": [
          {
            "term": "x>0"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "직선 위의 꼭짓점과 지나는 점 조건",
    "category": "이차함수",
    "tags": [
      "서술형",
      "꼭짓점 직선",
      "이차방정식"
    ],
    "content": "점 $(0, 19)$를 지나는 이차함수 $y = 3(x - p)^2 + q$의 그래프의 꼭짓점이 직선 $y = -2x + 3$ 위에 있을 때, 상수 $p, q$에 대하여 $p + q$의 값을 구하는 과정을 서술하시오. (단, $p < 0$이다.) [6점]",
    "choices": [],
    "answer": "$5$",
    "solution": "꼭짓점 $(p, q)$가 직선 $y = -2x + 3$ 위에 있으므로 $q = -2p + 3$이다.\n이차함수 $y = 3(x - p)^2 + q$의 그래프가 점 $(0, 19)$를 지나므로 대입하면\n$19 = 3(0 - p)^2 + (-2p + 3) = 3p^2 - 2p + 3$\n$3p^2 - 2p - 16 = 0 \\implies (3p - 8)(p + 2) = 0$\n$p < 0$이므로 $p = -2$이고, $q = -2(-2) + 3 = 7$이다.\n따라서 $p + q = -2 + 7 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점의 직선 위 조건과 점 대입을 연립해 이차방정식을 풀고 $p<0$으로 해를 선택하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$q=-2p+3$을 대입해 $3p^2-2p-16=0$을 풀고 $p<0$인 근을 택한다.",
    "decisiveStep": "$(3p-8)(p+2)=0$에서 $p<0$ 조건으로 $p=-2, q=7$을 구해 $5$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "직선 위 꼭짓점 서술형"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_24_SH_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "점(0,19)"
          },
          {
            "term": "직선y=-2x+3"
          }
        ],
        "goal": [
          {
            "term": "p+q"
          }
        ],
        "method": [
          {
            "term": "연립이차방정식"
          }
        ],
        "condition": [
          {
            "term": "p<0"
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
