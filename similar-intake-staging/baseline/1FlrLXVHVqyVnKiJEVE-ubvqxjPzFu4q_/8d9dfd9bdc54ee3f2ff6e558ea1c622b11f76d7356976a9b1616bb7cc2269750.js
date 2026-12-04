/* 2024학년도 신흥중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "24_신흥중_1학기_중간_중3_유사2";
window.examDisplayTitle = "24_신흥중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "24_신흥중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/24_신흥중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 25,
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
    "conceptClusterKey": "양·음의 제곱근 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "양의제곱근",
      "음의제곱근"
    ],
    "content": "$(-7)^2$의 양의 제곱근을 $a$, $64$의 음의 제곱근을 $b$라 할 때, $a + b$의 값은?",
    "choices": [
      "$-15$",
      "$-13$",
      "$-1$",
      "$1$",
      "$15$"
    ],
    "answer": "③",
    "solution": "$(-7)^2 = 49$이므로 $49$의 양의 제곱근은 $a = 7$이다.\n$64$의 음의 제곱근은 $b = -8$이다.\n따라서 $a + b = 7 + (-8) = -1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 값 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(-7)^2=49$의 양의 제곱근과 $64$의 음의 제곱근을 구해 더한다.",
    "level": "하",
    "primaryMethod": "$a=7, b=-8$을 구해 $a+b$를 계산한다.",
    "decisiveStep": "$(-7)^2=49$의 양의 제곱근이 $7$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_AB_SUM",
      "templateKey": null,
      "why": "양·음의 제곱근 합"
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
            "term": "합"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻과 기호 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "기호"
    ],
    "content": "다음 중에서 옳은 것은?",
    "choices": [
      "$\\sqrt{64}$는 $\\pm 8$이다.",
      "$\\sqrt{100}$의 제곱근은 $\\pm 10$이다.",
      "양수 $a$의 제곱근은 $\\sqrt{a}$뿐이다.",
      "$144$의 양의 제곱근은 $12$이다.",
      "모든 정수의 제곱근은 항상 $2$개이다."
    ],
    "answer": "④",
    "solution": "① $\\sqrt{64} = 8$이다.\n② $\\sqrt{100} = 10$이므로 $10$의 제곱근은 $\\pm\\sqrt{10}$이다.\n③ 양수 $a$의 제곱근은 $\\pm\\sqrt{a}$로 $2$개이다.\n④ $12^2 = 144$이고 $12 > 0$이므로 $144$의 양의 제곱근은 $12$이다. (참)\n⑤ $0$의 제곱근은 $1$개이고 음의 정수의 제곱근은 없다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 개념 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "명제 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 정의와 기호 $\\sqrt{a}$의 의미를 구분한다.",
    "level": "하",
    "primaryMethod": "다섯 명제 중 제곱근의 정의에 맞는 문장을 찾는다.",
    "decisiveStep": "$144$의 양의 제곱근이 $12$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF",
      "templateKey": null,
      "why": "제곱근 뜻 판별"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "제곱근의 성질 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "성질",
      "부호"
    ],
    "content": "<보기>에서 옳은 것을 모두 고른 것은?\n\n<b><보기></b>\n㉠ $\\sqrt{(-17)^2} = 17$\n㉡ $(-\\sqrt{19})^2 = 19$\n㉢ $\\sqrt{\\left(-\\frac{3}{4}\\right)^2} = -\\frac{3}{4}$\n㉣ $-\\left(-\\sqrt{\\frac{1}{5}}\\right)^2 = \\frac{1}{5}$",
    "choices": [
      "㉠, ㉡",
      "㉠, ㉢",
      "㉡, ㉢",
      "㉡, ㉣",
      "㉢, ㉣"
    ],
    "answer": "①",
    "solution": "㉠ $\\sqrt{(-17)^2} = |-17| = 17$ (참)\n㉡ $(-\\sqrt{19})^2 = 19$ (참)\n㉢ $\\sqrt{\\left(-\\frac{3}{4}\\right)^2} = \\frac{3}{4} \\neq -\\frac{3}{4}$ (거짓)\n㉣ $-\\left(-\\sqrt{\\frac{1}{5}}\\right)^2 = -\\frac{1}{5} \\neq \\frac{1}{5}$ (거짓)\n따라서 옳은 것은 ㉠, ㉡이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 성질 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{a^2}=|a|$와 $(\\pm\\sqrt{a})^2=a$의 부호 규칙을 점검한다.",
    "level": "중",
    "primaryMethod": "네 식의 제곱과 근호 계산 결과를 하나씩 확인한다.",
    "decisiveStep": "㉢의 $\\sqrt{(-3/4)^2}=3/4$와 ㉣의 바깥 음수 부호를 정확히 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_PROP",
      "templateKey": null,
      "why": "제곱근 성질 보기 판별"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수의 대소비교",
    "category": "제곱근과 실수",
    "tags": [
      "실수",
      "대소비교",
      "부등호"
    ],
    "content": "다음 중에서 옳은 것을 고르면?",
    "choices": [
      "$\\sqrt{15} > 4$",
      "$\\sqrt{0.4} < 0.6$",
      "$4 + \\sqrt{5} > 7$",
      "$-\\sqrt{\\frac{1}{2}} > -\\frac{1}{2}$",
      "$-3 + \\sqrt{10} > -\\sqrt{11} + \\sqrt{10}$"
    ],
    "answer": "⑤",
    "solution": "① $4 = \\sqrt{16} > \\sqrt{15}$ (거짓)\n② $0.6 = \\sqrt{0.36} < \\sqrt{0.4}$ (거짓)\n③ $\\sqrt{5} < 3$이므로 $4 + \\sqrt{5} < 7$ (거짓)\n④ $\\frac{1}{2} > \\frac{1}{4}$이므로 $\\sqrt{\\frac{1}{2}} > \\frac{1}{2}$, 즉 $-\\sqrt{\\frac{1}{2}} < -\\frac{1}{2}$ (거짓)\n⑤ $-3 = -\\sqrt{9} > -\\sqrt{11}$이므로 양변에 $\\sqrt{10}$을 더하면 $-3 + \\sqrt{10} > -\\sqrt{11} + \\sqrt{10}$ (참)",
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
    "difficultyReason": "공통 항을 소거하거나 근호 안의 수 크기를 비교해 참인 부등식을 찾는다.",
    "level": "중",
    "primaryMethod": "양변의 같은 수를 지우거나 제곱해 대소 관계를 판별한다.",
    "decisiveStep": "⑤에서 $\\sqrt{10}$을 지우고 $-3 = -\\sqrt{9} > -\\sqrt{11}$을 확인하는 단계.",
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
    "hold": ""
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 개수 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "유리수",
      "순환소수"
    ],
    "content": "<보기>에서 무리수를 모두 고르면 몇 개인가?\n\n<b><보기></b>\n$$0.\\dot{7},\\quad -\\sqrt{\\frac{9}{7}},\\quad \\sqrt{0.09},\\quad \\sqrt{0.6},\\quad \\sqrt{5}-2,\\quad 2\\pi,\\quad \\sqrt{1.6}$$",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "⑤",
    "solution": "$0.\\dot{7} = \\frac{7}{9}$ (유리수)\n$-\\sqrt{\\frac{9}{7}}$ (무리수)\n$\\sqrt{0.09} = 0.3$ (유리수)\n$\\sqrt{0.6} = \\sqrt{\\frac{6}{10}}$ (무리수)\n$\\sqrt{5} - 2$ (무리수)\n$2\\pi$ (무리수)\n$\\sqrt{1.6} = \\sqrt{\\frac{16}{10}}$ (무리수)\n따라서 무리수는 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수 분류 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수 분류만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모가 $10$인 소수 제곱근과 순환소수를 구분해 무리수의 개수를 센다.",
    "level": "중",
    "primaryMethod": "근호가 완전히 벗겨지는 수와 순환소수를 제외한다.",
    "decisiveStep": "$\\sqrt{0.09}=0.3$은 유리수이고 $\\sqrt{0.6}, \\sqrt{1.6}$은 무리수임을 구분하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_COUNT",
      "templateKey": null,
      "why": "무리수 개수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수형",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "무리수"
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 두 무리수 대응점 판별",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스정리",
      "무리수"
    ],
    "content": "다음 그림은 한 눈금의 길이가 $1$인 모눈종이에 두 선분 $AB$와 $CD$를 그린 후, $\\overline{AB} = \\overline{AP}$, $\\overline{CD} = \\overline{CQ}$가 되도록 수직선 위에 두 점 $P$(오른쪽)와 $Q$(왼쪽)를 정한 것이다. 점 $A$가 나타내는 수는 $-1$, 점 $C$가 나타내는 수는 $3$이고, 선분 $AB$는 가로 $2$, 세로 $3$인 직사각형의 대각선, 선분 $CD$는 가로 $1$, 세로 $3$인 직사각형의 대각선일 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "$\\overline{AB} = \\sqrt{13}$",
      "점 $Q$가 나타내는 수는 $\\sqrt{10} - 3$이다.",
      "$\\overline{CD} = \\sqrt{10}$",
      "점 $P$가 나타내는 수는 $-1 + \\sqrt{13}$이다.",
      "$\\overline{AC} = 4$"
    ],
    "answer": "②",
    "solution": "피타고라스 정리에 의해 $\\overline{AB} = \\sqrt{2^2 + 3^2} = \\sqrt{13}$, $\\overline{CD} = \\sqrt{1^2 + 3^2} = \\sqrt{10}$이다.\n점 $P$는 $A(-1)$에서 오른쪽으로 $\\sqrt{13}$만큼 이동했으므로 $-1 + \\sqrt{13}$이고,\n점 $Q$는 $C(3)$에서 왼쪽으로 $\\sqrt{10}$만큼 이동했으므로 $3 - \\sqrt{10}$이다.\n또 $\\overline{AC} = 3 - (-1) = 4$이다.\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "모눈종이 수직선 위 A(-1)에서 2×3 대각선 회전 호 AP와 C(3)에서 1×3 대각선 왼쪽 회전 호 CQ 작도",
      "spec": "한 눈금 1인 모눈종이 위 수직선에 A(-1), C(3)을 표시하고, A에서 가로 2 세로 3 위치 점 B와 오른쪽 호 P, C에서 왼쪽 가로 1 세로 3 위치 점 D와 왼쪽 호 Q를 작도. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "AB=√13, CD=√10 및 P(-1+√13), Q(3-√10) 표기",
      "spec": "도형에 선분 길이와 점 P, Q 좌표 표기. 면 채움 없음."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직각삼각형의 빗변 길이를 구하고 회전 기준점과 방향 부호의 반전 오류를 찾는다.",
    "level": "상",
    "primaryMethod": "$A(-1), C(3)$의 위치와 각 회전 방향을 적용해 $P, Q$ 좌표를 구한다.",
    "decisiveStep": "$C(3)$에서 왼쪽 이동이 $3-\\sqrt{10}$이지 $\\sqrt{10}-3$이 아님을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_LINE_TWO_ARC_ERR",
      "templateKey": null,
      "why": "모눈종이 수직선 두 대응점 진위 판별"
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
    "hold": ""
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "주사위 확률과 제곱근 자연수 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "주사위",
      "확률",
      "소인수분해"
    ],
    "content": "$A, B$ 두 개의 주사위를 동시에 던져 나오는 눈의 수를 각각 $a, b$라 할 때, $\\sqrt{40ab}$가 자연수가 될 확률은?",
    "choices": [
      "$\\frac{1}{18}$",
      "$\\frac{1}{12}$",
      "$\\frac{1}{9}$",
      "$\\frac{1}{6}$",
      "$\\frac{1}{4}$"
    ],
    "answer": "①",
    "solution": "$40 = 2^2 \\times 10$이므로 $\\sqrt{40ab} = \\sqrt{2^2 \\times 10ab}$가 자연수가 되려면 $ab = 10k^2$ ($k$는 자연수) 꼴이어야 한다.\n두 주사위 눈의 곱은 $1 \\le ab \\le 36$이므로 $k = 1$일 때 $ab = 10$만 가능하다. ($k \\ge 2$이면 $10k^2 \\ge 40 > 36$)\n$ab = 10$을 만족하는 순서쌍 $(a, b)$는 $(2, 5), (5, 2)$의 $2$가지이다.\n따라서 구하는 확률은 $\\frac{2}{36} = \\frac{1}{18}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주사위 확률 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$40=2^2\\times 10$에서 $ab=10k^2$ 조건을 세우고 $ab\\le 36$을 만족하는 순서쌍을 찾는다.",
    "level": "상",
    "primaryMethod": "$ab=10$인 주사위 순서쌍 $(2,5), (5,2)$의 $2$가지를 $36$으로 나눈다.",
    "decisiveStep": "$k=2$일 때 $ab=40>36$이므로 $ab=10$만 가능함을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DICE_SQRT_PROB",
      "templateKey": null,
      "why": "주사위 눈 제곱근 자연수 확률"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 곱셈·나눗셈 계산 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "곱셈",
      "나눗셈"
    ],
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$3\\sqrt{2} \\times \\sqrt{8} = 3\\sqrt{10}$",
      "$\\sqrt{3} \\times \\sqrt{27} \\div \\frac{\\sqrt{5}}{\\sqrt{3}} = \\frac{9\\sqrt{15}}{5}$",
      "$\\sqrt{\\frac{14}{3}} \\times \\sqrt{\\frac{3}{7}} = 2$",
      "$\\sqrt{42} \\div 2\\sqrt{7} = 2\\sqrt{6}$",
      "$3\\sqrt{15} \\div \\sqrt{5} = 3$"
    ],
    "answer": "②",
    "solution": "① $3\\sqrt{2} \\times \\sqrt{8} = 3\\sqrt{16} = 12$\n② $\\sqrt{3} \\times \\sqrt{27} \\div \\frac{\\sqrt{5}}{\\sqrt{3}} = \\sqrt{81} \\times \\frac{\\sqrt{3}}{\\sqrt{5}} = \\frac{9\\sqrt{3}}{\\sqrt{5}} = \\frac{9\\sqrt{15}}{5}$ (참)\n③ $\\sqrt{\\frac{14}{3} \\times \\frac{3}{7}} = \\sqrt{2}$\n④ $\\sqrt{42} \\div 2\\sqrt{7} = \\frac{\\sqrt{6}}{2}$\n⑤ $3\\sqrt{15} \\div \\sqrt{5} = 3\\sqrt{3}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 곱셈·나눗셈 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수의 나눗셈을 역수 곱셈으로 바꾸어 유리화까지 정확히 계산된 식을 찾는다.",
    "level": "중",
    "primaryMethod": "각 선지의 곱셈과 나눗셈을 수행한다.",
    "decisiveStep": "②에서 $\\sqrt{3}\\times\\sqrt{27}=9$와 역수 곱셈·유리화를 연결하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_OP_TRUE",
      "templateKey": null,
      "why": "근호 곱셈·나눗셈 참인 식 찾기"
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
    "conceptClusterKey": "제곱근을 문자로 나타내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "문자표현"
    ],
    "content": "$\\sqrt{5} = a$, $\\sqrt{6} = b$라 할 때, $\\sqrt{11}$을 $a, b$를 사용하여 바르게 나타낸 것은?",
    "choices": [
      "$a + b$",
      "$a^2 + b^2$",
      "$\\sqrt{a + b}$",
      "$\\sqrt{a^2 + b^2}$",
      "$\\sqrt{ab}$"
    ],
    "answer": "④",
    "solution": "$a^2 = 5$, $b^2 = 6$이므로 $11 = 5 + 6 = a^2 + b^2$이다.\n따라서 $\\sqrt{11} = \\sqrt{a^2 + b^2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문자 치환 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5=a^2, 6=b^2$임을 이용해 $\\sqrt{11}$을 $a, b$로 나타낸다.",
    "level": "하",
    "primaryMethod": "$a^2+b^2=5+6=11$을 근호 안에 대입한다.",
    "decisiveStep": "$\\sqrt{5}+\\sqrt{6}\\neq\\sqrt{11}$에 속지 않고 $\\sqrt{a^2+b^2}$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_TO_VAR_SUM",
      "templateKey": null,
      "why": "제곱근 합의 문자 표현"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "표현 변환",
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
            "term": "거듭제곱"
          }
        ],
        "condition": []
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
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모의 유리화 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "합차공식"
    ],
    "content": "다음 중 분모를 유리화한 것으로 옳지 않은 것은?",
    "choices": [
      "$\\frac{3}{\\sqrt{11}} = \\frac{3\\sqrt{11}}{11}$",
      "$\\frac{4}{\\sqrt{24}} = \\frac{\\sqrt{6}}{3}$",
      "$\\frac{1}{\\sqrt{3} + 1} = \\frac{\\sqrt{3} - 1}{2}$",
      "$\\frac{7}{2\\sqrt{5}} = \\frac{\\sqrt{35}}{10}$",
      "$\\frac{4}{\\sqrt{7} - \\sqrt{3}} = \\sqrt{7} + \\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "① $\\frac{3}{\\sqrt{11}} = \\frac{3\\sqrt{11}}{11}$ (참)\n② $\\frac{4}{\\sqrt{24}} = \\frac{4}{2\\sqrt{6}} = \\frac{2}{\\sqrt{6}} = \\frac{\\sqrt{6}}{3}$ (참)\n③ $\\frac{1}{\\sqrt{3} + 1} = \\frac{\\sqrt{3} - 1}{3 - 1} = \\frac{\\sqrt{3} - 1}{2}$ (참)\n④ $\\frac{7}{2\\sqrt{5}} = \\frac{7\\sqrt{5}}{2 \\times 5} = \\frac{7\\sqrt{5}}{10} \\neq \\frac{\\sqrt{35}}{10}$ (거짓)\n⑤ $\\frac{4}{\\sqrt{7} - \\sqrt{3}} = \\frac{4(\\sqrt{7} + \\sqrt{3})}{7 - 3} = \\sqrt{7} + \\sqrt{3}$ (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단항·이항 분모의 유리화에서 분자 $7$을 근호 안으로 잘못 넣은 오류를 찾는다.",
    "level": "중",
    "primaryMethod": "다섯 분수의 분모를 각각 유리화한다.",
    "decisiveStep": "$7\\sqrt{5} \\neq \\sqrt{35}$임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_ERR",
      "templateKey": null,
      "why": "분모 유리화 오류 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선지 판별",
      "slots": {
        "given": [
          {
            "term": "분모"
          }
        ],
        "goal": [
          {
            "term": "거짓"
          }
        ],
        "method": [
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
    "conceptClusterKey": "근호 혼합식 정리와 계수 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "유리화",
      "계수"
    ],
    "content": "$\\sqrt{48} - 2\\sqrt{24} - \\sqrt{3}\\left(3 - \\frac{6}{\\sqrt{18}}\\right) = a\\sqrt{3} + b\\sqrt{6}$이 성립할 때, $a + b$의 값은? (단, $a, b$는 유리수)",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{48} = 4\\sqrt{3}$, $2\\sqrt{24} = 4\\sqrt{6}$이고\n$\\frac{6}{\\sqrt{18}} = \\frac{6}{3\\sqrt{2}} = \\frac{2}{\\sqrt{2}} = \\sqrt{2}$이므로\n$-\\sqrt{3}\\left(3 - \\frac{6}{\\sqrt{18}}\\right) = -\\sqrt{3}(3 - \\sqrt{2}) = -3\\sqrt{3} + \\sqrt{6}$\n따라서 좌변은 $(4\\sqrt{3} - 4\\sqrt{6}) + (-3\\sqrt{3} + \\sqrt{6}) = \\sqrt{3} - 3\\sqrt{6}$이다.\n$a = 1$, $b = -3$이므로 $a + b = 1 + (-3) = -2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 혼합식 계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{6}{\\sqrt{18}}=\\sqrt{2}$로 정리해 분배하고 동류항 계수를 합한다.",
    "level": "중",
    "primaryMethod": "각 항을 $\\sqrt{3}$과 $\\sqrt{6}$으로 정리해 $a, b$를 구한다.",
    "decisiveStep": "$-\\sqrt{3}\\times(-\\sqrt{2}) = +\\sqrt{6}$으로 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COEFF_SUM",
      "templateKey": null,
      "why": "근호 혼합식 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "계수 구하기",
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
            "term": "유리화"
          },
          {
            "term": "분배법칙"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "다항식 전개 계수 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "계수"
    ],
    "content": "$(x + 3)^2 + (x - 2)(4x + 1)$의 전개식에서 $x^2$의 계수를 $a$, $x$의 계수를 $b$, 상수항을 $c$라 할 때, $a - b + c$의 값은?",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$(x + 3)^2 + (x - 2)(4x + 1) = (x^2 + 6x + 9) + (4x^2 - 7x - 2) = 5x^2 - x + 7$\n따라서 $a = 5$, $b = -1$, $c = 7$이므로\n$a - b + c = 5 - (-1) + 7 = 13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 식을 전개해 동류항을 모은 뒤 $a-b+c$를 계산한다.",
    "level": "중",
    "primaryMethod": "$5x^2-x+7$로 정리해 $a=5, b=-1, c=7$을 구한다.",
    "decisiveStep": "$b = -1$일 때 $a - b + c = 5 - (-1) + 7 = 13$의 부호를 주의하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_COEFF_LIN",
      "templateKey": null,
      "why": "전개식 계수 조합 계산"
    },
    "crossConceptKeys": [],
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
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "전개"
          },
          {
            "term": "동류항"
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
    "conceptClusterKey": "곱셈공식의 변형 식의 값",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식의변형",
      "식의값"
    ],
    "content": "$x + y = 7$, $xy = 6$일 때, $x^2 + y^2$의 값은?",
    "choices": [
      "$25$",
      "$29$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "⑤",
    "solution": "$x^2 + y^2 = (x + y)^2 - 2xy = 7^2 - 2 \\times 6 = 49 - 12 = 37$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x+y)^2-2xy$ 공식에 $7$과 $6$을 대입한다.",
    "level": "하",
    "primaryMethod": "$x^2+y^2=(x+y)^2-2xy$에 대입해 계산한다.",
    "decisiveStep": "$49 - 12 = 37$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SYM_SQ_SUM",
      "templateKey": null,
      "why": "곱셈공식 변형 제곱합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "식의 값",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "무리수 곱이 유리수가 될 조건",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수조건",
      "전개",
      "무리수"
    ],
    "content": "$(\\sqrt{5} - a\\sqrt{2})(\\sqrt{5} - 4\\sqrt{2})$가 유리수가 되도록 하는 유리수 $a$의 값은?",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$(\\sqrt{5} - a\\sqrt{2})(\\sqrt{5} - 4\\sqrt{2}) = 5 - 4\\sqrt{10} - a\\sqrt{10} + 8a = (5 + 8a) - (4 + a)\\sqrt{10}$\n이 식이 유리수가 되려면 $a$가 유리수이므로 $\\sqrt{10}$의 계수가 $0$이어야 한다.\n따라서 $4 + a = 0$이므로 $a = -4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 조건 전개 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙으로 전개한 뒤 $\\sqrt{10}$의 계수를 $0$으로 둔다.",
    "level": "중",
    "primaryMethod": "식을 $(5+8a)-(4+a)\\sqrt{10}$으로 정리해 $4+a=0$을 푼다.",
    "decisiveStep": "$\\sqrt{10}$ 항의 계수 $-(4+a)=0$에서 $a=-4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAD_PROD_RATIONAL",
      "templateKey": null,
      "why": "무리수 곱이 유리수가 될 조건"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미정계수",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "유리수"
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
    "conceptClusterKey": "수의 계산과 곱셈공식",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "수의계산"
    ],
    "content": "$4005 \\times 3995$를 계산하는 데 이용되는 가장 편리한 곱셈공식은?",
    "choices": [
      "$(a + b)^2 = a^2 + 2ab + b^2$",
      "$(a + b)(a - b) = a^2 - b^2$",
      "$(a - b)^2 = a^2 - 2ab + b^2$",
      "$(x + a)(x + b) = x^2 + (a + b)x + ab$",
      "$(ax + b)(cx + d) = acx^2 + (ad + bc)x + bd$"
    ],
    "answer": "②",
    "solution": "$4005 \\times 3995 = (4000 + 5)(4000 - 5)$이므로 합차공식 $(a + b)(a - b) = a^2 - b^2$을 이용하는 것이 가장 편리하다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 선택 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 구조 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4000\\pm 5$ 형태로 변형해 합차공식을 연결한다.",
    "level": "하",
    "primaryMethod": "$4005\\times 3995=(4000+5)(4000-5)$로 고쳐 알맞은 공식을 고른다.",
    "decisiveStep": "합과 차의 곱 형태임을 확인해 ②를 선택하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_FORMULA_SELECT",
      "templateKey": null,
      "why": "수의 계산 곱셈공식 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "선택형",
      "slots": {
        "given": [
          {
            "term": "수의계산"
          }
        ],
        "goal": [
          {
            "term": "곱셈공식"
          }
        ],
        "method": [
          {
            "term": "식변형"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "합차공식 연쇄 전개",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "전개",
      "지수"
    ],
    "content": "다음 식에서 $\\square$ 안에 알맞은 수는?\n$$(x - 1)(x + 1)(x^2 + 1)(x^4 + 1)(x^8 + 1)(x^{16} + 1) = x^{\\square} - 1$$",
    "choices": [
      "$16$",
      "$24$",
      "$32$",
      "$48$",
      "$64$"
    ],
    "answer": "③",
    "solution": "앞에서부터 차례로 합차공식을 적용하면\n$(x - 1)(x + 1) = x^2 - 1$\n$(x^2 - 1)(x^2 + 1) = x^4 - 1$\n$(x^4 - 1)(x^4 + 1) = x^8 - 1$\n$(x^8 - 1)(x^8 + 1) = x^{16} - 1$\n$(x^{16} - 1)(x^{16} + 1) = x^{32} - 1$\n따라서 $\\square$ 안에 알맞은 수는 $32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식 연쇄 전개 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식을 5단계 연속 적용해 마지막 지수를 구한다.",
    "level": "중",
    "primaryMethod": "$(x^{16}-1)(x^{16}+1)$까지 차례로 전개한다.",
    "decisiveStep": "마지막 항 $x^{16}+1$까지 곱해 지수가 $32$가 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CHAIN_DIFF_SQ",
      "templateKey": null,
      "why": "합차공식 연쇄 전개 지수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "연쇄 전개",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "지수"
          }
        ],
        "method": [
          {
            "term": "합차공식"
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
    "conceptClusterKey": "특정 일차식을 인수로 갖지 않는 식",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "인수"
    ],
    "content": "다음 중 $x - 5$를 인수로 갖지 않는 것은?",
    "choices": [
      "$2x^2 - 10x + 25$",
      "$x^2 - 5x$",
      "$x^2 - 25$",
      "$x^2y - 5xy$",
      "$x^2 - 10x + 25$"
    ],
    "answer": "①",
    "solution": "① $2x^2 - 10x + 25$는 $x - 5$를 인수로 갖지 않는다.\n② $x^2 - 5x = x(x - 5)$\n③ $x^2 - 25 = (x + 5)(x - 5)$\n④ $x^2y - 5xy = xy(x - 5)$\n⑤ $x^2 - 10x + 25 = (x - 5)^2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 식을 인수분해하여 $x-5$가 포함되지 않은 식을 찾는다.",
    "level": "중",
    "primaryMethod": "공통인수·합차공식·완전제곱식으로 인수분해해 $x-5$ 여부를 확인한다.",
    "decisiveStep": "$2x^2-10x+25$는 완전제곱식도 아니고 $x-5$로 나누어떨어지지도 않음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FAC_NOT_FACTOR",
      "templateKey": null,
      "why": "특정 인수를 갖지 않는 식 찾기"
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
            "term": "인수"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "범위 조건 하의 완전제곱식 제곱근 정리",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "제곱근",
      "부호판별"
    ],
    "content": "$3 < x < 7$일 때, $\\sqrt{x^2 - 14x + 49} - \\sqrt{x^2 - 6x + 9}$를 간단히 하면?",
    "choices": [
      "$-2x + 4$",
      "$-4$",
      "$4$",
      "$-2x + 10$",
      "$2x - 10$"
    ],
    "answer": "④",
    "solution": "$x^2 - 14x + 49 = (x - 7)^2$, $x^2 - 6x + 9 = (x - 3)^2$이다.\n$3 < x < 7$이므로 $x - 7 < 0$, $x - 3 > 0$이다.\n따라서 $\\sqrt{(x - 7)^2} = -(x - 7) = -x + 7$, $\\sqrt{(x - 3)^2} = x - 3$이므로\n$(-x + 7) - (x - 3) = -2x + 10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 식 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 부호 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식을 완전제곱식으로 고치고 $3<x<7$에서 부호를 판정해 뺀다.",
    "level": "상",
    "primaryMethod": "$(x-7)^2$과 $(x-3)^2$의 부호를 판단해 근호를 벗긴다.",
    "decisiveStep": "$(-x+7)-(x-3) = -2x+10$의 부호를 정확히 계산하는 단계.",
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
    "conceptClusterKey": "완전제곱식이 될 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "전개",
      "상수항"
    ],
    "content": "$(4x + 3)(4x - 7) + k$가 완전제곱식이 되도록 하는 상수 $k$의 값은?",
    "choices": [
      "$16$",
      "$25$",
      "$36$",
      "$49$",
      "$100$"
    ],
    "answer": "②",
    "solution": "$(4x + 3)(4x - 7) + k = 16x^2 - 16x - 21 + k$\n$= (4x)^2 - 2 \\cdot (4x) \\cdot 2 + (-21 + k)$\n이 식이 완전제곱식이 되려면 $-21 + k = 2^2 = 4$이어야 하므로\n$k = 25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$16x^2-16x+(-21+k)=(4x-2)^2$이 되도록 $k$를 구한다.",
    "level": "중",
    "primaryMethod": "식을 전개한 뒤 $(4x-2)^2$의 상수항 $4$와 $-21+k$를 같게 둔다.",
    "decisiveStep": "$-21 + k = 4$에서 $k = 25$를 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_K",
      "templateKey": null,
      "why": "완전제곱식 조건 상수 구하기"
    },
    "crossConceptKeys": [
      "CC_POLY_MULT"
    ],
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
            "term": "상수"
          }
        ],
        "method": [
          {
            "term": "전개"
          },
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차공식을 이용한 큰 수의 약수 판별",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "약수",
      "인수분해"
    ],
    "content": "다음 중 $2^{12} - 1$의 약수가 아닌 것은?",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$13$",
      "$17$"
    ],
    "answer": "⑤",
    "solution": "합차공식을 반복 적용하여 $2^{12} - 1$을 인수분해하면\n$2^{12} - 1 = (2^6 + 1)(2^6 - 1) = 65 \\times (2^3 + 1)(2^3 - 1) = 65 \\times 9 \\times 7$\n$= (5 \\times 13) \\times 3^2 \\times 7 = 3^2 \\times 5 \\times 7 \\times 13$\n따라서 $5, 7, 9, 13$은 모두 $2^{12} - 1$의 약수이고, $17$은 약수가 아니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 인수분해 약수 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2^{12}-1$을 합차공식으로 소인수분해해 약수가 아닌 소수를 찾는다.",
    "level": "상",
    "primaryMethod": "$2^{12}-1=(2^6+1)(2^3+1)(2^3-1)$로 분해한 뒤 소인수분해한다.",
    "decisiveStep": "$65=5\\times 13$까지 소인수분해하여 $17$이 포함되지 않음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POWER_DIFF_DIVISOR",
      "templateKey": null,
      "why": "거듭제곱 차의 약수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "약수 판별",
      "slots": {
        "given": [
          {
            "term": "수의계산"
          }
        ],
        "goal": [
          {
            "term": "약수"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          },
          {
            "term": "소인수분해"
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
    "points": 2,
    "score": 2,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 성질 오류 교정",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "오류교정"
    ],
    "content": "[서술형 1]\n다음 세 학생 중 제곱근의 성질에 대하여 잘못 말한 학생을 찾고, 그 내용을 바르게 고치시오. [2점]\n\n· 지수: $(-3)^2 = 9$이니까 $\\sqrt{(-3)^2} = \\sqrt{9} = 3$이야.\n· 태민: $(-6)^2 = 36$이니까 $\\sqrt{36} = \\sqrt{(-6)^2} = -6$이야.\n· 하은: $3 > \\frac{1}{3}$이니까 $\\sqrt{3} > \\sqrt{\\frac{1}{3}}$이야.",
    "choices": [],
    "answer": "태민; \\sqrt{36} = 6",
    "solution": "잘못 말한 학생은 태민이다.\n$\\sqrt{36} = \\sqrt{(-6)^2} = |-6| = 6$이므로 $\\sqrt{36} = 6$으로 바르게 고쳐야 한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "학생 설명 오류 교정 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "문장 교정만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{a^2}$은 항상 $0$ 이상임을 근거로 잘못된 설명을 고친다.",
    "level": "하",
    "primaryMethod": "음수의 제곱에 근호를 씌우면 양수가 됨을 이용해 태민의 오류를 교정한다.",
    "decisiveStep": "$\\sqrt{(-6)^2} = 6$임을 명확히 고치는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_ERR_FIX",
      "templateKey": null,
      "why": "제곱근 성질 오류 교정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "오류 교정",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "교정"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 근삿값 덧셈",
    "category": "제곱근과 실수",
    "tags": [
      "근사값",
      "반올림",
      "소수점"
    ],
    "content": "[서술형 2]\n$\\sqrt{2.9} \\fallingdotseq 1.703$, $\\sqrt{29} \\fallingdotseq 5.385$일 때, 주어진 근삿값을 이용하여 $\\sqrt{290} + \\sqrt{0.29}$의 값을 구하는 과정과 답을 쓰시오. (단, 소수 셋째 자리에서 반올림하여라.) [5점]",
    "choices": [],
    "answer": "$17.57$",
    "solution": "$\\sqrt{290} = \\sqrt{2.9 \\times 10^2} = 10\\sqrt{2.9} \\fallingdotseq 10 \\times 1.703 = 17.03$\n$\\sqrt{0.29} = \\sqrt{\\frac{29}{10^2}} = \\frac{\\sqrt{29}}{10} \\fallingdotseq \\frac{5.385}{10} = 0.5385$\n따라서 $\\sqrt{290} + \\sqrt{0.29} \\fallingdotseq 17.03 + 0.5385 = 17.5685$이고,\n소수 셋째 자리에서 반올림하면 $17.57$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 근사값 계산 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$10\\sqrt{2.9}$와 $\\frac{\\sqrt{29}}{10}$으로 변형해 더한 뒤 소수 셋째 자리에서 반올림한다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{290}=10\\sqrt{2.9}$, $\\sqrt{0.29}=0.1\\sqrt{29}$를 이용해 합산한다.",
    "decisiveStep": "$17.5685$를 소수 셋째 자리($8$)에서 반올림해 $17.57$을 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_APPROX_ADD_ROUND",
      "templateKey": null,
      "why": "제곱근 근사값 덧셈과 반올림"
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
    "conceptClusterKey": "근호 덧셈·뺄셈 정리와 계수 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "동류항",
      "계수"
    ],
    "content": "[서술형 3]\n$2\\sqrt{27} + \\sqrt{50} - \\sqrt{75} - \\sqrt{32} = a\\sqrt{2} + b\\sqrt{3}$일 때, $a + b$의 값을 구하는 과정과 답을 쓰시오. (단, $a, b$는 유리수) [5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$2\\sqrt{27} = 6\\sqrt{3}$, $\\sqrt{50} = 5\\sqrt{2}$, $\\sqrt{75} = 5\\sqrt{3}$, $\\sqrt{32} = 4\\sqrt{2}$이므로\n$2\\sqrt{27} + \\sqrt{50} - \\sqrt{75} - \\sqrt{32} = (5\\sqrt{2} - 4\\sqrt{2}) + (6\\sqrt{3} - 5\\sqrt{3}) = \\sqrt{2} + \\sqrt{3}$\n$a, b$가 유리수이므로 $a = 1$, $b = 1$이다. 따라서 $a + b = 1 + 1 = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 덧셈·뺄셈 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 항을 각각 기약 근호로 정리해 $\\sqrt{2}$와 $\\sqrt{3}$의 계수를 더한다.",
    "level": "중",
    "primaryMethod": "동류항끼리 묶어 $a=1, b=1$을 구한다.",
    "decisiveStep": "$6\\sqrt{3}-5\\sqrt{3}=\\sqrt{3}$과 $5\\sqrt{2}-4\\sqrt{2}=\\sqrt{2}$를 구해 $a+b=2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COEFF_SUM",
      "templateKey": null,
      "why": "근호 덧셈·뺄셈 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RATIONAL"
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
            "term": "합"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "원기둥 전개도와 부피의 근호 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "원기둥",
      "전개도",
      "부피",
      "제곱근"
    ],
    "content": "[서술형 4]\n어느 원기둥의 전개도에서 옆면 직사각형의 가로의 길이(밑면인 원의 둘레)는 $8\\sqrt{2}\\pi\\text{ cm}$이고, 세로의 길이(원기둥의 높이)는 $5\\sqrt{3}\\text{ cm}$이다. 이 원기둥의 부피를 구하는 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$160\\sqrt{3}\\pi\\text{ cm}^3$",
    "solution": "밑면인 원의 반지름의 길이를 $r\\text{ cm}$라 하면 원의 둘레가 $8\\sqrt{2}\\pi\\text{ cm}$이므로\n$2\\pi r = 8\\sqrt{2}\\pi \\implies r = 4\\sqrt{2}\\text{ cm}$\n원기둥의 높이는 $h = 5\\sqrt{3}\\text{ cm}$이므로 구하는 부피는\n$\\pi r^2 h = \\pi \\times (4\\sqrt{2})^2 \\times 5\\sqrt{3} = 32\\pi \\times 5\\sqrt{3} = 160\\sqrt{3}\\pi\\text{ cm}^3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치수가 발문에 명확히 주어져 별도 도형 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑면 둘레에서 반지름 $4\\sqrt{2}$를 구한 뒤 $(4\\sqrt{2})^2\\pi\\times 5\\sqrt{3}$으로 부피를 계산한다.",
    "level": "상",
    "primaryMethod": "$2\\pi r = 8\\sqrt{2}\\pi$에서 $r=4\\sqrt{2}$를 구하고 부피 공식 $\\pi r^2 h$에 대입한다.",
    "decisiveStep": "$(4\\sqrt{2})^2 = 32$를 정확히 계산해 $160\\sqrt{3}\\pi\\text{ cm}^3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CYLINDER_VOL_RAD",
      "templateKey": null,
      "why": "원기둥 전개도와 부피 근호 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "원기둥"
          },
          {
            "term": "전개도"
          }
        ],
        "goal": [
          {
            "term": "부피"
          }
        ],
        "method": [
          {
            "term": "곱셈"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 3,
    "score": 3,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈공식을 이용한 수의 제곱 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "수의계산"
    ],
    "content": "[서술형 5]\n곱셈공식을 이용하여 $98^2$의 값을 구하는 과정과 답을 쓰시오. [3점]",
    "choices": [],
    "answer": "$9604$",
    "solution": "$98^2 = (100 - 2)^2 = 100^2 - 2 \\times 100 \\times 2 + 2^2 = 10000 - 400 + 4 = 9604$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 수 계산 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$98=100-2$로 고쳐 $(a-b)^2$ 공식을 적용한다.",
    "level": "하",
    "primaryMethod": "$(100-2)^2$을 전개해 계산한다.",
    "decisiveStep": "$10000 - 400 + 4 = 9604$를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_SQ_CALC",
      "templateKey": null,
      "why": "곱셈공식 이용 수의 제곱 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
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
            "term": "곱셈공식"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  }
];
