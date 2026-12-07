/* 2016학년도 왕의중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "16_왕의중_1학기_중간_중3_유사2";
window.examDisplayTitle = "16_왕의중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "16_왕의중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/16_왕의중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 25,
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
    "conceptClusterKey": "제곱근과 순환소수 개념 참인 명제 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "순환소수제곱근"
    ],
    "content": "다음 설명 중 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{64}$의 음의 제곱근은 $-8$이다.",
      "$-16$의 제곱근은 $-\\dfrac{16}{4}$이다.",
      "모든 실수의 제곱근은 $2$개이다.",
      "$2.\\dot{7}$의 음의 제곱근은 $-\\dfrac{5}{3}$이다.",
      "$\\sqrt{13}$은 $13$의 제곱근이 아니다."
    ],
    "answer": "④",
    "solution": "• $2.\\dot{7} = \\dfrac{27 - 2}{9} = \\dfrac{25}{9}$이므로 음의 제곱근은 $-\\sqrt{\\dfrac{25}{9}} = -\\dfrac{5}{3}$이다. (참)\n• $\\sqrt{64} = 8$이므로 음의 제곱근은 $-\\sqrt{8} = -2\\sqrt{2}$이다.\n• 음수 $-16$의 제곱근은 없다.\n• $0$의 제곱근은 $1$개($0$)이고 음수의 제곱근은 없다.\n• $\\sqrt{13}$은 $13$의 양의 제곱근이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수를 분수로 고쳐 제곱근을 구하고 $\\sqrt{64}$의 제곱근과 $0$의 제곱근 개수를 구별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2.\\dot{7} = \\frac{25}{9}$로 변환해 음의 제곱근 $-\\frac{5}{3}$을 확인한다.",
    "decisiveStep": "$2.\\dot{7} = \\frac{25}{9}$의 음의 제곱근이 $-\\frac{5}{3}$임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_MEANING_TF",
      "templateKey": null,
      "why": "제곱근 참인 명제"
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
            "term": "순환소수분수변환"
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
    "conceptClusterKey": "닮음비가 주어진 두 정사각형의 한 변의 길이",
    "category": "제곱근과 실수",
    "tags": [
      "닮음비",
      "정사각형넓이"
    ],
    "content": "닮음비가 $1 : 3$인 두 닮은 정사각형에서 큰 정사각형의 넓이가 $72\\,\\text{cm}^2$일 때, 작은 정사각형의 한 변의 길이는? [4점]",
    "choices": [
      "$6\\sqrt{2}\\,\\text{cm}$",
      "$4\\sqrt{2}\\,\\text{cm}$",
      "$3\\sqrt{2}\\,\\text{cm}$",
      "$2\\sqrt{2}\\,\\text{cm}$",
      "$\\sqrt{2}\\,\\text{cm}$"
    ],
    "answer": "④",
    "solution": "큰 정사각형의 넓이가 $72\\,\\text{cm}^2$이므로 한 변의 길이는 $\\sqrt{72} = 6\\sqrt{2}\\,\\text{cm}$이다.\n닮음비가 $1 : 3$이므로 작은 정사각형의 한 변의 길이는 $6\\sqrt{2} \\div 3 = 2\\sqrt{2}\\,\\text{cm}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 정사각형의 넓이로부터 한 변을 구하고 닮음비 $1:3$으로 축소하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{72} = 6\\sqrt{2}$를 구한 뒤 $3$으로 나눈다.",
    "decisiveStep": "$6\\sqrt{2} \\div 3 = 2\\sqrt{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SIMILAR_SQ_SIDE",
      "templateKey": null,
      "why": "닮은 정사각형 변 길이"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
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
            "term": "닮음비1:3"
          },
          {
            "term": "큰정사각형넓이72"
          }
        ],
        "goal": [
          {
            "term": "작은정사각형한변"
          }
        ],
        "method": [
          {
            "term": "제곱근과닮음비"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분수 제곱근의 나눗셈",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "분수나눗셈"
    ],
    "content": "$\\sqrt{\\left(\\dfrac{1}{8}\\right)^2} \\div \\left(-\\sqrt{\\dfrac{5}{8}}\\right)^2$을 계산하면? [3점]",
    "choices": [
      "$5$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{8}$",
      "$-\\dfrac{1}{5}$",
      "$-\\dfrac{1}{4}$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{\\left(\\dfrac{1}{8}\\right)^2} = \\dfrac{1}{8}$, $\\left(-\\sqrt{\\dfrac{5}{8}}\\right)^2 = \\dfrac{5}{8}$이므로\n$\\dfrac{1}{8} \\div \\dfrac{5}{8} = \\dfrac{1}{8} \\times \\dfrac{8}{5} = \\dfrac{1}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수의 제곱과 음수의 제곱근 제곱 성질을 이용해 나눗셈을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 항을 유리수 $\\frac{1}{8}, \\frac{5}{8}$로 간단히 하여 나눈다.",
    "decisiveStep": "$\\frac{1}{8} \\div \\frac{5}{8} = \\frac{1}{5}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_PROP_CALC",
      "templateKey": null,
      "why": "제곱근 성질 나눗셈"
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
            "term": "분수제곱근나눗셈"
          }
        ],
        "goal": [
          {
            "term": "계산결과"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "제곱근 부호 조건과 합의 제곱근 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "부호판별"
    ],
    "content": "$\\sqrt{a^2} = -a$, $-\\sqrt{(-b)^2} = b$이고 $a, b$가 $0$이 아닌 실수일 때, $\\sqrt{(-6a)^2} - \\sqrt{(a + b)^2} + \\sqrt{25b^2}$을 간단히 하면? [5점]",
    "choices": [
      "$-7a - 6b$",
      "$-5a - 6b$",
      "$-5a - 4b$",
      "$5a + 4b$",
      "$-7a - 4b$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{a^2} = -a$ ($a \\ne 0$)이므로 $a < 0$이고,\n$-\\sqrt{(-b)^2} = b$ ($b \\ne 0$)에서 $\\sqrt{b^2} = -b$이므로 $b < 0$이다.\n따라서 $-6a > 0$, $a + b < 0$, $5b < 0$이므로\n$\\sqrt{(-6a)^2} = -6a$, $\\sqrt{(a + b)^2} = -(a + b) = -a - b$, $\\sqrt{25b^2} = -5b$이다.\n모두 대입하면 $(-6a) - (-a - b) + (-5b) = -6a + a + b - 5b = -5a - 4b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 조건에서 $a < 0, b < 0$을 추론한 뒤 $a + b < 0$의 부호까지 판별해 식을 정리하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a < 0, b < 0$으로부터 $a + b < 0$임을 판정하여 세 절댓값을 모두 부호 반전한다.",
    "decisiveStep": "$(-6a) - (-a - b) - 5b = -5a - 4b$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TWO_VAR_SIGN",
      "templateKey": null,
      "why": "부호 조건과 합의 제곱근"
    },
    "crossConceptKeys": [
      "CC_SQUARE_OF_SQUARE_ROOT"
    ],
    "conditionKeys": [
      "COND_SIGN_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "√a^2=-a"
          },
          {
            "term": "-√((-b)^2)=b"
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
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "a>1일 때 가장 큰 수 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "범위비교"
    ],
    "content": "$a > 1$일 때, 다음 중 크기가 가장 <strong>큰</strong> 것은? [4점]",
    "choices": [
      "$a$",
      "$\\sqrt{a}$",
      "$\\dfrac{1}{a}$",
      "$\\dfrac{1}{\\sqrt{a}}$",
      "$\\sqrt{\\dfrac{1}{a^3}}$"
    ],
    "answer": "①",
    "solution": "모든 $a > 1$에서 $1 < \\sqrt{a} < a$이다. 양수의 역수를 취하면 $0 < \\dfrac{1}{a} < \\dfrac{1}{\\sqrt{a}} < 1$이다.\n또한 $a^3 > a^2$이므로 $\\sqrt{\\dfrac{1}{a^3}} < \\sqrt{\\dfrac{1}{a^2}} = \\dfrac{1}{a}$이다.\n따라서 가장 큰 것은 $a$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a > 1$ 범위에서 $a$, $\\sqrt{a}$ 및 그 역수들의 크기를 비교해 최댓값을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a > 1$일 때 $\\frac{1}{a} < \\frac{1}{\\sqrt{a}} < 1 < \\sqrt{a} < a$임을 비교한다.",
    "decisiveStep": "가장 큰 값이 $a$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_VAR_POWER_MAX",
      "templateKey": null,
      "why": "범위 내 최댓값"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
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
            "term": "a>1"
          },
          {
            "term": "다섯개식"
          }
        ],
        "goal": [
          {
            "term": "가장큰것"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "실수의 대소 관계 옳은 것 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "무리수비교"
    ],
    "content": "다음 중 옳은 것은? [3점]",
    "choices": [
      "$\\sqrt{\\dfrac{4}{5}} > \\sqrt{\\dfrac{5}{6}}$",
      "$6 > \\sqrt{35}$",
      "$0 < \\sqrt{5} - 3$",
      "$\\sqrt{7} + \\sqrt{3} > 4 + \\sqrt{7}$",
      "$\\sqrt{6} - 1 > 2$"
    ],
    "answer": "②",
    "solution": "• $6 = \\sqrt{36} > \\sqrt{35}$ (참)\n• $\\dfrac{4}{5} = \\dfrac{24}{30} < \\dfrac{25}{30} = \\dfrac{5}{6}$이므로 $\\sqrt{\\dfrac{4}{5}} < \\sqrt{\\dfrac{5}{6}}$\n• $\\sqrt{5} < \\sqrt{9} = 3 \\implies \\sqrt{5} - 3 < 0$\n• $\\sqrt{3} < 4 \\implies \\sqrt{7} + \\sqrt{3} < 4 + \\sqrt{7}$\n• $\\sqrt{6} < 3 \\implies \\sqrt{6} - 1 < 2$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 통분과 제곱수 비교로 부등식의 참·거짓을 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "정수를 근호 안으로 넣고 분수를 통분하여 크기를 비교한다.",
    "decisiveStep": "$6 = \\sqrt{36} > \\sqrt{35}$만 참임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_ORDER_TF",
      "templateKey": null,
      "why": "대소 관계 판별"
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
    "conceptClusterKey": "무리수 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "무리수개수",
      "실수분류"
    ],
    "content": "다음 수 중 무리수는 모두 몇 개인가? [4점]<div class='box'>$(-\\sqrt{11})^2,\\quad 5 - \\pi,\\quad -\\dfrac{\\sqrt{7}}{4},\\quad 3.\\dot{2},\\quad \\sqrt{0.064}$</div>",
    "choices": [
      "$5$개",
      "$3$개",
      "$2$개",
      "$1$개",
      "$0$개"
    ],
    "answer": "②",
    "solution": "$(-\\sqrt{11})^2 = 11$, $3.\\dot{2}$(순환소수)는 유리수이다.\n반면 $5 - \\pi$, $-\\dfrac{\\sqrt{7}}{4}$, $\\sqrt{0.064} = \\sqrt{\\dfrac{64}{1000}} = \\dfrac{4\\sqrt{10}}{50}$은 모두 무리수이므로 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{0.064}$처럼 소수점 아래 자리가 홀수 개인 제곱근이 무리수임을 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "소수점 아래 자리가 $3$자리인 $\\sqrt{0.064}$가 유리수가 아님을 확인한다.",
    "decisiveStep": "$5-\\pi, -\\frac{\\sqrt{7}}{4}, \\sqrt{0.064}$의 $3$개가 무리수임을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_COUNT",
      "templateKey": null,
      "why": "무리수 개수 세기"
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
            "term": "무리수개수"
          }
        ],
        "method": [
          {
            "term": "소수자리판별"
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
    "subUnitKey": "M3-01-REAL_NUMBER_LINE",
    "conceptClusterKey": "수직선 위의 무리수 점 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "수직선무리수",
      "무리수어림"
    ],
    "content": "수직선 위의 정수 점들 사이에 다섯 점 $\\mathrm{A, B, C, D, E}$가 차례로 놓여 있을 때($\\mathrm{A}$는 $-1$과 $0$ 사이, $\\mathrm{B}$는 $0$과 $1$ 사이, $\\mathrm{C}$는 $1$과 $2$ 사이, $\\mathrm{D}$는 $2$와 $3$ 사이, $\\mathrm{E}$는 $3$과 $4$ 사이), $3-\\sqrt5$와 같은 두 연속 정수 사이에 놓인 점은? [3점]",
    "choices": [
      "점 $\\mathrm{B}$",
      "점 $\\mathrm{A}$",
      "점 $\\mathrm{C}$",
      "점 $\\mathrm{D}$",
      "점 $\\mathrm{E}$"
    ],
    "answer": "①",
    "solution": "$2 < \\sqrt{5} < 3$이므로 $-3 < -\\sqrt{5} < -2$, 즉 $0 < 3 - \\sqrt{5} < 1$이다.\n따라서 $0$과 $1$ 사이에 있는 점 $\\mathrm{B}$에 대응한다.",
    "questionPlan": {
      "status": "COMPOSED",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/16_왕의중_1학기_중간_중3_유사2/q8-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "capability": "number-line-figure-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/16_왕의중_1학기_중간_중3_유사2/q8-solution.plan.json"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3 - \\sqrt{5}$의 정수 범위를 부등식으로 어림해 수직선 위 해당 구간의 점을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2 < \\sqrt{5} < 3$에서 $0 < 3 - \\sqrt{5} < 1$임을 구한다.",
    "decisiveStep": "$0$과 $1$ 사이인 점 $\\mathrm{B}$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POINT_ON_LINE_ESTIMATE",
      "templateKey": null,
      "why": "수직선 위 점 어림"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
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
            "term": "수직선다섯점"
          },
          {
            "term": "3-√5"
          }
        ],
        "goal": [
          {
            "term": "대응점"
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
    "hold": "",
    "image": "assets/images/16_왕의중_1학기_중간_중3_유사2/q8-problem.svg",
    "imageAlt": "수직선에서 점 A, B, C, D, E가 왼쪽부터 차례로 놓인다. 점 A는 마이너스 1과 0 사이, 점 B는 0과 1 사이이며, 오른쪽의 각 점도 연속한 두 정수 사이에 하나씩 있다.",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "solutionImage": "assets/images/16_왕의중_1학기_중간_중3_유사2/q8-solution.svg",
    "solutionImageAlt": "수직선에서 0과 1은 열린 끝점이고, 그 사이 구간에 문제의 수와 점 B가 들어간다."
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
    "subUnitKey": "M3-01-REAL_NUMBER_LINE",
    "conceptClusterKey": "모눈종이 위 정사각형과 수직선 교점 판별",
    "category": "제곱근과 실수",
    "tags": [
      "수직선무리수",
      "정사각형"
    ],
    "content": "모눈 한 칸이 한 변의 길이가 $1$인 정사각형인 모눈종이 위의 수직선에서, 점 $\\mathrm{A}(-2)$를 꼭짓점으로 하고 가로 $3$, 세로 $1$인 직각삼각형의 빗변을 한 변으로 하는 정사각형 $\\mathrm{ABCD}$가 있다. 점 $\\mathrm{A}$를 중심으로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AE}}$가 되도록 점 $\\mathrm{A}$의 왼쪽에 점 $\\mathrm{E}$를, $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AF}}$가 되도록 점 $\\mathrm{A}$의 오른쪽에 점 $\\mathrm{F}$를 잡을 때, 점 $E,F$가 모두 수직선 위에 있을 때, 다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "점 $\\mathrm{E}$에 대응하는 수는 $-\\sqrt{10}$이다.",
      "$\\square\\mathrm{ABCD}$의 넓이는 $10$이다.",
      "$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AB}}$이다.",
      "$\\overline{\\mathrm{AF}} = \\overline{\\mathrm{AE}} = \\sqrt{10}$이다.",
      "점 $\\mathrm{F}$에 대응하는 수는 $-2 + \\sqrt{10}$이다."
    ],
    "answer": "①",
    "solution": "정사각형 $\\mathrm{ABCD}$의 한 변의 길이는 $\\sqrt{3^2 + 1^2} = \\sqrt{10}$이므로 넓이는 $10$이고, $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{AE}} = \\sqrt{10}$이다.\n점 $\\mathrm{A}(-2)$의 왼쪽에 점 $\\mathrm{E}$, 오른쪽에 점 $\\mathrm{F}$가 있으므로 $\\mathrm{E} = -2 - \\sqrt{10}$, $\\mathrm{F} = -2 + \\sqrt{10}$이다.\n따라서 점 $\\mathrm{E}$에 대응하는 수가 $-\\sqrt{10}$이라는 설명은 옳지 않다.",
    "questionPlan": {
      "status": "COMPOSED",
      "capability": "construction-spike-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/16_왕의중_1학기_중간_중3_유사2/q9-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "capability": "number-line-figure-v1",
      "planPath": "archive/tools/geometry-equation/production/plans/16_왕의중_1학기_중간_중3_유사2/q9-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준점이 원점이 아닌 $\\mathrm{A}(-2)$인 정사각형의 한 변 길이·넓이·좌우 수직선 좌표를 종합 판별하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "한 변 길이 $\\sqrt{10}$과 중심 좌표 $-2$를 결합해 $\\mathrm{E} = -2 - \\sqrt{10}, \\mathrm{F} = -2 + \\sqrt{10}$을 확인한다.",
    "decisiveStep": "점 $\\mathrm{E}$의 좌표가 $-\\sqrt{10}$이 아니라 $-2 - \\sqrt{10}$임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_CIRCLE_NUM_LINE",
      "templateKey": null,
      "why": "정사각형 수직선 판별"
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
            "term": "기준점A(-2)"
          },
          {
            "term": "한변√10정사각형"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "수직선좌표"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/16_왕의중_1학기_중간_중3_유사2/q9-problem.svg",
    "imageAlt": "수직선에는 점 A의 위치 마이너스 2와 그 왼쪽의 점 E, 오른쪽의 점 F를 표시한다. 기울어진 정사각형에서 A가 중심인 원이 수직선의 E와 F에서 만난다.",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "solutionImage": "assets/images/16_왕의중_1학기_중간_중3_유사2/q9-solution.svg",
    "solutionImageAlt": "중심점 A에서 왼쪽 점 E와 오른쪽 점 F까지 반지름만큼 이동한 위치와 각각의 수를 표시한다."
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
    "conceptClusterKey": "제곱근의 성질을 이용한 곱셈과 나눗셈",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "곱셈나눗셈"
    ],
    "content": "$\\sqrt{\\dfrac{9}{25}} \\times \\sqrt{(-5)^2} \\div \\left(-\\sqrt{\\dfrac{1}{3}}\\right)^2$을 계산하면? [4점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$6$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{\\dfrac{9}{25}} = \\dfrac{3}{5}$, $\\sqrt{(-5)^2} = 5$, $\\left(-\\sqrt{\\dfrac{1}{3}}\\right)^2 = \\dfrac{1}{3}$이므로\n$\\dfrac{3}{5} \\times 5 \\div \\dfrac{1}{3} = 3 \\times 3 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 성질로 각 항을 유리수로 바꾼 뒤 곱셈과 나눗셈을 순서대로 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 항을 $\\frac{3}{5}, 5, \\frac{1}{3}$로 고쳐 역수의 곱으로 계산한다.",
    "decisiveStep": "$3 \\div \\frac{1}{3} = 9$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_PROP_CALC",
      "templateKey": null,
      "why": "제곱근 성질 곱나눗셈"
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
            "term": "제곱근곱나눗셈"
          }
        ],
        "goal": [
          {
            "term": "계산결과"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 나눗셈과 유리화 값 비교",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "값비교"
    ],
    "content": "다음 등식 중 옳지 않은 것은? [4점]",
    "choices": [
      "$\\dfrac{18}{\\sqrt{12}}=3\\sqrt{3}$",
      "$\\dfrac{9}{\\sqrt{3}}=3\\sqrt{3}$",
      "$\\sqrt{27}=3\\sqrt{3}$",
      "$\\dfrac{15\\sqrt{2}}{\\sqrt{6}}=3\\sqrt{3}$",
      "$\\dfrac{3\\sqrt{15}}{\\sqrt{5}}=3\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "① $\\dfrac{18}{\\sqrt{12}}=\\dfrac{9}{\\sqrt{3}}=3\\sqrt{3}$, ② $\\dfrac{9}{\\sqrt{3}}=3\\sqrt{3}$, ③ $\\sqrt{27}=3\\sqrt{3}$, ⑤ $\\dfrac{3\\sqrt{15}}{\\sqrt{5}}=3\\sqrt{3}$이므로 네 등식은 모두 옳다.\n④의 좌변은 $\\dfrac{15\\sqrt{2}}{\\sqrt{6}}=\\dfrac{15}{\\sqrt{3}}=5\\sqrt{3}$으로 우변과 다르다. 따라서 옳지 않은 등식은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화와 근호 나눗셈을 적용해 $3\\sqrt{3}$과 다른 값 하나를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 식을 모두 $a\\sqrt{3}$ 꼴로 간단히 한다.",
    "decisiveStep": "$\\frac{15\\sqrt{2}}{\\sqrt{6}} = 5\\sqrt{3}$만 다름을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_VALUE_DIFF",
      "templateKey": null,
      "why": "유리화 값 비교"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR",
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
            "term": "다섯개분수제곱근"
          }
        ],
        "goal": [
          {
            "term": "다른값"
          }
        ],
        "method": [
          {
            "term": "유리화와약분"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 혼합 계산 정오 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근혼합계산",
      "정오판별"
    ],
    "content": "다음 중 제곱근의 계산이 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{27} + 2\\sqrt{2} = 3\\sqrt{29}$",
      "$(\\sqrt{14} - 2\\sqrt{3})\\sqrt{7} = 7\\sqrt{2} - 2\\sqrt{21}$",
      "$\\sqrt{24} \\div \\sqrt{4} + 3\\sqrt{6} \\times \\sqrt{2} = 7\\sqrt{3}$",
      "$\\sqrt{\\dfrac{6}{25}} + \\sqrt{24} - \\dfrac{3\\sqrt{2}}{\\sqrt{3}} = \\dfrac{7\\sqrt{6}}{5}$",
      "$\\dfrac{3\\sqrt{2} + \\sqrt{5}}{2\\sqrt{2} - \\sqrt{5}} = 17 + 5\\sqrt{10}$"
    ],
    "answer": "②",
    "solution": "• $(\\sqrt{14} - 2\\sqrt{3})\\sqrt{7} = \\sqrt{98} - 2\\sqrt{21} = 7\\sqrt{2} - 2\\sqrt{21}$ (참)\n• $\\sqrt{27} + 2\\sqrt{2} = 3\\sqrt{3} + 2\\sqrt{2}$ (동류항 아님)\n• $\\sqrt{24} \\div \\sqrt{4} + 3\\sqrt{6} \\times \\sqrt{2} = \\sqrt{6} + 6\\sqrt{3}$\n• $\\dfrac{\\sqrt{6}}{5} + 2\\sqrt{6} - \\sqrt{6} = \\dfrac{6\\sqrt{6}}{5} \\ne \\dfrac{7\\sqrt{6}}{5}$\n• $\\dfrac{(3\\sqrt{2} + \\sqrt{5})(2\\sqrt{2} + \\sqrt{5})}{8 - 5} = \\dfrac{17 + 5\\sqrt{10}}{3}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙, 동류항 판별, 유리화 계산 중 옳은 식 하나를 고르는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 식을 각각 전개·유리화하여 좌우변이 같은 식을 찾는다.",
    "decisiveStep": "$(\\sqrt{14}-2\\sqrt{3})\\sqrt{7} = 7\\sqrt{2} - 2\\sqrt{21}$만 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_CALC_CORRECT_ONE",
      "templateKey": null,
      "why": "제곱근 계산 판별"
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
            "term": "제곱근등식5개"
          }
        ],
        "goal": [
          {
            "term": "옳은계산"
          }
        ],
        "method": [
          {
            "term": "전개와유리화"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "소수의 제곱근을 두 문자의 곱으로 나타내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "소수제곱근",
      "문자변환"
    ],
    "content": "$a = \\sqrt{2}$, $b = \\sqrt{7}$일 때, $\\sqrt{0.56} = \\square ab$이다. $\\square$ 안에 들어갈 알맞은 수는? [4점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{10}$",
      "$\\dfrac{1}{25}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{0.56} = \\sqrt{\\dfrac{56}{100}} = \\dfrac{\\sqrt{4 \\times 14}}{10} = \\dfrac{2\\sqrt{2}\\sqrt{7}}{10} = \\dfrac{1}{5}ab$이다.\n따라서 $\\square = \\dfrac{1}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0.56 = \\frac{56}{100}$을 기약분수로 약분하거나 $\\frac{2\\sqrt{14}}{10}$으로 꺼내어 $ab$의 계수를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{\\frac{56}{100}} = \\frac{2\\sqrt{14}}{10} = \\frac{1}{5}\\sqrt{2}\\sqrt{7}$로 정리한다.",
    "decisiveStep": "$\\square = \\frac{1}{5}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DEC_SQRT_LETTER",
      "templateKey": null,
      "why": "소수 제곱근 문자 표현"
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
            "term": "a=√2,b=√7"
          },
          {
            "term": "√0.56"
          }
        ],
        "goal": [
          {
            "term": "□안의수"
          }
        ],
        "method": [
          {
            "term": "분수변환근호정리"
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
    "conceptClusterKey": "공통인수 묶기와 인수 판별",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수판별"
    ],
    "content": "다음 중 $5x^2 - 15xy$의 인수가 <strong>아닌</strong> 것은? [3점]",
    "choices": [
      "$1$",
      "$x - 3y$",
      "$5x(x - 3y)$",
      "$5x$",
      "$x + 3y$"
    ],
    "answer": "⑤",
    "solution": "$5x^2 - 15xy = 5x(x - 3y)$이므로 $1$, $5x$, $x - 3y$, $5x(x - 3y)$는 모두 인수이지만 $x + 3y$는 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $5x$로 묶어 낸 식에서 인수가 아닌 일차식을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$5x(x - 3y)$로 인수분해하여 부호가 다른 $x + 3y$를 찾는다.",
    "decisiveStep": "$x + 3y$가 인수가 아님을 확인하는 단계.",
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
      "CC_COMMON_FACTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5x^2-15xy"
          }
        ],
        "goal": [
          {
            "term": "인수가아닌것"
          }
        ],
        "method": [
          {
            "term": "공통인수묶기"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되는 일차항 계수 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$25x^2 + \\square xy + 9y^2$이 완전제곱식이 될 때, $\\square$ 안에 들어갈 수 있는 값을 모두 나타낸 것은? [4점]",
    "choices": [
      "$30$",
      "$-30$",
      "$15$",
      "$\\pm 30$",
      "$\\pm 15$"
    ],
    "answer": "④",
    "solution": "$25x^2 + \\square xy + 9y^2 = (5x \\pm 3y)^2 = 25x^2 \\pm 30xy + 9y^2$이므로 $\\square = \\pm 30$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$25x^2$과 $9y^2$에서 일차항 계수 $\\pm 30$을 모두 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\pm 2 \\times 5 \\times 3 = \\pm 30$으로 양·음 값을 모두 찾는다.",
    "decisiveStep": "$\\pm 30$을 확인하는 단계.",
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
            "term": "25x^2+□xy+9y^2"
          }
        ],
        "goal": [
          {
            "term": "□안의수"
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
    "conceptClusterKey": "연쇄 합차 공식의 지수 역추적",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "지수역추적"
    ],
    "content": "$x^A - 1$을 인수분해하면 $(x - 1)(x + 1)(x^2 + 1)(x^4 + 1)(x^8 + 1)(x^{16} + 1)$일 때, 상수 $A$의 값은? [4점]",
    "choices": [
      "$16$",
      "$24$",
      "$32$",
      "$48$",
      "$64$"
    ],
    "answer": "③",
    "solution": "합차 공식을 앞에서부터 차례로 전개하면\n$(x - 1)(x + 1) = x^2 - 1$,\n$(x^2 - 1)(x^2 + 1) = x^4 - 1$,\n$(x^4 - 1)(x^4 + 1) = x^8 - 1$,\n$(x^8 - 1)(x^8 + 1) = x^{16} - 1$,\n$(x^{16} - 1)(x^{16} + 1) = x^{32} - 1$이므로 $A = 32$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식이 $5$번 연쇄 적용된 인수분해 결과를 거꾸로 전개해 지수 $A$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-1)(x+1)=x^2-1$부터 차례로 합차 공식을 적용한다.",
    "decisiveStep": "$x^{32} - 1$에서 $A = 32$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CHAIN_DIFF_SQ_EXP",
      "templateKey": null,
      "why": "연쇄 합차 공식 지수"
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
            "term": "인수분해연쇄곱"
          }
        ],
        "goal": [
          {
            "term": "지수A"
          }
        ],
        "method": [
          {
            "term": "합차공식전개"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해와 두 일차식의 합",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "두인수의합"
    ],
    "content": "$x$의 계수가 $1$인 두 일차식의 곱이 $x^2 - 11x + 28$일 때, 두 일차식의 합은? [3점]",
    "choices": [
      "$2x + 11$",
      "$2x - 7$",
      "$2x - 4$",
      "$2x - 3$",
      "$2x - 11$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 11x + 28 = (x - 4)(x - 7)$이므로 두 일차식은 $x - 4$와 $x - 7$이다.\n따라서 두 일차식의 합은 $(x - 4) + (x - 7) = 2x - 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2 - 11x + 28$을 인수분해하여 두 일차식의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x - 4)(x - 7)$로 인수분해한 뒤 두 일차식을 더한다.",
    "decisiveStep": "$(x - 4) + (x - 7) = 2x - 11$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_SUM_LINEAR",
      "templateKey": null,
      "why": "두 일차식의 합"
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
            "term": "x^2-11x+28"
          }
        ],
        "goal": [
          {
            "term": "두일차식의합"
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
    "conceptClusterKey": "인수분해 빈칸의 수 다른 하나 찾기",
    "category": "인수분해",
    "tags": [
      "인수분해공식",
      "빈칸채우기"
    ],
    "content": "다음 $\\square$ 안에 들어갈 수가 나머지 넷과 다른 하나는? (단, 각 식 안의 $\\square$에는 같은 수가 들어간다.) [4점]",
    "choices": [
      "$7x^2 - 19x - 6 = (x - 3)(\\square x + 2)$",
      "$16x^2 - 24x + 9 = (4x - \\square)^2$",
      "$9x^2 - 81 = 9(x + \\square)(x - 3)$",
      "$x^2 + 4xy - 21y^2 = (x - \\square y)(x + 7y)$",
      "$6a^2 + 5ab - 6b^2 = (2a + \\square b)(\\square a - 2b)$"
    ],
    "answer": "①",
    "solution": "각 등식의 $\\square$ 안에 들어가는 수를 구하면\n• $16x^2 - 24x + 9 = (4x - 3)^2 \\implies \\square = 3$\n• $9x^2 - 81 = 9(x + 3)(x - 3) \\implies \\square = 3$\n• $x^2 + 4xy - 21y^2 = (x - 3y)(x + 7y) \\implies \\square = 3$\n• $6a^2 + 5ab - 6b^2 = (2a + 3b)(3a - 2b) \\implies \\square = 3$\n반면 $7x^2 - 19x - 6 = (x - 3)(7x + 2)$이므로 $\\square = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 인수분해 등식에서 빈칸에 들어갈 수를 각각 구해 다른 하나를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 등식을 전개하거나 인수분해하여 $\\square$의 값을 구한다.",
    "decisiveStep": "나머지 넷은 $\\square = 3$ 또는 $2$이고 하나만 다름을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_BLANK_DIFF",
      "templateKey": null,
      "why": "인수분해 빈칸 구별"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES",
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
            "term": "인수분해빈칸5개"
          }
        ],
        "goal": [
          {
            "term": "다른□값"
          }
        ],
        "method": [
          {
            "term": "전개계수비교"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수를 이용한 두 다항식의 미정계수 합",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "미정계수"
    ],
    "content": "$x + 2$가 두 다항식 $x^2 y - Ay$, $3x^2 + 4x + B$의 공통인수일 때, $A + B$의 값은? (단, $A, B$는 상수) [4점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$x^2 y - Ay = y(x^2 - A)$가 $x + 2$를 인수로 가지려면 $A = 2^2 = 4$여야 한다. (그러면 $y(x+2)(x-2)$)\n$3x^2 + 4x + B$가 $x + 2$를 인수로 가지므로 $3x^2 + 4x + B = (x + 2)(3x + k)$라 놓으면\n$x$의 계수 $k + 6 = 4 \\implies k = -2$이고, $B = 2 \\times (-2) = -4$이다.\n따라서 $A + B = 4 + (-4) = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $x+2$로부터 합차 공식의 $A$와 이차식의 상수항 $B$를 각각 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2 - A$가 $x+2$를 인수로 가지므로 $A=4$, $(x+2)(3x-2)=3x^2+4x-4$이므로 $B=-4$를 구한다.",
    "decisiveStep": "$A + B = 4 + (-4) = 0$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_TWO_PARAM",
      "templateKey": null,
      "why": "공통인수 미정계수 합"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES",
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
            "term": "공통인수x+2"
          },
          {
            "term": "두다항식"
          }
        ],
        "goal": [
          {
            "term": "A+B"
          }
        ],
        "method": [
          {
            "term": "인수분해역산"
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
    "conceptClusterKey": "치환을 이용한 완전제곱식 인수분해",
    "category": "인수분해",
    "tags": [
      "치환인수분해",
      "완전제곱식"
    ],
    "content": "$(x + 6)^2 - 8(x + 6) + 16 = (ax + b)^2$의 꼴로 인수분해될 때, $a - b$의 값은? (단, $a > 0$) [4점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "$x + 6 = A$로 치환하면\n$A^2 - 8A + 16 = (A - 4)^2 = \\{(x + 6) - 4\\}^2 = (x + 2)^2$이다.\n$a > 0$이므로 $a = 1, b = 2$이고, 따라서 $a - b = 1 - 2 = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 $(x+6)$을 치환하여 완전제곱식으로 인수분해한 뒤 계수를 비교하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x+6=A$로 치환해 $(A-4)^2$으로 묶고 다시 $x$를 대입한다.",
    "decisiveStep": "$a = 1, b = 2$에서 $a - b = -1$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SUB_PERFECT_SQ_FACTOR",
      "templateKey": null,
      "why": "치환 완전제곱식"
    },
    "crossConceptKeys": [
      "CC_SUBSTITUTION_FACTORIZATION",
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
            "term": "(x+6)^2-8(x+6)+16"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "치환인수분해"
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
    "conceptClusterKey": "항이 4개인 식의 인수분해",
    "category": "인수분해",
    "tags": [
      "항이4개인식",
      "합차공식"
    ],
    "content": "$x^2 - y^2 - 2x + 2y$를 인수분해하면? [4점]",
    "choices": [
      "$(x + y)(x - y - 2)$",
      "$(x - y)(x + y + 2)$",
      "$(x - y)(x + y - 2)$",
      "$(x + y)(x - y + 2)$",
      "$(x - y)(x - y - 2)$"
    ],
    "answer": "③",
    "solution": "두 항씩 묶어 합차 공식과 공통인수를 적용하면\n$x^2 - y^2 - 2x + 2y = (x + y)(x - y) - 2(x - y) = (x - y)(x + y - 2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "앞의 두 항을 합차 공식으로, 뒤의 두 항을 $-2$로 묶어 공통인수 $(x-y)$를 뽑아내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+y)(x-y) - 2(x-y)$에서 공통인수 $(x-y)$로 묶는다.",
    "decisiveStep": "$(x - y)(x + y - 2)$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOUR_TERM_GROUP_FACTOR",
      "templateKey": null,
      "why": "항 4개인 식 인수분해"
    },
    "crossConceptKeys": [
      "CC_GROUPING_FACTORIZATION",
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
            "term": "x^2-y^2-2x+2y"
          }
        ],
        "goal": [
          {
            "term": "인수분해결과"
          }
        ],
        "method": [
          {
            "term": "두항씩묶기"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT",
    "conceptClusterKey": "범위 내 제곱근이 자연수가 되는 모든 자연수 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근자연수조건",
      "자연수합"
    ],
    "content": "【서술형 1】 $n$이 자연수이고 $1 < n < 80$일 때, $\\sqrt{28n}$이 자연수가 되도록 하는 모든 $n$의 값의 합을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$98$",
    "solution": "$28 = 2^2 \\times 7$이므로 $\\sqrt{28n} = \\sqrt{2^2 \\times 7 \\times n}$이 자연수가 되려면 $n = 7k^2$ ($k$는 자연수) 꼴이어야 한다.\n$1 < n < 80$이므로\n• $k = 1$일 때 $n = 7 \\times 1^2 = 7$\n• $k = 2$일 때 $n = 7 \\times 2^2 = 28$\n• $k = 3$일 때 $n = 7 \\times 3^2 = 63$\n• $k = 4$일 때 $n = 7 \\times 4^2 = 112$ ($80$ 이상이므로 제외)\n따라서 구하는 모든 $n$의 값의 합은 $7 + 28 + 63 = 98$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$28$을 소인수분해해 $n = 7k^2$ 꼴을 세우고 범위 $1 < n < 80$ 내의 모든 $n$을 찾아 합산하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$n = 7k^2$에 $k=1, 2, 3, 4$를 대입해 범위 조건을 만족하는 수만 더한다.",
    "decisiveStep": "$7 + 28 + 63 = 98$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_NATURAL_RANGE_SUM",
      "templateKey": null,
      "why": "제곱근 자연수 조건 합"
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
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "√(28n)자연수"
          },
          {
            "term": "1<n<80"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수와 역수의 소수 부분 결합 계산",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분소수부분",
      "분모의유리화"
    ],
    "content": "【서술형 2】 $3\\sqrt{11}$의 소수 부분을 $a$, $\\dfrac{2}{\\sqrt{11} - 3}$의 소수 부분을 $b$라 할 때, $a - 3b$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$0$",
    "solution": "$3\\sqrt{11} = \\sqrt{99}$이고 $9^2 = 81 < 99 < 100 = 10^2$이므로 $9 < 3\\sqrt{11} < 10$이다.\n따라서 정수 부분은 $9$, 소수 부분은 $a = 3\\sqrt{11} - 9$이다.\n한편 $\\dfrac{2}{\\sqrt{11} - 3} = \\dfrac{2(\\sqrt{11} + 3)}{11 - 9} = \\sqrt{11} + 3$이다.\n$3 < \\sqrt{11} < 4$이므로 $6 < \\sqrt{11} + 3 < 7$이고,\n따라서 정수 부분은 $6$, 소수 부분은 $b = (\\sqrt{11} + 3) - 6 = \\sqrt{11} - 3$이다.\n그러므로 $a - 3b = (3\\sqrt{11} - 9) - 3(\\sqrt{11} - 3) = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3\\sqrt{11}$의 범위와 유리화한 $\\sqrt{11}+3$의 범위를 각각 구해 소수 부분 $a, b$를 계산하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$9 < 3\\sqrt{11} < 10$에서 $a = 3\\sqrt{11}-9$를, 유리화 후 $6 < \\sqrt{11}+3 < 7$에서 $b = \\sqrt{11}-3$을 구한다.",
    "decisiveStep": "$a - 3b = (3\\sqrt{11}-9) - 3(\\sqrt{11}-3) = 0$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FRAC_PART_RATIONALIZE_DIFF",
      "templateKey": null,
      "why": "소수부분과 역수 유리화"
    },
    "crossConceptKeys": [
      "CC_INTEGER_FRACTIONAL_PART",
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "3√11"
          },
          {
            "term": "2/(√11-3)"
          }
        ],
        "goal": [
          {
            "term": "a-3b"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차 공식을 이용한 거듭제곱 수의 약수 찾기",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "약수찾기"
    ],
    "content": "【서술형 3】 $6^4 - 1$은 $10$보다 크고 $50$보다 작은 두 자연수로 나누어떨어진다. 이 두 자연수의 합을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$72$",
    "solution": "합차 공식을 거듭 적용하면\n$6^4 - 1 = (6^2 + 1)(6^2 - 1) = (6^2 + 1)(6 + 1)(6 - 1) = 37 \\times 7 \\times 5 = 35 \\times 37$이다.\n$6^4 - 1 = 5 \\times 7 \\times 37$의 약수 중 $10$보다 크고 $50$보다 작은 자연수는 $35$와 $37$뿐이다.\n따라서 두 자연수의 합은 $35 + 37 = 72$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6^4-1$을 합차 공식으로 소인수분해하여 $10$과 $50$ 사이의 두 약수 $35, 37$을 찾는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$6^4-1 = (6^2+1)(6+1)(6-1) = 5 \\times 7 \\times 37$로 소인수분해한다.",
    "decisiveStep": "$10 < d < 50$인 약수가 $35, 37$뿐임을 확인하고 합 $72$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POWER_DIFF_DIVISOR_SUM",
      "templateKey": null,
      "why": "합차 공식 약수의 합"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "6^4-1"
          },
          {
            "term": "10<d<50약수"
          }
        ],
        "goal": [
          {
            "term": "두약수의합"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          },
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
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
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
    "conceptClusterKey": "인수분해 공식을 이용한 소수와 제곱근 수의 계산",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "합차공식",
      "수의계산"
    ],
    "content": "【서술형 4】 인수분해 공식을 이용하여 다음 두 수 $A, B$에 대하여 $A + B$의 값을 구하는 과정을 서술하시오. [5점]<div class='box'>$A = 3.6^2 + 2 \\times 3.6 \\times 2.4 + 2.4^2$<br>$B = \\sqrt{65^2 - 39^2}$</div>",
    "choices": [],
    "answer": "$88$",
    "solution": "$A = (3.6 + 2.4)^2 = 6^2 = 36$이다.\n$B = \\sqrt{(65 + 39)(65 - 39)} = \\sqrt{104 \\times 26} = \\sqrt{(4 \\times 26) \\times 26} = 2 \\times 26 = 52$이다.\n따라서 $A + B = 36 + 52 = 88$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식과 합차 공식을 각각 적용해 $A, B$를 암산 가능하게 계산한 뒤 더하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$A = (3.6+2.4)^2$, $B = \\sqrt{(65+39)(65-39)}$로 각각 인수분해한다.",
    "decisiveStep": "$A = 36, B = 52$를 구해 $A + B = 88$을 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_NUM_CALC_TWO",
      "templateKey": null,
      "why": "인수분해 수 계산"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_TRINOMIAL",
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "식A,B"
          }
        ],
        "goal": [
          {
            "term": "A+B"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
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
  }
];
