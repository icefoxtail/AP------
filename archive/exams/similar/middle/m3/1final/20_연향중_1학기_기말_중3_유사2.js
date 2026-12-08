/* 2020학년도 연향중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "20_연향중_1학기_기말_중3_유사2";
window.examDisplayTitle = "20_연향중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "20_연향중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/20_연향중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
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
    "conceptClusterKey": "전개·이항을 통한 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식 판별"
    ],
    "content": "다음 〈보기〉 중 $x$에 대한 이차방정식인 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $x(x - 5) = x^2 + 3$<br>\nㄴ. $(2x - 1)^2 = x^2 + 4$<br>\nㄷ. $2x^2 - 7x + 1$<br>\nㄹ. $(4 + x)(4 - x) = 2x^2$<br>\nㅁ. $\\dfrac{1}{x^2} + 3x = 1$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄹ, ㅁ",
      "ㄴ, ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "각 식을 정리하면 다음과 같다.\nㄱ. $x^2 - 5x = x^2 + 3 \\implies 5x + 3 = 0$ (일차방정식)\nㄴ. $4x^2 - 4x + 1 = x^2 + 4 \\implies 3x^2 - 4x - 3 = 0$ (이차방정식)\nㄷ. 등호가 없으므로 방정식이 아니다.\nㄹ. $16 - x^2 = 2x^2 \\implies 3x^2 - 16 = 0$ (이차방정식)\nㅁ. 분모에 $x^2$이 있으므로 이차방정식이 아니다.\n따라서 이차방정식인 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "전개·이항 후 $x^2$항이 남는 등식만 〈보기〉에서 골라낸다.",
    "level": "하",
    "primaryMethod": "각 식을 정리해 등식이면서 최고차항이 이차인 식을 찾는다.",
    "decisiveStep": "ㄷ은 등호가 없고 ㅁ은 분모에 미지수가 있어 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "〈보기〉 조합형 이차방정식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_01",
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
    "conceptClusterKey": "근의 대입을 이용한 이차식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "이차방정식 $2x^2 - 3x - 7 = 0$의 두 근 중 한 근이 $p$일 때, $4p^2 - 6p - 5$의 값은? [4점]",
    "choices": [
      "$9$",
      "$12$",
      "$14$",
      "$19$",
      "$23$"
    ],
    "answer": "①",
    "solution": "$p$가 $2x^2 - 3x - 7 = 0$의 근이므로 $2p^2 - 3p - 7 = 0$, 즉 $2p^2 - 3p = 7$이다.\n양변에 $2$를 곱하면 $4p^2 - 6p = 14$이므로\n$4p^2 - 6p - 5 = 14 - 5 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근 $p$를 대입한 등식의 양변을 $2$배하여 구하는 식에 대입한다.",
    "level": "하",
    "primaryMethod": "$2p^2-3p=7$의 양변에 $2$를 곱해 $4p^2-6p=14$를 얻어 대입한다.",
    "decisiveStep": "구하는 식의 앞 두 항이 $2(2p^2-3p)$임을 파악하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해의 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "근 대입 후 2배 치환으로 식의 값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-3x-7=0, 한 근 p"
          }
        ],
        "goal": [
          {
            "term": "4p^2-6p-5"
          }
        ],
        "method": [
          {
            "term": "대입·상수배 치환"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "이차방정식의 완전제곱식 변형",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $2x^2 - 8x + 3 = 0$을 $(x - a)^2 = b$의 꼴로 고칠 때, 두 상수 $a, b$에 대하여 $ab$의 값은? [5점]",
    "choices": [
      "$5$",
      "$3$",
      "$\\dfrac{5}{2}$",
      "$2$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "양변을 $2$로 나누어 상수항을 이항하면 $x^2 - 4x = -\\dfrac{3}{2}$이다.\n양변에 $\\left(\\dfrac{-4}{2}\\right)^2 = 4$를 더하면\n$x^2 - 4x + 4 = -\\dfrac{3}{2} + 4 \\implies (x - 2)^2 = \\dfrac{5}{2}$\n$(x - a)^2 = b$와 비교하면 $a = 2$, $b = \\dfrac{5}{2}$이므로 $ab = 2 \\cdot \\dfrac{5}{2} = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $2$로 나눈 뒤 완전제곱식으로 고쳐 $a, b$를 구한다.",
    "level": "중",
    "primaryMethod": "양변을 $2$로 나누고 $4$를 더해 $(x-2)^2=\\frac{5}{2}$로 변형한다.",
    "decisiveStep": "$(x-a)^2$ 꼴이므로 $a=+2$임을 확인하고 $ab=5$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "이차항 계수 2인 식의 완전제곱식 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-8x+3=0"
          }
        ],
        "goal": [
          {
            "term": "ab"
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
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_COMPLETION",
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 분수 근이 주어진 이차방정식의 계수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "계수 비교"
    ],
    "content": "이차방정식 $6x^2 + ax + b = 0$의 해가 $x = -\\dfrac{1}{2}$ 또는 $x = \\dfrac{2}{3}$일 때, 두 상수 $a, b$에 대하여 $a - b$의 값은? [5점]",
    "choices": [
      "$3$",
      "$1$",
      "$-1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "두 근이 $-\\dfrac{1}{2}, \\dfrac{2}{3}$이고 $x^2$의 계수가 $6$인 이차방정식은\n$6\\left(x + \\dfrac{1}{2}\\right)\\left(x - \\dfrac{2}{3}\\right) = (2x + 1)(3x - 2) = 6x^2 - x - 2 = 0$\n$6x^2 + ax + b = 0$과 계수를 비교하면 $a = -1$, $b = -2$이므로 $a - b = -1 - (-2) = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 분수 근으로 식을 세우고 $6=2\\times 3$을 각 인수에 분배해 전개한다.",
    "level": "중",
    "primaryMethod": "$6(x+\\frac{1}{2})(x-\\frac{2}{3})=(2x+1)(3x-2)$를 전개해 $a, b$를 구한다.",
    "decisiveStep": "$b=-2$의 부호에 주의해 $a-b=-1-(-2)=1$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 분수 근이 주어진 이차방정식 계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "6x^2+ax+b=0, 두 근 -1/2, 2/3"
          }
        ],
        "goal": [
          {
            "term": "a-b"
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
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION_RECIPROCAL",
    "rpmPrimaryRecordId": "M3-RPM-031",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION"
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
    "conceptClusterKey": "중근을 가질 때 미정계수 구하기",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 - 10x + 2a - 3 = 0$이 중근을 가질 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2 - 10x + 2a - 3 = 0$이 중근을 가지려면 좌변이 완전제곱식 $(x - 5)^2$이 되어야 하므로\n$2a - 3 = (-5)^2 = 25 \\implies 2a = 28 \\implies a = 14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 조건 $\\left(\\frac{-10}{2}\\right)^2=2a-3$을 풀어 $a$를 구한다.",
    "level": "하",
    "primaryMethod": "상수항 $2a-3$이 $(-5)^2=25$와 같다고 놓고 일차방정식을 푼다.",
    "decisiveStep": "상수항 전체가 $2a-3$임을 확인하고 $2a=28$을 푸는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 개수·판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "상수항에 일차식이 있는 중근 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-10x+2a-3=0"
          }
        ],
        "goal": [
          {
            "term": "상수 a"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 조건"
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
    "conceptClusterKey": "근의 공식과 무리수 계수 비교",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $2x^2 + ax - 5 = 0$의 근이 $x = \\dfrac{-3 \\pm \\sqrt{b}}{4}$일 때, $\\sqrt{b - a^2}$의 값은? (단, $a, b$는 유리수이다.) [5점]",
    "choices": [
      "$40$",
      "$4\\sqrt{10}$",
      "$10$",
      "$7$",
      "$2\\sqrt{10}$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $2x^2 + ax - 5 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-a \\pm \\sqrt{a^2 - 4 \\cdot 2 \\cdot (-5)}}{2 \\cdot 2} = \\dfrac{-a \\pm \\sqrt{a^2 + 40}}{4}$\n주어진 근 $\\dfrac{-3 \\pm \\sqrt{b}}{4}$와 비교하면 $a = 3$, $b = a^2 + 40$이다.\n따라서 $b - a^2 = 40$이므로 $\\sqrt{b - a^2} = \\sqrt{40} = 2\\sqrt{10}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식의 근호 안 식을 비교해 $b-a^2=-4ac$의 값을 구한 뒤 제곱근을 취한다.",
    "level": "중",
    "primaryMethod": "근의 공식 결과 $\\frac{-a\\pm\\sqrt{a^2+40}}{4}$를 비교해 $b-a^2=40$을 얻는다.",
    "decisiveStep": "$\\sqrt{40}=2\\sqrt{10}$으로 근호 밖으로 제곱인수를 꺼내는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 적용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근의 공식 비교로 √(b-a^2) 구하기"
    },
    "crossConceptKeys": [
      "M3-01-RADICAL"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+ax-5=0, 근 (-3±√b)/4"
          }
        ],
        "goal": [
          {
            "term": "√(b-a^2)"
          }
        ],
        "method": [
          {
            "term": "근의 공식 비교"
          }
        ],
        "condition": [
          {
            "term": "a, b 유리수"
          }
        ]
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
    "conceptClusterKey": "이차방정식의 풀이와 성질 종합 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 - 6x = 27$에 대한 설명으로 **옳은** 것은? [5점]",
    "choices": [
      "완전제곱식으로 바꾸면 $(x - 3)^2 = 27$이다.",
      "해는 중근이다.",
      "음수인 해는 $-9$이다.",
      "두 근의 합은 $6$이다.",
      "양수인 해는 $27$이다."
    ],
    "answer": "④",
    "solution": "$x^2 - 6x - 27 = (x - 9)(x + 3) = 0$이므로 두 근은 $x = 9$ 또는 $x = -3$이다.\n① $x^2 - 6x + 9 = 27 + 9 \\implies (x - 3)^2 = 36$이다. (거짓)\n② 서로 다른 두 근을 갖는다. (거짓)\n③ 음수인 해는 $-3$이다. (거짓)\n④ 두 근의 합은 $9 + (-3) = 6$이다. (참)\n⑤ 양수인 해는 $9$이다. (거짓)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "완전제곱식 변형과 인수분해 풀이를 모두 수행해 옳은 설명을 고른다.",
    "level": "하",
    "primaryMethod": "식을 인수분해와 완전제곱식으로 풀어 각 선지의 참·거짓을 확인한다.",
    "decisiveStep": "두 근 $9, -3$의 합이 $6$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "해의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식의 풀이와 성질 중 옳은 것 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-6x=27"
          }
        ],
        "goal": [
          {
            "term": "옳은 설명"
          }
        ],
        "method": [
          {
            "term": "인수분해·완전제곱식"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "문장 상황의 이차함수 판별 (보기 조합형)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "다음 〈보기〉에서 $y$가 $x$의 이차함수인 것만을 있는 대로 고른 것은? [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 반지름의 길이가 $x\\text{ cm}$인 원의 넓이 $y\\text{ cm}^2$<br>\nㄴ. 밑면이 한 변의 길이 $x\\text{ cm}$인 정사각형이고 높이가 $5\\text{ cm}$인 정사각기둥의 부피 $y\\text{ cm}^3$<br>\nㄷ. 시속 $60\\text{ km}$로 $x$시간 동안 달린 거리 $y\\text{ km}$<br>\nㄹ. 밑변의 길이가 $2x\\text{ cm}$, 높이가 $x\\text{ cm}$인 평행사변형의 넓이 $y\\text{ cm}^2$<br>\nㅁ. 넓이가 $20\\text{ cm}^2$이고 가로의 길이가 $x\\text{ cm}$인 직사각형의 세로의 길이 $y\\text{ cm}$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄹ, ㅁ"
    ],
    "answer": "④",
    "solution": "각 상황을 식으로 나타내면\nㄱ. $y = \\pi x^2$ (이차함수)\nㄴ. $y = 5x^2$ (이차함수)\nㄷ. $y = 60x$ (일차함수)\nㄹ. $y = 2x \\cdot x = 2x^2$ (이차함수)\nㅁ. $y = \\dfrac{20}{x}$ (이차함수가 아니다.)\n따라서 이차함수인 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "도형·속력 상황을 관계식으로 세워 이차함수인 것만 모두 고른다.",
    "level": "하",
    "primaryMethod": "각 문장을 $y$와 $x$의 관계식으로 세워 이차식인 것을 찾는다.",
    "decisiveStep": "정사각기둥의 부피는 높이가 상수 $5$이므로 $5x^2$(이차)임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "〈보기〉 조합형 문장제 이차함수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 도형·실생활 상황"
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
    "templateKey": "TPL_M3_SELECT_QUADRATIC_FUNCTION_WORD_PROBLEM",
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "y=ax^2 그래프의 기본 성질",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 성질"
    ],
    "content": "이차함수 $y = ax^2$ ($a \\ne 0$)의 그래프에 대한 설명으로 **옳은** 것은? [3점]",
    "choices": [
      "$a > 0$이면 위로 볼록한 포물선이다.",
      "$y = -ax^2$의 그래프와 $y$축에 대하여 대칭이다.",
      "$|a|$의 값이 클수록 그래프의 폭이 좁아진다.",
      "$a < 0$이면 $x > 0$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "꼭짓점의 좌표는 $(0, a)$이다."
    ],
    "answer": "③",
    "solution": "① $a > 0$이면 아래로 볼록한 포물선이다. (거짓)\n② $y = -ax^2$의 그래프와는 $x$축에 대하여 대칭이다. (거짓)\n③ $|a|$의 값이 클수록 그래프의 폭이 좁아진다. (참)\n④ $a < 0$이면 위로 볼록하므로 $x > 0$일 때 $x$가 증가하면 $y$는 감소한다. (거짓)\n⑤ 꼭짓점의 좌표는 $(0, 0)$이다. (거짓)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2$ 그래프의 볼록 방향, 대칭성, 폭, 증감, 꼭짓점 성질 중 옳은 것을 찾는다.",
    "level": "하",
    "primaryMethod": "각 선지의 개념을 $y=ax^2$의 기본 성질과 대조한다.",
    "decisiveStep": "폭과 $|a|$의 반비례 관계($|a|$ 클수록 폭 좁음)를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 y=ax^2 기본 성질 중 옳은 것 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2 (a≠0)"
          }
        ],
        "goal": [
          {
            "term": "옳은 설명"
          }
        ],
        "method": [
          {
            "term": "성질 판별"
          }
        ],
        "condition": [
          {
            "term": "a≠0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "세 포물선의 위치 관계와 계수 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 폭"
    ],
    "content": "세 이차함수 $y = ax^2$, $y = 2x^2$, $y = \\dfrac{1}{4}x^2$의 그래프가 모두 아래로 볼록하고, $y = ax^2$의 그래프가 두 그래프 $y = 2x^2$과 $y = \\dfrac{1}{4}x^2$ 사이에 있을 때, 수 $a$의 값의 범위는? [5점]",
    "choices": [
      "$a > 2$",
      "$\\dfrac{1}{4} < a < 2$",
      "$0 < a < \\dfrac{1}{4}$",
      "$-2 < a < -\\dfrac{1}{4}$",
      "$a > \\dfrac{1}{4}$"
    ],
    "answer": "②",
    "solution": "세 그래프가 모두 아래로 볼록하므로 $a > 0$이다.\n$y = ax^2$의 그래프가 $y = 2x^2$보다 폭이 넓고 $y = \\dfrac{1}{4}x^2$보다 폭이 좁으므로 $\\dfrac{1}{4} < a < 2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "원점을 꼭짓점으로 하고 아래로 볼록한 세 포물선 y=2x^2, y=ax^2, y=(1/4)x^2 작도 엔진 연동 대기",
      "diagramType": "three_parabolas_nested",
      "elements": [
        "x축, y축, 원점 O",
        "가장 좁은 포물선 y=2x^2",
        "가운데 포물선 y=ax^2",
        "가장 넓은 포물선 y=(1/4)x^2"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록할 때 폭의 순서가 $a$의 대소 순서임을 이용해 범위를 구한다.",
    "level": "하",
    "primaryMethod": "아래로 볼록($a>0$)이면서 폭이 두 그래프 사이이므로 $\\frac{1}{4}<a<2$임을 구한다.",
    "decisiveStep": "폭이 좁을수록 $a$가 크다는 성질을 부등식으로 연결하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 아래로 볼록 포물선 사이 계수 범위"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2, y=2x^2, y=(1/4)x^2, 모두 아래로 볼록, 사이 위치"
          }
        ],
        "goal": [
          {
            "term": "a의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "폭과 계수 크기 비교"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 축과 꼭짓점",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형 변환",
      "꼭짓점"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}x^2 - 4x + 5$의 그래프의 축의 방정식과 꼭짓점의 좌표를 차례로 바르게 구한 것은? [5점]",
    "choices": [
      "$x = -4,\\ (-4, -3)$",
      "$x = 4,\\ (4, 5)$",
      "$x = 2,\\ (2, -3)$",
      "$x = 4,\\ (4, -3)$",
      "$x = -4,\\ (4, -3)$"
    ],
    "answer": "④",
    "solution": "$y = \\dfrac{1}{2}x^2 - 4x + 5 = \\dfrac{1}{2}(x^2 - 8x + 16) - 8 + 5 = \\dfrac{1}{2}(x - 4)^2 - 3$\n따라서 축의 방정식은 $x = 4$이고, 꼭짓점의 좌표는 $(4, -3)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수 $\\frac{1}{2}$로 묶어 완전제곱식으로 변형한 뒤 축과 꼭짓점을 읽는다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{2}$로 묶어 $\\frac{1}{2}(x-4)^2-3$으로 변형한다.",
    "decisiveStep": "$-4x$를 $\\frac{1}{2}$로 묶을 때 $-8x$가 됨과 상수항 $-8+5=-3$을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "표준형 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "분수 계수 일반형의 축과 꼭짓점 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(1/2)x^2-4x+5"
          }
        ],
        "goal": [
          {
            "term": "축의 방정식과 꼭짓점"
          }
        ],
        "method": [
          {
            "term": "표준형 변형"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 그래프 개형과 계수·함숫값 부호",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "계수의 부호"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 아래로 볼록하고, 축이 직선 $x = -1$이며, 꼭짓점이 $x$축의 아래쪽에 있고, 점 $(1, 0)$을 지날 때, 다음 중 **옳은** 것은? (단, $a, b, c$는 상수이다.) [5점]",
    "choices": [
      "$a - b + c < 0$",
      "$ab < 0$",
      "$c > 0$",
      "$a + b + c > 0$",
      "$bc > 0$"
    ],
    "answer": "①",
    "solution": "그래프가 아래로 볼록하므로 $a > 0$이다.\n축이 $x = -1 < 0$으로 $y$축의 왼쪽에 있으므로 $a$와 $b$의 부호가 같다. 즉 $b > 0$이다.\n두 $x$절편은 축 $x = -1$에 대칭이고 한 교점이 $(1, 0)$이므로 다른 교점은 $(-3, 0)$이다. 따라서 $y$축과는 음의 부분에서 만나므로 $c < 0$이다.\n① $x = -1$일 때의 함숫값 $a - b + c$는 꼭짓점의 $y$좌표이고 꼭짓점이 $x$축 아래쪽에 있으므로 $a - b + c < 0$이다. (참)\n② $ab > 0$ (거짓), ③ $c < 0$ (거짓), ④ 점 $(1, 0)$을 지나므로 $a + b + c = 0$ (거짓), ⑤ $bc < 0$ (거짓)",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "아래로 볼록하고 축이 x=-1, 꼭짓점이 x축 아래, 점 (1,0)을 지나는 포물선 작도 엔진 연동 대기",
      "diagramType": "quadratic_general_signs_down",
      "elements": [
        "x축, y축, 원점 O",
        "아래로 볼록 포물선 (축 x=-1, x절편 1, -3)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "볼록 방향, 축 위치, $x$절편을 통해 $a, b, c$의 부호와 $x=\\pm 1$에서의 함숫값을 판별한다.",
    "level": "중",
    "primaryMethod": "$a>0, b>0, c<0$을 구하고 $x=-1$ 꼭짓점의 함숫값 $a-b+c<0$을 확인한다.",
    "decisiveStep": "꼭짓점의 $x$좌표 $-1$에서의 함숫값 $a-b+c$가 음수임을 그래프에서 읽는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 그래프에서 계수와 함숫값 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2+bx+c, 아래로 볼록, 축 x=-1, 꼭짓점 x축 아래, (1,0) 지남"
          }
        ],
        "goal": [
          {
            "term": "옳은 부등식"
          }
        ],
        "method": [
          {
            "term": "계수·함숫값 부호 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_READ",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 그래프 성질 종합",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "표준형 변환"
    ],
    "content": "다음 중 이차함수 $y = 2x^2 - 8x + 3$의 그래프에 대한 설명으로 **틀린** 것은? [5점]",
    "choices": [
      "축의 방정식은 $x = 2$이다.",
      "$y$축과 만나는 점의 $y$좌표는 $3$이다.",
      "모든 사분면을 지난다.",
      "꼭짓점의 좌표는 $(2, -5)$이다.",
      "$y = 2x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 그래프이다."
    ],
    "answer": "③",
    "solution": "$y = 2x^2 - 8x + 3 = 2(x^2 - 4x + 4) - 8 + 3 = 2(x - 2)^2 - 5$\n① 축의 방정식은 $x = 2$이다. (참)\n② $x = 0$일 때 $y = 3$이다. (참)\n③ 아래로 볼록하고 꼭짓점이 $(2, -5)$이며 $y$절편이 $3 > 0$이므로 $x < 0$일 때 항상 $y > 3 > 0$이다. 즉 제$3$사분면을 지나지 않는다. (거짓)\n④ 꼭짓점의 좌표는 $(2, -5)$이다. (참)\n⑤ $y = 2x^2$을 $x$축 방향으로 $2$, $y$축 방향으로 $-5$만큼 평행이동한 것이다. (참)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변형 후 축, $y$절편, 사분면 통과 여부, 꼭짓점, 평행이동을 모두 확인한다.",
    "level": "중",
    "primaryMethod": "$2(x-2)^2-5$로 고치고 $y$절편 $3>0$과 축 $x=2$로 제3사분면을 지나지 않음을 확인한다.",
    "decisiveStep": "$x<0$에서 $y>3>0$이므로 제$3$사분면을 지나지 않음을 판단하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수의 사분면 및 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-8x+3"
          }
        ],
        "goal": [
          {
            "term": "틀린 설명"
          }
        ],
        "method": [
          {
            "term": "표준형·사분면 판별"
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
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수의 꼭짓점 일치 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "꼭짓점"
    ],
    "content": "두 이차함수 $y = 3x^2 - 6ax + 11$, $y = -x^2 + 4x + b - 2$의 그래프의 꼭짓점이 일치할 때, 두 상수 $a, b$에 대하여 $a^2 - b$의 값은? [5점]",
    "choices": [
      "$-7$",
      "$-1$",
      "$1$",
      "$4$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$y = 3x^2 - 6ax + 11 = 3(x - a)^2 + 11 - 3a^2$이므로 꼭짓점은 $(a, 11 - 3a^2)$이다.\n$y = -x^2 + 4x + b - 2 = -(x - 2)^2 + 4 + b - 2 = -(x - 2)^2 + b + 2$이므로 꼭짓점은 $(2, b + 2)$이다.\n두 꼭짓점이 일치하므로 $a = 2$이고,\n$11 - 3 \\cdot 2^2 = b + 2 \\implies -1 = b + 2 \\implies b = -3$이다.\n따라서 $a^2 - b = 2^2 - (-3) = 4 + 3 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일반형 식을 각각 표준형으로 바꾸어 꼭짓점 좌표를 비교해 $a, b$를 연쇄 결정한다.",
    "level": "상",
    "primaryMethod": "두 식을 표준형으로 고쳐 꼭짓점 $(a, 11-3a^2)$과 $(2, b+2)$를 일치시킨다.",
    "decisiveStep": "$3(x-a)^2+11-3a^2$에서 상수항 $-3a^2$을 정확히 빼어 $b=-3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "꼭짓점 일치"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 일반형 이차함수의 꼭짓점 일치 계수 연산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=3x^2-6ax+11, y=-x^2+4x+b-2, 꼭짓점 일치"
          }
        ],
        "goal": [
          {
            "term": "a^2-b"
          }
        ],
        "method": [
          {
            "term": "표준형 변형·좌표 비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_COMMON_VERTEX",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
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
    "conceptClusterKey": "꼭짓점과 x절편으로 일반형 일차항 계수 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "꼭짓점"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(2, 18)$이고 $x$절편 중 하나가 $5$일 때, $b$의 값은? (단, $a, b, c$는 상수이다.) [5점]",
    "choices": [
      "$18$",
      "$8$",
      "$4$",
      "$-2$",
      "$-8$"
    ],
    "answer": "②",
    "solution": "꼭짓점의 좌표가 $(2, 18)$이므로 $y = a(x - 2)^2 + 18$이라 하자.\n$x$절편 중 하나가 $5$이므로 점 $(5, 0)$을 대입하면\n$0 = a(5 - 2)^2 + 18 = 9a + 18 \\implies a = -2$\n따라서 $y = -2(x - 2)^2 + 18 = -2(x^2 - 4x + 4) + 18 = -2x^2 + 8x + 10$이므로 $b = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에 $x$절편 $(5, 0)$을 대입해 $a$를 구하고 전개하여 일차항 계수 $b$를 찾는다.",
    "level": "상",
    "primaryMethod": "$y=a(x-2)^2+18$에 $(5,0)$을 대입해 $a=-2$를 구하고 일반형으로 전개한다.",
    "decisiveStep": "$-2(x^2-4x+4)$ 전개 시 일차항 계수 $b=+8$의 부호를 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "꼭짓점과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점과 x절편 조건으로 일반형 계수 b 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (2,18), x절편 5"
          }
        ],
        "goal": [
          {
            "term": "b의 값"
          }
        ],
        "method": [
          {
            "term": "표준형·대입·전개"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x절편과 y절편이 이루는 삼각형 넓이의 합",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "도형의 넓이"
    ],
    "content": "이차함수 $y = x^2 - 7x + 10$의 그래프가 $x$축과 만나는 두 점 중 하나를 $\\mathrm{A}$, $y$축과 만나는 점을 $\\mathrm{B}$, 원점을 $\\mathrm{O}$라 할 때, $\\triangle\\mathrm{ABO}$의 넓이로 가능한 모든 값의 합은? [5점]",
    "choices": [
      "$35$",
      "$30$",
      "$25$",
      "$15$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$y = 0$을 대입하면 $x^2 - 7x + 10 = (x - 2)(x - 5) = 0$이므로 $x$축과 만나는 두 점은 $(2, 0)$과 $(5, 0)$이다.\n또 $x = 0$일 때 $y = 10$이므로 $\\mathrm{B}(0, 10)$이다.\n따라서 $\\triangle\\mathrm{ABO}$의 넓이는 $\\mathrm{A}(2, 0)$일 때 $\\dfrac{1}{2} \\times 2 \\times 10 = 10$, $\\mathrm{A}(5, 0)$일 때 $\\dfrac{1}{2} \\times 5 \\times 10 = 25$이다.\n그러므로 가능한 모든 넓이의 합은 $10 + 25 = 35$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편 $2$개에 대응하는 두 삼각형의 넓이를 모두 구해 더한다.",
    "level": "중",
    "primaryMethod": "$x^2-7x+10=0$의 두 해로 두 $x$절편을 구하고 $\\mathrm{B}(0,10)$과 이루는 넓이를 각각 구해 더한다.",
    "decisiveStep": "가능한 점 $\\mathrm{A}$가 $(2,0), (5,0)$ 두 개임을 모두 계산해 합산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 x절편에 따른 삼각형 ABO 넓이 합"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=x^2-7x+10, x축 교점 A, y절편 B, 원점 O"
          }
        ],
        "goal": [
          {
            "term": "가능한 △ABO 넓이의 합"
          }
        ],
        "method": [
          {
            "term": "절편 구하기·삼각형 넓이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_TRIANGLE_AREA",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동 후 x축 대칭이동",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "대칭이동"
    ],
    "content": "이차함수 $y = 4x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 다음 다시 $x$축에 대하여 대칭이동하였더니 이차함수 $y = a(x - p)^2 + q$의 그래프와 일치하였다. $a + p + q$의 값은? [5점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$y = 4x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 식은\n$y = 4(x - 2)^2 - 3$\n이를 $x$축에 대하여 대칭이동하면 $y$ 대신 $-y$를 대입하므로\n$-y = 4(x - 2)^2 - 3 \\implies y = -4(x - 2)^2 + 3$\n따라서 $a = -4$, $p = 2$, $q = 3$이므로 $a + p + q = -4 + 2 + 3 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 후 $x$축 대칭이동할 때 식 전체의 부호가 바뀜($y \\to -y$)을 정확히 적용한다.",
    "level": "중",
    "primaryMethod": "$y=4(x-2)^2-3$의 우변 전체에 음의 부호를 붙여 $y=-4(x-2)^2+3$을 구한다.",
    "decisiveStep": "$x$축 대칭이동 시 이차항 계수뿐 아니라 상수항 $-3$의 부호도 $+3$으로 바뀜을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "평행이동·대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동 후 x축 대칭이동한 식의 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=4x^2, 평행이동 (2,-3) 후 x축 대칭"
          }
        ],
        "goal": [
          {
            "term": "a+p+q"
          }
        ],
        "method": [
          {
            "term": "평행이동·x축 대칭이동"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_REFLECTION",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식을 이용한 짝수 근의 공식 유도",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "완전제곱식",
      "서술형"
    ],
    "content": "서술형1. 이차방정식 $ax^2 + 2bx + c = 0$ ($a \\ne 0$, $b^2 - ac \\ge 0$)의 해를 완전제곱식을 이용하여 $a, b, c$로 나타내어라. [7점]",
    "choices": [],
    "answer": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - ac}}{a}$",
    "solution": "$ax^2 + 2bx + c = 0$의 양변을 $a$로 나누고 상수항을 우변으로 이항하면\n$x^2 + \\dfrac{2b}{a}x = -\\dfrac{c}{a}$\n양변에 $\\left(\\dfrac{b}{a}\\right)^2 = \\dfrac{b^2}{a^2}$을 더하면\n$x^2 + \\dfrac{2b}{a}x + \\dfrac{b^2}{a^2} = \\dfrac{b^2}{a^2} - \\dfrac{c}{a} = \\dfrac{b^2 - ac}{a^2}$\n$\\left(x + \\dfrac{b}{a}\\right)^2 = \\dfrac{b^2 - ac}{a^2}$\n제곱근의 성질에 의하여 $x + \\dfrac{b}{a} = \\pm\\dfrac{\\sqrt{b^2 - ac}}{a}$이므로\n$x = \\dfrac{-b \\pm \\sqrt{b^2 - ac}}{a}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $2b$인 일반형 방정식을 완전제곱식으로 변형하여 해의 공식을 유도한다.",
    "level": "중",
    "primaryMethod": "양변을 $a$로 나눈 뒤 $\\frac{b^2}{a^2}$을 더해 완전제곱식을 만들고 제곱근을 취한다.",
    "decisiveStep": "$\\sqrt{a^2}=|a|$이지만 앞에 $\\pm$ 부호가 있으므로 $\\pm\\frac{\\sqrt{b^2-ac}}{a}$로 정리되는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 유도"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "짝수 일차항 이차방정식 근의 공식 유도 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_18",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "ax^2+2bx+c=0 (a≠0)"
          }
        ],
        "goal": [
          {
            "term": "해의 공식 유도"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "a≠0, b^2-ac≥0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_FORMULA",
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정수 해 조건을 만족하는 자연수 합",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "정수 조건",
      "서술형"
    ],
    "content": "서술형2. 이차방정식 $x^2 - 8x + a + 4 = 0$의 해가 모두 정수가 되도록 하는 모든 자연수 $a$의 값의 합을 구하시오. [7점]",
    "choices": [],
    "answer": "$34$",
    "solution": "$x^2 - 8x + a + 4 = 0$을 완전제곱식 꼴로 변형하면\n$(x - 4)^2 = 16 - (a + 4) = 12 - a \\implies x = 4 \\pm \\sqrt{12 - a}$\n두 해가 모두 정수가 되려면 $12 - a$가 $0$ 이상의 제곱수이어야 하므로\n$12 - a = 0, 1, 4, 9$\n이때 $a = 12, 11, 8, 3$이고 모두 자연수이다.\n따라서 구하는 모든 자연수 $a$의 값의 합은 $12 + 11 + 8 + 3 = 34$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 변형 후 근호 안 $12-a$가 $0$ 또는 제곱수가 되는 자연수 $a$를 빠짐없이 구한다.",
    "level": "상",
    "primaryMethod": "$(x-4)^2=12-a$에서 $12-a$가 $0$ 또는 제곱수가 되는 자연수 $a$를 모두 찾는다.",
    "decisiveStep": "$12-a=0$인 경우($a=12$, 중근 $4$)를 포함하여 $4$개의 자연수를 합산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "해의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "정수 근 조건을 만족하는 자연수 계수 합 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x^2-8x+a+4=0, 해 모두 정수"
          }
        ],
        "goal": [
          {
            "term": "자연수 a의 합"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·제곱수 조건"
          }
        ],
        "condition": [
          {
            "term": "a 자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DISCRIMINANT_RATIONAL_ROOT",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 두 포물선과 축·선분으로 둘러싸인 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "도형의 넓이",
      "서술형"
    ],
    "content": "서술형3. 두 이차함수 $y = -x^2 + 2x + 3$과 $y = -x^2 + 8x - 12$의 그래프가 있다. 두 그래프의 꼭짓점을 각각 $\\mathrm{P, Q}$라 할 때, 각 꼭짓점에서 그 포물선의 오른쪽 $x$절편을 잇는 두 호, $x$축 및 선분 $\\mathrm{PQ}$로 둘러싸인 부분의 넓이를 구하시오. [6점]",
    "choices": [],
    "answer": "$12$",
    "solution": "두 이차함수를 표준형으로 변형하면\n$y = -x^2 + 2x + 3 = -(x - 1)^2 + 4 \\implies$ 꼭짓점 $\\mathrm{P}(1, 4)$\n$y = -x^2 + 8x - 12 = -(x - 4)^2 + 4 \\implies$ 꼭짓점 $\\mathrm{Q}(4, 4)$\n두 그래프는 $x^2$의 계수가 $-1$로 같고 꼭짓점의 $y$좌표가 모두 $4$이므로, 오른쪽 그래프는 왼쪽 그래프를 $x$축의 방향으로 $4 - 1 = 3$만큼 평행이동한 것이다.\n높이 $y$에서 두 오른쪽 호의 $x$좌표는 $1+\\sqrt{4-y}$, $4+\\sqrt{4-y}$이므로 가로 간격이 항상 $3$이다. 한쪽 호를 평행이동하여 비교하면 이 부분의 넓이는 가로의 길이가 $\\overline{\\mathrm{PQ}} = 3$, 높이가 $4$인 직사각형의 넓이와 같으므로\n구하는 넓이는 $3 \\times 4 = 12$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "위로 볼록한 두 포물선 y=-(x-1)^2+4, y=-(x-4)^2+4와 꼭짓점 선분 PQ 및 x축 사이 영역 작도 엔진 연동 대기",
      "diagramType": "shifted_parabolas_pq_area",
      "elements": [
        "x축, y축, 원점 O",
        "포물선 P(1,4), Q(4,4)",
        "선분 PQ와 두 포물선 및 x축 사이 색칠 영역"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선이 $x$축 방향 평행이동 관계임을 표준형으로 확인해 등적변형으로 넓이를 구한다.",
    "level": "상",
    "primaryMethod": "두 식의 꼭짓점 $\\mathrm{P}(1,4), \\mathrm{Q}(4,4)$를 구해 평행이동 거리 $3$과 높이 $4$를 곱한다.",
    "decisiveStep": "두 곡선의 폭과 꼭짓점 높이가 같아 어두운 영역이 가로 $3$, 높이 $4$ 직사각형과 넓이가 같음을 파악하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "평행이동과 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 평행이동 두 포물선 사이 영역 넓이 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_20_YH_1F_U2_20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+2x+3, y=-x^2+8x-12, 꼭짓점 P, Q"
          }
        ],
        "goal": [
          {
            "term": "어두운 부분의 넓이"
          }
        ],
        "method": [
          {
            "term": "표준형·평행이동 등적변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_AREA",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION"
  }
];
