/* 2022학년도 왕운중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "22_왕운중_1학기_중간_중3_유사2";
window.examDisplayTitle = "22_왕운중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "22_왕운중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/22_왕운중_1학기_중간_중3_기출.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
  totalScore: 100,
  generatedAt: "2026-11-28"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "이변수 일차식의 곱 전개",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "분배법칙"
    ],
    "content": "$(2x - 3y)(-x + 5y)$를 전개하면? [3점]",
    "choices": [
      "$-2x^2 + 13xy - 15y^2$",
      "$-2x^2 + 7xy - 15y^2$",
      "$-2x^2 - 13xy - 15y^2$",
      "$2x^2 + 13xy - 15y^2$",
      "$-2x^2 + 13xy + 15y^2$"
    ],
    "answer": "①",
    "solution": "분배법칙을 이용하여 전개하면\n$(2x - 3y)(-x + 5y) = -2x^2 + 10xy + 3xy - 15y^2 = -2x^2 + 13xy - 15y^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분배법칙 전개만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙으로 전개해 $xy$ 동류항을 정리한다.",
    "level": "하",
    "primaryMethod": "네 항을 전개한 뒤 $10xy+3xy=13xy$로 묶는다.",
    "decisiveStep": "$(-3y)(-x)=+3xy$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "이변수 일차식 곱 전개"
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
            "term": "전개식"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "content": "다음 중 그 값이 나머지 넷과 다른 하나는? [3점]",
    "choices": [
      "$x^2 = 36$을 만족시키는 $x$의 값",
      "$\\sqrt{1296}$의 제곱근",
      "$\\sqrt{36}$",
      "제곱하여 $36$이 되는 수",
      "$\\pm 6$"
    ],
    "answer": "③",
    "solution": "①, ④, ⑤는 모두 $\\pm 6$을 나타내고, ② $\\sqrt{1296} = 36$이므로 $36$의 제곱근은 $\\pm 6$이다.\n반면 ③ $\\sqrt{36}$은 $36$의 양의 제곱근인 $6$ 하나만을 뜻한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 표현 구분 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'$36$의 제곱근'($\\pm 6$)과 '제곱근 $36$'($6$)을 구분한다.",
    "level": "하",
    "primaryMethod": "각 표현이 $\\pm 6$인지 $6$인지 판별한다.",
    "decisiveStep": "③ '제곱근 $36$'만 양의 제곱근 $6$임을 확인하는 단계.",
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
            "term": "다른값"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "완전제곱식 전개와 계수 차",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "계수비교"
    ],
    "content": "$(ax - 5)^2 = 9x^2 + 30x + b$일 때, 상수 $a$, $b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$22$",
      "$24$",
      "$25$",
      "$26$",
      "$28$"
    ],
    "answer": "⑤",
    "solution": "$(ax - 5)^2 = a^2x^2 - 10ax + 25 = 9x^2 + 30x + b$이므로\n$-10a = 30 \\implies a = -3$이고, $b = 25$이다.\n따라서 $b - a = 25 - (-3) = 28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 계수 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 부호 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 $-10a=30$에서 $a=-3$의 부호를 결정해 $b-a$를 구한다.",
    "level": "중",
    "primaryMethod": "좌변을 전개해 $x$의 계수와 상수항을 비교한다.",
    "decisiveStep": "$a=-3, b=25$에서 $25-(-3)=28$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMPLETE_SQ_AB",
      "templateKey": null,
      "why": "완전제곱식 부호 포함 계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계수비교",
      "slots": {
        "given": [
          {
            "term": "완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "차"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "대수 막대 도형과 제곱의 차 변형",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "대수막대",
      "도형넓이"
    ],
    "content": "한 변의 길이가 $x$인 정사각형 타일 옆의 서로 이웃한 두 변을 따라 $x$와 $3a$가 두 변의 길이인 직사각형 타일을 각각 하나씩 붙였다. 세 타일은 겹치지 않으며, 전체를 둘러싼 한 변의 길이가 $A$인 정사각형에서 한 모서리의 한 변 길이 $B$인 정사각형만 비어 있다. 타일의 넓이의 합 $x^2+6ax=A^2-B^2$일 때 $A+B$는? (단, $x>0$, $a>0$) [4점]",
    "choices": [
      "$x$",
      "$x + 3a$",
      "$x + 6a$",
      "$3a$",
      "$6a$"
    ],
    "answer": "③",
    "solution": "$x^2 + 6ax = (x^2 + 6ax + 9a^2) - 9a^2 = (x + 3a)^2 - (3a)^2$이다.\n따라서 $A = x + 3a$, $B = 3a$이므로 $A + B = (x + 3a) + 3a = x + 6a$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "한 변 x 정사각형 1개와 x×3a 직사각형 2개를 ㄱ자 형태로 배치해 한 변 x+3a 큰 정사각형에서 3a×3a 빈 모서리를 뺀 대수 막대 도형 작도",
      "spec": "정사각형 x×x, 직사각형 두 개 x×3a 및 빈 정사각형 모서리 3a×3a 점선 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "큰 정사각형 한 변 A=x+3a, 빈 정사각형 한 변 B=3a 표기",
      "spec": "바깥 변 A=x+3a, 빈 모서리 B=3a 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2+6ax=(x+3a)^2-(3a)^2$으로 변형해 $A+B$를 구한다.",
    "level": "중",
    "primaryMethod": "빈 정사각형 넓이 $(3a)^2$을 더하고 빼서 $A=x+3a, B=3a$를 찾는다.",
    "decisiveStep": "$(x+3a)+3a = x+6a$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_ALGEBRA_TILE_DIFF_SQ",
      "templateKey": null,
      "why": "대수 막대 제곱차 변형 A+B"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형결합",
      "slots": {
        "given": [
          {
            "term": "대수막대"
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
        "condition": [
          {
            "term": "양수"
          }
        ]
      },
      "steps": []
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분수 제곱근의 곱셈과 나눗셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈나눗셈",
      "분수근호"
    ],
    "content": "$\\sqrt{\\frac{7}{3}} \\div \\sqrt{\\frac{14}{5}} \\times \\sqrt{\\frac{18}{5}}$을 간단히 하면? [4점]",
    "choices": [
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$\\sqrt{5}$",
      "$\\sqrt{6}$",
      "$2\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{\\frac{7}{3}} \\div \\sqrt{\\frac{14}{5}} \\times \\sqrt{\\frac{18}{5}} = \\sqrt{\\frac{7}{3} \\times \\frac{5}{14} \\times \\frac{18}{5}} = \\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분수 제곱근 곱셈·나눗셈 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "하나의 근호 안에서 약분하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈을 역수 곱셈으로 바꾸어 한 근호 안에서 약분한다.",
    "level": "중",
    "primaryMethod": "$\\frac{7}{3}\\times\\frac{5}{14}\\times\\frac{18}{5}$을 약분해 $\\sqrt{3}$을 얻는다.",
    "decisiveStep": "$5$와 $7$, $3$과 $18$이 약분되어 $\\sqrt{3}$이 남는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MUL_DIV",
      "templateKey": null,
      "why": "분수 제곱근 곱셈 나눗셈"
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
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "역수곱셈"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 범위 안의 실수·자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "무리수범위",
      "실수",
      "자연수"
    ],
    "content": "$6 - \\sqrt{5} \\le x \\le 5 + \\sqrt{11}$을 만족시키는 실수 $x$에 대하여 다음 설명 중 옳은 것은? [4점]",
    "choices": [
      "이 범위에 속하는 실수의 개수는 유한개이다.",
      "이 범위에 속하는 유리수의 개수는 $5$개이다.",
      "$x = 3$은 조건을 만족시킨다.",
      "이 범위에 속하는 자연수 $x$는 모두 $5$개이다.",
      "$x = 9$는 조건을 만족시킨다."
    ],
    "answer": "④",
    "solution": "$2 < \\sqrt{5} < 3$에서 $-3 < -\\sqrt{5} < -2$이므로 $3 < 6 - \\sqrt{5} < 4$이다.\n$3 < \\sqrt{11} < 4$이므로 $8 < 5 + \\sqrt{11} < 9$이다.\n따라서 이 범위에 속하는 자연수 $x$는 $4, 5, 6, 7, 8$의 $5$개이다.\n①, ② 실수와 유리수는 무수히 많다. ③ $3 < 6 - \\sqrt{5}$이므로 만족시키지 않는다. ⑤ $9 > 5 + \\sqrt{11}$이므로 만족시키지 않는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수 구간 성질 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 범위 추정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 무리수의 정수 범위를 추정해 속하는 자연수의 개수를 구한다.",
    "level": "중",
    "primaryMethod": "$3 < 6-\\sqrt{5} < 4$와 $8 < 5+\\sqrt{11} < 9$를 구해 각 선지를 판별한다.",
    "decisiveStep": "자연수 $x$가 $4, 5, 6, 7, 8$로 $5$개임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_INTERVAL_PROP",
      "templateKey": null,
      "why": "무리수 구간 실수·자연수 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "부등식범위"
          }
        ],
        "goal": [
          {
            "term": "옳은 설명"
          }
        ],
        "method": [
          {
            "term": "정수부분"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "유리화와 대칭식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "곱셈공식변형"
    ],
    "content": "$x = \\frac{1}{3 - 2\\sqrt{2}}$, $y = \\frac{1}{3 + 2\\sqrt{2}}$일 때, $x^2 + 3xy + y^2$의 값은? [4점]",
    "choices": [
      "$33$",
      "$35$",
      "$36$",
      "$37$",
      "$38$"
    ],
    "answer": "④",
    "solution": "분모를 각각 유리화하면 $x = 3 + 2\\sqrt{2}$, $y = 3 - 2\\sqrt{2}$이다.\n따라서 $x + y = 6$, $xy = 3^2 - (2\\sqrt{2})^2 = 9 - 8 = 1$이므로\n$x^2 + 3xy + y^2 = (x + y)^2 + xy = 6^2 + 1 = 37$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 대칭식 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x, y$를 유리화해 $x+y=6, xy=1$을 구한 뒤 $(x+y)^2+xy$로 변형한다.",
    "level": "중",
    "primaryMethod": "$x^2+3xy+y^2 = (x+y)^2+xy$를 이용한다.",
    "decisiveStep": "$6^2 + 1 = 37$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAT_SYM_QUAD",
      "templateKey": null,
      "why": "유리화 후 대칭식 값"
    },
    "crossConceptKeys": [
      "CC_POLY_EXPAND"
    ],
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
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "유리화"
          },
          {
            "term": "곱셈공식변형"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식을 이용한 수의 곱셈",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "수의계산"
    ],
    "content": "다항식의 곱셈을 이용하여 $97\\times104=(100-3)(100+4)$를 계산하려고 할 때, 가장 알맞은 곱셈 공식과 계산 결과를 바르게 짝지은 것은? [4점]",
    "choices": [
      "$(x + a)(x + b) = x^2 + (a + b)x + ab$, $10088$",
      "$(x + a)(x + b) = x^2 + (a + b)x + ab$, $10112$",
      "$(x + y)(x - y) = x^2 - y^2$, $10088$",
      "$(x - a)^2 = x^2 - 2ax + a^2$, $10088$",
      "$(ax + b)(cx + d) = acx^2 + (ad + bc)x + bd$, $10112$"
    ],
    "answer": "①",
    "solution": "$97 \\times 104 = (100 - 3)(100 + 4)$이므로 $(x + a)(x + b) = x^2 + (a + b)x + ab$ 공식을 이용하는 것이 가장 알맞다.\n$100^2 + (-3 + 4) \\times 100 + (-3) \\times 4 = 10000 + 100 - 12 = 10088$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 수 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$97=100-3, 104=100+4$에 알맞은 공식과 계산값을 찾는다.",
    "level": "중",
    "primaryMethod": "$x=100, a=-3, b=4$를 대입해 계산한다.",
    "decisiveStep": "$10000 + 100 - 12 = 10088$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_MUL_FORMULA",
      "templateKey": null,
      "why": "곱셈공식 수의 곱셈"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "수의곱"
          }
        ],
        "goal": [
          {
            "term": "공식과값"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "음수 제곱근 부등식과 자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근부등식",
      "자연수"
    ],
    "content": "부등식 $-7 < -\\sqrt{3x} \\le -3$을 만족시키는 자연수 $x$의 개수는? [4점]",
    "choices": [
      "$12$개",
      "$13$개",
      "$14$개",
      "$15$개",
      "$16$개"
    ],
    "answer": "③",
    "solution": "각 변에 $-1$을 곱하면 부등호의 방향이 바뀌어 $3 \\le \\sqrt{3x} < 7$이다.\n각 변을 제곱하면 $9 \\le 3x < 49$, $3$으로 나누면 $3 \\le x < \\frac{49}{3} = 16.\\dot{3}$이다.\n따라서 만족하는 자연수 $x$는 $3, 4, \\ldots, 16$으로 $16 - 3 + 1 = 14$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 부등식 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 전환 후 제곱하여 $3 \\le x < 16.\\dot{3}$의 자연수를 센다.",
    "level": "중",
    "primaryMethod": "$-1$을 곱한 뒤 제곱해 $x$의 범위를 구한다.",
    "decisiveStep": "$3$부터 $16$까지 $14$개임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_INEQ_COUNT",
      "templateKey": null,
      "why": "음수 제곱근 부등식 자연수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "부등식",
      "slots": {
        "given": [
          {
            "term": "부등식"
          }
        ],
        "goal": [
          {
            "term": "개수"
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
    "conceptClusterKey": "무리수 차의 제곱근 정리",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근성질",
      "절댓값"
    ],
    "content": "$\\sqrt{(3 - \\sqrt{11})^2} - \\sqrt{(4 - \\sqrt{11})^2} = a + b\\sqrt{11}$일 때, 두 유리수 $a$, $b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$5$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$3 < \\sqrt{11} < 4$이므로 $3 - \\sqrt{11} < 0$, $4 - \\sqrt{11} > 0$이다.\n따라서 $\\sqrt{(3 - \\sqrt{11})^2} = |3 - \\sqrt{11}| = \\sqrt{11} - 3$이고,\n$\\sqrt{(4 - \\sqrt{11})^2} = |4 - \\sqrt{11}| = 4 - \\sqrt{11}$이다.\n그러므로 주어진 식 $= (\\sqrt{11} - 3) - (4 - \\sqrt{11}) = -7 + 2\\sqrt{11}$이므로 $a = -7$, $b = 2$이고 $a + b = -5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수 절댓값 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판별과 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3 < \\sqrt{11} < 4$를 이용해 두 절댓값의 부호를 판별한다.",
    "level": "중",
    "primaryMethod": "$3-\\sqrt{11}<0, 4-\\sqrt{11}>0$을 확인해 근호를 벗긴다.",
    "decisiveStep": "$-7 + 2\\sqrt{11}$에서 $a=-7, b=2$를 구해 합 $-5$를 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_ABS_RADICAL",
      "templateKey": null,
      "why": "무리수 제곱근 차 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "절댓값"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 정오 판별 조합형",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "조합형"
    ],
    "content": "다음 <보기>의 인수분해 중 옳은 것을 모두 고른 것은? [4점]\n\n<b><보기></b>\n가. $x^2 - 7x + 12 = (x - 3)(x - 4)$\n나. $2x^2 + 5x - 3 = (2x - 1)(x + 3)$\n다. $9x^2 - 6xy + y^2 = (3x - y)(3x + y)$\n라. $x^2 - 16y^2 = (x - 8y)(x + 8y)$",
    "choices": [
      "가, 나",
      "가, 다",
      "나, 다",
      "나, 라",
      "다, 라"
    ],
    "answer": "①",
    "solution": "가. $(x - 3)(x - 4) = x^2 - 7x + 12$로 옳다.\n나. $(2x - 1)(x + 3) = 2x^2 + 5x - 3$으로 옳다.\n다. $9x^2 - 6xy + y^2 = (3x - y)^2$이다.\n라. $x^2 - 16y^2 = (x - 4y)(x + 4y)$이다.\n따라서 옳은 것은 가, 나이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 정오 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 검산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식의 우변을 전개해 옳은 인수분해를 모두 고른다.",
    "level": "중",
    "primaryMethod": "우변을 전개해 좌변과 비교한다.",
    "decisiveStep": "가, 나만 옳고 다, 라는 완전제곱식·합차공식 오류임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_COMBO",
      "templateKey": null,
      "why": "인수분해 옳은 것 조합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "조합형",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "옳은 인수분해"
          }
        ],
        "method": [
          {
            "term": "전개검산"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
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
    "conceptClusterKey": "양수 조건 근호 안으로 넣기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "양수조건",
      "근호변형"
    ],
    "content": "$a > 0$, $b > 0$이고 $\\sqrt{ab} = 7$일 때, $5a\\sqrt{\\frac{b}{a}} - 2b\\sqrt{\\frac{a}{b}}$의 값은? [5점]",
    "choices": [
      "$7$",
      "$14$",
      "$21$",
      "$35$",
      "$49$"
    ],
    "answer": "③",
    "solution": "$a > 0$, $b > 0$이므로 $a = \\sqrt{a^2}$, $b = \\sqrt{b^2}$이다.\n$5a\\sqrt{\\frac{b}{a}} - 2b\\sqrt{\\frac{a}{b}} = 5\\sqrt{a^2 \\cdot \\frac{b}{a}} - 2\\sqrt{b^2 \\cdot \\frac{a}{b}} = 5\\sqrt{ab} - 2\\sqrt{ab} = 3\\sqrt{ab}$이다.\n따라서 $\\sqrt{ab} = 7$을 대입하면 $3 \\times 7 = 21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양수 문자 근호 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근호 안 넣기와 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a, b$를 근호 안에 넣어 $\\sqrt{ab}$ 동류항으로 정리한다.",
    "level": "중",
    "primaryMethod": "$a\\sqrt{\\frac{b}{a}}=\\sqrt{ab}$, $b\\sqrt{\\frac{a}{b}}=\\sqrt{ab}$로 고쳐 뺀다.",
    "decisiveStep": "$3\\sqrt{ab} = 3\\times 7 = 21$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POS_RADICAL_AB",
      "templateKey": null,
      "why": "양수 조건 근호 식 계산"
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
            "term": "근호변형"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 조건과 가능한 계수의 곱",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "계수조건"
    ],
    "content": "$4x^2 + \\square x + 49$가 완전제곱식이 될 때, $\\square$ 안에 들어갈 수 있는 모든 수의 곱은? [4점]",
    "choices": [
      "$-784$",
      "$-392$",
      "$-196$",
      "$392$",
      "$784$"
    ],
    "answer": "①",
    "solution": "$4x^2 + \\square x + 49 = (2x)^2 + \\square x + 7^2$이므로 $(2x \\pm 7)^2 = 4x^2 \\pm 28x + 49$와 같아야 한다.\n따라서 $\\square$에 들어갈 수 있는 수는 $28$과 $-28$이므로 곱은 $28 \\times (-28) = -784$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 경우 곱셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\pm 2\\cdot 2x\\cdot 7 = \\pm 28x$에서 두 수 $28, -28$을 곱한다.",
    "level": "중",
    "primaryMethod": "$\\square = \\pm 28$을 구해 곱한다.",
    "decisiveStep": "$28\\times(-28)=-784$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMPLETE_SQ_K_PROD",
      "templateKey": null,
      "why": "완전제곱식 계수 곱"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근표를 이용한 어림값 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "다음 제곱근표를 이용하여 근삿값을 잘못 구한 것은? [4점]\n\n<table style='width:100%; border-collapse:collapse; text-align:center; margin:8px 0;'><tr><th style='border:1px solid #000; padding:4px;'>수</th><th style='border:1px solid #000; padding:4px;'>0</th><th style='border:1px solid #000; padding:4px;'>1</th><th style='border:1px solid #000; padding:4px;'>2</th></tr><tr><td style='border:1px solid #000; padding:4px;'>4.1</td><td style='border:1px solid #000; padding:4px;'>2.025</td><td style='border:1px solid #000; padding:4px;'>2.027</td><td style='border:1px solid #000; padding:4px;'>2.030</td></tr><tr><td style='border:1px solid #000; padding:4px;'>41</td><td style='border:1px solid #000; padding:4px;'>6.403</td><td style='border:1px solid #000; padding:4px;'>6.411</td><td style='border:1px solid #000; padding:4px;'>6.419</td></tr></table>",
    "choices": [
      "$\\sqrt{412} \\approx 20.30$",
      "$\\sqrt{0.411} \\approx 0.6411$",
      "$\\sqrt{0.041} \\approx 0.2025$",
      "$\\sqrt{4100} \\approx 202.5$",
      "$\\sqrt{41200} \\approx 203.0$"
    ],
    "answer": "④",
    "solution": "① $\\sqrt{412} = 10\\sqrt{4.12} \\approx 20.30$ (옳음)\n② $\\sqrt{0.411} = \\frac{\\sqrt{41.1}}{10} \\approx 0.6411$ (옳음)\n③ $\\sqrt{0.041} = \\frac{\\sqrt{4.1}}{10} \\approx 0.2025$ (옳음)\n④ $\\sqrt{4100} = 10\\sqrt{41} \\approx 64.03$이므로 $202.5$는 잘못 구한 것이다.\n⑤ $\\sqrt{41200} = 100\\sqrt{4.12} \\approx 203.0$ (옳음)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "HTML 제곱근표가 발문에 포함되어 있어 별도 SVG가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$10^2$ 배수 이동 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4100 = 41 \\times 100$에서 $\\sqrt{41}$의 값을 $10$배 해야 함을 확인한다.",
    "level": "중",
    "primaryMethod": "소수점을 짝수 자리씩 이동해 표의 $4.1$대 또는 $41$대 행에서 읽는다.",
    "decisiveStep": "④에서 $\\sqrt{4100}=10\\sqrt{41}=64.03$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_ERROR",
      "templateKey": null,
      "why": "제곱근표 오답 판별"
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
            "term": "잘못된값"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 계수 인수분해 가능한 일차항 계수",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "정수조건"
    ],
    "content": "세 정수 $m$, $n$, $k$에 대하여 다항식 $x^2 + kx + 24$가 $(x + m)(x + n)$으로 인수분해될 때, 다음 중 $k$의 값이 될 수 없는 것은? [5점]",
    "choices": [
      "$-25$",
      "$-14$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$mn = 24$인 두 정수 $m, n$에 대하여 $k = m + n$이다.\n곱이 $24$인 두 정수의 쌍 $(m, n)$은 $\\pm(1, 24), \\pm(2, 12), \\pm(3, 8), \\pm(4, 6)$이므로\n가능한 $k$의 값은 $\\pm 25, \\pm 14, \\pm 11, \\pm 10$이다.\n따라서 $k$의 값이 될 수 없는 것은 $12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 약수 쌍 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "약수 쌍 나열만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$mn=24$인 정수 쌍의 합을 모두 구해 불가능한 값을 찾는다.",
    "level": "중",
    "primaryMethod": "$24$의 약수 쌍을 같은 부호로 짝지어 $m+n$을 구한다.",
    "decisiveStep": "$12$는 $24$의 어떤 약수 쌍의 합으로도 나올 수 없음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_COEFF_IMPOSSIBLE",
      "templateKey": null,
      "why": "인수분해 불가 일차항 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "이차식"
          },
          {
            "term": "정수"
          }
        ],
        "goal": [
          {
            "term": "불가능한값"
          }
        ],
        "method": [
          {
            "term": "약수쌍"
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
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수로 묶는 인수분해",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공통인수"
    ],
    "content": "$6a^2b - 9ab^2 + 3ab$의 세 항에서 최대공통인수를 한 번에 묶어 인수분해하면? [3점]",
    "choices": [
      "$3ab(2a - 3b)$",
      "$3ab(2a - 3b + 1)$",
      "$3a(2ab - 3b^2 + b)$",
      "$ab(6a - 9b + 3)$",
      "$3ab(2a + 3b - 1)$"
    ],
    "answer": "②",
    "solution": "세 항의 최대공약수인 공통인수 $3ab$로 묶으면\n$6a^2b - 9ab^2 + 3ab = 3ab(2a - 3b + 1)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 인수분해 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 추출만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 역할의 $3ab$를 묶어낼 때 $+1$이 남음을 확인한다.",
    "level": "하",
    "primaryMethod": "최대공약수 인수로 묶어 $+1$을 빠뜨리지 않는다.",
    "decisiveStep": "$3ab\\times 1=3ab$에서 $+1$이 남음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_PULL",
      "templateKey": null,
      "why": "세 항 공통인수 인수분해"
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
            "term": "인수분해식"
          }
        ],
        "method": [
          {
            "term": "공통인수"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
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
    "conceptClusterKey": "무리수 식이 유리수가 될 조건",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수조건",
      "분배법칙",
      "무리수상등"
    ],
    "content": "$\\sqrt{10}\\left(\\frac{3}{\\sqrt{2}} - \\sqrt{10}\\right) - \\frac{a}{\\sqrt{5}}(2\\sqrt{5} - 5)$의 값이 유리수가 되도록 하는 유리수 $a$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-\\frac{3}{2}$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "분배법칙으로 전개하여 정리하면\n$\\sqrt{10} \\times \\frac{3}{\\sqrt{2}} - 10 - 2a + \\frac{5a}{\\sqrt{5}} = 3\\sqrt{5} - 10 - 2a + a\\sqrt{5} = (-10 - 2a) + (3 + a)\\sqrt{5}$이다.\n$a$가 유리수이므로 이 식이 유리수가 되려면 $\\sqrt{5}$의 계수 $3 + a = 0$이어야 한다.\n따라서 $a = -3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 조건 방정식 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수 소거만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 유리수 부분과 $\\sqrt{5}$ 부분으로 묶어 $\\sqrt{5}$의 계수를 $0$으로 놓는다.",
    "level": "중",
    "primaryMethod": "괄호를 전개해 $(-10-2a)+(3+a)\\sqrt{5}$로 정리한다.",
    "decisiveStep": "$3+a=0$에서 $a=-3$을 구하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "동류근 정리 후 세 무리수의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "제곱근덧셈"
    ],
    "content": "세 수 $A = \\sqrt{48} - \\sqrt{3}$, $B = \\sqrt{27} + \\sqrt{2}$, $C = 3\\sqrt{3} + \\sqrt{5}$의 대소 관계를 바르게 나타낸 것은? [4점]",
    "choices": [
      "$C < B < A$",
      "$B < A < C$",
      "$A < C < B$",
      "$A < B < C$",
      "$B < C < A$"
    ],
    "answer": "④",
    "solution": "$A = 4\\sqrt{3} - \\sqrt{3} = 3\\sqrt{3}$, $B = 3\\sqrt{3} + \\sqrt{2}$, $C = 3\\sqrt{3} + \\sqrt{5}$이다.\n$0 < \\sqrt{2} < \\sqrt{5}$이므로 각 변에 $3\\sqrt{3}$을 더하면\n$3\\sqrt{3} < 3\\sqrt{3} + \\sqrt{2} < 3\\sqrt{3} + \\sqrt{5}$, 즉 $A < B < C$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 수 대소 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근호 간소화 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 수에서 $3\\sqrt{3}$이 공통임을 이용해 $0, \\sqrt{2}, \\sqrt{5}$의 크기를 비교한다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{48}=4\\sqrt{3}, \\sqrt{27}=3\\sqrt{3}$으로 고쳐 공통항 $3\\sqrt{3}$을 만든다.",
    "decisiveStep": "$0 < \\sqrt{2} < \\sqrt{5}$에서 $A < B < C$를 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_REAL_COMMON",
      "templateKey": null,
      "why": "공통 무리수 기준 대소 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "비교형",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "대소관계"
          }
        ],
        "method": [
          {
            "term": "근호변형"
          },
          {
            "term": "대소관계"
          }
        ],
        "condition": []
      },
      "steps": []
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
    "conceptClusterKey": "제곱근 이하 자연수 개수 함수의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "자연수개수",
      "규칙성"
    ],
    "content": "자연수 $x$에 대하여 $\\sqrt{x}$ 이하의 자연수의 개수를 $f(x)$라 하자. 예를 들어 $1 < \\sqrt{3} < 2$이므로 $f(3) = 1$이다. 이때 $f(1) + f(2) + f(3) + \\cdots + f(18)$의 값은? [5점]",
    "choices": [
      "$42$",
      "$46$",
      "$48$",
      "$50$",
      "$54$"
    ],
    "answer": "②",
    "solution": "$k^2 \\le x < (k + 1)^2$일 때 $f(x) = k$이다.\n① $1 \\le x \\le 3$일 때: $f(x) = 1$ ($3$개) $\\implies 1 \\times 3 = 3$\n② $4 \\le x \\le 8$일 때: $f(x) = 2$ ($5$개) $\\implies 2 \\times 5 = 10$\n③ $9 \\le x \\le 15$일 때: $f(x) = 3$ ($7$개) $\\implies 3 \\times 7 = 21$\n④ $16 \\le x \\le 18$일 때: $f(x) = 4$ ($3$개) $\\implies 4 \\times 3 = 12$\n따라서 구하는 합은 $3 + 10 + 21 + 12 = 46$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱수 구간 합산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 개수 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱수 $1, 4, 9, 16$을 경계로 네 구간을 나누어 합산한다.",
    "level": "중",
    "primaryMethod": "$f(x)$의 값이 같은 구간별 항의 개수를 세어 곱한다.",
    "decisiveStep": "$16\\le x\\le 18$의 $3$개 항이 $4$임을 포함해 $46$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FN_SQRT_COUNT_SUM",
      "templateKey": null,
      "why": "제곱근 이하 자연수 개수 합"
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
            "term": "자연수"
          },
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
            "term": "구간나누기"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "세 다항식의 공통인수 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공통인수"
    ],
    "content": "다음 세 다항식 (가), (나), (다)에 공통으로 들어 있는 일차식의 인수는? [4점]\n\n(가) $x^2 - 4$\n(나) $x^2 + 5x + 6$\n(다) $3x^2 + 4x - 4$",
    "choices": [
      "$x - 2$",
      "$x + 3$",
      "$x + 2$",
      "$3x - 2$",
      "$x + 1$"
    ],
    "answer": "③",
    "solution": "(가) $x^2 - 4 = (x - 2)(x + 2)$\n(나) $x^2 + 5x + 6 = (x + 2)(x + 3)$\n(다) $3x^2 + 4x - 4 = (3x - 2)(x + 2)$\n따라서 세 다항식의 공통인수는 $x + 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 다항식 인수분해 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 식의 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 이차식을 각각 인수분해해 공통 일차 인수를 찾는다.",
    "level": "중",
    "primaryMethod": "합차공식과 이차식 인수분해로 세 식을 모두 분해한다.",
    "decisiveStep": "세 식 모두 $(x+2)$를 인수로 가짐을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_THREE",
      "templateKey": null,
      "why": "세 다항식 공통인수"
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
      "steps": []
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
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "다항식 전개와 일차항 계수의 합",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "계수비교"
    ],
    "content": "[서술형 1]\n$(2x - 3y)(4x + 5)$를 전개했을 때, 일차항 $x$의 계수를 $A$, 일차항 $y$의 계수를 $B$라 하자. 이때 $A + B$의 값을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$-5$",
    "solution": "$(2x - 3y)(4x + 5) = 8x^2 + 10x - 12xy - 15y$이다.\n따라서 $x$의 계수 $A = 10$, $y$의 계수 $B = -15$이므로\n$A + B = 10 + (-15) = -5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분배법칙 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호를 전개해 $x$의 계수와 $y$의 계수를 구해 더한다.",
    "level": "중",
    "primaryMethod": "분배법칙으로 전개해 $10x$와 $-15y$의 계수를 읽는다.",
    "decisiveStep": "$A=10, B=-15$를 구해 $A+B=-5$를 얻는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_EXPAND_AB",
      "templateKey": null,
      "why": "다항식 전개 일차항 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "고차 합차공식 항등식과 자연수 해",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "자연수조건"
    ],
    "content": "[서술형 2]\n자연수 $a$, $b$가 $a + b = 9$이고 다음 등식을 만족시킬 때, $ab$의 값을 구하는 과정을 서술하시오. [5점]\n\n$$a^8 - b^8 = (a + b)(a^2 + b^2)(a^4 + b^4)$$",
    "choices": [],
    "answer": "$20$",
    "solution": "합과 차의 곱 공식을 반복 적용하면\n$a^8 - b^8 = (a^4 - b^4)(a^4 + b^4) = (a^2 - b^2)(a^2 + b^2)(a^4 + b^4) = (a - b)(a + b)(a^2 + b^2)(a^4 + b^4)$이다.\n$a, b$가 자연수이므로 $(a + b)(a^2 + b^2)(a^4 + b^4) > 0$이고,\n주어진 등식이 성립하려면 $a - b = 1$이어야 한다.\n$a + b = 9$, $a - b = 1$을 연립하여 풀면 $a = 5$, $b = 4$이므로 $ab = 5 \\times 4 = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식 항등식 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 연립일차방정식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^8-b^8$을 인수분해해 $a-b=1$을 이끌어 낸다.",
    "level": "중",
    "primaryMethod": "$a^8-b^8=(a-b)(a+b)(a^2+b^2)(a^4+b^4)$에서 $a-b=1$임을 확인한다.",
    "decisiveStep": "$a+b=9$와 $a-b=1$에서 $a=5, b=4$를 구해 $ab=20$을 얻는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POW8_DIFF_AB",
      "templateKey": null,
      "why": "고차 합차공식 자연수 곱"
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
            "term": "자연수"
          },
          {
            "term": "합"
          }
        ],
        "goal": [
          {
            "term": "곱"
          }
        ],
        "method": [
          {
            "term": "합차공식"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "정수·소수 부분과 분모의 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정수부분",
      "소수부분",
      "분모의유리화"
    ],
    "content": "[서술형 3]\n$2\\sqrt{6}$의 정수 부분을 $a$, 소수 부분을 $b$라 할 때, $\\frac{a}{b + 4}$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\frac{\\sqrt{6}}{3}$",
    "solution": "$2\\sqrt{6} = \\sqrt{24}$이고 $4^2 = 16 < 24 < 25 = 5^2$이므로 $4 < 2\\sqrt{6} < 5$이다.\n따라서 정수 부분은 $a = 4$, 소수 부분은 $b = 2\\sqrt{6} - 4$이다.\n그러므로 $\\frac{a}{b + 4} = \\frac{4}{(2\\sqrt{6} - 4) + 4} = \\frac{4}{2\\sqrt{6}} = \\frac{2}{\\sqrt{6}} = \\frac{2\\sqrt{6}}{6} = \\frac{\\sqrt{6}}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수·소수 부분 유리화 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "범위 추정과 유리화만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b+4=2\\sqrt{6}$이 됨을 이용해 단항 분모의 유리화를 수행한다.",
    "level": "중",
    "primaryMethod": "$4 < \\sqrt{24} < 5$에서 $a=4, b=2\\sqrt{6}-4$를 구해 대입한다.",
    "decisiveStep": "$\\frac{4}{2\\sqrt{6}}$을 유리화하고 약분해 $\\frac{\\sqrt{6}}{3}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FRAC_RAT",
      "templateKey": null,
      "why": "정수·소수 부분 단항 유리화"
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
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "정수부분"
          },
          {
            "term": "소수부분"
          },
          {
            "term": "유리화"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "사각뿔의 부피와 제곱근의 곱셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "사각뿔",
      "부피",
      "제곱근곱셈",
      "닮음"
    ],
    "content": "[서술형 4]\n밑면이 가로의 길이가 $\\sqrt{24}$, 세로의 길이가 $\\sqrt{12}$인 직사각형이고 높이가 $\\sqrt{50}$인 사각뿔이 있다. 밑면에 평행한 평면으로 잘라 높이가 원래 사각뿔의 높이의 $\\frac{1}{2}$인 위쪽 작은 사각뿔을 잘라 낼 때, 잘라 낸 작은 사각뿔의 부피를 구하시오. [6점]",
    "choices": [],
    "answer": "$5$",
    "solution": "원래 사각뿔의 부피는 $\\frac{1}{3} \\times (\\sqrt{24} \\times \\sqrt{12}) \\times \\sqrt{50} = \\frac{1}{3} \\times (2\\sqrt{6} \\times 2\\sqrt{3}) \\times 5\\sqrt{2} = \\frac{1}{3} \\times 12\\sqrt{2} \\times 5\\sqrt{2} = \\frac{1}{3} \\times 120 = 40$이다.\n잘라 낸 작은 사각뿔은 원래 사각뿔과 닮음비가 $1 : 2$이므로 부피의 비는 $1^3 : 2^3 = 1 : 8$이다.\n따라서 잘라 낸 작은 사각뿔의 부피는 $40 \\times \\frac{1}{8} = 5$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "밑면 가로 √24, 세로 √12, 높이 √50인 사각뿔을 높이 1/2 지점에서 밑면에 평행하게 절단한 입체도형 작도",
      "spec": "사각뿔의 밑면 치수 √24, √12와 전체 높이 √50, 절단된 위쪽 작은 사각뿔의 높이 1/2 지점 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "작은 사각뿔 밑면 √6, √3 및 높이 (5√2)/2 표기",
      "spec": "닮음비 1:2에 의한 축소 치수 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각뿔 부피 공식에 제곱근 곱셈을 적용하고 닮음비 $1:2$의 세제곱 부피비 $1:8$을 곱한다.",
    "level": "중",
    "primaryMethod": "원래 사각뿔의 부피 $40$을 구한 뒤 부피비 $\\left(\\frac{1}{2}\\right)^3=\\frac{1}{8}$을 곱한다.",
    "decisiveStep": "$40 \\times \\frac{1}{8} = 5$를 도출하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PYRAMID_CUT_VOL",
      "templateKey": null,
      "why": "사각뿔 절단 부피와 제곱근 곱셈"
    },
    "crossConceptKeys": [
      "CC_SIMILARITY",
      "CC_SOLID_VOLUME"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "사각뿔"
          }
        ],
        "goal": [
          {
            "term": "부피"
          }
        ],
        "method": [
          {
            "term": "부피공식"
          },
          {
            "term": "닮음비"
          },
          {
            "term": "제곱근곱셈"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  }
];
