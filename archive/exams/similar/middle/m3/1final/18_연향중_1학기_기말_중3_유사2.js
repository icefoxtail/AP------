/* 2018학년도 연향중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "18_연향중_1학기_기말_중3_유사2";
window.examDisplayTitle = "18_연향중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "18_연향중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/18_연향중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-12-04"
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
    "conceptClusterKey": "이차방정식이 되기 위한 이차항 계수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이차항 계수"
    ],
    "content": "$7(x^2 + x) - 3 = ax^2 + 4x$가 $x$에 대한 이차방정식일 때, 상수 $a$의 값으로 옳지 <u>않은</u> 것은? [3점]",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "①",
    "solution": "모든 항을 좌변으로 이항하여 정리하면\n$7x^2 + 7x - 3 = ax^2 + 4x \\implies (7 - a)x^2 + 3x - 3 = 0$\n$x$에 대한 이차방정식이 되려면 $x^2$의 계수 $7 - a \\neq 0$이어야 하므로 $a \\neq 7$이다.\n따라서 상수 $a$의 값으로 옳지 않은 것은 $7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항 후 $x^2$의 계수 $7-a \\neq 0$에서 $a=7$을 제외한다.",
    "level": "하",
    "primaryMethod": "좌변으로 이항하여 이차항의 계수가 $0$이 되는 $a$를 찾는다.",
    "decisiveStep": "$(7-a)x^2$에서 $a=7$이면 일차방정식이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 정의",
      "l4": "이차항 계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 성립 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "7(x^2+x)-3 = ax^2+4x"
          }
        ],
        "goal": [
          {
            "term": "a가 될 수 없는 값"
          }
        ],
        "method": [
          {
            "term": "이항 후 x^2 계수 != 0"
          }
        ],
        "condition": [
          {
            "term": "이차방정식"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-029"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "〈보기〉 조합형 중근을 갖는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "다음 〈보기〉의 이차방정식 중 중근을 갖는 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $(x - 4)^2 = 0$<br>\nㄴ. $x^2 - 5x + 4 = 0$<br>\nㄷ. $x(x + 12) = -36$<br>\nㄹ. $2x^2 - 3 = 5x$\n</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "각 방정식을 좌변으로 이항하여 인수분해하면 다음과 같다.\nㄱ. $(x - 4)^2 = 0$ (중근 $x = 4$)\nㄴ. $(x - 1)(x - 4) = 0$ (서로 다른 두 근 $1, 4$)\nㄷ. $x^2 + 12x + 36 = 0 \\implies (x + 6)^2 = 0$ (중근 $x = -6$)\nㄹ. $2x^2 - 5x - 3 = 0 \\implies (2x + 1)(x - 3) = 0$ (서로 다른 두 근 $-\\dfrac{1}{2}, 3$)\n따라서 중근을 갖는 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 $=0$ 꼴이 되는 ㄱ, ㄷ을 〈보기〉에서 고른다.",
    "level": "하",
    "primaryMethod": "모든 항을 좌변으로 모아 인수분해해 완전제곱식인지 확인한다.",
    "decisiveStep": "ㄷ에서 $x^2+12x+36=(x+6)^2=0$으로 정리됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 중근 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "중근을 갖는 것"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_IDENTIFY",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "대괄호 안의 수가 이차방정식의 해인지 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "대입"
    ],
    "content": "다음 중에서 $[\\quad]$ 안의 수가 주어진 이차방정식의 해가 되는 것은? [3점]",
    "choices": [
      "$x^2 - 5x = 0 \\quad [-5]$",
      "$x^2 = 16 \\quad [\\sqrt{4}]$",
      "$2x^2 - 7x + 3 = 0 \\quad \\left[\\dfrac{1}{2}\\right]$",
      "$x^2 - 4x + 7 = 0 \\quad [1]$",
      "$3x^2 + x - 4 = 0 \\quad \\left[-\\dfrac{1}{3}\\right]$"
    ],
    "answer": "③",
    "solution": "각 보기의 $[\\quad]$ 안의 수를 $x$에 대입하면 다음과 같다.\n① $(-5)^2 - 5(-5) = 50 \\neq 0$\n② $(\\sqrt{4})^2 = 4 \\neq 16$\n③ $2\\left(\\dfrac{1}{2}\\right)^2 - 7\\left(\\dfrac{1}{2}\\right) + 3 = \\dfrac{1}{2} - \\dfrac{7}{2} + 3 = 0$\n④ $1^2 - 4(1) + 7 = 4 \\neq 0$\n⑤ $3\\left(-\\dfrac{1}{3}\\right)^2 - \\dfrac{1}{3} - 4 = \\dfrac{1}{3} - \\dfrac{1}{3} - 4 = -4 \\neq 0$\n따라서 해가 되는 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호 안의 수를 대입해 등식이 참이 되는 ③을 찾는다.",
    "level": "하",
    "primaryMethod": "각 식의 $x$에 주어진 수를 대입해 좌우 변이 같은지 확인한다.",
    "decisiveStep": "분수 $\\frac{1}{2}$을 대입해 $\\frac{1}{2}-\\frac{7}{2}+3=0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 해",
      "l4": "해의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "주어진 수 해 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 식과 대입값"
          }
        ],
        "goal": [
          {
            "term": "해가 되는 것"
          }
        ],
        "method": [
          {
            "term": "대입 검산"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERIFY_ROOT_OF_QUADRATIC_EQUATION",
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "치환과 부등호 조건을 이용한 식의 값 구하기",
    "category": "이차방정식",
    "tags": [
      "치환",
      "이차방정식의 풀이"
    ],
    "content": "$4x < y$이고 $(4x - y)(4x - y + 8) = 9$일 때, $4x - y$의 값은? [4점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$1$",
      "$7$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$t = 4x - y$라 놓으면 $4x < y$이므로 $t < 0$이다.\n주어진 식에 대입하면\n$t(t + 8) = 9 \\implies t^2 + 8t - 9 = 0 \\implies (t + 9)(t - 1) = 0$\n따라서 $t = -9$ 또는 $t = 1$인데, $t < 0$이므로 $4x - y = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4x-y=t$로 치환해 이차방정식을 풀고 $t<0$ 조건으로 $-9$를 선택한다.",
    "level": "중",
    "primaryMethod": "공통부분 $4x-y$를 $t$로 치환하여 풀고 부등식 조건으로 부호를 확정한다.",
    "decisiveStep": "$4x < y \\implies t < 0$ 조건에 따라 $t=1$을 버리고 $-9$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "치환을 이용한 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "치환과 부등식 조건 식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(4x-y)(4x-y+8)=9"
          }
        ],
        "goal": [
          {
            "term": "4x - y"
          }
        ],
        "method": [
          {
            "term": "치환 후 인수분해"
          }
        ],
        "condition": [
          {
            "term": "4x < y"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ZERO_PRODUCT_SUBSTITUTION",
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "공통근과 중근 조건을 이용한 세 미정계수 결정",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "중근",
      "미정계수"
    ],
    "content": "두 이차방정식 $x^2 + ax - 18 = 0$과 $\\dfrac{1}{2}x^2 + bx - c = 0$의 공통인 근이 $x = -6$이고, 이차방정식 $\\dfrac{1}{2}x^2 + bx - c = 0$은 중근을 갖는다. 세 상수 $a, b, c$에 대하여 $a + b - c$의 값은? [5점]",
    "choices": [
      "$-9$",
      "$9$",
      "$18$",
      "$27$",
      "$51$"
    ],
    "answer": "④",
    "solution": "첫 번째 방정식에 공통근 $x = -6$을 대입하면\n$(-6)^2 + a(-6) - 18 = 0 \\implies 18 - 6a = 0 \\implies a = 3$\n두 번째 방정식은 $x = -6$을 중근으로 가지며 $x^2$의 계수가 $\\dfrac{1}{2}$이므로\n$\\dfrac{1}{2}x^2 + bx - c = \\dfrac{1}{2}(x + 6)^2 = \\dfrac{1}{2}x^2 + 6x + 18$\n계수를 비교하면 $b = 6, \\; -c = 18 \\implies c = -18$이다.\n따라서 $a + b - c = 3 + 6 - (-18) = 27$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통근으로 $a=3$을 구하고, 중근 $-6$을 갖는 식 $\\frac{1}{2}(x+6)^2$을 전개해 $b, c$를 구한다.",
    "level": "중",
    "primaryMethod": "첫째 식에 $x=-6$을 대입해 $a$를 구하고, 둘째 식을 $\\frac{1}{2}(x+6)^2=0$으로 세워 전개한다.",
    "decisiveStep": "상수항 $-c = 18$에서 $c = -18$임을 정확히 구해 $a+b-c=27$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식 구하기",
      "l4": "공통근과 중근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "공통근·중근 조건 계수 연산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "공통근 x=-6, 둘째 식 중근"
          }
        ],
        "goal": [
          {
            "term": "a + b - c"
          }
        ],
        "method": [
          {
            "term": "대입 및 중근 식 작성"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 대칭성과 함숫값 0 조건을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차함수와 이차방정식",
      "대칭성"
    ],
    "content": "이차함수 $f(x) = ax^2 + bx + c$에 대하여 $f(-1) = f(9)$이고 $f(2) = 0$일 때, 이차방정식 $ax^2 + bx + c = 0$의 해는? (단, $a, b, c$는 상수, $a \\neq 0$) [5점]",
    "choices": [
      "$x = -1$ 또는 $x = 9$",
      "$x = 2$ 또는 $x = 4$",
      "$x = 1$ 또는 $x = 7$",
      "$x = 2$ 또는 $x = 8$",
      "$x = 2$ 또는 $x = 6$"
    ],
    "answer": "⑤",
    "solution": "$f(-1) = f(9)$이므로 $a - b + c = 81a + 9b + c \\implies 80a + 10b = 0 \\implies b = -8a$이다.\n또한 $f(2) = 0$이므로 $4a + 2b + c = 0$에 $b = -8a$를 대입하면 $4a - 16a + c = 0 \\implies c = 12a$이다.\n따라서 방정식은\n$ax^2 - 8ax + 12a = a(x - 2)(x - 6) = 0$\n$a \\neq 0$이므로 해는 $x = 2$ 또는 $x = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(-1)=f(9)$와 $f(2)=0$으로 $b, c$를 $a$로 나타내어 인수분해한다.",
    "level": "상",
    "primaryMethod": "두 함숫값 조건을 연립해 $b=-8a, c=12a$를 구한 뒤 $a$로 묶어 인수분해한다.",
    "decisiveStep": "미지수 $a$가 소거되며 $(x-2)(x-6)=0$으로 해가 확정되는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 이차함수",
      "l4": "대칭성과 근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 대칭 조건 이차방정식 풀이"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(-1)=f(9), f(2)=0"
          }
        ],
        "goal": [
          {
            "term": "f(x)=0의 해"
          }
        ],
        "method": [
          {
            "term": "계수 비례 표현 후 인수분해"
          }
        ],
        "condition": [
          {
            "term": "a != 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_AXIS",
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식에서 근호 안 수로 상수항 역산",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $3x^2 - 6x + a = 0$의 근이 $x = \\dfrac{b \\pm \\sqrt{15}}{3}$일 때, $a + 3b$의 값은? (단, $a, b$는 유리수) [4점]",
    "choices": [
      "$-7$",
      "$1$",
      "$5$",
      "$7$",
      "$11$"
    ],
    "answer": "④",
    "solution": "이차방정식 $3x^2 - 6x + a = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-6) \\pm \\sqrt{(-6)^2 - 4 \\cdot 3 \\cdot a}}{2 \\cdot 3} = \\dfrac{6 \\pm \\sqrt{36 - 12a}}{6} = \\dfrac{3 \\pm \\sqrt{9 - 3a}}{3}$\n주어진 근과 비교하면 $b = 3$이고 $9 - 3a = 15$이므로 $3a = -6 \\implies a = -2$이다.\n따라서 $a + 3b = -2 + 3(3) = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 약분된 근의 형태를 비교해 $b=3$과 $9-3a=15$에서 $a=-2$를 구한다.",
    "level": "중",
    "primaryMethod": "근의 공식 결과를 $2$로 약분하여 주어진 근의 분모 $3$과 맞춘다.",
    "decisiveStep": "$\\frac{6\\pm\\sqrt{36-12a}}{6} = \\frac{3\\pm\\sqrt{9-3a}}{3}$으로 약분해 비교하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근의 공식 약분 후 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-6x+a=0, 근 (b±√15)/3"
          }
        ],
        "goal": [
          {
            "term": "a + 3b"
          }
        ],
        "method": [
          {
            "term": "근의 공식 비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_ROOT_PARAMETER",
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주사위 눈으로 결정되는 이차방정식이 서로 다른 두 근을 가질 확률",
    "category": "이차방정식",
    "tags": [
      "근의 개수",
      "확률"
    ],
    "content": "두 개의 주사위를 동시에 던질 때, 나온 눈의 수를 각각 $a, b$라고 하자. 이때 이차방정식 $x^2 - 2ax + 3b = 0$이 서로 다른 두 근을 가질 확률은? [4점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{7}{18}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{19}{36}$",
      "$\\dfrac{5}{9}$"
    ],
    "answer": "⑤",
    "solution": "방정식을 완전제곱식으로 변형하면 $(x - a)^2 = a^2 - 3b$이다.\n서로 다른 두 근을 가지려면 $a^2 - 3b > 0$, 즉 $a^2 > 3b$이어야 한다.\n주사위의 눈 $a = 1, 2, 3, 4, 5, 6$에 대하여 가능한 $b$ ($1 \\le b \\le 6$)를 세면\n$a = 1$ ($1 > 3b$): 없음 ($0$가지)\n$a = 2$ ($4 > 3b$): $b = 1$ ($1$가지)\n$a = 3$ ($9 > 3b$): $b = 1, 2$ ($2$가지)\n$a = 4$ ($16 > 3b$): $b = 1, 2, 3, 4, 5$ ($5$가지)\n$a = 5$ ($25 > 3b$): $b = 1, 2, 3, 4, 5, 6$ ($6$가지)\n$a = 6$ ($36 > 3b$): $b = 1, 2, 3, 4, 5, 6$ ($6$가지)\n총 경우의 수는 $0 + 1 + 2 + 5 + 6 + 6 = 20$가지이므로 확률은 $\\dfrac{20}{36} = \\dfrac{5}{9}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-a)^2=a^2-3b > 0$ 조건을 만족하는 주사위 순서쌍 $(a, b)$의 개수를 세어 확률을 구한다.",
    "level": "중",
    "primaryMethod": "$a^2 > 3b$를 만족하는 경우를 $a=1$부터 $6$까지 나누어 센다.",
    "decisiveStep": "모두 $20$가지임을 구하고 기약분수 $\\frac{5}{9}$로 약분하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 근의 개수",
      "l4": "경우의 수·확률 연계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "주사위 서로 다른 두 근 확률"
    },
    "crossConceptKeys": [
      "CC_PROBABILITY_COUNTING"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두 주사위 눈 a, b, x^2-2ax+3b=0"
          }
        ],
        "goal": [
          {
            "term": "서로 다른 두 근 확률"
          }
        ],
        "method": [
          {
            "term": "a^2 > 3b 경우의 수"
          }
        ],
        "condition": [
          {
            "term": "1 <= a, b <= 6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_COUNT_DISCRIMINANT",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_COUNT"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일정한 폭의 도로를 낸 땅의 남은 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도로의 폭"
    ],
    "content": "가로, 세로의 길이가 각각 $50\\text{ m}, \\; 40\\text{ m}$인 직사각형 모양의 땅에 폭이 각각 $x\\text{ m}$인 가로 도로와 세로 도로를 각 방향의 마주 보는 두 변까지 내어 십자로 교차하게 했다. 도로를 제외한 땅의 넓이가 $1200\\text{ m}^2$일 때, 도로의 폭은? [4점]",
    "choices": [
      "$5\\text{ m}$",
      "$6\\text{ m}$",
      "$8\\text{ m}$",
      "$\\frac{80}{9}\\text{ m}$",
      "$10\\text{ m}$"
    ],
    "answer": "⑤",
    "solution": "도로를 제외한 네 구역을 평행이동하여 이어 붙이면 가로의 길이가 $(50 - x)\\text{ m}$, 세로의 길이가 $(40 - x)\\text{ m}$인 직사각형이 된다. ($0 < x < 40$)\n남은 땅의 넓이가 $1200\\text{ m}^2$이므로\n$(50 - x)(40 - x) = 1200 \\implies x^2 - 90x + 2000 = 1200$\n$x^2 - 90x + 800 = 0 \\implies (x - 10)(x - 80) = 0$\n$0 < x < 40$이므로 도로의 폭은 $10\\text{ m}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도로를 제외한 넓이 $(50-x)(40-x)=1200$을 풀어 $0<x<40$인 해를 구한다.",
    "level": "중",
    "primaryMethod": "수평 도로와 비스듬한 도로의 폭 $x$를 각각 가로·세로에서 뺀 넓이 방정식을 세운다.",
    "decisiveStep": "범위 조건 $0 < x < 40$으로 $x=80$을 버리고 $10\\text{ m}$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도로 폭 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "도로 제외 땅 넓이 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "가로 50m, 세로 40m, 남은 넓이 1200m^2"
          }
        ],
        "goal": [
          {
            "term": "도로의 폭"
          }
        ],
        "method": [
          {
            "term": "넓이 방정식 세우기"
          }
        ],
        "condition": [
          {
            "term": "0 < x < 40"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "위로 던져 올린 물체가 처음으로 특정 높이를 지나는 시각",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "높이 문제"
    ],
    "content": "지상에서 초속 $40\\text{ m}$로 똑바로 위로 던져 올린 물체의 $x$초 후의 높이는 $(40x - 5x^2)\\text{ m}$라고 한다. 이 물체가 처음으로 지면으로부터의 높이가 $60\\text{ m}$인 지점을 지나는 것은 던져 올린 지 몇 초 후인가? [4점]",
    "choices": [
      "$1$초 후",
      "$\\frac{3}{2}$초 후",
      "$2$초 후",
      "$3$초 후",
      "$4$초 후"
    ],
    "answer": "③",
    "solution": "높이가 $60\\text{ m}$일 때의 시각 $x$는\n$40x - 5x^2 = 60 \\implies 5x^2 - 40x + 60 = 0 \\implies x^2 - 8x + 12 = 0$\n$(x - 2)(x - 6) = 0 \\implies x = 2$ 또는 $x = 6$\n물체가 처음으로 $60\\text{ m}$ 높이를 지나는 때는 $2$초 후이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$40x-5x^2=60$의 두 해 $2, 6$ 중 '처음으로'에 해당하는 작은 값 $2$초를 고른다.",
    "level": "하",
    "primaryMethod": "이차방정식을 인수분해하여 두 시각 중 더 이른 시각을 택한다.",
    "decisiveStep": "'처음으로' 조건에 따라 $2$초 후와 $6$초 후 중 $2$초 후를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "높이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최초 도달 시각 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "높이 40x-5x^2, 목표 높이 60m"
          }
        ],
        "goal": [
          {
            "term": "처음으로 지나는 시각"
          }
        ],
        "method": [
          {
            "term": "이차방정식 인수분해"
          }
        ],
        "condition": [
          {
            "term": "처음으로 지남"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_RATE",
    "rpmPrimaryRecordId": "M3-RPM-041",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "〈보기〉에서 y가 x에 관한 이차함수인 것 모두 고르기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 뜻",
      "관계식"
    ],
    "content": "다음 〈보기〉 중 $y$가 $x$에 관한 이차함수인 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 반지름의 길이가 $x\\text{ cm}$인 구의 겉넓이 $y\\text{ cm}^2$<br>\nㄴ. 시속 $70\\text{ km}$로 $x$시간 달린 거리 $y\\text{ km}$<br>\nㄷ. 가로의 길이가 $x$, 세로의 길이가 $x + 5$인 직사각형의 넓이 $y$<br>\nㄹ. 윗변의 길이가 $x$, 아랫변의 길이가 $x + 2$, 높이가 $6$인 사다리꼴의 넓이 $y$\n</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "각 상황을 식으로 나타내면 다음과 같다.\nㄱ. $y = 4\\pi x^2$ (이차함수)\nㄴ. $y = 70x$ (일차함수)\nㄷ. $y = x(x + 5) = x^2 + 5x$ (이차함수)\nㄹ. $y = \\dfrac{x + (x + 2)}{2} \\times 6 = 6x + 6$ (일차함수)\n따라서 이차함수인 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장을 식으로 바꾸어 $y=ax^2+bx+c$ ($a \\neq 0$) 꼴인 것만을 고른다.",
    "level": "하",
    "primaryMethod": "구의 겉넓이와 직사각형 넓이에서 $x^2$항이 나타남을 확인한다.",
    "decisiveStep": "사다리꼴 넓이 ㄹ이 일차식 $6x+6$이 됨을 구분하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 정의",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 조합형 이차함수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4개의 실생활 관계"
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
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_DEFINITION_POLYNOMIAL",
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭인 두 쌍의 포물선 계수 관계 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "x축 대칭",
      "그래프의 폭"
    ],
    "content": "이차함수 $y = ax^2$과 $y = dx^2$, $y = bx^2$과 $y = cx^2$의 그래프는 각각 $x$축에 대하여 서로 대칭이고 $y = ax^2$의 폭이 $y = bx^2$보다 좁다. 또한 $y=ax^2$와 $y=bx^2$는 둘 다 아래로 볼록하다. 다음 〈보기〉 중 옳은 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $a + b + c + d = 0$<br>\nㄴ. $|b| < |d|$<br>\nㄷ. $abcd < 0$<br>\nㄹ. $a, b, c, d$ 중 가장 작은 값은 $d$이다.\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "위쪽 두 포물선은 아래로 볼록하고 $y = ax^2$이 $y = bx^2$보다 폭이 좁으므로 $a > b > 0$이다.\n$x$축 대칭이므로 $d = -a, \\; c = -b$이다.\nㄱ. $a + b + c + d = a + b - b - a = 0$ (참)\nㄴ. $|b| = b, \\; |d| = |-a| = a$이고 $b < a$이므로 $|b| < |d|$ (참)\nㄷ. $abcd = a \\cdot b \\cdot (-b) \\cdot (-a) = a^2 b^2 > 0$ (거짓)\nㄹ. $d = -a < -b = c < 0 < b < a$이므로 가장 작은 값은 $d$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a>b>0$과 $d=-a, c=-b$ 관계를 이용해 〈보기〉의 네 명제를 판별한다.",
    "level": "중",
    "primaryMethod": "대칭성과 폭의 대소로부터 $a>b>0$ 및 $c=-b, d=-a$를 얻어 대입한다.",
    "decisiveStep": "$abcd = a^2 b^2 > 0$이므로 ㄷ이 거짓이고, 음수의 대소에서 $d=-a$가 최소임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "폭과 대칭 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 대칭 포물선 계수 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2, bx^2, cx^2, dx^2 그래프"
          }
        ],
        "goal": [
          {
            "term": "옳은 것 고르기"
          }
        ],
        "method": [
          {
            "term": "부호·절댓값 관계 분석"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_WIDTH",
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "모든 사분면을 지나는 이차함수 찾기",
    "category": "이차함수와 그래프",
    "tags": [
      "사분면",
      "이차함수의 그래프"
    ],
    "content": "다음 이차함수의 그래프 중 모든 사분면을 지나는 것은? [4점]",
    "choices": [
      "$y = \\dfrac{1}{2}x^2 + 3$",
      "$y = -2(x + 1)^2 + 8$",
      "$y = -(x + 3)^2$",
      "$y = 3(x - 2)^2 + 1$",
      "$y = 4x^2 + 1$"
    ],
    "answer": "②",
    "solution": "①, ④, ⑤는 $a > 0$이고 꼭짓점의 $y$좌표가 양수이므로 항상 $y > 0$이어서 제$3, 4$사분면을 지나지 않는다.\n③은 $a < 0$이고 꼭짓점이 $(-3, 0)$이므로 항상 $y \\le 0$이어서 제$1, 2$사분면을 지나지 않는다.\n② $y = -2(x + 1)^2 + 8$은 위로 볼록($a = -2 < 0$)하고 꼭짓점 $(-1, 8)$이 제$2$사분면에 있으며, $y$절편이 $x = 0$일 때 $y = 6 > 0$이므로 제$1$사분면도 지나고, $x$가 커지거나 작아지면 음수가 되어 제$3, 4$사분면도 지난다.\n따라서 모든 사분면을 지나는 그래프는 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "볼록 방향과 꼭짓점·$y$절편 위치를 확인해 4개 사분면을 모두 지나는 ②를 찾는다.",
    "level": "중",
    "primaryMethod": "치역의 부호로 4개 보기를 제외하고 ②의 $y$절편이 양수임을 확인한다.",
    "decisiveStep": "꼭짓점이 제2사분면($(-1, 8)$)이고 위로 볼록할 때 $y$절편이 $6 > 0$이어서 제1사분면까지 지남을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "사분면 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "모든 사분면 통과 이차함수 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차함수"
          }
        ],
        "goal": [
          {
            "term": "모든 사분면을 지나는 것"
          }
        ],
        "method": [
          {
            "term": "꼭짓점과 y절편 확인"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION_ALL_QUADRANTS",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점 좌표로 평행이동한 이차함수 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "표준형"
    ],
    "content": "다음 중 이차함수 $y = -\\dfrac{2}{3}x^2$의 그래프를 꼭짓점의 좌표가 $(4, -5)$가 되도록 평행이동한 식은? [3점]",
    "choices": [
      "$y = -\\dfrac{2}{3}(x + 4)^2 - 5$",
      "$y = -\\dfrac{2}{3}(x - 4)^2 + 5$",
      "$y = -\\dfrac{2}{3}(x - 4)^2 - 5$",
      "$y = \\dfrac{2}{3}(x - 4)^2 - 5$",
      "$y = -\\dfrac{3}{2}(x - 4)^2 - 5$"
    ],
    "answer": "③",
    "solution": "평행이동하여 겹쳐지므로 $x^2$의 계수 $-\\dfrac{2}{3}$는 변하지 않는다.\n꼭짓점의 좌표가 $(4, -5)$이므로 구하는 이차함수의 식은\n$y = -\\dfrac{2}{3}(x - 4)^2 - 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $-\\frac{2}{3}$를 유지하고 꼭짓점 $(4, -5)$를 표준형에 대입한다.",
    "level": "하",
    "primaryMethod": "$y=a(x-p)^2+q$에 $a=-\\frac{2}{3}, p=4, q=-5$를 대입한다.",
    "decisiveStep": "$(x-4)^2$의 부호와 $-\\frac{2}{3}$의 부호를 정확히 맞추는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동 후 표준형 식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2/3 x^2, 꼭짓점 (4, -5)"
          }
        ],
        "goal": [
          {
            "term": "평행이동한 식"
          }
        ],
        "method": [
          {
            "term": "표준형 작성"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_FORMULA",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "직선과 포물선 위 같은 x좌표 두 점 사이 거리의 최솟값",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 최솟값",
      "두 점 사이의 거리"
    ],
    "content": "이차함수 $y = -2x^2 - 3$의 그래프 위의 한 점 $\\mathrm{P}$에서 $y$축과 평행한 직선을 그어 직선 $y = 4x + 5$와 만나는 점을 $\\mathrm{Q}$라고 하자. 이때 $\\overline{\\mathrm{PQ}}$의 길이의 최솟값은? [5점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{P}$의 $x$좌표를 $t$라 하면 $\\mathrm{P}(t, \\; -2t^2 - 3)$, $\\mathrm{Q}(t, \\; 4t + 5)$이다.\n두 점의 $y$좌표의 차는\n$(4t + 5) - (-2t^2 - 3) = 2t^2 + 4t + 8 = 2(t^2 + 2t + 1) + 6 = 2(t + 1)^2 + 6$\n항상 $2(t + 1)^2 + 6 > 0$이므로 점 $\\mathrm{Q}$가 항상 위쪽에 있고 $\\overline{\\mathrm{PQ}} = 2(t + 1)^2 + 6$이다.\n따라서 $t = -1$일 때 $\\overline{\\mathrm{PQ}}$의 길이의 최솟값은 $6$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 $x$좌표 $t$에서의 $y$좌표 차 $2t^2+4t+8$을 표준형으로 변형해 최솟값을 구한다.",
    "level": "상",
    "primaryMethod": "$y_Q - y_P$를 $t$에 대한 이차식으로 정리한 뒤 완전제곱식으로 최솟값을 구한다.",
    "decisiveStep": "$2(t+1)^2+6$이 항상 양수이므로 절댓값 없이 바로 최솟값이 $6$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "수직 선분 길이의 최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선과 직선 사이 수직 거리 최소"
    },
    "crossConceptKeys": [
      "CC_VERTICAL_DISTANCE_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2-3, y=4x+5, 수직 선분 PQ"
          }
        ],
        "goal": [
          {
            "term": "PQ 길이의 최솟값"
          }
        ],
        "method": [
          {
            "term": "y좌표 차의 표준형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프에서 얻은 계수 부호로 새 이차함수 개형 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "계수의 부호",
      "그래프 개형"
    ],
    "content": "이차함수 $y = ax^2 - bx - c$의 그래프는 원점을 지나고 위로 볼록하며, 꼭짓점이 제1사분면에 있다. 이때 이차함수 $y = bx^2 + cx + a$의 그래프에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "아래로 볼록하고 꼭짓점이 $x$축 위에 있다.",
      "위로 볼록하고 꼭짓점이 $(0, a)$이며 $a < 0$이다.",
      "원점을 지나고 아래로 볼록하다.",
      "꼭짓점이 제$1$사분면 위에 있다.",
      "그래프가 제$1, 2$사분면을 지난다."
    ],
    "answer": "②",
    "solution": "주어진 그래프가 위로 볼록하므로 $a < 0$이고, 원점을 지나므로 $-c = 0 \\implies c = 0$이다.\n꼭짓점이 $y$축의 오른쪽에 있으므로 대칭축 $\\dfrac{b}{2a} > 0$이고, $a < 0$이므로 $b < 0$이다.\n따라서 새 이차함수는 $y = bx^2 + a$이다.\n$b < 0$이므로 위로 볼록하고, 꼭짓점은 $(0, a)$이며 $a < 0$이므로 꼭짓점은 $x$축 아래쪽 $y$축 위에 있다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본 그래프에서 $a<0, b<0, c=0$을 추출해 $y=bx^2+a$의 개형을 판별한다.",
    "level": "중",
    "primaryMethod": "볼록 방향, 원점 통과, 축의 위치로 $a, b, c$를 구해 새 식에 대입한다.",
    "decisiveStep": "주어진 식이 $y=ax^2-bx-c$이므로 축이 $\\frac{b}{2a}$임에 유의해 $b < 0$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "계수 부호 전환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "계수 부호 추출 후 새 이차함수 개형"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_COEFF_SIGN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원점 통과, 위로 볼록, 축 y축 오른쪽인 y=ax^2-bx-c"
          }
        ],
        "goal": [
          {
            "term": "y=bx^2+cx+a의 개형 설명"
          }
        ],
        "method": [
          {
            "term": "부호 추출 후 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_TRANSFER",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 감소 구간 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "증가와 감소",
      "표준형 변형"
    ],
    "content": "이차함수 $y = -4x^2 + 24x - 5$의 그래프에서 $x$의 값이 증가할 때 $y$의 값은 감소하는 $x$의 값의 범위는? [4점]",
    "choices": [
      "$x < -3$",
      "$x < 3$",
      "$x > 3$",
      "$x > -3$",
      "$x > 6$"
    ],
    "answer": "③",
    "solution": "표준형으로 변형하면\n$y = -4(x^2 - 6x + 9) + 36 - 5 = -4(x - 3)^2 + 31$\n이차항의 계수가 $-4 < 0$이므로 위로 볼록한 포물선이고, 축의 방정식은 $x = 3$이다.\n따라서 $x$의 값이 증가할 때 $y$의 값이 감소하는 범위는 축의 오른쪽인 $x > 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형으로 변형해 축 $x=3$과 위로 볼록을 확인하고 감소 구간 $x > 3$을 구한다.",
    "level": "중",
    "primaryMethod": "$-4(x-3)^2+31$에서 축 $x=3$을 찾고 위로 볼록일 때 감소 구간을 읽는다.",
    "decisiveStep": "위로 볼록할 때 축의 오른쪽($x > 3$)에서 감소함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "증감 구간"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수 감소 구간"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-4x^2+24x-5"
          }
        ],
        "goal": [
          {
            "term": "x 증가 시 y 감소 구간"
          }
        ],
        "method": [
          {
            "term": "표준형 변환"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_MONOTONICITY_INTERVAL",
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_MONOTONICITY"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "완전제곱식 형태 이차함수의 성질 〈보기〉 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형",
      "그래프의 성질"
    ],
    "content": "이차함수 $y = 3x^2 + 12x + 12$의 그래프에 대한 설명으로 옳은 것만을 〈보기〉에서 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 제$1, 2$사분면을 지난다.<br>\nㄴ. 꼭짓점의 좌표는 $(-2, 12)$이다.<br>\nㄷ. 축의 방정식은 $x = -2$이다.<br>\nㄹ. $x = -2$일 때 최솟값 $12$를 갖는다.\n</div>",
    "choices": [
      "ㄱ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "주어진 식을 표준형으로 정리하면 $y = 3(x + 2)^2$이다.\n따라서 꼭짓점은 $(-2, 0)$, 축의 방정식은 $x = -2$, $x = -2$일 때 최솟값 $0$을 갖는다.\nㄱ. $x = 1$일 때 $y = 27 > 0$ (제1사분면), $x = -3$일 때 $y = 3 > 0$ (제2사분면)이므로 참이다.\nㄴ. 꼭짓점은 $(-2, 0)$이므로 거짓이다.\nㄷ. 축의 방정식은 $x = -2$이므로 참이다.\nㄹ. 최솟값은 $0$이므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=3(x+2)^2$으로 정리해 꼭짓점 $(-2, 0)$, 축 $x=-2$, 지나는 사분면을 판별한다.",
    "level": "중",
    "primaryMethod": "완전제곱식 $3(x+2)^2$으로 고친 뒤 〈보기〉의 각 설명을 검증한다.",
    "decisiveStep": "상수항 $12$가 $y$절편일 뿐 꼭짓점의 $y$좌표가 아님을 구분하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2의 그래프",
      "l4": "그래프 성질 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 이차함수 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=3x^2+12x+12"
          }
        ],
        "goal": [
          {
            "term": "옳은 설명 고르기"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변환"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값과 y절편 조건으로 이차함수 일반형 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "최댓값"
    ],
    "content": "$x = -2$일 때 최댓값 $6$을 갖고, $y$축과 만나는 점의 $y$좌표가 $-2$인 포물선을 그래프로 하는 이차함수의 식은? [4점]",
    "choices": [
      "$y = -2x^2 + 8x - 2$",
      "$y = -2x^2 - 8x - 2$",
      "$y = 2x^2 + 8x - 2$",
      "$y = -x^2 - 4x - 2$",
      "$y = -2x^2 - 8x + 2$"
    ],
    "answer": "②",
    "solution": "$x = -2$일 때 최댓값 $6$을 가지므로 꼭짓점이 $(-2, 6)$이고 식을 $y = p(x + 2)^2 + 6$이라 둘 수 있다.\n$y$절편이 $-2$이므로 $(0, -2)$를 대입하면\n$-2 = p(0 + 2)^2 + 6 \\implies 4p = -8 \\implies p = -2$\n전개하면 $y = -2(x + 2)^2 + 6 = -2(x^2 + 4x + 4) + 6 = -2x^2 - 8x - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(-2, 6)$과 $(0, -2)$로 표준형을 세운 뒤 일반형으로 전개한다.",
    "level": "중",
    "primaryMethod": "$y=p(x+2)^2+6$에 $(0, -2)$를 대입해 $p=-2$를 구하고 전개한다.",
    "decisiveStep": "$-2(x^2+4x+4)+6$을 전개해 일차항 부호 $-8x$를 정확히 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 식 구하기",
      "l4": "최댓값 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최댓값·y절편 조건 이차함수 식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=-2 최댓값 6, y절편 -2"
          }
        ],
        "goal": [
          {
            "term": "이차함수의 식"
          }
        ],
        "method": [
          {
            "term": "표준형 작성 후 전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 위의 점으로 이루어진 정사각형 꼭짓점 좌표",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "정사각형",
      "좌표"
    ],
    "content": "사각형 $\\mathrm{ABCD}$는 각 변이 $x$축, $y$축에 각각 평행한 정사각형이다. 두 점 $\\mathrm{A, C}$는 포물선 $y = x^2$ 위의 점이고 점 $\\mathrm{D}$는 포물선 $y = 16x^2$ 위의 점일 때, 점 $\\mathrm{B}$의 좌표는? (단, 점 $\\mathrm{A}$의 $x$좌표는 양수이고, $A$는 왼쪽 아래, $C$는 오른쪽 위 꼭짓점이다.) [5점]",
    "choices": [
      "$\\left(\\dfrac{1}{5}, \\dfrac{1}{25}\\right)$",
      "$\\left(\\dfrac{4}{5}, \\dfrac{16}{25}\\right)$",
      "$\\left(\\dfrac{3}{5}, \\dfrac{1}{25}\\right)$",
      "$\\left(\\dfrac{2}{5}, \\dfrac{1}{25}\\right)$",
      "$\\left(\\dfrac{4}{5}, \\dfrac{1}{25}\\right)$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{A}$의 $x$좌표를 $u$, 점 $\\mathrm{C}$의 $x$좌표를 $v$ ($v > u > 0$)라 하면\n$\\mathrm{A}(u, \\; u^2), \\; \\mathrm{B}(v, \\; u^2), \\; \\mathrm{C}(v, \\; v^2), \\; \\mathrm{D}(u, \\; v^2)$이다.\n점 $\\mathrm{D}$가 $y = 16x^2$ 위에 있으므로 $v^2 = 16u^2$이고 $v > u > 0$이므로 $v = 4u$이다.\n사각형 $\\mathrm{ABCD}$가 정사각형이므로 가로와 세로의 길이가 같다.\n$v - u = v^2 - u^2 = (v - u)(v + u)$\n$v \\neq u$이므로 양변을 $v - u$로 나누면 $v + u = 1$이다.\n$v = 4u$를 대입하면 $5u = 1 \\implies u = \\dfrac{1}{5}, \\; v = \\dfrac{4}{5}$이다.\n따라서 점 $\\mathrm{B}$의 좌표는 $(v, \\; u^2) = \\left(\\dfrac{4}{5}, \\; \\dfrac{1}{25}\\right)$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점의 $x$좌표를 $u, v$로 놓고 $y=16x^2$ 조건($v=4u$)과 정사각형 변 길이 일치($v+u=1$)를 연립한다.",
    "level": "상",
    "primaryMethod": "네 꼭짓점의 좌표를 $u, v$로 표현한 뒤 $v^2=16u^2$과 $v-u=v^2-u^2$을 연립한다.",
    "decisiveStep": "$v-u=v^2-u^2$을 인수분해하여 $v+u=1$을 얻어 $u=\\frac{1}{5}, v=\\frac{4}{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "포물선 위의 도형",
      "l4": "정사각형 꼭짓점 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 포물선 사이 내접 정사각형 좌표"
    },
    "crossConceptKeys": [
      "CC_SQUARE_ON_PARABOLAS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정사각형 ABCD, A·C는 y=x^2 위, D는 y=16x^2 위"
          }
        ],
        "goal": [
          {
            "term": "점 B의 좌표"
          }
        ],
        "method": [
          {
            "term": "좌표 설정 및 연립방정식"
          }
        ],
        "condition": [
          {
            "term": "u > 0, v > u"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_RECTANGLE",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직사각형 변 길이 변경 후 넓이 2배 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형의 넓이",
      "서술형"
    ],
    "content": "[서술형 1] 가로의 길이가 세로의 길이보다 $5\\text{ m}$ 긴 직사각형 모양의 땅을 가로의 길이는 $5\\text{ m}$ 줄이고, 세로의 길이는 $14\\text{ m}$ 늘였더니 넓이가 처음의 $2$배가 되었다. 이때 처음 땅의 가로의 길이를 구하여라. [6점]",
    "choices": [],
    "answer": "$9\\text{ m}$",
    "solution": "처음 직사각형의 세로의 길이를 $x\\text{ m}$ ($x > 0$)라 하면 가로의 길이는 $(x + 5)\\text{ m}$이다.\n가로를 $5\\text{ m}$ 줄이고 세로를 $14\\text{ m}$ 늘인 후의 가로는 $x\\text{ m}$, 세로는 $(x + 14)\\text{ m}$이다.\n바뀐 넓이가 처음 넓이의 $2$배이므로\n$x(x + 14) = 2x(x + 5) \\implies x^2 + 14x = 2x^2 + 10x \\implies x^2 - 4x = 0 \\implies x(x - 4) = 0$\n$x > 0$이므로 $x = 4$이다.\n따라서 처음 땅의 가로의 길이는 $4 + 5 = 9\\text{ m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세로를 $x$로 두어 넓이 방정식 $x(x+14)=2x(x+5)$를 풀고 처음 가로 $x+5$를 구한다.",
    "level": "중",
    "primaryMethod": "변화 전후 넓이의 관계식을 세워 양수 해 $x=4$를 구한 뒤 $5$를 더한다.",
    "decisiveStep": "세로 길이 $4\\text{ m}$에서 멈추지 않고 처음 가로 길이 $9\\text{ m}$를 답하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도형 넓이 변화"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직사각형 변 변경 넓이 2배 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "가로=세로+5, 가로-5, 세로+14, 넓이 2배"
          }
        ],
        "goal": [
          {
            "term": "처음 땅의 가로 길이"
          }
        ],
        "method": [
          {
            "term": "넓이 방정식 풀이"
          }
        ],
        "condition": [
          {
            "term": "x > 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 포물선이 x축과 만나지 않을 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "x축 교점 조건",
      "서술형"
    ],
    "content": "[서술형 2] 이차함수 $y = -x^2 + 10x + k$의 그래프를 $y$축의 방향으로 $-5$만큼 평행이동하였더니 $x$축과 만나지 않았다. 이때 수 $k$의 값의 범위를 구하시오. [7점]",
    "choices": [],
    "answer": "$k < -20$",
    "solution": "$y = -x^2 + 10x + k$의 그래프를 $y$축의 방향으로 $-5$만큼 평행이동한 식은\n$y = -x^2 + 10x + k - 5$\n표준형으로 변형하면\n$y = -(x^2 - 10x + 25) + 25 + k - 5 = -(x - 5)^2 + k + 20$\n그래프가 위로 볼록하므로 $x$축과 만나지 않으려면 최댓값(꼭짓점의 $y$좌표)이 $0$보다 작아야 한다.\n따라서 $k + 20 < 0 \\implies k < -20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 평행이동 후 표준형으로 고쳐 꼭짓점의 $y$좌표 $k+20 < 0$을 푼다.",
    "level": "중",
    "primaryMethod": "평행이동한 식의 최댓값 $k+20$이 $0$보다 작음을 부등식으로 세운다.",
    "decisiveStep": "위로 볼록한 포물선이 $x$축과 만나지 않을 조건이 꼭짓점 $y$좌표 $< 0$임을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "x축과 만나지 않을 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동 후 x축 미교차 조건 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+10x+k, y축 -5 이동"
          }
        ],
        "goal": [
          {
            "term": "k의 범위"
          }
        ],
        "method": [
          {
            "term": "표준형 최댓값 < 0"
          }
        ],
        "condition": [
          {
            "term": "x축과 만나지 않음"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_EXTREMA_PARAMETER",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "매개변수가 있는 이차함수의 최솟값의 최댓값",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 최대·최소",
      "표준형",
      "서술형"
    ],
    "content": "[서술형 3] 이차함수 $y = x^2 - ax - 4a$의 최솟값이 $m$일 때, $m$의 최댓값과 그때의 $a$의 값을 구하여라. [7점]",
    "choices": [],
    "answer": "$m = 16, \\; a = -8$",
    "solution": "주어진 이차함수를 $x$에 대하여 표준형으로 변형하면\n$y = \\left(x - \\dfrac{a}{2}\\right)^2 - \\dfrac{a^2}{4} - 4a$\n따라서 이 이차함수의 최솟값은 $m = -\\dfrac{a^2}{4} - 4a$이다.\n다시 $m$을 $a$에 대하여 표준형으로 변형하면\n$m = -\\dfrac{1}{4}(a^2 + 16a + 64) + 16 = -\\dfrac{1}{4}(a + 8)^2 + 16$\n$-\\dfrac{1}{4}(a + 8)^2 \\le 0$이므로 $a = -8$일 때 $m$의 최댓값은 $16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$에 대한 표준형으로 $m(a)$를 구한 뒤 다시 $a$에 대한 표준형으로 $m$의 최댓값을 구한다.",
    "level": "상",
    "primaryMethod": "이중 완전제곱식 변형을 통해 $m$을 $a$의 이차함수로 나타내어 최댓값을 구한다.",
    "decisiveStep": "$-\\frac{1}{4}(a^2+16a+64)$에서 괄호 밖으로 $+16$이 나옴을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "최솟값의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "매개변수 최솟값의 최댓값 서술형"
    },
    "crossConceptKeys": [
      "CC_NESTED_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_18_YH_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=x^2-ax-4a, 최솟값 m"
          }
        ],
        "goal": [
          {
            "term": "m의 최댓값과 그때의 a"
          }
        ],
        "method": [
          {
            "term": "이중 표준형 변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_EXTREMA_NESTED",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA"
  }
];
