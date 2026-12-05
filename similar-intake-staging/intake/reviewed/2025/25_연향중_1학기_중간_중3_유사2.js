/* 2025학년도 연향중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "25_연향중_1학기_중간_중3_유사2";
window.examDisplayTitle = "25_연향중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "25_연향중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/25_연향중_1학기_중간_중3_기출.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 23,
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 정의",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "정의"
    ],
    "content": "$x$가 $15$의 제곱근일 때, 다음 중 항상 옳은 것은?",
    "choices": [
      "$\\sqrt{x} = 15$",
      "$\\sqrt{x} = \\sqrt{15}$",
      "$x = 15$",
      "$x^2 = \\sqrt{15}$",
      "$x^2 = 15$"
    ],
    "answer": "⑤",
    "solution": "$x$가 $15$의 제곱근이라는 것은 제곱하여 $15$가 되는 수라는 뜻이므로 $x^2 = 15$가 항상 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 정의 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$가 $15$의 제곱근일 때 $x = \\pm\\sqrt{15}$, 즉 $x^2 = 15$임을 확인한다.",
    "level": "하",
    "primaryMethod": "제곱근의 정의 $x^2 = a$를 적용한다.",
    "decisiveStep": "음의 제곱근도 가능하므로 $\\sqrt{x}$나 $x=15$가 아닌 $x^2=15$만 항상 참임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_EQ",
      "templateKey": null,
      "why": "제곱근의 정의 등식 판별"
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
            "term": "참"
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
    "conceptClusterKey": "두 제곱근의 식과 양의 제곱근",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "양의제곱근"
    ],
    "content": "$324$의 두 제곱근을 각각 $a, b$라 할 때, $\\sqrt{a - 7b}$의 양의 제곱근은? (단, $a > b$)",
    "choices": [
      "$12$",
      "$6$",
      "$4$",
      "$2\\sqrt{3}$",
      "$\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$324 = 18^2$이므로 $324$의 두 제곱근은 $18$과 $-18$이다.\n$a > b$이므로 $a = 18$, $b = -18$이다.\n따라서 $\\sqrt{a - 7b} = \\sqrt{18 - 7(-18)} = \\sqrt{144} = 12$이다.\n구하는 값은 $12$의 양의 제곱근이므로 $\\sqrt{12} = 2\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 연속 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{a-7b}=12$를 구한 뒤 '12의 양의 제곱근'을 한 번 더 취한다.",
    "level": "중",
    "primaryMethod": "$a=18, b=-18$을 대입해 $\\sqrt{a-7b}=12$를 구하고, $12$의 양의 제곱근을 구한다.",
    "decisiveStep": "$\\sqrt{144}=12$에서 멈추지 않고 $12$의 양의 제곱근 $2\\sqrt{3}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DOUBLE",
      "templateKey": null,
      "why": "두 제곱근 대입 후 양의 제곱근 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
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
            "term": "양의제곱근"
          }
        ],
        "method": [
          {
            "term": "대입"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "덧셈 제곱근이 자연수가 될 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "자연수",
      "완전제곱수"
    ],
    "content": "$\\sqrt{43 + a}$가 자연수가 되도록 하는 가장 작은 자연수 $a$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$a$가 자연수이므로 $43 + a > 43$이다.\n$43$보다 큰 가장 작은 제곱수는 $49 = 7^2$이므로\n$43 + a = 49 \\implies a = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱수 찾기 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$43$보다 큰 가장 작은 제곱수 $49$를 찾아 $a$를 구한다.",
    "level": "중",
    "primaryMethod": "$43+a$가 $43$보다 큰 최소의 제곱수가 되는 $a$를 찾는다.",
    "decisiveStep": "$43 < 49 = 7^2$에서 $a = 49 - 43 = 6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_ADD_MIN",
      "templateKey": null,
      "why": "덧셈 근호가 자연수가 되는 최소 자연수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최소 자연수",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "자연수"
          }
        ],
        "method": [
          {
            "term": "완전제곱수"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 정수부분 조건 개수",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "자연수개수",
      "제곱근"
    ],
    "content": "자연수 $a$에 대하여 $\\sqrt{a}$의 정수 부분을 $f(a)$라 할 때, $f(a) = 8$을 만족시키는 자연수 $a$의 개수는?",
    "choices": [
      "$13$개",
      "$14$개",
      "$15$개",
      "$16$개",
      "$17$개"
    ],
    "answer": "⑤",
    "solution": "$f(a) = 8$이므로 $8 \\le \\sqrt{a} < 9$이다.\n각 변을 제곱하면 $64 \\le a < 81$이다.\n따라서 만족하는 자연수 $a$의 개수는 $81 - 64 = 17$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수부분 범위 개수 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8 \\le \\sqrt{a} < 9$를 제곱해 $64 \\le a < 81$의 자연수 개수를 센다.",
    "level": "중",
    "primaryMethod": "정수부분 정의에 따라 $64 \\le a < 81$을 세우고 개수를 구한다.",
    "decisiveStep": "$81 - 64 = 17$개로 경계 등호를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FLOOR_COUNT",
      "templateKey": null,
      "why": "정수부분이 일정한 자연수 개수"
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
            "term": "정수부분"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수 체계와 무리수 명제 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수",
      "무리수",
      "유리수",
      "수직선"
    ],
    "content": "다음 <보기>에서 옳은 것을 모두 고른 것은?\n\n<b><보기></b>\nㄱ. 순환하지 않는 무한소수는 모두 무리수이다.\nㄴ. 유리수이면서 무리수인 수가 있다.\nㄷ. 서로 다른 두 무리수 사이에는 무수히 많은 유리수가 존재한다.\nㄹ. $\\sqrt{0.49}$는 무리수이다.\nㅁ. $\\frac{\\pi}{2}$는 유리수이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㅁ"
    ],
    "answer": "③",
    "solution": "ㄱ. 순환하지 않는 무한소수는 무리수이다. (참)\nㄴ. 유리수와 무리수는 공통부분이 없다. (거짓)\nㄷ. 서로 다른 두 실수 사이에는 무수히 많은 유리수와 무리수가 존재한다. (참)\nㄹ. $\\sqrt{0.49} = 0.7$이므로 유리수이다. (거짓)\nㅁ. $\\frac{\\pi}{2}$는 순환하지 않는 무한소수이므로 무리수이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 명제 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "명제 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수의 정의, 유리수와의 배타성, 실수의 조밀성을 판별한다.",
    "level": "중",
    "primaryMethod": "다섯 개의 보기 명제를 각각 정의와 반례로 점검한다.",
    "decisiveStep": "$\\sqrt{0.49}=0.7$이 유리수이고 $\\frac{\\pi}{2}$가 무리수임을 구분하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_BOGI",
      "templateKey": null,
      "why": "실수와 무리수 보기 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "보기 선택",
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
            "term": "분류"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "모눈종이 위 무리수 수직선 대응",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스정리",
      "무리수"
    ],
    "content": "다음 그림과 같이 한 눈금의 길이가 $1$인 모눈종이 위의 수직선에서 기준점 $A(2)$로부터 가로로 $3$칸, 세로로 $2$칸 떨어진 점 $B$에 대하여 $\\overline{AB} = \\overline{AP}$가 되도록 수직선 위의 점 $A$의 왼쪽에 점 $P$를 정할 때, 점 $P$에 대응하는 수는?",
    "choices": [
      "$1 - \\sqrt{13}$",
      "$2 - \\sqrt{13}$",
      "$3 - \\sqrt{13}$",
      "$-2 + \\sqrt{13}$",
      "$2 + \\sqrt{13}$"
    ],
    "answer": "②",
    "solution": "피타고라스 정리에 의해 $\\overline{AB} = \\sqrt{3^2 + 2^2} = \\sqrt{13}$이다.\n점 $P$는 기준점 $A(2)$에서 왼쪽으로 $\\overline{AP} = \\sqrt{13}$만큼 떨어진 점이므로\n점 $P$에 대응하는 수는 $2 - \\sqrt{13}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "모눈종이 수직선 위 A(2)와 (5, 2) 위치 점 B를 잇는 선분 AB 및 왼쪽 회전 호 AP 작도",
      "spec": "한 눈금 1인 모눈종이 위 수직선에 A(2) 표시, 가로 3 세로 2 이동한 점 B 표시 후 A를 중심으로 반지름 AB인 호를 왼쪽으로 그려 수직선과 만나는 점 P 표시. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "선분 AB=√13 및 P(2-√13) 표기",
      "spec": "도형에 AB=√13과 P(2-√13) 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형 빗변 $\\sqrt{13}$을 구한 뒤 기준점 $2$에서 왼쪽($-$) 방향을 적용한다.",
    "level": "중",
    "primaryMethod": "$\\overline{AB}=\\sqrt{3^2+2^2}=\\sqrt{13}$을 구해 $2-\\sqrt{13}$을 얻는다.",
    "decisiveStep": "기준점이 $2$이고 왼쪽 방향이므로 $2-\\sqrt{13}$이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GRID_LINE_POINT",
      "templateKey": null,
      "why": "모눈종이 수직선 대응점 구하기"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "도형 대응",
      "slots": {
        "given": [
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
            "term": "피타고라스정리"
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
    "conceptClusterKey": "제곱근의 어림한 값 소수점 이동",
    "category": "제곱근과 실수",
    "tags": [
      "근사값",
      "소수점",
      "제곱근표"
    ],
    "content": "$\\sqrt{3} \\approx 1.732$, $\\sqrt{30} \\approx 5.477$를 이용하여 구한 근삿값으로 옳지 않은 것은?",
    "choices": [
      "$\\sqrt{30000} \\approx 173.2$",
      "$\\sqrt{0.003} \\approx 0.01732$",
      "$\\sqrt{3000} \\approx 54.77$",
      "$\\sqrt{0.3} \\approx 0.5477$",
      "$\\sqrt{0.03} \\approx 0.1732$"
    ],
    "answer": "②",
    "solution": "① $\\sqrt{30000} = 100\\sqrt{3} \\approx 173.2$ (참)\n② $\\sqrt{0.003} = \\sqrt{\\frac{30}{10000}} = \\frac{\\sqrt{30}}{100} \\approx 0.05477 \\neq 0.01732$ (거짓)\n③ $\\sqrt{3000} = 10\\sqrt{30} \\approx 54.77$ (참)\n④ $\\sqrt{0.3} = \\frac{\\sqrt{30}}{10} \\approx 0.5477$ (참)\n⑤ $\\sqrt{0.03} = \\frac{\\sqrt{3}}{10} \\approx 0.1732$ (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 근사값 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소수점 이동 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$100$ 또는 $10000$ 단위로 나누어 $\\sqrt{3}$과 $\\sqrt{30}$ 중 어느 것을 쓰는지 판별한다.",
    "level": "하",
    "primaryMethod": "소수점 아래 자릿수가 홀수 개인 $0.003$은 $\\frac{30}{10000}$으로 바꾼다.",
    "decisiveStep": "$\\sqrt{0.003}$이 $\\sqrt{3}$이 아니라 $\\sqrt{30}$을 이용해야 함을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_APPROX_ERR_CHECK",
      "templateKey": null,
      "why": "제곱근 어림값 자릿수 판별"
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
            "term": "근사값"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "두 실수의 대소비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소비교",
      "실수",
      "부등호"
    ],
    "content": "다음 중 두 실수의 대소 관계가 옳은 것은?",
    "choices": [
      "$\\sqrt{6} + 3 > 5$",
      "$-5 > -\\sqrt{24}$",
      "$2\\sqrt{5} < \\sqrt{19}$",
      "$\\sqrt{11} - 2 < \\sqrt{10} - 2$",
      "$\\sqrt{5} + 1 < 2\\sqrt{5} - 2$"
    ],
    "answer": "①",
    "solution": "① $\\sqrt{6} > \\sqrt{4} = 2$이므로 $\\sqrt{6} + 3 > 2 + 3 = 5$이다. (참)\n② $5 = \\sqrt{25} > \\sqrt{24}$이므로 $-5 < -\\sqrt{24}$이다. (거짓)\n③ $2\\sqrt{5} = \\sqrt{20} > \\sqrt{19}$이다. (거짓)\n④ $\\sqrt{11} > \\sqrt{10}$이므로 $\\sqrt{11} - 2 > \\sqrt{10} - 2$이다. (거짓)\n⑤ $(2\\sqrt{5}-2) - (\\sqrt{5}+1) = \\sqrt{5} - 3 = \\sqrt{5} - \\sqrt{9} < 0$이므로 $\\sqrt{5} + 1 > 2\\sqrt{5} - 2$이다. (거짓)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 대소비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 범위 어림과 뺄셈 부호 판정으로 옳은 대소 관계를 찾는다.",
    "level": "중",
    "primaryMethod": "근호 안으로 수를 넣거나 두 수의 차를 구해 대소를 비교한다.",
    "decisiveStep": "$\\sqrt{6} > 2$에서 $\\sqrt{6}+3 > 5$가 참임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_INEQ_TRUE",
      "templateKey": null,
      "why": "두 실수 대소비교 참인 것 찾기"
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
    "conceptClusterKey": "연속한 자연수 제곱근의 곱",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "곱셈",
      "소인수분해"
    ],
    "content": "$\\sqrt{4} \\times \\sqrt{5} \\times \\sqrt{6} \\times \\sqrt{7} \\times \\sqrt{8} \\times \\sqrt{9} = A\\sqrt{105}$일 때, 유리수 $A$의 값은?",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$36$",
      "$48$"
    ],
    "answer": "③",
    "solution": "근호 안의 수를 소인수분해하여 묶으면\n$4 \\times 5 \\times 6 \\times 7 \\times 8 \\times 9 = 2^2 \\times 5 \\times (2 \\times 3) \\times 7 \\times 2^3 \\times 3^2$\n$= 2^6 \\times 3^3 \\times 5 \\times 7 = (2^3 \\times 3)^2 \\times (3 \\times 5 \\times 7) = 24^2 \\times 105$\n따라서 $\\sqrt{24^2 \\times 105} = 24\\sqrt{105}$이므로 $A = 24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 근호 곱셈 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여섯 수의 곱을 소인수분해해 짝수 지수를 근호 밖으로 꺼낸다.",
    "level": "중",
    "primaryMethod": "$4\\times 5\\times 6\\times 7\\times 8\\times 9$를 소인수분해해 $24^2 \\times 105$로 정리한다.",
    "decisiveStep": "지수가 홀수인 $3 \\times 5 \\times 7 = 105$만 근호 안에 남고 $2^3 \\times 3 = 24$가 밖으로 나오는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONSEC_RAD_PROD",
      "templateKey": null,
      "why": "연속된 제곱근 곱의 간단히 하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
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
            "term": "소인수분해"
          },
          {
            "term": "곱셈"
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
    "conceptClusterKey": "제곱근 분수 비례식 방정식",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "나눗셈",
      "방정식"
    ],
    "content": "$\\frac{3\\sqrt{a}}{5\\sqrt{2}} = \\frac{3\\sqrt{14}}{10}$일 때, 자연수 $a$의 값은?",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "양변에 $5\\sqrt{2}$를 곱하면\n$3\\sqrt{a} = \\frac{3\\sqrt{14}}{10} \\times 5\\sqrt{2} = \\frac{3\\sqrt{28}}{2} = \\frac{3 \\times 2\\sqrt{7}}{2} = 3\\sqrt{7}$\n따라서 $\\sqrt{a} = \\sqrt{7}$이므로 $a = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 분수 등식 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 정리해 $\\sqrt{a} = \\sqrt{7}$을 이끌어낸다.",
    "level": "중",
    "primaryMethod": "분모를 없앤 뒤 $\\sqrt{28}=2\\sqrt{7}$을 이용해 $\\sqrt{a}$를 구한다.",
    "decisiveStep": "$\\frac{3\\sqrt{28}}{2} = 3\\sqrt{7}$로 약분해 $a=7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_FRAC_EQ",
      "templateKey": null,
      "why": "근호 분수 등식에서 미지수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "방정식",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "자연수"
          }
        ],
        "method": [
          {
            "term": "약분"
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
    "conceptClusterKey": "근호 식이 유리수가 될 조건",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수조건",
      "제곱근",
      "동류항"
    ],
    "content": "$\\sqrt{27} - a\\sqrt{3} + \\sqrt{49} - \\sqrt{75}$를 계산한 결과가 유리수가 되도록 하는 유리수 $a$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{27} - a\\sqrt{3} + \\sqrt{49} - \\sqrt{75} = 3\\sqrt{3} - a\\sqrt{3} + 7 - 5\\sqrt{3} = 7 + (-2 - a)\\sqrt{3}$\n이 식의 계산 결과가 유리수가 되려면 $a$가 유리수이므로 $\\sqrt{3}$의 계수가 $0$이어야 한다.\n따라서 $-2 - a = 0$이므로 $a = -2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{3}$ 동류항으로 묶은 뒤 무리수 계수가 $0$이 되도록 $a$를 정한다.",
    "level": "중",
    "primaryMethod": "각 항을 정리해 $7+(-2-a)\\sqrt{3}$ 꼴로 만든다.",
    "decisiveStep": "$-2-a=0$에서 $a=-2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_BECOME_RAT",
      "templateKey": null,
      "why": "근호 식이 유리수가 될 미지수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미정계수",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "유리수"
          }
        ],
        "method": [
          {
            "term": "동류항"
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
    "conceptClusterKey": "근호 곱셈·나눗셈 계산 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "곱셈",
      "나눗셈"
    ],
    "content": "<보기>에서 계산 결과가 옳지 않은 것만을 있는 대로 고른 것은?\n\n<b><보기></b>\nㄱ. $\\frac{3}{\\sqrt{5}} \\times \\frac{5\\sqrt{2}}{6} = \\frac{\\sqrt{10}}{2}$\nㄴ. $6\\sqrt{18} \\div (-3\\sqrt{2}) = -6$\nㄷ. $4\\sqrt{3} \\times \\sqrt{20} \\div \\sqrt{5} = 16\\sqrt{3}$\nㄹ. $2\\sqrt{15} \\div \\sqrt{5} \\times \\sqrt{3} = 2$\nㅁ. $4\\sqrt{3} \\div \\sqrt{\\frac{3}{4}} \\times \\sqrt{12} = 16\\sqrt{3}$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄷ, ㅁ",
      "ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\frac{3}{\\sqrt{5}} \\times \\frac{5\\sqrt{2}}{6} = \\frac{5\\sqrt{2}}{2\\sqrt{5}} = \\frac{\\sqrt{10}}{2}$ (참)\nㄴ. $6\\sqrt{18} \\div (-3\\sqrt{2}) = -2\\sqrt{9} = -6$ (참)\nㄷ. $4\\sqrt{3} \\times \\sqrt{20} \\div \\sqrt{5} = 4\\sqrt{3} \\times \\sqrt{4} = 8\\sqrt{3} \\neq 16\\sqrt{3}$ (거짓)\nㄹ. $2\\sqrt{15} \\div \\sqrt{5} \\times \\sqrt{3} = 2\\sqrt{3} \\times \\sqrt{3} = 6 \\neq 2$ (거짓)\nㅁ. $4\\sqrt{3} \\times \\frac{2}{\\sqrt{3}} \\times 2\\sqrt{3} = 16\\sqrt{3}$ (참)\n따라서 옳지 않은 것은 ㄷ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 곱셈·나눗셈 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈과 나눗셈이 섞인 근호 식을 왼쪽부터 차례로 계산해 오류를 찾는다.",
    "level": "중",
    "primaryMethod": "각 보기의 나눗셈을 역수 곱셈으로 바꾸어 순서대로 계산한다.",
    "decisiveStep": "ㄹ에서 나눗셈 후 $\\sqrt{3}$을 분모로 잘못 계산하지 않고 순서대로 $2\\sqrt{3}\\times\\sqrt{3}=6$을 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_ERR",
      "templateKey": null,
      "why": "근호 곱셈·나눗셈 오류 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
            "term": "거짓"
          }
        ],
        "method": [
          {
            "term": "곱셈"
          },
          {
            "term": "나눗셈"
          }
        ],
        "condition": []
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
    "conceptClusterKey": "주사위 눈과 제곱근 자연수 확률",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "확률",
      "주사위",
      "소인수분해"
    ],
    "content": "$A, B$ 두 개의 주사위를 동시에 던져 나오는 눈의 수를 각각 $a, b$라 할 때, $\\sqrt{45ab}$가 자연수가 될 확률은?",
    "choices": [
      "$\\frac{1}{3}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{6}$",
      "$\\frac{1}{8}$",
      "$\\frac{1}{9}$"
    ],
    "answer": "⑤",
    "solution": "$45 = 3^2 \\times 5$이므로 $\\sqrt{45ab} = \\sqrt{3^2 \\times 5ab}$가 자연수가 되려면 $ab = 5k^2$ ($k$는 자연수) 꼴이어야 한다.\n두 주사위 눈의 곱은 $1 \\le ab \\le 36$이므로 가능한 $ab$의 값은 다음과 같다.\n① $k = 1$일 때 $ab = 5$: $(1, 5), (5, 1)$의 $2$가지\n② $k = 2$일 때 $ab = 20$: $(4, 5), (5, 4)$의 $2$가지\n$k \\ge 3$이면 $5k^2 \\ge 45 > 36$이므로 불가능하다.\n따라서 전체 $36$가지 중 $4$가지이므로 구하는 확률은 $\\frac{4}{36} = \\frac{1}{9}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주사위 확률 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순서쌍 개수 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$45=3^2\\times 5$에서 $ab=5k^2$ 조건을 세우고 $ab\\le 36$인 주사위 순서쌍을 모두 센다.",
    "level": "상",
    "primaryMethod": "$ab=5$와 $ab=20$을 만족하는 주사위 눈의 순서쌍 개수를 세어 $36$으로 나눈다.",
    "decisiveStep": "소인수 $5$를 보충하는 $ab=5, 20$ 두 경우의 $4$쌍을 빠짐없이 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DICE_SQRT_PROB",
      "templateKey": null,
      "why": "주사위 눈과 제곱근 자연수 확률"
    },
    "crossConceptKeys": [
      "CC_PROBABILITY"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "확률형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          },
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
          },
          {
            "term": "경우의수"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "두 일차식의 곱 전개 계수 곱",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "계수"
    ],
    "content": "$(-4a - b)(a - 2b) = Aa^2 + Bab + Cb^2$일 때, 상수 $A, B, C$에 대하여 $ABC$의 값은?",
    "choices": [
      "$-64$",
      "$-56$",
      "$-48$",
      "$48$",
      "$56$"
    ],
    "answer": "②",
    "solution": "$(-4a - b)(a - 2b) = -4a^2 + (8 - 1)ab + 2b^2 = -4a^2 + 7ab + 2b^2$\n따라서 $A = -4$, $B = 7$, $C = 2$이므로 $ABC = (-4) \\times 7 \\times 2 = -56$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식을 전개해 $A, B, C$의 부호와 값을 구한 뒤 곱한다.",
    "level": "하",
    "primaryMethod": "분배법칙으로 전개해 $A=-4, B=7, C=2$를 구한다.",
    "decisiveStep": "$-4a\\times(-2b) - b\\times a = 7ab$를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_ABC_PROD",
      "templateKey": null,
      "why": "전개 계수의 곱 구하기"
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
            "term": "곱"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식 빈칸 계수 비교",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "전개",
      "계수"
    ],
    "content": "다음 중 $\\Box$ 안에 알맞은 수가 가장 작은 것은?",
    "choices": [
      "$(x + 6)(x - 2) = x^2 + 4x - \\Box$",
      "$(3x - 4)^2 = 9x^2 - \\Box x + 16$",
      "$(x + 5)^2 = x^2 + 10x + \\Box$",
      "$(a + 6b)(a - 6b) = a^2 - \\Box b^2$",
      "$(4x - 5y)(-2x - 3y) = -8x^2 - 2xy + \\Box y^2$"
    ],
    "answer": "①",
    "solution": "① $(x + 6)(x - 2) = x^2 + 4x - 12 \\implies \\Box = 12$\n② $(3x - 4)^2 = 9x^2 - 24x + 16 \\implies \\Box = 24$\n③ $(x + 5)^2 = x^2 + 10x + 25 \\implies \\Box = 25$\n④ $(a + 6b)(a - 6b) = a^2 - 36b^2 \\implies \\Box = 36$\n⑤ $(4x - 5y)(-2x - 3y) = -8x^2 - 2xy + 15y^2 \\implies \\Box = 15$\n따라서 $\\Box$ 안에 알맞은 수가 가장 작은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "전개 빈칸 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식을 전개해 빈칸에 들어갈 양수 값을 비교한다.",
    "level": "하",
    "primaryMethod": "다섯 식의 빈칸 값을 각각 계산해 최솟값을 찾는다.",
    "decisiveStep": "부호가 식 앞에 이미 주어진 경우 $\\Box$에는 양수가 들어감에 유의해 $12$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_BOX_MIN_VAL",
      "templateKey": null,
      "why": "전개 빈칸 수 최솟값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "최솟값"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 인수분해 가능 여부",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "인수분해"
    ],
    "content": "다음 중 완전제곱식으로 인수분해할 수 없는 것은?",
    "choices": [
      "$9a^2 + 16ab + 4b^2$",
      "$a^2 - 16a + 64$",
      "$x^2 + 18x + 81$",
      "$25a^2 + 20ab + 4b^2$",
      "$x^2 - \\frac{2}{3}x + \\frac{1}{9}$"
    ],
    "answer": "①",
    "solution": "① $9a^2 = (3a)^2$, $4b^2 = (2b)^2$이므로 완전제곱식이 되려면 가운데 항이 $\\pm 2(3a)(2b) = \\pm 12ab$여야 한다. 따라서 $9a^2 + 16ab + 4b^2$은 완전제곱식이 아니다.\n② $(a - 8)^2$\n③ $(x + 9)^2$\n④ $(5a + 2b)^2$\n⑤ $\\left(x - \\frac{1}{3}\\right)^2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 제곱항의 제곱근을 이용해 가운데 항이 $\\pm 2AB$인지 확인한다.",
    "level": "중",
    "primaryMethod": "다섯 식에서 $A^2 \\pm 2AB + B^2$ 구조를 만족하지 않는 식을 찾는다.",
    "decisiveStep": "$2(3a)(2b) = 12ab \\neq 16ab$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NOT_PERFECT_SQ",
      "templateKey": null,
      "why": "완전제곱식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "완전제곱식"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "유리화와 제곱합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "곱셈공식의변형",
      "식의값"
    ],
    "content": "$x = \\frac{1}{\\sqrt{17} + 4}$, $y = \\frac{1}{\\sqrt{17} - 4}$일 때, $x^2 + y^2$의 값은?",
    "choices": [
      "$58$",
      "$60$",
      "$62$",
      "$64$",
      "$66$"
    ],
    "answer": "⑤",
    "solution": "분모를 유리화하면\n$x = \\frac{\\sqrt{17} - 4}{17 - 16} = \\sqrt{17} - 4$, $y = \\frac{\\sqrt{17} + 4}{17 - 16} = \\sqrt{17} + 4$\n따라서 $x + y = 2\\sqrt{17}$, $xy = 17 - 16 = 1$이므로\n$x^2 + y^2 = (x + y)^2 - 2xy = (2\\sqrt{17})^2 - 2 \\times 1 = 68 - 2 = 66$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 식의 값 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x, y$를 유리화한 뒤 $x+y$와 $xy$를 이용해 $x^2+y^2$을 구한다.",
    "level": "중",
    "primaryMethod": "유리화로 $x+y=2\\sqrt{17}, xy=1$을 구해 $(x+y)^2-2xy$에 대입한다.",
    "decisiveStep": "$(2\\sqrt{17})^2 - 2 = 66$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAT_SQ_SUM",
      "templateKey": null,
      "why": "유리화 후 제곱의 합"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식의 값",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "유리화"
          },
          {
            "term": "곱셈공식의변형"
          }
        ],
        "condition": []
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "전개와 인수분해 계수 합",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "인수분해",
      "계수"
    ],
    "content": "다음 조건을 만족시키는 상수 $a, b, c, d$에 대하여 $a + b + c + d$의 값은?\n\n- $(ax + b)(x - 4)$를 전개하면 $4x^2 - 13x - 12$이다.\n- $3x^2 + cx + 10$을 인수분해하면 $(x - d)(3x - 5)$이다.",
    "choices": [
      "$-6$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$(ax + b)(x - 4) = ax^2 + (b - 4a)x - 4b = 4x^2 - 13x - 12$이므로\n$a = 4$, $-4b = -12 \\implies b = 3$이다. ($b - 4a = 3 - 16 = -13$으로 일치한다.)\n또 $(x - d)(3x - 5) = 3x^2 + (-5 - 3d)x + 5d = 3x^2 + cx + 10$이므로\n$5d = 10 \\implies d = 2$, $c = -5 - 3(2) = -11$이다.\n따라서 $a + b + c + d = 4 + 3 + (-11) + 2 = -2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "전개·인수분해 계수 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항등식에서 $a, b$와 $c, d$를 차례로 구해 합산한다.",
    "level": "중",
    "primaryMethod": "이차항·상수항 비교로 $a, b, d$를 먼저 구한 뒤 $c$를 구한다.",
    "decisiveStep": "$c = -5 - 3d = -11$의 음수 부호를 정확히 계산해 합 $-2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COEFF_ABCD_SUM",
      "templateKey": null,
      "why": "전개·인수분해 계수 합"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계수 구하기",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "치환과 인수분해를 이용한 수의 계산",
    "category": "인수분해",
    "tags": [
      "치환",
      "인수분해",
      "수의계산"
    ],
    "content": "$\\frac{10003^2 + 10003 - 6}{10001}$의 값은?",
    "choices": [
      "$10003$",
      "$10006$",
      "$10009$",
      "$10012$",
      "$10015$"
    ],
    "answer": "②",
    "solution": "$x = 10003$이라 하면 $10001 = x - 2$이므로 주어진 식은\n$\\frac{x^2 + x - 6}{x - 2} = \\frac{(x + 3)(x - 2)}{x - 2} = x + 3$\n따라서 구하는 값은 $10003 + 3 = 10006$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식 치환 인수분해 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 약분만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 $-6$인 이차식 $x^2+x-6$으로 치환해 분모 $x-2$와 약분한다.",
    "level": "상",
    "primaryMethod": "$x=10003$으로 치환하고 분자를 $(x+3)(x-2)$로 인수분해해 약분한다.",
    "decisiveStep": "분모 $10001 = x-2$가 분자의 인수임을 포착하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_FRAC_FAC",
      "templateKey": null,
      "why": "치환 인수분해를 이용한 분수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계산형",
      "slots": {
        "given": [
          {
            "term": "수의계산"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "치환"
          },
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "범위 조건 하의 완전제곱식 제곱근 정리",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "제곱근",
      "부호판별"
    ],
    "content": "$-7 < x < 4$일 때, $\\sqrt{x^2 + 14x + 49} - \\sqrt{x^2 - 8x + 16}$을 간단히 하면?",
    "choices": [
      "$-2x - 3$",
      "$-11$",
      "$2x + 3$",
      "$2x - 11$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$x^2 + 14x + 49 = (x + 7)^2$, $x^2 - 8x + 16 = (x - 4)^2$이다.\n$-7 < x < 4$이므로 $x + 7 > 0$, $x - 4 < 0$이다.\n따라서 $\\sqrt{(x + 7)^2} = x + 7$, $\\sqrt{(x - 4)^2} = -(x - 4) = -x + 4$이므로\n$(x + 7) - (-x + 4) = 2x + 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 식 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 부호 판별만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식을 완전제곱식으로 고치고 부호를 판별해 뺄셈을 정리한다.",
    "level": "중",
    "primaryMethod": "$(x+7)^2$과 $(x-4)^2$의 부호를 판단해 근호를 벗긴다.",
    "decisiveStep": "$-(-(x-4)) = +x-4$가 되어 $(x+7)+(x-4)=2x+3$을 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_RANGE_DIFF",
      "templateKey": null,
      "why": "완전제곱식 제곱근 차 간단히 하기"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식 간단히",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          },
          {
            "term": "완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "식"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          },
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
    "hold": ""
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제한 범위 내 제곱근 자연수 조건 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "소인수분해",
      "자연수개수"
    ],
    "content": "[서·논술형 1]\n$15 \\le n < 350$인 자연수 $n$에 대하여 $\\sqrt{84n}$이 자연수가 되도록 하는 $n$의 개수를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$4$개",
    "solution": "$84 = 2^2 \\times 3 \\times 7 = 2^2 \\times 21$이므로\n$\\sqrt{84n} = \\sqrt{2^2 \\times 21n}$이 자연수가 되려면 $n = 21k^2$ ($k$는 자연수) 꼴이어야 한다.\n$15 \\le 21k^2 < 350$에서 양변을 $21$로 나누면 $\\frac{5}{7} \\le k^2 < \\frac{50}{3} = 16.66\\cdots$이다.\n이를 만족하는 자연수 $k$는 $1, 2, 3, 4$이므로\n$n = 21, 84, 189, 336$으로 구하는 $n$의 개수는 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 범위 제곱근 개수 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$84=2^2\\times 21$에서 $n=21k^2$을 세우고 $15\\le 21k^2<350$의 자연수 $k$ 개수를 구한다.",
    "level": "상",
    "primaryMethod": "$15 \\le 21k^2 < 350$을 만족하는 모든 자연수 $k$를 찾는다.",
    "decisiveStep": "$k=1$일 때 $n=21 \\ge 15$가 포함되고 $k=4$일 때 $n=336 < 350$이 포함됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_BOUND_COUNT",
      "templateKey": null,
      "why": "범위 내 제곱근 자연수 조건 개수"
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
            "term": "소인수분해"
          },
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
    "hold": ""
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실생활 제곱근 근사값 활용",
    "category": "제곱근과 실수",
    "tags": [
      "근사값",
      "제곱근",
      "실생활"
    ],
    "content": "[서·논술형 2]\n어느 맑은 날, 해발 $h\\text{ m}$인 곳에서 사람의 눈으로 볼 수 있는 가장 먼 거리가 $\\sqrt{12.6h}\\text{ km}$라 할 때, 해발 $250\\text{ m}$인 전망대에서 사람의 눈으로 볼 수 있는 가장 먼 거리의 근삿값을 주어진 값으로 계산하시오. (단, $\\sqrt{3.15} \\approx 1.775$, $\\sqrt{31.5} \\approx 5.612$) [7점]",
    "choices": [],
    "answer": "$56.12\\text{ km}$",
    "solution": "$h = 250$을 $\\sqrt{12.6h}$에 대입하면\n$\\sqrt{12.6 \\times 250} = \\sqrt{3150} = \\sqrt{31.5 \\times 10^2} = 10\\sqrt{31.5}$\n$\\sqrt{31.5} \\approx 5.612$이므로 가장 먼 거리는 약 $10 \\times 5.612\\text{ km} = 56.12\\text{ km}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실생활 제곱근 어림값 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입과 소수점 이동만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$h=250$을 대입해 $\\sqrt{3150}=10\\sqrt{31.5}$로 변형한 뒤 근사값을 대입한다.",
    "level": "중",
    "primaryMethod": "$12.6 \\times 250 = 3150$을 계산하고 $10\\sqrt{31.5}$로 바꾼다.",
    "decisiveStep": "$\\sqrt{3150}=10\\sqrt{31.5}$에서 $\\sqrt{31.5}=5.612$를 선택해 $56.12$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_LIFE_APPROX",
      "templateKey": null,
      "why": "실생활 제곱근 근사값 계산"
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
            "term": "거리"
          }
        ],
        "method": [
          {
            "term": "대입"
          },
          {
            "term": "근사값"
          }
        ],
        "condition": []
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "주사위 확률과 이차식 인수분해 가능 조건",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "확률",
      "주사위"
    ],
    "content": "[서·논술형 3]\n주사위를 두 번 던져서 나오는 눈의 수를 차례로 $a, b$라 할 때, 이차식 $x^2 + ax - b$가 정수 계수의 두 일차식의 곱으로 인수분해될 확률을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$\\frac{1}{6}$",
    "solution": "$x^2 + ax - b$가 정수 계수의 두 일차식 $(x + p)(x - q)$로 인수분해된다고 하면 ($p, q$는 자연수),\n$p - q = a$, $pq = b$이다.\n$a, b$는 $1$부터 $6$까지의 자연수이므로 $q(q + a) = b \\le 6$이어야 한다.\n① $q = 1$일 때: $1 + a = b \\le 6$이므로 $(a, b) = (1, 2), (2, 3), (3, 4), (4, 5), (5, 6)$의 $5$가지\n② $q = 2$일 때: $2(2 + a) = b \\le 6$이므로 $a = 1, b = 6$, 즉 $(1, 6)$의 $1$가지\n③ $q \\ge 3$일 때: $q(q + a) \\ge 3 \\times 4 = 12 > 6$이므로 불가능하다.\n따라서 전체 $36$가지 중 $6$가지이므로 구하는 확률은 $\\frac{6}{36} = \\frac{1}{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주사위 확률과 인수분해 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우 분류와 확률 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$p-q=a, pq=b$ 관계에서 $q=1, 2$로 경우를 나누어 $b\\le 6$인 모든 순서쌍을 찾는다.",
    "level": "상",
    "primaryMethod": "$x^2+ax-b=(x+p)(x-q)$로 두고 $q(q+a)\\le 6$을 만족하는 $(a, b)$를 모두 구한다.",
    "decisiveStep": "$q=1$일 때 $5$가지와 $q=2$일 때 $(1, 6)$ $1$가지를 합해 $6/36=1/6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DICE_FACTOR_PROB",
      "templateKey": null,
      "why": "주사위 눈 이차식 인수분해 확률"
    },
    "crossConceptKeys": [
      "CC_PROBABILITY"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차식"
          },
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
            "term": "인수분해"
          },
          {
            "term": "경우의수"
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
  }
];
