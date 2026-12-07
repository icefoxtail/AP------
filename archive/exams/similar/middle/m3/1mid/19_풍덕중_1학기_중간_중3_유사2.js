/* 2019학년도 풍덕중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "19_풍덕중_1학기_중간_중3_유사2";
window.examDisplayTitle = "19_풍덕중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "19_풍덕중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/19_풍덕중_1학기_중간_중3_기출.js",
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "근호 없이 나타낸 제곱근의 부호 오류 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "오류판별"
    ],
    "content": "다음 중 수를 근호를 사용하지 않고 나타낸 것이 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{64} = 8$",
      "$\\sqrt{(-9)^2} = 9$",
      "$\\sqrt{3.0625} = 1.75$",
      "$-\\sqrt{0.25} = 0.5$",
      "$-\\sqrt{\\left(-\\frac{2}{5}\\right)^2} = -\\frac{2}{5}$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{64} = 8$, $\\sqrt{(-9)^2} = 9$, $\\sqrt{\\frac{49}{16}} = \\frac{7}{4}$, $-\\sqrt{\\left(-\\frac{2}{5}\\right)^2} = -\\frac{2}{5}$는 모두 옳다.\n반면 $-\\sqrt{0.25} = -0.5 \\neq 0.5$이므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 앞의 음의 부호와 근호 안 제곱의 부호를 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 근호 밖 부호에 유의하여 유리수로 바꾼다.",
    "decisiveStep": "$-\\sqrt{0.25} = -0.5$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_NO_RAD_FALSE",
      "templateKey": null,
      "why": "근호 벗기기 오류 판별"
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
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "오류식"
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
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ROOT_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER",
    "conceptClusterKey": "정수 부분 조건을 만족하는 자연수 개수 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "자연수개수"
    ],
    "content": "$\\sqrt{x} - 4$의 정수 부분이 $2$일 때, 이를 만족시키는 자연수 $x$의 개수는? [4점]",
    "choices": [
      "$1$개",
      "$11$개",
      "$12$개",
      "$13$개",
      "$15$개"
    ],
    "answer": "④",
    "solution": "$\\sqrt{x} - 4$의 정수 부분이 $2$이므로 $2 \\le \\sqrt{x} - 4 < 3$이다.\n각 변에 $4$를 더하면 $6 \\le \\sqrt{x} < 7$이고, 제곱하면 $36 \\le x < 49$이다.\n따라서 만족하는 자연수 $x$는 $36$부터 $48$까지 $49 - 36 = 13$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 부분이 $2$인 부등식 범위를 세워 제곱한 뒤 자연수 개수를 세는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2 \\le \\sqrt{x} - 4 < 3$에서 $x$의 범위를 구한다.",
    "decisiveStep": "$36 \\le x < 49$에서 $13$개를 세는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_PART_NAT_COUNT",
      "templateKey": null,
      "why": "정수 부분 자연수 개수"
    },
    "crossConceptKeys": [
      "CC_INT_PART_FRAC_PART",
      "CC_REAL_NUMBER_INEQUALITY"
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
            "term": "정수부분"
          }
        ],
        "goal": [
          {
            "term": "자연수개수"
          }
        ],
        "method": [
          {
            "term": "부등식제곱"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "구간 내 분수 제곱근이 유리수가 되는 자연수 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "소인수분해"
    ],
    "content": "$20 \\le x \\le 35$인 자연수 $x$에 대하여 $\\sqrt{\\frac{x}{175}}$이 유리수가 되도록 하는 $x$의 값은? [4점]",
    "choices": [
      "$32$",
      "$28$",
      "$25$",
      "$21$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$175 = 5^2 \\times 7$이므로 $\\sqrt{\\frac{x}{175}}$이 유리수가 되려면 $x = 7k^2$ ($k$는 자연수) 꼴이어야 한다.\n$20 \\le 7k^2 \\le 35$를 만족하는 자연수 $k$는 $k = 2$뿐이므로 $x = 7 \\times 2^2 = 28$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$175=5^2\\times 7$을 소인수분해해 주어진 구간 안의 $7k^2$ 꼴 수를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "분모를 소인수분해해 분자가 $7k^2$ 꼴이어야 함을 파악한다.",
    "decisiveStep": "$20 \\le 7k^2 \\le 35$에서 $k=2$, $x=28$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FRAC_SQRT_RAT_RANGE",
      "templateKey": null,
      "why": "구간 내 유리수 조건"
    },
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_SQUARE",
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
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
          },
          {
            "term": "분수제곱근"
          }
        ],
        "goal": [
          {
            "term": "자연수"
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
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_SQUARE_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "한 무리수의 소수 부분으로 정수배 무리수 소수 부분 나타내기",
    "category": "제곱근과 실수",
    "tags": [
      "소수부분",
      "무리수표현"
    ],
    "content": "$\\sqrt{3}$의 소수 부분을 $a$라 할 때, $\\sqrt{27}$의 소수 부분을 $a$를 사용하여 나타내면? [4점]",
    "choices": [
      "$3a - 2$",
      "$3a$",
      "$3a - 1$",
      "$3a + 2$",
      "$3a - 3$"
    ],
    "answer": "①",
    "solution": "$1 < \\sqrt{3} < 2$이므로 $\\sqrt{3} = 1 + a$이다.\n$\\sqrt{27} = 3\\sqrt{3} = 3(1 + a) = 3 + 3a$이고, $5 < \\sqrt{27} < 6$이므로 $\\sqrt{27}$의 정수 부분은 $5$이다.\n따라서 $\\sqrt{27}$의 소수 부분은 $(3 + 3a) - 5 = 3a - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3a$가 $2$보다 크므로 $\\sqrt{27}$의 정수 부분 $5$를 빼서 $3a-2$로 나타내야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{3} = 1 + a$를 대입하고 $\\sqrt{27}$의 정수 부분 $5$를 뺀다.",
    "decisiveStep": "$(3 + 3a) - 5 = 3a - 2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FRAC_PART_MULT_EXPR",
      "templateKey": null,
      "why": "소수 부분 배수 표현"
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
            "term": "소수부분"
          }
        ],
        "goal": [
          {
            "term": "소수부분표현"
          }
        ],
        "method": [
          {
            "term": "정수부분차감"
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
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 덧셈과 뺄셈 기본 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "근호정리"
    ],
    "content": "$\\sqrt{75} + \\sqrt{3} - \\sqrt{12}$를 간단히 하면? [4점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$3\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{75} + \\sqrt{3} - \\sqrt{12} = 5\\sqrt{3} + \\sqrt{3} - 2\\sqrt{3} = 4\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 항을 $k\\sqrt{3}$ 꼴로 고쳐 동류항을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{75}=5\\sqrt{3}$, $\\sqrt{12}=2\\sqrt{3}$으로 정리한다.",
    "decisiveStep": "$(5 + 1 - 2)\\sqrt{3} = 4\\sqrt{3}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ADD_SUB_BASIC",
      "templateKey": null,
      "why": "제곱근 덧셈 뺄셈"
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
            "term": "동류항정리"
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
    "rpmPrimaryRecordId": "M3-RPM-009",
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
    "conceptClusterKey": "근호 안 문자를 넣어 곱 ab 역산하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호변형",
      "미지수역산"
    ],
    "content": "$a > 0$, $b > 0$이고 $2a\\sqrt{\\frac{b}{a}} + 5b\\sqrt{\\frac{a}{b}} = 28$일 때, $ab$의 값은? [4점]",
    "choices": [
      "$16$",
      "$12$",
      "$8$",
      "$7$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$a > 0, b > 0$이므로 $2a\\sqrt{\\frac{b}{a}} + 5b\\sqrt{\\frac{a}{b}} = 2\\sqrt{ab} + 5\\sqrt{ab} = 7\\sqrt{ab}$이다.\n$7\\sqrt{ab} = 28$에서 $\\sqrt{ab} = 4$이므로 $ab = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 밖의 양수 문자를 근호 안으로 넣어 $7\\sqrt{ab}=28$에서 $ab$를 역산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a, b$를 제곱해 근호 안으로 넣어 $\\sqrt{ab}$로 묶는다.",
    "decisiveStep": "$7\\sqrt{ab} = 28 \\implies ab = 16$을 구하는 단계.",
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
            "term": "무리수합"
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
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_REPRESENTATION",
    "rpmPrimaryRecordId": "M3-RPM-007",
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "구간 조건에서 세 제곱근 절댓값 식 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "절댓값"
    ],
    "content": "$4 < x < 5$일 때, $\\sqrt{(x - 4)^2} - \\sqrt{(5 - x)^2} + \\sqrt{(x - 5)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$4 - x$",
      "$x - 4$",
      "$3x - 14$",
      "$-x + 6$",
      "$x - 14$"
    ],
    "answer": "②",
    "solution": "$4 < x < 5$이므로 $x - 4 > 0$, $5 - x > 0$, $x - 5 < 0$이다.\n따라서 주어진 식은 $|x - 4| - |5 - x| + |x - 5| = (x - 4) - (5 - x) + (5 - x) = x - 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5-x$와 $x-5$의 절댓값 부호를 구별해 정리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 항의 부호를 판별하여 절댓값을 푼다.",
    "decisiveStep": "$-(5-x)+(5-x)=0$으로 소거되어 $x-4$가 남음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_RADICAL_ABS",
      "templateKey": null,
      "why": "세 제곱근 절댓값 정리"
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
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "세 실수의 대소 관계 비교",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "세수비교"
    ],
    "content": "$A = 3\\sqrt{3} - 1$, $B = 4$, $C = 4\\sqrt{3} - 2$일 때, 세 수 $A, B, C$의 대소 관계가 옳은 것은? [4점]",
    "choices": [
      "$A < B < C$",
      "$B < A < C$",
      "$B < C < A$",
      "$C < A < B$",
      "$A < C < B$"
    ],
    "answer": "②",
    "solution": "$3\\sqrt{3} = \\sqrt{27} > \\sqrt{25} = 5$이므로 $A = 3\\sqrt{3} - 1 > 4 = B$이다.\n또 $C - A = (4\\sqrt{3} - 2) - (3\\sqrt{3} - 1) = \\sqrt{3} - 1 > 0$이므로 $C > A$이다.\n따라서 $B < A < C$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 차와 제곱근 어림값으로 세 수의 순서를 가리는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$A$와 $B$, $C$와 $A$의 차의 부호를 각각 비교한다.",
    "decisiveStep": "$B < A < C$임을 확정하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_REAL_ORDER",
      "templateKey": null,
      "why": "세 실수 대소 비교"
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
            "term": "세실수"
          }
        ],
        "goal": [
          {
            "term": "대소비교"
          }
        ],
        "method": [
          {
            "term": "차의부호"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "두 무리수 문자로 다른 두 제곱근의 합 나타내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근변형",
      "문자표현"
    ],
    "content": "$\\sqrt{3} = a$, $\\sqrt{30} = b$일 때, $\\sqrt{243} + \\sqrt{1.2}$를 $a, b$를 사용하여 나타내면? [4점]",
    "choices": [
      "$9a + \\frac{1}{10}b$",
      "$9a + 2b$",
      "$9a + \\frac{1}{5}b$",
      "$3a + \\frac{1}{5}b$",
      "$81a + \\frac{1}{5}b$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{243} = \\sqrt{9^2 \\times 3} = 9\\sqrt{3} = 9a$이고,\n$\\sqrt{1.2} = \\sqrt{\\frac{120}{100}} = \\frac{2\\sqrt{30}}{10} = \\frac{1}{5}\\sqrt{30} = \\frac{1}{5}b$이다.\n따라서 $\\sqrt{243} + \\sqrt{1.2} = 9a + \\frac{1}{5}b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$243$과 $1.2$를 각각 $\\sqrt{3}$과 $\\sqrt{30}$의 유리수배로 고쳐 합하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$243 = 9^2 \\times 3$, $1.2 = \\frac{4 \\times 30}{100}$으로 변형한다.",
    "decisiveStep": "$9a + \\frac{1}{5}b$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPRESS_SUM_AB_SURD",
      "templateKey": null,
      "why": "두 무리수 합 문자 표현"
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
            "term": "두제곱근"
          }
        ],
        "goal": [
          {
            "term": "문자식"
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
    "rpmPrimaryRecordId": "M3-RPM-007",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "유리화 후 근호 소거 이차식 변형을 이용한 곱셈식 값",
    "category": "다항식의 곱셈",
    "tags": [
      "분모의유리화",
      "곱셈공식"
    ],
    "content": "$x = \\frac{\\sqrt{7} - \\sqrt{6}}{\\sqrt{7} + \\sqrt{6}}$일 때, $(x^2 - 26x + 6)(x^2 - 26x - 6)$의 값은? [4점]",
    "choices": [
      "$37$",
      "$35$",
      "$-1$",
      "$-24$",
      "$-35$"
    ],
    "answer": "⑤",
    "solution": "$x = \\frac{(\\sqrt{7} - \\sqrt{6})^2}{7 - 6} = 13 - 2\\sqrt{42}$이므로 $x - 13 = -2\\sqrt{42}$이다.\n양변을 제곱하면 $x^2 - 26x + 169 = 168 \\implies x^2 - 26x = -1$이다.\n따라서 $(x^2 - 26x + 6)(x^2 - 26x - 6) = (-1 + 6)(-1 - 6) = 5 \\times (-7) = -35$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화한 뒤 유리수 $13$을 이항·제곱해 $x^2-26x=-1$을 얻어 대입하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$x = 13 - 2\\sqrt{42}$에서 $x - 13 = -2\\sqrt{42}$를 제곱해 $x^2 - 26x$의 값을 구한다.",
    "decisiveStep": "$(-1 + 6)(-1 - 6) = -35$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAT_QUAD_PROD_EVAL",
      "templateKey": null,
      "why": "유리화 이차식 곱 값"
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
            "term": "식의값"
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
    "hold": "",
    "templateKey": "TPL_M3_MULTIPLICATION_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-019",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 정리와 분수 유리화를 결합한 뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "제곱근덧셈뺄셈"
    ],
    "content": "$\\sqrt{108} - \\frac{7}{2\\sqrt{3}} - 4\\sqrt{3}$을 간단히 하면? [4점]",
    "choices": [
      "$\\frac{11\\sqrt{3}}{6}$",
      "$\\frac{5\\sqrt{3}}{3}$",
      "$\\frac{7\\sqrt{3}}{6}$",
      "$\\frac{5\\sqrt{3}}{6}$",
      "$\\frac{\\sqrt{3}}{6}$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{108} = 6\\sqrt{3}$이고 $\\frac{7}{2\\sqrt{3}} = \\frac{7\\sqrt{3}}{6}$이므로\n$6\\sqrt{3} - \\frac{7\\sqrt{3}}{6} - 4\\sqrt{3} = 2\\sqrt{3} - \\frac{7\\sqrt{3}}{6} = \\frac{5\\sqrt{3}}{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 정리와 분수 유리화 후 통분하여 계수를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{108}=6\\sqrt{3}$, $\\frac{7}{2\\sqrt{3}}=\\frac{7\\sqrt{3}}{6}$으로 고쳐 통분한다.",
    "decisiveStep": "$2\\sqrt{3} - \\frac{7\\sqrt{3}}{6} = \\frac{5\\sqrt{3}}{6}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_FRAC_COMBINE",
      "templateKey": null,
      "why": "유리화 포함 제곱근 가감"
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
    "templateKey": "TPL_M3_RADICAL_RATIONALIZATION",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "conceptClusterKey": "주어진 일차 인수로 이차식 미정계수 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "미정계수"
    ],
    "content": "다항식 $5x^2 + Ax - 8$이 $x + 2$를 인수로 가질 때, 상수 $A$의 값은? [4점]",
    "choices": [
      "$14$",
      "$6$",
      "$4$",
      "$-6$",
      "$-14$"
    ],
    "answer": "②",
    "solution": "$5x^2 + Ax - 8 = (x + 2)(5x - 4) = 5x^2 + 6x - 8$이므로 $A = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $-8$과 이차항 $5x^2$으로부터 나머지 일차 인수를 바로 결정하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x + 2)(5x - 4)$를 전개하여 일차항 계수를 비교한다.",
    "decisiveStep": "$A = 6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GIVEN_FACTOR_MID_COEFF",
      "templateKey": null,
      "why": "일차 인수로 일차항 계수"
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
            "term": "일차인수"
          }
        ],
        "goal": [
          {
            "term": "일차항계수"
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
    "conceptClusterKey": "분수 계수 이차식의 완전제곱식 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "분수계수"
    ],
    "content": "다항식 $\\frac{1}{4}x^2 - 3x + k$가 완전제곱식이 되도록 하는 상수 $k$의 값은? [4점]",
    "choices": [
      "$\\frac{9}{4}$",
      "$3$",
      "$6$",
      "$9$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$\\frac{1}{4}x^2 - 3x + k = \\left(\\frac{1}{2}x - 3\\right)^2 = \\frac{1}{4}x^2 - 3x + 9$이므로 $k = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 분수 $\\frac{1}{4}$인 식의 완전제곱식 상수항을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\left(\\frac{1}{2}x - a\\right)^2$의 일차항 계수 $-a = -3$으로부터 $k = a^2$을 구한다.",
    "decisiveStep": "$k = 3^2 = 9$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FRAC_COEFF_PERFECT_SQ",
      "templateKey": null,
      "why": "분수 계수 완전제곱식"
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
            "term": "상수항"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "사다리꼴 넓이 이차식 인수분해로 높이 구하기",
    "category": "인수분해",
    "tags": [
      "사다리꼴",
      "이차식인수분해"
    ],
    "content": "윗변의 길이가 $3x - 1$, 아랫변의 길이가 $5x - 3$인 사다리꼴의 넓이가 $12x^2 + 2x - 4$일 때, 이 사다리꼴의 높이는? (단, $x > 1$) [4점]",
    "choices": [
      "$3x - 2$",
      "$6x + 4$",
      "$2x + 1$",
      "$4x - 2$",
      "$3x + 2$"
    ],
    "answer": "⑤",
    "solution": "높이를 $h$라 하면 사다리꼴의 넓이는 $\\frac{1}{2}\\{(3x - 1) + (5x - 3)\\}h = \\frac{1}{2}(8x - 4)h = (4x - 2)h$이다.\n$12x^2 + 2x - 4 = 2(6x^2 + x - 2) = 2(2x - 1)(3x + 2) = (4x - 2)(3x + 2)$이므로 높이 $h = 3x + 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "윗변과 아랫변 합의 절반 $4x-2$를 인수로 분리해 사다리꼴의 높이를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "사다리꼴 넓이 공식 $\\frac{1}{2}(\\text{윗변}+\\text{아랫변})h = (4x-2)h$를 세우고 넓이 식을 인수분해한다.",
    "decisiveStep": "$(4x - 2)(3x + 2)$에서 높이 $3x + 2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRAP_AREA_FACTOR_H",
      "templateKey": null,
      "why": "사다리꼴 넓이 인수분해 높이"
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
            "term": "사다리꼴"
          }
        ],
        "goal": [
          {
            "term": "높이"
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
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-028",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차공식 연속 인수분해를 이용한 거듭제곱 식의 약수 합",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "약수합"
    ],
    "content": "$7^8 - 1$의 $10$보다 작은 모든 자연수 약수의 합은? [4점]",
    "choices": [
      "$29$",
      "$28$",
      "$25$",
      "$24$",
      "$21$"
    ],
    "answer": "①",
    "solution": "$7^8 - 1 = (7^4 + 1)(7^2 + 1)(7 + 1)(7 - 1) = (7^4 + 1) \\times 50 \\times 8 \\times 6$이다.\n$50 \\times 8 \\times 6 = 2^5 \\times 3 \\times 5^2$이므로 $10$보다 작은 자연수 약수는 $1, 2, 3, 4, 5, 6, 8$이다.\n($7^8 - 1$은 $7$과 $9$로 나누어떨어지지 않는다.)\n따라서 모든 약수의 합은 $1 + 2 + 3 + 4 + 5 + 6 + 8 = 29$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$7^8-1$을 합차공식으로 분해하고 $50\\times 8\\times 6$의 약수를 조합해 $10$ 미만 약수를 모두 찾는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "합차공식을 연속 적용해 $50 \\times 8 \\times 6$ 인수를 얻고 $1$부터 $9$까지 나눗셈 가능 여부를 확인한다.",
    "decisiveStep": "$1 + 2 + 3 + 4 + 5 + 6 + 8 = 29$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POW_DIFF_SQ_DIV_SUM",
      "templateKey": null,
      "why": "거듭제곱 합차 약수 합"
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
            "term": "약수합"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "항이 4개인 다항식의 3+1 완전제곱식·합차공식 인수분해",
    "category": "인수분해",
    "tags": [
      "항이4개인식",
      "합차공식"
    ],
    "content": "다항식 $x^2 - 4y^2 + 9z^2 - 6xz$를 인수분해하면? [4점]",
    "choices": [
      "$(x + 2y + 3z)(x - 2y - 3z)$",
      "$(x + 2y + 3z)(x - 2y + 3z)$",
      "$(x + 2y - 3z)(x - 2y - 3z)$",
      "$(x - 2y - 3z)^2$",
      "$(x + 2y - 3z)(x - 2y + 3z)$"
    ],
    "answer": "③",
    "solution": "$x^2 - 4y^2 + 9z^2 - 6xz = (x^2 - 6xz + 9z^2) - 4y^2 = (x - 3z)^2 - (2y)^2 = (x + 2y - 3z)(x - 2y - 3z)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$-6xz$ 항을 기준으로 $x, z$ 세 항을 묶어 $(x-3z)^2 - (2y)^2$ 꼴을 포착하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$(x^2 - 6xz + 9z^2) - 4y^2$으로 재배열한 뒤 합차공식을 적용한다.",
    "decisiveStep": "$(x + 2y - 3z)(x - 2y - 3z)$로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOUR_TERM_3PLUS1",
      "templateKey": null,
      "why": "항4개 3+1 묶기 인수분해"
    },
    "crossConceptKeys": [
      "CC_GROUPING_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항4개다항식"
          }
        ],
        "goal": [
          {
            "term": "인수분해"
          }
        ],
        "method": [
          {
            "term": "3+1묶기"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_FACTOR_FORM",
    "rpmPrimaryRecordId": "M3-RPM-022",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 인수분해 조건에서 일차항 계수 불가능한 값",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "계수조건"
    ],
    "content": "$x^2 + Ax - 24$가 계수가 정수인 두 일차식의 곱으로 인수분해될 때, 상수 $A$의 값이 될 수 없는 것은? [4점]",
    "choices": [
      "$-23$",
      "$-5$",
      "$2$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "곱이 $-24$인 두 정수의 합 $A$는 $\\pm(24 - 1) = \\pm 23$, $\\pm(12 - 2) = \\pm 10$, $\\pm(8 - 3) = \\pm 5$, $\\pm(6 - 4) = \\pm 2$이다.\n따라서 $A$의 값이 될 수 없는 것은 $11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 음수 $-24$일 때 두 약수의 차로 가능한 $A$ 값을 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$24$의 약수 쌍의 차를 구한다.",
    "decisiveStep": "$11$이 가능한 목록에 없음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FACTOR_NOT_A",
      "templateKey": null,
      "why": "정수 인수분해 불가능 계수"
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
            "term": "불가능한계수"
          }
        ],
        "method": [
          {
            "term": "약수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_INTEGER_CONSTRAINT",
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "자연수 합 조건에서 상수항의 최댓값과 최솟값의 합",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "최대최소합"
    ],
    "content": "$x^2 + 17x + k$가 $(x + a)(x + b)$로 인수분해될 때, 자연수 $k$의 최댓값과 최솟값의 합은? (단, $a, b$는 자연수) [4점]",
    "choices": [
      "$90$",
      "$88$",
      "$86$",
      "$72$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$a + b = 17$인 자연수 $a, b$에 대하여 $k = ab$이다.\n두 수의 차가 가장 작을 때 곱이 최대이므로 $8 \\times 9 = 72$가 최댓값이고,\n두 수의 차가 가장 클 때 곱이 최소이므로 $1 \\times 16 = 16$이 최솟값이다.\n따라서 최댓값과 최솟값의 합은 $72 + 16 = 88$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a+b=17$인 자연수 곱 $k=ab$의 최댓값과 최솟값을 모두 구해 더하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "합이 일정할 때 곱은 두 수가 가장 가까울 때 최대, 가장 멀 때 최소임을 이용한다.",
    "decisiveStep": "$72 + 16 = 88$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SUM_CONST_MAX_MIN_PROD",
      "templateKey": null,
      "why": "합 일정 곱 최대최소 합"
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
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "최대최소합"
          }
        ],
        "method": [
          {
            "term": "약수짝짓기"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_INTEGER_CONSTRAINT",
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "conceptClusterKey": "공통부분 치환을 이용한 이차식 인수분해",
    "category": "인수분해",
    "tags": [
      "치환인수분해",
      "이차식인수분해"
    ],
    "content": "$(a - b)^2 + 5(a - b) - 14$를 인수분해하면? [4점]",
    "choices": [
      "$(a - b - 7)(a - b + 2)$",
      "$(a + b + 7)(a - b - 2)$",
      "$(a - b + 7)(a - b - 2)$",
      "$(a - b + 7)(a + b - 2)$",
      "$(a - b + 14)(a - b - 1)$"
    ],
    "answer": "③",
    "solution": "$a - b = A$로 치환하면 $A^2 + 5A - 14 = (A + 7)(A - 2) = (a - b + 7)(a - b - 2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a-b$를 한 문자로 치환하여 이차식을 인수분해하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a - b = A$로 놓고 인수분해한 뒤 다시 대입한다.",
    "decisiveStep": "$(a - b + 7)(a - b - 2)$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SUBST_BINOM_FACTOR",
      "templateKey": null,
      "why": "치환 이차식 인수분해"
    },
    "crossConceptKeys": [
      "CC_SUBSTITUTION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "치환가능식"
          }
        ],
        "goal": [
          {
            "term": "인수분해"
          }
        ],
        "method": [
          {
            "term": "치환"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_SUBSTITUTION",
    "rpmPrimaryRecordId": "M3-RPM-025",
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
    "conceptClusterKey": "이차식 인수분해 후 두 일차식 인수의 합 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "일차식합"
    ],
    "content": "$4x^2 - 13x + 3$을 계수가 정수이고 $x$의 계수가 양수인 두 일차식의 곱으로 인수분해할 때, 두 일차식 인수의 합은? [4점]",
    "choices": [
      "$5x + 4$",
      "$5x - 2$",
      "$4x - 4$",
      "$3x - 4$",
      "$5x - 4$"
    ],
    "answer": "⑤",
    "solution": "$4x^2 - 13x + 3 = (4x - 1)(x - 3)$이므로 두 일차식 인수의 합은 $(4x - 1) + (x - 3) = 5x - 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 곱 인수분해로 두 일차식을 찾은 뒤 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$4x^2 - 13x + 3$을 인수분해하여 두 일차식을 더한다.",
    "decisiveStep": "$(4x - 1) + (x - 3) = 5x - 4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUAD_FACTOR_SUM_LIN",
      "templateKey": null,
      "why": "인수분해 두 일차식 합"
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
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "두인수의합"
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
    "templateKey": "TPL_M3_QUADRATIC_FACTORIZATION_SUM",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 변형을 이용한 큰 수의 계산",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "수의계산"
    ],
    "content": "인수분해를 이용하여 다음 식을 계산하면? [4점]<div class='box'>$2026^2 - 2026 \\times 4046 + 2023^2$</div>",
    "choices": [
      "$9$",
      "$6$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$4046 = 2 \\times 2023$이므로 주어진 식은 $2026^2 - 2 \\times 2026 \\times 2023 + 2023^2$이다.\n완전제곱식 $a^2 - 2ab + b^2 = (a - b)^2$을 적용하면 $(2026 - 2023)^2 = 3^2 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4046 = 2 \\times 2023$임을 포착해 완전제곱식으로 묶어 계산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$4046$을 $2 \\times 2023$으로 분해하여 $(a-b)^2$ 꼴을 찾는다.",
    "decisiveStep": "$(2026 - 2023)^2 = 9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_LARGE_NUM_PERFECT_SQ",
      "templateKey": null,
      "why": "완전제곱식 큰 수 계산"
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
            "term": "큰수식"
          }
        ],
        "goal": [
          {
            "term": "계산값"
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
    "templateKey": "TPL_M3_FACTORIZATION_NUMERIC",
    "rpmPrimaryRecordId": "M3-RPM-026",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어진 이차방정식의 미정계수 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의근",
      "미정계수"
    ],
    "content": "이차방정식 $x^2 + (a + 1)x - 15 = 0$의 한 근이 $x = -3$일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$3$",
      "$2$",
      "$-2$",
      "$-3$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "$x = -3$을 대입하면 $(-3)^2 + (a + 1)(-3) - 15 = 0$이므로\n$9 - 3a - 3 - 15 = 0 \\implies -3a - 9 = 0 \\implies a = -3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 근 $x = -3$을 대입해 일차방정식으로 $a$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x = -3$을 방정식에 대입한다.",
    "decisiveStep": "$-3a - 9 = 0 \\implies a = -3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 풀이",
      "l4": "이차방정식의 뜻과 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUAD_SUB_FIND_A",
      "templateKey": null,
      "why": "한 근 대입 상수 구하기"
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
            "term": "이차방정식"
          },
          {
            "term": "한근"
          }
        ],
        "goal": [
          {
            "term": "상수"
          }
        ],
        "method": [
          {
            "term": "대입"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "차 꼴 제곱근이 자연수가 되는 모든 자연수 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "자연수찾기"
    ],
    "content": "[서술형 1] $\\sqrt{45 - n}$이 양의 정수가 되도록 하는 양의 정수 $n$을 모두 구하시오. [4점]",
    "choices": [],
    "answer": "$9, 20, 29, 36, 41, 44$",
    "solution": "$\\sqrt{45 - n}$이 자연수가 되려면 $45 - n$은 $45$보다 작은 자연수의 제곱수인 $1, 4, 9, 16, 25, 36$이어야 한다.\n각 경우의 $n$을 구하면 $n = 44, 41, 36, 29, 20, 9$이므로\n구하는 자연수 $n$은 $9, 20, 29, 36, 41, 44$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$45$보다 작은 $6$개의 제곱수를 모두 찾아 대응하는 자연수 $n$을 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$45 - n = 1^2, 2^2, 3^2, 4^2, 5^2, 6^2$을 차례로 푼다.",
    "decisiveStep": "$6$개의 자연수 $9, 20, 29, 36, 41, 44$를 모두 적는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIFF_SQRT_ALL_NAT",
      "templateKey": null,
      "why": "자연수 조건 모두 구하기"
    },
    "crossConceptKeys": [
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "자연수조건"
          }
        ],
        "goal": [
          {
            "term": "모든자연수"
          }
        ],
        "method": [
          {
            "term": "제곱수"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식의 인수분해와 공통인수 구하기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "이차식인수분해"
    ],
    "content": "[서술형 2] 두 이차식 $6x^2 - x - 15$와 $4x^2 - 9$에 공통인 일차인수 중 두 정수 계수의 최대공약수가 $1$이고 $x$의 계수가 양수인 것을 구하시오. [4점]",
    "choices": [],
    "answer": "$2x + 3$",
    "solution": "$6x^2 - x - 15 = (2x + 3)(3x - 5)$이고,\n$4x^2 - 9 = (2x + 3)(2x - 3)$이다.\n따라서 두 이차식의 공통인수는 $2x + 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 곱 인수분해와 합차공식으로 두 이차식을 분해해 공통인수를 찾는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "두 이차식을 각각 인수분해한다.",
    "decisiveStep": "공통인수 $2x + 3$을 찾는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_TWO",
      "templateKey": null,
      "why": "두 다항식 공통인수"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "두이차식"
          }
        ],
        "goal": [
          {
            "term": "공통인수"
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
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 연속 치환을 이용한 식의 값 구하기",
    "category": "인수분해",
    "tags": [
      "치환인수분해",
      "식의값"
    ],
    "content": "[서술형 3] $a + b = \\sqrt{7} + 3$일 때, $a^2 + 2ab + b^2 - 6a - 6b + 9$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$7$",
    "solution": "$a^2 + 2ab + b^2 - 6a - 6b + 9 = (a + b)^2 - 6(a + b) + 9 = (a + b - 3)^2$이다.\n$a + b = \\sqrt{7} + 3$을 대입하면 $(\\sqrt{7} + 3 - 3)^2 = (\\sqrt{7})^2 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 식을 $(a+b-3)^2$으로 인수분해한 뒤 $a+b$를 대입해 간단히 계산하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$(a+b)^2 - 6(a+b) + 9 = (a+b-3)^2$으로 묶는다.",
    "decisiveStep": "$(\\sqrt{7})^2 = 7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NESTED_PERFECT_SQ_EVAL",
      "templateKey": null,
      "why": "이중 완전제곱식 식의 값"
    },
    "crossConceptKeys": [
      "CC_SUBSTITUTION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "합조건"
          },
          {
            "term": "다항식"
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
  }
];
