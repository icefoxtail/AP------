window.examTitle = "22_연향중_1학기_중간_중3_유사2";
window.examDisplayTitle = "22 연향중 1학기 중간 중3 유사2";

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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "양의 제곱근의 등식 표현",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "기호"
    ],
    "content": "양수 $k$에 대하여 '$m$은 $k$의 양의 제곱근이다.'를 식으로 바르게 나타낸 것은? [4점]",
    "choices": [
      "$m^2 = k$",
      "$m = \\sqrt{k}$",
      "$m = -\\sqrt{k}$",
      "$k = \\sqrt{m}$",
      "$m = \\pm k$"
    ],
    "answer": "②",
    "solution": "양수 $k$의 두 제곱근은 $\\sqrt{k}$와 $-\\sqrt{k}$이다.\n$m^2 = k$는 음의 제곱근도 포함하므로, $m$이 $k$의 양의 제곱근임을 나타내는 식은 $m = \\sqrt{k}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 표현 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의 해석만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 제곱근은 $\\sqrt{k}$ 하나로 유일하게 표현됨을 구분한다.",
    "level": "하",
    "primaryMethod": "$m^2=k$와 $m=\\sqrt{k}$의 차이를 구별한다.",
    "decisiveStep": "양수의 양의 제곱근은 m=√k이며 m²=k만으로는 음의 근도 포함함을 구별한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_WORDING",
      "templateKey": null,
      "why": "양의 제곱근 등식 표현"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "양의제곱근"
          }
        ],
        "goal": [
          {
            "term": "등식"
          }
        ],
        "method": [
          {
            "term": "정의"
          }
        ],
        "condition": [
          {
            "term": "양수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_DEFINITION",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "subUnit": "제곱근과 실수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-001"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER",
    "conceptClusterKey": "순환하지 않는 무한소수와 유리수 판별",
    "category": "유리수와 무리수",
    "tags": [
      "무리수",
      "유리수",
      "순환소수"
    ],
    "content": "다음 중 순환하지 않는 무한소수가 아닌 것은? [4점]",
    "choices": [
      "$3 - \\sqrt{11}$",
      "$\\sqrt{0.4}$",
      "$\\sqrt{0.\\dot{4}}$",
      "$\\frac{\\pi}{4}$",
      "$\\sqrt{18} - 1$"
    ],
    "answer": "③",
    "solution": "① $3-\\sqrt{11}$은 무리수이다.\n② $\\sqrt{0.4}=\\frac{\\sqrt{10}}{5}$는 무리수이다.\n③ $0.\\dot{4}=\\frac49$이므로 $\\sqrt{0.\\dot{4}}=\\frac23$는 유리수이다.\n④ $\\frac{\\pi}{4}$는 무리수이다.\n⑤ $\\sqrt{18}-1=3\\sqrt2-1$은 무리수이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순환소수 분수 변환만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수 $0.\\dot{4}=\\frac{4}{9}$의 제곱근이 유리수임을 판별한다.",
    "level": "하",
    "primaryMethod": "소수와 순환소수를 분수로 고쳐 근호가 사라지는 수를 찾는다.",
    "decisiveStep": "순환소수 0.444…를 4/9로 바꾸어 제곱근 2/3이 유리수임을 판정한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_SELECT",
      "templateKey": null,
      "why": "순환소수 제곱근 유리수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "유리수"
          }
        ],
        "method": [
          {
            "term": "분수변환"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_REAL_NUMBER_CLASSIFICATION_AUDIT",
    "problemTypeKey": "PT_M3_REAL_NUMBER_CLASSIFICATION",
    "subUnit": "유리수와 무리수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-003"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 구하기와 일차식 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "계산"
    ],
    "content": "$(-8)^2$의 양의 제곱근을 $a$, $\\sqrt{256}$의 음의 제곱근을 $b$라 할 때, $a + 2b$의 값은? [5점]",
    "choices": [
      "$0$",
      "$4$",
      "$8$",
      "$12$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$(-8)^2 = 64$이고 $64$의 양의 제곱근은 $a = 8$이다.\n$\\sqrt{256} = 16$이고 $16$의 음의 제곱근은 $b = -4$이다.\n따라서 $a + 2b = 8 + 2 \\times (-4) = 0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 구하기만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{256}=16$의 음의 제곱근이 $-4$임을 정확히 구한다.",
    "level": "하",
    "primaryMethod": "$a=8, b=-4$를 구해 $a+2b$를 계산한다.",
    "decisiveStep": "각 수의 값을 먼저 구하고 양의 제곱근 8과 음의 제곱근 −4를 결합한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_AB_EXPR",
      "templateKey": null,
      "why": "제곱근 두 값 일차식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "정의"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ROOT_VALUE",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "subUnit": "제곱근과 실수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-001"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분수 제곱근이 자연수가 되는 모든 수의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "자연수조건",
      "소인수분해"
    ],
    "content": "$\\sqrt{\\frac{245}{x}}$이 자연수가 되도록 하는 모든 자연수 $x$의 값의 합은? [5점]",
    "choices": [
      "$50$",
      "$125$",
      "$240$",
      "$245$",
      "$250$"
    ],
    "answer": "⑤",
    "solution": "$245 = 5 \\times 7^2$이므로 $\\sqrt{\\frac{245}{x}}$이 자연수가 되려면 $x$는 $5 \\times k^2$ ($k$는 $7$의 약수) 꼴이어야 한다.\n$k = 1$일 때 $x = 5$, $k = 7$일 때 $x = 245$이다.\n따라서 모든 자연수 $x$의 값의 합은 $5 + 245 = 250$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 자연수 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해와 약수 나열만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$245=5\\times 7^2$에서 가능한 모든 자연수 $x$를 구해 합산한다.",
    "level": "중",
    "primaryMethod": "$245$를 소인수분해해 $\\frac{245}{x}$이 제곱수가 되는 $x$를 모두 구한다.",
    "decisiveStep": "245=5×7²의 소인수 지수를 이용하여 피제곱수가 자연수의 제곱이 되는 x=5,245를 구한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_NAT_DIV_SUM",
      "templateKey": null,
      "why": "분수 제곱근 자연수 모든 x 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합계형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          },
          {
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "소인수분해"
          }
        ],
        "condition": [
          {
            "term": "자연수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_NATURAL_NUMBER_CONDITION",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "subUnit": "제곱근과 실수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-002"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "문자 부호 조건 제곱근 성질 조합 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "부호판별",
      "조합형"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것을 모두 고른 것은? [5점]\n\n<b>&lt;보기&gt;</b>\nㄱ. $a < 0$일 때, $\\sqrt{25a^2} = -5a$\nㄴ. $a > 0$일 때, $-\\sqrt{(-3a)^2} = 3a$\nㄷ. $a < 0$일 때, $\\sqrt{(-a)^2} = -a$\nㄹ. $a > 0$일 때, $(-\\sqrt{a})^2 = -a$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $a < 0$이므로 $5a < 0$이고 $\\sqrt{25a^2} = |5a| = -5a$이다. (참)\nㄴ. $a > 0$이므로 $-3a < 0$이고 $-\\sqrt{(-3a)^2} = -|-3a| = -3a$이다. (거짓)\nㄷ. $a < 0$이므로 $-a > 0$이고 $\\sqrt{(-a)^2} = |-a| = -a$이다. (참)\nㄹ. $a > 0$일 때 $(-\\sqrt{a})^2 = a$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문자 부호 제곱근 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 규칙 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a$의 부호에 따라 $\\sqrt{A^2}=|A|$의 결과를 정확히 판별한다.",
    "level": "중",
    "primaryMethod": "각 명제에서 근호 안의 제곱 밑의 부호를 확인해 식을 정리한다.",
    "decisiveStep": "제곱의 제곱근을 절댓값으로 바꾸고 a의 부호에 따라 풀어 각 명제를 판단한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SIGN_COMBO",
      "templateKey": null,
      "why": "부호 조건 제곱근 성질 조합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "조합형",
      "slots": {
        "given": [
          {
            "term": "부호조건"
          },
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "옳은 명제"
          }
        ],
        "method": [
          {
            "term": "절댓값"
          }
        ],
        "condition": [
          {
            "term": "부호"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ABSOLUTE",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "subUnit": "제곱근과 실수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-002"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "두 실수의 대소 관계 판별",
    "category": "실수와 무리수의 대소 비교",
    "tags": [
      "대소관계",
      "실수"
    ],
    "content": "다음 중 두 수의 대소 관계가 옳은 것은? [4점]",
    "choices": [
      "$\\frac{3}{4} < \\sqrt{\\frac{3}{5}}$",
      "$\\frac{1}{2}\\sqrt{20} < 2$",
      "$-3\\sqrt{2} > -4$",
      "$\\sqrt{0.6} < 0.6$",
      "$\\sqrt{1} > 1$"
    ],
    "answer": "①",
    "solution": "① $\\left(\\frac{3}{4}\\right)^2 = \\frac{9}{16} = 0.5625 < 0.6 = \\frac{3}{5}$이므로 $\\frac{3}{4} < \\sqrt{\\frac{3}{5}}$은 옳다.\n② $\\frac{1}{2}\\sqrt{20}=\\sqrt{5}>2$이므로 옳지 않다.\n③ $3\\sqrt{2} = \\sqrt{18} > \\sqrt{16} = 4$이므로 $-3\\sqrt{2} < -4$이다.\n④ $0.6 = \\sqrt{0.36} < \\sqrt{0.6}$이다.\n⑤ $\\sqrt{1} = 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 대소 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수와 분수 제곱근의 크기를 제곱해 비교한다.",
    "level": "중",
    "primaryMethod": "양변을 제곱하거나 근호 안으로 넣어 크기를 비교한다.",
    "decisiveStep": "양수는 제곱을 비교하고 음수는 부등호 반전을 적용하여 대소 관계의 참거짓을 판정한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_ORDER",
      "templateKey": null,
      "why": "분수 포함 실수 대소 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "옳은 부등식"
          }
        ],
        "method": [
          {
            "term": "제곱비교"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_REAL_NUMBER_INTERVAL_ESTIMATION",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "subUnit": "실수와 무리수의 대소 비교",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-004"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근표를 이용한 제곱근의 어림한 값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "다음 제곱근표를 이용하여 $\\sqrt{3120}$의 근삿값을 구하면? [4점]\n\n<div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>수</th><th>$0$</th><th>$1$</th><th>$2$</th></tr></thead><tbody><tr><td>$3.1$</td><td>$1.761$</td><td>$1.764$</td><td>$1.766$</td></tr><tr><td>$31$</td><td>$5.568$</td><td>$5.577$</td><td>$5.586$</td></tr></tbody></table></div>",
    "choices": [
      "$55.86$",
      "$17.66$",
      "$5.586$",
      "$1.766$",
      "$0.5586$"
    ],
    "answer": "①",
    "solution": "$3120 = 31.2 \\times 100$이므로 $\\sqrt{3120} = \\sqrt{31.2 \\times 10^2} = 10\\sqrt{31.2}$이다.\n제곱근표에서 $\\sqrt{31.2}\\approx 5.586$이므로 $\\sqrt{3120}\\approx10\\times5.586 = 55.86$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "HTML 제곱근표가 발문에 직접 포함되어 있어 별도 SVG가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표 읽기와 소수점 이동만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3120=31.2\\times 100$으로 분해해 표에서 $31.2$의 값을 읽는다.",
    "level": "하",
    "primaryMethod": "표에서 $\\sqrt{31.2}=5.586$을 읽어 $10$배 한다.",
    "decisiveStep": "3120=100×31.2로 나타내어 제곱근표의 5.586을 열 배 한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_READ",
      "templateKey": null,
      "why": "제곱근표 읽기 어림값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "표해석",
      "slots": {
        "given": [
          {
            "term": "제곱근표"
          }
        ],
        "goal": [
          {
            "term": "어림한값"
          }
        ],
        "method": [
          {
            "term": "근호변형"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_APPROXIMATION",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-006"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모의 유리화와 약분",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화"
    ],
    "content": "$\\frac{4\\sqrt{3}}{3\\sqrt{8}}$의 분모를 유리화하면? [4점]",
    "choices": [
      "$\\frac{\\sqrt{6}}{6}$",
      "$\\frac{\\sqrt{6}}{3}$",
      "$\\frac{\\sqrt{6}}{2}$",
      "$\\frac{2\\sqrt{6}}{3}$",
      "$\\frac{3\\sqrt{6}}{2}$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{8} = 2\\sqrt{2}$이므로 $\\frac{4\\sqrt{3}}{3\\sqrt{8}} = \\frac{4\\sqrt{3}}{6\\sqrt{2}} = \\frac{2\\sqrt{3}}{3\\sqrt{2}}$이다.\n분모와 분자에 $\\sqrt{2}$를 곱하면 $\\frac{2\\sqrt{6}}{3 \\times 2} = \\frac{\\sqrt{6}}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분모 유리화 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근호 간소화와 유리화만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{8}=2\\sqrt{2}$로 먼저 고친 뒤 유리화와 약분을 수행한다.",
    "level": "하",
    "primaryMethod": "$\\frac{2\\sqrt{3}}{3\\sqrt{2}}$의 분모·분자에 $\\sqrt{2}$를 곱해 약분한다.",
    "decisiveStep": "√8=2√2로 정리한 뒤 분모와 분자에 √2를 곱하여 √6/3을 얻는다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_SIMPLE",
      "templateKey": null,
      "why": "분모 유리화와 약분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "분수식"
          }
        ],
        "goal": [
          {
            "term": "유리화한식"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_RATIONALIZATION",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-011"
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
    "conceptClusterKey": "유리화·나눗셈·덧셈 혼합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "나눗셈",
      "제곱근덧셈뺄셈"
    ],
    "content": "$\\sqrt{27} + \\frac{6}{\\sqrt{3}} - \\sqrt{15} \\div \\frac{\\sqrt{5}}{2}$를 간단히 하면? [4점]",
    "choices": [
      "$3\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$7\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{27} = 3\\sqrt{3}$, $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$,\n$\\sqrt{15} \\div \\frac{\\sqrt{5}}{2} = \\sqrt{15} \\times \\frac{2}{\\sqrt{5}} = 2\\sqrt{3}$이다.\n따라서 주어진 식 $= 3\\sqrt{3} + 2\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 혼합 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 항을 모두 $\\sqrt{3}$ 꼴로 고쳐 계산한다.",
    "level": "중",
    "primaryMethod": "역수 곱셈과 유리화를 적용한 뒤 $\\sqrt{3}$의 계수를 계산한다.",
    "decisiveStep": "근호를 간단히 하고 나눗셈·유리화 후 동류근호를 3√3+2√3−2√3으로 모은다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_SIMP",
      "templateKey": null,
      "why": "유리화 나눗셈 혼합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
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
            "term": "유리화"
          },
          {
            "term": "동류항정리"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_MIXED_OPERATION",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-009"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "도형 넓이 배수 조건과 제곱근 방정식",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "도형넓이",
      "제곱근방정식"
    ],
    "content": "밑변의 길이가 $6\\sqrt{3}\\,\\mathrm{cm}$, 높이가 $2\\sqrt{6}\\,\\mathrm{cm}$인 삼각형과 가로의 길이가 $x\\,\\mathrm{cm}$, 세로의 길이가 $3\\sqrt{2}\\,\\mathrm{cm}$인 직사각형이 있다. 삼각형의 넓이가 직사각형의 넓이의 $\\sqrt{2}$배일 때, $x$의 값은? [5점]",
    "choices": [
      "$\\sqrt{2}$",
      "$2$",
      "$2\\sqrt{2}$",
      "$3$",
      "$3\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "삼각형의 넓이는 $\\frac{1}{2} \\times 6\\sqrt{3} \\times 2\\sqrt{6} = 6\\sqrt{18} = 18\\sqrt{2}\\,(\\mathrm{cm}^2)$이다.\n직사각형의 넓이는 $3\\sqrt{2}x\\,(\\mathrm{cm}^2)$이다.\n삼각형의 넓이가 직사각형 넓이의 $\\sqrt{2}$배이므로 $18\\sqrt{2} = \\sqrt{2} \\times 3\\sqrt{2}x = 6x$이다.\n따라서 $x = 3\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "밑변 6√3cm, 높이 2√6cm인 삼각형과 가로 x cm, 세로 3√2cm인 직사각형 나란히 작도",
      "spec": "삼각형 밑변·높이 치수 및 직사각형 가로 x, 세로 3√2 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "삼각형 넓이 18√2 표기",
      "spec": "삼각형 넓이 18√2 환산 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 $18\\sqrt{2}$와 직사각형 넓이의 $\\sqrt{2}$배 $6x$를 같다고 놓고 $x$를 구한다.",
    "level": "중",
    "primaryMethod": "두 도형의 넓이를 각각 구해 등식 $18\\sqrt{2}=6x$를 세운다.",
    "decisiveStep": "삼각형 넓이 18√2와 직사각형 넓이 3√2x 사이의 배수 관계로 x=3√2를 구한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_AREA_RATIO_X",
      "templateKey": null,
      "why": "삼각형 직사각형 넓이 배수 방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형응용",
      "slots": {
        "given": [
          {
            "term": "삼각형"
          },
          {
            "term": "직사각형"
          }
        ],
        "goal": [
          {
            "term": "가로길이"
          }
        ],
        "method": [
          {
            "term": "넓이"
          },
          {
            "term": "일차방정식"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_GEOMETRY",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-014"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "무리수 식이 유리수가 될 조건",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수조건",
      "분배법칙",
      "무리수상등"
    ],
    "content": "$\\sqrt{8}\\left(\\frac{\\sqrt{2}}{4} - \\sqrt{3}\\right) - \\frac{a}{\\sqrt{2}}(\\sqrt{12} + 5\\sqrt{2})$가 유리수가 되도록 하는 유리수 $a$의 값은? [5점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "식을 전개하여 정리하면\n$\\sqrt{8} \\times \\frac{\\sqrt{2}}{4} - \\sqrt{8} \\times \\sqrt{3} - \\frac{a\\sqrt{12}}{\\sqrt{2}} - \\frac{5a\\sqrt{2}}{\\sqrt{2}} = 1 - 2\\sqrt{6} - a\\sqrt{6} - 5a = (1 - 5a) + (-2 - a)\\sqrt{6}$이다.\n$a$가 유리수이므로 이 식이 유리수가 되려면 $\\sqrt{6}$의 계수 $-2 - a = 0$이어야 한다.\n따라서 $a = -2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 조건 방정식 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 무리수 계수 소거만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙으로 전개한 뒤 무리수 $\\sqrt{6}$의 계수를 $0$으로 놓는다.",
    "level": "상",
    "primaryMethod": "유리수 부분과 $\\sqrt{6}$ 부분으로 묶어 $-2-a=0$을 푼다.",
    "decisiveStep": "전개한 식의 무리수 항 계수 −2−a를 0으로 놓아 유리수 a=−2를 정한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COND_A",
      "templateKey": null,
      "why": "무리수 식 유리수 조건 상수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "조건형",
      "slots": {
        "given": [
          {
            "term": "무리수식"
          },
          {
            "term": "유리수"
          }
        ],
        "goal": [
          {
            "term": "상수"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
          },
          {
            "term": "계수소거"
          }
        ],
        "condition": [
          {
            "term": "유리수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_RATIONAL_CONDITION",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-014"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "양수 조건 통분과 근호 분수식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "양수조건",
      "통분",
      "제곱근계산"
    ],
    "content": "두 양수 $a$, $b$에 대하여 $a + b = 8$, $ab = 4$일 때, $\\sqrt{\\frac{b}{a}} + \\sqrt{\\frac{a}{b}}$의 값은? [5점]",
    "choices": [
      "$2$",
      "$4$",
      "$4\\sqrt{2}$",
      "$8$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$a > 0$, $b > 0$이므로 $\\sqrt{\\frac{b}{a}} + \\sqrt{\\frac{a}{b}} = \\frac{b}{\\sqrt{ab}} + \\frac{a}{\\sqrt{ab}} = \\frac{a + b}{\\sqrt{ab}}$이다.\n주어진 $a + b = 8$, $ab = 4$를 대입하면 $\\frac{8}{\\sqrt{4}} = \\frac{8}{2} = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "통분 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 통분만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 $\\sqrt{ab}$로 통분해 $a+b$와 $ab$를 대입한다.",
    "level": "중",
    "primaryMethod": "$\\frac{a+b}{\\sqrt{ab}}$ 꼴로 고친 후 대입한다.",
    "decisiveStep": "두 양수 조건으로 근호분모를 같은 √ab로 통일하여 (a+b)/√ab에 주어진 값을 대입한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POS_RADICAL_SUM_AB",
      "templateKey": null,
      "why": "양수 조건 근호 분수식 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "양수"
          },
          {
            "term": "합"
          },
          {
            "term": "곱"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "통분"
          }
        ],
        "condition": [
          {
            "term": "양수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_VALUE",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-014"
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
    "conceptClusterKey": "일차식 곱 전개와 계수 합",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "계수비교"
    ],
    "content": "$(x + a)(x - 6) = x^2 + bx - 30$일 때, 상수 $a$, $b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$-1$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$(x + a)(x - 6) = x^2 + (a - 6)x - 6a = x^2 + bx - 30$이므로\n$-6a = -30 \\implies a = 5$, $b = a - 6 = 5 - 6 = -1$이다.\n따라서 $a + b = 5 + (-1) = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $-6a=-30$으로 $a$를 먼저 구한 뒤 $b$를 계산한다.",
    "level": "하",
    "primaryMethod": "좌변을 전개해 상수항과 일차항 계수를 차례로 비교한다.",
    "decisiveStep": "항등식으로 해석하면 상수항 −6a=−30과 일차항 b=a−6을 비교한다. 모든 x 조건은 운영 확인 필요.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_EXPAND_AB",
      "templateKey": null,
      "why": "일차식 곱 두 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계수비교",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "전개"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_MULTIPLICATION_COEFFICIENT",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-017"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "도형 타일 넓이의 합과 인수분해",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "대수막대",
      "도형넓이"
    ],
    "content": "한 변의 길이가 $x$인 정사각형 $1$개, 가로의 길이가 $x$이고 세로의 길이가 $1$인 직사각형 $5$개, 한 변의 길이가 $1$인 정사각형 $6$개의 넓이의 합을 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$(x + 1)(x + 6)$",
      "$(x + 2)(x + 4)$",
      "$(x + 2)(x + 3)$",
      "$(x + 3)(x + 3)$",
      "$(x + 1)(x + 5)$"
    ],
    "answer": "③",
    "solution": "주어진 도형들의 넓이의 합은 $x^2 + 5x + 6$이다.\n곱이 $6$이고 합이 $5$인 두 정수는 $2, 3$이므로 $x^2 + 5x + 6 = (x + 2)(x + 3)$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "x×x 정사각형 1개, x×1 직사각형 5개, 1×1 정사각형 6개 대수 막대 타일 배열 작도",
      "spec": "각 타일에 변 길이 x, 1 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 x+3, 세로 x+2 직사각형 합체 모습 표기",
      "spec": "직사각형 전체 치수 x+3, x+2 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타일 넓이 합 $x^2+5x+6$을 세워 인수분해한다.",
    "level": "중",
    "primaryMethod": "$x^2 + 5x + 6$을 $(x+2)(x+3)$으로 인수분해한다.",
    "decisiveStep": "각 타일의 넓이 합 x²+5x+6을 (x+2)(x+3)으로 인수분해한다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_ALGEBRA_TILES",
      "templateKey": null,
      "why": "대수 막대 넓이 합 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형결합",
      "slots": {
        "given": [
          {
            "term": "정사각형"
          },
          {
            "term": "직사각형"
          }
        ],
        "goal": [
          {
            "term": "인수분해식"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-020"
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
    "conceptClusterKey": "삼항 다항식 전개와 일차항 계수 합",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "계수비교"
    ],
    "content": "$(3x - y + 2)(x + 2y - 4)$의 전개식에서 $x$의 계수를 $A$, $y$의 계수를 $B$라 할 때, $A + B$의 값은? [4점]",
    "choices": [
      "$-18$",
      "$-10$",
      "$-6$",
      "$-2$",
      "$2$"
    ],
    "answer": "④",
    "solution": "전개식에서 $x$항은 $3x \\times (-4) + 2 \\times x = -12x + 2x = -10x$이므로 $A = -10$이다.\n$y$항은 $(-y) \\times (-4) + 2 \\times 2y = 4y + 4y = 8y$이므로 $B = 8$이다.\n따라서 $A + B = -10 + 8 = -2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 특정 항 계수 추출 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "필요 항 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$항과 $y$항만 골라 전개해 계수 합을 구한다.",
    "level": "중",
    "primaryMethod": "$x$항과 $y$항이 나오는 항의 곱만 따로 합산한다.",
    "decisiveStep": "x항과 y항을 만드는 곱만 모아 계수 −10,8을 구하고 합 −2를 얻는다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PARTIAL_EXPAND_COEFF",
      "templateKey": null,
      "why": "삼항식 곱 일차항 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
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
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_MULTIPLICATION_COEFFICIENT",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-017"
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "이차식 전개 계수 역추론",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "계수비교"
    ],
    "content": "$(3x - 2)(Bx + C) = 12x^2 + Ax - 10$일 때, 상수 $A$, $B$, $C$에 대하여 $A - B + C$의 값은? [4점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$(3x - 2)(Bx + C) = 3Bx^2 + (3C - 2B)x - 2C = 12x^2 + Ax - 10$이다.\n계수를 비교하면 $3B = 12$에서 $B = 4$, $-2C = -10$에서 $C = 5$이다.\n따라서 $A = 3C - 2B = 15 - 8 = 7$이므로 $A - B + C = 7 - 4 + 5 = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교 방정식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$항과 상수항으로 $B, C$를 먼저 구한 뒤 $A$를 계산한다.",
    "level": "중",
    "primaryMethod": "$3B=12, -2C=-10$을 풀고 $A=3C-2B$를 계산한다.",
    "decisiveStep": "항등식으로 해석하면 이차항과 상수항을 비교해 B=4,C=5를 구하고 일차항 A=7을 결정한다. 모든 x 조건은 운영 확인 필요.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_EXPAND_ABC",
      "templateKey": null,
      "why": "다항식 전개 세 미지계수 식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계수비교",
      "slots": {
        "given": [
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
            "term": "전개"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_MULTIPLICATION_COEFFICIENT",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-017"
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
    "conceptClusterKey": "이변수 완전제곱식 조건과 상수의 곱",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "계수조건"
    ],
    "content": "$9a^2 + (k - 2)ab + 4b^2$이 완전제곱식이 되도록 하는 모든 상수 $k$의 값의 곱은? [5점]",
    "choices": [
      "$-144$",
      "$-142$",
      "$-140$",
      "$-120$",
      "$140$"
    ],
    "answer": "③",
    "solution": "$9a^2 + (k - 2)ab + 4b^2 = (3a)^2 + (k - 2)ab + (2b)^2$이므로 $(3a \\pm 2b)^2 = 9a^2 \\pm 12ab + 4b^2$과 같아야 한다.\n$k - 2 = 12$이면 $k = 14$, $k - 2 = -12$이면 $k = -10$이다.\n따라서 모든 상수 $k$의 값의 곱은 $14 \\times (-10) = -140$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 경우 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k-2=\\pm 12$의 두 $k$ 값을 모두 구해 곱한다.",
    "level": "중",
    "primaryMethod": "$(3a\\pm 2b)^2$의 중간항 계수 $\\pm 12$와 비교한다.",
    "decisiveStep": "완전제곱 (3a±2b)²의 중간항계수 ±12를 비교하여 k=14,−10을 모두 곱한다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMPLETE_SQ_K_PROD",
      "templateKey": null,
      "why": "완전제곱식 모든 k의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "경우나누기",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "곱"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_SQUARE_CONDITION",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-023"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "일차 인수가 주어졌을 때 계수 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "계수비교"
    ],
    "content": "$3x^2 + ax - 10$이 $3x - 2$를 인수로 가질 때, 상수 $a$의 값은? [5점]",
    "choices": [
      "$7$",
      "$10$",
      "$11$",
      "$13$",
      "$17$"
    ],
    "answer": "④",
    "solution": "$3x^2 + ax - 10 = (3x - 2)(x + m)$ ($m$은 상수)로 놓으면\n우변은 $3x^2 + (3m - 2)x - 2m$이다.\n상수항을 비교하면 $-2m = -10$에서 $m = 5$이므로 $a = 3m - 2 = 3 \\times 5 - 2 = 13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수 조건 계수 구하기 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 식 설정과 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 일차 인수를 $(x+m)$으로 두고 상수항부터 비교한다.",
    "level": "중",
    "primaryMethod": "$(3x-2)(x+m)$을 전개해 상수항으로 $m$을 구한다.",
    "decisiveStep": "주어진 인수를 제외한 인수를 x+m으로 두고 상수항 비교로 m=5,일차항 비교로 a=13을 얻는다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GIVEN_FACTOR_COEFF",
      "templateKey": null,
      "why": "인수 조건 일차항 계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계수비교",
      "slots": {
        "given": [
          {
            "term": "이차식"
          },
          {
            "term": "인수"
          }
        ],
        "goal": [
          {
            "term": "상수"
          }
        ],
        "method": [
          {
            "term": "전개"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_COEFFICIENT",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-025"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "음수 제곱근 부등식과 자연수 해의 합",
    "category": "실수와 무리수의 대소 비교",
    "tags": [
      "제곱근부등식",
      "자연수"
    ],
    "content": "[서술형 1]\n$-5 \\le -\\sqrt{4a + 1} < -2$를 만족시키는 모든 자연수 $a$의 값의 합을 구하시오. [6점]",
    "choices": [],
    "answer": "$21$",
    "solution": "각 변에 $-1$을 곱하면 부등호의 방향이 바뀌어 $2 < \\sqrt{4a + 1} \\le 5$이다.\n각 변이 양수이므로 제곱하면 $4 < 4a + 1 \\le 25$, 즉 $3 < 4a \\le 24$이므로 $\\frac{3}{4} < a \\le 6$이다.\n만족하는 자연수 $a$는 $1, 2, 3, 4, 5, 6$이므로\n구하는 합은 $1 + 2 + 3 + 4 + 5 + 6 = 21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 부등식 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 변형과 자연수 합산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 부호 전환 후 제곱하여 자연수 해를 구한다.",
    "level": "중",
    "primaryMethod": "$-1$을 곱해 양수 부등식으로 고친 뒤 제곱해 $a$의 범위를 구한다.",
    "decisiveStep": "음수를 곱할 때 부등호를 뒤집고 양수 근호 범위를 제곱해 자연수 a=1,…,6을 구하여 합한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_INEQ_SUM",
      "templateKey": null,
      "why": "음수 제곱근 부등식 자연수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "부등식"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "제곱비교"
          }
        ],
        "condition": [
          {
            "term": "자연수"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_REAL_COMPARISON_INTEGER_RANGE",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "subUnit": "실수와 무리수의 대소 비교",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-004"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중1",
    "courseKey": "M1",
    "curriculum": "2015",
    "standardUnitKey": "M1-07",
    "subUnitKey": "M1-07-SOLID_FIGURE",
    "conceptClusterKey": "입체 상자 둘레의 끈 길이 계산",
    "category": "입체도형",
    "tags": [
      "도형응용",
      "직육면체",
      "둘레"
    ],
    "content": "[서술형 2]\n밑면이 한 변의 길이가 각각 $6\\,\\mathrm{cm}$, $12\\,\\mathrm{cm}$인 정사각형이고, 높이가 모두 $3\\,\\mathrm{cm}$인 직육면체 모양의 두 상자가 있다. 작은 상자를 큰 상자의 한가운데에 올려놓고 가로·세로 방향으로 한 번씩 십자(+) 모양으로 둘러 묶어 매듭을 매려고 한다. 각 방향의 끈은 두 상자의 중앙을 지나는 수직 단면에서 큰 상자의 밑면·옆면·드러난 윗면과 작은 상자의 옆면·윗면을 차례로 따라 밀착시킨다. 매듭을 매는 데 필요한 끈의 길이가 $12\\,\\mathrm{cm}$일 때, 필요한 끈의 전체 길이를 구하고 그 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$84\\,\\mathrm{cm}$",
    "solution": "한쪽 방향으로 두 상자를 한 바퀴 둘러 묶는 데 필요한 끈의 길이는\n큰 상자의 밑면 가로 $12\\,\\mathrm{cm}$, 큰 상자의 양옆 높이 $3 \\times 2 = 6\\,\\mathrm{cm}$,\n큰 상자 윗면의 드러난 부분 $12 - 6 = 6\\,\\mathrm{cm}$, 작은 상자의 양옆 높이 $3 \\times 2 = 6\\,\\mathrm{cm}$, 작은 상자의 윗면 $6\\,\\mathrm{cm}$의 합이므로\n$12 + 6 + 6 + 6 + 6 = 36\\,(\\mathrm{cm})$이다.\n가로와 세로 두 방향으로 한 번씩 묶고 매듭 길이 $12\\,\\mathrm{cm}$를 더하면\n전체 끈의 길이는 $36 \\times 2 + 12 = 72 + 12 = 84\\,(\\mathrm{cm})$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "한 변 12cm 높이 3cm 정사각기둥 위에 한 변 6cm 높이 3cm 정사각기둥을 중앙에 올려놓고 십자(+) 모양으로 끈을 묶은 입체도형 작도",
      "spec": "두 상자의 가로·세로·높이 치수와 상단 매듭 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "단면 둘레 36cm 전개 치수 표기",
      "spec": "단면의 수평 합 24cm, 수직 합 12cm 치수 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 상자를 겹쳐 묶은 한 고리의 둘레가 큰 상자 밑면 둘레와 두 상자 높이 합의 $2$배임을 파악한다.",
    "level": "중",
    "primaryMethod": "가로 방향 고리 $1$바퀴 길이를 구한 뒤 $2$배하고 매듭 $12\\,\\mathrm{cm}$를 더한다.",
    "decisiveStep": "실제 풀이에는 근호 연산이 없다. 중앙 단면의 큰 상자 밑변·양옆·노출 윗변·작은 상자 양옆·윗변을 합해 한 바퀴 36을 얻고 두 방향과 매듭을 합한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_BOX_RIBBON_LEN",
      "templateKey": null,
      "why": "겹친 두 상자 끈 전체 길이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직육면체"
          }
        ],
        "goal": [
          {
            "term": "전체길이"
          }
        ],
        "method": [
          {
            "term": "둘레합산"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "problemTypeKey": "",
    "templateKey": "",
    "subUnit": "입체도형",
    "standardUnit": "입체도형의 성질",
    "standardUnitOrder": 7,
    "rpmPrimaryRecordId": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "둘레와 넓이 합 조건에서 곱셈공식 변형",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식변형",
      "도형응용",
      "대칭식"
    ],
    "content": "[서술형 3]\n길이가 $48\\,\\mathrm{cm}$인 끈을 남김없이 모두 사용하여 한 변의 길이가 각각 $a\\,\\mathrm{cm}$, $b\\,\\mathrm{cm}$인 두 정사각형을 만들었다. $a > b > 0$이고 두 정사각형의 넓이의 합이 $80\\,\\mathrm{cm}^2$일 때, $a - b$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$4$",
    "solution": "두 정사각형의 둘레의 길이의 합이 $48\\,\\mathrm{cm}$이므로 $4a + 4b = 48$, 즉 $a + b = 12$이다.\n또 두 정사각형의 넓이의 합이 $80\\,\\mathrm{cm}^2$이므로 $a^2 + b^2 = 80$이다.\n$(a + b)^2 = a^2 + 2ab + b^2$에 대입하면 $12^2 = 80 + 2ab$이므로 $2ab = 144 - 80 = 64$이다.\n따라서 $(a - b)^2 = a^2 - 2ab + b^2 = 80 - 64 = 16$이고, $a > b$이므로 $a - b = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정사각형 둘레·넓이 대칭식 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4a+4b=48$과 $a^2+b^2=80$으로부터 $2ab$를 구해 $(a-b)^2$을 계산한다.",
    "level": "상",
    "primaryMethod": "$a+b=12$와 $a^2+b^2=80$으로 $2ab=64$를 구한 뒤 $(a-b)^2$에 대입한다.",
    "decisiveStep": "둘레에서 a+b=12를 구하고 제곱합 80과 완전제곱 공식으로 (a−b)²=16을 얻어 양의 차를 택한다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_SQ_PERIM_AREA",
      "templateKey": null,
      "why": "두 정사각형 둘레·넓이 합 차 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT",
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "정사각형"
          },
          {
            "term": "둘레"
          },
          {
            "term": "넓이"
          }
        ],
        "goal": [
          {
            "term": "차"
          }
        ],
        "method": [
          {
            "term": "곱셈공식변형"
          }
        ],
        "condition": [
          {
            "term": "대소조건"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_MULTIPLICATION_SUM_PRODUCT",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-019"
  }
];
