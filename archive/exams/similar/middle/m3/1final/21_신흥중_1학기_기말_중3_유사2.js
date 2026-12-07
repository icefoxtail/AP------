/* 2021학년도 신흥중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "21_신흥중_1학기_기말_중3_유사2";
window.examDisplayTitle = "21_신흥중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "21_신흥중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/21_신흥중_1학기_기말_중3_기출.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-12-03"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 판별 (개수)",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식 판별"
    ],
    "content": "다음 〈보기〉의 식 중 $x$에 대한 이차방정식인 것의 개수는? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $x(x - 3) = 2x^2 + 1$<br>\nㄴ. $(2x + 1)^2 = 4x^2 - 5x$<br>\nㄷ. $\\dfrac{3}{x^2} + x = 2$<br>\nㄹ. $x^2 - 4x + 7$<br>\nㅁ. $(x + 2)(x - 2) = 2(x - 1)$\n</div>",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "각 식을 정리하면 다음과 같다.\nㄱ. $x^2 - 3x = 2x^2 + 1 \\implies x^2 + 3x + 1 = 0$ (이차방정식)\nㄴ. $4x^2 + 4x + 1 = 4x^2 - 5x \\implies 9x + 1 = 0$ (일차방정식)\nㄷ. 분모에 $x^2$이 있으므로 이차방정식이 아니다.\nㄹ. 등호가 없으므로 방정식이 아니다.\nㅁ. $x^2 - 4 = 2x - 2 \\implies x^2 - 2x - 2 = 0$ (이차방정식)\n따라서 이차방정식인 것은 ㄱ, ㅁ의 $2$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "전개·이항 후 $x^2$항의 소거 여부와 등호, 분모 미지수 유무를 모두 판별한다.",
    "level": "하",
    "primaryMethod": "각 식을 한쪽으로 이항하여 $ax^2+bx+c=0\\ (a\\ne 0)$ 꼴이 되는 식의 개수를 센다.",
    "decisiveStep": "ㄴ은 $4x^2$이 소거되고 ㄷ은 분모에 $x^2$이 있으며 ㄹ은 등호가 없음을 구분하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉에서 이차방정식인 것의 개수 세기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식의 개수"
          }
        ],
        "method": [
          {
            "term": "전개·이항"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해 후 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "인수분해"
    ],
    "content": "이차방정식 $6x^2 + 11x - 10 = 0$의 두 근 중 큰 근을 $\\alpha$, 작은 근을 $\\beta$라 할 때, $\\alpha - \\beta$의 값은? [3점]",
    "choices": [
      "$-\\dfrac{19}{6}$",
      "$\\dfrac{7}{6}$",
      "$\\dfrac{11}{6}$",
      "$\\dfrac{13}{6}$",
      "$\\dfrac{19}{6}$"
    ],
    "answer": "⑤",
    "solution": "$6x^2 + 11x - 10 = (2x + 5)(3x - 2) = 0$이므로\n$x = -\\dfrac{5}{2}$ 또는 $x = \\dfrac{2}{3}$이다.\n따라서 $\\alpha = \\dfrac{2}{3}$, $\\beta = -\\dfrac{5}{2}$이므로\n$\\alpha - \\beta = \\dfrac{2}{3} - \\left(-\\dfrac{5}{2}\\right) = \\dfrac{4 + 15}{6} = \\dfrac{19}{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $6$인 식을 인수분해하여 큰 근과 작은 근의 차를 계산한다.",
    "level": "하",
    "primaryMethod": "$(2x+5)(3x-2)=0$으로 인수분해해 두 근을 구하고 큰 근에서 작은 근을 뺀다.",
    "decisiveStep": "음수 근을 뺄 때 부호에 주의해 $\\frac{4+15}{6}=\\frac{19}{6}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "기본 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수분해 후 큰 근과 작은 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "6x^2+11x-10=0"
          }
        ],
        "goal": [
          {
            "term": "α-β"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": [
          {
            "term": "α>β"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근이 주어진 이차방정식의 계수",
    "category": "이차방정식",
    "tags": [
      "중근",
      "계수 결정"
    ],
    "content": "이차방정식 $2x^2 + mx + n = 0$이 중근 $x = -3$을 가질 때, 상수 $m, n$에 대하여 $n - m$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$6$",
      "$12$",
      "$18$",
      "$30$"
    ],
    "answer": "②",
    "solution": "중근이 $x = -3$이고 $x^2$의 계수가 $2$인 이차방정식은\n$2(x + 3)^2 = 2(x^2 + 6x + 9) = 2x^2 + 12x + 18 = 0$\n계수를 비교하면 $m = 12$, $n = 18$이므로\n$n - m = 18 - 12 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "이차항 계수가 $2$인 완전제곱식 $2(x+3)^2$을 전개해 계수를 비교한다.",
    "level": "하",
    "primaryMethod": "$2(x+3)^2=0$을 전개하여 $m=12, n=18$을 구한 뒤 $n-m$을 계산한다.",
    "decisiveStep": "이차항 계수 $2$를 빠뜨리지 않고 $(x+3)^2$에 곱해 전개하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "이차항 계수가 2이고 중근이 주어진 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+mx+n=0, 중근 x=-3"
          }
        ],
        "goal": [
          {
            "term": "n-m"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
    "templateKey": "TPL_M3_CALCULATE_PARAMETER_DIFFERENCE_FROM_DOUBLE_ROOT"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근의 곱을 이용한 연동 방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $x^2 - 5x - 3 = 0$의 두 근의 곱이 이차방정식 $x^2 + 4x + k = 0$의 한 근일 때, 이차방정식 $x^2 + 4x + k = 0$의 다른 한 근은? (단, $k$는 상수이다.) [4점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2 - 5x - 3 = 0$의 두 근을 $\\alpha, \\beta$라 하면\n$(x - \\alpha)(x - \\beta) = x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0$\n계수를 비교하면 두 근의 곱은 $\\alpha\\beta = -3$이다.\n$x = -3$을 $x^2 + 4x + k = 0$에 대입하면 $(-3)^2 + 4(-3) + k = 0 \\implies k = 3$이다.\n$x^2 + 4x + 3 = (x + 3)(x + 1) = 0$이므로 다른 한 근은 $-1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 방정식의 두 근의 곱을 구해 두 번째 방정식에 대입하고 나머지 근까지 구한다.",
    "level": "중",
    "primaryMethod": "상수항 비교로 두 근의 곱 $-3$을 구해 대입하여 $k=3$을 찾고 인수분해한다.",
    "decisiveStep": "$k=3$에서 멈추지 않고 $(x+3)(x+1)=0$의 다른 근 $-1$까지 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "근의 조건과 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근의 곱이 다른 방정식의 한 근일 때 나머지 근 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-5x-3=0, x^2+4x+k=0"
          }
        ],
        "goal": [
          {
            "term": "다른 한 근"
          }
        ],
        "method": [
          {
            "term": "계수 비교·대입·인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_ROOT_COEFFICIENT"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 꼴 변형",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $3x^2 - 18x + 12 = 0$을 $(x + a)^2 = b$의 꼴로 나타낼 때, 상수 $a, b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$-8$",
      "$-2$",
      "$2$",
      "$8$",
      "$14$"
    ],
    "answer": "④",
    "solution": "양변을 $3$으로 나누면 $x^2 - 6x + 4 = 0$, 상수항을 이항하면 $x^2 - 6x = -4$이다.\n양변에 $\\left(\\dfrac{-6}{2}\\right)^2 = 9$를 더하면\n$x^2 - 6x + 9 = -4 + 9 \\implies (x - 3)^2 = 5$\n따라서 $a = -3$, $b = 5$이므로 $b - a = 5 - (-3) = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "양변을 $3$으로 나눈 뒤 완전제곱식으로 변형하여 $a, b$의 부호를 정확히 구한다.",
    "level": "중",
    "primaryMethod": "양변을 $3$으로 나누고 상수 $9$를 양변에 더해 $(x-3)^2=5$로 변형한다.",
    "decisiveStep": "$(x+a)^2$ 꼴에서 $a=-3$임을 확인하고 $b-a=5-(-3)=8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "이차방정식을 완전제곱식 꼴로 변형해 차 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-18x+12=0"
          }
        ],
        "goal": [
          {
            "term": "b-a"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_COMPLETION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정수 근을 갖기 위한 자연수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "정수 조건"
    ],
    "content": "이차방정식 $x^2 - 6x + k - 2 = 0$의 두 근이 모두 정수가 되도록 하는 모든 자연수 $k$의 값의 합은? [5점]",
    "choices": [
      "$19$",
      "$21$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "④",
    "solution": "$x^2 - 6x + k - 2 = 0$을 완전제곱식 꼴로 변형하면\n$(x - 3)^2 = 9 - (k - 2) = 11 - k$\n따라서 $x = 3 \\pm \\sqrt{11 - k}$이다.\n두 근이 모두 정수가 되려면 $11 - k$가 $0$ 또는 제곱수이어야 하므로\n$11 - k = 0, 1, 4, 9$\n이때 $k = 11, 10, 7, 2$이고 모두 자연수이므로 구하는 합은\n$11 + 10 + 7 + 2 = 30$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 변형 후 근호 안이 $0$ 또는 제곱수가 되는 자연수 $k$를 빠짐없이 찾아야 한다.",
    "level": "상",
    "primaryMethod": "$(x-3)^2=11-k$로 변형해 $11-k$가 $0$ 또는 제곱수가 되는 자연수 $k$를 구한다.",
    "decisiveStep": "$11-k=0$일 때 중근 $x=3$도 정수임을 포함하여 $k=11$을 빠뜨리지 않는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "해의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "정수 근을 갖기 위한 자연수 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-6x+k-2=0"
          }
        ],
        "goal": [
          {
            "term": "모든 자연수 k의 합"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·제곱수 조건"
          }
        ],
        "condition": [
          {
            "term": "두 근 모두 정수, k 자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근이 주어진 이차방정식의 계수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "계수 비교"
    ],
    "content": "이차방정식 $4x^2 + px + q = 0$의 두 근이 $x = -\\dfrac{1}{2}$ 또는 $x = \\dfrac{3}{2}$일 때, $p - q$의 값은? (단, $p, q$는 상수이다.) [4점]",
    "choices": [
      "$-7$",
      "$-4$",
      "$-1$",
      "$1$",
      "$7$"
    ],
    "answer": "③",
    "solution": "두 근이 $-\\dfrac{1}{2}, \\dfrac{3}{2}$이고 $x^2$의 계수가 $4$인 이차방정식은\n$4\\left(x + \\dfrac{1}{2}\\right)\\left(x - \\dfrac{3}{2}\\right) = (2x + 1)(2x - 3) = 4x^2 - 4x - 3 = 0$\n계수를 비교하면 $p = -4$, $q = -3$이므로\n$p - q = -4 - (-3) = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 분수 근으로 인수분해 식을 세워 계수 $4$를 분배한 뒤 $p, q$를 비교한다.",
    "level": "중",
    "primaryMethod": "$4(x+\\frac{1}{2})(x-\\frac{3}{2})=(2x+1)(2x-3)$을 전개해 $p, q$를 구한다.",
    "decisiveStep": "부호에 주의해 $p=-4, q=-3$을 구하고 $p-q=-1$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 분수 근이 주어진 이차방정식의 계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2+px+q=0, 두 근 -1/2, 3/2"
          }
        ],
        "goal": [
          {
            "term": "p-q"
          }
        ],
        "method": [
          {
            "term": "방정식 복원·전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_ROOT_COEFFICIENT"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "복잡한 계수의 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "복잡한 이차방정식"
    ],
    "content": "이차방정식 $\\dfrac{x(x - 3)}{4} = 0.5x + \\dfrac{3}{4}$의 해가 $x = \\dfrac{A \\pm \\sqrt{B}}{2}$일 때, 유리수 $A, B$에 대하여 $B - A$의 값은? [4점]",
    "choices": [
      "$22$",
      "$27$",
      "$30$",
      "$32$",
      "$42$"
    ],
    "answer": "④",
    "solution": "양변에 $4$를 곱하면\n$x(x - 3) = 2x + 3 \\implies x^2 - 3x = 2x + 3 \\implies x^2 - 5x - 3 = 0$\n근의 공식을 적용하면\n$x = \\dfrac{5 \\pm \\sqrt{(-5)^2 - 4 \\cdot 1 \\cdot (-3)}}{2} = \\dfrac{5 \\pm \\sqrt{37}}{2}$\n따라서 $A = 5$, $B = 37$이므로 $B - A = 37 - 5 = 32$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수와 소수를 정수 계수로 바꾼 뒤 근의 공식으로 해를 구해 $B-A$를 계산한다.",
    "level": "중",
    "primaryMethod": "양변에 $4$를 곱해 $x^2-5x-3=0$으로 정리하고 근의 공식을 적용한다.",
    "decisiveStep": "$0.5x \\times 4 = 2x$를 좌변으로 이항해 $-5x$를 얻고 근의 공식의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "복잡한 이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분수·소수 혼합 이차방정식의 근의 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x(x-3)/4=0.5x+3/4"
          }
        ],
        "goal": [
          {
            "term": "B-A"
          }
        ],
        "method": [
          {
            "term": "정수화·근의 공식"
          }
        ],
        "condition": [
          {
            "term": "A, B 유리수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_ROOT_FORMULA"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이등변삼각형과 닮음을 이용한 황금비",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "닮음"
    ],
    "content": "다음 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 2$이고 $\\angle\\mathrm{A} = 36^\\circ$인 이등변삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B}$의 이등분선이 변 $\\mathrm{AC}$와 만나는 점을 $\\mathrm{D}$라 할 때, $\\overline{\\mathrm{BC}}$의 길이는? [5점]",
    "choices": [
      "$\\dfrac{-1 + \\sqrt{5}}{2}$",
      "$\\sqrt{5} - 1$",
      "$\\dfrac{1 + \\sqrt{5}}{2}$",
      "$2\\sqrt{5} - 2$",
      "$1 + \\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이고 $\\angle\\mathrm{A} = 36^\\circ$이므로 $\\angle\\mathrm{B} = \\angle\\mathrm{C} = 72^\\circ$이다.\n$\\mathrm{BD}$가 $\\angle\\mathrm{B}$의 이등분선이므로 $\\angle\\mathrm{ABD} = \\angle\\mathrm{CBD} = 36^\\circ$이고, $\\angle\\mathrm{BDC} = 72^\\circ$이다.\n따라서 $\\triangle\\mathrm{ABD}$와 $\\triangle\\mathrm{BCD}$는 모두 이등변삼각형이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}} = \\overline{\\mathrm{BC}} = x$라 하면 $\\overline{\\mathrm{DC}} = 2 - x$이다.\n$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{BCD}$ (AA 닮음)이므로\n$2 : x = x : (2 - x) \\implies x^2 = 4 - 2x \\implies x^2 + 2x - 4 = 0$\n근의 공식에서 $x = -1 \\pm \\sqrt{5}$이고 $x > 0$이므로 $\\overline{\\mathrm{BC}} = -1 + \\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "이등변삼각형 ABC(꼭지각 36°, 변 길이 2)와 각의 이등분선 BD 정밀 작도 엔진 연동 대기",
      "diagramType": "isosceles_36_72_72_bisector",
      "elements": [
        "이등변삼각형 ABC (AB=AC=2, ∠A=36°)",
        "∠B의 이등분선 BD (D는 AC 위)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각의 크기를 구해 이등변삼각형과 AA 닮음을 찾고 비례식으로 이차방정식을 세운다.",
    "level": "상",
    "primaryMethod": "$36^\\circ, 72^\\circ$ 이등변삼각형의 닮음비 $2:x=x:(2-x)$를 세워 근의 공식으로 푼다.",
    "decisiveStep": "$\\overline{\\mathrm{AD}}=\\overline{\\mathrm{BD}}=\\overline{\\mathrm{BC}}$임을 각도로 증명해 $\\overline{\\mathrm{DC}}=2-x$를 놓는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "도형·닮음 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "36°-72°-72° 이등변삼각형 닮음과 황금비"
    },
    "crossConceptKeys": [
      "M2-06-SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "AB=AC=2, ∠A=36°, ∠B 이등분선 BD"
          }
        ],
        "goal": [
          {
            "term": "BC의 길이"
          }
        ],
        "method": [
          {
            "term": "이등변삼각형·AA닮음·근의 공식"
          }
        ],
        "condition": [
          {
            "term": "길이 양수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q09-problem.plan.json",
    "image": "assets/images/21_신흥중_1학기_기말_중3_유사2/q09-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은? [3점]",
    "choices": [
      "밑면의 반지름의 길이가 $x\\text{ cm}$이고 높이가 $6\\text{ cm}$인 원뿔의 부피 $y\\text{ cm}^3$",
      "한 변의 길이가 $(2x + 1)\\text{ cm}$인 정삼각형의 둘레의 길이 $y\\text{ cm}$",
      "$200\\text{ km}$의 거리를 시속 $x\\text{ km}$로 달릴 때 걸리는 시간 $y$시간",
      "$y = 2x^2 - x(2x - 5)$",
      "가로가 $x + 3$, 세로가 $x - 1$, 높이가 $x$인 직육면체의 부피 $y$"
    ],
    "answer": "①",
    "solution": "각 문장을 식으로 나타내면\n② $y = 3(2x + 1) = 6x + 3$ (일차함수)\n③ $y = \\dfrac{200}{x}$ (분모에 $x$가 있으므로 이차함수가 아니다.)\n① $y = \\dfrac{1}{3}\\pi x^2 \\cdot 6 = 2\\pi x^2$ (이차함수)\n④ $y = 2x^2 - 2x^2 + 5x = 5x$ (일차함수)\n⑤ $y = x(x + 3)(x - 1) = x^3 + 2x^2 - 3x$ (삼차함수)\n따라서 이차함수인 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "각 상황과 식을 $y$에 대한 식으로 세워 이차식인지 판별한다.",
    "level": "하",
    "primaryMethod": "다섯 가지 보기를 각각 $y$와 $x$의 관계식으로 나타내어 $x^2$항만 남는 다항함수를 찾는다.",
    "decisiveStep": "원뿔의 부피 공식 $\\frac{1}{3}\\pi r^2 h$를 적용해 $y=2\\pi x^2$이 이차함수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "실생활·식 중 이차함수인 것 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 관계식/상황"
          }
        ],
        "goal": [
          {
            "term": "이차함수인 것"
          }
        ],
        "method": [
          {
            "term": "관계식 세우기"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
    "templateKey": "TPL_M3_SELECT_QUADRATIC_FUNCTION_WORD_PROBLEM"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "함숫값 조건을 이용한 미정계수 및 함숫값",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "함숫값"
    ],
    "content": "이차함수 $f(x) = 2x^2 + ax - 3$에 대하여 $f(-2) = 9$일 때, $f(3)$의 값은? (단, $a$는 상수이다.) [3점]",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$15$",
      "$21$"
    ],
    "answer": "③",
    "solution": "$f(-2) = 2(-2)^2 + a(-2) - 3 = 8 - 2a - 3 = 5 - 2a = 9$이므로\n$-2a = 4 \\implies a = -2$\n따라서 $f(x) = 2x^2 - 2x - 3$이므로\n$f(3) = 2 \\cdot 3^2 - 2 \\cdot 3 - 3 = 18 - 6 - 3 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(-2)=9$로 $a$를 결정한 뒤 $f(3)$을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-2$를 대입해 $a=-2$를 구하고 $x=3$을 대입해 $f(3)$을 구한다.",
    "decisiveStep": "$f(-2)$ 계산에서 $(-2)^2=4$와 $-2a$의 부호를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "함숫값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "함숫값 조건으로 상수 결정 후 다른 함숫값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=2x^2+ax-3, f(-2)=9"
          }
        ],
        "goal": [
          {
            "term": "f(3)"
          }
        ],
        "method": [
          {
            "term": "대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭 이차함수 그래프와 지나는 점",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "대칭이동"
    ],
    "content": "원점을 꼭짓점으로 하고 점 $(-2, 12)$를 지나는 이차함수의 그래프와 $x$축에 대하여 대칭인 그래프가 점 $(k, -27)$을 지날 때, 양수 $k$의 값은? [3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$9$"
    ],
    "answer": "②",
    "solution": "원점을 꼭짓점으로 하는 이차함수의 식을 $y = ax^2$이라 하자.\n점 $(-2, 12)$를 지나므로 $12 = a(-2)^2 = 4a \\implies a = 3$, 즉 $y = 3x^2$이다.\n이 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = -3x^2$이다.\n점 $(k, -27)$을 지나므로 $-27 = -3k^2 \\implies k^2 = 9$이고, $k > 0$이므로 $k = 3$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원점을 꼭짓점으로 하고 (-2,12)를 지나는 y=3x^2와 x축 대칭 포물선 y=-3x^2 작도 엔진 연동 대기",
      "diagramType": "symmetric_parabolas_origin",
      "elements": [
        "x축, y축, 원점 O",
        "y=3x^2 포물선과 점 (-2,12)",
        "x축 대칭 포물선 y=-3x^2"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2$의 식을 구한 뒤 $x$축 대칭 식 $y=-ax^2$에 점을 대입해 양수 $k$를 구한다.",
    "level": "하",
    "primaryMethod": "$(-2, 12)$를 대입해 $y=3x^2$을 구하고 $x$축 대칭 식 $y=-3x^2$에 $(k, -27)$을 대입한다.",
    "decisiveStep": "$k^2=9$에서 양수 조건 $k>0$으로 $k=3$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "원점 꼭짓점 이차함수의 x축 대칭 그래프 위 점 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (0,0), 점 (-2,12), x축 대칭 그래프 위 점 (k,-27)"
          }
        ],
        "goal": [
          {
            "term": "양수 k"
          }
        ],
        "method": [
          {
            "term": "대입·대칭성"
          }
        ],
        "condition": [
          {
            "term": "k>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_REFLECTION",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q12-problem.plan.json",
    "image": "assets/images/21_신흥중_1학기_기말_중3_유사2/q12-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 사이에 내접하는 정사각형의 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "도형의 활용"
    ],
    "content": "각 변이 좌표축과 평행한 정사각형 $\\mathrm{ABCD}$가 제$1$사분면 위에 있다. 두 꼭짓점 $\\mathrm{A, C}$는 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프 위에 있고, 꼭짓점 $\\mathrm{B}$는 이차함수 $y = 2x^2$의 그래프 위에 있을 때, 정사각형 $\\mathrm{ABCD}$의 넓이는? (단, 점 $\\mathrm{B}$는 점 $\\mathrm{A}$의 위쪽에, 점 $\\mathrm{C}$는 점 $\\mathrm{B}$의 오른쪽에 있다.) [5점]",
    "choices": [
      "$\\dfrac{1}{9}$",
      "$\\dfrac{2}{9}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{8}{9}$",
      "$\\dfrac{16}{9}$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{A}$의 $x$좌표를 $t$ ($t > 0$)라 하면 $\\mathrm{A}\\left(t, \\dfrac{1}{2}t^2\\right)$, $\\mathrm{B}(t, 2t^2)$이다.\n정사각형 $\\mathrm{ABCD}$의 한 변의 길이를 $s$라 하면\n$s = \\overline{\\mathrm{AB}} = 2t^2 - \\dfrac{1}{2}t^2 = \\dfrac{3}{2}t^2$\n점 $\\mathrm{C}$의 좌표는 $(t + s, 2t^2) = \\left(t + \\dfrac{3}{2}t^2,\\ 2t^2\\right)$이고, 이 점이 $y = \\dfrac{1}{2}x^2$ 위에 있으므로\n$\\dfrac{1}{2}\\left(t + \\dfrac{3}{2}t^2\\right)^2 = 2t^2 \\implies \\left(t + \\dfrac{3}{2}t^2\\right)^2 = 4t^2$\n$t > 0$이므로 $t + \\dfrac{3}{2}t^2 = 2t \\implies \\dfrac{3}{2}t^2 = t \\implies t = \\dfrac{2}{3}$\n따라서 한 변의 길이는 $s = \\dfrac{3}{2} \\cdot \\left(\\dfrac{2}{3}\\right)^2 = \\dfrac{2}{3}$이므로 넓이는 $\\left(\\dfrac{2}{3}\\right)^2 = \\dfrac{4}{9}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "제1사분면 위 두 포물선 y=(1/2)x^2, y=2x^2와 내접 정사각형 ABCD 작도 엔진 연동 대기",
      "diagramType": "two_parabolas_inscribed_square",
      "elements": [
        "제1사분면 좌표축",
        "포물선 y=(1/2)x^2, y=2x^2",
        "정사각형 ABCD (A, C는 y=(1/2)x^2 위, B는 y=2x^2 위)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $\\mathrm{A}$의 좌표를 문자로 두고 정사각형의 가로·세로 길이가 같음을 이용해 이차함수의 방정식을 푼다.",
    "level": "상",
    "primaryMethod": "$\\mathrm{A}(t, \\frac{1}{2}t^2), \\mathrm{B}(t, 2t^2)$에서 한 변 $s=\\frac{3}{2}t^2$을 구해 $\\mathrm{C}(t+s, 2t^2)$를 $y=\\frac{1}{2}x^2$에 대입한다.",
    "decisiveStep": "$\\frac{1}{2}(t+\\frac{3}{2}t^2)^2=2t^2$에서 $t>0$ 조건으로 양의 제곱근을 취해 $t=\\frac{2}{3}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프와 도형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 이차함수 그래프 사이의 정사각형 넓이"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(1/2)x^2 위 A, C, y=2x^2 위 B, 제1사분면 정사각형 ABCD"
          }
        ],
        "goal": [
          {
            "term": "정사각형 ABCD의 넓이"
          }
        ],
        "method": [
          {
            "term": "좌표 설정·등식 풀이"
          }
        ],
        "condition": [
          {
            "term": "제1사분면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_AREA_CONDITION",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q13-problem.plan.json",
    "image": "assets/images/21_신흥중_1학기_기말_중3_유사2/q13-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 두 포물선 사이의 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "도형의 넓이"
    ],
    "content": "두 이차함수 $y = \\dfrac{1}{2}x^2$, $y = \\dfrac{1}{2}x^2 + 3$의 그래프와 두 직선 $x = -1$, $x = 2$로 둘러싸인 부분의 넓이는? [5점]",
    "choices": [
      "$\\dfrac{9}{2}$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$f(x)=\\dfrac12x^2$라 두면 $-1\\le x\\le2$에서 $0\\le f(x)\\le2$이다. 두 그래프로 둘러싸인 영역을 $y=3$으로 자른다. 위쪽 조각 $3\\le y\\le f(x)+3$을 아래로 $3$만큼 옮기면 $0\\le y\\le f(x)$가 된다. 남은 $f(x)\\le y\\le3$ 부분과 합치면 가로 $2-(-1)=3$, 세로 $3$인 직사각형이므로 넓이는 $9$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 포물선 y=(1/2)x^2, y=(1/2)x^2+3과 x=-1, x=2 사이 색칠 영역 작도 엔진 연동 대기",
      "diagramType": "shifted_parabolas_shaded_area",
      "elements": [
        "포물선 y=(1/2)x^2, y=(1/2)x^2+3",
        "직선 x=-1, x=2",
        "둘러싸인 색칠 영역"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동으로 곡선 부분의 넓이가 상쇄되어 평행사변형(직사각형)의 넓이와 같아짐을 이용한다.",
    "level": "중",
    "primaryMethod": "두 포물선의 $y$축 평행이동 거리 $3$과 두 직선 사이의 폭 $2-(-1)=3$을 곱한다.",
    "decisiveStep": "구간 $[-1, 2]$에서도 평행이동 폭 $3$이 일정하여 넓이가 $3\\times 3=9$임을 파악하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+q의 그래프",
      "l4": "평행이동과 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y축 평행이동한 두 포물선과 두 수직선 사이 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(1/2)x^2, y=(1/2)x^2+3, x=-1, x=2"
          }
        ],
        "goal": [
          {
            "term": "둘러싸인 부분의 넓이"
          }
        ],
        "method": [
          {
            "term": "평행이동·등적변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "templateKey": "TPL_M3_TRANSLATION_AREA",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q14-problem.plan.json",
    "image": "assets/images/21_신흥중_1학기_기말_중3_유사2/q14-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 직선 위에 있을 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "꼭짓점",
      "일차함수"
    ],
    "content": "이차함수 $y = -2(x + a)^2 + 3a - 1$의 그래프의 꼭짓점이 직선 $y = 2x + 9$ 위에 있을 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = -2(x + a)^2 + 3a - 1$의 그래프의 꼭짓점의 좌표는 $(-a, 3a - 1)$이다.\n이 점이 직선 $y = 2x + 9$ 위에 있으므로 대입하면\n$3a - 1 = 2(-a) + 9 \\implies 5a = 10 \\implies a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 식에서 꼭짓점 좌표의 부호에 주의해 읽어 직선의 방정식에 대입한다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(-a, 3a-1)$을 직선 $y=2x+9$에 대입해 일차방정식을 푼다.",
    "decisiveStep": "꼭짓점의 $x$좌표가 $a$가 아니라 $-a$임을 정확히 대입하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "꼭짓점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 꼭짓점이 일차함수 직선 위에 있을 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2(x+a)^2+3a-1, 직선 y=2x+9"
          }
        ],
        "goal": [
          {
            "term": "상수 a"
          }
        ],
        "method": [
          {
            "term": "꼭짓점 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수 그래프의 성질 (보기 조합)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "표준형 변환"
    ],
    "content": "이차함수 $y = 2x^2 - 8x + 3$의 그래프에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 꼭짓점의 좌표는 $(2, -5)$이다.<br>\nㄴ. $x > 2$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.<br>\nㄷ. $y = 2x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다.<br>\nㄹ. 모든 사분면을 지난다.\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "$y = 2x^2 - 8x + 3 = 2(x^2 - 4x + 4) - 8 + 3 = 2(x - 2)^2 - 5$\nㄱ. 꼭짓점의 좌표는 $(2, -5)$이다. (참)\nㄴ. 아래로 볼록하고 축이 $x = 2$이므로 $x > 2$일 때 $x$가 증가하면 $y$도 증가한다. (거짓)\nㄷ. $y = 2x^2$의 그래프를 $x$축 방향으로 $2$, $y$축 방향으로 $-5$만큼 평행이동한 것이다. (참)\nㄹ. $y$절편이 $3 > 0$이고 아래로 볼록하며 꼭짓점이 $(2, -5)$이므로 $x < 0$일 때 항상 $y > 3 > 0$이다. 즉 제$3$사분면을 지나지 않는다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변환 후 꼭짓점, 증감 구간, 평행이동, 지나는 사분면을 모두 검증한다.",
    "level": "중",
    "primaryMethod": "식을 $2(x-2)^2-5$로 고치고 $y$절편 $3$과 볼록 방향을 이용해 지나는 사분면을 판별한다.",
    "decisiveStep": "제3사분면($x<0, y<0$)을 지날 수 없음을 $y$절편과 축 위치로 판단하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수의 성질 〈보기〉 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-8x+3"
          }
        ],
        "goal": [
          {
            "term": "옳은 보기"
          }
        ],
        "method": [
          {
            "term": "표준형 변형·사분면 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "templateKey": "TPL_M3_EVALUATE_PARABOLA_PROPERTIES_STATEMENTS"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 그래프가 지나는 점",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "이차함수"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}x^2 - 2x + 3$의 그래프를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 그래프가 점 $(3, k)$를 지날 때, $k$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$y = \\dfrac{1}{2}x^2 - 2x + 3 = \\dfrac{1}{2}(x - 2)^2 + 1$\n이 그래프를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 그래프의 식은\n$y = \\dfrac{1}{2}\\{x - 2 - (-1)\\}^2 + 1 - 3 = \\dfrac{1}{2}(x - 1)^2 - 2$\n점 $(3, k)$를 대입하면 $k = \\dfrac{1}{2}(3 - 1)^2 - 2 = 2 - 2 = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 바꾼 뒤 평행이동하고 점을 대입한다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{2}(x-2)^2+1$을 평행이동한 식 $\\frac{1}{2}(x-1)^2-2$에 $(3, k)$를 대입한다.",
    "decisiveStep": "$x$축 방향으로 $-1$ 평행이동할 때 $x$ 대신 $x+1$을 대입해 $(x-1)^2$이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수의 평행이동 후 함숫값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(1/2)x^2-2x+3, 평행이동 (-1,-3), 점 (3,k)"
          }
        ],
        "goal": [
          {
            "term": "k의 값"
          }
        ],
        "method": [
          {
            "term": "표준형·평행이동·대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "templateKey": "TPL_M3_TRANSLATION_POINT"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "포물선 모양 레일의 높이 (이차함수 활용)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 활용",
      "포물선"
    ],
    "content": "포물선 모양의 다리 아치에서 가장 낮은 지점 $\\mathrm{P}$의 높이는 $4\\text{ m}$이고, 지점 $\\mathrm{P}$로부터 수평으로 오른쪽으로 $3\\text{ m}$ 떨어진 지점의 높이는 $6\\text{ m}$이다. 지점 $\\mathrm{P}$로부터 수평으로 왼쪽으로 $6\\text{ m}$ 떨어진 지점의 높이는? (단, 점 $\\mathrm{P}$는 포물선의 꼭짓점이다.) [5점]<br><span class=\"figure-schematic-note\">※ 높이는 그림에서 재지 않는다.</span>",
    "choices": [
      "$8\\text{ m}$",
      "$9\\text{ m}$",
      "$10\\text{ m}$",
      "$11\\text{ m}$",
      "$12\\text{ m}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{P}$가 지면으로부터 높이 $4\\text{ m}$에 있으므로 지면 위의 점 $\\mathrm{P}$ 바로 아래 지점을 원점으로 좌표평면을 잡으면 꼭짓점 $\\mathrm{P}$의 좌표는 $(0, 4)$이다.\n포물선의 식을 $y = ax^2 + 4$라 하면 점 $(3, 6)$을 지나므로\n$6 = 9a + 4 \\implies a = \\dfrac{2}{9}$\n따라서 $y = \\dfrac{2}{9}x^2 + 4$이고, 왼쪽으로 $6\\text{ m}$ 떨어진 지점은 $x = -6$이므로\n$y = \\dfrac{2}{9}(-6)^2 + 4 = 8 + 4 = 12\\text{ m}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "지면 위 아래로 볼록 포물선 다리 아치(꼭짓점 P 높이 4m, +3m 높이 6m, -6m 높이 미지수) 작도 엔진 연동 대기",
      "diagramType": "parabolic_arch_heights",
      "elements": [
        "지면 수평선",
        "포물선 아치와 꼭짓점 P(높이 4m)",
        "오른쪽 3m 기둥(6m)",
        "왼쪽 6m 기둥(?m)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 포물선의 꼭짓점을 $(0, 4)$로 좌표화해 이차함수 식을 세우고 반대쪽 좌표를 대입한다.",
    "level": "상",
    "primaryMethod": "꼭짓점 $\\mathrm{P}(0, 4)$로 좌표축을 설정해 $y=ax^2+4$를 세운 뒤 $(3, 6)$과 $x=-6$을 대입한다.",
    "decisiveStep": "대칭축으로부터 왼쪽 $6\\text{ m}$ 지점이 $x=-6$임을 이용해 높이를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 활용",
      "l4": "포물선 구조물"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 다리 아치의 실생활 높이 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 P 높이 4m, 오른쪽 3m 높이 6m"
          }
        ],
        "goal": [
          {
            "term": "왼쪽 6m 지점의 높이"
          }
        ],
        "method": [
          {
            "term": "좌표축 설정·이차함수 식 세우기"
          }
        ],
        "condition": [
          {
            "term": "P는 꼭짓점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_WORD_PROBLEM_VALUE",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q18-problem.plan.json",
    "image": "assets/images/21_신흥중_1학기_기말_중3_유사2/q18-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 계수의 부호 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "계수의 부호"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 위로 볼록하고, 축이 직선 $x = 1$이며, $y$축과 양의 부분에서 만나고 두 점 $(-1, 0)$, $(3, 0)$을 지날 때, 다음 중 옳지 않은 것은? (단, $a, b, c$는 상수이다.) [4점]",
    "choices": [
      "$a + b + c < 0$",
      "$ac < 0$",
      "$ab < 0$",
      "$bc > 0$",
      "$a - b + c = 0$"
    ],
    "answer": "①",
    "solution": "그래프가 위로 볼록하므로 $a < 0$이다.\n축이 $x = 1$로 $y$축의 오른쪽에 있으므로 $a$와 $b$의 부호가 반대, 즉 $b > 0$이다.\n$y$축과 양의 부분에서 만나므로 $c > 0$이다.\n② $a < 0, c > 0$이므로 $ac < 0$ (참)\n③ $a < 0, b > 0$이므로 $ab < 0$ (참)\n① $x = 1$일 때의 함숫값 $a + b + c$는 꼭짓점의 $y$좌표이고 $x$절편이 $-1, 3$이며 위로 볼록하므로 $a + b + c > 0$이다. (거짓)\n④ $b > 0, c > 0$이므로 $bc > 0$ (참)\n⑤ 점 $(-1, 0)$을 지나므로 $x = -1$일 때 $a - b + c = 0$이다. (참)\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "위로 볼록하고 축이 x=1이며 (-1,0), (3,0)을 지나는 포물선 작도 엔진 연동 대기",
      "diagramType": "quadratic_general_signs",
      "elements": [
        "x축, y축, 원점 O",
        "위로 볼록 포물선 (x절편 -1, 3, 축 x=1, y절편 > 0)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프 개형에서 $a, b, c$의 부호와 $x=\\pm 1$에서의 함숫값 부호를 판별한다.",
    "level": "중",
    "primaryMethod": "볼록 방향, 축 위치, $y$절편으로 $a<0, b>0, c>0$을 구하고 $x=1, -1$의 함숫값을 확인한다.",
    "decisiveStep": "$x=1$에서의 함숫값 $a+b+c$가 꼭짓점의 $y$좌표로서 양수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수 그래프 계수 및 함숫값 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2+bx+c, 위로 볼록, 축 x=1, y절편>0, (-1,0), (3,0)"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 부등식/등식"
          }
        ],
        "method": [
          {
            "term": "계수 부호·함숫값 부호 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
    "templateKey": "TPL_M3_EVALUATE_EXPRESSIONS_FROM_PARABOLA_GRAPH_AND_INTERCEPTS",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q19-problem.plan.json",
    "image": "assets/images/21_신흥중_1학기_기말_중3_유사2/q19-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "특정 사분면을 지나지 않을 이차항 계수의 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "사분면"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(2, -8)$이고, 이 그래프가 제$1, 2, 4$사분면은 모두 지나고 제$3$사분면은 지나지 않도록 하는 상수 $a$의 값의 범위는? [4점]",
    "choices": [
      "$0 < a < 2$",
      "$a \\ge 2$",
      "$a > 2$",
      "$0 < a \\le 2$",
      "$-2 \\le a < 0$"
    ],
    "answer": "②",
    "solution": "꼭짓점으로부터 $y=a(x-2)^2-8$이다. 제1사분면을 지나려면 $a>0$이다. $a>0$이면 그래프의 양쪽 끝이 위로 올라가므로 제1, 2사분면을 지나고, 꼭짓점이 제4사분면에 있다.\n\n제3사분면을 지나지 않으려면 모든 $x<0$에서 $y\\ge0$이어야 한다. $x<0$에서 $(x-2)^2>4$이고 $x$가 $0$에 가까워지면 $(x-2)^2$가 $4$에 가까워지므로 이 조건은 $4a-8\\ge0$과 같다. 따라서 $a\\ge2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제$2$사분면을 지나지 않을 조건에서 원점 $(0, 0)$을 지나는 경계 $y(0)=0$이 포함됨을 놓치지 않아야 한다.",
    "level": "상",
    "primaryMethod": "$y=a(x-2)^2-8$에서 $a>0$과 $y$절편 $4a-8\\le 0$을 연립한다.",
    "decisiveStep": "원점 $(0, 0)$은 어느 사분면에도 속하지 않으므로 $y(0) \\ge 0$으로 등호를 포함하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "사분면과 계수 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제3사분면을 지나지 않을 이차항 계수 범위"
    },
    "crossConceptKeys": [
      "M2-02-INEQ_LINEAR"
    ],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (2,-8), 제1,2,4사분면을 지나고 제3사분면은 지나지 않음"
          }
        ],
        "goal": [
          {
            "term": "a의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "표준형·y절편 부등식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
    "templateKey": "TPL_M3_FIND_PARAMETER_RANGE_AVOIDING_SPECIFIC_QUADRANT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "타일 배치와 남은 영역을 이용한 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "서술형"
    ],
    "content": "서술형 1. 모양과 크기가 같은 직사각형 모양의 타일 $5$개(위쪽 가로로 짧은 변 $w\\text{ cm}$, 긴 변 $h\\text{ cm}$인 타일 $3$개를 세로로 나란히, 그 아래에 같은 타일 $2$개를 가로로 나란히 배치하여 $3w = 2h$)를 넓이가 $144\\text{ cm}^2$인 직사각형 모양의 공간에 빈틈없이 붙였더니 아래쪽에 가로의 길이가 $3w\\text{ cm}$, 세로의 길이가 $2\\text{ cm}$인 직사각형 모양의 공간이 남았다. 이때 타일 한 개의 넓이를 구하시오. [8점]<br><span class=\"figure-schematic-note\">※ 그림은 배치만 나타낸 것으로, 길이의 비율은 실제와 다를 수 있다.</span>",
    "choices": [],
    "answer": "$24\\text{ cm}^2$",
    "solution": "타일의 짧은 변의 길이를 $w\\text{ cm}$, 긴 변의 길이를 $h\\text{ cm}$라 하자.\n위쪽 타일 $3$개의 가로 합과 아래쪽 타일 $2$개의 가로 합이 같으므로 $3w = 2h$, 즉 $h = \\dfrac{3}{2}w$이다.\n전체 직사각형 공간의 가로는 $3w\\text{ cm}$, 세로는 $(w + h + 2)\\text{ cm} = \\left(\\dfrac{5}{2}w + 2\\right)\\text{ cm}$이고 넓이가 $144\\text{ cm}^2$이므로\n$3w\\left(\\dfrac{5}{2}w + 2\\right) = 144 \\implies \\dfrac{15}{2}w^2 + 6w = 144$\n양변에 $2$를 곱하고 $3$으로 나누면 $5w^2 + 4w - 96 = 0$, 즉 $(5w + 24)(w - 4) = 0$이다.\n$w > 0$이므로 $w = 4$이고, $h = \\dfrac{3}{2} \\cdot 4 = 6$이다.\n따라서 타일 한 개의 넓이는 $4 \\times 6 = 24\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "직사각형 공간 내 5개 타일(상단 3개 세로, 중단 2개 가로)과 하단 세로 2cm 남은 공간 작도 엔진 연동 대기",
      "diagramType": "tile_layout_remainder",
      "elements": [
        "전체 직사각형 공간(넓이 144)",
        "상단 타일 3개(세로 배치)",
        "중단 타일 2개(가로 배치)",
        "하단 남은 공간(세로 2cm)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타일의 가로·세로 관계 $3w=2h$를 세워 전체 넓이 $144$에 대한 이차방정식을 푼다.",
    "level": "중",
    "primaryMethod": "$3w=2h$로 한 문자로 통일한 뒤 전체 넓이 $3w(w+h+2)=144$를 풀어 타일 넓이를 구한다.",
    "decisiveStep": "정수화한 방정식 $5w^2+4w-96=0$을 $(5w+24)(w-4)=0$으로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "도형·넓이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직사각형 타일 5개 배치와 남은 공간 넓이 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "타일 5개(3w=2h), 전체 넓이 144cm^2, 남은 세로 2cm"
          }
        ],
        "goal": [
          {
            "term": "타일 한 개의 넓이"
          }
        ],
        "method": [
          {
            "term": "관계식·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "w, h > 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q21-problem.plan.json",
    "image": "assets/images/21_신흥중_1학기_기말_중3_유사2/q21-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 표준형 변환과 그래프 작도",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "서술형"
    ],
    "content": "서술형 2. 좌표평면 위에 이차함수 $y = -\\dfrac{1}{2}x^2 + 3x - \\dfrac{5}{2}$의 그래프를 그리고 꼭짓점의 좌표, $y$절편을 각각 구하시오. [5점]<br><br>(1) $y = a(x - p)^2 + q$의 꼴로 변형하시오. (2점)<br><br>(2) 꼭짓점의 좌표, $y$절편을 각각 구하시오. (2점)<br><br>(3) 꼭짓점의 좌표와 $y$절편을 이용하여 그래프를 그리시오. (1점)",
    "choices": [],
    "answer": "(1) $y = -\\dfrac{1}{2}(x - 3)^2 + 2$; (2) 꼭짓점 $(3, 2)$, $y$절편 $-\\dfrac{5}{2}$; (3) $(0, -\\dfrac{5}{2})$, $(3, 2)$, $(6, -\\dfrac{5}{2})$를 지나는 위로 볼록한 포물선",
    "solution": "(1) $y = -\\dfrac{1}{2}(x^2 - 6x) - \\dfrac{5}{2} = -\\dfrac{1}{2}(x^2 - 6x + 9 - 9) - \\dfrac{5}{2} = -\\dfrac{1}{2}(x - 3)^2 + \\dfrac{9}{2} - \\dfrac{5}{2} = -\\dfrac{1}{2}(x - 3)^2 + 2$\n(2) 꼭짓점의 좌표는 $(3, 2)$이고, $x = 0$을 대입하면 $y = -\\dfrac{5}{2}$이므로 $y$절편은 $-\\dfrac{5}{2}$이다.\n(3) 꼭짓점 $(3, 2)$와 $y$축 교점 $\\left(0, -\\dfrac{5}{2}\\right)$, 대칭점 $\\left(6, -\\dfrac{5}{2}\\right)$를 지나는 위로 볼록한 포물선으로 그린다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "학생 작도용 빈 좌표평면 격자판 제공 엔진 연동 대기",
      "diagramType": "blank_coordinate_grid",
      "elements": [
        "x축, y축, 원점 O, 단위 눈금 격자"
      ]
    },
    "solutionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설용 y=-(1/2)(x-3)^2+2 포물선 및 주요 점 (3,2), (0,-5/2), (6,-5/2) 작도 엔진 연동 대기",
      "diagramType": "quadratic_solution_plot",
      "elements": [
        "위로 볼록 포물선 y=-(1/2)(x-3)^2+2",
        "꼭짓점 (3,2), y절편 (0,-5/2), 대칭점 (6,-5/2)"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 분수 계수로 묶어 완전제곱식으로 변형한 뒤 꼭짓점·y절편·대칭점을 이용해 그래프를 그린다.",
    "level": "중",
    "primaryMethod": "$-\\frac{1}{2}$로 묶어 표준형으로 변형하고 꼭짓점 $(3, 2)$와 $y$절편 $-\\frac{5}{2}$를 구한다.",
    "decisiveStep": "괄호 밖으로 $-9$를 꺼낼 때 $-\\frac{1}{2}$을 곱해 $+\\frac{9}{2}$로 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "표준형 변환과 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수의 표준형 변환 및 그래프 그리기 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-(1/2)x^2+3x-5/2"
          }
        ],
        "goal": [
          {
            "term": "표준형, 꼭짓점, y절편, 그래프"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "templateKey": "TPL_M3_CONVERT_GENERAL_TO_VERTEX_FORM_DESCRIPTIVE",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q22-problem.plan.json",
    "image": "assets/images/21_신흥중_1학기_기말_중3_유사2/q22-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q22-solution.plan.json",
    "solutionImage": "assets/images/21_신흥중_1학기_기말_중3_유사2/q22-solution.svg",
    "solutionImageScale": 100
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "삼각형 넓이로부터 이차함수 미정계수 역추적",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "도형의 넓이",
      "서술형"
    ],
    "content": "서술형 3. 이차함수 $y = -2x^2 + 8x + a$의 그래프의 꼭짓점을 $\\mathrm{C}$, $x$축과 만나는 두 점을 각각 $\\mathrm{A, B}$라 하자. $\\triangle\\mathrm{ABC}$의 넓이가 $16$일 때, 상수 $a$의 값을 구하시오. (단, $a > -8$이다.) [7점]<br><span class=\"figure-schematic-note\">※ 배치 모식도이며, 그림에서 좌표와 길이를 읽지 않습니다.</span>",
    "choices": [],
    "answer": "$0$",
    "solution": "$y = -2x^2 + 8x + a = -2(x - 2)^2 + a + 8$이므로 축의 방정식은 $x = 2$이고, 꼭짓점의 좌표는 $\\mathrm{C}(2, a + 8)$이다.\n두 점 $\\mathrm{A, B}$는 축 $x = 2$에 대하여 대칭이므로 $\\overline{\\mathrm{AB}} = 2k$ ($k > 0$)라 하면 점 $\\mathrm{B}$의 좌표는 $(2 + k, 0)$이다.\n$y = -2(x - 2)^2 + a + 8$에 $(2 + k, 0)$을 대입하면\n$-2k^2 + a + 8 = 0 \\implies a + 8 = 2k^2$\n$\\triangle\\mathrm{ABC}$의 밑변은 $\\overline{\\mathrm{AB}} = 2k$, 높이는 $a + 8 = 2k^2$이므로 넓이는\n$\\dfrac{1}{2} \\times 2k \\times 2k^2 = 2k^3 = 16 \\implies k^3 = 8$\n$k > 0$이므로 $k = 2$이다.\n따라서 $a + 8 = 2 \\cdot 2^2 = 8$이므로 $a = 0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "위로 볼록 포물선 y=-2x^2+8x+a와 x축 교점 A, B, 꼭짓점 C로 이루어진 △ABC 작도 엔진 연동 대기",
      "diagramType": "parabola_triangle_area",
      "elements": [
        "x축, y축, 원점 O",
        "위로 볼록 포물선",
        "x축 교점 A, B와 꼭짓점 C",
        "삼각형 ABC"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 조건을 축의 대칭성으로 매개변수 $k$에 대한 식으로 세워 상수 $a$를 역추적한다.",
    "level": "상",
    "primaryMethod": "표준형으로 꼭짓점 $\\mathrm{C}(2, a+8)$을 구하고 대칭성으로 $\\overline{\\mathrm{AB}}=2k$를 놓아 넓이 방정식을 푼다.",
    "decisiveStep": "$a+8=2k^2$을 이용해 삼각형 넓이 $\\frac{1}{2}(2k)(2k^2)=2k^3=16$에서 $k=2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 x절편과 꼭짓점이 이루는 삼각형 넓이 역추적"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_SH_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2+8x+a, 꼭짓점 C, x축 교점 A,B, 삼각형 ABC 넓이 16"
          }
        ],
        "goal": [
          {
            "term": "상수 a"
          }
        ],
        "method": [
          {
            "term": "표준형·대칭성·넓이 방정식"
          }
        ],
        "condition": [
          {
            "term": "a>-8"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_M3_FIND_COEFFICIENT_FROM_TRIANGLE_AREA_WITH_VERTEX",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사2/q23-problem.plan.json",
    "image": "assets/images/21_신흥중_1학기_기말_중3_유사2/q23-problem.svg",
    "imageScale": 100,
    "imageSizeOverride": "tall",
    "layoutForce": "subjective-2up"
  }
];
