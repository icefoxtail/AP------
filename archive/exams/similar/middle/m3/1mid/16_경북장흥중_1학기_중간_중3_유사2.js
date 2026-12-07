/* 2016학년도 경북장흥중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "16_경북장흥중_1학기_중간_중3_유사2";
window.examDisplayTitle = "16_경북장흥중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "16_경북장흥중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/16_경북장흥중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻과 성질 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "참거짓판별"
    ],
    "content": "다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{(-4)^2} = 4$이다.",
      "$\\sqrt{3.24} = 1.8$이다.",
      "$0.9$의 양의 제곱근은 $0.3$이다.",
      "$-\\sqrt{0.\\dot{1}} = -\\dfrac{1}{3}$이다.",
      "$(-5)^2$의 제곱근은 $\\pm 5$이다."
    ],
    "answer": "③",
    "solution": "• $0.9 = \\dfrac{9}{10}$이므로 $0.9$의 양의 제곱근은 $\\sqrt{0.9} = \\dfrac{3}{\\sqrt{10}}$이지 $0.3$이 아니다. ($0.3^2 = 0.09$)\n• $\\sqrt{(-4)^2} = 4$, $\\sqrt{3.24} = 1.8$, $-\\sqrt{0.\\dot{1}} = -\\sqrt{\\dfrac{1}{9}} = -\\dfrac{1}{3}$, $(-5)^2 = 25$의 제곱근은 $\\pm 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0.9$와 $0.09$의 제곱근 혼동, 순환소수의 제곱근, 음수의 제곱의 제곱근을 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 수의 제곱근을 직접 계산하여 옳지 않은 진술을 찾는다.",
    "decisiveStep": "$0.3^2 = 0.09 \\ne 0.9$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_MEANING_TF",
      "templateKey": null,
      "why": "제곱근 성질 판별"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_SQUARE_OF_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개명제"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근과 가장 가까운 정수 함수 합과 개수",
    "category": "제곱근과 실수",
    "tags": [
      "근사정수",
      "부등식범위"
    ],
    "content": "자연수 $n$에 대하여 $\\langle n \\rangle$을 $\\sqrt{n}$과 가장 가까운 정수라 할 때, $\\langle n \\rangle = 3$을 만족시키는 자연수 $n$의 개수를 $A$, $\\langle 1 \\rangle + \\langle 2 \\rangle + \\langle 3 \\rangle + \\cdots + \\langle 15 \\rangle$의 값을 $B$라 하자. $A + B$의 값은? [5점]",
    "choices": [
      "$41$",
      "$43$",
      "$44$",
      "$45$",
      "$46$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{n}$과 가장 가까운 정수가 $k$이려면 $k - 0.5 < \\sqrt{n} < k + 0.5$여야 한다.\n• $k = 1$: $0.25 < n < 2.25 \\implies n = 1, 2$ ($2$개)\n• $k = 2$: $2.25 < n < 6.25 \\implies n = 3, 4, 5, 6$ ($4$개)\n• $k = 3$: $6.25 < n < 12.25 \\implies n = 7, 8, 9, 10, 11, 12$ ($6$개) $\\implies A = 6$\n• $k = 4$: $12.25 < n < 20.25$이므로 $n = 13, 14, 15$ ($3$개)\n따라서 $B = 1 \\times 2 + 2 \\times 4 + 3 \\times 6 + 4 \\times 3 = 2 + 8 + 18 + 12 = 40$이고,\n$A + B = 6 + 40 = 46$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k - 0.5 < \\sqrt{n} < k + 0.5$를 제곱해 구간별 자연수 개수를 세고 개수 $A$와 합 $B$를 함께 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$(k-0.5)^2 < n < (k+0.5)^2$으로 경계를 정해 각 정수 $k$에 대응하는 자연수 $n$의 개수를 구한다.",
    "decisiveStep": "$A = 6$, $B = 40$을 구해 $A + B = 46$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NEAREST_INT_SQRT_SUM",
      "templateKey": null,
      "why": "제곱근 근사정수 합"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "가장가까운정수<n>"
          }
        ],
        "goal": [
          {
            "term": "A+B"
          }
        ],
        "method": [
          {
            "term": "반올림부등식"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "유리수 모두 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수구별"
    ],
    "content": "다음 중 유리수인 것만을 있는 대로 고른 것은? [4점]<div class='box'>㉠ $\\pi + 1$ &nbsp;&nbsp; ㉡ $\\sqrt{16}$ &nbsp;&nbsp; ㉢ $-\\sqrt{0.4}$<br>㉣ $\\sqrt{\\dfrac{1}{9}}$ &nbsp;&nbsp; ㉤ $6 - \\sqrt{25}$ &nbsp;&nbsp; ㉥ $2 + \\sqrt{12}$</div>",
    "choices": [
      "㉡, ㉣, ㉤",
      "㉡, ㉣",
      "㉠, ㉢, ㉥",
      "㉡, ㉢, ㉤",
      "㉡, ㉣, ㉤, ㉥"
    ],
    "answer": "①",
    "solution": "㉡ $\\sqrt{16} = 4$, ㉣ $\\sqrt{\\dfrac{1}{9}} = \\dfrac{1}{3}$, ㉤ $6 - \\sqrt{25} = 6 - 5 = 1$은 모두 유리수이다.\n반면 ㉠ $\\pi + 1$, ㉢ $-\\sqrt{0.4}$, ㉥ $2 + \\sqrt{12} = 2 + 2\\sqrt{3}$은 모두 무리수이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6$개의 실수 표현을 간단히 하여 유리수인 것만 골라내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호 안이 유리수의 제곱인지 확인해 유리수와 무리수로 분류한다.",
    "decisiveStep": "㉡, ㉣, ㉤의 $3$개가 유리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_SELECT_ALL",
      "templateKey": null,
      "why": "유리수 모두 고르기"
    },
    "crossConceptKeys": [
      "CC_IRRATIONAL_NUMBER_DEF"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기6개실수"
          }
        ],
        "goal": [
          {
            "term": "유리수선택"
          }
        ],
        "method": [
          {
            "term": "근호간단히"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 성질 조건을 이용한 문자식 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "부호판별"
    ],
    "content": "$\\sqrt{a^2} = -a$, $\\sqrt{(-b)^2} = -b$일 때, $2a - \\sqrt{(-a)^2} + \\sqrt{9b^2}$을 간단히 하면? (단, $ab \\ne 0$) [4점]",
    "choices": [
      "$a - 3b$",
      "$3a + 3b$",
      "$3a - 3b$",
      "$a + 3b$",
      "$3a - 9b$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{a^2} = -a$이고 $a \\ne 0$이므로 $a < 0$이다.\n$\\sqrt{(-b)^2} = -b$이고 $b \\ne 0$이므로 $-b > 0$, 즉 $b < 0$이다.\n따라서 $-a > 0$, $3b < 0$이므로\n$\\sqrt{(-a)^2} = -a$, $\\sqrt{9b^2} = \\sqrt{(3b)^2} = -3b$이다.\n주어진 식에 대입하면 $2a - (-a) + (-3b) = 3a - 3b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 등식 조건으로부터 $a < 0, b < 0$을 추론하고 식을 간단히 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a < 0, b < 0$을 먼저 판정한 뒤 $\\sqrt{(-a)^2} = -a$, $\\sqrt{9b^2} = -3b$를 대입한다.",
    "decisiveStep": "$2a - (-a) - 3b = 3a - 3b$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SIGN_COND_SIMP",
      "templateKey": null,
      "why": "부호 조건 추론 식 정리"
    },
    "crossConceptKeys": [
      "CC_SQUARE_OF_SQUARE_ROOT"
    ],
    "conditionKeys": [
      "COND_SIGN_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "√a^2=-a"
          },
          {
            "term": "√((-b)^2)=-b"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위의 두 무리수 점의 합",
    "category": "제곱근과 실수",
    "tags": [
      "수직선무리수",
      "피타고라스"
    ],
    "content": "모눈 한 칸이 한 변의 길이가 $1$인 정사각형인 모눈종이 위의 수직선에서, 점 $\\mathrm{A}(-1)$을 기준으로 가로 $2$, 세로 $1$인 직각삼각형의 빗변 $\\mathrm{AD}$에 대하여 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AQ}}$가 되도록 점 $\\mathrm{A}$의 오른쪽에 점 $\\mathrm{Q}$를 잡고, 점 $\\mathrm{B}(4)$를 기준으로 가로 $2$, 세로 $1$인 직각삼각형의 빗변 $\\mathrm{BC}$에 대하여 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BP}}$가 되도록 점 $\\mathrm{B}$의 왼쪽에 점 $\\mathrm{P}$를 잡았다. 두 점 $\\mathrm{P, Q}$에 대응하는 수를 각각 $a, b$라 할 때, $a + b$의 값은? [4점]",
    "choices": [
      "$3 + 2\\sqrt{5}$",
      "$3 + \\sqrt{5}$",
      "$5$",
      "$2\\sqrt{5}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "두 직각삼각형의 빗변의 길이는 모두 $\\sqrt{2^2 + 1^2} = \\sqrt{5}$이다.\n점 $\\mathrm{P}$는 점 $\\mathrm{B}(4)$의 왼쪽에 있으므로 $a = 4 - \\sqrt{5}$이고,\n점 $\\mathrm{Q}$는 점 $\\mathrm{A}(-1)$의 오른쪽에 있으므로 $b = -1 + \\sqrt{5}$이다.\n따라서 $a + b = (4 - \\sqrt{5}) + (-1 + \\sqrt{5}) = 3$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "number-line-figure-v1",
      "reason": "같은 눈금의 수직선을 두 줄로 나눠, 위에서는 A에서 오른쪽에 Q를, 아래에서는 B에서 왼쪽에 P를 표시한다. P와 Q의 수는 쓰지 않는다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "number-line-figure-v1",
      "reason": "A에서 오른쪽으로 루트5만큼 이동한 Q의 값은 −1+√5이고, B에서 왼쪽으로 루트5만큼 이동한 P의 값은 4−√5이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모눈종이 위 두 직각삼각형의 빗변 $\\sqrt{5}$를 수직선 좌우로 내려 두 좌표의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a = 4 - \\sqrt{5}$, $b = -1 + \\sqrt{5}$를 구해 더한다.",
    "decisiveStep": "무리수 부분이 상쇄되어 $a + b = 3$이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_POINTS_NUM_LINE_SUM",
      "templateKey": null,
      "why": "수직선 두 무리수 점 합"
    },
    "crossConceptKeys": [
      "CC_NUMBER_LINE_IRRATIONAL"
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
            "term": "A(-1),B(4)"
          },
          {
            "term": "빗변√5"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "수직선좌표"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/16_경북장흥중_1학기_중간_중3_유사2/q05-problem.svg",
    "imageSizeOverride": "tall",
    "imageAlt": "같은 눈금의 수직선을 두 줄로 나눠, 위에서는 A에서 오른쪽에 Q를, 아래에서는 B에서 왼쪽에 P를 표시한다. P와 Q의 수는 쓰지 않는다.",
    "imageCaption": "두 직각삼각형의 빗변을 수직선에 옮기기",
    "solutionImage": "assets/images/16_경북장흥중_1학기_중간_중3_유사2/q05-solution.svg",
    "solutionImageAlt": "A에서 오른쪽으로 루트5만큼 이동한 Q의 값은 −1+√5이고, B에서 왼쪽으로 루트5만큼 이동한 P의 값은 4−√5이다.",
    "solutionImageCaption": "빗변 길이를 반지름으로 옮긴 두 수"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근이 자연수가 되는 두 자리 자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근자연수조건",
      "소인수분해"
    ],
    "content": "$\\sqrt{28a}$의 값이 자연수가 되게 하는 두 자리 자연수 $a$의 개수는? [5점]",
    "choices": [
      "$4$개",
      "$3$개",
      "$2$개",
      "$1$개",
      "$0$개"
    ],
    "answer": "③",
    "solution": "$28 = 2^2 \\times 7$이므로 $\\sqrt{28a} = \\sqrt{2^2 \\times 7 \\times a}$가 자연수가 되려면 $a = 7k^2$ ($k$는 자연수) 꼴이어야 한다.\n• $k = 1$일 때 $a = 7$ (한 자리 수)\n• $k = 2$일 때 $a = 28$ (두 자리 수)\n• $k = 3$일 때 $a = 63$ (두 자리 수)\n• $k = 4$일 때 $a = 112$ (세 자리 수)\n따라서 두 자리 자연수 $a$는 $28, 63$의 $2$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$28$을 소인수분해해 $7k^2$ 꼴의 두 자리 자연수를 모두 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a = 7k^2$에 자연수 $k = 1, 2, 3, 4$를 대입해 두 자리 범위($10 \\le a \\le 99$)를 확인한다.",
    "decisiveStep": "$28, 63$의 $2$개만 두 자리 자연수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_NATURAL_TWO_DIGIT",
      "templateKey": null,
      "why": "자연수 조건 두 자리 개수"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "√(28a)자연수"
          },
          {
            "term": "두자리자연수a"
          }
        ],
        "goal": [
          {
            "term": "a의개수"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 식의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "무리수비교"
    ],
    "content": "다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "$5 > \\sqrt{19} + 1$",
      "$\\sqrt{15} < 4$",
      "$1 - \\sqrt{3} < 0$",
      "$3 + \\sqrt{7} > \\sqrt{8} + \\sqrt{7}$",
      "$\\sqrt{180} < \\sqrt{48} + 3\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "• $5 - (\\sqrt{19} + 1) = 4 - \\sqrt{19} = \\sqrt{16} - \\sqrt{19} < 0$이므로 $5 < \\sqrt{19} + 1$이다. 따라서 옳지 않다.\n• $\\sqrt{15} < \\sqrt{16} = 4$\n• $1 = \\sqrt{1} < \\sqrt{3} \\implies 1 - \\sqrt{3} < 0$\n• $3 = \\sqrt{9} > \\sqrt{8} \\implies 3 + \\sqrt{7} > \\sqrt{8} + \\sqrt{7}$\n• $\\sqrt{180} = 6\\sqrt{5}$, $\\sqrt{48} + 3\\sqrt{5} = 4\\sqrt{3} + 3\\sqrt{5}$이고 $3\\sqrt{5} = \\sqrt{45} < \\sqrt{48} = 4\\sqrt{3}$이므로 $6\\sqrt{5} < 4\\sqrt{3} + 3\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 대소 관계를 차의 부호와 근호 변형으로 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "같은 무리수를 소거하거나 근호 안의 수로 바꾸어 부등식의 참·거짓을 판별한다.",
    "decisiveStep": "$4 = \\sqrt{16} < \\sqrt{19}$이므로 $5 > \\sqrt{19} + 1$이 거짓임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_INEQ_TF",
      "templateKey": null,
      "why": "무리수 대소 판별"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부등식5개"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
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
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "분수 제곱근의 곱셈과 나눗셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈나눗셈",
      "분수근호"
    ],
    "content": "$\\sqrt{\\dfrac{35}{3}} \\times \\sqrt{\\dfrac{27}{14}} \\div \\sqrt{5}$를 계산하면? [3점]",
    "choices": [
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{3\\sqrt{2}}{2}$",
      "$\\dfrac{3\\sqrt{5}}{2}$",
      "$3\\sqrt{2}$",
      "$2\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{\\dfrac{35}{3} \\times \\dfrac{27}{14} \\times \\dfrac{1}{5}} = \\sqrt{\\dfrac{9}{2}} = \\dfrac{3}{\\sqrt{2}} = \\dfrac{3\\sqrt{2}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 꼴 제곱근의 곱셈과 나눗셈을 하나의 근호 안에서 약분·유리화하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "나눗셈을 역수의 곱으로 바꾸어 한 근호 안에서 약분한 뒤 분모를 유리화한다.",
    "decisiveStep": "$\\sqrt{\\frac{9}{2}} = \\frac{3\\sqrt{2}}{2}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_FRAC_MUL_DIV",
      "templateKey": null,
      "why": "분수 제곱근 곱나눗셈"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "분수제곱근식"
          }
        ],
        "goal": [
          {
            "term": "계산결과"
          }
        ],
        "method": [
          {
            "term": "근호안약분"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근표를 이용한 근삿값 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표",
      "근삿값"
    ],
    "content": "아래 주어진 표는 제곱근표의 일부분이다. 이를 이용하여 제곱근을 소수로 나타낼 때, 옳은 것은? [4점]\n\n| 수 | 0 | 1 | 2 | 3 |\n| :---: | :---: | :---: | :---: | :---: |\n| 4.0 | 2.000 | 2.002 | 2.005 | 2.007 |\n| 4.1 | 2.025 | 2.027 | 2.030 | 2.032 |\n| ⋮ | ⋮ | ⋮ | ⋮ | ⋮ |\n| 5.0 | 2.236 | 2.238 | 2.241 | 2.243 |\n\n",
    "choices": [
      "$\\sqrt{413} \\fallingdotseq 20.32$",
      "$\\sqrt{4.12} \\fallingdotseq 2.025$",
      "$\\sqrt{5.03} \\fallingdotseq 2.241$",
      "$\\sqrt{0.401} \\fallingdotseq 0.2002$",
      "$\\sqrt{0.05} \\fallingdotseq 0.02236$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{413} = \\sqrt{4.13 \\times 100} = 10\\sqrt{4.13}$이고 표에서 $\\sqrt{4.13} \\fallingdotseq 2.032$이므로 $\\sqrt{413} \\fallingdotseq 20.32$이다.\n• $\\sqrt{4.12} \\fallingdotseq 2.030$, $\\sqrt{5.03} \\fallingdotseq 2.243$\n• $0.401>0.36$이므로 $\\sqrt{0.401}>0.6$이다. 따라서 $0.2002$가 될 수 없다.\n• $\\sqrt{0.05} = \\dfrac{\\sqrt{5.0}}{10} \\fallingdotseq 0.2236$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표의 행·열 읽기와 $100$의 거듭제곱 배수 변형 규칙을 적용하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근호 안의 수를 $10^2$ 또는 $\\frac{1}{10^2}$의 곱으로 분리해 표에 있는 $4.0\\sim 5.0$ 범위의 수로 바꾼다.",
    "decisiveStep": "$\\sqrt{413} = 10\\sqrt{4.13} \\fallingdotseq 20.32$이 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_APPROX",
      "templateKey": null,
      "why": "제곱근표 근삿값"
    },
    "crossConceptKeys": [
      "CC_SQRT_TABLE"
    ],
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
            "term": "옳은근삿값"
          }
        ],
        "method": [
          {
            "term": "100의거듭제곱분리"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근의 덧셈과 뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "근호변형"
    ],
    "content": "$\\sqrt{28} - \\sqrt{7} + \\sqrt{63} - 2\\sqrt{7}$을 계산하면? [3점]",
    "choices": [
      "$-2\\sqrt{7}$",
      "$-1\\sqrt{7}$",
      "$2\\sqrt{7}$",
      "$3\\sqrt{7}$",
      "$4\\sqrt{7}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{28} = 2\\sqrt{7}$, $\\sqrt{63} = 3\\sqrt{7}$이므로\n$2\\sqrt{7} - \\sqrt{7} + 3\\sqrt{7} - 2\\sqrt{7} = (2 - 1 + 3 - 2)\\sqrt{7} = 2\\sqrt{7}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱인수를 근호 밖으로 꺼내어 $\\sqrt{7}$의 동류항처럼 더하고 빼는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$28 = 2^2 \\times 7$, $63 = 3^2 \\times 7$로 변형한 뒤 계수를 계산한다.",
    "decisiveStep": "$2 - 1 + 3 - 2 = 2$에서 $2\\sqrt{7}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ADD_SUB",
      "templateKey": null,
      "why": "제곱근 덧셈뺄셈"
    },
    "crossConceptKeys": [
      "CC_RADICAL_ADD_SUB"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네제곱근합차"
          }
        ],
        "goal": [
          {
            "term": "계산결과"
          }
        ],
        "method": [
          {
            "term": "근호변형"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "분모의 유리화와 이차식의 값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "식의값"
    ],
    "content": "$x = \\dfrac{4}{\\sqrt{5} + 1}$일 때, $x^2 + 2x - 5$의 값은? [4점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$x = \\dfrac{4(\\sqrt{5} - 1)}{5 - 1} = \\sqrt{5} - 1$이다.\n$x + 1 = \\sqrt{5}$의 양변을 제곱하면 $x^2 + 2x + 1 = 5$, 즉 $x^2 + 2x = 4$이다.\n따라서 $x^2 + 2x - 5 = 4 - 5 = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화한 뒤 유리수 $1$을 이항해 양변을 제곱함으로써 이차식의 값을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x + 1 = \\sqrt{5}$를 제곱해 $x^2 + 2x = 4$를 구한다.",
    "decisiveStep": "$4 - 5 = -1$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_QUAD_VAL",
      "templateKey": null,
      "why": "유리화 후 이차식 값"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=4/(√5+1)"
          }
        ],
        "goal": [
          {
            "term": "x^2+2x-5"
          }
        ],
        "method": [
          {
            "term": "유리화"
          },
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
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근을 문자로 나타내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표현",
      "소인수분해"
    ],
    "content": "$\\sqrt{3} = a$, $\\sqrt{7} = b$라 할 때, $\\sqrt{84}$를 $a, b$를 사용하여 나타내면? [3점]",
    "choices": [
      "$ab$",
      "$\\sqrt{2}ab$",
      "$a^2 b$",
      "$2ab$",
      "$4ab$"
    ],
    "answer": "④",
    "solution": "$84 = 2^2 \\times 3 \\times 7$이므로\n$\\sqrt{84} = \\sqrt{2^2 \\times 3 \\times 7} = 2\\sqrt{3}\\sqrt{7} = 2ab$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$84$를 소인수분해해 제곱인수를 밖으로 빼고 문자로 바꾸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$84 = 4 \\times 3 \\times 7$을 이용해 $2\\sqrt{3}\\sqrt{7}$로 고친다.",
    "decisiveStep": "$2ab$로 나타내는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_LETTER_EXPR",
      "templateKey": null,
      "why": "제곱근 문자 표현"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "√3=a"
          },
          {
            "term": "√7=b"
          }
        ],
        "goal": [
          {
            "term": "√84표현"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "직육면체의 겉넓이와 제곱근 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "직육면체겉넓이",
      "제곱근전개"
    ],
    "content": "가로의 길이가 $(\\sqrt{3} + \\sqrt{5})\\,\\text{cm}$, 세로의 길이가 $\\sqrt{3}\\,\\text{cm}$, 높이가 $\\sqrt{5}\\,\\text{cm}$인 직육면체의 겉넓이는? (단위: $\\text{cm}^2$) [4점]",
    "choices": [
      "$8 + 3\\sqrt{15}$",
      "$16 + 4\\sqrt{15}$",
      "$12 + 6\\sqrt{15}$",
      "$16 + 6\\sqrt{15}$",
      "$16 + 8\\sqrt{15}$"
    ],
    "answer": "④",
    "solution": "직육면체의 겉넓이는 $2\\{(\\text{가로})\\times(\\text{세로}) + (\\text{세로})\\times(\\text{높이}) + (\\text{높이})\\times(\\text{가로})\\}$이므로\n$2\\{(\\sqrt{3} + \\sqrt{5})\\sqrt{3} + \\sqrt{3}\\sqrt{5} + \\sqrt{5}(\\sqrt{3} + \\sqrt{5})\\}$\n$= 2\\{(3 + \\sqrt{15}) + \\sqrt{15} + (\\sqrt{15} + 5)\\}$\n$= 2(8 + 3\\sqrt{15}) = 16 + 6\\sqrt{15}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 모서리 길이가 무리수인 직육면체의 겉넓이 식을 전개하고 동류항을 정리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "세 면의 넓이 $(3+\\sqrt{15})$, $\\sqrt{15}$, $(\\sqrt{15}+5)$를 더한 뒤 $2$배 한다.",
    "decisiveStep": "$2(8 + 3\\sqrt{15}) = 16 + 6\\sqrt{15}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PRISM_SURFACE_SURD",
      "templateKey": null,
      "why": "직육면체 겉넓이"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV",
      "CC_RADICAL_ADD_SUB"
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
            "term": "직육면체세모서리"
          }
        ],
        "goal": [
          {
            "term": "겉넓이"
          }
        ],
        "method": [
          {
            "term": "겉넓이공식"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "삼차식의 인수분해와 인수 판별",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "이차식인수분해"
    ],
    "content": "다음 중 $a^3 - 2a^2 - 15a$의 인수가 아닌 것은? [4점]",
    "choices": [
      "$a^2 + 3$",
      "$a$",
      "$a + 3$",
      "$a - 5$",
      "$a^2 - 2a - 15$"
    ],
    "answer": "①",
    "solution": "$a^3 - 2a^2 - 15a = a(a^2 - 2a - 15) = a(a + 3)(a - 5)$이다.\n따라서 $a$, $a + 3$, $a - 5$, $a^2 - 2a - 15$는 모두 인수이지만 $a^2 + 3$은 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $a$를 먼저 묶어 낸 뒤 이차식을 인수분해해 인수가 아닌 것을 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a(a^2 - 2a - 15) = a(a + 3)(a - 5)$로 완전히 인수분해한다.",
    "decisiveStep": "$a^2 + 3$이 인수 조합에 없음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CUBIC_COMMON_FACTOR_NOT",
      "templateKey": null,
      "why": "공통인수 후 인수 판별"
    },
    "crossConceptKeys": [
      "CC_COMMON_FACTOR",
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
            "term": "a^3-2a^2-15a"
          }
        ],
        "goal": [
          {
            "term": "인수가아닌것"
          }
        ],
        "method": [
          {
            "term": "공통인수"
          },
          {
            "term": "이차식인수분해"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차 공식을 이용한 무리수 식의 값",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "식의값"
    ],
    "content": "$x = 3 + \\sqrt{2}$, $y = 3 - \\sqrt{2}$일 때, $x^2 - y^2$의 값은? [4점]",
    "choices": [
      "$-12\\sqrt{2}$",
      "$12\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$22$",
      "$6 + 2\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "$x^2 - y^2 = (x + y)(x - y)$이다.\n$x + y = (3 + \\sqrt{2}) + (3 - \\sqrt{2}) = 6$,\n$x - y = (3 + \\sqrt{2}) - (3 - \\sqrt{2}) = 2\\sqrt{2}$이므로\n$x^2 - y^2 = 6 \\times 2\\sqrt{2} = 12\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2 - y^2 = (x+y)(x-y)$로 인수분해한 뒤 켤레 수의 합과 차를 대입하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x + y = 6$, $x - y = 2\\sqrt{2}$를 구해 곱한다.",
    "decisiveStep": "$6 \\times 2\\sqrt{2} = 12\\sqrt{2}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIFF_SQ_EVAL",
      "templateKey": null,
      "why": "합차 공식 식의 값"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=3+√2"
          },
          {
            "term": "y=3-√2"
          }
        ],
        "goal": [
          {
            "term": "x^2-y^2"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해 계수 합 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "계수합"
    ],
    "content": "$4x^2 + 5x - 6 = (x + a)(bx + c)$일 때, $a + b + c$의 값은? (단, $a, b, c$는 정수) [3점]",
    "choices": [
      "$-3$",
      "$0$",
      "$1$",
      "$3$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$4x^2 + 5x - 6 = (x + 2)(4x - 3)$이므로 $a = 2, b = 4, c = -3$이다.\n따라서 $a + b + c = 2 + 4 + (-3) = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $1$이 아닌 이차식을 인수분해하여 계수 $a, b, c$의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$4x^2 + 5x - 6 = (x + 2)(4x - 3)$으로 인수분해한다.",
    "decisiveStep": "$a=2, b=4, c=-3$의 합 $3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_COEFF_SUM",
      "templateKey": null,
      "why": "인수분해 계수 합"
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
            "term": "4x^2+5x-6"
          }
        ],
        "goal": [
          {
            "term": "a+b+c"
          }
        ],
        "method": [
          {
            "term": "대각선인수분해"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차 공식을 이용한 거듭제곱 수의 약수의 개수",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "약수의개수"
    ],
    "content": "인수분해 공식을 이용하여 $2^{12} - 1$의 약수의 개수를 구하면? [5점]",
    "choices": [
      "$32$개",
      "$24$개",
      "$18$개",
      "$16$개",
      "$12$개"
    ],
    "answer": "②",
    "solution": "합차 공식을 거듭 적용하여 소인수분해하면\n$2^{12} - 1 = (2^6 - 1)(2^6 + 1) = (2^3 - 1)(2^3 + 1)(64 + 1)$\n$= 7 \\times 9 \\times 65 = 7 \\times 3^2 \\times (5 \\times 13) = 3^2 \\times 5 \\times 7 \\times 13$이다.\n따라서 약수의 개수는 $(2 + 1) \\times (1 + 1) \\times (1 + 1) \\times (1 + 1) = 3 \\times 2 \\times 2 \\times 2 = 24$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2^{12}-1$을 합차 공식으로 연쇄 분해해 $65=5\\times 13$까지 소인수분해를 마친 뒤 약수의 개수를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$2^{12}-1 = (2^3-1)(2^3+1)(2^6+1)$로 분해하고 각 인수를 소인수분해한다.",
    "decisiveStep": "$3^2 \\times 5 \\times 7 \\times 13$에서 지수에 $1$을 더해 곱하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POWER_MINUS_ONE_DIVISORS",
      "templateKey": null,
      "why": "거듭제곱 차 약수 개수"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2^12-1"
          }
        ],
        "goal": [
          {
            "term": "약수의개수"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 계수 일차식의 곱으로 인수분해되는 상수항 개수",
    "category": "인수분해",
    "tags": [
      "인수분해개수",
      "정수조건"
    ],
    "content": "자연수 $k$ ($1 \\le k \\le 38$)에 대하여 다항식 $x^2 - 13x + k$가 일차항의 계수와 상수항이 모두 정수인 두 일차식의 곱으로 인수분해되는 $k$의 개수는? [5점]",
    "choices": [
      "$8$개",
      "$7$개",
      "$6$개",
      "$5$개",
      "$4$개"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 13x + k = (x - a)(x - b)$ ($a, b$는 정수)라 하면 $a + b = 13$, $ab = k$이다.\n$k \\ge 1$이므로 $a, b$는 모두 자연수여야 한다.\n합이 $13$인 두 자연수의 쌍 $\\{a, b\\}$에 대하여 $k = ab$를 구하면\n• $\\{1, 12\\} \\implies k = 12$ ($\\le 38$)\n• $\\{2, 11\\} \\implies k = 22$ ($\\le 38$)\n• $\\{3, 10\\} \\implies k = 30$ ($\\le 38$)\n• $\\{4, 9\\} \\implies k = 36$ ($\\le 38$)\n• $\\{5, 8\\} \\implies k = 40$ ($> 38$)\n• $\\{6, 7\\} \\implies k = 42$ ($> 38$)\n따라서 $1 \\le k \\le 38$을 만족시키는 $k$는 $12, 22, 30, 36$의 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a+b=13$인 자연수 쌍의 곱 $ab$가 상한 $38$ 이하인지 경계까지 걸러내야 하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a+b=13$인 자연수 쌍을 모두 나열해 $ab \\le 38$인 경우만 센다.",
    "decisiveStep": "$ab=36$까지 가능하고 $40, 42$는 제외되어 $4$개임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FACTORABLE_COUNT",
      "templateKey": null,
      "why": "인수분해 가능한 상수 개수"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INTEGER_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-13x+k"
          },
          {
            "term": "1<=k<=38"
          }
        ],
        "goal": [
          {
            "term": "인수분해되는k개수"
          }
        ],
        "method": [
          {
            "term": "합과곱조건"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "등식이 이차방정식이 되기 위한 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의뜻",
      "이차항계수조건"
    ],
    "content": "등식 $(3x - 1)(3x + 4) = (a - 2)^2 x^2 + 7$이 $x$에 대한 이차방정식이 되도록 하는 상수 $a$의 값의 조건은? [4점]",
    "choices": [
      "$a \\ne 1$, $a \\ne 5$",
      "$a \\ne -5$, $a \\ne 1$",
      "$a \\ne 2$",
      "$a \\ne -1$, $a \\ne 5$",
      "$a \\ne 5$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하면 $9x^2 + 9x - 4 = (a - 2)^2 x^2 + 7$이므로\n$\\{9 - (a - 2)^2\\}x^2 + 9x - 11 = 0$이다.\n이 식이 $x$에 대한 이차방정식이 되려면 $x^2$의 계수가 $0$이 아니어야 하므로\n$(a - 2)^2 \\ne 9 \\implies a - 2 \\ne \\pm 3$, 즉 $a \\ne -1$이고 $a \\ne 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변의 $x^2$ 항을 한쪽으로 모아 계수가 $0$이 되지 않을 조건을 푸는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(a - 2)^2 \\ne 9$에서 $a - 2 \\ne 3$과 $a - 2 \\ne -3$을 모두 구한다.",
    "decisiveStep": "$a \\ne -1$과 $a \\ne 5$ 두 조건을 모두 찾는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식과 그 해",
      "l4": "이차방정식의 뜻과 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUAD_EQ_COND_PARAM",
      "templateKey": null,
      "why": "이차방정식 조건"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EQ_DEF"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식"
          },
          {
            "term": "이차방정식조건"
          }
        ],
        "goal": [
          {
            "term": "a의조건"
          }
        ],
        "method": [
          {
            "term": "이차항계수!=0"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 중근 조건",
    "category": "이차방정식",
    "tags": [
      "중근조건",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 + kx + 36 = 0$이 중근을 가질 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$12$",
      "$-12$",
      "$\\pm 6$",
      "$6$",
      "$\\pm 12$"
    ],
    "answer": "⑤",
    "solution": "$x^2 + kx + 36 = (x \\pm 6)^2 = 0$이 되어야 하므로 $k = \\pm 2 \\times 6 = \\pm 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $36$으로부터 중근을 갖게 하는 일차항 계수 $k$를 양·음 모두 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$k = \\pm 2\\sqrt{36}$으로 두 값을 모두 구한다.",
    "decisiveStep": "$k = \\pm 12$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식과 그 해",
      "l4": "이차방정식의 뜻과 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUAD_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 조건"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_TRINOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+kx+36=0"
          },
          {
            "term": "중근"
          }
        ],
        "goal": [
          {
            "term": "상수k"
          }
        ],
        "method": [
          {
            "term": "완전제곱식조건"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "큰 수의 제곱근 정수·소수 부분과 유리화",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분소수부분",
      "분모의유리화"
    ],
    "content": "【서술형 1】 다음 물음에 답하시오. [5점]<br>(1) $\\sqrt{2016^2 + 3}$의 소수 부분을 $a$라 할 때, $a$를 나타내시오. [$1$점]<br>(2) $\\sqrt{2016^2 - 4 \\times 2016 + 3}$의 정수 부분을 $b$라 할 때, $b$의 값을 구하시오. [$2$점]<br>(3) $\\dfrac{3 - ab}{a}$의 정수 부분을 구하시오. [$2$점]",
    "choices": [],
    "answer": "(1) $\\sqrt{2016^2 + 3} - 2016$  (2) $2013$  (3) $2019$",
    "solution": "(1) $2016^2 < 2016^2 + 3 < (2016 + 1)^2$이므로 $2016 < \\sqrt{2016^2 + 3} < 2017$이다.\n따라서 정수 부분은 $2016$이고, 소수 부분 $a = \\sqrt{2016^2 + 3} - 2016$이다.\n(2) $2016^2 - 4 \\times 2016 + 3 = (2016 - 2)^2 - 1 = 2014^2 - 1$이고\n$2013^2 < 2014^2 - 1 < 2014^2$이므로 $2013 < \\sqrt{2014^2 - 1} < 2014$이다.\n따라서 정수 부분 $b = 2013$이다.\n(3) $\\dfrac{3 - ab}{a} = \\dfrac{3}{a} - b$이고,\n$\\dfrac{3}{a} = \\dfrac{3}{\\sqrt{2016^2 + 3} - 2016} = \\dfrac{3(\\sqrt{2016^2 + 3} + 2016)}{(2016^2 + 3) - 2016^2} = \\sqrt{2016^2 + 3} + 2016$이다.\n따라서 $\\dfrac{3 - ab}{a} = (\\sqrt{2016^2 + 3} + 2016) - 2013 = \\sqrt{2016^2 + 3} + 3$이다.\n$2016 < \\sqrt{2016^2 + 3} < 2017$이므로 $2019 < \\sqrt{2016^2 + 3} + 3 < 2020$이다.\n그러므로 $\\dfrac{3 - ab}{a}$의 정수 부분은 $2019$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식과의 비교로 큰 수의 정수·소수 부분을 구한 뒤 분모의 유리화를 거쳐 최종 정수 부분을 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$\\frac{3}{a} = \\sqrt{2016^2+3}+2016$으로 유리화하고 $b=2013$을 빼서 범위를 평가한다.",
    "decisiveStep": "$\\sqrt{2016^2 + 3} + 3$의 정수 부분이 $2019$임을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_LARGE_SQRT_INT_FRAC",
      "templateKey": null,
      "why": "큰 수 제곱근 정수·소수 부분"
    },
    "crossConceptKeys": [
      "CC_INTEGER_FRACTIONAL_PART",
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "√(2016^2+3)"
          },
          {
            "term": "√(2016^2-4*2016+3)"
          }
        ],
        "goal": [
          {
            "term": "(3-ab)/a정수부분"
          }
        ],
        "method": [
          {
            "term": "부등식범위"
          },
          {
            "term": "유리화"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근의 덧셈·뺄셈과 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "분모의유리화"
    ],
    "content": "【서술형 2】 $\\sqrt{45} - \\dfrac{10}{\\sqrt{5}} + \\sqrt{80}$을 계산하시오. [5점]",
    "choices": [],
    "answer": "$5\\sqrt{5}$",
    "solution": "$\\sqrt{45} = 3\\sqrt{5}$, $\\dfrac{10}{\\sqrt{5}} = \\dfrac{10\\sqrt{5}}{5} = 2\\sqrt{5}$, $\\sqrt{80} = 4\\sqrt{5}$이다.\n따라서 $\\sqrt{45} - \\dfrac{10}{\\sqrt{5}} + \\sqrt{80} = 3\\sqrt{5} - 2\\sqrt{5} + 4\\sqrt{5} = 5\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 변형과 분모의 유리화를 이용해 $k\\sqrt{5}$ 꼴로 계산하는 기본 서술형이다.",
    "level": "하",
    "primaryMethod": "세 항을 각각 $k\\sqrt{5}$ 꼴로 바꾼 뒤 계수끼리 계산한다.",
    "decisiveStep": "$3\\sqrt{5} - 2\\sqrt{5} + 4\\sqrt{5} = 5\\sqrt{5}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ADD_SUB",
      "templateKey": null,
      "why": "제곱근 덧셈뺄셈"
    },
    "crossConceptKeys": [
      "CC_RADICAL_ADD_SUB",
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "제곱근3항식"
          }
        ],
        "goal": [
          {
            "term": "계산결과"
          }
        ],
        "method": [
          {
            "term": "근호변형"
          },
          {
            "term": "유리화"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "항이 4개인 식의 인수분해와 공통인수",
    "category": "인수분해",
    "tags": [
      "항이4개인식",
      "공통인수"
    ],
    "content": "【서술형 3】 두 다항식 $x^2 y - x y^2 - 4x + 4y$와 $(x - y)(y + z) - (x - z)(y - x)$에 대하여 다음 물음에 답하시오. [5점]<br>(1) 두 다항식을 각각 인수분해하시오. [각 $2$점, 총 $4$점]<br>(2) 두 다항식에 공통으로 들어 있는 인수를 구하시오. [$1$점]",
    "choices": [],
    "answer": "(1) $(x - y)(xy - 4)$, $(x - y)(x + y)$  (2) $x - y$",
    "solution": "(1)\n• $x^2 y - x y^2 - 4x + 4y = xy(x - y) - 4(x - y) = (x - y)(xy - 4)$\n• $(x - y)(y + z) - (x - z)(y - x) = (x - y)(y + z) + (x - z)(x - y) = (x - y)(y + z + x - z) = (x - y)(x + y)$\n(2) 두 다항식에 공통으로 들어 있는 인수는 $x - y$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 반전 $y-x = -(x-y)$와 두 항씩 묶기를 이용해 두 다항식을 인수분해하고 공통인수를 찾는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "첫째 식은 두 항씩 묶고, 둘째 식은 $-(y-x) = (x-y)$로 부호를 맞추어 묶는다.",
    "decisiveStep": "두 식의 공통인수 $x - y$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_POLY_COMMON_FACTOR",
      "templateKey": null,
      "why": "두 다항식 인수분해와 공통인수"
    },
    "crossConceptKeys": [
      "CC_GROUPING_FACTORIZATION",
      "CC_COMMON_FACTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "두다항식"
          }
        ],
        "goal": [
          {
            "term": "인수분해와공통인수"
          }
        ],
        "method": [
          {
            "term": "두항씩묶기"
          },
          {
            "term": "부호맞추기"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정사각형 주변 산책로의 둘레와 넓이",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "도형응용"
    ],
    "content": "【서술형 4】 한 변의 길이가 $r\\,\\text{m}$인 정사각형 모양의 화단 주변에 폭이 $3a\\,\\text{m}$인 산책로가 있다. 바깥 경계도 화단과 대응하는 변이 평행한 정사각형이며, 마주하는 안팎 경계선의 거리는 $3a$이다. 양쪽 경계에서 같은 거리에 있는 정사각형의 둘레를 $l\\,\\text{m}$라 할 때, 다음 물음에 답하시오. [5점]<br>(1) $l$을 $a, r$을 사용하여 나타내시오. [$3$점]<br>(2) 이 산책로의 넓이를 $a, l$을 사용하여 나타내시오. [$2$점]",
    "choices": [],
    "answer": "(1) $l = 4r + 12a$ (또는 $4(r + 3a)$)  (2) $3al$",
    "solution": "(1) 산책로의 한가운데를 지나는 점선은 한 변의 길이가 $r + 2 \\times \\dfrac{3a}{2} = r + 3a$인 정사각형의 둘레이므로\n$l = 4(r + 3a) = 4r + 12a$이다.\n(2) 산책로의 바깥쪽 정사각형의 한 변의 길이는 $r + 6a$이므로 산책로의 넓이는 합차 공식에 의하여\n$(r + 6a)^2 - r^2 = \\{(r + 6a) + r\\}\\{(r + 6a) - r\\} = (2r + 6a) \\times 6a = 12a(r + 3a) = 3a \\times 4(r + 3a) = 3al$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "안쪽 채운 정사각형이 화단, 바깥 경계까지의 띠가 폭 3a m인 산책로다. 두 경계 사이의 점선은 양쪽 경계에서 같은 거리에 있다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "화단의 변에서 양쪽으로 산책로 폭의 절반씩 늘리면 점선의 한 변이 r+3a m이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산책로 중앙선 길이 $l$을 구한 뒤 합차 공식으로 구한 산책로 넓이를 $a, l$의 식으로 변환하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "중앙 점선 정사각형의 한 변 $r + 3a$로 $l = 4(r+3a)$를 구하고, 넓이 $(r+6a)^2 - r^2$을 합차 공식으로 인수분해한다.",
    "decisiveStep": "$12a(r + 3a) = 3a \\cdot 4(r + 3a) = 3al$을 도출하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_WALKWAY_AREA_FACTOR",
      "templateKey": null,
      "why": "산책로 둘레와 넓이"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES"
    ],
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
            "term": "한변r정사각형"
          },
          {
            "term": "폭3a산책로"
          }
        ],
        "goal": [
          {
            "term": "l과넓이"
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
    "image": "assets/images/16_경북장흥중_1학기_중간_중3_유사2/q24-problem.svg",
    "imageSizeOverride": "tall",
    "imageAlt": "안쪽 채운 정사각형이 화단, 바깥 경계까지의 띠가 폭 3a m인 산책로다. 두 경계 사이의 점선은 양쪽 경계에서 같은 거리에 있다.",
    "imageCaption": "정사각형 화단과 산책로 (개형)",
    "imageScale": 95,
    "solutionImage": "assets/images/16_경북장흥중_1학기_중간_중3_유사2/q24-solution.svg",
    "solutionImageAlt": "화단의 변에서 양쪽으로 산책로 폭의 절반씩 늘리면 점선의 한 변이 r+3a m이다.",
    "solutionImageCaption": "산책로 가운데를 지나는 정사각형"
  }
];
