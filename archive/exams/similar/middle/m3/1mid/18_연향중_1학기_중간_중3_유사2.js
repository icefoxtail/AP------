/* 2018학년도 연향중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "18_연향중_1학기_중간_중3_유사2";
window.examDisplayTitle = "18_연향중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "18_연향중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/18_연향중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 23,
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 정의 바른 명제 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "정오판별"
    ],
    "content": "다음 중 옳은 것은? [3점]",
    "choices": [
      "제곱근 $25$는 $5$이다.",
      "$0$의 제곱근은 없다.",
      "$19$의 제곱근은 $\\sqrt{19}$이다.",
      "모든 정수의 제곱근은 $2$개이다.",
      "$-12$의 제곱근은 $\\pm\\sqrt{12}$이다."
    ],
    "answer": "①",
    "solution": "제곱근 $25$는 $\\sqrt{25} = 5$이므로 옳다.\n$0$의 제곱근은 $0$ 하나뿐이고, $19$의 제곱근은 $\\pm\\sqrt{19}$이며, 음수의 제곱근은 없다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 기본 정의에서 참인 명제 하나를 가려내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "제곱근 $a$는 양의 제곱근 $\\sqrt{a}$를 뜻함을 확인한다.",
    "decisiveStep": "제곱근 $25 = \\sqrt{25} = 5$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_TRUE",
      "templateKey": null,
      "why": "제곱근 정의 참 판별"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT"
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
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_DEFINITION",
    "rpmPrimaryRecordId": "M3-RPM-001",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER",
    "conceptClusterKey": "실수 목록에서 무리수 개수 세기",
    "category": "제곱근과 실수",
    "tags": [
      "무리수판별",
      "개수세"
    ],
    "content": "다음 중 무리수는 모두 몇 개인가? [3점]<div class='box'>$\\sqrt{16} - 3$, $\\quad -\\sqrt{105}$, $\\quad 0.7\\dot{1}\\dot{4}$, $\\quad 3 - \\pi$, $\\quad \\sqrt{15} - 4$, $\\quad \\sqrt{\\left(-\\frac{2}{5}\\right)^2}$</div>",
    "choices": [
      "$1$개",
      "$3$개",
      "$4$개",
      "$5$개",
      "$6$개"
    ],
    "answer": "②",
    "solution": "$\\sqrt{16} - 3 = 1$, $0.7\\dot{1}\\dot{4}$(순환소수), $\\sqrt{\\left(-\\frac{2}{5}\\right)^2} = \\frac{2}{5}$는 유리수이다.\n반면 $-\\sqrt{105}$, $3 - \\pi$, $\\sqrt{15} - 4$는 무리수이므로 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수와 제곱근 식 중에서 무리수 개수를 세는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호가 풀리는 수와 순환소수를 제외한 무리수를 센다.",
    "decisiveStep": "$-\\sqrt{105}, 3-\\pi, \\sqrt{15}-4$의 $3$개가 무리수임을 확인하는 단계.",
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
    "hold": "",
    "templateKey": "TPL_M3_REAL_NUMBER_CLASSIFICATION_AUDIT",
    "rpmPrimaryRecordId": "M3-RPM-003",
    "problemTypeKey": "PT_M3_REAL_NUMBER_CLASSIFICATION"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수의 조밀성과 수직선 성질 오류 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의성질",
      "오류판별"
    ],
    "content": "다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "$\\frac{1}{4}$과 $\\frac{1}{2}$ 사이에는 유한개의 유리수가 있다.",
      "수직선은 유리수와 무리수로 완전히 메울 수 있다.",
      "$\\frac{1}{5}$과 $2$ 사이에는 무수히 많은 무리수가 있다.",
      "$\\sqrt{7}$과 $\\sqrt{8}$ 사이에는 무수히 많은 실수가 있다.",
      "순환하지 않는 무한소수는 무리수이다."
    ],
    "answer": "①",
    "solution": "서로 다른 두 유리수 $\\frac{1}{4}$과 $\\frac{1}{2}$ 사이에는 무수히 많은 유리수가 있으므로 '유한개의 유리수가 있다'는 설명은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 유리수 사이에 무수히 많은 유리수와 무리수가 존재함을 확인하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "실수의 조밀성 성질로 거짓인 명제를 찾는다.",
    "decisiveStep": "유한개라는 설명이 거짓임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_FALSE",
      "templateKey": null,
      "why": "실수 성질 오류 판별"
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
            "term": "실수명제"
          }
        ],
        "goal": [
          {
            "term": "오류명제"
          }
        ],
        "method": [
          {
            "term": "실수의조밀성"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-003"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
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
      "$\\sqrt{3} - \\sqrt{11} < \\sqrt{5} - \\sqrt{11}$",
      "$\\sqrt{10} < 3$",
      "$\\sqrt{\\frac{1}{5}} < \\frac{1}{5}$",
      "$2 + \\sqrt{6} < 4$",
      "$\\sqrt{5} + \\sqrt{3} < 3$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{10} > \\sqrt{9} = 3$, $\\sqrt{\\frac{1}{5}} > \\sqrt{\\frac{1}{25}} = \\frac{1}{5}$, $\\sqrt{6} > 2 \\implies 2+\\sqrt{6} > 4$, $\\sqrt{5} > 2$이고 $\\sqrt{3} > 1 \\implies \\sqrt{5}+\\sqrt{3} > 3$이므로 모두 거짓이다.\n$\\sqrt{3} < \\sqrt{5}$의 양변에서 $\\sqrt{11}$을 빼면 $\\sqrt{3} - \\sqrt{11} < \\sqrt{5} - \\sqrt{11}$이므로 참이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변의 같은 무리수를 소거하거나 제곱값으로 비교해 참인 부등식을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "공통 항 $-\\sqrt{11}$을 소거하고 $\\sqrt{3} < \\sqrt{5}$를 확인한다.",
    "decisiveStep": "$\\sqrt{3} - \\sqrt{11} < \\sqrt{5} - \\sqrt{11}$이 참임을 확인하는 단계.",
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
            "term": "부등식"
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
    "hold": "",
    "templateKey": "TPL_M3_REAL_COMPARISON_ORDER",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "단항 분모의 유리화 오류 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "오류판별"
    ],
    "content": "다음 중 분모를 유리화한 것으로 옳지 않은 것은? [3점]",
    "choices": [
      "$\\frac{1}{\\sqrt{5}} = \\frac{\\sqrt{5}}{5}$",
      "$\\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$",
      "$\\frac{4}{\\sqrt{12}} = \\frac{2\\sqrt{3}}{3}$",
      "$\\frac{\\sqrt{2}}{\\sqrt{6}} = \\frac{\\sqrt{3}}{3}$",
      "$\\frac{10}{\\sqrt{50}} = \\frac{1}{5}$"
    ],
    "answer": "⑤",
    "solution": "$\\frac{10}{\\sqrt{50}} = \\frac{10}{5\\sqrt{2}} = \\frac{2}{\\sqrt{2}} = \\sqrt{2} \\ne \\frac{1}{5}$이므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 $\\sqrt{50} = 5\\sqrt{2}$를 $50$으로 착각한 오류를 찾아내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{50} = 5\\sqrt{2}$로 정리한 뒤 분모를 유리화한다.",
    "decisiveStep": "$\\frac{10}{5\\sqrt{2}} = \\sqrt{2}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_FALSE",
      "templateKey": null,
      "why": "분모 유리화 오류 판별"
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
            "term": "오류식"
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
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_RATIONALIZATION",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분배법칙과 분모 유리화가 결합된 제곱근 혼합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분배법칙",
      "분모의유리화"
    ],
    "content": "$-15\\left(\\frac{\\sqrt{5}}{3} - \\frac{1}{\\sqrt{5}}\\right) + 8\\sqrt{5} - \\frac{20}{\\sqrt{5}}$를 간단히 하면? [4점]",
    "choices": [
      "$-4\\sqrt{5}$",
      "$-2\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$4\\sqrt{5}$",
      "$6\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "$-15\\left(\\frac{\\sqrt{5}}{3} - \\frac{\\sqrt{5}}{5}\\right) + 8\\sqrt{5} - \\frac{20\\sqrt{5}}{5} = -5\\sqrt{5} + 3\\sqrt{5} + 8\\sqrt{5} - 4\\sqrt{5} = 2\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙과 분모 유리화를 동시에 적용해 $\\sqrt{5}$ 동류항을 정리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "분모 $\\sqrt{5}$를 유리화하고 괄호를 풀어 계산한다.",
    "decisiveStep": "$(-5 + 3 + 8 - 4)\\sqrt{5} = 2\\sqrt{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIST_RAT_SIMPLIFY",
      "templateKey": null,
      "why": "유리화 분배법칙 계산"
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
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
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
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_MIXED_OPERATION",
    "rpmPrimaryRecordId": "M3-RPM-010",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER",
    "conceptClusterKey": "차 꼴 무리수의 정수·소수 부분 식 계산",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "소수부분"
    ],
    "content": "$8 - \\sqrt{7}$의 정수 부분을 $x$, 소수 부분을 $y$라 할 때, $x - y - 3$의 값은? [4점]",
    "choices": [
      "$\\sqrt{7} + 1$",
      "$\\sqrt{7} - 1$",
      "$1 - \\sqrt{7}$",
      "$2 - \\sqrt{7}$",
      "$\\sqrt{7} - 2$"
    ],
    "answer": "②",
    "solution": "$2 < \\sqrt{7} < 3$이므로 $-3 < -\\sqrt{7} < -2$이고 $5 < 8 - \\sqrt{7} < 6$이다.\n따라서 $x = 5$, $y = (8 - \\sqrt{7}) - 5 = 3 - \\sqrt{7}$이므로 $x - y - 3 = 5 - (3 - \\sqrt{7}) - 3 = \\sqrt{7} - 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8-\\sqrt{7}$의 정수 부분과 소수 부분을 구해 일차식에 대입하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$5 < 8 - \\sqrt{7} < 6$에서 $x = 5$, $y = 3 - \\sqrt{7}$을 구한다.",
    "decisiveStep": "$5 - (3 - \\sqrt{7}) - 3 = \\sqrt{7} - 1$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FRAC_LIN_COMB",
      "templateKey": null,
      "why": "정수·소수 부분 식의 값"
    },
    "crossConceptKeys": [
      "CC_INT_PART_FRAC_PART"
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
            "term": "식의값"
          }
        ],
        "method": [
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
    "hold": "",
    "templateKey": "TPL_M3_REAL_COMPARISON_INTEGER_RANGE",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_LINE",
    "conceptClusterKey": "수직선 정사각형 대각선 작도 점의 역수 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "수직선",
      "분모의유리화"
    ],
    "content": "한 변의 길이가 $1$인 두 정사각형 $\\square ABFD$와 $\\square BCEF$가 수직선 위의 점 $A(2), B(3), C(4)$ 위에 놓여 있고 $\\overline{BD} = \\overline{BP}$, $\\overline{BE} = \\overline{BQ}$일 때, 두 점 $P, Q$에 각각 대응하는 수 $p, q$에 대하여 $\\frac{1}{p} + \\frac{1}{q}$의 값은? (단, $P,Q$는 수직선 위에 있고 $P$는 $B$의 왼쪽, $Q$는 $B$의 오른쪽에 있다.) [4점]",
    "choices": [
      "$\\frac{7}{6}$",
      "$\\frac{6}{7}$",
      "$\\frac{3}{7}$",
      "$\\frac{2\\sqrt{2}}{7}$",
      "$-\\frac{6}{7}$"
    ],
    "answer": "②",
    "solution": "한 변의 길이가 $1$인 정사각형의 대각선 길이는 $\\overline{BD} = \\overline{BE} = \\sqrt{2}$이다.\n점 $B(3)$에서 왼쪽으로 $\\sqrt{2}$만큼 간 점이 $P$이므로 $p = 3 - \\sqrt{2}$, 오른쪽으로 $\\sqrt{2}$만큼 간 점이 $Q$이므로 $q = 3 + \\sqrt{2}$이다.\n따라서 $\\frac{1}{p} + \\frac{1}{q} = \\frac{1}{3 - \\sqrt{2}} + \\frac{1}{3 + \\sqrt{2}} = \\frac{(3 + \\sqrt{2}) + (3 - \\sqrt{2})}{9 - 2} = \\frac{6}{7}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "도형 조건을 발문에 옮겼다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "p=3-√2, q=3+√2 표시 도식",
      "spec": "p, q 좌표 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선 위 대칭인 두 무리수 점 $p, q$를 구해 역수의 합을 통분·유리화하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$p = 3 - \\sqrt{2}$, $q = 3 + \\sqrt{2}$를 구한 뒤 통분한다.",
    "decisiveStep": "$\\frac{6}{9 - 2} = \\frac{6}{7}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SYM_NUM_LINE_INV_SUM",
      "templateKey": null,
      "why": "수직선 대칭점 역수 합"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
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
            "term": "수직선정사각형"
          }
        ],
        "goal": [
          {
            "term": "역수합"
          }
        ],
        "method": [
          {
            "term": "통분유리화"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_REAL_NUMBER_LINE_TRANSFER",
    "rpmPrimaryRecordId": "M3-RPM-005",
    "problemTypeKey": "PT_M3_REAL_NUMBER_LINE"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "주어진 두 제곱근으로 값을 구할 수 없는 수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "제곱근의 근삿값이 $\\sqrt2\\approx1.414$, $\\sqrt{20}\\approx4.472$이다. 두 제곱근 중 하나에 유리수를 곱하는 방식으로는 근삿값을 구할 수 없는 것은? [4점]",
    "choices": [
      "$\\sqrt{0.02}$",
      "$\\sqrt{0.2}$",
      "$\\sqrt{0.8}$",
      "$\\sqrt{150}$",
      "$\\sqrt{200}$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{0.2} = \\frac{\\sqrt{20}}{10}$, $\\sqrt{0.02} = \\frac{\\sqrt{2}}{10}$, $\\sqrt{0.8} = \\frac{2\\sqrt{20}}{10}$, $\\sqrt{200} = 10\\sqrt{2}$이므로 모두 값을 구할 수 있다.\n반면 $\\sqrt{150}=5\\sqrt6$는 $\\sqrt2$나 $\\sqrt{20}$의 유리수배가 아니다. 실제로 제곱한 비율 $150/2=75$와 $150/20=15/2$가 모두 유리수의 제곱이 아니므로 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$10^{2k}$배와 제곱인 수의 곱으로 변형해 $\\sqrt{2}$ 또는 $\\sqrt{20}$으로 나타낼 수 없는 수를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 제곱근을 $k\\sqrt{2}$ 또는 $k\\sqrt{20}$($k$는 유리수) 꼴로 나타낼 수 있는지 확인한다.",
    "decisiveStep": "$\\sqrt{125} = 5\\sqrt{5}$이므로 구할 수 없음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_APPROX_CANNOT",
      "templateKey": null,
      "why": "근삿값 계산 불가 판별"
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
            "term": "두제곱근근삿값"
          }
        ],
        "goal": [
          {
            "term": "계산불가수"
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
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_REPRESENTATION",
    "rpmPrimaryRecordId": "M3-RPM-006",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "소수 제곱근을 주어진 무리수 문자로 나타내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "소수점이동",
      "문자표현"
    ],
    "content": "$\\sqrt{5} = x$일 때, $\\sqrt{0.0125}$를 $x$를 이용하여 바르게 나타낸 것은? [4점]",
    "choices": [
      "$0.0005x$",
      "$0.005x$",
      "$0.01x$",
      "$0.05x$",
      "$0.5x$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{0.0125} = \\sqrt{\\frac{125}{10000}} = \\sqrt{\\frac{5^2 \\times 5}{100^2}} = \\frac{5\\sqrt{5}}{100} = 0.05\\sqrt{5} = 0.05x$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 $100^2$으로 만들고 분자에서 제곱인 인수를 꺼내 $x$로 나타내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$0.0125 = \\frac{25 \\times 5}{10000}$으로 분수 변형한다.",
    "decisiveStep": "$\\frac{5\\sqrt{5}}{100} = 0.05x$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DEC_SQRT_EXPR_X",
      "templateKey": null,
      "why": "소수 제곱근 문자 표현"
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
            "term": "소수제곱근"
          }
        ],
        "goal": [
          {
            "term": "문자표현"
          }
        ],
        "method": [
          {
            "term": "분수변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_REPRESENTATION",
    "rpmPrimaryRecordId": "M3-RPM-007",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "넓이 5배씩 커지는 4개 정사각형 연결 밑변 길이 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정사각형",
      "수열합"
    ],
    "content": "정사각형 (가), (나), (다), (라)를 왼쪽부터 밑변이 한 직선 위에 놓이도록 차례로 붙였다. 오른쪽 정사각형은 바로 왼쪽 정사각형의 넓이의 $5$배이고, 전체 밑변의 양 끝은 $P,Q$이다. (가)의 한 변의 길이는 $2$일 때, 선분 $PQ$의 길이는? [5점]",
    "choices": [
      "$12 + 6\\sqrt{5}$",
      "$6 + 12\\sqrt{5}$",
      "$12 + 12\\sqrt{5}$",
      "$12 + 10\\sqrt{5}$",
      "$24$"
    ],
    "answer": "③",
    "solution": "넓이가 $5$배씩 커지므로 이웃한 정사각형의 한 변의 길이는 $\\sqrt{5}$배씩 커진다.\n• (가)의 한 변: $2$\n• (나)의 한 변: $2\\sqrt{5}$\n• (다)의 한 변: $2\\sqrt{5} \\times \\sqrt{5} = 10$\n• (라)의 한 변: $10\\sqrt{5}$\n따라서 선분 $PQ$의 길이는 $2 + 2\\sqrt{5} + 10 + 10\\sqrt{5} = 12 + 12\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "도형 조건을 발문에 옮겼다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "각 정사각형 한 변 2, 2√5, 10, 10√5 표시 도식",
      "spec": "네 변의 길이 2, 2√5, 10, 10√5 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비 $5$배로부터 한 변의 길이 비 $\\sqrt{5}$배를 연속 적용해 네 변의 합을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "한 변의 길이가 $\\sqrt{5}$배씩 커짐을 이용해 네 정사각형의 한 변을 모두 구한다.",
    "decisiveStep": "$2 + 2\\sqrt{5} + 10 + 10\\sqrt{5} = 12 + 12\\sqrt{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOUR_SQ_SCALE_BASE",
      "templateKey": null,
      "why": "확대 정사각형 밑변 합"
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
            "term": "네정사각형"
          }
        ],
        "goal": [
          {
            "term": "선분길이"
          }
        ],
        "method": [
          {
            "term": "넓이비제곱근"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_SQUARE_ROOT_APPLICATION_LENGTH",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_APPLICATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 변형을 이용한 켤레 무리수 식의 값",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "식의값"
    ],
    "content": "$x = \\sqrt{5} + 2$, $y = \\sqrt{5} - 2$일 때, $2xy + 9 - x^2 - y^2$의 값은? [4점]",
    "choices": [
      "$-16$",
      "$-15$",
      "$-11$",
      "$-9$",
      "$-7$"
    ],
    "answer": "⑤",
    "solution": "$2xy + 9 - x^2 - y^2 = 9 - (x^2 - 2xy + y^2) = 9 - (x - y)^2$이다.\n$x - y = (\\sqrt{5} + 2) - (\\sqrt{5} - 2) = 4$이므로 $9 - 4^2 = 9 - 16 = -7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$-(x^2-2xy+y^2)$으로 묶어 완전제곱식으로 만든 뒤 $x-y$를 대입하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$9 - (x - y)^2$으로 인수분해한 뒤 $x - y = 4$를 대입한다.",
    "decisiveStep": "$9 - 16 = -7$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONST_MINUS_SQ_EVAL",
      "templateKey": null,
      "why": "완전제곱식 식의 값"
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
            "term": "켤레무리수"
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
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-027",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수와 합차공식 결합 식의 인수 판별",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "합차공식",
      "인수판별"
    ],
    "content": "다음 중 $x^2a - y^2a$의 인수가 아닌 것은? [4점]",
    "choices": [
      "$x^2a$",
      "$a$",
      "$x + y$",
      "$x - y$",
      "$(x + y)(x - y)$"
    ],
    "answer": "①",
    "solution": "$x^2a - y^2a = a(x^2 - y^2) = a(x + y)(x - y)$이다.\n따라서 $a$, $x + y$, $x - y$, $(x + y)(x - y)$는 모두 인수이지만 $x^2a$는 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $a$와 합차공식으로 완전 인수분해한 뒤 인수가 아닌 항을 고르는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a(x + y)(x - y)$로 인수분해한다.",
    "decisiveStep": "$x^2a$가 인수가 아님을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_DIFF_SQ_NOT_FACTOR",
      "templateKey": null,
      "why": "인수 판별"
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
            "term": "인수아닌것"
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
    "templateKey": "TPL_M3_FACTORIZATION_FACTOR_IDENTIFY",
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해가 바르게 된 것 모두 고르기",
    "category": "인수분해",
    "tags": [
      "인수분해공식",
      "모두고르기"
    ],
    "content": "다음 &lt;보기&gt;에서 인수분해가 바르게 된 것을 모두 고른 것은? [4점]<div class='box'>ㄱ. $(1 - x) - x(1 - x) = (1 - x)^2$<br>ㄴ. $a^2 - 9b^2 = (a - 3b)^2$<br>ㄷ. $x^2 - x + \\frac{1}{4} = \\left(x - \\frac{1}{2}\\right)^2$<br>ㄹ. $2x^2 + 5x - 3 = (2x - 1)(x + 3)$</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. $(1 - x)(1 - x) = (1 - x)^2$ (참)\nㄴ. $a^2 - 9b^2 = (a + 3b)(a - 3b)$ (거짓)\nㄷ. $\\left(x - \\frac{1}{2}\\right)^2 = x^2 - x + \\frac{1}{4}$ (참)\nㄹ. $(2x - 1)(x + 3) = 2x^2 + 5x - 3$ (참)\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 묶기, 합차공식, 분수 완전제곱식, 이차식 인수분해의 정오를 가리는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 전개하여 좌변과 일치하는지 검산한다.",
    "decisiveStep": "ㄱ, ㄷ, ㄹ이 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_SELECT_ALL",
      "templateKey": null,
      "why": "바른 인수분해 고르기"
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
            "term": "다항식보기"
          }
        ],
        "goal": [
          {
            "term": "바른인수분해"
          }
        ],
        "method": [
          {
            "term": "인수분해공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_IDENTITY_CHECK",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 다항식의 공통인수를 갖는 이차식의 미정계수",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "미정계수"
    ],
    "content": "다항식 $3x^2 + ax + 8$의 일차식인 한 인수가 두 다항식 $x^2 - x - 12$, $2x^2 - 5x - 12$의 공통인 인수일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$14$",
      "$-10$",
      "$-11$",
      "$-14$",
      "$-56$"
    ],
    "answer": "④",
    "solution": "$x^2 - x - 12 = (x - 4)(x + 3)$이고 $2x^2 - 5x - 12 = (2x + 3)(x - 4)$이므로 공통인 인수는 $x - 4$이다.\n$3x^2 + ax + 8 = (x - 4)(3x - 2) = 3x^2 - 14x + 8$이므로 $a = -14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 공통인수 $x-4$를 먼저 구한 뒤 세 번째 식의 일차항 계수 $a$를 결정하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 식을 인수분해하여 공통인수 $x - 4$를 구하고 $(x - 4)(3x - 2)$를 전개한다.",
    "decisiveStep": "$a = -14$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_TO_COEFF",
      "templateKey": null,
      "why": "공통인수로 미정계수 구하기"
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
            "term": "공통인수"
          }
        ],
        "goal": [
          {
            "term": "일차항계수"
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
    "templateKey": "TPL_M3_FACTORIZATION_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "연속 합차공식을 이용한 2의 거듭제곱 식의 두 약수 합",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "약수"
    ],
    "content": "자연수 $2^{64} - 1$은 $200$과 $300$ 사이의 두 자연수로 나누어떨어진다. 이때 이 두 자연수의 합은? [5점]",
    "choices": [
      "$560$",
      "$544$",
      "$528$",
      "$514$",
      "$512$"
    ],
    "answer": "⑤",
    "solution": "합차 공식을 연속으로 적용하면\n$2^{64} - 1 = (2^{32} + 1)(2^{16} + 1)(2^8 + 1)(2^8 - 1)$이다.\n$2^8 + 1 = 257$, $2^8 - 1 = 255$이므로 $200$과 $300$ 사이의 두 자연수는 $255$와 $257$이다.\n따라서 두 자연수의 합은 $255 + 257 = 512$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2^{64}-1$에 합차공식을 연속 적용하여 $2^8 \\pm 1$ 인수를 찾아내는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "합차공식을 반복 적용해 $(2^8 + 1)(2^8 - 1) = 257 \\times 255$를 얻는다.",
    "decisiveStep": "$255 + 257 = 512$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POW2_DIFF_SQ_DIVISORS",
      "templateKey": null,
      "why": "2의 거듭제곱 합차 약수"
    },
    "crossConceptKeys": [],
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
            "term": "거듭제곱식"
          }
        ],
        "goal": [
          {
            "term": "두약수합"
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
    "templateKey": "TPL_M3_NUMERICAL_FACTORIZATION_APPLICATION",
    "rpmPrimaryRecordId": "M3-RPM-026",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "연못을 제외한 잔디밭 넓이에서 전체 가로 길이 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "도형넓이"
    ],
    "content": "세로의 길이가 $x + 2y$인 직사각형 모양의 잔디밭 중앙에 한 변의 길이가 $x$인 정사각형 모양의 연못을 만들었더니 남은 잔디밭의 넓이가 $2x^2 + 7xy + 2y^2$이었다. 이때 잔디밭의 가로의 길이는? [5점]",
    "choices": [
      "$2x + y$",
      "$3x + 2y$",
      "$2x + 3y$",
      "$3x + y$",
      "$x + 3y$"
    ],
    "answer": "④",
    "solution": "연못을 포함한 잔디밭 전체의 넓이는 $(2x^2 + 7xy + 2y^2) + x^2 = 3x^2 + 7xy + 2y^2$이다.\n$3x^2 + 7xy + 2y^2 = (x + 2y)(3x + y)$이고 세로의 길이가 $x + 2y$이므로 가로의 길이는 $3x + y$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남은 넓이에 정사각형 연못 넓이 $x^2$을 더한 뒤 이차식을 인수분해해 가로를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "남은 넓이에 $x^2$을 더해 전체 넓이 $3x^2 + 7xy + 2y^2$을 만든 후 인수분해한다.",
    "decisiveStep": "$(x + 2y)(3x + y)$에서 가로 $3x + y$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_LAWN_POND_WIDTH",
      "templateKey": null,
      "why": "연못 제외 잔디밭 가로"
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
            "term": "직사각형"
          },
          {
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "가로길이"
          }
        ],
        "method": [
          {
            "term": "넓이합산후인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "구간 조건에서 완전제곱식 제곱근의 합 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "절댓값"
    ],
    "content": "$0 < x < 6$일 때, $\\sqrt{x^2} + \\sqrt{x^2 - 12x + 36}$을 간단히 하면? [4점]",
    "choices": [
      "$2x - 6$",
      "$2x + 6$",
      "$6$",
      "$0$",
      "$-6$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{x^2} + \\sqrt{x^2 - 12x + 36} = |x| + |x - 6|$이다.\n$0 < x < 6$이므로 $x > 0$, $x - 6 < 0$이다.\n따라서 $x + (6 - x) = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0<x<6$ 조건에서 $|x| + |x-6|$을 부호에 따라 풀어 상수 $6$을 얻는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$|x| = x$, $|x - 6| = 6 - x$로 절댓값을 푼다.",
    "decisiveStep": "$x + (6 - x) = 6$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_RADICAL_ABS",
      "templateKey": null,
      "why": "완전제곱식 절댓값"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "범위"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
          }
        ],
        "method": [
          {
            "term": "절댓값"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ABSOLUTE",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "분수 계수 포함 두 완전제곱식에서 미정계수 곱 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "다음 두 다항식이 모두 완전제곱식이 될 때, 양수 $a, b$에 대하여 $ab$의 값은? [4점]<div class='box'>$ax^2 + 20x + 25$, $\\qquad \\frac{1}{25}x^2 - bx + \\frac{1}{4}$</div>",
    "choices": [
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{4}{5}$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$ax^2 + 20x + 25 = (2x + 5)^2 = 4x^2 + 20x + 25$이므로 양수 $a = 4$이다.\n$\\frac{1}{25}x^2 - bx + \\frac{1}{4} = \\left(\\frac{1}{5}x - \\frac{1}{2}\\right)^2 = \\frac{1}{25}x^2 - \\frac{1}{5}x + \\frac{1}{4}$이므로 양수 $b = \\frac{1}{5}$이다.\n따라서 $ab = 4 \\times \\frac{1}{5} = \\frac{4}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $a$와 분수 일차항 계수 $b$를 각각 완전제곱식 조건으로 구해 곱하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식의 가운데 항 $2AB$ 공식을 두 식에 각각 적용한다.",
    "decisiveStep": "$a = 4, b = \\frac{1}{5}$에서 $ab = \\frac{4}{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_PERFECT_SQ_PROD",
      "templateKey": null,
      "why": "두 완전제곱식 계수 곱"
    },
    "crossConceptKeys": [],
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
            "term": "두이차식"
          }
        ],
        "goal": [
          {
            "term": "계수곱"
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
    "templateKey": "TPL_M3_FACTORIZATION_SQUARE_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-023",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이변수 이차식 인수분해 항등식에서 두 계수 곱",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "미정계수"
    ],
    "content": "$10x^2 - 7xy + Ay^2$이 $(2x - 3y)(5x + By)$로 인수분해될 때, 상수 $A, B$에 대하여 $AB$의 값은? [4점]",
    "choices": [
      "$48$",
      "$24$",
      "$-12$",
      "$-24$",
      "$-48$"
    ],
    "answer": "⑤",
    "solution": "$(2x - 3y)(5x + By) = 10x^2 + (2B - 15)xy - 3By^2 = 10x^2 - 7xy + Ay^2$이므로\n$2B - 15 = -7 \\implies B = 4$이고 $A = -3B = -12$이다.\n따라서 $AB = -12 \\times 4 = -48$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식 전개에서 $xy$ 계수와 $y^2$ 계수를 비교해 $AB$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 전개하여 $xy$항과 $y^2$항의 계수를 비교한다.",
    "decisiveStep": "$B = 4, A = -12$에서 $AB = -48$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_BIVAR_FACTOR_AB_PROD",
      "templateKey": null,
      "why": "이변수 인수분해 계수 곱"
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
            "term": "인수분해등식"
          }
        ],
        "goal": [
          {
            "term": "계수곱"
          }
        ],
        "method": [
          {
            "term": "전개비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "무리수 역수 합 표현이 원래 수의 몇 배인지 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "비율"
    ],
    "content": "[서술형 1] $a = \\sqrt{11}$일 때, $a + \\frac{1}{a}$은 $a$의 값의 몇 배인지 구하시오. [6점]",
    "choices": [],
    "answer": "$\\frac{12}{11}$배",
    "solution": "$a = \\sqrt{11}$이므로 $\\frac{1}{a} = \\frac{1}{\\sqrt{11}} = \\frac{\\sqrt{11}}{11} = \\frac{1}{11}a$이다.\n따라서 $a + \\frac{1}{a} = a + \\frac{1}{11}a = \\frac{12}{11}a$이므로 $a$의 값의 $\\frac{12}{11}$배이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화하여 $\\frac{1}{a} = \\frac{a}{11}$로 나타낸 뒤 배수를 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{\\sqrt{11}}$을 유리화하여 $a$로 묶는다.",
    "decisiveStep": "$\\left(1 + \\frac{1}{11}\\right)a = \\frac{12}{11}a$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_RATIO_MULT",
      "templateKey": null,
      "why": "무리수 역수 배수"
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
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "배수"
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
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_REPRESENTATION",
    "rpmPrimaryRecordId": "M3-RPM-007",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "자연수 변의 길이 조건과 제곱수 조건을 결합한 도형 넓이",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "소인수분해",
      "도형넓이"
    ],
    "content": "[서술형 2] 큰 직사각형의 왼쪽 전체는 정사각형 $A$이고, 오른쪽은 위쪽 정사각형 $C$와 아래쪽 직사각형 $B$로 나뉜다. 두 정사각형 $A, C$의 넓이가 각각 $\\frac{12}{7}x$, $25 - x$이고 모든 도형의 변의 길이가 자연수일 때, 직사각형 $B$의 넓이를 구하시오. (단, $x$는 자연수) [7점]",
    "choices": [],
    "answer": "$8$",
    "solution": "정사각형 $A$의 넓이 $\\frac{12}{7}x = \\frac{2^2 \\times 3}{7}x$가 자연수의 제곱이 되려면 $x = 21k^2$ ($k$는 자연수) 꼴이어야 한다.\n또한 정사각형 $C$의 넓이 $25 - x > 0$이므로 $21k^2 < 25 \\implies k = 1$, $x = 21$이다.\n(이때 $C$의 넓이는 $25 - 21 = 4 = 2^2$으로 자연수의 제곱이다.)\n정사각형 $A$의 넓이는 $\\frac{12}{7} \\times 21 = 36$이므로 한 변의 길이는 $6$이고, 정사각형 $C$의 한 변의 길이는 $2$이다.\n따라서 직사각형 $B$의 가로와 세로의 길이는 각각 $2$와 $6 - 2 = 4$이므로 직사각형 $B$의 넓이는 $2 \\times 4 = 8$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "도형 조건을 발문에 옮겼다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "A 한 변 6, C 한 변 2, B 가로 2·세로 4 표시 도식",
      "spec": "변 길이 6, 2, 4 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 제곱수 조건과 양수 범위 조건을 연립해 유일한 자연수 $x=21$을 구하고 도형 넓이를 계산하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$\\frac{12}{7}x$가 제곱수가 되도록 $x = 21k^2$을 세운 뒤 $25 - x > 0$으로 $x = 21$을 확정한다.",
    "decisiveStep": "$A$의 한 변 $6$, $C$의 한 변 $2$에서 $B$의 넓이 $2 \\times 4 = 8$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIV_SQRT_RECT_SPLIT",
      "templateKey": null,
      "why": "제곱수 조건 분할 직사각형"
    },
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_SQUARE",
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "분할직사각형"
          }
        ],
        "goal": [
          {
            "term": "부분넓이"
          }
        ],
        "method": [
          {
            "term": "제곱수조건"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_SQUARE_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "치환 인수분해를 이용한 직사각형의 둘레 구하기",
    "category": "인수분해",
    "tags": [
      "치환인수분해",
      "도형둘레"
    ],
    "content": "[서술형 3] 넓이가 $x^2 + 2xy + y^2 - 4x - 4y - 21$인 직사각형이 있다. 이 직사각형의 가로와 세로의 길이가 각각 $x, y$의 계수가 자연수인 일차식일 때, 이 직사각형의 둘레의 길이를 $x, y$에 대한 식으로 나타내시오. [7점]",
    "choices": [],
    "answer": "$4x + 4y - 8$",
    "solution": "$x^2 + 2xy + y^2 - 4x - 4y - 21 = (x + y)^2 - 4(x + y) - 21$이다.\n$x + y = A$로 치환하면 $A^2 - 4A - 21 = (A - 7)(A + 3) = (x + y - 7)(x + y + 3)$이다.\n따라서 직사각형의 가로와 세로의 길이가 각각 $x + y - 7$, $x + y + 3$이므로\n둘레의 길이는 $2\\{(x + y - 7) + (x + y + 3)\\} = 2(2x + 2y - 4) = 4x + 4y - 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y$를 치환해 넓이 식을 인수분해한 뒤 둘레를 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$(x + y)^2 - 4(x + y) - 21$을 $(x + y - 7)(x + y + 3)$으로 인수분해한다.",
    "decisiveStep": "$2(2x + 2y - 4) = 4x + 4y - 8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SUBST_RECT_PERIM",
      "templateKey": null,
      "why": "치환 인수분해 직사각형 둘레"
    },
    "crossConceptKeys": [
      "CC_SUBSTITUTION_FACTORIZATION"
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
            "term": "직사각형넓이"
          }
        ],
        "goal": [
          {
            "term": "둘레"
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
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  }
];
