/* 2022학년도 풍덕중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "22_풍덕중_1학기_기말_중3_유사2";
window.examDisplayTitle = "22_풍덕중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "22_풍덕중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/22_풍덕중_1학기_기말_중3_기출c.js",
  examFolder: "1final",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
  totalScore: 100,
  generatedAt: "2026-12-03"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION",
    "conceptClusterKey": "이차함수가 아닌 것 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 뜻"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수가 **아닌** 것은? [3점]",
    "choices": [
      "$y = 3x^2 - 4x + 1$",
      "$y = (2x - 1)(x + 3) - 2x^2$",
      "$y = -\\dfrac{1}{2}x^2$",
      "$y = 2(x - 1)^2 + 5$",
      "$y = x(4 - x)$"
    ],
    "answer": "②",
    "solution": "$y = (2x - 1)(x + 3) - 2x^2 = 2x^2 + 5x - 3 - 2x^2 = 5x - 3$이므로 일차함수이다.\n나머지 식은 모두 $x^2$의 계수가 $0$이 아닌 이차함수이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 시 $x^2$항이 소거되어 일차함수가 되는 식을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "괄호를 전개해 $x^2$항이 사라지는 식을 찾는다.",
    "decisiveStep": "$(2x-1)(x+3)-2x^2$에서 $2x^2$이 소거됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수 아닌 것 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개함수"
          }
        ],
        "goal": [
          {
            "term": "이차함수아닌것"
          }
        ],
        "method": [
          {
            "term": "전개판별"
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
    "conceptClusterKey": "상수항이 없는 이차방정식 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "두 근의 차"
    ],
    "content": "이차방정식 $2x^2 + 10x = 0$의 두 근 중 큰 근에서 작은 근을 뺀 값은? [3점]",
    "choices": [
      "$-5$",
      "$0$",
      "$10$",
      "$5$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$2x^2 + 10x = 2x(x + 5) = 0$이므로 $x = 0$ 또는 $x = -5$이다.\n따라서 두 근의 차는 $0 - (-5) = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수로 묶어 두 근을 구한 뒤 두 근의 차를 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$2x$로 묶어 $x=0$과 $x=-5$를 구하고 큰 근에서 작은 근을 뺀다.",
    "decisiveStep": "$0 - (-5) = 5$를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
      "templateKey": null,
      "why": "공통인수 두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+10x=0"
          }
        ],
        "goal": [
          {
            "term": "두근의차"
          }
        ],
        "method": [
          {
            "term": "공통인수인수분해"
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
    "conceptClusterKey": "한 해가 주어졌을 때 미정계수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "미정계수"
    ],
    "content": "이차방정식 $3x^2 + ax - 6 = 0$의 한 해가 $x = -2$일 때, 상수 $a$의 값은? [3점]",
    "choices": [
      "$-3$",
      "$6$",
      "$3$",
      "$-6$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$x = -2$를 대입하면 $3(-2)^2 + a(-2) - 6 = 0 \\implies 12 - 2a - 6 = 0 \\implies 2a = 6 \\implies a = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 음수 해를 방정식에 대입하여 일차항의 계수를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-2$를 대입해 일차방정식을 푼다.",
    "decisiveStep": "$3(-2)^2 = 12$와 $-2a$를 정확히 계산해 $a=3$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "해 대입 미정계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2+ax-6=0"
          },
          {
            "term": "한해-2"
          }
        ],
        "goal": [
          {
            "term": "a"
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
    "hold": ""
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION",
    "conceptClusterKey": "함숫값의 합",
    "category": "이차함수와 그래프",
    "tags": [
      "함숫값"
    ],
    "content": "이차함수 $f(x) = -4x^2 + 3x + 5$에 대하여 $f(-1) + f(2)$의 값은? [3점]",
    "choices": [
      "$-3$",
      "$3$",
      "$-7$",
      "$7$",
      "$-9$"
    ],
    "answer": "③",
    "solution": "$f(-1) = -4(-1)^2 + 3(-1) + 5 = -4 - 3 + 5 = -2$\n$f(2) = -4(2)^2 + 3(2) + 5 = -16 + 6 + 5 = -5$\n따라서 $f(-1) + f(2) = -2 + (-5) = -7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점에서의 함숫값을 각각 계산해 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-1$과 $x=2$를 각각 대입해 계산한다.",
    "decisiveStep": "$-4(-1)^2=-4$, $-4(2)^2=-16$의 부호를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VALUE",
      "templateKey": null,
      "why": "함숫값 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-4x^2+3x+5"
          }
        ],
        "goal": [
          {
            "term": "f(-1)+f(2)"
          }
        ],
        "method": [
          {
            "term": "대입계산"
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
    "conceptClusterKey": "아래로 볼록한 그래프 고르기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "볼록성"
    ],
    "content": "다음 〈보기〉의 이차함수 중 그래프가 **아래로 볼록**한 것만을 있는 대로 고른 것은? [3점]\n\n〈보기〉\nㄱ. $y = -2x^2$\nㄴ. $y = \\dfrac{2}{3}x^2$\nㄷ. $y = -\\dfrac{1}{4}x^2$\nㄹ. $y = 4x^2$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "이차함수 $y = ax^2$의 그래프가 아래로 볼록하려면 $x^2$의 계수 $a > 0$이어야 한다.\n따라서 $a > 0$인 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$의 계수가 양수인 이차함수를 모두 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "이차항 계수의 부호가 양수인 것을 찾는다.",
    "decisiveStep": "ㄴ($\\frac{2}{3}>0$)과 ㄹ($4>0$)을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "아래로 볼록 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네개이차함수"
          }
        ],
        "goal": [
          {
            "term": "아래로볼록"
          }
        ],
        "method": [
          {
            "term": "계수부호확인"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "x축 대칭과 지나는 점",
    "category": "이차함수와 그래프",
    "tags": [
      "x축 대칭",
      "지나는 점"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프와 $x$축에 대하여 서로 대칭이고 점 $(-2, b)$를 지날 때, $a + b$의 값은? (단, $a$는 상수이다.) [3점]",
    "choices": [
      "$\\dfrac{5}{2}$",
      "$-\\dfrac{3}{2}$",
      "$\\dfrac{3}{2}$",
      "$-2$",
      "$-\\dfrac{5}{2}$"
    ],
    "answer": "⑤",
    "solution": "$y = ax^2$의 그래프가 $y = \\dfrac{1}{2}x^2$의 그래프와 $x$축에 대하여 대칭이므로 $a = -\\dfrac{1}{2}$이다.\n따라서 $y = -\\dfrac{1}{2}x^2$이고, 점 $(-2, b)$를 지나므로 $b = -\\dfrac{1}{2}(-2)^2 = -2$이다.\n그러므로 $a + b = -\\dfrac{1}{2} + (-2) = -\\dfrac{5}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭으로 계수 $a$를 정하고 지나는 점을 대입해 $b$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$a=-\\frac{1}{2}$을 구하고 $(-2, b)$를 대입해 $b$를 계산한다.",
    "decisiveStep": "$-\\frac{1}{2} - 2 = -\\frac{5}{2}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_SYMMETRY",
      "templateKey": null,
      "why": "x축 대칭과 점 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/2x^2x축대칭"
          },
          {
            "term": "(-2,b)"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "대칭·대입"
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
    "conceptClusterKey": "그래프의 폭 비교",
    "category": "이차함수와 그래프",
    "tags": [
      "그래프의 폭"
    ],
    "content": "다음 이차함수의 그래프 중에서 폭이 **가장 넓은** 것은? [3점]",
    "choices": [
      "$y = \\dfrac{1}{3}x^2$",
      "$y = -x^2$",
      "$y = \\dfrac{3}{2}x^2$",
      "$y = -\\dfrac{1}{4}x^2$",
      "$y = -3x^2$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = ax^2$의 그래프의 폭은 $|a|$의 값이 작을수록 넓어진다.\n각 식의 $|a|$의 값은 순서대로 $\\dfrac{1}{4}, \\dfrac{1}{3}, 1, \\dfrac{3}{2}, 3$이므로 가장 작은 것은 $\\dfrac{1}{4}$이다.\n따라서 폭이 가장 넓은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수의 절댓값이 가장 작은 그래프를 찾는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "계수의 절댓값을 비교해 가장 작은 값을 고른다.",
    "decisiveStep": "$|-\\frac{1}{4}| < |\\frac{1}{3}|$을 비교하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_WIDTH",
      "templateKey": null,
      "why": "가장 넓은 폭 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개이차함수"
          }
        ],
        "goal": [
          {
            "term": "폭가장넓은것"
          }
        ],
        "method": [
          {
            "term": "절댓값최소"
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
    "conceptClusterKey": "중근을 갖는 이차방정식 고르기",
    "category": "이차방정식",
    "tags": [
      "중근",
      "보기형"
    ],
    "content": "다음 〈보기〉의 이차방정식 중 중근을 갖는 것만을 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. $9x^2 - 6x + 1 = 0$\nㄴ. $x^2 + 4x = 0$\nㄷ. $x^2 - 16 = 0$\nㄹ. $x^2 + 8x + 16 = 0$",
    "choices": [
      "ㄱ, ㄹ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "- ㄱ. $(3x - 1)^2 = 0 \\implies x = \\dfrac{1}{3}$ (중근)\n- ㄴ. $x(x + 4) = 0 \\implies x = 0$ 또는 $x = -4$\n- ㄷ. $(x + 4)(x - 4) = 0 \\implies x = \\pm 4$\n- ㄹ. $(x + 4)^2 = 0 \\implies x = -4$ (중근)\n따라서 중근을 갖는 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 $= 0$ 꼴이 되어 중근을 갖는 이차방정식을 모두 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "각 방정식을 인수분해하여 완전제곱식 $=0$ 꼴인 것을 찾는다.",
    "decisiveStep": "ㄱ $(3x-1)^2=0$과 ㄹ $(x+4)^2=0$을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 갖는 식 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네개방정식"
          }
        ],
        "goal": [
          {
            "term": "중근갖는식"
          }
        ],
        "method": [
          {
            "term": "인수분해판별"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "근의 공식과 미정계수",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "계수 비교"
    ],
    "content": "이차방정식 $3x^2 - 5x + p = 0$의 해가 $x = \\dfrac{q \\pm \\sqrt{13}}{6}$일 때, 두 유리수 $p, q$에 대하여 $p + q$의 값은? [4점]",
    "choices": [
      "$4$",
      "$-4$",
      "$6$",
      "$5$",
      "$-6$"
    ],
    "answer": "③",
    "solution": "이차방정식 $3x^2 - 5x + p = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-5) \\pm \\sqrt{(-5)^2 - 4 \\times 3 \\times p}}{2 \\times 3} = \\dfrac{5 \\pm \\sqrt{25 - 12p}}{6}$\n이 해가 $\\dfrac{q \\pm \\sqrt{13}}{6}$과 같으므로 $q = 5$이고,\n$25 - 12p = 13 \\implies 12p = 12 \\implies p = 1$\n따라서 $p + q = 1 + 5 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식을 적용한 식과 주어진 무리수 해를 비교해 미정계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "근의 공식으로 해를 구해 유리수 부분과 근호 안을 비교한다.",
    "decisiveStep": "$25-12p=13$에서 $p=1$을 구하고 $p+q=6$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "근의 공식 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-5x+p=0"
          },
          {
            "term": "해(q±√13)/6"
          }
        ],
        "goal": [
          {
            "term": "p+q"
          }
        ],
        "method": [
          {
            "term": "근의공식비교"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "정사각형 내접 정사각형 넓이와 변의 길이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "피타고라스 정리",
      "도형"
    ],
    "content": "한 변의 길이가 $14\\text{ cm}$인 정사각형 $\\text{ABCD}$에서 $\\overline{\\text{AE}} = \\overline{\\text{BF}} = \\overline{\\text{CG}} = \\overline{\\text{DH}}$가 되도록 네 변 $\\text{AB},\\text{BC},\\text{CD},\\text{DA}$ 위에 각각 점 $\\text{E},\\text{F},\\text{G},\\text{H}$를 잡아 정사각형 $\\text{EFGH}$를 그렸다. $\\square\\text{EFGH}$의 넓이가 $106\\text{ cm}^2$일 때, $\\overline{\\text{AH}}$의 길이는? (단, $\\overline{\\text{DH}} > \\overline{\\text{AH}}$이다.) [4점]",
    "choices": [
      "$4\\text{ cm}$",
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$9\\text{ cm}$",
      "$5\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\text{AH}} = x\\text{ cm}$라 하면 $\\overline{\\text{AE}} = \\overline{\\text{DH}} = (14 - x)\\text{ cm}$이다.\n$\\overline{\\text{DH}} > \\overline{\\text{AH}}$이므로 $14 - x > x \\implies 0 < x < 7$이다.\n직각삼각형 $\\text{AEH}$에서 피타고라스 정리에 의해 $\\overline{\\text{HE}}^2 = \\overline{\\text{AH}}^2 + \\overline{\\text{AE}}^2$이고, 정사각형 $\\text{EFGH}$의 넓이가 $106\\text{ cm}^2$이므로\n$x^2 + (14 - x)^2 = 106$\n$2x^2 - 28x + 196 = 106 \\implies 2x^2 - 28x + 90 = 0 \\implies x^2 - 14x + 45 = 0$\n$(x - 5)(x - 9) = 0 \\implies x = 5$ 또는 $x = 9$\n$0 < x < 7$이므로 $\\overline{\\text{AH}} = 5\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_inscribed_square",
      "engineNote": "한 변 14 cm 정사각형 ABCD 내부에 AE=BF=CG=DH가 되도록 내접한 정사각형 EFGH(채움 없음) 도형 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접 정사각형의 넓이 조건과 피타고라스 정리를 결합해 이차방정식을 세우고 변의 대소 조건으로 유일한 해를 고르는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "피타고라스 정리로 $x^2+(14-x)^2=106$을 세워 풀고 $\\overline{\\text{DH}}>\\overline{\\text{AH}}$ 조건을 적용한다.",
    "decisiveStep": "두 해 $5, 9$ 중 $0 < x < 7$을 만족하는 $5\\text{ cm}$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "내접 정사각형 넓이 활용"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_INEQUALITY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "한변14정사각형"
          },
          {
            "term": "내접넓이106"
          }
        ],
        "goal": [
          {
            "term": "AH길이"
          }
        ],
        "method": [
          {
            "term": "피타고라스·인수분해"
          }
        ],
        "condition": [
          {
            "term": "DH>AH"
          }
        ]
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "방정식의 해를 이용한 식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "이차방정식 $x^2 - 5x - 3 = 0$의 한 해를 $a$, 이차방정식 $3x^2 + 2x - 4 = 0$의 한 해를 $b$라 할 때, $3a^2 - 15a - 6b^2 - 4b$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$17$",
      "$1$",
      "$-17$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$a$는 $x^2 - 5x - 3 = 0$의 해이므로 $a^2 - 5a = 3 \\implies 3a^2 - 15a = 9$\n$b$는 $3x^2 + 2x - 4 = 0$의 해이므로 $3b^2 + 2b = 4 \\implies -6b^2 - 4b = -8$\n따라서 $3a^2 - 15a - 6b^2 - 4b = 9 - 8 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 해를 대입해 얻은 관계식을 상수배하여 식의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 식에 $a, b$를 대입해 $a^2-5a=3$, $3b^2+2b=4$를 얻고 구하는 식을 묶어 대입한다.",
    "decisiveStep": "$-6b^2-4b = -2(3b^2+2b) = -8$로 부호와 배수를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "해 대입 다항식 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-5x-3=0해a"
          },
          {
            "term": "3x^2+2x-4=0해b"
          }
        ],
        "goal": [
          {
            "term": "3a^2-15a-6b^2-4b"
          }
        ],
        "method": [
          {
            "term": "대입변형"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "닮음 직사각형을 이용한 변의 길이",
    "category": "이차방정식",
    "tags": [
      "닮음",
      "근의 공식",
      "도형"
    ],
    "content": "직사각형 $\\text{ABCD}$에서 두 변 $\\text{AD}, \\text{BC}$ 위에 각각 점 $\\text{E}, \\text{F}$를 $\\overline{\\text{EF}} \\perp \\overline{\\text{AD}}$가 되도록 잡았더니 사각형 $\\text{ABFE}$는 한 변의 길이가 $6\\text{ cm}$인 정사각형이고, 남은 직사각형 $\\text{EFCD}$는 원래의 직사각형 $\\text{ABCD}$와 닮음이었다. 이때 $\\overline{\\text{BC}}$의 길이는? (단, $\\overline{\\text{BC}} > 6\\text{ cm}$이다.) [4점]",
    "choices": [
      "$(3\\sqrt{5} - 3)\\text{ cm}$",
      "$\\dfrac{3 + 3\\sqrt{5}}{2}\\text{ cm}$",
      "$(6 + 3\\sqrt{5})\\text{ cm}$",
      "$(3 + 3\\sqrt{5})\\text{ cm}$",
      "$(1 + \\sqrt{5})\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\text{BC}} = x\\text{ cm}$ ($x > 6$)라 하면 $\\overline{\\text{FC}} = (x - 6)\\text{ cm}$이다.\n$\\square\\text{ABCD} \\sim \\square\\text{EFCD}$이므로 (긴 변) $:$ (짧은 변)의 비가 같다.\n$x : 6 = 6 : (x - 6)$\n$x(x - 6) = 36 \\implies x^2 - 6x - 36 = 0$\n근의 공식에 의해 $x = 3 \\pm \\sqrt{9 + 36} = 3 \\pm \\sqrt{45} = 3 \\pm 3\\sqrt{5}$\n$x > 6$이므로 $\\overline{\\text{BC}} = (3 + 3\\sqrt{5})\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_golden_rectangle",
      "engineNote": "정사각형 ABFE(한 변 6 cm)와 닮음 직사각형 EFCD로 분할된 직사각형 ABCD(채움 없음) 도형 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 닮음비로 이차방정식을 세우고 근의 공식과 길이 조건으로 해를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "비례식 $x:6=6:(x-6)$을 세워 근의 공식으로 푼다.",
    "decisiveStep": "$\\sqrt{45} = 3\\sqrt{5}$로 정리하고 $x > 6$에 맞는 양의 근을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "닮음 직사각형 황금비"
    },
    "crossConceptKeys": [
      "CC_SIMILARITY_RATIO"
    ],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정사각형ABFE(6cm)"
          },
          {
            "term": "ABCD∽EFCD"
          }
        ],
        "goal": [
          {
            "term": "BC길이"
          }
        ],
        "method": [
          {
            "term": "닮음비·근의공식"
          }
        ],
        "condition": [
          {
            "term": "x>6"
          }
        ]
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일차함수 계수 부호와 이차함수 개형",
    "category": "이차함수와 그래프",
    "tags": [
      "일차함수",
      "이차함수의 그래프",
      "계수의 부호"
    ],
    "content": "일차함수 $y = ax + b$의 그래프가 두 점 $(0,-2)$, $(2,0)$을 지날 때, 이차함수 $y = b(x - a)^2$의 그래프에 대한 설명으로 **옳은** 것은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "위로 볼록하고, 꼭짓점이 $x$축의 양의 부분 위에 있다.",
      "아래로 볼록하고, 꼭짓점이 $x$축의 양의 부분 위에 있다.",
      "위로 볼록하고, 꼭짓점이 $x$축의 음의 부분 위에 있다.",
      "아래로 볼록하고, 꼭짓점이 $x$축의 음의 부분 위에 있다.",
      "원점을 지나며 제$1$, $2$사분면을 지난다."
    ],
    "answer": "①",
    "solution": "$(0,-2)$를 대입하면 $b=-2$이고, $(2,0)$을 대입하면 $0=2a-2$이므로 $a=1$이다. 즉 $a>0$, $b<0$이다.\n따라서 이차함수 $y = b(x - a)^2$은 $b < 0$이므로 위로 볼록하고,\n꼭짓점의 좌표는 $(a, 0)$이며 $a > 0$이므로 꼭짓점은 $x$축의 양의 부분 위에 있다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_linear_function",
      "engineNote": "기울기 a>0, y절편 b<0인 일차함수 y=ax+b 직선 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          5
        ],
        "yRange": [
          -4,
          4
        ]
      },
      "lines": [
        {
          "expr": "x - 2",
          "style": "solid"
        }
      ],
      "labels": [
        "y = ax + b"
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수 그래프에서 $a, b$의 부호를 읽어 이차함수 $y=b(x-a)^2$의 개형과 꼭짓점 위치를 판단하는 문항이다.",
    "level": "중",
    "primaryMethod": "일차함수의 기울기와 $y$절편으로 $a>0, b<0$을 구해 이차함수에 적용한다.",
    "decisiveStep": "꼭짓점 $(a, 0)$에서 $a>0$이므로 $x$축의 양의 부분 위에 있음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "일차함수 부호와 이차함수 개형"
    },
    "crossConceptKeys": [
      "CC_LINEAR_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax+b그래프"
          }
        ],
        "goal": [
          {
            "term": "y=b(x-a)^2설명"
          }
        ],
        "method": [
          {
            "term": "부호판별·꼭짓점"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 지나는 점으로 일반형 계수 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식",
      "꼭짓점"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(-1, -5)$이고 점 $(1, 3)$을 지날 때, 상수 $a, b, c$에 대하여 $a + b - c$의 값은? [4점]",
    "choices": [
      "$3$",
      "$-3$",
      "$7$",
      "$9$",
      "$5$"
    ],
    "answer": "④",
    "solution": "꼭짓점의 좌표가 $(-1, -5)$이므로 $y = a(x + 1)^2 - 5$로 놓을 수 있다.\n점 $(1, 3)$을 대입하면 $3 = a(1 + 1)^2 - 5 = 4a - 5 \\implies 4a = 8 \\implies a = 2$\n따라서 $y = 2(x + 1)^2 - 5 = 2x^2 + 4x - 3$이므로 $a = 2, b = 4, c = -3$이다.\n그러므로 $a + b - c = 2 + 4 - (-3) = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 한 점을 이용해 표준형을 세우고 일반형으로 전개하여 계수 식을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+1)^2-5$에 $(1, 3)$을 대입해 $a$를 구하고 전개한다.",
    "decisiveStep": "$c=-3$의 부호에 주의해 $a+b-c=2+4-(-3)=9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "꼭짓점과 한 점 일반형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-1,-5)"
          },
          {
            "term": "(1,3)"
          }
        ],
        "goal": [
          {
            "term": "a+b-c"
          }
        ],
        "method": [
          {
            "term": "표준형작성·전개"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 그래프의 성질",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형",
      "그래프의 성질"
    ],
    "content": "다음 중 이차함수 $y = -3(x + 2)^2 - 1$의 그래프에 대한 설명으로 **옳지 않은** 것은? [4점]",
    "choices": [
      "꼭짓점의 좌표는 $(-2, -1)$이다.",
      "축의 방정식은 $x = -2$이다.",
      "$y$축과 점 $(0, -1)$에서 만난다.",
      "제$1$, $2$사분면을 지나지 않는다.",
      "$x < -2$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "③",
    "solution": "이차함수 $y = -3(x + 2)^2 - 1$의 그래프는 위로 볼록하고 꼭짓점이 $(-2, -1)$, 축이 $x = -2$이며 제$3$, $4$사분면만 지나고 제$1$, $2$사분면은 지나지 않는다.\n$x = 0$일 때 $y = -3(2)^2 - 1 = -13$이므로 $y$축과 점 $(0, -13)$에서 만난다.\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 그래프의 $y$절편을 잘못 읽는 오류를 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점, 축, $y$절편, 사분면, 증감을 차례로 확인한다.",
    "decisiveStep": "$x=0$을 대입해 $y$절편이 $-1$이 아니라 $-13$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "표준형 옳지 않은 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-3(x+2)^2-1"
          }
        ],
        "goal": [
          {
            "term": "옳지않은설명"
          }
        ],
        "method": [
          {
            "term": "성질·y절편"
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
    "conceptClusterKey": "두 그래프 사이의 평행이동량",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동"
    ],
    "content": "이차함수 $y = \\dfrac{1}{4}x^2 - 2$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 이차함수 $y = \\dfrac{1}{4}(x - 3)^2 + 5$의 그래프와 일치하였다. 이때 $m - n$의 값은? [4점]",
    "choices": [
      "$4$",
      "$10$",
      "$-10$",
      "$2$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "$y = \\dfrac{1}{4}x^2 - 2$의 꼭짓점은 $(0, -2)$이고, $y = \\dfrac{1}{4}(x - 3)^2 + 5$의 꼭짓점은 $(3, 5)$이다.\n꼭짓점 $(0, -2)$가 $(3, 5)$로 이동하였으므로 $m = 3$, $n = 5 - (-2) = 7$이다.\n따라서 $m - n = 3 - 7 = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점의 이동량을 비교해 $x$축·$y$축 평행이동량을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 식의 꼭짓점 $(0, -2)$와 $(3, 5)$의 좌표 차를 구한다.",
    "decisiveStep": "$n = 5 - (-2) = 7$을 정확히 구해 $m - n = -4$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동량 차 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/4x^2-2"
          },
          {
            "term": "y=1/4(x-3)^2+5"
          }
        ],
        "goal": [
          {
            "term": "m-n"
          }
        ],
        "method": [
          {
            "term": "꼭짓점이동"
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
    "conceptClusterKey": "꼭짓점이 일치하는 두 이차함수",
    "category": "이차함수와 그래프",
    "tags": [
      "꼭짓점",
      "일반형",
      "표준형"
    ],
    "content": "두 이차함수 $y = 3x^2 - 12x + 7$과 $y = -2x^2 + ax + b$의 그래프의 꼭짓점이 같을 때, 상수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$5$",
      "$-21$",
      "$21$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "$y = 3x^2 - 12x + 7 = 3(x^2 - 4x + 4 - 4) + 7 = 3(x - 2)^2 - 5$이므로 꼭짓점의 좌표는 $(2, -5)$이다.\n따라서 $y = -2x^2 + ax + b$의 꼭짓점도 $(2, -5)$이므로\n$y = -2(x - 2)^2 - 5 = -2(x^2 - 4x + 4) - 5 = -2x^2 + 8x - 13$\n그러므로 $a = 8$, $b = -13$이고 $a + b = 8 + (-13) = -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 이차함수의 꼭짓점을 구한 뒤 다른 계수를 갖는 이차함수의 일반형 식을 복원하는 문항이다.",
    "level": "중",
    "primaryMethod": "첫 번째 식을 표준형으로 고쳐 꼭짓점 $(2, -5)$를 구하고 두 번째 식을 세워 전개한다.",
    "decisiveStep": "$y=-2(x-2)^2-5$를 전개해 $a=8, b=-13$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "꼭짓점 공유 계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=3x^2-12x+7"
          },
          {
            "term": "y=-2x^2+ax+b"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "표준형·역전개"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "포물선 레일의 높이 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 활용",
      "포물선"
    ],
    "content": "포물선 모양의 놀이 기구 레일의 대칭축은 지면에 수직이다. 지면 위의 기준점 $\\text{O}$로부터 수직 위쪽 꼭짓점 $\\text{P}$까지의 높이가 $3\\text{ m}$이고, $\\text{O}$에서 수평으로 $2\\text{ m}$ 떨어진 지점 $\\text{Q}$에서 레일 위의 점 $\\text{R}$까지의 높이가 $5\\text{ m}$일 때, $\\text{O}$에서 수평으로 $6\\text{ m}$ 떨어진 지점 $\\text{S}$에서 레일 위의 점 $\\text{T}$까지의 높이는? [4점]",
    "choices": [
      "$21\\text{ m}$",
      "$15\\text{ m}$",
      "$18\\text{ m}$",
      "$24\\text{ m}$",
      "$12\\text{ m}$"
    ],
    "answer": "①",
    "solution": "기준점 $\\text{O}$를 원점 $(0, 0)$, 지면을 $x$축, 직선 $\\text{OP}$를 $y$축으로 잡으면 꼭짓점이 $\\text{P}(0, 3)$이므로 포물선의 식은 $y = ax^2 + 3$이다.\n점 $\\text{R}(2, 5)$를 지나므로 $5 = a(2)^2 + 3 = 4a + 3 \\implies a = \\dfrac{1}{2}$\n따라서 $y = \\dfrac{1}{2}x^2 + 3$이고, $x = 6$을 대입하면\n$y = \\dfrac{1}{2}(6)^2 + 3 = 18 + 3 = 21$\n그러므로 구하는 높이는 $21\\text{ m}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "roller_coaster_parabola",
      "engineNote": "지면 기준점 O 위 꼭짓점 P(높이 3 m), 수평 2 m 지점 Q 위 R(높이 5 m), 수평 6 m 지점 S 위 T 표시 포물선 레일 도식(채움 없음) 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 레일을 좌표평면에 옮겨 꼭짓점과 한 점으로 식을 세운 뒤 특정 거리의 높이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\text{O}(0,0), \text{P}(0,3)$으로 좌표축을 설정해 $y=ax^2+3$에 $(2, 5)$를 대입한다.",
    "decisiveStep": "$x=6$을 대입해 $18+3=21\\text{ m}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD",
      "templateKey": null,
      "why": "포물선 레일 높이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점높이3"
          },
          {
            "term": "거리2높이5"
          }
        ],
        "goal": [
          {
            "term": "거리6높이"
          }
        ],
        "method": [
          {
            "term": "좌표설정·대입"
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
    "conceptClusterKey": "두 포물선 위의 선분 길이 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "선분의 길이"
    ],
    "content": "이차함수 $y = 2x^2$의 그래프 위의 제$1$사분면에 있는 점 $\\text{P}$를 지나고 $y$축에 평행한 직선이 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프와 만나는 점을 $\\text{A}$, 점 $\\text{P}$를 지나고 $x$축에 평행한 직선이 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프와 제$1$사분면에서 만나는 점을 $\\text{B}$라 하자. $\\overline{\\text{PA}} = \\overline{\\text{PB}}$일 때, 점 $\\text{P}$의 $x$좌표는? [5점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "②",
    "solution": "점 $\\text{P}$의 $x$좌표를 $t$ ($t > 0$)라 하면 $\\text{P}(t, 2t^2)$이다.\n- 점 $\\text{A}$는 $x$좌표가 $t$이고 $y = \\dfrac{1}{2}x^2$ 위의 점이므로 $\\text{A}\\left(t, \\dfrac{1}{2}t^2\\right)$이다. 따라서 $\\overline{\\text{PA}} = 2t^2 - \\dfrac{1}{2}t^2 = \\dfrac{3}{2}t^2$이다.\n- 점 $\\text{B}$는 $y$좌표가 $2t^2$이고 $y = \\dfrac{1}{2}x^2$의 제$1$사분면 위의 점이므로 $\\dfrac{1}{2}x^2 = 2t^2 \\implies x^2 = 4t^2 \\implies x = 2t$ ($x > 0$)이다. 따라서 $\\overline{\\text{PB}} = 2t - t = t$이다.\n$\\overline{\\text{PA}} = \\overline{\\text{PB}}$이므로 $\\dfrac{3}{2}t^2 = t$이고, $t > 0$이므로 양변을 $t$로 나누면 $\\dfrac{3}{2}t = 1 \\implies t = \\dfrac{2}{3}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_two_parabolas_segments",
      "engineNote": "y=2x^2 위의 점 P에서 y축 평행선(교점 A)과 x축 평행선(교점 B)이 y=0.5x^2과 만나는 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -1,
          3
        ],
        "yRange": [
          -0.5,
          3
        ]
      },
      "curves": [
        {
          "expr": "2*x**2",
          "style": "solid"
        },
        {
          "expr": "0.5*x**2",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            0.67,
            0.89
          ],
          "label": "P"
        },
        {
          "coord": [
            0.67,
            0.22
          ],
          "label": "A"
        },
        {
          "coord": [
            1.33,
            0.89
          ],
          "label": "B"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선 위의 점을 매개변수 $t$로 놓고 수직·수평 선분의 길이를 같다고 두어 이차방정식을 푸는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\text{P}(t, 2t^2)$으로 두고 $\text{A}, \text{B}$의 좌표를 $t$로 나타내어 $\\overline{\text{PA}}=\\overline{\text{PB}}$ 식을 세운다.",
    "decisiveStep": "$\text{B}$의 $x$좌표가 $2t$임을 구해 $\\frac{3}{2}t^2 = t$로부터 $t=\\frac{2}{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_DISTANCE",
      "templateKey": null,
      "why": "두 포물선 수직·수평 선분 길이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2,y=1/2x^2"
          },
          {
            "term": "PA=PB"
          }
        ],
        "goal": [
          {
            "term": "P의x좌표"
          }
        ],
        "method": [
          {
            "term": "좌표설정·방정식"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근 조건과 중근의 합",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $x(x - 6) = A$가 중근 $x = B$를 가질 때, 상수 $A, B$에 대하여 $A + B$의 값은? [5점]",
    "choices": [
      "$6$",
      "$-6$",
      "$-12$",
      "$12$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "$x^2 - 6x - A = 0$이 중근을 가지려면 $-A = \\left(\\dfrac{-6}{2}\\right)^2 = 9$이어야 하므로 $A = -9$이다.\n이때 방정식은 $(x - 3)^2 = 0$이므로 중근은 $B = 3$이다.\n따라서 $A + B = -9 + 3 = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 중근을 가질 조건으로 상수 $A$와 중근 $B$를 구해 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "식을 전개한 뒤 상수항 $-A=9$에서 $A$를 구하고 중근 $B$를 찾는다.",
    "decisiveStep": "$A=-9, B=3$을 구해 $A+B=-6$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 조건 상수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x(x-6)=A중근B"
          }
        ],
        "goal": [
          {
            "term": "A+B"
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
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 절편으로 이루어진 삼각형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "꼭짓점",
      "절편",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y = -x^2 + 6x + 7$의 그래프의 꼭짓점을 $\\text{A}$, $x$축의 양의 부분과 만나는 점을 $\\text{B}$, $y$축과 만나는 점을 $\\text{C}$라 하자. 점 $\\text{B}$의 좌표가 $(7, 0)$일 때, $\\triangle\\text{ABC}$의 넓이는? [5점]",
    "choices": [
      "$35$",
      "$38$",
      "$44$",
      "$48$",
      "$42$"
    ],
    "answer": "⑤",
    "solution": "$y = -x^2 + 6x + 7 = -(x - 3)^2 + 16$이므로 꼭짓점의 좌표는 $\\text{A}(3, 16)$이고, $y$축과의 교점은 $\\text{C}(0, 7)$이다.\n점 $\\text{A}(3, 16)$에서 $x$축에 내린 수선의 발을 $\\text{H}(3, 0)$이라 하면,\n- 사다리꼴 $\\text{OCAH}$의 넓이 $= \\dfrac{1}{2} \\times (7 + 16) \\times 3 = \\dfrac{69}{2}$\n- $\\triangle\\text{ABH}$의 넓이 $= \\dfrac{1}{2} \\times (7 - 3) \\times 16 = 32$\n- $\\triangle\\text{OBC}$의 넓이 $= \\dfrac{1}{2} \\times 7 \\times 7 = \\dfrac{49}{2}$\n따라서 $\\triangle\\text{ABC}$의 넓이는 $\\dfrac{69}{2} + 32 - \\dfrac{49}{2} = 10 + 32 = 42$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola_triangle",
      "engineNote": "y=-x^2+6x+7 그래프의 꼭짓점 A(3,16), x절편 B(7,0), y절편 C(0,7) 및 삼각형 ABC(채움 없음) 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -2,
          8
        ],
        "yRange": [
          -2,
          18
        ]
      },
      "curves": [
        {
          "expr": "-x**2 + 6*x + 7",
          "style": "solid"
        }
      ],
      "polygon": {
        "points": [
          [
            3,
            16
          ],
          [
            7,
            0
          ],
          [
            0,
            7
          ]
        ],
        "fill": "none"
      },
      "points": [
        {
          "coord": [
            3,
            16
          ],
          "label": "A"
        },
        {
          "coord": [
            7,
            0
          ],
          "label": "B"
        },
        {
          "coord": [
            0,
            7
          ],
          "label": "C"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 꼭짓점, $x$절편, $y$절편으로 이루어진 삼각형의 넓이를 사다리꼴과 직각삼각형의 합·차로 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "꼭짓점 $\\text{A}(3,16)$과 $y$절편 $\\text{C}(0,7)$을 구하고 수선의 발 $\\text{H}(3,0)$을 내려 도형을 분할한다.",
    "decisiveStep": "사다리꼴 $\\text{OCAH} + \\triangle\\text{ABH} - \\triangle\\text{OBC}$로 넓이 $42$를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_AREA",
      "templateKey": null,
      "why": "꼭짓점·절편 삼각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+6x+7"
          },
          {
            "term": "B(7,0)"
          }
        ],
        "goal": [
          {
            "term": "△ABC넓이"
          }
        ],
        "method": [
          {
            "term": "도형분할넓이"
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근과 인수분해를 이용한 풀이",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "제곱근 풀이",
      "인수분해"
    ],
    "content": "[서술형 1] 다음 이차방정식을 주어진 조건에 맞게 푸시오. [6점]\n(1) 이차방정식 $(4x - 1)^2 - 11 = 0$을 제곱근을 이용하여 푸시오. (3점)\n(2) 이차방정식 $x^2 - 11x + 28 = 0$을 인수분해를 이용하여 푸시오. (3점)",
    "choices": [],
    "answer": "(1) $x = \\dfrac{1 \\pm \\sqrt{11}}{4}$, (2) $x = 4$ 또는 $x = 7$",
    "solution": "(1) $(4x - 1)^2 = 11$에서 제곱근의 뜻에 의해 $4x - 1 = \\pm\\sqrt{11}$이다.\n따라서 $4x = 1 \\pm \\sqrt{11} \\implies x = \\dfrac{1 \\pm \\sqrt{11}}{4}$이다.\n\n(2) $x^2 - 11x + 28 = (x - 4)(x - 7) = 0$이므로 $x = 4$ 또는 $x = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지정된 풀이 방법(제곱근 이용, 인수분해 이용)에 따라 두 이차방정식을 푸는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "(1)은 제곱근으로, (2)는 합이 $-11$, 곱이 $28$인 두 수로 인수분해해 푼다.",
    "decisiveStep": "두 문항의 풀이 조건을 각각 지켜 해를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT",
      "templateKey": null,
      "why": "제곱근·인수분해 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "(4x-1)^2-11=0"
          },
          {
            "term": "x^2-11x+28=0"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "제곱근·인수분해"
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "원의 넓이 변화와 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "이차방정식의 활용",
      "원의 넓이"
    ],
    "content": "[서술형 2] 어떤 원의 반지름의 길이를 $6\\text{ cm}$만큼 늘였더니 그 원의 넓이는 처음 원의 넓이의 $4$배가 되었다고 할 때, 처음 원의 반지름의 길이를 구하려고 한다. 다음 물음에 답하시오. [6점]\n\n(1) 처음 원의 반지름의 길이를 $x\\text{ cm}$라 할 때, 이를 이용하여 이차방정식을 세우시오. (2점)\n(2) (1)에서 세운 이차방정식을 풀어 처음 원의 반지름의 길이를 구하시오. (3점)\n(3) 구한 해가 문제의 뜻에 맞는지 확인하시오. (1점)",
    "choices": [],
    "answer": "(1) $\\pi(x + 6)^2 = 4\\pi x^2$ (또는 $x^2 - 4x - 12 = 0$), (2) $6\\text{ cm}$, (3) $x = 6 > 0$이고 반지름이 $12\\text{ cm}$일 때 넓이 $144\\pi$는 처음 넓이 $36\\pi$의 $4$배이므로 뜻에 맞다.",
    "solution": "(1) 처음 원의 반지름의 길이가 $x\\text{ cm}$ ($x > 0$)이면 늘인 원의 반지름의 길이는 $(x + 6)\\text{ cm}$이다.\n넓이 조건에 의해 $\\pi(x + 6)^2 = 4\\pi x^2$이므로 양변을 $\\pi$로 나누어 정리하면\n$x^2 + 12x + 36 = 4x^2 \\implies 3x^2 - 12x - 36 = 0 \\implies x^2 - 4x - 12 = 0$\n(2) $(x - 6)(x + 2) = 0$이므로 $x = 6$ 또는 $x = -2$이다. 반지름의 길이는 양수이므로 $x = 6$, 즉 처음 원의 반지름의 길이는 $6\\text{ cm}$이다.\n(3) $x = 6 > 0$이며, 처음 원의 넓이는 $36\\pi\\text{ cm}^2$, 반지름을 $6\\text{ cm}$ 늘인 원의 반지름은 $12\\text{ cm}$이고 넓이는 $144\\pi\\text{ cm}^2 = 4 \\times 36\\pi\\text{ cm}^2$이므로 문제의 뜻에 맞는다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_concentric_circles",
      "engineNote": "반지름 x cm인 원과 6 cm만큼 늘린 반지름 (x+6) cm인 원의 비교 도형(채움 없음) 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 반지름 증가에 따른 넓이 배수 조건을 단계적으로 식 세우기·풀이·검토로 서술하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\pi(x+6)^2=4\\pi x^2$을 세워 풀고 양수 조건과 넓이 배수를 확인한다.",
    "decisiveStep": "두 해 $6, -2$ 중 양수인 $6\\text{ cm}$를 고르고 실제 넓이 비교로 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "원의 넓이 변화 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "반지름+6"
          },
          {
            "term": "넓이4배"
          }
        ],
        "goal": [
          {
            "term": "방정식·해·확인"
          }
        ],
        "method": [
          {
            "term": "원의넓이방정식"
          }
        ],
        "condition": [
          {
            "term": "x>0"
          }
        ]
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
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 그래프의 성질과 작도",
    "category": "이차함수와 그래프",
    "tags": [
      "서술형",
      "표준형",
      "그래프 그리기"
    ],
    "content": "[서술형 3] 이차함수 $y = \\dfrac{1}{2}(x - 2)^2 - 2$의 그래프에 대하여 아래 물음에 답하시오. [8점]\n\n(1) 축의 방정식을 구하시오. (1점)\n(2) 꼭짓점의 좌표를 구하시오. (1점)\n(3) $y = \\dfrac{1}{2}x^2$의 그래프를 $x$축, $y$축 방향으로 각각 얼마만큼 평행이동한 것인지 적으시오. (2점)\n(4) $y$축과 만나는 점의 좌표를 구하시오. (2점)\n(5) 위 (1)~(4)를 참고하여 이차함수의 그래프를 좌표평면 위에 그리시오. (2점)",
    "choices": [],
    "answer": "(1) $x = 2$, (2) $(2, -2)$, (3) $x$축 방향으로 $2$만큼, $y$축 방향으로 $-2$만큼, (4) $(0, 0)$, (5) 꼭짓점 $(2, -2)$, $(0, 0)$, $(4, 0)$을 지나는 아래로 볼록한 포물선",
    "solution": "(1) 축의 방정식: $x = 2$\n(2) 꼭짓점의 좌표: $(2, -2)$\n(3) $y = \\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다.\n(4) $x = 0$을 대입하면 $y = \\dfrac{1}{2}(0 - 2)^2 - 2 = 2 - 2 = 0$이므로 $y$축과 만나는 점의 좌표는 $(0, 0)$이다.\n(5) 꼭짓점 $(2, -2)$와 원점 $(0, 0)$, 대칭점 $(4, 0)$을 지나고 아래로 볼록한 포물선을 좌표평면 위에 그린다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "꼭짓점 (2,-2), 원점 (0,0), 점 (4,0)을 지나는 아래로 볼록 포물선 y=0.5(x-2)^2-2 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -2,
          6
        ],
        "yRange": [
          -3,
          5
        ]
      },
      "curves": [
        {
          "expr": "0.5*(x-2)**2 - 2",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            2,
            -2
          ],
          "label": "(2, -2)"
        },
        {
          "coord": [
            0,
            0
          ],
          "label": "O"
        },
        {
          "coord": [
            4,
            0
          ],
          "label": "(4, 0)"
        }
      ],
      "fill": "none"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 이차함수의 축, 꼭짓점, 평행이동, $y$축 교점을 단계적으로 구하고 그래프를 그리는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "표준형에서 축과 꼭짓점, 평행이동량을 읽고 $x=0$을 대입해 $y$절편을 구해 그래프를 그린다.",
    "decisiveStep": "$y$절편이 원점 $(0, 0)$임을 구해 대칭점 $(4, 0)$과 함께 매끄러운 포물선을 그리는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "표준형 성질과 그래프 작도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_PD_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=1/2(x-2)^2-2"
          }
        ],
        "goal": [
          {
            "term": "축·꼭짓점·이동·절편·그래프"
          }
        ],
        "method": [
          {
            "term": "표준형해석"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
