/* 2023학년도 풍덕중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "23_풍덕중_1학기_기말_중3_유사2";
window.examDisplayTitle = "23_풍덕중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "23_풍덕중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/23_풍덕중_1학기_기말_중3_기출.js",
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 뜻과 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "보기형"
    ],
    "content": "다음 〈보기〉 중 양변에 미지수가 들어 있는 식을 곱하지 않고 전개 및 이항하여 정리했을 때, $x$에 대한 이차방정식인 것만을 있는 대로 고른 것은? [3점]\n\n〈보기〉\nㄱ. $x(x - 3) = x^2 + 5$\nㄴ. $2x^3 - 3x^2 = 2x^3 + x - 4$\nㄷ. $\\dfrac{3}{x} + x = 4$\nㄹ. $(x - 2)^2 = 2(x + 1)$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "각 식을 전개하고 모든 항을 좌변으로 이항하여 정리하면 다음과 같다.\n- ㄱ. $x^2 - 3x = x^2 + 5 \\implies -3x - 5 = 0$ (일차방정식)\n- ㄴ. $-3x^2 - x + 4 = 0$ (이차방정식)\n- ㄷ. 분모에 미지수 $x$가 있으므로 이차방정식이 아니다.\n- ㄹ. $x^2 - 4x + 4 = 2x + 2 \\implies x^2 - 6x + 2 = 0$ (이차방정식)\n따라서 $x$에 대한 이차방정식인 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 소거 여부와 분수식을 구분하여 이차방정식을 고르는 보기형 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 정리해 $ax^2 + bx + c = 0\\ (a \\ne 0)$ 꼴이 되는 것을 찾는다.",
    "decisiveStep": "ㄱ의 $x^2$ 소거와 ㄷ의 분모 $x$를 제외해 ㄴ, ㄹ을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 보기형 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네개식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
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
    "conceptClusterKey": "해 대입을 통한 방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "대입"
    ],
    "content": "$x = -2$를 해로 갖는 이차방정식이 **아닌** 것은? [3점]",
    "choices": [
      "$(x + 2)(x - 5) = 0$",
      "$x^2 - x - 6 = 0$",
      "$(x + 1)^2 = 1$",
      "$2x^2 - 3x - 2 = 0$",
      "$3x^2 + 5x - 2 = 0$"
    ],
    "answer": "④",
    "solution": "각 방정식에 $x = -2$를 대입하면 다음과 같다.\n- $(x + 2)(x - 5) = 0$: $(-2 + 2)(-2 - 5) = 0$ (참)\n- $x^2 - x - 6 = 0$: $(-2)^2 - (-2) - 6 = 4 + 2 - 6 = 0$ (참)\n- $(x + 1)^2 = 1$: $(-2 + 1)^2 = 1$ (참)\n- $3x^2 + 5x - 2 = 0$: $3(-2)^2 + 5(-2) - 2 = 12 - 10 - 2 = 0$ (참)\n- $2x^2 - 3x - 2 = 0$: $2(-2)^2 - 3(-2) - 2 = 8 + 6 - 2 = 12 \\ne 0$ (거짓)\n따라서 $x = -2$를 해로 갖지 않는 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 해 $x=-2$를 대입하여 등식이 성립하지 않는 식을 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-2$를 각 방정식에 대입해 좌변과 우변이 다른 것을 찾는다.",
    "decisiveStep": "$2(-2)^2 - 3(-2) - 2 = 12 \\ne 0$에서 부호 계산을 정확히 하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "해 아닌 것 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=-2"
          }
        ],
        "goal": [
          {
            "term": "해가아닌방정식"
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
    "conceptClusterKey": "상수항이 없는 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "두 근의 합"
    ],
    "content": "이차방정식 $3x^2 = -12x$의 두 근의 합은? [3점]",
    "choices": [
      "$12$",
      "$4$",
      "$0$",
      "$-2$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "우변의 항을 좌변으로 이항하면\n$3x^2 + 12x = 0$\n$3x(x + 4) = 0$\n$x = 0$ 또는 $x = -4$\n따라서 두 근의 합은 $0 + (-4) = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항 후 공통인수 $3x$로 묶어 두 근을 구하고 합을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "우변을 이항해 $3x(x+4)=0$으로 인수분해한 뒤 두 근을 더한다.",
    "decisiveStep": "$x=0$을 빠뜨리지 않고 두 근 $0, -4$를 모두 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
      "templateKey": null,
      "why": "공통인수 이차방정식 두 근의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2=-12x"
          }
        ],
        "goal": [
          {
            "term": "두근의합"
          }
        ],
        "method": [
          {
            "term": "이항·공통인수"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax² 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "보기형"
    ],
    "content": "이차함수 $y = ax^2\\ (a \\ne 0)$의 그래프에 대한 설명으로 **옳은** 것만을 〈보기〉에서 있는 대로 고른 것은? [3점]\n\n〈보기〉\nㄱ. $a < 0$이면 위로 볼록한 포물선이다.\nㄴ. $a$의 값이 클수록 그래프의 폭이 좁아진다.\nㄷ. $x$축에 대하여 대칭이다.\nㄹ. $y = -ax^2$의 그래프와 $x$축에 대하여 대칭이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "- ㄱ. $a < 0$이면 그래프는 위로 볼록한 포물선이다. (참)\n- ㄴ. $|a|$의 값이 클수록 그래프의 폭이 좁아진다. 예를 들어 $a = -3$이 $a = 1$보다 작지만 폭은 더 좁다. (거짓)\n- ㄷ. 이차함수 $y = ax^2$의 그래프는 $y$축에 대하여 대칭이다. (거짓)\n- ㄹ. $y$ 대신 $-y$를 대입하면 $-y = ax^2 \\implies y = -ax^2$이므로 $x$축에 대하여 대칭이다. (참)\n따라서 옳은 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2$의 기본 성질에서 $a$와 $|a|$의 구분 및 $x$축·$y$축 대칭을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "네 가지 성질을 대칭성, 볼록성, 절댓값 기준에 비추어 참·거짓을 가린다.",
    "decisiveStep": "ㄴ에서 $a$가 아니라 $|a|$의 크기가 폭을 결정함을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "기본형 성질 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2"
          }
        ],
        "goal": [
          {
            "term": "옳은보기"
          }
        ],
        "method": [
          {
            "term": "성질판별"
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
    "conceptClusterKey": "표준형 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "표준형",
      "증가와 감소"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}(x - 4)^2 + 3$의 그래프에 대한 설명으로 **옳은** 것은? [3점]",
    "choices": [
      "꼭짓점의 좌표는 $(-4, 3)$이다.",
      "$x < 4$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "축의 방정식은 $x = -4$이다.",
      "$y$절편은 $3$이다.",
      "$y = \\dfrac{1}{2}x^2$의 그래프를 평행이동하여 포갤 수 있다."
    ],
    "answer": "②",
    "solution": "이차함수 $y = -\\dfrac{1}{2}(x - 4)^2 + 3$의 그래프는 위로 볼록하고,\n꼭짓점의 좌표는 $(4, 3)$, 축의 방정식은 $x = 4$이다.\n$y$절편은 $x = 0$일 때 $y = -\\dfrac{1}{2}(0 - 4)^2 + 3 = -8 + 3 = -5$이다.\n또한 $x^2$의 계수가 $-\\dfrac{1}{2}$이므로 $y = \\dfrac{1}{2}x^2$의 그래프를 평행이동해서는 포갤 수 없다.\n위로 볼록하고 축이 $x = 4$이므로 $x < 4$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다.\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 그래프의 꼭짓점, 축, $y$절편, 폭과 방향, 증가·감소 구간을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(4, 3)$과 위로 볼록한 개형을 바탕으로 각 선지의 참·거짓을 확인한다.",
    "decisiveStep": "축 $x=4$의 왼쪽($x<4$)에서 위로 볼록한 그래프가 증가함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "표준형 옳은 설명 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/2(x-4)^2+3"
          }
        ],
        "goal": [
          {
            "term": "옳은설명"
          }
        ],
        "method": [
          {
            "term": "표준형성질판별"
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
    "conceptClusterKey": "다양한 이차방정식의 풀이 점검",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "인수분해",
      "완전제곱식"
    ],
    "content": "다음 중 이차방정식의 해가 **바르게** 구해진 것은? [4점]",
    "choices": [
      "$(x + 2)^2 = 7 \\implies x = -2 \\pm \\sqrt{7}$",
      "$x^2 - 6x = 0 \\implies x = 6$",
      "$(x - 4)^2 - 9 = 0 \\implies x = 1$ 또는 $x = -7$",
      "$x^2 - 4x - 3 = 0 \\implies x = -2 \\pm \\sqrt{7}$",
      "$x^2 + 9 = 6x \\implies x = -3$"
    ],
    "answer": "①",
    "solution": "- $(x + 2)^2 = 7 \\implies x + 2 = \\pm\\sqrt{7} \\implies x = -2 \\pm \\sqrt{7}$ (바름)\n- $x^2 - 6x = x(x - 6) = 0 \\implies x = 0$ 또는 $x = 6$ (잘못됨)\n- $(x - 4)^2 = 9 \\implies x - 4 = \\pm 3 \\implies x = 7$ 또는 $x = 1$ (잘못됨)\n- $x^2 - 4x - 3 = 0 \\implies (x - 2)^2 = 7 \\implies x = 2 \\pm \\sqrt{7}$ (잘못됨)\n- $x^2 - 6x + 9 = 0 \\implies (x - 3)^2 = 0 \\implies x = 3$ (잘못됨)\n따라서 바르게 구해진 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해·제곱근·완전제곱식 풀이에서 흔히 발생하는 부호 및 근 누락 오류를 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 가지 방정식을 직접 풀어 선지의 해와 대조한다.",
    "decisiveStep": "제곱근을 이용한 $(x+2)^2=7$의 풀이가 정확함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT",
      "templateKey": null,
      "why": "바른 풀이 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개풀이"
          }
        ],
        "goal": [
          {
            "term": "바른풀이"
          }
        ],
        "method": [
          {
            "term": "직접풀이대조"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "완전제곱식을 이용한 짝수 근의 공식 유도",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "완전제곱식",
      "빈칸 추론"
    ],
    "content": "다음은 이차방정식 $ax^2 + 2b'x + c = 0\\ (a \\ne 0)$의 해를 완전제곱식을 이용하여 구하는 과정의 일부이다. (가), (나)에 알맞은 식을 차례로 짝지은 것은? [4점]\n\n양변을 $a$로 나누고 상수항을 이항하면\n$x^2 + \\dfrac{2b'}{a}x = -\\dfrac{c}{a}$\n양변에 (가)를 더하면\n$\\left(x + \\dfrac{b'}{a}\\right)^2 = \\dfrac{\\text{(나)}}{a^2}$",
    "choices": [
      "$\\left(\\dfrac{b'}{a}\\right)^2,\\ b'^2 - 4ac$",
      "$\\dfrac{b'}{a},\\ b'^2 - ac$",
      "$\\left(\\dfrac{b'}{2a}\\right)^2,\\ b'^2 - ac$",
      "$\\left(\\dfrac{b'}{a}\\right)^2,\\ b'^2 - ac$",
      "$\\left(\\dfrac{b'}{a}\\right)^2,\\ b'^2 + ac$"
    ],
    "answer": "④",
    "solution": "$x^2 + \\dfrac{2b'}{a}x$가 완전제곱식이 되려면 $x$의 계수의 반의 제곱인 $\\left(\\dfrac{b'}{a}\\right)^2 = \\dfrac{b'^2}{a^2}$을 양변에 더해야 한다.\n그러면 우변은\n$-\\dfrac{c}{a} + \\dfrac{b'^2}{a^2} = \\dfrac{b'^2 - ac}{a^2}$\n이므로 (가)는 $\\left(\\dfrac{b'}{a}\\right)^2$, (나)는 $b'^2 - ac$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 일차항 계수를 가진 이차방정식의 근의 공식 유도 과정에서 완전제곱식 상수와 분자를 추론하는 문항이다.",
    "level": "중",
    "primaryMethod": "일차항 계수 $\\frac{2b'}{a}$의 절반의 제곱을 양변에 더하고 우변을 통분한다.",
    "decisiveStep": "통분 결과 $-\\frac{c}{a} + \\frac{b'^2}{a^2} = \\frac{b'^2 - ac}{a^2}$에서 분자 (나)를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "짝수 근의 공식 유도 빈칸"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "ax^2+2b'x+c=0"
          }
        ],
        "goal": [
          {
            "term": "(가),(나)"
          }
        ],
        "method": [
          {
            "term": "완전제곱식유도"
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
    "conceptClusterKey": "순환소수 계수 이차방정식",
    "category": "이차방정식",
    "tags": [
      "순환소수",
      "인수분해",
      "두 근의 차"
    ],
    "content": "이차방정식 $0.\\dot{3}x^2 + 0.\\dot{7}x + 0.\\dot{2} = 0$의 두 근 중 큰 근에서 작은 근을 뺀 값은? [4점]",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "순환소수를 분수로 고치면 $0.\\dot{3} = \\dfrac{3}{9}$, $0.\\dot{7} = \\dfrac{7}{9}$, $0.\\dot{2} = \\dfrac{2}{9}$이므로\n$\\dfrac{3}{9}x^2 + \\dfrac{7}{9}x + \\dfrac{2}{9} = 0$\n양변에 $9$를 곱하면 $3x^2 + 7x + 2 = 0$\n$(3x + 1)(x + 2) = 0$\n$x = -\\dfrac{1}{3}$ 또는 $x = -2$\n따라서 큰 근에서 작은 근을 뺀 값은 $-\\dfrac{1}{3} - (-2) = \\dfrac{5}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수를 분수로 변환해 정수 계수 이차방정식으로 만든 뒤 두 근의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "순환소수를 분모 $9$인 분수로 고치고 양변에 $9$를 곱해 인수분해한다.",
    "decisiveStep": "두 음수 근 $-\\frac{1}{3}$과 $-2$의 대소를 비교하여 차를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "순환소수 계수와 두 근의 차"
    },
    "crossConceptKeys": [
      "CC_REPEATING_DECIMAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "0.3˙x^2+0.7˙x+0.2˙=0"
          }
        ],
        "goal": [
          {
            "term": "큰근-작은근"
          }
        ],
        "method": [
          {
            "term": "분수변환·인수분해"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "치환을 이용한 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "치환",
      "인수분해"
    ],
    "content": "방정식 $(x^2 + 2x)^2 - 11(x^2 + 2x) + 24 = 0$의 모든 해 중 가장 큰 수를 $M$, 가장 작은 수를 $m$이라 할 때, $M - m$의 값은? [4점]",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$x^2 + 2x = t$로 놓으면\n$t^2 - 11t + 24 = 0$\n$(t - 3)(t - 8) = 0 \\implies t = 3$ 또는 $t = 8$\n- $x^2 + 2x = 3$일 때: $x^2 + 2x - 3 = 0 \\implies (x + 3)(x - 1) = 0 \\implies x = -3$ 또는 $x = 1$\n- $x^2 + 2x = 8$일 때: $x^2 + 2x - 8 = 0 \\implies (x + 4)(x - 2) = 0 \\implies x = -4$ 또는 $x = 2$\n따라서 모든 해는 $-4, -3, 1, 2$이므로 $M = 2$, $m = -4$이고, $M - m = 2 - (-4) = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분을 치환하여 네 해를 모두 구한 뒤 최댓값과 최솟값의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+2x=t$로 치환해 $t$의 값을 구한 뒤 각각의 이차방정식을 푼다.",
    "decisiveStep": "구한 네 해 $-4, -3, 1, 2$에서 $M=2, m=-4$를 가려 $M-m=6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SUBSTITUTION",
      "templateKey": null,
      "why": "치환형 네 해의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x^2+2x)^2-11(x^2+2x)+24=0"
          }
        ],
        "goal": [
          {
            "term": "M-m"
          }
        ],
        "method": [
          {
            "term": "치환·인수분해"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동과 대칭이동 후 점 대입",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "x축 대칭",
      "지나는 점"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 후 다시 $x$축에 대하여 대칭이동한 그래프가 점 $(2, k)$를 지날 때, $k$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 그래프의 식은\n$y = -\\dfrac{1}{2}(x - 4)^2 - 3$\n이를 다시 $x$축에 대하여 대칭이동하면 $y$ 대신 $-y$를 대입하므로\n$-y = -\\dfrac{1}{2}(x - 4)^2 - 3 \\implies y = \\dfrac{1}{2}(x - 4)^2 + 3$\n이 그래프가 점 $(2, k)$를 지나므로\n$k = \\dfrac{1}{2}(2 - 4)^2 + 3 = \\dfrac{1}{2} \\times 4 + 3 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 후 $x$축 대칭이동한 그래프의 식을 구하고 특정 점의 $y$좌표를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동 식을 먼저 세운 뒤 $y \\to -y$로 $x$축 대칭을 적용하고 $(2, k)$를 대입한다.",
    "decisiveStep": "$x$축 대칭 시 상수항 $-3$의 부호도 $+3$으로 바뀜을 놓치지 않는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 후 x축 대칭"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/2x^2"
          },
          {
            "term": "이동(4,-3)·x축대칭"
          }
        ],
        "goal": [
          {
            "term": "k"
          }
        ],
        "method": [
          {
            "term": "이동식대입"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "일반형",
      "그래프의 성질"
    ],
    "content": "이차함수 $y = 2x^2 - 8x + 6$의 그래프에 대한 설명으로 **옳지 않은** 것은? [4점]",
    "choices": [
      "$y$절편은 $6$이다.",
      "꼭짓점의 좌표는 $(-2, -2)$이다.",
      "$x$축과 두 점 $(1, 0)$, $(3, 0)$에서 만난다.",
      "축의 방정식은 $x = 2$이다.",
      "$y = 2x^2$의 그래프를 평행이동하여 포갤 수 있다."
    ],
    "answer": "②",
    "solution": "$y = 2x^2 - 8x + 6 = 2(x^2 - 4x + 4 - 4) + 6 = 2(x - 2)^2 - 2$\n따라서 꼭짓점의 좌표는 $(2, -2)$, 축의 방정식은 $x = 2$이다.\n$x = 0$일 때 $y = 6$이므로 $y$절편은 $6$이고,\n$y = 0$일 때 $2(x - 1)(x - 3) = 0$이므로 $x$축과 두 점 $(1, 0), (3, 0)$에서 만난다.\n또한 $x^2$의 계수가 $2$이므로 $y = 2x^2$의 그래프를 평행이동하여 포갤 수 있다.\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형과 인수분해형으로 고쳐 그래프의 성질 중 틀린 것을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식으로 고쳐 꼭짓점과 축을 구하고, $x=0, y=0$을 대입해 절편을 확인한다.",
    "decisiveStep": "꼭짓점의 $x$좌표 부호를 확인해 $(-2, -2)$가 틀렸음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "일반형 그래프 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-8x+6"
          }
        ],
        "goal": [
          {
            "term": "옳지않은설명"
          }
        ],
        "method": [
          {
            "term": "표준형·절편판별"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "인수분해형 꼭짓점과 일차함수",
    "category": "이차함수",
    "tags": [
      "꼭짓점",
      "일차함수"
    ],
    "content": "이차함수 $y = -2(x + 1)(x - 5)$의 그래프의 꼭짓점이 일차함수 $y = kx + 2$의 그래프 위에 있을 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$-8$",
      "$6$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = -2(x + 1)(x - 5)$의 그래프는 $x$축과 두 점 $(-1, 0), (5, 0)$에서 만나므로\n축의 방정식은 $x = \\dfrac{-1 + 5}{2} = 2$이다.\n$x = 2$일 때 $y = -2(2 + 1)(2 - 5) = -2 \\times 3 \\times (-3) = 18$이므로 꼭짓점의 좌표는 $(2, 18)$이다.\n이 점이 직선 $y = kx + 2$ 위에 있으므로\n$18 = 2k + 2 \\implies 2k = 16 \\implies k = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 $x$절편의 중점으로 꼭짓점을 구한 뒤 직선에 대입해 기울기 $k$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "축 $x=2$를 구해 꼭짓점 $(2, 18)$을 찾고 $y=kx+2$에 대입한다.",
    "decisiveStep": "$-2(3)(-3) = 18$을 정확히 계산해 $2k+2=18$에서 $k=8$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "꼭짓점이 직선 위에 있을 조건"
    },
    "crossConceptKeys": [
      "CC_LINEAR_FUNCTION_POINT"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2(x+1)(x-5)"
          },
          {
            "term": "y=kx+2"
          }
        ],
        "goal": [
          {
            "term": "k"
          }
        ],
        "method": [
          {
            "term": "꼭짓점구하기·대입"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프에서 식 구하기와 대칭점",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "꼭짓점",
      "대칭성"
    ],
    "content": "다음 그림과 같이 꼭짓점의 좌표가 $(2, -3)$이고 점 $(0, 5)$를 지나는 이차함수의 그래프가 점 $(k, 15)$를 지날 때, 모든 상수 $k$의 값의 합은? [4점]",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "꼭짓점의 좌표가 $(2, -3)$이므로 이차함수의 식을 $y = a(x - 2)^2 - 3$으로 놓을 수 있다.\n이 그래프가 점 $(0, 5)$를 지나므로\n$5 = a(0 - 2)^2 - 3 = 4a - 3 \\implies 4a = 8 \\implies a = 2$\n따라서 $y = 2(x - 2)^2 - 3$이고, 점 $(k, 15)$를 지나므로\n$15 = 2(k - 2)^2 - 3 \\implies 2(k - 2)^2 = 18 \\implies (k - 2)^2 = 9$\n$k - 2 = \\pm 3 \\implies k = 5$ 또는 $k = -1$\n그러므로 모든 상수 $k$의 값의 합은 $5 + (-1) = 4$이다.",
    "imageSize": "large",
    "imageSizeOverride": "tall",
    "imageScale": 100,
    "image": "assets/images/23_풍덕중_1학기_기말_중3_유사2/q13-problem.svg",
    "imageAlt": "꼭짓점은 (2,-3)이고 y축 위의 점 (0,5)를 지나는 위로 열린 포물선이다.",
    "imageCaption": "꼭짓점과 y축 위의 점이 주어진 포물선",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사2/q13-problem.plan.json",
      "reason": "꼭짓점은 (2,-3)이고 y축 위의 점 (0,5)를 지나는 위로 열린 포물선이다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 $y$절편으로 이차함수 식을 구한 뒤 함숫값이 $15$가 되는 두 $x$좌표의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형에 $(0, 5)$를 대입해 $a=2$를 구한 다음 $y=15$를 풀어 두 $k$ 값을 더한다.",
    "decisiveStep": "$(k-2)^2=9$에서 두 해 $5, -1$을 모두 구해 합이 $4$임을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "꼭짓점식 구하기와 대칭 x값 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(2,-3)"
          },
          {
            "term": "점(0,5)"
          },
          {
            "term": "점(k,15)"
          }
        ],
        "goal": [
          {
            "term": "k값의합"
          }
        ],
        "method": [
          {
            "term": "표준형작성·방정식풀이"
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
    "conceptClusterKey": "x절편과 y절편으로 꼭짓점 구하기",
    "category": "이차함수",
    "tags": [
      "x절편",
      "y절편",
      "꼭짓점"
    ],
    "content": "다음 그림과 같이 이차함수의 그래프가 $x$축과 두 점 $(-1, 0)$, $(5, 0)$에서 만나고 $y$축과 점 $(0, 5)$에서 만날 때, 이 그래프의 꼭짓점의 좌표 $(p, q)$에 대하여 $p + q$의 값은? [4점]",
    "choices": [
      "$7$",
      "$9$",
      "$10$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "$x$축과 두 점 $(-1, 0), (5, 0)$에서 만나므로 이차함수의 식을\n$y = a(x + 1)(x - 5)$로 놓을 수 있다.\n이 그래프가 점 $(0, 5)$를 지나므로\n$5 = a(0 + 1)(0 - 5) = -5a \\implies a = -1$\n따라서 $y = -(x + 1)(x - 5) = -(x^2 - 4x - 5) = -(x - 2)^2 + 9$이므로\n꼭짓점의 좌표는 $(2, 9)$이다.\n그러므로 $p = 2, q = 9$이고 $p + q = 11$이다.",
    "imageSize": "large",
    "imageSizeOverride": "tall",
    "imageScale": 100,
    "image": "assets/images/23_풍덕중_1학기_기말_중3_유사2/q14-problem.svg",
    "imageAlt": "포물선은 가로축의 -1과 5, 세로축의 5에서 각 축과 만난다.",
    "imageCaption": "두 x절편과 y절편이 주어진 포물선",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사2/q14-problem.plan.json",
      "reason": "포물선은 가로축의 -1과 5, 세로축의 5에서 각 축과 만난다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축과의 두 교점과 $y$절편으로 이차함수의 식을 세워 꼭짓점 좌표를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+1)(x-5)$에 $(0, 5)$를 대입해 $a$를 구하고 표준형으로 변형한다.",
    "decisiveStep": "축 $x=2$를 식에 대입해 꼭짓점 $y$좌표 $9$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "x절편형 식과 꼭짓점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(-1,0),(5,0),(0,5)"
          }
        ],
        "goal": [
          {
            "term": "p+q"
          }
        ],
        "method": [
          {
            "term": "x절편식·표준형"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 세 포물선으로 둘러싸인 넓이",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "도형의 넓이"
    ],
    "content": "이차함수 $y = x^2$의 그래프를 평행이동한 세 이차함수 $y = (x - 3)(x + 3)$, $y = (x - 3)^2$, $y = (x + 3)^2$의 세 그래프가 있다. 세 포물선으로 둘러싸인 유계 영역의 넓이는? [4점]",
    "choices": [
      "$54$",
      "$45$",
      "$36$",
      "$27$",
      "$18$"
    ],
    "answer": "①",
    "solution": "세 이차함수는 모두 $x^2$의 계수가 $1$이므로 그래프의 폭과 모양이 같다.\n- $y = (x + 3)^2$의 꼭짓점은 $(-3, 0)$이고 $y$절편은 $(0, 9)$이다.\n- $y = (x - 3)^2$의 꼭짓점은 $(3, 0)$이고 $y$절편은 $(0, 9)$이다.\n- $y = (x - 3)(x + 3) = x^2 - 9$의 꼭짓점은 $(0, -9)$이고 $x$축과의 교점은 $(-3, 0), (3, 0)$이다.\n$y = (x + 3)^2$의 그래프는 $y = x^2 - 9$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $9$만큼 평행이동한 것이고,\n$y = (x - 3)^2$의 그래프는 $y = x^2 - 9$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $9$만큼 평행이동한 것이다.\n오른쪽 절반인 $0\\le x\\le3$에서 위쪽 경계와 아래쪽 경계의 세로 길이 차는 $(x-3)^2-(x^2-9)=18-6x$이다. 이 길이 차와 같은 높이의 세로 선분을 $x$축 위에 모으면 밑변 $3$, 높이 $18$인 직각삼각형이 되어 오른쪽 넓이는 $\\dfrac12\\cdot3\\cdot18=27$이다. 왼쪽도 $y$축 대칭으로 넓이가 같으므로 전체 넓이는 $54$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_three_parabolas_shaded",
      "engineNote": "세 포물선 y=(x-3)(x+3), y=(x-3)^2, y=(x+3)^2로 둘러싸인 영역(연한 음영 처리 허용) 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -5,
          5
        ],
        "yRange": [
          -10,
          11
        ]
      },
      "curves": [
        {
          "expr": "(x-3)*(x+3)",
          "style": "solid"
        },
        {
          "expr": "(x-3)**2",
          "style": "solid"
        },
        {
          "expr": "(x+3)**2",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            -3,
            0
          ],
          "label": "-3"
        },
        {
          "coord": [
            3,
            0
          ],
          "label": "3"
        },
        {
          "coord": [
            0,
            9
          ],
          "label": "9"
        },
        {
          "coord": [
            0,
            -9
          ],
          "label": "-9"
        }
      ]
    },
    "solutionImage": "assets/images/23_풍덕중_1학기_기말_중3_유사2/q15-solution.svg",
    "solutionImageAlt": "아래의 파란 곡선은 y=x²−9이다. 왼쪽 초록 곡선은 y=(x+3)²이고 오른쪽 주황 곡선은 y=(x−3)²이다. 두 영역은 y축 대칭이다.",
    "solutionImageCaption": "파란 곡선이 아래, 초록·주황 곡선이 위를 둘러싼 영역이다.",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사2/q15-solution.plan.json",
      "reason": "아래의 파란 곡선은 y=x²−9이다. 왼쪽 초록 곡선은 y=(x+3)²이고 오른쪽 주황 곡선은 y=(x−3)²이다. 두 영역은 y축 대칭이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭이 같은 세 포물선의 평행이동 대칭성을 이용해 곡선으로 둘러싸인 도형의 넓이를 다각형의 넓이로 변환하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "세 포물선의 절편과 꼭짓점 좌표를 구한 뒤 $x$축 아래 곡선 영역을 평행이동해 위쪽 빈 영역에 맞춘다.",
    "decisiveStep": "곡선 영역이 가로 $6$, 세로 $9$인 직사각형(또는 마름모)과 넓이가 같음을 파악해 $54$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_AREA",
      "templateKey": null,
      "why": "세 포물선 둘러싸인 넓이"
    },
    "crossConceptKeys": [
      "CC_TRANSLATION_AREA_EQUIVALENCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "세포물선"
          }
        ],
        "goal": [
          {
            "term": "둘러싸인넓이"
          }
        ],
        "method": [
          {
            "term": "평행이동넓이변환"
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
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "근의 공식과 제곱의 합",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "식의 값"
    ],
    "content": "이차방정식 $2x^2 - 6x + 1 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha^2 + \\beta^2$의 값은? [5점]",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "①",
    "solution": "이차방정식 $2x^2 - 6x + 1 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 2 \\times 1}}{2} = \\dfrac{3 \\pm \\sqrt{7}}{2}$\n두 근을 각각 $\\alpha = \\dfrac{3 + \\sqrt{7}}{2}$, $\\beta = \\dfrac{3 - \\sqrt{7}}{2}$라 하면\n$\\alpha^2 = \\dfrac{9 + 6\\sqrt{7} + 7}{4} = \\dfrac{16 + 6\\sqrt{7}}{4}$, $\\beta^2 = \\dfrac{9 - 6\\sqrt{7} + 7}{4} = \\dfrac{16 - 6\\sqrt{7}}{4}$\n따라서 $\\alpha^2 + \\beta^2 = \\dfrac{16 + 6\\sqrt{7} + 16 - 6\\sqrt{7}}{4} = \\dfrac{32}{4} = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 두 무리수 근을 구해 제곱의 합을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 근의 공식으로 두 근을 구한 뒤 각각 제곱하여 더한다.",
    "decisiveStep": "근호 부분 $\\pm 6\\sqrt{7}$이 소거되어 정수 $8$이 나옴을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "근의 공식 활용 제곱의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-6x+1=0"
          }
        ],
        "goal": [
          {
            "term": "α^2+β^2"
          }
        ],
        "method": [
          {
            "term": "근의공식·제곱합"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "서로 다른 두 근을 가질 조건",
    "category": "이차방정식",
    "tags": [
      "근의 개수",
      "이차항 계수 조건"
    ],
    "content": "$x$에 대한 이차방정식 $ax^2 - 8x + 4 = 0$이 **서로 다른 두 근**을 갖도록 하는 상수 $a$의 값의 범위는? [5점]",
    "choices": [
      "$a \\le 4,\\ a \\ne 0$",
      "$a < 4$",
      "$a \\le 4$",
      "$a < 4,\\ a \\ne 0$",
      "$a > 4$"
    ],
    "answer": "④",
    "solution": "주어진 방정식이 $x$에 대한 이차방정식이므로 이차항의 계수 $a \\ne 0$이어야 한다.\n또한 서로 다른 두 근을 가지려면 근의 공식의 근호 안의 식이 양수여야 하므로\n$(-4)^2 - 4a > 0 \\implies 16 - 4a > 0 \\implies a < 4$\n따라서 구하는 상수 $a$의 값의 범위는 $a < 4,\\ a \\ne 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 근을 가질 조건과 이차방정식이 되기 위한 $a \\ne 0$ 조건을 함께 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "이차방정식 조건 $a \\ne 0$과 근호 안 부호 조건 $(-4)^2 - 4a > 0$을 연립한다.",
    "decisiveStep": "중근을 제외하므로 등호가 빠지고 $a \\ne 0$을 반드시 포함시키는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
      "templateKey": null,
      "why": "서로 다른 두 근 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "ax^2-8x+4=0"
          },
          {
            "term": "서로다른두근"
          }
        ],
        "goal": [
          {
            "term": "a범위"
          }
        ],
        "method": [
          {
            "term": "근호안부호·a≠0"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "닮음을 이용한 이차방정식의 활용",
    "category": "이차방정식",
    "tags": [
      "닮음",
      "근의 공식",
      "도형의 활용"
    ],
    "content": "다음 그림과 같이 가로의 길이가 $x$, 세로의 길이가 $2$ ($x > 2$)인 직사각형 $\\text{ABCD}$에서 정사각형 $\\text{ABEF}$를 잘라 내고 남은 직사각형 $\\text{ECDF}$가 원래의 직사각형 $\\text{ABCD}$와 닮음일 때, $x$의 값은? [5점]",
    "choices": [
      "$\\sqrt{5}$",
      "$1 + \\sqrt{3}$",
      "$1 + \\sqrt{5}$",
      "$2 + \\sqrt{5}$",
      "$1 + 2\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "정사각형 $\\text{ABEF}$의 한 변의 길이는 $2$이므로 남은 직사각형 $\\text{ECDF}$의 가로의 길이는 $2$, 세로의 길이는 $x - 2$이다.\n$\\square\\text{ABCD} \\sim \\square\\text{ECDF}$이므로 (긴 변) $:$ (짧은 변)의 비가 같다.\n$x : 2 = 2 : (x - 2)$\n$x(x - 2) = 4 \\implies x^2 - 2x - 4 = 0$\n근의 공식에 의해 $x = 1 \\pm \\sqrt{1 + 4} = 1 \\pm \\sqrt{5}$이다.\n$x > 2$이므로 구하는 $x$의 값은 $1 + \\sqrt{5}$이다.",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "image": "assets/images/23_풍덕중_1학기_기말_중3_유사2/q18-problem.svg",
    "imageAlt": "가로가 x이고 세로가 2인 직사각형 ABCD에서 왼쪽 정사각형 ABEF를 떼어 오른쪽 직사각형 ECDF가 남는다. 길이의 비를 측정하는 그림이 아니다.",
    "imageCaption": "직사각형에서 정사각형을 잘라 낸 개형",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사2/q18-problem.plan.json",
      "reason": "가로가 x이고 세로가 2인 직사각형 ABCD에서 왼쪽 정사각형 ABEF를 떼어 오른쪽 직사각형 ECDF가 남는다. 길이의 비를 측정하는 그림이 아니다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 분할 닮음비로 이차방정식을 세우고 근의 공식과 길이 조건으로 해를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "남은 직사각형의 변의 길이를 $2$와 $x-2$로 나타내어 비례식 $x:2=2:(x-2)$를 세운다.",
    "decisiveStep": "두 근 $1 \\pm \\sqrt{5}$ 중 $x > 2$를 만족하는 $1 + \\sqrt{5}$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "황금직사각형 닮음 활용"
    },
    "crossConceptKeys": [
      "CC_SIMILARITY_RATIO"
    ],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형ABCD(가로x,세로2)"
          },
          {
            "term": "닮음ECDF"
          }
        ],
        "goal": [
          {
            "term": "x"
          }
        ],
        "method": [
          {
            "term": "닮음비·근의공식"
          }
        ],
        "condition": [
          {
            "term": "x>2"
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
    "conceptClusterKey": "이차함수 계수 부호와 일차함수 그래프",
    "category": "이차함수",
    "tags": [
      "계수의 부호",
      "일차함수",
      "사분면"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프는 위로 볼록하고, 꼭짓점이 제$1$사분면에 있으며, $y$축의 양의 부분과 만난다. 이때 일차함수 $y = abx - c$의 그래프에 대한 설명으로 **옳은** 것은? [5점]",
    "choices": [
      "제$2$사분면을 지나지 않는다.",
      "제$3$사분면을 지나지 않는다.",
      "제$4$사분면을 지나지 않는다.",
      "오른쪽 위로 향하는 직선이다.",
      "제$1$사분면을 지나지 않는다."
    ],
    "answer": "⑤",
    "solution": "주어진 이차함수 $y = ax^2 + bx + c$의 그래프에서\n- 위로 볼록하므로 $a < 0$\n- 축이 $y$축의 오른쪽에 있으므로 $a$와 $b$의 부호가 달라 $b > 0$\n- $y$축의 양의 부분과 만나므로 $c > 0$\n따라서 일차함수 $y = abx - c$에서\n- 기울기 $ab < 0$ (오른쪽 아래로 향함)\n- $y$절편 $-c < 0$ ($x$축 아래쪽에서 $y$축과 만남)\n그러므로 이 직선은 제$2$, $3$, $4$사분면을 지나고 제$1$사분면은 지나지 않는다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "위로 볼록, 꼭짓점이 제1사분면, y절편이 양수인 y=ax^2+bx+c 개형 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          5
        ],
        "yRange": [
          -3,
          5
        ]
      },
      "curves": [
        {
          "expr": "-0.5*(x-2)**2 + 3",
          "style": "solid"
        }
      ],
      "labels": [
        "y = ax^2 + bx + c"
      ],
      "fill": "none"
    },
    "solutionImage": "assets/images/23_풍덕중_1학기_기말_중3_유사2/q19-solution.svg",
    "solutionImageAlt": "파란 포물선의 꼭짓점은 제1사분면에 있고 세로축의 양의 부분을 지난다. 주황 점선은 오른쪽 아래로 향하고 세로축의 음의 부분을 지난다.",
    "solutionImageCaption": "파란 포물선과 주황 점선이 가지는 부호 관계의 한 예",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사2/q19-solution.plan.json",
      "reason": "파란 포물선의 꼭짓점은 제1사분면에 있고 세로축의 양의 부분을 지난다. 주황 점선은 오른쪽 아래로 향하고 세로축의 음의 부분을 지난다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프에서 $a, b, c$의 부호를 판별해 일차함수 $y=abx-c$의 개형을 추론하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "볼록성·축·$y$절편으로 $a<0, b>0, c>0$을 구하고 기울기 $ab$와 $y$절편 $-c$의 부호를 판정한다.",
    "decisiveStep": "$y$절편이 $-c < 0$임에 주의하여 지나는 사분면을 제2, 3, 4사분면으로 결정하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "이차함수 계수 부호와 일차함수"
    },
    "crossConceptKeys": [
      "CC_LINEAR_FUNCTION_QUADRANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2+bx+c그래프"
          }
        ],
        "goal": [
          {
            "term": "y=abx-c설명"
          }
        ],
        "method": [
          {
            "term": "부호판별·직선개형"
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
    "conceptClusterKey": "두 포물선의 꼭짓점과 삼각형의 넓이",
    "category": "이차함수",
    "tags": [
      "꼭짓점",
      "삼각형의 넓이"
    ],
    "content": "다음 그림과 같이 두 이차함수 $y = 2(x + 2)(x - 2)$, $y = -2(x - 1)(x - 5)$의 그래프의 꼭짓점을 각각 $\\text{A}, \\text{B}$라 하고, 직선 $y = 2$와 $y$축의 교점을 $\\text{C}$라 할 때, $\\triangle\\text{ABC}$의 넓이는? [5점]",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$24$",
      "$30$"
    ],
    "answer": "①",
    "solution": "- $y = 2(x + 2)(x - 2) = 2x^2 - 8$의 꼭짓점은 $\\text{A}(0, -8)$이다.\n- $y = -2(x - 1)(x - 5)$는 축의 방정식이 $x = \\dfrac{1 + 5}{2} = 3$이고, $x = 3$일 때 $y = -2(3 - 1)(3 - 5) = 8$이므로 꼭짓점은 $\\text{B}(3, 8)$이다.\n- 직선 $y = 2$와 $y$축의 교점은 $\\text{C}(0, 2)$이다.\n두 점 $\\text{A}(0, -8)$과 $\\text{C}(0, 2)$가 모두 $y$축 위에 있으므로 밑변의 길이는 $\\overline{\\text{AC}} = 2 - (-8) = 10$이고,\n높이는 점 $\\text{B}(3, 8)$에서 $y$축까지의 거리인 $3$이다.\n따라서 $\\triangle\\text{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 10 \\times 3 = 15$이다.",
    "imageSize": "large",
    "imageSizeOverride": "tall",
    "imageScale": 100,
    "image": "assets/images/23_풍덕중_1학기_기말_중3_유사2/q20-problem.svg",
    "imageAlt": "파란 포물선의 꼭짓점 A, 주황 포물선의 꼭짓점 B, 녹색 점선과 y축이 만나는 C를 잇는다.",
    "imageCaption": "두 포물선과 직선 y=2",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사2/q20-problem.plan.json",
      "reason": "파란 포물선의 꼭짓점 A, 주황 포물선의 꼭짓점 B, 녹색 점선과 y축이 만나는 C를 잇는다."
    },
    "solutionImage": "assets/images/23_풍덕중_1학기_기말_중3_유사2/q20-solution.svg",
    "solutionImageAlt": "삼각형 ABC의 밑변은 y축 위 선분 AC이다. 점 B에서 y축에 수선을 내린 선분 BH가 높이이고, AC의 길이는 10, BH의 길이는 3이다.",
    "solutionImageCaption": "AC를 밑변으로 보면, 점 B에서 y축에 내린 수선 BH의 길이 3이 높이이다.",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사2/q20-solution.plan.json",
      "reason": "삼각형 ABC의 밑변은 y축 위 선분 AC이다. 점 B에서 y축에 수선을 내린 선분 BH가 높이이고, AC의 길이는 10, BH의 길이는 3이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 꼭짓점과 $y$축 위 한 점이 이루는 삼각형의 밑변과 높이를 구해 넓이를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 식의 꼭짓점 $\\text{A}(0,-8), \\text{B}(3,8)$을 구하고 $y$축 위 선분 $\\text{AC}$를 밑변으로 삼는다.",
    "decisiveStep": "밑변 $\\overline{\\text{AC}}=10$과 높이 $3$을 이용해 $\\frac{1}{2}\\times 10\\times 3 = 15$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_AREA",
      "templateKey": null,
      "why": "두 포물선 꼭짓점 삼각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두이차함수"
          },
          {
            "term": "직선y=2"
          }
        ],
        "goal": [
          {
            "term": "△ABC넓이"
          }
        ],
        "method": [
          {
            "term": "꼭짓점·삼각형넓이"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "이차방정식의 근의 개수 판별",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "근의 개수",
      "근의 공식"
    ],
    "content": "[서술형 1] 이차방정식 $ax^2 + bx + c = 0\\ (a \\ne 0)$의 서로 다른 실근의 개수와 $b^2 - 4ac$의 부호 사이의 관계를 서술하고, 이를 이용하여 다음 두 이차방정식의 서로 다른 실근의 개수를 각각 구하시오. [5점]\n(1) $2x^2 - 3x + 2 = 0$\n(2) $\\dfrac{1}{3}x^2 - 2x + 3 = 0$",
    "choices": [],
    "answer": "부호 관계: $b^2-4ac > 0$이면 $2$개, $b^2-4ac = 0$이면 $1$개(중근), $b^2-4ac < 0$이면 $0$개 / (1) $0$개, (2) $1$개",
    "solution": "이차방정식 $ax^2 + bx + c = 0\\ (a \\ne 0)$의 근은 $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$이므로 근호 안의 식 $b^2 - 4ac$의 부호에 따라 서로 다른 실근의 개수가 정해진다.\n- $b^2 - 4ac > 0$이면 서로 다른 두 근($2$개)을 갖는다.\n- $b^2 - 4ac = 0$이면 중근($1$개)을 갖는다.\n- $b^2 - 4ac < 0$이면 실근이 없다($0$개).\n(1) $2x^2 - 3x + 2 = 0$에서 $(-3)^2 - 4 \\times 2 \\times 2 = 9 - 16 = -7 < 0$이므로 서로 다른 실근의 개수는 $0$개이다.\n(2) $\\dfrac{1}{3}x^2 - 2x + 3 = 0$에서 $(-2)^2 - 4 \\times \\dfrac{1}{3} \\times 3 = 4 - 4 = 0$이므로 서로 다른 실근의 개수는 $1$개(중근)이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식의 근호 안 식 $b^2-4ac$의 부호로 근의 개수를 판별하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$b^2-4ac$의 부호별 근의 개수를 서술하고 두 방정식에 적용한다.",
    "decisiveStep": "두 방정식의 $b^2-4ac$ 값을 정확히 계산해 $0$개와 $1$개를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
      "templateKey": null,
      "why": "근의 개수 판별 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "ax^2+bx+c=0"
          },
          {
            "term": "두이차방정식"
          }
        ],
        "goal": [
          {
            "term": "근의개수관계·개수"
          }
        ],
        "method": [
          {
            "term": "근호안부호판별"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "세 점을 지나는 이차함수의 식 구하기",
    "category": "이차함수",
    "tags": [
      "서술형",
      "이차함수의 식",
      "연립방정식"
    ],
    "content": "[서술형 2] 이차함수 $y = ax^2 + bx + c$의 그래프가 $y$축과 점 $(0, -2)$에서 만나고, 두 점 $(1, 3)$, $(-2, 0)$을 지날 때, 이 이차함수의 식을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$y = 2x^2 + 3x - 2$",
    "solution": "그래프가 점 $(0, -2)$를 지나므로 $c = -2$이다.\n따라서 $y = ax^2 + bx - 2$에 두 점 $(1, 3)$, $(-2, 0)$의 좌표를 각각 대입하면\n- $(1, 3)$ 대입: $a + b - 2 = 3 \\implies a + b = 5$\n- $(-2, 0)$ 대입: $4a - 2b - 2 = 0 \\implies 2a - b = 1$\n두 식을 변끼리 더하면 $3a = 6 \\implies a = 2$\n이를 $a + b = 5$에 대입하면 $b = 3$이다.\n따라서 구하는 이차함수의 식은 $y = 2x^2 + 3x - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$절편으로 $c$를 구한 뒤 두 점을 대입해 연립방정식으로 $a, b$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$c=-2$를 먼저 정하고 두 점을 대입해 $a, b$에 대한 연립일차방정식을 푼다.",
    "decisiveStep": "연립방정식을 풀어 $a=2, b=3$을 구하고 완전한 식을 작성하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "세 점 이차함수식 서술형"
    },
    "crossConceptKeys": [
      "CC_SYSTEM_OF_LINEAR_EQUATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "(0,-2),(1,3),(-2,0)"
          }
        ],
        "goal": [
          {
            "term": "이차함수식"
          }
        ],
        "method": [
          {
            "term": "대입·연립방정식"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형에서 축과 꼭짓점 공식 유도 및 적용",
    "category": "이차함수",
    "tags": [
      "서술형",
      "완전제곱식",
      "축과 꼭짓점"
    ],
    "content": "[서술형 3] 이차함수 $y = ax^2 + bx + c\\ (a \\ne 0)$를 완전제곱식을 이용하여 $y = a(x - p)^2 + q$의 꼴로 변형하고, 이를 이용하여 이차함수 $y = -3x^2 + 12x - 7$의 축의 방정식과 꼭짓점의 좌표를 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "변형: $y = a\\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2 - 4ac}{4a}$ / 축의 방정식: $x = 2$, 꼭짓점: $(2, 5)$",
    "solution": "$y = ax^2 + bx + c$\n$= a\\left(x^2 + \\dfrac{b}{a}x\\right) + c$\n$= a\\left(x^2 + \\dfrac{b}{a}x + \\dfrac{b^2}{4a^2} - \\dfrac{b^2}{4a^2}\\right) + c$\n$= a\\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2}{4a} + c$\n$= a\\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2 - 4ac}{4a}$\n따라서 축의 방정식은 $x = -\\dfrac{b}{2a}$, 꼭짓점의 좌표는 $\\left(-\\dfrac{b}{2a},\\ -\\dfrac{b^2 - 4ac}{4a}\\right)$이다.\n이를 $y = -3x^2 + 12x - 7$ ($a = -3, b = 12, c = -7$)에 적용하면\n축의 방정식은 $x = -\\dfrac{12}{2 \\times (-3)} = 2$이고,\n$x = 2$일 때 $y = -3(2)^2 + 12(2) - 7 = -12 + 24 - 7 = 5$이므로 꼭짓점의 좌표는 $(2, 5)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 이차함수를 완전제곱식으로 변형해 공식을 유도하고 구체적 함수에 적용하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$a$로 묶어 완전제곱식을 만든 뒤 유도된 축 공식을 $y=-3x^2+12x-7$에 적용한다.",
    "decisiveStep": "상수항 정리 $-\\frac{b^2}{4a}+c = -\\frac{b^2-4ac}{4a}$의 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "일반형 공식 유도와 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=ax^2+bx+c"
          },
          {
            "term": "y=-3x^2+12x-7"
          }
        ],
        "goal": [
          {
            "term": "표준형·축·꼭짓점"
          }
        ],
        "method": [
          {
            "term": "완전제곱식유도·대입"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "직접 구한 두 근의 합·곱으로 새 방정식 세우기",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "근의 공식",
      "이차방정식 작성"
    ],
    "content": "[서술형 4] 이차방정식 $x^2 - 6x + 4 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, 근의 공식을 이용하여 $\\alpha + \\beta$와 $\\alpha\\beta$의 값을 각각 구하고, $\\alpha + \\beta$와 $\\alpha\\beta$를 두 근으로 하는 이차방정식 $2x^2 + ax + b = 0$에서 상수 $a, b$에 대하여 $a - b$의 값을 구하는 풀이 과정과 답을 쓰시오. (단, 근과 계수의 관계 공식을 사용하지 말고 직접 두 근을 구하여 계산하시오.) [5점]",
    "choices": [],
    "answer": "$\\alpha + \\beta = 6$, $\\alpha\\beta = 4$, $a - b = -68$",
    "solution": "이차방정식 $x^2 - 6x + 4 = 0$에 근의 공식을 적용하면\n$x = 3 \\pm \\sqrt{3^2 - 4} = 3 \\pm \\sqrt{5}$\n두 근을 $\\alpha = 3 + \\sqrt{5}$, $\\beta = 3 - \\sqrt{5}$라 하면\n$\\alpha + \\beta = (3 + \\sqrt{5}) + (3 - \\sqrt{5}) = 6$\n$\\alpha\\beta = (3 + \\sqrt{5})(3 - \\sqrt{5}) = 9 - 5 = 4$\n$6$과 $4$를 두 근으로 하고 $x^2$의 계수가 $2$인 이차방정식은\n$2(x - 6)(x - 4) = 0$\n$2(x^2 - 10x + 24) = 0$\n$2x^2 - 20x + 48 = 0$\n따라서 $a = -20$, $b = 48$이므로 $a - b = -20 - 48 = -68$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 두 무리수 근을 구해 합과 곱을 직접 계산한 뒤 이를 두 근으로 하는 이차방정식을 세우는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "근의 공식으로 $\\alpha, \\beta$를 구해 합 $6$과 곱 $4$를 얻고 $2(x-6)(x-4)=0$을 전개한다.",
    "decisiveStep": "이차항 계수 $2$를 곱한 뒤 $a=-20, b=48$에서 $a-b=-68$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_CONSTRUCT_FROM_ROOTS",
      "templateKey": null,
      "why": "두 근 합곱과 방정식 작성 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_23_PD_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x^2-6x+4=0"
          },
          {
            "term": "2x^2+ax+b=0"
          }
        ],
        "goal": [
          {
            "term": "α+β,αβ,a-b"
          }
        ],
        "method": [
          {
            "term": "근의공식·방정식작성"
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
