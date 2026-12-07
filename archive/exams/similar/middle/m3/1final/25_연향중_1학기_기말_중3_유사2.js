/* 2025학년도 연향중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "25_연향중_1학기_기말_중3_유사2";
window.examDisplayTitle = "25_연향중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "25_연향중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/25_연향중_1학기_기말_중3_기출c.js",
  examFolder: "1final",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 23,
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 뜻과 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이항 정리"
    ],
    "content": "다음 중 좌변으로 모두 이항하여 정리했을 때 $x$에 대한 이차방정식인 것은? [3점]",
    "choices": [
      "$3x^2 - 4x = 3(x^2 + 1)$",
      "$(x + 2)^2 = x^2 + 4x + 4$",
      "$2x^2 - 5x + 3$",
      "$(x - 3)(2x + 1) = x^2 + 4$",
      "$4x - 7 = 9$"
    ],
    "answer": "④",
    "solution": "각 식의 모든 항을 좌변으로 이항하여 정리한다.\n• $(x - 3)(2x + 1) = x^2 + 4 \\implies 2x^2 - 5x - 3 = x^2 + 4 \\implies x^2 - 5x - 7 = 0$ (이차방정식)\n• $3x^2 - 4x = 3x^2 + 3 \\implies -4x - 3 = 0$ (일차방정식)\n• $x^2 + 4x + 4 = x^2 + 4x + 4 \\implies 0 = 0$ (항등식)\n• $2x^2 - 5x + 3$은 등호가 없으므로 방정식이 아니다.\n• $4x - 16 = 0$ (일차방정식)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개와 이항을 통해 $x^2$항이 남는 등식을 가려내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 이항해 $ax^2+bx+c=0\\;(a\\ne 0)$ 꼴이 되는 것을 고른다.",
    "decisiveStep": "$(x-3)(2x+1)=x^2+4$에서 $x^2-5x-7=0$이 됨을 확인하는 단계.",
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
      "questionUid": "PENDING_25_YH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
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
      "$9x^2 = 4$",
      "$-3x^2 + 12x = 12$",
      "$x^2 - 7x + 10 = 0$",
      "$(x - 2)^2 = 3(x - 2)$",
      "$(2x - 1)(x + 3) = -3$"
    ],
    "answer": "②",
    "solution": "각 방정식을 정리하여 근을 확인한다.\n• $-3x^2 + 12x = 12 \\implies -3(x^2 - 4x + 4) = 0 \\implies (x - 2)^2 = 0 \\implies x = 2$ (중근)\n• $9x^2 = 4 \\implies x = \\pm\\dfrac{2}{3}$\n• $(x - 2)(x - 5) = 0 \\implies x = 2$ 또는 $x = 5$\n• $(x - 2)(x - 5) = 0 \\implies x = 2$ 또는 $x = 5$\n• $2x^2 + 5x = 0 \\implies x(2x + 5) = 0 \\implies x = 0$ 또는 $x = -\\dfrac{5}{2}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌변을 정리하고 최고차항 계수 $-3$으로 나눠 완전제곱식 여부를 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 식을 $ax^2+bx+c=0$ 꼴로 정리해 완전제곱식이 되는 식을 고른다.",
    "decisiveStep": "$-3x^2+12x-12=-3(x-2)^2=0$으로 정리하는 단계.",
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
      "questionUid": "PENDING_25_YH_1F_U2_02",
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 공통근과 미정계수",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "근 대입"
    ],
    "content": "두 이차방정식 $x^2 - 2x - 8 = 0$, $x^2 - 7x + 12 = 0$의 공통인 근이 $\\dfrac{1}{4}x^2 - 2mx + 4 = 0$의 한 근일 때, 상수 $m$의 값은? [3점]",
    "choices": [
      "$1$",
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$x^2 - 2x - 8 = (x - 4)(x + 2) = 0$의 근은 $x = 4$ 또는 $x = -2$이고,\n$x^2 - 7x + 12 = (x - 4)(x - 3) = 0$의 근은 $x = 4$ 또는 $x = 3$이다.\n따라서 공통인 근은 $x = 4$이다.\n$x = 4$를 $\\dfrac{1}{4}x^2 - 2mx + 4 = 0$에 대입하면\n$\\dfrac{1}{4}(16) - 8m + 4 = 0 \\implies 8 - 8m = 0 \\implies m = 1$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식을 인수분해해 공통근을 찾고 세 번째 방정식에 대입하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 방정식의 공통근 $x=4$를 구해 $\\frac{1}{4}x^2-2mx+4=0$에 대입한다.",
    "decisiveStep": "공통근 $x=4$ 대입으로 $8-8m=0 \\implies m=1$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "공통근 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두이차방정식"
          },
          {
            "term": "공통근"
          }
        ],
        "goal": [
          {
            "term": "상수m"
          }
        ],
        "method": [
          {
            "term": "인수분해·대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_연향중_1학기_기말_중3_유사2/q03-solution.svg",
    "solutionImageCaption": "두 방정식에서 얻은 근을 같은 수직선 기준에서 맞춰 공통근을 읽는다."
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "전개 후 완전제곱식 꼴로 변형",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "pq 계산"
    ],
    "content": "이차방정식 $4(x - 1)^2 = x^2 + 4x + 1$을 $(x + p)^2 = q$의 꼴로 나타낼 때, 상수 $p, q$에 대하여 $pq$의 값은? [3점]",
    "choices": [
      "$-12$",
      "$-3$",
      "$3$",
      "$-6$",
      "$6$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하여 정리하면\n$4(x^2 - 2x + 1) = x^2 + 4x + 1 \\implies 4x^2 - 8x + 4 = x^2 + 4x + 1 \\implies 3x^2 - 12x + 3 = 0$\n양변을 $3$으로 나누고 상수항을 이항하면 $x^2 - 4x = -1$\n양변에 $4$를 더하면 $(x - 2)^2 = 3$\n따라서 $p = -2$, $q = 3$이므로 $pq = (-2) \\times 3 = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 정리한 뒤 $3$으로 나누어 완전제곱식 꼴로 고치는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$3x^2-12x+3=0$을 $3$으로 나눈 뒤 양변에 $4$를 더해 $(x-2)^2=3$으로 고친다.",
    "decisiveStep": "$p=-2, q=3$에서 $pq=-6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "전개 후 완전제곱식"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4(x-1)^2=x^2+4x+1"
          }
        ],
        "goal": [
          {
            "term": "pq"
          }
        ],
        "method": [
          {
            "term": "정리·완전제곱식"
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
    "conceptClusterKey": "근의 공식과 미정계수",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $3x^2 - 4x - p = 0$의 근이 $x = \\dfrac{q \\pm \\sqrt{19}}{3}$일 때, 유리수 $p, q$에 대하여 $p + q$의 값은? [4점]",
    "choices": [
      "$-3$",
      "$7$",
      "$3$",
      "$5$",
      "$9$"
    ],
    "answer": "②",
    "solution": "이차방정식 $3x^2 - 4x - p = 0$에 근의 공식을 적용하면\n$x = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4 \\cdot 3 \\cdot (-p)}}{6} = \\dfrac{4 \\pm \\sqrt{16 + 12p}}{6} = \\dfrac{4 \\pm 2\\sqrt{4 + 3p}}{6} = \\dfrac{2 \\pm \\sqrt{4 + 3p}}{3}$\n주어진 근 $x = \\dfrac{q \\pm \\sqrt{19}}{3}$과 비교하면 $q = 2$이고\n$4 + 3p = 19 \\implies 3p = 15 \\implies p = 5$\n따라서 $p + q = 5 + 2 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 결과를 약분한 뒤 유리수 $p, q$를 비교해 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근의 공식을 약분해 $\\frac{2\\pm\\sqrt{4+3p}}{3}$으로 만들고 계수를 비교한다.",
    "decisiveStep": "$q=2$와 $4+3p=19 \\implies p=5$에서 $p+q=7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
      "templateKey": null,
      "why": "근의 공식 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "근(q±√19)/3"
          }
        ],
        "goal": [
          {
            "term": "p+q"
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
    "conceptClusterKey": "두 근 사이에 있는 정수의 합",
    "category": "이차방정식",
    "tags": [
      "두 근 사이 정수",
      "인수분해"
    ],
    "content": "이차방정식 $4x^2 + 11x - 3 = 0$의 두 근 사이에 있는 모든 정수의 합은? [4점]",
    "choices": [
      "$-6$",
      "$-2$",
      "$0$",
      "$3$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "$4x^2 + 11x - 3 = 0$을 인수분해하면\n$(4x - 1)(x + 3) = 0 \\implies x = -3$ 또는 $x = \\dfrac{1}{4}$\n두 근 $-3$과 $\\dfrac{1}{4}$ 사이에 있는 정수는 $-2, -1, 0$이다.\n따라서 모든 정수의 합은 $-2 + (-1) + 0 = -3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "크로스 인수분해로 분수 근을 구하고 두 근 사이의 정수를 정확히 찾아 합하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(4x-1)(x+3)=0$으로 두 근 $-3, \\frac{1}{4}$을 구한다.",
    "decisiveStep": "양 끝값 $-3$은 '사이'에 포함되지 않으므로 $-2, -1, 0$만 더하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "두 근 사이 정수 합"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2+11x-3=0"
          }
        ],
        "goal": [
          {
            "term": "사이정수합"
          }
        ],
        "method": [
          {
            "term": "인수분해·범위"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "다각형의 대각선 개수 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식 활용",
      "대각선 개수"
    ],
    "content": "대각선의 총 개수가 $54$개인 다각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수는? [4점]",
    "choices": [
      "$9$개",
      "$6$개",
      "$8$개",
      "$10$개",
      "$12$개"
    ],
    "answer": "①",
    "solution": "$n$각형의 대각선의 총 개수는 $\\dfrac{n(n - 3)}{2}$이므로\n$\\dfrac{n(n - 3)}{2} = 54 \\implies n^2 - 3n - 108 = 0 \\implies (n - 12)(n + 9) = 0$\n$n \\ge 3$이므로 $n = 12$(십이각형)이다.\n따라서 한 꼭짓점에서 그을 수 있는 대각선의 개수는 $n - 3 = 12 - 3 = 9$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 총 개수 공식으로 다각형의 변 수 $n$을 구한 뒤 한 꼭짓점 대각선 수 $n-3$으로 목표를 전환한 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{n(n-3)}{2}=54$를 풀어 $n=12$를 구한 뒤 $n-3$을 계산한다.",
    "decisiveStep": "$n=12$에서 멈추지 않고 $12-3=9$개를 답하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도형·수의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "대각선 개수 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대각선총개수54"
          }
        ],
        "goal": [
          {
            "term": "한꼭짓점대각선개수"
          }
        ],
        "method": [
          {
            "term": "대각선공식·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "n>=3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_연향중_1학기_기말_중3_유사2/q07-solution.svg",
    "solutionImageCaption": "한 꼭짓점 A에서 자기 자신과 바로 양옆 두 꼭짓점을 빼면 나머지 아홉 꼭짓점으로 대각선을 그을 수 있다."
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
    "conceptClusterKey": "이차함수 그래프 위의 점 판별",
    "category": "이차함수",
    "tags": [
      "그래프 위의 점",
      "함숫값"
    ],
    "content": "다음 중 이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프 위의 점이 **아닌** 것은? [4점]",
    "choices": [
      "$(0, 0)$",
      "$(2, -2)$",
      "$(-4, 8)$",
      "$(-2, -2)$",
      "$\\left(1, -\\dfrac{1}{2}\\right)$"
    ],
    "answer": "③",
    "solution": "각 점의 $x$좌표를 $y = -\\dfrac{1}{2}x^2$에 대입하여 $y$좌표와 일치하는지 확인한다.\n• $x = -4$일 때 $y = -\\dfrac{1}{2}(-4)^2 = -8 \\ne 8$이므로 $(-4, 8)$은 그래프 위의 점이 아니다.\n• $(0, 0)$, $(2, -2)$, $(-2, -2)$, $\\left(1, -\\dfrac{1}{2}\\right)$은 모두 등식을 만족한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 분수 계수 이차함수에 좌표를 대입해 그래프 위의 점이 아닌 것을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 점의 좌표를 $y=-\\frac{1}{2}x^2$에 대입해 성립 여부를 확인한다.",
    "decisiveStep": "$(-4, 8)$ 대입 시 $y=-8$이 되어 등식이 성립하지 않음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "그래프 위의 점 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/2x^2"
          }
        ],
        "goal": [
          {
            "term": "위점이아닌것"
          }
        ],
        "method": [
          {
            "term": "좌표대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_연향중_1학기_기말_중3_유사2/q08-solution.svg",
    "solutionImageCaption": "x=-4에서 제시점과 실제 곡선 위 점의 높이를 비교한다."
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
      "x축 대칭",
      "좌표 구하기"
    ],
    "content": "원점을 꼭짓점으로 하고 점 $(3, -18)$을 지나는 이차함수의 그래프와 $x$축에 대하여 서로 대칭인 그래프가 점 $(m, 50)$을 지날 때, $m$의 값은? (단, $m < 0$) [4점]",
    "choices": [
      "$-25$",
      "$-10$",
      "$-5$",
      "$5$",
      "$10$"
    ],
    "answer": "③",
    "solution": "원점을 꼭짓점으로 하는 이차함수의 식을 $y = ax^2$이라 하고 점 $(3, -18)$을 대입하면\n$-18 = 9a \\implies a = -2$\n이 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = 2x^2$이다.\n점 $(m, 50)$을 대입하면 $50 = 2m^2 \\implies m^2 = 25$\n$m < 0$이므로 $m = -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 조건과 $x$축 대칭을 거쳐 음수 좌표 $m$을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=ax^2$에서 $a=-2$를 구하고 $x$축 대칭식 $y=2x^2$에 $(m, 50)$을 대입한다.",
    "decisiveStep": "$m^2=25$에서 조건 $m<0$에 맞는 $m=-5$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "대칭이동 좌표 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점(3,-18)"
          },
          {
            "term": "x축대칭"
          }
        ],
        "goal": [
          {
            "term": "음수m"
          }
        ],
        "method": [
          {
            "term": "대입·부호선택"
          }
        ],
        "condition": [
          {
            "term": "m<0"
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
    "conceptClusterKey": "y=ax^2+q 그래프의 성질과 평행이동",
    "category": "이차함수",
    "tags": [
      "이차함수 성질",
      "y축 평행이동"
    ],
    "content": "다음 중 이차함수 $y = -2x^2 + 5$의 그래프에 대한 설명으로 **옳지 않은** 것은? [4점]",
    "choices": [
      "위로 볼록한 포물선이다.",
      "꼭짓점의 좌표는 $(0, 5)$이다.",
      "$y = 2x^2$의 그래프와 폭이 같다.",
      "$y = -2x^2$의 그래프를 $x$축의 방향으로 $5$만큼 평행이동한 그래프이다.",
      "$x > 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "④",
    "solution": "이차함수 $y = -2x^2 + 5$는 $y = -2x^2$의 그래프를 **$y$축**의 방향으로 $5$만큼 평행이동한 그래프이다.\n따라서 $x$축의 방향으로 평행이동했다는 ①은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=-2x^2+5$의 볼록 방향, 꼭짓점, 폭, 증감, 평행이동 축을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "식 $y=-2x^2+5$에서 평행이동 방향($y$축 방향 $+5$)과 성질을 확인한다.",
    "decisiveStep": "$+5$가 $x$축 방향이 아니라 $y$축 방향 이동임을 짚어내는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "y=ax^2+q 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2+5"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "성질판별"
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
    "conceptClusterKey": "x축 평행이동 그래프에서 계수 합 구하기",
    "category": "이차함수",
    "tags": [
      "x축 평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = a(x - p)^2$의 그래프가 다음 그림과 같이 꼭짓점이 $(3, 0)$이고 $y$축과 점 $(0, -18)$에서 만날 때, $a + p$의 값은? (단, $a, p$는 상수이다.) [4점]",
    "choices": [
      "$1$",
      "$-5$",
      "$-1$",
      "$2$",
      "$5$"
    ],
    "answer": "①",
    "solution": "꼭짓점이 $(3, 0)$이므로 $p = 3$이고 $y = a(x - 3)^2$이다.\n그래프가 점 $(0, -18)$을 지나므로 $-18 = a(0 - 3)^2 = 9a \\implies a = -2$이다.\n따라서 $a + p = -2 + 3 = 1$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_x_axis_shifted_downward",
      "description": "꼭짓점이 (3,0)이고 y축과 (0,-18)에서 만나는 위로 볼록 포물선",
      "labels": [
        "3",
        "-18",
        "O"
      ],
      "reason": "좌표평면 위 x축 평행이동 포물선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(3,0)$과 $y$절편 $(0,-18)$으로 $a, p$를 구해 합을 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점에서 $p=3$을 읽고 $(0,-18)$을 대입해 $a=-2$를 구한다.",
    "decisiveStep": "$a+p=-2+3=1$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "x축 평행이동 a+p"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(3,0)"
          },
          {
            "term": "점(0,-18)"
          }
        ],
        "goal": [
          {
            "term": "a+p"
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
    "hold": "",
    "image": "assets/images/25_연향중_1학기_기말_중3_유사2/q11-problem.svg",
    "imageAlt": "꼭짓점 (3,0)과 y축 위 점 (0,-18)이 표시된 포물선.",
    "solutionImage": "assets/images/25_연향중_1학기_기말_중3_유사2/q11-solution.svg",
    "solutionImageCaption": "꼭짓점과 y절편을 대입해 얻은 포물선 식을 확인한다."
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
    "conceptClusterKey": "평행이동한 이차함수의 식 구하기",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = -2x^2$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 그래프를 나타내는 이차함수의 식은? [4점]",
    "choices": [
      "$y = -2(x - 2)^2 + 3$",
      "$y = -2(x + 2)^2 + 3$",
      "$y = -2(x + 2)^2 - 3$",
      "$y = 2(x + 2)^2 + 3$",
      "$y = -2(x - 3)^2 - 2$"
    ],
    "answer": "②",
    "solution": "$y = -2x^2$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동하면\n$y = -2\\{x - (-2)\\}^2 + 3 = -2(x + 2)^2 + 3$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 방향과 부호를 반영해 표준형 식을 세우는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=a(x-p)^2+q$에 $a=-2, p=-2, q=3$을 대입한다.",
    "decisiveStep": "$x-(-2)=x+2$ 부호를 정확히 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 식 작성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2"
          },
          {
            "term": "이동(-2,3)"
          }
        ],
        "goal": [
          {
            "term": "평행이동식"
          }
        ],
        "method": [
          {
            "term": "평행이동공식"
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
    "conceptClusterKey": "모양과 꼭짓점으로 이차함수 식 세우기",
    "category": "이차함수",
    "tags": [
      "그래프 모양",
      "꼭짓점"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{4}x^2$의 그래프와 모양이 같고, 꼭짓점의 좌표가 $(4, -2)$인 포물선을 그래프로 하는 이차함수의 식은? [4점]",
    "choices": [
      "$y = -\\dfrac{1}{4}(x - 4)^2 - 2$",
      "$y = -\\dfrac{1}{4}(x + 4)^2 - 2$",
      "$y = -\\dfrac{1}{4}(x - 4)^2 + 2$",
      "$y = \\dfrac{1}{4}(x - 4)^2 - 2$",
      "$y = -\\dfrac{1}{4}(x + 2)^2 + 4$"
    ],
    "answer": "①",
    "solution": "$y = -\\dfrac{1}{4}x^2$의 그래프와 모양이 같으므로 이차항의 계수는 $-\\dfrac{1}{4}$이다.\n꼭짓점의 좌표가 $(4, -2)$이므로 구하는 식은 $y = -\\dfrac{1}{4}(x - 4)^2 - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수와 꼭짓점 좌표를 결합해 표준형 식을 세우는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "계수 $-\\frac{1}{4}$과 꼭짓점 $(4, -2)$를 표준형에 대입한다.",
    "decisiveStep": "부호에 주의해 $y=-\\frac{1}{4}(x-4)^2-2$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "모양과 꼭짓점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "계수-1/4"
          },
          {
            "term": "꼭짓점(4,-2)"
          }
        ],
        "goal": [
          {
            "term": "이차함수식"
          }
        ],
        "method": [
          {
            "term": "표준형작성"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_연향중_1학기_기말_중3_유사2/q13-solution.svg",
    "solutionImageCaption": "이차항 계수 −1/4인 같은 모양을 꼭짓점 (4,-2)로 옮긴다."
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
    "conceptClusterKey": "꼭짓점과 y절편으로 일반형 계수 합 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "일반형"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 다음 그림과 같이 꼭짓점이 $(-1, 4)$이고 $y$축과 점 $(0, 2)$에서 만날 때, $a + b + c$의 값은? (단, $a, b, c$는 상수이다.) [4점]",
    "choices": [
      "$-8$",
      "$-2$",
      "$-4$",
      "$0$",
      "$4$"
    ],
    "answer": "③",
    "solution": "꼭짓점이 $(-1, 4)$이므로 $y = a(x + 1)^2 + 4$라 하자.\n점 $(0, 2)$를 지나므로 $2 = a(0 + 1)^2 + 4 \\implies a = -2$이다.\n전개하면 $y = -2(x^2 + 2x + 1) + 4 = -2x^2 - 4x + 2$이므로 $a = -2, b = -4, c = 2$이다.\n따라서 $a + b + c = -2 + (-4) + 2 = -4$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_vertex_y_intercept_downward",
      "description": "꼭짓점이 (-1, 4)이고 y축과 (0, 2)에서 만나는 위로 볼록 포물선",
      "labels": [
        "-1",
        "4",
        "2",
        "O"
      ],
      "reason": "꼭짓점과 y절편이 표시된 위로 볼록 포물선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 $y$절편으로 일반형을 구해 계수의 합을 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+1)^2+4$에 $(0,2)$를 대입해 $a=-2$를 구하고 전개한다.",
    "decisiveStep": "일반형 $-2x^2-4x+2$에서 $a+b+c=-4$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "why": "꼭짓점 일반형 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-1,4)"
          },
          {
            "term": "점(0,2)"
          }
        ],
        "goal": [
          {
            "term": "a+b+c"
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
    "hold": "",
    "image": "assets/images/25_연향중_1학기_기말_중3_유사2/q14-problem.svg",
    "imageAlt": "꼭짓점 (-1,4)과 y축 위 점 (0,2)가 표시된 포물선."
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
    "conceptClusterKey": "평행이동으로 완전히 포갤 수 있는 이차함수",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "그래프 폭과 방향"
    ],
    "content": "다음 &lt;보기&gt;의 이차함수 중 그 그래프를 평행이동하여 완전히 포갤 수 있는 것끼리 바르게 짝지은 것은? [4점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>ㄱ. $y = 4 - 3x^2$<br>ㄴ. $y = 3(x - 1)^2 + 2$<br>ㄷ. $y = -(x + 2)^2$<br>ㄹ. $y = 2x^2 - 5$<br>ㅁ. $y = -3(x + 1)^2 + 6$</div>",
    "choices": [
      "ㄱ과 ㄴ",
      "ㄴ과 ㅁ",
      "ㄷ과 ㄹ",
      "ㄱ과 ㅁ",
      "ㄹ과 ㅁ"
    ],
    "answer": "④",
    "solution": "평행이동하여 완전히 포갤 수 있으려면 $x^2$의 계수(폭과 볼록 방향)가 부호까지 완전히 같아야 한다.\n각 식의 이차항 계수는 ㄱ: $-3$, ㄴ: $3$, ㄷ: $-1$, ㄹ: $2$, ㅁ: $-3$이다.\n따라서 평행이동하여 포갤 수 있는 것은 ㄱ과 ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 불변량인 이차항 계수 $a$의 값과 부호를 비교해 짝짓는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 이차함수의 $x^2$ 계수가 부호까지 일치하는 쌍을 찾는다.",
    "decisiveStep": "절댓값만 같은 ㄴ($3$)과 ㄱ($-3$)을 구별해 ㄱ과 ㅁ을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 포개기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기5개이차함수"
          }
        ],
        "goal": [
          {
            "term": "포갤수있는쌍"
          }
        ],
        "method": [
          {
            "term": "이차항계수비교"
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
    "conceptClusterKey": "부호 조건에 맞는 표준형 그래프 개형 찾기",
    "category": "이차함수",
    "tags": [
      "그래프 개형",
      "꼭짓점 사분면"
    ],
    "content": "$a > 0$, $p > 0$, $q < 0$일 때, 이차함수 $y = a(x - p)^2 + q$의 그래프로 알맞은 것은? [4점]",
    "choices": [
      "아래로 볼록하고 꼭짓점이 제$1$사분면 위에 있는 포물선",
      "아래로 볼록하고 꼭짓점이 제$3$사분면 위에 있는 포물선",
      "위로 볼록하고 꼭짓점이 제$4$사분면 위에 있는 포물선",
      "위로 볼록하고 꼭짓점이 제$2$사분면 위에 있는 포물선",
      "아래로 볼록하고 꼭짓점이 제$4$사분면 위에 있는 포물선"
    ],
    "answer": "⑤",
    "solution": "$a > 0$이므로 포물선은 아래로 볼록하다.\n꼭짓점의 좌표는 $(p, q)$이고 $p > 0$, $q < 0$이므로 꼭짓점은 제$4$사분면 위에 있다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "five_parabola_quadrant_sketches",
      "description": "a>0, p>0, q<0 조건에 맞는 포물선 개형 5지선다 도형",
      "labels": [
        "O",
        "x",
        "y"
      ],
      "reason": "5지선다 포물선 개형 선택지 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a, p, q$의 부호로부터 볼록 방향과 꼭짓점 사분면을 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a>0$으로 아래로 볼록, $(p, q)$의 부호 $(+, -)$로 제4사분면 꼭짓점을 찾는다.",
    "decisiveStep": "표준형 $y=a(x-p)^2+q$에서 $p>0$이면 $x$좌표가 양수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "부호 조건 개형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "a>0,p>0,q<0"
          }
        ],
        "goal": [
          {
            "term": "알맞은그래프"
          }
        ],
        "method": [
          {
            "term": "볼록·꼭짓점사분면"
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
    "hold": "",
    "solutionImage": "assets/images/25_연향중_1학기_기말_중3_유사2/q16-solution.svg",
    "solutionImageCaption": "p>0, q<0의 조건을 만족하는 대표 개형은 위로 열리고 꼭짓점이 제4사분면에 있다."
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
    "conceptClusterKey": "꼭짓점이 직선 위에 있을 상수 조건",
    "category": "이차함수",
    "tags": [
      "꼭짓점",
      "직선 위 점"
    ],
    "content": "이차함수 $y = x^2 - 6kx + 8k^2 + 3k + 5$의 그래프의 꼭짓점이 일차함수 $y = -2x - 5$의 그래프 위에 있을 때, 모든 상수 $k$의 값의 합은? [5점]",
    "choices": [
      "$-9$",
      "$-1$",
      "$1$",
      "$10$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "이차함수의 식을 표준형으로 변형하면\n$y = (x - 3k)^2 - 9k^2 + 8k^2 + 3k + 5 = (x - 3k)^2 - k^2 + 3k + 5$\n따라서 꼭짓점의 좌표는 $(3k,\\; -k^2 + 3k + 5)$이다.\n이 점이 직선 $y = -2x - 5$ 위에 있으므로 대입하면\n$-k^2 + 3k + 5 = -2(3k) - 5 = -6k - 5$\n$k^2 - 9k - 10 = 0 \\implies (k - 10)(k + 1) = 0$\n따라서 $k = 10$ 또는 $k = -1$이므로 모든 $k$의 값의 합은 $10 + (-1) = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자가 포함된 일반형의 꼭짓점을 구하고 직선 방정식에 대입해 $k$의 이차방정식을 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(3k, -k^2+3k+5)$를 $y=-2x-5$에 대입해 $k^2-9k-10=0$을 푼다.",
    "decisiveStep": "두 해 $10$과 $-1$을 모두 구해 합 $9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "꼭짓점 직선 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수"
          },
          {
            "term": "직선y=-2x-5"
          }
        ],
        "goal": [
          {
            "term": "k의합"
          }
        ],
        "method": [
          {
            "term": "표준형·직선대입"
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
    "conceptClusterKey": "포물선이 지나지 않는 사분면 판별",
    "category": "이차함수",
    "tags": [
      "사분면",
      "표준형 변환"
    ],
    "content": "다음 중 이차함수 $y = 2x^2 + 8x + 9$의 그래프가 지나지 않는 사분면을 모두 고른 것은? [5점]",
    "choices": [
      "제$1$, 제$2$사분면",
      "제$3$, 제$4$사분면",
      "제$1$, 제$4$사분면",
      "제$2$, 제$3$사분면",
      "제$3$사분면"
    ],
    "answer": "②",
    "solution": "주어진 식을 표준형으로 변형하면\n$y = 2(x^2 + 4x) + 9 = 2(x + 2)^2 + 1$\n꼭짓점이 $(-2, 1)$이고 아래로 볼록하므로 모든 $x$에 대하여 $y \\ge 1 > 0$이다.\n따라서 그래프는 제$1$, 제$2$사분면만 지나고, 제$3$, 제$4$사분면은 지나지 않는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형으로 변환해 꼭짓점과 최솟값이 양수임을 확인하여 지나지 않는 사분면을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=2(x+2)^2+1$로 변형해 $y>0$임을 확인한다.",
    "decisiveStep": "꼭짓점 $y$좌표가 $1>0$이고 아래로 볼록하므로 $x$축 아래(제3, 4사분면)를 지나지 않음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
      "templateKey": null,
      "why": "지나지 않는 사분면"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2+8x+9"
          }
        ],
        "goal": [
          {
            "term": "안지나는사분면"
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
    "hold": "",
    "solutionImage": "assets/images/25_연향중_1학기_기말_중3_유사2/q18-solution.svg",
    "solutionImageCaption": "최솟값 1 때문에 포물선 전체가 x축 위에 놓인다."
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 x축 위에 있을 조건",
    "category": "이차함수",
    "tags": [
      "x축 위 꼭짓점",
      "표준형"
    ],
    "content": "이차함수 $y = -2x^2 - 8x + 3a - 5$의 그래프의 꼭짓점이 $x$축 위에 있을 때, 상수 $a$의 값은? [5점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "주어진 식을 표준형으로 변형하면\n$y = -2(x^2 + 4x) + 3a - 5 = -2(x^2 + 4x + 4 - 4) + 3a - 5 = -2(x + 2)^2 + 3a + 3$\n꼭짓점 $(-2, 3a + 3)$이 $x$축 위에 있으므로 $y$좌표가 $0$이어야 한다.\n$3a + 3 = 0 \\implies a = -1$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수 일반형을 표준형으로 고친 뒤 꼭짓점의 $y$좌표가 $0$이 되는 $a$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$-2$로 묶어 표준형으로 변형하고 꼭짓점의 $y$좌표를 $0$으로 둔다.",
    "decisiveStep": "$-2\\times(-4)=+8$을 더해 $3a+3=0$을 푸는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "꼭짓점 x축 조건"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2-8x+3a-5"
          }
        ],
        "goal": [
          {
            "term": "상수a"
          }
        ],
        "method": [
          {
            "term": "표준형·y좌표0"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_연향중_1학기_기말_중3_유사2/q19-solution.svg",
    "solutionImageCaption": "a=-1에서 꼭짓점이 x축에 놓이는 모습을 확인한다."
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
    "conceptClusterKey": "대칭축·절편과 계수 식의 부호 판별",
    "category": "이차함수",
    "tags": [
      "계수의 부호",
      "대칭축"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 아래 그림과 같이 아래로 볼록하고, 대칭축이 직선 $x = 2$이며, $x$축과 점 $(-1, 0)$에서 만날 때, 다음 중 옳은 것은? (단, $a, b, c$는 상수이다.) [5점]",
    "choices": [
      "$a < 0$",
      "$b > 0$",
      "$c > 0$",
      "$a - b + c > 0$",
      "$4a + 2b + c < 0$"
    ],
    "answer": "⑤",
    "solution": "그래프가 아래로 볼록하므로 $a > 0$이다.\n대칭축이 $x = 2$이므로 $-\\dfrac{b}{2a} = 2 \\implies b = -4a < 0$이다.\n대칭축 $x = 2$와 한 $x$절편 $(-1, 0)$에 의해 다른 $x$절편은 $(5, 0)$이므로\n$y = a(x + 1)(x - 5) = ax^2 - 4ax - 5a$, 즉 $c = -5a < 0$이다.\n• $4a + 2b + c$는 $x = 2$일 때의 함숫값(꼭짓점의 $y$좌표)이므로 $a(2 + 1)(2 - 5) = -9a < 0$ (참)\n• $a - b + c$는 $x = -1$일 때의 함숫값이므로 $0$이다. (거짓)",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_axis_x_intercept_signs_upward",
      "description": "아래로 볼록하고 대칭축 x=2가 점선으로 표시되며 (-1,0)을 지나는 포물선 y=ax^2+bx+c",
      "labels": [
        "x=2",
        "-1",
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
    "difficultyReason": "대칭축과 한 $x$절편으로 계수를 $a$로 통일하고 $x=2$의 함숫값 $4a+2b+c$ 부호를 판별하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "대칭성으로 다른 $x$절편 $5$를 구해 $y=a(x+1)(x-5)$로 전개한 뒤 함숫값 부호를 판별한다.",
    "decisiveStep": "$4a+2b+c$가 $x=2$에서의 함숫값 $-9a<0$임을 해석하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "대칭축 계수 부호"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭축x=2"
          },
          {
            "term": "점(-1,0)"
          }
        ],
        "goal": [
          {
            "term": "옳은부등식"
          }
        ],
        "method": [
          {
            "term": "인수형·함숫값부호"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/25_연향중_1학기_기말_중3_유사2/q20-problem.svg",
    "imageAlt": "아래로 볼록하며, 대칭축 x=2와 주어진 x절편 (-1,0)이 표시된 대표 포물선."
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정수 해를 갖기 위한 자연수 조건",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "정수 해 조건",
      "제곱수"
    ],
    "content": "[서·논술형 1] 이차방정식 $x^2 - 6x + a - 2 = 0$의 해가 모두 정수가 되도록 하는 자연수 $a$의 값을 모두 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$2, 7, 10, 11$",
    "solution": "근의 공식을 이용하면\n$x = 3 \\pm \\sqrt{(-3)^2 - (a - 2)} = 3 \\pm \\sqrt{11 - a}$\n해가 모두 정수가 되려면 근호 안의 수 $11 - a$가 $0$ 이상의 제곱수여야 한다.\n$a$는 자연수이므로 $11 - a < 11$이고, 가능한 제곱수는 $0, 1, 4, 9$이다.\n• $11 - a = 0 \\implies a = 11$\n• $11 - a = 1 \\implies a = 10$\n• $11 - a = 4 \\implies a = 7$\n• $11 - a = 9 \\implies a = 2$\n따라서 구하는 자연수 $a$의 값은 $2, 7, 10, 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식의 근호 안이 $0$ 이상의 제곱수가 되도록 자연수 $a$를 빠짐없이 찾는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "근의 공식 $x=3\\pm\\sqrt{11-a}$에서 $11-a$가 $0, 1, 4, 9$가 되는 $a$를 구한다.",
    "decisiveStep": "중근이 되는 $11-a=0$($a=11$)을 빠뜨리지 않고 모두 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "정수 해 조건 제곱수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION",
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x^2-6x+a-2=0"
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
            "term": "정수해"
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
    "hold": "",
    "solutionImage": "assets/images/25_연향중_1학기_기말_중3_유사2/q21-solution.svg",
    "solutionImageCaption": "자연수 a 조건에서 가능한 11−a의 제곱수만 가려낸다."
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축의 방정식과 두 점으로 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "서술형",
      "이차함수의 식 구하기",
      "축의 방정식"
    ],
    "content": "[서·논술형 2] 축의 방정식이 $x = 3$이고, 두 점 $(1, -2)$, $(0, -12)$를 지나는 포물선을 그래프로 하는 이차함수의 식을 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$y = -2(x - 3)^2 + 6$ (또는 $y = -2x^2 + 12x - 12$)",
    "solution": "축의 방정식이 $x = 3$이므로 구하는 이차함수의 식을\n$y = a(x - 3)^2 + q$ $(a \\ne 0)$\n라 하자. 두 점 $(1, -2)$, $(0, -12)$를 각각 대입하면\n$4a + q = -2$, $9a + q = -12$\n두 식을 변끼리 빼면 $5a = -10 \\implies a = -2$\n$a = -2$를 $4a + q = -2$에 대입하면 $-8 + q = -2 \\implies q = 6$\n따라서 구하는 이차함수의 식은 $y = -2(x - 3)^2 + 6$ (또는 $y = -2x^2 + 12x - 12$)이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축의 방정식으로 표준형을 세우고 두 점을 대입해 연립일차방정식으로 $a, q$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x-3)^2+q$에 두 점을 대입해 $a, q$를 연립해 구한다.",
    "decisiveStep": "두 식을 빼서 $5a=-10 \\implies a=-2, q=6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "why": "축과 두 점 식 구하기"
    },
    "crossConceptKeys": [
      "CC_LINEAR_SYSTEM"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "축x=3"
          },
          {
            "term": "두점(1,-2),(0,-12)"
          }
        ],
        "goal": [
          {
            "term": "이차함수식"
          }
        ],
        "method": [
          {
            "term": "표준형·연립방정식"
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
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "지나지 않는 사분면 조건과 계수 부호 역추론",
    "category": "이차함수",
    "tags": [
      "서술형",
      "사분면 조건",
      "계수 부호"
    ],
    "content": "[서·논술형 3] 이차함수 $y = ax^2 + bx + c$의 그래프가 제$4$사분면만을 지나지 않을 때, $a, b, c$의 부호를 각각 구하고, 이차함수 $y = cx^2 + ax + b$의 그래프의 개형을 설명하시오. (단, $a, b, c$는 상수이고 $c \\ne 0$이다.) [8점]",
    "choices": [],
    "answer": "$a > 0, b > 0, c > 0$이고, $y = cx^2 + ax + b$는 아래로 볼록하며 대칭축이 $y$축의 왼쪽에 있고 $y$축과 양의 부분에서 만나는 포물선이다.",
    "solution": "이차함수 $y = ax^2 + bx + c$의 그래프가 제$4$사분면만을 지나지 않으려면 제$1, 2, 3$사분면을 모두 지나야 한다.\n• 위로 볼록하면 $x$가 커질 때 항상 제$4$사분면을 지나므로 아래로 볼록해야 한다. 따라서 $a > 0$이다.\n• $x > 0$일 때 $y < 0$인 점이 없어야 제$4$사분면을 지나지 않으므로 $y$절편 $c \\ge 0$이고, $c \\ne 0$이므로 $c > 0$이다.\n• 제$3$사분면을 지나야 하므로 꼭짓점의 $x$좌표가 음수여야 한다. 즉 $-\\dfrac{b}{2a} < 0$이고 $a > 0$이므로 $b > 0$이다.\n이제 $y = cx^2 + ax + b$의 그래프는 $c > 0$이므로 아래로 볼록하고, 대칭축 $x = -\\dfrac{a}{2c} < 0$이므로 축이 $y$축의 왼쪽에 있으며, $y$절편 $b > 0$이므로 $y$축과 양의 부분에서 만난다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면만 지나지 않을 조건으로 $a, b, c$ 부호를 역추론하고 계수를 재배치한 포물선의 개형을 논술하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "볼록 방향($a>0$), $y$절편($c>0$), 축의 위치($b>0$)를 차례로 결정한 뒤 $y=cx^2+ax+b$의 개형을 분석한다.",
    "decisiveStep": "$c>0, a>0, b>0$을 바탕으로 볼록 방향·축 위치·$y$절편 부호를 모두 서술하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
      "templateKey": null,
      "why": "제4사분면 제외 부호 역추론"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_YH_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "제4사분면만안지남"
          }
        ],
        "goal": [
          {
            "term": "a,b,c부호"
          },
          {
            "term": "y=cx^2+ax+b개형"
          }
        ],
        "method": [
          {
            "term": "포물선개형역추론"
          }
        ],
        "condition": [
          {
            "term": "c!=0"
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
