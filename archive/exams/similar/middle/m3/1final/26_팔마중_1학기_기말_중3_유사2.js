window.examTitle = "26_팔마중_1학기_기말_중3_유사2";
window.examDisplayTitle = "26_팔마중_1학기_기말_중3_유사2";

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
    "conceptClusterKey": "인수분해를 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "이차방정식의 해"
    ],
    "content": "이차방정식 $(x+1)(x-6) = 18$을 풀면? [3점]",
    "choices": [
      "$x = -8$ 또는 $x = 3$",
      "$x = -3$ 또는 $x = -8$",
      "$x = 3$ 또는 $x = 8$",
      "$x = -4$ 또는 $x = 6$",
      "$x = -3$ 또는 $x = 8$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하여 우변의 $18$을 이항하면\n$x^2 - 5x - 6 = 18 \\implies x^2 - 5x - 24 = 0$\n$(x + 3)(x - 8) = 0$\n따라서 $x = -3$ 또는 $x = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 이항해 인수분해로 두 근을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-5x-24=0$으로 정리해 $(x+3)(x-8)=0$으로 인수분해한다.",
    "decisiveStep": "우변 $18$을 이항해 $-24$를 만든 뒤 두 근의 부호를 정확히 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "전개 후 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x+1)(x-6)=18"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "전개·인수분해"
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
    "conceptClusterKey": "한 근이 주어질 때 계수와 다른 한 근",
    "category": "이차방정식",
    "tags": [
      "한 근 대입",
      "다른 한 근"
    ],
    "content": "이차방정식 $2x^2 + ax - 15 = 0$의 한 근이 $x = -3$일 때, 상수 $a$의 값과 다른 한 근의 합은? [4점]",
    "choices": [
      "$\\dfrac{7}{2}$",
      "$-\\dfrac{3}{2}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{9}{2}$"
    ],
    "answer": "①",
    "solution": "$x = -3$을 $2x^2 + ax - 15 = 0$에 대입하면\n$2(-3)^2 - 3a - 15 = 0 \\implies 18 - 3a - 15 = 0 \\implies 3a = 3 \\implies a = 1$\n$2x^2 + x - 15 = 0$을 인수분해하면 $(2x - 5)(x + 3) = 0$이므로 다른 한 근은 $x = \\dfrac{5}{2}$이다.\n따라서 $a$와 다른 한 근의 합은 $1 + \\dfrac{5}{2} = \\dfrac{7}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 근을 대입해 $a$를 구하고 크로스 인수분해로 다른 근을 구해 더하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-3$ 대입으로 $a=1$을 구한 뒤 $(2x-5)(x+3)=0$을 푼다.",
    "decisiveStep": "$a=1$과 다른 근 $\\frac{5}{2}$의 합 $\\frac{7}{2}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "한 근과 다른 근 합"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "한근-3"
          }
        ],
        "goal": [
          {
            "term": "a+다른근"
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
    "conceptClusterKey": "완전제곱식 꼴로 변형하기",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "제곱근 풀이"
    ],
    "content": "이차방정식 $2x^2 - 12x + 7 = 0$을 $(x+p)^2 = q$의 꼴로 나타낼 때, $p + 2q$의 값은? [4점]",
    "choices": [
      "$8$",
      "$3$",
      "$5$",
      "$11$",
      "$14$"
    ],
    "answer": "①",
    "solution": "양변을 $2$로 나누고 상수항을 이항하면\n$x^2 - 6x = -\\dfrac{7}{2}$\n양변에 $(-3)^2 = 9$를 더하면\n$x^2 - 6x + 9 = -\\dfrac{7}{2} + 9 \\implies (x - 3)^2 = \\dfrac{11}{2}$\n따라서 $p = -3$, $q = \\dfrac{11}{2}$이므로 $p + 2q = -3 + 2 \\times \\dfrac{11}{2} = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 $2$로 나눈 뒤 완전제곱식 꼴 $(x+p)^2=q$로 고쳐 $p+2q$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "양변을 $2$로 나누고 $(-3)^2=9$를 더해 $(x-3)^2=\\frac{11}{2}$을 만든다.",
    "decisiveStep": "$p=-3$ 부호에 주의해 $p+2q=8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "완전제곱식 변형"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-12x+7=0"
          }
        ],
        "goal": [
          {
            "term": "p+2q"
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
    "conceptClusterKey": "중근을 가질 조건",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 - 10x + 3k = 2$가 중근을 가질 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$7$",
      "$9$",
      "$8$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "우변의 $2$를 좌변으로 이항하면 $x^2 - 10x + (3k - 2) = 0$이다.\n이 이차방정식이 중근을 가지려면 상수항이 일차항 계수의 절반의 제곱과 같아야 하므로\n$3k - 2 = \\left(-\\dfrac{10}{2}\\right)^2 = 25 \\implies 3k = 27 \\implies k = 9$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 이항해 정리한 뒤 완전제곱식 조건으로 $k$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-10x+3k-2=0$에서 $3k-2=(-5)^2$을 푼다.",
    "decisiveStep": "$3k-2=25$에서 $k=9$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 조건 상수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중근조건"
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
    "content": "이차방정식 $5x^2 - 7x + p = 0$의 해가 $x = \\dfrac{q \\pm \\sqrt{29}}{10}$일 때, $p + q$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$8$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "이차방정식 $5x^2 - 7x + p = 0$에 근의 공식을 적용하면\n$x = \\dfrac{7 \\pm \\sqrt{(-7)^2 - 4 \\cdot 5 \\cdot p}}{10} = \\dfrac{7 \\pm \\sqrt{49 - 20p}}{10}$\n주어진 해 $x = \\dfrac{q \\pm \\sqrt{29}}{10}$과 비교하면 $q = 7$이고\n$49 - 20p = 29 \\implies 20p = 20 \\implies p = 1$\n따라서 $p + q = 1 + 7 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식의 계수와 근호 안의 식을 비교해 $p, q$를 구하는 중급 문항이다.",
    "level": "하",
    "primaryMethod": "근의 공식으로 구한 $\\frac{7\\pm\\sqrt{49-20p}}{10}$과 주어진 해를 비교한다.",
    "decisiveStep": "$q=7$과 $49-20p=29 \\implies p=1$을 얻어 $p+q=8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
      "templateKey": null,
      "why": "근의 공식 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "해(q±√29)/10"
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
    "conceptClusterKey": "근의 공식을 이용한 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "무리근의 차"
    ],
    "content": "이차방정식 $x^2 - 4x + 2 = 0$의 두 근 중 큰 근을 $m$, 이차방정식 $x^2 + 6x + 7 = 0$의 두 근 중 작은 근을 $n$이라 할 때, $m - n$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$5$",
      "$5 - 2\\sqrt{2}$",
      "$5 + 2\\sqrt{2}$",
      "$-1 + 2\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "$x^2 - 4x + 2 = 0$의 근은 $x = 2 \\pm \\sqrt{4 - 2} = 2 \\pm \\sqrt{2}$이므로 큰 근은 $m = 2 + \\sqrt{2}$이다.\n$x^2 + 6x + 7 = 0$의 근은 $x = -3 \\pm \\sqrt{9 - 7} = -3 \\pm \\sqrt{2}$이므로 작은 근은 $n = -3 - \\sqrt{2}$이다.\n따라서 $m - n = (2 + \\sqrt{2}) - (-3 - \\sqrt{2}) = 5 + 2\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식을 근의 공식으로 풀어 큰 근과 작은 근의 차를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 방정식의 근을 각각 구해 $m=2+\\sqrt{2}$, $n=-3-\\sqrt{2}$를 택한다.",
    "decisiveStep": "부호에 주의해 $(2+\\sqrt{2})-(-3-\\sqrt{2})=5+2\\sqrt{2}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "두 무리근의 차"
    },
    "crossConceptKeys": [
      "CC_RADICAL_ADDITION_SUBTRACTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "큰근m"
          },
          {
            "term": "작은근n"
          }
        ],
        "goal": [
          {
            "term": "m-n"
          }
        ],
        "method": [
          {
            "term": "근의공식·무리수차"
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
    "conceptClusterKey": "이차방정식이 서로 다른 두 근을 가질 조건",
    "category": "이차방정식",
    "tags": [
      "근의 개수",
      "부등식"
    ],
    "content": "이차방정식 $2x^2 - 4x + k - 3 = 0$이 서로 다른 두 근을 갖도록 하는 상수 $k$의 값의 범위는? [4점]",
    "choices": [
      "$k < 5$",
      "$k \\le 5$",
      "$k > 5$",
      "$k < 3$",
      "$k \\le 3$"
    ],
    "answer": "①",
    "solution": "이차방정식 $2x^2 - 4x + (k - 3) = 0$이 서로 다른 두 근을 가지려면 근의 공식의 근호 안의 식이 $0$보다 커야 한다.\n$(-2)^2 - 2(k - 3) > 0 \\implies 4 - 2k + 6 > 0 \\implies 10 - 2k > 0 \\implies k < 5$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 근 조건($>0$, 등호 제외)으로 상수 $k$의 범위를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "근의 공식의 근호 안 $4-2(k-3)>0$ 부등식을 푼다.",
    "decisiveStep": "중근을 제외하므로 등호 없이 $k<5$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
      "templateKey": null,
      "why": "서로 다른 두 근 범위"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-4x+k-3=0"
          }
        ],
        "goal": [
          {
            "term": "k범위"
          }
        ],
        "method": [
          {
            "term": "근호안부등식"
          }
        ],
        "condition": [
          {
            "term": "서로다른두근"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "연속하는 두 짝수 근과 계수 구하기",
    "category": "이차방정식",
    "tags": [
      "근과 계수",
      "연속하는 짝수"
    ],
    "content": "이차방정식 $x^2 + ax + b = 0$의 두 근이 연속하는 두 양의 짝수이고 두 근의 제곱의 차가 $28$일 때, 두 상수 $a, b$에 대하여 $b - a$의 값은? [5점]",
    "choices": [
      "$34$",
      "$48$",
      "$62$",
      "$56$",
      "$68$"
    ],
    "answer": "③",
    "solution": "연속하는 두 짝수를 $n$, $n + 2$ ($n > 0$)라 하면 두 근의 제곱의 차가 $28$이므로\n$(n + 2)^2 - n^2 = 28 \\implies 4n + 4 = 28 \\implies 4n = 24 \\implies n = 6$\n따라서 두 근은 $6, 8$이다.\n$(x - 6)(x - 8) = x^2 - 14x + 48 = 0$이므로 $a = -14$, $b = 48$이다.\n그러므로 $b - a = 48 - (-14) = 62$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱의 차 조건으로 연속하는 두 짝수 근을 구한 뒤 이차방정식을 작성해 $b-a$를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$(n+2)^2-n^2=28$로 두 근 $6, 8$을 구한 뒤 $(x-6)(x-8)=0$을 전개한다.",
    "decisiveStep": "$a=-14, b=48$의 부호에 주의해 $b-a=62$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "연속 짝수 근 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연속두짝수근"
          },
          {
            "term": "제곱차28"
          }
        ],
        "goal": [
          {
            "term": "b-a"
          }
        ],
        "method": [
          {
            "term": "근구하기·식작성"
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
    "conceptClusterKey": "이차함수의 뜻과 개수 판별",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻",
      "보기 판별"
    ],
    "content": "다음 &lt;보기&gt;에서 $y$가 $x$에 대한 이차함수인 것의 개수는? [3점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>ㄱ. $y = (x - 3)^2$<br>ㄴ. $y = \\dfrac{2}{x^2} + 1$<br>ㄷ. $y = 4 - 5x^2$<br>ㄹ. $y = (x + 2)^2 - x^2$<br>ㅁ. $y = 2x(3 - x)$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "각 식을 정리해 $y = ax^2 + bx + c$ $(a \\ne 0)$ 꼴인지 확인한다.\n• ㄱ. $y = x^2 - 6x + 9$ (이차함수)\n• ㄴ. 분모에 $x^2$이 있으므로 이차함수가 아니다.\n• ㄷ. $y = -5x^2 + 4$ (이차함수)\n• ㄹ. $y = x^2 + 4x + 4 - x^2 = 4x + 4$ (일차함수)\n• ㅁ. $y = -2x^2 + 6x$ (이차함수)\n따라서 이차함수인 것은 ㄱ, ㄷ, ㅁ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개 식을 정리해 분모에 $x^2$이 있거나 $x^2$이 소거되는 식을 제외하고 이차함수 개수를 세는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 전개·정리해 $x^2$항이 남는 다항식인지 판별한다.",
    "decisiveStep": "ㄴ(분수식)과 ㄹ($x^2$ 소거)을 제외해 $3$개를 세는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기5개식"
          }
        ],
        "goal": [
          {
            "term": "이차함수개수"
          }
        ],
        "method": [
          {
            "term": "전개판별"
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 성질 종합",
    "category": "이차함수",
    "tags": [
      "이차함수 성질",
      "보기 판별"
    ],
    "content": "다음 &lt;보기&gt; 중 이차함수 $y = -4x^2$의 그래프에 대한 설명으로 옳은 것을 모두 고른 것은? [4점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>ㄱ. $y$축을 축으로 한다.<br>ㄴ. 아래로 볼록하다.<br>ㄷ. 점 $(-2, -16)$을 지난다.<br>ㄹ. 이차함수 $y = \\dfrac{9}{2}x^2$의 그래프보다 폭이 좁다.<br>ㅁ. 이차함수 $y = 4x^2$의 그래프와 $x$축에 대하여 대칭이다.</div>",
    "choices": [
      "ㄱ, ㄷ, ㅁ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ, ㅁ",
      "ㄴ, ㄷ, ㅁ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "이차함수 $y = -4x^2$의 그래프의 성질을 하나씩 확인한다.\n• ㄱ. $y = ax^2$ 꼴의 축은 $y$축이다. (참)\n• ㄴ. $a = -4 < 0$이므로 위로 볼록하다. (거짓)\n• ㄷ. $x = -2$일 때 $y = -4(-2)^2 = -16$이므로 $(-2, -16)$을 지난다. (참)\n• ㄹ. $|-4| = 4 < \\dfrac{9}{2}$이므로 $y = \\dfrac{9}{2}x^2$보다 폭이 넓다. (거짓)\n• ㅁ. $x$축 대칭이면 $y = 4x^2$이 된다. (참)\n따라서 옳은 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=-4x^2$ 그래프의 축, 볼록 방향, 함숫값, 폭 비교, 대칭성을 종합 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "계수 $-4$의 부호와 절댓값을 기준으로 ㄱ~ㅁ의 참·거짓을 판별한다.",
    "decisiveStep": "$|-4|<\\frac{9}{2}$이므로 폭이 더 넓음을 확인해 ㄹ을 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "기본형 성질 종합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-4x^2"
          }
        ],
        "goal": [
          {
            "term": "옳은보기"
          }
        ],
        "method": [
          {
            "term": "성질종합판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마중_1학기_기말_중3_유사2/q10-solution.svg",
    "solutionImageAlt": "두 포물선 y=−4x²와 y=4x²는 x축 대칭이며 점 (−2,−16)과 (−2,16)이 서로 대응한다. 비교 대상 계수의 폭 판정은 해설에서 설명한다.",
    "solutionImageCaption": "부호가 다른 두 포물선의 x축 대칭"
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
    "conceptClusterKey": "세 포물선의 폭 비교와 계수 범위",
    "category": "이차함수",
    "tags": [
      "그래프의 폭",
      "계수의 범위"
    ],
    "content": "세 이차함수 $y = ax^2$, $y = -4x^2$, $y = -\\dfrac{1}{2}x^2$의 그래프가 다음 그림과 같을 때, 다음 중 수 $a$의 값이 될 수 **없는** 것은? (단, $y = ax^2$의 그래프는 $y = -4x^2$과 $y = -\\dfrac{1}{2}x^2$의 그래프 사이에 있다.) [4점]",
    "choices": [
      "$-3$",
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{5}{2}$",
      "$-1$",
      "$-\\dfrac{3}{4}$"
    ],
    "answer": "②",
    "solution": "세 그래프가 모두 위로 볼록하므로 $a < 0$이다.\n$y = ax^2$의 그래프가 $y = -4x^2$보다 폭이 넓고 $y = -\\dfrac{1}{2}x^2$보다 폭이 좁으므로\n$\\dfrac{1}{2} < |a| < 4$, 즉 $-4 < a < -\\dfrac{1}{2}$이어야 한다.\n보기 중 $-\\dfrac{1}{3} > -\\dfrac{1}{2}$이므로 $-\\dfrac{1}{3}$은 $a$의 값이 될 수 없다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "three_parabolas_width_order",
      "description": "원점을 꼭짓점으로 하고 위로 볼록한 세 포물선 y=-4x^2, y=ax^2, y=-1/2x^2이 안쪽부터 차례로 놓인 그림",
      "labels": [
        "y=-4x^2",
        "y=ax^2",
        "y=-1/2x^2",
        "O"
      ],
      "reason": "원점 대칭 세 포물선 폭 비교 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 세 포물선의 폭 순서로부터 음수 계수 $a$의 부등식 범위를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "위로 볼록($a<0$)과 폭의 대소($\\frac{1}{2}<|a|<4$)를 결합해 $-4<a<-\\frac{1}{2}$을 구한다.",
    "decisiveStep": "음수 대소 비교에서 $-\\frac{1}{3}>-\\frac{1}{2}$임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "음수 포물선 폭 범위"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "세위로볼록포물선"
          }
        ],
        "goal": [
          {
            "term": "될수없는a"
          }
        ],
        "method": [
          {
            "term": "절댓값폭비교"
          }
        ],
        "condition": [
          {
            "term": "-4<a<-1/2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_팔마중_1학기_기말_중3_유사2/q11-problem.svg",
    "imageAlt": "세 포물선은 모두 아래로 열린다. y=ax²는 두 주어진 포물선의 폭 사이에 놓이는 대표 모양이며 a의 수치는 표시되지 않는다.",
    "solutionImage": "assets/images/26_팔마중_1학기_기말_중3_유사2/q11-solution.svg",
    "solutionImageAlt": "a가 −4와 −1/2 사이에 있고 끝점은 제외된다. −1/3을 오른쪽 바깥의 ×로 표시한다.",
    "solutionImageCaption": "폭에서 얻은 계수의 범위"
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
    "conceptClusterKey": "포물선 위의 점과 대칭점",
    "category": "이차함수",
    "tags": [
      "이차함수 대입",
      "모든 k의 곱"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 두 점 $(-3, -18)$, $(k, -32)$를 지날 때, 모든 $k$의 값의 곱은? [4점]",
    "choices": [
      "$-8$",
      "$-16$",
      "$4$",
      "$8$",
      "$16$"
    ],
    "answer": "②",
    "solution": "점 $(-3, -18)$을 $y = ax^2$에 대입하면 $-18 = 9a \\implies a = -2$이다.\n$y = -2x^2$이 점 $(k, -32)$를 지나므로 $-32 = -2k^2 \\implies k^2 = 16 \\implies k = \\pm 4$이다.\n따라서 모든 $k$의 값의 곱은 $4 \\times (-4) = -16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 점으로 $a$를 정한 뒤 다른 함숫값에 대응하는 두 $k$의 곱을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(-3, -18)$을 대입해 $a=-2$를 구하고 $-32=-2k^2$을 푼다.",
    "decisiveStep": "$k=\\pm 4$ 두 값을 모두 구해 곱 $-16$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "대입과 k의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(-3,-18)"
          },
          {
            "term": "(k,-32)"
          }
        ],
        "goal": [
          {
            "term": "모든k의곱"
          }
        ],
        "method": [
          {
            "term": "대입·제곱근"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마중_1학기_기말_중3_유사2/q12-solution.svg",
    "solutionImageAlt": "y=−32인 수평선이 y=−2x²를 x=−4와 4에서 만난다.",
    "solutionImageCaption": "같은 높이의 두 점과 대칭"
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
    "conceptClusterKey": "y축 평행이동 그래프에서 식 구하기",
    "category": "이차함수",
    "tags": [
      "y축 평행이동",
      "표준형"
    ],
    "content": "다음 그림은 이차함수 $y = -3x^2$의 그래프를 $y$축의 방향으로 평행이동하여 꼭짓점이 $(0, 5)$가 되도록 한 것이다. 이 그래프가 나타내는 이차함수의 식이 $y = ax^2 + b$일 때, $a - b$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$2$",
      "$-8$",
      "$8$",
      "$15$"
    ],
    "answer": "③",
    "solution": "$y = -3x^2$의 그래프를 $y$축의 방향으로 $5$만큼 평행이동하였으므로 식은 $y = -3x^2 + 5$이다.\n따라서 $a = -3$, $b = 5$이므로 $a - b = -3 - 5 = -8$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_y_axis_shifted",
      "description": "y=-3x^2을 y축 방향으로 5만큼 평행이동해 꼭짓점이 (0,5)인 위로 볼록 포물선",
      "labels": [
        "5",
        "O"
      ],
      "reason": "좌표평면 위 y축 평행이동 포물선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 좌표 $(0,5)$를 읽어 $y$축 평행이동량을 구하고 $a-b$를 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=-3x^2+b$에 꼭짓점 $(0, 5)$를 적용해 $a=-3, b=5$를 구한다.",
    "decisiveStep": "$a-b=-3-5=-8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "y축 평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-3x^2"
          },
          {
            "term": "꼭짓점(0,5)"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "y축평행이동"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_팔마중_1학기_기말_중3_유사2/q13-problem.svg",
    "imageAlt": "y축 위의 꼭짓점 (0,5)를 지나는 아래로 열린 포물선이다. 이동한 그래프의 식은 적지 않았다."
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수 그래프의 공통점",
    "category": "이차함수",
    "tags": [
      "그래프의 폭",
      "표준형 비교"
    ],
    "content": "다음 중 두 이차함수 $y = -4(x+2)^2 + 1$, $y = 4(x-1)^2 + 1$의 그래프의 공통점은? [3점]",
    "choices": [
      "꼭짓점이 같다.",
      "축의 방정식이 같다.",
      "위로 볼록하다.",
      "$y$축과의 교점이 같다.",
      "그래프의 폭이 같다."
    ],
    "answer": "⑤",
    "solution": "두 이차함수의 이차항 계수는 각각 $-4$와 $4$로 절댓값이 $|-4| = |4| = 4$로 같으므로 그래프의 폭이 같다.\n• 꼭짓점은 각각 $(-2, 1)$과 $(1, 1)$로 다르다.\n• 축의 방정식은 각각 $x = -2$와 $x = 1$로 다르다.\n• 첫째 그래프는 위로 볼록하고, 둘째 그래프는 아래로 볼록하다.\n• $y$절편은 각각 $-15$와 $5$로 다르다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 표준형 식의 계수 절댓값, 꼭짓점, 축, 볼록 방향, $y$절편을 비교하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 식에서 $|-4|=|4|$이므로 그래프의 폭이 같음을 확인한다.",
    "decisiveStep": "꼭짓점 $y$좌표가 같더라도 $x$좌표가 다르므로 꼭짓점과 축이 다름을 구별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "두 표준형 공통점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두표준형식"
          }
        ],
        "goal": [
          {
            "term": "공통점"
          }
        ],
        "method": [
          {
            "term": "계수절댓값비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마중_1학기_기말_중3_유사2/q14-solution.svg",
    "solutionImageAlt": "아래로 열린 첫째 포물선은 꼭짓점보다 4 낮은 곳에서 가로폭이 2이고, 위로 열린 둘째 포물선은 꼭짓점보다 4 높은 곳에서 가로폭이 2이다.",
    "solutionImageCaption": "꼭짓점에서 같은 높이 차일 때 폭 비교"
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
    "conceptClusterKey": "평행이동량 구하기",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = 5x^2$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 이차함수 $y = 5(x+4)^2 - 3$의 그래프와 일치하였다. 이때 $m \\times n$의 값은? [4점]",
    "choices": [
      "$-12$",
      "$-7$",
      "$-1$",
      "$12$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$y = 5x^2$을 $x$축 방향으로 $m$만큼, $y$축 방향으로 $n$만큼 평행이동하면 $y = 5(x - m)^2 + n$이다.\n$y = 5(x + 4)^2 - 3$과 비교하면 $m = -4$, $n = -3$이다.\n따라서 $m \\times n = (-4) \\times (-3) = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 평행이동 부호에 주의해 $m, n$을 읽고 곱하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=5(x-m)^2+n$과 $y=5(x+4)^2-3$을 비교한다.",
    "decisiveStep": "$m=-4$ 부호를 정확히 읽어 $(-4)\\times(-3)=12$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동량 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=5x^2"
          },
          {
            "term": "y=5(x+4)^2-3"
          }
        ],
        "goal": [
          {
            "term": "m×n"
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
    "hold": "",
    "solutionImage": "assets/images/26_팔마중_1학기_기말_중3_유사2/q15-solution.svg",
    "solutionImageAlt": "두 포물선의 폭과 방향은 같다. 원래 꼭짓점에서 왼쪽으로 4, 아래로 3 이동하면 새 꼭짓점에 닿는다.",
    "solutionImageCaption": "두 꼭짓점의 수평·수직 이동"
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
    "conceptClusterKey": "꼭짓점과 y절편으로 일반형 계수 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "일반형"
    ],
    "content": "다음 그림과 같이 꼭짓점이 $(-1, -2)$이고 $y$축과 점 $(0, 1)$에서 만나는 포물선을 그래프로 하는 이차함수의 식을 $y = ax^2 + bx + c$라 할 때, $a + b + c$의 값은? (단, $a, b, c$는 상수이다.) [4점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$12$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "꼭짓점이 $(-1, -2)$이므로 $y = a(x + 1)^2 - 2$라 하자.\n이 그래프가 점 $(0, 1)$을 지나므로 $1 = a(0 + 1)^2 - 2 = a - 2 \\implies a = 3$이다.\n전개하면 $y = 3(x^2 + 2x + 1) - 2 = 3x^2 + 6x + 1$이므로 $a = 3, b = 6, c = 1$이다.\n따라서 $a + b + c = 3 + 6 + 1 = 10$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_vertex_y_intercept",
      "description": "꼭짓점이 (-1, -2)이고 y축과 (0, 1)에서 만나는 아래로 볼록한 포물선 그래프",
      "labels": [
        "-1",
        "-2",
        "1",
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
    "difficultyReason": "꼭짓점과 $y$절편으로 표준형을 세우고 일반형으로 전개해 계수의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+1)^2-2$에 $(0,1)$을 대입해 $a=3$을 구하고 전개한다.",
    "decisiveStep": "일반형 $3x^2+6x+1$에서 $a+b+c=10$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "why": "꼭짓점으로 일반형 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-1,-2)"
          },
          {
            "term": "점(0,1)"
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
    "image": "assets/images/26_팔마중_1학기_기말_중3_유사2/q16-problem.svg",
    "imageAlt": "위로 열린 포물선에 주어진 꼭짓점 (−1,−2)와 y절편 (0,1)만 표시한다."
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
    "conceptClusterKey": "포물선 그래프와 계수의 부호",
    "category": "이차함수",
    "tags": [
      "계수의 부호",
      "대칭축"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 다음 그림과 같이 아래로 볼록하고, 대칭축이 $y$축의 오른쪽에 있으며, $y$축과 음의 부분에서 만날 때, 다음 중 옳은 것은? (단, $a, b, c$는 상수이다.) [4점]",
    "choices": [
      "$a < 0$",
      "$b > 0$",
      "$c > 0$",
      "$bc > 0$",
      "$abc < 0$"
    ],
    "answer": "④",
    "solution": "• 아래로 볼록하므로 $a > 0$\n• 대칭축이 $y$축의 오른쪽에 있으므로 $a$와 $b$의 부호가 다르다. 따라서 $b < 0$\n• $y$축과 음의 부분에서 만나므로 $y$절편 $c < 0$\n그러므로 $bc > 0$이고, $abc > 0$이다. 따라서 옳은 것은 $bc > 0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_coefficient_signs",
      "description": "아래로 볼록하고 축이 y축 오른쪽에 있으며 y절편이 음수인 포물선 y=ax^2+bx+c",
      "labels": [
        "O",
        "x",
        "y"
      ],
      "reason": "이차함수 계수 부호 판별용 개형 포물선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 볼록 방향, 대칭축 위치, $y$절편으로 $a, b, c$ 부호를 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "개형에서 $a>0$, $b<0$, $c<0$을 차례로 결정한다.",
    "decisiveStep": "$b<0, c<0$이므로 $bc>0$이 참이고 $abc>0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "계수 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "아래로볼록·축오른쪽·음의y절편"
          }
        ],
        "goal": [
          {
            "term": "옳은부등식"
          }
        ],
        "method": [
          {
            "term": "계수부호판별"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점의 사분면 조건",
    "category": "이차함수",
    "tags": [
      "꼭짓점 사분면",
      "부등식"
    ],
    "content": "이차함수 $y = x^2 - 4ax + 4a^2 + 2a - 6$의 그래프의 꼭짓점이 제$4$사분면 위에 있도록 하는 실수 $a$의 값의 범위는? [4점]",
    "choices": [
      "$a < 0$",
      "$a > 3$",
      "$-3 < a < 0$",
      "$0 < a < 3$",
      "$0 \\le a \\le 3$"
    ],
    "answer": "④",
    "solution": "주어진 식을 표준형으로 변형하면\n$y = (x - 2a)^2 + 2a - 6$\n이므로 꼭짓점의 좌표는 $(2a, 2a - 6)$이다.\n제$4$사분면 위의 점은 $x$좌표가 양수, $y$좌표가 음수이므로\n$2a > 0$이고 $2a - 6 < 0$\n따라서 $a > 0$이고 $a < 3$이므로 $0 < a < 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자가 포함된 일반형을 표준형으로 고친 뒤 제4사분면 부등식 조건을 연립하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$y=(x-2a)^2+2a-6$으로 변형해 꼭짓점 $(2a, 2a-6)$에 $x>0, y<0$ 조건을 적용한다.",
    "decisiveStep": "좌표축은 사분면에 포함되지 않으므로 등호를 제외해 $0<a<3$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
      "templateKey": null,
      "why": "꼭짓점 제4사분면"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=x^2-4ax+4a^2+2a-6"
          }
        ],
        "goal": [
          {
            "term": "a범위"
          }
        ],
        "method": [
          {
            "term": "표준형·사분면부등식"
          }
        ],
        "condition": [
          {
            "term": "제4사분면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마중_1학기_기말_중3_유사2/q18-solution.svg",
    "solutionImageAlt": "꼭짓점 좌표 (2a,2a−6)는 y=x−6을 따라 움직인다. 그림은 두 좌표축 사이의 열린 선분을 보인다. 두 축 위의 끝점은 제4사분면에서 제외된다.",
    "solutionImageCaption": "제4사분면 꼭짓점의 자취"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "직선 위의 꼭짓점과 지나는 점 조건",
    "category": "이차함수",
    "tags": [
      "꼭짓점 직선",
      "이차방정식"
    ],
    "content": "이차함수 $y = 2(x - p)^2 + q$의 그래프는 점 $(2, 13)$을 지나고 그 꼭짓점은 직선 $y = x + 1$ 위에 있을 때, $p + q$의 값은? (단, $p > 2$) [5점]",
    "choices": [
      "$1$",
      "$5$",
      "$7$",
      "$11$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "꼭짓점 $(p, q)$가 직선 $y = x + 1$ 위에 있으므로 $q = p + 1$이다.\n그래프가 점 $(2, 13)$을 지나므로 대입하면\n$2(2 - p)^2 + (p + 1) = 13$\n$2(p^2 - 4p + 4) + p + 1 = 13 \\implies 2p^2 - 7p - 4 = 0 \\implies (2p + 1)(p - 4) = 0$\n$p > 2$이므로 $p = 4$이고, $q = 4 + 1 = 5$이다.\n따라서 $p + q = 4 + 5 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 조건과 점 대입을 연립해 $p$에 대한 이차방정식을 세우고 범위 조건 $p>2$로 해를 고르는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$q=p+1$을 대입해 $2(2-p)^2+p+1=13$ 이차방정식을 푼다.",
    "decisiveStep": "크로스 인수분해로 $(2p+1)(p-4)=0$을 풀고 $p>2$로 $p=4$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "직선 위 꼭짓점"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점(2,13)"
          },
          {
            "term": "직선y=x+1"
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
            "term": "p>2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마중_1학기_기말_중3_유사2/q19-solution.svg",
    "solutionImageAlt": "포물선은 (2,13)을 지나며 그 꼭짓점 (4,5)은 직선 y=x+1 위에 있다.",
    "solutionImageCaption": "직선 위에 놓인 꼭짓점과 곡선 위에 놓인 점"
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
    "conceptClusterKey": "절편으로 식 세우기와 꼭짓점 삼각형 넓이",
    "category": "이차함수",
    "tags": [
      "x절편",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y = x^2 + ax + b$의 그래프가 다음 그림과 같이 $x$축과 두 점 $\\mathrm{A, B}$에서 만나고, $y$축과 점 $(0, -10)$에서 만나며 점 $(5, 0)$을 지난다. 이 이차함수의 그래프의 꼭짓점을 $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이는? (단, $a$와 $b$는 상수이다.) [5점]",
    "choices": [
      "$\\dfrac{49}{8}$",
      "$\\dfrac{49}{4}$",
      "$\\dfrac{343}{8}$",
      "$\\dfrac{245}{8}$",
      "$\\dfrac{343}{4}$"
    ],
    "answer": "③",
    "solution": "그래프가 점 $(0, -10)$을 지나므로 $b = -10$이다.\n점 $(5, 0)$을 지나므로 $0 = 25 + 5a - 10 \\implies 5a = -15 \\implies a = -3$이다.\n따라서 $y = x^2 - 3x - 10 = (x - 5)(x + 2)$이므로 $x$축과의 두 교점은 $(-2, 0)$, $(5, 0)$이고 $\\overline{\\mathrm{AB}} = 5 - (-2) = 7$이다.\n꼭짓점 $\\mathrm{C}$의 $x$좌표는 $\\dfrac{-2 + 5}{2} = \\dfrac{3}{2}$이고, $y$좌표는 $\\left(\\dfrac{3}{2}\\right)^2 - 3\\left(\\dfrac{3}{2}\\right) - 10 = -\\dfrac{49}{4}$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 7 \\times \\dfrac{49}{4} = \\dfrac{343}{8}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_x_intercepts_vertex_triangle_fraction",
      "description": "x축과 A(-2,0), B(5,0)에서 만나고 y축과 (0,-10)에서 만나는 아래로 볼록 포물선과 꼭짓점 C를 잇는 삼각형 ABC",
      "labels": [
        "A",
        "B",
        "C",
        "-10",
        "5",
        "O"
      ],
      "reason": "좌표평면 위 포물선 절편과 꼭짓점 삼각형 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$절편과 한 $x$절편으로 식을 정한 뒤 다른 $x$절편과 분수 좌표 꼭짓점을 구해 삼각형 넓이를 계산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$(0,-10), (5,0)$으로 $a, b$를 구하고 인수분해해 $\\overline{\\mathrm{AB}}=7$과 꼭짓점 높이 $\\frac{49}{4}$를 구한다.",
    "decisiveStep": "꼭짓점 $\\left(\\frac{3}{2}, -\\frac{49}{4}\\right)$에서 높이 $\\frac{49}{4}$를 취해 넓이 $\\frac{343}{8}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "절편·꼭짓점 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점(0,-10),(5,0)"
          }
        ],
        "goal": [
          {
            "term": "삼각형ABC넓이"
          }
        ],
        "method": [
          {
            "term": "계수결정·꼭짓점"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_팔마중_1학기_기말_중3_유사2/q20-problem.svg",
    "imageAlt": "포물선과 x축의 교점을 A와 B, 꼭짓점을 C로 두고 삼각형을 이었다. 발문에서 제시한 (5,0)과 y절편 −10만 수치로 표시한다.",
    "solutionImage": "assets/images/26_팔마중_1학기_기말_중3_유사2/q20-solution.svg",
    "solutionImageAlt": "두 x절편은 A=(−2,0)과 B=(5,0)이다. C=(3/2,−49/4)에서 x축까지 수선 CH를 내려 밑변 7과 높이 49/4를 구분한다.",
    "solutionImageCaption": "밑변 AB와 꼭짓점에서 그은 높이 CH"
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
    "conceptClusterKey": "해가 같은 두 이차방정식",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "공통근",
      "계수 구하기"
    ],
    "content": "두 이차방정식 $(x + 5)(x - a) = 0$, $x^2 + 3x + b = 0$의 해가 같을 때, 상수 $a, b$에 대하여 $a^2 + b^2$의 값을 구하는 과정을 서술하시오. [5점, 부분점수 있음]",
    "choices": [],
    "answer": "$104$",
    "solution": "이차방정식 $(x + 5)(x - a) = 0$의 해는 $x = -5$ 또는 $x = a$이다.\n두 이차방정식의 해가 같으므로 $x = -5$를 $x^2 + 3x + b = 0$에 대입하면\n$(-5)^2 + 3(-5) + b = 0 \\implies 25 - 15 + b = 0 \\implies b = -10$\n따라서 $x^2 + 3x - 10 = 0$이고 $(x + 5)(x - 2) = 0$이므로 다른 한 근은 $x = 2$, 즉 $a = 2$이다.\n그러므로 $a^2 + b^2 = 2^2 + (-10)^2 = 4 + 100 = 104$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통근 $x=-5$를 대입해 $b$를 구하고 다시 인수분해해 $a$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=-5$를 대입해 $b=-10$을 구하고 인수분해로 $a=2$를 찾는다.",
    "decisiveStep": "$a^2+b^2=2^2+(-10)^2=104$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "해가 같은 두 방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "해가같은두이차방정식"
          }
        ],
        "goal": [
          {
            "term": "a^2+b^2"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "일차함수와 사분면 조건을 결합한 이차방정식",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "사분면 조건",
      "이차방정식"
    ],
    "content": "일차함수 $y = kx + 10$의 그래프가 제$1$사분면 위의 점 $(k - 4,\\; 2k^2 - 7k - 8)$을 지날 때, 상수 $k$의 값을 구하는 과정을 서술하시오. [5점, 부분점수 있음]",
    "choices": [],
    "answer": "$6$",
    "solution": "점 $(k - 4,\\; 2k^2 - 7k - 8)$을 $y = kx + 10$에 대입하면\n$2k^2 - 7k - 8 = k(k - 4) + 10$\n$2k^2 - 7k - 8 = k^2 - 4k + 10$\n$k^2 - 3k - 18 = 0 \\implies (k - 6)(k + 3) = 0$\n따라서 $k = 6$ 또는 $k = -3$이다.\n이때 점이 제$1$사분면 위에 있으므로 $k - 4 > 0$, 즉 $k > 4$이어야 한다.\n($k = 6$일 때 점의 좌표는 $(2, 22)$로 제$1$사분면 위의 점이다.)\n따라서 구하는 상수 $k$의 값은 $6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 좌표를 일차함수에 대입해 이차방정식을 풀고 제1사분면 조건으로 해를 고르는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "대입해 얻은 이차방정식 $k^2-3k-18=0$을 풀고 제1사분면 조건 $k-4>0$을 확인한다.",
    "decisiveStep": "$k=-3$을 제외하고 $k=6$만 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "사분면 조건 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "일차함수y=kx+10"
          },
          {
            "term": "제1사분면점"
          }
        ],
        "goal": [
          {
            "term": "상수k"
          }
        ],
        "method": [
          {
            "term": "대입·인수분해"
          }
        ],
        "condition": [
          {
            "term": "k-4>0"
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
    "conceptClusterKey": "꼭짓점 일치 조건과 y절편",
    "category": "이차함수",
    "tags": [
      "서술형",
      "꼭짓점 일치",
      "y절편"
    ],
    "content": "이차함수 $y = 2(x - 4)^2$의 그래프와 꼭짓점이 일치하고 점 $(2, -12)$를 지나는 이차함수의 그래프의 $y$절편을 구하는 과정을 서술하시오. [5점, 부분점수 있음]",
    "choices": [],
    "answer": "$-48$",
    "solution": "이차함수 $y = 2(x - 4)^2$의 그래프의 꼭짓점의 좌표는 $(4, 0)$이므로 구하는 이차함수의 식을\n$y = a(x - 4)^2$ $(a \\ne 0)$\n라 하자. 이 그래프가 점 $(2, -12)$를 지나므로\n$-12 = a(2 - 4)^2 = 4a \\implies a = -3$\n따라서 구하는 이차함수의 식은 $y = -3(x - 4)^2$이다.\n$x = 0$을 대입하면 $y = -3(0 - 4)^2 = -48$이므로 구하는 $y$절편은 $-48$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점이 같은 표준형을 세우고 지나는 점을 대입해 식을 정한 뒤 $y$절편을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x-4)^2$에 $(2, -12)$를 대입해 $a=-3$을 구한 뒤 $x=0$을 대입한다.",
    "decisiveStep": "$x=0$일 때 $y=-48$을 구해 $y$절편을 답하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "꼭짓점 일치 y절편"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(4,0)"
          },
          {
            "term": "점(2,-12)"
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
    "hold": "",
    "solutionImage": "assets/images/26_팔마중_1학기_기말_중3_유사2/q23-solution.svg",
    "solutionImageAlt": "두 포물선의 꼭짓점은 (4,0)으로 같다. 찾는 곡선은 (2,−12)를 지나 아래로 열리고, y축을 (0,−48)에서 지난다.",
    "solutionImageCaption": "공통 꼭짓점과 서로 다른 개형"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "분수 계수 일반형을 표준형으로 변환",
    "category": "이차함수",
    "tags": [
      "서술형",
      "표준형 변환",
      "분수 계수"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}x^2 + 3x - 1$의 식을 $y = a(x - p)^2 + q$의 꼴로 나타내었을 때, 세 수 $a, p, q$의 값을 구하는 과정을 서술하시오. [5점, 부분점수 있음]",
    "choices": [],
    "answer": "$a = -\\dfrac{1}{2}$, $p = 3$, $q = \\dfrac{7}{2}$",
    "solution": "주어진 식의 이차항과 일차항을 $-\\dfrac{1}{2}$로 묶으면\n$y = -\\dfrac{1}{2}(x^2 - 6x) - 1$\n$= -\\dfrac{1}{2}(x^2 - 6x + 9 - 9) - 1$\n$= -\\dfrac{1}{2}(x - 3)^2 + \\dfrac{9}{2} - 1$\n$= -\\dfrac{1}{2}(x - 3)^2 + \\dfrac{7}{2}$\n따라서 $a = -\\dfrac{1}{2}$, $p = 3$, $q = \\dfrac{7}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 분수 계수 $-\\frac{1}{2}$로 묶어 완전제곱식 표준형으로 고치는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$-\\frac{1}{2}$로 묶어 $(x-3)^2$을 만들고 상수항을 정리한다.",
    "decisiveStep": "$-9\\times\\left(-\\frac{1}{2}\\right)=+\\frac{9}{2}$ 부호와 분수 통분을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "음수 분수 계수 표준형"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_PM_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=-1/2x^2+3x-1"
          }
        ],
        "goal": [
          {
            "term": "a,p,q"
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
  }
];
