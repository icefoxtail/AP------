/* 2021학년도 금당중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "21_금당중_1학기_중간_중3_유사2";
window.examDisplayTitle = "21_금당중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "21_금당중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/21_금당중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 23,
  totalScore: 100,
  generatedAt: "2026-11-29"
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
    "conceptClusterKey": "제곱근의 뜻과 기호 참·거짓 조합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "보기조합"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것만을 있는 대로 고른 것은? [3점]<div class='box'>ㄱ. $(-5)^2$의 제곱근은 $\\pm 5$이다.<br>ㄴ. 제곱근 $10$은 $\\pm\\sqrt{10}$이다.<br>ㄷ. $\\sqrt{64} = 8$이다.<br>ㄹ. $0$의 제곱근은 $0$ 하나뿐이다.<br>ㅁ. 음수의 제곱근은 음수이다.</div>",
    "choices": [
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄹ, ㅁ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. $(-5)^2 = 25$의 제곱근은 $\\pm 5$이다. (옳음)\nㄴ. 제곱근 $10$은 $\\sqrt{10}$을 뜻한다. (거짓)\nㄷ. $\\sqrt{64} = \\sqrt{8^2} = 8$이다. (옳음)\nㄹ. $0$의 제곱근은 $0$으로 $1$개뿐이다. (옳음)\nㅁ. 음수의 제곱근은 실수 범위에서 없다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 정의와 기호 표현을 5개 보기로 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기의 제곱근 정의와 근호의 부호를 점검한다.",
    "decisiveStep": "ㄴ이 양의 제곱근 $\\sqrt{10}$만 뜻하고 ㅁ이 존재하지 않음을 구분하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_COMBO",
      "templateKey": null,
      "why": "제곱근 정의 조합"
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
            "term": "옳은보기"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_ROOT_PROPERTY_DEFINITION"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "근호 정리 후 음·양의 제곱근 합 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "양의제곱근",
      "음의제곱근"
    ],
    "content": "$\\sqrt{256}$의 음의 제곱근을 $a$, $(-9)^2$의 양의 제곱근을 $b$라 할 때, $a + b$의 값은? [4점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$5$",
      "$7$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{256} = 16$이므로 $16$의 음의 제곱근은 $a = -4$이다.\n$(-9)^2 = 81$이므로 $81$의 양의 제곱근은 $b = 9$이다.\n따라서 $a + b = -4 + 9 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호와 거듭제곱을 먼저 정리한 뒤 각각의 제곱근을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{256}=16$과 $(-9)^2=81$을 구한 뒤 음·양의 제곱근을 찾는다.",
    "decisiveStep": "$a=-4, b=9$에서 $a+b=5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SUM_PM",
      "templateKey": null,
      "why": "제곱근의 합"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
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
            "term": "합"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ROOT_VALUE"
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
    "conceptClusterKey": "곱셈과 나눗셈 제곱수 조건 결합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "소인수분해"
    ],
    "content": "다음 조건을 만족시키는 가장 작은 자연수 $x, y$에 대하여 $xy$의 값은? [4점]<div class='box'>[조건1] $\\sqrt{98x}$는 자연수이다.<br>[조건2] $\\sqrt{\\frac{108}{y}}$는 자연수이다.</div>",
    "choices": [
      "$42$",
      "$21$",
      "$14$",
      "$6$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$98 = 2 \\times 7^2$이므로 $\\sqrt{98x}$가 자연수가 되도록 하는 가장 작은 자연수는 $x = 2$이다.\n$108 = 2^2 \\times 3^3$이므로 $\\sqrt{\\frac{108}{y}}$가 자연수가 되도록 하는 가장 작은 자연수는 $y = 3$이다.\n따라서 $xy = 2 \\times 3 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈형과 나눗셈형 제곱수 조건을 함께 처리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$98$과 $108$을 소인수분해하여 지수가 홀수인 소인수를 맞추는 최소 자연수를 구한다.",
    "decisiveStep": "$x=2, y=3$을 구해 $xy=6$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MUL_DIV_SQ_MIN",
      "templateKey": null,
      "why": "곱·나눗셈 제곱수 조건"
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
            "term": "곱"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_RADICAL_NATURAL_NUMBER_CONDITION"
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
    "content": "다음 중 두 수의 대소 관계가 옳지 않은 것은? [3점]",
    "choices": [
      "$5 > \\sqrt{23}$",
      "$\\frac{3}{4} < \\sqrt{\\frac{3}{5}}$",
      "$3 + \\sqrt{6} < 6$",
      "$6 - \\sqrt{5} < 3$",
      "$-4 < -\\sqrt{15}$"
    ],
    "answer": "④",
    "solution": "$5 = \\sqrt{25} > \\sqrt{23}$ (옳음)\n$\\frac{3}{4} = \\sqrt{\\frac{9}{16}} = \\sqrt{\\frac{45}{80}} < \\sqrt{\\frac{48}{80}} = \\sqrt{\\frac{3}{5}}$ (옳음)\n$\\sqrt{6} < \\sqrt{9} = 3$이므로 $3 + \\sqrt{6} < 6$ (옳음)\n$4 = \\sqrt{16} > \\sqrt{15}$이므로 $-4 < -\\sqrt{15}$ (옳음)\n$\\sqrt{5} < \\sqrt{9} = 3$이므로 $-\\sqrt{5} > -3$, 즉 $6 - \\sqrt{5} > 3$이다. (옳지 않음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수·음수·무리수 차 형태의 대소 관계를 종합 판정하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "유리수를 근호 안으로 넣거나 부등식 성질을 적용해 참·거짓을 판별한다.",
    "decisiveStep": "$\\sqrt{5} < 3$에서 $6 - \\sqrt{5} > 3$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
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
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "templateKey": "TPL_M3_REAL_COMPARISON_ORDER"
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
    "conceptClusterKey": "일차식 제곱근이 자연수가 될 자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "자연수개수"
    ],
    "content": "$\\sqrt{80 - 2x}$가 자연수가 되도록 하는 자연수 $x$는 모두 몇 개인가? [4점]",
    "choices": [
      "$3$개",
      "$4$개",
      "$5$개",
      "$8$개",
      "$9$개"
    ],
    "answer": "②",
    "solution": "$\\sqrt{80 - 2x} = k$ ($k$는 자연수)라 하면 $80 - 2x = k^2$이다.\n$x$가 자연수이므로 $0 < 80 - 2x < 80$이고, 좌변이 짝수이므로 $k^2$도 짝수인 제곱수여야 한다.\n따라서 가능한 $k$는 $2, 4, 6, 8$이고, 각각의 경우 $x = 38, 32, 22, 8$로 모두 자연수이다.\n그러므로 구하는 자연수 $x$의 개수는 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 조건과 자연수($0$ 제외) 조건을 모두 만족하는 제곱수를 세는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$80-2x=k^2$에서 $k^2$이 $80$ 미만의 짝수인 제곱수임을 파악한다.",
    "decisiveStep": "$k=2, 4, 6, 8$의 $4$개만 가능함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_LINEAR_SQRT_COUNT",
      "templateKey": null,
      "why": "짝수 조건 제곱수 개수"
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
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "개수"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_RADICAL_NATURAL_NUMBER_CONDITION"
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
    "conceptClusterKey": "유리수와 무리수의 분류 개수",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt;에 주어진 수 중 유리수는 모두 몇 개인가? [4점]<div class='box'>$\\sqrt{121},\\quad 0.3\\dot{5},\\quad -\\sqrt{32},\\quad \\sqrt{(-2.4)^2},\\quad \\sqrt{\\frac{9}{10}},\\quad 3 - \\pi,\\quad \\sqrt{0.0049}$</div>",
    "choices": [
      "$7$개",
      "$6$개",
      "$5$개",
      "$4$개",
      "$2$개"
    ],
    "answer": "④",
    "solution": "$\\sqrt{121} = 11$ (유리수)\n$0.3\\dot{5} = \\frac{32}{90} = \\frac{16}{45}$ (유리수)\n$-\\sqrt{32} = -4\\sqrt{2}$ (무리수)\n$\\sqrt{(-2.4)^2} = 2.4$ (유리수)\n$\\sqrt{\\frac{9}{10}} = \\frac{3}{\\sqrt{10}}$ (무리수)\n$3 - \\pi$ (무리수)\n$\\sqrt{0.0049} = 0.07$ (유리수)\n따라서 유리수는 $\\sqrt{121}$, $0.3\\dot{5}$, $\\sqrt{(-2.4)^2}$, $\\sqrt{0.0049}$의 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수·음수 제곱근·소수점 네 자리 제곱근의 유리수 여부를 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근호를 벗길 수 있는 수와 순환소수를 가려낸다.",
    "decisiveStep": "$\\sqrt{0.0049}=0.07$이 유리수이고 $\\sqrt{\\frac{9}{10}}$이 무리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COUNT",
      "templateKey": null,
      "why": "유리수 개수 판별"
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
            "term": "유리수개수"
          }
        ],
        "method": [
          {
            "term": "유리수판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBERS"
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
    "conceptClusterKey": "제곱표를 이용한 무리수의 소수점 첫째 자리 수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱표",
      "무리수근삿값"
    ],
    "content": "아래 표는 $x$의 값에 따른 $x^2$의 값을 구해 놓은 것이다. $\\sqrt{7}$의 소수점 아래 첫째 자리 숫자를 $a$, $\\sqrt{8}$의 소수점 아래 첫째 자리 숫자를 $b$라 할 때, $2a + b$의 값은? [4점]<div class='question-table-wrap'><table class='question-table'><tr><th>$x$</th><th>$x^2$</th></tr><tr><td>$2.6$</td><td>$6.76$</td></tr><tr><td>$2.7$</td><td>$7.29$</td></tr><tr><td>$2.8$</td><td>$7.84$</td></tr><tr><td>$2.9$</td><td>$8.41$</td></tr><tr><td>$3.0$</td><td>$9.00$</td></tr></table></div>",
    "choices": [
      "$14$",
      "$18$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "③",
    "solution": "표에서 $2.6^2 = 6.76 < 7 < 7.29 = 2.7^2$이므로 $2.6 < \\sqrt{7} < 2.7$이다. 따라서 $a = 6$이다.\n또 $2.8^2 = 7.84 < 8 < 8.41 = 2.9^2$이므로 $2.8 < \\sqrt{8} < 2.9$이다. 따라서 $b = 8$이다.\n그러므로 $2a + b = 2 \\times 6 + 8 = 20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$ 표에서 두 수 사이의 범위를 읽어 소수 첫째 자리 숫자를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$7$과 $8$이 표의 어떤 두 $x^2$ 값 사이에 있는지 찾는다.",
    "decisiveStep": "$a=6, b=8$을 구해 $2a+b=20$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_TABLE_DIGIT",
      "templateKey": null,
      "why": "제곱표 활용 소수 첫째 자리"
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
            "term": "제곱표"
          }
        ],
        "goal": [
          {
            "term": "소수첫째자리"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_TABLE"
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
    "conceptClusterKey": "실수와 수직선의 성질 조합 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의성질",
      "수직선",
      "보기조합"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것만을 있는 대로 고른 것은? [4점]<div class='box'>ㄱ. 서로 다른 두 무리수 사이에는 무수히 많은 유리수가 있다.<br>ㄴ. 순환하지 않는 무한소수는 실수가 아니다.<br>ㄷ. 모든 유리수는 수직선 위의 한 점에 대응한다.<br>ㄹ. (무리수)$\\times$(무리수)는 항상 무리수이다.<br>ㅁ. 수직선은 유리수에 대응하는 점만으로 완전히 메울 수 있다.</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㅁ",
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㅁ"
    ],
    "answer": "④",
    "solution": "ㄱ. 서로 다른 두 실수(무리수) 사이에는 무수히 많은 유리수와 무리수가 있다. (옳음)\nㄴ. 순환하지 않는 무한소수는 무리수이며 실수에 포함된다. (거짓)\nㄷ. 모든 실수(유리수 포함)는 수직선 위의 한 점에 대응한다. (옳음)\nㄹ. $\\sqrt{2} \\times \\sqrt{2} = 2$와 같이 유리수가 될 수도 있다. (거짓)\nㅁ. 수직선은 유리수와 무리수를 합한 실수에 대응하는 점으로 완전히 메울 수 있다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수의 조밀성·완비성과 무리수 연산의 반례를 정확히 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "유리수·무리수의 수직선 대응 성질과 연산 반례를 확인한다.",
    "decisiveStep": "ㄹ의 반례($\\sqrt{2}\\times\\sqrt{2}=2$)와 ㅁ의 수직선 완비성을 가리는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_COMBO",
      "templateKey": null,
      "why": "실수 성질 조합 판별"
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
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBERS"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 연쇄 직각삼각형 작도",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스",
      "연쇄작도"
    ],
    "content": "수직선 위의 점 $A(1)$을 중심으로 하고 $\\overline{AC}$의 길이를 반지름으로 하는 원을 그려 수직선과 만나는 점을 $P$라 하였다. 또 $\\angle APB=90^\\circ$인 삼각형 $ABP$에서 $\\overline{BP} = 1$이고, 점 $A$를 중심으로 하고 $\\overline{AB}$의 길이를 반지름으로 하는 원을 그려 수직선과 만나는 점을 $Q$라 할 때, 점 $Q$가 나타내는 수는? (단, $\\overline{AC}$는 한 변의 길이가 $1$인 정사각형의 대각선이고, 두 점 $P, Q$는 모두 점 $A$의 왼쪽에 있다.) [4점]",
    "choices": [
      "$-\\sqrt{3}$",
      "$1 - \\sqrt{5}$",
      "$1 - \\sqrt{3}$",
      "$1 - \\sqrt{2}$",
      "$1 + \\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "한 변의 길이가 $1$인 정사각형의 대각선 길이는 $\\overline{AC} = \\sqrt{1^2 + 1^2} = \\sqrt{2}$이므로\n$\\overline{AP} = \\overline{AC} = \\sqrt{2}$이다.\n직각삼각형 $ABP$에서 $\\overline{AB} = \\sqrt{\\overline{AP}^2 + \\overline{BP}^2} = \\sqrt{(\\sqrt{2})^2 + 1^2} = \\sqrt{3}$이다.\n$\\overline{AQ} = \\overline{AB} = \\sqrt{3}$이고 점 $Q$는 점 $A(1)$의 왼쪽에 있으므로\n점 $Q$가 나타내는 수는 $1 - \\sqrt{3}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "수직선 위 A(1)에서 왼쪽 방향으로 정사각형 대각선 AC=√2 원호 P, 직각삼각형 ABP(BP=1) 빗변 AB=√3 원호 Q 작도",
      "spec": "수직선 위 A(1), 왼쪽 점 P(1-√2), Q(1-√3) 및 직각 표시. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "AP=√2, AB=√3 피타고라스 길이 표시 도식",
      "spec": "수직선 위 Q 좌표 1-√3 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준점을 $1$로 옮기고 왼쪽 방향으로 연쇄 직각삼각형 길이를 반영하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "피타고라스 정리로 $\\overline{AP}=\\sqrt{2}$, $\\overline{AB}=\\sqrt{3}$을 차례로 구한 뒤 기준점 $1$에서 뺀다.",
    "decisiveStep": "점 $Q$가 $A(1)$의 왼쪽에 있으므로 $1 - \\sqrt{3}$임을 결정하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CHAIN_COMPASS_LINE",
      "templateKey": null,
      "why": "연쇄 작도 수직선 좌표"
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
            "term": "직각삼각형"
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "좌표"
          }
        ],
        "method": [
          {
            "term": "피타고라스"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBER_LINE",
    "templateKey": "TPL_M3_REAL_NUMBER_LINE_TRANSFER"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 사칙연산 옳지 않은 것 고르기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근사칙연산",
      "오류판별"
    ],
    "content": "다음 중 계산이 옳지 않은 것은? [3점]",
    "choices": [
      "$\\sqrt{27} - \\sqrt{12} = \\sqrt{15}$",
      "$\\frac{\\sqrt{45}}{\\sqrt{5}} = 3$",
      "$\\sqrt{3} \\times \\sqrt{12} = 6$",
      "$2\\sqrt{5} \\times 3\\sqrt{2} = 6\\sqrt{10}$",
      "$\\sqrt{\\frac{8}{27}} \\div \\sqrt{\\frac{2}{3}} = \\frac{2}{3}$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{3} \\times \\sqrt{12} = \\sqrt{36} = 6$ (옳음)\n$\\frac{\\sqrt{45}}{\\sqrt{5}} = \\sqrt{9} = 3$ (옳음)\n$2\\sqrt{5} \\times 3\\sqrt{2} = 6\\sqrt{10}$ (옳음)\n$\\sqrt{\\frac{8}{27}} \\div \\sqrt{\\frac{2}{3}} = \\sqrt{\\frac{8}{27} \\times \\frac{3}{2}} = \\sqrt{\\frac{4}{9}} = \\frac{2}{3}$ (옳음)\n$\\sqrt{27} - \\sqrt{12} = 3\\sqrt{3} - 2\\sqrt{3} = \\sqrt{3} \\neq \\sqrt{15}$ (옳지 않음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 곱셈·나눗셈과 덧셈·뺄셈 규칙을 혼동하지 않는지 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호 안의 수끼리 뺄 수 없음을 확인해 오류 식을 찾는다.",
    "decisiveStep": "$\\sqrt{27}-\\sqrt{12} = 3\\sqrt{3}-2\\sqrt{3} = \\sqrt{3}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_OP_FALSE",
      "templateKey": null,
      "why": "제곱근 연산 오류 판별"
    },
    "crossConceptKeys": [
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
            "term": "사칙연산"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_MIXED_OPERATION"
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
    "conceptClusterKey": "제곱근 덧셈·뺄셈과 유리화 후 계수 제곱",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "동류항정리"
    ],
    "content": "$2\\sqrt{54} - \\frac{3\\sqrt{12}}{\\sqrt{2}} + \\sqrt{24} = a\\sqrt{6}$일 때, 유리수 $a$에 대하여 $a^2$의 값은? [4점]",
    "choices": [
      "$9$",
      "$16$",
      "$25$",
      "$36$",
      "$49$"
    ],
    "answer": "③",
    "solution": "각 항을 $\\sqrt{6}$ 꼴로 간단히 하면\n$2\\sqrt{54} = 2 \\times 3\\sqrt{6} = 6\\sqrt{6}$,\n$\\frac{3\\sqrt{12}}{\\sqrt{2}} = 3\\sqrt{6}$,\n$\\sqrt{24} = 2\\sqrt{6}$이다.\n따라서 $6\\sqrt{6} - 3\\sqrt{6} + 2\\sqrt{6} = 5\\sqrt{6}$이므로 $a = 5$이고, $a^2 = 25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 항을 $\\sqrt{6}$의 동류항으로 고쳐 계수 $a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 항의 근호를 정리하거나 약분해 $\\sqrt{6}$으로 통일한다.",
    "decisiveStep": "$6\\sqrt{6} - 3\\sqrt{6} + 2\\sqrt{6} = 5\\sqrt{6}$에서 $a=5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COLLECT_SQ",
      "templateKey": null,
      "why": "동류항 정리 계수 제곱"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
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
            "term": "계수제곱"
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
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_MIXED_OPERATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "유리화 및 간단히 한 다섯 수 중 가장 큰 수",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "실수의대소"
    ],
    "content": "다음 중 가장 큰 수는? [5점]",
    "choices": [
      "$\\sqrt{32} - \\sqrt{2}$",
      "$\\frac{10 - \\sqrt{10}}{\\sqrt{2}}$",
      "$\\sqrt{5} + \\sqrt{8}$",
      "$\\sqrt{48} - \\sqrt{3}$",
      "$\\frac{6 + \\sqrt{15}}{\\sqrt{3}}$"
    ],
    "answer": "⑤",
    "solution": "각 수를 간단히 정리하면\n$\\sqrt{32} - \\sqrt{2} = 4\\sqrt{2} - \\sqrt{2} = 3\\sqrt{2}$\n$\\frac{10 - \\sqrt{10}}{\\sqrt{2}} = 5\\sqrt{2} - \\sqrt{5}$\n$\\sqrt{5} + \\sqrt{8} = 2\\sqrt{2} + \\sqrt{5}$\n$\\frac{6 + \\sqrt{15}}{\\sqrt{3}} = 2\\sqrt{3} + \\sqrt{5}$\n$\\sqrt{48} - \\sqrt{3} = 4\\sqrt{3} - \\sqrt{3} = 3\\sqrt{3}$\n$2\\sqrt{3} > 2\\sqrt{2}$이고 $\\sqrt{5} > \\sqrt{3} > \\sqrt{2}$이므로\n$2\\sqrt{3} + \\sqrt{5}$는 $3\\sqrt{2}$, $2\\sqrt{2}+\\sqrt{5}$, $3\\sqrt{3}$보다 크다.\n또 $(2\\sqrt{3} + 2\\sqrt{5})^2 = 32 + 8\\sqrt{15} > 50 = (5\\sqrt{2})^2$이므로 $2\\sqrt{3} + \\sqrt{5} > 5\\sqrt{2} - \\sqrt{5}$이다.\n따라서 가장 큰 수는 $\\frac{6 + \\sqrt{15}}{\\sqrt{3}}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리화와 동류항 정리 후 차 또는 제곱 비교로 최댓값을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "5개 식을 모두 간단히 한 뒤 $\\sqrt{2}, \\sqrt{3}, \\sqrt{5}$의 대소로 비교한다.",
    "decisiveStep": "$2\\sqrt{3}+\\sqrt{5}$가 $3\\sqrt{3}$ 및 $5\\sqrt{2}-\\sqrt{5}$보다 큼을 비교하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MAX_RADICAL_CHOICE",
      "templateKey": null,
      "why": "무리수 최댓값 판별"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION",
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
            "term": "최댓값"
          }
        ],
        "method": [
          {
            "term": "유리화"
          },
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
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "templateKey": "TPL_M3_REAL_COMPARISON_ORDER"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "연속 정사각형 도형의 둘레로부터 넓이 역산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정사각형둘레",
      "제곱근계산",
      "역산"
    ],
    "content": "네 개의 정사각형을 왼쪽부터 $A,B,C,D$의 순서로 배치하고, 밑변이 한 직선 위에 놓이도록 빈틈없이 이어 붙여서 새로운 도형을 만들었다. $A$의 넓이는 $B$의 넓이의 $2$배, $B$의 넓이는 $C$의 넓이의 $2$배, $C$의 넓이는 $D$의 넓이의 $2$배이고, 이 도형 전체의 둘레의 길이가 $20 + 6\\sqrt{2}$일 때, 정사각형 $A$의 넓이는? [5점]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$24$",
      "$32$"
    ],
    "answer": "③",
    "solution": "가장 작은 정사각형 $D$의 한 변의 길이를 $d$ ($d > 0$)라 하면 $D$의 넓이는 $d^2$이므로\n$C, B, A$의 넓이는 각각 $2d^2, 4d^2, 8d^2$이고,\n한 변의 길이는 각각 $\\sqrt{2}d$, $2d$, $2\\sqrt{2}d$이다.\n이 도형 전체의 둘레의 길이는 가로 방향 변의 길이 합 $2(2\\sqrt{2}d + 2d + \\sqrt{2}d + d) = (6\\sqrt{2} + 6)d$와\n세로 방향 변의 길이 합 $2 \\times 2\\sqrt{2}d = 4\\sqrt{2}d$의 합이므로\n$(10\\sqrt{2} + 6)d = 20 + 6\\sqrt{2} = (10\\sqrt{2} + 6)\\sqrt{2}$이다.\n따라서 $d = \\sqrt{2}$이므로 정사각형 $A$의 넓이는 $8d^2 = 8 \\times 2 = 16$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "밑변이 한 직선 위에 나란히 붙은 크기 순 4개 정사각형 A, B, C, D 도형 작도",
      "spec": "A(가장 큼)부터 D(가장 작음)까지 왼쪽에서 오른쪽으로 밑변 정렬 배치. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "각 정사각형 한 변 길이 2√2d, 2d, √2d, d 표기 도식",
      "spec": "둘레 계산 경로 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비율에서 한 변의 길이 비를 세우고 둘레 방정식으로 $d$를 역산해 $A$의 넓이를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$D$의 한 변을 $d$로 두고 네 정사각형의 변 길이를 나타낸 뒤 전체 둘레 식을 세운다.",
    "decisiveStep": "$(10\\sqrt{2}+6)d = 20+6\\sqrt{2}$에서 $d=\\sqrt{2}$를 구해 $8d^2=16$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOUR_SQ_PERIM_INV",
      "templateKey": null,
      "why": "정사각형 둘레 역산"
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
            "term": "정사각형"
          },
          {
            "term": "둘레"
          }
        ],
        "goal": [
          {
            "term": "넓이"
          }
        ],
        "method": [
          {
            "term": "일차방정식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_APPLICATION",
    "templateKey": "TPL_M3_SQUARE_ROOT_APPLICATION_PERIMETER_EXISTING"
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
    "conceptClusterKey": "곱셈 공식 전개 정오 판별",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "전개"
    ],
    "content": "다음 중 주어진 식을 바르게 전개하지 않은 것은? [4점]",
    "choices": [
      "$(2a + 5)^2 = 4a^2 + 20a + 25$",
      "$(3x - 2y)^2 = 9x^2 - 6xy + 4y^2$",
      "$(-x + 4y)(-x - 4y) = x^2 - 16y^2$",
      "$(x - 6)(x + 2) = x^2 - 4x - 12$",
      "$(4x + 1)(2x - 3) = 8x^2 - 10x - 3$"
    ],
    "answer": "②",
    "solution": "$(3x - 2y)^2 = 9x^2 - 12xy + 4y^2$이므로 $-6xy$로 전개한 식은 옳지 않다.\n나머지 네 식은 모두 곱셈 공식을 바르게 적용한 전개식이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 곱셈 공식 전개에서 중간항 $2ab$ 계수 누락을 찾아내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 식을 각각 곱셈 공식으로 전개해 계수를 확인한다.",
    "decisiveStep": "$(3x-2y)^2$의 $xy$ 계수가 $-12$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_ERR",
      "templateKey": null,
      "why": "곱셈 공식 오류 판별"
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
            "term": "전개오류"
          }
        ],
        "method": [
          {
            "term": "곱셈공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_FORMULA_NUMERICAL_AUDIT"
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
    "conceptClusterKey": "합동인 두 사다리꼴로 만든 도형의 넓이 전개",
    "category": "다항식의 곱셈",
    "tags": [
      "도형넓이",
      "다항식의곱셈"
    ],
    "content": "윗변의 길이가 $3a - b$, 아랫변의 길이가 $a + 3b$, 높이가 $2a - b$인 합동인 두 사다리꼴을 이어 붙여 만든 평행사변형의 넓이는? (단, $a > b > 0$) [4점]",
    "choices": [
      "$8a^2 - 2b^2$",
      "$8a^2 + 2b^2$",
      "$4a^2 - b^2$",
      "$8a^2 - 8ab + 2b^2$",
      "$8a^2 + 8ab - 2b^2$"
    ],
    "answer": "①",
    "solution": "합동인 두 사다리꼴을 이어 붙여 만든 평행사변형의 밑변의 길이는 $(3a - b) + (a + 3b) = 4a + 2b$이고 높이는 $2a - b$이다.\n따라서 넓이는 $(4a + 2b)(2a - b) = 2(2a + b)(2a - b) = 2(4a^2 - b^2) = 8a^2 - 2b^2$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "윗변 3a-b, 아랫변 a+3b, 높이 2a-b인 합동인 사다리꼴 2개를 엇갈려 이어 붙인 평행사변형 작도",
      "spec": "두 사다리꼴의 결합선 점선 표시, 치수 라벨 3a-b, a+3b, 높이 2a-b 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "밑변 4a+2b, 높이 2a-b 평행사변형 도식",
      "spec": "합차공식 적용 구조 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 결합 후 밑변의 길이를 정리해 합차공식으로 넓이를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "밑변 $(3a-b)+(a+3b) = 2(2a+b)$에 높이 $(2a-b)$를 곱한다.",
    "decisiveStep": "$2(2a+b)(2a-b) = 8a^2 - 2b^2$로 합차공식을 적용하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRAP_PARALLELOGRAM_AREA",
      "templateKey": null,
      "why": "사다리꼴 결합 넓이"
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
            "term": "사다리꼴"
          }
        ],
        "goal": [
          {
            "term": "넓이"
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
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_FORMULA_GEOMETRIC_MODELING"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "두 정사각형의 둘레와 넓이의 합으로 넓이의 차 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식변형",
      "정사각형넓이"
    ],
    "content": "한 변의 길이가 각각 $x, y$ ($x > y$)인 두 정사각형이 있다. 두 정사각형의 둘레의 길이의 합이 $36$이고 넓이의 합이 $45$일 때, 두 정사각형의 넓이의 차 $x^2 - y^2$의 값은? [5점]",
    "choices": [
      "$18$",
      "$27$",
      "$30$",
      "$36$",
      "$45$"
    ],
    "answer": "②",
    "solution": "두 정사각형의 둘레의 길이의 합이 $36$이므로 $4x + 4y = 36 \\implies x + y = 9$이다.\n넓이의 합이 $45$이므로 $x^2 + y^2 = 45$이다.\n$x^2 + y^2 = (x + y)^2 - 2xy$에서 $45 = 81 - 2xy \\implies xy = 18$이다.\n따라서 $(x - y)^2 = (x + y)^2 - 4xy = 81 - 72 = 9$이고 $x > y$이므로 $x - y = 3$이다.\n그러므로 $x^2 - y^2 = (x + y)(x - y) = 9 \\times 3 = 27$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "한 변의 길이가 각각 x, y (x>y)인 두 정사각형 작도",
      "spec": "큰 정사각형(변 x)과 작은 정사각형(변 y) 나란히 배치. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "x+y=9, x^2+y^2=45에서 x-y=3 도출 도식",
      "spec": "대칭식 변형 과정 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 조건에서 $x+y$, 넓이 합에서 $xy$, 곱셈 공식 변형으로 $x-y$와 $x^2-y^2$을 연쇄 도출하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$x+y=9$와 $x^2+y^2=45$로부터 $xy$와 $x-y$를 차례로 구해 $(x+y)(x-y)$를 계산한다.",
    "decisiveStep": "$(x-y)^2=9$에서 $x-y=3$을 구해 $x^2-y^2=27$을 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_SQ_DIFF_AREA",
      "templateKey": null,
      "why": "정사각형 넓이 차 변형"
    },
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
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
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "넓이의차"
          }
        ],
        "method": [
          {
            "term": "곱셈공식변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_SUM_PRODUCT"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모 유리화 후 차의 유리수·무리수 계수 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "계수합"
    ],
    "content": "$\\frac{4 + \\sqrt{10}}{4 - \\sqrt{10}} - \\frac{10}{4 + \\sqrt{10}} = a + b\\sqrt{10}$일 때, 두 유리수 $a, b$에 대하여 $3(a + b)$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$2$",
      "$4$",
      "$7$",
      "$16$"
    ],
    "answer": "②",
    "solution": "각 분수의 분모를 유리화하면\n$\\frac{4 + \\sqrt{10}}{4 - \\sqrt{10}} = \\frac{(4 + \\sqrt{10})^2}{16 - 10} = \\frac{26 + 8\\sqrt{10}}{6} = \\frac{13 + 4\\sqrt{10}}{3}$,\n$\\frac{10}{4 + \\sqrt{10}} = \\frac{10(4 - \\sqrt{10})}{16 - 10} = \\frac{40 - 10\\sqrt{10}}{6} = \\frac{20 - 5\\sqrt{10}}{3}$이다.\n따라서 두 식의 차는 $\\frac{(13 - 20) + (4 + 5)\\sqrt{10}}{3} = -\\frac{7}{3} + 3\\sqrt{10}$이다.\n$a = -\\frac{7}{3}$, $b = 3$이므로 $3(a + b) = 3\\left(-\\frac{7}{3} + 3\\right) = -7 + 9 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이항식 분모를 각각 유리화하고 뺄셈 부호를 처리해 계수 합을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "두 분수를 각각 켤레식으로 유리화해 통분한 뒤 뺄셈한다.",
    "decisiveStep": "$-\\frac{7}{3} + 3\\sqrt{10}$에서 $a=-\\frac{7}{3}, b=3$을 구해 $3(a+b)=2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_DIFF_COEFF",
      "templateKey": null,
      "why": "복합 분모 유리화 차"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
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
            "term": "무리수분수"
          }
        ],
        "goal": [
          {
            "term": "계수합"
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
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_RATIONALIZATION"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 다항식의 공통인수 구하기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "합차공식"
    ],
    "content": "다음 두 다항식에 공통으로 들어 있는 인수는? [4점]<div class='box'>$25x^2 - 4,\\qquad 5x(x - 3) + 2(x - 3)$</div>",
    "choices": [
      "$5x - 2$",
      "$x - 3$",
      "$x + 3$",
      "$5x - 3$",
      "$5x + 2$"
    ],
    "answer": "⑤",
    "solution": "$25x^2 - 4 = (5x)^2 - 2^2 = (5x + 2)(5x - 2)$이고,\n$5x(x - 3) + 2(x - 3) = (5x + 2)(x - 3)$이다.\n따라서 두 다항식의 공통인수는 $5x + 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식과 공통인수 묶기로 두 다항식을 각각 인수분해해 공통인수를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 다항식을 각각 완전히 인수분해한 뒤 겹치는 일차인수를 고른다.",
    "decisiveStep": "$(5x+2)(5x-2)$와 $(5x+2)(x-3)$의 공통인수 $5x+2$를 확인하는 단계.",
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
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_COMMON_FACTOR_BY_FACTORIZATION"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차항 계수가 1이 아닌 이차식 인수분해",
    "category": "인수분해",
    "tags": [
      "이차식인수분해"
    ],
    "content": "다항식 $6x^2 - 7x - 20$을 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$(2x + 5)(3x - 4)$",
      "$(2x - 5)(3x + 4)$",
      "$(6x - 5)(x + 4)$",
      "$(2x - 4)(3x + 5)$",
      "$(x - 5)(6x + 4)$"
    ],
    "answer": "②",
    "solution": "곱해서 $6x^2$이 되는 두 일차항 $2x, 3x$와 곱해서 $-20$이 되는 두 상수 $-5, 4$를 조합하면\n$2x \\times 4 + 3x \\times (-5) = 8x - 15x = -7x$이다.\n따라서 $6x^2 - 7x - 20 = (2x - 5)(3x + 4)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$ac x^2 + (ad+bc)x + bd$ 꼴의 이차식을 인수분해하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "이차항과 상수항의 약수 쌍을 맞춰 일차항 계수 $-7$을 만든다.",
    "decisiveStep": "$2x \\cdot 4 + 3x \\cdot (-5) = -7x$로 $(2x-5)(3x+4)$를 확정하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUAD_FACTOR_BASIC",
      "templateKey": null,
      "why": "일반 이차식 인수분해"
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
            "term": "계수조합"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_FACTOR_FORM"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 다항식이 완전제곱식이 되는 상수의 합",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "두 다항식 $x^2 - kx + 49$ ($k > 0$)와 $9x^2 + 30x + m$이 각각 완전제곱식이 되도록 하는 두 상수 $k, m$에 대하여 $k + m$의 값은? [4점]",
    "choices": [
      "$32$",
      "$39$",
      "$44$",
      "$49$",
      "$55$"
    ],
    "answer": "②",
    "solution": "$x^2 - kx + 49 = (x - 7)^2 = x^2 - 14x + 49$ ($k > 0$)이므로 $k = 14$이다.\n또 $9x^2 + 30x + m = (3x)^2 + 2 \\cdot 3x \\cdot 5 + m = (3x + 5)^2$이어야 하므로 $m = 5^2 = 25$이다.\n따라서 $k + m = 14 + 25 = 39$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식의 일차항 계수와 상수항 조건을 각각 적용하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "첫째 식에서 $k>0$ 조건으로 일차항 계수를, 둘째 식에서 상수항 $m$을 구한다.",
    "decisiveStep": "$k=14, m=25$를 합산해 $39$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_PERFECT_SQ",
      "templateKey": null,
      "why": "완전제곱식 상수 결정"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_CONDITION"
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
            "term": "완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "상수합"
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
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_PERFECT_SQUARE_CONDITION"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "모눈종이 두 선분 작도와 수직선 두 점 사이 거리",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "모눈종이",
      "피타고라스"
    ],
    "content": "[서술형 1] 다음 그림은 한 눈금의 길이가 $1$인 모눈종이에 두 선분 $AB$와 $CD$를 그린 후, $\\overline{AB} = \\overline{AP}$, $\\overline{CD} = \\overline{CQ}$가 되도록 수직선 위에 두 점 $P$와 $Q$를 정한 것이다. 물음에 답하시오. (단, $A$는 $-4$, $C$는 $2$에 대응하고, $P$는 $A$의 오른쪽, $Q$는 $C$의 오른쪽에 있으며, $AB$는 가로 $3$, 세로 $3$, $CD$는 가로 $1$, 세로 $1$인 직각삼각형의 빗변이다.) [6점]<br>(1) $\\overline{AB}$, $\\overline{CD}$의 길이를 각각 구하시오. [2점]<br>(2) 점 $P, Q$가 나타내는 수를 각각 구하시오. [2점]<br>(3) (2)를 이용하여 $\\overline{PQ}$의 길이를 구하는 식을 세우고, $\\overline{PQ}$의 길이를 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $\\overline{AB} = 3\\sqrt{2}$, $\\overline{CD} = \\sqrt{2}$ (2) $P: -4 + 3\\sqrt{2}$, $Q: 2 + \\sqrt{2}$ (3) 식: $(2 + \\sqrt{2}) - (-4 + 3\\sqrt{2})$, 답: $6 - 2\\sqrt{2}$",
    "solution": "(1) 피타고라스 정리에 의해 $\\overline{AB} = \\sqrt{3^2 + 3^2} = 3\\sqrt{2}$, $\\overline{CD} = \\sqrt{1^2 + 1^2} = \\sqrt{2}$이다.\n(2) $P$는 $A(-4)$에서 오른쪽으로 $3\\sqrt{2}$만큼 이동한 점이므로 $-4 + 3\\sqrt{2}$,\n$Q$는 $C(2)$에서 오른쪽으로 $\\sqrt{2}$만큼 이동한 점이므로 $2 + \\sqrt{2}$이다.\n(3) $-4 + 3\\sqrt{2} < 2 + \\sqrt{2}$ ($2\\sqrt{2} = \\sqrt{8} < 6$)이므로\n$\\overline{PQ} = (2 + \\sqrt{2}) - (-4 + 3\\sqrt{2}) = 6 - 2\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "모눈종이 위 A(-4)에서 가로3·세로3 대각선 AB=3√2 원호 P, C(2)에서 가로1·세로1 대각선 CD=√2 원호 Q 작도",
      "spec": "1×1 모눈격자, 수직선 위 A(-4), C(2), P(-4+3√2), Q(2+√2) 점선 원호 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "P와 Q의 좌표 및 거리 PQ=6-2√2 도식",
      "spec": "수직선 위 두 점 대소 관계와 거리 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모눈 위 두 선분의 길이를 구하고 수직선 위 두 점의 대소를 확인해 거리를 구하는 단계형 서술형이다.",
    "level": "중",
    "primaryMethod": "피타고라스 정리로 길이를 구한 뒤 각 기준점에서 오른쪽으로 이동한 좌표를 뺀다.",
    "decisiveStep": "$(2+\\sqrt{2}) - (-4+3\\sqrt{2}) = 6 - 2\\sqrt{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GRID_TWO_SEG_DIST",
      "templateKey": null,
      "why": "모눈 두 선분 수직선 거리"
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
            "term": "모눈"
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "거리"
          }
        ],
        "method": [
          {
            "term": "피타고라스"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBER_LINE",
    "templateKey": "TPL_M3_REAL_NUMBER_LINE_TRANSFER",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_금당중_1학기_중간_중3_유사2/q21-problem.plan.json",
    "imageSizeOverride": "tall",
    "imageScale": 100,
    "layoutForce": "subjective-2up",
    "image": "assets/images/21_금당중_1학기_중간_중3_유사2/q21-problem.svg"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분모의 유리화 후 이항·제곱을 이용한 다항식 값",
    "category": "다항식의 곱셈",
    "tags": [
      "분모의유리화",
      "식의값"
    ],
    "content": "[서술형 2] $x = \\frac{1}{3 - \\sqrt{7}}$일 때, $4x^2 - 12x + 15$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$13$",
    "solution": "먼저 분모를 유리화하면 $x = \\frac{3 + \\sqrt{7}}{(3 - \\sqrt{7})(3 + \\sqrt{7})} = \\frac{3 + \\sqrt{7}}{9 - 7} = \\frac{3 + \\sqrt{7}}{2}$이다.\n양변에 $2$를 곱하고 $3$을 이항하면 $2x - 3 = \\sqrt{7}$이다.\n양변을 제곱하면 $(2x - 3)^2 = 7 \\implies 4x^2 - 12x + 9 = 7 \\implies 4x^2 - 12x = -2$이다.\n따라서 $4x^2 - 12x + 15 = -2 + 15 = 13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화 후 유리수 부분을 이항해 제곱함으로써 이차식의 값을 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$x$를 유리화한 뒤 $2x - 3 = \\sqrt{7}$ 꼴로 변형하여 양변을 제곱한다.",
    "decisiveStep": "$4x^2 - 12x = -2$를 구해 $4x^2 - 12x + 15 = 13$을 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_QUAD_VAL",
      "templateKey": null,
      "why": "유리화 후 이차식 대입"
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
            "term": "다항식값"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
          },
          {
            "term": "이항제곱"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_VALUE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근표를 이용한 큰 수와 소수의 근삿값",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "[서술형 3] 다음 제곱근표를 이용하여 주어진 제곱근의 근삿값을 구하시오. [8점]<div class='question-table-wrap'><table class='question-table'><tr><th>수</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>6.1</td><td>2.470</td><td>2.472</td><td>2.474</td><td>2.476</td><td>2.478</td></tr><tr><td>6.2</td><td>2.490</td><td>2.492</td><td>2.494</td><td>2.496</td><td>2.498</td></tr><tr><td>6.3</td><td>2.510</td><td>2.512</td><td>2.514</td><td>2.516</td><td>2.518</td></tr><tr><td>61</td><td>7.810</td><td>7.817</td><td>7.823</td><td>7.829</td><td>7.836</td></tr><tr><td>62</td><td>7.874</td><td>7.880</td><td>7.887</td><td>7.893</td><td>7.899</td></tr><tr><td>63</td><td>7.937</td><td>7.944</td><td>7.950</td><td>7.956</td><td>7.962</td></tr></table></div><br>(1) $\\sqrt{623}$ [4점]<br>(2) $\\sqrt{0.623}$ [4점]",
    "choices": [],
    "answer": "(1) $24.96$ (2) $0.7893$",
    "solution": "(1) 제곱근표에서 $\\sqrt{6.23} \\approx 2.496$이므로\n$\\sqrt{623} = \\sqrt{6.23 \\times 100} = 10\\sqrt{6.23} \\approx 10 \\times 2.496 = 24.96$이다.\n(2) 제곱근표에서 $\\sqrt{62.3} \\approx 7.893$이므로\n$\\sqrt{0.623} = \\sqrt{\\frac{62.3}{100}} = \\frac{\\sqrt{62.3}}{10} \\approx \\frac{7.893}{10} = 0.7893$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표에서 $6.23$과 $62.3$을 구분해 선택하고 $10$의 거듭제곱 배율을 적용하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "근호 안을 $100$을 곱하거나 나눈 꼴로 변형해 표의 알맞은 행을 읽는다.",
    "decisiveStep": "$\\sqrt{0.623}$에 $\\sqrt{62.3}$을 선택해 $10$으로 나누는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_TWO",
      "templateKey": null,
      "why": "제곱근표 두 값 구하기"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_TABLE"
  }
];
