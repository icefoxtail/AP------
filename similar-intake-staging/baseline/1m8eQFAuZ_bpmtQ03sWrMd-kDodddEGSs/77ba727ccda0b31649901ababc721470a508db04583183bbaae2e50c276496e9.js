/* 2022학년도 매산중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "22_매산중_2학기_중간_중3_유사";
window.examDisplayTitle = "22_매산중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "22_매산중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/22_매산중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "subject": "중3",
  "curriculum": "2015",
  "questionCount": 24,
  "totalScore": 100.0,
  "generatedAt": "2026-11-18"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_DEF",
    "category": "이차함수와 그 그래프 > 이차함수의 뜻",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "이차함수의 뜻",
      "이차함수 판별"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은?",
    "choices": [
      "$y = -3x^2$",
      "$y = 2x - 5$",
      "$y = -4x$",
      "$y = \\dfrac{5}{x^2}$",
      "$y = x^3 - 1$"
    ],
    "answer": "①",
    "solution": "$y$가 $x$에 대한 이차함수가 되려면 $y = ax^2 + bx + c$ ($a \\ne 0$) 꼴이어야 한다. ① $y = -3x^2$은 $x$에 대한 이차식이다. ②, ③은 일차함수, ④는 $x^2$이 분모에 있어 다항식이 아니며, ⑤는 삼차함수이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 뜻 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 정의에 따라 식의 차수만 바로 확인한다.",
    "level": "하",
    "primaryMethod": "다섯 식을 y=ax^2+bx+c (a≠0) 꼴과 비교하여 x에 대한 최고차항이 2차인 다항식을 고른다.",
    "decisiveStep": "y=-3x^2만 x^2의 계수가 0이 아닌 이차식이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "주어진 식이 이차함수인지 차수와 다항식 여부로 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "이차함수인 것은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "y = ax^2 + bx + c$ ($a \\ne 0$) 꼴",
            "evidenceType": "NAMED"
          },
          {
            "term": "차수",
            "src": "solution",
            "quote": "이차식이다",
            "evidenceType": "IMPLIED",
            "justification": "x에 대한 다항식의 차수가 2인지 확인함"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "solution",
            "quote": "이차식이다"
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
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_CONTEXT_DEF",
    "category": "이차함수와 그 그래프 > 이차함수의 뜻",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "이차함수의 뜻",
      "이차함수 판별"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은?",
    "choices": [
      "한 변의 길이가 $x\\text{ cm}$인 정삼각형의 둘레의 길이 $y\\text{ cm}$",
      "밑변의 길이가 $x\\text{ cm}$, 높이가 $10\\text{ cm}$인 삼각형의 넓이 $y\\text{ cm}^2$",
      "자동차가 시속 $80\\text{ km}$로 $x$시간 동안 달린 거리 $y\\text{ km}$",
      "$5$점짜리 문제를 $x$개 맞혔을 때의 점수 $y$점",
      "가로의 길이가 $x\\text{ cm}$, 세로의 길이가 $(x+3)\\text{ cm}$인 직사각형의 넓이 $y\\text{ cm}^2$"
    ],
    "answer": "⑤",
    "solution": "각 상황을 $x$와 $y$의 관계식으로 나타내면 다음과 같다. ① $y = 3x$ (일차함수) ② $y = \\dfrac{1}{2} \\times x \\times 10 = 5x$ (일차함수) ③ $y = 80x$ (일차함수) ④ $y = 5x$ (일차함수) ⑤ $y = x(x + 3) = x^2 + 3x$ (이차함수) 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 뜻 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 문장 조건을 관계식으로 변환한 뒤 차수를 구별한다.",
    "level": "하",
    "primaryMethod": "다섯 문장 상황을 각각 y에 관한 식으로 세운 뒤 x에 대한 이차식인 것을 판별한다.",
    "decisiveStep": "직사각형의 넓이 y = x(x+3) = x^2+3x만 이차함수이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "도형·속력 등의 문맥을 식으로 세워 이차함수를 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "이차함수인 것은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "y = x(x + 3) = x^2 + 3x$ (이차함수)",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "일차함수",
            "src": "solution",
            "quote": "y = 3x$ (일차함수)"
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
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_POINT_ON_GRAPH",
    "category": "이차함수와 그 그래프 > 그래프와 식",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "그래프와 식",
      "점의 좌표"
    ],
    "content": "다음 중 이차함수 $y = 3x^2$의 그래프 위의 점은?",
    "choices": [
      "$(1, -3)$",
      "$(1, 3)$",
      "$(2, 6)$",
      "$(2, -12)$",
      "$(3, 9)$"
    ],
    "answer": "②",
    "solution": "각 점의 $x$좌표를 $y = 3x^2$에 대입하면 $x = 1$일 때 $y = 3 \\times 1^2 = 3$ $x = 2$일 때 $y = 3 \\times 2^2 = 12$ $x = 3$일 때 $y = 3 \\times 3^2 = 27$ 따라서 그래프 위의 점은 $(1, 3)$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프와 식 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수식에 x좌표를 대입하여 함숫값만 비교한다.",
    "level": "하",
    "primaryMethod": "보기의 각 x좌표를 y=3x^2에 대입해 함숫값이 y좌표와 일치하는 점을 찾는다.",
    "decisiveStep": "x=1을 대입하면 y=3이므로 (1, 3)만 등식을 만족한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 식",
      "l4": "점의 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_VALUE",
      "templateKey": null,
      "why": "이차함수 식에 점의 좌표를 대입해 그래프 위 여부를 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "그래프 위의 점은?"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "x$좌표를 $y = 3x^2$에 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = 3x^2$"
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
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_BASIC_PROPS",
    "category": "이차함수와 그 그래프 > y=ax²의 그래프",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "y=ax²의 그래프",
      "그래프의 모양"
    ],
    "content": "〈보기〉에서 이차함수 $y = 2x^2$의 그래프의 특징만을 있는 대로 고른 것은?\n\n\n〈보기〉 ㄱ. 아래로 볼록한 포물선이다. ㄴ. $y$축을 축으로 한다. ㄷ. 점 $(1, -2)$를 지난다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$y = 2x^2$의 그래프는 $a = 2 > 0$이므로 아래로 볼록한 포물선이고, $y$축을 축으로 하며 꼭짓점은 $(0, 0)$이다. ㄱ. 아래로 볼록한 포물선이다. (참) ㄴ. $y$축을 축으로 한다. (참) ㄷ. $x = 1$일 때 $y = 2$이므로 점 $(1, -2)$를 지나지 않는다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "polynomial-spike-v1",
        "graphPlan": {
          "family": "polynomial",
          "coefficients": [
            "0",
            "0",
            "2"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -2,
            2
          ],
          "viewport": [
            -2.5,
            2.5,
            -1,
            8
          ],
          "requiredPoints": [
            {
              "id": "O",
              "x": 0,
              "y": 0,
              "label": "O"
            }
          ]
        },
        "caption": "원점을 꼭짓점으로 하고 아래로 볼록한 y=2x^2의 그래프",
        "sourceQid": "Q04"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "polynomial-spike-v1",
        "graphPlan": {
          "family": "polynomial",
          "coefficients": [
            "0",
            "0",
            "2"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -2,
            2
          ],
          "viewport": [
            -2.5,
            2.5,
            -1,
            8
          ],
          "requiredPoints": [
            {
              "id": "O",
              "x": 0,
              "y": 0,
              "label": "O"
            }
          ]
        },
        "caption": "원점을 꼭짓점으로 하고 아래로 볼록한 y=2x^2의 그래프",
        "sourceQid": "Q04"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본형 그래프의 여러 성질을 보기별로 검증해 조합을 고른다.",
    "level": "중",
    "primaryMethod": "y=2x^2의 이차항 계수 부호(2>0), 대칭축(y축), 함숫값(x=1일 때 y=2)으로 보기의 참·거짓을 판정한다.",
    "decisiveStep": "ㄱ, ㄴ은 참이고 x=1일 때 y=2≠-2이므로 ㄷ은 거짓이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 모양"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "이차함수 기본형의 볼록성·축·지나는 점을 보기에서 고르는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "특징만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "포물선",
            "src": "solution",
            "quote": "아래로 볼록한 포물선",
            "evidenceType": "NAMED"
          },
          {
            "term": "축",
            "src": "solution",
            "quote": "$y$축을 축으로 하며",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = 2x^2$"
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
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_X_AXIS_SYM",
    "category": "이차함수와 그 그래프 > y=ax²의 그래프",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "y=ax²의 그래프",
      "그래프의 모양"
    ],
    "content": "다음 중 이차함수 $y = -\\dfrac{3}{7}x^2$의 그래프와 $x$축에 서로 대칭인 그래프를 나타내는 이차함수의 식은?",
    "choices": [
      "$y = \\dfrac{3}{7}x^2$",
      "$y = -\\dfrac{3}{7}x^2$",
      "$y = \\dfrac{7}{3}x^2$",
      "$y = -\\dfrac{7}{3}x^2$",
      "$y = 3x^2$"
    ],
    "answer": "①",
    "solution": "$x$축에 대하여 대칭인 그래프의 식은 $y$ 대신 $-y$를 대입하여 구한다. $$-y = -\\frac{3}{7}x^2 \\implies y = \\frac{3}{7}x^2$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y=ax²의 그래프 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 대칭 변환으로 이차항 계수의 부호만 반전한다.",
    "level": "하",
    "primaryMethod": "x축 대칭이동 시 y 대신 -y를 대입해 이차항 계수의 부호를 반대로 바꾼다.",
    "decisiveStep": "-y = -(3/7)x^2으로부터 y = (3/7)x^2을 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 모양"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": null,
      "why": "이차함수 y=ax^2 그래프의 x축 대칭이동 식을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수의 식은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "대칭인 그래프의 식은 $y$ 대신 $-y$를 대입",
            "evidenceType": "IMPLIED",
            "justification": "x축 대칭이동 규칙 적용"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = -\\dfrac{3}{7}x^2$"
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
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_WIDTH_COEFF",
    "category": "이차함수와 그 그래프 > y=ax²의 그래프",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "y=ax²의 그래프",
      "그래프의 모양"
    ],
    "content": "아래 그림에서 실선은 이차함수 $y = 2x^2$의 그래프이고, 점선은 이차함수 $y = ax^2$의 그래프이다. 두 그래프는 모두 원점을 꼭짓점으로 하고 아래로 볼록하다. 점선 그래프가 실선 그래프보다 폭이 좁을 때, 상수 $a$의 값으로 알맞은 것은?",
    "choices": [
      "$-3$",
      "$-1$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{2}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "두 그래프가 모두 아래로 볼록하므로 $a > 0$이다. 이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 클수록 폭이 좁아지므로, $y = 2x^2$보다 폭이 좁으려면 $$|a| > 2$$ $a > 0$이므로 $a > 2$이다. 보기 중 $a > 2$를 만족하는 수는 $3$뿐이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "piecewise-polynomial-spike-v1",
        "graphPlan": {
          "family": "piecewise-polynomial",
          "pieces": [
            {
              "coefficients": [
                "0",
                "0",
                "2"
              ]
            }
          ],
          "referenceCurves": [
            {
              "id": "g",
              "coefficients": [
                "0",
                "0",
                "3"
              ]
            }
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -2,
            2
          ],
          "viewport": [
            -2.5,
            2.5,
            -1,
            8
          ]
        },
        "caption": "원점을 꼭짓점으로 하고 아래로 볼록한 y=2x^2과 폭이 더 좁은 y=ax^2의 그래프",
        "sourceQid": "Q06"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "piecewise-polynomial-spike-v1",
        "graphPlan": {
          "family": "piecewise-polynomial",
          "pieces": [
            {
              "coefficients": [
                "0",
                "0",
                "2"
              ]
            }
          ],
          "referenceCurves": [
            {
              "id": "g",
              "coefficients": [
                "0",
                "0",
                "3"
              ]
            }
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -2,
            2
          ],
          "viewport": [
            -2.5,
            2.5,
            -1,
            8
          ]
        },
        "caption": "원점을 꼭짓점으로 하고 아래로 볼록한 y=2x^2과 폭이 더 좁은 y=ax^2의 그래프",
        "sourceQid": "Q06"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수의 부호와 절댓값 크기 조건을 동시에 만족하는 값을 찾는다.",
    "level": "중",
    "primaryMethod": "아래로 볼록 조건(a>0)과 폭이 더 좁은 조건(|a|>2)을 연립해 a>2인 보기를 고른다.",
    "decisiveStep": "a>0이고 |a|>2이므로 a>2인 3이 유일한 해이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 모양"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "볼록성과 그래프 폭 비교로 이차항 계수의 범위를 판정하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $a$의 값으로 알맞은 것은?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|a|$의 값이 클수록 폭이 좁아지므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = 2x^2$"
          },
          {
            "term": "포물선",
            "src": "stem",
            "quote": "아래로 볼록하다"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "solution",
            "quote": "a > 0$이므로"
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
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_PYTH_RIGHT_ANGLE",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 17$, $\\overline{\\mathrm{AC}} = 15$, $\\overline{\\mathrm{BC}} = 8$일 때, $\\tan A$의 값은?",
    "choices": [
      "$\\dfrac{8}{17}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{15}{17}$",
      "$\\dfrac{15}{8}$",
      "$\\dfrac{17}{15}$"
    ],
    "answer": "②",
    "solution": "$17^2 = 289$, $15^2 + 8^2 = 225 + 64 = 289$이므로 피타고라스 정리의 역에 의해 $\\angle C = 90^\\circ$이고 빗변은 $\\overline{\\mathrm{AB}} = 17$이다. 따라서 $\\angle A$의 대변은 $\\overline{\\mathrm{BC}} = 8$, 이웃한 변은 $\\overline{\\mathrm{AC}} = 15$이므로 $$\\tan A = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\frac{8}{15}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 15,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 8
            }
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "CA",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "17"
            },
            {
              "from": "A",
              "to": "C",
              "label": "15"
            },
            {
              "from": "B",
              "to": "C",
              "label": "8"
            }
          ]
        },
        "caption": "세 변의 길이가 17, 15, 8인 직각삼각형 ABC",
        "sourceQid": "Q07"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 15,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 8
            }
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "CA",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "17"
            },
            {
              "from": "A",
              "to": "C",
              "label": "15"
            },
            {
              "from": "B",
              "to": "C",
              "label": "8"
            }
          ]
        },
        "caption": "세 변의 길이가 17, 15, 8인 직각삼각형 ABC",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 길이에서 직각 위치를 먼저 판별한 후 탄젠트 정의를 적용한다.",
    "level": "하",
    "primaryMethod": "17^2=15^2+8^2으로 ∠C=90°임을 먼저 확인하고, ∠A의 대변 BC=8과 이웃변 AC=15로 tan A를 구한다.",
    "decisiveStep": "빗변 AB=17, 직각 ∠C=90°임을 확인해 tan A = 8/15를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "세 변의 길이가 주어진 직각삼각형에서 직각을 판별한 뒤 탄젠트를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "$\\tan A$의 값은?"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\tan A = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}}",
            "evidenceType": "IMPLIED",
            "justification": "탄젠트 정의 적용"
          }
        ],
        "given": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\mathrm{AB}} = 17"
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
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SPECIAL_SUM",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "다음을 옳게 계산한 값은? $$\\cos 60^\\circ + \\sin 60^\\circ$$",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1+\\sqrt{2}}{2}$",
      "$\\dfrac{1+\\sqrt{3}}{2}$",
      "$\\dfrac{\\sqrt{2}+\\sqrt{3}}{2}$",
      "$1+\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "$\\cos 60^\\circ = \\dfrac{1}{2}$, $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$이므로 $$\\cos 60^\\circ + \\sin 60^\\circ = \\frac{1}{2} + \\frac{\\sqrt{3}}{2} = \\frac{1 + \\sqrt{3}}{2}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특수각의 삼각비 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각의 삼각비 값을 바로 대입하여 덧셈한다.",
    "level": "하",
    "primaryMethod": "특수각 60도의 코사인값 1/2과 사인값 √3/2을 대입하여 통분해 더한다.",
    "decisiveStep": "1/2 + √3/2 = (1+√3)/2로 계산된다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE",
      "why": "특수각 삼각비 두 값을 대입해 더하는 기본 계산 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "solution",
            "quote": "\\frac{1}{2} + \\frac{\\sqrt{3}}{2}"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\cos 60^\\circ = \\dfrac{1}{2}$, $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}",
            "evidenceType": "IMPLIED",
            "justification": "60도 특수각 삼각비 값 대입"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\cos 60^\\circ + \\sin 60^\\circ"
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
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_QUADRANT_PYTH",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\sin 53^\\circ$의 값은? (단, $0.60$, $0.80$은 어림한 값이다.)",
    "choices": [
      "$0$",
      "$0.53$",
      "$0.60$",
      "$0.80$",
      "$1$"
    ],
    "answer": "④",
    "solution": "사분원의 반지름의 길이가 $1$이므로 직각삼각형 $\\mathrm{OAB}$에서 빗변 $\\overline{\\mathrm{OA}} = 1$이다. 그림에서 $\\cos 53^\\circ = \\overline{\\mathrm{OB}} = 0.60$이므로 피타고라스 정리에 의해 $$\\sin 53^\\circ = \\overline{\\mathrm{AB}} = \\sqrt{1^2 - 0.60^2} = \\sqrt{0.64} = 0.80$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5,
              "y": 0
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5
            }
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 5,
              "deg": 53
            }
          },
          {
            "id": "OD_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "O",
              "D"
            ]
          },
          {
            "id": "B",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "A",
              "OD_line"
            ]
          },
          {
            "id": "OA",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "A"
            ]
          },
          {
            "id": "OD",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "D"
            ]
          },
          {
            "id": "OE",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "E"
            ]
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "O",
              "radius": 5,
              "startDeg": 0,
              "endDeg": 90
            }
          ],
          "rightAngles": [
            {
              "vertex": "B",
              "ray1": "A",
              "ray2": "O"
            }
          ],
          "angleArcs": [
            {
              "vertex": "O",
              "ray1": "D",
              "ray2": "A",
              "label": "53°"
            }
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "B",
              "label": "0.60"
            }
          ]
        },
        "caption": "반지름이 1인 사분원에서 중심각 53도와 밑변 길이 0.60",
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5,
              "y": 0
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5
            }
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 5,
              "deg": 53
            }
          },
          {
            "id": "OD_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "O",
              "D"
            ]
          },
          {
            "id": "B",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "A",
              "OD_line"
            ]
          },
          {
            "id": "OA",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "A"
            ]
          },
          {
            "id": "OD",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "D"
            ]
          },
          {
            "id": "OE",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "E"
            ]
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "O",
              "radius": 5,
              "startDeg": 0,
              "endDeg": 90
            }
          ],
          "rightAngles": [
            {
              "vertex": "B",
              "ray1": "A",
              "ray2": "O"
            }
          ],
          "angleArcs": [
            {
              "vertex": "O",
              "ray1": "D",
              "ray2": "A",
              "label": "53°"
            }
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "B",
              "label": "0.60"
            }
          ]
        },
        "caption": "반지름이 1인 사분원에서 중심각 53도와 밑변 길이 0.60",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원에서 빗변 1과 밑변 길이를 읽어 피타고라스 정리로 사인값을 계산한다.",
    "level": "중",
    "primaryMethod": "반지름이 1인 사분원에서 밑변 OB=0.60과 빗변 OA=1에 피타고라스 정리를 적용해 높이 AB=sin 53°를 구한다.",
    "decisiveStep": "√(1^2 - 0.60^2) = √0.64 = 0.80을 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "반지름 1인 사분원에서 한 직각변의 어림값으로 다른 삼각비를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "$\\sin 53^\\circ$의 값은?"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "\\sqrt{1^2 - 0.60^2} = \\sqrt{0.64} = 0.80",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형에서 피타고라스 정리로 높이를 구함"
          }
        ],
        "given": [
          {
            "term": "사분원",
            "src": "stem",
            "quote": "반지름의 길이가 $1$인 사분원"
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
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_TABLE_READ",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "$x = \\cos 75^\\circ$, $y = \\tan 72^\\circ$일 때, 다음 삼각비의 표를 이용하여 $x + y$의 값을 구하면?\n\n\n$$\\begin{array}{|c|c|c|c|} \\\\ hline \\\\ text{각도} & \\\\ text{사인}(\\sin) & \\\\ text{코사인}(\\cos) & \\\\ text{탄젠트}(\\tan) \\ \\\\ hline 72^\\circ & 0.9511 & 0.3090 & 3.0777 \\ \\\\ hline 73^\\circ & 0.9563 & 0.2924 & 3.2709 \\ \\\\ hline 74^\\circ & 0.9613 & 0.2756 & 3.4874 \\ \\\\ hline 75^\\circ & 0.9659 & 0.2588 & 3.7321 \\ \\\\ hline \\end{array}$$",
    "choices": [
      "$3.3365$",
      "$3.5297$",
      "$3.7964$",
      "$4.0288$",
      "$4.0411$"
    ],
    "answer": "①",
    "solution": "삼각비의 표에서 $x = \\cos 75^\\circ = 0.2588$, $\\ y = \\tan 72^\\circ = 3.0777$ 따라서 $$x + y = 0.2588 + 3.0777 = 3.3365$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각비의 뜻 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 삼각비 표에서 두 값을 그대로 읽어 더한다.",
    "level": "하",
    "primaryMethod": "삼각비의 표에서 cos 75°=0.2588과 tan 72°=3.0777을 찾아 소수 덧셈을 수행한다.",
    "decisiveStep": "0.2588 + 3.0777 = 3.3365를 정확히 읽고 더한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "삼각비의 표에서 두 값을 읽어 합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x + y$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "삼각비의 표에서",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "삼각비의 표를 이용하여"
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
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SIDE_FROM_TAN",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "직각삼각형의 변"
    ],
    "content": "오른쪽 그림과 같이 $\\angle\\mathrm{B} = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 4\\text{ cm}$이다. $\\tan A = \\dfrac{7}{4}$일 때, $\\overline{\\mathrm{AC}}$의 길이는?",
    "choices": [
      "$5\\text{ cm}$",
      "$\\sqrt{33}\\text{ cm}$",
      "$\\sqrt{65}\\text{ cm}$",
      "$9\\text{ cm}$",
      "$11\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "$\\angle B = 90^\\circ$이므로 $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\dfrac{7}{4}$이다. $\\overline{\\mathrm{AB}} = 4$이므로 $\\overline{\\mathrm{BC}} = 7\\text{ cm}$이다. 피타고라스 정리에 의해 $$\\overline{\\mathrm{AC}} = \\sqrt{4^2 + 7^2} = \\sqrt{16 + 49} = \\sqrt{65}\\text{ cm}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 7
            }
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "CA",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "4"
            }
          ]
        },
        "caption": "각 B가 직각이고 밑변 AB의 길이가 4인 직각삼각형 ABC",
        "sourceQid": "Q11"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 7
            }
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "CA",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "4"
            }
          ]
        },
        "caption": "각 B가 직각이고 밑변 AB의 길이가 4인 직각삼각형 ABC",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 비로 나머지 직각변을 구한 뒤 피타고라스 정리를 적용한다.",
    "level": "중",
    "primaryMethod": "tan A = BC/AB = 7/4로부터 BC=7을 구한 뒤 피타고라스 정리로 빗변 AC를 계산한다.",
    "decisiveStep": "BC=7을 구하고 √(4^2+7^2)=√65를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "직각삼각형의 변"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "한 변과 탄젠트 값으로 다른 변과 빗변을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{AC}}$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}}",
            "evidenceType": "IMPLIED",
            "justification": "탄젠트 정의로 대변 BC의 길이를 구함"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "\\sqrt{4^2 + 7^2} = \\sqrt{16 + 49} = \\sqrt{65}",
            "evidenceType": "IMPLIED",
            "justification": "피타고라스 정리로 빗변 계산"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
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
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_30_60_AREA",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "직각삼각형의 변"
    ],
    "content": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle C = 90^\\circ$, $\\angle A = 30^\\circ$, $\\overline{\\mathrm{BC}} = 8\\text{ cm}$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$16\\sqrt{3}\\text{ cm}^2$",
      "$24\\sqrt{3}\\text{ cm}^2$",
      "$32\\text{ cm}^2$",
      "$32\\sqrt{3}\\text{ cm}^2$",
      "$64\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "④",
    "solution": "$\\angle C = 90^\\circ$, $\\angle A = 30^\\circ$인 직각삼각형에서 $\\overline{\\mathrm{BC}} = 8$이므로 $$\\overline{\\mathrm{AC}} = \\frac{8}{\\tan 30^\\circ} = 8\\sqrt{3}\\text{ cm}$$ 따라서 삼각형 $\\mathrm{ABC}$의 넓이는 $$\\frac{1}{2} \\times 8 \\times 8\\sqrt{3} = 32\\sqrt{3}\\text{ cm}^2$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각비와 길이 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "30도 특수각 비로 밑변 길이를 구한 뒤 삼각형 넓이를 계산한다.",
    "level": "하",
    "primaryMethod": "30도 직각삼각형에서 AC = 8/tan 30° = 8√3을 구한 뒤 직각삼각형 넓이를 계산한다.",
    "decisiveStep": "AC = 8√3으로부터 넓이 (1/2)×8×8√3 = 32√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "직각삼각형의 변"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "특수각 직각삼각형의 한 변에서 다른 변을 구해 넓이를 계산하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{ABC}$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\frac{8}{\\tan 30^\\circ} = 8\\sqrt{3}",
            "evidenceType": "IMPLIED",
            "justification": "30도 탄젠트로 직각변 AC 길이를 구함"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{1}{2} \\times 8 \\times 8\\sqrt{3}",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형 넓이 공식 적용"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle A = 30^\\circ"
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
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_TWO_RIGHT_TRIS",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "각을 이용한 길이"
    ],
    "content": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle A = 90^\\circ$, $\\angle\\mathrm{ACB} = 45^\\circ$, $\\overline{\\mathrm{BC}} = 12\\text{ cm}$이다. 직각삼각형 $\\mathrm{BCD}$에서 $\\angle C = 90^\\circ$, $\\angle\\mathrm{DBC} = 30^\\circ$이다. $x = \\overline{\\mathrm{AB}}$, $y = \\overline{\\mathrm{CD}}$일 때, $xy$의 값은?",
    "choices": [
      "$18\\sqrt{2}$",
      "$24\\sqrt{6}$",
      "$36\\sqrt{3}$",
      "$48\\sqrt{2}$",
      "$48\\sqrt{6}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 빗변 $\\overline{\\mathrm{BC}} = 12$, $\\angle\\mathrm{ACB} = 45^\\circ$이므로 $$x = \\overline{\\mathrm{AB}} = 12\\sin 45^\\circ = 12 \\times \\frac{\\sqrt{2}}{2} = 6\\sqrt{2}$$ 직각삼각형 $\\mathrm{BCD}$에서 $\\angle C = 90^\\circ$, $\\angle\\mathrm{DBC} = 30^\\circ$이므로 $$y = \\overline{\\mathrm{CD}} = 12\\tan 30^\\circ = 12 \\times \\frac{\\sqrt{3}}{3} = 4\\sqrt{3}$$ 따라서 $$xy = 6\\sqrt{2} \\times 4\\sqrt{3} = 24\\sqrt{6}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각비와 길이 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직각삼각형에서 각각 특수각 삼각비로 변 길이를 구해 곱한다.",
    "level": "중",
    "primaryMethod": "45도 직각삼각형 ABC에서 x=12sin 45°를 구하고, 30도 직각삼각형 BCD에서 y=12tan 30°를 구해 곱한다.",
    "decisiveStep": "x=6√2, y=4√3으로부터 xy=24√6을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "각을 이용한 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE",
      "why": "공통 변 BC를 공유하는 두 특수각 직각삼각형에서 두 변의 곱을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$xy$의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "12\\sin 45^\\circ = 12 \\times \\frac{\\sqrt{2}}{2} = 6\\sqrt{2}",
            "evidenceType": "IMPLIED",
            "justification": "45도 및 30도 특수각 삼각비로 두 변 길이를 각각 구함"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle\\mathrm{ACB} = 45^\\circ"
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
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_SLOPE_TABLE",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "높이·거리"
    ],
    "content": "건축에서 지붕의 경사의 정도를 나타내는 것을 물매라고 한다. 오른쪽 그림과 같은 건축물의 지붕의 물매는 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 25$, $\\overline{\\mathrm{BC}} = 8$임을 이용하여 $\\dfrac{8}{25}$와 같이 나타낸다. 이때 아래 표를 이용하여 $x$의 값을 구하면?\n\n\n$$\\begin{array}{|c|c|c|c|} \\\\ hline \\\\ text{각도} & \\\\ text{사인}(\\sin) & \\\\ text{코사인}(\\cos) & \\\\ text{탄젠트}(\\tan) \\ \\\\ hline 16^\\circ & 0.27 & 0.96 & 0.28 \\ \\\\ hline 17^\\circ & 0.29 & 0.95 & 0.30 \\ \\\\ hline 18^\\circ & 0.30 & 0.95 & 0.32 \\ \\\\ hline 19^\\circ & 0.32 & 0.94 & 0.34 \\ \\\\ hline 20^\\circ & 0.34 & 0.93 & 0.36 \\ \\\\ hline \\end{array}$$",
    "choices": [
      "$16$",
      "$17$",
      "$18$",
      "$19$",
      "$20$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 물매는 밑변에 대한 높이의 비이므로 $$\\tan x^\\circ = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\frac{8}{25} = 0.32$$ 표에서 탄젠트의 값이 $0.32$인 각도는 $18^\\circ$이므로 $x = 18$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10,
              "y": 3.2
            }
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "CA",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A"
            }
          ],
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "B",
              "ray2": "C",
              "label": "x°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "25"
            },
            {
              "from": "B",
              "to": "C",
              "label": "8"
            }
          ]
        },
        "caption": "밑변 25, 높이 8, 경사각 x도인 지붕 직각삼각형 ABC",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10,
              "y": 3.2
            }
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "CA",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A"
            }
          ],
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "B",
              "ray2": "C",
              "label": "x°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "25"
            },
            {
              "from": "B",
              "to": "C",
              "label": "8"
            }
          ]
        },
        "caption": "밑변 25, 높이 8, 경사각 x도인 지붕 직각삼각형 ABC",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 물매 정의를 탄젠트로 바꾸어 표에서 각도를 읽는다.",
    "level": "하",
    "primaryMethod": "지붕의 물매 8/25 = 0.32가 tan x°임을 파악하고 삼각비 표에서 tan 값이 0.32인 각도를 찾는다.",
    "decisiveStep": "tan x° = 8/25 = 0.32에 해당하는 각도 18°를 표에서 읽는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "높이·거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "경사 비(물매)를 탄젠트 값으로 해석해 삼각비 표에서 각도를 찾는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "$x$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\tan x^\\circ = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\frac{8}{25} = 0.32",
            "evidenceType": "IMPLIED",
            "justification": "높이/밑변 비를 탄젠트로 대응시키고 표에서 각도를 찾음"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "각",
            "src": "solution",
            "quote": "각도는 $18^\\circ$이므로"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": "건축물 지붕의 물매"
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_QUADRANT_TRAP_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "다각형의 길이·넓이"
    ],
    "content": "오른쪽 그림과 같이 점 $\\mathrm{O}$를 중심으로 하고 반지름의 길이가 $4$인 사분원에서 $\\angle\\mathrm{AOB} = 60^\\circ$이다. $\\overline{\\mathrm{AC}} \\perp \\overline{\\mathrm{OB}}$, $\\overline{\\mathrm{DB}} \\perp \\overline{\\mathrm{OB}}$일 때, 사각형 $\\mathrm{ACBD}$의 넓이는? (단, 세 점 $\\mathrm{O, A, D}$는 한 직선 위에 있다.)",
    "choices": [
      "$3\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$8\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "반지름의 길이가 $4$이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = 4$이다. 직각삼각형 $\\mathrm{OCA}$에서 $\\angle\\mathrm{AOB} = 60^\\circ$이므로 $$\\overline{\\mathrm{OC}} = 4\\cos 60^\\circ = 2, \\quad \\overline{\\mathrm{AC}} = 4\\sin 60^\\circ = 2\\sqrt{3}$$ 따라서 $\\overline{\\mathrm{CB}} = \\overline{\\mathrm{OB}} - \\overline{\\mathrm{OC}} = 4 - 2 = 2$이다. 또한 직각삼각형 $\\mathrm{OBD}$에서 $$\\overline{\\mathrm{BD}} = 4\\tan 60^\\circ = 4\\sqrt{3}$$ 사각형 $\\mathrm{ACBD}$는 $\\overline{\\mathrm{AC}} \\parallel \\overline{\\mathrm{BD}}$인 사다리꼴이므로 넓이는 $$\\frac{1}{2} \\times (2\\sqrt{3} + 4\\sqrt{3}) \\times 2 = 6\\sqrt{3}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 0
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 4,
              "deg": 60
            }
          },
          {
            "id": "OB_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "O",
              "B"
            ]
          },
          {
            "id": "C",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "A",
              "OB_line"
            ]
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 6.928
            }
          },
          {
            "id": "OD",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "D"
            ]
          },
          {
            "id": "OB",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "B"
            ]
          },
          {
            "id": "OE",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "E"
            ]
          },
          {
            "id": "AC",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "C"
            ]
          },
          {
            "id": "BD",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "D"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "O",
              "radius": 4,
              "startDeg": 0,
              "endDeg": 90
            }
          ],
          "rightAngles": [
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "O"
            },
            {
              "vertex": "B",
              "ray1": "D",
              "ray2": "O"
            }
          ],
          "angleArcs": [
            {
              "vertex": "O",
              "ray1": "B",
              "ray2": "A",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "B",
              "label": "4"
            }
          ]
        },
        "caption": "반지름이 4이고 중심각 60도인 사분원 O 위의 사다리꼴 ACBD",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 0
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 4,
              "deg": 60
            }
          },
          {
            "id": "OB_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "O",
              "B"
            ]
          },
          {
            "id": "C",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "A",
              "OB_line"
            ]
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 6.928
            }
          },
          {
            "id": "OD",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "D"
            ]
          },
          {
            "id": "OB",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "B"
            ]
          },
          {
            "id": "OE",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "E"
            ]
          },
          {
            "id": "AC",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "C"
            ]
          },
          {
            "id": "BD",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "D"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "O",
              "radius": 4,
              "startDeg": 0,
              "endDeg": 90
            }
          ],
          "rightAngles": [
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "O"
            },
            {
              "vertex": "B",
              "ray1": "D",
              "ray2": "O"
            }
          ],
          "angleArcs": [
            {
              "vertex": "O",
              "ray1": "B",
              "ray2": "A",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "B",
              "label": "4"
            }
          ]
        },
        "caption": "반지름이 4이고 중심각 60도인 사분원 O 위의 사다리꼴 ACBD",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin, cos, tan 세 값을 모두 이용해 사다리꼴의 세 치수를 구해야 한다.",
    "level": "중",
    "primaryMethod": "반지름 4와 중심각 60도의 삼각비로 AC, OC, BD를 구해 사다리꼴 ACBD의 넓이를 계산한다.",
    "decisiveStep": "AC=2√3, BD=4√3, 높이 CB=2를 구해 사다리꼴 넓이 6√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "사분원 내 두 직각삼각형에서 삼각비로 사다리꼴의 윗변·아랫변·높이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 $\\mathrm{ACBD}$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "4\\cos 60^\\circ = 2",
            "evidenceType": "IMPLIED",
            "justification": "60도 삼각비로 OC, AC, BD를 각각 구함"
          },
          {
            "term": "사다리꼴",
            "src": "solution",
            "quote": "사다리꼴이므로 넓이는",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "사분원",
            "src": "stem",
            "quote": "반지름의 길이가 $4$인 사분원"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle\\mathrm{AOB} = 60^\\circ"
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
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_Y_SHIFT_POINT",
    "category": "이차함수와 그 그래프 > 그래프와 식",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "그래프와 식",
      "계수 결정"
    ],
    "content": "이차함수 $y = -8x^2 + 5$의 그래프를 $y$축의 방향으로 $k$만큼 평행이동한 그래프가 점 $\\left(\\dfrac{1}{2}, 8\\right)$을 지날 때, $k$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$y = -8x^2 + 5$의 그래프를 $y$축의 방향으로 $k$만큼 평행이동한 식은 $$y = -8x^2 + 5 + k$$ 이 그래프가 점 $\\left(\\dfrac{1}{2}, 8\\right)$을 지나므로 대입하면 $$8 = -8 \\times \\left(\\frac{1}{2}\\right)^2 + 5 + k = -2 + 5 + k = 3 + k$$ 따라서 $k = 5$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프와 식 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축 평행이동한 식을 쓰고 한 점의 좌표를 바로 대입한다.",
    "level": "하",
    "primaryMethod": "y축 방향으로 k만큼 평행이동한 식 y=-8x^2+5+k에 점 (1/2, 8)을 대입해 k를 구한다.",
    "decisiveStep": "8 = -2 + 5 + k에서 k = 5를 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 식",
      "l4": "계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "y축 평행이동 식에 한 점을 대입해 이동량을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "평행이동한 식은",
            "evidenceType": "NAMED"
          },
          {
            "term": "대입",
            "src": "solution",
            "quote": "지나므로 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = -8x^2 + 5$"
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
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_X_SHIFT_PROPS",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "평행이동"
    ],
    "content": "다음 중 이차함수 $y = 2x^2$의 그래프를 $x$축의 방향으로 $-5$만큼 평행이동한 그래프에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "꼭짓점의 좌표는 $(5, 0)$이다.",
      "축의 방정식은 $x = -5$이다.",
      "아래로 볼록한 포물선이다.",
      "점 $(-3, 8)$을 지난다.",
      "$x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "①",
    "solution": "$y = 2x^2$의 그래프를 $x$축의 방향으로 $-5$만큼 평행이동한 그래프의 식은 $y = 2(x + 5)^2$이다. ① 꼭짓점의 좌표는 $(5, 0)$이 아니라 $(-5, 0)$이다. (거짓) ② 축의 방정식은 $x = -5$이다. (참) ③ 이차항의 계수가 $2 > 0$이므로 아래로 볼록한 포물선이다. (참) ④ $x = -3$일 때 $y = 2(-3 + 5)^2 = 8$이므로 점 $(-3, 8)$을 지난다. (참) ⑤ $x > 0$은 축 $x = -5$의 오른쪽이므로 $x$가 증가하면 $y$도 증가한다. (참) 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점형 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식을 세운 뒤 꼭짓점, 축, 점 대입, 증감 구간을 모두 검증한다.",
    "level": "중",
    "primaryMethod": "y=2(x+5)^2의 표준형을 세워 꼭짓점 (-5,0), 축 x=-5, 대입점, 증가 구간을 판별한다.",
    "decisiveStep": "꼭짓점은 (-5, 0)이므로 (5, 0)이라 한 ①이 거짓이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "x축 평행이동한 이차함수의 꼭짓점·축·지나는 점·증감을 판별하는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "평행이동한 그래프의 식은 $y = 2(x + 5)^2$",
            "evidenceType": "NAMED"
          },
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점의 좌표는 $(5, 0)$이 아니라 $(-5, 0)$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = 2x^2$"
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
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_VERTEX_POINT",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "꼭짓점·축"
    ],
    "content": "이차함수 $y = a(x-p)^2 + q$의 그래프의 꼭짓점은 $(3, 8)$이고, 그래프는 점 $(1, 0)$을 지난다. $apq$의 값은?",
    "choices": [
      "$-72$",
      "$-48$",
      "$-24$",
      "$24$",
      "$48$"
    ],
    "answer": "②",
    "solution": "꼭짓점의 좌표가 $(3, 8)$이므로 $p = 3$, $q = 8$이고 식은 $$y = a(x - 3)^2 + 8$$ 점 $(1, 0)$을 대입하면 $$0 = a(1 - 3)^2 + 8 = 4a + 8 \\implies a = -2$$ 따라서 $apq = (-2) \\times 3 \\times 8 = -48$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점형 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에 꼭짓점을 넣고 지나는 한 점을 대입해 미지 계수를 구한다.",
    "level": "하",
    "primaryMethod": "꼭짓점 (3,8)을 표준형에 대입해 p=3, q=8을 정하고 점 (1,0)을 대입해 a를 구한 뒤 곱한다.",
    "decisiveStep": "0 = 4a + 8에서 a = -2를 얻어 apq = -48을 계산한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "꼭짓점·축"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "꼭짓점과 지나는 한 점으로 표준형 계수를 구해 곱을 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$apq$의 값은?"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점의 좌표가 $(3, 8)$이므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $(1, 0)$을 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = a(x-p)^2 + q$"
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
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_REVERSE_SHIFT",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 그래프와 계수",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "그래프와 계수",
      "조건으로 식 구하기"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 그래프는 꼭짓점의 좌표가 $(1, -2)$이고 점 $(3, 10)$을 지난다. $a + b - c$의 값은? (단, $a, b, c$는 상수이다.)",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "③",
    "solution": "평행이동한 그래프의 식을 $y = g(x)$라 하면 꼭짓점이 $(1, -2)$이므로 $$g(x) = a(x - 1)^2 - 2$$ 점 $(3, 10)$을 지나므로 대입하면 $$10 = a(3 - 1)^2 - 2 = 4a - 2 \\implies a = 3$$ 원래 이차함수 $y = ax^2 + bx + c$는 $y = g(x)$를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $+4$만큼 거꾸로 평행이동한 것이므로 꼭짓점은 $(1 - 3, -2 + 4) = (-2, 2)$이다. 따라서 $$y = 3(x + 2)^2 + 2 = 3(x^2 + 4x + 4) + 2 = 3x^2 + 12x + 14$$ 그러므로 $a = 3$, $b = 12$, $c = 14$이고 $$a + b - c = 3 + 12 - 14 = 1$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프와 계수 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이동 후 식 결정, 역평행이동으로 원래 꼭짓점 복원, 일반형 전개까지 다단계로 진행한다.",
    "level": "상",
    "primaryMethod": "이동 후 그래프 g(x)=a(x-1)^2-2에서 a=3을 구한 뒤, 꼭짓점을 역평행이동해 (-2,2)를 얻고 전개해 a, b, c를 구한다.",
    "decisiveStep": "원래 그래프의 꼭짓점 (-2, 2)로부터 y = 3(x+2)^2+2 = 3x^2+12x+14를 구해 a+b-c=1을 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "그래프와 계수",
      "l4": "조건으로 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동된 그래프의 꼭짓점과 지나는 점으로부터 원래 일반형 식을 복원하는 문항"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$a + b - c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "거꾸로 평행이동한 것이므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점은 $(1 - 3, -2 + 4) = (-2, 2)$",
            "evidenceType": "NAMED"
          },
          {
            "term": "대입",
            "src": "solution",
            "quote": "지나므로 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = ax^2 + bx + c$"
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
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_MUTUAL_VERTEX",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 그래프와 계수",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "그래프와 계수",
      "조건으로 식 구하기"
    ],
    "content": "오른쪽 그림과 같이 두 이차함수 $y = (x+1)^2$, $y = a(x-p)^2 + q$의 그래프가 서로의 꼭짓점을 지난다. $y = a(x-p)^2 + q$의 그래프의 꼭짓점을 $\\mathrm{A}$, 점 $\\mathrm{A}$에서 $x$축과 평행한 직선을 그어 $y = (x+1)^2$의 그래프와 만나는 점을 $\\mathrm{B}$라 할 때, $\\overline{\\mathrm{AB}} = 6$이다. 상수 $a, p, q$에 대하여 $a + p + q$의 값은? (단, $p < -1$)",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y = (x + 1)^2$의 꼭짓점은 $(-1, 0)$이고, 축은 직선 $x = -1$이다. 꼭짓점 $\\mathrm{A}(p, q)$가 $y = (x + 1)^2$ 위에 있으므로 $$q = (p + 1)^2$$ 또한 점 $(-1, 0)$이 $y = a(x - p)^2 + q$ 위에 있으므로 $$0 = a(-1 - p)^2 + q = a(p + 1)^2 + (p + 1)^2 = (a + 1)(p + 1)^2$$ $p < -1$이므로 $p + 1 \\ne 0$이고, 따라서 $a = -1$이다. 한편 $y = (x + 1)^2$의 그래프는 직선 $x = -1$에 대하여 대칭이므로, 점 $\\mathrm{A}(p, q)$와 같은 높이의 점 $\\mathrm{B}$의 $x$좌표는 $-2 - p$이다. $\\overline{\\mathrm{AB}} = 6$이므로 $$(-2 - p) - p = 6 \\implies -2 - 2p = 6 \\implies p = -4$$ 따라서 $q = (-4 + 1)^2 = 9$이므로 $$a + p + q = -1 + (-4) + 9 = 4$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "piecewise-polynomial-spike-v1",
        "graphPlan": {
          "family": "piecewise-polynomial",
          "pieces": [
            {
              "coefficients": [
                "1",
                "2",
                "1"
              ]
            }
          ],
          "referenceCurves": [
            {
              "id": "g",
              "coefficients": [
                "-7",
                "-8",
                "-1"
              ]
            }
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -7,
            3
          ],
          "viewport": [
            -7.5,
            3.5,
            -3,
            12
          ],
          "overlays": {
            "points": [
              {
                "id": "A",
                "x": "-4",
                "y": "9"
              },
              {
                "id": "B",
                "x": "2",
                "y": "9"
              }
            ],
            "segments": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          }
        },
        "caption": "서로의 꼭짓점을 지나는 두 포물선 y=(x+1)^2과 y=-(x+4)^2+9 및 수평선분 AB",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "piecewise-polynomial-spike-v1",
        "graphPlan": {
          "family": "piecewise-polynomial",
          "pieces": [
            {
              "coefficients": [
                "1",
                "2",
                "1"
              ]
            }
          ],
          "referenceCurves": [
            {
              "id": "g",
              "coefficients": [
                "-7",
                "-8",
                "-1"
              ]
            }
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -7,
            3
          ],
          "viewport": [
            -7.5,
            3.5,
            -3,
            12
          ],
          "overlays": {
            "points": [
              {
                "id": "A",
                "x": "-4",
                "y": "9"
              },
              {
                "id": "B",
                "x": "2",
                "y": "9"
              }
            ],
            "segments": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          }
        },
        "caption": "서로의 꼭짓점을 지나는 두 포물선 y=(x+1)^2과 y=-(x+4)^2+9 및 수평선분 AB",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상호 꼭짓점 통과 조건으로 이차항 계수를 소거해 결정하고 대칭성으로 좌표를 구한다.",
    "level": "상",
    "primaryMethod": "두 포물선이 서로의 꼭짓점을 지나는 조건으로 a=-1을 구하고, 축 x=-1 대칭성과 AB=6으로 p, q를 결정한다.",
    "decisiveStep": "(a+1)(p+1)^2=0에서 a=-1, (-2-p)-p=6에서 p=-4를 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "그래프와 계수",
      "l4": "조건으로 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "서로의 꼭짓점을 지나는 두 포물선과 대칭 선분 길이 조건으로 계수를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SYNTHESIS",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a + p + q$의 값은?"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점 $\\mathrm{A}(p, q)$가 $y = (x + 1)^2$ 위에 있으므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "축",
            "src": "solution",
            "quote": "직선 $x = -1$에 대하여 대칭이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $y = (x+1)^2$, $y = a(x-p)^2 + q$"
          },
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\mathrm{AB}} = 6"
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
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_TIERED_VERTEX",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "꼭짓점·축"
    ],
    "content": "【서답형 1】 [서술형] 다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.\n\n\n【수준별 1-①】 (4점) 꼭짓점의 좌표가 $(4, -3)$이고 점 $(5, 2)$를 지나는 그래프를 나타내는 이차함수의 식을 $y = a(x-p)^2 + q$의 꼴로 나타내는 풀이 과정과 답을 쓰시오.\n\n\n【수준별 1-②】 (5점) 이차함수 $y = 2(x-p)^2 + q$의 그래프가 직선 $x = 3$을 축으로 하고, 이차함수 $y = -(x+2)^2 + 7$의 그래프와 $y$축에서 만날 때, 상수 $p, q$에 대하여 $p + q$의 값을 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "①: $y = 5(x-4)^2 - 3$; ②: $p + q = -12$",
    "solution": "【수준별 1-①】 꼭짓점의 좌표가 $(4, -3)$이므로 구하는 이차함수의 식을 $y = a(x - 4)^2 - 3$이라 하자. 점 $(5, 2)$를 대입하면 $$2 = a(5 - 4)^2 - 3 \\implies a = 5$$ 따라서 구하는 이차함수의 식은 $y = 5(x - 4)^2 - 3$이다.\n\n\n【수준별 1-②】 축의 방정식이 $x = 3$이므로 $p = 3$이다. 두 그래프가 $y$축에서 만나므로 $x = 0$일 때의 함숫값이 서로 같다. $y = -(x + 2)^2 + 7$에 $x = 0$을 대입하면 $y = -(0 + 2)^2 + 7 = 3$이다. $y = 2(x - 3)^2 + q$에 $(0, 3)$을 대입하면 $$3 = 2(0 - 3)^2 + q = 18 + q \\implies q = -15$$ 따라서 $p + q = 3 + (-15) = -12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점형 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에 꼭짓점/축과 지나는 점(y절편)을 대입해 계수를 결정한다.",
    "level": "중",
    "primaryMethod": "①은 꼭짓점형에 한 점을 대입해 a를 구하고, ②는 축 x=3과 y절편 일치 조건으로 p, q를 구한다.",
    "decisiveStep": "①은 2=a-3에서 a=5, ②는 y절편 3=18+q에서 q=-15를 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "꼭짓점·축"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "꼭짓점·축·y절편 조건으로 표준형 이차함수 식과 계수를 구하는 수준별 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q21",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수의 식을"
          },
          {
            "term": "합",
            "src": "stem",
            "quote": "$p + q$의 값을"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "꼭짓점의 좌표가 $(4, -3)$"
          },
          {
            "term": "축",
            "src": "stem",
            "quote": "직선 $x = 3$을 축으로 하고"
          },
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $(5, 2)$를 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = 2(x-p)^2 + q$"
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
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_THREE_PTS_AREA",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 그래프와 계수",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "그래프와 계수",
      "조건으로 식 구하기"
    ],
    "content": "【서답형 2】 [서술형] 다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.\n\n\n【수준별 2-①】 (4점) $y$절편이 $-4$이고, 두 점 $(1, -1)$, $(2, -6)$을 지나는 이차함수의 그래프의 식을 $y = ax^2 + bx + c$의 꼴로 나타내는 풀이 과정과 답을 쓰시오.\n\n\n【수준별 2-②】 (5점) 꼭짓점 $\\mathrm{A}$의 $x$좌표가 $-2$인 이차함수의 그래프가 $x$축과 점 $\\mathrm{B}(-6, 0)$, $y$축과 점 $\\mathrm{C}(0, 6)$에서 만날 때, 사각형 $\\mathrm{ABOC}$의 넓이를 구하는 풀이 과정과 답을 쓰시오. (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [],
    "answer": "①: $y = -4x^2 + 7x - 4$; ②: $30$",
    "solution": "【수준별 2-①】 $y$절편이 $-4$이므로 $c = -4$이다. $y = ax^2 + bx - 4$에 두 점 $(1, -1)$, $(2, -6)$을 각각 대입하면 $$a + b - 4 = -1 \\implies a + b = 3$$ $$4a + 2b - 4 = -6 \\implies 2a + b = -1$$ 두 식을 연립하여 빼면 $a = -4$, $b = 7$이다. 따라서 구하는 식은 $y = -4x^2 + 7x - 4$이다.\n\n\n【수준별 2-②】 축이 $x = -2$이고 한 $x$절편이 $-6$이므로 대칭성에 의해 다른 $x$절편은 $2$이다. 따라서 이차함수의 식을 $y = a(x + 6)(x - 2)$라 두고 점 $\\mathrm{C}(0, 6)$을 대입하면 $$6 = a(6)(-2) = -12a \\implies a = -\\frac{1}{2}$$ 꼭짓점 $\\mathrm{A}$의 $y$좌표는 $x = -2$일 때 $y = -\\dfrac{1}{2}(4)(-4) = 8$이므로 $\\mathrm{A}(-2, 8)$이다. 사각형 $\\mathrm{ABOC}$를 대각선 $\\mathrm{AO}$로 두 삼각형 $\\triangle\\mathrm{ABO}$와 $\\triangle\\mathrm{AOC}$로 나누면 $$\\triangle\\mathrm{ABO} = \\frac{1}{2} \\times 6 \\times 8 = 24, \\quad \\triangle\\mathrm{AOC} = \\frac{1}{2} \\times 6 \\times 2 = 6$$ 따라서 사각형 $\\mathrm{ABOC}$의 넓이는 $24 + 6 = 30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프와 계수 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭성으로 식을 복원하고 꼭짓점을 구한 뒤 사각형을 두 삼각형으로 분할해 넓이를 구한다.",
    "level": "상",
    "primaryMethod": "①은 세 점을 대입해 연립방정식으로 a,b,c를 구하고, ②는 축 대칭으로 다른 x절편을 찾아 식을 세운 뒤 사각형 넓이를 분할 계산한다.",
    "decisiveStep": "①은 a=-4, b=7을 얻고, ②는 A(-2,8)을 구해 △ABO+△AOC=24+6=30을 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "그래프와 계수",
      "l4": "조건으로 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "세 점 또는 축·절편 조건으로 이차함수 식을 결정하고 좌표 넓이를 구하는 수준별 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_SYMMETRIC_INTERCEPT_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q22",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "그래프의 식을"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 $\\mathrm{ABOC}$의 넓이를"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "두 식을 연립하여 빼면",
            "evidenceType": "IMPLIED",
            "justification": "두 점을 대입한 연립일차방정식 풀이"
          },
          {
            "term": "대각선",
            "src": "solution",
            "quote": "대각선 $\\mathrm{AO}$로 두 삼각형",
            "evidenceType": "IMPLIED",
            "justification": "사각형을 대각선으로 두 삼각형으로 분할하여 넓이 합산"
          }
        ],
        "given": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$y$절편이 $-4$"
          },
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "꼭짓점 $\\mathrm{A}$의 $x$좌표가 $-2$"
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
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_SQUARE_PYRAMID",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "피타고라스 결합"
    ],
    "content": "【서답형 3】 [서술형] 다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.\n\n\n【수준별 3-①】 (4점) $30^\\circ$, $45^\\circ$, $60^\\circ$의 삼각비의 값을 구하여 다음 표의 빈칸을 채우시오.\n\n\n$$\\begin{array}{|c|c|c|c|} \\\\ hline \\\\ text{삼각비}\\backslash A & 30^\\circ & 45^\\circ & 60^\\circ \\ \\\\ hline \\\\ sin A & & & \\ \\\\ hline \\\\ cos A & & & \\ \\\\ hline \\\\ tan A & & & \\ \\\\ hline \\end{array}$$\n\n\n【수준별 3-②】 (5점) 오른쪽 그림과 같이 밑면이 정사각형이고, 옆면이 정삼각형인 사각뿔 $\\mathrm{A-BCDE}$의 한 모서리의 길이가 $8\\text{ cm}$이다. $\\overline{\\mathrm{CD}}$, $\\overline{\\mathrm{BE}}$의 중점을 각각 $\\mathrm{M}, \\mathrm{N}$이라 하고 $\\angle\\mathrm{AMN} = x^\\circ$라 할 때, $\\tan x^\\circ$의 값을 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "①: 표 참조; ②: $\\sqrt{2}$",
    "solution": "【수준별 3-①】 $\\sin 30^\\circ = \\dfrac{1}{2}$, $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$ $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$, $\\cos 60^\\circ = \\dfrac{1}{2}$ $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$, $\\tan 45^\\circ = 1$, $\\tan 60^\\circ = \\sqrt{3}$\n\n\n【수준별 3-②】 밑면인 정사각형 $\\mathrm{BCDE}$의 두 대각선의 교점을 $\\mathrm{O}$라 하면 점 $\\mathrm{O}$는 꼭짓점 $\\mathrm{A}$에서 밑면에 내린 수선의 발이다. 정사각형의 대각선의 길이는 $8\\sqrt{2}\\text{ cm}$이므로 $\\overline{\\mathrm{OC}} = 4\\sqrt{2}\\text{ cm}$이다. 직각삼각형 $\\mathrm{AOC}$에서 피타고라스 정리에 의해 $$\\overline{\\mathrm{AO}} = \\sqrt{8^2 - (4\\sqrt{2})^2} = \\sqrt{64 - 32} = 4\\sqrt{2}\\text{ cm}$$ 점 $\\mathrm{M}, \\mathrm{N}$은 마주 보는 변 $\\mathrm{CD}, \\mathrm{BE}$의 중점이므로 $\\mathrm{M, O, N}$은 한 직선 위에 있고 $\\overline{\\mathrm{OM}} = \\dfrac{8}{2} = 4\\text{ cm}$이다. 직각삼각형 $\\mathrm{AOM}$에서 $\\angle\\mathrm{AOM} = 90^\\circ$이므로 $$\\tan x^\\circ = \\tan(\\angle\\mathrm{AMO}) = \\frac{\\overline{\\mathrm{AO}}}{\\overline{\\mathrm{OM}}} = \\frac{4\\sqrt{2}}{4} = \\sqrt{2}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "solid-figure-v1",
        "solidPlan": {
          "kind": "SQUARE_PYRAMID",
          "baseSide": 8,
          "edgeLength": 8,
          "labels": {
            "apex": "A",
            "base": [
              "B",
              "C",
              "D",
              "E"
            ]
          }
        },
        "caption": "밑면이 정사각형이고 모든 모서리의 길이가 8인 정사각뿔 A-BCDE",
        "sourceQid": "Q23"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "solid-figure-v1",
        "solidPlan": {
          "kind": "SQUARE_PYRAMID",
          "baseSide": 8,
          "edgeLength": 8,
          "labels": {
            "apex": "A",
            "base": [
              "B",
              "C",
              "D",
              "E"
            ]
          }
        },
        "caption": "밑면이 정사각형이고 모든 모서리의 길이가 8인 정사각뿔 A-BCDE",
        "sourceQid": "Q23"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "입체도형 정사각뿔에서 단면 직각삼각형 AOM을 찾아 피타고라스 정리와 삼각비를 결합한다.",
    "level": "상",
    "primaryMethod": "①은 특수각 표를 작성하고, ②는 정사각뿔의 높이 AO=4√2와 변 중점까지의 거리 OM=4를 구해 tan x=AO/OM을 계산한다.",
    "decisiveStep": "AO = √(8^2-(4√2)^2) = 4√2와 OM=4로부터 tan x° = √2를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "피타고라스 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "정사각뿔의 높이와 밑면 중심 거리를 피타고라스 정리로 구해 탄젠트를 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q23",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "$\\tan x^\\circ$의 값을"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{AOC}$에서 피타고라스 정리에 의해",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\frac{\\overline{\\mathrm{AO}}}{\\overline{\\mathrm{OM}}} = \\frac{4\\sqrt{2}}{4} = \\sqrt{2}",
            "evidenceType": "IMPLIED",
            "justification": "단면 직각삼각형 AOM에서 탄젠트 정의 적용"
          }
        ],
        "given": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "밑면이 정사각형"
          },
          {
            "term": "정삼각형",
            "src": "stem",
            "quote": "옆면이 정삼각형"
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
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_SIMILAR_ISOSCELES_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "삼각형의 높이·넓이"
    ],
    "content": "【서답형 4】 [서술형] 다음 두 수준별 문항 중 하나를 선택하여 풀이 과정과 답을 쓰시오.\n\n\n【수준별 4-①】 (4점) 직각삼각형 $\\mathrm{ABC}$에서 $\\angle B = 90^\\circ$, $\\overline{\\mathrm{AC}} = 18\\text{ cm}$, $\\angle A = 30^\\circ$이다. 점 $\\mathrm{D}$는 선분 $\\mathrm{BC}$ 위에 있고 $\\overline{\\mathrm{CD}} = 5\\text{ cm}$일 때, 삼각형 $\\mathrm{ABD}$의 넓이를 구하시오.\n\n\n【수준별 4-②】 (5점) 다음 그림과 같이 닮음비가 $1 : 2$인 두 이등변삼각형 $\\mathrm{ABC}$, $\\mathrm{DCE}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이고 $\\angle\\mathrm{ABC} = 30^\\circ$, $\\overline{\\mathrm{AB}} = 6$이다. $\\overline{\\mathrm{AC}}$와 $\\overline{\\mathrm{BD}}$의 교점을 $\\mathrm{F}$라 할 때, $\\triangle\\mathrm{FCD}$의 넓이를 구하시오. (단, 세 점 $\\mathrm{B, C, E}$는 한 직선 위의 점이다.)",
    "choices": [],
    "answer": "①: $18\\sqrt{3}\\text{ cm}^2$; ②: $12\\sqrt{3}$",
    "solution": "【수준별 4-①】 직각삼각형 $\\mathrm{ABC}$에서 $\\angle A = 30^\\circ$, $\\overline{\\mathrm{AC}} = 18$이므로 $$\\overline{\\mathrm{BC}} = 18\\sin 30^\\circ = 9\\text{ cm}, \\quad \\overline{\\mathrm{AB}} = 18\\cos 30^\\circ = 9\\sqrt{3}\\text{ cm}$$ $\\overline{\\mathrm{CD}} = 5\\text{ cm}$이므로 $\\overline{\\mathrm{BD}} = 9 - 5 = 4\\text{ cm}$이다. 따라서 $\\triangle\\mathrm{ABD}$의 넓이는 $$\\frac{1}{2} \\times 9\\sqrt{3} \\times 4 = 18\\sqrt{3}\\text{ cm}^2$$\n\n\n【수준별 4-②】 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 6$, $\\angle\\mathrm{ABC} = 30^\\circ$이므로 밑변의 길이는 $$\\overline{\\mathrm{BC}} = 2 \\times 6\\cos 30^\\circ = 6\\sqrt{3}$$ 닮음비가 $1 : 2$이므로 $\\overline{\\mathrm{CD}} = 12$, $\\angle\\mathrm{DCE} = 30^\\circ$이고, 점 $\\mathrm{D}$에서 직선 $\\mathrm{BE}$에 내린 높이는 $12\\sin 30^\\circ = 6$이다. 따라서 $\\triangle\\mathrm{BCD}$의 넓이는 $$\\frac{1}{2} \\times 6\\sqrt{3} \\times 6 = 18\\sqrt{3}$$ 또한 동위각 $\\angle\\mathrm{ACB} = \\angle\\mathrm{DEC} = 30^\\circ$이므로 $\\overline{\\mathrm{AC}} \\parallel \\overline{\\mathrm{DE}}$이다. 따라서 $\\triangle\\mathrm{BFC} \\sim \\triangle\\mathrm{BDE}$ (AA 닮음)이고 닮음비는 $\\overline{\\mathrm{BC}} : \\overline{\\mathrm{BE}} = 1 : 3$이므로 $\\overline{\\mathrm{BF}} : \\overline{\\mathrm{FD}} = 1 : 2$이다. 그러므로 $\\triangle\\mathrm{FCD}$의 넓이는 $$\\triangle\\mathrm{BCD} \\times \\frac{2}{3} = 18\\sqrt{3} \\times \\frac{2}{3} = 12\\sqrt{3}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5.196,
              "y": 0
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 15.588,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 2.598,
              "y": 1.5
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10.392,
              "y": 3
            }
          },
          {
            "id": "AC_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "A",
              "C"
            ]
          },
          {
            "id": "BD_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "B",
              "D"
            ]
          },
          {
            "id": "F",
            "op": "INTERSECTION",
            "inputs": [
              "AC_line",
              "BD_line"
            ]
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "AC",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "C"
            ]
          },
          {
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "D"
            ]
          },
          {
            "id": "DE",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "E"
            ]
          },
          {
            "id": "CE",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "E"
            ]
          },
          {
            "id": "BD",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "D"
            ]
          }
        ],
        "planeMarks": {
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "30°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "6"
            }
          ]
        },
        "caption": "닮음비가 1:2인 두 이등변삼각형 ABC와 DCE, 그리고 AC와 BD의 교점 F",
        "sourceQid": "Q24"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5.196,
              "y": 0
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 15.588,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 2.598,
              "y": 1.5
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10.392,
              "y": 3
            }
          },
          {
            "id": "AC_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "A",
              "C"
            ]
          },
          {
            "id": "BD_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "B",
              "D"
            ]
          },
          {
            "id": "F",
            "op": "INTERSECTION",
            "inputs": [
              "AC_line",
              "BD_line"
            ]
          },
          {
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "AC",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "C"
            ]
          },
          {
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "D"
            ]
          },
          {
            "id": "DE",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "E"
            ]
          },
          {
            "id": "CE",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "E"
            ]
          },
          {
            "id": "BD",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "D"
            ]
          }
        ],
        "planeMarks": {
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "30°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "6"
            }
          ]
        },
        "caption": "닮음비가 1:2인 두 이등변삼각형 ABC와 DCE, 그리고 AC와 BD의 교점 F",
        "sourceQid": "Q24"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "②에서 삼각비로 밑변과 높이를 구한 뒤 평행선 닮음비 BF:FD=1:2를 결합해 넓이를 분할한다.",
    "level": "상",
    "primaryMethod": "①은 30도 삼각비로 AB, BD를 구해 넓이를 계산하고, ②는 닮은 두 이등변삼각형에서 AC∥DE 평행선 닮음비 BF:FD=1:2로 △FCD 넓이를 구한다.",
    "decisiveStep": "②에서 AC∥DE이므로 △BFC∽△BDE에서 BF:FD=1:2가 되어 △FCD=(2/3)△BCD=12√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 높이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "특수각 이등변삼각형의 닮음과 평행선 선분 비로 삼각형 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산중_2학기_중간_중3_유사_Q24",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{ABD}$의 넓이를"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "18\\sin 30^\\circ = 9",
            "evidenceType": "IMPLIED",
            "justification": "30도 삼각비로 삼각형의 변과 높이를 구함"
          },
          {
            "term": "닮음",
            "src": "solution",
            "quote": "\\triangle\\mathrm{BFC} \\sim \\triangle\\mathrm{BDE}$ (AA 닮음)",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "두 이등변삼각형 $\\mathrm{ABC}$, $\\mathrm{DCE}$"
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
