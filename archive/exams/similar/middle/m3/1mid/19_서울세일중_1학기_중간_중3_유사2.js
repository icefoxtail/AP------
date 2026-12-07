/* 2019학년도 서울세일중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "19_서울세일중_1학기_중간_중3_유사2";
window.examDisplayTitle = "19_서울세일중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "19_서울세일중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/19_서울세일중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 20,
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
    "conceptClusterKey": "제곱근의 성질과 정의 참인 명제 모두 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "모두고르기"
    ],
    "content": "다음 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4점]<div class='box'>ㄱ. $36$의 제곱근은 $6$이다.<br>ㄴ. $49$의 음의 제곱근은 $-7$이다.<br>ㄷ. 제곱근 $13$은 $\\sqrt{13}$이다.<br>ㄹ. $\\sqrt{(-9)^2}$은 $-9$이다.<br>ㅁ. 양수 $a$의 제곱근은 절댓값이 같고 부호가 반대인 두 수이다.</div>",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㅁ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄹ, ㅁ",
      "ㄱ, ㄷ, ㅁ"
    ],
    "answer": "②",
    "solution": "ㄱ. $36$의 제곱근은 $\\pm 6$이다. (거짓)\nㄴ. $49$의 음의 제곱근은 $-7$이다. (참)\nㄷ. 제곱근 $13$은 $\\sqrt{13}$이다. (참)\nㄹ. $\\sqrt{(-9)^2} = |-9| = 9$이다. (거짓)\nㅁ. 양수 $a$의 제곱근은 $\\pm\\sqrt{a}$이므로 절댓값이 같고 부호가 반대인 두 수이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 정의와 $\\sqrt{a^2}=|a|$ 성질 중 참인 명제만 골라내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 명제를 제곱근의 뜻에 비추어 참·거짓을 판별한다.",
    "decisiveStep": "ㄴ, ㄷ, ㅁ이 참임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_SELECT",
      "templateKey": null,
      "why": "제곱근 명제 참 고르기"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "옳은명제"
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
    "conceptClusterKey": "분수 제곱근이 자연수가 되는 가장 작은 자연수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "소인수분해"
    ],
    "content": "$\\sqrt{\\frac{108}{x}}$이 자연수가 되도록 하는 가장 작은 자연수 $x$의 값은? [4점]",
    "choices": [
      "$27$",
      "$12$",
      "$6$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$108 = 2^2 \\times 3^3 = 6^2 \\times 3$이므로 $\\sqrt{\\frac{108}{x}}$이 자연수가 되려면 $x$는 $3 \\times k^2$ 꼴이고 $108$의 약수여야 한다.\n따라서 가장 작은 자연수 $x$는 $3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$108 = 6^2 \\times 3$을 소인수분해하여 분모에 들어갈 최소 자연수 $x$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$108$을 소인수분해해 지수가 홀수인 소인수 $3$을 찾는다.",
    "decisiveStep": "지수가 홀수인 소인수 $3$이 약분되도록 $x = 3$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIV_SQRT_MIN_NAT",
      "templateKey": null,
      "why": "분수 제곱근 최소 자연수"
    },
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_SQUARE",
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "최소자연수"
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
    "conceptClusterKey": "무리수에 가장 가까운 정수 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "근삿값",
      "정수추정"
    ],
    "content": "$3\\sqrt{7}$에 가장 가까운 정수는? [4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$3\\sqrt{7} = \\sqrt{63}$이고, $7.5^2 = 56.25 < 63 < 64 = 8^2$이므로 $7.5 < \\sqrt{63} < 8$이다.\n따라서 $3\\sqrt{7}$에 가장 가까운 정수는 $8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3\\sqrt{7} = \\sqrt{63}$으로 고쳐 $7.5^2=56.25$와 비교함으로써 가장 가까운 정수를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$3\\sqrt{7} = \\sqrt{63}$이 $7.5 = \\sqrt{56.25}$보다 큰지 작은지 비교한다.",
    "decisiveStep": "$\\sqrt{56.25} < \\sqrt{63} < \\sqrt{64}$이므로 $8$에 가장 가까움을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NEAREST_INT_SURD",
      "templateKey": null,
      "why": "무리수에 가장 가까운 정수"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "가까운정수"
          }
        ],
        "method": [
          {
            "term": "제곱값비교"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "소수·분수 제곱근의 혼합 사칙연산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근사칙연산",
      "혼합계산"
    ],
    "content": "$\\sqrt{0.25} \\times \\{-( -\\sqrt{6} )^2\\} + \\sqrt{\\frac{16}{25}} \\div \\sqrt{(-4)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$-\\frac{16}{5}$",
      "$-3$",
      "$-\\frac{14}{5}$",
      "$-\\frac{13}{5}$",
      "$\\frac{14}{5}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{0.25} = 0.5 = \\frac{1}{2}$, $-(-\\sqrt{6})^2 = -6$, $\\sqrt{\\frac{16}{25}} = \\frac{4}{5}$, $\\sqrt{(-4)^2} = 4$이므로\n$\\frac{1}{2} \\times (-6) + \\frac{4}{5} \\div 4 = -3 + \\frac{1}{5} = -\\frac{14}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수·분수·음수의 제곱근을 정확히 계산해 사칙연산 순서대로 정리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 제곱근과 거듭제곱을 먼저 유리수로 바꾼 뒤 곱셈·나눗셈부터 계산한다.",
    "decisiveStep": "$-3 + \\frac{1}{5} = -\\frac{14}{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MIXED_SQRT_RATIONAL",
      "templateKey": null,
      "why": "유리수화 혼합 계산"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근식"
          }
        ],
        "goal": [
          {
            "term": "계산"
          }
        ],
        "method": [
          {
            "term": "사칙연산"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수 목록에서 무리수 개수 세기",
    "category": "제곱근과 실수",
    "tags": [
      "무리수판별",
      "개수세"
    ],
    "content": "다음 &lt;보기&gt; 중에서 무리수는 모두 몇 개인가? [4점]<div class='box'>$\\sqrt{2.25}$, $\\quad \\sqrt{11} - 3$, $\\quad -\\frac{5}{7}$, $\\quad \\sqrt{0.1}$, $\\quad \\sqrt{\\frac{25}{16}}$, $\\quad 0.\\dot{3}$</div>",
    "choices": [
      "$6$개",
      "$5$개",
      "$4$개",
      "$3$개",
      "$2$개"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{2.25} = 1.5$, $-\\frac{5}{7}$, $\\sqrt{\\frac{25}{16}} = \\frac{5}{4}$, $0.\\dot{3} = \\frac{1}{3}$은 모두 유리수이다.\n반면 $\\sqrt{11} - 3$과 $\\sqrt{0.1} = \\frac{1}{\\sqrt{10}}$은 무리수이므로 무리수는 $2$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수·분수 제곱근과 순환소수 중에서 무리수 개수를 가려내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호가 풀리는 수와 순환소수를 제외한 무리수를 센다.",
    "decisiveStep": "$\\sqrt{11}-3$, $\\sqrt{0.1}$의 $2$개가 무리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_COUNT",
      "templateKey": null,
      "why": "무리수 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "무리수개수"
          }
        ],
        "method": [
          {
            "term": "무리수판별"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "이항 무리수 분모의 유리화 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "합차공식"
    ],
    "content": "$\\frac{5}{\\sqrt{7} - 2}$의 분모를 유리화한 것은? [3점]",
    "choices": [
      "$\\frac{5\\sqrt{7} + 10}{3}$",
      "$\\frac{5\\sqrt{7} - 10}{3}$",
      "$\\frac{5\\sqrt{7} + 10}{5}$",
      "$5\\sqrt{7} + 10$",
      "$\\frac{\\sqrt{7} + 2}{3}$"
    ],
    "answer": "①",
    "solution": "분모와 분자에 $\\sqrt{7} + 2$를 곱하면\n$\\frac{5}{\\sqrt{7} - 2} = \\frac{5(\\sqrt{7} + 2)}{(\\sqrt{7} - 2)(\\sqrt{7} + 2)} = \\frac{5\\sqrt{7} + 10}{7 - 4} = \\frac{5\\sqrt{7} + 10}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 켤레 수 $\\sqrt{7}+2$를 곱해 분모를 유리화하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "분모·분자에 $\\sqrt{7} + 2$를 곱해 합차공식을 적용한다.",
    "decisiveStep": "$\\frac{5\\sqrt{7} + 10}{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_BINOM",
      "templateKey": null,
      "why": "이항 분모 유리화"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수분수"
          }
        ],
        "goal": [
          {
            "term": "유리화결과"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "두 정사각형에 이웃한 직사각형 화단의 넓이 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "도형넓이",
      "제곱근곱셈"
    ],
    "content": "넓이가 각각 $27\\,\\mathrm{m}^2$, $50\\,\\mathrm{m}^2$인 두 정사각형 모양의 밭에 이웃하여 직사각형 모양의 화단을 만들었다. 화단의 서로 이웃한 두 변은 각각 두 정사각형의 한 변과 일치한다. 이때 화단의 넓이는? [4점]",
    "choices": [
      "$15\\sqrt{2}\\,\\mathrm{m}^2$",
      "$15\\sqrt{3}\\,\\mathrm{m}^2$",
      "$15\\sqrt{6}\\,\\mathrm{m}^2$",
      "$45\\sqrt{2}\\,\\mathrm{m}^2$",
      "$30\\sqrt{6}\\,\\mathrm{m}^2$"
    ],
    "answer": "③",
    "solution": "두 정사각형의 한 변의 길이는 각각 $\\sqrt{27} = 3\\sqrt{3}\\,\\mathrm{m}$, $\\sqrt{50} = 5\\sqrt{2}\\,\\mathrm{m}$이다.\n따라서 직사각형 모양 화단의 넓이는 $3\\sqrt{3} \\times 5\\sqrt{2} = 15\\sqrt{6}\\,\\mathrm{m}^2$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "넓이 27m²와 50m² 두 정사각형이 직각으로 맞닿아 직사각형 화단을 이루는 도형 작도",
      "spec": "두 정사각형 내부에 27m², 50m² 표기 및 이웃한 직사각형 화단 표시."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 5√2m, 세로 3√3m 길이 표시 도식",
      "spec": "두 변 길이 3√3, 5√2 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형의 넓이로부터 한 변의 길이를 각각 구해 직사각형의 넓이를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{27}=3\\sqrt{3}$, $\\sqrt{50}=5\\sqrt{2}$를 곱한다.",
    "decisiveStep": "$3\\sqrt{3} \\times 5\\sqrt{2} = 15\\sqrt{6}\\,\\mathrm{m}^2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_ADJ_SQ_RECT_AREA",
      "templateKey": null,
      "why": "이웃 정사각형 직사각형 넓이"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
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
            "term": "두정사각형"
          }
        ],
        "goal": [
          {
            "term": "화단넓이"
          }
        ],
        "method": [
          {
            "term": "제곱근곱셈"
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
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "두 실수의 대소 관계 옳은 것 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "참인부등식"
    ],
    "content": "다음 중 두 실수의 대소 관계가 옳은 것은? [4점]",
    "choices": [
      "$-3\\sqrt{2} < -5$",
      "$\\sqrt{7} - 1 > 4 - \\sqrt{7}$",
      "$5 < \\sqrt{24}$",
      "$\\sqrt{19} - 5 > 0$",
      "$2\\sqrt{3} - \\sqrt{5} > 4 - \\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "$-3\\sqrt{2} = -\\sqrt{18} > -\\sqrt{25} = -5$ (거짓)\n$5 = \\sqrt{25} > \\sqrt{24}$ (거짓)\n$\\sqrt{19} < \\sqrt{25} = 5$이므로 $\\sqrt{19} - 5 < 0$ (거짓)\n$2\\sqrt{3} = \\sqrt{12} < \\sqrt{16} = 4$이므로 $2\\sqrt{3} - \\sqrt{5} < 4 - \\sqrt{5}$ (거짓)\n$(\\sqrt{7} - 1) - (4 - \\sqrt{7}) = 2\\sqrt{7} - 5 = \\sqrt{28} - \\sqrt{25} > 0$이므로 $\\sqrt{7} - 1 > 4 - \\sqrt{7}$이다. (참)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항과 제곱값 비교로 참인 무리수 부등식을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "좌변에서 우변을 빼거나 양변의 공통 항을 소거해 제곱값을 비교한다.",
    "decisiveStep": "$2\\sqrt{7} = \\sqrt{28} > \\sqrt{25} = 5$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_INEQ_TRUE",
      "templateKey": null,
      "why": "실수 대소 참 판별"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "참부등식"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 안 문자를 넣은 식의 값으로부터 ab 역산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호변형",
      "미지수역산"
    ],
    "content": "$a > 0$, $b > 0$이고 $a\\sqrt{\\frac{20b}{a}} - b\\sqrt{\\frac{5a}{b}} = 9\\sqrt{5}$일 때, $ab$의 값은? [5점]",
    "choices": [
      "$100$",
      "$81$",
      "$45$",
      "$27$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$a > 0, b > 0$이므로\n$a\\sqrt{\\frac{20b}{a}} - b\\sqrt{\\frac{5a}{b}} = \\sqrt{20ab} - \\sqrt{5ab} = 2\\sqrt{5ab} - \\sqrt{5ab} = \\sqrt{5ab}$이다.\n$\\sqrt{5ab} = 9\\sqrt{5} = \\sqrt{405}$이므로 $5ab = 405 \\implies ab = 81$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 밖의 양수 $a, b$를 근호 안으로 넣어 동류항을 정리한 뒤 $ab$를 역산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a\\sqrt{\\frac{20b}{a}} = 2\\sqrt{5ab}$로 정리하여 $\\sqrt{5ab} = 9\\sqrt{5}$를 얻는다.",
    "decisiveStep": "$\\sqrt{ab} = 9 \\implies ab = 81$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PUT_INTO_RADICAL_INV",
      "templateKey": null,
      "why": "근호 안 넣기 역산"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "양수조건"
          },
          {
            "term": "무리수차"
          }
        ],
        "goal": [
          {
            "term": "곱"
          }
        ],
        "method": [
          {
            "term": "근호안넣기"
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
    "conceptClusterKey": "제곱근표 직접 읽기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "표해석"
    ],
    "content": "※ [10~11] 아래 표는 제곱근표의 일부를 나타낸 것이다. 제곱근표를 이용하여 다음 물음에 답하시오.<br>제곱근표에서 $\\sqrt{7.23}$의 어림한 값은? [3점]\n\n| 수 | 0 | 1 | 2 | 3 | 4 |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| 7.1 | 2.665 | 2.666 | 2.668 | 2.670 | 2.672 |\n| 7.2 | 2.683 | 2.685 | 2.687 | 2.689 | 2.691 |\n| 7.3 | 2.702 | 2.704 | 2.706 | 2.707 | 2.709 |",
    "choices": [
      "$2.670$",
      "$2.685$",
      "$2.687$",
      "$2.689$",
      "$2.691$"
    ],
    "answer": "④",
    "solution": "제곱근표에서 $7.2$의 행과 $3$의 열이 만나는 칸의 값은 $2.689$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표에서 행과 열을 맞추어 근삿값을 읽는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "왼쪽 $7.2$ 행과 위쪽 $3$ 열의 교차 값을 읽는다.",
    "decisiveStep": "$2.689$을 읽는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_READ",
      "templateKey": null,
      "why": "제곱근표 직접 읽기"
    },
    "crossConceptKeys": [],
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
            "term": "근삿값"
          }
        ],
        "method": [
          {
            "term": "표해석"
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
    "conceptClusterKey": "제곱근표를 이용한 소수 제곱근의 근삿값 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "10번 문제의 제곱근표를 이용하여 $\\sqrt{0.0714}$의 어림한 값을 구하면? [4점]",
    "choices": [
      "$26.72$",
      "$2.672$",
      "$0.8450$",
      "$0.2672$",
      "$0.02672$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{0.0714} = \\sqrt{\\frac{7.14}{100}} = \\frac{\\sqrt{7.14}}{10}$이다.\n제곱근표에서 $\\sqrt{7.14} \\approx 2.672$이므로 $\\sqrt{0.0714} \\approx \\frac{2.672}{10} = 0.2672$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0.0714 = \\frac{7.14}{100}$으로 변형해 제곱근표 값을 $10$으로 나누는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "소수점을 짝수 칸 이동시켜 표 안의 수 $7.14$를 찾는다.",
    "decisiveStep": "$\\frac{2.672}{10} = 0.2672$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_SHIFT",
      "templateKey": null,
      "why": "제곱근표 소수점 이동"
    },
    "crossConceptKeys": [],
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
            "term": "어림값"
          }
        ],
        "method": [
          {
            "term": "소수점이동"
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
    "conceptClusterKey": "합차공식을 이용한 기본 인수분해",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "인수분해"
    ],
    "content": "$25x^2 - 49y^2$을 인수분해하면? [4점]",
    "choices": [
      "$(5x - 7y)^2$",
      "$(5x + 7y)^2$",
      "$(7x + 5y)(7x - 5y)$",
      "$(25x + 49y)(25x - 49y)$",
      "$(5x + 7y)(5x - 7y)$"
    ],
    "answer": "⑤",
    "solution": "$25x^2 - 49y^2 = (5x)^2 - (7y)^2 = (5x + 7y)(5x - 7y)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A^2 - B^2 = (A+B)(A-B)$ 공식을 바로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(5x)^2 - (7y)^2$ 꼴로 고쳐 합차공식을 쓴다.",
    "decisiveStep": "$(5x + 7y)(5x - 7y)$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIFF_SQ_BASIC",
      "templateKey": null,
      "why": "합차공식 기본"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "인수분해"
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
    "conceptClusterKey": "특정 일차식을 인수로 갖지 않는 다항식 판별",
    "category": "인수분해",
    "tags": [
      "인수판별",
      "이차식인수분해"
    ],
    "content": "다음 중 $x + 4$를 인수로 갖지 않는 다항식은? [4점]",
    "choices": [
      "$x^2 + 2x - 24$",
      "$x^2 + 8x + 16$",
      "$2x^2 + 5x - 12$",
      "$x^2 + 4x$",
      "$x^2 - 16$"
    ],
    "answer": "①",
    "solution": "$x^2 + 8x + 16 = (x + 4)^2$, $2x^2 + 5x - 12 = (2x - 3)(x + 4)$, $x^2 + 4x = x(x + 4)$, $x^2 - 16 = (x + 4)(x - 4)$는 모두 $x + 4$를 인수로 갖는다.\n반면 $x^2 + 2x - 24 = (x + 6)(x - 4)$이므로 $x + 4$를 인수로 갖지 않는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 다항식을 각각 인수분해해 $x+4$가 없는 식을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 이차식을 인수분해하여 $x + 4$가 인수로 포함되는지 확인한다.",
    "decisiveStep": "$x^2 + 2x - 24 = (x + 6)(x - 4)$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NO_LINEAR_FACTOR",
      "templateKey": null,
      "why": "특정 인수 없는 식 판별"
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
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "인수없는식"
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
    "conceptClusterKey": "공통인수로 묶어 인수분해한 두 일차식의 합",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "일차식합"
    ],
    "content": "다항식 $2x(x + 3y) - y(x + 3y)$를 인수분해하였을 때, 두 일차식 인수의 합은? (단, 두 인수는 계수가 정수이고 $x$의 계수가 양수이다.) [4점]",
    "choices": [
      "$x + 4y$",
      "$3x - 2y$",
      "$2x + 2y$",
      "$3x + 2y$",
      "$x + 2y$"
    ],
    "answer": "④",
    "solution": "공통인수 $(x + 3y)$로 묶으면 $2x(x + 3y) - y(x + 3y) = (2x - y)(x + 3y)$이다.\n따라서 두 일차식 인수의 합은 $(2x - y) + (x + 3y) = 3x + 2y$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $(x+3y)$로 묶은 뒤 두 일차식을 더하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "공통인수 $(x+3y)$를 먼저 묶어 두 일차식의 곱으로 나타낸다.",
    "decisiveStep": "$(2x - y) + (x + 3y) = 3x + 2y$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_SUM",
      "templateKey": null,
      "why": "공통인수 두 일차식 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "두인수의합"
          }
        ],
        "method": [
          {
            "term": "공통인수"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "도형 넓이 비교와 합차공식 인수분해를 이용한 직사각형 둘레",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "도형둘레"
    ],
    "content": "아래 그림에서 도형 $A$는 한 변의 길이가 $4x + 1$인 정사각형에서 한 변의 길이가 $3$인 정사각형을 잘라낸 도형이고, 도형 $B$는 세로의 길이가 $2x - 1$인 직사각형이다. 두 도형 $A, B$의 넓이가 서로 같을 때, 직사각형 $B$의 둘레의 길이는? (단, $x > 1$) [5점]",
    "choices": [
      "$20x + 14$",
      "$10x + 7$",
      "$8x + 8$",
      "$12x + 6$",
      "$16x + 14$"
    ],
    "answer": "①",
    "solution": "도형 $A$의 넓이는 $(4x + 1)^2 - 3^2 = (4x + 1 + 3)(4x + 1 - 3) = (4x + 4)(4x - 2) = 8(x + 1)(2x - 1) = (8x + 8)(2x - 1)$이다.\n도형 $B$의 세로의 길이가 $2x - 1$이므로 가로의 길이는 $8x + 8$이다.\n따라서 직사각형 $B$의 둘레의 길이는 $2\\{(8x + 8) + (2x - 1)\\} = 2(10x + 7) = 20x + 14$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "도형 A는 정사각형 한 모서리에서 작은 정사각형을 잘라낸 모양이고, 도형 B는 세로의 길이만 표시한 직사각형이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식으로 넓이를 인수분해해 가로와 둘레를 찾는 식이 전부 제시됨. 추가 도식 불필요."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식으로 도형 $A$의 넓이를 인수분해해 $B$의 가로를 찾고 둘레까지 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$(4x+1)^2 - 3^2$을 합차공식으로 인수분해한 뒤 공통인수 $2$를 묶어 $2x-1$ 인수를 분리한다.",
    "decisiveStep": "가로 $8x + 8$을 구해 둘레 $20x + 14$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CUT_SQ_RECT_PERIM",
      "templateKey": null,
      "why": "도형 넓이 동일 직사각형 둘레"
    },
    "crossConceptKeys": [],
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
            "term": "도형A"
          },
          {
            "term": "도형B"
          }
        ],
        "goal": [
          {
            "term": "둘레"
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
    "image": "assets/images/19_서울세일중_1학기_중간_중3_유사2/q15-problem.svg",
    "imageAlt": "도형 A는 정사각형 한 모서리에서 작은 정사각형을 잘라낸 모양이고, 도형 B는 세로의 길이만 표시한 직사각형이다.",
    "imageCaption": "모서리를 잘라낸 정사각형과 직사각형의 개형"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 14,
    "score": 14,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 변형과 동류항 덧셈·뺄셈 종합 서술",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호정리",
      "제곱근덧셈뺄셈"
    ],
    "content": "[서술형 1] 다음 물음에 답하시오. [14점]<br>(1) $\\sqrt{20}$, $\\sqrt{63}$, $\\sqrt{45}$, $\\sqrt{28}$, $\\sqrt{80}$, $\\sqrt{112}$를 $a\\sqrt{b}$ ($a, b$는 자연수, $b$는 가장 작은 자연수)의 꼴로 각각 나타내시오. (6점)<br>(2) (1)의 결과를 이용하여 $\\sqrt{20} - \\sqrt{63} + \\sqrt{45} + \\sqrt{28} - \\sqrt{80} + \\sqrt{112}$를 간단히 하시오. (8점)",
    "choices": [],
    "answer": "(1) $\\sqrt{20}=2\\sqrt{5}$, $\\sqrt{63}=3\\sqrt{7}$, $\\sqrt{45}=3\\sqrt{5}$, $\\sqrt{28}=2\\sqrt{7}$, $\\sqrt{80}=4\\sqrt{5}$, $\\sqrt{112}=4\\sqrt{7}$ (2) $\\sqrt{5} + 3\\sqrt{7}$",
    "solution": "(1) $\\sqrt{20} = 2\\sqrt{5}$, $\\sqrt{63} = 3\\sqrt{7}$, $\\sqrt{45} = 3\\sqrt{5}$, $\\sqrt{28} = 2\\sqrt{7}$, $\\sqrt{80} = 4\\sqrt{5}$, $\\sqrt{112} = 4\\sqrt{7}$이다.\n(2) (1)의 결과를 대입하여 근호 안이 같은 항끼리 모으면\n$(2\\sqrt{5} + 3\\sqrt{5} - 4\\sqrt{5}) + (-3\\sqrt{7} + 2\\sqrt{7} + 4\\sqrt{7}) = \\sqrt{5} + 3\\sqrt{7}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6$개의 제곱근을 $a\\sqrt{b}$ 꼴로 정리한 뒤 $\\sqrt{5}$와 $\\sqrt{7}$ 동류항끼리 계산하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "각 제곱근에서 제곱인 인수를 근호 밖으로 꺼낸 뒤 같은 무리수끼리 모은다.",
    "decisiveStep": "$\\sqrt{5} + 3\\sqrt{7}$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SIX_RADICAL_COMBINE",
      "templateKey": null,
      "why": "6개 제곱근 정리 및 가감"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "여섯제곱근"
          }
        ],
        "goal": [
          {
            "term": "간단한식"
          }
        ],
        "method": [
          {
            "term": "근호정리"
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
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "모눈 위 직각삼각형 수직선 작도와 합차공식 식의 값",
    "category": "인수분해",
    "tags": [
      "수직선",
      "합차공식"
    ],
    "content": "[서술형 2] 아래 그림은 모눈 한 칸이 한 변의 길이가 $1$인 정사각형인 모눈 위에 수직선을 그린 것이다. 점 $P$의 좌표가 $-1$이고, 직각을 낀 두 변의 길이가 각각 $2, 3$인 직각삼각형의 빗변을 반지름으로 하여 점 $P$를 중심으로 원을 그렸을 때 수직선과 만나는 두 점을 각각 $A(a), B(b)$라 하자. (단, $a < b$) [8점]<br>(1) 두 수 $a, b$의 값을 각각 구하시오. (4점)<br>(2) 인수분해 공식을 이용하여 $b^2 - a^2$의 값을 구하시오. (4점)",
    "choices": [],
    "answer": "(1) $a = -1 - \\sqrt{13}$, $b = -1 + \\sqrt{13}$ (2) $-4\\sqrt{13}$",
    "solution": "(1) 직각을 낀 두 변의 길이가 $2, 3$이므로 빗변의 길이는 $\\sqrt{2^2 + 3^2} = \\sqrt{13}$이다.\n점 $P(-1)$을 중심으로 반지름이 $\\sqrt{13}$인 원과 수직선의 두 교점은 $a = -1 - \\sqrt{13}$, $b = -1 + \\sqrt{13}$이다.\n(2) $b + a = -2$, $b - a = 2\\sqrt{13}$이므로\n$b^2 - a^2 = (b + a)(b - a) = -2 \\times 2\\sqrt{13} = -4\\sqrt{13}$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "number-line-figure-v1",
      "reason": "수직선 위의 P에서 모눈으로 가로 두 칸, 세로 세 칸 떨어진 점까지 그은 선분과 같은 길이를 양쪽 호로 수직선에 옮겨 A와 B를 표시한다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "number-line-figure-v1",
      "reason": "중심의 왼쪽과 오른쪽에 반지름만큼 떨어진 두 점의 좌표를 표시한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 중심점 $P(-1)$과 $2\\times 3$ 직각삼각형 빗변 $\\sqrt{13}$으로 좌표를 구한 뒤 합차공식을 적용하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "피타고라스 정리로 반지름 $\\sqrt{13}$을 구하고 $(b+a)(b-a)$에 대입한다.",
    "decisiveStep": "$-2 \\times 2\\sqrt{13} = -4\\sqrt{13}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GRID_NUM_LINE_DIFF_SQ",
      "templateKey": null,
      "why": "수직선 작도와 합차공식"
    },
    "crossConceptKeys": [],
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
            "term": "모눈수직선"
          }
        ],
        "goal": [
          {
            "term": "좌표와제곱차"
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
    "image": "assets/images/19_서울세일중_1학기_중간_중3_유사2/q17-problem.svg",
    "imageAlt": "수직선 위의 P에서 모눈으로 가로 두 칸, 세로 세 칸 떨어진 점까지 그은 선분과 같은 길이를 양쪽 호로 수직선에 옮겨 A와 B를 표시한다.",
    "imageCaption": "모눈 위 수직선의 작도",
    "solutionImage": "assets/images/19_서울세일중_1학기_중간_중3_유사2/q17-solution.svg",
    "solutionImageAlt": "중심의 왼쪽과 오른쪽에 반지름만큼 떨어진 두 점의 좌표를 표시한다.",
    "solutionImageCaption": "수직선 위 두 교점의 좌표"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모 유리화 후 근호 소거 변형을 이용한 이차식의 값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "식의값"
    ],
    "content": "[서술형 3] $x = \\frac{5}{\\sqrt{11} - \\sqrt{6}}$일 때, 다음을 구하시오. [6점]<br>(1) $x$의 분모를 유리화하시오. (3점)<br>(2) (1)의 결과를 이용하여 $x^2 - 2\\sqrt{6}x - 3$의 값을 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $\\sqrt{11} + \\sqrt{6}$ (2) $2$",
    "solution": "(1) $x = \\frac{5(\\sqrt{11} + \\sqrt{6})}{(\\sqrt{11} - \\sqrt{6})(\\sqrt{11} + \\sqrt{6})} = \\frac{5(\\sqrt{11} + \\sqrt{6})}{11 - 6} = \\sqrt{11} + \\sqrt{6}$이다.\n(2) $x - \\sqrt{6} = \\sqrt{11}$의 양변을 제곱하면 $x^2 - 2\\sqrt{6}x + 6 = 11$이므로 $x^2 - 2\\sqrt{6}x = 5$이다.\n따라서 $x^2 - 2\\sqrt{6}x - 3 = 5 - 3 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 두 항으로 이루어진 분모를 유리화한 뒤 한 항을 이항·제곱해 이차식의 값을 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$x - \\sqrt{6} = \\sqrt{11}$로 고쳐 양변을 제곱한다.",
    "decisiveStep": "$x^2 - 2\\sqrt{6}x = 5$를 대입해 $2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAT_SUB_QUAD_EVAL",
      "templateKey": null,
      "why": "유리화 후 이차식 값"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수분수"
          }
        ],
        "goal": [
          {
            "term": "이차식의값"
          }
        ],
        "method": [
          {
            "term": "이항후제곱"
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되기 위한 모든 상수 k 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "[서술형 4] 이차식 $x^2 + (5k - 3)x + 49$가 완전제곱식이 되도록 하는 모든 상수 $k$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$k = \\frac{17}{5}$ 또는 $k = -\\frac{11}{5}$",
    "solution": "$49 = 7^2$이므로 완전제곱식은 $(x + 7)^2$ 또는 $(x - 7)^2$이다.\n$(x \\pm 7)^2 = x^2 \\pm 14x + 49$이므로 $5k - 3 = 14$ 또는 $5k - 3 = -14$이다.\n따라서 $k = \\frac{17}{5}$ 또는 $k = -\\frac{11}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 부호 $+14, -14$ 두 경우를 모두 풀어 상수 $k$를 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$5k - 3 = \\pm 14$로 두 경우를 나눈다.",
    "decisiveStep": "$k = \\frac{17}{5}$ 또는 $k = -\\frac{11}{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_ALL_K",
      "templateKey": null,
      "why": "완전제곱식 모든 k"
    },
    "crossConceptKeys": [
      "CC_LOGICAL_OR_CASE_SPLIT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "모든상수"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차공식을 이용한 뚫린 원기둥 부피 계산",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "입체도형부피"
    ],
    "content": "[서술형 5] 아래 그림과 같이 바깥쪽 원의 반지름의 길이가 $22.5\\,\\mathrm{cm}$, 안쪽 원의 반지름의 길이가 $17.5\\,\\mathrm{cm}$, 높이가 $8\\,\\mathrm{cm}$인 가운데가 뚫린 원기둥 모양의 입체도형이 있다. 이 입체도형의 부피를 인수분해 공식을 이용하여 구하시오. [6점]",
    "choices": [],
    "answer": "$1600\\pi\\,\\mathrm{cm}^3$",
    "solution": "구하는 입체도형의 부피는 바깥쪽 원기둥의 부피에서 안쪽 원기둥의 부피를 뺀 것과 같으므로\n$V = \\pi \\times 22.5^2 \\times 8 - \\pi \\times 17.5^2 \\times 8 = 8\\pi(22.5^2 - 17.5^2)$이다.\n합차 공식을 적용하면 $V = 8\\pi(22.5 + 17.5)(22.5 - 17.5) = 8\\pi \\times 40 \\times 5 = 1600\\pi\\,\\mathrm{cm}^3$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "solid-figure-v1",
      "reason": "바깥 반지름 22.5 cm와 안쪽 반지름 17.5 cm, 높이 8 cm인 관통 구멍이 있는 원기둥이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "문제의 공식 SVG를 재사용. 같은 높이의 두 원기둥 부피 차는 해설에서 계산."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $8\\pi$로 묶은 뒤 합차공식으로 소수의 제곱 차를 계산하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$8\\pi(22.5^2 - 17.5^2)$에서 합차공식을 적용한다.",
    "decisiveStep": "$8\\pi \\times 40 \\times 5 = 1600\\pi\\,\\mathrm{cm}^3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_HOLLOW_CYL_VOL",
      "templateKey": null,
      "why": "뚫린 원기둥 부피 합차공식"
    },
    "crossConceptKeys": [],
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
            "term": "원기둥"
          }
        ],
        "goal": [
          {
            "term": "부피"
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
    "image": "assets/images/19_서울세일중_1학기_중간_중3_유사2/q20-problem.svg",
    "imageAlt": "바깥 반지름 22.5 cm와 안쪽 반지름 17.5 cm, 높이 8 cm인 관통 구멍이 있는 원기둥이다.",
    "imageCaption": "가운데가 뚫린 원기둥",
    "solutionImage": "assets/images/19_서울세일중_1학기_중간_중3_유사2/q20-problem.svg",
    "solutionImageAlt": "바깥 반지름 22.5 cm와 안쪽 반지름 17.5 cm, 높이 8 cm인 관통 구멍이 있는 원기둥이다.",
    "solutionImageCaption": "바깥 원기둥에서 가운데 원기둥을 뺀다."
  }
];
