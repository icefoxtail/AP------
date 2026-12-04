/* 2022학년도 신흥중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "22_신흥중_2학기_중간_중3_유사";
window.examDisplayTitle = "22_신흥중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "22_신흥중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/22_신흥중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "subject": "중3",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-18"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "M3_QUAD_FUNC_BASIC_SIGN_WIDTH",
    "category": "이차함수와 그 그래프 > y=ax²의 그래프",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "y=ax²의 그래프",
      "그래프의 모양"
    ],
    "content": "다음 중에서 이차함수 $y = -3x^2$의 그래프에 대한 설명으로 옳지 않은 것은? (정답 2개)",
    "choices": [
      "$y$축을 축으로 한다.",
      "꼭짓점의 좌표는 $(0, 0)$이다.",
      "아래로 볼록하다.",
      "이차함수 $y = -x^2$의 그래프보다 폭이 넓다.",
      "이차함수 $y = 3x^2$의 그래프와 $x$축에 대하여 대칭이다."
    ],
    "answer": "③, ④",
    "solution": "$y = -3x^2$은 이차항의 계수 $a = -3 < 0$이므로 위로 볼록하고, 축은 $y$축, 꼭짓점은 $(0, 0)$이다. 따라서 ③ '아래로 볼록하다'는 틀렸다. 또한 $|-3| > |-1|$이므로 $y = -3x^2$의 그래프는 $y = -x^2$의 그래프보다 폭이 좁다. 따라서 ④ '폭이 넓다'도 틀렸다. ⑤ $y = 3x^2$의 그래프와 $x$축에 대하여 대칭이므로 옳다. 그러므로 정답은 ③, ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y=ax²의 그래프 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본형 이차함수의 다섯 성질을 판별해 옳지 않은 두 보기를 모두 찾아야 한다.",
    "level": "중",
    "primaryMethod": "y=-3x^2의 계수 부호(-3<0)로 볼록성을, 절댓값(|-3|>|-1|)로 폭을, y=3x^2와의 관계를 대칭성으로 판별한다.",
    "decisiveStep": "계수가 음수이므로 위로 볼록하고 |-3|>|-1|이므로 폭이 좁아 ③, ④가 거짓이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 모양"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "y=ax^2의 볼록성·축·꼭짓점·폭·대칭 성질 중 틀린 두 개를 고르는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q01",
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
            "term": "절댓값",
            "src": "solution",
            "quote": "|-3| > |-1|$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차항 계수의 절댓값 비교로 그래프 폭을 판정함"
          },
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "x$축에 대하여 대칭",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = -3x^2$"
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
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_Y_SHIFT_COEFF",
    "category": "이차함수와 그 그래프 > 그래프와 식",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "그래프와 식",
      "계수 결정"
    ],
    "content": "이차함수 $y = ax^2$의 그래프를 $y$축의 방향으로 $4$만큼 평행이동하면 점 $(1, -7)$을 지날 때, 수 $a$의 값은?",
    "choices": [
      "$-11$",
      "$-10$",
      "$-9$",
      "$-3$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$y = ax^2$의 그래프를 $y$축의 방향으로 $4$만큼 평행이동한 식은 $$y = ax^2 + 4$$ 이 그래프가 점 $(1, -7)$을 지나므로 대입하면 $$-7 = a \\cdot 1^2 + 4 \\implies a = -11$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "평행이동 식을 세우고 한 점의 좌표를 바로 대입한다.",
    "level": "하",
    "primaryMethod": "y축 방향으로 4만큼 평행이동한 식 y=ax^2+4에 점 (1, -7)을 대입하여 a를 구한다.",
    "decisiveStep": "-7 = a + 4에서 a = -11을 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 식",
      "l4": "계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "y축 평행이동 식에 한 점을 대입해 이차항 계수를 결정하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "수 $a$의 값은?"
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
            "quote": "이차함수 $y = ax^2$"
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
    "conceptClusterKey": "M3_QUAD_FUNC_GRAPH_MATCH",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "꼭짓점·축"
    ],
    "content": "다음 중 이차함수 $y = \\dfrac{1}{3}(x-3)^2 - 1$의 그래프는?",
    "choices": [
      "꼭짓점이 $(-3, -1)$이고 $y$절편이 $2$이며 아래로 볼록한 포물선",
      "꼭짓점이 $(3, -1)$이고 $y$절편이 $2$이며 아래로 볼록한 포물선",
      "꼭짓점이 $(3, 1)$이고 $y$절편이 $4$이며 아래로 볼록한 포물선",
      "꼭짓점이 $(3, -1)$이고 $y$절편이 $-4$이며 위로 볼록한 포물선",
      "꼭짓점이 $(-3, 1)$이고 $y$절편이 $-2$이며 위로 볼록한 포물선"
    ],
    "answer": "②",
    "solution": "$y = \\dfrac{1}{3}(x - 3)^2 - 1$의 그래프는 이차항의 계수 $\\dfrac{1}{3} > 0$이므로 아래로 볼록하고, 꼭짓점의 좌표는 $(3, -1)$이다. 또한 $x = 0$을 대입하면 $$y = \\frac{1}{3}(0 - 3)^2 - 1 = 3 - 1 = 2$$ 이므로 $y$절편은 $2$이다. 따라서 알맞은 그래프는 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "polynomial-spike-v1",
        "graphPlan": {
          "family": "polynomial",
          "coefficients": [
            "2",
            "-2",
            "1/3"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -1,
            7
          ],
          "viewport": [
            -2,
            8,
            -2,
            6
          ],
          "requiredPoints": [
            {
              "id": "V",
              "x": 3,
              "y": -1,
              "label": "(3,-1)"
            },
            {
              "id": "Y",
              "x": 0,
              "y": 2,
              "label": "2"
            }
          ]
        },
        "caption": "꼭짓점이 (3, -1)이고 y절편이 2이며 아래로 볼록한 y=1/3(x-3)^2-1의 그래프",
        "sourceQid": "Q03"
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
            "2",
            "-2",
            "1/3"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -1,
            7
          ],
          "viewport": [
            -2,
            8,
            -2,
            6
          ],
          "requiredPoints": [
            {
              "id": "V",
              "x": 3,
              "y": -1,
              "label": "(3,-1)"
            },
            {
              "id": "Y",
              "x": 0,
              "y": 2,
              "label": "2"
            }
          ]
        },
        "caption": "꼭짓점이 (3, -1)이고 y절편이 2이며 아래로 볼록한 y=1/3(x-3)^2-1의 그래프",
        "sourceQid": "Q03"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에서 꼭짓점과 볼록성을 읽고 y절편을 계산해 그래프를 대응시킨다.",
    "level": "하",
    "primaryMethod": "표준형 y=(1/3)(x-3)^2-1에서 볼록성(1/3>0), 꼭짓점(3,-1), y절편(x=0일 때 2)을 읽어 그래프를 고른다.",
    "decisiveStep": "꼭짓점 (3,-1), 아래로 볼록, y절편 2 조건을 모두 만족하는 것은 ②이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "꼭짓점·축"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "표준형 이차함수 식에 대응하는 그래프 개형을 찾는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "의 그래프는?"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점의 좌표는 $(3, -1)$",
            "evidenceType": "NAMED"
          },
          {
            "term": "절편",
            "src": "solution",
            "quote": "y$절편은 $2$이다",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = \\dfrac{1}{3}(x-3)^2 - 1$"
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
    "conceptClusterKey": "M3_QUAD_FUNC_SHIFT_APQ",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "꼭짓점·축"
    ],
    "content": "이차함수 $y = a(x+p)^2 + q$의 그래프가 다음 그림과 같을 때, 세 수 $a, p, q$의 값에 대하여 $apq$의 값은?",
    "choices": [
      "$-\\dfrac{19}{2}$",
      "$-\\dfrac{17}{2}$",
      "$-\\dfrac{15}{2}$",
      "$\\dfrac{15}{2}$",
      "$\\dfrac{19}{2}$"
    ],
    "answer": "③",
    "solution": "그림에서 꼭짓점의 좌표가 $(-2, -5)$이므로 $$y = a(x + 2)^2 - 5$$ 따라서 $p = 2$, $q = -5$이다. 그래프가 점 $(0, -2)$를 지나므로 대입하면 $$-2 = a(0 + 2)^2 - 5 = 4a - 5 \\implies 4a = 3 \\implies a = \\frac{3}{4}$$ 그러므로 $$apq = \\frac{3}{4} \\times 2 \\times (-5) = -\\frac{15}{2}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "polynomial-spike-v1",
        "graphPlan": {
          "family": "polynomial",
          "coefficients": [
            "-2",
            "3",
            "3/4"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -6,
            2
          ],
          "viewport": [
            -6.5,
            2.5,
            -6,
            4
          ],
          "requiredPoints": [
            {
              "id": "V",
              "x": -2,
              "y": -5,
              "label": "(-2,-5)"
            },
            {
              "id": "Y",
              "x": 0,
              "y": -2,
              "label": "-2"
            }
          ]
        },
        "caption": "꼭짓점이 (-2, -5)이고 y절편이 -2인 이차함수 y=a(x+p)^2+q의 그래프",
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
            "-2",
            "3",
            "3/4"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -6,
            2
          ],
          "viewport": [
            -6.5,
            2.5,
            -6,
            4
          ],
          "requiredPoints": [
            {
              "id": "V",
              "x": -2,
              "y": -5,
              "label": "(-2,-5)"
            },
            {
              "id": "Y",
              "x": 0,
              "y": -2,
              "label": "-2"
            }
          ]
        },
        "caption": "꼭짓점이 (-2, -5)이고 y절편이 -2인 이차함수 y=a(x+p)^2+q의 그래프",
        "sourceQid": "Q04"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=a(x+p)^2+q의 부호에 주의해 p, q를 읽고 y절편 대입으로 a를 구한다.",
    "level": "중",
    "primaryMethod": "그래프의 꼭짓점 (-2,-5)에서 p=2, q=-5를 정하고, y절편 (0,-2)를 대입해 a=3/4를 구한 뒤 곱한다.",
    "decisiveStep": "-2 = 4a - 5에서 a = 3/4을 얻어 apq = -15/2를 계산한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "꼭짓점·축"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "그래프에서 꼭짓점과 y절편을 읽어 표준형 계수 a, p, q의 곱을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q04",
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
            "quote": "꼭짓점의 좌표가 $(-2, -5)$이므로",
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
            "quote": "이차함수 $y = a(x+p)^2 + q$"
          },
          {
            "term": "절편",
            "src": "solution",
            "quote": "(0, -2)$를 지나므로",
            "evidenceType": "IMPLIED",
            "justification": "그래프의 y절편 좌표를 읽음"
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
    "conceptClusterKey": "M3_QUAD_FUNC_X_SHIFT_AXIS",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "평행이동"
    ],
    "content": "이차함수 $y = -3(x+2)^2$의 그래프는 이차함수 $y = -3x^2$의 그래프를 $x$축의 방향으로 $a$만큼 평행이동한 것이고, 축의 방정식은 $x = b$이다. 이때 $a + b$의 값은?",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$y = -3(x + 2)^2 = -3(x - (-2))^2$이므로 $y = -3x^2$의 그래프를 $x$축의 방향으로 $-2$만큼 평행이동한 것이다. 따라서 $a = -2$이다. 또한 축의 방정식은 $x = -2$이므로 $b = -2$이다. 그러므로 $a + b = -2 + (-2) = -4$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점형 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 식에서 평행이동량과 축의 방정식을 바로 읽는다.",
    "level": "하",
    "primaryMethod": "y=-3(x+2)^2에서 x축 방향 평행이동량 a=-2와 축의 방정식 b=-2를 각각 읽어 더한다.",
    "decisiveStep": "(x+2)^2 꼴의 평행이동량 a=-2와 축 b=-2를 합해 -4를 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "표준형 식에서 x축 평행이동량과 축의 방정식을 구해 합을 계산하는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a + b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "$x$축의 방향으로 $a$만큼 평행이동"
          },
          {
            "term": "축",
            "src": "stem",
            "quote": "축의 방정식은 $x = b$"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = -3(x+2)^2$"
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
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_ABC_SIGNS",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 그래프와 계수",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "그래프와 계수",
      "그래프 위치"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 아래 그림과 같을 때, 수 $a, b, c$의 부호는?",
    "choices": [
      "$a > 0,\\ b > 0,\\ c > 0$",
      "$a > 0,\\ b < 0,\\ c > 0$",
      "$a < 0,\\ b < 0,\\ c > 0$",
      "$a < 0,\\ b > 0,\\ c > 0$",
      "$a < 0,\\ b > 0,\\ c < 0$"
    ],
    "answer": "④",
    "solution": "그래프가 위로 볼록하므로 $a < 0$이다. 꼭짓점이 $y$축의 오른쪽에 있으므로 축의 방정식 $x = -\\dfrac{b}{2a} > 0$이다. $a < 0$이므로 $-b$와 $2a$의 부호가 같아야 하므로 $-b < 0$, 즉 $b > 0$이다. 또한 $y$축과의 교점이 $x$축보다 위쪽에 있으므로 $c > 0$이다. 따라서 $a < 0$, $b > 0$, $c > 0$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "polynomial-spike-v1",
        "graphPlan": {
          "family": "polynomial",
          "coefficients": [
            "2",
            "2",
            "-1"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -2,
            4
          ],
          "viewport": [
            -2.5,
            4.5,
            -2,
            4
          ],
          "requiredPoints": [
            {
              "id": "Y",
              "x": 0,
              "y": 2,
              "label": ""
            }
          ]
        },
        "caption": "위로 볼록하고 축이 y축 오른쪽에 있으며 y절편이 양수인 포물선",
        "sourceQid": "Q06"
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
            "2",
            "2",
            "-1"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -2,
            4
          ],
          "viewport": [
            -2.5,
            4.5,
            -2,
            4
          ],
          "requiredPoints": [
            {
              "id": "Y",
              "x": 0,
              "y": 2,
              "label": ""
            }
          ]
        },
        "caption": "위로 볼록하고 축이 y축 오른쪽에 있으며 y절편이 양수인 포물선",
        "sourceQid": "Q06"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개형에서 세 계수의 부호를 단계적으로 판정하며, 특히 b의 부호를 축 공식에서 추론한다.",
    "level": "중",
    "primaryMethod": "포물선의 볼록성으로 a<0, 축의 위치(-b/(2a)>0)로 b>0, y절편 위치로 c>0을 판정한다.",
    "decisiveStep": "-b/(2a)>0과 a<0을 결합해 b>0을 결정한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "그래프와 계수",
      "l4": "그래프 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "이차함수 그래프 개형으로부터 일반형 계수 a, b, c의 부호를 판정하는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "수 $a, b, c$의 부호는?"
          }
        ],
        "method": [
          {
            "term": "포물선",
            "src": "solution",
            "quote": "그래프가 위로 볼록하므로 $a < 0$",
            "evidenceType": "NAMED"
          },
          {
            "term": "축",
            "src": "solution",
            "quote": "축의 방정식 $x = -\\dfrac{b}{2a} > 0$",
            "evidenceType": "NAMED"
          },
          {
            "term": "절편",
            "src": "solution",
            "quote": "y$축과의 교점이 $x$축보다 위쪽에 있으므로 $c > 0$",
            "evidenceType": "IMPLIED",
            "justification": "y절편 위치로 상수항 c의 부호 판정"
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
    "conceptClusterKey": "M3_TRIG_READ_5_12_13",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "오른쪽 직각삼각형 $\\mathrm{ABC}$에 대하여 다음 중에서 옳은 것은?",
    "choices": [
      "$\\sin A = \\dfrac{12}{13}$",
      "$\\cos A = \\dfrac{5}{13}$",
      "$\\sin B = \\dfrac{5}{13}$",
      "$\\cos B = \\dfrac{12}{13}$",
      "$\\tan B = \\dfrac{12}{5}$"
    ],
    "answer": "⑤",
    "solution": "그림에서 $\\angle C = 90^\\circ$, $\\overline{\\mathrm{AC}} = 12$, $\\overline{\\mathrm{BC}} = 5$, $\\overline{\\mathrm{AB}} = 13$이다. ① $\\sin A = \\dfrac{5}{13}$ (거짓) ② $\\cos A = \\dfrac{12}{13}$ (거짓) ③ $\\sin B = \\dfrac{12}{13}$ (거짓) ④ $\\cos B = \\dfrac{5}{13}$ (거짓) ⑤ $\\tan B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{12}{5}$ (참) 따라서 정답은 ⑤이다.",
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
              "x": 12,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5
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
              "vertex": "C",
              "ray1": "A",
              "ray2": "B"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "13"
            },
            {
              "from": "A",
              "to": "C",
              "label": "12"
            },
            {
              "from": "B",
              "to": "C",
              "label": "5"
            }
          ]
        },
        "caption": "빗변 13, 두 직각변 12와 5인 직각삼각형 ABC",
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
              "x": 12,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5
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
              "vertex": "C",
              "ray1": "A",
              "ray2": "B"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "13"
            },
            {
              "from": "A",
              "to": "C",
              "label": "12"
            },
            {
              "from": "B",
              "to": "C",
              "label": "5"
            }
          ]
        },
        "caption": "빗변 13, 두 직각변 12와 5인 직각삼각형 ABC",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 세 변으로부터 삼각비 정의만 직접 대조한다.",
    "level": "하",
    "primaryMethod": "직각삼각형 ABC에서 빗변 AB=13과 두 직각변 AC=12, BC=5를 구분하여 sin, cos, tan 값을 판정한다.",
    "decisiveStep": "tan B = AC/BC = 12/5만 옳은 식이다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "세 변이 주어진 직각삼각형에서 옳은 삼각비 식을 고르는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\tan B = \\dfrac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{BC}}} = \\dfrac{12}{5}",
            "evidenceType": "IMPLIED",
            "justification": "탄젠트 정의 적용"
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
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_MONOTONICITY",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "$0^\\circ < A < 90^\\circ$일 때, 다음 설명 중 옳은 것은? (정답 2개)",
    "choices": [
      "$\\sin A = \\cos A$를 만족하는 예각 $A$는 오직 하나뿐이다.",
      "$A$의 크기가 커지면 $\\cos A$의 값은 커진다.",
      "$A$의 크기가 커지면 $\\tan A$의 값은 커진다.",
      "$0^\\circ < A < 45^\\circ$일 때, $\\sin A > \\cos A$이다.",
      "$\\tan A$의 값은 항상 $1$보다 작다."
    ],
    "answer": "①, ③",
    "solution": "$0^\\circ < A < 90^\\circ$일 때 ① $\\sin A = \\cos A$를 만족하는 예각은 $A = 45^\\circ$ 하나뿐이다. (참) ② $A$가 커지면 $\\cos A$의 값은 작아진다. (거짓) ③ $A$가 커지면 $\\tan A$의 값은 커진다. (참) ④ $0^\\circ < A < 45^\\circ$일 때 $\\sin A < \\cos A$이다. (거짓) ⑤ $A = 60^\\circ$이면 $\\tan 60^\\circ = \\sqrt{3} > 1$이므로 항상 $1$보다 작은 것은 아니다. (거짓) 따라서 정답은 ①, ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각비의 뜻 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "예각 범위에서의 sin·cos·tan 증감과 45도 기준 대소 비교를 5개 보기에서 판별한다.",
    "level": "중",
    "primaryMethod": "예각 범위(0°<A<90°)에서 sin A, tan A의 증가와 cos A의 감소 성질, 45° 기준 대소 관계를 판별한다.",
    "decisiveStep": "sin A=cos A는 45°에서 유일하고, tan A는 예각에서 증가하므로 ①, ③이 옳다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "예각 범위에서 삼각비의 증감과 대소 관계를 판정하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\tan 60^\\circ = \\sqrt{3} > 1",
            "evidenceType": "IMPLIED",
            "justification": "예각 삼각비의 증감과 특수각 반례로 판정"
          }
        ],
        "given": [
          {
            "term": "예각",
            "src": "solution",
            "quote": "예각은 $A = 45^\\circ$ 하나뿐이다"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0^\\circ < A < 90^\\circ"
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SPECIAL_PRODUCT_CHECK",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$\\sin 30^\\circ \\times \\cos 60^\\circ = \\dfrac{1}{4}$",
      "$\\sin 60^\\circ \\times \\tan 60^\\circ = \\dfrac{1}{2}$",
      "$\\tan 45^\\circ \\times \\sin 30^\\circ = \\dfrac{1}{2}$",
      "$\\tan 30^\\circ \\times \\cos 30^\\circ = \\dfrac{1}{2}$",
      "$\\cos 0^\\circ \\times \\sin 90^\\circ = 1$"
    ],
    "answer": "②",
    "solution": "특수각의 삼각비 값을 대입하여 계산하면 ① $\\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{4}$ (참) ② $\\dfrac{\\sqrt{3}}{2} \\times \\sqrt{3} = \\dfrac{3}{2} \\ne \\dfrac{1}{2}$ (거짓) ③ $1 \\times \\dfrac{1}{2} = \\dfrac{1}{2}$ (참) ④ $\\dfrac{\\sqrt{3}}{3} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{1}{2}$ (참) ⑤ $1 \\times 1 = 1$ (참) 따라서 정답은 ②이다.",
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
    "difficultyReason": "특수각의 삼각비 값을 대입해 등식의 성립 여부만 확인한다.",
    "level": "하",
    "primaryMethod": "다섯 보기의 특수각 삼각비 값을 각각 대입해 곱셈 결과의 참·거짓을 확인한다.",
    "decisiveStep": "sin 60° × tan 60° = (√3/2)×√3 = 3/2이므로 1/2라 한 ②가 틀리다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE",
      "why": "특수각 삼각비의 곱셈 등식 중 거짓인 것을 고르는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q09",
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
            "term": "삼각비",
            "src": "solution",
            "quote": "특수각의 삼각비 값을 대입하여 계산하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "\\times \\sqrt{3} = \\dfrac{3}{2}"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_ALTITUDE_SIDE",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "보조선 활용"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{AC}}$의 길이는? (단, $\\overline{\\mathrm{AB}} = 6\\sqrt{2}\\text{ cm}$, $\\angle B = 45^\\circ$, $\\angle C = 60^\\circ$)",
    "choices": [
      "$3\\sqrt{3}\\text{ cm}$",
      "$4\\sqrt{2}\\text{ cm}$",
      "$4\\sqrt{3}\\text{ cm}$",
      "$6\\sqrt{2}\\text{ cm}$",
      "$6\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{D}$라 하자. 직각삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{AB}} = 6\\sqrt{2}$, $\\angle B = 45^\\circ$이므로 $$\\overline{\\mathrm{AD}} = 6\\sqrt{2}\\sin 45^\\circ = 6\\sqrt{2} \\times \\frac{\\sqrt{2}}{2} = 6\\text{ cm}$$ 직각삼각형 $\\mathrm{ACD}$에서 $\\angle C = 60^\\circ$이므로 $\\sin 60^\\circ = \\dfrac{\\overline{\\mathrm{AD}}}{\\overline{\\mathrm{AC}}}$에서 $$\\overline{\\mathrm{AC}} = \\frac{6}{\\sin 60^\\circ} = \\frac{6}{\\frac{\\sqrt{3}}{2}} = \\frac{12}{\\sqrt{3}} = 4\\sqrt{3}\\text{ cm}$$ 따라서 정답은 ③이다.",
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
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 9.464,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 6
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
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "45°"
            },
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "6√2 cm"
            }
          ]
        },
        "caption": "AB=6√2 cm, 각 B=45도, 각 C=60도인 삼각형 ABC",
        "sourceQid": "Q10"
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
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 9.464,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 6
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
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "45°"
            },
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "6√2 cm"
            }
          ]
        },
        "caption": "AB=6√2 cm, 각 B=45도, 각 C=60도인 삼각형 ABC",
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선 보조선을 내려 45도와 60도 직각삼각형에 삼각비를 연쇄 적용한다.",
    "level": "중",
    "primaryMethod": "A에서 BC에 수선 AD를 내려 45° 직각삼각형에서 높이 AD=6을 구한 뒤 60° 직각삼각형에서 빗변 AC를 구한다.",
    "decisiveStep": "AD = 6으로부터 AC = 6/sin 60° = 4√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "보조선 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_SHARED_HEIGHT",
      "why": "수선 보조선을 내려 공통 높이를 구한 뒤 다른 변의 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q10",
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
            "term": "보조선",
            "src": "solution",
            "quote": "내린 수선의 발을 $\\mathrm{D}$라 하자",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 A에서 변 BC에 수선 보조선을 내려 직각삼각형을 만듦"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "6\\sqrt{2}\\sin 45^\\circ",
            "evidenceType": "IMPLIED",
            "justification": "45도 및 60도 특수각 삼각비 적용"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle B = 45^\\circ$, $\\angle C = 60^\\circ$"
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
    "conceptClusterKey": "M3_TRIG_LINEAR_INTERCEPT",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "오른쪽 그림에서 일차함수 $y = \\dfrac{2}{3}x + 6$의 그래프가 $x$축, $y$축과 만나는 점을 각각 $\\mathrm{A, B}$라 하자. $\\angle\\mathrm{BAO} = a^\\circ$, $\\angle\\mathrm{ABO} = b^\\circ$라 할 때, $\\cos a^\\circ \\times \\sin a^\\circ \\times \\tan b^\\circ$의 값은?",
    "choices": [
      "$\\dfrac{6}{13}$",
      "$\\dfrac{7}{13}$",
      "$\\dfrac{8}{13}$",
      "$\\dfrac{9}{13}$",
      "$\\dfrac{10}{13}$"
    ],
    "answer": "④",
    "solution": "일차함수 $y = \\dfrac{2}{3}x + 6$의 $x$절편은 $\\mathrm{A}(-9, 0)$, $y$절편은 $\\mathrm{B}(0, 6)$이다. 따라서 직각삼각형 $\\mathrm{AOB}$에서 $\\overline{\\mathrm{OA}} = 9$, $\\overline{\\mathrm{OB}} = 6$이고, 피타고라스 정리에 의해 $$\\overline{\\mathrm{AB}} = \\sqrt{9^2 + 6^2} = \\sqrt{81 + 36} = \\sqrt{117} = 3\\sqrt{13}$$ 따라서 $$\\cos a^\\circ = \\frac{9}{3\\sqrt{13}} = \\frac{3}{\\sqrt{13}}, \\quad \\sin a^\\circ = \\frac{6}{3\\sqrt{13}} = \\frac{2}{\\sqrt{13}}, \\quad \\tan b^\\circ = \\frac{9}{6} = \\frac{3}{2}$$ 그러므로 $$\\cos a^\\circ \\times \\sin a^\\circ \\times \\tan b^\\circ = \\frac{3}{\\sqrt{13}} \\times \\frac{2}{\\sqrt{13}} \\times \\frac{3}{2} = \\frac{9}{13}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "COORDINATE_v1",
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
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": -9,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 6
            }
          },
          {
            "id": "L",
            "op": "SOURCE_LINE",
            "args": {
              "a": -2,
              "b": 3,
              "c": -18
            }
          }
        ],
        "planeMarks": {
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "O",
              "ray2": "B",
              "label": "a°"
            },
            {
              "vertex": "B",
              "ray1": "A",
              "ray2": "O",
              "label": "b°"
            }
          ]
        },
        "caption": "일차함수 y=2/3 x+6의 그래프와 x축, y축의 교점 A, B가 이루는 직각삼각형 AOB",
        "sourceQid": "Q11"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "COORDINATE_v1",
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
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": -9,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 6
            }
          },
          {
            "id": "L",
            "op": "SOURCE_LINE",
            "args": {
              "a": -2,
              "b": 3,
              "c": -18
            }
          }
        ],
        "planeMarks": {
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "O",
              "ray2": "B",
              "label": "a°"
            },
            {
              "vertex": "B",
              "ray1": "A",
              "ray2": "O",
              "label": "b°"
            }
          ]
        },
        "caption": "일차함수 y=2/3 x+6의 그래프와 x축, y축의 교점 A, B가 이루는 직각삼각형 AOB",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수의 두 절편을 구한 뒤 피타고라스 정리와 세 삼각비의 곱을 연속 계산한다.",
    "level": "중",
    "primaryMethod": "일차함수 y=2/3 x+6의 x절편(-9,0)과 y절편(0,6)으로 직각삼각형 AOB의 세 변을 구해 삼각비의 곱을 계산한다.",
    "decisiveStep": "OA=9, OB=6, AB=3√13으로부터 (3/√13)×(2/√13)×(3/2) = 9/13을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "일차함수 절편이 만드는 직각삼각형에서 두 예각의 삼각비 곱을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "\\cos a^\\circ \\times \\sin a^\\circ \\times \\tan b^\\circ$의 값은?"
          }
        ],
        "method": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "x$절편은 $\\mathrm{A}(-9, 0)$, $y$절편은 $\\mathrm{B}(0, 6)$",
            "evidenceType": "NAMED"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{AOB}$에서",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\cos a^\\circ = \\frac{9}{3\\sqrt{13}}",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형 세 변으로부터 sin, cos, tan 값을 구함"
          }
        ],
        "given": [
          {
            "term": "일차함수",
            "src": "stem",
            "quote": "일차함수 $y = \\dfrac{2}{3}x + 6$"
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
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_TOWER_EQ",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "높이·거리"
    ],
    "content": "오른쪽 그림과 같이 $15\\text{ m}$ 떨어진 두 지점 $\\mathrm{B, C}$에서 탑의 꼭대기 $\\mathrm{A}$ 지점을 올려다본 각의 크기가 각각 $60^\\circ$와 $45^\\circ$일 때, 이 탑의 높이를 $x\\text{ m}$라 하면 $x$에 대한 방정식으로 옳은 것은?",
    "choices": [
      "$\\dfrac{x}{x-15} = \\dfrac{\\sqrt{3}}{3}$",
      "$15 - x = \\sqrt{3}x$",
      "$\\dfrac{3x}{15-x} = \\sqrt{3}$",
      "$\\dfrac{x}{x-15} = \\sqrt{3}$",
      "$x = (15-x)\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "탑의 밑부분을 $\\mathrm{D}$라 하면 $\\overline{\\mathrm{AD}} = x$이고, $\\overline{\\mathrm{BD}} + \\overline{\\mathrm{DC}} = 15$이다. 직각삼각형 $\\mathrm{ABD}$에서 $\\angle B = 60^\\circ$이므로 $$\\overline{\\mathrm{BD}} = \\frac{x}{\\tan 60^\\circ} = \\frac{x}{\\sqrt{3}}$$ 직각삼각형 $\\mathrm{ACD}$에서 $\\angle C = 45^\\circ$이므로 $$\\overline{\\mathrm{DC}} = \\frac{x}{\\tan 45^\\circ} = x$$ 따라서 $\\dfrac{x}{\\sqrt{3}} + x = 15$이므로 $$\\frac{x}{\\sqrt{3}} = 15 - x \\implies x = (15 - x)\\sqrt{3}$$ 따라서 정답은 ⑤이다.",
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
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.66,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.66,
              "y": 6.34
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
          },
          {
            "id": "AD",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "D"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "D",
              "ray1": "A",
              "ray2": "C"
            }
          ],
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "60°"
            },
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "45°"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "15 m"
            },
            {
              "from": "A",
              "to": "D",
              "label": "x m"
            }
          ]
        },
        "caption": "15m 떨어진 두 지점 B, C에서 탑 꼭대기 A를 올려다본 각 60도와 45도",
        "sourceQid": "Q12"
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
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.66,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.66,
              "y": 6.34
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
          },
          {
            "id": "AD",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "D"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "D",
              "ray1": "A",
              "ray2": "C"
            }
          ],
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "60°"
            },
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "45°"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "15 m"
            },
            {
              "from": "A",
              "to": "D",
              "label": "x m"
            }
          ]
        },
        "caption": "15m 떨어진 두 지점 B, C에서 탑 꼭대기 A를 올려다본 각 60도와 45도",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 특수각 탄젠트로 밑변 두 조각을 x로 나타내고 합이 15인 식을 정리한다.",
    "level": "중",
    "primaryMethod": "높이 AD=x로 두고 두 직각삼각형 ABD, ACD에서 BD=x/√3, DC=x를 구해 BD+DC=15 방정식을 세운다.",
    "decisiveStep": "x/√3 + x = 15를 변형해 x = (15-x)√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "높이·거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_SHARED_HEIGHT",
      "why": "두 관측점의 앙각으로 높이 x에 대한 방정식을 세우는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "$x$에 대한 방정식으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\frac{x}{\\tan 60^\\circ} = \\frac{x}{\\sqrt{3}}",
            "evidenceType": "IMPLIED",
            "justification": "60도와 45도의 탄젠트로 두 밑변 길이를 높이 x로 표현함"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "각각 $60^\\circ$와 $45^\\circ$"
          },
          {
            "term": "거리",
            "src": "stem",
            "quote": "15\\text{ m}$ 떨어진"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": "두 지점에서 탑 올려다보기"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_QUAD_TWO_TRIS_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "다각형의 길이·넓이"
    ],
    "content": "다음 그림과 같은 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 6\\text{ cm}$, $\\overline{\\mathrm{BC}} = 4\\sqrt{3}\\text{ cm}$, $\\overline{\\mathrm{CD}} = 8\\text{ cm}$, $\\overline{\\mathrm{DA}} = 10\\text{ cm}$이고 $\\angle B = 150^\\circ$, $\\angle D = 60^\\circ$일 때, 사각형 $\\mathrm{ABCD}$의 넓이는?",
    "choices": [
      "$22\\sqrt{3}\\text{ cm}^2$",
      "$24\\sqrt{3}\\text{ cm}^2$",
      "$26\\sqrt{3}\\text{ cm}^2$",
      "$28\\sqrt{3}\\text{ cm}^2$",
      "$30\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "대각선 $\\overline{\\mathrm{AC}}$를 그어 사각형 $\\mathrm{ABCD}$를 $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ACD}$로 나눈다. $\\triangle\\mathrm{ABC}$에서 $\\angle B = 150^\\circ$는 둔각이므로 넓이는 $$\\triangle\\mathrm{ABC} = \\frac{1}{2} \\times 6 \\times 4\\sqrt{3} \\times \\sin(180^\\circ - 150^\\circ) = 12\\sqrt{3} \\times \\frac{1}{2} = 6\\sqrt{3}\\text{ cm}^2$$ $\\triangle\\mathrm{ACD}$에서 $\\angle D = 60^\\circ$이므로 넓이는 $$\\triangle\\mathrm{ACD} = \\frac{1}{2} \\times 8 \\times 10 \\times \\sin 60^\\circ = 40 \\times \\frac{\\sqrt{3}}{2} = 20\\sqrt{3}\\text{ cm}^2$$ 따라서 사각형 $\\mathrm{ABCD}$의 넓이는 $$6\\sqrt{3} + 20\\sqrt{3} = 26\\sqrt{3}\\text{ cm}^2$$ 따라서 정답은 ③이다.",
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
              "x": 6.928,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "B"
            ],
            "args": {
              "r": 6,
              "deg": 150
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4.8,
              "y": 6.5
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
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "D"
            ]
          },
          {
            "id": "DA",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "150°"
            },
            {
              "vertex": "D",
              "ray1": "A",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "6 cm"
            },
            {
              "from": "B",
              "to": "C",
              "label": "4√3 cm"
            },
            {
              "from": "C",
              "to": "D",
              "label": "8 cm"
            },
            {
              "from": "D",
              "to": "A",
              "label": "10 cm"
            }
          ]
        },
        "caption": "네 변과 두 대각 150도, 60도가 주어진 사각형 ABCD",
        "sourceQid": "Q13"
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
              "x": 6.928,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "B"
            ],
            "args": {
              "r": 6,
              "deg": 150
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4.8,
              "y": 6.5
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
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "D"
            ]
          },
          {
            "id": "DA",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "150°"
            },
            {
              "vertex": "D",
              "ray1": "A",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "6 cm"
            },
            {
              "from": "B",
              "to": "C",
              "label": "4√3 cm"
            },
            {
              "from": "C",
              "to": "D",
              "label": "8 cm"
            },
            {
              "from": "D",
              "to": "A",
              "label": "10 cm"
            }
          ]
        },
        "caption": "네 변과 두 대각 150도, 60도가 주어진 사각형 ABCD",
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 분할 후 둔각(150°)과 예각(60°) 삼각형 넓이 공식을 각각 적용한다.",
    "level": "중",
    "primaryMethod": "대각선 AC로 둔각삼각형 ABC(150°)와 예각삼각형 ACD(60°)로 나누어 삼각비 넓이 공식을 각각 적용해 더한다.",
    "decisiveStep": "△ABC=6√3, △ACD=20√3을 구해 합 26√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "사각형을 대각선으로 나누어 예각·둔각삼각형 넓이의 합을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_QUADRILATERAL_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 $\\mathrm{ABCD}$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "대각선",
            "src": "solution",
            "quote": "대각선 $\\overline{\\mathrm{AC}}$를 그어",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\sin(180^\\circ - 150^\\circ)",
            "evidenceType": "IMPLIED",
            "justification": "둔각삼각형과 예각삼각형의 넓이 공식에 삼각비 적용"
          }
        ],
        "given": [
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $\\mathrm{ABCD}$"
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
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_SEMICIRCLE_SECTOR",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "삼각형의 높이·넓이"
    ],
    "content": "오른쪽 그림과 같이 반지름의 길이가 $8\\text{ cm}$인 반원 $\\mathrm{O}$에서 $\\angle\\mathrm{ABC} = 30^\\circ$일 때, 색칠한 부분(부채꼴 $\\mathrm{AOC}$와 $\\triangle\\mathrm{OCB}$)의 넓이는?",
    "choices": [
      "$\\left(16\\sqrt{3} + \\dfrac{32}{3}\\pi\\right)\\text{ cm}^2$",
      "$\\left(16\\sqrt{2} + \\dfrac{32}{3}\\pi\\right)\\text{ cm}^2$",
      "$\\left(12\\sqrt{3} + \\dfrac{32}{3}\\pi\\right)\\text{ cm}^2$",
      "$\\left(16\\sqrt{3} + 8\\pi\\right)\\text{ cm}^2$",
      "$\\left(12\\sqrt{3} + 8\\pi\\right)\\text{ cm}^2$"
    ],
    "answer": "①",
    "solution": "$\\angle\\mathrm{ABC} = 30^\\circ$는 호 $\\mathrm{AC}$에 대한 원주각이므로 중심각 $\\angle\\mathrm{AOC} = 2 \\times 30^\\circ = 60^\\circ$이다. 따라서 부채꼴 $\\mathrm{AOC}$의 넓이는 $$\\pi \\times 8^2 \\times \\frac{60}{360} = \\frac{32}{3}\\pi\\text{ cm}^2$$ 한편 $\\angle\\mathrm{BOC} = 180^\\circ - 60^\\circ = 120^\\circ$이고 $\\overline{\\mathrm{OB}} = \\overline{\\mathrm{OC}} = 8$이므로 $\\triangle\\mathrm{OCB}$의 넓이는 $$\\frac{1}{2} \\times 8 \\times 8 \\times \\sin(180^\\circ - 120^\\circ) = 32 \\times \\frac{\\sqrt{3}}{2} = 16\\sqrt{3}\\text{ cm}^2$$ 따라서 색칠한 부분의 넓이는 $\\left(16\\sqrt{3} + \\dfrac{32}{3}\\pi\\right)\\text{ cm}^2$이다. 정답은 ①이다.",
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
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": -4,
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
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 4,
              "deg": 120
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
            "id": "OC",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "C"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "O",
              "radius": 4,
              "startDeg": 0,
              "endDeg": 180
            }
          ],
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
              "from": "O",
              "to": "B",
              "label": "8 cm"
            }
          ]
        },
        "caption": "반지름이 8cm인 반원 O에서 원주각 ABC=30도일 때 부채꼴 AOC와 삼각형 OCB",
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
            "id": "O",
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
              "x": -4,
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
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 4,
              "deg": 120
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
            "id": "OC",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "C"
            ]
          },
          {
            "id": "BC",
            "op": "SEGMENT",
            "inputs": [
              "B",
              "C"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "O",
              "radius": 4,
              "startDeg": 0,
              "endDeg": 180
            }
          ],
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
              "from": "O",
              "to": "B",
              "label": "8 cm"
            }
          ]
        },
        "caption": "반지름이 8cm인 반원 O에서 원주각 ABC=30도일 때 부채꼴 AOC와 삼각형 OCB",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각에서 중심각 60°·120°를 유도한 뒤 부채꼴과 둔각삼각형 넓이를 합산한다.",
    "level": "중",
    "primaryMethod": "원주각 30°로부터 중심각 ∠AOC=60°와 ∠BOC=120°를 구한 뒤 부채꼴 AOC와 둔각삼각형 OCB 넓이를 합산한다.",
    "decisiveStep": "부채꼴 넓이 (32/3)π와 △OCB 넓이 16√3을 각각 구해 더한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 높이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "반원의 원주각·중심각 성질과 삼각비 넓이 공식을 결합한 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "호 $\\mathrm{AC}$에 대한 원주각이므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "중심각",
            "src": "solution",
            "quote": "중심각 $\\angle\\mathrm{AOC} = 2 \\times 30^\\circ = 60^\\circ$",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\sin(180^\\circ - 120^\\circ)",
            "evidenceType": "IMPLIED",
            "justification": "둔각삼각형 OCB 넓이 공식에 삼각비 적용"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "부채꼴 $\\mathrm{AOC}$"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "반원 $\\mathrm{O}$"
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
    "conceptClusterKey": "M3_TRIG_FOLDED_STRIP_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "삼각형의 높이·넓이"
    ],
    "content": "다음 그림은 세로의 길이가 $8\\text{ cm}$인 직사각형 모양의 종이를 접은 것이다. $\\angle\\mathrm{ABC} = 45^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$24\\sqrt{2}\\text{ cm}^2$",
      "$32\\sqrt{2}\\text{ cm}^2$",
      "$36\\sqrt{2}\\text{ cm}^2$",
      "$40\\sqrt{2}\\text{ cm}^2$",
      "$48\\sqrt{2}\\text{ cm}^2$"
    ],
    "answer": "②",
    "solution": "종이를 접었을 때 엇각과 접은 각의 크기가 같으므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$인 이등변삼각형이 된다. 점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\overline{\\mathrm{AH}} = 8\\text{ cm}$이다. 직각삼각형 $\\mathrm{ABH}$에서 $\\angle\\mathrm{ABH} = 45^\\circ$이므로 $$\\overline{\\mathrm{AB}} = \\frac{8}{\\sin 45^\\circ} = 8\\sqrt{2}\\text{ cm}$$ 따라서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AB}} = 8\\sqrt{2}\\text{ cm}$이므로 $\\triangle\\mathrm{ABC}$의 넓이는 $$\\frac{1}{2} \\times 8\\sqrt{2} \\times 8 = 32\\sqrt{2}\\text{ cm}^2$$ 따라서 정답은 ②이다.",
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
              "x": 5.657,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 4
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
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "45°"
            }
          ],
          "equalSegments": [
            [
              [
                "A",
                "B"
              ],
              [
                "B",
                "C"
              ]
            ]
          ]
        },
        "caption": "세로 길이가 8cm인 직사각형 종이를 접어 만든 이등변삼각형 ABC (각 ABC=45도)",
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
              "x": 5.657,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 4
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
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A",
              "label": "45°"
            }
          ],
          "equalSegments": [
            [
              [
                "A",
                "B"
              ],
              [
                "B",
                "C"
              ]
            ]
          ]
        },
        "caption": "세로 길이가 8cm인 직사각형 종이를 접어 만든 이등변삼각형 ABC (각 ABC=45도)",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "종이 접기로 AB=BC임을 파악하고 45도 직각삼각형으로 밑변을 구해 넓이를 계산한다.",
    "level": "상",
    "primaryMethod": "접힌 삼각형이 AB=BC인 이등변삼각형임을 파악하고, 높이 8과 45° 삼각비로 밑변 BC=8√2를 구해 넓이를 계산한다.",
    "decisiveStep": "AB = BC = 8/sin 45° = 8√2로부터 넓이 (1/2)×8√2×8 = 32√2를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 높이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "직사각형 종이 접기에서 이등변삼각형 성질과 삼각비로 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_ISOSCELES_RIGHT_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "$\\triangle\\mathrm{ABC}$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "이등변삼각형이 된다",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\frac{8}{\\sin 45^\\circ} = 8\\sqrt{2}",
            "evidenceType": "IMPLIED",
            "justification": "45도 사인을 이용해 빗변 AB 길이를 구함"
          }
        ],
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 모양의 종이를"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": "직사각형 종이 접기"
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_STD_SUMMARY",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "꼭짓점·축"
    ],
    "content": "【서술형 1】 이차함수 $y = (x-5)^2 + 2$에 대하여 다음 물음에 답하시오. (1) 축의 방정식은? (1점) (2) 꼭짓점의 좌표는? (1점) (3) $y = x^2$의 그래프를 $x$축 방향으로 ( )만큼, $y$축 방향으로 ( )만큼 평행이동한 것이다. (2점) (4) $y$절편은? (1점) (5) 그래프의 모양은? (1점)",
    "choices": [],
    "answer": "(1) $x = 5$; (2) $(5, 2)$; (3) $x$축 방향 $5$, $y$축 방향 $2$만큼; (4) $27$; (5) 아래로 볼록한 포물선",
    "solution": "$y = (x - 5)^2 + 2$는 표준형 $y = (x - p)^2 + q$에서 $p = 5$, $q = 2$이다. (1) 축의 방정식은 $x = 5$이다. (2) 꼭짓점의 좌표는 $(5, 2)$이다. (3) $y = x^2$의 그래프를 $x$축 방향으로 $5$만큼, $y$축 방향으로 $2$만큼 평행이동한 것이다. (4) $x = 0$을 대입하면 $y = (0 - 5)^2 + 2 = 27$이므로 $y$절편은 $27$이다. (5) 이차항의 계수가 $1 > 0$이므로 아래로 볼록한 포물선이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점형 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 식에서 축, 꼭짓점, 평행이동, y절편, 볼록성을 직접 읽는다.",
    "level": "하",
    "primaryMethod": "표준형 y=(x-5)^2+2에서 축, 꼭짓점, 평행이동량, x=0 대입 y절편, 볼록성을 차례로 읽는다.",
    "decisiveStep": "p=5, q=2로부터 축 x=5, 꼭짓점 (5,2), y절편 27을 구한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "꼭짓점·축"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "표준형 이차함수의 다섯 가지 기본 성질을 소문항으로 확인하는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q16",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "축",
            "src": "stem",
            "quote": "(1) 축의 방정식은?"
          },
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "(2) 꼭짓점의 좌표는?"
          },
          {
            "term": "절편",
            "src": "stem",
            "quote": "(4) $y$절편은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "평행이동한 것이다",
            "evidenceType": "NAMED"
          },
          {
            "term": "대입",
            "src": "solution",
            "quote": "x = 0$을 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = (x-5)^2 + 2$"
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
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_TIERED_COMPLETE_SQ",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 일반형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "일반형",
      "완전제곱식 변형"
    ],
    "content": "【서술형 2】 다음 두 문제 중 한 문제를 선택하여 푸시오. ※ 단, (선택 1)은 4점, (선택 2)는 6점임.\n\n\n(선택 1) 다음 이차함수를 $y = a(x-p)^2 + q$의 형태로 고치시오. (4점) $$y = 3x^2 - 18x + 25 = 3(x^2 - \\square x + \\square - \\square) + 25 = 3(x^2 - \\square x + \\square) - \\square + 25 = \\square(x - \\square)^2 - \\square$$\n\n\n(선택 2) 위의 (선택 1)과 같은 방법으로 다음 이차함수를 $y = a(x-p)^2 + q$의 형태로 고치시오. (6점) $$y = -\\dfrac{1}{2}x^2 - 4x - \\dfrac{3}{2}$$",
    "choices": [],
    "answer": "선택 1: $y = 3(x-3)^2 - 2$ (4점); 선택 2: $y = -\\dfrac{1}{2}(x+4)^2 + \\dfrac{13}{2}$ (6점)",
    "solution": "(선택 1) $$\\begin{aligned} y &= 3x^2 - 18x + 25 \\ &= 3(x^2 - 6x + 9 - 9) + 25 \\ &= 3(x^2 - 6x + 9) - 27 + 25 \\ &= 3(x - 3)^2 - 2 \\end{aligned}$$\n\n\n(선택 2) $$\\begin{aligned} y &= -\\frac{1}{2}x^2 - 4x - \\\\ frac{3}{2} \\ &= -\\frac{1}{2}(x^2 + 8x) - \\\\ frac{3}{2} \\ &= -\\frac{1}{2}(x^2 + 8x + 16 - 16) - \\\\ frac{3}{2} \\ &= -\\frac{1}{2}(x + 4)^2 + 8 - \\\\ frac{3}{2} \\ &= -\\frac{1}{2}(x + 4)^2 + \\\\ frac{13}{2} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 계수와 분수 음수 계수를 묶어 완전제곱식으로 고치는 표준 변형을 수행한다.",
    "level": "중",
    "primaryMethod": "일반형 이차함수를 이차항 계수(3 또는 -1/2)로 묶어 완전제곱식 꼴 y=a(x-p)^2+q로 변형한다.",
    "decisiveStep": "선택 1은 3(x-3)^2-2, 선택 2는 -(1/2)(x+4)^2+13/2로 변형된다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "일반형",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "일반형 이차함수를 완전제곱식 변형으로 표준형으로 고치는 수준별 문항"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q17",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "y = a(x-p)^2 + q$의 형태로 고치시오"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "3(x^2 - 6x + 9 - 9) + 25",
            "evidenceType": "IMPLIED",
            "justification": "일차항 계수 절반의 제곱을 더하고 빼어 완전제곱식으로 변형"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "다음 이차함수를"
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
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SIN_MEANING",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "【서술형 3】 $\\sin 37^\\circ = 0.6018$이라는 값의 의미를 설명하여라.",
    "choices": [],
    "answer": "한 예각의 크기가 $37^\\circ$인 직각삼각형에서 $37^\\circ$의 대변의 길이를 빗변의 길이로 나눈 값이 $0.6018$이다.",
    "solution": "$\\sin \\theta$는 직각삼각형에서 예각 $\\theta$의 대변의 길이를 빗변의 길이로 나눈 비의 값이다. 따라서 $\\sin 37^\\circ = 0.6018$은 한 예각의 크기가 $37^\\circ$인 직각삼각형에서 $$\\frac{37^\\circ\\text{의 대변의 길이}}{\\text{빗변의 길이}} = 0.6018$$ 임을 의미한다.",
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
    "difficultyReason": "사인의 기본 정의를 그대로 문장으로 설명한다.",
    "level": "하",
    "primaryMethod": "직각삼각형에서 사인(sin)이 대변과 빗변의 길이의 비라는 정의를 37°에 적용하여 서술한다.",
    "decisiveStep": "37°를 한 예각으로 갖는 직각삼각형에서 대변/빗변 = 0.6018임을 명시한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "특정 각도의 사인값이 갖는 기하학적 비의 의미를 서술하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q18",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "\\sin 37^\\circ = 0.6018$이라는 값의 의미를 설명하여라"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형에서 예각 $\\theta$의 대변의 길이를 빗변의 길이로 나눈 비",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "solution",
            "quote": "예각 $\\theta$"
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
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_OTHER_RATIOS_FROM_COS",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "【서술형 4】 $\\cos A = \\dfrac{2}{5}$일 때, $\\sin A$, $\\tan A$의 값을 각각 구하시오. (단, $0^\\circ < A < 90^\\circ$)",
    "choices": [],
    "answer": "$\\sin A = \\dfrac{\\sqrt{21}}{5}$, $\\tan A = \\dfrac{\\sqrt{21}}{2}$",
    "solution": "$\\angle C = 90^\\circ$이고 $\\cos A = \\dfrac{2}{5}$인 직각삼각형 $\\mathrm{ABC}$를 그리면 빗변 $\\overline{\\mathrm{AB}} = 5$, 밑변 $\\overline{\\mathrm{AC}} = 2$로 둘 수 있다. 피타고라스 정리에 의해 $$\\overline{\\mathrm{BC}} = \\sqrt{5^2 - 2^2} = \\sqrt{25 - 4} = \\sqrt{21}$$ 따라서 $$\\sin A = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\frac{\\sqrt{21}}{5}, \\quad \\tan A = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\frac{\\sqrt{21}}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각비의 뜻 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형을 직접 설정해 피타고라스 정리로 나머지 변을 구한 뒤 두 삼각비를 계산한다.",
    "level": "중",
    "primaryMethod": "cos A = 2/5로부터 빗변 5, 밑변 2인 직각삼각형을 설정하고 피타고라스 정리로 높이 √21을 구해 sin A, tan A를 구한다.",
    "decisiveStep": "대변 BC = √(5^2-2^2) = √21을 구해 sin A = √21/5, tan A = √21/2를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "한 예각의 코사인 값에서 직각삼각형과 피타고라스 정리로 사인·탄젠트를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q19",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "\\sin A$, $\\tan A$의 값을 각각 구하시오"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{ABC}$를 그리면",
            "evidenceType": "NAMED"
          },
          {
            "term": "길이",
            "src": "solution",
            "quote": "\\sqrt{5^2 - 2^2} = \\sqrt{25 - 4} = \\sqrt{21}",
            "evidenceType": "IMPLIED",
            "justification": "피타고라스 정리로 대변 길이를 구함"
          }
        ],
        "given": [
          {
            "term": "예각",
            "src": "stem",
            "quote": "0^\\circ < A < 90^\\circ",
            "evidenceType": "IMPLIED",
            "justification": "A가 예각 범위임"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0^\\circ < A < 90^\\circ"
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
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_QUADRANT_READ_3VAL",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "【서술형 5】 오른쪽 그림과 같이 반지름의 길이가 $1$인 사분원에서 다음 삼각비의 값을 구하시오. (각 2점) (1) $\\sin 50^\\circ$ (2) $\\sin 40^\\circ$ (3) $\\tan 50^\\circ$",
    "choices": [],
    "answer": "(1) $0.7660$; (2) $0.6428$; (3) $1.1918$",
    "solution": "반지름의 길이가 $1$인 사분원에서 중심각 $50^\\circ$에 대한 점 $\\mathrm{A}$의 높이가 $\\overline{\\mathrm{AB}} = 0.7660$, 밑변이 $\\overline{\\mathrm{OB}} = 0.6428$, 접선의 길이가 $\\overline{\\mathrm{CD}} = 1.1918$이다. (1) $\\sin 50^\\circ = \\overline{\\mathrm{AB}} = 0.7660$ (2) $40^\\circ$와 $50^\\circ$는 합이 $90^\\circ$이므로 $\\sin 40^\\circ = \\cos 50^\\circ = \\overline{\\mathrm{OB}} = 0.6428$ (3) $\\tan 50^\\circ = \\overline{\\mathrm{CD}} = 1.1918$",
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
              "deg": 50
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
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 6.22,
              "deg": 50
            }
          },
          {
            "id": "OC",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "C"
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
          },
          {
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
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
              "vertex": "B",
              "ray1": "A",
              "ray2": "O"
            },
            {
              "vertex": "D",
              "ray1": "C",
              "ray2": "O"
            }
          ],
          "angleArcs": [
            {
              "vertex": "O",
              "ray1": "D",
              "ray2": "A",
              "label": "50°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "0.7660"
            },
            {
              "from": "O",
              "to": "B",
              "label": "0.6428"
            },
            {
              "from": "C",
              "to": "D",
              "label": "1.1918"
            }
          ]
        },
        "caption": "반지름이 1인 사분원에서 중심각 50도에 대응하는 선분 AB=0.7660, OB=0.6428, CD=1.1918",
        "sourceQid": "Q20"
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
              "deg": 50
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
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 6.22,
              "deg": 50
            }
          },
          {
            "id": "OC",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "C"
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
          },
          {
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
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
              "vertex": "B",
              "ray1": "A",
              "ray2": "O"
            },
            {
              "vertex": "D",
              "ray1": "C",
              "ray2": "O"
            }
          ],
          "angleArcs": [
            {
              "vertex": "O",
              "ray1": "D",
              "ray2": "A",
              "label": "50°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "0.7660"
            },
            {
              "from": "O",
              "to": "B",
              "label": "0.6428"
            },
            {
              "from": "C",
              "to": "D",
              "label": "1.1918"
            }
          ]
        },
        "caption": "반지름이 1인 사분원에서 중심각 50도에 대응하는 선분 AB=0.7660, OB=0.6428, CD=1.1918",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원에서의 삼각비 정의와 여각 관계를 함께 적용해 세 값을 구한다.",
    "level": "중",
    "primaryMethod": "반지름이 1인 사분원에서 높이(sin 50°), 밑변(cos 50°=sin 40°), 접선 길이(tan 50°)를 대응시켜 읽는다.",
    "decisiveStep": "40°와 50°의 여각 관계로 sin 40° = cos 50° = 0.6428임을 읽는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "반지름 1인 사분원에서 50도 및 여각 40도의 삼각비 값을 읽는 문항"
    },
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q20",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "다음 삼각비의 값을 구하시오"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "접선의 길이가 $\\overline{\\mathrm{CD}} = 1.1918$",
            "evidenceType": "NAMED"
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_BUILDING_EYE_HEIGHT",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "앙각·부각"
    ],
    "content": "【서술형 6】 민준이가 어떤 건물로부터 $50\\text{ m}$ 떨어진 곳에서 건물의 꼭대기를 올려다본 각도가 $42^\\circ$이었다. 민준이의 눈높이가 $1.6\\text{ m}$일 때, 건물의 높이를 구하시오. (단, $\\tan 42^\\circ = 0.90$으로 계산한다.)",
    "choices": [],
    "answer": "$46.6\\text{ m}$",
    "solution": "민준이의 눈높이에서 건물 꼭대기까지의 높이를 $h\\text{ m}$라 하면 $$\\tan 42^\\circ = \\frac{h}{50} = 0.90$$ $$h = 50 \\times 0.90 = 45\\text{ m}$$ 여기에 눈높이 $1.6\\text{ m}$를 더하면 건물의 높이는 $$45 + 1.6 = 46.6\\text{ m}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "측정 문제 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트로 눈높이 이상의 높이를 구한 뒤 사람의 눈높이를 빠뜨리지 않고 더한다.",
    "level": "중",
    "primaryMethod": "탄젠트 정의로 눈높이 위 높이 h = 50 tan 42° = 45m를 구한 뒤 눈높이 1.6m를 더한다.",
    "decisiveStep": "h = 50 × 0.90 = 45m에 눈높이 1.6m를 더해 46.6m를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "앙각·부각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "올려다본 각(앙각)과 거리, 눈높이로 건물의 전체 높이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_ELEVATION_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q21",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "높이",
            "src": "stem",
            "quote": "건물의 높이를 구하시오"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\tan 42^\\circ = \\frac{h}{50} = 0.90",
            "evidenceType": "IMPLIED",
            "justification": "앙각 42도의 탄젠트로 높이를 계산함"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "50\\text{ m}$ 떨어진"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "올려다본 각도가 $42^\\circ$"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": "건물 꼭대기 올려다보기"
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_AREA_THIRD_SIDE",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "피타고라스 결합"
    ],
    "content": "【서술형 7】 다음 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 6\\text{ cm}$, $\\angle B = 60^\\circ$이고 넓이가 $15\\sqrt{3}\\text{ cm}^2$일 때, $\\overline{\\mathrm{AC}}$의 길이를 구하시오.",
    "choices": [],
    "answer": "$2\\sqrt{19}\\text{ cm}$",
    "solution": "점 $\\mathrm{C}$에서 $\\overline{\\mathrm{AB}}$에 내린 수선의 발을 $\\mathrm{H}$라 하자. 직각삼각형 $\\mathrm{BCH}$에서 $\\overline{\\mathrm{BC}} = 6$, $\\angle B = 60^\\circ$이므로 $$\\overline{\\mathrm{CH}} = 6\\sin 60^\\circ = 3\\sqrt{3}\\text{ cm}, \\quad \\overline{\\mathrm{BH}} = 6\\cos 60^\\circ = 3\\text{ cm}$$ $\\triangle\\mathrm{ABC}$의 넓이가 $15\\sqrt{3}$이므로 $$\\frac{1}{2} \\times \\overline{\\mathrm{AB}} \\times 3\\sqrt{3} = 15\\sqrt{3} \\implies \\overline{\\mathrm{AB}} = 10\\text{ cm}$$ 따라서 $\\overline{\\mathrm{AH}} = \\overline{\\mathrm{AB}} - \\overline{\\mathrm{BH}} = 10 - 3 = 7\\text{ cm}$이다. 직각삼각형 $\\mathrm{ACH}$에서 피타고라스 정리에 의해 $$\\overline{\\mathrm{AC}} = \\sqrt{7^2 + (3\\sqrt{3})^2} = \\sqrt{49 + 27} = \\sqrt{76} = 2\\sqrt{19}\\text{ cm}$$",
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
              "x": 10,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "B"
            ],
            "args": {
              "r": 6,
              "deg": 60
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
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "A",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "6 cm"
            }
          ]
        },
        "caption": "BC=6cm, 각 B=60도, 넓이 15√3 cm^2인 삼각형 ABC",
        "sourceQid": "Q22"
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
              "x": 10,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "B"
            ],
            "args": {
              "r": 6,
              "deg": 60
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
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "A",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "6 cm"
            }
          ]
        },
        "caption": "BC=6cm, 각 B=60도, 넓이 15√3 cm^2인 삼각형 ABC",
        "sourceQid": "Q22"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 역산으로 AB를 먼저 결정하고 수선 분할 후 피타고라스 정리를 적용하는 다단계 문항이다.",
    "level": "상",
    "primaryMethod": "수선 CH=3√3을 구해 넓이 조건으로 AB=10을 결정한 뒤, AH=AB-BH=7을 구해 직각삼각형 ACH에서 AC를 계산한다.",
    "decisiveStep": "AB=10, BH=3으로부터 AH=7을 구해 AC=√(7^2+(3√3)^2)=2√19를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "피타고라스 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "삼각형 넓이로부터 두 변의 길이를 역산한 뒤 수선과 피타고라스 정리로 나머지 변을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_신흥중_2학기_중간_중3_유사_Q22",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{AC}}$의 길이를 구하시오"
          }
        ],
        "method": [
          {
            "term": "보조선",
            "src": "solution",
            "quote": "내린 수선의 발을 $\\mathrm{H}$라 하자",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 C에서 변 AB에 수선을 내려 두 직각삼각형으로 분할함"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "6\\sin 60^\\circ = 3\\sqrt{3}",
            "evidenceType": "IMPLIED",
            "justification": "60도 삼각비로 높이와 밑변 일부를 구함"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "넓이가 $15\\sqrt{3}$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle B = 60^\\circ"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $15\\sqrt{3}\\text{ cm}^2$"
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
