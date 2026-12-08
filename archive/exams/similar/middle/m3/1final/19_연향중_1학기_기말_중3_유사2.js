/* 2019학년도 연향중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "19_연향중_1학기_기말_중3_유사2";
window.examDisplayTitle = "19_연향중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "19_연향중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/19_연향중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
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
    "conceptClusterKey": "〈보기〉 조합형 이차방정식이 아닌 것 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이차방정식 판별"
    ],
    "content": "다음 〈보기〉 중 $x$에 대한 이차방정식이 <u>아닌</u> 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $4x^2 = 12$<br>\nㄴ. $x^2 - 3x = 2x^3$<br>\nㄷ. $x(x + 2) = 0$<br>\nㄹ. $3x(x - 1) = x(3x + 4) - 5$<br>\nㅁ. $x^2 = 5x - 7$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "모든 항을 좌변으로 이항하여 정리하면 다음과 같다.\nㄱ. $4x^2 - 12 = 0$ (이차방정식)\nㄴ. $2x^3 - x^2 + 3x = 0$ (삼차방정식)\nㄷ. $x^2 + 2x = 0$ (이차방정식)\nㄹ. $3x^2 - 3x = 3x^2 + 4x - 5 \\implies 7x - 5 = 0$ (일차방정식)\nㅁ. $x^2 - 5x + 7 = 0$ (이차방정식)\n따라서 이차방정식이 아닌 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개·이항 후 최고차항이 이차가 아닌 방정식을 〈보기〉에서 고른다.",
    "level": "하",
    "primaryMethod": "각 식을 정리해 삼차항이 있거나 이차항이 소거되는 식을 찾는다.",
    "decisiveStep": "ㄹ에서 양변의 $3x^2$이 소거되어 일차방정식이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 정의",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 조합형 이차방정식이 아닌 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 방정식"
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
    "hold": "",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차항 계수가 1이 아닌 이차방정식의 인수분해 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "인수분해"
    ],
    "content": "이차방정식 $2x^2 - 7x - 4 = 0$을 풀면? [4점]",
    "choices": [
      "$x = -4$ 또는 $x = \\dfrac{1}{2}$",
      "$x = -\\dfrac{1}{2}$ 또는 $x = -4$",
      "$x = \\dfrac{1}{2}$ 또는 $x = 4$",
      "$x = -2$ 또는 $x = 4$",
      "$x = -\\dfrac{1}{2}$ 또는 $x = 4$"
    ],
    "answer": "⑤",
    "solution": "$2x^2 - 7x - 4 = (2x + 1)(x - 4) = 0$이므로\n$2x + 1 = 0$ 또는 $x - 4 = 0$\n따라서 $x = -\\dfrac{1}{2}$ 또는 $x = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌변을 $(2x+1)(x-4)=0$으로 인수분해하여 두 해를 구한다.",
    "level": "하",
    "primaryMethod": "크로스 인수분해로 일차식의 곱으로 나타낸다.",
    "decisiveStep": "부호에 유의해 $x=-\\frac{1}{2}, x=4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "해 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 인수분해 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-7x-4=0"
          }
        ],
        "goal": [
          {
            "term": "방정식의 해"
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
    "hold": "",
    "templateKey": "TPL_M3_ZERO_PRODUCT_SOLVE",
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식을 이용한 이차방정식 풀이 과정 빈칸 추론",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "다음은 이차방정식 $3x^2 - 12x - 9 = 0$을 완전제곱식을 이용하여 푸는 과정이다. (가)~(라)에 들어갈 수를 차례로 나열한 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n$3x^2 - 12x - 9 = 0$에서<br>\n$x^2 - 4x + \\boxed{\\text{ (가) }} = 3 + \\boxed{\\text{ (가) }}$<br>\n$(x - \\boxed{\\text{ (나) }})^2 = \\boxed{\\text{ (다) }}$<br>\n$x = \\boxed{\\text{ (라) }}$\n</div>",
    "choices": [
      "$2, \\; 4, \\; 7, \\; 2 \\pm \\sqrt{7}$",
      "$4, \\; 2, \\; 7, \\; 2 \\pm \\sqrt{7}$",
      "$4, \\; 2, \\; 7, \\; -2 \\pm \\sqrt{7}$",
      "$4, \\; 2, \\; 3, \\; 2 \\pm \\sqrt{7}$",
      "$2, \\; 2, \\; 7, \\; 4 \\pm \\sqrt{7}$"
    ],
    "answer": "②",
    "solution": "$3x^2 - 12x - 9 = 0$의 양변을 $3$으로 나누고 상수항을 이항하면\n$x^2 - 4x = 3$\n양변에 $\\left(\\dfrac{-4}{2}\\right)^2 = 4$를 더하면\n$x^2 - 4x + 4 = 3 + 4 \\implies (x - 2)^2 = 7$\n따라서 $x - 2 = \\pm\\sqrt{7} \\implies x = 2 \\pm \\sqrt{7}$이다.\n그러므로 (가) $= 4$, (나) $= 2$, (다) $= 7$, (라) $= 2 \\pm \\sqrt{7}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 $3$으로 나눈 뒤 완전제곱식 변환 단계의 빈칸을 채운다.",
    "level": "하",
    "primaryMethod": "일차항 계수 $-4$의 절반의 제곱 $4$를 양변에 더해 정리한다.",
    "decisiveStep": "$(x-2)^2=7$에서 부호에 주의해 $x=2\\pm\\sqrt{7}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 과정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 풀이 빈칸 채우기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-12x-9=0 풀이 과정"
          }
        ],
        "goal": [
          {
            "term": "(가)~(라) 값"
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
    "conceptClusterKey": "이차항 계수에 미지수가 있는 방정식의 중근 조건",
    "category": "이차방정식",
    "tags": [
      "중근",
      "이차방정식 조건"
    ],
    "content": "이차방정식 $(k^2 - 9)x^2 - 2(k - 3)x + 2 = 0$이 중근을 갖도록 하는 상수 $k$의 값은? [4점]",
    "choices": [
      "$-3$",
      "$-6$",
      "$-9$",
      "$-12$",
      "$-27$"
    ],
    "answer": "③",
    "solution": "주어진 식이 $x$에 대한 이차방정식이므로 $k^2 - 9 \\neq 0$, 즉 $k \\neq \\pm 3$이다.\n양변을 $k^2 - 9$로 나누어 완전제곱식으로 고치면\n$\\left(x - \\dfrac{k - 3}{k^2 - 9}\\right)^2 = \\dfrac{(k - 3)^2 - 2(k^2 - 9)}{(k^2 - 9)^2}$\n중근을 가지려면 우변의 분자가 $0$이어야 하므로\n$(k - 3)^2 - 2(k - 3)(k + 3) = 0$\n$(k - 3)\\{(k - 3) - 2(k + 3)\\} = 0 \\implies (k - 3)(-k - 9) = 0$\n따라서 $k = 3$ 또는 $k = -9$인데, $k \\neq \\pm 3$이므로 $k = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $k^2-9 \\neq 0$ 조건과 완전제곱식 우변 $= 0$ 조건을 함께 적용한다.",
    "level": "중",
    "primaryMethod": "$(k-3)^2 - 2(k^2-9) = 0$을 인수분해하여 $k \\neq \\pm 3$인 해를 찾는다.",
    "decisiveStep": "이차방정식 조건 $k^2-9 \\neq 0$에 의해 $k=3$을 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "이차항 계수 미지수 중근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차항 계수 미지수 포함 중근 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(k^2-9)x^2-2(k-3)x+2=0"
          }
        ],
        "goal": [
          {
            "term": "상수 k"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 중근 조건"
          }
        ],
        "condition": [
          {
            "term": "이차방정식이 중근을 가짐"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_COUNT_DISCRIMINANT",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_COUNT"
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
    "conceptClusterKey": "근의 공식에서 근호 안 수로 상수항 역산",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $5x^2 - 9x + p = 0$의 근이 $x = \\dfrac{q \\pm \\sqrt{21}}{10}$일 때, $p + q$의 값은? [4점]",
    "choices": [
      "$12$",
      "$9$",
      "$6$",
      "$3$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "이차방정식 $5x^2 - 9x + p = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-9) \\pm \\sqrt{(-9)^2 - 4 \\cdot 5 \\cdot p}}{2 \\cdot 5} = \\dfrac{9 \\pm \\sqrt{81 - 20p}}{10}$\n주어진 근과 비교하면 $q = 9$이고 $81 - 20p = 21$이므로 $20p = 60 \\implies p = 3$이다.\n따라서 $p + q = 3 + 9 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 $q=9$와 $81-20p=21$에서 $p=3$을 구한다.",
    "level": "중",
    "primaryMethod": "근의 공식 결과와 주어진 근을 비교해 $p, q$를 구한다.",
    "decisiveStep": "$81-20p=21$에서 $p=3$을 구해 $p+q=12$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근의 공식 계수 비교 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5x^2-9x+p=0, 근 (q±√21)/10"
          }
        ],
        "goal": [
          {
            "term": "p + q"
          }
        ],
        "method": [
          {
            "term": "근의 공식 비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_ROOT_PARAMETER",
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "conceptClusterKey": "소수·분수 계수 이차방정식의 큰 근의 정수 부분",
    "category": "이차방정식",
    "tags": [
      "복잡한 이차방정식",
      "무리수의 어림값"
    ],
    "content": "이차방정식 $0.5(x + 2)(x + 6) = \\dfrac{2x(x + 4)}{3}$의 두 근 중 큰 근을 $a$라고 할 때, 부등식 $n < a < n + 1$을 만족시키는 정수 $n$의 값은? [4점]",
    "choices": [
      "$11$",
      "$10$",
      "$9$",
      "$7$",
      "$4$"
    ],
    "answer": "①",
    "solution": "양변에 $6$을 곱하여 분수와 소수를 없애면\n$3(x + 2)(x + 6) = 4x(x + 4)$\n$3(x^2 + 8x + 12) = 4x^2 + 16x$\n$3x^2 + 24x + 36 = 4x^2 + 16x \\implies x^2 - 8x - 36 = 0$\n완전제곱식으로 변형하면 $(x - 4)^2 = 52 \\implies x = 4 \\pm \\sqrt{52}$이다.\n큰 근은 $a = 4 + \\sqrt{52}$이고, $7^2 = 49 < 52 < 64 = 8^2$이므로 $7 < \\sqrt{52} < 8$이다.\n따라서 $11 < 4 + \\sqrt{52} < 12$이므로 정수 $n = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 $6$을 곱해 방정식을 푼 뒤 큰 근 $4+\\sqrt{52}$의 정수 부분을 어림한다.",
    "level": "중",
    "primaryMethod": "$x^2-8x-36=0$의 큰 근을 구하고 제곱수 $49, 64$ 사이에서 $\\sqrt{52}$의 범위를 찾는다.",
    "decisiveStep": "$7 < \\sqrt{52} < 8$에 $4$를 더해 $11 < a < 12$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "근의 어림값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "소수·분수 이차방정식 큰 근의 범위"
    },
    "crossConceptKeys": [
      "CC_SQUARE_ROOT_ESTIMATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "0.5(x+2)(x+6) = 2x(x+4)/3"
          }
        ],
        "goal": [
          {
            "term": "정수 n"
          }
        ],
        "method": [
          {
            "term": "계수 정수화 및 어림값"
          }
        ],
        "condition": [
          {
            "term": "n < a < n+1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_ROOT_PARAMETER",
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정수 해 조건을 만족하는 두 자리 자연수 개수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "정수 조건"
    ],
    "content": "이차방정식 $x^2 - 8x - k = 0$의 해가 정수가 되도록 하는 두 자리의 자연수 $k$의 개수는? [5점]",
    "choices": [
      "$0$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "완전제곱식으로 정리하면\n$(x - 4)^2 = k + 16 \\implies x = 4 \\pm \\sqrt{k + 16}$\n해가 정수가 되려면 $k + 16 = r^2$ ($r$은 음이 아닌 정수)이어야 한다.\n$k$가 두 자리 자연수이므로 $10 \\le k \\le 99 \\implies 26 \\le r^2 \\le 115$이다.\n$5^2 = 25 < 26 \\le r^2 \\le 115 < 121 = 11^2$이므로 가능한 정수 $r$은 $6, 7, 8, 9, 10$이다.\n각 $r$에 대하여 $k = r^2 - 16$이 하나씩 정해지므로 두 자리 자연수 $k$는 모두 $5$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-4)^2=k+16$에서 두 자리 자연수 범위 $26 \\le r^2 \\le 115$에 들어가는 제곱수 개수를 센다.",
    "level": "상",
    "primaryMethod": "완전제곱식 변형 후 $k$의 범위를 $r^2=k+16$의 범위로 바꾼다.",
    "decisiveStep": "$26 \\le r^2 \\le 115$를 만족하는 $r=6, 7, 8, 9, 10$의 $5$개를 정확히 세는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "정수 해 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 자리 자연수 정수 해 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_TWO_DIGIT"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-8x-k=0, 해 정수"
          }
        ],
        "goal": [
          {
            "term": "두 자리 자연수 k의 개수"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 제곱수 범위"
          }
        ],
        "condition": [
          {
            "term": "10 <= k <= 99"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DISCRIMINANT_RATIONAL_ROOT",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "절반으로 자른 용지의 닮음비와 변의 길이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "닮음"
    ],
    "content": "직사각형 용지의 긴 변을 이등분하도록 잘랐더니, 생긴 두 직사각형이 각각 원래 직사각형과 닮음이었다. 원래 용지의 짧은 변의 길이를 $6$, 긴 변의 길이를 $x + 3$이라고 할 때, $x$의 값은? [4점]",
    "choices": [
      "$-3 - 6\\sqrt{2}$",
      "$3 - 6\\sqrt{2}$",
      "$3 + 6\\sqrt{2}$",
      "$-3 + 6\\sqrt{2}$",
      "$-6 + 6\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "원래 직사각형의 짧은 변은 $6$, 긴 변은 $x + 3$이고, 반으로 자른 직사각형의 긴 변은 $6$, 짧은 변은 $\\dfrac{x + 3}{2}$이다.\n두 직사각형이 닮음이므로 긴 변과 짧은 변의 비가 같다.\n$\\dfrac{x + 3}{6} = \\dfrac{6}{\\frac{x + 3}{2}} \\implies \\dfrac{(x + 3)^2}{2} = 36 \\implies (x + 3)^2 = 72$\n길이는 양수($x + 3 > 0$)이므로 $x + 3 = \\sqrt{72} = 6\\sqrt{2}$\n따라서 $x = -3 + 6\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원래 용지와 반으로 자른 용지의 닮음비례식을 세워 제곱근으로 푼다.",
    "level": "중",
    "primaryMethod": "긴 변 대 짧은 변의 비가 같음을 이용해 $(x+3)^2=72$를 얻는다.",
    "decisiveStep": "양수 조건 $x+3 > 0$에 따라 $x+3=6\\sqrt{2}$를 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "용지 규격 닮음"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "A4 용지 닮음비 이차방정식"
    },
    "crossConceptKeys": [
      "CC_SIMILARITY_RATIO"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "짧은 변 6, 긴 변 x+3"
          }
        ],
        "goal": [
          {
            "term": "x의 값"
          }
        ],
        "method": [
          {
            "term": "닮음비례식"
          }
        ],
        "condition": [
          {
            "term": "x + 3 > 0"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "이차함수 높이 식에서 일정 높이 이상 체공 시간",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "높이"
    ],
    "content": "지면으로부터 높이가 $1500\\text{ m}$인 어느 화산이 폭발하여 초속 $100\\text{ m}$로 용암이 분출되었다. 분출물의 $t$초 후의 높이가 $(-5t^2 + 100t + 1500)\\text{ m}$일 때, 분출물의 높이가 $1820\\text{ m}$ 이상인 것은 몇 초 동안인가? [4점]",
    "choices": [
      "$4$초",
      "$8$초",
      "$10$초",
      "$12$초",
      "$16$초"
    ],
    "answer": "④",
    "solution": "높이가 $1820\\text{ m}$ 이상인 시각의 범위를 구하기 위해 $-5t^2 + 100t + 1500 = 1820$을 풀면\n$-5t^2 + 100t - 320 = 0 \\implies t^2 - 20t + 64 = 0 \\implies (t - 4)(t - 16) = 0$\n따라서 $t = 4$초일 때 올라가면서 $1820\\text{ m}$를 지나고, $t = 16$초일 때 내려오면서 다시 $1820\\text{ m}$를 지난다.\n그러므로 높이가 $1820\\text{ m}$ 이상인 시간은 $16 - 4 = 12$초 동안이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "높이가 $1820\\text{ m}$가 되는 두 시각 $t=4, 16$을 구해 두 시각의 차를 계산한다.",
    "level": "중",
    "primaryMethod": "$-5t^2+100t+1500=1820$을 풀어 두 해의 차를 구한다.",
    "decisiveStep": "올라갈 때 $t=4$와 내려올 때 $t=16$ 사이의 시간 간격 $16-4=12$초를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "높이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일정 높이 이상 머문 시간 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "t초 후 높이 -5t^2+100t+1500"
          }
        ],
        "goal": [
          {
            "term": "1820m 이상인 시간"
          }
        ],
        "method": [
          {
            "term": "두 시각 구해 차 계산"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_WORD_PROBLEM_INTERVAL",
    "rpmPrimaryRecordId": "M3-RPM-041",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "실생활 문장에서 이차함수 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 뜻",
      "관계식"
    ],
    "content": "다음 중 $y$가 $x$에 관한 이차함수인 것은? [4점]",
    "choices": [
      "밑면의 반지름의 길이가 $x$, 높이가 $6$인 원뿔의 부피 $y$",
      "한 모서리의 길이가 $x$인 정육면체의 부피 $y$",
      "한 변의 길이가 $x$인 정오각형의 둘레의 길이 $y$",
      "자동차가 시속 $60\\text{ km}$로 $x$시간 동안 달린 거리 $y\\text{ km}$",
      "둘레의 길이가 $30$, 세로의 길이가 $x$인 직사각형의 가로의 길이 $y$"
    ],
    "answer": "①",
    "solution": "각 문장을 $x, y$의 관계식으로 나타내면 다음과 같다.\n① $y = \\dfrac{1}{3} \\pi x^2 \\cdot 6 = 2\\pi x^2$ (이차함수)\n② $y = x^3$ (삼차함수)\n③ $y = 5x$ (일차함수)\n④ $y = 60x$ (일차함수)\n⑤ $y = 15 - x$ (일차함수)\n따라서 이차함수인 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 관계를 식으로 세워 $y=ax^2+bx+c$ ($a \\neq 0$) 꼴인 것을 고른다.",
    "level": "하",
    "primaryMethod": "원뿔 부피 공식 $y=\\frac{1}{3}\\pi r^2 h$로 $x^2$항이 있는 식을 찾는다.",
    "decisiveStep": "정육면체 부피($x^3$)가 삼차함수이고 원뿔 부피($2\\pi x^2$)가 이차함수임을 구별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 정의",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "실생활 관계식 이차함수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 실생활 관계"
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
    "hold": "",
    "templateKey": "TPL_M3_SELECT_QUADRATIC_FUNCTION_WORD_PROBLEM",
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점·치역·폭 조건을 만족하는 y=ax^2 식 찾기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "그래프의 폭"
    ],
    "content": "다음 조건을 모두 만족하는 포물선을 그래프로 하는 이차함수의 식은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n(가) 원점을 꼭짓점으로 하고, $y$축을 축으로 한다.<br>\n(나) 함숫값이 $0$보다 작거나 같다.<br>\n(다) 이차함수 $y = -\\dfrac{3}{5}x^2$의 그래프보다 폭이 넓다.\n</div>",
    "choices": [
      "$y = \\dfrac{1}{3}x^2$",
      "$y = -x^2$",
      "$y = -2x^2$",
      "$y = -\\dfrac{1}{2}x^2$",
      "$y = -\\dfrac{4}{5}x^2$"
    ],
    "answer": "④",
    "solution": "조건 (가)에 의해 구하는 식은 $y = ax^2$ 꼴이다.\n조건 (나)에서 모든 함숫값이 $0$ 이하이므로 위로 볼록해야 하며 $a < 0$이다.\n조건 (다)에서 $y = -\\dfrac{3}{5}x^2$보다 폭이 넓으려면 $|a| < \\dfrac{3}{5}$이어야 하므로 $-\\dfrac{3}{5} < a < 0$이다.\n보기 중 이 범위에 속하는 계수는 $-\\dfrac{1}{2}$뿐이므로 구하는 식은 $y = -\\dfrac{1}{2}x^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 조건을 연립해 $-\\frac{3}{5} < a < 0$ 범위에 들어가는 식을 찾는다.",
    "level": "중",
    "primaryMethod": "$y=ax^2$ 꼴에서 $a<0$과 $|a| < \\frac{3}{5}$을 동시에 만족하는 선지를 고른다.",
    "decisiveStep": "$-\\frac{4}{5}$는 절댓값이 $\\frac{3}{5}$보다 커서 폭이 더 좁으므로 제외하고 $-\\frac{1}{2}$을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "조건 만족 y=ax^2 식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONPOSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원점 꼭짓점, y<=0, 폭 조건"
          }
        ],
        "goal": [
          {
            "term": "이차함수의 식"
          }
        ],
        "method": [
          {
            "term": "계수 범위 판별"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=a(x-p)^2 그래프에서 a+p 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형",
      "그래프 해석"
    ],
    "content": "이차함수 $y = a(x - p)^2$의 그래프의 꼭짓점이 $(3,0)$이고 $y$절편이 $-18$일 때, $a + p$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "③",
    "solution": "포물선의 꼭짓점이 $(3, 0)$이므로 $p = 3$이다.\n$y$절편이 $(0, -18)$이므로 $y = a(x - 3)^2$에 대입하면\n$-18 = a(0 - 3)^2 = 9a \\implies a = -2$\n따라서 $a + p = -2 + 3 = 1$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 꼭짓점 $(3, 0)$과 $y$절편 $(0, -18)$에서 $p, a$를 구해 더한다.",
    "level": "하",
    "primaryMethod": "꼭짓점 $x$좌표에서 $p=3$을 읽고 $y$절편을 대입해 $a=-2$를 구한다.",
    "decisiveStep": "$y=a(x-p)^2$에서 꼭짓점이 $(3, 0)$일 때 $p=+3$임을 정확히 읽는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2의 그래프",
      "l4": "그래프 해석"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=a(x-p)^2 그래프 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (3, 0), y절편 (0, -18) 그래프"
          }
        ],
        "goal": [
          {
            "term": "a + p"
          }
        ],
        "method": [
          {
            "term": "꼭짓점 및 y절편 대입"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 축의 방정식과 꼭짓점 좌표",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형 변형",
      "축과 꼭짓점"
    ],
    "content": "이차함수 $y = 2x^2 - 12x + 13$의 그래프의 축의 방정식과 꼭짓점의 좌표를 차례로 구하면? [4점]",
    "choices": [
      "$x = -3$, $(-3, -5)$",
      "$x = 3$, $(3, -5)$",
      "$x = 3$, $(3, 5)$",
      "$x = -3$, $(3, -5)$",
      "$x = 3$, $(-3, -5)$"
    ],
    "answer": "②",
    "solution": "주어진 식을 표준형으로 변형하면\n$y = 2(x^2 - 6x + 9) - 18 + 13 = 2(x - 3)^2 - 5$\n따라서 축의 방정식은 $x = 3$이고, 꼭짓점의 좌표는 $(3, -5)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=2x^2-12x+13$을 완전제곱식 표준형으로 변형해 축과 꼭짓점을 구한다.",
    "level": "하",
    "primaryMethod": "이차항 계수 $2$로 $x^2, x$항을 묶어 완전제곱식으로 고친다.",
    "decisiveStep": "괄호 밖으로 $-2 \\times 9 = -18$을 꺼내어 $+13$과 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "축과 꼭짓점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 표준형 변환 축·꼭짓점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-12x+13"
          }
        ],
        "goal": [
          {
            "term": "축의 방정식과 꼭짓점"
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
    "templateKey": "TPL_M3_VERTEX_FORM_READ_VERTEX",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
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
    "conceptClusterKey": "표준형 이차함수에서 x 증가 시 y 감소하는 구간",
    "category": "이차함수와 그래프",
    "tags": [
      "증가와 감소",
      "축의 방정식"
    ],
    "content": "이차함수 $y = 4(x + 2)^2 - 3$의 그래프에서 $x$의 값이 증가함에 따라 $y$의 값은 감소하는 $x$의 값의 범위는? [3점]",
    "choices": [
      "$x > -2$",
      "$x < -2$",
      "$x < 2$",
      "$x > 2$",
      "$x < -3$"
    ],
    "answer": "②",
    "solution": "이차항의 계수 $4 > 0$이므로 아래로 볼록한 포물선이고, 축의 방정식은 $x = -2$이다.\n따라서 $x$의 값이 증가함에 따라 $y$의 값이 감소하는 범위는 축의 왼쪽인 $x < -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 그래프의 축 $x=-2$를 기준으로 감소 구간 $x < -2$를 구한다.",
    "level": "하",
    "primaryMethod": "$a > 0$과 꼭짓점 $x$좌표 $-2$로 감소 구간을 판별한다.",
    "decisiveStep": "아래로 볼록할 때 축의 왼쪽($x < -2$)에서 $y$가 감소함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "증감 구간"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "표준형 그래프 감소 구간"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=4(x+2)^2-3"
          }
        ],
        "goal": [
          {
            "term": "x 증가 시 y 감소 구간"
          }
        ],
        "method": [
          {
            "term": "볼록 방향과 축 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_MONOTONICITY_INTERVAL",
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_MONOTONICITY"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동 성질로 식 결정 후 새 이차함수 위의 점 찾기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "그래프 위의 점"
    ],
    "content": "이차함수 $y = ax^2 + p$의 그래프는 평행이동했을 때 $y = -2x^2$의 그래프와 겹쳐질 수 있고, 점 $(1, 5)$를 지난다. 다음 중 이차함수 $y = x^2 + px + a$의 그래프 위에 있는 점의 좌표는? (단, $a, p$는 상수) [4점]",
    "choices": [
      "$(1, 6)$",
      "$(1, 4)$",
      "$(1, -6)$",
      "$(-1, 6)$",
      "$(2, 12)$"
    ],
    "answer": "①",
    "solution": "평행이동하여 $y = -2x^2$의 그래프와 겹치므로 $a = -2$이다.\n$y = -2x^2 + p$의 그래프가 점 $(1, 5)$를 지나므로\n$5 = -2(1)^2 + p \\implies p = 7$\n따라서 이차함수는 $y = x^2 + 7x - 2$이고, $x = 1$을 대입하면 $y = 1 + 7 - 2 = 6$이므로 점 $(1, 6)$이 그래프 위에 있다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 조건으로 $a=-2$, 점 대입으로 $p=7$을 구한 뒤 새 식에 선지 좌표를 대입한다.",
    "level": "중",
    "primaryMethod": "$a=-2$를 결정하고 $(1, 5)$ 대입으로 $p$를 구한 다음 새 이차함수 위의 점을 확인한다.",
    "decisiveStep": "새 식 $y=x^2+7x-2$에서 $a$와 $p$의 위치가 바뀐 것에 유의해 대입하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+q의 그래프",
      "l4": "평행이동과 그래프 위의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동 계수 결정 후 그래프 위의 점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2+p가 y=-2x^2과 겹침, 점 (1, 5)"
          }
        ],
        "goal": [
          {
            "term": "y=x^2+px+a 위의 점"
          }
        ],
        "method": [
          {
            "term": "계수 결정 후 대입"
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
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "폭·최솟값·지나는 점·사분면 조건으로 계수 합 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "사분면 조건"
    ],
    "content": "다음 〈조건〉을 모두 만족하는 이차함수를 $y = ax^2 + bx + c$라고 할 때, $a + b + c$의 값은? [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n(가) 이 이차함수의 그래프는 $y = 2x^2 + 5x - 1$의 그래프와 폭이 같다.<br>\n(나) 최솟값은 $-1$이다.<br>\n(다) 그래프는 점 $(1, 7)$을 지난다.<br>\n(라) 그래프의 꼭짓점은 제$3$사분면 위에 있다.\n</div>",
    "choices": [
      "$1$",
      "$3$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "조건 (가), (나)에 의해 그래프는 아래로 볼록하고 $|a| = 2$이므로 $a = 2$이다.\n최솟값이 $-1$이므로 꼭짓점을 $(p, -1)$이라 두면 식은 $y = 2(x - p)^2 - 1$이다.\n조건 (다)에서 점 $(1, 7)$을 지나므로 대입하면\n$7 = 2(1 - p)^2 - 1 \\implies (1 - p)^2 = 4 \\implies 1 - p = \\pm 2$\n따라서 $p = -1$ 또는 $p = 3$이다.\n조건 (라)에서 꼭짓점 $(p, -1)$이 제$3$사분면 위에 있어야 하므로 $p < 0$, 즉 $p = -1$이다.\n그러므로 $y = 2(x + 1)^2 - 1 = 2x^2 + 4x + 1$이고, $a + b + c = 2 + 4 + 1 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭·최솟값·지나는 점으로 두 후보 $p=-1, 3$을 구한 뒤 사분면 조건으로 $p=-1$을 확정한다.",
    "level": "중",
    "primaryMethod": "$y=2(x-p)^2-1$에 $(1, 7)$을 대입해 $p$를 구하고 제3사분면 조건으로 부호를 확정한다.",
    "decisiveStep": "$p=3$을 버리고 $p=-1$을 선택한 뒤 $(1, 7)$을 대입한 값과 일치함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 식 구하기",
      "l4": "복합 조건 식 세우기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "폭·최솟값·사분면 조건 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "폭 2, 최솟값 -1, 점 (1, 7), 제3사분면 꼭짓점"
          }
        ],
        "goal": [
          {
            "term": "a + b + c"
          }
        ],
        "method": [
          {
            "term": "표준형 작성 후 조건 필터"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선 절편 삼각형 넓이를 이등분하는 직선",
    "category": "이차함수와 그래프",
    "tags": [
      "절편",
      "삼각형 넓이 이등분",
      "일차함수"
    ],
    "content": "이차함수 $y = x^2 - 6x + 5$의 그래프와 $x$축과의 두 교점을 $\\mathrm{A, B}$라 하고 $y$축과의 교점을 $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이가 점 $\\mathrm{C}$를 지나는 직선 $y = mx + n$에 의해 이등분된다. 이때 상수 $m, n$에 대하여 $m + n$의 값은? [4점]",
    "choices": [
      "$-\\dfrac{5}{3}$",
      "$\\dfrac{5}{3}$",
      "$\\dfrac{10}{3}$",
      "$5$",
      "$\\dfrac{20}{3}$"
    ],
    "answer": "③",
    "solution": "포물선과 $x$축의 교점은 $x^2 - 6x + 5 = (x - 1)(x - 5) = 0$에서 $\\mathrm{A}(1, 0), \\; \\mathrm{B}(5, 0)$이다.\n$y$축과의 교점은 $x = 0$일 때 $y = 5$이므로 $\\mathrm{C}(0, 5)$이다.\n점 $\\mathrm{C}$를 지나는 직선이 $\\triangle\\mathrm{ABC}$의 넓이를 이등분하려면 대변 $\\mathrm{AB}$의 중점 $\\mathrm{M}\\left(\\dfrac{1 + 5}{2}, 0\\right) = (3, 0)$을 지나야 한다.\n두 점 $\\mathrm{C}(0, 5)$와 $\\mathrm{M}(3, 0)$을 지나는 직선 $y = mx + n$에서\n$m = \\dfrac{0 - 5}{3 - 0} = -\\dfrac{5}{3}, \\quad n = 5$\n따라서 $m + n = -\\dfrac{5}{3} + 5 = \\dfrac{10}{3}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이를 이등분하는 중선의 성질을 이용해 $\\mathrm{C}$와 $\\mathrm{AB}$의 중점을 잇는 직선을 구한다.",
    "level": "상",
    "primaryMethod": "$x$절편 $\\mathrm{A, B}$의 중점 $\\mathrm{M}(3, 0)$과 $y$절편 $\\mathrm{C}(0, 5)$를 지나는 직선의 식을 세운다.",
    "decisiveStep": "꼭짓점 $\\mathrm{C}$를 지나는 직선이 넓이를 이등분할 조건이 대변의 중점 통과임을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 그래프",
      "l4": "삼각형 넓이 이등분 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 절편 삼각형 넓이 이등분 직선"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_MEDIAN_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=x^2-6x+5, x절편 A, B, y절편 C, 직선 y=mx+n"
          }
        ],
        "goal": [
          {
            "term": "m + n"
          }
        ],
        "method": [
          {
            "term": "절편 및 중점 직선 식"
          }
        ],
        "condition": [
          {
            "term": "직선이 삼각형 ABC 넓이 이등분"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_AREA_CONDITION",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프 개형에서 계수 부호 및 함숫값 부호 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "계수의 부호",
      "함숫값 부호"
    ],
    "content": "이차함수 $f(x)=ax^2+bx+c$의 그래프는 위로 볼록하고, 대칭축은 $y$축의 왼쪽에 있다. $f(0)>0$, $f(-2)>0$, $f(1/2)<0$일 때, 다음 중 옳지 <u>않은</u> 것은? [4점]",
    "choices": [
      "$b < 0$",
      "$ab < 0$",
      "$bc < 0$",
      "$4a - 2b + c > 0$",
      "$a + 2b + 4c < 0$"
    ],
    "answer": "②",
    "solution": "그래프가 위로 볼록하므로 $a < 0$이다.\n축이 $y$축의 왼쪽에 있으므로 $-\\dfrac{b}{2a} < 0$이고, $a < 0$이므로 $b < 0$이다.\n$y$절편이 양수이므로 $c > 0$이다.\n따라서 ① $b < 0$ (참), ② $ab > 0$이므로 $ab < 0$은 거짓, ③ $bc < 0$ (참)이다.\n또한 $f(x) = ax^2 + bx + c$라 할 때 주어진 조건에서 $x = -2$일 때 $f(-2) = 4a - 2b + c > 0$ (④ 참), $x = \\dfrac{1}{2}$일 때 $f\\left(\\dfrac{1}{2}\\right) = \\dfrac{a}{4} + \\dfrac{b}{2} + c < 0 \\implies a + 2b + 4c < 0$ (⑤ 참)이다.\n그러므로 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "볼록 방향, 축의 위치, $y$절편으로 $a, b, c$의 부호를 정하고 특수값의 부호를 확인한다.",
    "level": "중",
    "primaryMethod": "$a<0, b<0, c>0$을 판별하여 $ab > 0$임을 찾아낸다.",
    "decisiveStep": "축이 $y$축 왼쪽에 있을 때 $a$와 $b$의 부호가 같으므로 $ab > 0$임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 그래프 계수 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "위로 볼록, 축 y축 왼쪽, y절편 양수 그래프"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 부등식"
          }
        ],
        "method": [
          {
            "term": "부호 판별 및 함숫값"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_READ",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "모든 사분면을 지나는 이차함수의 이차항 계수 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "사분면 조건",
      "표준형"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 $x = -2$일 때 최댓값이 $5$이다. 이 이차함수의 그래프가 모든 사분면을 지날 때, 상수 $a$의 값의 범위는? [4점]",
    "choices": [
      "$0 < a < \\dfrac{5}{4}$",
      "$0 < a < \\dfrac{4}{5}$",
      "$-\\dfrac{4}{5} < a < 0$",
      "$a > -\\dfrac{5}{4}$",
      "$-\\dfrac{5}{4} < a < 0$"
    ],
    "answer": "⑤",
    "solution": "최댓값이 $5$이고 그때 $x = -2$이므로 꼭짓점은 $(-2, 5)$이고 위로 볼록하여 $a < 0$이다.\n식을 $y = a(x + 2)^2 + 5$라 두면, 꼭짓점이 제$2$사분면에 있으므로 그래프가 제$1, 2, 3, 4$사분면을 모두 지나려면 $y$절편이 $0$보다 커야 한다.\n$x = 0$일 때 $y = 4a + 5 > 0 \\implies a > -\\dfrac{5}{4}$\n$a < 0$과 종합하면 구하는 $a$의 값의 범위는 $-\\dfrac{5}{4} < a < 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(-2, 5)$와 위로 볼록($a<0$) 및 $y$절편 $>0$ 조건을 연립한다.",
    "level": "중",
    "primaryMethod": "$y=a(x+2)^2+5$에서 $a<0$과 $y$절편 $4a+5>0$을 동시에 만족하는 범위를 구한다.",
    "decisiveStep": "$a<0$ 조건을 빠뜨리지 않고 $-\\frac{5}{4} < a < 0$으로 마무리하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "모든 사분면 통과 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "모든 사분면 통과 계수 범위"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=-2 최댓값 5"
          }
        ],
        "goal": [
          {
            "term": "a의 범위"
          }
        ],
        "method": [
          {
            "term": "a<0 및 y절편 > 0"
          }
        ],
        "condition": [
          {
            "term": "모든 사분면 통과"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION_ALL_QUADRANTS",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프가 선분과 만날 조건의 계수 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "선분과의 교점",
      "계수의 범위"
    ],
    "content": "좌표평면 위의 두 점 $\\mathrm{A}(1, 5), \\; \\mathrm{B}(3, 5)$에 대하여 이차함수 $y = ax^2 + 2ax + a - 3$의 그래프가 선분 $\\mathrm{AB}$와 만날 때, 상수 $a$의 값의 범위는? [5점]",
    "choices": [
      "$0 \\le a \\le 2$",
      "$\\dfrac{1}{4} \\le a \\le 2$",
      "$\\dfrac{1}{2} \\le a \\le 4$",
      "$\\dfrac{1}{2} \\le a \\le 2$",
      "$1 \\le a \\le 2$"
    ],
    "answer": "④",
    "solution": "선분 $\\mathrm{AB}$는 $y = 5$ ($1 \\le x \\le 3$)인 부분이므로 교점의 $x$좌표는 다음 식을 만족한다.\n$ax^2 + 2ax + a - 3 = 5 \\implies a(x + 1)^2 = 8 \\implies a = \\dfrac{8}{(x + 1)^2}$\n$1 \\le x \\le 3$에서 $2 \\le x + 1 \\le 4$이므로 $4 \\le (x + 1)^2 \\le 16$이다.\n따라서 역수의 범위에 의해\n$\\dfrac{8}{16} \\le a \\le \\dfrac{8}{4} \\implies \\dfrac{1}{2} \\le a \\le 2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "선분 AB (y=5, 1<=x<=3)와 꼭짓점이 (-1, -3)인 포물선 y=a(x+1)^2-3의 교점 조건 작도 엔진 연동 대기",
      "diagramType": "parabola_segment_intersection",
      "elements": [
        "선분 AB: (1,5)~(3,5)",
        "꼭짓점 (-1,-3) 포물선"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=a(x+1)^2-3$이 선분 $y=5$ ($1 \\le x \\le 3$)와 만나는 $a$의 최솟값과 최댓값을 양 끝점에서 구한다.",
    "level": "상",
    "primaryMethod": "방정식 $a(x+1)^2=8$을 $a$에 관해 정리한 뒤 $1 \\le x \\le 3$에서의 범위를 구한다.",
    "decisiveStep": "$x=1$일 때 $a$가 최대($2$), $x=3$일 때 $a$가 최소($\\frac{1}{2}$)임을 양 끝점 대입으로 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 그래프",
      "l4": "선분과 만날 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "선분과 만나는 이차함수 계수 범위"
    },
    "crossConceptKeys": [
      "CC_SEGMENT_INTERSECTION_PARAM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "A(1, 5), B(3, 5), y=ax^2+2ax+a-3"
          }
        ],
        "goal": [
          {
            "term": "a의 범위"
          }
        ],
        "method": [
          {
            "term": "표준형 정리 후 구간 대입"
          }
        ],
        "condition": [
          {
            "term": "선분 AB와 만남"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_INTERSECTION",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "철판을 접어 만든 물받이 단면 넓이 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형의 넓이",
      "서술형"
    ],
    "content": "[서술형 1] 폭이 $40\\text{ cm}$인 철판의 양쪽을 $x\\text{ cm}$만큼 직각으로 접어 올려 물받이를 만들려고 한다. 물받이의 직사각형 단면 넓이가 $200\\text{ cm}^2$일 때, $x$의 값을 구하는 풀이 과정과 답을 서술하여라. [6점]",
    "choices": [],
    "answer": "$10\\text{ cm}$",
    "solution": "양쪽을 각각 $x\\text{ cm}$만큼 접어 올리므로 물받이 단면의 밑변의 길이는 $(40 - 2x)\\text{ cm}$, 높이는 $x\\text{ cm}$이다.\n길이는 양수이므로 $x > 0, \\; 40 - 2x > 0 \\implies 0 < x < 20$이다.\n물받이의 직사각형 단면 넓이가 $200\\text{ cm}^2$이므로\n$x(40 - 2x) = 200 \\implies 2x^2 - 40x + 200 = 0 \\implies x^2 - 20x + 100 = 0 \\implies (x - 10)^2 = 0$\n따라서 $x = 10$이고, 이는 $0 < x < 20$을 만족하므로 구하는 값은 $10\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단면 넓이 $x(40-2x)=200$을 완전제곱식으로 풀어 $x=10$을 구한다.",
    "level": "하",
    "primaryMethod": "밑변 $40-2x$와 높이 $x$의 곱이 $200$임을 이차방정식으로 세운다.",
    "decisiveStep": "범위 조건 $0 < x < 20$을 명시하고 중근 $x=10$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "물받이 단면 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "물받이 단면 넓이 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "폭 40cm 철판, 접은 높이 x, 넓이 200cm^2"
          }
        ],
        "goal": [
          {
            "term": "x의 값"
          }
        ],
        "method": [
          {
            "term": "넓이 이차방정식 풀이"
          }
        ],
        "condition": [
          {
            "term": "0 < x < 20"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선의 두 교점이 한 직선 위에 있을 때 계수 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "포물선과 직선의 교점",
      "연립방정식",
      "서술형"
    ],
    "content": "[서술형 2] 두 이차함수 $y = -x^2 + 3x + 10$, $y = ax^2 + bx + 1$의 그래프의 두 교점이 직선 $y = x + 7$ 위에 있을 때, 두 상수 $a, b$의 값을 각각 구하여라. (단, 풀이 과정을 자세히 써라.) [7점]",
    "choices": [],
    "answer": "$a = 2, b = -3$",
    "solution": "먼저 $y = -x^2 + 3x + 10$과 직선 $y = x + 7$의 교점의 $x$좌표를 구하면\n$-x^2 + 3x + 10 = x + 7 \\implies x^2 - 2x - 3 = 0 \\implies (x - 3)(x + 1) = 0$\n따라서 $x = 3$ 또는 $x = -1$이고, $y = x + 7$에 대입하면 두 교점은 $(3, 10)$과 $(-1, 6)$이다.\n이 두 교점은 $y = ax^2 + bx + 1$의 그래프 위에도 있으므로 각각 대입하면\n$(3, 10)$ 대입: $9a + 3b + 1 = 10 \\implies 3a + b = 3$\n$(-1, 6)$ 대입: $a - b + 1 = 6 \\implies a - b = 5$\n두 식을 변끼리 더하면 $4a = 8 \\implies a = 2$이고, $a - b = 5$에 대입하면 $b = -3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째 포물선과 직선의 교점 두 개를 먼저 구한 뒤 둘째 포물선에 대입해 연립방정식을 푼다.",
    "level": "상",
    "primaryMethod": "$-x^2+3x+10=x+7$로 두 교점을 구해 $y=ax^2+bx+1$에 대입한다.",
    "decisiveStep": "두 교점 좌표를 둘째 이차함수에 대입해 $a, b$의 연립일차방정식을 푸는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 식 구하기",
      "l4": "포물선과 직선의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 포물선 교점 직선 조건 계수 결정 서술형"
    },
    "crossConceptKeys": [
      "CC_PARABOLA_LINE_INTERSECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+3x+10, y=ax^2+bx+1, 교점이 y=x+7 위"
          }
        ],
        "goal": [
          {
            "term": "a, b의 값"
          }
        ],
        "method": [
          {
            "term": "교점 구한 뒤 연립방정식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_DETERMINE_EQUATION_FROM_THREE_GIVEN_POINTS",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "직선 위 제1사분면 점으로 만든 직사각형 넓이 최댓값",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 최댓값",
      "도형의 넓이",
      "서술형"
    ],
    "content": "[서술형 3] 직선 $y = -4x + 8$ 위의 제$1$사분면에 있는 점 $\\mathrm{P}$에서 $x$축, $y$축에 내린 수선의 발을 각각 $\\mathrm{Q, R}$이라고 하자. 이때 직사각형 $\\mathrm{ORPQ}$의 넓이가 최대가 되는 점 $\\mathrm{P}$의 좌표를 구하여라. (단, 풀이 과정을 자세히 써라.) [7점]",
    "choices": [],
    "answer": "$(1, 4)$",
    "solution": "점 $\\mathrm{P}$의 $x$좌표를 $x$라 하면 직선 $y = -4x + 8$ 위의 점이므로 $\\mathrm{P}(x, -4x + 8)$이다.\n점 $\\mathrm{P}$가 제$1$사분면 위에 있으므로 $x > 0, \\; -4x + 8 > 0 \\implies 0 < x < 2$이다.\n직사각형 $\\mathrm{ORPQ}$의 가로의 길이는 $x$, 세로의 길이는 $-4x + 8$이므로 넓이 $S$는\n$S = x(-4x + 8) = -4x^2 + 8x = -4(x^2 - 2x + 1) + 4 = -4(x - 1)^2 + 4$\n$0 < x < 2$에서 $x = 1$일 때 넓이 $S$는 최댓값 $4$를 가지며, 이때 $y = -4(1) + 8 = 4$이다.\n따라서 넓이가 최대가 되는 점 $\\mathrm{P}$의 좌표는 $(1, 4)$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $\\mathrm{P}(x, -4x+8)$의 넓이 식을 이차함수 표준형으로 변형해 최댓값일 때 좌표를 구한다.",
    "level": "중",
    "primaryMethod": "가로 $x$, 세로 $-4x+8$의 곱 $S$를 완전제곱식으로 변형한다.",
    "decisiveStep": "$x=1$을 직선 식에 대입해 $y$좌표까지 구하여 $(1, 4)$를 답하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "직사각형 넓이 최대"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직선 위 점 직사각형 넓이 최대 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_YH_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직선 y=-4x+8 위 점 P, 수선의 발 Q, R"
          }
        ],
        "goal": [
          {
            "term": "넓이가 최대인 점 P의 좌표"
          }
        ],
        "method": [
          {
            "term": "넓이 이차함수 표준형"
          }
        ],
        "condition": [
          {
            "term": "0 < x < 2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA"
  }
];
