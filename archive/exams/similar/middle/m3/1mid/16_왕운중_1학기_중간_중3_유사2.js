/* 2016학년도 왕운중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "16_왕운중_1학기_중간_중3_유사2";
window.examDisplayTitle = "16_왕운중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "16_왕운중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/16_왕운중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻 참인 명제 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "참거짓판별"
    ],
    "content": "다음 중 옳은 것은? [4점]",
    "choices": [
      "$0$의 제곱근은 없다.",
      "$-16$의 제곱근은 $-4$이다.",
      "$12$의 제곱근은 $2\\sqrt{3}$이다.",
      "$\\sqrt{25}$의 제곱근은 $\\pm 5$이다.",
      "$-9$는 $81$의 음의 제곱근이다."
    ],
    "answer": "⑤",
    "solution": "• $(-9)^2 = 81$이므로 $-9$는 $81$의 음의 제곱근이다. (참)\n• $0$의 제곱근은 $0$이다.\n• 음수 $-16$의 제곱근은 없다.\n• $12$의 제곱근은 $\\pm 2\\sqrt{3}$이다.\n• $\\sqrt{25} = 5$이므로 그 제곱근은 $\\pm\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0$, 음수, 양수, $\\sqrt{25}$의 제곱근 개념을 정확히 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 수의 제곱근을 정의에 따라 판별한다.",
    "decisiveStep": "$-9$가 $81$의 음의 제곱근임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_MEANING_TF",
      "templateKey": null,
      "why": "제곱근 뜻 판별"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_NEGATIVE_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "명제5개"
          }
        ],
        "goal": [
          {
            "term": "옳은것"
          }
        ],
        "method": [
          {
            "term": "제곱근의뜻"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근의 곱셈과 나눗셈 정오 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈나눗셈",
      "정오판별"
    ],
    "content": "다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{5}\\sqrt{11} = \\sqrt{55}$",
      "$\\sqrt{\\dfrac{7}{6}} \\div \\sqrt{\\dfrac{7}{18}} = 3$",
      "$-\\sqrt{2}\\sqrt{32} = -8$",
      "$4\\sqrt{3} \\times \\sqrt{7} = 4\\sqrt{21}$",
      "$\\sqrt{\\dfrac{3}{4}} \\div \\sqrt{12} = \\dfrac{1}{4}$"
    ],
    "answer": "②",
    "solution": "• $\\sqrt{\\dfrac{7}{6}} \\div \\sqrt{\\dfrac{7}{18}} = \\sqrt{\\dfrac{7}{6} \\times \\dfrac{18}{7}} = \\sqrt{3}$이므로 $3$이 아니다. (거짓)\n• 나머지 네 식은 모두 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 제곱근 나눗셈에서 근호를 빠뜨리는 실수를 가려내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호 안의 수끼리 곱하고 나눈 뒤 근호를 씌워 좌우변을 비교한다.",
    "decisiveStep": "$\\sqrt{\\frac{7}{6} \\div \\frac{7}{18}} = \\sqrt{3} \\ne 3$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MUL_DIV_TF",
      "templateKey": null,
      "why": "제곱근 곱나눗셈 판별"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "곱나눗셈등식5개"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "근호안연산"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분수 제곱근이 자연수가 될 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근자연수조건",
      "소인수분해"
    ],
    "content": "$\\sqrt{\\dfrac{98}{3}x}$가 자연수가 되게 하는 가장 작은 두 자리 자연수 $x$의 값은? [4점]",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$48$",
      "$54$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{98}{3} = \\dfrac{2 \\times 7^2}{3}$이므로 $\\sqrt{\\dfrac{2 \\times 7^2}{3}x}$가 자연수가 되려면 $x$는 $3$을 약분하고 $2$의 짝수 제곱을 만들어야 한다.\n따라서 $x = 3 \\times 2 \\times k^2 = 6k^2$ ($k$는 자연수) 꼴이다.\n• $k = 1 \\implies x = 6$ (한 자리 자연수)\n• $k = 2 \\implies x = 24$ (가장 작은 두 자리 자연수)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 근호 식이 자연수가 되는 $6k^2$ 꼴에서 가장 작은 두 자리 자연수를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$98 = 2 \\times 7^2$으로 소인수분해해 $x = 6k^2$을 얻고 $k=2$를 대입한다.",
    "decisiveStep": "두 자리 조건 때문에 $6$이 아닌 $24$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FRAC_SQRT_NATURAL_MIN",
      "templateKey": null,
      "why": "분수 제곱근 자연수"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "√(98x/3)자연수"
          },
          {
            "term": "두자리자연수x"
          }
        ],
        "goal": [
          {
            "term": "최소x"
          }
        ],
        "method": [
          {
            "term": "소인수분해"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "유리수와 무리수의 연산 결과 판별",
    "category": "제곱근과 실수",
    "tags": [
      "유리수무리수연산",
      "반례찾기"
    ],
    "content": "$a$는 무리수, $b$는 유리수일 때, 다음 중 그 값이 항상 무리수인 것은? [4점]",
    "choices": [
      "$2a - b$",
      "$a + \\sqrt{b}$",
      "$a^2 - b^2$",
      "$ab$",
      "$\\dfrac{b}{a}$"
    ],
    "answer": "①",
    "solution": "• $a$가 무리수이고 $b$가 유리수이면 $2a$는 무리수이고, 무리수에서 유리수 $b$를 뺀 $2a - b$는 항상 무리수이다.\n• 반례: $a = -\\sqrt{2}, b = 2$이면 $a + \\sqrt{b} = 0$ (유리수), $a^2 - b^2 = -2$ (유리수)\n• $b = 0$이면 $ab = 0$, $\\dfrac{b}{a} = 0$ (유리수)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b=0$이나 $a^2$이 유리수가 되는 반례를 제외해 항상 무리수인 식을 고르는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$b=0$과 $a=-\\sqrt{2}$ 같은 반례를 대입해 유리수가 될 수 있는 보기를 소거한다.",
    "decisiveStep": "무리수와 유리수의 차 $2a - b$만 항상 무리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_ALWAYS_IRRATIONAL",
      "templateKey": null,
      "why": "항상 무리수인 식"
    },
    "crossConceptKeys": [
      "CC_IRRATIONAL_NUMBER_DEF"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수a"
          },
          {
            "term": "유리수b"
          }
        ],
        "goal": [
          {
            "term": "항상무리수"
          }
        ],
        "method": [
          {
            "term": "반례소거"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "정수·소수 부분 기호와 분모의 유리화 결합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정수부분소수부분",
      "분모의유리화"
    ],
    "content": "양의 실수 $x$에 대하여 $x$의 정수 부분을 $\\langle x \\rangle$, 소수 부분을 $\\ll x \\gg$라 하자. 예를 들어 $\\langle 5.3 \\rangle = 5$, $\\ll 5.3 \\gg = 0.3$이다.$$\\langle 2\\sqrt{6} + 1 \\rangle + \\dfrac{2}{\\ll 5 - \\sqrt{7} \\gg} = a + b\\sqrt{7}$$일 때, 두 유리수 $a, b$의 합 $a + b$의 값은? (단, 소수 부분은 $0$ 이상 $1$ 미만이다.) [4점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$2\\sqrt{6} = \\sqrt{24}$이고 $4 < \\sqrt{24} < 5$이므로 $5 < 2\\sqrt{6} + 1 < 6$이다. 따라서 $\\langle 2\\sqrt{6} + 1 \\rangle = 5$이다.\n$2 < \\sqrt{7} < 3$이므로 $2 < 5 - \\sqrt{7} < 3$이다. 따라서 정수 부분은 $2$이고 소수 부분은 $\\ll 5 - \\sqrt{7} \\gg = (5 - \\sqrt{7}) - 2 = 3 - \\sqrt{7}$이다.\n분모를 유리화하면 $\\dfrac{2}{3 - \\sqrt{7}} = \\dfrac{2(3 + \\sqrt{7})}{9 - 7} = 3 + \\sqrt{7}$이다.\n따라서 좌변은 $5 + (3 + \\sqrt{7}) = 8 + \\sqrt{7}$이므로 $a = 8, b = 1$이고 $a + b = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리수의 정수·소수 부분을 각각 구한 뒤 역수의 분모를 유리화해 계수 합을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$\\langle 2\\sqrt{6}+1 \\rangle = 5$, $\\ll 5 - \\sqrt{7} \\gg = 3 - \\sqrt{7}$을 구하고 유리화한다.",
    "decisiveStep": "$8 + \\sqrt{7}$에서 $a=8, b=1$을 구해 합 $9$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FLOOR_FRAC_RATIONALIZE",
      "templateKey": null,
      "why": "정수소수부분 유리화"
    },
    "crossConceptKeys": [
      "CC_INTEGER_FRACTIONAL_PART",
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정수부분<x>"
          },
          {
            "term": "소수부분<<x>>"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "무리수어림"
          },
          {
            "term": "유리화"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 정사각형 대응 점의 합차 공식 계산",
    "category": "제곱근과 실수",
    "tags": [
      "수직선무리수",
      "합차공식"
    ],
    "content": "수직선 위의 점 $\\mathrm{A}(4)$를 한 꼭짓점으로 하고 넓이가 $6$인 정사각형 $\\mathrm{ABCD}$가 있다. 점 $\\mathrm{A}$를 중심으로 하고 선분 $\\mathrm{AB}$를 반지름으로 하는 원을 그려 수직선과 만나는 두 교점을 각각 $\\mathrm{P}(a)$ (점 $\\mathrm{A}$의 왼쪽), $\\mathrm{Q}(b)$ (점 $\\mathrm{A}$의 오른쪽)라 할 때, $b^2 - a^2$의 값은? [4점]",
    "choices": [
      "$4\\sqrt{6}$",
      "$8\\sqrt{6}$",
      "$24$",
      "$12\\sqrt{6}$",
      "$16\\sqrt{6}$"
    ],
    "answer": "⑤",
    "solution": "정사각형 $\\mathrm{ABCD}$의 한 변의 길이는 $\\sqrt{6}$이므로\n$a = 4 - \\sqrt{6}$, $b = 4 + \\sqrt{6}$이다.\n$b + a = 8$, $b - a = 2\\sqrt{6}$이므로\n$b^2 - a^2 = (b + a)(b - a) = 8 \\times 2\\sqrt{6} = 16\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "square_circle_number_line",
      "description": "수직선 위 점 A(4)를 한 꼭짓점으로 하고 넓이가 6인 정사각형 ABCD에서 A를 중심으로 반지름 AB인 원을 그려 수직선과 만나는 두 점 P(a), Q(b)를 나타낸 그림",
      "labels": [
        "P(a)",
        "A(4)",
        "Q(b)",
        "B",
        "C",
        "D"
      ],
      "reason": "정사각형과 원호 수직선 교점 도형 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형의 한 변 $\\sqrt{6}$으로부터 좌우 교점 $a, b$를 구하고 합차 공식으로 $b^2 - a^2$을 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a = 4 - \\sqrt{6}, b = 4 + \\sqrt{6}$을 구한 뒤 $(b+a)(b-a)$를 계산한다.",
    "decisiveStep": "$8 \\times 2\\sqrt{6} = 16\\sqrt{6}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_CIRCLE_DIFF_SQ",
      "templateKey": null,
      "why": "수직선 교점 합차 공식"
    },
    "crossConceptKeys": [
      "CC_NUMBER_LINE_IRRATIONAL",
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "A(4)"
          },
          {
            "term": "넓이6정사각형"
          }
        ],
        "goal": [
          {
            "term": "b^2-a^2"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/16_왕운중_1학기_중간_중3_유사2/q06-solution.svg",
    "solutionImageAlt": "원과 수직선의 교점 P와 Q는 A(4)에서 각각 √6만큼 떨어져 있다.",
    "solutionImageCaption": "원과 수직선의 교점 P와 Q는 A(4)에서 각각 √6만큼 떨어져 있다."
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 성질 기본 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "사칙연산"
    ],
    "content": "$(-\\sqrt{6})^2 - \\sqrt{81} + \\sqrt{(-5)^2}$의 값은? [4점]",
    "choices": [
      "$-8$",
      "$-2$",
      "$2$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$(-\\sqrt{6})^2 = 6$, $\\sqrt{81} = 9$, $\\sqrt{(-5)^2} = 5$이므로\n$6 - 9 + 5 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱의 제곱근과 루트의 제곱 성질을 적용해 정수로 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 항을 $6, 9, 5$로 간단히 하여 더하고 뺀다.",
    "decisiveStep": "$6 - 9 + 5 = 2$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_PROP_CALC",
      "templateKey": null,
      "why": "제곱근 성질 계산"
    },
    "crossConceptKeys": [
      "CC_SQUARE_OF_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근합차식"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "제곱근성질"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "주어진 제곱근 근삿값으로 어림하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근근삿값",
      "소수점이동"
    ],
    "content": "제곱근표에서 $\\sqrt{3.17} \\approx 1.780$, $\\sqrt{31.7} \\approx 5.630$일 때, $\\sqrt{0.0317}$을 어림한 값은? [4점]",
    "choices": [
      "$0.01780$",
      "$0.05630$",
      "$0.1780$",
      "$0.5630$",
      "$1.780$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{0.0317} = \\sqrt{\\dfrac{3.17}{100}} = \\dfrac{\\sqrt{3.17}}{10} = \\dfrac{1.780}{10} = 0.1780$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$100$으로 나눈 제곱근에 $\\frac{1}{10}$배 규칙을 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$0.0317 = \\frac{3.17}{100}$으로 고쳐 $\\frac{1}{10}$배 한다.",
    "decisiveStep": "$0.1780$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_APPROX_SHIFT",
      "templateKey": null,
      "why": "제곱근 근삿값"
    },
    "crossConceptKeys": [
      "CC_SQRT_TABLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "√3.17,√31.7근삿값"
          }
        ],
        "goal": [
          {
            "term": "√0.0317"
          }
        ],
        "method": [
          {
            "term": "100의거듭제곱분리"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "두 연속 정수 사이의 무리수 개수 역추적",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근개수",
      "역추적"
    ],
    "content": "수직선 위에 자연수의 양의 제곱근 $1, \\sqrt{2}, \\sqrt{3}, 2, \\sqrt{5}, \\sqrt{6}, \\sqrt{7}, \\sqrt{8}, 3, \\cdots$에 대응하는 점을 나타내면 $1$과 $2$ 사이에는 $2$개, $2$와 $3$ 사이에는 $4$개의 점이 있다. 이와 같은 방식으로 계속 점을 나타낼 때, 두 연속하는 자연수 $n$과 $n + 1$ 사이에 있는 점의 개수가 $2024$개라면 $n$의 값은? [4점]",
    "choices": [
      "$2024$",
      "$1024$",
      "$1014$",
      "$1013$",
      "$1012$"
    ],
    "answer": "⑤",
    "solution": "두 자연수 $n$과 $n + 1$ 사이에 있는 점 $\\sqrt{k}$ ($k$는 자연수)는 $n < \\sqrt{k} < n + 1$, 즉 $n^2 < k < (n + 1)^2$을 만족시킨다.\n이때 자연수 $k$의 개수는\n$(n + 1)^2 - n^2 - 1 = (n^2 + 2n + 1) - n^2 - 1 = 2n$개이다.\n$2n = 2024$이므로 $n = 1012$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "number_line_sqrt_integers",
      "description": "수직선 위 1과 2 사이에 sqrt(2), sqrt(3) 2개, 2와 3 사이에 sqrt(5)..sqrt(8) 4개의 점이 표시된 분포 그림",
      "labels": [
        "1",
        "2",
        "3"
      ],
      "reason": "수직선 위 제곱근 점 분포 도판 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n^2 < k < (n+1)^2$ 사이의 자연수 개수가 $2n$임을 식으로 유도해 $2024$로부터 $n$을 역산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "양끝을 제외한 자연수 개수 $(n+1)^2 - n^2 - 1 = 2n$을 세워 $2024$와 같다고 놓는다.",
    "decisiveStep": "$2n = 2024$에서 $n = 1012$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_BETWEEN_INT_SQRT_COUNT_REV",
      "templateKey": null,
      "why": "사이 제곱근 개수 역추적"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연속정수사이무리수"
          },
          {
            "term": "개수2024"
          }
        ],
        "goal": [
          {
            "term": "자연수n"
          }
        ],
        "method": [
          {
            "term": "제곱부등식개수"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 대입 후 완전제곱식의 제곱근 정리",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "제곱근성질"
    ],
    "content": "$x = 5 - \\sqrt{13}$일 때, $\\sqrt{x^2 + 4x + 4} + \\sqrt{x^2 - 4x + 4}$의 값은? [4점]",
    "choices": [
      "$10 - 2\\sqrt{13}$",
      "$4$",
      "$2\\sqrt{13} - 6$",
      "$6$",
      "$2\\sqrt{13} - 10$"
    ],
    "answer": "②",
    "solution": "근호 안을 완전제곱식으로 바꾸면 $\\sqrt{(x + 2)^2} + \\sqrt{(x - 2)^2}$이다.\n$3 < \\sqrt{13} < 4$이므로 $1 < 5 - \\sqrt{13} < 2$, 즉 $1 < x < 2$이다.\n따라서 $x + 2 > 0$, $x - 2 < 0$이므로\n$\\sqrt{(x + 2)^2} + \\sqrt{(x - 2)^2} = (x + 2) - (x - 2) = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x = 5 - \\sqrt{13}$의 범위를 어림해 $x+2 > 0, x-2 < 0$을 판별하고 근호를 벗기는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$1 < x < 2$임을 파악해 $(x+2) + (2-x) = 4$를 구한다.",
    "decisiveStep": "$x$가 소거되어 $4$가 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_COMPLETE_SQ_EVAL",
      "templateKey": null,
      "why": "완전제곱식 제곱근 정리"
    },
    "crossConceptKeys": [
      "CC_SQUARE_OF_SQUARE_ROOT",
      "CC_PERFECT_SQUARE_TRINOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=5-√13"
          },
          {
            "term": "두제곱근합"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          },
          {
            "term": "부호판별"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "분모의 유리화 망원합의 끝항 역추적",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "망원합역추적"
    ],
    "content": "$f(x) = \\sqrt{x} + \\sqrt{x + 1}$ ($x > 0$)일 때,$$\\frac{1}{f(9)} + \\frac{1}{f(10)} + \\frac{1}{f(11)} + \\cdots + \\frac{1}{f(n)} = 9$$를 만족시키는 자연수 $n$의 값은? [4점]",
    "choices": [
      "$143$",
      "$142$",
      "$120$",
      "$81$",
      "$80$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{1}{f(x)} = \\dfrac{1}{\\sqrt{x + 1} + \\sqrt{x}} = \\sqrt{x + 1} - \\sqrt{x}$이다.\n따라서 $x = 9$부터 $x = n$까지 대입하여 더하면\n$(\\sqrt{10} - \\sqrt{9}) + (\\sqrt{11} - \\sqrt{10}) + \\cdots + (\\sqrt{n + 1} - \\sqrt{n}) = \\sqrt{n + 1} - \\sqrt{9} = \\sqrt{n + 1} - 3$이다.\n$\\sqrt{n + 1} - 3 = 9$에서 $\\sqrt{n + 1} = 12$이므로 $n + 1 = 144$, 즉 $n = 143$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=9$부터 시작하는 망원합을 유리화로 정리한 뒤 합이 $9$가 되게 하는 마지막 항 $n$을 역산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$\\frac{1}{f(x)} = \\sqrt{x+1} - \\sqrt{x}$를 이용해 좌변을 $\\sqrt{n+1} - 3$으로 정리한다.",
    "decisiveStep": "$\\sqrt{n+1} = 12$에서 $n = 143$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TELESCOPING_SURD_REV",
      "templateKey": null,
      "why": "유리화 망원합 역추적"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=√x+√(x+1)"
          },
          {
            "term": "합=9"
          }
        ],
        "goal": [
          {
            "term": "자연수n"
          }
        ],
        "method": [
          {
            "term": "유리화망원합"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수와 합차 공식을 이용한 인수 판별",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "합차공식"
    ],
    "content": "다음 중 $x^2 y - 9y$의 인수가 **아닌** 것은? [4점]",
    "choices": [
      "$y$",
      "$x + 3$",
      "$x - 3$",
      "$x^2 y$",
      "$(x + 3)(x - 3)$"
    ],
    "answer": "④",
    "solution": "$x^2 y - 9y = y(x^2 - 9) = y(x + 3)(x - 3)$이므로\n$y$, $x + 3$, $x - 3$, $(x + 3)(x - 3)$은 모두 인수이지만 $x^2 y$는 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y(x+3)(x-3)$으로 인수분해한 뒤 인수가 아닌 것을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "공통인수 $y$로 묶고 합차 공식을 적용한다.",
    "decisiveStep": "$x^2 y$가 인수에 포함되지 않음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_NOT_IN",
      "templateKey": null,
      "why": "인수 판별"
    },
    "crossConceptKeys": [
      "CC_COMMON_FACTOR",
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2y-9y"
          }
        ],
        "goal": [
          {
            "term": "인수가아닌것"
          }
        ],
        "method": [
          {
            "term": "공통인수"
          },
          {
            "term": "합차공식"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 인수분해를 이용한 수의 계산",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "수의계산"
    ],
    "content": "$n = 307$일 때, $n^2 - 14n + 49$의 값은? [4점]",
    "choices": [
      "$900$",
      "$9000$",
      "$30000$",
      "$90000$",
      "$900000$"
    ],
    "answer": "④",
    "solution": "$n^2 - 14n + 49 = (n - 7)^2$이므로 $n = 307$을 대입하면\n$(307 - 7)^2 = 300^2 = 90000$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 $(n-7)^2$으로 인수분해한 뒤 $n=307$을 대입해 암산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(n - 7)^2$으로 고친 뒤 $300^2$을 계산한다.",
    "decisiveStep": "$300^2 = 90000$을 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_NUM_EVAL",
      "templateKey": null,
      "why": "완전제곱식 수 계산"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_TRINOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "n=307"
          },
          {
            "term": "n^2-14n+49"
          }
        ],
        "goal": [
          {
            "term": "식의값"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "대수 타일을 이어 붙인 직사각형의 둘레의 길이",
    "category": "인수분해",
    "tags": [
      "인수분해모델",
      "직사각형둘레"
    ],
    "content": "한 변의 길이가 $x$인 정사각형 $1$개, 가로의 길이가 $1$이고 세로의 길이가 $x$인 직사각형 $4$개, 한 변의 길이가 $1$인 정사각형 $3$개를 모두 빈틈없이 이어 붙여 하나의 큰 직사각형을 만들 때, 만들어진 두 변의 길이가 각각 $x$에 자연수를 더한 식으로 주어질 때, 큰 직사각형의 둘레는? (단, $x > 0$) [4점]",
    "choices": [
      "$2x + 4$",
      "$4x + 8$",
      "$x + 4$",
      "$4x + 6$",
      "$2x + 8$"
    ],
    "answer": "②",
    "solution": "모든 조각의 넓이의 합은 $x^2 + 4x + 3 = (x + 1)(x + 3)$이다.\n따라서 큰 직사각형의 가로와 세로의 길이는 각각 $x + 3$, $x + 1$이므로\n둘레의 길이는 $2\\{(x + 3) + (x + 1)\\} = 2(2x + 4) = 4x + 8$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "algebra_tiles_rectangle",
      "description": "넓이가 x^2인 정사각형 1개, x인 직사각형 4개, 1인 정사각형 3개를 이어 붙여 만든 큰 직사각형",
      "labels": [
        "x^2",
        "x",
        "1"
      ],
      "reason": "대수 타일 직사각형 조합 도형 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각들의 넓이 합 $x^2+4x+3$을 인수분해해 두 변의 길이를 찾고 둘레를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2 + 4x + 3 = (x + 1)(x + 3)$으로 인수분해해 가로·세로의 합을 $2$배 한다.",
    "decisiveStep": "$2(2x + 4) = 4x + 8$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TILE_RECT_PERIM",
      "templateKey": null,
      "why": "대수 타일 직사각형 둘레"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대수타일조각"
          }
        ],
        "goal": [
          {
            "term": "직사각형둘레"
          }
        ],
        "method": [
          {
            "term": "넓이인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/16_왕운중_1학기_중간_중3_유사2/q14-solution.svg",
    "solutionImageAlt": "x² 정사각형 하나, 넓이 x인 직사각형 네 개, 단위 정사각형 세 개가 큰 직사각형을 이룬다.",
    "solutionImageCaption": "x² 정사각형 하나, 넓이 x인 직사각형 네 개, 단위 정사각형 세 개가 큰 직사각형을 이룬다."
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "직사각형 넓이와 가로를 이용한 세로 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "도형응용"
    ],
    "content": "넓이가 $4x^2 - 7xy - 15y^2$이고, 가로의 길이가 $4x + 5y$인 직사각형 모양의 평면도가 있다. 이 평면도의 세로의 길이는? (단, $x > 3y > 0$) [4점]",
    "choices": [
      "$x - 3y$",
      "$x + 3y$",
      "$x - 5y$",
      "$4x - 3y$",
      "$x - y$"
    ],
    "answer": "①",
    "solution": "$4x^2 - 7xy - 15y^2 = (4x + 5y)(x - 3y)$이므로\n가로의 길이가 $4x + 5y$일 때 세로의 길이는 $x - 3y$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "labeled_rectangle_area",
      "description": "가로의 길이가 4x+5y이고 넓이가 4x^2-7xy-15y^2인 직사각형 모양 평면도",
      "labels": [
        "4x+5y",
        "4x^2-7xy-15y^2"
      ],
      "reason": "치수·넓이 표기 평면도 직사각형 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 다항식을 가로 길이 $(4x+5y)$를 한 인수로 하여 인수분해함으로써 세로를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(4x + 5y)(x - 3y) = 4x^2 - 7xy - 15y^2$임을 확인한다.",
    "decisiveStep": "세로의 길이가 $x - 3y$임을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECT_AREA_SIDE_FACTOR",
      "templateKey": null,
      "why": "직사각형 세로 구하기"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형넓이"
          },
          {
            "term": "가로4x+5y"
          }
        ],
        "goal": [
          {
            "term": "세로길이"
          }
        ],
        "method": [
          {
            "term": "이차식인수분해"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "전개 후 재인수분해하여 두 일차식의 합 구하기",
    "category": "인수분해",
    "tags": [
      "전개후인수분해",
      "두인수의합"
    ],
    "content": "다항식 $(x + 5)(x - 3) - 20$을 $x$의 계수가 각각 $1$인 두 일차식의 곱으로 인수분해할 때, 두 일차식의 합은? [4점]",
    "choices": [
      "$2x - 2$",
      "$2x + 8$",
      "$2x - 8$",
      "$2x + 2$",
      "$2x + 12$"
    ],
    "answer": "④",
    "solution": "$(x + 5)(x - 3) - 20 = x^2 + 2x - 15 - 20 = x^2 + 2x - 35 = (x + 7)(x - 5)$이다.\n따라서 두 일차식의 합은 $(x + 7) + (x - 5) = 2x + 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 전개해 상수항을 정리한 뒤 다시 인수분해하여 두 일차식을 더하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2 + 2x - 35 = (x+7)(x-5)$로 인수분해한 뒤 두 인수를 더한다.",
    "decisiveStep": "$(x + 7) + (x - 5) = 2x + 2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_RE_FACTOR_SUM",
      "templateKey": null,
      "why": "전개 후 재인수분해 합"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x+5)(x-3)-20"
          }
        ],
        "goal": [
          {
            "term": "두일차식의합"
          }
        ],
        "method": [
          {
            "term": "전개후인수분해"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "전개 후 완전제곱식이 되기 위한 상수항",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "전개후정리"
    ],
    "content": "$(x - 4)(x + 10) + k$가 완전제곱식이 되도록 하는 상수 $k$의 값은? [4점]",
    "choices": [
      "$64$",
      "$49$",
      "$40$",
      "$36$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$(x - 4)(x + 10) + k = x^2 + 6x - 40 + k$이다.\n이 식이 완전제곱식이 되려면 상수항 $-40 + k = \\left(\\dfrac{6}{2}\\right)^2 = 9$여야 하므로 $k = 49$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식의 곱을 전개한 뒤 완전제곱식이 되도록 상수 $k$를 정하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2 + 6x - 40 + k$의 상수항이 $(6/2)^2 = 9$가 되도록 $k$를 구한다.",
    "decisiveStep": "$-40 + k = 9$에서 $k = 49$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_PERFECT_SQ_CONST",
      "templateKey": null,
      "why": "전개 후 완전제곱식"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_TRINOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x-4)(x+10)+k"
          }
        ],
        "goal": [
          {
            "term": "상수k"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되도록 하는 일차항 계수",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$16x^2 + ax + 9$가 완전제곱식이 되도록 하는 상수 $a$의 값을 모두 나열한 것은? [4점]",
    "choices": [
      "$24$",
      "$-24$",
      "$\\pm 12$",
      "$12$",
      "$\\pm 24$"
    ],
    "answer": "⑤",
    "solution": "$16x^2 + ax + 9 = (4x \\pm 3)^2 = 16x^2 \\pm 24x + 9$이므로 $a = \\pm 24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$16x^2$과 $9$의 제곱근을 이용해 일차항 계수 $a$의 양·음 값을 모두 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a = \\pm 2 \\times 4 \\times 3$으로 두 값을 모두 구한다.",
    "decisiveStep": "$a = \\pm 24$를 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQUARE_MID",
      "templateKey": null,
      "why": "완전제곱식 일차항 계수"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_TRINOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "16x^2+ax+9"
          }
        ],
        "goal": [
          {
            "term": "상수a"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "합차 공식의 연쇄 적용으로 거듭제곱 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "연쇄적용"
    ],
    "content": "$7(8 + 1)(8^2 + 1)(8^4 + 1)(8^8 + 1) + 1$을 간단히 하면? [4점]",
    "choices": [
      "$8^8$",
      "$8^{16} - 1$",
      "$8^{32}$",
      "$8^{16}$",
      "$8^8 + 1$"
    ],
    "answer": "④",
    "solution": "$7 = 8 - 1$이므로 합차 공식을 차례로 적용하면\n$(8 - 1)(8 + 1)(8^2 + 1)(8^4 + 1)(8^8 + 1) + 1$\n$= (8^2 - 1)(8^2 + 1)(8^4 + 1)(8^8 + 1) + 1$\n$= (8^4 - 1)(8^4 + 1)(8^8 + 1) + 1$\n$= (8^8 - 1)(8^8 + 1) + 1 = (8^{16} - 1) + 1 = 8^{16}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$7 = 8 - 1$임을 이용해 합차 공식을 연쇄 적용하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "맨 앞의 $7$을 $(8-1)$로 바꾸어 합차 공식을 반복 적용한다.",
    "decisiveStep": "$(8^{16} - 1) + 1 = 8^{16}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CHAIN_DIFF_SQ",
      "templateKey": null,
      "why": "합차 공식 연쇄 적용"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합차연쇄식"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "합차공식연쇄"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "주어진 인수를 이용한 이차식 일차항 계수 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수",
      "미정계수"
    ],
    "content": "$4x - 1$이 $8x^2 + ax - 5$의 인수일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-22$",
      "$-18$",
      "$18$",
      "$19$",
      "$22$"
    ],
    "answer": "③",
    "solution": "이차항 계수가 $8$, 상수항이 $-5$이고 한 인수가 $4x - 1$이므로 다른 한 인수는 $2x + 5$이다.\n$(4x - 1)(2x + 5) = 8x^2 + 18x - 5$이므로 $a = 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 인수 $4x - 1$과 최고차항·상수항으로부터 나머지 인수를 결정해 $a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(4x - 1)(2x + 5)$를 전개해 일차항 계수를 구한다.",
    "decisiveStep": "$a = 20 - 2 = 18$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_GIVEN_ONE",
      "templateKey": null,
      "why": "인수 이용 미정계수"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "8x^2+ax-5"
          },
          {
            "term": "인수4x-1"
          }
        ],
        "goal": [
          {
            "term": "상수a"
          }
        ],
        "method": [
          {
            "term": "나머지인수결정"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근의 값 구하기와 분모의 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의뜻",
      "분모의유리화"
    ],
    "content": "【서술형 1】 $(-3)^2$의 양의 제곱근을 $a$, $\\sqrt{(-5)^2}$의 음의 제곱근을 $b$라 할 때, $\\dfrac{a - b}{a + b}$의 분모를 유리화하여 그 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{7 + 3\\sqrt{5}}{2}$",
    "solution": "$(-3)^2 = 9$의 양의 제곱근은 $a = 3$이고,\n$\\sqrt{(-5)^2} = 5$의 음의 제곱근은 $b = -\\sqrt{5}$이다.\n따라서 $\\dfrac{a - b}{a + b} = \\dfrac{3 - (-\\sqrt{5})}{3 + (-\\sqrt{5})} = \\dfrac{3 + \\sqrt{5}}{3 - \\sqrt{5}}$이다.\n분모를 유리화하면\n$\\dfrac{(3 + \\sqrt{5})^2}{(3 - \\sqrt{5})(3 + \\sqrt{5})} = \\dfrac{9 + 6\\sqrt{5} + 5}{9 - 5} = \\dfrac{14 + 6\\sqrt{5}}{4} = \\dfrac{7 + 3\\sqrt{5}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a, b$를 정확히 구해 대입한 뒤 켤레 무리수로 분모를 유리화하고 약분하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$a = 3, b = -\\sqrt{5}$를 구해 $\\frac{3+\\sqrt{5}}{3-\\sqrt{5}}$의 분모·분자에 $3+\\sqrt{5}$를 곱한다.",
    "decisiveStep": "$\\frac{14 + 6\\sqrt{5}}{4}$를 $2$로 약분해 $\\frac{7 + 3\\sqrt{5}}{2}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_PARAM_RATIONALIZE",
      "templateKey": null,
      "why": "제곱근 정의와 유리화"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR",
      "CC_SQUARE_OF_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "(-3)^2양제곱근a"
          },
          {
            "term": "√((-5)^2)음제곱근b"
          }
        ],
        "goal": [
          {
            "term": "(a-b)/(a+b)"
          }
        ],
        "method": [
          {
            "term": "유리화"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 원 고리 모양 펜던트의 둘레와 넓이",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "원고리넓이"
    ],
    "content": "【서술형 2】 두 원으로 이루어진 고리 모양 펜던트 모형에서 큰 원과 작은 원의 중심이 선분 $\\mathrm{AB}$ 위에 있고, 점 $A,C,D,B$가 이 순서로 한 직선 위에 있다. 큰 원의 지름 $\\overline{\\mathrm{AB}}$ 위에 작은 원의 지름 $\\overline{\\mathrm{CD}}$가 놓여 $\\overline{\\mathrm{AC}} + \\overline{\\mathrm{BD}} = 2.6\\,\\text{cm}$이다. 색칠한 부분(큰 원에서 작은 원을 뺀 나머지 부분)의 둘레의 길이가 $14\\pi\\,\\text{cm}$일 때, 색칠한 부분의 넓이를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$9.1\\pi\\,\\text{cm}^2$ (또는 $\\dfrac{91}{10}\\pi\\,\\text{cm}^2$)",
    "solution": "큰 원의 반지름의 길이를 $R\\,\\text{cm}$, 작은 원의 반지름의 길이를 $r\\,\\text{cm}$ ($R > r > 0$)라 하자.\n색칠한 부분의 둘레의 길이는 두 원의 원주의 합이므로\n$2\\pi R + 2\\pi r = 2\\pi(R + r) = 14\\pi \\implies R + r = 7$이다.\n또한 큰 원의 지름에서 작은 원의 지름을 뺀 길이가 $\\overline{\\mathrm{AC}} + \\overline{\\mathrm{BD}} = 2.6$이므로\n$2R - 2r = 2.6 \\implies R - r = 1.3$이다.\n따라서 색칠한 부분의 넓이는 합차 공식에 의하여\n$\\pi R^2 - \\pi r^2 = \\pi(R + r)(R - r) = \\pi \\times 7 \\times 1.3 = 9.1\\pi\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "eccentric_circles_pendant",
      "description": "선분 AB 위에 두 원의 중심이 있고 큰 원의 지름 AB 안에 작은 원의 지름 CD가 놓여 AC와 BD가 남은 고리 모양 펜던트 그림",
      "labels": [
        "A",
        "C",
        "D",
        "B"
      ],
      "reason": "비동심원 고리 모양 펜던트 도형 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레의 합에서 $R+r$을, 지름의 차에서 $R-r$을 각각 이끌어 내어 합차 공식으로 고리 넓이를 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "두 반지름 $R, r$에 대해 $R+r=7, R-r=1.3$을 세우고 $\\pi(R+r)(R-r)$로 넓이를 구한다.",
    "decisiveStep": "$\\pi \\times 7 \\times 1.3 = 9.1\\pi\\,\\text{cm}^2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PENDANT_RING_AREA",
      "templateKey": null,
      "why": "고리 펜던트 합차 넓이"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "지름차2.6"
          },
          {
            "term": "둘레14π"
          }
        ],
        "goal": [
          {
            "term": "색칠부분넓이"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/16_왕운중_1학기_중간_중3_유사2/q22-solution.svg",
    "solutionImageAlt": "A, C, D, B가 차례로 놓이며, 지름 AB에서 지름 CD를 뺀 길이는 양 끝 AC와 DB 길이의 합이다.",
    "solutionImageCaption": "A, C, D, B가 차례로 놓이며, 지름 AB에서 지름 CD를 뺀 길이는 양 끝 AC와 DB 길이의 합이다."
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해의 모든 정수 순서쌍과 최솟값",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "정수순서쌍"
    ],
    "content": "【서술형 3】 $x^2 + kx - 10$이 $(x + a)(x + b)$로 인수분해될 때, 다음 물음에 답하시오. (단, $a, b, k$는 정수) [5점]<br>(1) 두 정수 $a, b$의 순서쌍 $(a, b)$를 모두 구하시오. [$4$점]<br>(2) $k$의 값 중 가장 작은 정수를 구하시오. [$1$점]",
    "choices": [],
    "answer": "(1) $(1, -10), (-1, 10), (2, -5), (-2, 5), (5, -2), (-5, 2), (10, -1), (-10, 1)$  (2) $-9$",
    "solution": "(1) $(x + a)(x + b) = x^2 + (a + b)x + ab$이므로 $ab = -10$이다.\n곱하여 $-10$이 되는 두 정수 $(a, b)$의 순서쌍은 모두 $8$개이다:\n$(1, -10),\\; (-1, 10),\\; (2, -5),\\; (-2, 5),\\; (5, -2),\\; (-5, 2),\\; (10, -1),\\; (-10, 1)$\n(2) $k = a + b$의 값은 각각 $-9, 9, -3, 3$이므로 가장 작은 정수는 $-9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$ab = -10$인 모든 정수 순서쌍 $8$개를 빠짐없이 나열하고 $k = a+b$의 최솟값을 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$10$의 약수 쌍에 양·음 부호를 교대로 배정해 $8$개의 순서쌍을 찾는다.",
    "decisiveStep": "$k = 1 + (-10) = -9$가 최솟값임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_INT_PAIRS_MIN",
      "templateKey": null,
      "why": "인수분해 순서쌍과 최솟값"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x^2+kx-10"
          },
          {
            "term": "정수a,b"
          }
        ],
        "goal": [
          {
            "term": "순서쌍과최소k"
          }
        ],
        "method": [
          {
            "term": "약수쌍열거"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "선분의 중점을 한 변으로 하는 두 정사각형 넓이의 차",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "도형응용"
    ],
    "content": "【서술형 4】 한 변의 길이가 각각 $a, b$ ($0 < a < b$)인 두 정사각형이 한 변이 일직선 위에 놓이도록 붙어 있고, 전체 밑변의 길이를 $\\overline{\\mathrm{AC}} = a + b$라 하자. 두 정사각형의 밑변이 만나는 점을 $B$라 하고 $AB=a$, $BC=b$이다. $\\overline{\\mathrm{AC}}$의 중점을 $\\mathrm{D}$라 할 때, $\\overline{\\mathrm{AD}}$, $\\overline{\\mathrm{DB}}$를 각각 한 변으로 하는 정사각형의 넓이를 $S_1$, $S_2$라 하자. 다음 물음에 답하시오. [5점]<br>(1) $\\overline{\\mathrm{AD}}$, $\\overline{\\mathrm{DB}}$의 길이를 각각 $a, b$를 사용하여 나타내시오. [$3$점]<br>(2) $S_1 - S_2$의 값을 구하는 과정을 서술하시오. [$2$점]",
    "choices": [],
    "answer": "(1) $\\overline{\\mathrm{AD}} = \\dfrac{a + b}{2}$, $\\overline{\\mathrm{DB}} = \\dfrac{b - a}{2}$  (2) $ab$",
    "solution": "(1) $\\overline{\\mathrm{AC}} = a + b$이고 점 $\\mathrm{D}$가 $\\overline{\\mathrm{AC}}$의 중점이므로\n$\\overline{\\mathrm{AD}} = \\dfrac{a + b}{2}$이다.\n$0 < a < b$이므로 점 $\\mathrm{D}$는 큰 정사각형의 밑변 $\\mathrm{BC}$ 위에 있으며,\n$\\overline{\\mathrm{DB}} = \\overline{\\mathrm{AD}} - \\overline{\\mathrm{AB}} = \\dfrac{a + b}{2} - a = \\dfrac{b - a}{2}$이다.\n(2) $S_1 = \\left(\\dfrac{a + b}{2}\\right)^2$, $S_2 = \\left(\\dfrac{b - a}{2}\\right)^2$이므로 합차 공식을 이용하면\n$S_1 - S_2 = \\left(\\dfrac{a + b}{2} + \\dfrac{b - a}{2}\\right)\\left(\\dfrac{a + b}{2} - \\dfrac{b - a}{2}\\right) = b \\times a = ab$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "two_squares_midpoint_segment",
      "description": "한 변이 각각 a, b(0<a<b)인 두 정사각형이 밑변 AC 위에 나란히 붙어 있고 경계점 B와 AC의 중점 D가 표시된 그림",
      "labels": [
        "A",
        "B",
        "D",
        "C",
        "a",
        "b"
      ],
      "reason": "두 정사각형 밑변 중점 도형 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 좌표 계산으로 $\\overline{\\mathrm{AD}}, \\overline{\\mathrm{DB}}$를 구하고 합차 공식으로 $S_1 - S_2 = ab$를 유도하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "중점 길이를 $\\frac{a+b}{2}$로 구한 뒤 $a$를 빼서 $\\overline{\\mathrm{DB}}$를 구하고 합차 공식을 적용한다.",
    "decisiveStep": "$\\left(\\frac{a+b}{2}\\right)^2 - \\left(\\frac{b-a}{2}\\right)^2 = ab$를 유도하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_SQ_MIDPOINT_DIFF",
      "templateKey": null,
      "why": "중점 정사각형 넓이 차"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "두정사각형a,b"
          },
          {
            "term": "중점D"
          }
        ],
        "goal": [
          {
            "term": "AD,DB와S1-S2"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/16_왕운중_1학기_중간_중3_유사2/q24-solution.svg",
    "solutionImageAlt": "밑변 위에 A, B, D, C가 차례대로 놓인다. AD는 전체 밑변의 절반이며 DB는 AD에서 AB를 뺀 길이이다.",
    "solutionImageCaption": "밑변 위에 A, B, D, C가 차례대로 놓인다. AD는 전체 밑변의 절반이며 DB는 AD에서 AB를 뺀 길이이다."
  }
];
