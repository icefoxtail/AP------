/* 2026학년도 삼산중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "26_삼산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "26_삼산중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "26_삼산중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/26_삼산중_1학기_기말_중3_기출.js",
  examFolder: "1final",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
  totalScore: 100,
  generatedAt: "2026-12-02"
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
    "conceptClusterKey": "이차방정식의 뜻과 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "항등식과 방정식"
    ],
    "content": "다음 중 모든 항을 좌변으로 이항하여 정리했을 때 $x$에 대한 이차방정식 $ax^2+bx+c=0$ $(a\\ne 0)$ 꼴이 되는 것은? [3점]",
    "choices": [
      "$(x-2)(x+3) = 2x^2 - 1$",
      "$x^2 + 5x - 6$",
      "$(x+1)^2 = x^2 + 3x - 2$",
      "$2x(x-3) = 2x^2 - 6x$",
      "$3(x-1) = 2x + 5$"
    ],
    "answer": "①",
    "solution": "각 식의 모든 항을 좌변으로 이항하여 정리한다.\n• $(x-2)(x+3) = 2x^2 - 1 \\implies x^2 + x - 6 = 2x^2 - 1 \\implies -x^2 + x - 5 = 0$ (이차방정식)\n• $x^2 + 5x - 6$은 등호가 없으므로 방정식이 아니다.\n• $(x+1)^2 = x^2 + 3x - 2 \\implies x^2 + 2x + 1 = x^2 + 3x - 2 \\implies -x + 3 = 0$ (일차방정식)\n• $2x(x-3) = 2x^2 - 6x \\implies 2x^2 - 6x = 2x^2 - 6x \\implies 0 = 0$ (항등식)\n• $3(x-1) = 2x + 5 \\implies x - 8 = 0$ (일차방정식)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등식 여부와 이항 후 $x^2$항의 소거 여부를 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 이항해 $ax^2+bx+c=0$에서 $a\\ne 0$인지 확인한다.",
    "decisiveStep": "$(x-2)(x+3)=2x^2-1$에서 이차항 계수가 $-1\\ne 0$으로 남음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식판별"
          }
        ],
        "method": [
          {
            "term": "이항정리"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 갖는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "다음 이차방정식 중 중근을 갖는 것은? [3점]",
    "choices": [
      "$(x+2)^2 = 4$",
      "$x^2 + 4x = 4$",
      "$4x^2 - 1 = 0$",
      "$x(x-6) = -9$",
      "$x(2x+5) = 0$"
    ],
    "answer": "④",
    "solution": "각 이차방정식을 정리하여 근을 구한다.\n• $x(x-6) = -9 \\implies x^2 - 6x + 9 = 0 \\implies (x-3)^2 = 0 \\implies x = 3$ (중근)\n• $(x+2)^2 = 4 \\implies x+2 = \\pm 2 \\implies x = 0$ 또는 $x = -4$\n• $x^2 + 4x = 4 \\implies (x+2)^2 = 8 \\implies x = -2 \\pm 2\\sqrt{2}$\n• $4x^2 - 1 = 0 \\implies (2x+1)(2x-1) = 0 \\implies x = \\pm\\dfrac{1}{2}$\n• $x(2x+5) = 0 \\implies x = 0$ 또는 $x = -\\dfrac{5}{2}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변의 항을 이항해 완전제곱식 $=0$ 꼴이 되는지 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 이항해 $(x-p)^2=0$ 꼴이 되는 식을 찾는다.",
    "decisiveStep": "$x(x-6)=-9$를 이항해 $(x-3)^2=0$으로 정리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 판별"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중근"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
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
    "conceptClusterKey": "이차함수의 뜻과 판별",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻",
      "문장제 관계식"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수가 **아닌** 것은? [3점]",
    "choices": [
      "밑변의 길이가 $x\\text{ cm}$이고 높이가 $6\\text{ cm}$인 삼각형의 넓이 $y\\text{ cm}^2$",
      "반지름의 길이가 $x\\text{ cm}$인 원의 넓이 $y\\text{ cm}^2$",
      "한 변의 길이가 $(x+2)\\text{ cm}$인 정사각형의 넓이 $y\\text{ cm}^2$",
      "가로가 $x\\text{ cm}$, 세로가 $(x+5)\\text{ cm}$인 직사각형의 넓이 $y\\text{ cm}^2$",
      "$y = (x-1)(x+4)$"
    ],
    "answer": "①",
    "solution": "각 문장 또는 식을 $x, y$의 관계식으로 나타낸다.\n• 밑변 $x\\text{ cm}$, 높이 $6\\text{ cm}$인 삼각형의 넓이: $y = \\dfrac{1}{2} \\times x \\times 6 = 3x$ (일차함수)\n• 반지름 $x\\text{ cm}$인 원의 넓이: $y = \\pi x^2$ (이차함수)\n• 한 변이 $(x+2)\\text{ cm}$인 정사각형의 넓이: $y = (x+2)^2 = x^2 + 4x + 4$ (이차함수)\n• 가로 $x\\text{ cm}$, 세로 $(x+5)\\text{ cm}$인 직사각형의 넓이: $y = x(x+5) = x^2 + 5x$ (이차함수)\n• $y = (x-1)(x+4) = x^2 + 3x - 4$ (이차함수)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 문장에서 관계식을 세워 일차함수와 이차함수를 구분하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 상황의 $y$를 $x$에 대한 식으로 세워 $x^2$항의 유무를 확인한다.",
    "decisiveStep": "삼각형의 넓이 $y=3x$가 일차함수임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수 아닌 것 찾기"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수"
          }
        ],
        "goal": [
          {
            "term": "이차함수아닌것"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "표준형에서 축과 꼭짓점 읽기",
    "category": "이차함수",
    "tags": [
      "축의 방정식",
      "꼭짓점"
    ],
    "content": "이차함수 $y = -2(x+3)^2 + 4$의 그래프의 축의 방정식과 꼭짓점의 좌표를 차례로 짝지은 것은? [3점]",
    "choices": [
      "축: $x = 3$, 꼭짓점: $(3, 4)$",
      "축: $x = -3$, 꼭짓점: $(-3, -4)$",
      "축: $x = 3$, 꼭짓점: $(3, -4)$",
      "축: $x = -3$, 꼭짓점: $(-3, 4)$",
      "축: $x = 4$, 꼭짓점: $(4, -3)$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = a(x-p)^2 + q$의 그래프의 축의 방정식은 $x = p$이고, 꼭짓점의 좌표는 $(p, q)$이다.\n$y = -2(x+3)^2 + 4 = -2\\{x - (-3)\\}^2 + 4$이므로\n축의 방정식은 $x = -3$, 꼭짓점의 좌표는 $(-3, 4)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 식에서 축의 방정식과 꼭짓점 좌표의 부호를 정확히 읽는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=a(x-p)^2+q$에서 $p=-3, q=4$를 읽는다.",
    "decisiveStep": "$(x+3)^2=\\{x-(-3)\\}^2$에서 축 $x=-3$과 꼭짓점 $(-3, 4)$를 확정하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "표준형 축과 꼭짓점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표준형"
          }
        ],
        "goal": [
          {
            "term": "축과꼭짓점"
          }
        ],
        "method": [
          {
            "term": "부호판독"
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
    "conceptClusterKey": "두 근과 최고차항 계수로 이차방정식 세우기",
    "category": "이차방정식",
    "tags": [
      "이차방정식 구하기",
      "계수의 합"
    ],
    "content": "이차방정식 $2x^2 + ax + b = 0$의 두 근이 $x = -\\dfrac{1}{2}$ 또는 $x = 3$일 때, $a + b$의 값은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$-8$",
      "$2$",
      "$8$"
    ],
    "answer": "③",
    "solution": "두 근이 $-\\dfrac{1}{2}, 3$이고 $x^2$의 계수가 $2$인 이차방정식은\n$2\\left(x + \\dfrac{1}{2}\\right)(x - 3) = 0$\n$(2x + 1)(x - 3) = 0$\n$2x^2 - 5x - 3 = 0$\n따라서 $a = -5$, $b = -3$이므로 $a + b = -5 + (-3) = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 근과 정수 근으로부터 최고차항 계수 $2$를 맞춰 전개하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2(x+\\frac{1}{2})(x-3)=0$을 전개해 $a, b$를 구한다.",
    "decisiveStep": "$(2x+1)(x-3)=2x^2-5x-3$에서 $a=-5, b=-3$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "두 근으로 계수 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두근"
          },
          {
            "term": "계수2"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "인수형전개"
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
    "conceptClusterKey": "제곱근을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "음수 해와 양수 해"
    ],
    "content": "이차방정식 $9x^2 - 5 = 0$의 음수인 해를 $a$, $(3x+2)^2 - 20 = 0$의 양수인 해를 $b$라 할 때, $b - a$의 값은? [4점]",
    "choices": [
      "$\\dfrac{-2 + 3\\sqrt{5}}{3}$",
      "$\\dfrac{-2 + \\sqrt{5}}{3}$",
      "$\\dfrac{2 + 3\\sqrt{5}}{3}$",
      "$\\dfrac{-2 - 3\\sqrt{5}}{3}$",
      "$\\dfrac{2 + \\sqrt{5}}{3}$"
    ],
    "answer": "①",
    "solution": "$9x^2 - 5 = 0$에서 $x^2 = \\dfrac{5}{9}$이므로 $x = \\pm\\dfrac{\\sqrt{5}}{3}$이다.\n음수인 해는 $a = -\\dfrac{\\sqrt{5}}{3}$이다.\n$(3x+2)^2 - 20 = 0$에서 $(3x+2)^2 = 20$이므로 $3x + 2 = \\pm 2\\sqrt{5}$이다.\n즉 $x = \\dfrac{-2 \\pm 2\\sqrt{5}}{3}$이고, $2\\sqrt{5} = \\sqrt{20} > 2$이므로 양수인 해는 $b = \\dfrac{-2 + 2\\sqrt{5}}{3}$이다.\n따라서 $b - a = \\dfrac{-2 + 2\\sqrt{5}}{3} - \\left(-\\dfrac{\\sqrt{5}}{3}\\right) = \\dfrac{-2 + 3\\sqrt{5}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식을 제곱근으로 풀어 부호 조건에 맞는 근의 차를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 식을 제곱근의 뜻으로 풀어 각각 음수 근과 양수 근을 고른다.",
    "decisiveStep": "$a=-\\frac{\\sqrt{5}}{3}$와 $b=\\frac{-2+2\\sqrt{5}}{3}$의 차에서 부호를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "제곱근 풀이 부호 선택"
    },
    "crossConceptKeys": [
      "CC_RADICAL_ADDITION_SUBTRACTION"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "음수해a"
          },
          {
            "term": "양수해b"
          }
        ],
        "goal": [
          {
            "term": "b-a"
          }
        ],
        "method": [
          {
            "term": "제곱근풀이"
          }
        ],
        "condition": [
          {
            "term": "부호조건"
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
    "conceptClusterKey": "근의 공식과 미정계수",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $3x^2 - 4x + k = 0$의 해가 $x = \\dfrac{2 \\pm \\sqrt{19}}{3}$일 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$-15$",
      "$-5$",
      "$-3$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "이차방정식 $3x^2 - 4x + k = 0$에 근의 공식을 적용하면\n$x = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4 \\cdot 3 \\cdot k}}{6} = \\dfrac{4 \\pm \\sqrt{16 - 12k}}{6} = \\dfrac{4 \\pm 2\\sqrt{4 - 3k}}{6} = \\dfrac{2 \\pm \\sqrt{4 - 3k}}{3}$\n주어진 해 $x = \\dfrac{2 \\pm \\sqrt{19}}{3}$과 비교하면\n$4 - 3k = 19 \\implies -3k = 15 \\implies k = -5$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 결과를 약분한 뒤 근호 안의 식을 비교해 상수 $k$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근의 공식에 대입해 약분한 식의 근호 안을 $19$와 같게 놓는다.",
    "decisiveStep": "$4-3k=19$를 세워 $k=-5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
      "templateKey": null,
      "why": "근의 공식 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식해"
          }
        ],
        "goal": [
          {
            "term": "상수k"
          }
        ],
        "method": [
          {
            "term": "근의공식비교"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수 그래프의 성질",
      "증가와 감소"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프에 대한 설명으로 **옳은** 것은? [4점]",
    "choices": [
      "아래로 볼록한 포물선이다.",
      "$x < 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "점 $(-2, 2)$를 지난다.",
      "$y = -2x^2$의 그래프보다 폭이 좁다.",
      "이차함수 $y = \\dfrac{1}{2}x^2$의 그래프와 $y$축에 대하여 대칭이다."
    ],
    "answer": "②",
    "solution": "이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프의 성질을 확인한다.\n• $a = -\\dfrac{1}{2} < 0$이므로 위로 볼록하고, 축 $x = 0$의 왼쪽($x < 0$)에서 $x$가 증가하면 $y$도 증가한다. (참)\n• $a < 0$이므로 위로 볼록하다.\n• $x = -2$일 때 $y = -\\dfrac{1}{2}(-2)^2 = -2$이므로 $(-2, -2)$를 지난다.\n• $\\left|-\\dfrac{1}{2}\\right| < |-2|$이므로 $y = -2x^2$보다 폭이 넓다.\n• $y = \\dfrac{1}{2}x^2$의 그래프와는 $x$축에 대하여 대칭이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2$ ($a<0$) 그래프의 볼록 방향, 폭, 대칭, 증감 구간을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "계수 $-\\frac{1}{2}$의 부호와 절댓값을 기준으로 각 설명의 참·거짓을 판별한다.",
    "decisiveStep": "위로 볼록한 포물선의 $x<0$ 구간에서 증가함을 확인하는 단계.",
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
      "questionUid": "PENDING_26_SS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수"
          }
        ],
        "goal": [
          {
            "term": "옳은설명"
          }
        ],
        "method": [
          {
            "term": "그래프성질판별"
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
    "conceptClusterKey": "x축 대칭이동과 그래프 위의 점",
    "category": "이차함수",
    "tags": [
      "x축 대칭이동",
      "지나는 점"
    ],
    "content": "이차함수 $y = ax^2$의 그래프를 $x$축에 대하여 대칭이동한 그래프가 점 $(-2, 12)$를 지날 때, 처음 이차함수 $y = ax^2$의 그래프가 지나는 점은? [4점]",
    "choices": [
      "$(1, 3)$",
      "$(2, 12)$",
      "$(-1, 3)$",
      "$(3, -9)$",
      "$(1, -3)$"
    ],
    "answer": "⑤",
    "solution": "$y = ax^2$의 그래프를 $x$축에 대하여 대칭이동한 그래프의 식은 $y = -ax^2$이다.\n이 그래프가 점 $(-2, 12)$를 지나므로\n$12 = -a(-2)^2 = -4a \\implies a = -3$\n따라서 처음 이차함수의 식은 $y = -3x^2$이다.\n$x = 1$을 대입하면 $y = -3(1)^2 = -3$이므로 점 $(1, -3)$을 지난다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭이동으로 $a$를 역산한 뒤 원래 함수 위의 점을 찾는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-ax^2$에 $(-2, 12)$를 대입해 $a$를 구한 뒤 원래 식에 선지 좌표를 대입한다.",
    "decisiveStep": "$a=-3$을 구한 뒤 $y=-3x^2$이 $(1, -3)$을 지남을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "대칭이동 후 원함수 점 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x축대칭이동"
          },
          {
            "term": "(-2,12)"
          }
        ],
        "goal": [
          {
            "term": "지나는점"
          }
        ],
        "method": [
          {
            "term": "대입연산"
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
    "conceptClusterKey": "포물선의 볼록 방향과 폭 비교",
    "category": "이차함수",
    "tags": [
      "볼록 방향",
      "그래프의 폭"
    ],
    "content": "&lt;보기&gt;의 이차함수 중 그래프가 아래로 볼록한 것의 개수를 $m$, $y = -\\dfrac{3}{2}x^2$의 그래프보다 폭이 넓은 것의 개수를 $n$이라 할 때, $m \\times n$의 값은? [4점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div><div class='question-table-wrap'><table><tr><td>$y = 4x^2$</td><td>$y = -\\dfrac{1}{3}x^2$</td><td>$y = \\dfrac{2}{3}x^2$</td></tr><tr><td>$y = -5x^2$</td><td>$y = x^2$</td><td>$y = -\\dfrac{5}{2}x^2$</td></tr></table></div></div>",
    "choices": [
      "$4$",
      "$9$",
      "$6$",
      "$8$",
      "$12$"
    ],
    "answer": "②",
    "solution": "이차함수 $y = ax^2$에서 $a > 0$이면 아래로 볼록하고, $|a|$의 값이 작을수록 그래프의 폭이 넓어진다.\n• 아래로 볼록한 이차함수($a > 0$): $y = 4x^2$, $y = \\dfrac{2}{3}x^2$, $y = x^2$이므로 $m = 3$\n• $y = -\\dfrac{3}{2}x^2$보다 폭이 넓은 이차함수($|a| < \\dfrac{3}{2}$): $y = -\\dfrac{1}{3}x^2$, $y = \\dfrac{2}{3}x^2$, $y = x^2$이므로 $n = 3$\n따라서 $m \\times n = 3 \\times 3 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6개 식에서 볼록 방향($a>0$)과 폭($|a|<\\frac{3}{2}$) 조건을 각각 세어 곱하는 문항이다.",
    "level": "중",
    "primaryMethod": "계수의 부호로 $m$을, 절댓값의 크기로 $n$을 각각 구해 곱한다.",
    "decisiveStep": "음수 계수 중에서도 절댓값이 $\\frac{3}{2}$보다 작은 $-\\frac{1}{3}$을 포함해 $n=3$을 세는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "볼록과 폭 개수 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기6개이차함수"
          }
        ],
        "goal": [
          {
            "term": "m×n"
          }
        ],
        "method": [
          {
            "term": "부호·절댓값비교"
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
    "conceptClusterKey": "평행이동한 이차함수의 y절편",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "y절편"
    ],
    "content": "이차함수 $y = ax^2$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $5$만큼 평행이동한 그래프가 점 $(1, -13)$을 지날 때, 이 평행이동한 그래프의 $y$절편은? [4점]",
    "choices": [
      "$-3$",
      "$-11$",
      "$-2$",
      "$3$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$y = ax^2$을 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $5$만큼 평행이동한 식은\n$y = a(x + 2)^2 + 5$\n이 그래프가 점 $(1, -13)$을 지나므로\n$-13 = a(1 + 2)^2 + 5 \\implies 9a = -18 \\implies a = -2$\n따라서 $y = -2(x+2)^2 + 5$이고, $y$절편은 $x = 0$일 때의 $y$값이므로\n$y = -2(0 + 2)^2 + 5 = -8 + 5 = -3$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식에서 $a$를 구한 뒤 $y$절편까지 계산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동 식 $y=a(x+2)^2+5$에 $(1, -13)$을 대입해 $a$를 구하고 $x=0$을 대입한다.",
    "decisiveStep": "$a=-2$를 구한 뒤 $x=0$에서 $y$절편 $-3$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 식 y절편"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행이동"
          },
          {
            "term": "(1,-13)"
          }
        ],
        "goal": [
          {
            "term": "y절편"
          }
        ],
        "method": [
          {
            "term": "표준형대입"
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
    "conceptClusterKey": "꼭짓점 비교로 평행이동량 구하기",
    "category": "이차함수",
    "tags": [
      "평행이동량",
      "꼭짓점 비교"
    ],
    "content": "이차함수 $y = 2(x-3)^2 - 4$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하였더니 이차함수 $y = 2(x+1)^2 + 5$의 그래프와 일치하였다. 이때 $p - q$의 값은? [4점]",
    "choices": [
      "$-11$",
      "$-5$",
      "$-13$",
      "$5$",
      "$13$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = 2(x-3)^2 - 4$의 그래프의 꼭짓점은 $(3, -4)$이고,\n이차함수 $y = 2(x+1)^2 + 5$의 그래프의 꼭짓점은 $(-1, 5)$이다.\n꼭짓점 $(3, -4)$가 $(-1, 5)$로 이동하므로\n$p = -1 - 3 = -4$, $q = 5 - (-4) = 9$\n따라서 $p - q = -4 - 9 = -13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 표준형의 꼭짓점 이동량 $p, q$를 구해 $p-q$를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 포물선의 꼭짓점 좌표를 각각 읽어 변화량 $p, q$를 구한다.",
    "decisiveStep": "$(3, -4)\\to(-1, 5)$에서 $p=-4, q=9$를 구하고 $p-q=-13$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "꼭짓점 이동량 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두표준형"
          }
        ],
        "goal": [
          {
            "term": "p-q"
          }
        ],
        "method": [
          {
            "term": "꼭짓점이동"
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
    "conceptClusterKey": "일반형을 표준형으로 고쳐 꼭짓점 위치 조건 풀기",
    "category": "이차함수",
    "tags": [
      "표준형 변환",
      "꼭짓점 조건"
    ],
    "content": "이차함수 $y = -2x^2 + 8x + k$의 그래프의 꼭짓점이 직선 $y = 3$ 위에 있을 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$-11$",
      "$-8$",
      "$-5$",
      "$5$",
      "$11$"
    ],
    "answer": "③",
    "solution": "주어진 식을 표준형으로 변형하면\n$y = -2(x^2 - 4x) + k = -2(x^2 - 4x + 4 - 4) + k = -2(x - 2)^2 + k + 8$\n꼭짓점의 좌표는 $(2, k + 8)$이고, 이 점이 직선 $y = 3$ 위에 있으므로\n$k + 8 = 3 \\implies k = -5$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수 일반형을 표준형으로 고쳐 꼭짓점의 $y$좌표 조건을 푸는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$-2$로 묶어 완전제곱식으로 변형한 뒤 꼭짓점의 $y$좌표를 $3$으로 둔다.",
    "decisiveStep": "$-2\\times(-4)=+8$ 부호를 정확히 계산해 $k+8=3$을 푸는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "꼭짓점 y좌표 조건"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일반형"
          },
          {
            "term": "직선y=3"
          }
        ],
        "goal": [
          {
            "term": "상수k"
          }
        ],
        "method": [
          {
            "term": "완전제곱식변형"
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
    "conceptClusterKey": "두 포물선의 꼭짓점을 지나는 직선의 기울기",
    "category": "이차함수",
    "tags": [
      "꼭짓점",
      "직선의 기울기"
    ],
    "content": "두 이차함수 $y = \\dfrac{1}{2}(x+1)^2 + a$, $y = -\\dfrac{1}{3}(x-b)^2 - 5$의 그래프의 꼭짓점을 지나는 직선의 기울기가 $2$일 때, $a + 2b$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$3$",
      "$7$",
      "$-7$"
    ],
    "answer": "⑤",
    "solution": "두 이차함수의 꼭짓점의 좌표는 각각 $(-1, a)$, $(b, -5)$이다.\n이 두 점을 지나는 직선의 기울기가 $2$이므로\n$\\dfrac{-5 - a}{b - (-1)} = 2$\n$-5 - a = 2(b + 1) = 2b + 2$\n따라서 $a + 2b = -7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 꼭짓점 좌표와 직선의 기울기 공식으로부터 $a+2b$를 한 번에 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 꼭짓점 $(-1, a)$, $(b, -5)$로 기울기 방정식을 세운다.",
    "decisiveStep": "$-5-a=2b+2$를 이항해 $a+2b=-7$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "꼭짓점 직선 기울기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두표준형"
          },
          {
            "term": "기울기2"
          }
        ],
        "goal": [
          {
            "term": "a+2b"
          }
        ],
        "method": [
          {
            "term": "기울기공식"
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
    "conceptClusterKey": "x절편과 꼭짓점으로 이루어진 삼각형의 넓이",
    "category": "이차함수",
    "tags": [
      "x절편",
      "삼각형의 넓이"
    ],
    "content": "그림은 이차함수 $y = -x^2 + ax + b$의 그래프이고, 점 $\\mathrm{B}$는 꼭짓점이다. 그래프가 $x$축과 두 점 $\\mathrm{A}(-1, 0)$, $\\mathrm{C}(5, 0)$에서 만날 때, $\\triangle\\mathrm{ABC}$의 넓이는? [4점]",
    "choices": [
      "$18$",
      "$24$",
      "$36$",
      "$54$",
      "$27$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = -x^2 + ax + b$의 그래프가 $x$축과 $(-1, 0)$, $(5, 0)$에서 만나므로\n$y = -(x + 1)(x - 5) = -(x^2 - 4x - 5) = -(x - 2)^2 + 9$\n따라서 꼭짓점은 $\\mathrm{B}(2, 9)$이다.\n$\\overline{\\mathrm{AC}} = 5 - (-1) = 6$이고 높이가 $9$이므로\n$\\triangle\\mathrm{ABC} = \\dfrac{1}{2} \\times 6 \\times 9 = 27$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_x_intercepts_vertex_triangle",
      "description": "x축과 A(-1,0), C(5,0)에서 만나고 꼭짓점 B가 제1사분면에 있는 위로 볼록 포물선과 삼각형 ABC",
      "labels": [
        "A(-1,0)",
        "B",
        "C(5,0)",
        "O"
      ],
      "reason": "좌표평면 위 포물선과 삼각형 ABC 색칠·보조선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 $x$절편으로 위로 볼록한 포물선의 식을 세워 꼭짓점 좌표를 구하고 삼각형 넓이를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-(x+1)(x-5)$를 표준형으로 고쳐 꼭짓점 $\\mathrm{B}$의 $y$좌표를 구한다.",
    "decisiveStep": "밑변 $\\overline{\\mathrm{AC}}=6$, 높이 $9$로 $\\triangle\\mathrm{ABC}=27$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "x절편과 꼭짓점 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두x절편(-1,0),(5,0)"
          },
          {
            "term": "꼭짓점B"
          }
        ],
        "goal": [
          {
            "term": "삼각형ABC넓이"
          }
        ],
        "method": [
          {
            "term": "인수형→표준형"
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
    "conceptClusterKey": "일반형을 표준형으로 변환하기",
    "category": "이차함수",
    "tags": [
      "일반형에서 표준형",
      "분수 계수"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}x^2 - 4x + 5$의 그래프를 $y = a(x-p)^2 + q$의 꼴로 나타낼 때, $2a + p - q$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$2$",
      "$4$",
      "$8$",
      "$6$"
    ],
    "answer": "④",
    "solution": "주어진 일반형을 표준형으로 변형하면\n$y = \\dfrac{1}{2}(x^2 - 8x) + 5 = \\dfrac{1}{2}(x^2 - 8x + 16 - 16) + 5 = \\dfrac{1}{2}(x - 4)^2 - 8 + 5 = \\dfrac{1}{2}(x - 4)^2 - 3$\n따라서 $a = \\dfrac{1}{2}$, $p = 4$, $q = -3$이므로\n$2a + p - q = 2 \\times \\dfrac{1}{2} + 4 - (-3) = 1 + 4 + 3 = 8$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수 $\\frac{1}{2}$로 묶어 완전제곱식으로 고친 뒤 $2a+p-q$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{2}$로 일차항까지 묶어 완전제곱식을 만든다.",
    "decisiveStep": "$-16\\times\\frac{1}{2}=-8$을 계산해 $q=-3$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "분수 계수 표준형 변환"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일반형"
          }
        ],
        "goal": [
          {
            "term": "2a+p-q"
          }
        ],
        "method": [
          {
            "term": "표준형변환"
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "도형을 이용한 완전제곱식 풀이(알콰리즈미)",
    "category": "이차방정식",
    "tags": [
      "알콰리즈미",
      "완전제곱식"
    ],
    "content": "다음은 수학자 알콰리즈미의 방법인 도형을 이용하여 이차방정식 $x^2 + 14x = 120$의 양수인 해를 구하는 과정이다. ㉠~㉣에 들어갈 식 또는 값으로 올바르게 짝지어진 것은? [5점]<br><div class='note-box'>한 변의 길이가 $x$인 정사각형과 가로가 $7$, 세로가 $x$인 직사각형 $2$개의 넓이의 합이 $120$이다. 오른쪽 그림과 같이 비어 있는 정사각형의 넓이 ( ㉠ )을 양변에 더하면<br>$\\quad$ ( ㉡ ) $= 120 + \\text{㉠}$<br>즉, ( ㉢ ) 이므로 $x > 0$일 때 구하는 양수인 해는 $x =$ ( ㉣ ) 이다.</div>",
    "choices": [
      "㉠ $14$, ㉡ $x^2+14x+14=(x+7)^2$, ㉢ $(x+7)^2=134$, ㉣ $6$",
      "㉠ $49$, ㉡ $x^2+14x+49=(x-7)^2$, ㉢ $(x-7)^2=169$, ㉣ $20$",
      "㉠ $49$, ㉡ $x^2+14x+49=(x+7)^2$, ㉢ $(x+7)^2=169$, ㉣ $13$",
      "㉠ $49$, ㉡ $x^2+14x+49=(x+7)^2$, ㉢ $(x+7)^2=225$, ㉣ $8$",
      "㉠ $49$, ㉡ $x^2+14x+49=(x+7)^2$, ㉢ $(x+7)^2=169$, ㉣ $6$"
    ],
    "answer": "⑤",
    "solution": "$x^2 + 14x$를 완전제곱식으로 만들기 위해 일차항 계수의 절반의 제곱인 $7^2 = 49$를 양변에 더한다.\n따라서 ㉠ $= 49$, ㉡은 $x^2 + 14x + 49 = (x+7)^2$이다.\n우변은 $120 + 49 = 169$이므로 ㉢은 $(x+7)^2 = 169$이다.\n$x > 0$이므로 $x + 7 = 13 \\implies x = 6$이다. 따라서 ㉣ $= 6$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "al_khwarizmi_square_completion",
      "description": "한 변 x 정사각형에 가로 7, 세로 x 직사각형 2개를 붙이고 귀퉁이 7×7 정사각형을 점선으로 채우는 넓이 모델",
      "labels": [
        "x",
        "7",
        "x^2",
        "7x"
      ],
      "reason": "알콰리즈미 완전제곱식 분할 넓이 모델 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기하학적 넓이 모델에서 4개의 빈칸을 연쇄적으로 완성하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "비어 있는 정사각형 넓이 $7^2=49$를 양변에 더해 $(x+7)^2=169$를 만든다.",
    "decisiveStep": "$x+7=13$에서 $x=6$을 구해 ㉣을 확정하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도형에 대한 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "알콰리즈미 도형 빈칸"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+14x=120"
          }
        ],
        "goal": [
          {
            "term": "빈칸㉠~㉣"
          }
        ],
        "method": [
          {
            "term": "넓이완전제곱"
          }
        ],
        "condition": [
          {
            "term": "양수해"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "세 정사각형 넓이 합 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형 넓이"
    ],
    "content": "한 변의 길이가 가장 작은 정사각형보다 각각 $2$, $4$만큼 더 긴 세 정사각형이 있다. 이 세 정사각형의 넓이의 합이 $251$일 때, 가장 큰 정사각형의 한 변의 길이는? [5점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "③",
    "solution": "가장 작은 정사각형의 한 변의 길이를 $x$ $(x > 0)$라 하면 나머지 두 정사각형의 한 변의 길이는 $x + 2$, $x + 4$이다.\n넓이의 합이 $251$이므로\n$x^2 + (x + 2)^2 + (x + 4)^2 = 251$\n$3x^2 + 12x + 20 = 251$\n$3x^2 + 12x - 231 = 0 \\implies x^2 + 4x - 77 = 0 \\implies (x - 7)(x + 11) = 0$\n$x > 0$이므로 $x = 7$이다.\n따라서 가장 큰 정사각형의 한 변의 길이는 $7 + 4 = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 정사각형의 넓이 합으로 이차방정식을 풀어 가장 작은 변을 구한 뒤 가장 큰 변 $x+4$로 목표를 전환하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "가장 작은 변을 $x$로 놓고 넓이 합 방정식을 풀어 $x=7$을 구한 뒤 $x+4$를 계산한다.",
    "decisiveStep": "구한 해 $x=7$이 아니라 가장 큰 정사각형의 한 변 $x+4=11$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도형에 대한 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "세 정사각형 목표 전환"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "넓이합251"
          },
          {
            "term": "변차이2,4"
          }
        ],
        "goal": [
          {
            "term": "가장큰정사각형한변"
          }
        ],
        "method": [
          {
            "term": "이차방정식활용"
          }
        ],
        "condition": [
          {
            "term": "양수길이"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "두 포물선과 대칭 삼각형 넓이·선분 비",
    "category": "이차함수",
    "tags": [
      "이차함수 그래프와 도형",
      "선분 비"
    ],
    "content": "다음 그림은 두 이차함수 $y = ax^2$, $y = bx^2$의 그래프이다. $y = ax^2$의 그래프 위의 두 점을 $\\mathrm{A, B}$라 하고, $y = bx^2$의 그래프 위의 점을 $\\mathrm{C}$라 하자. 두 점 $\\mathrm{B, C}$의 $x$좌표는 $2$이고, 점 $\\mathrm{A}$의 $y$좌표는 점 $\\mathrm{B}$의 $y$좌표와 같다. 선분 $\\mathrm{BC}$가 $x$축과 만나는 점을 $\\mathrm{D}$라 할 때, $\\triangle\\mathrm{ABO}$의 넓이가 $12$이고 $\\overline{\\mathrm{BD}}:\\overline{\\mathrm{CD}}=3:2$이다. 이때 $a - b$의 값은? (단, $a, b$는 수이고, $\\mathrm{O}$는 원점이다.) [5점]",
    "choices": [
      "$-\\dfrac{5}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{B}$의 $x$좌표가 $2$이므로 $\\mathrm{B}(2, 4a)$이고, 포물선 $y = ax^2$의 대칭성에 의해 $\\mathrm{A}(-2, 4a)$이다.\n그림에서 $a > 0$이고 $\\overline{\\mathrm{AB}} = 4$, 높이가 $4a$이므로\n$\\triangle\\mathrm{ABO} = \\dfrac{1}{2} \\times 4 \\times 4a = 8a = 12 \\implies a = \\dfrac{3}{2}$\n이때 점 $\\mathrm{B}$의 $y$좌표는 $4 \\times \\dfrac{3}{2} = 6$이므로 $\\overline{\\mathrm{BD}} = 6$이다.\n$\\overline{\\mathrm{BD}} : \\overline{\\mathrm{CD}} = 3 : 2$에서 $6 : \\overline{\\mathrm{CD}} = 3 : 2 \\implies \\overline{\\mathrm{CD}} = 4$이다.\n점 $\\mathrm{C}$는 $x$축 아래에 있으므로 $\\mathrm{C}(2, -4)$이고, $y = bx^2$에 대입하면 $-4 = 4b \\implies b = -1$이다.\n따라서 $a - b = \\dfrac{3}{2} - (-1) = \\dfrac{5}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "two_parabolas_triangle_segment_ratio",
      "description": "y=ax^2(위로 열린 포물선) 위 A(-2,4a), B(2,4a)와 삼각형 ABO, y=bx^2(아래로 열린 포물선) 위 C(2,4b), x축 교점 D(2,0)",
      "labels": [
        "A",
        "B",
        "C",
        "D",
        "O"
      ],
      "reason": "두 포물선과 삼각형·수직선분 비율 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 좌표를 $x=2$로 확장해 대칭성·삼각형 넓이·선분 비를 연쇄 적용해 $a-b$를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "대칭성으로 $\\mathrm{A}(-2, 4a)$를 잡아 $\\triangle\\mathrm{ABO}$ 넓이로 $a$를 구한 뒤 비례식으로 $b$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{BD}}=6$에서 비례식 $\\overline{\\mathrm{BD}}:\\overline{\\mathrm{CD}}=3:2$로 $\\mathrm{C}(2,-4)$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "두 포물선 넓이와 선분비"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두포물선"
          },
          {
            "term": "넓이12"
          },
          {
            "term": "선분비3:2"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "대칭좌표·비례식"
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
    "conceptClusterKey": "대칭축·절편과 계수 부호 판별",
    "category": "이차함수",
    "tags": [
      "이차함수의 계수 부호",
      "대칭축"
    ],
    "content": "그림과 같은 이차함수 $y = ax^2 + bx + c$의 그래프에 대하여 다음 중 옳은 것은? (단, 그래프는 아래로 볼록하고 대칭축은 직선 $x = -1$이며, $x$축과 만나는 한 점의 좌표는 $(2, 0)$이다.) [5점]",
    "choices": [
      "$b < 0$",
      "$a - b + c < 0$",
      "$ac > 0$",
      "$4a - 2b + c > 0$",
      "그래프는 점 $(-5, 0)$을 지난다."
    ],
    "answer": "②",
    "solution": "그래프가 아래로 볼록하므로 $a > 0$이다.\n대칭축이 $x = -1$이고 한 $x$절편이 $2$이므로 다른 한 $x$절편은 $-4$이다.\n따라서 $y = a(x + 4)(x - 2) = ax^2 + 2ax - 8a$이므로 $b = 2a > 0$, $c = -8a < 0$이다.\n• $a - b + c = a - 2a - 8a = -9a < 0$ (참)\n• $b = 2a > 0$ (거짓)\n• $ac = a(-8a) = -8a^2 < 0$ (거짓)\n• $4a - 2b + c$는 $x = -2$일 때의 함숫값이므로 $a(-2+4)(-2-2) = -8a < 0$ (거짓)\n• 다른 $x$절편은 $(-4, 0)$이다. (거짓)",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_axis_x_intercept_signs",
      "description": "대칭축 x=-1이 점선으로 표시되고 (2,0)을 지나는 아래로 볼록한 포물선 y=ax^2+bx+c",
      "labels": [
        "x=-1",
        "2",
        "O"
      ],
      "reason": "대칭축과 x절편 기반 계수 부호 판별 포물선 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축과 한 $x$절편으로 다른 $x$절편을 찾고 $b, c$를 $a$로 나타내 5개 부등식을 판별하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "대칭성으로 나머지 $x$절편 $-4$를 구해 $y=a(x+4)(x-2)$로 $b, c$를 $a$로 표현한다.",
    "decisiveStep": "$x=-1$일 때의 함숫값 $a-b+c=-9a<0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "대칭축과 계수 부호"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭축x=-1"
          },
          {
            "term": "x절편(2,0)"
          }
        ],
        "goal": [
          {
            "term": "옳은부등식"
          }
        ],
        "method": [
          {
            "term": "인수형계수표현"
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
    "conceptClusterKey": "인수분해와 완전제곱식을 이용한 풀이",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "인수분해",
      "완전제곱식"
    ],
    "content": "[서술형 1] 다음 물음에 답하시오. [5점, 부분점수 있음]<br>(1) 인수분해를 이용하여 이차방정식 $8x^2 - 10x - 3 = 0$을 풀고, 그 과정을 서술하시오. [2점]<br>(2) 완전제곱식을 이용하여 이차방정식 $3x^2 - 12x + 5 = 0$을 풀고, 그 과정을 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) $x = -\\dfrac{1}{4}$ 또는 $x = \\dfrac{3}{2}$, (2) $x = 2 \\pm \\dfrac{\\sqrt{21}}{3}$",
    "solution": "(1) 좌변을 인수분해하면\n$(4x + 1)(2x - 3) = 0$\n따라서 $4x + 1 = 0$ 또는 $2x - 3 = 0$이므로 $x = -\\dfrac{1}{4}$ 또는 $x = \\dfrac{3}{2}$이다.\n\n(2) 양변을 $3$으로 나누고 상수항을 이항하면\n$x^2 - 4x = -\\dfrac{5}{3}$\n양변에 $\\left(-\\dfrac{4}{2}\\right)^2 = 4$를 더하면\n$x^2 - 4x + 4 = -\\dfrac{5}{3} + 4 = \\dfrac{7}{3}$\n$(x - 2)^2 = \\dfrac{7}{3}$\n$x - 2 = \\pm\\sqrt{\\dfrac{7}{3}} = \\pm\\dfrac{\\sqrt{21}}{3}$\n따라서 $x = 2 \\pm \\dfrac{\\sqrt{21}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "크로스 인수분해와 완전제곱식 풀이 절차를 단계별로 서술하는 중급 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "(1)은 $(4x+1)(2x-3)=0$으로, (2)는 양변을 $3$으로 나눈 뒤 $4$를 더해 완전제곱식으로 푼다.",
    "decisiveStep": "(2)에서 분모 유리화 $\\sqrt{\\frac{7}{3}}=\\frac{\\sqrt{21}}{3}$을 정확히 정리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "서술형 두 풀이법"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION",
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "8x^2-10x-3=0"
          },
          {
            "term": "3x^2-12x+5=0"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "인수분해·완전제곱식"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "상자의 부피와 둘레의 길이 활용",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "상자 부피",
      "둘레"
    ],
    "content": "[서술형 2] 가로의 길이가 세로의 길이보다 $6$ 더 긴 직사각형 모양의 종이에서 네 귀퉁이를 한 변의 길이가 $2$인 정사각형 모양으로 잘라내어 뚜껑 없는 상자를 만들었더니 상자의 부피가 $270$이 되었다. 이때 처음 종이의 둘레의 길이를 구하고, 그 과정을 서술하시오. [5점, 부분점수 있음]<br><div class='note-box'>&lt;조건&gt;<br>· 무엇을 미지수 $x$로 두는지 풀이 과정에 반드시 포함할 것.<br>· 이차방정식을 세워 풀고, 문제 상황에 맞게 답을 구하는 과정을 반드시 포함할 것.</div>",
    "choices": [],
    "answer": "$64$",
    "solution": "처음 종이의 세로의 길이를 $x$ $(x > 4)$라 하면 가로의 길이는 $x + 6$이다.\n네 귀퉁이에서 한 변의 길이가 $2$인 정사각형을 잘라냈으므로 상자의 밑면의 세로의 길이는 $x - 4$, 가로의 길이는 $(x + 6) - 4 = x + 2$, 높이는 $2$이다.\n부피가 $270$이므로\n$2(x - 4)(x + 2) = 270$\n$(x - 4)(x + 2) = 135$\n$x^2 - 2x - 143 = 0$\n$(x - 13)(x + 11) = 0$\n$x > 4$이므로 $x = 13$이다.\n따라서 처음 종이의 세로의 길이는 $13$, 가로의 길이는 $19$이므로 둘레의 길이는 $2(13 + 19) = 64$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "box_net_cut_corners",
      "description": "가로 x+6, 세로 x 직사각형 종이 네 귀퉁이에서 한 변 2인 정사각형을 잘라낸 전개도",
      "labels": [
        "x",
        "x+6",
        "2"
      ],
      "reason": "상자 전개도 네 귀퉁이 절단 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상자 부피 방정식으로 변의 길이를 구한 뒤 처음 종이의 둘레까지 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "세로를 $x$로 놓고 $2(x-4)(x+2)=270$을 풀어 $x=13$을 구한 뒤 둘레를 계산한다.",
    "decisiveStep": "$x>4$ 범위 조건을 확인해 $x=13$을 택하고 둘레 $2(13+19)=64$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도형에 대한 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "상자 부피와 둘레"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "상자부피270"
          },
          {
            "term": "잘라낸정사각형2"
          }
        ],
        "goal": [
          {
            "term": "처음종이둘레"
          }
        ],
        "method": [
          {
            "term": "부피방정식"
          }
        ],
        "condition": [
          {
            "term": "x>4"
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
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 x절편과 y절편으로 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "서술형",
      "이차함수의 식 구하기"
    ],
    "content": "[서술형 3] 그림과 같은 그래프를 나타내는 이차함수의 식을 $y = ax^2 + bx + c$의 꼴로 구하고, 그 과정을 서술하시오. [4점, 부분점수 있음]",
    "choices": [],
    "answer": "$y = 2x^2 - 6x - 8$",
    "solution": "그래프가 $x$축과 두 점 $(-1, 0)$, $(4, 0)$에서 만나므로 구하는 이차함수의 식을\n$y = a(x + 1)(x - 4)$ $(a \\ne 0)$\n라 하자.\n이 그래프가 $y$축과 점 $(0, -8)$에서 만나므로 $x = 0, y = -8$을 대입하면\n$-8 = a(0 + 1)(0 - 4) = -4a \\implies a = 2$\n따라서 구하는 이차함수의 식은\n$y = 2(x + 1)(x - 4) = 2(x^2 - 3x - 4) = 2x^2 - 6x - 8$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_two_x_intercepts_y_intercept",
      "description": "x절편이 (-1,0), (4,0)이고 y절편이 (0,-8)인 아래로 볼록한 포물선 그래프",
      "labels": [
        "-1",
        "4",
        "-8",
        "O"
      ],
      "reason": "좌표평면 위 비대칭 x절편과 y절편 포물선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이 아닌 두 $x$절편과 $y$절편을 읽어 인수형으로 식을 세우고 일반형으로 전개하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+1)(x-4)$에 $(0, -8)$을 대입해 $a=2$를 구하고 전개한다.",
    "decisiveStep": "일반형 $y=2x^2-6x-8$까지 전개해 답을 정리하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "why": "x절편과 y절편으로 식 세우기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x절편(-1,0),(4,0)"
          },
          {
            "term": "y절편(0,-8)"
          }
        ],
        "goal": [
          {
            "term": "일반형식"
          }
        ],
        "method": [
          {
            "term": "인수형대입·전개"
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
    "conceptClusterKey": "꼭짓점 조건과 지나는 사분면 조건",
    "category": "이차함수",
    "tags": [
      "서술형",
      "사분면 조건",
      "부등식"
    ],
    "content": "[서술형 4] 이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(-2, 5)$일 때, 다음 물음에 답하시오. (단, $a, b, c$는 수이다.) [6점, 부분점수 있음]<br>(1) 두 수 $b, c$를 각각 $a$에 대한 식으로 나타내고, 그 과정을 서술하시오. [3점]<br>(2) 이 이차함수의 그래프가 제2, 제3, 제4사분면만을 지날 때, $a$의 값의 범위를 구하고, 그 과정을 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) $b = 4a$, $c = 4a + 5$, (2) $a \\le -\\dfrac{5}{4}$",
    "solution": "(1) 꼭짓점의 좌표가 $(-2, 5)$이므로 표준형으로 나타내면\n$y = a(x + 2)^2 + 5 = a(x^2 + 4x + 4) + 5 = ax^2 + 4ax + 4a + 5$\n따라서 $b = 4a$, $c = 4a + 5$이다.\n\n(2) 꼭짓점 $(-2, 5)$는 제2사분면 위의 점이다.\n그래프가 제2, 제3, 제4사분면만을 지나려면 위로 볼록해야 하므로 $a < 0$이어야 한다.\n또한 제1사분면을 지나지 않으려면 $y$절편이 $0$ 이하이어야 하므로\n$c = 4a + 5 \\le 0 \\implies 4a \\le -5 \\implies a \\le -\\dfrac{5}{4}$\n$a \\le -\\dfrac{5}{4}$이면 $a < 0$을 만족하고 제2, 제3, 제4사분면만을 지나므로 구하는 $a$의 값의 범위는 $a \\le -\\dfrac{5}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면 꼭짓점에서 제1사분면을 지나지 않을 볼록 방향($a<0$)과 $y$절편 경계($c\\le 0$, 등호 포함)를 모두 논증하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "표준형을 전개해 $b, c$를 $a$로 나타낸 뒤 $a<0$과 $y$절편 $c\\le 0$을 연립한다.",
    "decisiveStep": "원점 $(0, 0)$을 지날 때($c=0$)도 제1사분면을 지나지 않으므로 등호를 포함해 $a\\le -\\frac{5}{4}$로 결론짓는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
      "templateKey": null,
      "why": "제2,3,4사분면 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_SS_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-2,5)"
          }
        ],
        "goal": [
          {
            "term": "b,c식"
          },
          {
            "term": "a범위"
          }
        ],
        "method": [
          {
            "term": "표준형·사분면경계"
          }
        ],
        "condition": [
          {
            "term": "a<0"
          },
          {
            "term": "c<=0"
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
