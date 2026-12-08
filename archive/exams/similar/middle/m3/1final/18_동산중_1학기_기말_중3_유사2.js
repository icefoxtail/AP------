/* 2018학년도 동산중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "18_동산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "18_동산중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "18_동산중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/18_동산중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 26,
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
    "points": 2,
    "score": 2,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "전개·이항을 통한 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이차방정식 판별"
    ],
    "content": "다음 중 $x$에 대한 이차방정식인 것은? [2점]",
    "choices": [
      "$x^2 = x^2 - 5x + 1$",
      "$(x - 4)^2 = 10 + x^2$",
      "$(x + 3)^2 - 2 = x^2$",
      "$3(x - 1)^2 = (x + 2)^2 + x^2$",
      "$(x - 2)(x + 5) = x^2 + 7$"
    ],
    "answer": "④",
    "solution": "각 식을 전개하여 좌변으로 이항하면 다음과 같다.\n① $5x - 1 = 0$ (일차방정식)\n② $-8x + 6 = 0$ (일차방정식)\n③ $6x + 7 = 0$ (일차방정식)\n④ $3(x^2 - 2x + 1) = (x^2 + 4x + 4) + x^2 \\implies x^2 - 10x - 1 = 0$ (이차방정식)\n⑤ $3x - 17 = 0$ (일차방정식)\n따라서 이차방정식인 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호를 전개하고 이항하여 $x^2$항이 남는 방정식을 찾는다.",
    "level": "하",
    "primaryMethod": "각 등식의 양변을 전개해 $x^2$항이 소거되지 않는 ④를 고른다.",
    "decisiveStep": "④에서 $3x^2 - 2x^2 = x^2$이 남음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 정의",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 등식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식인 것"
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
    "rpmPrimaryRecordId": "M3-RPM-029"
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
    "standardCourse": "중3-1",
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
    "content": "다음 중 $x = 3$이 해인 이차방정식은? [3점]",
    "choices": [
      "$(x + 3)(x - 2) = 0$",
      "$x^2 - 2x - 15 = 0$",
      "$x^2 + 6x + 9 = 0$",
      "$x^2 - x - 2 = 0$",
      "$3x^2 - 7x - 6 = 0$"
    ],
    "answer": "⑤",
    "solution": "각 방정식에 $x = 3$을 대입하면 다음과 같다.\n① $(3 + 3)(3 - 2) = 6 \\neq 0$\n② $9 - 6 - 15 = -12 \\neq 0$\n③ $9 + 18 + 9 = 36 \\neq 0$\n④ $9 - 3 - 2 = 4 \\neq 0$\n⑤ $3(3)^2 - 7(3) - 6 = 27 - 21 - 6 = 0$\n따라서 $x = 3$이 해인 이차방정식은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식에 $x=3$을 대입하여 좌변이 $0$이 되는 식을 고른다.",
    "level": "하",
    "primaryMethod": "$x=3$을 차례로 대입해 참이 되는 등식을 찾는다.",
    "decisiveStep": "$3(9) - 21 - 6 = 0$을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 해",
      "l4": "해의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "주어진 수 해 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=3, 5개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "해인 방정식"
          }
        ],
        "method": [
          {
            "term": "대입 검산"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERIFY_ROOT_OF_QUADRATIC_EQUATION",
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 변형 후 계수 곱 구하기",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $x^2 - 8x + 11 = 0$을 $(x + a)^2 = b$의 꼴로 고칠 때, 두 상수 $a, b$에 대하여 $ab$의 값은? [4점]",
    "choices": [
      "$-25$",
      "$-24$",
      "$-20$",
      "$20$",
      "$25$"
    ],
    "answer": "③",
    "solution": "상수항을 이항하면 $x^2 - 8x = -11$이다.\n양변에 $\\left(\\dfrac{-8}{2}\\right)^2 = 16$을 더하면\n$x^2 - 8x + 16 = -11 + 16 \\implies (x - 4)^2 = 5$\n$(x + a)^2 = b$와 비교하면 $a = -4, \\; b = 5$이므로 $ab = (-4) \\times 5 = -20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 $(x-4)^2=5$로 변형해 $a=-4, b=5$의 곱을 구한다.",
    "level": "하",
    "primaryMethod": "상수항을 이항하고 $16$을 더해 완전제곱식으로 고친다.",
    "decisiveStep": "$a=-4$의 부호에 유의해 $ab=-20$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 변형 계수 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-8x+11=0"
          }
        ],
        "goal": [
          {
            "term": "ab"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "(x+a)^2=b 꼴"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_COMPLETION",
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 공통인 해 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "공통인 해"
    ],
    "content": "다음 두 이차방정식의 공통인 해는? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0; text-align:center;\">\n$3x^2 - 10x - 8 = 0, \\qquad (x - 2)^2 = 4$\n</div>",
    "choices": [
      "$4$",
      "$2$",
      "$0$",
      "$-\\dfrac{2}{3}$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "첫 번째 방정식을 인수분해하면 $(3x + 2)(x - 4) = 0$이므로 $x = -\\dfrac{2}{3}$ 또는 $x = 4$이다.\n두 번째 방정식 $(x - 2)^2 = 4$에서 $x - 2 = \\pm 2$이므로 $x = 0$ 또는 $x = 4$이다.\n따라서 두 이차방정식의 공통인 해는 $4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식을 각각 풀어 겹치는 해 $4$를 찾는다.",
    "level": "하",
    "primaryMethod": "첫째 식은 인수분해, 둘째 식은 제곱근으로 해를 구한다.",
    "decisiveStep": "두 해 집합 $\\{-\\frac{2}{3}, 4\\}$와 $\\{0, 4\\}$의 공통 원소 $4$를 찾는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "공통인 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 이차방정식 공통 해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-10x-8=0, (x-2)^2=4"
          }
        ],
        "goal": [
          {
            "term": "공통인 해"
          }
        ],
        "method": [
          {
            "term": "각각 풀이 후 비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ZERO_PRODUCT_COMMON_ROOT",
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "소수 계수 이차방정식의 인수분해 풀이",
    "category": "이차방정식",
    "tags": [
      "소수 계수",
      "인수분해"
    ],
    "content": "이차방정식 $0.2x^2 + 0.9x - 1.8 = 0$의 해는? [4점]",
    "choices": [
      "$x = 6$ 또는 $x = -\\dfrac{3}{2}$",
      "$x = -6$ 또는 $x = \\dfrac{3}{2}$",
      "$x = -6$ 또는 $x = -\\dfrac{3}{2}$",
      "$x = 6$ 또는 $x = \\dfrac{3}{2}$",
      "$x = -3$ 또는 $x = \\dfrac{3}{2}$"
    ],
    "answer": "②",
    "solution": "양변에 $10$을 곱하여 소수를 없애면\n$2x^2 + 9x - 18 = 0$\n좌변을 인수분해하면 $(2x - 3)(x + 6) = 0$이므로\n$x = -6$ 또는 $x = \\dfrac{3}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$10$을 곱해 정수 계수로 만든 뒤 인수분해로 해를 구한다.",
    "level": "하",
    "primaryMethod": "양변에 $10$을 곱하고 $(2x-3)(x+6)=0$으로 인수분해한다.",
    "decisiveStep": "부호에 유의해 $x=-6$ 또는 $x=\\frac{3}{2}$을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "소수 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "소수 계수 이차방정식 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "0.2x^2+0.9x-1.8=0"
          }
        ],
        "goal": [
          {
            "term": "방정식의 해"
          }
        ],
        "method": [
          {
            "term": "10 곱해 정수화 후 인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ZERO_PRODUCT_SOLVE",
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근 조건을 만족하는 양수 미정계수 구하기",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 - (k - 4)x + 25 = 0$의 해가 중근일 때, 양수 $k$의 값은? [4점]",
    "choices": [
      "$6$",
      "$9$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "좌변이 완전제곱식이 되어야 하므로 $(x - 5)^2 = x^2 - 10x + 25$ 또는 $(x + 5)^2 = x^2 + 10x + 25$이다.\n따라서 $-(k - 4) = -10$ 또는 $-(k - 4) = 10$이므로 $k = 14$ 또는 $k = -6$이다.\n$k$는 양수이므로 $k = 14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $25=5^2$에서 일차항 계수 $-(k-4)=\\pm 10$을 풀어 양수 $k$를 구한다.",
    "level": "중",
    "primaryMethod": "완전제곱식 $(x\\pm 5)^2$과 계수를 비교한다.",
    "decisiveStep": "두 값 $14, -6$ 중 양수 조건에 맞는 $k=14$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "중근 조건 양수 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-(k-4)x+25=0"
          }
        ],
        "goal": [
          {
            "term": "양수 k"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 계수 비교"
          }
        ],
        "condition": [
          {
            "term": "중근, k > 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 풀이 과정의 빈칸 수 합 구하기",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "다음은 완전제곱식을 이용하여 이차방정식 $-3x^2 + 24x - 9 = 0$의 해를 구하는 과정의 일부분이다. 이때 두 상수 $A, B$에 대하여 $A + B$의 값은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n$-3x^2 + 24x - 9 = 0$에서<br>\n양변을 $-3$으로 나누면 $x^2 - 8x + 3 = 0$<br>\n$3$을 우변으로 이항하면 $x^2 - 8x = -3$<br>\n양변에 $A$를 더하면 $x^2 - 8x + A = -3 + A$<br>\n좌변을 완전제곱식으로 만들면 $(x - 4)^2 = B$\n</div>",
    "choices": [
      "$13$",
      "$16$",
      "$29$",
      "$32$",
      "$35$"
    ],
    "answer": "③",
    "solution": "$x^2 - 8x$를 완전제곱식으로 만들기 위해 더해야 하는 수는 $\\left(\\dfrac{-8}{2}\\right)^2 = 16$이므로 $A = 16$이다.\n양변에 $16$을 더하면 $x^2 - 8x + 16 = -3 + 16 = 13$, 즉 $(x - 4)^2 = 13$이므로 $B = 13$이다.\n따라서 $A + B = 16 + 13 = 29$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A=(-4)^2=16$과 $B=-3+16=13$을 구해 더한다.",
    "level": "하",
    "primaryMethod": "일차항 계수 절반의 제곱 $16$으로 $A$를 구하고 우변을 계산해 $B$를 얻는다.",
    "decisiveStep": "$A=16, B=13$에서 $A+B=29$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 과정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 과정 빈칸 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "-3x^2+24x-9=0 풀이 과정"
          }
        ],
        "goal": [
          {
            "term": "A + B"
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
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_COMPLETION",
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "매개변수 이차방정식의 두 해의 비 조건과 상수 곱",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "두 근의 비"
    ],
    "content": "이차방정식 $x^2 - (k + 4)x + 4k = 0$의 두 해의 비가 $2 : 5$일 때, 가능한 모든 상수 $k$의 값들의 곱은? [4점]",
    "choices": [
      "$\\dfrac{8}{5}$",
      "$4$",
      "$8$",
      "$10$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "좌변을 인수분해하면 $(x - 4)(x - k) = 0$이므로 두 해는 $4$와 $k$이다.\n두 해의 비가 $2 : 5$이므로 두 경우로 나눌 수 있다.\n(i) $4 : k = 2 : 5$일 때, $2k = 20 \\implies k = 10$\n(ii) $k : 4 = 2 : 5$일 때, $5k = 8 \\implies k = \\dfrac{8}{5}$\n따라서 가능한 모든 상수 $k$의 값들의 곱은 $10 \\times \\dfrac{8}{5} = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 근 $4, k$를 구한 뒤 $4:k=2:5$와 $k:4=2:5$의 두 경우를 모두 고려한다.",
    "level": "상",
    "primaryMethod": "$(x-4)(x-k)=0$에서 두 근의 대소 순서에 따른 두 비례식을 모두 푼다.",
    "decisiveStep": "$4:k=2:5$뿐만 아니라 $k:4=2:5$인 경우($k=\\frac{8}{5}$)까지 빠뜨리지 않는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "두 근의 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "매개변수 이차방정식 두 근의 비"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-(k+4)x+4k=0, 두 해의 비 2:5"
          }
        ],
        "goal": [
          {
            "term": "모든 k의 곱"
          }
        ],
        "method": [
          {
            "term": "인수분해 후 비례식 경우 나누기"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ZERO_PRODUCT_ROOT_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "리그전 총 경기 수 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "리그전"
    ],
    "content": "$n$개의 팀이 리그전을 치를 때, 총 경기 수는 $\\dfrac{n(n - 1)}{2}$이다. 어느 축구 리그전에서 치른 총 경기 수가 $55$일 때, 이 리그전에 참가한 축구 팀의 수는? [4점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{n(n - 1)}{2} = 55 \\implies n(n - 1) = 110$\n$n^2 - n - 110 = 0 \\implies (n - 11)(n + 10) = 0$\n팀의 수 $n$은 자연수이므로 $n = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{n(n-1)}{2}=55$를 인수분해로 풀어 자연수 $n=11$을 구한다.",
    "level": "하",
    "primaryMethod": "양변에 $2$를 곱해 $n^2-n-110=0$을 인수분해한다.",
    "decisiveStep": "자연수 조건으로 $n=11$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "경기 수 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "리그전 경기 수 팀 수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "총 경기 수 n(n-1)/2 = 55"
          }
        ],
        "goal": [
          {
            "term": "참가 팀 수 n"
          }
        ],
        "method": [
          {
            "term": "이차방정식 인수분해"
          }
        ],
        "condition": [
          {
            "term": "n은 자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_QUANTITY",
    "rpmPrimaryRecordId": "M3-RPM-042",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일정한 폭의 길을 낸 꽃밭의 남은 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "길의 폭"
    ],
    "content": "가로의 길이가 $28\\text{ m}$이고 세로의 길이가 $22\\text{ m}$인 직사각형 모양의 꽃밭에 가로와 세로로 각각 길을 내어 맞은편 변까지 잇고 서로 교차하게 했다. 두 길의 폭은 같다. 길을 제외한 나머지 부분의 넓이가 $432\\text{ m}^2$일 때, 길의 폭은? [4점]",
    "choices": [
      "$2\\text{ m}$",
      "$3\\text{ m}$",
      "$4\\text{ m}$",
      "$5\\text{ m}$",
      "$6\\text{ m}$"
    ],
    "answer": "③",
    "solution": "길의 폭을 $x\\text{ m}$ ($0 < x < 22$)라 하면 길을 제외한 꽃밭을 이어 붙인 직사각형의 넓이는 $(28 - x)(22 - x)\\text{ m}^2$이다.\n$(28 - x)(22 - x) = 432 \\implies x^2 - 50x + 616 = 432$\n$x^2 - 50x + 184 = 0 \\implies (x - 4)(x - 46) = 0$\n$0 < x < 22$이므로 길의 폭은 $4\\text{ m}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "길을 뺀 나머지 넓이 $(28-x)(22-x)=432$를 풀어 $0 < x < 22$인 해를 구한다.",
    "level": "중",
    "primaryMethod": "가로와 세로에서 각각 $x$를 뺀 직사각형 넓이 방정식을 세운다.",
    "decisiveStep": "범위 조건 $0 < x < 22$로 $x=46$을 제외하고 $x=4$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "길 넓이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꽃밭 길 폭 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "가로 28m, 세로 22m, 남은 넓이 432m^2"
          }
        ],
        "goal": [
          {
            "term": "길의 폭"
          }
        ],
        "method": [
          {
            "term": "평행이동 넓이 식 세우기"
          }
        ],
        "condition": [
          {
            "term": "0 < x < 22"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "두 자연수의 차와 제곱의 합 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "수 문제"
    ],
    "content": "어떤 두 자연수의 차가 $6$이고, 각각의 제곱의 합이 $218$이라고 한다. 이때 이 두 자연수의 합은? [4점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "②",
    "solution": "작은 자연수를 $x$라 하면 큰 자연수는 $x + 6$이다.\n$x^2 + (x + 6)^2 = 218 \\implies 2x^2 + 12x + 36 = 218$\n$2x^2 + 12x - 182 = 0 \\implies x^2 + 6x - 91 = 0 \\implies (x + 13)(x - 7) = 0$\n$x$는 자연수이므로 $x = 7$이고, 큰 자연수는 $7 + 6 = 13$이다.\n따라서 두 자연수의 합은 $7 + 13 = 20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2+(x+6)^2=218$을 풀어 자연수 $7, 13$을 구한 뒤 합한다.",
    "level": "중",
    "primaryMethod": "두 자연수를 $x, x+6$으로 두고 제곱의 합 방정식을 푼다.",
    "decisiveStep": "자연수 조건으로 $x=7$을 택하고 $7+13=20$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "수 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 자연수의 차와 제곱의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "차 6, 제곱의 합 218"
          }
        ],
        "goal": [
          {
            "term": "두 자연수의 합"
          }
        ],
        "method": [
          {
            "term": "이차방정식 풀이"
          }
        ],
        "condition": [
          {
            "term": "두 수는 자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_QUANTITY",
    "rpmPrimaryRecordId": "M3-RPM-037",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "아벨로스 도형에서 색칠된 넓이 조건으로 지름 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "원의 넓이",
      "아벨로스"
    ],
    "content": "점 $C$는 선분 $AB$ 내부에 있다. 지름이 각각 $AB$, $AC$, $CB$인 세 반원을 직선 $AB$의 같은 쪽에 그린다. $\\overline{\\mathrm{AB}} = 20\\text{ cm}$이고 큰 반원에서 두 작은 반원을 뺀 영역의 넓이가 $24\\pi\\text{ cm}^2$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (단, $\\overline{\\mathrm{AC}} < \\overline{\\mathrm{BC}}$) [4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AC}} = x\\text{ cm}$라 하면 $\\overline{\\mathrm{BC}} = (20 - x)\\text{ cm}$이고 $\\overline{\\mathrm{AC}} < \\overline{\\mathrm{BC}}$이므로 $0 < x < 10$이다.\n지름이 $d$인 반원의 넓이는 $\\dfrac{1}{2} \\pi \\left(\\dfrac{d}{2}\\right)^2 = \\dfrac{\\pi d^2}{8}$이므로 색칠한 부분의 넓이는\n$\\dfrac{\\pi}{8}\\{20^2 - x^2 - (20 - x)^2\\} = 24\\pi$\n양변에 $\\dfrac{8}{\\pi}$를 곱해 정리하면\n$400 - x^2 - (400 - 40x + x^2) = 192 \\implies -2x^2 + 40x = 192$\n$x^2 - 20x + 96 = 0 \\implies (x - 8)(x - 12) = 0$\n$0 < x < 10$이므로 $\\overline{\\mathrm{AC}} = 8\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 반원에서 두 작은 반원의 넓이를 뺀 식을 세우고 $\\overline{\\mathrm{AC}} < \\overline{\\mathrm{BC}}$ 조건으로 $x=8$을 택한다.",
    "level": "상",
    "primaryMethod": "반원의 넓이 $\\frac{\\pi d^2}{8}$를 이용해 색칠 넓이 식을 세운 뒤 이차방정식을 푼다.",
    "decisiveStep": "두 해 $8, 12$ 중 $\\overline{\\mathrm{AC}} < \\overline{\\mathrm{BC}}$ ($x < 10$) 조건으로 $8$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "반원의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "아벨로스 반원 넓이 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "AB=20cm, 색칠 넓이 24π cm^2"
          }
        ],
        "goal": [
          {
            "term": "AC의 길이"
          }
        ],
        "method": [
          {
            "term": "반원 넓이 차 식 세우기"
          }
        ],
        "condition": [
          {
            "term": "AC < BC"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "식과 실생활 관계에서 이차함수 찾기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 뜻"
    ],
    "content": "다음 중 $y$가 $x$의 이차함수인 것은? [3점]",
    "choices": [
      "$y = 3x + 4$",
      "$y = (x - 1)(x + 5)$",
      "시속 $40\\text{ km}$로 $\\dfrac{x}{8}$시간 동안 자동차가 움직인 거리 $y\\text{ km}$",
      "한 변의 길이가 $x\\text{ cm}$인 정삼각형의 둘레의 길이 $y\\text{ cm}$",
      "$x$각형의 내각의 크기의 합 $y^\\circ$"
    ],
    "answer": "②",
    "solution": "① $y = 3x + 4$ (일차함수)\n② $y = (x - 1)(x + 5) = x^2 + 4x - 5$ (이차함수)\n③ $y = 40 \\cdot \\dfrac{x}{8} = 5x$ (일차함수)\n④ $y = 3x$ (일차함수)\n⑤ $y = 180(x - 2)$ (일차함수)\n따라서 이차함수인 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2+bx+c$ ($a \\neq 0$) 꼴로 나타나는 식을 찾는다.",
    "level": "하",
    "primaryMethod": "다섯 관계 중 $x^2$항의 계수가 $0$이 아닌 이차식 ②를 고른다.",
    "decisiveStep": "$(x-1)(x+5)$를 전개하면 $x^2$항이 있음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 정의",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 관계식"
          }
        ],
        "goal": [
          {
            "term": "이차함수인 것"
          }
        ],
        "method": [
          {
            "term": "관계식 정리"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_DEFINITION_POLYNOMIAL",
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수가 되기 위한 이차항 계수 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 뜻",
      "이차항 계수"
    ],
    "content": "함수 $y = 6x^2 - 5 - kx(3x - 2)$가 $x$에 대한 이차함수가 되기 위한 상수 $k$의 값으로 적당하지 <u>않은</u> 것은? [3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "주어진 식을 전개하여 $x$에 대해 내림차순으로 정리하면\n$y = 6x^2 - 5 - 3kx^2 + 2kx = (6 - 3k)x^2 + 2kx - 5$\n이 함수가 이차함수가 되려면 $x^2$의 계수가 $0$이 아니어야 하므로\n$6 - 3k \\neq 0 \\implies k \\neq 2$\n따라서 상수 $k$의 값으로 적당하지 않은 것은 $2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 $x^2$ 계수 $6-3k \\neq 0$에서 $k=2$를 제외한다.",
    "level": "하",
    "primaryMethod": "식을 정리해 $x^2$의 계수가 $0$이 되는 $k$를 구한다.",
    "decisiveStep": "$6-3k=0$일 때 일차함수가 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 정의",
      "l4": "이차항 계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 성립 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=6x^2-5-kx(3x-2)"
          }
        ],
        "goal": [
          {
            "term": "적당하지 않은 k"
          }
        ],
        "method": [
          {
            "term": "전개 후 x^2 계수 != 0"
          }
        ],
        "condition": [
          {
            "term": "이차함수가 됨"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_DEFINITION_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=4x^2 그래프의 성질 정오 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "꼭짓점"
    ],
    "content": "다음 중 이차함수 $y = 4x^2$의 그래프에 대한 설명으로 옳지 <u>않은</u> 것은? [3점]",
    "choices": [
      "아래로 볼록한 포물선이다.",
      "$(1, 4)$가 꼭짓점이다.",
      "점 $(2, 16)$을 지난다.",
      "이차함수 $y = -4x^2$의 그래프와 $x$축에 대하여 대칭이다.",
      "$y$축에 대하여 대칭이다."
    ],
    "answer": "②",
    "solution": "$y = 4x^2$의 그래프의 꼭짓점은 원점 $(0, 0)$이므로 $(1, 4)$가 꼭짓점이라는 ②가 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=4x^2$의 꼭짓점이 $(0, 0)$임을 확인한다.",
    "level": "하",
    "primaryMethod": "기본형 $y=ax^2$의 꼭짓점·볼록 방향·대칭성을 점검한다.",
    "decisiveStep": "$(1, 4)$는 그래프 위의 점일 뿐 꼭짓점이 아님을 구분하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=4x^2 그래프 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=4x^2"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 설명"
          }
        ],
        "method": [
          {
            "term": "성질 확인"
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
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2가 두 점을 지날 때 미지수 곱 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "좌표 대입"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 두 점 $(2, -2)$와 $(4, b)$를 지날 때, $ab$의 값은? [4점]",
    "choices": [
      "$8$",
      "$4$",
      "$2$",
      "$-4$",
      "$-8$"
    ],
    "answer": "②",
    "solution": "점 $(2, -2)$가 $y = ax^2$ 위에 있으므로 대입하면\n$-2 = a \\cdot 2^2 = 4a \\implies a = -\\dfrac{1}{2}$\n점 $(4, b)$도 그래프 위에 있으므로\n$b = -\\dfrac{1}{2} \\cdot 4^2 = -8$\n따라서 $ab = \\left(-\\dfrac{1}{2}\\right) \\times (-8) = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(2, -2)$를 대입해 $a=-\\frac{1}{2}$을 구하고 $(4, b)$를 대입해 $b=-8$을 얻는다.",
    "level": "하",
    "primaryMethod": "첫째 점으로 $a$를 결정한 뒤 둘째 점을 대입해 $b$를 구한다.",
    "decisiveStep": "음수끼리의 곱 $(-\\frac{1}{2})(-8)=4$의 부호를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "미정계수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 점 대입 계수 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2, 두 점 (2, -2), (4, b)"
          }
        ],
        "goal": [
          {
            "term": "ab"
          }
        ],
        "method": [
          {
            "term": "순차 대입"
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
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 폭이 가장 좁은 식 찾기",
    "category": "이차함수와 그래프",
    "tags": [
      "그래프의 폭",
      "절댓값"
    ],
    "content": "다음 이차함수 중 그래프의 폭이 가장 <u>좁은</u> 것은? [3점]",
    "choices": [
      "$y = -5x^2$",
      "$y = 3x^2$",
      "$y = \\dfrac{1}{5}x^2$",
      "$y = -\\dfrac{7}{2}x^2$",
      "$y = 4x^2$"
    ],
    "answer": "①",
    "solution": "$y = ax^2$의 그래프는 $|a|$가 클수록 폭이 좁아진다.\n각 보기의 $|a|$는 차례로 $5, \\; 3, \\; \\dfrac{1}{5}, \\; \\dfrac{7}{2}, \\; 4$이므로 $|a|$가 가장 큰 $y = -5x^2$의 그래프의 폭이 가장 좁다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|a|$의 값이 가장 큰 식을 찾는다.",
    "level": "하",
    "primaryMethod": "다섯 식의 $x^2$ 계수의 절댓값을 비교해 최댓값을 고른다.",
    "decisiveStep": "음수 부호와 무관하게 $|-5|=5$가 가장 큼을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "폭이 가장 좁은 그래프 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 y=ax^2 식"
          }
        ],
        "goal": [
          {
            "term": "폭이 가장 좁은 것"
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
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_WIDTH",
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y축 방향 평행이동과 지나는 점 대입",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "y축 방향"
    ],
    "content": "이차함수 $y = 3x^2$의 그래프를 $y$축의 방향으로 $q$만큼 평행이동하면 점 $(2, 7)$을 지난다. 이때 $q$의 값은? [3점]",
    "choices": [
      "$-19$",
      "$-12$",
      "$-7$",
      "$-5$",
      "$19$"
    ],
    "answer": "④",
    "solution": "$y = 3x^2$의 그래프를 $y$축 방향으로 $q$만큼 평행이동한 식은 $y = 3x^2 + q$이다.\n점 $(2, 7)$을 지나므로 대입하면 $7 = 3 \\cdot 2^2 + q = 12 + q \\implies q = -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식 $y=3x^2+q$에 $(2, 7)$을 대입해 $q$를 구한다.",
    "level": "하",
    "primaryMethod": "$y=3x^2+q$에 $x=2, y=7$을 대입한다.",
    "decisiveStep": "$7 = 12 + q$에서 $q = -5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+q의 그래프",
      "l4": "y축 평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y축 평행이동 상수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=3x^2, y축 q 이동, 점 (2, 7)"
          }
        ],
        "goal": [
          {
            "term": "q의 값"
          }
        ],
        "method": [
          {
            "term": "평행이동 식 대입"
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
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 방향 평행이동과 지나는 점 대입",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "x축 방향"
    ],
    "content": "이차함수 $y = -2x^2$의 그래프를 $x$축의 방향으로 $3$만큼 평행이동하면 점 $(1, a)$를 지난다. 이때 $a$의 값은? [3점]",
    "choices": [
      "$-32$",
      "$-18$",
      "$-12$",
      "$-8$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$y = -2x^2$의 그래프를 $x$축 방향으로 $3$만큼 평행이동한 식은 $y = -2(x - 3)^2$이다.\n점 $(1, a)$를 지나므로 대입하면 $a = -2(1 - 3)^2 = -2 \\cdot 4 = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식 $y=-2(x-3)^2$에 $(1, a)$를 대입해 $a$를 구한다.",
    "level": "하",
    "primaryMethod": "$x$축 방향으로 $3$만큼 이동 시 $(x-3)^2$이 됨을 이용해 $x=1$을 대입한다.",
    "decisiveStep": "$(1-3)^2=4$에 $-2$를 곱해 $-8$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2의 그래프",
      "l4": "x축 평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 평행이동 함숫값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2, x축 3 이동, 점 (1, a)"
          }
        ],
        "goal": [
          {
            "term": "a의 값"
          }
        ],
        "method": [
          {
            "term": "평행이동 식 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_FORMULA",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선 그래프의 꼭짓점과 y절편으로 일반형 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "그래프 해석"
    ],
    "content": "꼭짓점이 $(-1,-2)$이고 점 $(0,1)$을 지나는 포물선을 나타내는 이차함수의 식은? [4점]",
    "choices": [
      "$y = 3x^2 + 6x + 1$",
      "$y = 3x^2 - 6x + 1$",
      "$y = x^2 + 2x + 1$",
      "$y = 3x^2 + 6x - 1$",
      "$y = -3x^2 + 6x + 1$"
    ],
    "answer": "①",
    "solution": "그래프의 꼭짓점이 $(-1, -2)$이므로 식을 $y = a(x + 1)^2 - 2$라 두자.\n$y$절편이 $(0, 1)$이므로 대입하면\n$1 = a(0 + 1)^2 - 2 \\implies a = 3$\n따라서 구하는 식을 전개하면\n$y = 3(x + 1)^2 - 2 = 3(x^2 + 2x + 1) - 2 = 3x^2 + 6x + 1$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(-1, -2)$와 $y$절편 $(0, 1)$로 표준형을 세운 뒤 전개한다.",
    "level": "중",
    "primaryMethod": "$y=a(x+1)^2-2$에 $(0, 1)$을 대입해 $a=3$을 구하고 일반형으로 전개한다.",
    "decisiveStep": "꼭짓점 $x$좌표 $-1$을 $(x+1)^2$으로 정확히 세우는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 식 구하기",
      "l4": "그래프에서 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점·y절편 그래프 식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (-1, -2), y절편 (0, 1)인 포물선"
          }
        ],
        "goal": [
          {
            "term": "이차함수의 식"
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
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 일차함수 직선 위에 있을 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "꼭짓점",
      "일차함수"
    ],
    "content": "이차함수 $y = (x - p)^2 - 3p$의 그래프의 꼭짓점이 직선 $y = -\\dfrac{1}{2}x + 5$ 위에 있을 때, 상수 $p$의 값은? [5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$y = (x - p)^2 - 3p$의 꼭짓점의 좌표는 $(p, \\; -3p)$이다.\n이 점이 직선 $y = -\\dfrac{1}{2}x + 5$ 위에 있으므로 대입하면\n$-3p = -\\dfrac{1}{2}p + 5 \\implies -\\dfrac{5}{2}p = 5 \\implies p = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(p, -3p)$를 직선 식에 대입해 일차방정식을 푼다.",
    "level": "중",
    "primaryMethod": "표준형에서 꼭짓점을 읽고 직선의 $x, y$에 대입한다.",
    "decisiveStep": "$-3p + \\frac{1}{2}p = -\\frac{5}{2}p = 5$를 계산해 $p=-2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "꼭짓점이 직선 위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점 직선 위 미지수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(x-p)^2-3p, 직선 y=-1/2 x + 5"
          }
        ],
        "goal": [
          {
            "term": "상수 p"
          }
        ],
        "method": [
          {
            "term": "꼭짓점 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_VERTEX_LOCUS",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "제1사분면을 지나지 않을 이차항 계수 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "사분면 조건",
      "표준형"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 $x = -2$에서 최댓값 $7$을 가진다. 이 함수의 그래프가 제$1$사분면을 지나지 않을 때, 상수 $a$의 값의 범위는? [5점]",
    "choices": [
      "$a \\ge -\\dfrac{7}{4}$",
      "$-\\dfrac{7}{4} \\le a < 0$",
      "$a < -\\dfrac{7}{4}$",
      "$a \\le -\\dfrac{7}{4}$",
      "$a \\le -\\dfrac{4}{7}$"
    ],
    "answer": "④",
    "solution": "$x = -2$에서 최댓값 $7$을 가지므로 꼭짓점은 $(-2, 7)$이고 위로 볼록하여 $a < 0$이다.\n즉, $y = a(x + 2)^2 + 7$이다.\n꼭짓점 $(-2, 7)$이 제$2$사분면에 있고 $a < 0$이므로 $x > 0$에서 그래프는 감소한다.\n제$1$사분면($x > 0, \\; y > 0$)을 지나지 않으려면 $y$절편이 $0$ 이하이어야 하므로\n$x = 0$일 때 $y = 4a + 7 \\le 0 \\implies a \\le -\\dfrac{7}{4}$\n이는 $a < 0$을 자동으로 만족하므로 구하는 범위는 $a \\le -\\dfrac{7}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제2사분면에 꼭짓점이 있는 위로 볼록 포물선이 제1사분면을 피할 조건($y$절편 $\\le 0$)을 푼다.",
    "level": "상",
    "primaryMethod": "$y=a(x+2)^2+7$의 $y$절편 $4a+7 \\le 0$ 조건을 세운다.",
    "decisiveStep": "원점 $(0, 0)$을 지나는 경우도 제1사분면을 지나지 않으므로 등호가 포함됨을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "사분면 미통과 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제1사분면 미통과 계수 범위"
    },
    "crossConceptKeys": [
      "CC_QUADRANT_Y_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_NONPOSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_22",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=-2 최댓값 7"
          }
        ],
        "goal": [
          {
            "term": "a의 범위"
          }
        ],
        "method": [
          {
            "term": "y절편 <= 0 조건"
          }
        ],
        "condition": [
          {
            "term": "제1사분면 미통과"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION_AVOID_EXISTING",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어졌을 때 미정계수와 다른 한 근 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해",
      "서술형"
    ],
    "content": "[서술형 1] $x$에 관한 이차방정식 $(a + 1)x^2 - ax - 14 = 0$의 한 근이 $2$일 때, 다음 물음에 답하시오. [6점]\n\n(1) 상수 $a$의 값을 구하시오. (3점)\n(2) 다른 한 근을 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $a = 5$, (2) $-\\dfrac{7}{6}$",
    "solution": "(1) 한 근이 $2$이므로 $x = 2$를 대입하면\n$4(a + 1) - 2a - 14 = 0 \\implies 2a - 10 = 0 \\implies a = 5$\n(2) $a = 5$를 원래 방정식에 대입하면\n$6x^2 - 5x - 14 = 0 \\implies (6x + 7)(x - 2) = 0$\n따라서 $x = -\\dfrac{7}{6}$ 또는 $x = 2$이므로 다른 한 근은 $-\\dfrac{7}{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=2$ 대입으로 $a=5$를 구한 뒤 $6x^2-5x-14=0$을 인수분해한다.",
    "level": "중",
    "primaryMethod": "주어진 근을 대입해 $a$를 구하고, 완성된 방정식을 크로스 인수분해한다.",
    "decisiveStep": "$(6x+7)(x-2)=0$으로 인수분해해 $-\\frac{7}{6}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "다른 한 근 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "미정계수와 다른 한 근 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "(a+1)x^2-ax-14=0, 한 근 2"
          }
        ],
        "goal": [
          {
            "term": "(1) a, (2) 다른 한 근"
          }
        ],
        "method": [
          {
            "term": "대입 후 인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION_RECIPROCAL",
    "rpmPrimaryRecordId": "M3-RPM-031",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "닮음 직사각형 황금비 변 길이 근의 공식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "닮음",
      "근의 공식",
      "서술형"
    ],
    "content": "[서술형 2] 점 $F$는 변 $BC$ 내부, 점 $E$는 변 $AD$ 내부에 있다. 직사각형 $\\mathrm{ABCD}$와 직사각형 $\\mathrm{FCDE}$가 적힌 꼭짓점 순서대로 대응하는 닮은 도형일 때, $\\overline{\\mathrm{BC}}$의 길이를 구하시오. (단, $\\overline{\\mathrm{AB}} = 3, \\; \\overline{\\mathrm{BF}} = 3$이고 $\\square\\mathrm{ABFE}$는 정사각형이다.) [4점]\n\n① 풀이과정 (3점)  ② 정답 (1점)",
    "choices": [],
    "answer": "$\\dfrac{3 + 3\\sqrt{5}}{2}$",
    "solution": "$\\overline{\\mathrm{BC}} = x$ ($x > 3$)라 두면 $\\overline{\\mathrm{FC}} = x - 3$이고, 직사각형에서 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AB}} = 3$이다.\n$\\square\\mathrm{ABCD} \\sim \\square\\mathrm{FCDE}$이므로 대응변의 비에서\n$\\overline{\\mathrm{AB}} : \\overline{\\mathrm{FC}} = \\overline{\\mathrm{BC}} : \\overline{\\mathrm{CD}} \\implies 3 : (x - 3) = x : 3$\n따라서 $x(x - 3) = 9 \\implies x^2 - 3x - 9 = 0$이다.\n근의 공식에 대입하면\n$x = \\dfrac{3 \\pm \\sqrt{(-3)^2 - 4 \\cdot 1 \\cdot (-9)}}{2} = \\dfrac{3 \\pm \\sqrt{45}}{2} = \\dfrac{3 \\pm 3\\sqrt{5}}{2}$\n$x > 3$이므로 $\\overline{\\mathrm{BC}} = \\dfrac{3 + 3\\sqrt{5}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닮음비례식 $3:(x-3)=x:3$으로 이차방정식을 세우고 근의 공식과 $x>3$ 조건을 적용한다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{FC}}=x-3$으로 두고 닮음비례식을 이차방정식으로 변환해 근의 공식을 쓴다.",
    "decisiveStep": "$x > 3$ 조건으로 음수 해 $\\frac{3-3\\sqrt{5}}{2}$를 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "황금비와 닮음"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "닮음 직사각형 변 길이 근의 공식 서술형"
    },
    "crossConceptKeys": [
      "CC_SIMILARITY_RATIO"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "ABCD ~ FCDE, AB=3, BF=3"
          }
        ],
        "goal": [
          {
            "term": "BC의 길이"
          }
        ],
        "method": [
          {
            "term": "닮음비례식 및 근의 공식"
          }
        ],
        "condition": [
          {
            "term": "x > 3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수 그래프의 볼록 방향과 폭 공통점 서술",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "평행이동",
      "서술형"
    ],
    "content": "[서술형 3] 두 이차함수 $y = -4x^2 + 2$, $y = -4(x - 5)^2$의 그래프의 공통점을 $2$가지 이상 나열하시오. [4점]",
    "choices": [],
    "answer": "두 그래프는 모두 위로 볼록하고, 폭이 같다. (또는 평행이동하면 서로 겹쳐진다.)",
    "solution": "첫 번째 함수의 $x^2$의 계수는 $-4$이고, 두 번째 함수의 $x^2$의 계수도 $-4$이다.\n따라서 두 그래프의 공통점은 다음과 같다.\n1) $x^2$의 계수가 모두 음수($-4 < 0$)이므로 두 그래프는 모두 위로 볼록한 포물선이다.\n2) $x^2$의 계수의 절댓값이 모두 $|-4| = 4$로 같으므로 두 포물선의 폭이 같다. (즉, 평행이동하면 서로 완전히 겹쳐진다.)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 식의 이차항 계수가 모두 $-4$로 같음을 근거로 볼록 방향과 폭이 같음을 서술한다.",
    "level": "하",
    "primaryMethod": "$x^2$의 계수 부호와 절댓값이 같다는 성질을 두 가지 이상 서술한다.",
    "decisiveStep": "이차항 계수 $-4$의 부호(위로 볼록)와 절댓값(폭·평행이동 일치)을 명확히 구분해 적는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 평행이동",
      "l4": "그래프의 공통점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 이차함수 그래프 공통점 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_25",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-4x^2+2, y=-4(x-5)^2"
          }
        ],
        "goal": [
          {
            "term": "그래프의 공통점 2가지 이상"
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
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값·축·지나는 점 조건으로 일반형 계수 연산",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "최댓값",
      "서술형"
    ],
    "content": "[서술형 4] 이차함수 $y = ax^2 + bx + c$의 그래프가 점 $(2, -7)$을 지나고 $x = -1$에서 최댓값 $11$을 가질 때, $a - b - c$의 값을 구하시오. (단, $a, b, c$는 상수) [6점]\n\n① 풀이과정 (4점)  ② 정답 (2점)",
    "choices": [],
    "answer": "$-7$",
    "solution": "$x = -1$에서 최댓값 $11$을 가지므로 꼭짓점의 좌표는 $(-1, 11)$이고, 식을 $y = a(x + 1)^2 + 11$ ($a < 0$)이라 둘 수 있다.\n이 그래프가 점 $(2, -7)$을 지나므로 대입하면\n$-7 = a(2 + 1)^2 + 11 \\implies 9a = -18 \\implies a = -2$\n따라서 이차함수의 식을 전개하면\n$y = -2(x + 1)^2 + 11 = -2(x^2 + 2x + 1) + 11 = -2x^2 - 4x + 9$\n그러므로 $a = -2, \\; b = -4, \\; c = 9$이고,\n$a - b - c = -2 - (-4) - 9 = -7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(-1, 11)$과 $(2, -7)$로 표준형을 결정해 전개한 뒤 $a-b-c$를 계산한다.",
    "level": "상",
    "primaryMethod": "$y=a(x+1)^2+11$에 $(2, -7)$을 대입해 $a$를 구하고 전개하여 계수를 비교한다.",
    "decisiveStep": "$a=-2, b=-4, c=9$의 부호를 정확히 대입해 $-2-(-4)-9=-7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 식 구하기",
      "l4": "최댓값 조건 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최댓값·점 조건 일반형 계수 연산 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_18_DS_1F_U2_26",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "점 (2, -7), x=-1 최댓값 11"
          }
        ],
        "goal": [
          {
            "term": "a - b - c"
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
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
  }
];
