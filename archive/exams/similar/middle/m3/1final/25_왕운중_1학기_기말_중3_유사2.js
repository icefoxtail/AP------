/* 2025학년도 왕운중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "25_왕운중_1학기_기말_중3_유사2";
window.examDisplayTitle = "25_왕운중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "25_왕운중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/25_왕운중_1학기_기말_중3_기출c.js",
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 뜻과 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이항 정리"
    ],
    "content": "다음 중에서 $x$에 대한 이차방정식인 것은? [3점]",
    "choices": [
      "$-2x^2 + 5x - 1$",
      "$\\dfrac{2}{x^2} + 3x = 1$",
      "$\\dfrac{1}{3}x^2 - 4x + 2 = \\dfrac{1}{3}x^2$",
      "$(x + 2)(x - 5) = 3x$",
      "$x^3 + 3x - 2 = 0$"
    ],
    "answer": "④",
    "solution": "모든 항을 좌변으로 이항하여 정리했을 때 $ax^2 + bx + c = 0$ $(a \\ne 0)$ 꼴이 되는 것을 찾는다.\n• $(x + 2)(x - 5) = 3x \\implies x^2 - 3x - 10 = 3x \\implies x^2 - 6x - 10 = 0$ (이차방정식)\n• $-2x^2 + 5x - 1$은 등호가 없으므로 방정식이 아니다.\n• $\\dfrac{2}{x^2} + 3x = 1$은 분모에 $x^2$이 있으므로 다항방정식이 아니다.\n• $\\dfrac{1}{3}x^2 - 4x + 2 = \\dfrac{1}{3}x^2 \\implies -4x + 2 = 0$ (일차방정식)\n• $x^3 + 3x - 2 = 0$ (삼차방정식)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개·분수식·소거·삼차식 함정을 피해 이차방정식을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 이항해 $x^2$항이 남는 다항등식을 고른다.",
    "decisiveStep": "$(x+2)(x-5)=3x$가 $x^2-6x-10=0$으로 정리됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_01",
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
    "conceptClusterKey": "제한된 범위에서 이차방정식의 해",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "집합 조건"
    ],
    "content": "$x$의 값이 $-3, -2, -1, 0, 1$일 때, 이차방정식 $x^2 + x - 2 = 2x + 4$의 해는? [3점]",
    "choices": [
      "$x = -3$",
      "$x = -2$",
      "$x = -1$",
      "$x = 1$",
      "$x = -2$ 또는 $x = 3$"
    ],
    "answer": "②",
    "solution": "우변의 항을 좌변으로 이항하여 정리하면\n$x^2 - x - 6 = 0 \\implies (x + 2)(x - 3) = 0$\n따라서 $x = -2$ 또는 $x = 3$이다.\n이 중 주어진 $x$의 값 $-3, -2, -1, 0, 1$에 속하는 것은 $x = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 풀어 얻은 두 근 중 주어진 집합에 속하는 해만 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-x-6=0$을 풀어 $-2$와 $3$을 구한 뒤 주어진 $x$의 값에서 고른다.",
    "decisiveStep": "$x=3$이 주어진 범위에 없으므로 $x=-2$만 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "제한된 해 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x범위"
          },
          {
            "term": "x^2+x-2=2x+4"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "인수분해·범위선택"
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
    "conceptClusterKey": "인수분해와 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "두 근의 차"
    ],
    "content": "이차방정식 $x^2 + 2x - 24 = 0$의 두 근 중 큰 근에서 작은 근을 뺀 값은? [3점]",
    "choices": [
      "$2$",
      "$6$",
      "$10$",
      "$8$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$x^2 + 2x - 24 = (x + 6)(x - 4) = 0$이므로 두 근은 $x = -6$ 또는 $x = 4$이다.\n따라서 큰 근에서 작은 근을 뺀 값은 $4 - (-6) = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 근을 구해 큰 근과 작은 근의 차를 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(x+6)(x-4)=0$으로 두 근 $4, -6$을 구해 뺀다.",
    "decisiveStep": "$4-(-6)=10$을 부호 오류 없이 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+2x-24=0"
          }
        ],
        "goal": [
          {
            "term": "큰근-작은근"
          }
        ],
        "method": [
          {
            "term": "인수분해"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근 조건과 중근 구하기",
    "category": "이차방정식",
    "tags": [
      "중근",
      "상수와 중근"
    ],
    "content": "이차방정식 $x^2 - 14x + a + 5 = 0$이 중근을 가질 때, 상수 $a$의 값과 중근을 차례로 구하면? [3점]",
    "choices": [
      "$a = 44, x = -7$",
      "$a = 44, x = 7$",
      "$a = 49, x = 7$",
      "$a = 54, x = 7$",
      "$a = 39, x = -7$"
    ],
    "answer": "②",
    "solution": "중근을 가지려면 상수항이 일차항 계수의 절반의 제곱과 같아야 하므로\n$a + 5 = \\left(-\\dfrac{14}{2}\\right)^2 = 49 \\implies a = 44$\n이때 방정식은 $x^2 - 14x + 49 = (x - 7)^2 = 0$이므로 중근은 $x = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 조건으로 상수 $a$와 중근을 함께 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a+5=(-7)^2$으로 $a=44$를 구하고 $(x-7)^2=0$에서 중근을 읽는다.",
    "decisiveStep": "$(x-7)^2=0$의 중근 부호가 $+7$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근과 상수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중근조건"
          }
        ],
        "goal": [
          {
            "term": "a와중근"
          }
        ],
        "method": [
          {
            "term": "완전제곱식조건"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q04-solution.svg",
    "solutionImageCaption": "한 점에서 x축에 닿는 포물선이 뜻하는 중근"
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
    "conceptClusterKey": "제곱근 풀이와 해 비교",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "계수 비교"
    ],
    "content": "이차방정식 $2(x + a)^2 = 10$의 해가 $x = -\\dfrac{3}{5} \\pm \\sqrt{b}$일 때, $ab$의 값은? (단, $a, b$는 유리수이다.) [4점]",
    "choices": [
      "$3$",
      "$-3$",
      "$-\\dfrac{3}{5}$",
      "$\\dfrac{3}{5}$",
      "$5$"
    ],
    "answer": "①",
    "solution": "양변을 $2$로 나누면 $(x + a)^2 = 5$이므로 $x + a = \\pm\\sqrt{5} \\implies x = -a \\pm \\sqrt{5}$이다.\n주어진 해 $x = -\\dfrac{3}{5} \\pm \\sqrt{b}$와 비교하면 $-a = -\\dfrac{3}{5} \\implies a = \\dfrac{3}{5}$, $b = 5$이다.\n따라서 $ab = \\dfrac{3}{5} \\times 5 = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 $2$로 나눈 뒤 제곱근 해를 비교해 $a, b$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+a)^2=5$에서 $x=-a\\pm\\sqrt{5}$를 구해 주어진 해와 비교한다.",
    "decisiveStep": "$-a=-\\frac{3}{5}$에서 $a=\\frac{3}{5}$을 구해 $ab=3$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "제곱근 해 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2(x+a)^2=10"
          }
        ],
        "goal": [
          {
            "term": "ab"
          }
        ],
        "method": [
          {
            "term": "제곱근·계수비교"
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
    "conceptClusterKey": "분수 계수 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "분수 계수",
      "근의 공식"
    ],
    "content": "이차방정식 $\\dfrac{(x - 2)(x + 3)}{2} = \\dfrac{x(x - 1)}{3} - \\dfrac{7}{6}$의 해는? [4점]",
    "choices": [
      "$x = \\dfrac{5 \\pm \\sqrt{69}}{2}$",
      "$x = \\dfrac{-5 \\pm \\sqrt{19}}{2}$",
      "$x = \\dfrac{-5 \\pm \\sqrt{59}}{2}$",
      "$x = -5 \\pm \\sqrt{69}$",
      "$x = \\dfrac{-5 \\pm \\sqrt{69}}{2}$"
    ],
    "answer": "⑤",
    "solution": "양변에 분모의 최소공배수 $6$을 곱하면\n$3(x - 2)(x + 3) = 2x(x - 1) - 7$\n$3(x^2 + x - 6) = 2x^2 - 2x - 7$\n$3x^2 + 3x - 18 = 2x^2 - 2x - 7 \\implies x^2 + 5x - 11 = 0$\n근의 공식에 대입하면 $x = \\dfrac{-5 \\pm \\sqrt{5^2 - 4 \\cdot 1 \\cdot (-11)}}{2} = \\dfrac{-5 \\pm \\sqrt{69}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 없앤 뒤 식을 정리하여 근의 공식으로 무리근을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $6$을 곱해 $x^2+5x-11=0$으로 정리한 뒤 근의 공식을 쓴다.",
    "decisiveStep": "근의 공식 근호 안 $25+44=69$를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "분수 계수 근의 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "분수계수방정식"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "통분·근의공식"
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
    "conceptClusterKey": "공통근이 주어질 때 계수의 곱",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "근 대입"
    ],
    "content": "두 이차방정식 $x^2 + 3x + m = 0$, $nx^2 - \\dfrac{1}{2}x - 9 = 0$의 공통인 해가 $x = -2$일 때, 상수 $m, n$에 대하여 $mn$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x = -2$를 $x^2 + 3x + m = 0$에 대입하면 $(-2)^2 + 3(-2) + m = 0 \\implies 4 - 6 + m = 0 \\implies m = 2$이다.\n$x = -2$를 $nx^2 - \\dfrac{1}{2}x - 9 = 0$에 대입하면 $4n + 1 - 9 = 0 \\implies 4n = 8 \\implies n = 2$이다.\n따라서 $mn = 2 \\times 2 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통해 $x=-2$를 두 방정식에 각각 대입해 $m, n$을 구하고 곱하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 식에 $x=-2$를 각각 대입해 $m=2, n=2$를 구한다.",
    "decisiveStep": "$-\\frac{1}{2}(-2)=+1$ 부호에 주의해 $n=2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "공통해 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "공통해-2"
          }
        ],
        "goal": [
          {
            "term": "mn"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주사위 확률과 중근 조건의 융합",
    "category": "이차방정식",
    "tags": [
      "중근 조건",
      "확률"
    ],
    "content": "한 개의 주사위를 두 번 던져서 처음 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라 할 때, 이차방정식 $ax^2 + bx + \\dfrac{1}{4}a = 0$이 중근을 가질 확률은? [4점]",
    "choices": [
      "$\\dfrac{1}{36}$",
      "$\\dfrac{1}{18}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{12}$",
      "$\\dfrac{1}{9}$"
    ],
    "answer": "③",
    "solution": "이차방정식 $ax^2 + bx + \\dfrac{1}{4}a = 0$이 중근을 가지려면 근의 공식의 근호 안이 $0$이어야 하므로\n$b^2 - 4 \\cdot a \\cdot \\dfrac{1}{4}a = 0 \\implies b^2 - a^2 = 0 \\implies b^2 = a^2$\n$a, b$는 주사위의 눈($1$ 이상 $6$ 이하의 자연수)이므로 $a = b$이다.\n만족하는 순서쌍 $(a, b)$는 $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$의 $6$가지이고, 전체 경우의 수는 $36$가지이므로 구하는 확률은 $\\dfrac{6}{36} = \\dfrac{1}{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건 방정식 $b^2=a^2$을 세우고 주사위 눈의 자연수 조건으로 순서쌍을 세어 확률을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$b^2-4a(\\frac{1}{4}a)=0$에서 $a=b$를 유도하고 $36$가지 중 $6$가지를 센다.",
    "decisiveStep": "$a, b>0$이므로 $b^2=a^2$에서 $a=b$인 $6$가지 순서쌍만 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 확률 융합"
    },
    "crossConceptKeys": [
      "CC_PROBABILITY_DICE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위눈a,b"
          },
          {
            "term": "중근조건"
          }
        ],
        "goal": [
          {
            "term": "확률"
          }
        ],
        "method": [
          {
            "term": "중근조건·경우의수"
          }
        ],
        "condition": [
          {
            "term": "1<=a,b<=6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q08-solution.svg",
    "solutionImageCaption": "주사위의 36개 순서쌍 중 같은 눈의 여섯 쌍"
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
    "conceptClusterKey": "두 근으로부터 계수의 비 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식 작성",
      "비례식"
    ],
    "content": "이차방정식 $ax^2 + bx + c = 0$의 해가 $x = \\dfrac{1}{3}$ 또는 $x = -2$일 때, $(a + b) : (b + c)$를 가장 간단한 자연수의 비로 나타내면? (단, $a, b, c$는 상수이고 $a > 0$이다.) [4점]",
    "choices": [
      "$3 : 8$",
      "$5 : 2$",
      "$7 : 3$",
      "$8 : 5$",
      "$8 : 3$"
    ],
    "answer": "⑤",
    "solution": "두 근이 $\\dfrac{1}{3}, -2$이고 $x^2$의 계수가 $a$인 이차방정식은\n$a\\left(x - \\dfrac{1}{3}\\right)(x + 2) = a\\left(x^2 + \\dfrac{5}{3}x - \\dfrac{2}{3}\\right) = 0$\n따라서 $b = \\dfrac{5}{3}a$, $c = -\\dfrac{2}{3}a$이다.\n$a + b = a + \\dfrac{5}{3}a = \\dfrac{8}{3}a$, $b + c = \\dfrac{5}{3}a - \\dfrac{2}{3}a = a$이므로\n$(a + b) : (b + c) = \\dfrac{8}{3}a : a = 8 : 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근으로부터 $b, c$를 $a$로 표현해 $(a+b):(b+c)$를 가장 간단한 자연수의 비로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a(x-\\frac{1}{3})(x+2)=0$을 전개해 $b, c$를 $a$로 나타낸다.",
    "decisiveStep": "$\\frac{8}{3}a : a$를 자연수 비 $8:3$으로 정리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "두 근과 계수 비"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "해1/3,-2"
          }
        ],
        "goal": [
          {
            "term": "(a+b):(b+c)"
          }
        ],
        "method": [
          {
            "term": "인수형·비례식"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "두 정사각형의 넓이 합 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식 활용",
      "정사각형 넓이"
    ],
    "content": "크고 작은 두 개의 정사각형이 있다. 두 정사각형의 넓이의 합은 $353\\text{ cm}^2$이고, 작은 정사각형의 한 변의 길이는 큰 정사각형의 한 변의 길이보다 $9\\text{ cm}$만큼 짧다. 이때 작은 정사각형의 한 변의 길이는? [4점]",
    "choices": [
      "$6\\text{ cm}$",
      "$9\\text{ cm}$",
      "$11\\text{ cm}$",
      "$17\\text{ cm}$",
      "$8\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "작은 정사각형의 한 변의 길이를 $x\\text{ cm}$ $(x > 0)$라 하면 큰 정사각형의 한 변의 길이는 $(x + 9)\\text{ cm}$이다.\n넓이의 합이 $353\\text{ cm}^2$이므로\n$x^2 + (x + 9)^2 = 353 \\implies 2x^2 + 18x + 81 = 353$\n$2x^2 + 18x - 272 = 0 \\implies x^2 + 9x - 136 = 0 \\implies (x - 8)(x + 17) = 0$\n$x > 0$이므로 $x = 8$이다. 따라서 작은 정사각형의 한 변의 길이는 $8\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형의 넓이 합 방정식을 세워 작은 정사각형의 한 변을 구하는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "작은 정사각형 한 변을 $x$로 놓고 $x^2+(x+9)^2=353$을 푼다.",
    "decisiveStep": "$(x-8)(x+17)=0$에서 양수 해 $x=8$을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "두 정사각형 넓이 합"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "넓이합353"
          },
          {
            "term": "변차이9"
          }
        ],
        "goal": [
          {
            "term": "작은정사각형한변"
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
    "hold": "",
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q10-solution.svg",
    "solutionImageCaption": "넓이 합 353을 만족하는 두 실제 정사각형"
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
    "conceptClusterKey": "이차함수가 되기 위한 계수 조건",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻",
      "미정계수 조건"
    ],
    "content": "함수 $y = 2ax(x - 1) - (3x + 1)(2x - 5)$가 $x$에 대한 이차함수가 되기 위해 상수 $a$가 될 수 **없는** 값은? [4점]",
    "choices": [
      "$-3$",
      "$3$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "우변을 전개하여 $x$에 대한 내림차순으로 정리하면\n$y = (2ax^2 - 2ax) - (6x^2 - 13x - 5) = (2a - 6)x^2 + (-2a + 13)x + 5$\n이 식이 $x$에 대한 이차함수가 되려면 $x^2$의 계수가 $0$이 아니어야 하므로\n$2a - 6 \\ne 0 \\implies a \\ne 3$\n따라서 $a$가 될 수 없는 값은 $3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식을 전개해 $x^2$항의 계수가 $0$이 되지 않을 조건을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 전개해 $x^2$의 계수 $2a-6\\ne 0$을 푼다.",
    "decisiveStep": "$2a-6=0$이 되는 $a=3$을 제외해야 함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수 계수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "전개식"
          }
        ],
        "goal": [
          {
            "term": "a될수없는값"
          }
        ],
        "method": [
          {
            "term": "이차항계수!=0"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "문장제 이차함수의 함숫값 차",
    "category": "이차함수",
    "tags": [
      "이차함수 활용",
      "함숫값"
    ],
    "content": "가로의 길이가 $(2x + 1)\\text{ cm}$, 세로의 길이가 $(x + 4)\\text{ cm}$인 직사각형의 넓이를 $y\\text{ cm}^2$이라 하고 $y = f(x)$라 할 때, $f(5) - f(2)$의 값은? [4점]",
    "choices": [
      "$59$",
      "$69$",
      "$63$",
      "$71$",
      "$99$"
    ],
    "answer": "②",
    "solution": "직사각형의 넓이는 $f(x) = (2x + 1)(x + 4)$이다.\n$f(5) = (2 \\cdot 5 + 1)(5 + 4) = 11 \\times 9 = 99$\n$f(2) = (2 \\cdot 2 + 1)(2 + 4) = 5 \\times 6 = 30$\n따라서 $f(5) - f(2) = 99 - 30 = 69$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 넓이 함수 $f(x)$를 세워 두 함숫값의 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$f(x)=(2x+1)(x+4)$에 $x=5, 2$를 각각 대입해 뺀다.",
    "decisiveStep": "$f(5)=99, f(2)=30$에서 $99-30=69$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VALUE",
      "templateKey": null,
      "why": "넓이 함숫값 차"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형가로세로"
          }
        ],
        "goal": [
          {
            "term": "f(5)-f(2)"
          }
        ],
        "method": [
          {
            "term": "관계식·대입"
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
    "conceptClusterKey": "그래프의 폭 비교",
    "category": "이차함수",
    "tags": [
      "그래프의 폭",
      "계수의 절댓값"
    ],
    "content": "다음 &lt;보기&gt;의 이차함수에서 그 그래프의 폭이 넓은 것부터 차례로 나열한 것은? [4점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>ㄱ. $y = -2x^2$ &emsp; ㄴ. $y = \\dfrac{2}{5}x^2$ &emsp; ㄷ. $y = -\\dfrac{5}{2}x^2$ &emsp; ㄹ. $y = 5x^2$</div>",
    "choices": [
      "ㄹ - ㄷ - ㄱ - ㄴ",
      "ㄴ - ㄷ - ㄱ - ㄹ",
      "ㄱ - ㄴ - ㄷ - ㄹ",
      "ㄷ - ㄱ - ㄴ - ㄹ",
      "ㄴ - ㄱ - ㄷ - ㄹ"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 작을수록 폭이 넓다.\n각 계수의 절댓값은 ㄴ: $\\dfrac{2}{5} = 0.4$, ㄱ: $|-2| = 2$, ㄷ: $\\left|-\\dfrac{5}{2}\\right| = 2.5$, ㄹ: $|5| = 5$이다.\n따라서 폭이 넓은 것부터 차례로 나열하면 ㄴ - ㄱ - ㄷ - ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|a|$가 작을수록 폭이 넓다는 성질로 네 그래프를 순서대로 나열하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 계수의 절댓값을 비교해 작은 값부터 나열한다.",
    "decisiveStep": "'넓은 것부터' 순서이므로 $|a|$ 오름차순인 ㄴ-ㄱ-ㄷ-ㄹ을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "폭 넓은 순서 나열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기4개이차함수"
          }
        ],
        "goal": [
          {
            "term": "폭넓은순서"
          }
        ],
        "method": [
          {
            "term": "절댓값비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q13-solution.svg",
    "solutionImageCaption": "위쪽으로 맞춰 같은 높이에서 포물선 폭을 비교"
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
    "conceptClusterKey": "y축 평행이동과 대칭점의 곱",
    "category": "이차함수",
    "tags": [
      "y축 평행이동",
      "모든 k의 곱"
    ],
    "content": "이차함수 $y = 4x^2$의 그래프를 $y$축의 방향으로 $-5$만큼 평행이동한 그래프가 점 $(k, 31)$을 지날 때, 모든 $k$의 값의 곱은? [4점]",
    "choices": [
      "$-16$",
      "$-6$",
      "$-9$",
      "$6$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$y = 4x^2$을 $y$축의 방향으로 $-5$만큼 평행이동한 식은 $y = 4x^2 - 5$이다.\n이 그래프가 점 $(k, 31)$을 지나므로 $31 = 4k^2 - 5 \\implies 4k^2 = 36 \\implies k^2 = 9 \\implies k = \\pm 3$이다.\n따라서 모든 $k$의 값의 곱은 $3 \\times (-3) = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 평행이동 식에 점을 대입해 두 $k$의 곱을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=4x^2-5$에 $(k, 31)$을 대입해 $k=\\pm 3$을 구한다.",
    "decisiveStep": "$3\\times(-3)=-9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "y축 이동과 k의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=4x^2"
          },
          {
            "term": "점(k,31)"
          }
        ],
        "goal": [
          {
            "term": "모든k의곱"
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
    "conceptClusterKey": "평행이동 식 비교",
    "category": "이차함수",
    "tags": [
      "x축 평행이동",
      "계수 비교"
    ],
    "content": "이차함수 $y = ax^2 - 4$의 그래프를 $x$축의 방향으로 $-3$만큼 평행이동하였더니 이차함수 $y = -2(x + b)^2 - 4$의 그래프와 일치하였다. 이때 $a + b$의 값은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$1$",
      "$-5$",
      "$-1$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$y = ax^2 - 4$의 그래프를 $x$축의 방향으로 $-3$만큼 평행이동한 식은 $y = a(x + 3)^2 - 4$이다.\n이 식이 $y = -2(x + b)^2 - 4$와 일치하므로 $a = -2$, $b = 3$이다.\n따라서 $a + b = -2 + 3 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 음의 방향 평행이동 식을 세워 계수를 비교하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+3)^2-4$와 $y=-2(x+b)^2-4$의 계수를 비교한다.",
    "decisiveStep": "$a=-2, b=3$을 정확히 읽어 $a+b=1$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x축이동-3"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "표준형비교"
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
    "conceptClusterKey": "이차함수 개형과 일차함수 개형 연결",
    "category": "이차함수",
    "tags": [
      "부호 판별",
      "일차함수 그래프"
    ],
    "content": "이차함수 $y = a(x + 2)^2 + b$의 그래프가 아래 그림과 같이 아래로 볼록하고 꼭짓점이 제$3$사분면 위에 있을 때, 일차함수 $y = ax + b$의 그래프로 알맞은 것은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "오른쪽 위로 향하고 $y$축의 음의 부분과 만나는 직선",
      "오른쪽 위로 향하고 $y$축의 양의 부분과 만나는 직선",
      "오른쪽 아래로 향하고 $y$축의 음의 부분과 만나는 직선",
      "오른쪽 아래로 향하고 $y$축의 양의 부분과 만나는 직선",
      "원점을 지나고 오른쪽 위로 향하는 직선"
    ],
    "answer": "①",
    "solution": "이차함수 $y = a(x + 2)^2 + b$의 그래프가 아래로 볼록하므로 $a > 0$이고,\n꼭짓점 $(-2, b)$가 제$3$사분면 위에 있으므로 $b < 0$이다.\n따라서 일차함수 $y = ax + b$는 기울기 $a > 0$이므로 오른쪽 위로 향하고, $y$절편 $b < 0$이므로 $y$축의 음의 부분과 만난다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_to_linear_graph_signs",
      "description": "꼭짓점이 제3사분면 (-2, b)에 있고 아래로 볼록한 포물선 y=a(x+2)^2+b 및 일차함수 개형 5지선다",
      "labels": [
        "-2",
        "O"
      ],
      "reason": "이차함수 개형과 일차함수 5지선다 연계 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 볼록 방향과 꼭짓점 위치로 $a, b$ 부호를 정하고 일차함수 직선 개형을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "아래로 볼록($a>0$)과 꼭짓점 제3사분면($b<0$)을 읽어 $y=ax+b$의 기울기와 $y$절편 부호를 판별한다.",
    "decisiveStep": "기울기 양수(우상향)와 $y$절편 음수를 결합하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "이차-일차함수 부호 연계"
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
      "questionUid": "PENDING_25_WW_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=a(x+2)^2+b"
          }
        ],
        "goal": [
          {
            "term": "y=ax+b개형"
          }
        ],
        "method": [
          {
            "term": "부호판별·직선개형"
          }
        ],
        "condition": [
          {
            "term": "a>0,b<0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/25_왕운중_1학기_기말_중3_유사2/q16-problem.svg",
    "imageAlt": "왼쪽 아래에 꼭짓점 V가 있는 위로 열린 포물선의 모식도이다. 꼭짓점의 x좌표 −2만 눈금에 표시하고 세로 위치는 x축 아래라는 조건만 보여 준다. a나 b의 실제 수치는 정하지 않는다.",
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q16-solution.svg",
    "solutionImageCaption": "기울기는 양수이고 y절편은 음수인 일차함수"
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
    "conceptClusterKey": "꼭짓점과 y절편으로 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "일반형"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 오른쪽 그림과 같이 꼭짓점이 $(-1, 5)$이고 $y$축과 점 $(0, 3)$에서 만날 때, 이 이차함수의 식은? (단, $a, b, c$는 상수이다.) [5점]",
    "choices": [
      "$y = -2x^2 + 4x + 3$",
      "$y = -2x^2 - 2x + 3$",
      "$y = -x^2 - 2x + 3$",
      "$y = -2x^2 - 4x + 3$",
      "$y = 2x^2 + 4x + 3$"
    ],
    "answer": "④",
    "solution": "꼭짓점이 $(-1, 5)$이므로 $y = a(x + 1)^2 + 5$라 하자.\n이 그래프가 점 $(0, 3)$을 지나므로 $3 = a(0 + 1)^2 + 5 \\implies a = -2$이다.\n전개하면 $y = -2(x^2 + 2x + 1) + 5 = -2x^2 - 4x + 3$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_vertex_y_intercept_exam",
      "description": "꼭짓점이 (-1, 5)이고 y축과 (0, 3)에서 만나는 위로 볼록 포물선",
      "labels": [
        "-1",
        "5",
        "3",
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
    "difficultyReason": "꼭짓점과 $y$절편으로 표준형을 세워 일반형 식을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+1)^2+5$에 $(0,3)$을 대입해 $a=-2$를 구하고 전개한다.",
    "decisiveStep": "일반형 $-2x^2-4x+3$의 일차항 계수 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "why": "꼭짓점 일반형 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-1,5)"
          },
          {
            "term": "점(0,3)"
          }
        ],
        "goal": [
          {
            "term": "이차함수식"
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
    "image": "assets/images/25_왕운중_1학기_기말_중3_유사2/q17-problem.svg",
    "imageAlt": "꼭짓점 V의 좌표 (−1,5)와 y축 위 P의 좌표 (0,3)를 표시한다. 함수식 및 미지 계수는 표시하지 않는다.",
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q17-solution.svg",
    "solutionImageCaption": "대칭축에서 같은 거리에 있는 점을 이용해 꼭짓점형을 확인"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선의 꼭짓점 일치 조건",
    "category": "이차함수",
    "tags": [
      "꼭짓점 일치",
      "연립방정식"
    ],
    "content": "이차함수 $y = 2x^2 - 8ax + 8a^2 + 4a$와 $y = 3x^2 - 6bx + 3b^2 + a^2$의 그래프의 꼭짓점이 서로 일치할 때, $a + b$의 값은? (단, $a, b$는 $0$이 아닌 상수이다.) [5점]",
    "choices": [
      "$12$",
      "$4$",
      "$6$",
      "$8$",
      "$16$"
    ],
    "answer": "①",
    "solution": "두 이차함수를 각각 표준형으로 변형하면\n$y = 2(x^2 - 4ax + 4a^2) + 4a = 2(x - 2a)^2 + 4a \\implies$ 꼭짓점 $(2a, 4a)$\n$y = 3(x^2 - 2bx + b^2) + a^2 = 3(x - b)^2 + a^2 \\implies$ 꼭짓점 $(b, a^2)$\n두 꼭짓점이 일치하므로 $b = 2a$이고 $a^2 = 4a$이다.\n$a \\ne 0$이므로 $a = 4$이고, $b = 2(4) = 8$이다.\n따라서 $a + b = 4 + 8 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자가 포함된 두 이차함수를 표준형으로 고쳐 꼭짓점 일치 연립방정식을 푸는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "두 식을 표준형으로 고쳐 $b=2a$, $a^2=4a$를 연립한다.",
    "decisiveStep": "$a\\ne 0$ 조건으로 $a=4$를 확정하고 $b=8$까지 더해 $12$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "꼭짓점 일치 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두이차함수"
          },
          {
            "term": "꼭짓점일치"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "표준형·연립"
          }
        ],
        "condition": [
          {
            "term": "a,b!=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q18-solution.svg",
    "solutionImageCaption": "폭이 다른 두 포물선이 한 꼭짓점을 공유"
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
    "conceptClusterKey": "평행이동과 꼭짓점 좌표 비교",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "꼭짓점"
    ],
    "content": "이차함수 $y = a(x - p)^2 - 6$의 그래프는 이차함수 $y = 4x^2$의 그래프를 평행이동한 것이고, 꼭짓점의 좌표가 $(-2, r)$일 때, $a + p + r$의 값은? (단, $a, p$는 상수이다.) [5점]",
    "choices": [
      "$-8$",
      "$-2$",
      "$0$",
      "$-4$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$y = 4x^2$의 그래프를 평행이동한 것이므로 $a = 4$이다.\n$y = 4(x - p)^2 - 6$의 꼭짓점의 좌표는 $(p, -6)$이고, 이것이 $(-2, r)$과 같으므로 $p = -2$, $r = -6$이다.\n따라서 $a + p + r = 4 + (-2) + (-6) = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 불변 계수 $a$와 꼭짓점 좌표를 읽어 $a+p+r$을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동으로 $a=4$, 꼭짓점 비교로 $p=-2, r=-6$을 구한다.",
    "decisiveStep": "$4+(-2)+(-6)=-4$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "평행이동과 꼭짓점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=4x^2평행이동"
          },
          {
            "term": "꼭짓점(-2,r)"
          }
        ],
        "goal": [
          {
            "term": "a+p+r"
          }
        ],
        "method": [
          {
            "term": "계수·꼭짓점비교"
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
    "conceptClusterKey": "포물선 절편과 꼭짓점 삼각형의 넓이 비",
    "category": "이차함수",
    "tags": [
      "삼각형 넓이 비",
      "x절편과 꼭짓점"
    ],
    "content": "아래 그림은 이차함수 $y = -x^2 + 2x + 15$의 그래프이다. $x$축과 만나는 두 점을 $\\mathrm{A, B}$라 하고, 꼭짓점을 $\\mathrm{C}$, $y$축과 만나는 점을 $\\mathrm{D}$, 원점에서 점 $\\mathrm{D}$까지의 거리와 같은 $y$축 위의 또 다른 점을 $\\mathrm{E}$라 할 때, $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ABE}$의 넓이의 비는? [5점]",
    "choices": [
      "$15 : 16$",
      "$8 : 15$",
      "$16 : 15$",
      "$4 : 5$",
      "$16 : 17$"
    ],
    "answer": "③",
    "solution": "두 삼각형 $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ABE}$는 밑변 $\\overline{\\mathrm{AB}}$를 공통으로 가지므로 넓이의 비는 높이의 비와 같다.\n$y = -(x^2 - 2x + 1 - 1) + 15 = -(x - 1)^2 + 16$이므로 꼭짓점은 $\\mathrm{C}(1, 16)$이고, $\\triangle\\mathrm{ABC}$의 높이는 $16$이다.\n$y$축과 만나는 점은 $\\mathrm{D}(0, 15)$이므로 원점으로부터 거리가 같은 $y$축 위의 또 다른 점은 $\\mathrm{E}(0, -15)$이고, $\\triangle\\mathrm{ABE}$의 높이는 $15$이다.\n따라서 $\\triangle\\mathrm{ABC} : \\triangle\\mathrm{ABE} = 16 : 15$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_two_triangles_same_base_ratio",
      "description": "y=-x^2+2x+15 그래프의 x절편 A(-3,0), B(5,0), 꼭짓점 C(1,16), y절편 D(0,15)와 대칭점 E(0,-15)",
      "labels": [
        "A",
        "B",
        "C",
        "D",
        "E",
        "O"
      ],
      "reason": "포물선 절편·꼭짓점·y축 대칭점 두 삼각형 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변이 같은 두 삼각형의 넓이 비가 꼭짓점과 $y$절편의 높이 비와 같음을 이용해 $16:15$를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "공통 밑변 $\\overline{\\mathrm{AB}}$에 대해 두 높이(꼭짓점 $y$좌표 절댓값 $16$, $\\mathrm{E}$의 $y$좌표 절댓값 $15$)를 비교한다.",
    "decisiveStep": "표준형으로 $\\mathrm{C}(1,16)$을 구하고 $16:15$ 순서를 맞춰 답하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "공통 밑변 넓이 비"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+2x+15"
          }
        ],
        "goal": [
          {
            "term": "넓이비"
          }
        ],
        "method": [
          {
            "term": "공통밑변높이비"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/25_왕운중_1학기_기말_중3_유사2/q20-problem.svg",
    "imageAlt": "위로 볼록한 포물선의 x축 교점은 A,B, 꼭짓점은 C, y축 교점은 D이다. E는 원점 아래쪽에서 D와 원점까지의 거리가 같은 점이다. A,B,C와 A,B,E를 각각 연결하되 좌표·높이·넓이비는 표시하지 않는다.",
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q20-solution.svg",
    "solutionImageCaption": "같은 밑변 AB에서 두 높이 16과 15만 비교"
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
    "conceptClusterKey": "한 근과 다른 근을 이용한 계수 구하기",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "근 대입",
      "공통근"
    ],
    "content": "이차방정식 $x^2 - 7x + p = 0$의 한 근이 $x = 2$이고 다른 한 근은 이차방정식 $2x^2 + qx - 3q - 4 = 0$의 근일 때, 상수 $p, q$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$p = 10$, $q = -23$",
    "solution": "$x = 2$를 $x^2 - 7x + p = 0$에 대입하면 $4 - 14 + p = 0 \\implies p = 10$이다.\n$x^2 - 7x + 10 = (x - 2)(x - 5) = 0$이므로 다른 한 근은 $x = 5$이다.\n$x = 5$를 $2x^2 + qx - 3q - 4 = 0$에 대입하면\n$2(25) + 5q - 3q - 4 = 0 \\implies 2q + 46 = 0 \\implies q = -23$\n따라서 $p = 10$, $q = -23$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 방정식의 다른 근을 구해 두 번째 방정식에 대입하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=2$ 대입으로 $p=10$을 구하고 다른 근 $x=5$를 두 번째 식에 대입한다.",
    "decisiveStep": "$2q+46=0$에서 $q=-23$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "서술형 근 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "한근2"
          }
        ],
        "goal": [
          {
            "term": "p,q"
          }
        ],
        "method": [
          {
            "term": "근대입·인수분해"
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
    "conceptClusterKey": "황금비 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "황금비",
      "근의 공식"
    ],
    "content": "다음 그림과 같이 선분을 두 부분으로 나눌 때, 다음과 같은 비율을 황금비라고 한다.<br>(짧은 부분의 길이) : (긴 부분의 길이) = (긴 부분의 길이) : (전체의 길이)<br>짧은 부분의 길이가 $2$일 때, 이차방정식을 이용하여 긴 부분의 길이를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$1 + \\sqrt{5}$",
    "solution": "긴 부분의 길이를 $x$ $(x > 2)$라 하면 전체의 길이는 $x + 2$이다.\n주어진 비례식에 대입하면 $2 : x = x : (x + 2)$이므로\n$x^2 = 2(x + 2) \\implies x^2 - 2x - 4 = 0$\n근의 공식을 이용하면 $x = 1 \\pm \\sqrt{1 + 4} = 1 \\pm \\sqrt{5}$이다.\n$x > 2$이므로 구하는 긴 부분의 길이는 $1 + \\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "golden_ratio_line_segment",
      "description": "짧은 부분 길이 2와 긴 부분 길이 x로 분할된 선분 도형",
      "labels": [
        "2",
        "x"
      ],
      "reason": "황금비 선분 분할 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "황금비 비례식으로 이차방정식을 세워 양수 해를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$2:x=x:(x+2)$에서 $x^2-2x-4=0$을 세워 근의 공식으로 푼다.",
    "decisiveStep": "길이 조건 $x>2$에 의해 $1+\\sqrt{5}$만 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "황금비 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "짧은부분2"
          },
          {
            "term": "황금비"
          }
        ],
        "goal": [
          {
            "term": "긴부분길이"
          }
        ],
        "method": [
          {
            "term": "비례식·근의공식"
          }
        ],
        "condition": [
          {
            "term": "x>2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q22-solution.svg",
    "solutionImageCaption": "단위 없는 두 부분과 전체 길이 x+2의 대응"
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
    "conceptClusterKey": "꼭짓점과 한 점으로 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "서술형",
      "이차함수의 식 구하기",
      "꼭짓점"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(-2, 7)$이고, 점 $(1, -20)$을 지날 때, 이 이차함수의 식을 구하는 과정을 서술하시오. (단, $a, b, c$는 상수이다.) [5점]",
    "choices": [],
    "answer": "$y = -3x^2 - 12x - 5$",
    "solution": "꼭짓점의 좌표가 $(-2, 7)$이므로 이차함수의 식을 $y = a(x + 2)^2 + 7$이라 하자.\n이 그래프가 점 $(1, -20)$을 지나므로\n$-20 = a(1 + 2)^2 + 7 = 9a + 7 \\implies 9a = -27 \\implies a = -3$\n따라서 구하는 이차함수의 식은\n$y = -3(x + 2)^2 + 7 = -3(x^2 + 4x + 4) + 7 = -3x^2 - 12x - 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 좌표로 표준형을 세우고 지나는 점을 대입해 일반형으로 전개하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+2)^2+7$에 $(1,-20)$을 대입해 $a=-3$을 구하고 전개한다.",
    "decisiveStep": "일반형 $-3x^2-12x-5$까지 정확히 전개하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "why": "꼭짓점과 한 점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-2,7)"
          },
          {
            "term": "점(1,-20)"
          }
        ],
        "goal": [
          {
            "term": "이차함수식"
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
    "solutionImage": "assets/images/25_왕운중_1학기_기말_중3_유사2/q23-solution.svg",
    "solutionImageCaption": "꼭짓점 (−2,7)에서 세 칸 떨어진 점의 함숫값"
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
    "conceptClusterKey": "조건을 만족하는 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "서술형",
      "대칭축 조건",
      "y절편"
    ],
    "content": "이차함수 $f(x) = ax^2 + bx + c$가 다음 세 조건을 만족시킬 때, $f(x)$를 구하는 과정을 서술하시오. (단, $a, b, c$는 상수이다.) [5점]<br><div class='note-box'>(가) $f(x)$의 그래프는 이차함수 $y = (x - 2)^2 - 9$의 그래프와 $y$축에서 만난다.<br>(나) $f(-1) = f(5)$를 만족시킨다.<br>(다) $a$는 $-\\dfrac{7}{2} < a < -\\dfrac{5}{2}$인 정수이다.</div>",
    "choices": [],
    "answer": "$f(x) = -3x^2 + 12x - 5$",
    "solution": "조건 (가)에서 $y = (x - 2)^2 - 9$의 그래프가 $y$축과 만나는 점은 $(0, -5)$이므로 $f(0) = c = -5$이다.\n조건 (나)에서 $f(-1) = f(5)$이므로 포물선의 대칭축은 $x = \\dfrac{-1 + 5}{2} = 2$이다.\n조건 (다)에서 $-\\dfrac{7}{2} < a < -\\dfrac{5}{2}$인 정수는 $a = -3$이다.\n따라서 $f(x) = -3(x - 2)^2 + q$라 두고 $f(0) = -5$를 대입하면\n$-5 = -3(0 - 2)^2 + q = -12 + q \\implies q = 7$\n그러므로 $f(x) = -3(x - 2)^2 + 7 = -3x^2 + 12x - 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 교점, 함숫값 대칭성, 정수 조건을 결합해 이차함수 식을 완성하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "세 조건에서 각각 $y$절편 $-5$, 축 $x=2$, 계수 $a=-3$을 구해 식을 완성한다.",
    "decisiveStep": "$f(-1)=f(5)$에서 대칭축 $x=\\frac{-1+5}{2}=2$를 도출하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "why": "세 조건 식 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_WW_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "세조건(가)(나)(다)"
          }
        ],
        "goal": [
          {
            "term": "f(x)"
          }
        ],
        "method": [
          {
            "term": "절편·대칭축·정수조건"
          }
        ],
        "condition": [
          {
            "term": "-7/2<a<-5/2"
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
