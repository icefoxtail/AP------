window.examTitle = "22_풍덕중_1학기_중간_중3_유사2";
window.examDisplayTitle = "22 풍덕중 1학기 중간 중3 유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "제곱근의 정의와 부호 성질 조합 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "제곱근의성질",
      "보기조합"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것만을 있는 대로 고른 것은? [5점]<div class='box'>ㄱ. 음수 $a$에 대하여 $\\sqrt{a^2} = -a$이다.<br>ㄴ. $(-8)^2$의 음의 제곱근은 $-8$이다.<br>ㄷ. $\\sqrt{81}$의 제곱근은 $\\pm 9$이다.<br>ㄹ. 제곱근 $13$과 $13$의 제곱근은 서로 같다.</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. $a < 0$이므로 $\\sqrt{a^2} = |a| = -a$이다. (옳음)\nㄴ. $(-8)^2 = 64$이고, $64$의 음의 제곱근은 $-\\sqrt{64} = -8$이다. (옳음)\nㄷ. $\\sqrt{81} = 9$이므로 $\\sqrt{81}$의 제곱근은 $9$의 제곱근인 $\\pm 3$이다. (거짓)\nㄹ. 제곱근 $13$은 $\\sqrt{13}$이고, $13$의 제곱근은 $\\pm\\sqrt{13}$이므로 서로 다르다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 정의와 $\\sqrt{a^2}=|a|$의 부호 판별을 4개 보기로 종합 점검한다.",
    "level": "중",
    "primaryMethod": "각 보기의 수식과 문장을 제곱근의 정의와 절댓값 성질로 판별한다.",
    "decisiveStep": "제곱근 기호와 두 제곱근을 구별하고 음수의 제곱근 절댓값을 적용해 ㄱ,ㄴ을 고른다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_COMBO",
      "templateKey": null,
      "why": "제곱근 개념 조합 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "음수"
          }
        ],
        "goal": [
          {
            "term": "제곱근"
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
    "templateKey": "TPL_M3_SQUARE_ROOT_PROPERTY_AUDIT",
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
    "conceptClusterKey": "실수의 대소 비교 조건 판별",
    "category": "실수와 무리수의 대소 비교",
    "tags": [
      "실수의대소",
      "무리수비교"
    ],
    "content": "다음 다섯 개의 두 수 쌍 $(A, B)$ 중 $A > B$를 만족시키는 것은? [5점]",
    "choices": [
      "$A = \\sqrt{10} - 1$, $B = 2$",
      "$A = -\\sqrt{65}$, $B = -8$",
      "$A = \\sqrt{\\frac{1}{4}}$, $B = \\sqrt{\\frac{1}{2}}$",
      "$A = 7 - \\sqrt{5}$, $B = 5$",
      "$A = \\sqrt{15}$, $B = 4$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{15} < \\sqrt{16} = 4$이므로 $\\sqrt{15} < 4$이다.\n$\\sqrt{65} > \\sqrt{64} = 8$이므로 $-\\sqrt{65} < -8$이다.\n$\\frac{1}{4} < \\frac{1}{2}$이므로 $\\sqrt{\\frac{1}{4}} < \\sqrt{\\frac{1}{2}}$이다.\n$\\sqrt{5} > \\sqrt{4} = 2$이므로 $-\\sqrt{5} < -2$, 즉 $7 - \\sqrt{5} < 5$이다.\n$\\sqrt{10} > \\sqrt{9} = 3$이므로 $\\sqrt{10} - 1 > 2$이다.\n따라서 $A > B$를 만족시키는 것은 $A = \\sqrt{10} - 1$, $B = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱수의 근삿값 범위를 이용해 양수·음수·분수·차 형태 실수의 대소를 판정한다.",
    "level": "중",
    "primaryMethod": "정수를 근호 안으로 넣거나 제곱수와의 대소를 비교해 각 쌍의 크기를 판정한다.",
    "decisiveStep": "제곱하여 비교하거나 부호를 반전하여 각 A와 B의 대소를 판단한다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_CMP_PAIR",
      "templateKey": null,
      "why": "실수 쌍 대소 비교"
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
    "templateKey": "TPL_M3_REAL_NUMBER_INTERVAL_ESTIMATION",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "subUnit": "실수와 무리수의 대소 비교",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-004"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 성질을 이용한 덧셈과 뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의성질",
      "기본계산"
    ],
    "content": "$(-\\sqrt{11})^2 - \\sqrt{(-6)^2} + \\sqrt{4^2}$을 계산한 값은? [5점]",
    "choices": [
      "$1$",
      "$5$",
      "$9$",
      "$13$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$(-\\sqrt{11})^2 = 11$, $\\sqrt{(-6)^2} = |-6| = 6$, $\\sqrt{4^2} = 4$이므로\n$(-\\sqrt{11})^2 - \\sqrt{(-6)^2} + \\sqrt{4^2} = 11 - 6 + 4 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(-\\sqrt{a})^2=a$와 $\\sqrt{(-b)^2}=|b|$를 바로 적용하는 기본 계산 문항이다.",
    "level": "하",
    "primaryMethod": "각 항의 제곱과 근호를 정리한 뒤 순서대로 더하고 뺀다.",
    "decisiveStep": "근호의 제곱과 제곱의 제곱근을 각각 11,6,4로 바꾸어 11−6+4를 계산한다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_ARITH",
      "templateKey": null,
      "why": "제곱근 성질 기본 연산"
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
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "계산"
          }
        ],
        "method": [
          {
            "term": "제곱근의성질"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-002"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 밖으로 인수를 꺼내어 미지수 합 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의변형",
      "소인수분해"
    ],
    "content": "$\\sqrt{72} = a\\sqrt{2}$이고 $\\sqrt{75} = 5\\sqrt{b}$일 때, 두 자연수 $a, b$에 대하여 $a + b$의 값은? [5점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{72} = \\sqrt{6^2 \\times 2} = 6\\sqrt{2}$이므로 $a = 6$이다.\n$\\sqrt{75} = \\sqrt{5^2 \\times 3} = 5\\sqrt{3}$이므로 $b = 3$이다.\n따라서 $a + b = 6 + 3 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱인수를 근호 밖으로 꺼내어 두 자연수 $a, b$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$72$와 $75$를 제곱수와 자연수의 곱으로 분해해 $a, b$를 구한다.",
    "decisiveStep": "피제곱수의 제곱인수를 밖으로 꺼내 a=6,b=3을 비교하고 합을 계산한다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_SIMPLIFY",
      "templateKey": null,
      "why": "근호 변형과 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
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
            "term": "합"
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
    "templateKey": "TPL_M3_RADICAL_REPRESENTATION",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-007"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "다항식 전개식에서 미정계수 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "미정계수"
    ],
    "content": "다항식 $(x + a)(x - 4)$를 전개한 식이 $x^2 + bx - 20$일 때, 두 상수 $a, b$에 대하여 $a - b$의 값은? [5점]",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$-4$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "$(x + a)(x - 4) = x^2 + (a - 4)x - 4a$이므로\n$-4a = -20$에서 $a = 5$이고,\n$b = a - 4 = 5 - 4 = 1$이다.\n따라서 $a - b = 5 - 1 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식의 상수항과 일차항 계수를 비교해 $a, b$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌변을 전개해 상수항 $-4a = -20$부터 구한 뒤 일차항 계수 $b$를 찾는다.",
    "decisiveStep": "전개한 식의 상수항과 일차항 계수를 비교하여 a=5,b=1을 얻는다.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_COEFF",
      "templateKey": null,
      "why": "전개식 미정계수"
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
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "공통인수로 묶기에서의 계수 결정",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수분해"
    ],
    "content": "다항식 $4x^2y - 12xy^2$을 인수분해한 식이 $Axy(x - By)$일 때, 두 상수 $A, B$에 대하여 $A + B$의 값은? [5점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$4x^2y - 12xy^2 = 4xy(x - 3y)$이므로 $A = 4$, $B = 3$이다.\n따라서 $A + B = 4 + 3 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항의 공통인수 $4xy$로 묶어 계수를 비교하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "최대공약수와 공통 문자로 묶은 뒤 괄호 안의 식과 계수를 비교한다.",
    "decisiveStep": "공통인수 4xy를 묶어 4xy(x−3y)로 나타내고 두 계수 A=4,B=3을 더한다.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR",
      "templateKey": null,
      "why": "공통인수 묶기"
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
            "term": "상수"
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
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_COEFFICIENT",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-021"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "곱셈 공식과 합차 공식의 계수 매칭",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "합차공식"
    ],
    "content": "두 등식 $(2x + A)^2 = 4x^2 + Bx + 9$, $4x^2 - 9 = (2x + C)(2x - C)$가 모두 $x$에 대한 항등식일 때, 세 양수 $A, B, C$에 대하여 $A + B + C$의 값은? [5점]",
    "choices": [
      "$24$",
      "$18$",
      "$15$",
      "$12$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$(2x + A)^2 = 4x^2 + 4Ax + A^2 = 4x^2 + Bx + 9$이고 $A > 0$이므로\n$A^2 = 9$에서 $A = 3$, $B = 4A = 12$이다.\n또 $4x^2 - 9 = (2x)^2 - 3^2 = (2x + 3)(2x - 3)$이고 $C > 0$이므로 $C = 3$이다.\n따라서 $A + B + C = 3 + 12 + 3 = 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 전개와 합차공식 인수분해의 계수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "상수항과 일차항 계수를 비교해 $A, B, C$를 차례로 구한다.",
    "decisiveStep": "제곱항·중간항과 합차 공식의 상수항을 비교하고 양수 조건으로 A=3,B=12,C=3을 결정한다.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FORMULA_MATCH",
      "templateKey": null,
      "why": "곱셈·인수분해 공식 계수"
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
            "term": "항등식"
          }
        ],
        "goal": [
          {
            "term": "합"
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
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_COEFFICIENT",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-023"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "주어진 범위에서 제곱근과 절댓값 식 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "부호판별"
    ],
    "content": "$-2 < a < 4$일 때, $\\sqrt{(a - 4)^2} - \\sqrt{(a + 2)^2}$을 간단히 하면? [5점]",
    "choices": [
      "$2a - 2$",
      "$6$",
      "$-6$",
      "$2 - 2a$",
      "$2 - a$"
    ],
    "answer": "④",
    "solution": "$-2 < a < 4$이므로 $a - 4 < 0$, $a + 2 > 0$이다.\n$\\sqrt{(a - 4)^2} = |a - 4| = -(a - 4) = 4 - a$이고,\n$\\sqrt{(a + 2)^2} = |a + 2| = a + 2$이다.\n따라서 $\\sqrt{(a - 4)^2} - \\sqrt{(a + 2)^2} = (4 - a) - (a + 2) = 2 - 2a$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식의 부호를 각각 판정하고 뺄셈 부호까지 처리해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a-4<0, a+2>0$을 확인한 뒤 절댓값을 풀어 뺄셈한다.",
    "decisiveStep": "주어진 구간에서 a−4<0,a+2>0을 정하여 두 절댓값을 풀고 2−2a로 정리한다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ABS_RANGE",
      "templateKey": null,
      "why": "구간별 근호 식 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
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
    "templateKey": "TPL_M3_RADICAL_VARIABLE_SIMPLIFY",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "subUnit": "제곱근과 실수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-002"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "다섯 실수의 크기 순 나열",
    "category": "실수와 무리수의 대소 비교",
    "tags": [
      "실수의대소",
      "크기비교"
    ],
    "content": "다음 다섯 개의 수를 큰 수부터 차례대로 나열할 때, $2$번째로 오는 수는? [5점]<div class='box'>$2 - \\sqrt{5},\\quad \\frac{3}{2},\\quad \\sqrt{6} - 1,\\quad 4 - \\sqrt{6},\\quad 1$</div>",
    "choices": [
      "$2 - \\sqrt{5}$",
      "$\\frac{1}{2}$",
      "$1$",
      "$\\sqrt{6} - 1$",
      "$\\frac{3}{2}$"
    ],
    "answer": "⑤",
    "solution": "$2 < \\sqrt{5} < 3$이므로 $2 - \\sqrt{5} < 0$이다.\n또 $6 < 6.25 = \\left(\\frac{5}{2}\\right)^2$이고 $4 < 6 < 9$이므로 $2 < \\sqrt{6} < \\frac{5}{2}$이다.\n따라서 $1 < \\sqrt{6} - 1 < \\frac{3}{2}$이고, $4 - \\sqrt{6} > 4 - \\frac{5}{2} = \\frac{3}{2}$이다.\n큰 수부터 차례대로 나열하면 $4 - \\sqrt{6} > \\frac{3}{2} > \\sqrt{6} - 1 > 1 > 2 - \\sqrt{5}$이므로\n$2$번째로 오는 수는 $\\frac{3}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{6}$과 $\\frac{5}{2}$의 대소 비교를 통해 근접한 세 수의 순서를 가리는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{6} < \\frac{5}{2}$임을 이용해 $\\frac{3}{2}$과 $\\sqrt{6}-1, 4-\\sqrt{6}$의 대소를 비교한다.",
    "decisiveStep": "인접 제곱수와 25/4를 이용해 2<√6<5/2를 얻고 다섯 실수의 순서를 판단한다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FIVE_REAL_SORT",
      "templateKey": null,
      "why": "5개 실수 내림차순 정렬"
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
            "term": "나열"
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
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "subUnit": "실수와 무리수의 대소 비교",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-004"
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
    "conceptClusterKey": "제곱근표를 이용한 제곱근의 차 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표",
      "근삿값계산"
    ],
    "content": "아래 제곱근표를 이용하여 $\\sqrt{532} - \\sqrt{0.0514}$의 값을 구한 것은? [5점]<div class='question-table-wrap'><table class='question-table'><tr><th>수</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>$5.1$</td><td>$2.258$</td><td>$2.261$</td><td>$2.263$</td><td>$2.265$</td><td>$2.267$</td></tr><tr><td>$5.2$</td><td>$2.280$</td><td>$2.283$</td><td>$2.285$</td><td>$2.287$</td><td>$2.289$</td></tr><tr><td>$5.3$</td><td>$2.302$</td><td>$2.304$</td><td>$2.307$</td><td>$2.309$</td><td>$2.311$</td></tr><tr><td>$5.4$</td><td>$2.324$</td><td>$2.326$</td><td>$2.328$</td><td>$2.330$</td><td>$2.332$</td></tr></table></div>",
    "choices": [
      "$22.4333$",
      "$22.8433$",
      "$22.8663$",
      "$23.07$",
      "$23.2967$"
    ],
    "answer": "②",
    "solution": "제곱근표에서 $\\sqrt{5.32} = 2.307$, $\\sqrt{5.14} = 2.267$이다.\n$\\sqrt{532} = \\sqrt{5.32 \\times 100} = 10\\sqrt{5.32} = 23.07$이고,\n$\\sqrt{0.0514} = \\sqrt{\\frac{5.14}{100}} = \\frac{\\sqrt{5.14}}{10} = 0.2267$이다.\n따라서 $\\sqrt{532} - \\sqrt{0.0514} = 23.07 - 0.2267 = 22.8433$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표의 값을 읽고 $10$의 거듭제곱 배율로 소수점을 이동해 차를 구한다.",
    "level": "중",
    "primaryMethod": "$532 = 5.32 \\times 10^2$, $0.0514 = 5.14 \\times 10^{-2}$으로 변형해 표의 값을 적용한다.",
    "decisiveStep": "제곱근표에서 √5.32와 √5.14를 읽고 10배·1/10배하여 근삿값의 차를 구한다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_CALC",
      "templateKey": null,
      "why": "제곱근표 기반 식 계산"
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
    "templateKey": "TPL_M3_RADICAL_APPROXIMATION",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-006"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "소수 제곱근과 역수 유리화의 문자 표현",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근변형",
      "분모의유리화"
    ],
    "content": "$\\sqrt{2} = a$, $\\sqrt{5} = b$일 때, $\\sqrt{0.45} + \\frac{2}{\\sqrt{0.08}}$을 $a, b$를 사용하여 바르게 나타낸 것은? [5점]",
    "choices": [
      "$5a + \\frac{3}{10}b$",
      "$\\frac{1}{5}a + \\frac{3}{10}b$",
      "$10a + \\frac{3}{10}b$",
      "$5a + \\frac{3}{100}b$",
      "$5a + \\frac{9}{10}b$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{0.45} = \\sqrt{\\frac{45}{100}} = \\frac{3\\sqrt{5}}{10} = \\frac{3}{10}b$이다.\n또 $\\sqrt{0.08} = \\sqrt{\\frac{8}{100}} = \\frac{2\\sqrt{2}}{10} = \\frac{\\sqrt{2}}{5}$이므로\n$\\frac{2}{\\sqrt{0.08}} = \\frac{10}{\\sqrt{2}} = 5\\sqrt{2} = 5a$이다.\n따라서 $\\sqrt{0.45} + \\frac{2}{\\sqrt{0.08}} = 5a + \\frac{3}{10}b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수를 분수로 바꾼 뒤 제곱인수 분리와 분모의 유리화를 함께 수행하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$0.45 = \\frac{45}{100}$, $0.08 = \\frac{8}{100}$으로 고쳐 $\\sqrt{2}, \\sqrt{5}$로 표현한다.",
    "decisiveStep": "소수를 분수로 바꾼 근호와 분모 유리화 결과를 주어진 √2=a,√5=b로 표현한다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_EXPR_AB",
      "templateKey": null,
      "why": "소수·분모유리화 문자표현"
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
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "문자표현"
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
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-007"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "직육면체 겉넓이 조건에서 높이 역산과 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "직육면체겉넓이",
      "분모의유리화",
      "역산"
    ],
    "content": "가로의 길이가 $\\sqrt{3}$, 세로의 길이가 $\\sqrt{6}$인 직육면체의 겉넓이가 $6 + 6\\sqrt{2}$일 때, 이 직육면체의 높이는? [5점]",
    "choices": [
      "$\\frac{\\sqrt{6} - \\sqrt{3}}{3}$",
      "$\\frac{\\sqrt{6} - \\sqrt{3}}{2}$",
      "$\\sqrt{6} - \\sqrt{3}$",
      "$2\\sqrt{6} - 2\\sqrt{3}$",
      "$\\sqrt{6} + \\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "직육면체의 높이를 $h$라 하면 겉넓이는\n$2(\\sqrt{3}\\sqrt{6} + \\sqrt{3}h + \\sqrt{6}h) = 2(3\\sqrt{2} + (\\sqrt{6} + \\sqrt{3})h) = 6\\sqrt{2} + 2(\\sqrt{6} + \\sqrt{3})h$이다.\n이 값이 $6 + 6\\sqrt{2}$이므로\n$2(\\sqrt{6} + \\sqrt{3})h = 6 \\implies (\\sqrt{6} + \\sqrt{3})h = 3$이다.\n따라서 $h = \\frac{3}{\\sqrt{6} + \\sqrt{3}} = \\frac{3(\\sqrt{6} - \\sqrt{3})}{6 - 3} = \\sqrt{6} - \\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "겉넓이 식을 세워 높이 $h$를 역산하고 이항식 분모를 유리화해야 하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "겉넓이 공식으로 일차방정식을 세우고 $h$에 대해 푼 뒤 분모를 유리화한다.",
    "decisiveStep": "직육면체 겉넓이에서 2(√6+√3)h=6을 세우고 합차를 이용해 분모를 유리화한다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CUBOID_HEIGHT_INV",
      "templateKey": null,
      "why": "겉넓이 역산 및 유리화"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직육면체"
          },
          {
            "term": "겉넓이"
          }
        ],
        "goal": [
          {
            "term": "높이"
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
    "templateKey": "TPL_M3_RADICAL_GEOMETRY",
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
    "conceptClusterKey": "제곱근 혼합 계산 옳은 개수 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근사칙연산",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt;의 계산 중 옳은 것은 모두 몇 개인가? [5점]<div class='box'>ㄱ. $3\\sqrt{2} \\times 2\\sqrt{6} = 12\\sqrt{3}$<br>ㄴ. $\\sqrt{18} \\div \\sqrt{2} \\times \\sqrt{3} = 3\\sqrt{3}$<br>ㄷ. $\\sqrt{45} \\div \\sqrt{\\frac{5}{3}} = 3$<br>ㄹ. $(-\\sqrt{12}) \\div \\sqrt{3} \\times (-\\sqrt{5}) = 2\\sqrt{5}$<br>ㅁ. $\\frac{6}{\\sqrt{3}} - \\sqrt{12} = 0$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "④",
    "solution": "ㄱ. $3\\sqrt{2} \\times 2\\sqrt{6} = 6\\sqrt{12} = 12\\sqrt{3}$ (옳음)\nㄴ. $\\sqrt{18} \\div \\sqrt{2} \\times \\sqrt{3} = \\sqrt{9} \\times \\sqrt{3} = 3\\sqrt{3}$ (옳음)\nㄷ. $\\sqrt{45} \\div \\sqrt{\\frac{5}{3}} = \\sqrt{45 \\times \\frac{3}{5}} = \\sqrt{27} = 3\\sqrt{3} \\neq 3$ (거짓)\nㄹ. $(-\\sqrt{12}) \\div \\sqrt{3} \\times (-\\sqrt{5}) = (-2) \\times (-\\sqrt{5}) = 2\\sqrt{5}$ (옳음)\nㅁ. $\\frac{6}{\\sqrt{3}} - \\sqrt{12} = 2\\sqrt{3} - 2\\sqrt{3} = 0$ (옳음)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ, ㅁ의 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈·나눗셈·유리화·덧셈 5개 식의 정오를 빠짐없이 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 보기의 나눗셈을 역수 곱셈으로 바꾸고 근호 밖으로 제곱인수를 꺼내어 확인한다.",
    "decisiveStep": "근호 곱셈·나눗셈·분모 유리화를 적용해 다섯 계산 중 참인 네 개를 센다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_COUNT",
      "templateKey": null,
      "why": "제곱근 혼합연산 개수"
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
    "templateKey": "TPL_M3_RADICAL_MIXED_OPERATION",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-009"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈 공식을 이용한 다항식 전개 판별",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "전개"
    ],
    "content": "다음 중 곱셈 공식을 이용하여 바르게 전개한 것은? [5점]",
    "choices": [
      "$(3x - 2)(2x + 5) = 6x^2 + 11x - 10$",
      "$(3a - b)^2 = 9a^2 - 3ab + b^2$",
      "$(-2x + y)^2 = 4x^2 + 4xy + y^2$",
      "$(-3x + 2y)(-3x - 2y) = -9x^2 - 4y^2$",
      "$(x - 7)(x + 4) = x^2 + 3x - 28$"
    ],
    "answer": "①",
    "solution": "$(3a - b)^2 = 9a^2 - 6ab + b^2$이므로 옳지 않다.\n$(-2x + y)^2 = 4x^2 - 4xy + y^2$이므로 옳지 않다.\n$(-3x + 2y)(-3x - 2y) = (-3x)^2 - (2y)^2 = 9x^2 - 4y^2$이므로 옳지 않다.\n$(3x - 2)(2x + 5) = 6x^2 + (15 - 4)x - 10 = 6x^2 + 11x - 10$이므로 옳다.\n$(x - 7)(x + 4) = x^2 - 3x - 28$이므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 곱셈 공식 5가지의 부호와 일차항 계수를 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "완전제곱식, 합차공식, 일차식 곱셈을 각각 전개해 일치 여부를 확인한다.",
    "decisiveStep": "곱셈공식으로 각 좌변을 전개하여 중간항의 부호와 계수가 맞는 등식을 찾는다.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_TF",
      "templateKey": null,
      "why": "다항식 전개 정오 판별"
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
            "term": "전개"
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
    "templateKey": "TPL_M3_MULTIPLICATION_FORMULA_NUMERICAL_AUDIT",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-017"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통 인수를 갖는 두 이차식의 계수 구하기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "이차식인수분해"
    ],
    "content": "두 이차식 $x^2 + 2x - 15$와 $x^2 + kx - 6$이 일차항의 계수가 $1$이고 상수항이 정수인 공통인 인수를 가질 때, 음수 $k$의 값은? [5점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "$x^2+2x-15=(x+5)(x-3)$이므로 공통인 인수는 $x+5$ 또는 $x-3$이다. $x+5$가 인수이면 $x=-5$를 대입해 $19-5k=0$, 즉 $k=\\dfrac{19}{5}>0$이다. $x-3$이 인수이면 $x=3$을 대입해 $3+3k=0$, 즉 $k=-1$이다. 따라서 음수 $k$는 $-1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 이차식을 인수분해한 뒤 상수항 $-6$의 약수 조건으로 공통인수를 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2+2x-15$를 인수분해하고 상수항 $-6$을 나누는 인수를 택한다.",
    "decisiveStep": "첫 식의 두 인수 x+5,x−3을 두 번째 식의 후보 인수로 놓아 가능한 k를 구하고 음의 값만 고른다.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_LINEAR_FACTOR",
      "templateKey": null,
      "why": "공통 일차인수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE",
      "COND_INTEGER"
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
            "term": "상수"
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
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-025"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "일차항 포함 식이 완전제곱식이 될 모든 상수 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미지수조건"
    ],
    "content": "이차식 $(x + 2)(x + 10) + k(x + 1)$이 $x$에 대한 완전제곱식이 되도록 하는 모든 상수 $k$의 값의 합은? [5점]",
    "choices": [
      "$-24$",
      "$-20$",
      "$-16$",
      "$-12$",
      "$-8$"
    ],
    "answer": "②",
    "solution": "주어진 식을 전개하여 $x$에 대하여 정리하면\n$(x + 2)(x + 10) + k(x + 1) = x^2 + (k + 12)x + (k + 20)$이다.\n이 식이 완전제곱식이 되려면 상수항이 일차항 계수의 절반의 제곱과 같아야 하므로\n$\\left(\\frac{k + 12}{2}\\right)^2 = k + 20$\n$\\implies k^2 + 24k + 144 = 4k + 80$\n$\\implies k^2 + 20k + 64 = 0 \\implies (k + 4)(k + 16) = 0$\n따라서 $k = -4$ 또는 $k = -16$이므로 모든 $k$의 값의 합은 $-4 + (-16) = -20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 완전제곱식 조건을 $k$에 대한 이차식 인수분해로 풀어 두 해를 모두 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "식을 정리한 뒤 $\\left(\\frac{b}{2}\\right)^2 = c$ 조건식을 세우고 $k$에 관해 인수분해한다.",
    "decisiveStep": "전개 후 완전제곱 조건 (k+12)²=4(k+20)을 인수분해하여 k=−4,−16의 합을 구한다.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_TWO_K",
      "templateKey": null,
      "why": "완전제곱식 복수 조건"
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
            "term": "합"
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
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-023"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분모의 유리화와 곱셈 공식 변형 결합",
    "category": "다항식의 곱셈",
    "tags": [
      "분모의유리화",
      "곱셈공식변형"
    ],
    "content": "$x = \\frac{1}{3 - 2\\sqrt{2}}$, $y = \\frac{1}{3 + 2\\sqrt{2}}$일 때, $x^2 - 3xy + y^2$의 값은? [5점]",
    "choices": [
      "$39$",
      "$36$",
      "$34$",
      "$33$",
      "$31$"
    ],
    "answer": "⑤",
    "solution": "분모를 각각 유리화하면\n$x = \\frac{3 + 2\\sqrt{2}}{(3 - 2\\sqrt{2})(3 + 2\\sqrt{2})} = \\frac{3 + 2\\sqrt{2}}{9 - 8} = 3 + 2\\sqrt{2}$,\n$y = \\frac{3 - 2\\sqrt{2}}{(3 + 2\\sqrt{2})(3 - 2\\sqrt{2})} = 3 - 2\\sqrt{2}$이다.\n그러므로 $x + y = 6$, $xy = (3 + 2\\sqrt{2})(3 - 2\\sqrt{2}) = 1$이다.\n따라서 $x^2 - 3xy + y^2 = (x + y)^2 - 5xy = 6^2 - 5 \\times 1 = 31$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화 후 대칭식 변형 $(x+y)^2-5xy$를 적용하는 다단계 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$x, y$를 유리화하여 $x+y$와 $xy$를 구한 뒤 식을 변형해 대입한다.",
    "decisiveStep": "각 분모를 유리화해 x+y=6,xy=1을 얻고 목표식을 (x+y)²−5xy로 바꿔 계산한다.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_SYM",
      "templateKey": null,
      "why": "유리화 및 대칭식 변형"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
            "term": "분모의유리화"
          },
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
    "templateKey": "TPL_M3_MULTIPLICATION_SUM_PRODUCT",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-019"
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "합차공식을 이용한 분수식 수의 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "수의계산"
    ],
    "content": "곱셈 공식을 이용하여 $\\frac{2024^2 - 2020 \\times 2028}{2022^2 - 2021 \\times 2023}$을 계산한 값은? [5점]",
    "choices": [
      "$32$",
      "$20$",
      "$16$",
      "$12$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$2024 = a$라 하면 분자는 $a^2 - (a - 4)(a + 4) = a^2 - (a^2 - 16) = 16$이다.\n$2022 = b$라 하면 분모는 $b^2 - (b - 1)(b + 1) = b^2 - (b^2 - 1) = 1$이다.\n따라서 주어진 식의 값은 $\\frac{16}{1} = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자와 분모에 각각 합차공식을 적용해 바로 약분하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "기준 수 $2024, 2022$를 문자로 치환하여 합차공식으로 정리한다.",
    "decisiveStep": "각 가운데 수를 기준으로 합차 공식을 적용하여 분자 16,분모 1을 얻는다.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_FRAC_DIFF_SQ",
      "templateKey": null,
      "why": "합차공식 수 계산"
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
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "계산"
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
    "templateKey": "TPL_M3_MULTIPLICATION_NUMERIC",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-018"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "잘못 보고 인수분해한 두 결과에서 바른 두 일차인수의 합 구하기",
    "category": "인수분해",
    "tags": [
      "잘못보고인수분해",
      "이차식복원"
    ],
    "content": "$x^2$의 계수가 $3$인 어떤 이차식을 지수는 $x$의 계수를 잘못 보고 $(3x + 4)(x + 2)$로 인수분해하였고, 현우는 상수항을 잘못 보고 $(3x + 1)(x - 5)$로 인수분해하였다. 처음 이차식을 바르게 인수분해한 식의 두 일차인수의 합은? (단, 두 인수는 각각 계수가 정수이고 일차항의 계수가 양수이다.) [5점]",
    "choices": [
      "$4x + 6$",
      "$4x - 6$",
      "$2x - 6$",
      "$4x - 2$",
      "$4x - 10$"
    ],
    "answer": "②",
    "solution": "지수는 $x$의 계수만 잘못 보았으므로 $(3x + 4)(x + 2) = 3x^2 + 10x + 8$에서 상수항 $8$은 바르게 본 것이다.\n현우는 상수항만 잘못 보았으므로 $(3x + 1)(x - 5) = 3x^2 - 14x - 5$에서 $x$의 계수 $-14$는 바르게 본 것이다.\n따라서 처음 이차식은 $3x^2 - 14x + 8 = (3x - 2)(x - 4)$이고,\n두 일차인수의 합은 $(3x - 2) + (x - 4) = 4x - 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "올바른 항을 추출해 이차식을 복원하고 인수분해 후 두 인수의 합까지 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 학생이 바르게 본 상수항과 일차항 계수를 결합해 원래 이차식을 세운다.",
    "decisiveStep": "잘못 보지 않은 상수항 8과 일차항계수 −14를 각각 복원하고 올바른 인수분해의 두 인수를 더한다.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MISREAD_FACTOR_SUM",
      "templateKey": null,
      "why": "잘못 보고 인수분해 복원"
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
            "term": "일차인수의합"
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
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-025"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "넓이가 같은 정사각형 중 두 번째로 작은 경우의 둘레 차",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "도형넓이",
      "둘레비교"
    ],
    "content": "가로의 길이가 $48\\,\\mathrm{cm}$, 세로의 길이가 $x\\,\\mathrm{cm}$인 직사각형 $ABCD$와 넓이가 같은 정사각형이 있다. $x$와 정사각형의 한 변의 길이가 모두 자연수일 때, 넓이가 두 번째로 작은 정사각형과 이때의 직사각형 $ABCD$의 둘레의 길이의 차는? [5점]",
    "choices": [
      "$120\\,\\mathrm{cm}$",
      "$96\\,\\mathrm{cm}$",
      "$72\\,\\mathrm{cm}$",
      "$48\\,\\mathrm{cm}$",
      "$24\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "직사각형과 정사각형의 넓이가 같으므로 정사각형의 한 변의 길이를 $k$라 하면 $k^2 = 48x$이다.\n$48 = 2^4 \\times 3$이므로 $48x = 2^4 \\times 3 \\times x$가 자연수의 제곱이 되려면\n$x = 3m^2$ ($m$은 자연수)의 꼴이어야 한다.\n$m = 1$일 때 가장 작은 넓이가 되고, $m = 2$일 때 두 번째로 작은 넓이가 된다.\n즉 $x = 3 \\times 2^2 = 12$이고, 정사각형의 한 변의 길이는 $\\sqrt{48 \\times 12} = 24\\,\\mathrm{cm}$이다.\n따라서 직사각형의 둘레는 $2(48 + 12) = 120\\,\\mathrm{cm}$, 정사각형의 둘레는 $4 \\times 24 = 96\\,\\mathrm{cm}$이므로\n둘레의 길이의 차는 $120 - 96 = 24\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 48cm, 세로 x cm인 직사각형 ABCD와 넓이가 같은 정사각형 도형 작도",
      "spec": "직사각형 ABCD(가로 48cm, 세로 x cm)와 정사각형을 나란히 배치. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "x=12cm, 정사각형 한 변 24cm 대입 비교 도식",
      "spec": "직사각형 48×12와 정사각형 24×24 치수 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱수 조건에서 두 번째 작은 $x=12$를 찾고 두 도형의 둘레 차까지 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$48x$가 제곱수가 되는 조건 $x=3m^2$에서 $m=2$를 선택해 두 도형의 둘레를 비교한다.",
    "decisiveStep": "48x가 완전제곱수가 되는 x=3m²에서 두 번째 m=2를 택하고 두 도형의 둘레 차를 구한다.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECT_SQ_PERIM_DIFF",
      "templateKey": null,
      "why": "제곱수 조건 및 둘레 차"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_NATURAL",
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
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
            "term": "둘레의차"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "subUnit": "제곱근과 실수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-002"
  }
];
