window.examTitle = "22_연향중_1학기_기말_중3_유사2";
window.examDisplayTitle = "22 연향중 1학기 기말 중3 유사2";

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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 정의 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "보기형"
    ],
    "content": "다음 〈보기〉 중 $x$에 대한 <strong>이차방정식</strong>인 것만을 모두 고른 것은? [4점]\n\n〈보기〉\nㄱ. $x^2 - 3x = x(x + 2)$\nㄴ. $2x^3 - x^2 = 2x^3 + 3x - 5$\nㄷ. $(x + 1)^2 = x^2 + 2x + 1$\nㄹ. $\\dfrac{2}{x^2} + 3x = 1$\nㅁ. $(x - 2)(x + 3) = 2x^2 - 1$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㅁ",
      "ㄷ, ㄹ",
      "ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "각 식을 전개하여 정리하면 다음과 같다.\n- ㄱ. $x^2 - 3x = x^2 + 2x \\implies -5x = 0$ (일차방정식)\n- ㄴ. $-x^2 - 3x + 5 = 0$ (이차방정식)\n- ㄷ. $x^2 + 2x + 1 = x^2 + 2x + 1 \\implies 0 = 0$ (항등식)\n- ㄹ. 분모에 $x^2$이 있으므로 다항방정식이 아니다.\n- ㅁ. $x^2 + x - 6 = 2x^2 - 1 \\implies -x^2 + x - 5 = 0$ (이차방정식)\n따라서 이차방정식인 것은 ㄴ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차방정식, 항등식, 분수방정식과 구별하여 이차방정식을 모두 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "각 식을 전개·이항하여 $x^2$항이 남는 다항방정식을 찾는다.",
    "decisiveStep": "각 등식을 전개·이항하여 영이 아닌 이차항이 남는 ㄴ,ㅁ만 고른다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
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
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION",
    "templateKey": "",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-029"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식이 되지 않을 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "계수 조건"
    ],
    "content": "등식 $(a^2 - 6)x^2 - 3x + 2 = (ax + 2)(x - 3)$이 $x$에 대한 이차방정식이 <strong>되지 않도록</strong> 하는 모든 상수 $a$의 값의 곱은? [4점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-1$",
      "$1$",
      "$6$"
    ],
    "answer": "①",
    "solution": "우변을 전개하면 $(ax + 2)(x - 3) = ax^2 + (2 - 3a)x - 6$\n모든 항을 좌변으로 이항하여 정리하면\n$(a^2 - a - 6)x^2 + (3a - 5)x + 8 = 0$\n이 식이 $x$에 대한 이차방정식이 되지 않으려면 $x^2$의 계수가 $0$이어야 하므로\n$a^2 - a - 6 = 0 \\implies (a - 3)(a + 2) = 0 \\implies a = 3$ 또는 $a = -2$\n따라서 모든 $a$의 값의 곱은 $3 \\times (-2) = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 이차항 계수가 $a$에 대한 이차식이 되도록 구성하여 이차방정식이 되지 않을 두 $a$ 값의 곱을 구하는 심화 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 전개해 좌변으로 이항한 뒤 $x^2$의 계수 $a^2 - a - 6 = 0$을 푼다.",
    "decisiveStep": "이항 후 이차항계수 a²−a−6이 0이 되도록 인수분해해 a=3,−2를 구한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차항 계수 0 조건 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(a^2-6)x^2-3x+2=(ax+2)(x-3)"
          }
        ],
        "goal": [
          {
            "term": "모든a의곱"
          }
        ],
        "method": [
          {
            "term": "전개·이차항계수0"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION",
    "templateKey": "",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-029"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "한 근이 주어졌을 때 미정계수와 다른 한 근",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "미정계수"
    ],
    "content": "이차방정식 $4x^2 + (3a - 1)x - a - 1 = 0$의 한 근이 $-1$일 때, 상수 $a$의 값과 다른 한 근의 곱은? [5점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "$x = -1$을 주어진 방정식에 대입하면\n$4(-1)^2 + (3a - 1)(-1) - a - 1 = 0$\n$4 - 3a + 1 - a - 1 = 0 \\implies 4 - 4a = 0 \\implies a = 1$\n$a = 1$을 대입하면 $4x^2 + 2x - 2 = 0$, 즉 $2x^2 + x - 1 = 0$이다.\n$(2x - 1)(x + 1) = 0$이므로 다른 한 근은 $x = \\dfrac{1}{2}$이다.\n따라서 $a$의 값과 다른 한 근의 곱은 $1 \\times \\dfrac{1}{2} = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근을 대입해 상수 $a$를 구하고, 인수분해로 다른 한 근을 찾아 두 값의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=-1$을 대입해 $a=1$을 구한 뒤 방정식을 풀어 나머지 근을 찾는다.",
    "decisiveStep": "한 근 −1을 대입해 a=1을 정하고 남은 이차식을 인수분해하여 다른 근 1/2을 구한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "한 근 대입 후 다른 근 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2+(3a-1)x-a-1=0"
          },
          {
            "term": "한근-1"
          }
        ],
        "goal": [
          {
            "term": "a×다른근"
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
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
    "templateKey": "",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-031"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "정리 후 완전제곱식 꼴 변형",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "제곱근 풀이"
    ],
    "content": "이차방정식 $3x^2 - 6x = 2(x - 1)^2 + 3$을 $(x + p)^2 = q$의 꼴로 나타낼 때, 상수 $p, q$에 대하여 $q - p$의 값은? [5점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "우변을 전개하여 좌변으로 이항하면\n$3x^2 - 6x = 2x^2 - 4x + 2 + 3$\n$x^2 - 2x - 5 = 0 \\implies x^2 - 2x = 5$\n양변에 $1$을 더하면 $(x - 1)^2 = 6$\n따라서 $p = -1$, $q = 6$이므로 $q - p = 6 - (-1) = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 정리해 최고차항 계수 $1$인 이차방정식을 만든 뒤 완전제곱식 $(x+p)^2=q$ 꼴로 고치는 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 전개·이항한 뒤 완전제곱식으로 변형하여 $p, q$를 구한다.",
    "decisiveStep": "이항하여 x²−2x=5로 정리한 뒤 양변에 1을 더해 (x−1)²=6으로 만든다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMPLETING_SQUARE",
      "templateKey": null,
      "why": "정리 후 완전제곱식 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-6x=2(x-1)^2+3"
          }
        ],
        "goal": [
          {
            "term": "q-p"
          }
        ],
        "method": [
          {
            "term": "전개·완전제곱식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_COMPLETION",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-034"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "근의 공식 결과로 계수 역추적",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "계수 비교"
    ],
    "content": "이차방정식 $3x^2 - 12x + A = 0$의 해가 $x = \\dfrac{B \\pm \\sqrt{21}}{3}$일 때, 상수 $A, B$에 대하여 $A + B$의 값은? [5점]",
    "choices": [
      "$-1$",
      "$1$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $3x^2 - 12x + A = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-6) \\pm \\sqrt{(-6)^2 - 3A}}{3} = \\dfrac{6 \\pm \\sqrt{36 - 3A}}{3}$\n이 해가 $\\dfrac{B \\pm \\sqrt{21}}{3}$과 같으므로 $B = 6$이고,\n$36 - 3A = 21 \\implies 3A = 15 \\implies A = 5$\n따라서 $A + B = 5 + 6 = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식에 상수 $A$를 대입한 식과 주어진 무리수 해를 비교해 $A, B$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 근의 공식을 적용해 분자의 유리수 부분과 근호 안을 비교한다.",
    "decisiveStep": "근의 공식의 분자와 피제곱수를 비교해 B=6,A=5를 결정한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "근의 공식 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-12x+A=0"
          },
          {
            "term": "해(B±√21)/3"
          }
        ],
        "goal": [
          {
            "term": "A+B"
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
    "hold": "",
    "problemTypeKey": "",
    "templateKey": "",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-035"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "중근 조건과 중근의 값",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $4x^2 - 12x + 2a + 1 = 0$이 중근을 갖도록 하는 상수 $a$의 값과 그때의 중근의 합은? [5점]",
    "choices": [
      "$\\dfrac{11}{2}$",
      "$5$",
      "$\\dfrac{9}{2}$",
      "$4$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "①",
    "solution": "$4x^2 - 12x + 2a + 1 = (2x - 3)^2 + (2a + 1 - 9) = 0$이므로\n중근을 가지려면 $2a + 1 = 9 \\implies 2a = 8 \\implies a = 4$이다.\n이때 방정식은 $(2x - 3)^2 = 0$이므로 중근은 $x = \\dfrac{3}{2}$이다.\n따라서 구하는 합은 $4 + \\dfrac{3}{2} = \\dfrac{11}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $4$인 방정식에서 중근 조건을 만족하는 상수 $a$와 중근을 함께 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(2x-3)^2=0$과 상수항을 비교해 $a$와 중근을 구하고 더한다.",
    "decisiveStep": "상수항을 (2x−3)²의 상수항 9와 같게 놓아 a=4,중근 3/2를 구해 합한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 상수와 중근의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2-12x+2a+1=0중근"
          }
        ],
        "goal": [
          {
            "term": "a+중근"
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
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_COEFFICIENT",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-034"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 관계식 판별",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 뜻",
      "보기형"
    ],
    "content": "다음 〈보기〉 중 $y$가 $x$에 대한 이차함수인 것만을 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. 한 변의 길이가 $x\\text{ cm}$인 정사각형의 둘레의 길이 $y\\text{ cm}$\nㄴ. 밑변의 길이가 $x\\text{ cm}$, 높이가 $(x + 4)\\text{ cm}$인 평행사변형의 넓이 $y\\text{ cm}^2$\nㄷ. 시속 $x\\text{ km}$로 $20\\text{ km}$를 이동하는 데 걸리는 시간 $y$시간\nㄹ. $x$개의 팀이 서로 한 번씩 모두 경기할 때의 총 경기 수 $y$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "각 상황을 식으로 나타내면 다음과 같다.\n- ㄱ. $y = 4x$ (일차함수)\n- ㄴ. $y = x(x + 4) = x^2 + 4x$ (이차함수)\n- ㄷ. $y = \\dfrac{20}{x}$ (분모에 $x$가 있으므로 이차함수가 아니다.)\n- ㄹ. $y = \\dfrac{x(x - 1)}{2} = \\dfrac{1}{2}x^2 - \\dfrac{1}{2}x$ (이차함수)\n따라서 이차함수인 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "생활·도형·경우의 수 상황을 식으로 세워 이차함수인 것을 모두 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "각 보기의 관계를 $y$와 $x$의 식으로 나타낸다.",
    "decisiveStep": "둘레·넓이·시간·경기 수를 x의 식으로 나타내고 최고차항이 이차인 상황을 고른다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수 보기형 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네개상황"
          }
        ],
        "goal": [
          {
            "term": "이차함수인것"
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
    "hold": "",
    "templateKey": "TPL_M3_SELECT_QUADRATIC_FUNCTION_WORD_PROBLEM",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-043"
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
    "conceptClusterKey": "y=ax² 그래프의 성질",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 그래프",
      "그래프의 폭"
    ],
    "content": "다음 중 이차함수 $y = \\dfrac{3}{2}x^2$의 그래프에 대한 설명으로 <strong>옳지 않은</strong> 것은? [4점]",
    "choices": [
      "아래로 볼록한 포물선이다.",
      "꼭짓점의 좌표는 $(0, 0)$이다.",
      "$y$축에 대하여 대칭이다.",
      "$x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "이차함수 $y = -2x^2$의 그래프보다 폭이 좁다."
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = \\dfrac{3}{2}x^2$은 $a = \\dfrac{3}{2} > 0$이므로 아래로 볼록하고, 꼭짓점은 $(0, 0)$, 축은 $y$축이며,\n$x > 0$일 때 $x$가 증가하면 $y$도 증가한다.\n한편 $\\left|\\dfrac{3}{2}\\right| < |-2|$이므로 이차함수 $y = -2x^2$의 그래프보다 폭이 <strong>넓다</strong>.\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=\\frac{3}{2}x^2$의 기본 성질과 음수 계수 그래프와의 폭 비교를 확인하는 문항이다.",
    "level": "중",
    "primaryMethod": "계수의 부호와 절댓값 크기를 이용해 각 성질을 판별한다.",
    "decisiveStep": "이차항계수의 부호와 절댓값으로 개구 방향, 축, 꼭짓점, 증가 구간과 폭을 비교한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "기본형 그래프 옳지 않은 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=3/2x^2"
          }
        ],
        "goal": [
          {
            "term": "옳지않은설명"
          }
        ],
        "method": [
          {
            "term": "성질·폭비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-045"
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
    "conceptClusterKey": "x축 대칭인 두 이차함수",
    "category": "이차함수의 그래프",
    "tags": [
      "x축 대칭",
      "이차함수의 그래프"
    ],
    "content": "※ 9~10번: 다음 〈보기〉의 이차함수에 대하여 물음에 답하시오.\n\n〈보기〉\nㄱ. $y = -5x^2$　　ㄴ. $y = -\\dfrac{1}{2}x^2$　　ㄷ. $y = 2x^2$\nㄹ. $y = \\dfrac{1}{2}x^2$　　ㅁ. $y = -3x^2$　　ㅂ. $y = \\dfrac{1}{5}x^2$\n\n9. 〈보기〉에서 그래프가 $x$축에 대하여 서로 대칭인 것끼리 짝지어진 것은? [4점]",
    "choices": [
      "ㄱ, ㅁ",
      "ㄱ, ㅂ",
      "ㄴ, ㄹ",
      "ㄴ, ㅁ",
      "ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "이차함수 $y = ax^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = -ax^2$이다.\n따라서 $x^2$의 계수의 절댓값이 같고 부호가 반대인 두 이차함수는 ㄴ($y = -\\dfrac{1}{2}x^2$)과 ㄹ($y = \\dfrac{1}{2}x^2$)이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여섯 개의 이차함수 중 $x$축 대칭 관계인 두 함수를 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2$의 계수가 절댓값이 같고 부호가 반대인 짝을 찾는다.",
    "decisiveStep": "x축 대칭이면 이차항계수의 절댓값이 같고 부호가 반대임을 이용한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_SYMMETRY",
      "templateKey": null,
      "why": "x축 대칭 짝 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기6개함수"
          }
        ],
        "goal": [
          {
            "term": "x축대칭짝"
          }
        ],
        "method": [
          {
            "term": "계수부호비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_REFLECTION",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-045"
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
    "conceptClusterKey": "그래프의 폭 비교",
    "category": "이차함수의 그래프",
    "tags": [
      "그래프의 폭"
    ],
    "content": "10. 9번의 〈보기〉에서 그래프의 폭이 <strong>가장 넓은</strong> 것은? [4점]",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㅁ",
      "ㅂ"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = ax^2$의 그래프의 폭은 $|a|$의 값이 작을수록 넓어진다.\n〈보기〉의 각 식에서 $|a|$의 값은 순서대로 $5, \\dfrac{1}{2}, 2, \\dfrac{1}{2}, 3, \\dfrac{1}{5}$이므로 가장 작은 것은 $\\dfrac{1}{5}$이다.\n따라서 그래프의 폭이 가장 넓은 것은 ㅂ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 6개 이차함수 중 $|a|$가 가장 작아 폭이 가장 넓은 것을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "각 식의 이차항 계수의 절댓값을 비교해 최솟값을 찾는다.",
    "decisiveStep": "이차항계수의 절댓값이 가장 작은 1/5인 식을 고른다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_WIDTH",
      "templateKey": null,
      "why": "가장 넓은 폭 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기6개함수"
          }
        ],
        "goal": [
          {
            "term": "폭가장넓은것"
          }
        ],
        "method": [
          {
            "term": "절댓값최소"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_WIDTH",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-045"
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
    "conceptClusterKey": "두 포물선의 계수 비교",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 식",
      "지나는 점"
    ],
    "content": "원점을 꼭짓점으로 하고 아래로 볼록한 두 이차함수 $y = ax^2$, $y = bx^2$의 그래프가 있다. 폭이 좁은 이차함수 $y = ax^2$의 그래프가 점 $(-2, 8)$을 지나고, 폭이 넓은 이차함수 $y = bx^2$의 그래프가 점 $(3, 3)$을 지날 때, $\\dfrac{a}{b}$의 값은? [4점]",
    "choices": [
      "$6$",
      "$3$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{6}$"
    ],
    "answer": "①",
    "solution": "- $y = ax^2$이 점 $(-2, 8)$을 지나므로 $8 = a(-2)^2 = 4a \\implies a = 2$\n- $y = bx^2$이 점 $(3, 3)$을 지나므로 $3 = b(3)^2 = 9b \\implies b = \\dfrac{1}{3}$\n따라서 $\\dfrac{a}{b} = \\dfrac{2}{\\frac{1}{3}} = 6$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_two_parabolas",
      "engineNote": "원점이 꼭짓점이고 아래로 볼록한 두 포물선 y=2x^2((-2,8) 표시)과 y=1/3x^2((3,3) 표시) 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -4,
          5
        ],
        "yRange": [
          -1,
          10
        ]
      },
      "curves": [
        {
          "expr": "2*x**2",
          "style": "solid"
        },
        {
          "expr": "1/3*x**2",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            -2,
            8
          ],
          "label": "(-2, 8)"
        },
        {
          "coord": [
            3,
            3
          ],
          "label": "(3, 3)"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선 위의 점을 각각 대입해 이차항 계수를 구한 뒤 비를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 식에 지나는 점의 좌표를 대입해 $a, b$를 구하고 $\\frac{a}{b}$를 계산한다.",
    "decisiveStep": "두 점의 좌표를 각각 y=ax²,y=bx²에 대입하여 a=2,b=1/3을 구하고 비를 계산한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "두 포물선 계수 비"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2:(-2,8)"
          },
          {
            "term": "y=bx^2:(3,3)"
          }
        ],
        "goal": [
          {
            "term": "a/b"
          }
        ],
        "method": [
          {
            "term": "대입·나눗셈"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_DETERMINE_EQUATION_FROM_GRAPH_POINT",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-047"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "세로선과의 교점 길이 비를 이용한 계수 구하기",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 그래프",
      "선분의 길이 비"
    ],
    "content": "두 이차함수 $y = 2x^2$, $y = ax^2$ ($0 < a < 2$)의 그래프와 직선 $x = 3$의 교점을 각각 $\\text{A}, \\text{B}$라 하고, $x$축과 직선 $x = 3$의 교점을 $\\text{C}$라 하자. $\\overline{\\text{AB}} : \\overline{\\text{BC}} = 2 : 3$이 성립할 때, 상수 $a$의 값은? [5점]",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "③",
    "solution": "직선 $x = 3$과 두 포물선 및 $x$축의 교점의 좌표는 각각\n$\\text{A}(3, 18)$, $\\text{B}(3, 9a)$, $\\text{C}(3, 0)$이다.\n$0 < a < 2$이므로 $\\overline{\\text{AB}} = 18 - 9a$, $\\overline{\\text{BC}} = 9a$이다.\n$\\overline{\\text{AB}} : \\overline{\\text{BC}} = 2 : 3$이므로\n$(18 - 9a) : 9a = 2 : 3$\n$18a = 3(18 - 9a) = 54 - 27a$\n$45a = 54 \\implies a = \\dfrac{54}{45} = \\dfrac{6}{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_two_parabolas_vertical_cut",
      "engineNote": "y=2x^2, y=ax^2 (0<a<2), 직선 x=3의 교점 A, B, C 표시 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -2,
          4.5
        ],
        "yRange": [
          -2,
          20
        ]
      },
      "curves": [
        {
          "expr": "2*x**2",
          "style": "solid"
        },
        {
          "expr": "1.2*x**2",
          "style": "solid"
        }
      ],
      "verticalLines": [
        {
          "x": 3,
          "style": "dashed"
        }
      ],
      "points": [
        {
          "coord": [
            3,
            18
          ],
          "label": "A"
        },
        {
          "coord": [
            3,
            10.8
          ],
          "label": "B"
        },
        {
          "coord": [
            3,
            0
          ],
          "label": "C"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $x=3$과 두 포물선의 교점의 $y$좌표 차로 선분의 길이 비를 세워 미정계수를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x=3$에서의 함숫값 $18, 9a$로 $\\overline{\\text{AB}}$와 $\\overline{\\text{BC}}$를 나타내어 비례식을 세운다.",
    "decisiveStep": "같은 x=3에서 세 점의 높이를 18,9a,0으로 나타내어 선분비 (18−9a):9a=2:3을 푼다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_RATIO",
      "templateKey": null,
      "why": "세로선 교점 길이 비 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2,y=ax^2"
          },
          {
            "term": "x=3"
          },
          {
            "term": "AB:BC=2:3"
          }
        ],
        "goal": [
          {
            "term": "a"
          }
        ],
        "method": [
          {
            "term": "좌표표현·비례식"
          }
        ],
        "condition": [
          {
            "term": "0<a<2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_RATIO",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-054"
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
    "conceptClusterKey": "평행이동으로 포개어지는 그래프",
    "category": "이차함수의 그래프",
    "tags": [
      "평행이동",
      "이차항 계수"
    ],
    "content": "다음 이차함수의 그래프 중 $y = -\\dfrac{2}{5}x^2$의 그래프를 평행이동하였을 때, 완전히 포개어지는 것은? [4점]",
    "choices": [
      "$y = -\\dfrac{2}{5}(x^2 + 3) + \\dfrac{1}{5}x^2$",
      "$y = \\dfrac{2}{5}(x - 1)^2 + 2$",
      "$y = -\\dfrac{2}{5}(x - 3)^2 + 1$",
      "$y = -\\dfrac{5}{2}x^2 - 4$",
      "$y = -\\dfrac{2}{5}x(x - 1) - \\dfrac{3}{5}x^2$"
    ],
    "answer": "③",
    "solution": "평행이동하여 완전히 포개어지려면 전개했을 때 $x^2$의 계수가 $-\\dfrac{2}{5}$로 같아야 한다.\n- $y = -\\dfrac{2}{5}(x^2 + 3) + \\dfrac{1}{5}x^2 = -\\dfrac{1}{5}x^2 - \\dfrac{6}{5}$\n- $y = \\dfrac{2}{5}(x - 1)^2 + 2$: $x^2$의 계수가 $\\dfrac{2}{5}$\n- $y = -\\dfrac{5}{2}x^2 - 4$: $x^2$의 계수가 $-\\dfrac{5}{2}$\n- $y = -\\dfrac{2}{5}x(x - 1) - \\dfrac{3}{5}x^2 = -x^2 + \\dfrac{2}{5}x$\n- $y = -\\dfrac{2}{5}(x - 3)^2 + 1$: $x^2$의 계수가 $-\\dfrac{2}{5}$\n따라서 완전히 포개어지는 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식 정리가 필요한 오답들과 부호 반전 오답을 구분해 평행이동으로 포개어지는 그래프를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "각 식의 $x^2$의 계수를 구해 $-\\frac{2}{5}$와 같은 것을 찾는다.",
    "decisiveStep": "각 식을 전개해 이차항계수가 −2/5로 같은 그래프를 고른다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 포개짐 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2/5x^2"
          }
        ],
        "goal": [
          {
            "term": "포개어지는식"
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
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_SAME_SHAPE",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-049"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동 후 지나는 두 점의 x좌표 합",
    "category": "이차함수의 그래프",
    "tags": [
      "평행이동",
      "지나는 점"
    ],
    "content": "이차함수 $y = 2x^2$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 그래프가 점 $(m, 13)$을 지날 때, 모든 상수 $m$의 값의 합은? [5점]",
    "choices": [
      "$9$",
      "$6$",
      "$3$",
      "$0$",
      "$-6$"
    ],
    "answer": "②",
    "solution": "평행이동한 그래프의 식은 $y = 2(x - 3)^2 - 5$이다.\n이 그래프가 점 $(m, 13)$을 지나므로\n$13 = 2(m - 3)^2 - 5 \\implies 2(m - 3)^2 = 18 \\implies (m - 3)^2 = 9$\n$m - 3 = \\pm 3 \\implies m = 6$ 또는 $m = 0$\n따라서 모든 $m$의 값의 합은 $6 + 0 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축·$y$축 평행이동 식을 세워 특정 함숫값을 갖는 두 $x$좌표의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=2(x-3)^2-5$에 $(m, 13)$을 대입해 $m$을 구한다.",
    "decisiveStep": "평행이동식 y=2(x−3)²−5에 (m,13)을 대입해 얻은 두 m값을 더한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 후 점 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2"
          },
          {
            "term": "이동(3,-5)"
          },
          {
            "term": "(m,13)"
          }
        ],
        "goal": [
          {
            "term": "m의합"
          }
        ],
        "method": [
          {
            "term": "평행이동식·대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_POINT",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-049"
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
    "conceptClusterKey": "표준형 그래프에서 상수의 부호",
    "category": "이차함수의 그래프",
    "tags": [
      "표준형",
      "계수의 부호"
    ],
    "content": "이차함수 $y=a(x-p)^2+q$의 그래프의 꼭짓점이 $(2,-3)$이고 이 그래프가 점 $(0,-7)$을 지날 때, 상수 $a,p,q$의 부호를 바르게 나타낸 것은? [4점]",
    "choices": [
      "$a > 0,\\ p > 0,\\ q < 0$",
      "$a < 0,\\ p < 0,\\ q < 0$",
      "$a < 0,\\ p > 0,\\ q > 0$",
      "$a < 0,\\ p > 0,\\ q < 0$",
      "$a > 0,\\ p < 0,\\ q > 0$"
    ],
    "answer": "④",
    "solution": "꼭짓점의 좌표에서 $p=2$, $q=-3$이다. $(0,-7)$을 식에 대입하면 $-7=4a-3$이므로 $a=-1$이다. 따라서 $a<0$, $p>0$, $q<0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "위로 볼록하고 꼭짓점 (p, q)가 제4사분면에 위치한 y=a(x-p)^2+q 개형 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -2,
          6
        ],
        "yRange": [
          -6,
          2
        ]
      },
      "curves": [
        {
          "expr": "-0.5*(x-2)**2 - 1.5",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            2,
            -1.5
          ],
          "label": ""
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 볼록성과 꼭짓점의 사분면 위치를 보고 $a, p, q$의 부호를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "위로 볼록에서 $a$의 부호를, 꼭짓점의 사분면 위치에서 $p, q$의 부호를 구한다.",
    "decisiveStep": "꼭짓점에서 p=2,q=−3을 읽고 y절편 −7을 대입해 a=−1의 부호를 구한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "표준형 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=a(x-p)^2+q그래프"
          }
        ],
        "goal": [
          {
            "term": "a,p,q부호"
          }
        ],
        "method": [
          {
            "term": "볼록성·사분면"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_COEFFICIENT",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-054"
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
    "conceptClusterKey": "y=ax²+q 그래프의 성질",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 그래프",
      "그래프의 성질"
    ],
    "content": "다음 중 이차함수 $y = -4x^2 + 3$의 그래프에 대한 설명으로 <strong>옳은</strong> 것은? [4점]",
    "choices": [
      "축의 방정식은 $y = 3$이다.",
      "$y = -x^2 + 3$의 그래프보다 폭이 넓다.",
      "위로 볼록하고 꼭짓점의 좌표는 $(0, 3)$이다.",
      "$y = 4x^2$의 그래프를 평행이동하면 포개어진다.",
      "$x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "③",
    "solution": "- $a = -4 < 0$이므로 위로 볼록하고, 꼭짓점의 좌표는 $(0, 3)$이다. (참)\n- 축의 방정식은 $x = 0$이다. (거짓)\n- $|-4| > |-1|$이므로 $y = -x^2 + 3$의 그래프보다 폭이 좁다. (거짓)\n- $x^2$의 계수의 부호가 다르므로 $y = 4x^2$의 그래프를 평행이동해서는 포개어지지 않는다. (거짓)\n- 위로 볼록하고 축이 $x = 0$이므로 $x > 0$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=-4x^2+3$의 그래프 성질을 종합적으로 확인해 옳은 설명을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "꼭짓점, 축, 폭, 평행이동 가능 여부, 증가·감소를 차례로 확인한다.",
    "decisiveStep": "음의 이차항계수와 꼭짓점 (0,3)으로 개구 방향·폭·축·증감과 평행이동 가능성을 판정한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "y=ax^2+q 옳은 설명"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-4x^2+3"
          }
        ],
        "goal": [
          {
            "term": "옳은설명"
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
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-045"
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
    "conceptClusterKey": "일반형 그래프의 성질과 사분면",
    "category": "이차함수의 그래프",
    "tags": [
      "일반형",
      "사분면"
    ],
    "content": "다음 중 이차함수 $y = x^2 - 6x + 5$의 그래프에 대한 설명으로 <strong>옳지 않은</strong> 것은? [5점]",
    "choices": [
      "제$3$사분면을 지난다.",
      "꼭짓점의 좌표는 $(3, -4)$이다.",
      "축의 방정식은 $x = 3$이다.",
      "$y$축과의 교점의 좌표는 $(0, 5)$이다.",
      "$x$축과 두 점 $(1, 0), (5, 0)$에서 만난다."
    ],
    "answer": "①",
    "solution": "$y = x^2 - 6x + 5 = (x - 3)^2 - 4 = (x - 1)(x - 5)$이므로\n꼭짓점은 $(3, -4)$, 축은 $x = 3$, $y$축과의 교점은 $(0, 5)$, $x$축과의 교점은 $(1, 0), (5, 0)$이다.\n아래로 볼록하고 $x = 0$일 때 $y = 5 > 0$, 꼭짓점 $(3, -4)$는 제$4$사분면에 있으므로 그래프는 제$1, 2, 4$사분면을 지나고 제$3$사분면은 지나지 않는다.\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 그래프의 꼭짓점·절편·지나는 사분면을 종합 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형과 인수분해형으로 변형해 꼭짓점과 절편을 구하고 개형을 그린다.",
    "decisiveStep": "완전제곱과 인수형으로 꼭짓점·절편·축을 확인하고 지나지 않는 제3사분면을 판별한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "일반형 사분면 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=x^2-6x+5"
          }
        ],
        "goal": [
          {
            "term": "옳지않은설명"
          }
        ],
        "method": [
          {
            "term": "표준형·사분면"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-051"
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
    "conceptClusterKey": "x절편과 y절편으로 일반형 계수 합 구하기",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 식",
      "x절편",
      "y절편"
    ],
    "content": "이차함수 $y=ax^2+bx+c$의 그래프가 $x$축과 두 점 $(-1,0)$, $(3,0)$에서 만나고 $y$축과 점 $(0,6)$에서 만날 때, $a+b+c$의 값은? [5점]",
    "choices": [
      "$14$",
      "$12$",
      "$10$",
      "$8$",
      "$6$"
    ],
    "answer": "④",
    "solution": "그래프가 $x$축과 두 점 $(-1, 0), (3, 0)$에서 만나므로 식을\n$y = a(x + 1)(x - 3)$으로 놓을 수 있다.\n이 그래프가 $y$축과 점 $(0, 6)$에서 만나므로\n$6 = a(0 + 1)(0 - 3) = -3a \\implies a = -2$\n따라서 $y = -2(x + 1)(x - 3) = -2(x^2 - 2x - 3) = -2x^2 + 4x + 6$이므로\n$a = -2$, $b = 4$, $c = 6$이고, $a + b + c = -2 + 4 + 6 = 8$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "위로 볼록 포물선(x절편 -1, 3, y절편 6 표시) 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          5
        ],
        "yRange": [
          -2,
          9
        ]
      },
      "curves": [
        {
          "expr": "-2*(x+1)*(x-3)",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            -1,
            0
          ],
          "label": "-1"
        },
        {
          "coord": [
            3,
            0
          ],
          "label": "3"
        },
        {
          "coord": [
            0,
            6
          ],
          "label": "6"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 $x$절편과 $y$절편을 읽어 이차함수의 식을 세우고 $a+b+c$를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x$절편을 이용해 $y=a(x+1)(x-3)$으로 놓고 $(0, 6)$을 대입해 $a$를 구한다.",
    "decisiveStep": "두 x절편으로 a(x+1)(x−3)을 세우고 y절편 6에서 a=−2를 구하여 계수합을 계산한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "절편 이용 일반형 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x절편-1,3"
          },
          {
            "term": "y절편6"
          }
        ],
        "goal": [
          {
            "term": "a+b+c"
          }
        ],
        "method": [
          {
            "term": "x절편식·전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_THREE_POINTS_INTERCEPT",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-054"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "동점의 이동과 삼각형 넓이 활용",
    "category": "이차방정식의 활용",
    "tags": [
      "서술형",
      "이차방정식의 활용",
      "동점"
    ],
    "content": "[서술형 1] $\\overline{\\text{AB}} = 16\\text{ cm}$, $\\overline{\\text{BC}} = 24\\text{ cm}$인 직사각형 $\\text{ABCD}$에서 점 $\\text{P}$는 점 $\\text{A}$에서 출발하여 선분 $\\text{AB}$를 따라 점 $\\text{B}$까지 매초 $2\\text{ cm}$의 속력으로 움직이고, 점 $\\text{Q}$는 점 $\\text{B}$에서 출발하여 선분 $\\text{BC}$를 따라 점 $\\text{C}$까지 매초 $3\\text{ cm}$의 속력으로 움직인다. 두 점 $\\text{P}, \\text{Q}$가 동시에 출발할 때, 몇 초 후에 처음으로 $\\triangle\\text{PBQ}$의 넓이가 $45\\text{ cm}^2$가 되는지 구하는 풀이 과정과 답을 쓰시오. [6점]",
    "choices": [],
    "answer": "$3$초 후",
    "solution": "출발한 지 $t$초 후 ($0 < t < 8$)라 하면 $\\overline{\\text{AP}} = 2t\\text{ cm}$, $\\overline{\\text{BQ}} = 3t\\text{ cm}$이므로\n$\\overline{\\text{PB}} = (16 - 2t)\\text{ cm}$이다.\n$\\triangle\\text{PBQ}$의 넓이가 $45\\text{ cm}^2$이므로\n$\\dfrac{1}{2}(16 - 2t)(3t) = 45$\n$(8 - t)(3t) = 45 \\implies t(8 - t) = 15$\n$t^2 - 8t + 15 = 0 \\implies (t - 3)(t - 5) = 0$\n$t = 3$ 또는 $t = 5$ ($0 < t < 8$을 모두 만족)\n따라서 처음으로 넓이가 $45\\text{ cm}^2$가 되는 것은 $3$초 후이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_moving_points_rectangle",
      "engineNote": "직사각형 ABCD(AB=16cm, BC=24cm) 위에서 P(A->B)와 Q(B->C)가 이동하는 도형(채움 없음) 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 변 위를 서로 다른 속력으로 움직이는 두 점에 의해 생기는 직각삼각형의 넓이 방정식을 세우고 처음으로 조건을 만족하는 시각을 구하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$t$초 후의 $\\overline{\\text{PB}}=16-2t$, $\\overline{\\text{BQ}}=3t$를 이용해 넓이 방정식을 세운다.",
    "decisiveStep": "이동거리로 PB=16−2t,BQ=3t를 나타내어 넓이 방정식을 풀고 두 해 중 이른 3초를 고른다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "동점 삼각형 넓이 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "AB=16,BC=24"
          },
          {
            "term": "P초속2,Q초속3"
          },
          {
            "term": "넓이45"
          }
        ],
        "goal": [
          {
            "term": "처음시각t"
          }
        ],
        "method": [
          {
            "term": "변표현·넓이방정식"
          }
        ],
        "condition": [
          {
            "term": "0<t<8"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_MOTION",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "subUnit": "이차방정식의 활용",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-041"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭과 지나는 점의 x좌표",
    "category": "이차함수의 그래프",
    "tags": [
      "서술형",
      "x축 대칭",
      "지나는 점"
    ],
    "content": "[서술형 2] 원점을 꼭짓점으로 하는 이차함수 $y = ax^2$의 그래프가 점 $(-4, 8)$을 지난다. 이 이차함수의 그래프와 $x$축에 대하여 대칭인 그래프가 점 $(k, -18)$을 지날 때, <strong>음수</strong> $k$의 값을 구하는 풀이 과정과 답을 쓰시오. [7점]",
    "choices": [],
    "answer": "$-6$",
    "solution": "$y = ax^2$의 그래프가 점 $(-4, 8)$을 지나므로\n$8 = a(-4)^2 = 16a \\implies a = \\dfrac{1}{2}$\n따라서 주어진 이차함수의 식은 $y = \\dfrac{1}{2}x^2$이고,\n이 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = -\\dfrac{1}{2}x^2$이다.\n이 그래프가 점 $(k, -18)$을 지나므로\n$-18 = -\\dfrac{1}{2}k^2 \\implies k^2 = 36$\n$k < 0$이므로 구하는 $k$의 값은 $-6$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "원점이 꼭짓점이고 (-4, 8)을 지나는 아래로 볼록 포물선 y=0.5x^2 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -6,
          6
        ],
        "yRange": [
          -2,
          10
        ]
      },
      "curves": [
        {
          "expr": "0.5*x**2",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            -4,
            8
          ],
          "label": "(-4, 8)"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 꼭짓점인 포물선의 식을 구한 뒤 $x$축 대칭 식에 점을 대입해 음수 $k$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(-4, 8)$을 대입해 $a=\\frac{1}{2}$을 구하고 $x$축 대칭 식에 $(k, -18)$을 대입한다.",
    "decisiveStep": "주어진 점으로 a=1/2을 정한 뒤 x축 대칭 식 y=−x²/2에 대입하고 음의 k=−6을 택한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_SYMMETRY",
      "templateKey": null,
      "why": "x축 대칭과 음수 좌표 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=ax^2:(-4,8)"
          },
          {
            "term": "x축대칭:(k,-18)"
          }
        ],
        "goal": [
          {
            "term": "음수k"
          }
        ],
        "method": [
          {
            "term": "대입·대칭식"
          }
        ],
        "condition": [
          {
            "term": "k<0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_REFLECTION",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-047"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 표준형 변형과 그래프 성질 서술",
    "category": "이차함수의 그래프",
    "tags": [
      "서술형",
      "표준형",
      "증가와 감소"
    ],
    "content": "[서술형 3] 이차함수 $y = \\dfrac{1}{3}x^2 - 2x + 1$의 식을 $y = a(x - p)^2 + q$의 꼴로 고치고, 이 그래프의 축의 방정식, 꼭짓점의 좌표, 그래프의 모양, $x$의 값의 범위에 따른 $y$의 값의 증가·감소 상태를 각각 서술하시오. [7점]",
    "choices": [],
    "answer": "$y = \\dfrac{1}{3}(x - 3)^2 - 2$, 축의 방정식: $x = 3$, 꼭짓점의 좌표: $(3, -2)$, 아래로 볼록한 포물선, $x < 3$일 때 $x$ 증가 시 $y$ 감소하고 $x > 3$일 때 $x$ 증가 시 $y$ 증가한다.",
    "solution": "$y = \\dfrac{1}{3}x^2 - 2x + 1$\n$= \\dfrac{1}{3}(x^2 - 6x) + 1$\n$= \\dfrac{1}{3}(x^2 - 6x + 9 - 9) + 1$\n$= \\dfrac{1}{3}(x - 3)^2 - 3 + 1$\n$= \\dfrac{1}{3}(x - 3)^2 - 2$\n- <strong>축의 방정식</strong>: $x = 3$\n- <strong>꼭짓점의 좌표</strong>: $(3, -2)$\n- <strong>그래프의 모양</strong>: 아래로 볼록한 포물선\n- <strong>증가·감소 상태</strong>: $x < 3$일 때 $x$의 값이 증가하면 $y$의 값은 감소하고, $x > 3$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수 일반형을 표준형으로 변형해 그래프의 모든 기본 성질과 증감 구간을 서술하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{3}$로 묶어 완전제곱식으로 변형한 뒤 축, 꼭짓점, 볼록성, 증감 범위를 정리한다.",
    "decisiveStep": "완전제곱으로 y=(x−3)²/3−2를 얻어 축·꼭짓점·개구 방향과 축 양쪽의 증감을 서술한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "표준형 변형과 성질 서술"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_YH_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=1/3x^2-2x+1"
          }
        ],
        "goal": [
          {
            "term": "표준형·성질·증감"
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
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-051"
  }
];
