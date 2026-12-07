/* 2021학년도 연향중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "21_연향중_1학기_중간_중3_유사2";
window.examDisplayTitle = "21_연향중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "21_연향중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/21_연향중_1학기_중간_중3_기출.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
  totalScore: 100,
  generatedAt: "2026-12-01"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻과 근호 표현 옳은 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것은 모두 몇 개인가? [3점]<div class='box'>ㄱ. $\\sqrt{64} = 8$<br>ㄴ. $\\sqrt{(-7)^2} = -7$<br>ㄷ. $81$의 제곱근은 $\\pm 9$이다.<br>ㄹ. $\\sqrt{64}$의 제곱근은 $\\pm 8$이다.<br>ㅁ. 제곱근 $10$은 $\\sqrt{10}$이다.</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\sqrt{64} = 8$ (옳음)\nㄴ. $\\sqrt{(-7)^2} = |-7| = 7 \\neq -7$ (거짓)\nㄷ. $81$의 제곱근은 $\\pm 9$이다. (옳음)\nㄹ. $\\sqrt{64} = 8$이므로 $8$의 제곱근은 $\\pm\\sqrt{8} = \\pm 2\\sqrt{2}$이다. (거짓)\nㅁ. 제곱근 $10$은 $\\sqrt{10}$을 뜻한다. (옳음)\n따라서 옳은 것은 ㄱ, ㄷ, ㅁ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 정의와 $\\sqrt{a}$ 표현의 차이를 5개 보기로 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기의 근호와 제곱근 정의를 차례로 판별한다.",
    "decisiveStep": "ㄱ, ㄷ, ㅁ의 $3$개가 옳음을 가리는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_COUNT",
      "templateKey": null,
      "why": "제곱근 성질 개수"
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
            "term": "개수"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 근삿값과 소수점 짝수 칸 이동 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의값",
      "소수점이동"
    ],
    "content": "$\\sqrt{7.3}\\approx2.702$, $\\sqrt{73}\\approx8.544$일 때, $\\sqrt{730} + \\sqrt{0.73}$의 근삿값은? [3점]",
    "choices": [
      "$9.3984$",
      "$27.02$",
      "$27.8544$",
      "$27.8744$",
      "$86.2944$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{730} = \\sqrt{7.3 \\times 100} = 10\\sqrt{7.3} \\approx27.02$이고,\n$\\sqrt{0.73} = \\sqrt{\\frac{73}{100}} = \\frac{\\sqrt{73}}{10} \\approx0.8544$이다.\n따라서 $\\sqrt{730} + \\sqrt{0.73} \\approx 27.02 + 0.8544 = 27.8744$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$7.3$과 $73$에 각각 $100$을 곱하고 나누어 두 근삿값을 합산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "소수점을 짝수 칸 이동시켜 주어진 두 값 중 알맞은 것을 선택한다.",
    "decisiveStep": "$27.02 + 0.8544 = 27.8744$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_APPROX_SUM",
      "templateKey": null,
      "why": "제곱근 근삿값 합"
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
            "term": "제곱근값"
          }
        ],
        "goal": [
          {
            "term": "합"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 간단히 하기와 동류항 계수 식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "동류항정리"
    ],
    "content": "$\\sqrt{108} + 8\\sqrt{2} - \\sqrt{50} - 4\\sqrt{3} = a\\sqrt{2} + b\\sqrt{3}$일 때, 두 유리수 $a, b$에 대하여 $a + 2b$의 값은? [3점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{108} = 6\\sqrt{3}$, $\\sqrt{50} = 5\\sqrt{2}$이므로\n$6\\sqrt{3} + 8\\sqrt{2} - 5\\sqrt{2} - 4\\sqrt{3} = 3\\sqrt{2} + 2\\sqrt{3}$이다.\n따라서 $a = 3$, $b = 2$이므로 $a + 2b = 3 + 4 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 제곱인수를 꺼내어 동류항을 정리하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{108}=6\\sqrt{3}$, $\\sqrt{50}=5\\sqrt{2}$로 고쳐 계수를 비교한다.",
    "decisiveStep": "$a=3, b=2$에서 $a+2b=7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_TWO_LIKE",
      "templateKey": null,
      "why": "두 무리수 동류항 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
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
            "term": "계수합"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "실수의 대소 관계 옳지 않은 것 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "오류판별"
    ],
    "content": "다음 중 두 실수의 대소 관계가 옳지 않은 것은? [3점]",
    "choices": [
      "$\\sqrt{21} < 5$",
      "$4\\sqrt{2} > \\sqrt{31}$",
      "$-\\sqrt{19} < -4$",
      "$3 - \\sqrt{5} > 3 - \\sqrt{6}$",
      "$3\\sqrt{2} - 2 > 2\\sqrt{5} - 2$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{21} < \\sqrt{25} = 5$ (옳음)\n$4\\sqrt{2} = \\sqrt{32} > \\sqrt{31}$ (옳음)\n$\\sqrt{19} > \\sqrt{16} = 4$이므로 $-\\sqrt{19} < -4$ (옳음)\n$\\sqrt{5} < \\sqrt{6}$이므로 $-\\sqrt{5} > -\\sqrt{6} \\implies 3 - \\sqrt{5} > 3 - \\sqrt{6}$ (옳음)\n$3\\sqrt{2} = \\sqrt{18} < \\sqrt{20} = 2\\sqrt{5}$이므로 $3\\sqrt{2} - 2 < 2\\sqrt{5} - 2$이다. (옳지 않음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 앞의 계수를 근호 안으로 넣어 대소를 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "양변의 상수를 소거하고 계수를 근호 안으로 넣어 비교한다.",
    "decisiveStep": "$3\\sqrt{2}=\\sqrt{18} < \\sqrt{20}=2\\sqrt{5}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_CMP_FALSE",
      "templateKey": null,
      "why": "실수 대소 오류 판별"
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
            "term": "대소비교"
          }
        ],
        "method": [
          {
            "term": "제곱근"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 표현 중 값이 양수 9와 일치하는 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt;의 수 중 그 값이 $9$인 것은 모두 몇 개인가? [4점]<div class='box'>ㄱ. $\\sqrt{81}$<br>ㄴ. $\\sqrt{(-9)^2}$<br>ㄷ. $81$의 제곱근<br>ㄹ. $(-9)^2$의 양의 제곱근<br>ㅁ. $-\\sqrt{(-9)^2}$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\sqrt{81} = 9$ (해당)\nㄴ. $\\sqrt{(-9)^2} = |-9| = 9$ (해당)\nㄷ. $81$의 제곱근은 $\\pm 9$이다. (제외)\nㄹ. $(-9)^2 = 81$의 양의 제곱근은 $9$이다. (해당)\nㅁ. $-\\sqrt{(-9)^2} = -9$이다. (제외)\n따라서 값이 $9$인 것은 ㄱ, ㄴ, ㄹ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 제곱근 $9$와 제곱근 $\\pm 9$, 음의 부호 $-9$를 정확히 구분하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 보기가 나타내는 수의 값과 부호를 구해 $9$와 같은 것만 고른다.",
    "decisiveStep": "ㄱ, ㄴ, ㄹ의 $3$개가 $9$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_VALUE_COUNT",
      "templateKey": null,
      "why": "제곱근 값 일치 개수"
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
            "term": "개수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "양수 조건에서 제곱근 식 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "부호판별"
    ],
    "content": "$a > 0$일 때, $\\sqrt{(-6a)^2} - \\sqrt{25a^2} + \\sqrt{(-3a)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$-4a$",
      "$-2a$",
      "$2a$",
      "$4a$",
      "$14a$"
    ],
    "answer": "④",
    "solution": "$a > 0$이므로 $-6a < 0$, $5a > 0$, $-3a < 0$이다.\n따라서 $\\sqrt{(-6a)^2} - \\sqrt{25a^2} + \\sqrt{(-3a)^2} = |-6a| - |5a| + |-3a| = 6a - 5a + 3a = 4a$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a>0$일 때 음의 계수가 붙은 항을 양수로 꺼내는 절댓값 정리 문항이다.",
    "level": "중",
    "primaryMethod": "각 항을 절댓값으로 바꾼 뒤 $a>0$ 조건으로 부호를 결정한다.",
    "decisiveStep": "$6a - 5a + 3a = 4a$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ABS_POS",
      "templateKey": null,
      "why": "양수 조건 절댓값"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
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
            "term": "양수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "세 정사각형 넓이의 합과 같은 정사각형 한 변 길이",
    "category": "제곱근과 실수",
    "tags": [
      "정사각형넓이",
      "제곱근활용"
    ],
    "content": "한 변의 길이가 각각 $\\sqrt{7}\\,\\mathrm{m}$, $3\\,\\mathrm{m}$, $\\sqrt{10}\\,\\mathrm{m}$인 정사각형 모양의 세 화단이 있다. 이 세 화단의 넓이의 합과 같은 넓이를 갖는 정사각형 모양의 화단을 새로 만들 때, 새로 만들어진 화단의 한 변의 길이는? [4점]",
    "choices": [
      "$5\\,\\mathrm{m}$",
      "$\\sqrt{20}\\,\\mathrm{m}$",
      "$(3 + \\sqrt{17})\\,\\mathrm{m}$",
      "$26\\,\\mathrm{m}$",
      "$\\sqrt{26}\\,\\mathrm{m}$"
    ],
    "answer": "⑤",
    "solution": "세 화단의 넓이의 합은 $(\\sqrt{7})^2 + 3^2 + (\\sqrt{10})^2 = 7 + 9 + 10 = 26\\,(\\mathrm{m}^2)$이다.\n따라서 넓이가 $26\\,\\mathrm{m}^2$인 정사각형의 한 변의 길이는 $\\sqrt{26}\\,\\mathrm{m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 정사각형의 넓이를 각각 제곱으로 구해 합산한 뒤 다시 양의 제곱근을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 한 변의 길이를 제곱해 더한 넓이에 근호를 씌운다.",
    "decisiveStep": "$7 + 9 + 10 = 26$에서 한 변 $\\sqrt{26}\\,\\mathrm{m}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SUM_SQ_AREA_SIDE",
      "templateKey": null,
      "why": "정사각형 넓이 합 한 변"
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
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "한변의길이"
          }
        ],
        "method": [
          {
            "term": "넓이합"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수와 수직선 성질 조합 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의성질",
      "수직선",
      "보기조합"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것만을 있는 대로 고른 것은? [4점]<div class='box'>ㄱ. $\\sqrt{3}$과 $\\sqrt{5}$ 사이에는 무수히 많은 유리수가 있다.<br>ㄴ. 무리수만으로 수직선을 완전히 메울 수 있다.<br>ㄷ. 서로 다른 두 유리수 사이에는 무리수가 존재하지 않는다.<br>ㄹ. 모든 실수는 각각 수직선 위의 한 점에 대응한다.</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄹ",
      "ㄴ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. 서로 다른 두 실수 사이에는 무수히 많은 유리수와 무리수가 있다. (옳음)\nㄴ. 수직선은 유리수와 무리수 전체(실수)로 완전히 메울 수 있다. (거짓)\nㄷ. 서로 다른 두 유리수 사이에도 무수히 많은 무리수가 있다. (거짓)\nㄹ. 모든 실수는 수직선 위의 한 점에 일대일 대응한다. (옳음)\n따라서 옳은 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수의 조밀성과 수직선의 완비성을 4개 보기로 확인하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "유리수·무리수 사이의 조밀성과 수직선 대응 성질을 판별한다.",
    "decisiveStep": "ㄱ, ㄹ만 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_COMBO",
      "templateKey": null,
      "why": "실수 성질 조합"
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
            "term": "옳은보기"
          }
        ],
        "method": [
          {
            "term": "수직선성질"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 정리 후 두 무리수 계수의 차",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "계수차"
    ],
    "content": "$9\\sqrt{2} - \\sqrt{98} + \\sqrt{80} - 6\\sqrt{5} = a\\sqrt{2} + b\\sqrt{5}$일 때, 두 유리수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$4$",
      "$2$",
      "$0$",
      "$-2$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{98} = 7\\sqrt{2}$, $\\sqrt{80} = 4\\sqrt{5}$이므로\n$9\\sqrt{2} - 7\\sqrt{2} + 4\\sqrt{5} - 6\\sqrt{5} = 2\\sqrt{2} - 2\\sqrt{5}$이다.\n따라서 $a = 2$, $b = -2$이므로 $a - b = 2 - (-2) = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동류항을 정리해 음수 계수 $b=-2$까지 정확히 읽고 차를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{98}$과 $\\sqrt{80}$을 간단히 한 뒤 $\\sqrt{2}, \\sqrt{5}$의 계수를 구한다.",
    "decisiveStep": "$a=2, b=-2$에서 $a-b=4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COEFF_DIFF",
      "templateKey": null,
      "why": "동류항 계수의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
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
            "term": "계수차"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모 유리화 후 두 무리수 식의 곱",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "제곱근곱셈"
    ],
    "content": "$a = \\sqrt{48} - \\frac{6}{\\sqrt{3}}$, $b = \\frac{\\sqrt{21}}{6\\sqrt{7}} + \\frac{5}{2\\sqrt{3}}$일 때, $ab$의 값은? [4점]",
    "choices": [
      "$1$",
      "$3$",
      "$2\\sqrt{3}$",
      "$3\\sqrt{3}$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$a = 4\\sqrt{3} - 2\\sqrt{3} = 2\\sqrt{3}$이고,\n$b = \\frac{\\sqrt{3}}{6} + \\frac{5\\sqrt{3}}{6} = \\frac{6\\sqrt{3}}{6} = \\sqrt{3}$이다.\n따라서 $ab = 2\\sqrt{3} \\times \\sqrt{3} = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a, b$를 각각 유리화·약분하여 $\\sqrt{3}$ 꼴로 간단히 한 뒤 곱하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a$와 $b$를 각각 유리화해 간단히 만든 후 곱한다.",
    "decisiveStep": "$b = \\frac{\\sqrt{3}}{6} + \\frac{5\\sqrt{3}}{6} = \\sqrt{3}$에서 $ab=6$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_PROD",
      "templateKey": null,
      "why": "유리화 두 식의 곱"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION",
      "CC_RADICAL_MULTIPLICATION"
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
            "term": "곱"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "세 정사각형을 이어 붙인 도형의 둘레",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정사각형둘레",
      "제곱근덧셈"
    ],
    "content": "왼쪽부터 넓이가 $20\\,\\mathrm{cm}^2$, $45\\,\\mathrm{cm}^2$, $80\\,\\mathrm{cm}^2$인 순서로 세 정사각형을 놓는다. 밑변이 한 직선 위에 놓이도록 이어 붙여 새로운 도형을 만들었다. 이 도형 전체의 둘레의 길이는? [4점]",
    "choices": [
      "$18\\sqrt{5}\\,\\mathrm{cm}$",
      "$22\\sqrt{5}\\,\\mathrm{cm}$",
      "$24\\sqrt{5}\\,\\mathrm{cm}$",
      "$26\\sqrt{5}\\,\\mathrm{cm}$",
      "$36\\sqrt{5}\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "세 정사각형의 한 변의 길이는 각각 $\\sqrt{20} = 2\\sqrt{5}\\,\\mathrm{cm}$, $\\sqrt{45} = 3\\sqrt{5}\\,\\mathrm{cm}$, $\\sqrt{80} = 4\\sqrt{5}\\,\\mathrm{cm}$이다.\n가로 방향 변의 길이 합은 $2(2\\sqrt{5} + 3\\sqrt{5} + 4\\sqrt{5}) = 18\\sqrt{5}\\,\\mathrm{cm}$이고,\n세로 방향 변의 길이 합은 $2 \\times 4\\sqrt{5} = 8\\sqrt{5}\\,\\mathrm{cm}$이다.\n따라서 도형 전체의 둘레의 길이는 $18\\sqrt{5} + 8\\sqrt{5} = 26\\sqrt{5}\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "밑변이 한 직선 위에 나란히 붙은 넓이 20, 45, 80인 세 정사각형 도형 작도",
      "spec": "크기 순 세 정사각형을 밑변 정렬 배치, 내부에 넓이 20cm², 45cm², 80cm² 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "한 변 길이 2√5, 3√5, 4√5와 둘레 합 표기 도식",
      "spec": "가로·세로 둘레 경로 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이에서 각 변의 길이를 $a\\sqrt{5}$ 꼴로 구해 전체 둘레를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "세 변의 길이를 구해 가로 방향과 세로 방향 변의 길이를 합산한다.",
    "decisiveStep": "$18\\sqrt{5} + 8\\sqrt{5} = 26\\sqrt{5}\\,\\mathrm{cm}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_SQ_PERIM",
      "templateKey": null,
      "why": "세 정사각형 둘레"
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
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "둘레"
          }
        ],
        "method": [
          {
            "term": "제곱근덧셈"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "전개식 일차항 계수 조건으로 이차항 계수 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "미정계수"
    ],
    "content": "$(4x - 3)(ax + 5)$의 전개식에서 $x$의 계수가 $14$일 때, $x^2$의 계수는? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$-8$",
      "$2$",
      "$4$",
      "$8$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$(4x - 3)(ax + 5) = 4ax^2 + (20 - 3a)x - 15$이다.\n$x$의 계수가 $14$이므로 $20 - 3a = 14 \\implies 3a = 6 \\implies a = 2$이다.\n따라서 $x^2$의 계수는 $4a = 4 \\times 2 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수 조건으로부터 $a$를 구한 뒤 이차항 계수 $4a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x$의 계수 $20-3a=14$에서 $a$를 먼저 구한다.",
    "decisiveStep": "$a=2$를 구해 $x^2$ 계수 $4a=8$을 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_SOLVE_COEFF",
      "templateKey": null,
      "why": "전개식 미정계수 역산"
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
            "term": "이차항계수"
          }
        ],
        "method": [
          {
            "term": "전개"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분수 상수항을 포함한 완전제곱식 계수 차",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$(x - a)^2 = x^2 - bx + \\frac{1}{25}$일 때, $b - a$의 값은? (단, $a, b$는 상수이고 $a > 0$이다.) [4점]",
    "choices": [
      "$\\frac{1}{25}$",
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{4}{5}$"
    ],
    "answer": "②",
    "solution": "$(x - a)^2 = x^2 - 2ax + a^2 = x^2 - bx + \\frac{1}{25}$이므로\n$a^2 = \\frac{1}{25}$이고 $a > 0$에서 $a = \\frac{1}{5}$이다.\n따라서 $b = 2a = \\frac{2}{5}$이므로 $b - a = \\frac{2}{5} - \\frac{1}{5} = \\frac{1}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 상수항 $\\frac{1}{25}$에서 양수 $a$와 일차항 계수 $b$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a^2 = \\frac{1}{25}$ ($a>0$)에서 $a$를 구하고 $b=2a$를 구한다.",
    "decisiveStep": "$b - a = \\frac{2}{5} - \\frac{1}{5} = \\frac{1}{5}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FRAC_SQUARE_COEFF",
      "templateKey": null,
      "why": "분수 완전제곱식 계수"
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
            "term": "완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "계수차"
          }
        ],
        "method": [
          {
            "term": "전개"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "직육면체의 겉넓이 다항식 전개",
    "category": "다항식의 곱셈",
    "tags": [
      "직육면체겉넓이",
      "다항식의전개"
    ],
    "content": "다음 세 모서리의 길이가 각각 $2x + 3$, $x - 1$, $2x - 3$인 직육면체의 겉넓이는? (단, $x > \\frac{3}{2}$) [4점]",
    "choices": [
      "$16x^2 - 8x - 18$",
      "$8x^2 - 4x - 9$",
      "$16x^2 + 8x - 18$",
      "$16x^2 - 8x + 18$",
      "$16x^2 - 12x - 18$"
    ],
    "answer": "①",
    "solution": "직육면체의 겉넓이는\n$2\\{(2x + 3)(x - 1) + (x - 1)(2x - 3) + (2x - 3)(2x + 3)\\}$이다.\n각 항을 전개하면\n$(2x + 3)(x - 1) = 2x^2 + x - 3$,\n$(x - 1)(2x - 3) = 2x^2 - 5x + 3$,\n$(2x - 3)(2x + 3) = 4x^2 - 9$이다.\n세 식의 합은 $8x^2 - 4x - 9$이므로 겉넓이는 $2(8x^2 - 4x - 9) = 16x^2 - 8x - 18$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 2x+3, 세로 x-1, 높이 2x-3인 직육면체 겨냥도 작도",
      "spec": "직육면체 모서리 치수 2x+3, x-1, 2x-3 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "마주 보는 세 쌍의 면 넓이 합 2(ab+bc+ca) 도식",
      "spec": "세 직사각형 면 넓이 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 세 면 넓이를 곱셈 공식으로 전개한 뒤 $2$배하여 겉넓이를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2(ab + bc + ca)$ 공식에 세 모서리 식을 대입해 전개한다.",
    "decisiveStep": "$2(8x^2 - 4x - 9) = 16x^2 - 8x - 18$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CUBOID_SURFACE_POLY",
      "templateKey": null,
      "why": "직육면체 겉넓이 전개"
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
            "term": "직육면체"
          }
        ],
        "goal": [
          {
            "term": "겉넓이"
          }
        ],
        "method": [
          {
            "term": "전개"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "치환을 이용한 삼항식 곱셈 전개",
    "category": "다항식의 곱셈",
    "tags": [
      "치환전개",
      "곱셈공식"
    ],
    "content": "$(2x - y + 3)(2x - y - 2)$를 전개하면? [4점]",
    "choices": [
      "$4x^2 + 4xy + y^2 + 2x - y - 6$",
      "$4x^2 - 4xy + y^2 + 2x - y - 6$",
      "$4x^2 - 4xy + y^2 - 2x + y - 6$",
      "$4x^2 - 4xy - y^2 + 2x - y - 6$",
      "$4x^2 - 4xy + y^2 + 2x + y - 6$"
    ],
    "answer": "②",
    "solution": "$2x - y = A$로 놓으면\n$(A + 3)(A - 2) = A^2 + A - 6 = (2x - y)^2 + (2x - y) - 6$\n$= 4x^2 - 4xy + y^2 + 2x - y - 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 부분 $2x-y$를 한 문자로 치환하여 전개한 뒤 다시 대입하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2x - y = A$로 치환해 전개한 다음 $(2x-y)^2$을 풀어 정리한다.",
    "decisiveStep": "$4x^2 - 4xy + y^2 + 2x - y - 6$의 부호를 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SUBST_EXPAND",
      "templateKey": null,
      "why": "공통부분 치환 전개"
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
            "term": "삼항식"
          }
        ],
        "goal": [
          {
            "term": "전개"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "부호 반전 공통인수를 포함한 두 다항식의 공통인수",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "합차공식"
    ],
    "content": "두 다항식 $12x^2 - 12y^2$, $a(x - y) + b(y - x)$의 공통인 일차식 인수 중 $x$의 계수가 $1$인 것은? (단, $a$와 $b$는 서로 다른 상수이다.) [4점]",
    "choices": [
      "$x + y$",
      "$a - b$",
      "$x - y$",
      "$a + b$",
      "$12(x - y)$"
    ],
    "answer": "③",
    "solution": "$12x^2 - 12y^2 = 12(x + y)(x - y)$이고,\n$a(x - y) + b(y - x) = a(x - y) - b(x - y) = (a - b)(x - y)$이다.\n따라서 두 다항식의 공통인 인수는 $x - y$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y-x = -(x-y)$ 부호 처리를 거쳐 두 식을 각각 인수분해하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "첫째 식은 $12$로 묶고 합차공식을 적용하며, 둘째 식은 $y-x=-(x-y)$로 묶는다.",
    "decisiveStep": "두 식 모두 $(x-y)$를 인수로 가짐을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SIGN_FLIP_COMMON_FACTOR",
      "templateKey": null,
      "why": "부호반전 공통인수"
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
            "term": "공통인수"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          },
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수 묶기 후 합차공식 완전 인수분해",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "합차공식"
    ],
    "content": "$16x^2 - 64$를 완전히 인수분해한 것은? [5점]",
    "choices": [
      "$4(2x + 4)(2x - 4)$",
      "$(4x + 8)(4x - 8)$",
      "$16(x + 2)(x - 2)$",
      "$16(x^2 - 4)$",
      "$8(x + 2)(x - 2)$"
    ],
    "answer": "③",
    "solution": "공통인수 $16$으로 먼저 묶은 뒤 합차공식을 적용하면\n$16x^2 - 64 = 16(x^2 - 4) = 16(x + 2)(x - 2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $16$을 먼저 묶어 끝까지 인수분해하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "상수 공통인수 $16$으로 묶은 뒤 $x^2-4$에 합차공식을 쓴다.",
    "decisiveStep": "$16(x+2)(x-2)$로 더 이상 인수분해되지 않을 때까지 분해하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_DIFF_SQ",
      "templateKey": null,
      "why": "공통인수와 합차공식"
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
            "term": "공통인수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "직사각형 넓이 식 인수분해와 둘레 구하기",
    "category": "인수분해",
    "tags": [
      "도형넓이",
      "인수분해",
      "둘레"
    ],
    "content": "넓이가 $4x^2 + axy - 15y^2$인 직사각형의 가로의 길이가 $x + 3y$이고 세로의 길이는 $x,y$에 대한 일차식일 때, 이 직사각형의 둘레의 길이를 $x, y$에 대한 일차식으로 나타낸 것은? (단, $a$는 상수이고, $x > 2y > 0$이다.) [5점]",
    "choices": [
      "$5x - 2y$",
      "$10x + 4y$",
      "$8x - 4y$",
      "$10x - 4y$",
      "$10x - 6y$"
    ],
    "answer": "④",
    "solution": "직사각형의 세로의 길이를 $4x + ky$라 하면\n$(x + 3y)(4x + ky) = 4x^2 + (k + 12)xy + 3ky^2 = 4x^2 + axy - 15y^2$이다.\n$3k = -15$에서 $k = -5$이므로 세로의 길이는 $4x - 5y$이다.\n따라서 둘레의 길이는 $2\\{(x + 3y) + (4x - 5y)\\} = 2(5x - 2y) = 10x - 4y$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 식과 가로 길이로부터 세로 일차식을 역산한 뒤 둘레를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$y^2$의 계수 $-15y^2$을 이용해 세로의 길이 $4x-5y$를 결정한 뒤 둘레를 계산한다.",
    "decisiveStep": "세로 $4x-5y$를 구해 $2(5x-2y) = 10x-4y$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECT_AREA_PERIM_INV",
      "templateKey": null,
      "why": "직사각형 넓이·둘레 역산"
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
            "term": "직사각형"
          },
          {
            "term": "넓이"
          }
        ],
        "goal": [
          {
            "term": "둘레"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "부호 조건에서 근호와 절댓값 복합식 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "절댓값",
      "부호판별"
    ],
    "content": "$a < b$, $ab < 0$일 때, 다음 식을 간단히 하면? [5점]<div class='box'>$\\sqrt{(b - a)^2} + \\sqrt{(-4a)^2} - \\sqrt{(-2b)^2} + |ab|$</div>",
    "choices": [
      "$5a + b - ab$",
      "$-5a + 3b - ab$",
      "$-3a - b + ab$",
      "$-5a - b + ab$",
      "$-5a - b - ab$"
    ],
    "answer": "⑤",
    "solution": "$ab < 0$이고 $a < b$이므로 $a < 0 < b$이다.\n따라서 $b - a > 0$, $-4a > 0$, $-2b < 0$, $ab < 0$이므로\n$\\sqrt{(b - a)^2} + \\sqrt{(-4a)^2} - \\sqrt{(-2b)^2} + |ab|$\n$= (b - a) + (-4a) - 2b + (-ab) = -5a - b - ab$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$ab<0, a<b$로부터 $a<0<b$를 추론해 네 개의 절댓값 부호를 모두 처리하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a<0<b$를 결정한 뒤 각 항의 부호를 판별해 괄호를 푼다.",
    "decisiveStep": "$-\\sqrt{(-2b)^2} = -2b$와 $|ab|=-ab$를 포함해 $-5a-b-ab$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ABS_PROD",
      "templateKey": null,
      "why": "곱 조건 절댓값 정리"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_SIGN_DETERMINATION"
    ],
    "conditionKeys": [
      "COND_NEGATIVE",
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부호조건"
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
    "hold": ""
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통부분 묶기를 이용한 다항식 인수분해와 인수 판별",
    "category": "인수분해",
    "tags": [
      "항이많은인수분해",
      "공통인수"
    ],
    "content": "다음 중 $a^2x^2 - a^2x - 4ax^2 - 12a^2 + 4ax + 48a$의 인수가 아닌 것은? [5점]",
    "choices": [
      "$a$",
      "$a - 4$",
      "$x - 3$",
      "$x - 4$",
      "$x + 3$"
    ],
    "answer": "③",
    "solution": "먼저 공통인수 $a$로 묶은 뒤 $a$가 있는 항과 없는 항으로 묶으면\n$a\\{a(x^2 - x - 12) - 4(x^2 - x - 12)\\} = a(a - 4)(x^2 - x - 12) = a(a - 4)(x - 4)(x + 3)$이다.\n따라서 $a, a - 4, x - 4, x + 3$은 모두 인수이지만 $x - 3$은 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 문자가 섞인 6항 다항식을 공통인수 $a$와 공통 이차식으로 단계별 인수분해하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a$로 묶고 $x^2-x-12$를 공통인수로 묶어낸 뒤 이차식을 인수분해한다.",
    "decisiveStep": "$a(a-4)(x-4)(x+3)$으로 분해해 $x-3$이 인수가 아님을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MULTI_TERM_FACTOR",
      "templateKey": null,
      "why": "6항 다항식 인수분해"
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
            "term": "공통인수"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "주사위 두 눈의 곱이 제곱근을 자연수로 만들 확률",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "확률"
    ],
    "content": "[서술형 1] 서로 다른 두 개의 주사위 $A, B$를 동시에 던져 나오는 눈의 수를 각각 $a, b$라 할 때, $\\sqrt{24ab}$가 자연수가 될 확률을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\frac{1}{6}$",
    "solution": "$24 = 2^2 \\times 6$이므로 $\\sqrt{24ab} = 2\\sqrt{6ab}$가 자연수가 되려면 $6ab$가 자연수의 제곱이어야 한다.\n즉 $ab = 6k^2$ ($k$는 자연수)의 꼴이고, $1 \\le ab \\le 36$이므로 가능한 $ab$의 값은 $6$ 또는 $24$이다.\n$ab = 6$인 순서쌍 $(a, b)$는 $(1, 6), (2, 3), (3, 2), (6, 1)$의 $4$개이고,\n$ab = 24$인 순서쌍 $(a, b)$는 $(4, 6), (6, 4)$의 $2$개이다.\n전체 경우의 수는 $6 \\times 6 = 36$이므로 구하는 확률은 $\\frac{4 + 2}{36} = \\frac{6}{36} = \\frac{1}{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 자연수 조건 $ab=6k^2$을 만족하는 주사위 눈의 순서쌍을 모두 세어 확률을 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$24ab$가 제곱수가 되는 조건 $ab = 6k^2$에서 가능한 $ab$ 값을 모두 구해 순서쌍을 센다.",
    "decisiveStep": "$ab=6$ ($4$개)과 $ab=24$ ($2$개)를 합산해 $\\frac{6}{36}=\\frac{1}{6}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DICE_SQRT_PROB",
      "templateKey": null,
      "why": "주사위 제곱수 확률"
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
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "주사위"
          }
        ],
        "goal": [
          {
            "term": "확률"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "무리수 식이 유리수가 되도록 하는 유리수 조건",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수조건",
      "분배법칙"
    ],
    "content": "[서술형 2] $\\frac{a}{\\sqrt{5}}(\\sqrt{10} - 4\\sqrt{5}) - 5\\sqrt{2}$를 계산한 결과가 유리수가 되도록 하는 유리수 $a$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$\\frac{a}{\\sqrt{5}}(\\sqrt{10} - 4\\sqrt{5}) - 5\\sqrt{2} = a\\sqrt{2} - 4a - 5\\sqrt{2} = -4a + (a - 5)\\sqrt{2}$이다.\n$a$가 유리수이므로 이 식의 계산 결과가 유리수가 되려면 무리수 부분인 $\\sqrt{2}$의 계수가 $0$이어야 한다.\n따라서 $a - 5 = 0$에서 $a = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 전개해 유리수 부분과 $\\sqrt{2}$ 부분으로 나눈 뒤 무리수 계수를 $0$으로 두는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "괄호를 전개해 $-4a + (a-5)\\sqrt{2}$로 정리한다.",
    "decisiveStep": "$a - 5 = 0$에서 $a = 5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COND_ESSAY",
      "templateKey": null,
      "why": "유리수 조건 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "유리수"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "다항식 전개 후 두 계수의 합 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "계수합"
    ],
    "content": "[서술형 3] $(2x + 3y)(3x - 4y + 2)$를 전개하여 정리한 후, $xy$의 계수와 $y$의 계수의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$7$",
    "solution": "$(2x + 3y)(3x - 4y + 2) = 6x^2 - 8xy + 4x + 9xy - 12y^2 + 6y$\n$= 6x^2 + xy - 12y^2 + 4x + 6y$이다.\n따라서 $xy$의 계수는 $1$, $y$의 계수는 $6$이므로 그 합은 $1 + 6 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식을 모두 전개해 동류항을 정리한 뒤 $xy$와 $y$의 계수를 더하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "분배법칙으로 모두 전개하고 동류항 $-8xy+9xy=xy$를 정리한다.",
    "decisiveStep": "$xy$ 계수 $1$과 $y$ 계수 $6$의 합 $7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_SUM_ESSAY",
      "templateKey": null,
      "why": "다항식 전개 계수 합"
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
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "계수합"
          }
        ],
        "method": [
          {
            "term": "전개"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해와 두 일차인수의 합",
    "category": "인수분해",
    "tags": [
      "이차식인수분해"
    ],
    "content": "[서술형 4] 이차식 $6x^2 - 11x - 10$을 계수가 모두 정수이고 $x$의 계수가 양수인 두 일차식의 곱으로 인수분해하여, 그 두 일차식의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$5x - 3$",
    "solution": "$6x^2 - 11x - 10 = (3x + 2)(2x - 5)$이므로 두 일차인수는 $3x + 2$와 $2x - 5$이다.\n따라서 두 인수의 합은 $(3x + 2) + (2x - 5) = 5x - 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $6$인 이차식을 인수분해해 두 일차인수의 합을 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$6x^2 - 11x - 10$을 $(3x+2)(2x-5)$로 인수분해한다.",
    "decisiveStep": "$(3x+2) + (2x-5) = 5x - 3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_SUM_ESSAY",
      "templateKey": null,
      "why": "인수분해 두 인수의 합"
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
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "인수의합"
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
  }
];
