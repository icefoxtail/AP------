/* 2019학년도 신흥중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "19_신흥중_1학기_기말_중3_유사2";
window.examDisplayTitle = "19_신흥중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "19_신흥중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/19_신흥중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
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
    "conceptClusterKey": "전개·이항을 통한 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이차방정식 판별"
    ],
    "content": "다음 중 $x$에 대한 이차방정식인 것은? [3점]",
    "choices": [
      "$x^2 - 3x + 1 = x^3$",
      "$5x - 7 = 0$",
      "$2x^2 - x + 3 = 2x^2 + 5x - 1$",
      "$(2x - 1)(2x + 1)$",
      "$3(x - 1)^2 = 2x^2 - 5x + 1$"
    ],
    "answer": "⑤",
    "solution": "① 삼차항 $x^3$이 있으므로 삼차방정식이다.\n② 일차방정식이다.\n③ 이항하여 정리하면 $6x - 4 = 0$이므로 일차방정식이다.\n④ 등호가 없으므로 방정식이 아니다.\n⑤ $3(x^2 - 2x + 1) = 2x^2 - 5x + 1 \\implies x^2 - x + 2 = 0$이므로 이차방정식이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 항을 한쪽으로 이항해 최고차항이 이차인 등식을 고른다.",
    "level": "하",
    "primaryMethod": "각 식을 전개·이항하여 $ax^2+bx+c=0$ ($a \\neq 0$) 꼴인지 확인한다.",
    "decisiveStep": "⑤에서 $3x^2$과 $2x^2$이 소거되지 않고 $x^2$항이 남음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 정의",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식인 것"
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
    "rpmPrimaryRecordId": "M3-RPM-029"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어졌을 때 미정계수 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "미정계수"
    ],
    "content": "이차방정식 $x^2 + ax + 3a = 0$의 한 근이 $-2$일 때, $a$의 값은? [4점]",
    "choices": [
      "$4$",
      "$2$",
      "$-2$",
      "$-4$",
      "$-8$"
    ],
    "answer": "④",
    "solution": "$x = -2$를 $x^2 + ax + 3a = 0$에 대입하면\n$(-2)^2 + a(-2) + 3a = 0 \\implies 4 - 2a + 3a = 0 \\implies 4 + a = 0 \\implies a = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 근 $x=-2$를 방정식에 대입해 $a$에 대한 일차방정식을 푼다.",
    "level": "하",
    "primaryMethod": "$x=-2$를 대입해 동류항을 정리한다.",
    "decisiveStep": "$(-2)^2 = 4$와 $-2a+3a=a$를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 해",
      "l4": "미정계수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "한 근 대입 미정계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+ax+3a=0, 한 근 -2"
          }
        ],
        "goal": [
          {
            "term": "a의 값"
          }
        ],
        "method": [
          {
            "term": "근 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION_RECIPROCAL",
    "rpmPrimaryRecordId": "M3-RPM-031",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 근을 대입한 식의 곱",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "이차방정식 $9x^2 - 3x - 2 = 0$의 한 근을 $p$, 이차방정식 $x^2 + 5x - 4 = 0$의 한 근을 $q$라 할 때, $(3p^2 - p + 2)(q^2 + 5q + 2)$의 값은? [4점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$p$는 $9x^2 - 3x - 2 = 0$의 근이므로 $9p^2 - 3p = 2$, 양변을 $3$으로 나누면 $3p^2 - p = \\dfrac{2}{3}$이다.\n따라서 $3p^2 - p + 2 = \\dfrac{2}{3} + 2 = \\dfrac{8}{3}$이다.\n$q$는 $x^2 + 5x - 4 = 0$의 근이므로 $q^2 + 5q = 4$이고, $q^2 + 5q + 2 = 4 + 2 = 6$이다.\n그러므로 구하는 값은 $\\dfrac{8}{3} \\times 6 = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 방정식에서 $3p^2-p=\\frac{2}{3}$와 $q^2+5q=4$를 얻어 대입한다.",
    "level": "중",
    "primaryMethod": "두 근을 각각 식에 대입해 이차항과 일차항의 묶음 값을 구한 뒤 곱한다.",
    "decisiveStep": "$9p^2-3p=2$의 양변을 $3$으로 나누어 $3p^2-p=\\frac{2}{3}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "근을 이용한 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 이차방정식 근 대입 식의 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "9x^2-3x-2=0의 근 p, x^2+5x-4=0의 근 q"
          }
        ],
        "goal": [
          {
            "term": "(3p^2-p+2)(q^2+5q+2)"
          }
        ],
        "method": [
          {
            "term": "근 대입 치환"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION_RECIPROCAL",
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION"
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
    "conceptClusterKey": "완전제곱식 변형 후 계수 차",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $5x^2 + 20x - 15 = 0$을 $(x + a)^2 = b$의 꼴로 고쳐서 풀려고 할 때, $a - b$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$5$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$5x^2 + 20x - 15 = 0$의 양변을 $5$로 나누면\n$x^2 + 4x - 3 = 0 \\implies x^2 + 4x = 3$\n양변에 $\\left(\\dfrac{4}{2}\\right)^2 = 4$를 더하면\n$x^2 + 4x + 4 = 3 + 4 \\implies (x + 2)^2 = 7$\n$(x + a)^2 = b$와 비교하면 $a = 2, \\; b = 7$이므로 $a - b = 2 - 7 = -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 $5$로 나눈 뒤 완전제곱식으로 고쳐 $a, b$를 구한다.",
    "level": "중",
    "primaryMethod": "이차항 계수 $5$로 나누고 일차항 계수 절반의 제곱 $4$를 양변에 더한다.",
    "decisiveStep": "$a=2, b=7$을 구해 $a-b=-5$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 변형 계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5x^2+20x-15=0"
          }
        ],
        "goal": [
          {
            "term": "a - b"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "(x+a)^2=b 꼴"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_COMPLETION",
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "치환을 이용한 중근 조건과 상수 합",
    "category": "이차방정식",
    "tags": [
      "중근",
      "치환",
      "이차방정식"
    ],
    "content": "이차방정식 $x^2 - (k^2 + 2k + 3)x + 3(k^2 + 2k) = 0$이 중근을 가질 때, 모든 상수 $k$의 값의 합은? [4점]",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$-1$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "$u = k^2 + 2k$라 놓으면 주어진 방정식은\n$x^2 - (u + 3)x + 3u = 0 \\implies (x - u)(x - 3) = 0$\n이 방정식이 중근을 가지려면 $u = 3$이어야 하므로\n$k^2 + 2k = 3 \\implies k^2 + 2k - 3 = 0 \\implies (k + 3)(k - 1) = 0$\n따라서 $k = -3$ 또는 $k = 1$이고, 모든 상수 $k$의 값의 합은 $-3 + 1 = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$u=k^2+2k$로 치환하여 인수분해한 뒤 중근 조건 $u=3$을 푼다.",
    "level": "중",
    "primaryMethod": "공통부분 $k^2+2k$를 $u$로 치환해 $(x-u)(x-3)=0$ 꼴로 인수분해한다.",
    "decisiveStep": "두 인수 $(x-u), (x-3)$이 같아지는 조건 $u=3$으로 $k$의 이차방정식을 세우는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "치환을 이용한 중근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "치환을 통한 중근 조건 상수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-(k^2+2k+3)x+3(k^2+2k)=0"
          }
        ],
        "goal": [
          {
            "term": "모든 k의 합"
          }
        ],
        "method": [
          {
            "term": "치환 및 인수분해"
          }
        ],
        "condition": [
          {
            "term": "중근"
          }
        ]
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
    "conceptClusterKey": "완전제곱식을 이용한 무리수 해와 계수 비",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "근의 공식"
    ],
    "content": "이차방정식 $x^2 - 10x + 7 = 0$의 근이 $x = A \\pm 3\\sqrt{B}$일 때, $\\dfrac{A}{B}$의 값은? (단, $A, B$는 유리수) [4점]",
    "choices": [
      "$-\\dfrac{5}{2}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x^2 - 10x + 7 = 0$에서 $x^2 - 10x = -7$이고, 양변에 $25$를 더하면\n$(x - 5)^2 = 18 \\implies x - 5 = \\pm\\sqrt{18} = \\pm 3\\sqrt{2} \\implies x = 5 \\pm 3\\sqrt{2}$\n따라서 $A = 5, \\; B = 2$이므로 $\\dfrac{A}{B} = \\dfrac{5}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식으로 풀어 $\\sqrt{18}=3\\sqrt{2}$를 정리한 뒤 $\\frac{A}{B}$를 구한다.",
    "level": "중",
    "primaryMethod": "$(x-5)^2=18$에서 제곱근을 취해 $A, B$를 구한다.",
    "decisiveStep": "$\\sqrt{18}=3\\sqrt{2}$로 근호 밖으로 꺼내 $B=2$를 찾는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "근의 표현"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식 무리근 계수 비"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-10x+7=0, 근 A±3√B"
          }
        ],
        "goal": [
          {
            "term": "A/B"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 풀이"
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
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "역수를 두 근으로 하는 이차방정식 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식 세우기",
      "역수 근"
    ],
    "content": "이차방정식 $x^2 - 4x - 2 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\dfrac{1}{\\alpha}, \\; \\dfrac{1}{\\beta}$을 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은? [4점]",
    "choices": [
      "$2x^2 + 4x - 1 = 0$",
      "$x^2 - 2x - \\dfrac{1}{2} = 0$",
      "$x^2 + 2x + \\dfrac{1}{2} = 0$",
      "$x^2 - 4x - 2 = 0$",
      "$x^2 + 2x - \\dfrac{1}{2} = 0$"
    ],
    "answer": "⑤",
    "solution": "$\\alpha = 0$이면 $-2 = 0$이 되어 모순이므로 $\\alpha \\neq 0, \\; \\beta \\neq 0$이다.\n$x = \\dfrac{1}{\\alpha}$라 두고 $\\alpha = \\dfrac{1}{x}$을 원래 방정식에 대입하면\n$\\dfrac{1}{x^2} - \\dfrac{4}{x} - 2 = 0$\n양변에 $x^2$을 곱하면 $1 - 4x - 2x^2 = 0 \\implies 2x^2 + 4x - 1 = 0$이다.\n$\\beta$에 대해서도 같은 식이 성립하고 $x^2$의 계수가 $1$이어야 하므로 양변을 $2$로 나누면\n$x^2 + 2x - \\dfrac{1}{2} = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=\\frac{1}{\\alpha}$ 치환으로 역수 근 방정식을 세운 뒤 이차항 계수를 $1$로 만든다.",
    "level": "중",
    "primaryMethod": "$\\alpha=\\frac{1}{x}$를 대입해 계수를 뒤집고 $x^2$의 계수로 양변을 나눈다.",
    "decisiveStep": "$2x^2+4x-1=0$에서 이차항 계수를 $1$로 만들기 위해 $2$로 나누는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식 구하기",
      "l4": "역수 근의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "역수를 근으로 하는 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-4x-2=0의 두 근 α, β"
          }
        ],
        "goal": [
          {
            "term": "1/α, 1/β을 근으로 하는 이차방정식"
          }
        ],
        "method": [
          {
            "term": "대입 변형"
          }
        ],
        "condition": [
          {
            "term": "x^2 계수 1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION"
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
    "conceptClusterKey": "이차방정식의 두 근을 이용한 대칭식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "이차방정식 $x^2 - 4x - 12 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha^2 - \\alpha\\beta + \\beta^2$의 값은? [4점]",
    "choices": [
      "$28$",
      "$32$",
      "$40$",
      "$48$",
      "$52$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 4x - 12 = (x - 6)(x + 2) = 0$이므로 두 근은 $6$과 $-2$이다.\n따라서 구하는 식의 값은\n$\\alpha^2 - \\alpha\\beta + \\beta^2 = 6^2 - 6 \\cdot (-2) + (-2)^2 = 36 + 12 + 4 = 52$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 근 $6, -2$를 구해 $\\alpha^2-\\alpha\\beta+\\beta^2$에 대입한다.",
    "level": "하",
    "primaryMethod": "두 근을 직접 구한 뒤 부호에 주의해 대입 계산한다.",
    "decisiveStep": "$-\\alpha\\beta = -6(-2) = +12$의 부호를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "두 근의 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근 대입 대칭식 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-4x-12=0의 두 근 α, β"
          }
        ],
        "goal": [
          {
            "term": "α^2 - αβ + β^2"
          }
        ],
        "method": [
          {
            "term": "인수분해 후 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ZERO_PRODUCT_ROOT_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT"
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
    "conceptClusterKey": "나이 차와 제곱 관계 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "나이 문제"
    ],
    "content": "형과 동생의 나이의 차는 $6$살이고, 동생의 나이의 제곱은 형의 나이의 $7$배보다 $2$만큼 크다고 한다. 형의 나이는? [4점]",
    "choices": [
      "$11$살",
      "$13$살",
      "$15$살",
      "$17$살",
      "$19$살"
    ],
    "answer": "④",
    "solution": "동생의 나이를 $x$살 ($x > 0$)이라 하면 형의 나이는 $(x + 6)$살이다.\n문제의 조건에서\n$x^2 = 7(x + 6) + 2 \\implies x^2 - 7x - 44 = 0 \\implies (x - 11)(x + 4) = 0$\n나이는 양수이므로 $x = 11$이고, 형의 나이는 $11 + 6 = 17$살이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동생 나이를 $x$로 두어 이차방정식을 풀고 형의 나이 $x+6$을 구한다.",
    "level": "중",
    "primaryMethod": "$x^2=7(x+6)+2$를 풀어 양수 해 $x=11$을 구한 뒤 $6$을 더한다.",
    "decisiveStep": "동생 나이 $11$살에서 멈추지 않고 형의 나이 $17$살을 답하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "나이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "형제 나이 관계 이차방정식 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "나이 차 6살, 동생^2 = 7×형 + 2"
          }
        ],
        "goal": [
          {
            "term": "형의 나이"
          }
        ],
        "method": [
          {
            "term": "이차방정식 입식 및 풀이"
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
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_QUANTITY",
    "rpmPrimaryRecordId": "M3-RPM-038",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "부정방정식 인수분해와 두 자연수를 근으로 하는 이차방정식",
    "category": "이차방정식",
    "tags": [
      "제곱수의 차",
      "이차방정식 세우기",
      "자연수 조건"
    ],
    "content": "등식 $\\sqrt{n^2 + 28} = m$을 만족하는 두 자연수 $m, n$이 이차방정식 $x^2 + ax + b = 0$의 두 근일 때, $a + b$의 값은? (단, $a, b$는 상수) [5점]",
    "choices": [
      "$48$",
      "$34$",
      "$28$",
      "$14$",
      "$-14$"
    ],
    "answer": "②",
    "solution": "양변을 제곱하면 $m^2 = n^2 + 28$이므로 $(m - n)(m + n) = 28$이고 $m > n > 0$이다.\n$m - n$과 $m + n$의 차는 $2n$으로 짝수이므로 두 인수의 홀짝성이 같아야 한다.\n$28$의 양의 인수쌍 $(1, 28), \\; (2, 14), \\; (4, 7)$ 중 홀짝성이 같은 것은 $(2, 14)$뿐이므로\n$m - n = 2, \\; m + n = 14 \\implies m = 8, \\; n = 6$\n두 근이 $8, 6$이고 $x^2$의 계수가 $1$인 이차방정식은\n$(x - 8)(x - 6) = x^2 - 14x + 48 = 0$\n따라서 $a = -14, \\; b = 48$이므로 $a + b = -14 + 48 = 34$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(m-n)(m+n)=28$에서 홀짝성 조건으로 $(2, 14)$를 찾고 이차방정식 계수를 구한다.",
    "level": "상",
    "primaryMethod": "$m^2-n^2=28$을 인수분해하여 자연수 쌍 $(m, n)$을 구한 뒤 이차방정식을 세운다.",
    "decisiveStep": "$(m-n)$과 $(m+n)$의 홀짝성이 같아야 하므로 $(2, 14)$만 유일하게 성립함을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식 구하기",
      "l4": "자연수 해 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제곱수 차 자연수 쌍과 이차방정식 작성"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES_INTEGER"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "√(n^2+28)=m, 자연수 m, n"
          }
        ],
        "goal": [
          {
            "term": "a + b"
          }
        ],
        "method": [
          {
            "term": "합차 인수분해 후 이차방정식 작성"
          }
        ],
        "condition": [
          {
            "term": "m, n 자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_ROOT_COEFFICIENT_RELATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "〈보기〉에서 이차함수인 것 모두 고르기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 뜻"
    ],
    "content": "다음 중 이차함수인 것을 모두 찾은 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n(ㄱ) $y = 5x + 1$<br>\n(ㄴ) $y = -2x^2$<br>\n(ㄷ) $2x^2 - 7x + 3 = 0$<br>\n(ㄹ) $y = -7$<br>\n(ㅁ) $y = \\dfrac{x^2}{2} + 3$<br>\n(ㅂ) $y = x(x - 4) - x^2$\n</div>",
    "choices": [
      "(ㄱ), (ㄷ)",
      "(ㄴ), (ㅂ)",
      "(ㄴ), (ㅁ)",
      "(ㄴ), (ㄷ), (ㅂ)",
      "(ㄴ), (ㄷ), (ㅁ), (ㅂ)"
    ],
    "answer": "③",
    "solution": "이차함수는 $y = ax^2 + bx + c$ ($a \\neq 0$) 꼴로 나타내어지는 함수이다.\n(ㄱ) 일차함수, (ㄴ) 이차함수, (ㄷ) 이차방정식, (ㄹ) 상수함수, (ㅁ) 이차함수,\n(ㅂ) $y = x^2 - 4x - x^2 = -4x$ (일차함수)\n따라서 이차함수인 것은 (ㄴ), (ㅁ)이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2+bx+c$ ($a \\neq 0$) 꼴인지 식을 정리해 판별한다.",
    "level": "하",
    "primaryMethod": "방정식 (ㄷ)과 이차항이 소거되는 (ㅂ)을 제외한다.",
    "decisiveStep": "(ㅂ)을 전개하면 $x^2$항이 소거되어 일차함수가 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 정의",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "6개의 식"
          }
        ],
        "goal": [
          {
            "term": "이차함수인 것"
          }
        ],
        "method": [
          {
            "term": "식 정리 후 정의 확인"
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
    "conceptClusterKey": "y=2x^2 그래프의 성질 정오 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "축의 방정식"
    ],
    "content": "이차함수 $y = 2x^2$에 대한 설명으로 옳지 <u>않은</u> 것은? [4점]",
    "choices": [
      "꼭짓점이 $(0, 0)$인 아래로 볼록한 포물선이다.",
      "$y = -2x^2$의 그래프와 $x$축에 대하여 대칭이다.",
      "$x < 0$일 때 $y$는 감소하고, $x > 0$일 때 $y$는 증가한다.",
      "축의 방정식은 $y = 0$이다.",
      "점 $(-2, 8)$을 지난다."
    ],
    "answer": "④",
    "solution": "$y = 2x^2$의 그래프는 원점 $(0, 0)$을 꼭짓점으로 하고 $y$축에 대하여 대칭이므로 축의 방정식은 $x = 0$이다.\n따라서 축의 방정식이 $y = 0$이라고 한 ④가 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=2x^2$의 대칭축이 $y$축($x=0$)임을 이용해 ④의 오류를 찾는다.",
    "level": "하",
    "primaryMethod": "꼭짓점, 볼록 방향, 대칭축, 지나는 점을 차례로 확인한다.",
    "decisiveStep": "축의 방정식은 $y=0$($x$축)이 아니라 $x=0$($y$축)임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "축의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=2x^2 그래프 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 설명"
          }
        ],
        "method": [
          {
            "term": "그래프 성질 확인"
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
    "rpmPrimaryRecordId": "M3-RPM-046",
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
    "conceptClusterKey": "x축 방향 평행이동과 지나는 점에서 이차항 계수 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "이차함수의 그래프"
    ],
    "content": "이차함수 $y = ax^2$의 그래프를 $x$축의 방향으로 $-2$만큼 평행이동하면 점 $(1, -18)$을 지난다. 이때 상수 $a$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$-\\dfrac{1}{2}$",
      "$-\\frac{2}{9}$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = ax^2$의 그래프를 $x$축의 방향으로 $-2$만큼 평행이동한 식은\n$y = a(x + 2)^2$\n이 그래프가 점 $(1, -18)$을 지나므로 대입하면\n$-18 = a(1 + 2)^2 = 9a \\implies a = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 방향으로 $-2$만큼 평행이동한 식 $y=a(x+2)^2$에 $(1, -18)$을 대입한다.",
    "level": "중",
    "primaryMethod": "평행이동한 식을 세우고 주어진 점을 대입해 $a$를 구한다.",
    "decisiveStep": "$x$축 방향으로 $-2$ 이동 시 $(x+2)^2$이 됨을 정확히 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동 후 점 대입 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2, x축 -2 이동, 점 (1, -18)"
          }
        ],
        "goal": [
          {
            "term": "상수 a"
          }
        ],
        "method": [
          {
            "term": "평행이동 식 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_POINT",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축에 접하는 조건에서 다른 이차함수의 꼭짓점 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "x축 접함",
      "꼭짓점"
    ],
    "content": "이차함수 $y = x^2 - 10x + 19 + m$의 그래프가 $x$축에 접할 때, 이차함수 $y = x^2 + 8x + m$의 그래프의 꼭짓점의 좌표는? [4점]",
    "choices": [
      "$(4, -10)$",
      "$(-4, 10)$",
      "$(-4, -10)$",
      "$(-4, 0)$",
      "$(4, 10)$"
    ],
    "answer": "③",
    "solution": "첫 번째 이차함수를 표준형으로 변형하면\n$y = (x - 5)^2 + m - 6$\n그래프가 $x$축에 접하므로 꼭짓점의 $y$좌표가 $0$이어야 한다. 즉, $m - 6 = 0 \\implies m = 6$이다.\n$m = 6$을 두 번째 이차함수에 대입하여 표준형으로 변형하면\n$y = x^2 + 8x + 6 = (x + 4)^2 - 10$\n따라서 구하는 꼭짓점의 좌표는 $(-4, -10)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축에 접할 조건으로 $m=6$을 구한 뒤 두 번째 식을 표준형으로 변형한다.",
    "level": "중",
    "primaryMethod": "첫째 식의 꼭짓점 $y$좌표 $=0$에서 $m$을 구해 둘째 식에 대입한다.",
    "decisiveStep": "$x^2+8x+6=(x+4)^2-10$에서 꼭짓점 $(-4, -10)$을 읽는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "x축에 접할 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 접함 조건과 꼭짓점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=x^2-10x+19+m (x축 접함), y=x^2+8x+m"
          }
        ],
        "goal": [
          {
            "term": "둘째 함수의 꼭짓점"
          }
        ],
        "method": [
          {
            "term": "표준형 변형 연쇄"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_READ_VERTEX",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=4x^2-4 그래프의 성질 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "y절편"
    ],
    "content": "다음 중 이차함수 $y = 4x^2 - 4$의 그래프에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "$y$축과 점 $(0, -4)$에서 만난다.",
      "이차함수 $y = x^2$의 그래프를 평행이동한 것이다.",
      "축의 방정식은 $x = -4$이다.",
      "꼭짓점의 좌표는 $(0, -1)$이다.",
      "그래프는 제$1, 2, 3$사분면만 지난다."
    ],
    "answer": "①",
    "solution": "$y = 4x^2 - 4$의 그래프는 꼭짓점이 $(0, -4)$이고 축의 방정식이 $x = 0$인 아래로 볼록한 포물선이다.\n① $x = 0$일 때 $y = -4$이므로 $y$축과 점 $(0, -4)$에서 만난다. (참)\n② $x^2$의 계수가 $4 \\neq 1$이므로 $y = x^2$을 평행이동해서 겹칠 수 없다. (거짓)\n③ 축의 방정식은 $x = 0$이다. (거짓)\n④ 꼭짓점은 $(0, -4)$이다. (거짓)\n⑤ $0 < x < 1$일 때 $y < 0$이므로 제$4$사분면도 지난다. (거짓)\n따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=4x^2-4$의 꼭짓점 $(0, -4)$, 축 $x=0$, 폭의 성질로 옳은 설명을 찾는다.",
    "level": "하",
    "primaryMethod": "각 선지를 $y=4x^2-4$의 성질과 대조해 참인 ①을 고른다.",
    "decisiveStep": "평행이동 시 $x^2$ 계수가 변하지 않음과 제4사분면 통과 여부를 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+q의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=ax^2+q 그래프 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=4x^2-4"
          }
        ],
        "goal": [
          {
            "term": "옳은 설명"
          }
        ],
        "method": [
          {
            "term": "성질 대조"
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
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "conceptClusterKey": "모든 사분면을 지나는 y=ax^2+q의 계수 부호 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "사분면 조건"
    ],
    "content": "이차함수 $y = ax^2 + q$의 그래프가 모든 사분면을 지난다고 한다. 다음 〈보기〉 중 항상 옳은 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n(ㄱ) $a + q > 0$ &nbsp;&nbsp; (ㄴ) $a - q < 0$ &nbsp;&nbsp; (ㄷ) $aq < 0$<br>\n(ㄹ) $a^2 - \\dfrac{a}{q} > 0$ &nbsp;&nbsp; (ㅁ) $aq > 0$ &nbsp;&nbsp; (ㅂ) $\\dfrac{q}{a} > 0$\n</div>",
    "choices": [
      "(ㄷ), (ㄹ)",
      "(ㄱ), (ㄷ)",
      "(ㄴ), (ㄹ)",
      "(ㄷ), (ㅁ)",
      "(ㄹ), (ㅂ)"
    ],
    "answer": "①",
    "solution": "$y = ax^2 + q$의 그래프가 제$1, 2, 3, 4$사분면을 모두 지나려면\n$a > 0$일 때 $q < 0$이거나, $a < 0$일 때 $q > 0$이어야 하므로 $a$와 $q$의 부호가 서로 반대이다.\n따라서 $aq < 0$ (ㄷ 참), $aq > 0$ (ㅁ 거짓), $\\dfrac{q}{a} < 0$ (ㅂ 거짓)이다.\n또한 $a \\neq 0$이므로 $a^2 > 0$이고 $\\dfrac{a}{q} < 0$이므로 $-\\dfrac{a}{q} > 0$이다. 따라서 $a^2 - \\dfrac{a}{q} > 0$ (ㄹ 참)이다.\n(ㄱ), (ㄴ)은 $a, q$의 절댓값 크기에 따라 부호가 달라지므로 항상 옳지는 않다.\n그러므로 항상 옳은 것은 (ㄷ), (ㄹ)이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a$와 $q$의 부호가 반대($aq < 0$)임을 이용해 항상 옳은 부등식을 고른다.",
    "level": "중",
    "primaryMethod": "모든 사분면 통과 조건 $aq < 0$을 세운 뒤 각 부등식의 부호를 판별한다.",
    "decisiveStep": "$a^2 > 0$과 $-\\frac{a}{q} > 0$의 합이 항상 양수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+q의 그래프",
      "l4": "사분면과 계수 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "모든 사분면 통과 계수 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2+q, 모든 사분면 통과"
          }
        ],
        "goal": [
          {
            "term": "항상 옳은 것"
          }
        ],
        "method": [
          {
            "term": "aq < 0 조건 활용"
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
    "conceptClusterKey": "그래프의 꼭짓점과 y절편에서 계수 합 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "계수의 합"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점이 $(-2,5)$이고 점 $(0,1)$을 지날 때, $a + b + c$의 값은? [4점]",
    "choices": [
      "$-9$",
      "$-5$",
      "$-4$",
      "$-1$",
      "$4$"
    ],
    "answer": "③",
    "solution": "주어진 조건에서 포물선의 꼭짓점은 $(-2, 5)$이고 $y$절편은 $(0, 1)$이다.\n식을 $y = a(x + 2)^2 + 5$라 두고 $(0, 1)$을 대입하면\n$1 = a(0 + 2)^2 + 5 \\implies 4a = -4 \\implies a = -1$\n$a + b + c$는 $x = 1$일 때의 함숫값이므로\n$a + b + c = -1(1 + 2)^2 + 5 = -9 + 5 = -4$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(-2, 5)$와 $y$절편 $(0, 1)$로 $a=-1$을 구한 뒤 $x=1$을 대입한다.",
    "level": "중",
    "primaryMethod": "표준형을 세워 $a$를 결정하고 $a+b+c$가 $x=1$일 때의 함숫값임을 이용한다.",
    "decisiveStep": "$x=1$을 대입해 $a+b+c = -(1+2)^2+5 = -4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 식 구하기",
      "l4": "그래프에서 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "그래프에서 꼭짓점과 y절편으로 계수 합 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (-2, 5), y절편 (0, 1)인 그래프"
          }
        ],
        "goal": [
          {
            "term": "a + b + c"
          }
        ],
        "method": [
          {
            "term": "표준형 작성 후 x=1 대입"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프의 계수 부호와 특정 x값 함숫값 부호 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "계수의 부호",
      "함숫값 부호"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프는 아래로 볼록하고, 두 $x$절편의 $x$좌표는 각각 $-1<x<-1/2$, $0<x<1/2$에 있다. 이때 다음 중 옳은 것은? [4점]",
    "choices": [
      "$ac > 0$",
      "$a - b + c > 0$",
      "$a + b + c < 0$",
      "$a + 2b + 4c < 0$",
      "$a - 2b + 4c > 0$"
    ],
    "answer": "②",
    "solution": "$f(x) = ax^2 + bx + c$라 하자.\n그래프가 아래로 볼록하므로 $a > 0$이고, $y$절편이 $x$축 아래에 있으므로 $c < 0$이다.\n두 $x$절편이 각각 $-1$과 $-\\dfrac{1}{2}$ 사이, $0$과 $\\dfrac{1}{2}$ 사이에 있으므로\n$f(-1) > 0, \\; f(1) > 0, \\; f\\left(-\\dfrac{1}{2}\\right) < 0, \\; f\\left(\\dfrac{1}{2}\\right) > 0$\n① $a > 0, \\; c < 0$이므로 $ac < 0$ (거짓)\n② $a - b + c = f(-1) > 0$ (참)\n③ $a + b + c = f(1) > 0$ (거짓)\n④ $a + 2b + 4c = 4f\\left(\\dfrac{1}{2}\\right) > 0$ (거짓)\n⑤ $a - 2b + 4c = 4f\\left(-\\dfrac{1}{2}\\right) < 0$ (거짓)\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=\\pm 1, \\pm \\frac{1}{2}$에서의 함숫값 부호를 $x$절편 위치로부터 판별한다.",
    "level": "상",
    "primaryMethod": "각 선지를 $f(-1), f(1), 4f(\\frac{1}{2}), 4f(-\\frac{1}{2})$의 부호로 해석한다.",
    "decisiveStep": "아래로 볼록한 그래프에서 두 $x$절편 바깥쪽은 양수, 안쪽은 음수임을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 그래프와 함숫값 부호 판별"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_SIGN_ANALYSIS"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x절편이 (-1, -1/2), (0, 1/2)에 있는 아래로 볼록 포물선"
          }
        ],
        "goal": [
          {
            "term": "옳은 부등식"
          }
        ],
        "method": [
          {
            "term": "특수값 f(x) 부호 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "매개변수를 포함한 이차함수의 최솟값의 최댓값",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 최대·최소",
      "표준형"
    ],
    "content": "이차함수 $y = x^2 - 2kx + 4k + 3$의 최솟값을 $f(k)$라 할 때, $f(k)$의 최댓값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$7$",
      "$11$"
    ],
    "answer": "④",
    "solution": "주어진 이차함수를 $x$에 대하여 표준형으로 변형하면\n$y = (x - k)^2 - k^2 + 4k + 3$\n$x = k$일 때 최솟값 $f(k) = -k^2 + 4k + 3$을 가진다.\n다시 $f(k)$를 $k$에 대하여 표준형으로 변형하면\n$f(k) = -(k^2 - 4k + 4) + 4 + 3 = -(k - 2)^2 + 7$\n따라서 $k = 2$일 때 $f(k)$의 최댓값은 $7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$에 대한 표준형으로 최솟값 $f(k)$를 구한 뒤 $k$에 대한 이차함수의 최댓값을 구한다.",
    "level": "상",
    "primaryMethod": "이중 완전제곱식 변형을 통해 $f(k)$의 식과 그 최댓값을 차례로 구한다.",
    "decisiveStep": "$f(k)=-k^2+4k+3$이 위로 볼록한 이차함수임을 확인하고 최댓값 $7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "이차함수의 최솟값의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "매개변수 이차함수 최솟값의 최댓값"
    },
    "crossConceptKeys": [
      "CC_NESTED_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=x^2-2kx+4k+3, 최솟값 f(k)"
          }
        ],
        "goal": [
          {
            "term": "f(k)의 최댓값"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "튀어 오른 공의 포물선 궤적 최고 높이",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 활용",
      "포물선"
    ],
    "content": "공이 점 $O$로부터 수평으로 $10$ cm와 $50$ cm 떨어진 곳에서 바닥에 닿았다. 두 지점 사이에서 튀어 오른 공의 궤적은 포물선이다. 공이 점 $\\mathrm{O}$로부터 $20\\text{ cm}$ 떨어졌을 때 공의 높이가 $90\\text{ cm}$이었다면, 튀어 오른 공의 최고 높이는? [5점]",
    "choices": [
      "$100\\text{ cm}$",
      "$120\\text{ cm}$",
      "$135\\text{ cm}$",
      "$150\\text{ cm}$",
      "$400\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "두 점 $(10, 0), \\; (50, 0)$을 지나므로 $10 \\le x \\le 50$에서의 포물선 식을\n$y = k(x - 10)(x - 50)$\n이라 두자. $x = 20$일 때 $y = 90$이므로 대입하면\n$90 = k(20 - 10)(20 - 50) = -300k \\implies k = -\\dfrac{3}{10}$\n대칭축은 $x = \\dfrac{10 + 50}{2} = 30$이므로 최고 높이는 $x = 30$일 때의 $y$값이다.\n$y = -\\dfrac{3}{10}(30 - 10)(30 - 50) = -\\dfrac{3}{10} \\times 20 \\times (-20) = 120\\text{ (cm)}$",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편 $10, 50$과 점 $(20, 90)$으로 포물선 식을 세운 뒤 대칭축 $x=30$에서의 높이를 구한다.",
    "level": "중",
    "primaryMethod": "$y=k(x-10)(x-50)$에 $(20, 90)$을 대입해 $k$를 구하고 중점 $x=30$을 대입한다.",
    "decisiveStep": "두 $x$절편의 중점 $x=30$에서 최고 높이에 도달함을 이용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 활용",
      "l4": "포물선 운동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 궤적 최고 높이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x절편 10, 50, 점 (20, 90)"
          }
        ],
        "goal": [
          {
            "term": "최고 높이"
          }
        ],
        "method": [
          {
            "term": "인수형 식 세우기 및 대칭축"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_CALCULATE_MAXIMUM_BOUNCE_HEIGHT_OF_BALL_DESCRIPTIVE",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "두 근 조건에서 계수를 구한 뒤 새 이차방정식 풀기",
    "category": "이차방정식",
    "tags": [
      "이차방정식 세우기",
      "근의 공식",
      "서술형"
    ],
    "content": "[서술형 1] 다음 순서에 따라 서술형 답안을 작성하시오. [5점]\n이차방정식 $x^2 + ax + b = 0$의 두 근이 $-4, 2$일 때, 이차방정식 $ax^2 + bx + 4 = 0$의 근을 구하여라. (단, $a, b$는 상수)\n\n① $a, b$ 값을 바르게 구한 경우 (각 1점)\n② $ax^2 + bx + 4 = 0$의 식을 바르게 구한 경우 (1점)\n③ 바르게 근을 구한 경우 (2점)",
    "choices": [],
    "answer": "$a = 2, b = -8$; $2x^2 - 8x + 4 = 0$; $x = 2 \\pm \\sqrt{2}$",
    "solution": "두 근이 $-4, 2$이고 $x^2$의 계수가 $1$인 이차방정식은\n$(x + 4)(x - 2) = x^2 + 2x - 8 = 0$\n따라서 $a = 2, \\; b = -8$이다.\n이를 두 번째 식에 대입하면 $2x^2 - 8x + 4 = 0$이고, 양변을 $2$로 나누면 $x^2 - 4x + 2 = 0$이다.\n완전제곱식으로 변형하면 $(x - 2)^2 = 2$이므로 $x = 2 \\pm \\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근으로 $a, b$를 구한 뒤 새 이차방정식을 약분하여 완전제곱식으로 푼다.",
    "level": "중",
    "primaryMethod": "$(x+4)(x-2)=0$ 전개로 $a, b$를 구하고 $2x^2-8x+4=0$을 푼다.",
    "decisiveStep": "$2x^2-8x+4=0$의 양변을 $2$로 나눈 뒤 $(x-2)^2=2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식 구하기",
      "l4": "연계 방정식 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근 계수 결정 후 연계 방정식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x^2+ax+b=0의 두 근 -4, 2"
          }
        ],
        "goal": [
          {
            "term": "ax^2+bx+4=0의 근"
          }
        ],
        "method": [
          {
            "term": "계수 비교 및 완전제곱식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_ROOT_COEFFICIENT_RELATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "두 자리 자연수의 자릿수 조건 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "자릿수 문제",
      "서술형"
    ],
    "content": "[서술형 2] 두 자리 자연수가 있다. 이 수의 십의 자리의 숫자는 일의 자리의 숫자의 $2$배이고, 각 자리의 숫자의 곱은 원래의 수보다 $45$만큼 작다고 할 때, 이 두 자리 자연수를 구하여라. [5점]\n\n① 미지수를 바르게 정한 경우 (1점)\n② 방정식을 바르게 구한 경우 (1점)\n③ 방정식을 바르게 푼 경우 (1점)\n④ 문제의 뜻에 맞는 해를 바르게 구한 경우 (2점)",
    "choices": [],
    "answer": "$63$",
    "solution": "일의 자리의 숫자를 $x$ ($x$는 한 자리 자연수)라 하면 십의 자리의 숫자는 $2x$이다.\n원래의 두 자리 자연수는 $10(2x) + x = 21x$이고, 각 자리 숫자의 곱은 $2x \\cdot x = 2x^2$이다.\n문제의 조건에서\n$2x^2 = 21x - 45 \\implies 2x^2 - 21x + 45 = 0 \\implies (2x - 15)(x - 3) = 0$\n$x = \\dfrac{15}{2}$ 또는 $x = 3$인데, $x$는 한 자리 자연수이므로 $x = 3$이다.\n따라서 십의 자리 숫자는 $6$, 일의 자리 숫자는 $3$이므로 구하는 두 자리 자연수는 $63$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일의 자리 숫자를 $x$로 두어 $2x^2=21x-45$를 세우고 자연수 조건으로 $63$을 구한다.",
    "level": "중",
    "primaryMethod": "원래 수 $21x$와 자릿수 곱 $2x^2$의 차가 $45$임을 방정식으로 세운다.",
    "decisiveStep": "분수 해 $\\frac{15}{2}$를 버리고 한 자리 자연수 $x=3$을 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "자릿수 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 자리 자연수 자릿수 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "십의 자리 = 2×일의 자리, 곱 = 원래 수 - 45"
          }
        ],
        "goal": [
          {
            "term": "두 자리 자연수"
          }
        ],
        "method": [
          {
            "term": "자릿수 식 세우기"
          }
        ],
        "condition": [
          {
            "term": "x는 한 자리 자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_QUANTITY",
    "rpmPrimaryRecordId": "M3-RPM-038",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "폭과 최댓값 조건을 만족하는 이차함수 표준형 식 세우기",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형",
      "최댓값",
      "서술형"
    ],
    "content": "[서술형 3] 다음 조건을 모두 만족하는 이차함수의 식을 $y = a(x - p)^2 + q$의 꼴로 나타내어라. [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 이차함수 $y = \\dfrac{5}{2}x^2$의 그래프와 폭이 같다.<br>\nㄴ. $x = -3$일 때 최댓값은 $7$이다.\n</div>\n\n① $a$ 값을 바르게 구한 경우 (1점)\n② $p$ 값을 바르게 구한 경우 (1점)\n③ $q$ 값을 바르게 구한 경우 (1점)\n④ $y = a(x - p)^2 + q$의 식을 바르게 구한 경우 (2점)",
    "choices": [],
    "answer": "$a = -\\dfrac{5}{2}, p = -3, q = 7$; $y = -\\dfrac{5}{2}(x + 3)^2 + 7$",
    "solution": "이차함수 $y = \\dfrac{5}{2}x^2$의 그래프와 폭이 같으므로 $|a| = \\dfrac{5}{2}$이다.\n최댓값이 존재하므로 그래프는 위로 볼록하여 $a < 0$이고, 따라서 $a = -\\dfrac{5}{2}$이다.\n$x = -3$일 때 최댓값 $7$을 가지므로 꼭짓점의 좌표는 $(-3, 7)$이다.\n그러므로 $p = -3, \\; q = 7$이고, 구하는 이차함수의 식은\n$y = -\\dfrac{5}{2}(x + 3)^2 + 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭 조건으로 $|a|=\\frac{5}{2}$, 최댓값 조건으로 부호 음수와 꼭짓점 $(-3, 7)$을 결정한다.",
    "level": "하",
    "primaryMethod": "조건 ㄱ에서 $|a|$를, 조건 ㄴ에서 $a$의 부호와 $(p, q)$를 구한다.",
    "decisiveStep": "최댓값이 있으므로 $a < 0$이 되어 $a = -\\frac{5}{2}$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 식 구하기",
      "l4": "폭과 최댓값 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "폭과 최댓값 조건 표준형 식 세우기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=5/2 x^2과 폭 같음, x=-3 최댓값 7"
          }
        ],
        "goal": [
          {
            "term": "y=a(x-p)^2+q 꼴의 식"
          }
        ],
        "method": [
          {
            "term": "폭·부호·꼭짓점 조건 종합"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선의 꼭짓점·y절편·x절편으로 이루어진 삼각형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "꼭짓점",
      "절편",
      "삼각형의 넓이",
      "서술형"
    ],
    "content": "[서술형 4] 이차함수 $y = -x^2 + 2x + 8$의 그래프에 대하여 다음을 구하여라. [5점]\n\n① 꼭짓점 $\\mathrm{A}$의 좌표 (1점)\n② $x$축과 만나는 점 $\\mathrm{C}$의 좌표 (1점)\n③ $\\triangle\\mathrm{ABC}$의 넓이 (3점) (단, $\\mathrm{B}$는 $y$축과의 교점, $\\mathrm{C}$는 $x > 0$인 $x$축과의 교점)",
    "choices": [],
    "answer": "$\\mathrm{A}(1, 9)$, $\\mathrm{C}(4, 0)$, $\\triangle\\mathrm{ABC} = 6$",
    "solution": "표준형으로 변형하면 $y = -(x^2 - 2x + 1) + 1 + 8 = -(x - 1)^2 + 9$이므로 꼭짓점은 $\\mathrm{A}(1, 9)$이다.\n$y$절편은 $x = 0$일 때 $y = 8$이므로 $\\mathrm{B}(0, 8)$이다.\n$y = 0$을 대입하면 $-x^2 + 2x + 8 = 0 \\implies (x - 4)(x + 2) = 0$이므로 $x > 0$인 $x$절편은 $\\mathrm{C}(4, 0)$이다.\n세 점 $\\mathrm{A}(1, 9), \\; \\mathrm{B}(0, 8), \\; \\mathrm{C}(4, 0)$을 둘러싸는 직사각형 $(0,0), (4,0), (4,9), (0,9)$의 넓이는 $4 \\times 9 = 36$이다.\n바깥쪽 세 직각삼각형의 넓이는 각각\n$\\dfrac{1}{2} \\times 1 \\times 1 = \\dfrac{1}{2}, \\quad \\dfrac{1}{2} \\times 3 \\times 9 = \\dfrac{27}{2}, \\quad \\dfrac{1}{2} \\times 4 \\times 8 = 16$\n따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $36 - \\left(\\dfrac{1}{2} + \\dfrac{27}{2} + 16\\right) = 36 - 30 = 6$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 수학 조건을 발문에 직접 제시하여 그림 없이 풀 수 있다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점, $y$절편, $x$절편 좌표를 모두 구한 뒤 외접 직사각형에서 세 직각삼각형을 빼서 넓이를 구한다.",
    "level": "상",
    "primaryMethod": "세 점 좌표를 구하고 $(0,0), (4,0), (4,9), (0,9)$ 직사각형 넓이에서 여백 넓이를 뺀다.",
    "decisiveStep": "세 직각삼각형 넓이의 합 $\\frac{1}{2}+\\frac{27}{2}+16=30$을 $36$에서 빼는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 활용",
      "l4": "좌표평면 위 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 꼭짓점·절편 삼각형 넓이 서술형"
    },
    "crossConceptKeys": [
      "CC_SHOELACE_OR_BOX_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_SH_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+2x+8 그래프, 점 A, B, C"
          }
        ],
        "goal": [
          {
            "term": "A, C 좌표 및 삼각형 ABC 넓이"
          }
        ],
        "method": [
          {
            "term": "표준형·절편 및 직사각형 빼기"
          }
        ],
        "condition": [
          {
            "term": "C는 x>0인 x절편"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_TRIANGLE_AREA",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY"
  }
];
