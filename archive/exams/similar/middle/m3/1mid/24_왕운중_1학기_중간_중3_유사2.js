window.examTitle = "24_왕운중_1학기_중간_중3_유사2";
window.examDisplayTitle = "24 왕운중 1학기 중간 중3 유사2";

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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻과 기호 구분",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "기호"
    ],
    "content": "다음 중에서 나머지 넷과 값이 다른 하나는?",
    "choices": [
      "$x^2 = 7$을 만족시키는 $x$의 값",
      "제곱하여 $7$이 되는 수",
      "$\\pm\\sqrt{7}$",
      "$7$의 양의 제곱근",
      "$7$의 제곱근"
    ],
    "answer": "④",
    "solution": "①, ②, ③, ⑤는 모두 $\\pm\\sqrt{7}$을 나타내고, ④ $7$의 양의 제곱근은 $\\sqrt{7}$만을 뜻한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 표현 구분 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "개념 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'$7$의 제곱근'($\\pm\\sqrt{7}$)과 '제곱근 $7$'($\\sqrt{7}$)을 구분한다.",
    "level": "하",
    "primaryMethod": "각 표현이 $\\pm\\sqrt{7}$인지 $\\sqrt{7}$인지 판별한다.",
    "decisiveStep": "±√7의 두 제곱근과 양의 제곱근√7 하나의 의미를 구분한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_WORDING",
      "templateKey": null,
      "why": "제곱근 표현 차이 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "값"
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
    "subUnitKey": "M3-01-REAL_NUMBER",
    "conceptClusterKey": "근호 없이 나타낼 수 있는 수 개수",
    "category": "유리수와 무리수",
    "tags": [
      "제곱근",
      "유리수",
      "완전제곱수"
    ],
    "content": "다음 수 중에서 근호를 사용하지 않고 나타낼 수 있는 것의 개수는?\n\n<b><보기></b>\n$$\\sqrt{196},\\quad \\sqrt{0.9},\\quad \\sqrt{\\frac{4}{49}},\\quad \\sqrt{1.6},\\quad \\sqrt{200},\\quad \\sqrt{0.001}$$",
    "choices": [
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개",
      "$6$개"
    ],
    "answer": "①",
    "solution": "$\\sqrt{196} = 14$, $\\sqrt{\\frac{4}{49}} = \\frac{2}{7}$는 근호를 사용하지 않고 나타낼 수 있다.\n나머지 $\\sqrt{0.9}, \\sqrt{1.6}, \\sqrt{200}, \\sqrt{0.001}$은 근호 안의 수가 유리수의 제곱이 아니므로 근호 없이 나타낼 수 없다.\n따라서 구하는 개수는 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 소거 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱수 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안이 유리수의 제곱인 수를 찾는다.",
    "level": "하",
    "primaryMethod": "각 수가 유리수의 제곱인지 확인한다.",
    "decisiveStep": "근호 안이 유리수의 제곱인지 확인하여 근호 없이 나타낼 수 있는 두 수를 센다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NO_RADICAL_COUNT",
      "templateKey": null,
      "why": "근호 없이 나타낼 수 있는 수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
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
            "term": "완전제곱수"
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
    "conceptClusterKey": "음수 조건 제곱근 성질 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "성질",
      "부호판별"
    ],
    "content": "다음 <보기> 중 옳은 것을 모두 고른 것은?\n\n<b><보기></b>\n가. $a < 0$일 때, $(\\sqrt{-a})^2 = -a$\n나. $a < 0$일 때, $-\\sqrt{a^2} = a$\n다. $a < 0$일 때, $\\sqrt{(-a)^2} = a$\n라. $a < 0$일 때, $(-\\sqrt{-a})^2 = a$",
    "choices": [
      "가, 다",
      "가, 나",
      "나, 다",
      "가, 다, 라",
      "가, 나, 다, 라"
    ],
    "answer": "②",
    "solution": "$a < 0$이므로 $-a > 0$이다.\n가. $(\\sqrt{-a})^2 = -a$ (참)\n나. $\\sqrt{a^2} = -a$이므로 $-\\sqrt{a^2} = a$ (참)\n다. $\\sqrt{(-a)^2} = -a \\neq a$ (거짓)\n라. $(-\\sqrt{-a})^2 = -a \\neq a$ (거짓)\n따라서 옳은 것은 가, 나이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수 조건 제곱근 성질 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a<0$일 때 $-a>0$임을 이용해 근호와 제곱의 성질을 적용한다.",
    "level": "하",
    "primaryMethod": "네 보기의 좌변을 각각 $-a$ 또는 $a$로 정리해 참·거짓을 판별한다.",
    "decisiveStep": "a<0에서 √(a²)=−a를 적용해 제곱과 음수 부호가 있는 진술을 판정한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_NEG_PROP",
      "templateKey": null,
      "why": "음수 조건 제곱근 성질 보기 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "보기 선택",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "참"
          }
        ],
        "method": [
          {
            "term": "부호판별"
          }
        ],
        "condition": [
          {
            "term": "부등식"
          }
        ]
      },
      "steps": []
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 기본 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "뺄셈"
    ],
    "content": "$\\sqrt{11^2} - (-\\sqrt{6})^2$의 값은?",
    "choices": [
      "$17$",
      "$11$",
      "$9$",
      "$7$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{11^2} = 11$, $(-\\sqrt{6})^2 = 6$이므로\n$\\sqrt{11^2} - (-\\sqrt{6})^2 = 11 - 6 = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{11^2}=11$과 $(-\\sqrt{6})^2=6$을 계산해 뺀다.",
    "level": "하",
    "primaryMethod": "제곱근의 성질로 각 항을 자연수로 바꾼 뒤 뺀다.",
    "decisiveStep": "√(11²)=11, (−√6)²=6을 이용해 두 항의 차5를 계산한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_CALC",
      "templateKey": null,
      "why": "제곱근 성질 기본 계산"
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
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "성질"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ROOT_VALUE",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실생활 자유낙하 공식과 제곱근 자연수 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "실생활",
      "소인수분해",
      "자연수개수"
    ],
    "content": "어느 행성에서 물체를 높이 $h\\text{ m}$에서 가만히 놓아 낙하시킬 때, 지면에 떨어지기 직전의 속력 $v\\text{ m/s}$는 $v = \\sqrt{2 \\times 4.9 \\times h}$라 한다. $v$가 자연수가 되도록 하는 두 자리 자연수 $h$의 개수는?",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "$v = \\sqrt{2 \\times 4.9 \\times h} = \\sqrt{9.8h} = \\sqrt{\\frac{98}{10}h} = \\sqrt{\\frac{49}{5}h} = 7\\sqrt{\\frac{h}{5}}$이다.\n$v$가 자연수가 되려면 $h = 5k^2$ ($k$는 자연수) 꼴이어야 한다.\n$h$가 두 자리 자연수이므로 $10 \\le 5k^2 \\le 99$, 즉 $2 \\le k^2 \\le 19.8$이다.\n이를 만족하는 자연수 $k$는 $2, 3, 4$이므로 $h = 20, 45, 80$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실생활 수식 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분수 소인수분해와 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$9.8h=\\frac{49}{5}h$로 기약분수화한 뒤 두 자리 자연수 범위에서 $5k^2$ 개수를 센다.",
    "level": "상",
    "primaryMethod": "$\\sqrt{\\frac{49}{5}h}$가 자연수가 되도록 $h=5k^2$을 세우고 $10\\le 5k^2\\le 99$를 푼다.",
    "decisiveStep": "7√(h/5)가 자연수가 되는 h=5k² 꼴과 두 자리 범위를 결합해 k=2,3,4를 센다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PHYSICS_SQRT_NAT",
      "templateKey": null,
      "why": "자유낙하 공식 제곱근 자연수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL",
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          },
          {
            "term": "실생활"
          }
        ],
        "goal": [
          {
            "term": "개수"
          }
        ],
        "method": [
          {
            "term": "소인수분해"
          },
          {
            "term": "부등식"
          }
        ],
        "condition": [
          {
            "term": "두자리수"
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
    "subUnitKey": "M3-01-REAL_NUMBER",
    "conceptClusterKey": "실수의 성질과 수직선",
    "category": "유리수와 무리수",
    "tags": [
      "실수",
      "유리수",
      "무리수",
      "수직선"
    ],
    "content": "다음 설명 중 옳은 것은?",
    "choices": [
      "$\\sqrt{25}$는 무리수이다.",
      "모든 실수는 수직선 위의 한 점에 대응한다.",
      "유리수이면서 동시에 무리수인 수가 있다.",
      "무한소수는 모두 무리수이다.",
      "수직선은 유리수에 대응하는 점만으로 완전히 메울 수 있다."
    ],
    "answer": "②",
    "solution": "① $\\sqrt{25} = 5$는 유리수이다.\n② 모든 실수는 수직선 위의 한 점에 각각 대응한다. (참)\n③ 유리수와 무리수는 서로 겹치지 않는다.\n④ 순환소수는 무한소수이지만 유리수이다.\n⑤ 수직선은 유리수와 무리수를 합한 실수 전체로 메울 수 있다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 개념 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "명제 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수와 수직선의 일대일 대응 성질을 확인한다.",
    "level": "하",
    "primaryMethod": "다섯 명제 중 실수 체계의 참인 성질을 고른다.",
    "decisiveStep": "유리수·무리수의 분류와 실수 전체의 수직선 대응을 진술별로 확인한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_CHECK",
      "templateKey": null,
      "why": "실수와 수직선 개념 판별"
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
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "참"
          }
        ],
        "method": [
          {
            "term": "성질"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBER_CLASSIFICATION",
    "templateKey": "",
    "subUnit": "유리수와 무리수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-003"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER",
    "conceptClusterKey": "도형·소수에서의 무리수 판별",
    "category": "유리수와 무리수",
    "tags": [
      "무리수",
      "유리수",
      "도형"
    ],
    "content": "다음 <보기> 중 무리수인 것을 모두 고른 것은?\n\n<b><보기></b>\nㄱ. 넓이가 $49$인 정사각형의 한 변의 길이\nㄴ. 순환소수 $3.1\\dot{5}$\nㄷ. 한 변의 길이가 $2$인 정삼각형의 높이\nㄹ. 한 변의 길이가 $\\sqrt{8}$인 정사각형의 대각선의 길이\nㅁ. 반지름의 길이가 $3$인 원의 둘레의 길이",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄷ, ㄹ",
      "ㄷ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $\\sqrt{49} = 7$ (유리수)\nㄴ. 순환소수는 유리수이다.\nㄷ. 정삼각형의 높이는 $\\sqrt{2^2 - 1^2} = \\sqrt{3}$ (무리수)\nㄹ. 대각선의 길이는 $\\sqrt{(\\sqrt{8})^2 + (\\sqrt{8})^2} = \\sqrt{16} = 4$ (유리수)\nㅁ. 원의 둘레는 $2\\pi \\times 3 = 6\\pi$ (무리수)\n따라서 무리수는 ㄷ, ㅁ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형·수식의 무리수 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "피타고라스 정리와 원주 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 문장이 나타내는 수를 구해 유리수와 무리수로 구분한다.",
    "level": "중",
    "primaryMethod": "정삼각형 높이와 원의 둘레를 구해 무리수를 고른다.",
    "decisiveStep": "도형의 길이를 제곱근·원주율로 나타내고 순환소수 여부와 함께 무리수를 판별한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GEO_IRRATIONAL",
      "templateKey": null,
      "why": "도형 수량에서의 무리수 판별"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "보기 선택",
      "slots": {
        "given": [
          {
            "term": "도형"
          }
        ],
        "goal": [
          {
            "term": "무리수"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "수직선 위 원의 두 교점 진위 판별",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스정리",
      "원",
      "무리수"
    ],
    "content": "$\\angle ABC=90^\\circ$인 삼각형 $ABC$와 수직선이 있다. 점 $A(-1)$을 중심으로 하고 $\\overline{AC}$를 반지름으로 하는 원을 그려 수직선과 만나는 점을 각각 $P$(오른쪽), $Q$(왼쪽)라 하자. $\\overline{AB} = 2$, $\\overline{BC} = 3$일 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "점 $P$에 대응하는 수는 $\\sqrt{13}$이다.",
      "$\\overline{AP} = \\overline{QA}$",
      "$\\overline{AC} = \\sqrt{13}$",
      "점 $Q$에 대응하는 수는 $-1 - \\sqrt{13}$이다.",
      "$\\sqrt{5}$는 두 점 $P, Q$ 사이에 있는 무리수이다."
    ],
    "answer": "①",
    "solution": "피타고라스 정리에 의해 $\\overline{AC} = \\sqrt{2^2 + 3^2} = \\sqrt{13}$이다.\n점 $A(-1)$이 원의 중심이므로 $P = -1 + \\sqrt{13}$, $Q = -1 - \\sqrt{13}$이다.\n따라서 ① '점 $P$에 대응하는 수는 $\\sqrt{13}$이다.'는 거짓이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "모눈종이 수직선 위 A(-1), B(1), C(1, 3) 직각삼각형 ABC와 A 중심 반지름 AC인 원의 교점 P, Q 작도",
      "spec": "한 눈금 1인 모눈종이 위 수직선에 A(-1), B(1), C(1, 3) 직각삼각형을 그리고, A를 중심으로 반지름 AC인 점선 원호를 그려 수직선과의 오른쪽 교점 P, 왼쪽 교점 Q를 표시. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "P(-1+√13), Q(-1-√13) 및 AC=√13 표기",
      "spec": "도형에 AC=√13과 점 P, Q 좌표 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 중심이 $0$이 아니라 $A(-1)$임을 확인해 좌표 오류를 찾는다.",
    "level": "중",
    "primaryMethod": "$\\overline{AC}=\\sqrt{13}$과 중심 $A(-1)$을 결합해 $P, Q$ 좌표를 구한다.",
    "decisiveStep": "피타고라스정리로 빗변√13을 구해 기준점−1에서 양쪽으로 이동한 좌표를 정한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CIRCLE_LINE_ERR",
      "templateKey": null,
      "why": "수직선 위 원의 두 교점 진위 판별"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형 판별",
      "slots": {
        "given": [
          {
            "term": "수직선"
          },
          {
            "term": "원"
          }
        ],
        "goal": [
          {
            "term": "거짓"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_NUMBER_LINE_IRRATIONAL_MAPPING",
    "problemTypeKey": "PT_M3_REAL_NUMBER_LINE",
    "subUnit": "제곱근과 실수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-005"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "두 실수의 대소비교",
    "category": "실수와 무리수의 대소 비교",
    "tags": [
      "실수",
      "대소비교",
      "부등호"
    ],
    "content": "다음 중에서 두 실수의 대소 관계가 옳은 것은?",
    "choices": [
      "$8 - \\sqrt{5} < 5$",
      "$\\sqrt{11} - 4 < -4 + \\sqrt{7}$",
      "$5 + \\sqrt{3} < -3$",
      "$7 < \\sqrt{10} + 4$",
      "$-\\sqrt{6} < -3$"
    ],
    "answer": "④",
    "solution": "① $\\sqrt{5} < 3$이므로 $8 - \\sqrt{5} > 5$ (거짓)\n② $\\sqrt{11} > \\sqrt{7}$이므로 $\\sqrt{11} - 4 > -4 + \\sqrt{7}$ (거짓)\n③ $5 + \\sqrt{3} > 0 > -3$ (거짓)\n④ $\\sqrt{10} > \\sqrt{9} = 3$이므로 $\\sqrt{10} + 4 > 7$ (참)\n⑤ $-3 = -\\sqrt{9} < -\\sqrt{6}$ (거짓)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 대소비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 정수 범위를 어림해 참인 부등식을 찾는다.",
    "level": "하",
    "primaryMethod": "이항 또는 어림값 비교로 대소 관계를 판별한다.",
    "decisiveStep": "공통항을 정리한 뒤 제곱근과 정수의 대소를 비교해 진술을 판정한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_INEQ_TRUE",
      "templateKey": null,
      "why": "실수 대소비교 참인 것 찾기"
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
            "term": "참"
          }
        ],
        "method": [
          {
            "term": "대소비교"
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
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "무리수의 정수부분 구하기",
    "category": "실수와 무리수의 대소 비교",
    "tags": [
      "정수부분",
      "무리수",
      "대소비교"
    ],
    "content": "$8 - 3\\sqrt{2}$의 정수 부분을 구하면?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$3\\sqrt{2} = \\sqrt{18}$이고 $4 < \\sqrt{18} < 5$이므로\n$-5 < -3\\sqrt{2} < -4 \\implies 3 < 8 - 3\\sqrt{2} < 4$\n따라서 $8 - 3\\sqrt{2}$의 정수 부분은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수부분 구하기 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 범위 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3\\sqrt{2}=\\sqrt{18}$의 정수 범위를 구한 뒤 음수 부등식을 적용한다.",
    "level": "하",
    "primaryMethod": "$4<\\sqrt{18}<5$에서 $8-3\\sqrt{2}$의 범위를 구한다.",
    "decisiveStep": "4<√18<5를 이용해3<8−3√2<4를 얻어 정수 부분3을 정한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_PART",
      "templateKey": null,
      "why": "무리수 뺄셈식 정수부분 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "정수부분",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "정수부분"
          }
        ],
        "method": [
          {
            "term": "어림"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "templateKey": "TPL_M3_INTEGER_DECIMAL_PART_EVALUATION",
    "subUnit": "실수와 무리수의 대소 비교",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-004"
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
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "제곱근 수열에서 두 정수 사이의 점 개수",
    "category": "실수와 무리수의 대소 비교",
    "tags": [
      "제곱근",
      "수직선",
      "부등식",
      "개수"
    ],
    "content": "$5$의 배수의 양의 제곱근 $\\sqrt{5}, \\sqrt{10}, \\sqrt{15}, \\sqrt{20}, 5, \\sqrt{30}, \\dots$에 대응하는 점을 수직선 위에 나타낼 때, 두 정수 $25$와 $26$ 사이에 있는 점의 개수는?",
    "choices": [
      "$9$개",
      "$10$개",
      "$11$개",
      "$12$개",
      "$13$개"
    ],
    "answer": "②",
    "solution": "$5$의 배수의 양의 제곱근은 $\\sqrt{5m}$ ($m$은 자연수)으로 나타낼 수 있다.\n두 정수 $25$와 $26$ 사이에 있으려면 $25 < \\sqrt{5m} < 26$이어야 하므로\n$25^2 < 5m < 26^2 \\implies 625 < 5m < 676 \\implies 125 < m < 135.2$\n이를 만족하는 자연수 $m$은 $126, 127, \\dots, 135$로 $135 - 126 + 1 = 10$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 점 개수 부등식 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$25^2 < 5m < 26^2$을 풀어 경계 $m=125$ 제외, $m=135$ 포함 개수를 정확히 센다.",
    "level": "상",
    "primaryMethod": "$625 < 5m < 676$을 $5$로 나누어 정수 $m$의 개수를 센다.",
    "decisiveStep": "25<√(5m)<26을 제곱하여125<m<135.2로 바꾼 뒤 자연수10개를 센다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SEQ_BETWEEN",
      "templateKey": null,
      "why": "제곱근 수열 두 정수 사이 점 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "개수"
          }
        ],
        "method": [
          {
            "term": "부등식"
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
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "templateKey": "TPL_M3_REAL_COMPARISON_INTEGER_RANGE",
    "subUnit": "실수와 무리수의 대소 비교",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-004"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 곱셈 법칙 증명 빈칸",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "곱셈",
      "교환법칙"
    ],
    "content": "다음은 $a > 0, b > 0$일 때 $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$임을 설명하는 과정이다. (가)~(라)에 알맞은 말을 바르게 짝지은 것은?\n\n<div class='box'>실수의 곱셈에서도 (가) 법칙과 결합법칙이 성립한다. 이 사실을 이용하여 $\\sqrt{7} \\times \\sqrt{11}$을 계산해 보자.\n$\\sqrt{7} \\times \\sqrt{11}$은 양수이고, 이를 제곱하면\n(나) $= (\\sqrt{7} \\times \\sqrt{11}) \\times (\\sqrt{7} \\times \\sqrt{11}) = (\\sqrt{7} \\times \\sqrt{7}) \\times (\\sqrt{11} \\times \\sqrt{11}) = 7 \\times 11$\n이므로 $\\sqrt{7} \\times \\sqrt{11}$은 $7 \\times 11$의 (다)이다.\n즉, $\\sqrt{7} \\times \\sqrt{11} = $ (라) 이다.</div>",
    "choices": [
      "가: 분배, 나: $\\sqrt{7}\\times\\sqrt{11}$, 다: 제곱근, 라: $\\sqrt{7\\times 11}$",
      "가: 분배, 나: $(\\sqrt{7}\\times\\sqrt{11})^2$, 다: 양의 제곱근, 라: $\\sqrt{7+11}$",
      "가: 교환, 나: $(\\sqrt{7}\\times\\sqrt{11})^2$, 다: 양의 제곱근, 라: $\\sqrt{7\\times 11}$",
      "가: 교환, 나: $(\\sqrt{7}\\times\\sqrt{11})^2$, 다: 제곱근, 라: $\\pm\\sqrt{7\\times 11}$",
      "가: 결합, 나: $(\\sqrt{7}\\times\\sqrt{11})^2$, 다: 제곱근, 라: $\\sqrt{7\\times 11}$"
    ],
    "answer": "③",
    "solution": "곱셈의 교환법칙과 결합법칙을 이용하므로 (가)는 '교환', 제곱을 계산하는 식이므로 (나)는 '$(\\sqrt{7}\\times\\sqrt{11})^2$', 양수 조건이므로 (다)는 '양의 제곱근', 따라서 (라)는 '$\\sqrt{7\\times 11}$'이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 빈칸 채우기 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "논리 빈칸 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈의 교환법칙과 '양의 제곱근' 조건을 정확히 연결한다.",
    "level": "하",
    "primaryMethod": "제곱의 정의와 곱셈의 연산법칙을 차례로 확인한다.",
    "decisiveStep": "양의수√7√11을 교환·결합법칙으로 제곱해77을 얻고 양의 제곱근 정의로 곱셈공식을 설명한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAD_MULT_PROOF",
      "templateKey": null,
      "why": "제곱근 곱셈 성질 증명 빈칸"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "빈칸 추론",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "빈칸"
          }
        ],
        "method": [
          {
            "term": "곱셈"
          },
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_ROOT_PROPERTY_DEFINITION",
    "subUnit": "근호를 포함한 식의 계산",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-007"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "근호 변형과 계수 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "나눗셈",
      "근호변형"
    ],
    "content": "$\\sqrt{540} = a\\sqrt{15}$, $\\frac{\\sqrt{21}}{\\sqrt{3}} = b$를 만족시키는 두 수 $a, b$에 대하여 $a + b^2$의 값은?",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{540} = \\sqrt{36 \\times 15} = 6\\sqrt{15}$이므로 $a = 6$이다.\n$\\frac{\\sqrt{21}}{\\sqrt{3}} = \\sqrt{\\frac{21}{3}} = \\sqrt{7}$이므로 $b = \\sqrt{7}$, 즉 $b^2 = 7$이다.\n따라서 $a + b^2 = 6 + 7 = 13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 변형 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$540=6^2\\times 15$와 나눗셈 $\\sqrt{21/3}=\\sqrt{7}$로 $a, b^2$을 구한다.",
    "level": "하",
    "primaryMethod": "$a=6, b^2=7$을 구해 합한다.",
    "decisiveStep": "제곱인수 추출로a=6,근호의 몫으로b=√7을 얻고a+b²를 계산한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_AB_SQ",
      "templateKey": null,
      "why": "근호 변형 후 $a+b^2$ 계산"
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
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "근호변형"
          },
          {
            "term": "나눗셈"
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
    "rpmPrimaryRecordId": "M3-RPM-008"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근표와 소수 어림값",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "근사값",
      "소수점"
    ],
    "content": "제곱근표에서 $\\sqrt{6.3} = 2.510$, $\\sqrt{63} = 7.937$일 때, 제곱근의 성질을 이용하여 $\\sqrt{0.00063}$을 어림한 값은?",
    "choices": [
      "$0.02510$",
      "$0.07937$",
      "$0.2510$",
      "$25.10$",
      "$79.37$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{0.00063} = \\sqrt{\\frac{6.3}{10000}} = \\frac{\\sqrt{6.3}}{100} = \\frac{2.510}{100} = 0.02510$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 어림값 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소수점 이동 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수점 아래 네 자리를 $\\frac{6.3}{10000}$으로 고쳐 $\\frac{1}{100}\\sqrt{6.3}$을 계산한다.",
    "level": "하",
    "primaryMethod": "$0.00063=\\frac{6.3}{100^2}$으로 변형해 근사값을 나눈다.",
    "decisiveStep": "0.00063=6.3/10000을 이용해 주어진√6.3의 근삿값을100으로 나눈다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_APPROX_SMALL",
      "templateKey": null,
      "why": "작은 소수 제곱근 어림값 구하기"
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
            "term": "근사값"
          }
        ],
        "method": [
          {
            "term": "소수점"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_APPROXIMATION",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "제곱근과 실수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-006"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 사칙계산 오류 찾기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "사칙계산",
      "유리화"
    ],
    "content": "다음 중에서 옳지 않은 것은?",
    "choices": [
      "$\\frac{\\sqrt{5}}{2\\sqrt{3}} = \\frac{\\sqrt{15}}{6}$",
      "$2\\sqrt{3} \\times \\sqrt{5} \\div \\sqrt{15} = 2$",
      "$\\sqrt{75} - \\sqrt{27} = 2\\sqrt{3}$",
      "$\\sqrt{18} \\div \\sqrt{2} \\times \\sqrt{3} = 3$",
      "$\\sqrt{2}(\\sqrt{6} + \\sqrt{8}) = 2\\sqrt{3} + 4$"
    ],
    "answer": "④",
    "solution": "① $\\frac{\\sqrt{5}}{2\\sqrt{3}} = \\frac{\\sqrt{15}}{6}$ (참)\n② $2\\sqrt{15} \\div \\sqrt{15} = 2$ (참)\n③ $5\\sqrt{3} - 3\\sqrt{3} = 2\\sqrt{3}$ (참)\n④ $\\sqrt{18} \\div \\sqrt{2} \\times \\sqrt{3} = \\sqrt{9} \\times \\sqrt{3} = 3\\sqrt{3} \\neq 3$ (거짓)\n⑤ $\\sqrt{12} + \\sqrt{16} = 2\\sqrt{3} + 4$ (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 계산 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈과 곱셈이 섞인 식에서 왼쪽부터 순서대로 계산해 오류를 찾는다.",
    "level": "하",
    "primaryMethod": "다섯 식을 각각 계산해 틀린 등식을 고른다.",
    "decisiveStep": "각 근호식의 연산 순서·유리화·동류근호 합을 계산해 틀린 결과를 찾는다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_OP_ERR",
      "templateKey": null,
      "why": "근호 사칙계산 오류 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "거짓"
          }
        ],
        "method": [
          {
            "term": "사칙계산"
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
    "rpmPrimaryRecordId": "M3-RPM-008"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 곱셈·나눗셈 혼합식 정리",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "유리화",
      "혼합계산"
    ],
    "content": "$\\sqrt{18} \\times \\frac{5}{\\sqrt{6}} - \\sqrt{27} \\div \\frac{3}{2}$을 간단히 하면?",
    "choices": [
      "$-3\\sqrt{3}$",
      "$-\\sqrt{3}$",
      "$\\sqrt{3}$",
      "$2\\sqrt{3}$",
      "$3\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{18} \\times \\frac{5}{\\sqrt{6}} = \\sqrt{\\frac{18}{6}} \\times 5 = 5\\sqrt{3}$\n$\\sqrt{27} \\div \\frac{3}{2} = 3\\sqrt{3} \\times \\frac{2}{3} = 2\\sqrt{3}$\n따라서 $5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 혼합계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "앞뒤 두 항을 각각 $k\\sqrt{3}$ 꼴로 간단히 한 뒤 뺀다.",
    "level": "중",
    "primaryMethod": "$\\frac{\\sqrt{18}}{\\sqrt{6}}=\\sqrt{3}$과 역수 곱셈으로 두 항을 정리한다.",
    "decisiveStep": "곱셈·분수 나눗셈을 먼저 계산하여 동류근호5√3−2√3을 합친다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_SUB",
      "templateKey": null,
      "why": "근호 곱셈·나눗셈 후 뺄셈"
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
            "term": "식"
          }
        ],
        "method": [
          {
            "term": "나눗셈"
          },
          {
            "term": "동류항"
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
    "rpmPrimaryRecordId": "M3-RPM-008"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "완전제곱식 부호 전개",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "전개"
    ],
    "content": "식 $(-4a - 3b)^2$을 전개하면?",
    "choices": [
      "$16a^2 - 24ab + 9b^2$",
      "$16a^2 - 24ab - 9b^2$",
      "$-16a^2 + 24ab + 9b^2$",
      "$16a^2 + 24ab + 9b^2$",
      "$-16a^2 - 24ab - 9b^2$"
    ],
    "answer": "④",
    "solution": "$(-4a - 3b)^2 = (4a + 3b)^2 = 16a^2 + 24ab + 9b^2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 전개 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(-A-B)^2 = (A+B)^2$임을 이용해 부호를 정확히 전개한다.",
    "level": "하",
    "primaryMethod": "$-(4a+3b)$의 제곱으로 보아 세 항이 모두 양수임을 확인한다.",
    "decisiveStep": "음의 공통부호를 제곱으로 없앤 뒤 합의 제곱공식으로 전개한다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NEG_SQ_EXPAND",
      "templateKey": null,
      "why": "음수 항 완전제곱식 전개"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "전개형",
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
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_MULTIPLICATION_EXPANSION",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-015"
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "완전제곱식 전개 계수 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "계수"
    ],
    "content": "$(Ax - 5)^2 = 4x^2 + 20x + B$ (단, $A, B$는 상수)가 모든 실수 $x$에 대하여 성립할 때, $A + B$의 값은?",
    "choices": [
      "$23$",
      "$25$",
      "$27$",
      "$29$",
      "$31$"
    ],
    "answer": "①",
    "solution": "$(Ax - 5)^2 = A^2x^2 - 10Ax + 25 = 4x^2 + 20x + B$이므로\n$-10A = 20 \\implies A = -2$ (이때 $A^2 = 4$로 일치한다.)\n$B = 25$\n따라서 $A + B = -2 + 25 = 23$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "전개 계수 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수 $-10A=20$에서 $A$의 부호가 음수임을 확인해 $A+B$를 구한다.",
    "level": "하",
    "primaryMethod": "일차항 계수 비교로 $A=-2$를 구하고 상수항 $B=25$를 더한다.",
    "decisiveStep": "완전제곱 전개식의 일차항과 상수항 계수를 비교하여A=−2,B=25를 정한다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_COEFF_SIGN",
      "templateKey": null,
      "why": "완전제곱식 전개 미정계수 부호"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미정계수",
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
          },
          {
            "term": "계수비교"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_POLY_EXPANSION_COEFFICIENT_DETERMINATION",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-015"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "도형 넓이 이동과 합차공식",
    "category": "다항식의 곱셈",
    "tags": [
      "도형",
      "넓이",
      "합차공식"
    ],
    "content": "한 변의 길이가 $a$인 정사각형의 가로를 $3$만큼 늘이고 세로를 $3$만큼 줄여 직사각형을 만들었다. 이 직사각형의 오른쪽 끝에서 폭이 $3$인 조각을 잘라 $90^\\circ$ 돌린 뒤, 남은 직사각형의 아래쪽에 왼쪽 끝을 맞춰 붙인다. 그러면 한 변이 $a$인 정사각형의 오른쪽 아래에서 한 변이 $3$인 정사각형을 뺀 모양이 된다. 이 변형이 나타내는 곱셈공식은? (단, $a>3$)",
    "choices": [
      "$(a + 3)^2 = a^2 + 6a + 9$",
      "$(a - 3)^2 = a^2 - 6a + 9$",
      "$(a + 3)(a - 3) = a^2 - 9$",
      "$(a + 3)(a - 2) = a^2 + a - 6$",
      "$(2a + 3)(a - 3) = 2a^2 - 3a - 9$"
    ],
    "answer": "③",
    "solution": "처음 직사각형의 넓이는 $(a + 3)(a - 3)$이고,\n오른쪽의 $3 \\times (a - 3)$ 직사각형을 돌려 아래쪽에 붙인 뒤의 넓이는 한 변이 $a$인 정사각형에서 한 변이 $3$인 정사각형을 뺀 $a^2 - 9$이다.\n따라서 이 변형이 설명하는 곱셈공식은 $(a + 3)(a - 3) = a^2 - 9$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "합차공식 도형 증명 <그림 1>(가로 a+3, 세로 a-3 직사각형과 이동 조각 A)과 <그림 2>(한 변 a 정사각형에서 3×3 정사각형 제외) 작도",
      "spec": "<그림 1>: 가로 a+3, 세로 a-3인 직사각형에서 오른쪽 끝 폭 3인 부분을 Ⓐ로 구분 표기. <그림 2>: 한 변 a인 정사각형 오른쪽 아래 모서리에서 3×3 정사각형을 점선으로 제외한 ㄴ자 도형에 Ⓐ 이동 배치. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "치수선 a, 3, a-3 표기",
      "spec": "<그림 1>, <그림 2> 변에 a, 3, a-3 길이 표기. 면 채움 없음."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로 $a+3$, 세로 $a-3$인 직사각형 넓이와 $a^2-3^2$ 넓이가 같음을 연결한다.",
    "level": "하",
    "primaryMethod": "<그림 1>과 <그림 2>의 넓이 식을 각각 세워 등식으로 연결한다.",
    "decisiveStep": "조각 이동이 넓이를 보존함을 이용하여(a+3)(a−3)=a²−9를 도형으로 설명한다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GEO_DIFF_SQ",
      "templateKey": null,
      "why": "도형 넓이 이동 합차공식 설명"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형 연결",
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
            "term": "곱셈공식"
          }
        ],
        "method": [
          {
            "term": "넓이"
          }
        ],
        "condition": [
          {
            "term": "부등식"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_MULTIPLICATION_FORMULA_GEOMETRIC_MODELING",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-020"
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "정수 계수 전개식 일차항 계수 개수",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "정수",
      "경우의수",
      "계수"
    ],
    "content": "$(3x + a)(2x + b) = 6x^2 + Ax - 8$일 때, $A$가 될 수 있는 값은 모두 몇 개인가? (단, $a, b$는 정수)",
    "choices": [
      "$4$개",
      "$5$개",
      "$6$개",
      "$7$개",
      "$8$개"
    ],
    "answer": "⑤",
    "solution": "$(3x + a)(2x + b) = 6x^2 + (3b + 2a)x + ab = 6x^2 + Ax - 8$이므로 $ab = -8$, $A = 3b + 2a$이다.\n$a, b$는 정수이므로 가능한 $(a, b)$에 대하여 $A$의 값을 구하면 다음과 같다.\n① $(1, -8) \\implies A = -22$, $(-1, 8) \\implies A = 22$\n② $(2, -4) \\implies A = -8$, $(-2, 4) \\implies A = 8$\n③ $(4, -2) \\implies A = 2$, $(-4, 2) \\implies A = -2$\n④ $(8, -1) \\implies A = 13$, $(-8, 1) \\implies A = -13$\n서로 다른 $A$의 값은 모두 $8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 약수 쌍 경우의 수 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순서쌍 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$ab=-8$인 모든 정수 순서쌍 $8$가지에서 $3b+2a$가 모두 서로 다름을 확인한다.",
    "level": "상",
    "primaryMethod": "$ab=-8$의 정수 쌍을 모두 나열해 $A=3b+2a$를 계산한다.",
    "decisiveStep": "전개식에서ab=−8,A=3b+2a를 얻고 정수 인수쌍마다A를 계산해 중복 없는8개를 센다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_COEFF_COUNT",
      "templateKey": null,
      "why": "정수 계수 전개식 가능한 일차항 계수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
      "slots": {
        "given": [
          {
            "term": "다항식"
          },
          {
            "term": "정수"
          }
        ],
        "goal": [
          {
            "term": "개수"
          }
        ],
        "method": [
          {
            "term": "전개"
          },
          {
            "term": "경우의수"
          }
        ],
        "condition": [
          {
            "term": "정수"
          }
        ]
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "근호 방정식 두 미지수의 차",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "방정식"
    ],
    "content": "[서술형 1]\n$2\\sqrt{15 + a} = 6\\sqrt{2}$, $\\sqrt{40 - b} = 3\\sqrt{5}$를 만족시키는 두 수 $a, b$에 대하여 $a - b$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$2\\sqrt{15 + a} = 6\\sqrt{2}$의 양변을 $2$로 나누면 $\\sqrt{15 + a} = 3\\sqrt{2} = \\sqrt{18}$이므로\n$15 + a = 18 \\implies a = 3$이다.\n$\\sqrt{40 - b} = 3\\sqrt{5} = \\sqrt{45}$이므로\n$40 - b = 45 \\implies b = -5$이다.\n따라서 $a - b = 3 - (-5) = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 등식 풀이 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 제곱 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변을 $\\sqrt{k}$ 형태로 고쳐 근호 안의 식을 비교해 $a, b$를 구한다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{15+a}=\\sqrt{18}$과 $\\sqrt{40-b}=\\sqrt{45}$를 풀어 $a-b$를 구한다.",
    "decisiveStep": "양의 제곱근을 제곱하여 두 피제곱수의 등식을 얻고a=3,b=−5를 구한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_EQ_AB",
      "templateKey": null,
      "why": "근호 방정식 미지수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "차"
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
    "templateKey": "TPL_M3_RADICAL_REPRESENTATION",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "subUnit": "제곱근과 실수",
    "standardUnit": "실수와 그 계산",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "M3-RPM-002"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "이항 분모의 유리화와 뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "합차공식",
      "뺄셈"
    ],
    "content": "[서술형 2]\n$x = \\frac{1}{\\sqrt{7} - \\sqrt{6}}$, $y = \\frac{1}{4 - \\sqrt{15}}$일 때, $x - y$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "\\sqrt{7} + \\sqrt{6} - \\sqrt{15} - 4",
    "solution": "분모를 각각 유리화하면\n$x = \\frac{\\sqrt{7} + \\sqrt{6}}{7 - 6} = \\sqrt{7} + \\sqrt{6}$\n$y = \\frac{4 + \\sqrt{15}}{16 - 15} = 4 + \\sqrt{15}$\n따라서 $x - y = (\\sqrt{7} + \\sqrt{6}) - (4 + \\sqrt{15}) = \\sqrt{7} + \\sqrt{6} - \\sqrt{15} - 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 뺄셈 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식으로 각 분모를 유리화한 뒤 괄호를 풀어 뺀다.",
    "level": "중",
    "primaryMethod": "$x=\\sqrt{7}+\\sqrt{6}, y=4+\\sqrt{15}$를 구해 $x-y$를 계산한다.",
    "decisiveStep": "두 분모에 각각 켤레식을 곱하여 유리화한 뒤 차를 정리한다.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAT_DIFF_EXPR",
      "templateKey": null,
      "why": "유리화 후 두 식의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "차"
          }
        ],
        "method": [
          {
            "term": "유리화"
          },
          {
            "term": "합차공식"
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
    "rpmPrimaryRecordId": "M3-RPM-012"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "전개 계수와 직각삼각형 넓이",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "피타고라스정리",
      "직각삼각형",
      "넓이"
    ],
    "content": "[서술형 3]\n$(x + a)(x - 2)$를 전개하면 $x^2 + bx - 10$일 때, 빗변의 길이가 $a + b$, 밑변의 길이가 $a - b$인 직각삼각형의 넓이를 구하시오. [7점]",
    "choices": [],
    "answer": "$2\\sqrt{15}$",
    "solution": "$(x + a)(x - 2) = x^2 + (a - 2)x - 2a = x^2 + bx - 10$이므로\n$-2a = -10 \\implies a = 5$, $b = a - 2 = 3$이다.\n따라서 직각삼각형의 빗변의 길이는 $a + b = 8$, 밑변의 길이는 $a - b = 2$이다.\n높이를 $h$라 하면 피타고라스 정리에 의해\n$h = \\sqrt{8^2 - 2^2} = \\sqrt{60} = 2\\sqrt{15}$\n그러므로 직각삼각형의 넓이는 $\\frac{1}{2} \\times 2 \\times 2\\sqrt{15} = 2\\sqrt{15}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "빗변 a+b, 밑변 a-b 및 직각 기호가 표시된 직각삼각형 작도",
      "spec": "직각삼각형에 직각 기호와 빗변 a+b, 밑변 a-b 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "빗변 8, 밑변 2, 높이 2√15 치수 표기",
      "spec": "도형 변에 8, 2, 2√15 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식 계수 비교로 $a, b$를 구한 뒤 피타고라스 정리로 높이를 구해 직각삼각형 넓이를 계산한다.",
    "level": "상",
    "primaryMethod": "$a=5, b=3$을 구하고 $h=\\sqrt{8^2-2^2}=2\\sqrt{15}$로 넓이를 구한다.",
    "decisiveStep": "전개식 계수비교로a=5,b=3을 구한 뒤 피타고라스정리로 높이를 정하고 직각삼각형 넓이를 계산한다.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_PYTH_AREA",
      "templateKey": null,
      "why": "전개 계수와 직각삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식"
          },
          {
            "term": "직각삼각형"
          }
        ],
        "goal": [
          {
            "term": "넓이"
          }
        ],
        "method": [
          {
            "term": "전개"
          },
          {
            "term": "피타고라스정리"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "templateKey": "TPL_M3_POLY_EXPANSION_COEFFICIENT_DETERMINATION",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "subUnit": "다항식의 곱셈",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-020"
  }
];
