/* 2016학년도 부산엄궁중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "16_부산엄궁중_1학기_중간_중3_유사2";
window.examDisplayTitle = "16_부산엄궁중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "16_부산엄궁중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/16_부산엄궁중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 26,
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 제곱근 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "이중함정"
    ],
    "content": "$\\sqrt{81}$의 제곱근은? [3점]",
    "choices": [
      "$3$",
      "$\\pm 9$",
      "$9$",
      "$\\pm\\sqrt{3}$",
      "$\\pm 3$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{81} = 9$이므로 $\\sqrt{81}$의 제곱근은 $9$의 제곱근과 같다.\n따라서 $\\pm\\sqrt{9} = \\pm 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{81} = 9$로 먼저 바꾼 뒤 $9$의 제곱근을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{81} = 9$를 먼저 계산하고 $9$의 양·음의 제곱근을 구한다.",
    "decisiveStep": "$\\pm 3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_OF_SQRT_VAL",
      "templateKey": null,
      "why": "루트 값의 제곱근"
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
            "term": "√81"
          }
        ],
        "goal": [
          {
            "term": "제곱근"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근에 대한 설명 참거짓 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "개념판별"
    ],
    "content": "제곱근에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{5} + \\sqrt{5} = \\sqrt{10}$이다.",
      "제곱근 $144$는 $\\pm 12$이다.",
      "$-\\sqrt{13}$은 $13$의 음의 제곱근이다.",
      "$\\left(\\dfrac{1}{3}\\right)^2$의 제곱근은 $\\dfrac{1}{3}$이다.",
      "음이 아닌 모든 수의 제곱근은 $2$개이다."
    ],
    "answer": "③",
    "solution": "• $-\\sqrt{13}$은 $13$의 음의 제곱근이다. (참)\n• $\\sqrt{5} + \\sqrt{5} = 2\\sqrt{5}$\n• 제곱근 $144$는 $\\sqrt{144} = 12$ 하나뿐이다.\n• $\\left(\\dfrac{1}{3}\\right)^2 = \\dfrac{1}{9}$의 제곱근은 $\\pm\\dfrac{1}{3}$이다.\n• 음이 아닌 수 중 $0$의 제곱근은 $1$개뿐이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 표현, 덧셈 오류, $0$의 제곱근 개수를 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "제곱근의 정의와 표현 차이를 확인하여 옳은 진술을 찾는다.",
    "decisiveStep": "$-\\sqrt{13}$이 $13$의 음의 제곱근임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_MEANING_TF",
      "templateKey": null,
      "why": "제곱근 설명 판별"
    },
    "crossConceptKeys": [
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
            "term": "제곱근설명5개"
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
    "conceptClusterKey": "실수의 대소 관계 판별",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "무리수비교"
    ],
    "content": "다음 중 실수의 대소 관계가 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{7} > 3$",
      "$4 + \\sqrt{3} < 6$",
      "$-\\sqrt{5} > -\\sqrt{3}$",
      "$\\sqrt{11} + 2 < \\sqrt{10} + 2$",
      "$7 - \\sqrt{2} < 7 - \\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "• $\\sqrt{3} < 2$이므로 $4 + \\sqrt{3} < 4 + 2 = 6$이다. (참)\n• $\\sqrt{7} < \\sqrt{9} = 3$\n• $\\sqrt{5} > \\sqrt{3} \\implies -\\sqrt{5} < -\\sqrt{3}$\n• $\\sqrt{11} > \\sqrt{10} \\implies \\sqrt{11} + 2 > \\sqrt{10} + 2$\n• $\\sqrt{2} < \\sqrt{5} \\implies -\\sqrt{2} > -\\sqrt{5} \\implies 7 - \\sqrt{2} > 7 - \\sqrt{5}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식의 양변에 같은 수를 더하거나 빼서 실수의 대소 관계를 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{3} < 2$를 이용하거나 음수 부호 방향을 확인해 옳은 부등식을 찾는다.",
    "decisiveStep": "$4 + \\sqrt{3} < 6$이 참임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_ORDER_TF",
      "templateKey": null,
      "why": "실수 대소 판별"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부등식5개"
          }
        ],
        "goal": [
          {
            "term": "옳은것"
          }
        ],
        "method": [
          {
            "term": "대소비교"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "근호 안의 제곱인수 꺼내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호변형",
      "소인수분해"
    ],
    "content": "$\\sqrt{150} = a\\sqrt{6}$일 때, 유리수 $a$의 값은? [3점]",
    "choices": [
      "$4$",
      "$6$",
      "$5$",
      "$15$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$150 = 5^2 \\times 6$이므로 $\\sqrt{150} = 5\\sqrt{6}$이다.\n따라서 $a = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$150$에서 제곱인수 $25$를 근호 밖으로 꺼내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$150 = 25 \\times 6$으로 분해해 $5\\sqrt{6}$을 얻는다.",
    "decisiveStep": "$a = 5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_EXTRACT_COEFF",
      "templateKey": null,
      "why": "근호 밖으로 꺼내기"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "√150=a√6"
          }
        ],
        "goal": [
          {
            "term": "유리수a"
          }
        ],
        "method": [
          {
            "term": "근호변형"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "분모의 유리화 후 계수 합 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "계수합"
    ],
    "content": "$\\dfrac{10 - 6\\sqrt{5}}{\\sqrt{5}}$를 간단히 하여 $a + b\\sqrt{c}$ ($a, b$는 정수, $c$는 소수)의 꼴로 나타낼 때, $a + b + c$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{10 - 6\\sqrt{5}}{\\sqrt{5}} = \\dfrac{10\\sqrt{5} - 30}{5} = 2\\sqrt{5} - 6 = -6 + 2\\sqrt{5}$이다.\n따라서 $a = -6$, $b = 2$, $c = 5$이므로 $a + b + c = -6 + 2 + 5 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모와 분자에 $\\sqrt{5}$를 곱해 유리화한 뒤 $a + b\\sqrt{c}$의 세 수의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "분수를 항별로 나누어 유리화한 뒤 $-6 + 2\\sqrt{5}$로 정리한다.",
    "decisiveStep": "$a = -6, b = 2, c = 5$의 합 $1$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_COEFF_SUM",
      "templateKey": null,
      "why": "유리화 계수 합"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(10-6√5)/√5"
          }
        ],
        "goal": [
          {
            "term": "a+b+c"
          }
        ],
        "method": [
          {
            "term": "분모유리화"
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
    "conceptClusterKey": "부호 조건과 완전제곱식의 제곱근 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "완전제곱식"
    ],
    "content": "$a < b$, $ab < 0$일 때, $\\sqrt{(-a)^2} - \\sqrt{a^2 - 2ab + b^2} + \\sqrt{16b^2}$을 간단히 하면? [4점]",
    "choices": [
      "$-2a + 5b$",
      "$2a - 3b$",
      "$-5b$",
      "$2a + 3b$",
      "$3b$"
    ],
    "answer": "⑤",
    "solution": "$a < b$이고 $ab < 0$이므로 $a < 0$, $b > 0$이다.\n따라서 $-a > 0$, $a - b < 0$, $4b > 0$이므로\n$\\sqrt{(-a)^2} = -a$,\n$\\sqrt{a^2 - 2ab + b^2} = \\sqrt{(a - b)^2} = -(a - b) = -a + b$,\n$\\sqrt{16b^2} = \\sqrt{(4b)^2} = 4b$이다.\n주어진 식에 대입하면 $(-a) - (-a + b) + 4b = -a + a - b + 4b = 3b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a < 0 < b$를 판별하고 $a^2 - 2ab + b^2 = (a-b)^2$을 근호 밖으로 꺼내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a < 0, b > 0, a - b < 0$을 확인하여 부호에 맞게 근호를 벗긴다.",
    "decisiveStep": "$(-a) - (-a + b) + 4b = 3b$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_PERFECT_SQ_SIGN",
      "templateKey": null,
      "why": "완전제곱식 부호 정리"
    },
    "crossConceptKeys": [
      "CC_SQUARE_OF_SQUARE_ROOT",
      "CC_PERFECT_SQUARE_TRINOMIAL"
    ],
    "conditionKeys": [
      "COND_SIGN_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "a<b,ab<0"
          },
          {
            "term": "제곱근식"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "부호판별"
          },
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 부호 계산 다른 하나 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "값비교"
    ],
    "content": "다음 중 값이 나머지 넷과 다른 하나는? [3점]",
    "choices": [
      "$(-\\sqrt{11})^2$",
      "$-(\\sqrt{11})^2$",
      "$-\\sqrt{11^2}$",
      "$-\\sqrt{(-11)^2}$",
      "$-(-\\sqrt{11})^2$"
    ],
    "answer": "①",
    "solution": "$-(\\sqrt{11})^2 = -11$, $-\\sqrt{11^2} = -11$, $-\\sqrt{(-11)^2} = -11$, $-(-\\sqrt{11})^2 = -11$이다.\n반면 $(-\\sqrt{11})^2 = 11$이므로 값이 다르다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 부호의 위치에 따른 제곱근 식의 값을 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 식을 각각 $11$ 또는 $-11$로 계산한다.",
    "decisiveStep": "$(-\\sqrt{11})^2 = 11$만 양수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SIGN_DIFF",
      "templateKey": null,
      "why": "제곱근 부호 구별"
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
            "term": "다섯개제곱근식"
          }
        ],
        "goal": [
          {
            "term": "다른값"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위의 두 정사각형과 대응 점 판별",
    "category": "제곱근과 실수",
    "tags": [
      "수직선무리수",
      "정사각형넓이"
    ],
    "content": "모눈 한 칸이 한 변의 길이가 $1$인 정사각형인 모눈종이 위의 수직선에서, 두 정사각형 $\\square\\mathrm{ABCD}$(한 변의 길이는 가로 $2$, 세로 $1$인 직각삼각형의 빗변)와 $\\square\\mathrm{EFGH}$(한 변의 길이는 가로 $1$, 세로 $1$인 직각삼각형의 빗변)가 있다. 수직선 위의 점 $\\mathrm{B}(0)$, $\\mathrm{D}(2)$, $\\mathrm{F}(4)$, $\\mathrm{H}(6)$을 기준으로 $\\overline{\\mathrm{BA}} = \\overline{\\mathrm{BQ}}$(오른쪽), $\\overline{\\mathrm{DC}} = \\overline{\\mathrm{DP}}$(왼쪽), $\\overline{\\mathrm{FE}} = \\overline{\\mathrm{FS}}$(오른쪽), $\\overline{\\mathrm{HG}} = \\overline{\\mathrm{HR}}$(왼쪽)가 되도록 점 $\\mathrm{P, Q, R, S}$를 잡을 때, 다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "점 $\\mathrm{P}$에 대응하는 수는 $2 - \\sqrt{5}$이다.",
      "$\\square\\mathrm{ABCD}$와 $\\square\\mathrm{EFGH}$의 넓이의 차는 $7$이다.",
      "점 $\\mathrm{Q}$에 대응하는 수는 $\\sqrt{5}$이다.",
      "점 $\\mathrm{S}$에 대응하는 수는 $4 + \\sqrt{2}$이다.",
      "점 $\\mathrm{R}$에 대응하는 수는 $6 - \\sqrt{2}$이다."
    ],
    "answer": "②",
    "solution": "$\\square\\mathrm{ABCD}$의 한 변의 길이는 $\\sqrt{2^2 + 1^2} = \\sqrt{5}$이므로 넓이는 $5$이고,\n$\\square\\mathrm{EFGH}$의 한 변의 길이는 $\\sqrt{1^2 + 1^2} = \\sqrt{2}$이므로 넓이는 $2$이다.\n• $\\mathrm{P} = 2 - \\sqrt{5}$, $\\mathrm{Q} = 0 + \\sqrt{5} = \\sqrt{5}$, $\\mathrm{S} = 4 + \\sqrt{2}$, $\\mathrm{R} = 6 - \\sqrt{2}$\n• 두 정사각형의 넓이의 차는 $5 - 2 = 3$이므로 $7$이라는 설명은 옳지 않다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "grid_two_squares_number_line",
      "description": "모눈 한 칸이 1인 수직선 위 점 B(0), D(2) 기준 한 변 sqrt(5)인 정사각형 ABCD와 점 F(4), H(6) 기준 한 변 sqrt(2)인 정사각형 EFGH에서 원호로 P, Q, R, S를 잡은 그림",
      "labels": [
        "P",
        "B(0)",
        "D(2)",
        "Q",
        "F(4)",
        "R",
        "S",
        "H(6)"
      ],
      "reason": "모눈종이 위 두 정사각형과 다중 원호 교점 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모눈종이 위 두 정사각형의 한 변의 길이와 수직선 위 4개 대응 점, 두 정사각형의 넓이 차를 종합 판별하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "두 정사각형의 한 변($\\sqrt{5}, \\sqrt{2}$)과 넓이($5, 2$)를 각각 구해 다섯 진술을 모두 검증한다.",
    "decisiveStep": "두 정사각형의 넓이의 차가 $5 - 2 = 3$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_SQ_NUM_LINE_TF",
      "templateKey": null,
      "why": "두 정사각형 수직선 판별"
    },
    "crossConceptKeys": [
      "CC_NUMBER_LINE_IRRATIONAL"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두정사각형"
          },
          {
            "term": "수직선네점"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "피타고라스"
          },
          {
            "term": "넓이비교"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "원의 넓이 비를 이용한 반지름의 비",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "원의넓이",
      "분모의유리화"
    ],
    "content": "원 $\\mathrm{A}$의 넓이가 원 $\\mathrm{B}$의 넓이의 $7$배일 때, 원 $\\mathrm{B}$의 반지름의 길이는 원 $\\mathrm{A}$의 반지름의 길이의 몇 배인가? [4점]",
    "choices": [
      "$\\dfrac{1}{7}$배",
      "$\\sqrt{7}$배",
      "$7$배",
      "$\\dfrac{\\sqrt{7}}{7}$배",
      "$7\\sqrt{7}$배"
    ],
    "answer": "④",
    "solution": "원 $\\mathrm{A}, \\mathrm{B}$의 반지름의 길이를 각각 $R, r$이라 하면 $\\pi R^2 = 7\\pi r^2$, 즉 $R^2 = 7r^2$이다.\n$R, r > 0$이므로 $R = \\sqrt{7}r$, 따라서 $r = \\dfrac{1}{\\sqrt{7}}R = \\dfrac{\\sqrt{7}}{7}R$이다.\n그러므로 원 $\\mathrm{B}$의 반지름의 길이는 원 $\\mathrm{A}$의 반지름의 길이의 $\\dfrac{\\sqrt{7}}{7}$배이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비 $7 : 1$에서 반지름 비 $\\sqrt{7} : 1$을 구하고 분모를 유리화하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\pi R^2 = 7\\pi r^2$에서 $\\frac{r}{R} = \\frac{1}{\\sqrt{7}}$을 구해 유리화한다.",
    "decisiveStep": "$\\frac{\\sqrt{7}}{7}$배임을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CIRCLE_AREA_RADIUS_RATIO",
      "templateKey": null,
      "why": "원의 넓이와 반지름 비"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR"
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
            "term": "원A넓이=7*원B넓이"
          }
        ],
        "goal": [
          {
            "term": "반지름비"
          }
        ],
        "method": [
          {
            "term": "넓이식과유리화"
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
    "conceptClusterKey": "순환하지 않는 무한소수(무리수) 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "비순환무한소수"
    ],
    "content": "다음 중 순환하지 않는 무한소수로 나타내어지는 수는? [4점]",
    "choices": [
      "$\\sqrt{2.5}$",
      "$\\sqrt{0.\\dot{1}}$",
      "$-\\dfrac{\\sqrt{9}}{\\sqrt{49}}$",
      "$\\sqrt{1.69} - 1$",
      "$-2\\sqrt{5} + \\sqrt{20}$"
    ],
    "answer": "①",
    "solution": "순환하지 않는 무한소수는 무리수이다.\n• $\\sqrt{0.\\dot{1}} = \\dfrac{1}{3}$, $-\\dfrac{\\sqrt{9}}{\\sqrt{49}} = -\\dfrac{3}{7}$, $\\sqrt{1.69} - 1 = 0.3$, $-2\\sqrt{5} + \\sqrt{20} = 0$은 모두 유리수이다.\n• $\\sqrt{2.5} = \\sqrt{\\dfrac{25}{10}} = \\dfrac{5}{\\sqrt{10}}$은 무리수이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 소수·순환소수·동류항 소거 식을 정리해 무리수를 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 보기를 각각 간단히 하여 근호가 남는 무리수를 찾는다.",
    "decisiveStep": "$\\sqrt{2.5} = \\frac{5}{\\sqrt{10}}$만 무리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_IDENTIFY",
      "templateKey": null,
      "why": "무리수 고르기"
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
            "term": "실수5개"
          }
        ],
        "goal": [
          {
            "term": "비순환무한소수"
          }
        ],
        "method": [
          {
            "term": "유리수무리수구별"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수와 수직선 성질 옳지 않은 것 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "실수의성질",
      "수직선"
    ],
    "content": "다음 중 실수와 수직선에 대한 설명으로 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{8}$과 $\\sqrt{15}$ 사이에는 $1$개의 정수가 있다.",
      "$\\sqrt{2}$와 $\\sqrt{7}$ 사이에는 무수히 많은 유리수가 있다.",
      "$1.7$과 $\\sqrt{3}$ 사이에는 무수히 많은 무리수가 있다.",
      "유리수에 대응하는 점만으로 수직선을 완전히 메울 수 있다.",
      "수직선 위의 모든 점은 각각 하나의 실수에 대응한다."
    ],
    "answer": "④",
    "solution": "수직선은 유리수와 무리수를 모두 합친 실수에 대응하는 점들로 완전히 메울 수 있으므로, 유리수만으로는 수직선을 완전히 메울 수 없다.\n($\\sqrt{8} \\approx 2.83$과 $\\sqrt{15} \\approx 3.87$ 사이에는 정수 $3$ 한 개가 있다.)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수의 조밀성과 수직선의 완비성에 관한 거짓 설명을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 무리수 사이의 정수 개수와 실수의 조밀성·완비성을 확인한다.",
    "decisiveStep": "유리수만으로 수직선을 메울 수 없다는 거짓 명제를 판별하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_TF",
      "templateKey": null,
      "why": "실수 성질 판별"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_DENSITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수설명5개"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "실수의성질"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "두 종류 근호의 덧셈과 뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "동류항정리"
    ],
    "content": "$3\\sqrt{12} + 2\\sqrt{32} - \\sqrt{75} - 3\\sqrt{18}$을 간단히 하면? [4점]",
    "choices": [
      "$\\sqrt{2} - \\sqrt{3}$",
      "$-\\sqrt{2} + 3\\sqrt{3}$",
      "$2\\sqrt{2} + \\sqrt{3}$",
      "$-\\sqrt{2} + \\sqrt{3}$",
      "$-3\\sqrt{2} + \\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$3\\sqrt{12} = 6\\sqrt{3}$, $2\\sqrt{32} = 8\\sqrt{2}$, $\\sqrt{75} = 5\\sqrt{3}$, $3\\sqrt{18} = 9\\sqrt{2}$이다.\n따라서 $(8\\sqrt{2} - 9\\sqrt{2}) + (6\\sqrt{3} - 5\\sqrt{3}) = -\\sqrt{2} + \\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 항을 $\\sqrt{2}$와 $\\sqrt{3}$의 꼴로 변형해 동류항끼리 정리하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$12, 32, 75, 18$에서 제곱인수를 꺼내 $\\sqrt{2}, \\sqrt{3}$ 항끼리 모은다.",
    "decisiveStep": "$-\\sqrt{2} + \\sqrt{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_TWO_BASIS",
      "templateKey": null,
      "why": "두 무리수 기저 정리"
    },
    "crossConceptKeys": [
      "CC_RADICAL_ADD_SUB"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네제곱근합차"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "근호변형"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근 사칙연산과 분모의 유리화 혼합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "혼합계산",
      "분모의유리화"
    ],
    "content": "$(\\sqrt{3^3} - \\sqrt{108}) \\div \\sqrt{(-3)^2} + 2\\sqrt{12} \\times \\dfrac{1}{\\sqrt{3} + 1}$을 간단히 하면? [4점]",
    "choices": [
      "$6 - 2\\sqrt{3}$",
      "$4 - 3\\sqrt{3}$",
      "$6 + 3\\sqrt{3}$",
      "$3 - 2\\sqrt{3}$",
      "$6 - 3\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{3^3} - \\sqrt{108} = 3\\sqrt{3} - 6\\sqrt{3} = -3\\sqrt{3}$이고 $\\sqrt{(-3)^2} = 3$이므로 앞부분은 $-\\sqrt{3}$이다.\n뒷부분은 $2\\sqrt{12} = 4\\sqrt{3}$이고 $\\dfrac{1}{\\sqrt{3} + 1} = \\dfrac{\\sqrt{3} - 1}{2}$이므로\n$4\\sqrt{3} \\times \\dfrac{\\sqrt{3} - 1}{2} = 2\\sqrt{3}(\\sqrt{3} - 1) = 6 - 2\\sqrt{3}$이다.\n따라서 전체 식은 $-\\sqrt{3} + (6 - 2\\sqrt{3}) = 6 - 3\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 근호, 나눗셈, 분모의 유리화가 함께 포함된 식을 정확히 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "앞 항을 $-\\sqrt{3}$으로 정리하고 뒷 항의 분모를 유리화해 전개한다.",
    "decisiveStep": "$-\\sqrt{3} + 6 - 2\\sqrt{3} = 6 - 3\\sqrt{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIXED_CALC",
      "templateKey": null,
      "why": "제곱근 혼합 계산"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV",
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "혼합제곱근식"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "근호변형"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분수 제곱근이 자연수가 되는 자연수 n의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근자연수조건",
      "약수합"
    ],
    "content": "$\\sqrt{\\dfrac{75}{n}}$이 자연수가 되도록 하는 모든 자연수 $n$의 값의 합은? [4점]",
    "choices": [
      "$75$",
      "$81$",
      "$90$",
      "$78$",
      "$103$"
    ],
    "answer": "④",
    "solution": "$75 = 3 \\times 5^2$이므로 $\\sqrt{\\dfrac{75}{n}} = \\sqrt{\\dfrac{3 \\times 5^2}{n}}$이 자연수가 되려면 $n$은 $3 \\times k^2$ ($k$는 $5$의 약수) 꼴이어야 한다.\n따라서 $n = 3 \\times 1^2 = 3$ 또는 $n = 3 \\times 5^2 = 75$이다.\n그러므로 모든 자연수 $n$의 값의 합은 $3 + 75 = 78$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{75}{n}$이 제곱수가 되도록 하는 모든 자연수 $n$을 찾아 합산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$75 = 3 \\times 5^2$에서 $\\frac{75}{n}$이 $25$ 또는 $1$이 되게 하는 $n$을 구한다.",
    "decisiveStep": "가능한 자연수 $n$의 합을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIV_SQRT_NATURAL_SUM",
      "templateKey": null,
      "why": "분수 제곱근 자연수 합"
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
            "term": "√(75/n)자연수"
          }
        ],
        "goal": [
          {
            "term": "모든n의합"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근 문자를 이용한 제곱근 표현",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표현",
      "문자변환"
    ],
    "content": "$\\sqrt{2} = a$, $\\sqrt{11} = b$라 할 때, $\\sqrt{13}$을 $a, b$를 사용하여 나타낸 것은? [4점]",
    "choices": [
      "$\\sqrt{a^2 + b^2}$",
      "$\\sqrt{ab}$",
      "$a + b$",
      "$a^2 + b^2$",
      "$\\sqrt{a + b}$"
    ],
    "answer": "①",
    "solution": "$a^2 = 2$, $b^2 = 11$이므로 $13 = 2 + 11 = a^2 + b^2$이다.\n따라서 $\\sqrt{13} = \\sqrt{a^2 + b^2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2=2, b^2=11$을 이용해 $\\sqrt{13}$을 $\\sqrt{a^2+b^2}$으로 나타내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호 안의 $13$을 $a^2 + b^2$으로 바꾼다.",
    "decisiveStep": "$\\sqrt{a^2 + b^2}$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_SUM_IN_ROOT",
      "templateKey": null,
      "why": "제곱근 문자 표현"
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
            "term": "√2=a"
          },
          {
            "term": "√11=b"
          }
        ],
        "goal": [
          {
            "term": "√13표현"
          }
        ],
        "method": [
          {
            "term": "제곱후합"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 네 점의 대소 판별과 안쪽 두 수의 합",
    "category": "제곱근과 실수",
    "tags": [
      "수직선무리수",
      "대소관계"
    ],
    "content": "수직선 위의 네 점 $\\mathrm{A, B, C, D}$가 왼쪽부터 차례로 놓여 있고, 이 네 점이 각각 네 수 $\\sqrt{7} + 2$, $\\sqrt{3} + 2$, $3 - \\sqrt{3}$, $2 - \\sqrt{7}$ 중 하나에 대응할 때, 두 점 $\\mathrm{B}$와 $\\mathrm{C}$에 대응하는 두 수의 합은? [4점]",
    "choices": [
      "$4$",
      "$5 + \\sqrt{3} - \\sqrt{7}$",
      "$5$",
      "$4 - \\sqrt{3} + \\sqrt{7}$",
      "$1 + 2\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "각 수의 범위를 어림하면\n• $2 < \\sqrt{7} < 3 \\implies -1 < 2 - \\sqrt{7} < 0$, $4 < \\sqrt{7} + 2 < 5$\n• $1 < \\sqrt{3} < 2 \\implies 1 < 3 - \\sqrt{3} < 2$, $3 < \\sqrt{3} + 2 < 4$\n따라서 작은 수부터 차례대로 $\\mathrm{A} = 2 - \\sqrt{7}$, $\\mathrm{B} = 3 - \\sqrt{3}$, $\\mathrm{C} = \\sqrt{3} + 2$, $\\mathrm{D} = \\sqrt{7} + 2$이다.\n그러므로 $\\mathrm{B}$와 $\\mathrm{C}$에 대응하는 두 수의 합은 $(3 - \\sqrt{3}) + (\\sqrt{3} + 2) = 5$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "number_line_four_points_ordered",
      "description": "수직선 -2부터 5까지의 눈금 위에 왼쪽부터 차례로 네 점 A, B, C, D가 표시된 그림",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "reason": "눈금 위 임의 무리수 점 A, B, C, D 배치 도판 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 무리수의 대소 순서를 부등호로 정확히 가려낸 뒤 안쪽 두 점 $\\mathrm{B, C}$의 합을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "네 수의 정수 범위를 구해 $\\mathrm{A < B < C < D}$ 순으로 매칭하고 $\\mathrm{B + C}$를 계산한다.",
    "decisiveStep": "$(3 - \\sqrt{3}) + (\\sqrt{3} + 2) = 5$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOUR_SURD_LINE_SUM",
      "templateKey": null,
      "why": "수직선 네 점 대소와 합"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "수직선네점"
          },
          {
            "term": "무리수4개"
          }
        ],
        "goal": [
          {
            "term": "B+C"
          }
        ],
        "method": [
          {
            "term": "무리수어림"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근표 읽기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표",
      "표읽기"
    ],
    "content": "주어진 제곱근표의 일부를 보고 $\\sqrt{5.23}$의 값을 구하면? [3점]$$\\begin{array}{|c|c|c|c|c|c|}\\hline\\text{수} & 0 & 1 & 2 & 3 & \\cdots \\\\\\hline \\vdots & \\vdots & \\vdots & \\vdots & \\vdots & \\vdots \\\\ 5.1 & 2.258 & 2.261 & 2.263 & 2.265 & \\cdots \\\\ 5.2 & 2.280 & 2.283 & 2.285 & 2.287 & \\cdots \\\\ 5.3 & 2.302 & 2.304 & 2.307 & 2.309 & \\cdots \\\\\\hline\\end{array}$$",
    "choices": [
      "$2.285$",
      "$2.265$",
      "$2.307$",
      "$2.309$",
      "$2.287$"
    ],
    "answer": "⑤",
    "solution": "표에서 $5.2$의 가로줄과 $3$의 세로줄이 만나는 값을 읽으면 $2.287$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표에서 $5.2$행과 $3$열의 교차 값을 바르게 읽는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "가로줄 $5.2$와 세로줄 $3$이 만나는 칸의 수를 읽는다.",
    "decisiveStep": "$\\sqrt{5.23} = 2.287$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_READ",
      "templateKey": null,
      "why": "제곱근표 읽기"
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
            "term": "제곱근표"
          }
        ],
        "goal": [
          {
            "term": "√5.23값"
          }
        ],
        "method": [
          {
            "term": "행열읽기"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 차가 최대 정수가 되는 자연수 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근최대정수",
      "자연수조건"
    ],
    "content": "두 자연수 $a, b$에 대하여 $\\sqrt{256 - a} - \\sqrt{49 + b}$가 가장 큰 정수 $c$가 되도록 할 때, $2a + b - c$의 값은? [5점]",
    "choices": [
      "$62$",
      "$70$",
      "$77$",
      "$84$",
      "$54$"
    ],
    "answer": "②",
    "solution": "$a, b$가 자연수이므로 $256 - a < 256 = 16^2$이고 $49 + b > 49 = 7^2$이다.\n$\\sqrt{256 - a} - \\sqrt{49 + b}$가 가장 큰 정수가 되려면 $\\sqrt{256 - a}$는 가능한 한 큰 정수, $\\sqrt{49 + b}$는 가능한 한 작은 정수가 되어야 한다.\n• $256 - a = 15^2 = 225 \\implies a = 31$ (최대 정수 $15$)\n• $49 + b = 8^2 = 64 \\implies b = 15$ (최소 정수 $8$)\n따라서 $c = 15 - 8 = 7$이고, $2a + b - c = 2(31) + 15 - 7 = 70$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{256-a}$의 최대 정수와 $\\sqrt{49+b}$의 최소 정수를 각각 찾아 $2a+b-c$를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$256-a = 15^2$과 $49+b = 8^2$에서 자연수 $a, b$와 최댓값 $c$를 구한다.",
    "decisiveStep": "$a=31, b=15, c=7$에서 $2a+b-c = 70$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DIFF_MAX_INT",
      "templateKey": null,
      "why": "제곱근 차 최대 정수"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT"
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
            "term": "자연수a,b"
          },
          {
            "term": "√(256-a)-√(49+b)최대정수"
          }
        ],
        "goal": [
          {
            "term": "2a+b-c"
          }
        ],
        "method": [
          {
            "term": "제곱수최대최소"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되는 일차항 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "일차항"
    ],
    "content": "$x^2 + \\square + 64$가 완전제곱식이 될 때, $\\square$ 안에 알맞은 식은? [3점]",
    "choices": [
      "$16x$",
      "$8x$",
      "$\\pm 8x$",
      "$\\pm 16x$",
      "$\\pm 32x$"
    ],
    "answer": "④",
    "solution": "$x^2 + \\square + 64 = (x \\pm 8)^2 = x^2 \\pm 16x + 64$이므로 $\\square = \\pm 16x$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2 + \\square + 64$에서 양·음의 일차항 $\\pm 16x$를 모두 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(x \\pm 8)^2$을 전개하여 일차항을 구한다.",
    "decisiveStep": "$\\pm 16x$를 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQUARE_MID",
      "templateKey": null,
      "why": "완전제곱식 일차항"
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
            "term": "x^2+□+64"
          }
        ],
        "goal": [
          {
            "term": "□안의식"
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
    "conceptClusterKey": "특정 일차식을 인수로 갖지 않는 식 찾기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "인수판별"
    ],
    "content": "다음 식을 인수분해했을 때, $x - 4$를 인수로 갖고 있지 **않은** 것은? [4점]",
    "choices": [
      "$3x^2 - 12x$",
      "$6x^2 - 19x + 15$",
      "$x^2 - 8x + 16$",
      "$x^2 - 3x - 4$",
      "$2x^2 - 5x - 12$"
    ],
    "answer": "②",
    "solution": "• $3x^2 - 12x = 3x(x - 4)$\n• $x^2 - 8x + 16 = (x - 4)^2$\n• $x^2 - 3x - 4 = (x - 4)(x + 1)$\n• $2x^2 - 5x - 12 = (2x + 3)(x - 4)$\n• $6x^2 - 19x + 15 = (2x - 3)(3x - 5)$이므로 $x - 4$를 인수로 갖지 않는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 이차식을 각각 인수분해해 $x - 4$를 인수로 갖지 않는 식을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 식을 인수분해하거나 $x = 4$를 대입해 $0$이 되지 않는 식을 찾는다.",
    "decisiveStep": "$6x^2 - 19x + 15 = (2x-3)(3x-5)$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_NOT_CONTAIN",
      "templateKey": null,
      "why": "특정 인수 미포함 식"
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
            "term": "이차식5개"
          }
        ],
        "goal": [
          {
            "term": "x-4미포함식"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "정사각형 넓이 다항식으로 둘레 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "도형응용"
    ],
    "content": "정사각형 모양의 공원의 넓이가 $64a^2 + 80ab + 25b^2$일 때, 이 공원의 둘레의 길이는? (단, $a > 0, b > 0$) [4점]",
    "choices": [
      "$8a + 5b$",
      "$16a + 10b$",
      "$32a + 20b$",
      "$24a + 15b$",
      "$32a + 10b$"
    ],
    "answer": "③",
    "solution": "$64a^2 + 80ab + 25b^2 = (8a + 5b)^2$이고 $a > 0, b > 0$이므로\n정사각형의 한 변의 길이는 $8a + 5b$이다.\n따라서 둘레의 길이는 $4(8a + 5b) = 32a + 20b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식으로 인수분해하여 한 변의 길이를 구한 뒤 $4$배로 둘레를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(8a + 5b)^2$으로 인수분해해 한 변을 구하고 $4$를 곱한다.",
    "decisiveStep": "$4(8a + 5b) = 32a + 20b$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQUARE_AREA_PERIM_POLY",
      "templateKey": null,
      "why": "정사각형 넓이에서 둘레"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_TRINOMIAL"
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
            "term": "정사각형넓이이차식"
          }
        ],
        "goal": [
          {
            "term": "둘레길이"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해 계수 합",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "계수합"
    ],
    "content": "$15x^2 - 14x - 8 = (ax + b)(cx + d)$일 때, $a + b + c + d$의 값은? (단, $a, b, c, d$는 정수이고 $a > 0, c > 0$) [3점]",
    "choices": [
      "$6$",
      "$2$",
      "$4$",
      "$8$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "$15x^2 - 14x - 8 = (3x - 4)(5x + 2)$이므로 $a+b+c+d = 3 + (-4) + 5 + 2 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $15$인 이차식을 인수분해하여 네 정수의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(3x - 4)(5x + 2)$로 인수분해한 뒤 각 계수를 더한다.",
    "decisiveStep": "$3 - 4 + 5 + 2 = 6$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_COEFF_SUM",
      "templateKey": null,
      "why": "인수분해 계수 합"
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
            "term": "15x^2-14x-8"
          }
        ],
        "goal": [
          {
            "term": "a+b+c+d"
          }
        ],
        "method": [
          {
            "term": "대각선인수분해"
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
    "conceptClusterKey": "합차 공식을 이용한 액자 테두리 넓이",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "수의계산"
    ],
    "content": "다음 그림과 같이 한 변의 길이가 $106\\,\\text{cm}$인 큰 정사각형에서 한 변의 길이가 $94\\,\\text{cm}$인 작은 정사각형을 제외한 테두리 부분의 넓이를 인수분해 공식을 이용하여 구하면? (단위: $\\text{cm}^2$) [4점]",
    "choices": [
      "$2200$",
      "$2360$",
      "$2400$",
      "$2440$",
      "$2600$"
    ],
    "answer": "③",
    "solution": "$106^2 - 94^2 = (106 + 94)(106 - 94) = 200 \\times 12 = 2400\\,\\text{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "square_frame_border",
      "description": "한 변이 106 cm인 큰 정사각형 내부에서 한 변이 94 cm인 작은 정사각형을 제외한 액자 테두리 색칠 도형",
      "labels": [
        "106 cm",
        "94 cm"
      ],
      "reason": "정사각형 액자 테두리 색칠 도형 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형 넓이의 차를 합차 공식으로 암산 가능하게 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$106^2 - 94^2 = (106+94)(106-94)$로 계산한다.",
    "decisiveStep": "$200 \\times 12 = 2400$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FRAME_DIFF_SQ",
      "templateKey": null,
      "why": "액자 넓이 합차 공식"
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
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "큰정사각형106"
          },
          {
            "term": "작은정사각형94"
          }
        ],
        "goal": [
          {
            "term": "테두리넓이"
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
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "유리화 후 항이 4개인 식의 인수분해를 이용한 식의 값",
    "category": "인수분해",
    "tags": [
      "항이4개인식",
      "분모의유리화"
    ],
    "content": "$x = \\dfrac{2}{\\sqrt{7} - \\sqrt{5}}$, $y = \\dfrac{2}{\\sqrt{7} + \\sqrt{5}}$일 때, 인수분해 공식을 이용하여 $x^2 - y^2 - 4x + 4y$의 값을 구하면? [4점]",
    "choices": [
      "$4\\sqrt{35} + 8\\sqrt{5}$",
      "$2\\sqrt{35} - 4\\sqrt{5}$",
      "$4\\sqrt{35} - 4\\sqrt{5}$",
      "$8\\sqrt{35} - 8\\sqrt{5}$",
      "$4\\sqrt{35} - 8\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "분모를 각각 유리화하면\n$x = \\dfrac{2(\\sqrt{7} + \\sqrt{5})}{7 - 5} = \\sqrt{7} + \\sqrt{5}$, $y = \\dfrac{2(\\sqrt{7} - \\sqrt{5})}{7 - 5} = \\sqrt{7} - \\sqrt{5}$이다.\n주어진 식을 인수분해하면\n$x^2 - y^2 - 4x + 4y = (x - y)(x + y) - 4(x - y) = (x - y)(x + y - 4)$이다.\n$x - y = 2\\sqrt{5}$, $x + y = 2\\sqrt{7}$을 대입하면\n$2\\sqrt{5}(2\\sqrt{7} - 4) = 4\\sqrt{35} - 8\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화한 뒤 $x^2-y^2-4x+4y$를 $(x-y)(x+y-4)$로 인수분해해 대입하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$x, y$를 유리화하고 $x^2 - y^2 - 4(x-y) = (x-y)(x+y-4)$로 묶어 대입한다.",
    "decisiveStep": "$2\\sqrt{5}(2\\sqrt{7} - 4) = 4\\sqrt{35} - 8\\sqrt{5}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_GROUP_FACTOR",
      "templateKey": null,
      "why": "유리화 후 4항 인수분해"
    },
    "crossConceptKeys": [
      "CC_GROUPING_FACTORIZATION",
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
            "term": "켤레분수x,y"
          }
        ],
        "goal": [
          {
            "term": "x^2-y^2-4x+4y"
          }
        ],
        "method": [
          {
            "term": "유리화"
          },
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
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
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
    "conceptClusterKey": "전개 후 상수항을 더해 다시 인수분해하기",
    "category": "인수분해",
    "tags": [
      "전개후인수분해",
      "두인수의합"
    ],
    "content": "다항식 $(x + 7)(x - 10) + 30$을 인수분해하였을 때, 두 일차식의 합은? [4점]",
    "choices": [
      "$2x - 3$",
      "$2x + 3$",
      "$2x - 17$",
      "$2x + 1$",
      "$2x - 5$"
    ],
    "answer": "①",
    "solution": "$(x + 7)(x - 10) + 30 = x^2 - 3x - 70 + 30 = x^2 - 3x - 40 = (x - 8)(x + 5)$이다.\n따라서 두 일차식의 합은 $(x - 8) + (x + 5) = 2x - 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개하여 상수항을 합친 뒤 다시 두 일차식의 곱으로 인수분해해 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "식을 전개해 이차식을 정리한 뒤 인수분해하여 두 일차식을 더한다.",
    "decisiveStep": "두 일차식의 합 $2x - 3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_RE_FACTOR_SUM",
      "templateKey": null,
      "why": "전개 후 재인수분해"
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
            "term": "(x+7)(x-10)+30"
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
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "비례식 조건을 이용한 무리수의 소수 부분 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "비례식",
      "정수부분소수부분"
    ],
    "content": "$\\dfrac{a + 5b}{a - 5b} = 2$일 때, $10 - \\sqrt{\\dfrac{a - 113b}{b - a}}$의 소수 부분은? (단, $b \\ne 0$, $a \\ne b$, $a \\ne 5b$) [5점]",
    "choices": [
      "$3 - \\sqrt{7}$",
      "$\\sqrt{7} - 2$",
      "$2 - \\sqrt{7}$",
      "$4 - \\sqrt{7}$",
      "$\\sqrt{7} - 3$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{a + 5b}{a - 5b} = 2$에서 $a + 5b = 2(a - 5b) = 2a - 10b$이므로 $a = 15b$이다.\n$a = 15b$를 근호 안에 대입하면\n$\\dfrac{a - 113b}{b - a} = \\dfrac{15b - 113b}{b - 15b} = \\dfrac{-98b}{-14b} = 7$이다.\n따라서 주어진 수는 $10 - \\sqrt{7}$이다.\n$2 < \\sqrt{7} < 3$이므로 $-3 < -\\sqrt{7} < -2$, 즉 $7 < 10 - \\sqrt{7} < 8$이다.\n그러므로 $10 - \\sqrt{7}$의 정수 부분은 $7$, 소수 부분은 $(10 - \\sqrt{7}) - 7 = 3 - \\sqrt{7}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 방정식에서 $a = 15b$를 구해 근호 안의 값을 $7$로 정리한 뒤 $10 - \\sqrt{7}$의 소수 부분을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a = 15b$를 대입해 $\\sqrt{7}$을 얻고 $7 < 10 - \\sqrt{7} < 8$임을 이용해 소수 부분을 구한다.",
    "decisiveStep": "$(10 - \\sqrt{7}) - 7 = 3 - \\sqrt{7}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIO_SURD_FRAC_PART",
      "templateKey": null,
      "why": "비례식과 소수 부분"
    },
    "crossConceptKeys": [
      "CC_INTEGER_FRACTIONAL_PART",
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(a+5b)/(a-5b)=2"
          }
        ],
        "goal": [
          {
            "term": "소수부분"
          }
        ],
        "method": [
          {
            "term": "비례식치환"
          },
          {
            "term": "정수소수부분"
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
