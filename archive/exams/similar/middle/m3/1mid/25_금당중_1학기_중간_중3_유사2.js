/* 2025학년도 금당중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "25_금당중_1학기_중간_중3_유사2";
window.examDisplayTitle = "25_금당중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "25_금당중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/25_금당중_1학기_중간_중3_기출.js",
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻과 기호",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "양의제곱근",
      "기호"
    ],
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$100$의 제곱근은 $10$이다.",
      "$\\sqrt{(-8)^2} = -8$이다.",
      "$\\sqrt{81}$의 제곱근은 $\\pm 9$이다.",
      "제곱근 $13$은 $\\sqrt{13}$이다.",
      "$(-9)^2$의 제곱근은 $\\pm 3$이다."
    ],
    "answer": "④",
    "solution": "① $100$의 제곱근은 $\\pm 10$이다.\n② $\\sqrt{(-8)^2} = \\sqrt{64} = 8$이다.\n③ $\\sqrt{81} = 9$이므로 $\\sqrt{81}$의 제곱근은 $9$의 제곱근인 $\\pm 3$이다.\n④ 제곱근 $13$은 $13$의 양의 제곱근이므로 $\\sqrt{13}$이다.\n⑤ $(-9)^2 = 81$이므로 $81$의 제곱근은 $\\pm 9$이다.",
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
    "difficultyReason": "제곱근의 정의와 기호 $\\sqrt{a}$의 구분을 확인한다.",
    "level": "하",
    "primaryMethod": "각 선지의 문장이 양의 제곱근인지 두 제곱근인지 판별한다.",
    "decisiveStep": "'제곱근 $13$'이 $\\sqrt{13}$을 뜻함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF",
      "templateKey": null,
      "why": "제곱근의 뜻 판별"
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
    "conceptClusterKey": "제곱근의 성질 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "성질",
      "부호"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$(-\\sqrt{12})^2 = -12$",
      "$\\sqrt{9^2} = 9$",
      "$-(\\sqrt{15})^2 = -15$",
      "$\\sqrt{(-11)^2} = 11$",
      "$\\sqrt{64} = 8$"
    ],
    "answer": "①",
    "solution": "① $(-\\sqrt{12})^2 = 12$이므로 $-12$가 아니다. (거짓)\n② $\\sqrt{9^2} = 9$ (참)\n③ $-(\\sqrt{15})^2 = -15$ (참)\n④ $\\sqrt{(-11)^2} = |-11| = 11$ (참)\n⑤ $\\sqrt{64} = 8$ (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 성질 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(-\\sqrt{a})^2 = a$와 $-(\\sqrt{a})^2 = -a$의 부호 차이를 구분한다.",
    "level": "하",
    "primaryMethod": "괄호 밖의 제곱과 음수 부호의 위치를 확인한다.",
    "decisiveStep": "$(-\\sqrt{12})^2 = (-1)^2(\\sqrt{12})^2 = 12$임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SIGN",
      "templateKey": null,
      "why": "제곱근 부호 성질 판별"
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
    "conceptClusterKey": "무리수의 판별",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "유리수",
      "순환소수"
    ],
    "content": "다음 <보기> 중에서 무리수로 나타내어지는 것의 개수는?\n\n<b><보기></b>\n$$\\sqrt{\\frac{9}{49}},\\quad 3\\pi,\\quad \\sqrt{36},\\quad 0.2\\dot{4},\\quad \\sqrt{15},\\quad 4-\\sqrt{2},\\quad \\sqrt{0.1},\\quad \\sqrt{0.4}$$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{\\frac{9}{49}} = \\frac{3}{7}$ (유리수)\n$3\\pi$ (무리수)\n$\\sqrt{36} = 6$ (유리수)\n$0.2\\dot{4} = \\frac{22}{90} = \\frac{11}{45}$ (유리수)\n$\\sqrt{15}$ (무리수)\n$4 - \\sqrt{2}$ (무리수)\n$\\sqrt{0.1} = \\sqrt{\\frac{1}{10}}$ (무리수)\n$\\sqrt{0.4} = \\sqrt{\\frac{4}{10}}$ (무리수)\n따라서 무리수는 $3\\pi, \\sqrt{15}, 4-\\sqrt{2}, \\sqrt{0.1}, \\sqrt{0.4}$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 수의 분류만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호를 없앨 수 있는 유리수와 순환소수를 가려내어 무리수를 센다.",
    "level": "하",
    "primaryMethod": "소수·분수의 제곱근이 유리수인지 무리수인지 확인한다.",
    "decisiveStep": "$\\sqrt{0.1}$과 $\\sqrt{0.4}$는 분모가 $10$이므로 근호를 벗길 수 없음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "근호 안의 뺄셈과 자연수 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "자연수",
      "완전제곱수"
    ],
    "content": "$\\sqrt{35 - n}$이 자연수가 되도록 하는 자연수 $n$의 값 중 가장 작은 자연수를 $A$, 가장 큰 자연수를 $B$라 할 때, $B - A$의 값은?",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{35 - n}$이 자연수가 되려면 $35 - n$은 $35$보다 작은 자연수의 제곱이어야 한다.\n따라서 $35 - n \\in \\{1, 4, 9, 16, 25\\}$이다.\n$n$이 가장 작을 때는 $35 - n = 25$일 때이므로 $A = 10$이고,\n$n$이 가장 클 때는 $35 - n = 1$일 때이므로 $B = 34$이다.\n따라서 $B - A = 34 - 10 = 24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱수 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$35-n$이 취할 수 있는 제곱수의 최댓값과 최솟값에서 $A, B$를 구해 차를 계산한다.",
    "level": "중",
    "primaryMethod": "$35-n \\in \\{1, 4, 9, 16, 25\\}$에서 최소 $n$과 최대 $n$을 구한다.",
    "decisiveStep": "$35-n=25$일 때 $n$이 최소($A=10$), $35-n=1$일 때 $n$이 최대($B=34$)임을 연결하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SUB_MAXMIN",
      "templateKey": null,
      "why": "제곱근이 자연수가 되는 최대·최소 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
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
    "conceptClusterKey": "수직선 위 원과 두 교점의 차",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스정리",
      "원",
      "무리수"
    ],
    "content": "다음 그림과 같이 한 눈금의 길이가 $1$인 모눈종이 위에 수직선과 직각삼각형 $ABC$를 그리고, 점 $A(-1)$을 중심으로 하고 $\\overline{AC}$를 반지름으로 하는 원을 그렸다. 직각삼각형 $ABC$의 밑변 $\\overline{AB} = 3$, 높이 $\\overline{BC} = 2$이고 원이 수직선과 만나는 두 점을 각각 $P$(오른쪽), $Q$(왼쪽)라 할 때, $P - Q$의 값은?",
    "choices": [
      "$-2\\sqrt{13}$",
      "$2\\sqrt{13}$",
      "$3\\sqrt{13}$",
      "$4\\sqrt{13}$",
      "$6\\sqrt{13}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $ABC$에서 피타고라스 정리에 의해\n$\\overline{AC} = \\sqrt{3^2 + 2^2} = \\sqrt{13}$이다.\n점 $A(-1)$을 중심으로 반지름 $\\sqrt{13}$인 원을 그렸으므로\n$P = -1 + \\sqrt{13}$, $Q = -1 - \\sqrt{13}$이다.\n따라서 $P - Q = (-1 + \\sqrt{13}) - (-1 - \\sqrt{13}) = 2\\sqrt{13}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "모눈종이 위 수직선, 직각삼각형 ABC(밑변 3, 높이 2) 및 A(-1) 중심 원의 두 교점 P, Q 작도",
      "spec": "한 눈금 1인 모눈종이 위 수직선에 A(-1), B(2), C(2, 2)인 직각삼각형 ABC를 그리고, A를 중심으로 반지름 AC인 원이 수직선과 만나는 오른쪽 점 P, 왼쪽 점 Q를 표시. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "빗변 AC=√13 및 P, Q 좌표 표기",
      "spec": "도형에 AC=√13, P=-1+√13, Q=-1-√13 표기. 면 채움 없음."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변 $\\sqrt{13}$을 반지름으로 하는 원의 두 교점 좌표를 구한 뒤 차를 계산한다.",
    "level": "중",
    "primaryMethod": "피타고라스 정리로 $\\overline{AC}=\\sqrt{13}$을 구해 $P, Q$의 좌표를 표현한다.",
    "decisiveStep": "$P - Q$가 원의 지름 $2\\sqrt{13}$과 같음을 계산으로 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CIRCLE_LINE_DIFF",
      "templateKey": null,
      "why": "수직선 위 원의 두 교점 차"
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
          },
          {
            "term": "원"
          }
        ],
        "goal": [
          {
            "term": "차"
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
    "image": "assets/images/25_금당중_1학기_중간_중3_유사2/q05-problem.svg",
    "imageAlt": "수직선 위의 A는 -1이고 밑변 AB는 3, 세로 BC는 2이다. A를 중심으로 C를 지나는 원은 수직선에서 오른쪽 P와 왼쪽 Q를 만난다. P, Q와 빗변의 수치는 표시하지 않았다."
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
    "conceptClusterKey": "두 실수의 대소비교 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수",
      "대소비교",
      "부등호"
    ],
    "content": "다음 중 두 실수의 대소 관계가 옳지 않은 것은?",
    "choices": [
      "$\\sqrt{5} + 2 < \\sqrt{7} + 2$",
      "$6 - \\sqrt{5} > 3 - \\sqrt{5}$",
      "$\\sqrt{14} - 1 > 2$",
      "$\\sqrt{6} + 3 < 3 + \\sqrt{5}$",
      "$\\sqrt{10} - 4 < \\sqrt{11} - 4$"
    ],
    "answer": "④",
    "solution": "① $\\sqrt{5} < \\sqrt{7}$이므로 $\\sqrt{5} + 2 < \\sqrt{7} + 2$ (참)\n② $6 > 3$이므로 $6 - \\sqrt{5} > 3 - \\sqrt{5}$ (참)\n③ $\\sqrt{14} > \\sqrt{9} = 3$이므로 $\\sqrt{14} - 1 > 2$ (참)\n④ $\\sqrt{6} > \\sqrt{5}$이므로 $\\sqrt{6} + 3 > 3 + \\sqrt{5}$ (거짓)\n⑤ $\\sqrt{10} < \\sqrt{11}$이므로 $\\sqrt{10} - 4 < \\sqrt{11} - 4$ (참)",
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
    "difficultyReason": "공통 항을 소거해 두 실수의 대소 관계 오류를 찾는다.",
    "level": "하",
    "primaryMethod": "각 부등식에서 양변의 같은 수를 지워 근호 크기만 비교한다.",
    "decisiveStep": "양변에서 $3$을 뺀 뒤 $\\sqrt{6} > \\sqrt{5}$이므로 ④가 거짓임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_INEQ_ERR",
      "templateKey": null,
      "why": "실수 대소비교 오류 판별"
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
            "term": "거짓"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모의 유리화 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리화",
      "분모"
    ],
    "content": "다음 중 분모를 유리화한 것으로 옳지 않은 것은?",
    "choices": [
      "$\\frac{1}{\\sqrt{7}} = \\frac{\\sqrt{7}}{7}$",
      "$\\frac{6}{\\sqrt{18}} = \\frac{1}{3}$",
      "$\\frac{\\sqrt{3}}{4\\sqrt{2}} = \\frac{\\sqrt{6}}{8}$",
      "$\\frac{5}{\\sqrt{50}} = \\frac{\\sqrt{2}}{2}$",
      "$\\frac{10}{\\sqrt{5}} = 2\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "① $\\frac{1}{\\sqrt{7}} = \\frac{\\sqrt{7}}{7}$ (참)\n② $\\frac{6}{\\sqrt{18}} = \\frac{6}{3\\sqrt{2}} = \\frac{2}{\\sqrt{2}} = \\sqrt{2} \\neq \\frac{1}{3}$ (거짓)\n③ $\\frac{\\sqrt{3}}{4\\sqrt{2}} = \\frac{\\sqrt{6}}{8}$ (참)\n④ $\\frac{5}{\\sqrt{50}} = \\frac{5}{5\\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$ (참)\n⑤ $\\frac{10}{\\sqrt{5}} = \\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}$ (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 근호를 간단히 한 뒤 유리화하여 잘못된 결과를 고른다.",
    "level": "하",
    "primaryMethod": "분모의 $\\sqrt{a^2b}$를 $a\\sqrt{b}$로 정리한 뒤 유리화한다.",
    "decisiveStep": "$\\frac{6}{\\sqrt{18}}=\\frac{6}{3\\sqrt{2}}=\\sqrt{2}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_ERR",
      "templateKey": null,
      "why": "분모 유리화 오류 판별"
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
    "conceptClusterKey": "근호 곱셈·나눗셈 크기 비교",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "곱셈",
      "나눗셈",
      "대소비교"
    ],
    "content": "다음 중 계산 결과가 가장 큰 것은?",
    "choices": [
      "$\\sqrt{2} \\times \\sqrt{6}$",
      "$\\sqrt{54} \\div \\sqrt{6}$",
      "$\\sqrt{5} \\times \\sqrt{6}$",
      "$3\\sqrt{6} \\div \\sqrt{3}$",
      "$\\sqrt{7} \\times \\frac{4}{\\sqrt{7}}$"
    ],
    "answer": "③",
    "solution": "① $\\sqrt{2} \\times \\sqrt{6} = \\sqrt{12}$\n② $\\sqrt{54} \\div \\sqrt{6} = \\sqrt{9}$\n③ $\\sqrt{5} \\times \\sqrt{6} = \\sqrt{30}$\n④ $3\\sqrt{6} \\div \\sqrt{3} = 3\\sqrt{2} = \\sqrt{18}$\n⑤ $\\sqrt{7} \\times \\frac{4}{\\sqrt{7}} = 4 = \\sqrt{16}$\n따라서 가장 큰 것은 ③ $\\sqrt{30}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 곱셈·나눗셈 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근호 안의 수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식의 결과를 $\\sqrt{k}$ 형태로 통일하여 가장 큰 수를 찾는다.",
    "level": "하",
    "primaryMethod": "모든 계산 결과를 하나의 근호 안으로 넣어 크기를 비교한다.",
    "decisiveStep": "$3\\sqrt{2}=\\sqrt{18}$과 $4=\\sqrt{16}$을 $\\sqrt{30}$과 비교하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MAX",
      "templateKey": null,
      "why": "근호 곱셈·나눗셈 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "대소 비교",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "최댓값"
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
    "conceptClusterKey": "근호 안팎 변형과 제곱근 값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "근호변형"
    ],
    "content": "$\\sqrt{48} = a\\sqrt{3}$, $6\\sqrt{2} = \\sqrt{b}$일 때, $\\sqrt{\\frac{b}{a}}$의 값은?",
    "choices": [
      "$2\\sqrt{2}$",
      "$3$",
      "$3\\sqrt{2}$",
      "$2\\sqrt{5}$",
      "$3\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{48} = \\sqrt{16 \\times 3} = 4\\sqrt{3}$이므로 $a = 4$이다.\n$6\\sqrt{2} = \\sqrt{36 \\times 2} = \\sqrt{72}$이므로 $b = 72$이다.\n따라서 $\\sqrt{\\frac{b}{a}} = \\sqrt{\\frac{72}{4}} = \\sqrt{18} = 3\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 변형 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 밖으로 꺼내기와 안으로 넣기를 각각 적용해 $a, b$를 구하고 $\\sqrt{b/a}$를 계산한다.",
    "level": "하",
    "primaryMethod": "$a=4, b=72$를 구해 $\\sqrt{72/4}$를 간단히 한다.",
    "decisiveStep": "$\\sqrt{18} = 3\\sqrt{2}$로 기약 근호 형태로 정리하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_AB_RATIO",
      "templateKey": null,
      "why": "근호 안팎 변형과 비율"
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
    "conceptClusterKey": "제곱근 정수부분 함수의 구간 합",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "수열의합",
      "제곱근"
    ],
    "content": "자연수 $x$에 대하여 $\\sqrt{x}$ 이하의 자연수의 개수를 $f(x)$라 할 때, $f(5) + f(6) + \\cdots + f(21)$의 값은?",
    "choices": [
      "$53$",
      "$54$",
      "$55$",
      "$56$",
      "$57$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{x}$ 이하의 자연수의 개수 $f(x)$는 $\\sqrt{x}$의 정수부분과 같다.\n구간별로 $f(x)$의 값을 나누면\n① $5 \\le x \\le 8$ ($4$개): $2 < \\sqrt{x} < 3$이므로 $f(x) = 2 \\implies 2 \\times 4 = 8$\n② $9 \\le x \\le 15$ ($7$개): $3 \\le \\sqrt{x} < 4$이므로 $f(x) = 3 \\implies 3 \\times 7 = 21$\n③ $16 \\le x \\le 21$ ($6$개): $4 \\le \\sqrt{x} < 5$이므로 $f(x) = 4 \\implies 4 \\times 6 = 24$\n따라서 구하는 합은 $8 + 21 + 24 = 53$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱수 구간별 정수부분 합 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 분할 합산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=5$부터 $21$까지 제곱수 $9, 16$을 경계로 구간을 나누어 항의 개수를 정확히 곱해 더한다.",
    "level": "상",
    "primaryMethod": "제곱수 $4, 9, 16, 25$를 경계로 각 구간에 속한 자연수 개수를 세어 합산한다.",
    "decisiveStep": "시작점이 $1$이 아닌 $5$임을 반영해 첫 구간 항 수를 $4$개($5,6,7,8$)로 정확히 세는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "무리수와 실수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FLOOR_SQRT_SUM",
      "templateKey": null,
      "why": "제곱근 정수부분 구간 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "합산형",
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
            "term": "구간분할"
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
    "conceptClusterKey": "근호 혼합 덧셈·유리화·곱셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "유리화",
      "혼합계산"
    ],
    "content": "$\\sqrt{75} + \\frac{7}{\\sqrt{7}} + \\sqrt{2} \\times \\sqrt{6}$을 계산하면?",
    "choices": [
      "$7\\sqrt{3} + \\sqrt{7}$",
      "$5\\sqrt{3} + 2\\sqrt{7}$",
      "$6\\sqrt{3} + \\sqrt{7}$",
      "$7\\sqrt{3} + 7\\sqrt{7}$",
      "$8\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{75} = 5\\sqrt{3}$\n$\\frac{7}{\\sqrt{7}} = \\frac{7\\sqrt{7}}{7} = \\sqrt{7}$\n$\\sqrt{2} \\times \\sqrt{6} = \\sqrt{12} = 2\\sqrt{3}$\n따라서 구하는 식은\n$5\\sqrt{3} + \\sqrt{7} + 2\\sqrt{3} = 7\\sqrt{3} + \\sqrt{7}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 혼합계산 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 항을 간단히 하고 유리화한 뒤 $\\sqrt{3}$ 동류항끼리 더한다.",
    "level": "하",
    "primaryMethod": "세 항을 각각 간단히 하여 동류항을 모은다.",
    "decisiveStep": "$\\sqrt{2}\\times\\sqrt{6}=2\\sqrt{3}$과 $5\\sqrt{3}$을 더해 $7\\sqrt{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ADD_MIX",
      "templateKey": null,
      "why": "근호 혼합계산"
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
            "term": "유리화"
          },
          {
            "term": "덧셈"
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
    "conceptClusterKey": "근호 분배법칙 전개",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "분배법칙",
      "동류항"
    ],
    "content": "$\\sqrt{3}(\\sqrt{7} + 5) - \\sqrt{7}(3\\sqrt{3} - \\sqrt{21})$을 계산하면?",
    "choices": [
      "$10\\sqrt{3} - 2\\sqrt{21}$",
      "$12\\sqrt{3} - 2\\sqrt{21}$",
      "$12\\sqrt{3} + 2\\sqrt{21}$",
      "$-2\\sqrt{3} - 2\\sqrt{21}$",
      "$12\\sqrt{3} - 4\\sqrt{21}$"
    ],
    "answer": "②",
    "solution": "분배법칙으로 괄호를 풀면\n$\\sqrt{3}(\\sqrt{7} + 5) - \\sqrt{7}(3\\sqrt{3} - \\sqrt{21})$\n$= \\sqrt{21} + 5\\sqrt{3} - 3\\sqrt{21} + \\sqrt{147}$\n$= \\sqrt{21} + 5\\sqrt{3} - 3\\sqrt{21} + 7\\sqrt{3}$\n$= 12\\sqrt{3} - 2\\sqrt{21}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "분배법칙 전개 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙 전개 시 $-\\sqrt{7} \\times (-\\sqrt{21}) = +7\\sqrt{3}$의 부호와 근호 정리를 정확히 처리한다.",
    "level": "중",
    "primaryMethod": "괄호를 전개해 $\\sqrt{21}$과 $\\sqrt{3}$ 동류항을 각각 정리한다.",
    "decisiveStep": "$-\\sqrt{7} \\times (-\\sqrt{21}) = +7\\sqrt{3}$으로 부호와 제곱수를 추출하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_DIST",
      "templateKey": null,
      "why": "근호 분배법칙 전개"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 혼합식과 유리수 계수 비교",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근",
      "유리화",
      "계수"
    ],
    "content": "$\\sqrt{128} + 2\\sqrt{24} - \\sqrt{2}\\left(3 + \\frac{12}{\\sqrt{12}}\\right) = a\\sqrt{2} + b\\sqrt{6}$이 성립할 때, $a - b$의 값은? (단, $a, b$는 유리수)",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{128} = 8\\sqrt{2}$, $2\\sqrt{24} = 4\\sqrt{6}$이고\n$\\frac{12}{\\sqrt{12}} = \\frac{12}{2\\sqrt{3}} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$이므로\n$-\\sqrt{2}\\left(3 + \\frac{12}{\\sqrt{12}}\\right) = -\\sqrt{2}(3 + 2\\sqrt{3}) = -3\\sqrt{2} - 2\\sqrt{6}$이다.\n따라서 좌변은 $(8\\sqrt{2} + 4\\sqrt{6}) + (-3\\sqrt{2} - 2\\sqrt{6}) = 5\\sqrt{2} + 2\\sqrt{6}$이므로\n$a = 5$, $b = 2$이다. 따라서 $a - b = 5 - 2 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근호 식 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호 안의 분수를 먼저 유리화한 뒤 분배해 $a, b$를 구한다.",
    "level": "중",
    "primaryMethod": "$\\frac{12}{\\sqrt{12}}=2\\sqrt{3}$으로 정리한 후 $-\\sqrt{2}$를 분배한다.",
    "decisiveStep": "$a=5, b=2$를 도출해 $a-b=3$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 덧셈과 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_COEFF_DIFF",
      "templateKey": null,
      "why": "근호 혼합식 계수 비교"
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
            "term": "차"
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
    "conceptClusterKey": "일차식의 곱 전개 계수 비교",
    "category": "다항식의 곱셈",
    "tags": [
      "전개",
      "계수"
    ],
    "content": "$(4x + a)(2x + 3)$을 전개한 식이 $8x^2 + bx + 15$일 때, $a + b$의 값은? (단, $a, b$는 상수)",
    "choices": [
      "$27$",
      "$28$",
      "$29$",
      "$30$",
      "$31$"
    ],
    "answer": "①",
    "solution": "$(4x + a)(2x + 3) = 8x^2 + (12 + 2a)x + 3a$\n이 식이 $8x^2 + bx + 15$와 같으므로\n$3a = 15 \\implies a = 5$\n$b = 12 + 2a = 12 + 10 = 22$\n따라서 $a + b = 5 + 22 = 27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 비교 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 비교해 $a$를 구한 뒤 일차항 계수 $b$를 구한다.",
    "level": "하",
    "primaryMethod": "좌변을 전개해 상수항 $3a=15$에서 $a=5$를 찾고 $b$를 계산한다.",
    "decisiveStep": "$b = 12 + 2a = 22$를 계산해 $a+b=27$을 구하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_COEFF",
      "templateKey": null,
      "why": "일차식 곱 전개 계수 구하기"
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
    "conceptClusterKey": "곱셈공식 전개 오류 찾기",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "전개"
    ],
    "content": "다음 중에서 옳지 않은 것은?",
    "choices": [
      "$(x + 5)(x - 8) = x^2 - 3x - 40$",
      "$(3x + 2y)^2 = 9x^2 + 12xy + 4y^2$",
      "$(x + 9)^2 = x^2 + 18x + 81$",
      "$(x + 7)(x - 7) = x^2 - 49$",
      "$(x + 4)(2x - 5) = 2x^2 - 3x - 20$"
    ],
    "answer": "⑤",
    "solution": "① $(x + 5)(x - 8) = x^2 - 3x - 40$ (참)\n② $(3x + 2y)^2 = 9x^2 + 12xy + 4y^2$ (참)\n③ $(x + 9)^2 = x^2 + 18x + 81$ (참)\n④ $(x + 7)(x - 7) = x^2 - 49$ (참)\n⑤ $(x + 4)(2x - 5) = 2x^2 + (8 - 5)x - 20 = 2x^2 + 3x - 20$ (거짓)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "전개식 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식을 이용해 전개식의 일차항 부호 오류를 찾는다.",
    "level": "하",
    "primaryMethod": "다섯 선지를 각각 전개해 틀린 부호를 찾는다.",
    "decisiveStep": "$(x+4)(2x-5)$의 일차항 계수가 $+8-5=+3$임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_ERR",
      "templateKey": null,
      "why": "곱셈공식 전개 오류 판별"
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
            "term": "거짓"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 조건과 상수의 곱",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$x^2 + (2p + 3)x + 25$가 완전제곱식이 될 때, 상수 $p$의 값을 모두 곱하면?",
    "choices": [
      "$-\\frac{99}{4}$",
      "$-24$",
      "$-\\frac{95}{4}$",
      "$-\\frac{91}{4}$",
      "$-\\frac{85}{4}$"
    ],
    "answer": "④",
    "solution": "$x^2 + (2p + 3)x + 5^2$이 완전제곱식이 되려면\n$2p + 3 = \\pm 2 \\times 5 = \\pm 10$이어야 한다.\n① $2p + 3 = 10 \\implies p = \\frac{7}{2}$\n② $2p + 3 = -10 \\implies p = -\\frac{13}{2}$\n따라서 두 값의 곱은 $\\frac{7}{2} \\times \\left(-\\frac{13}{2}\\right) = -\\frac{91}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 조건 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2p+3 = \\pm 10$의 두 경우에서 $p$를 구해 곱한다.",
    "level": "중",
    "primaryMethod": "일차항 계수 조건 $2p+3=\\pm 10$으로 두 $p$ 값을 구한다.",
    "decisiveStep": "$p=\\frac{7}{2}$과 $p=-\\frac{13}{2}$의 곱 $-\\frac{91}{4}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_PROD",
      "templateKey": null,
      "why": "완전제곱식 조건 상수의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "미정계수",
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
    "conceptClusterKey": "곱셈공식 혼합 전개와 계수 합",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "전개",
      "계수"
    ],
    "content": "$(4x - y)^2 - (3x + 2y)(3x - 2y)$를 계산할 때, $x^2$의 계수를 $a$, $y^2$의 계수를 $b$라고 하자. 이때 $a + b$의 값은?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$(4x - y)^2 - (3x + 2y)(3x - 2y) = (16x^2 - 8xy + y^2) - (9x^2 - 4y^2)$\n$= 7x^2 - 8xy + 5y^2$\n따라서 $a = 7$, $b = 5$이므로 $a + b = 7 + 5 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식과 합차공식을 각각 전개해 $y^2$ 항의 부호에 주의하며 계수를 합한다.",
    "level": "중",
    "primaryMethod": "식을 전개해 $7x^2-8xy+5y^2$으로 정리하고 $a, b$를 더한다.",
    "decisiveStep": "$-(-4y^2) = +4y^2$을 반영해 $b = 1 + 4 = 5$를 얻는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_DIFF_COEFF",
      "templateKey": null,
      "why": "곱셈공식 전개 후 계수 합"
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
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "곱셈공식"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "공통인수 판별",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "인수"
    ],
    "content": "다음 중에서 $x - 4$를 인수로 갖지 않는 다항식은?",
    "choices": [
      "$x^2 - 4x$",
      "$x^2 - 8x + 16$",
      "$x^2 - x - 12$",
      "$x^2 - 16$",
      "$x^2 + 3x - 4$"
    ],
    "answer": "⑤",
    "solution": "① $x^2 - 4x = x(x - 4)$\n② $x^2 - 8x + 16 = (x - 4)^2$\n③ $x^2 - x - 12 = (x - 4)(x + 3)$\n④ $x^2 - 16 = (x - 4)(x + 4)$\n⑤ $x^2 + 3x - 4 = (x + 4)(x - 1)$\n따라서 $x - 4$를 인수로 갖지 않는 다항식은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 인수분해 판별 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 이차식을 각각 인수분해해 $x-4$가 없는 식을 찾는다.",
    "level": "하",
    "primaryMethod": "공통인수, 완전제곱식, 합차공식, 이차식 인수분해를 각각 적용한다.",
    "decisiveStep": "$x^2+3x-4=(x+4)(x-1)$에 $x-4$가 없음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FAC_NOT_FACTOR",
      "templateKey": null,
      "why": "특정 인수를 갖지 않는 이차식 찾기"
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
    "conceptClusterKey": "이차식 인수분해와 제곱근 부호 판별",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "제곱근",
      "부호판별"
    ],
    "content": "$-\\frac{1}{2} < x < 3$일 때, $\\sqrt{4x^2 + 4x + 1} + \\sqrt{x^2 - 6x + 9}$를 간단히 하면?",
    "choices": [
      "$-3x + 2$",
      "$-x + 4$",
      "$x + 4$",
      "$3x - 2$",
      "$3x + 4$"
    ],
    "answer": "③",
    "solution": "$4x^2 + 4x + 1 = (2x + 1)^2$, $x^2 - 6x + 9 = (x - 3)^2$이므로\n주어진 식은 $\\sqrt{(2x + 1)^2} + \\sqrt{(x - 3)^2}$이다.\n$-\\frac{1}{2} < x < 3$에서 $2x + 1 > 0$, $x - 3 < 0$이므로\n$\\sqrt{(2x + 1)^2} = 2x + 1$, $\\sqrt{(x - 3)^2} = -(x - 3) = -x + 3$\n따라서 $(2x + 1) + (-x + 3) = x + 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 근호 정리 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 부호 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 이차식을 완전제곱식으로 바꾼 뒤 $x$의 범위에서 각각의 부호를 판별한다.",
    "level": "상",
    "primaryMethod": "$(2x+1)^2$과 $(x-3)^2$으로 인수분해하고 주어진 범위로 부호를 판단해 근호를 벗긴다.",
    "decisiveStep": "$2x+1 > 0$과 $x-3 < 0$의 부호를 정확히 적용하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_QUAD_SIGN",
      "templateKey": null,
      "why": "완전제곱식 제곱근 부호 정리"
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
    "conceptClusterKey": "인수분해를 이용한 곱셈공식 변형",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "곱셈공식의변형",
      "식의값"
    ],
    "content": "실수 $x, y$에 대하여 $x - y = 4$이고 $x^2y - xy^2 + x - y = 20$일 때, $x^2 + y^2$의 값은?",
    "choices": [
      "$16$",
      "$20$",
      "$24$",
      "$28$",
      "$32$"
    ],
    "answer": "③",
    "solution": "$x^2y - xy^2 + x - y = xy(x - y) + (x - y) = (x - y)(xy + 1) = 20$\n$x - y = 4$를 대입하면 $4(xy + 1) = 20 \\implies xy + 1 = 5 \\implies xy = 4$이다.\n따라서 곱셈공식의 변형에 의해\n$x^2 + y^2 = (x - y)^2 + 2xy = 4^2 + 2 \\times 4 = 16 + 8 = 24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 식의 값 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4항 식을 $(x-y)$로 묶어 $xy$를 먼저 구한 뒤 $x^2+y^2=(x-y)^2+2xy$를 계산한다.",
    "level": "상",
    "primaryMethod": "공통인수 $(x-y)$로 인수분해하여 $xy=4$를 구하고 $(x-y)^2+2xy$에 대입한다.",
    "decisiveStep": "$x^2y-xy^2+x-y=(x-y)(xy+1)$로 묶어 $xy=4$를 얻는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FAC_SYM_VAL",
      "templateKey": null,
      "why": "인수분해 후 곱셈공식 변형 식의 값"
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
            "term": "인수분해"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 구하기 서술",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "양의제곱근",
      "음의제곱근"
    ],
    "content": "[서술형 1] 다음 수의 제곱근을 풀이 과정을 쓰고 구하시오. [4점]\n(1) $64$의 제곱근\n(2) $\\sqrt{256}$의 제곱근",
    "choices": [],
    "answer": "(1) \\pm 8, (2) \\pm 4",
    "solution": "(1) 제곱하여 $64$가 되는 수는 $8$과 $-8$이므로 $64$의 제곱근은 $\\pm 8$이다.\n(2) $\\sqrt{256} = \\sqrt{16^2} = 16$이므로 $\\sqrt{256}$의 제곱근은 $16$의 제곱근과 같다.\n제곱하여 $16$이 되는 수는 $4$와 $-4$이므로 구하는 제곱근은 $\\pm 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 구하기 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의 적용만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 수와 $\\sqrt{256}=16$을 간단히 한 수의 두 제곱근을 각각 구한다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{256}=16$으로 먼저 정리한 뒤 제곱근을 구한다.",
    "decisiveStep": "$\\sqrt{256}$을 $16$으로 바꾼 뒤 다시 제곱근 $\\pm 4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "제곱근과 실수",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_FIND",
      "templateKey": null,
      "why": "제곱근 구하기 서술"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "소문항 묶음",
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "무리수의 소수부분과 분수식 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "소수부분",
      "유리화",
      "계수"
    ],
    "content": "[서술형 2] $7 - \\sqrt{6}$의 소수부분을 $x$라 하면 $\\frac{4 + x}{4 - x} = A + B\\sqrt{6}$이다. 이때 유리수 $A, B$에 대하여 $A + B$의 값을 풀이 과정을 쓰고 구하시오. (단, $A, B$는 유리수) [5점]",
    "choices": [],
    "answer": "$-1$",
    "solution": "$2 < \\sqrt{6} < 3$이므로 $-3 < -\\sqrt{6} < -2$, 즉 $4 < 7 - \\sqrt{6} < 5$이다.\n따라서 $7 - \\sqrt{6}$의 정수부분은 $4$이고, 소수부분은 $x = (7 - \\sqrt{6}) - 4 = 3 - \\sqrt{6}$이다.\n이를 대입하여 분모를 유리화하면\n$\\frac{4 + x}{4 - x} = \\frac{4 + (3 - \\sqrt{6})}{4 - (3 - \\sqrt{6})} = \\frac{7 - \\sqrt{6}}{1 + \\sqrt{6}}$\n$= \\frac{(7 - \\sqrt{6})(1 - \\sqrt{6})}{1 - 6} = \\frac{7 - 8\\sqrt{6} + 6}{-5} = -\\frac{13}{5} + \\frac{8}{5}\\sqrt{6}$\n$A, B$가 유리수이므로 $A = -\\frac{13}{5}$, $B = \\frac{8}{5}$이다.\n따라서 $A + B = -\\frac{13}{5} + \\frac{8}{5} = -1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소수부분과 유리화 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식과 유리화 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$7-\\sqrt{6}$의 정수부분이 $4$임을 부등식으로 구해 소수부분 $x=3-\\sqrt{6}$을 얻고 분수식을 유리화한다.",
    "level": "상",
    "primaryMethod": "$2<\\sqrt{6}<3$에서 $x=3-\\sqrt{6}$을 구한 뒤 $\\frac{7-\\sqrt{6}}{1+\\sqrt{6}}$을 유리화한다.",
    "decisiveStep": "음의 분모 $-5$를 분자에 정확히 분배해 $A=-\\frac{13}{5}, B=\\frac{8}{5}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "수와 연산",
      "midUnit": "실수와 그 연산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 곱셈과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DECIMAL_PART_RAT",
      "templateKey": null,
      "why": "소수부분 대입 및 분모의 유리화"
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
            "term": "소수부분"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "어림"
          },
          {
            "term": "유리화"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "정사각형 둘레·넓이 합과 곱셈공식 활용",
    "category": "다항식의 곱셈",
    "tags": [
      "정사각형",
      "둘레",
      "넓이",
      "곱셈공식의변형"
    ],
    "content": "[서술형 3] 한 변의 길이가 각각 $x$와 $y$인 두 정사각형이 있다. 두 정사각형의 둘레의 길이의 합은 $48$이고, 넓이의 합은 $74$이다. 다음 물음에 풀이 과정을 쓰고 답을 구하시오. [6점]\n(1) 두 정사각형의 둘레의 길이의 합이 $48$임을 등식으로 나타내시오.\n(2) 두 정사각형의 넓이의 합이 $74$임을 등식으로 나타내시오.\n(3) 곱셈공식을 이용하여 두 정사각형의 둘레의 길이의 곱을 구하시오.",
    "choices": [],
    "answer": "(1) 4x+4y=48, (2) x^2+y^2=74, (3) 560",
    "solution": "(1) 한 변의 길이가 $x, y$인 두 정사각형의 둘레는 각각 $4x, 4y$이므로 $4x + 4y = 48$이다.\n(2) 두 정사각형의 넓이는 각각 $x^2, y^2$이므로 $x^2 + y^2 = 74$이다.\n(3) (1)의 양변을 $4$로 나누면 $x + y = 12$이다.\n곱셈공식의 변형 $x^2 + y^2 = (x + y)^2 - 2xy$에 대입하면\n$74 = 12^2 - 2xy \\implies 2xy = 144 - 74 = 70 \\implies xy = 35$\n따라서 두 정사각형의 둘레의 길이의 곱은 $(4x)(4y) = 16xy = 16 \\times 35 = 560$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정사각형 둘레와 넓이 관계 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등식 세우기와 곱셈공식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 합과 넓이 합 식을 세우고 곱셈공식 변형으로 $xy$를 구해 둘레의 곱 $16xy$를 계산한다.",
    "level": "중",
    "primaryMethod": "$x+y=12$와 $x^2+y^2=74$에서 $xy=35$를 구한 뒤 $16xy$를 계산한다.",
    "decisiveStep": "구하는 값이 $xy$가 아니라 둘레의 곱 $(4x)(4y)=16xy$임을 적용하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_PERIMETER_AREA",
      "templateKey": null,
      "why": "정사각형 둘레·넓이와 곱셈공식 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "소문항 묶음",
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
            "term": "곱"
          }
        ],
        "method": [
          {
            "term": "곱셈공식의변형"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "list",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식의 인수분해와 공통인수",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공통인수"
    ],
    "content": "[서술형 4] 다음 두 다항식을 인수분해하여 공통인수를 구하려고 한다. 물음에 풀이 과정을 쓰고 답을 구하시오. [5점]\n다항식: $3x^2 - 7x - 6$, $x^2 - 9x + 18$\n(1) 두 다항식을 각각 인수분해하시오.\n(2) 두 다항식의 공통인수를 구하시오.",
    "choices": [],
    "answer": "(1) (3x+2)(x-3), (x-3)(x-6), (2) x-3",
    "solution": "(1) $3x^2 - 7x - 6 = (3x + 2)(x - 3)$\n$x^2 - 9x + 18 = (x - 3)(x - 6)$\n(2) 두 다항식에 공통으로 들어 있는 일차인수는 $x - 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 인수분해 서술 문항으로 시각자료가 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식을 각각 인수분해한 뒤 공통으로 포함된 인수를 찾는다.",
    "level": "하",
    "primaryMethod": "각 이차식을 두 일차식의 곱으로 인수분해해 공통인수를 구한다.",
    "decisiveStep": "$3x^2-7x-6=(3x+2)(x-3)$과 $x^2-9x+18=(x-3)(x-6)$의 공통인수 $x-3$을 도출하는 단계.",
    "rpm": {
      "majorUnit": "문자와 식",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "여러 가지 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_TWO",
      "templateKey": null,
      "why": "두 다항식의 공통인수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "소문항 묶음",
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
  }
];
