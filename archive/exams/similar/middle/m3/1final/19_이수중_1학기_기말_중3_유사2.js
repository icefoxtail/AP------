/* 2019학년도 이수중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "19_이수중_1학기_기말_중3_유사2";
window.examDisplayTitle = "19_이수중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "19_이수중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/19_이수중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주어진 수가 이차방정식의 해인지 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "대입"
    ],
    "content": "다음 중 $x = -2$가 주어진 이차방정식의 해가 되지 <u>않는</u> 것은? [3점]",
    "choices": [
      "$x^2 + 3x + 2 = 0$",
      "$x^2 - 4x - 5 = 0$",
      "$x^2 - x - 6 = 0$",
      "$2x^2 + 5x + 2 = 0$",
      "$(x + 2)(x - 4) = 0$"
    ],
    "answer": "②",
    "solution": "각 방정식의 좌변에 $x = -2$를 대입하면 다음과 같다.\n① $(-2)^2 + 3(-2) + 2 = 4 - 6 + 2 = 0$\n② $(-2)^2 - 4(-2) - 5 = 4 + 8 - 5 = 7 \\neq 0$\n③ $(-2)^2 - (-2) - 6 = 4 + 2 - 6 = 0$\n④ $2(-2)^2 + 5(-2) + 2 = 8 - 10 + 2 = 0$\n⑤ $(-2 + 2)(-2 - 4) = 0$\n따라서 $x = -2$가 해가 되지 않는 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=-2$를 대입하여 좌변이 $0$이 되지 않는 식을 찾는다.",
    "level": "하",
    "primaryMethod": "다섯 식에 $x=-2$를 대입해 등식이 거짓인 ②를 고른다.",
    "decisiveStep": "음수 대입 시 부호 $-4(-2)=+8$을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 해",
      "l4": "해의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "주어진 수 해 여부 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=-2, 5개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "해가 아닌 식"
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
    "conceptClusterKey": "이차방정식의 근과 역수 합 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "역수의 합"
    ],
    "content": "이차방정식 $4x^2 - 28x + 4 = 0$의 한 근을 $a$라고 할 때, $a + \\dfrac{1}{a}$의 값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$a$가 방정식의 근이므로 $4a^2 - 28a + 4 = 0$이다.\n$a = 0$이면 좌변이 $4 \\neq 0$이 되어 모순이므로 $a \\neq 0$이다.\n양변을 $4a$로 나누면 $a - 7 + \\dfrac{1}{a} = 0$이므로 $a + \\dfrac{1}{a} = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식에 $a$를 대입한 뒤 $4a$로 나누어 $a+\\frac{1}{a}$의 값을 구한다.",
    "level": "중",
    "primaryMethod": "$4a^2-28a+4=0$에서 $a \\neq 0$임을 확인하고 양변을 $4a$로 나눈다.",
    "decisiveStep": "일차항 계수 $-28$을 $4$로 나누어 $7$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "역수의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 근의 역수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2-28x+4=0의 한 근 a"
          }
        ],
        "goal": [
          {
            "term": "a + 1/a"
          }
        ],
        "method": [
          {
            "term": "4a로 나누기"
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
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION"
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
    "conceptClusterKey": "중근을 갖는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "다음 중 중근을 갖는 이차방정식은? [4점]",
    "choices": [
      "$x^2 + 4x - 5 = 0$",
      "$x^2 - 8x - 16 = 0$",
      "$x^2 + 10x + 25 = 0$",
      "$x^2 + 3x - \\dfrac{1}{4} = 0$",
      "$x^2 - 2x + 10 = 0$"
    ],
    "answer": "③",
    "solution": "중근을 가지려면 좌변이 일차식의 완전제곱식 꼴로 인수분해되어야 한다.\n③ $x^2 + 10x + 25 = (x + 5)^2 = 0$이므로 중근 $x = -5$를 갖는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌변이 $(x+5)^2=0$ 꼴의 완전제곱식이 되는 식을 고른다.",
    "level": "하",
    "primaryMethod": "상수항이 일차항 계수 절반의 제곱인 식을 찾는다.",
    "decisiveStep": "상수항 부호가 음수인 ②($-16$)를 거르고 $+25$인 ③을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "중근 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "중근을 갖는 식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_IDENTIFY",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT"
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
    "conceptClusterKey": "분수 계수 이차방정식의 인수분해 풀이",
    "category": "이차방정식",
    "tags": [
      "분수 계수",
      "인수분해"
    ],
    "content": "이차방정식 $\\dfrac{1}{2}x^2 - \\dfrac{3}{2}x - 5 = 0$의 해는? [4점]",
    "choices": [
      "$x = -5$ 또는 $x = 2$",
      "$x = -2$ 또는 $x = -5$",
      "$x = -2$ 또는 $x = 5$",
      "$x = 2$ 또는 $x = 5$",
      "$x = -1$ 또는 $x = 10$"
    ],
    "answer": "③",
    "solution": "양변에 $2$를 곱하여 계수를 정수로 만들면\n$x^2 - 3x - 10 = 0 \\implies (x - 5)(x + 2) = 0$\n따라서 해는 $x = -2$ 또는 $x = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 $2$를 곱해 정수 계수로 고친 뒤 인수분해로 해를 구한다.",
    "level": "하",
    "primaryMethod": "분모의 최소공배수 $2$를 곱해 $(x-5)(x+2)=0$을 푼다.",
    "decisiveStep": "$-5$와 $+2$의 부호에 유의해 $x=-2$ 또는 $x=5$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "분수 계수 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분수 계수 이차방정식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(1/2)x^2-(3/2)x-5=0"
          }
        ],
        "goal": [
          {
            "term": "방정식의 해"
          }
        ],
        "method": [
          {
            "term": "정수화 후 인수분해"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정수 해 조건을 만족하지 않는 자연수 상수항 찾기",
    "category": "이차방정식",
    "tags": [
      "정수 해 조건",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 + 12x + m = 0$이 정수인 해를 갖도록 하는 자연수 $m$이 <u>아닌</u> 것은? [5점]",
    "choices": [
      "$24$",
      "$27$",
      "$32$",
      "$35$",
      "$36$"
    ],
    "answer": "①",
    "solution": "완전제곱식으로 변형하면 $(x + 6)^2 = 36 - m$이므로 $x = -6 \\pm \\sqrt{36 - m}$이다.\n해가 정수가 되려면 $36 - m$이 $0$ 이상의 제곱수이어야 한다.\n② $m = 27 \\implies 36 - 27 = 9 = 3^2$\n③ $m = 32 \\implies 36 - 32 = 4 = 2^2$\n④ $m = 35 \\implies 36 - 35 = 1 = 1^2$\n⑤ $m = 36 \\implies 36 - 36 = 0 = 0^2$\n반면 ① $m = 24$일 때는 $36 - 24 = 12$로 제곱수가 아니므로 정수가 아닌 해를 갖는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x+6)^2=36-m$에서 $36-m$이 제곱수가 되지 않는 $m$을 찾는다.",
    "level": "중",
    "primaryMethod": "완전제곱식 우변 $36-m$에 각 선지를 대입해 제곱수가 아닌 값을 고른다.",
    "decisiveStep": "$36-24=12$가 완전제곱수가 아님을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "정수 해 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "정수 해 조건 비해당 상수 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+12x+m=0"
          }
        ],
        "goal": [
          {
            "term": "정수 해가 안 되는 m"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 제곱수 판별"
          }
        ],
        "condition": [
          {
            "term": "해가 정수, m 자연수"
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
    "conceptClusterKey": "일차항 계수가 홀수인 이차방정식의 근의 공식",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 + 5x + 2 = 0$의 근이 $\\dfrac{a \\pm \\sqrt{b}}{2}$일 때, $a + b$의 값은? [4점]",
    "choices": [
      "$5$",
      "$8$",
      "$10$",
      "$12$",
      "$22$"
    ],
    "answer": "④",
    "solution": "완전제곱식으로 고쳐 풀면 $x^2 + 5x = -2$이고, 양변에 $\\left(\\dfrac{5}{2}\\right)^2 = \\dfrac{25}{4}$를 더하면\n$\\left(x + \\dfrac{5}{2}\\right)^2 = -2 + \\dfrac{25}{4} = \\dfrac{17}{4}$\n따라서 $x = -\\dfrac{5}{2} \\pm \\dfrac{\\sqrt{17}}{2} = \\dfrac{-5 \\pm \\sqrt{17}}{2}$이다.\n그러므로 $a = -5, \\; b = 17$이고 $a + b = -5 + 17 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 또는 완전제곱식으로 해 $\\frac{-5\\pm\\sqrt{17}}{2}$를 구해 $a+b$를 계산한다.",
    "level": "중",
    "primaryMethod": "$x^2+5x+2=0$을 풀어 $a=-5, b=17$을 얻는다.",
    "decisiveStep": "일차항 계수 $+5$에 의해 $a=-5$가 됨을 정확히 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 표현"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 근의 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+5x+2=0"
          }
        ],
        "goal": [
          {
            "term": "a + b"
          }
        ],
        "method": [
          {
            "term": "근의 공식 또는 완전제곱식"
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
    "conceptClusterKey": "미지 계수가 포함된 이차방정식의 한 근 대입 후 다른 한 근 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "미정계수"
    ],
    "content": "$x$에 관한 이차방정식 $(x - k)^2 + 3(x + k) = 3x(kx + 1)$의 한 근이 $1$일 때, 다른 한 근은? [5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "양변을 전개하여 $x$에 대해 정리하면\n$x^2 - 2kx + k^2 + 3x + 3k = 3kx^2 + 3x$\n$(1 - 3k)x^2 - 2kx + k^2 + 3k = 0$\n한 근이 $x = 1$이므로 대입하면\n$(1 - 3k) - 2k + k^2 + 3k = 0 \\implies k^2 - 2k + 1 = 0 \\implies (k - 1)^2 = 0 \\implies k = 1$\n$k = 1$을 정리한 방정식에 대입하면\n$-2x^2 - 2x + 4 = 0 \\implies x^2 + x - 2 = 0 \\implies (x - 1)(x + 2) = 0$\n따라서 다른 한 근은 $-2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근 $x=1$을 대입해 $k=1$을 구한 뒤 다시 방정식에 대입하여 나머지 근을 구한다.",
    "level": "상",
    "primaryMethod": "$x=1$ 대입으로 $k$에 대한 이차방정식 $(k-1)^2=0$을 풀어 $k=1$을 얻고, 원래 식에 대입해 인수분해한다.",
    "decisiveStep": "$k=1$일 때 $x^2$의 계수 $1-3k = -2 \\neq 0$임을 확인하고 다른 한 근 $-2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "미지수 k 결정 후 다른 근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "복잡한 식 한 근 대입 후 다른 근"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x-k)^2+3(x+k)=3x(kx+1), 한 근 1"
          }
        ],
        "goal": [
          {
            "term": "다른 한 근"
          }
        ],
        "method": [
          {
            "term": "대입해 k 결정 후 인수분해"
          }
        ],
        "condition": [
          {
            "term": "x에 관한 이차방정식"
          }
        ]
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직사각형 좌석 배치의 합과 곱 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "수 문제"
    ],
    "content": "어느 학교에서 강연회를 준비하기 위해 강당에 직사각형 형태로 좌석을 배치하려고 한다. 세로줄의 수가 가로줄의 수보다 많고, 세로줄의 수와 가로줄의 수의 합이 $33$이 되도록 $260$명의 좌석을 배치할 때, 세로줄의 수는? [5점]",
    "choices": [
      "$13$",
      "$15$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "세로줄의 수를 $t$라 하면 가로줄의 수는 $33 - t$이다.\n전체 좌석 수가 $260$이므로\n$t(33 - t) = 260 \\implies t^2 - 33t + 260 = 0 \\implies (t - 13)(t - 20) = 0$\n따라서 두 줄의 수는 $13$과 $20$이고, 세로줄의 수가 더 많으므로 세로줄의 수는 $20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 $33$, 곱이 $260$인 두 수를 이차방정식으로 구해 더 큰 수를 선택한다.",
    "level": "중",
    "primaryMethod": "$t(33-t)=260$을 인수분해하여 대소 조건에 맞는 값을 고른다.",
    "decisiveStep": "세로줄 수 $>$ 가로줄 수 조건에 따라 $20$을 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "배열·좌석 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직사각형 좌석 줄 수 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합 33, 곱 260"
          }
        ],
        "goal": [
          {
            "term": "세로줄의 수"
          }
        ],
        "method": [
          {
            "term": "이차방정식 인수분해"
          }
        ],
        "condition": [
          {
            "term": "세로줄 > 가로줄"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "〈보기〉에서 x에 대한 이차함수 모두 고르기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 뜻"
    ],
    "content": "다음 〈보기〉 중 $y$가 $x$의 이차함수인 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 시속 $80\\text{ km}$로 달리는 자동차가 $x$시간 동안 달린 거리는 $y\\text{ km}$이다.<br>\nㄴ. 한 모서리의 길이가 $x\\text{ cm}$인 정육면체의 겉넓이는 $y\\text{ cm}^2$이다.<br>\nㄷ. $y = (x - 2)^2 - 3x^2 + 4x$<br>\nㄹ. $y = (2x - 1)^2 - 4x^2 + 3$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $y = 80x$ (일차함수)\nㄴ. $y = 6x^2$ (이차함수)\nㄷ. $y = (x^2 - 4x + 4) - 3x^2 + 4x = -2x^2 + 4$ (이차함수)\nㄹ. $y = (4x^2 - 4x + 1) - 4x^2 + 3 = -4x + 4$ (일차함수)\n따라서 $y$가 $x$의 이차함수인 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식을 정리해 $y=ax^2+bx+c$ ($a \\neq 0$) 꼴인 것만을 고른다.",
    "level": "하",
    "primaryMethod": "문장을 식으로 바꾸고 ㄷ, ㄹ을 전개하여 $x^2$항이 남는지 확인한다.",
    "decisiveStep": "ㄷ은 $x^2$항이 남고 ㄹ은 $4x^2$이 소거됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 정의",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 조합형 이차함수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4개의 관계"
          }
        ],
        "goal": [
          {
            "term": "이차함수인 것"
          }
        ],
        "method": [
          {
            "term": "식 정리 후 판별"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "y=ax^2 그래프의 기본 성질 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "대칭축"
    ],
    "content": "이차함수 $y = ax^2$의 그래프의 특징으로 옳은 것은? [3점]",
    "choices": [
      "$a < 0$이면 아래로 볼록한 곡선이다.",
      "$|a|$가 클수록 그래프의 폭은 넓어진다.",
      "원점을 꼭짓점으로 하고 $y$축에 대하여 대칭이다.",
      "이차함수 $y = -ax^2$의 그래프와 $y$축에 대하여 서로 대칭이다.",
      "$a < 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "③",
    "solution": "① $a < 0$이면 위로 볼록하다.\n② $|a|$가 클수록 그래프의 폭은 좁아진다.\n③ $y = ax^2$은 원점 $(0, 0)$을 꼭짓점으로 하고 $y$축에 대하여 대칭이다. (참)\n④ $y = -ax^2$과는 $x$축에 대하여 서로 대칭이다.\n⑤ $a < 0$일 때 $x > 0$인 범위에서만 $x$가 증가할 때 $y$가 감소한다.\n따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2$ 그래프의 꼭짓점, 대칭축, 볼록 방향, 폭의 성질을 판별한다.",
    "level": "하",
    "primaryMethod": "다섯 성질 중 항상 참인 ③을 고른다.",
    "decisiveStep": "⑤에서 $x$의 부호 범위($x > 0$)가 빠져 거짓임을 구분하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=ax^2 그래프 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2"
          }
        ],
        "goal": [
          {
            "term": "옳은 특징"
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
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "conceptClusterKey": "분수 계수 일반형 이차함수의 그래프 성질 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형 변형",
      "그래프의 성질"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}x^2 - 2x - 6$의 그래프에 대한 설명으로 옳지 <u>않은</u> 것은? [4점]",
    "choices": [
      "아래로 볼록한 그래프이다.",
      "축의 방정식은 $x = -2$이다.",
      "$x$축과의 교점이 $2$개다.",
      "꼭짓점의 좌표는 $(2, -8)$이다.",
      "$y$축과의 교점의 좌표는 $(0, -6)$이다."
    ],
    "answer": "②",
    "solution": "주어진 식을 표준형으로 변형하면\n$y = \\dfrac{1}{2}(x^2 - 4x + 4) - 2 - 6 = \\dfrac{1}{2}(x - 2)^2 - 8$\n따라서 꼭짓점은 $(2, -8)$이고, 축의 방정식은 $x = 2$이다.\n$y = 0$일 때 $(x - 2)^2 = 16 \\implies x = -2$ 또는 $x = 6$이므로 $x$축과의 교점은 $2$개이며, $y$절편은 $(0, -6)$이다.\n그러므로 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 $\\frac{1}{2}(x-2)^2-8$로 변형하여 축이 $x=2$임을 확인한다.",
    "level": "중",
    "primaryMethod": "분수 계수 $\\frac{1}{2}$로 묶어 표준형으로 고친 뒤 각 성질을 확인한다.",
    "decisiveStep": "부호에 유의해 축의 방정식이 $x=-2$가 아니라 $x=2$임을 찾는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프 성질 종합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수 그래프 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/2 x^2 - 2x - 6"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 설명"
          }
        ],
        "method": [
          {
            "term": "표준형 변환"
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
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일차함수 그래프에서 얻은 부호로 이차함수 개형 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "일차함수와 이차함수",
      "꼭짓점 위치"
    ],
    "content": "일차함수 $y = ax + b$의 그래프는 오른쪽으로 갈수록 내려가고 $y$축의 양의 부분과 만난다. 이때 이차함수 $y = (x - a)^2 + b$의 그래프에 대한 설명으로 옳은 것은? [5점]",
    "choices": [
      "아래로 볼록하고 꼭짓점이 제$2$사분면에 있다.",
      "아래로 볼록하고 꼭짓점이 제$4$사분면에 있다.",
      "위로 볼록하고 꼭짓점이 제$2$사분면에 있다.",
      "아래로 볼록하고 $x$축과 서로 다른 두 점에서 만난다.",
      "꼭짓점이 제$1$사분면에 있다."
    ],
    "answer": "①",
    "solution": "그림의 직선 $y = ax + b$는 오른쪽 아래로 향하므로 기울기 $a < 0$이고, $y$축과 양의 부분에서 만나므로 $b > 0$이다.\n이차함수 $y = (x - a)^2 + b$는 $x^2$의 계수가 $1 > 0$이므로 아래로 볼록하고, 꼭짓점 $(a, b)$는 $a < 0, \\; b > 0$이므로 제$2$사분면에 있다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "필요한 정보를 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 그래프에서 $a<0, b>0$을 읽어 이차함수의 볼록 방향과 꼭짓점 사분면을 구한다.",
    "level": "중",
    "primaryMethod": "직선의 기울기와 $y$절편 부호로 꼭짓점 $(a, b)$의 사분면을 판별한다.",
    "decisiveStep": "$a<0, b>0$일 때 꼭짓점 $(a, b)$가 제2사분면에 있고 아래로 볼록함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "꼭짓점 사분면"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차함수 그래프 부호로 이차함수 개형 판별"
    },
    "crossConceptKeys": [
      "CC_LINEAR_QUADRATIC_COEFF"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기 음수, y절편 양수인 y=ax+b 그래프"
          }
        ],
        "goal": [
          {
            "term": "y=(x-a)^2+b 개형 설명"
          }
        ],
        "method": [
          {
            "term": "부호 추출 후 개형 분석"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_TRANSFER",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
    "solutionImage": "assets/images/19_이수중_1학기_기말_중3_유사2/q12-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "a<0, b>0인 경우의 개형. 붉은 직선은 오른쪽으로 내려가고, 파란 포물선의 꼭짓점 (a,b)는 제2사분면에 있다.",
    "solutionImageCaption": "a<0, b>0인 경우의 개형. 붉은 직선은 오른쪽으로 내려가고, 파란 포물선의 꼭짓점 (a,b)는 제2사분면에 있다.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/19_이수중_1학기_기말_중3_유사2/q12-solution.plan.json"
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
    "conceptClusterKey": "표준형 그래프에서 계수 a, p, q의 부호 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형",
      "계수의 부호"
    ],
    "content": "이차함수 $y = a(x - p)^2 + q$의 그래프가 $(1,-5)$, $(3,-5)$, $(0,-8)$을 지날 때, $a, p, q$의 부호로 알맞은 것은? [4점]",
    "choices": [
      "$a > 0, \\; p > 0, \\; q < 0$",
      "$a < 0, \\; p < 0, \\; q > 0$",
      "$a < 0, \\; p < 0, \\; q < 0$",
      "$a < 0, \\; p > 0, \\; q < 0$",
      "$a > 0, \\; p < 0, \\; q < 0$"
    ],
    "answer": "④",
    "solution": "$(1,-5)$와 $(3,-5)$의 높이가 같으므로 대칭축은 $x=2$이다. 따라서 $p=2$이고, 나머지 점을 대입하면 $a+q=-5$, $4a+q=-8$이므로 $a=-1$, $q=-4$이다. 따라서 $a<0$, $p>0$, $q<0$이며 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "필요한 정보를 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록($a<0$)과 제4사분면 꼭짓점($p>0, q<0$)을 읽어 부호를 정한다.",
    "level": "하",
    "primaryMethod": "볼록 방향으로 $a$의 부호를, 꼭짓점의 사분면으로 $p, q$의 부호를 판별한다.",
    "decisiveStep": "제4사분면의 좌표 부호가 $(+, -)$임을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "표준형 그래프 계수 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "위로 볼록, 제4사분면 꼭짓점 그래프"
          }
        ],
        "goal": [
          {
            "term": "a, p, q의 부호"
          }
        ],
        "method": [
          {
            "term": "볼록 방향과 사분면 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수의 꼭짓점이 일치할 조건으로 미정계수 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형 변형",
      "꼭짓점 일치"
    ],
    "content": "두 이차함수 $y = 3x^2 - 12x + a$와 $y = \\dfrac{1}{2}x^2 + bx + 6$의 그래프의 꼭짓점이 일치할 때, $a + b$의 값은? [5점]",
    "choices": [
      "$14$",
      "$12$",
      "$10$",
      "$4$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "두 이차함수를 각각 표준형으로 변형하면\n$y = 3(x^2 - 4x + 4) - 12 + a = 3(x - 2)^2 + a - 12$\n$y = \\dfrac{1}{2}(x^2 + 2bx + b^2) - \\dfrac{b^2}{2} + 6 = \\dfrac{1}{2}(x + b)^2 + 6 - \\dfrac{b^2}{2}$\n두 그래프의 꼭짓점 $(2, \\; a - 12)$와 $\\left(-b, \\; 6 - \\dfrac{b^2}{2}\\right)$가 일치하므로\n$-b = 2 \\implies b = -2$\n$a - 12 = 6 - \\dfrac{(-2)^2}{2} = 6 - 2 = 4 \\implies a = 16$\n따라서 $a + b = 16 + (-2) = 14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 식을 모두 표준형으로 변형해 꼭짓점의 $x, y$좌표를 각각 같게 놓아 $b, a$를 구한다.",
    "level": "상",
    "primaryMethod": "두 식을 표준형으로 고쳐 꼭짓점 좌표가 같다는 연립식을 푼다.",
    "decisiveStep": "$-b=2$에서 $b=-2$를 먼저 구한 뒤 $y$좌표 등식에 대입해 $a=16$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "꼭짓점 일치 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 이차함수 꼭짓점 일치 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=3x^2-12x+a, y=1/2 x^2+bx+6"
          }
        ],
        "goal": [
          {
            "term": "a + b"
          }
        ],
        "method": [
          {
            "term": "표준형 변형 후 꼭짓점 비교"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점 일치"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_COMMON_VERTEX",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 6,
    "score": 6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동과 x축 대칭이동이 결합된 꼭짓점 이동",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "x축 대칭"
    ],
    "content": "이차함수 $y = -x^2 + 4x - 1$의 그래프를 $x$축 방향으로 $a$만큼, $y$축 방향으로 $b$만큼 평행이동하면 $y = x^2 - 8x + 11$과 $x$축에 대하여 대칭인 그래프가 된다. 이때 $a + b$의 값은? [6점]",
    "choices": [
      "$6$",
      "$4$",
      "$2$",
      "$0$",
      "$-4$"
    ],
    "answer": "②",
    "solution": "처음 이차함수를 표준형으로 고치면 $y = -(x - 2)^2 + 3$이므로 꼭짓점은 $(2, 3)$이다.\n한편 $y = x^2 - 8x + 11$의 그래프를 $x$축에 대하여 대칭이동한 식은\n$y = -x^2 + 8x - 11 = -(x - 4)^2 + 5$\n이므로 꼭짓점은 $(4, 5)$이다.\n꼭짓점 $(2, 3)$을 $x$축 방향으로 $a$, $y$축 방향으로 $b$만큼 평행이동하면 $(2 + a, \\; 3 + b) = (4, 5)$이므로\n$a = 2, \\; b = 2 \\implies a + b = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선의 대칭이동·평행이동 관계를 꼭짓점의 이동으로 단순화해 $a, b$를 구한다.",
    "level": "상",
    "primaryMethod": "두 식을 표준형으로 고쳐 $x$축 대칭 후 꼭짓점의 평행이동량을 비교한다.",
    "decisiveStep": "$y=x^2-8x+11$을 $x$축 대칭한 식의 꼭짓점이 $(4, 5)$임을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 평행이동과 대칭이동",
      "l4": "꼭짓점 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동과 x축 대칭이동 결합"
    },
    "crossConceptKeys": [
      "CC_SYMMETRY_AND_TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+4x-1, y=x^2-8x+11"
          }
        ],
        "goal": [
          {
            "term": "a + b"
          }
        ],
        "method": [
          {
            "term": "꼭짓점 좌표 비교"
          }
        ],
        "condition": [
          {
            "term": "평행이동 및 x축 대칭"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_REFLECTION",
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
    "conceptClusterKey": "포물선의 x축 절편과 꼭짓점으로 만든 삼각형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "x절편",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y = (x - 5)(x + 5)$의 그래프가 $x$축과 만나는 두 점을 $\\mathrm{A, B}$라 하고 꼭짓점을 $\\mathrm{C}$라고 할 때, $\\triangle\\mathrm{ABC}$의 넓이는? [5점]",
    "choices": [
      "$100$",
      "$125$",
      "$150$",
      "$200$",
      "$\\frac{625}{2}$"
    ],
    "answer": "②",
    "solution": "$y = (x - 5)(x + 5) = x^2 - 25$이므로 $x$축과 만나는 두 점은 $\\mathrm{A}(-5, 0), \\; \\mathrm{B}(5, 0)$이고 $\\overline{\\mathrm{AB}} = 10$이다.\n꼭짓점은 $\\mathrm{C}(0, -25)$이므로 삼각형의 높이는 $|-25| = 25$이다.\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 10 \\times 25 = 125$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편 사이의 거리 $10$과 꼭짓점 $y$좌표의 절댓값 $25$로 삼각형 넓이를 구한다.",
    "level": "하",
    "primaryMethod": "식을 전개해 $x$절편과 꼭짓점을 구한 뒤 삼각형 넓이 공식에 대입한다.",
    "decisiveStep": "밑변이 $5 - (-5) = 10$임을 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 절편과 꼭짓점 삼각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(x-5)(x+5)"
          }
        ],
        "goal": [
          {
            "term": "삼각형 ABC 넓이"
          }
        ],
        "method": [
          {
            "term": "절편·꼭짓점 구해 넓이 계산"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_TRIANGLE_AREA",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "쏘아 올린 물체의 최고 높이 이차함수 활용",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 최댓값",
      "높이 활용"
    ],
    "content": "지면에서 초속 $50\\text{ m}$로 곧바로 쏘아 올린 물체의 $t$초 후의 높이를 $h\\text{ m}$라고 하면, $t$와 $h$ 사이에는 $h = -5t^2 + 50t$인 관계가 성립한다. 이 물체는 최대 몇 $\\text{m}$까지 올라가는가? [5점]",
    "choices": [
      "$80\\text{ m}$",
      "$100\\text{ m}$",
      "$120\\text{ m}$",
      "$125\\text{ m}$",
      "$150\\text{ m}$"
    ],
    "answer": "④",
    "solution": "완전제곱식으로 변형하면\n$h = -5(t^2 - 10t + 25) + 125 = -5(t - 5)^2 + 125$\n$-5(t - 5)^2 \\le 0$이고 $t = 5 \\ge 0$이므로 $h$의 최댓값은 $125$이다.\n따라서 물체는 최대 $125\\text{ m}$까지 올라간다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$h=-5t^2+50t$를 표준형으로 변형해 최댓값 $125$를 구한다.",
    "level": "하",
    "primaryMethod": "$-5$로 묶어 완전제곱식으로 고쳐 꼭짓점의 $y$좌표를 읽는다.",
    "decisiveStep": "$-5 \\times (-25) = +125$를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "높이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "쏘아 올린 물체 최고 높이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONNEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "h=-5t^2+50t"
          }
        ],
        "goal": [
          {
            "term": "최대 높이"
          }
        ],
        "method": [
          {
            "term": "표준형 변형"
          }
        ],
        "condition": [
          {
            "term": "t >= 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_WORD_PROBLEM_EXTREMA",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "여러 이차함수의 최댓값·최솟값 비교",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 최대·최소",
      "표준형"
    ],
    "content": "다음 각각의 이차함수의 최댓값 또는 최솟값을 구하여 그 값이 가장 <u>작은</u> 이차함수는? [5점]",
    "choices": [
      "$y = x^2 - 2x + 4$",
      "$y = -x^2 + 4x - 2$",
      "$y = 2x^2 + 8x + 3$",
      "$y = -3x^2 + 6x - 4$",
      "$y = x^2 - 6x + 8$"
    ],
    "answer": "③",
    "solution": "각 식을 표준형으로 고쳐 최댓값 또는 최솟값을 구하면 다음과 같다.\n① $y = (x - 1)^2 + 3 \\implies$ 최솟값 $3$\n② $y = -(x - 2)^2 + 2 \\implies$ 최댓값 $2$\n③ $y = 2(x + 2)^2 - 5 \\implies$ 최솟값 $-5$\n④ $y = -3(x - 1)^2 - 1 \\implies$ 최댓값 $-1$\n⑤ $y = (x - 3)^2 - 1 \\implies$ 최솟값 $-1$\n따라서 그 값이 가장 작은 이차함수는 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 이차함수를 표준형으로 변환하여 꼭짓점의 $y$좌표 중 최솟값을 찾는다.",
    "level": "중",
    "primaryMethod": "각 식을 $a(x-p)^2+q$ 꼴로 고쳐 $q$의 값을 비교한다.",
    "decisiveStep": "$2x^2+8x+3=2(x+2)^2-5$의 최솟값 $-5$가 가장 작음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "최대·최소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 최대·최솟값 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차함수"
          }
        ],
        "goal": [
          {
            "term": "최대·최솟값이 가장 작은 식"
          }
        ],
        "method": [
          {
            "term": "표준형 변환 비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_EXTREMA_DIRECT",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이",
      "서술형"
    ],
    "content": "[서답형 1] 이차방정식 $x^2 - 10x + 7 = 0$의 해를 완전제곱식을 이용하여 구하여라. [4점]",
    "choices": [],
    "answer": "$x = 5 \\pm 3\\sqrt{2}$",
    "solution": "상수항을 우변으로 이항하면 $x^2 - 10x = -7$이다.\n양변에 $\\left(\\dfrac{-10}{2}\\right)^2 = 25$를 더하면\n$x^2 - 10x + 25 = -7 + 25 \\implies (x - 5)^2 = 18$\n제곱근을 취하면 $x - 5 = \\pm\\sqrt{18} = \\pm 3\\sqrt{2}$이므로\n$x = 5 \\pm 3\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 이항 후 $25$를 더해 $(x-5)^2=18$을 만든 뒤 제곱근으로 푼다.",
    "level": "하",
    "primaryMethod": "완전제곱식으로 변형하고 $\\sqrt{18}=3\\sqrt{2}$로 간단히 정리한다.",
    "decisiveStep": "$\\sqrt{18}$을 $3\\sqrt{2}$로 꺼내어 답을 정리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 이차방정식 서답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x^2-10x+7=0"
          }
        ],
        "goal": [
          {
            "term": "방정식의 해"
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
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_COMPLETION",
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "conceptClusterKey": "일정한 폭의 사진틀 넓이 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형의 넓이",
      "서술형"
    ],
    "content": "[서답형 2] 가로의 길이와 세로의 길이가 각각 $14\\text{ cm}, \\; 18\\text{ cm}$인 직사각형 모양의 사진이 있다. 사진의 네 변 바깥을 같은 폭으로 둘러싸고 그 넓이가 $228\\text{ cm}^2$인 사진틀을 만들려면 사진틀의 폭은 몇 $\\text{cm}$로 해야 하는지 구하여라. [총 6점]\n\n(1) 구하려고 하는 것은 무엇인가? (1점)\n(2) 사진틀의 넓이에 관한 방정식을 만들어라. (2점)\n(3) (2)에서 만든 방정식을 풀고, 사진틀의 폭을 구하여라. (3점)",
    "choices": [],
    "answer": "(1) 사진틀의 폭 $x>0$ (2) $(14+2x)(18+2x)-252=228$ (3) $3\\text{ cm}$",
    "solution": "(1) 구하려고 하는 것은 사진틀의 폭 $x\\text{ cm}$ ($x > 0$)이다.\n(2) 사진틀의 바깥쪽 직사각형의 가로는 $(14 + 2x)\\text{ cm}$, 세로는 $(18 + 2x)\\text{ cm}$이다.\n사진틀의 넓이는 바깥 직사각형의 넓이에서 사진의 넓이를 뺀 값이므로\n$(14 + 2x)(18 + 2x) - 14 \\times 18 = 228$\n(3) 위 식을 전개하여 정리하면\n$4x^2 + 64x + 252 - 252 = 228 \\implies 4x^2 + 64x - 228 = 0$\n양변을 $4$로 나누면\n$x^2 + 16x - 57 = 0 \\implies (x + 19)(x - 3) = 0$\n$x = -19$ 또는 $x = 3$인데, 폭은 양수($x > 0$)이므로 사진틀의 폭은 $3\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "필요한 정보를 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사진틀 바깥 치수 $(14+2x), (18+2x)$로 넓이 차 방정식을 세워 푼다.",
    "level": "중",
    "primaryMethod": "양쪽에 폭 $x$가 더해지므로 $2x$를 더한 식에서 사진 넓이를 빼 $228$로 놓는다.",
    "decisiveStep": "바깥 치수에 $x$가 아닌 $2x$를 더하고, 양수 해 $x=3$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "사진틀·테두리 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "사진틀 폭 이차방정식 서답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "사진 14cm×18cm, 사진틀 넓이 228cm^2"
          }
        ],
        "goal": [
          {
            "term": "(1)~(3) 사진틀의 폭"
          }
        ],
        "method": [
          {
            "term": "테두리 넓이 이차방정식"
          }
        ],
        "condition": [
          {
            "term": "x > 0"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프의 볼록 방향과 폭 비교를 통한 이차항 계수 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "그래프의 폭",
      "계수의 범위",
      "서술형"
    ],
    "content": "[서답형 3] 이차함수 $y = ax^2$의 그래프가 $y = -2x^2$의 그래프보다 폭이 넓고 위로 볼록할 때, $a$의 값의 범위를 구하고 그 이유를 설명하여라. [5점]",
    "choices": [],
    "answer": "$-2 < a < 0$",
    "solution": "그림에서 $y = ax^2$의 그래프는 위로 볼록하므로 $a < 0$이다.\n또한 $y = ax^2$의 그래프의 폭이 $y = -2x^2$의 그래프보다 넓으므로 $|a| < |-2| = 2$이다.\n$a < 0$이면서 $|a| < 2$를 만족해야 하므로 구하는 $a$의 값의 범위는 $-2 < a < 0$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "필요한 정보를 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록($a<0$)과 폭이 더 넓음($|a| < 2$)을 결합해 $-2 < a < 0$을 서술한다.",
    "level": "중",
    "primaryMethod": "부호 조건 $a<0$과 절댓값 조건 $|a|<2$를 함께 적용한다.",
    "decisiveStep": "음수 범위에서 절댓값이 $2$보다 작으므로 $-2 < a < 0$이 됨을 설명하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "폭과 계수 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 폭 비교 계수 범위 서답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2보다 폭이 넓고 위로 볼록한 y=ax^2"
          }
        ],
        "goal": [
          {
            "term": "a의 범위와 이유"
          }
        ],
        "method": [
          {
            "term": "부호와 절댓값 비교"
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
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "solutionImage": "assets/images/19_이수중_1학기_기말_중3_유사2/q21-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "예: a=-1일 때 y=ax^2(=-x^2)는 y=-2x^2보다 폭이 넓은 아래로 열린 포물선이다.",
    "solutionImageCaption": "예: a=-1일 때 y=ax^2(=-x^2)는 y=-2x^2보다 폭이 넓은 아래로 열린 포물선이다.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/19_이수중_1학기_기말_중3_유사2/q21-solution.plan.json"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "매개변수가 있는 이차함수 꼭짓점이 직선 위에 있을 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "꼭짓점",
      "일차함수",
      "정수 조건",
      "서술형"
    ],
    "content": "[서답형 4] 이차함수 $y = -x^2 + 4kx - k + 3$의 그래프의 꼭짓점이 직선 $3x - y + 5 = 0$ 위에 있을 때, 정수 $k$의 값을 구하여라. [총 6점]\n\n(1) 구하려고 하는 것은 무엇인가? (1점)\n(2) 이차함수 $y = -x^2 + 4kx - k + 3$의 그래프의 꼭짓점의 좌표를 구하여라. (2점)\n(3) (2)에서 구한 꼭짓점의 좌표를 직선 $3x - y + 5 = 0$에 대입하여 $k$의 값을 구하여라. (3점)",
    "choices": [],
    "answer": "(1) 정수 $k$의 값 (2) $(2k,4k^2-k+3)$ (3) $k=2$",
    "solution": "(1) 구하려고 하는 것은 조건을 만족하는 정수 $k$의 값이다.\n(2) 이차함수를 표준형으로 변형하면\n$y = -(x^2 - 4kx + 4k^2) + 4k^2 - k + 3 = -(x - 2k)^2 + 4k^2 - k + 3$\n따라서 꼭짓점의 좌표는 $(2k, \\; 4k^2 - k + 3)$이다.\n(3) 꼭짓점이 직선 $3x - y + 5 = 0$ 위에 있으므로 대입하면\n$3(2k) - (4k^2 - k + 3) + 5 = 0$\n$-4k^2 + 7k + 2 = 0 \\implies 4k^2 - 7k - 2 = 0 \\implies (4k + 1)(k - 2) = 0$\n$k = -\\dfrac{1}{4}$ 또는 $k = 2$인데, $k$는 정수이므로 구하는 값은 $k = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$를 포함한 표준형에서 꼭짓점을 구한 뒤 직선 방정식에 대입해 정수 $k$를 구한다.",
    "level": "상",
    "primaryMethod": "$-(x-2k)^2+4k^2-k+3$의 꼭짓점을 $3x-y+5=0$에 대입하여 $k$의 이차방정식을 푼다.",
    "decisiveStep": "두 해 $-\\frac{1}{4}, 2$ 중 정수 조건으로 $k=2$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 그래프",
      "l4": "꼭짓점이 직선 위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "매개변수 꼭짓점 직선 위 정수 조건 서답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_IS_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+4kx-k+3, 꼭짓점이 3x-y+5=0 위"
          }
        ],
        "goal": [
          {
            "term": "(1)~(3) 정수 k"
          }
        ],
        "method": [
          {
            "term": "표준형 변형 후 직선 대입"
          }
        ],
        "condition": [
          {
            "term": "k는 정수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_VERTEX_LOCUS",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
  }
];
