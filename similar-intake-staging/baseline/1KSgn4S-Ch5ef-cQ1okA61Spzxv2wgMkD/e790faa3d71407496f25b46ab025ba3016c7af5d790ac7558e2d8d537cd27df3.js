/* 2022학년도 동산중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "22_동산중_2학기_중간_중3_유사";
window.examDisplayTitle = "22_동산중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "22_동산중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/22_동산중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "subject": "중3",
  "curriculum": "2015",
  "questionCount": 25,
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
    "conceptClusterKey": "M3_QUAD_FUNC_VERTICAL_DIST",
    "category": "이차함수와 그 그래프 > y=ax²의 그래프",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "y=ax²의 그래프",
      "그래프의 모양"
    ],
    "content": "그림에서 두 점 $A$, $B$는 각각 이차함수 $y = \\dfrac{1}{3}x^2 + 2$와 $y = \\dfrac{1}{3}x^2 - 5$의 그래프 위의 점이다. $\\overline{AB}$가 $y$축과 평행할 때, $\\overline{AB}$의 길이는?",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$\\overline{AB}$가 $y$축과 평행하므로 두 점 $A$, $B$의 $x$좌표가 같다. 그 $x$좌표를 $t$라 하면 $$\\begin{aligned} \\\\ overline{AB} &= \\\\ left(\\frac{1}{3}t^2 + 2\\right) - \\\\ left(\\frac{1}{3}t^2 - 5\\right) \\ &= 2 + 5 = 7 \\end{aligned}$$ 따라서 정답은 ④이다.",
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
                "2",
                "0",
                "1/3"
              ]
            }
          ],
          "referenceCurves": [
            {
              "id": "g",
              "coefficients": [
                "-5",
                "0",
                "1/3"
              ]
            }
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -4,
            4
          ],
          "viewport": [
            -5,
            5,
            -6,
            8
          ],
          "overlays": {
            "points": [
              {
                "id": "A",
                "x": "3",
                "y": "5"
              },
              {
                "id": "B",
                "x": "3",
                "y": "-2"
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
        "caption": "두 포물선 위의 x좌표가 같은 두 점 A, B를 잇는 수직 선분 AB",
        "sourceQid": "Q01"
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
                "2",
                "0",
                "1/3"
              ]
            }
          ],
          "referenceCurves": [
            {
              "id": "g",
              "coefficients": [
                "-5",
                "0",
                "1/3"
              ]
            }
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -4,
            4
          ],
          "viewport": [
            -5,
            5,
            -6,
            8
          ],
          "overlays": {
            "points": [
              {
                "id": "A",
                "x": "3",
                "y": "5"
              },
              {
                "id": "B",
                "x": "3",
                "y": "-2"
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
        "caption": "두 포물선 위의 x좌표가 같은 두 점 A, B를 잇는 수직 선분 AB",
        "sourceQid": "Q01"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 두 이차함수의 함숫값 차를 한 단계로 계산한다.",
    "level": "하",
    "primaryMethod": "y축에 평행한 두 점의 x좌표가 같음을 이용하여 y=1/3 x^2+2와 y=1/3 x^2-5의 함숫값 차를 구한다.",
    "decisiveStep": "두 식에서 (1/3)t^2 항이 소거되어 AB = 2 - (-5) = 7이 된다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 모양"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "상수항 차이만큼 평행이동한 두 포물선 사이의 수직 거리를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "의 길이는?"
          },
          {
            "term": "거리",
            "src": "stem",
            "quote": "의 길이는?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "2 + 5 = 7",
            "evidenceType": "IMPLIED",
            "justification": "y축 방향 평행이동의 차가 두 점 사이 거리가 됨"
          },
          {
            "term": "차",
            "src": "solution",
            "quote": "\\left(\\frac{1}{3}t^2 + 2\\right) - \\left(\\frac{1}{3}t^2 - 5\\right)",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = \\dfrac{1}{3}x^2 + 2$"
          },
          {
            "term": "그래프",
            "src": "stem",
            "quote": "그래프 위의 점"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "solution",
            "quote": "x$좌표가 같다"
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
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_VERTEX_SHIFT",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "평행이동"
    ],
    "content": "이차함수 $y = \\dfrac{3}{4}(x-5)^2$의 그래프에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "꼭짓점의 좌표는 $(5, 0)$이다.",
      "축의 방정식은 $x = 5$이다.",
      "$y = -\\dfrac{3}{4}(x-5)^2$의 그래프와 $x$축에 대하여 대칭이다.",
      "$y = 3x^2$의 그래프보다 폭이 넓다.",
      "$y = \\dfrac{3}{4}x^2$의 그래프를 $x$축의 방향으로 $-5$만큼 평행이동한 것이다."
    ],
    "answer": "⑤",
    "solution": "$y = \\dfrac{3}{4}(x-5)^2$의 그래프는 $y = \\dfrac{3}{4}x^2$의 그래프를 $x$축의 방향으로 $5$만큼 평행이동한 것이다. ① 꼭짓점의 좌표는 $(5, 0)$이다. (참) ② 축의 방정식은 $x = 5$이다. (참) ③ $y$ 대신 $-y$를 대입하면 $y = -\\dfrac{3}{4}(x-5)^2$이므로 $x$축 대칭이다. (참) ④ $\\left|\\dfrac{3}{4}\\right| < |3|$이므로 $y = 3x^2$의 그래프보다 폭이 넓다. (참) ⑤ $x$축의 방향으로 $-5$만큼이 아니라 $+5$만큼 평행이동한 것이다. (거짓) 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "표준형 식의 부호, 대칭, 폭 성질을 다섯 보기별로 대조 판정한다.",
    "level": "중",
    "primaryMethod": "y=(3/4)(x-5)^2의 표준형에서 꼭짓점, 축, 평행이동 방향의 부호, 이차항 계수의 절댓값에 따른 폭을 판별한다.",
    "decisiveStep": "(x-5)^2 꼴은 x축 방향으로 +5만큼 평행이동한 것이므로 -5만큼 이동했다는 ⑤가 틀리다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "표준형 이차함수의 꼭짓점·축·대칭·평행이동·폭 성질을 비교 판정하는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q02",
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
            "quote": "$x$축의 방향으로 $5$만큼 평행이동한 것이다",
            "evidenceType": "NAMED"
          },
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점의 좌표는 $(5, 0)$",
            "evidenceType": "NAMED"
          },
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "\\left|\\dfrac{3}{4}\\right| < |3|",
            "evidenceType": "IMPLIED",
            "justification": "이차항 계수의 절댓값 비교로 그래프 폭을 판정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = \\dfrac{3}{4}(x-5)^2$"
          },
          {
            "term": "그래프",
            "src": "stem",
            "quote": "의 그래프에 대한 설명"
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
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_COMPLETE_SQUARE",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 일반형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "일반형",
      "완전제곱식 변형"
    ],
    "content": "이차함수 $y = -3x^2 + 12x - 5$를 $y = a(x-p)^2 + q$의 꼴로 고칠 때, $a + p + q$의 값은?",
    "choices": [
      "$-2$",
      "$2$",
      "$6$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} y &= -3x^2 + 12x - 5 \\ &= -3(x^2 - 4x) - 5 \\ &= -3(x^2 - 4x + 4 - 4) - 5 \\ &= -3(x - 2)^2 + 12 - 5 \\ &= -3(x - 2)^2 + 7 \\end{aligned}$$ 따라서 $a = -3$, $p = 2$, $q = 7$이므로 $$a + p + q = -3 + 2 + 7 = 6$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "음수 계수를 묶어 완전제곱식으로 고치는 과정에서 상수항 분배 실수를 피해야 한다.",
    "level": "중",
    "primaryMethod": "y=-3x^2+12x-5를 이차항 계수 -3으로 묶어 완전제곱식으로 변형해 a, p, q를 구한다.",
    "decisiveStep": "-3(x^2-4x+4-4)-5 = -3(x-2)^2+7에서 a=-3, p=2, q=7을 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "일반형",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "일반형 이차함수를 표준형으로 변형해 계수 합을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q03",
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
            "term": "완전제곱식",
            "src": "solution",
            "quote": "-3(x^2 - 4x + 4 - 4) - 5",
            "evidenceType": "IMPLIED",
            "justification": "이차항과 일차항을 묶어 완전제곱식 꼴로 변형함"
          },
          {
            "term": "계수",
            "src": "solution",
            "quote": "a = -3$, $p = 2$, $q = 7",
            "evidenceType": "IMPLIED",
            "justification": "표준형 계수 비교로 a, p, q를 결정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = -3x^2 + 12x - 5$"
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
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_STANDARD_PROPS",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "꼭짓점·축"
    ],
    "content": "다음 중 이차함수 $y = -\\dfrac{3}{5}(x+3)^2 - 4$의 그래프에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "$y = -\\dfrac{3}{5}x^2$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 그래프이다.",
      "축의 방정식은 $x = 3$이다.",
      "꼭짓점의 좌표는 $(-3, -4)$이다.",
      "$x < -3$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "$y = -\\dfrac{3}{5}(x-1)^2 + 2$의 그래프를 적절히 평행이동하면 포갤 수 있다."
    ],
    "answer": "②",
    "solution": "$y = -\\dfrac{3}{5}(x+3)^2 - 4$의 그래프는 위로 볼록하고 꼭짓점이 $(-3, -4)$, 축의 방정식이 $x = -3$이다. ① $x$축 방향으로 $-3$, $y$축 방향으로 $-4$만큼 평행이동한 것이다. (참) ② 축의 방정식은 $x = 3$이 아니라 $x = -3$이다. (거짓) ③ 꼭짓점의 좌표는 $(-3, -4)$이다. (참) ④ 위로 볼록하므로 축 $x = -3$의 왼쪽($x < -3$)에서 $x$가 증가하면 $y$도 증가한다. (참) ⑤ 이차항의 계수가 $-\\dfrac{3}{5}$로 같으므로 평행이동하여 포갤 수 있다. (참) 따라서 정답은 ②이다.",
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
    "difficultyReason": "평행이동 부호, 꼭짓점, 축, 증감 구간, 합동 여부를 종합 판정한다.",
    "level": "중",
    "primaryMethod": "표준형 y=-(3/5)(x+3)^2-4에서 꼭짓점 (-3,-4)와 축 x=-3, 증가 구간을 판별한다.",
    "decisiveStep": "(x+3)^2 꼴의 축의 방정식은 x=-3이므로 x=3이라 한 ②가 거짓이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "꼭짓점·축"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "표준형 그래프의 꼭짓점·축·증감·평행이동 합동 성질을 판별하는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q04",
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
            "term": "축",
            "src": "solution",
            "quote": "축의 방정식이 $x = -3$이다",
            "evidenceType": "NAMED"
          },
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점이 $(-3, -4)$",
            "evidenceType": "NAMED"
          },
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "평행이동하여 포갤 수 있다",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = -\\dfrac{3}{5}(x+3)^2 - 4$"
          },
          {
            "term": "그래프",
            "src": "stem",
            "quote": "그래프에 대한 설명"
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
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_COEFF_QUADRANT",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 그래프와 계수",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "그래프와 계수",
      "그래프 위치"
    ],
    "content": "이차함수 $y = ax^2 + bx$에서 $a > 0$, $b < 0$일 때, 이 그래프의 꼭짓점은 제 몇 사분면 위에 있는가?",
    "choices": [
      "제1사분면",
      "제2사분면",
      "제3사분면",
      "제4사분면",
      "$x$축 위"
    ],
    "answer": "④",
    "solution": "주어진 식을 완전제곱식으로 변형하면 $$\\begin{aligned} y &= a\\left(x^2 + \\\\ frac{b}{a}x\\right) \\ &= a\\left(x + \\\\ frac{b}{2a}\\right)^2 - \\\\ frac{b^2}{4a} \\end{aligned}$$ 꼭짓점의 좌표는 $\\left(-\\dfrac{b}{2a},\\ -\\dfrac{b^2}{4a}\\right)$이다. $a > 0$, $b < 0$이므로 $-\\dfrac{b}{2a} > 0$, $\\ -\\dfrac{b^2}{4a} < 0$ 따라서 꼭짓점은 제4사분면 위에 있다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프와 계수 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자 계수의 완전제곱식 변형 후 두 좌표의 부호를 동시에 판정해야 한다.",
    "level": "중",
    "primaryMethod": "y=ax^2+bx를 표준형으로 고쳐 꼭짓점 (-b/(2a), -b^2/(4a))의 x, y좌표 부호를 a>0, b<0 조건으로 판정한다.",
    "decisiveStep": "-b/(2a) > 0이고 -b^2/(4a) < 0이므로 꼭짓점이 제4사분면에 위치한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "그래프와 계수",
      "l4": "그래프 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "계수 부호 조건만으로 꼭짓점의 사분면 위치를 추론하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제 몇 사분면 위에 있는가?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "완전제곱식으로 변형하면",
            "evidenceType": "NAMED"
          },
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점의 좌표는",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = ax^2 + bx$"
          },
          {
            "term": "계수",
            "src": "stem",
            "quote": "a > 0$, $b < 0$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "solution",
            "quote": "-\\dfrac{b}{2a} > 0"
          },
          {
            "term": "음수",
            "src": "solution",
            "quote": "-\\dfrac{b^2}{4a} < 0"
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
    "conceptClusterKey": "M3_QUAD_FUNC_SHIFT_EXPAND",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 꼭짓점형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "꼭짓점형",
      "평행이동"
    ],
    "content": "이차함수 $y = -2x^2$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $-4$만큼 평행이동하면 이차함수 $y = -2x^2 + ax + b$의 그래프와 일치한다. 이때 $a - b$의 값은? (단, $a$, $b$는 상수)",
    "choices": [
      "$-10$",
      "$2$",
      "$10$",
      "$26$",
      "$34$"
    ],
    "answer": "③",
    "solution": "$y = -2x^2$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 식은 $$\\begin{aligned} y &= -2(x + 3)^2 - 4 \\ &= -2(x^2 + 6x + 9) - 4 \\ &= -2x^2 - 12x - 22 \\end{aligned}$$ 따라서 $a = -12$, $b = -22$이므로 $$a - b = -12 - (-22) = 10$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "평행이동 부호 처리와 음수 계수의 이차식 전개를 연속으로 수행한다.",
    "level": "중",
    "primaryMethod": "평행이동한 표준형 y=-2(x+3)^2-4를 전개해 y=-2x^2+ax+b의 계수 a, b를 구한다.",
    "decisiveStep": "-2(x^2+6x+9)-4 = -2x^2-12x-22에서 a=-12, b=-22를 얻어 a-b=10이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "꼭짓점형",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 식을 세워 일반형으로 전개한 뒤 계수 차를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a - b$의 값은?"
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
            "term": "계수",
            "src": "solution",
            "quote": "a = -12$, $b = -22",
            "evidenceType": "IMPLIED",
            "justification": "전개식과 일반형 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = -2x^2$"
          },
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$, $b$는 상수"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_COEFF_SUM",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 그래프와 계수",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "그래프와 계수",
      "조건으로 식 구하기"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 그림과 같을 때, $a + b + c$의 값은?",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "①",
    "solution": "그림에서 포물선의 꼭짓점의 좌표는 $(-1, -5)$이고, $y$축과의 교점의 좌표는 $(0, -3)$이다. 꼭짓점을 이용하여 식을 세우면 $$y = a(x + 1)^2 - 5$$ 점 $(0, -3)$을 대입하면 $$-3 = a(0 + 1)^2 - 5 \\implies a = 2$$ 따라서 $y = 2(x + 1)^2 - 5 = 2x^2 + 4x - 3$이다. $x = 1$을 대입하면 $$a + b + c = 2 + 4 - 3 = 3$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "polynomial-spike-v1",
        "graphPlan": {
          "family": "polynomial",
          "coefficients": [
            "-3",
            "4",
            "2"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -3,
            1.5
          ],
          "viewport": [
            -3.5,
            2,
            -6,
            3
          ],
          "requiredPoints": [
            {
              "id": "V",
              "x": -1,
              "y": -5,
              "label": "(-1,-5)"
            },
            {
              "id": "Y",
              "x": 0,
              "y": -3,
              "label": "(0,-3)"
            }
          ]
        },
        "caption": "꼭짓점이 (-1, -5)이고 y절편이 -3인 이차함수의 그래프",
        "sourceQid": "Q07"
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
            "-3",
            "4",
            "2"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -3,
            1.5
          ],
          "viewport": [
            -3.5,
            2,
            -6,
            3
          ],
          "requiredPoints": [
            {
              "id": "V",
              "x": -1,
              "y": -5,
              "label": "(-1,-5)"
            },
            {
              "id": "Y",
              "x": 0,
              "y": -3,
              "label": "(0,-3)"
            }
          ]
        },
        "caption": "꼭짓점이 (-1, -5)이고 y절편이 -3인 이차함수의 그래프",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점형 식 세우기, 점 대입으로 a 결정, 계수 합 f(1) 계산을 차례로 수행한다.",
    "level": "중",
    "primaryMethod": "그래프에서 꼭짓점 (-1,-5)와 y절편 (0,-3)을 읽어 표준형 y=a(x+1)^2-5의 계수 a를 구한 뒤 x=1을 대입한다.",
    "decisiveStep": "점 (0,-3) 대입으로 a=2를 구하고, a+b+c = f(1) = 3을 계산한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "그래프와 계수",
      "l4": "조건으로 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SUM",
      "templateKey": null,
      "why": "그래프에서 꼭짓점과 한 점을 읽어 이차함수 식을 세우고 계수 합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a + b + c$의 값은?"
          },
          {
            "term": "함숫값",
            "src": "solution",
            "quote": "x = 1$을 대입하면"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점을 이용하여 식을 세우면",
            "evidenceType": "NAMED"
          },
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $(0, -3)$을 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = ax^2 + bx + c$"
          },
          {
            "term": "그래프",
            "src": "stem",
            "quote": "의 그래프가 그림과 같을 때"
          },
          {
            "term": "절편",
            "src": "solution",
            "quote": "y$축과의 교점의 좌표는 $(0, -3)$"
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
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_COEFF_SIGN_INTERCEPT",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 그래프와 계수",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "그래프와 계수",
      "그래프 위치"
    ],
    "content": "그림은 축의 방정식이 $x = 1$이고 한 $x$절편이 $-1$인 이차함수 $y = ax^2 + bx + c$의 그래프이다. 다음 중 옳지 않은 것은?",
    "choices": [
      "$a < 0,\\ b > 0,\\ c > 0$",
      "$a - b + c = 0$",
      "$4a + 2b + c > 0$",
      "$abc < 0$",
      "$a + b + c < 0$"
    ],
    "answer": "⑤",
    "solution": "그래프가 위로 볼록하므로 $a < 0$이다. 축이 $x = 1$이고 한 $x$절편이 $-1$이므로 대칭성에 의해 다른 $x$절편은 $3$이다. 따라서 $f(x) = ax^2 + bx + c = a(x + 1)(x - 3) = ax^2 - 2ax - 3a$이다. ① $a < 0$이므로 $b = -2a > 0$, $c = -3a > 0$이다. (참) ② $a - b + c = f(-1) = 0$이다. (참) ③ $4a + 2b + c = f(2) = a(3)(-1) = -3a > 0$이다. (참) ④ $a < 0$, $b > 0$, $c > 0$이므로 $abc < 0$이다. (참) ⑤ $a + b + c = f(1) = a(2)(-2) = -4a > 0$이므로 음수라 한 ⑤가 틀렸다. (거짓) 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "polynomial-spike-v1",
        "graphPlan": {
          "family": "polynomial",
          "coefficients": [
            "3",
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
            5.5
          ],
          "requiredPoints": [
            {
              "id": "X1",
              "x": -1,
              "y": 0,
              "label": "-1"
            },
            {
              "id": "V",
              "x": 1,
              "y": 4,
              "label": ""
            }
          ],
          "overlays": {
            "lines": [
              {
                "id": "axis",
                "x": "1"
              }
            ]
          }
        },
        "caption": "축이 x=1이고 한 x절편이 -1이며 위로 볼록한 이차함수의 그래프",
        "sourceQid": "Q08"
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
            "3",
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
            5.5
          ],
          "requiredPoints": [
            {
              "id": "X1",
              "x": -1,
              "y": 0,
              "label": "-1"
            },
            {
              "id": "V",
              "x": 1,
              "y": 4,
              "label": ""
            }
          ],
          "overlays": {
            "lines": [
              {
                "id": "axis",
                "x": "1"
              }
            ]
          }
        },
        "caption": "축이 x=1이고 한 x절편이 -1이며 위로 볼록한 이차함수의 그래프",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭성으로 다른 x절편을 추론한 뒤 a, b, c 및 f(-1), f(2), f(1)의 부호를 판정한다.",
    "level": "상",
    "primaryMethod": "대칭축 x=1과 한 x절편 -1로 다른 x절편 3을 구해 f(x)=a(x+1)(x-3)을 세우고 각 함숫값 식의 부호를 판정한다.",
    "decisiveStep": "a+b+c = f(1) = -4a는 a<0이므로 양수여서 ⑤가 거짓이다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "그래프와 계수",
      "l4": "그래프 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "축과 한 x절편이 주어진 그래프에서 계수와 함숫값 식의 부호를 판정하는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_SYMMETRIC_INTERCEPT_DISTANCE",
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q08",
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
            "term": "축",
            "src": "stem",
            "quote": "축의 방정식이 $x = 1$"
          },
          {
            "term": "절편",
            "src": "stem",
            "quote": "한 $x$절편이 $-1$"
          },
          {
            "term": "함숫값",
            "src": "solution",
            "quote": "a + b + c = f(1)",
            "evidenceType": "IMPLIED",
            "justification": "계수 식을 특정 x값에서의 함숫값으로 해석함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = ax^2 + bx + c$"
          },
          {
            "term": "포물선",
            "src": "solution",
            "quote": "그래프가 위로 볼록하므로 $a < 0$"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_AXIS_MONOTONE",
    "category": "이차함수와 그 그래프 > y=ax²의 그래프",
    "tags": [
      "이차함수",
      "이차함수와 그 그래프",
      "y=ax²의 그래프",
      "대칭축·증감"
    ],
    "content": "이차함수 $y = -x^2 - 4ax + 3a$의 그래프는 $x < -4$일 때 $x$의 값이 증가하면 $y$의 값도 증가하고, $x > -4$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다고 한다. 이때 상수 $a$의 값은?",
    "choices": [
      "$-4$",
      "$-2$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "이차항의 계수가 $-1 < 0$이므로 위로 볼록한 포물선이고, 증가와 감소가 바뀌는 경계는 축의 방정식 $x = -4$이다. 식을 완전제곱식으로 변형하면 $$\\begin{aligned} y &= -(x^2 + 4ax) + 3a \\ &= -(x + 2a)^2 + 4a^2 + 3a \\end{aligned}$$ 축의 방정식이 $x = -2a$이므로 $$-2a = -4 \\implies a = 2$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "증감 경계 해석과 일반형의 축 공식을 결합해 일차방정식을 푼다.",
    "level": "중",
    "primaryMethod": "증감이 바뀌는 x=-4가 대칭축임을 이용해 y=-x^2-4ax+3a의 축 x=-2a와 같다고 두고 a를 구한다.",
    "decisiveStep": "-2a = -4에서 a = 2를 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "대칭축·증감"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_AXIS_AND_MONOTONICITY",
      "templateKey": null,
      "why": "증가·감소 경계에서 대칭축을 구해 미지 계수를 결정하는 문항"
    },
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축의 방정식이 $x = -2a$이므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "완전제곱식으로 변형하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = -x^2 - 4ax + 3a$"
          }
        ],
        "condition": [
          {
            "term": "포물선",
            "src": "solution",
            "quote": "위로 볼록한 포물선"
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
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_DEF_BASIC",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "그림은 $\\angle C = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\angle A$, $\\angle B$, $\\angle C$의 대변의 길이를 각각 $a$, $b$, $c$라 할 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "$\\sin A = \\dfrac{a}{c}$",
      "$\\cos A = \\dfrac{b}{c}$",
      "$\\tan A = \\dfrac{c}{b}$",
      "$\\sin B = \\dfrac{b}{c}$",
      "$\\tan B = \\dfrac{b}{a}$"
    ],
    "answer": "③",
    "solution": "$\\angle C = 90^\\circ$이므로 빗변은 $c$, $\\angle A$의 대변은 $a$, $\\angle B$의 대변은 $b$이다. ① $\\sin A = \\dfrac{a}{c}$ (참) ② $\\cos A = \\dfrac{b}{c}$ (참) ③ $\\tan A = \\dfrac{a}{b}$이므로 $\\dfrac{c}{b}$라 한 ③이 틀렸다. (거짓) ④ $\\sin B = \\dfrac{b}{c}$ (참) ⑤ $\\tan B = \\dfrac{b}{a}$ (참) 따라서 정답은 ③이다.",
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
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 3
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
              "from": "B",
              "to": "C",
              "label": "a"
            },
            {
              "from": "C",
              "to": "A",
              "label": "b"
            },
            {
              "from": "A",
              "to": "B",
              "label": "c"
            }
          ]
        },
        "caption": "각 C가 직각이고 세 변의 길이가 a, b, c인 직각삼각형 ABC",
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
            "id": "C",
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
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 3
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
              "from": "B",
              "to": "C",
              "label": "a"
            },
            {
              "from": "C",
              "to": "A",
              "label": "b"
            },
            {
              "from": "A",
              "to": "B",
              "label": "c"
            }
          ]
        },
        "caption": "각 C가 직각이고 세 변의 길이가 a, b, c인 직각삼각형 ABC",
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에서 삼각비의 기본 정의만 직접 확인한다.",
    "level": "하",
    "primaryMethod": "각 C가 직각인 직각삼각형에서 빗변 c와 두 예각 A, B의 대변 a, b를 구분해 sin, cos, tan 정의를 대조한다.",
    "decisiveStep": "tan A = a/b이므로 c/b라고 한 ③이 거짓이다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "직각삼각형 세 변의 문자로 삼각비의 정의를 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q10",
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
            "quote": "\\tan A = \\dfrac{a}{b}",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형에서 탄젠트의 정의 적용"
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SIMILAR_TRANSFER",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "그림과 같이 $\\angle C = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{BC}} = 12$, $\\overline{\\mathrm{AC}} = 5$이다. 변 $\\mathrm{BC}$ 위의 점 $\\mathrm{D}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{E}$라 하고 $\\angle\\mathrm{BDE} = x$라 할 때, $\\cos x$의 값은?",
    "choices": [
      "$\\dfrac{5}{12}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{12}{5}$",
      "$\\dfrac{13}{5}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해 $$\\overline{\\mathrm{AB}} = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$$ $\\triangle\\mathrm{BDE}$와 $\\triangle\\mathrm{BAC}$에서 $\\angle\\mathrm{BED} = \\angle\\mathrm{BCA} = 90^\\circ$이고 $\\angle B$는 공통이므로 $\\triangle\\mathrm{BDE} \\sim \\triangle\\mathrm{BAC}$ (AA 닮음)이다. 따라서 $x = \\angle\\mathrm{BDE} = \\angle A$이므로 $$\\cos x = \\cos A = \\frac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\frac{5}{13}$$ 따라서 정답은 ②이다.",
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
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 12,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5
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
            "id": "AB_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "E",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "D",
              "AB_line"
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
            "id": "CA",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "A"
            ]
          },
          {
            "id": "DE",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "E"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B"
            },
            {
              "vertex": "E",
              "ray1": "D",
              "ray2": "B"
            }
          ],
          "angleArcs": [
            {
              "vertex": "D",
              "ray1": "B",
              "ray2": "E",
              "label": "x"
            }
          ],
          "segmentLabels": [
            {
              "from": "C",
              "to": "A",
              "label": "5"
            },
            {
              "from": "B",
              "to": "C",
              "label": "12"
            }
          ]
        },
        "caption": "직각삼각형 ABC에서 변 BC 위의 점 D로부터 AB에 내린 수선의 발 E와 각 BDE=x",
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
            "id": "C",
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
              "x": 12,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5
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
            "id": "AB_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "E",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "D",
              "AB_line"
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
            "id": "CA",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "A"
            ]
          },
          {
            "id": "DE",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "E"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B"
            },
            {
              "vertex": "E",
              "ray1": "D",
              "ray2": "B"
            }
          ],
          "angleArcs": [
            {
              "vertex": "D",
              "ray1": "B",
              "ray2": "E",
              "label": "x"
            }
          ],
          "segmentLabels": [
            {
              "from": "C",
              "to": "A",
              "label": "5"
            },
            {
              "from": "B",
              "to": "C",
              "label": "12"
            }
          ]
        },
        "caption": "직각삼각형 ABC에서 변 BC 위의 점 D로부터 AB에 내린 수선의 발 E와 각 BDE=x",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리와 직각삼각형의 AA 닮음을 연결해 삼각비를 구한다.",
    "level": "중",
    "primaryMethod": "피타고라스 정리로 빗변 AB=13을 구하고, △BDE∽△BAC 닮음으로 x=∠A임을 찾아 cos A=5/13을 계산한다.",
    "decisiveStep": "△BDE∽△BAC (AA 닮음)로부터 ∠BDE = ∠A를 얻어 cos x = AC/AB = 5/13을 구한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "닮은 직각삼각형으로 각을 옮겨 삼각비 값을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "$\\cos x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "AA 닮음)이다",
            "evidenceType": "NAMED"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "\\overline{\\mathrm{AB}} = \\sqrt{5^2 + 12^2}",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형에서 5-12-13 빗변 길이를 구함"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\mathrm{BC}} = 12$, $\\overline{\\mathrm{AC}} = 5$"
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_QUADRANT_CIRCLE_SEG",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "다음 그림은 반지름의 길이가 $1$인 사분원이다. $\\angle\\mathrm{AOB} = x$, $\\angle\\mathrm{OAB} = y$, $\\angle\\mathrm{OCD} = z$일 때, 다음 삼각비의 값을 선분의 길이로 나타낸 것 중 옳지 않은 것은?",
    "choices": [
      "$\\tan z = \\overline{\\mathrm{OD}}$",
      "$\\sin x = \\overline{\\mathrm{AB}}$",
      "$\\cos x = \\overline{\\mathrm{OB}}$",
      "$\\sin z = \\overline{\\mathrm{OB}}$",
      "$\\tan x = \\overline{\\mathrm{CD}}$"
    ],
    "answer": "①",
    "solution": "사분원의 반지름의 길이가 $1$이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OD}} = 1$이다. 또한 $\\overline{\\mathrm{AB}} \\parallel \\overline{\\mathrm{CD}}$이므로 동위각으로 $\\angle\\mathrm{OAB} = \\angle\\mathrm{OCD}$, 즉 $y = z$이다. ① 직각삼각형 $\\mathrm{ODC}$에서 $\\tan z = \\dfrac{\\overline{\\mathrm{OD}}}{\\overline{\\mathrm{CD}}} = \\dfrac{1}{\\overline{\\mathrm{CD}}}$이므로 $\\overline{\\mathrm{OD}}$와 같지 않다. (거짓) ② 직각삼각형 $\\mathrm{OBA}$에서 $\\sin x = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{OA}}} = \\overline{\\mathrm{AB}}$ (참) ③ 직각삼각형 $\\mathrm{OBA}$에서 $\\cos x = \\dfrac{\\overline{\\mathrm{OB}}}{\\overline{\\mathrm{OA}}} = \\overline{\\mathrm{OB}}$ (참) ④ $\\sin z = \\sin y = \\dfrac{\\overline{\\mathrm{OB}}}{\\overline{\\mathrm{OA}}} = \\overline{\\mathrm{OB}}$ (참) ⑤ 직각삼각형 $\\mathrm{ODC}$에서 $\\tan x = \\dfrac{\\overline{\\mathrm{CD}}}{\\overline{\\mathrm{OD}}} = \\overline{\\mathrm{CD}}$ (참) 따라서 정답은 ①이다.",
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
              "deg": 38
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
              "r": 5.076,
              "deg": 38
            }
          },
          {
            "id": "OA",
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
              "label": "x"
            },
            {
              "vertex": "A",
              "ray1": "O",
              "ray2": "B",
              "label": "y"
            },
            {
              "vertex": "C",
              "ray1": "O",
              "ray2": "D",
              "label": "z"
            }
          ]
        },
        "caption": "반지름이 1인 사분원 O와 수선 AB, 접선 CD 위의 각 x, y, z",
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
              "deg": 38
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
              "r": 5.076,
              "deg": 38
            }
          },
          {
            "id": "OA",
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
              "label": "x"
            },
            {
              "vertex": "A",
              "ray1": "O",
              "ray2": "B",
              "label": "y"
            },
            {
              "vertex": "C",
              "ray1": "O",
              "ray2": "D",
              "label": "z"
            }
          ]
        },
        "caption": "반지름이 1인 사분원 O와 수선 AB, 접선 CD 위의 각 x, y, z",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원 내 두 직각삼각형과 동위각 관계를 이용해 다섯 보기를 판정한다.",
    "level": "중",
    "primaryMethod": "반지름이 1인 사분원에서 OA=OD=1과 동위각 y=z를 이용해 각 삼각비를 선분 길이로 대응시킨다.",
    "decisiveStep": "직각삼각형 ODC에서 tan z = OD/CD = 1/CD이므로 OD라고 한 ①이 틀리다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "반지름 1인 사분원에서 삼각비와 선분 길이의 대응 관계를 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q12",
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
            "src": "stem",
            "quote": "다음 삼각비의 값을 선분의 길이로"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{ODC}$에서"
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SPECIAL_CALC",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "$\\tan 60^\\circ \\times \\cos 30^\\circ + \\sin 90^\\circ \\times \\cos 0^\\circ - 4\\sin 30^\\circ \\times \\cos 60^\\circ$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "③",
    "solution": "특수각의 삼각비 값을 대입하면 $$\\begin{aligned} &\\tan 60^\\circ \\\\ times \\\\ cos 30^\\circ + \\\\ sin 90^\\circ \\\\ times \\\\ cos 0^\\circ - 4\\sin 30^\\circ \\\\ times \\\\ cos 60^\\circ \\ &= \\\\ sqrt{3} \\\\ times \\\\ frac{\\sqrt{3}}{2} + 1 \\\\ times 1 - 4 \\\\ times \\\\ frac{1}{2} \\\\ times \\\\ frac{1}{2} \\ &= \\\\ frac{3}{2} + 1 - 1 = \\\\ frac{3}{2} \\end{aligned}$$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "특수각의 삼각비 값을 직접 대입해 한 번에 계산한다.",
    "level": "하",
    "primaryMethod": "0도, 30도, 60도, 90도의 특수각 삼각비 값을 대입하여 사칙계산한다.",
    "decisiveStep": "√3·(√3/2) + 1·1 - 4·(1/2)·(1/2) = 3/2 + 1 - 1 = 3/2을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE",
      "why": "특수각 삼각비 값을 대입해 식의 값을 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "특수각의 삼각비 값을 대입하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "solution",
            "quote": "특수각의 삼각비"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_HALF_ANGLE_CONSTRUCT",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "30°·45°·60°"
    ],
    "content": "그림은 각 $B$가 직각인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{DC}}$이고 $\\angle\\mathrm{CDB} = 45^\\circ$일 때, $\\tan 22.5^\\circ$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{2}-1}{2}$",
      "$\\sqrt{2}-1$",
      "$2-\\sqrt{2}$",
      "$\\sqrt{2}+1$",
      "$2+\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\mathrm{AD}} = \\overline{\\mathrm{DC}} = d$라 하자. 세 점 $A, D, B$가 한 직선 위에 있으므로 $\\angle\\mathrm{ADC} = 180^\\circ - 45^\\circ = 135^\\circ$이다. $\\triangle\\mathrm{ADC}$는 이등변삼각형이므로 $\\angle A = \\dfrac{180^\\circ - 135^\\circ}{2} = 22.5^\\circ$이다. 직각삼각형 $\\mathrm{DBC}$에서 $\\angle\\mathrm{CDB} = 45^\\circ$, $\\overline{\\mathrm{DC}} = d$이므로 $$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{DB}} = \\frac{\\sqrt{2}}{2}d$$ 따라서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}} + \\overline{\\mathrm{DB}} = d + \\dfrac{\\sqrt{2}}{2}d = \\dfrac{2 + \\sqrt{2}}{2}d$이므로 $$\\begin{aligned} \\\\ tan 22.5^\\circ &= \\\\ frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\\\ frac{\\frac{\\sqrt{2}}{2}d}{\\frac{2+\\sqrt{2}}{2}d} \\ &= \\\\ frac{\\sqrt{2}}{2 + \\\\ sqrt{2}} = \\\\ frac{\\sqrt{2}(2 - \\\\ sqrt{2})}{4 - 2} = \\\\ sqrt{2} - 1 \\end{aligned}$$ 따라서 정답은 ②이다.",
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
              "x": 0,
              "y": 2
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": -2,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": -4.828,
              "y": 0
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
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "D"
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
              "vertex": "D",
              "ray1": "B",
              "ray2": "C",
              "label": "45°"
            }
          ],
          "equalSegments": [
            [
              [
                "A",
                "D"
              ],
              [
                "D",
                "C"
              ]
            ]
          ]
        },
        "caption": "각 B가 직각이고 AD=DC, 각 CDB=45도인 직각삼각형 ABC",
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
              "x": 0,
              "y": 2
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": -2,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": -4.828,
              "y": 0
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
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "D"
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
              "vertex": "D",
              "ray1": "B",
              "ray2": "C",
              "label": "45°"
            }
          ],
          "equalSegments": [
            [
              [
                "A",
                "D"
              ],
              [
                "D",
                "C"
              ]
            ]
          ]
        },
        "caption": "각 B가 직각이고 AD=DC, 각 CDB=45도인 직각삼각형 ABC",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외각과 이등변삼각형 성질로 각을 유도한 뒤 특수각 비와 분모 유리화를 연결한다.",
    "level": "상",
    "primaryMethod": "AD=DC인 이등변삼각형의 외각 성질로 ∠A=22.5°를 구하고, 45° 직각삼각형에서 BC, DB를 d로 나타내어 분모를 유리화한다.",
    "decisiveStep": "tan 22.5° = BC/AB = √2/(2+√2)를 유리화하여 √2-1을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "30°·45°·60°"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "이등변삼각형과 특수각 직각삼각형을 결합해 22.5도의 삼각비를 유도하는 문항"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION_CONJUGATE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "$\\tan 22.5^\\circ$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "\\triangle\\mathrm{ADC}$는 이등변삼각형이므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "유리화",
            "src": "solution",
            "quote": "\\frac{\\sqrt{2}(2 - \\sqrt{2})}{4 - 2} = \\sqrt{2} - 1",
            "evidenceType": "IMPLIED",
            "justification": "분모에 2-√2를 곱해 유리화함"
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
            "quote": "\\angle\\mathrm{CDB} = 45^\\circ$"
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_COMPLEMENT_READ",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\sin 38^\\circ = 0.6157$, $\\cos 38^\\circ = 0.7880$, $\\tan 38^\\circ = 0.7813$일 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "$\\sin 38^\\circ = 0.6157$",
      "$\\cos 52^\\circ = 0.6157$",
      "$\\sin 52^\\circ = 0.7880$",
      "$\\tan 38^\\circ = 0.7813$",
      "$\\tan 52^\\circ = 0.7813$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형에서 두 예각의 합이 $90^\\circ$이므로 $\\sin 52^\\circ = \\cos 38^\\circ = 0.7880$, $\\cos 52^\\circ = \\sin 38^\\circ = 0.6157$이다. 따라서 ①, ②, ③, ④는 모두 옳다. 한편 $\\tan 52^\\circ = \\dfrac{\\sin 52^\\circ}{\\cos 52^\\circ} = \\dfrac{0.7880}{0.6157} \\approx 1.2798$이므로 $0.7813$이라 한 ⑤는 옳지 않다. 따라서 정답은 ⑤이다.",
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
              "deg": 38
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
              "r": 5.076,
              "deg": 38
            }
          },
          {
            "id": "OA",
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
              "label": "38°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "0.6157"
            },
            {
              "from": "O",
              "to": "B",
              "label": "0.7880"
            },
            {
              "from": "C",
              "to": "D",
              "label": "0.7813"
            }
          ]
        },
        "caption": "반지름이 1인 사분원에서 중심각 38도에 대한 선분 길이",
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
              "deg": 38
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
              "r": 5.076,
              "deg": 38
            }
          },
          {
            "id": "OA",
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
              "label": "38°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "0.6157"
            },
            {
              "from": "O",
              "to": "B",
              "label": "0.7880"
            },
            {
              "from": "C",
              "to": "D",
              "label": "0.7813"
            }
          ]
        },
        "caption": "반지름이 1인 사분원에서 중심각 38도에 대한 선분 길이",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여각의 사인·코사인·탄젠트 관계를 이용해 다섯 보기를 판정한다.",
    "level": "중",
    "primaryMethod": "38도와 52도의 여각 관계를 이용해 sin 52°=cos 38°, cos 52°=sin 38°임을 확인하고 tan 52°를 판별한다.",
    "decisiveStep": "tan 52°는 tan 38°의 역수(0.7880/0.6157)이므로 0.7813이 아니다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "사분원 길이로 주어진 38도 삼각비에서 여각 52도의 삼각비를 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q15",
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
            "quote": "\\tan 52^\\circ = \\dfrac{\\sin 52^\\circ}{\\cos 52^\\circ}",
            "evidenceType": "IMPLIED",
            "justification": "여각 관계와 탄젠트 정의로 참·거짓 판정"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_ANGLE_BISECTOR",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "직각삼각형의 변"
    ],
    "content": "다음 그림의 $\\triangle\\mathrm{ABC}$에서 $\\angle C = 90^\\circ$, $\\angle B = 30^\\circ$, $\\overline{\\mathrm{AB}} = 6$이고, $\\angle A$의 이등분선이 $\\overline{\\mathrm{BC}}$와 만나는 점을 $\\mathrm{D}$라 할 때, $\\overline{\\mathrm{CD}}$의 길이는?",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{2\\sqrt{3}}{3}$",
      "$\\sqrt{3}$",
      "$2\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle B = 30^\\circ$, $\\overline{\\mathrm{AB}} = 6$이므로 $$\\overline{\\mathrm{AC}} = 6\\sin 30^\\circ = 3, \\quad \\overline{\\mathrm{BC}} = 6\\cos 30^\\circ = 3\\sqrt{3}$$ $\\overline{\\mathrm{AD}}$는 $\\angle A$의 이등분선이므로 내각의 이등분선 정리에 의해 $$\\overline{\\mathrm{BD}} : \\overline{\\mathrm{CD}} = \\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = 6 : 3 = 2 : 1$$ 따라서 $$\\overline{\\mathrm{CD}} = \\frac{1}{3}\\overline{\\mathrm{BC}} = \\frac{1}{3} \\times 3\\sqrt{3} = \\sqrt{3}$$ 따라서 정답은 ④이다.",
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
              "x": 0,
              "y": 3
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5.196,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 1.732,
              "y": 0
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
              "vertex": "C",
              "ray1": "A",
              "ray2": "B"
            }
          ],
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "A",
              "ray2": "C",
              "label": "30°"
            },
            {
              "vertex": "A",
              "ray1": "C",
              "ray2": "D",
              "label": ""
            },
            {
              "vertex": "A",
              "ray1": "D",
              "ray2": "B",
              "label": ""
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
        "caption": "각 C=90도, 각 B=30도, AB=6인 직각삼각형 ABC와 각 A의 이등분선 AD",
        "sourceQid": "Q16"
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
              "x": 0,
              "y": 3
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5.196,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 1.732,
              "y": 0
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
              "vertex": "C",
              "ray1": "A",
              "ray2": "B"
            }
          ],
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "A",
              "ray2": "C",
              "label": "30°"
            },
            {
              "vertex": "A",
              "ray1": "C",
              "ray2": "D",
              "label": ""
            },
            {
              "vertex": "A",
              "ray1": "D",
              "ray2": "B",
              "label": ""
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
        "caption": "각 C=90도, 각 B=30도, AB=6인 직각삼각형 ABC와 각 A의 이등분선 AD",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각 삼각비로 두 변을 구한 뒤 각의 이등분선 비례식을 적용해야 한다.",
    "level": "중",
    "primaryMethod": "30도 직각삼각형의 변의 길이 AC=3, BC=3√3을 구한 뒤 각의 이등분선 비 2:1로 CD를 구한다.",
    "decisiveStep": "BD:CD = AB:AC = 2:1이므로 CD = (1/3)BC = √3이다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "직각삼각형의 변"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "특수각 직각삼각형의 변의 길이와 내각의 이등분선 정리를 결합한 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{CD}}$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "6\\sin 30^\\circ = 3",
            "evidenceType": "IMPLIED",
            "justification": "30도 특수각 삼각비로 AC, BC 길이를 구함"
          },
          {
            "term": "각의이등분선정리",
            "src": "solution",
            "quote": "내각의 이등분선 정리에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle B = 30^\\circ"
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
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_ALTITUDE_SPLIT",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "보조선 활용"
    ],
    "content": "그림과 같은 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 8$, $\\angle\\mathrm{BAC} = 75^\\circ$, $\\angle\\mathrm{ACB} = 60^\\circ$일 때, $\\overline{\\mathrm{BC}}$의 길이는?",
    "choices": [
      "$4(\\sqrt{3}+1)$",
      "$4(\\sqrt{3}-1)$",
      "$4\\sqrt{3}$",
      "$8\\sqrt{3}$",
      "$8(\\sqrt{3}-1)$"
    ],
    "answer": "①",
    "solution": "삼각형의 세 내각의 합은 $180^\\circ$이므로 $$\\angle B = 180^\\circ - 75^\\circ - 60^\\circ = 45^\\circ$$ 점 $A$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하자. 직각삼각형 $\\mathrm{AHC}$에서 $\\overline{\\mathrm{AC}} = 8$, $\\angle C = 60^\\circ$이므로 $$\\overline{\\mathrm{AH}} = 8\\sin 60^\\circ = 4\\sqrt{3}, \\quad \\overline{\\mathrm{CH}} = 8\\cos 60^\\circ = 4$$ 직각삼각형 $\\mathrm{ABH}$에서 $\\angle B = 45^\\circ$이므로 $\\overline{\\mathrm{BH}} = \\overline{\\mathrm{AH}} = 4\\sqrt{3}$이다. 따라서 $$\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = 4\\sqrt{3} + 4 = 4(\\sqrt{3} + 1)$$ 따라서 정답은 ①이다.",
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
              "x": 10.928,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6.928,
              "y": 6.928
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
              "vertex": "A",
              "ray1": "B",
              "ray2": "C",
              "label": "75°"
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
              "from": "C",
              "to": "A",
              "label": "8"
            }
          ]
        },
        "caption": "AC=8, 각 BAC=75도, 각 ACB=60도인 삼각형 ABC",
        "sourceQid": "Q17"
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
              "x": 10.928,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6.928,
              "y": 6.928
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
              "vertex": "A",
              "ray1": "B",
              "ray2": "C",
              "label": "75°"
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
              "from": "C",
              "to": "A",
              "label": "8"
            }
          ]
        },
        "caption": "AC=8, 각 BAC=75도, 각 ACB=60도인 삼각형 ABC",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "75도 각을 수선으로 45도와 30도로 분할하는 보조선 발상이 필요하다.",
    "level": "중",
    "primaryMethod": "∠B=45°를 구하고 A에서 BC에 수선 AH를 내려 60°·45° 두 직각삼각형으로 분할해 BH와 CH를 합산한다.",
    "decisiveStep": "CH=4, AH=BH=4√3을 각각 구해 BC=4(√3+1)을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "보조선 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "일반 삼각형에 수선을 내려 두 특수각 직각삼각형으로 나누어 변 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{BC}}$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "보조선",
            "src": "solution",
            "quote": "내린 수선의 발을 $\\mathrm{H}$라 하자",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 A에서 변 BC에 수선 보조선을 그어 두 직각삼각형으로 분할함"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "8\\sin 60^\\circ = 4\\sqrt{3}",
            "evidenceType": "IMPLIED",
            "justification": "60도와 45도 특수각 삼각비 적용"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle\\mathrm{BAC} = 75^\\circ"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_TAPE_PARALLELOGRAM",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "다각형의 길이·넓이"
    ],
    "content": "폭이 각각 $4$, $7$로 일정한 두 종이 테이프가 그림과 같이 $30^\\circ$의 각을 이루며 겹쳐져 있을 때, 겹쳐진 사각형 $\\mathrm{ABCD}$의 둘레의 길이는?",
    "choices": [
      "$22$",
      "$33$",
      "$44$",
      "$48$",
      "$56$"
    ],
    "answer": "③",
    "solution": "두 종이 테이프의 마주 보는 변이 각각 평행하므로 겹쳐진 사각형 $\\mathrm{ABCD}$는 평행사변형이다. 각 테이프의 폭 $4$와 $7$은 평행사변형의 두 이웃한 변에 대한 높이이다. 두 테이프가 이루는 각이 $30^\\circ$이므로 $$\\overline{\\mathrm{AB}} = \\frac{4}{\\sin 30^\\circ} = \\frac{4}{\\frac{1}{2}} = 8$$ $$\\overline{\\mathrm{BC}} = \\frac{7}{\\sin 30^\\circ} = \\frac{7}{\\frac{1}{2}} = 14$$ 따라서 사각형 $\\mathrm{ABCD}$의 둘레의 길이는 $$2(8 + 14) = 44$$ 따라서 정답은 ③이다.",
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
              "x": 7,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.464,
              "y": 2
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10.464,
              "y": 2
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
              "label": "30°"
            }
          ]
        },
        "caption": "폭이 4와 7인 두 종이 테이프가 30도로 겹쳐 만들어진 평행사변형 ABCD",
        "sourceQid": "Q18"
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
              "x": 7,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.464,
              "y": 2
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 10.464,
              "y": 2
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
              "label": "30°"
            }
          ]
        },
        "caption": "폭이 4와 7인 두 종이 테이프가 30도로 겹쳐 만들어진 평행사변형 ABCD",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "테이프 폭이 평행사변형의 수직 높이임을 파악해 두 변을 각각 구해야 한다.",
    "level": "중",
    "primaryMethod": "겹쳐진 사각형 ABCD가 평행사변형임을 파악하고 각 테이프의 폭을 높이로 두어 sin 30°로 두 변의 길이를 구한다.",
    "decisiveStep": "AB = 4/sin 30° = 8, BC = 7/sin 30° = 14를 구해 둘레 2(8+14)=44를 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "겹쳐진 종이 테이프의 폭과 사잇각으로 평행사변형 둘레를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_PARALLELOGRAM_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "둘레의 길이는?"
          }
        ],
        "method": [
          {
            "term": "평행사변형",
            "src": "solution",
            "quote": "사각형 $\\mathrm{ABCD}$는 평행사변형이다",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\frac{4}{\\sin 30^\\circ}",
            "evidenceType": "IMPLIED",
            "justification": "높이와 사잇각 30도의 사인값으로 변 길이를 구함"
          }
        ],
        "given": [
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $\\mathrm{ABCD}$"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "30^\\circ$의 각"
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
    "conceptClusterKey": "M3_TRIG_TRI_AREA_EQUAL",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "삼각형의 높이·넓이"
    ],
    "content": "그림에서 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{BC}} = 9$, $\\angle\\mathrm{ABC} = 60^\\circ$인 $\\triangle\\mathrm{ABC}$의 넓이와 $\\overline{\\mathrm{EF}} = 6\\sqrt{3}$, $\\angle\\mathrm{EFD} = 120^\\circ$인 $\\triangle\\mathrm{DEF}$의 넓이가 같을 때, $\\overline{\\mathrm{DF}}$의 길이는?",
    "choices": [
      "$3\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$4\\sqrt{2}$",
      "$6$",
      "$6\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$\\triangle\\mathrm{ABC}$의 넓이는 $$\\frac{1}{2} \\times 8 \\times 9 \\times \\sin 60^\\circ = 36 \\times \\frac{\\sqrt{3}}{2} = 18\\sqrt{3}$$ $\\overline{\\mathrm{DF}} = x$라 하면 $\\angle\\mathrm{EFD} = 120^\\circ$는 둔각이므로 $\\triangle\\mathrm{DEF}$의 넓이는 $$\\begin{aligned} \\\\ frac{1}{2} \\\\ times 6\\sqrt{3} \\\\ times x \\\\ times \\\\ sin(180^\\circ - 120^\\circ) &= 3\\sqrt{3}x \\\\ times \\\\ frac{\\sqrt{3}}{2} \\ &= \\\\ frac{9}{2}x \\end{aligned}$$ 두 삼각형의 넓이가 같으므로 $$\\frac{9}{2}x = 18\\sqrt{3} \\implies x = 4\\sqrt{3}$$ 따라서 정답은 ②이다.",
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
              "x": 4.5,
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
              "r": 4,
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
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6.5,
              "y": 0
            }
          },
          {
            "id": "F",
            "op": "SOURCE_POINT",
            "args": {
              "x": 11.7,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "F"
            ],
            "args": {
              "r": 3.5,
              "deg": 60
            }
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
            "id": "EF",
            "op": "SEGMENT",
            "inputs": [
              "E",
              "F"
            ]
          },
          {
            "id": "FD",
            "op": "SEGMENT",
            "inputs": [
              "F",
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
              "label": "60°"
            },
            {
              "vertex": "F",
              "ray1": "D",
              "ray2": "E",
              "label": "120°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "8"
            },
            {
              "from": "B",
              "to": "C",
              "label": "9"
            },
            {
              "from": "E",
              "to": "F",
              "label": "6√3"
            }
          ]
        },
        "caption": "넓이가 같은 예각삼각형 ABC(60도)와 둔각삼각형 DEF(120도)",
        "sourceQid": "Q19"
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
              "x": 4.5,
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
              "r": 4,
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
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6.5,
              "y": 0
            }
          },
          {
            "id": "F",
            "op": "SOURCE_POINT",
            "args": {
              "x": 11.7,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "F"
            ],
            "args": {
              "r": 3.5,
              "deg": 60
            }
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
            "id": "EF",
            "op": "SEGMENT",
            "inputs": [
              "E",
              "F"
            ]
          },
          {
            "id": "FD",
            "op": "SEGMENT",
            "inputs": [
              "F",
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
              "label": "60°"
            },
            {
              "vertex": "F",
              "ray1": "D",
              "ray2": "E",
              "label": "120°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "8"
            },
            {
              "from": "B",
              "to": "C",
              "label": "9"
            },
            {
              "from": "E",
              "to": "F",
              "label": "6√3"
            }
          ]
        },
        "caption": "넓이가 같은 예각삼각형 ABC(60도)와 둔각삼각형 DEF(120도)",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "예각과 둔각 삼각형 넓이 공식을 모두 적용해 등식을 풀어야 한다.",
    "level": "중",
    "primaryMethod": "예각삼각형 ABC와 둔각삼각형 DEF의 넓이 공식을 각각 세워 등식으로 두고 DF의 길이를 구한다.",
    "decisiveStep": "(1/2)·6√3·x·sin 60° = 18√3에서 (9/2)x = 18√3이므로 x = 4√3이다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 높이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "삼각비를 이용한 예각·둔각삼각형의 넓이 공식으로 미지 변의 길이를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{DF}}$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "두 삼각형의 넓이가 같으므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\sin(180^\\circ - 120^\\circ)",
            "evidenceType": "IMPLIED",
            "justification": "둔각삼각형의 넓이 공식에 보각의 사인을 적용함"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "\\triangle\\mathrm{ABC}$의 넓이"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle\\mathrm{EFD} = 120^\\circ"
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_CHORD_PERP",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심에서 현에 내린 수선"
    ],
    "content": "다음 두 원 $O$에서 $x + y$의 값은? (단, $\\overline{\\mathrm{OM}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{ON}} \\perp \\overline{\\mathrm{CD}}$)",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "원의 중심에서 현에 내린 수선은 그 현을 이등분한다. 첫째 그림에서 $\\overline{\\mathrm{AM}} = \\dfrac{30}{2} = 15$이므로 직각삼각형 $\\mathrm{OMA}$에서 $$x = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$$ 둘째 그림에서 $\\overline{\\mathrm{OA}}^2 = 6^2 + 7^2 = 36 + 49 = 85$이다. 또한 $\\overline{\\mathrm{ND}} = \\dfrac{18}{2} = 9$이므로 직각삼각형 $\\mathrm{OND}$에서 $\\overline{\\mathrm{OD}} = \\overline{\\mathrm{OA}}$를 이용하면 $$y = \\sqrt{85 - 9^2} = \\sqrt{85 - 81} = \\sqrt{4} = 2$$ 따라서 $x + y = 17 + 2 = 19$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "composite-panels-v1",
        "panelLayout": "HORIZONTAL",
        "panels": [
          {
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
                  "x": -3,
                  "y": -1.6
                }
              },
              {
                "id": "B",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 3,
                  "y": -1.6
                }
              },
              {
                "id": "M",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 0,
                  "y": -1.6
                }
              },
              {
                "id": "C",
                "op": "CIRCLE_CENTER_RADIUS",
                "inputs": [
                  "O"
                ],
                "args": {
                  "r": 3.4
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
                "id": "OM",
                "op": "SEGMENT",
                "inputs": [
                  "O",
                  "M"
                ]
              },
              {
                "id": "OA",
                "op": "SEGMENT",
                "inputs": [
                  "O",
                  "A"
                ]
              }
            ],
            "planeMarks": {
              "rightAngles": [
                {
                  "vertex": "M",
                  "ray1": "O",
                  "ray2": "A"
                }
              ],
              "segmentLabels": [
                {
                  "from": "O",
                  "to": "M",
                  "label": "8"
                },
                {
                  "from": "O",
                  "to": "A",
                  "label": "x"
                },
                {
                  "from": "A",
                  "to": "B",
                  "label": "30"
                }
              ]
            }
          },
          {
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
                  "x": -2.3,
                  "y": 2
                }
              },
              {
                "id": "B",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 2.3,
                  "y": 2
                }
              },
              {
                "id": "M",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 0,
                  "y": 2
                }
              },
              {
                "id": "C",
                "op": "SOURCE_POINT",
                "args": {
                  "x": -3,
                  "y": -0.7
                }
              },
              {
                "id": "D",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 3,
                  "y": -0.7
                }
              },
              {
                "id": "N",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 0,
                  "y": -0.7
                }
              },
              {
                "id": "C1",
                "op": "CIRCLE_CENTER_RADIUS",
                "inputs": [
                  "O"
                ],
                "args": {
                  "r": 3.05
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
                "id": "CD",
                "op": "SEGMENT",
                "inputs": [
                  "C",
                  "D"
                ]
              },
              {
                "id": "OM",
                "op": "SEGMENT",
                "inputs": [
                  "O",
                  "M"
                ]
              },
              {
                "id": "ON",
                "op": "SEGMENT",
                "inputs": [
                  "O",
                  "N"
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
              }
            ],
            "planeMarks": {
              "rightAngles": [
                {
                  "vertex": "M",
                  "ray1": "O",
                  "ray2": "A"
                },
                {
                  "vertex": "N",
                  "ray1": "O",
                  "ray2": "D"
                }
              ],
              "segmentLabels": [
                {
                  "from": "O",
                  "to": "M",
                  "label": "6"
                },
                {
                  "from": "A",
                  "to": "M",
                  "label": "7"
                },
                {
                  "from": "O",
                  "to": "N",
                  "label": "y"
                },
                {
                  "from": "C",
                  "to": "D",
                  "label": "18"
                }
              ]
            }
          }
        ],
        "caption": "원의 중심에서 현에 내린 수선과 반지름을 구하는 두 원의 그림",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "capability": "composite-panels-v1",
        "panelLayout": "HORIZONTAL",
        "panels": [
          {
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
                  "x": -3,
                  "y": -1.6
                }
              },
              {
                "id": "B",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 3,
                  "y": -1.6
                }
              },
              {
                "id": "M",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 0,
                  "y": -1.6
                }
              },
              {
                "id": "C",
                "op": "CIRCLE_CENTER_RADIUS",
                "inputs": [
                  "O"
                ],
                "args": {
                  "r": 3.4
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
                "id": "OM",
                "op": "SEGMENT",
                "inputs": [
                  "O",
                  "M"
                ]
              },
              {
                "id": "OA",
                "op": "SEGMENT",
                "inputs": [
                  "O",
                  "A"
                ]
              }
            ],
            "planeMarks": {
              "rightAngles": [
                {
                  "vertex": "M",
                  "ray1": "O",
                  "ray2": "A"
                }
              ],
              "segmentLabels": [
                {
                  "from": "O",
                  "to": "M",
                  "label": "8"
                },
                {
                  "from": "O",
                  "to": "A",
                  "label": "x"
                },
                {
                  "from": "A",
                  "to": "B",
                  "label": "30"
                }
              ]
            }
          },
          {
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
                  "x": -2.3,
                  "y": 2
                }
              },
              {
                "id": "B",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 2.3,
                  "y": 2
                }
              },
              {
                "id": "M",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 0,
                  "y": 2
                }
              },
              {
                "id": "C",
                "op": "SOURCE_POINT",
                "args": {
                  "x": -3,
                  "y": -0.7
                }
              },
              {
                "id": "D",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 3,
                  "y": -0.7
                }
              },
              {
                "id": "N",
                "op": "SOURCE_POINT",
                "args": {
                  "x": 0,
                  "y": -0.7
                }
              },
              {
                "id": "C1",
                "op": "CIRCLE_CENTER_RADIUS",
                "inputs": [
                  "O"
                ],
                "args": {
                  "r": 3.05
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
                "id": "CD",
                "op": "SEGMENT",
                "inputs": [
                  "C",
                  "D"
                ]
              },
              {
                "id": "OM",
                "op": "SEGMENT",
                "inputs": [
                  "O",
                  "M"
                ]
              },
              {
                "id": "ON",
                "op": "SEGMENT",
                "inputs": [
                  "O",
                  "N"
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
              }
            ],
            "planeMarks": {
              "rightAngles": [
                {
                  "vertex": "M",
                  "ray1": "O",
                  "ray2": "A"
                },
                {
                  "vertex": "N",
                  "ray1": "O",
                  "ray2": "D"
                }
              ],
              "segmentLabels": [
                {
                  "from": "O",
                  "to": "M",
                  "label": "6"
                },
                {
                  "from": "A",
                  "to": "M",
                  "label": "7"
                },
                {
                  "from": "O",
                  "to": "N",
                  "label": "y"
                },
                {
                  "from": "C",
                  "to": "D",
                  "label": "18"
                }
              ]
            }
          }
        ],
        "caption": "원의 중심에서 현에 내린 수선과 반지름을 구하는 두 원의 그림",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원에서 현의 수직이등분 성질과 피타고라스 정리를 각각 적용해 합을 구한다.",
    "level": "하",
    "primaryMethod": "원의 중심에서 현에 내린 수선이 현을 이등분하는 성질과 직각삼각형 피타고라스 정리를 두 원에 각각 적용한다.",
    "decisiveStep": "x = √(8^2+15^2) = 17, y = √(85-9^2) = 2를 구해 합 19를 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심에서 현에 내린 수선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "중심에서 현에 내린 수선의 성질로 반지름과 거리를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x + y$의 값은?"
          }
        ],
        "method": [
          {
            "term": "현",
            "src": "solution",
            "quote": "원의 중심에서 현에 내린 수선은 그 현을 이등분한다",
            "evidenceType": "NAMED"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "\\sqrt{8^2 + 15^2}",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형에서 피타고라스 정리로 빗변 및 수선 거리 계산"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "두 원 $O$"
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_ARC_RADIUS",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "현의 수직이등분선과 중심"
    ],
    "content": "그림에서 $\\stackrel{\\frown}{\\mathrm{AB}}$는 원의 일부분이다. 점 $\\mathrm{M}$은 $\\overline{\\mathrm{AB}}$의 중점이고 $\\overline{\\mathrm{CM}} \\perp \\overline{\\mathrm{AB}}$이다. $\\overline{\\mathrm{AM}} = 12$, $\\overline{\\mathrm{CM}} = 6$일 때, 이 원의 반지름의 길이는?",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "원의 중심을 $O$, 반지름의 길이를 $r$이라 하자. 현 $\\mathrm{AB}$의 수직이등분선 $\\mathrm{CM}$의 연장선은 원의 중심 $O$를 지나므로 $\\overline{\\mathrm{OM}} = r - 6$이다. 직각삼각형 $\\mathrm{OMA}$에서 피타고라스 정리에 의해 $$\\begin{aligned} r^2 &= (r - 6)^2 + 12^2 \\ r^2 &= r^2 - 12r + 36 + 144 \\ 12r &= 180 \\\\ implies r = 15 \\end{aligned}$$ 따라서 정답은 ①이다.",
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
            "id": "M",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 2.25
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 3.75
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": -3,
              "y": 2.25
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3,
              "y": 2.25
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
            "id": "CM",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "M"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "O",
              "radius": 3.75,
              "startDeg": 37,
              "endDeg": 143
            }
          ],
          "rightAngles": [
            {
              "vertex": "M",
              "ray1": "C",
              "ray2": "B"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "M",
              "label": "12"
            },
            {
              "from": "C",
              "to": "M",
              "label": "6"
            }
          ]
        },
        "caption": "현 AB의 중점 M과 수선 CM으로 이루어진 원의 일부분(활꼴)",
        "sourceQid": "Q21"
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
            "id": "M",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 2.25
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 3.75
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": -3,
              "y": 2.25
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3,
              "y": 2.25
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
            "id": "CM",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "M"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "O",
              "radius": 3.75,
              "startDeg": 37,
              "endDeg": 143
            }
          ],
          "rightAngles": [
            {
              "vertex": "M",
              "ray1": "C",
              "ray2": "B"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "M",
              "label": "12"
            },
            {
              "from": "C",
              "to": "M",
              "label": "6"
            }
          ]
        },
        "caption": "현 AB의 중점 M과 수선 CM으로 이루어진 원의 일부분(활꼴)",
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 중심 O를 보조선으로 잡아 반지름 r에 대한 방정식을 세워야 한다.",
    "level": "중",
    "primaryMethod": "현 AB의 수직이등분선 CM의 연장선 위에 원의 중심 O가 있음을 이용해 OM=r-6으로 두고 직각삼각형 OMA에서 방정식을 세운다.",
    "decisiveStep": "r^2 = (r-6)^2 + 12^2에서 12r = 180이므로 반지름 r = 15이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "현의 수직이등분선과 중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "원의 일부인 활꼴에서 현의 수직이등분선 성질로 반지름을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q21",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "반지름의 길이는?"
          }
        ],
        "method": [
          {
            "term": "수직이등분선",
            "src": "solution",
            "quote": "수직이등분선 $\\mathrm{CM}$의 연장선",
            "evidenceType": "NAMED"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "r^2 &= (r - 6)^2 + 12^2",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형 OMA에 피타고라스 정리를 적용해 반지름 방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "활꼴",
            "src": "stem",
            "quote": "원의 일부분이다",
            "evidenceType": "IMPLIED",
            "justification": "현과 호로 이루어진 원의 일부분"
          },
          {
            "term": "현",
            "src": "stem",
            "quote": "점 $\\mathrm{M}$은 $\\overline{\\mathrm{AB}}$의 중점"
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_SEMICIRCLE_TANGENT",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "그림에서 $\\overline{\\mathrm{AB}}$는 반원 $O$의 지름이고, $\\overline{\\mathrm{AC}}$, $\\overline{\\mathrm{BD}}$, $\\overline{\\mathrm{CD}}$는 반원 $O$에 접한다. $\\overline{\\mathrm{AC}} = 3$, $\\overline{\\mathrm{BD}} = 12$일 때, 반원 $O$의 지름 $\\overline{\\mathrm{AB}}$의 길이는?",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{CD}}$와 반원 $O$의 접점을 $\\mathrm{T}$라 하면 원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $$\\overline{\\mathrm{CT}} = \\overline{\\mathrm{CA}} = 3, \\quad \\overline{\\mathrm{DT}} = \\overline{\\mathrm{DB}} = 12$$ 따라서 $\\overline{\\mathrm{CD}} = 3 + 12 = 15$이다. 점 $C$에서 $\\overline{\\mathrm{BD}}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\square\\mathrm{ABHC}$는 직사각형이므로 $\\overline{\\mathrm{CH}} = \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{DH}} = 12 - 3 = 9$이다. 직각삼각형 $\\mathrm{CHD}$에서 피타고라스 정리에 의해 $$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CH}} = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12$$ 따라서 정답은 ④이다.",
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
              "x": -6,
              "y": 0
            }
          },
          {
            "id": "B",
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
              "x": -6,
              "y": 1.5
            }
          },
          {
            "id": "D",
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
              "radius": 6,
              "startDeg": 0,
              "endDeg": 180
            }
          ],
          "rightAngles": [
            {
              "vertex": "A",
              "ray1": "C",
              "ray2": "B"
            },
            {
              "vertex": "B",
              "ray1": "D",
              "ray2": "A"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "C",
              "label": "3"
            },
            {
              "from": "B",
              "to": "D",
              "label": "12"
            }
          ]
        },
        "caption": "지름 AB인 반원 O에 접하는 세 선분 AC, BD, CD로 이루어진 사다리꼴",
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
              "x": -6,
              "y": 0
            }
          },
          {
            "id": "B",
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
              "x": -6,
              "y": 1.5
            }
          },
          {
            "id": "D",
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
              "radius": 6,
              "startDeg": 0,
              "endDeg": 180
            }
          ],
          "rightAngles": [
            {
              "vertex": "A",
              "ray1": "C",
              "ray2": "B"
            },
            {
              "vertex": "B",
              "ray1": "D",
              "ray2": "A"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "C",
              "label": "3"
            },
            {
              "from": "B",
              "to": "D",
              "label": "12"
            }
          ]
        },
        "caption": "지름 AB인 반원 O에 접하는 세 선분 AC, BD, CD로 이루어진 사다리꼴",
        "sourceQid": "Q22"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이 합과 직각사다리꼴 수선 보조선을 결합해 피타고라스 정리를 적용한다.",
    "level": "상",
    "primaryMethod": "접선 길이 성질로 CD=3+12=15를 구하고, C에서 BD에 수선 CH를 내려 직각삼각형 CHD에서 AB=CH를 계산한다.",
    "decisiveStep": "DH=12-3=9, CD=15인 직각삼각형에서 √(15^2-9^2)=12를 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "반원에 외접하는 직각사다리꼴에서 접선 길이 성질과 수선 보조선으로 지름을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q22",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "지름 $\\overline{\\mathrm{AB}}$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "두 접선의 길이는 같으므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "보조선",
            "src": "solution",
            "quote": "내린 수선의 발을 $\\mathrm{H}$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "점 C에서 BD에 수선을 내려 직사각형과 직각삼각형으로 분할함"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "\\sqrt{15^2 - 9^2}",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형 CHD에서 피타고라스 정리 적용"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "반원 $O$"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "반원 $O$에 접한다"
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
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3_QUAD_FUNC_TRIANGLE_AREA",
    "category": "이차함수 y=ax²+bx+c의 그래프 > 일반형",
    "tags": [
      "이차함수",
      "이차함수 y=ax²+bx+c의 그래프",
      "일반형",
      "완전제곱식 변형"
    ],
    "content": "그림은 이차함수 $y = -2x^2 + 8x + 24$의 그래프이다. 꼭짓점을 $\\mathrm{A}$, $x$축과의 두 교점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이를 구하여라.",
    "choices": [],
    "answer": "128",
    "solution": "주어진 식을 완전제곱식으로 변형하면 $$\\begin{aligned} y &= -2x^2 + 8x + 24 \\ &= -2(x^2 - 4x) + 24 \\ &= -2(x - 2)^2 + 32 \\end{aligned}$$ 따라서 꼭짓점 $\\mathrm{A}$의 좌표는 $(2, 32)$이므로 삼각형의 높이는 $32$이다. $x$축과의 교점을 구하기 위해 $y = 0$을 대입하면 $$\\begin{aligned} -2x^2 + 8x + 24 &= 0 \\ x^2 - 4x - 12 &= 0 \\ (x - 6)(x + 2) &= 0 \\end{aligned}$$ 따라서 두 교점은 $(-2, 0)$, $(6, 0)$이므로 $\\overline{\\mathrm{BC}} = 6 - (-2) = 8$이다. 그러므로 $\\triangle\\mathrm{ABC}$의 넓이는 $$\\frac{1}{2} \\times 8 \\times 32 = 128$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "polynomial-spike-v1",
        "graphPlan": {
          "family": "polynomial",
          "coefficients": [
            "24",
            "8",
            "-2"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -3,
            7
          ],
          "viewport": [
            -3.5,
            7.5,
            -5,
            36
          ],
          "requiredPoints": [
            {
              "id": "A",
              "x": 2,
              "y": 32,
              "label": "A"
            },
            {
              "id": "B",
              "x": -2,
              "y": 0,
              "label": "B"
            },
            {
              "id": "C",
              "x": 6,
              "y": 0,
              "label": "C"
            }
          ],
          "overlays": {
            "polygons": [
              {
                "id": "T",
                "points": [
                  "A",
                  "B",
                  "C"
                ]
              }
            ]
          }
        },
        "caption": "포물선 y=-2x^2+8x+24의 꼭짓점 A와 x축 교점 B, C로 이루어진 삼각형 ABC",
        "sourceQid": "Q23"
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
            "24",
            "8",
            "-2"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -3,
            7
          ],
          "viewport": [
            -3.5,
            7.5,
            -5,
            36
          ],
          "requiredPoints": [
            {
              "id": "A",
              "x": 2,
              "y": 32,
              "label": "A"
            },
            {
              "id": "B",
              "x": -2,
              "y": 0,
              "label": "B"
            },
            {
              "id": "C",
              "x": 6,
              "y": 0,
              "label": "C"
            }
          ],
          "overlays": {
            "polygons": [
              {
                "id": "T",
                "points": [
                  "A",
                  "B",
                  "C"
                ]
              }
            ]
          }
        },
        "caption": "포물선 y=-2x^2+8x+24의 꼭짓점 A와 x축 교점 B, C로 이루어진 삼각형 ABC",
        "sourceQid": "Q23"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 변형(높이)과 이차방정식 풀이(밑변) 두 단계를 결합해 넓이를 계산한다.",
    "level": "중",
    "primaryMethod": "y=-2x^2+8x+24를 표준형으로 고쳐 꼭짓점 y좌표(높이 32)를 구하고, y=0 방정식의 두 근 차(밑변 8)로 넓이를 구한다.",
    "decisiveStep": "꼭짓점 (2,32)와 두 x절편 -2, 6을 구해 넓이 (1/2)×8×32=128을 얻는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax²+bx+c의 그래프",
      "l3": "일반형",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "포물선의 꼭짓점과 두 x절편이 만드는 삼각형의 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_TRINOMIAL_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q23",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "$\\triangle\\mathrm{ABC}$의 넓이를 구하여라."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "완전제곱식으로 변형하면",
            "evidenceType": "NAMED"
          },
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x - 6)(x + 2) &= 0",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식을 인수분해하여 두 x절편을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y = -2x^2 + 8x + 24$"
          },
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "꼭짓점을 $\\mathrm{A}$"
          },
          {
            "term": "절편",
            "src": "solution",
            "quote": "x$축과의 교점을 구하기 위해"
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
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_QUAD_SPLIT_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "다각형의 길이·넓이"
    ],
    "content": "그림과 같이 $\\angle C = 90^\\circ$인 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AD}} = 5$, $\\overline{\\mathrm{CD}} = 12$, $\\angle\\mathrm{ADB} = 30^\\circ$, $\\angle\\mathrm{DBC} = 60^\\circ$일 때, 사각형 $\\mathrm{ABCD}$의 넓이를 구하여라.",
    "choices": [],
    "answer": "$34\\sqrt{3}$",
    "solution": "직각삼각형 $\\mathrm{BCD}$에서 $\\angle C = 90^\\circ$, $\\angle\\mathrm{DBC} = 60^\\circ$이므로 $$\\overline{\\mathrm{BC}} = \\frac{12}{\\tan 60^\\circ} = \\frac{12}{\\sqrt{3}} = 4\\sqrt{3}$$ $$\\overline{\\mathrm{BD}} = \\frac{12}{\\sin 60^\\circ} = 12 \\times \\frac{2}{\\sqrt{3}} = 8\\sqrt{3}$$ 따라서 $\\triangle\\mathrm{BCD}$의 넓이는 $$\\frac{1}{2} \\times 12 \\times 4\\sqrt{3} = 24\\sqrt{3}$$ 한편 $\\triangle\\mathrm{ABD}$의 넓이는 $$\\frac{1}{2} \\times \\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{BD}} \\times \\sin 30^\\circ = \\frac{1}{2} \\times 5 \\times 8\\sqrt{3} \\times \\frac{1}{2} = 10\\sqrt{3}$$ 그러므로 사각형 $\\mathrm{ABCD}$의 넓이는 $$24\\sqrt{3} + 10\\sqrt{3} = 34\\sqrt{3}$$",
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
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 3.464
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
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.835,
              "y": 1.25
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
          "rightAngles": [
            {
              "vertex": "C",
              "ray1": "B",
              "ray2": "D"
            }
          ],
          "angleArcs": [
            {
              "vertex": "D",
              "ray1": "B",
              "ray2": "A",
              "label": "30°"
            },
            {
              "vertex": "B",
              "ray1": "D",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "D",
              "label": "5"
            },
            {
              "from": "C",
              "to": "D",
              "label": "12"
            }
          ]
        },
        "caption": "대각선 BD로 나뉜 직각삼각형 BCD와 삼각형 ABD로 이루어진 사각형 ABCD",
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
            "id": "C",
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
              "x": 0,
              "y": 3.464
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
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.835,
              "y": 1.25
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
          "rightAngles": [
            {
              "vertex": "C",
              "ray1": "B",
              "ray2": "D"
            }
          ],
          "angleArcs": [
            {
              "vertex": "D",
              "ray1": "B",
              "ray2": "A",
              "label": "30°"
            },
            {
              "vertex": "B",
              "ray1": "D",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "D",
              "label": "5"
            },
            {
              "from": "C",
              "to": "D",
              "label": "12"
            }
          ]
        },
        "caption": "대각선 BD로 나뉜 직각삼각형 BCD와 삼각형 ABD로 이루어진 사각형 ABCD",
        "sourceQid": "Q24"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에서 빗변을 먼저 구하고 이를 다른 삼각형의 넓이 공식에 연속 대입한다.",
    "level": "중",
    "primaryMethod": "직각삼각형 BCD에서 60도 삼각비로 BC, BD를 구해 넓이를 계산한 뒤, 대각선 BD와 30도를 이용해 △ABD 넓이를 합산한다.",
    "decisiveStep": "BC=4√3, BD=8√3으로부터 △BCD=24√3, △ABD=10√3을 각각 구해 더한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "사각형을 직각삼각형과 일반 삼각형으로 나누어 삼각비로 넓이의 합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q24",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "사각형 $\\mathrm{ABCD}$의 넓이를 구하여라."
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\frac{12}{\\tan 60^\\circ}",
            "evidenceType": "IMPLIED",
            "justification": "60도 직각삼각형에서 삼각비로 변 길이를 구함"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "\\frac{1}{2} \\times \\overline{\\mathrm{AD}} \\times \\overline{\\mathrm{BD}} \\times \\sin 30^\\circ",
            "evidenceType": "IMPLIED",
            "justification": "삼각비 넓이 공식으로 두 번째 삼각형의 넓이를 계산함"
          }
        ],
        "given": [
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $\\mathrm{ABCD}$"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{BCD}$"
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
    "id": 25,
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_TANGENT_QUAD_ORTHO",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "한 점에서 그은 두 접선"
    ],
    "content": "그림에서 $\\square\\mathrm{ABCD}$는 원 $O$에 외접하고 두 대각선이 서로 수직으로 만난다. $\\overline{\\mathrm{BC}} = 12$, $\\overline{\\mathrm{CD}} = 8$이고 $x$, $y$는 선분 $\\mathrm{AB}$와 $\\mathrm{AD}$의 길이(순서 무관)일 때, $x + y$의 값을 구하여라.",
    "choices": [],
    "answer": "20",
    "solution": "$u = \\overline{\\mathrm{AB}}$, $v = \\overline{\\mathrm{AD}}$라 하자. 원 $O$에 외접하는 사각형에서 마주 보는 두 변의 길이의 합은 서로 같으므로 $$\\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}} = \\overline{\\mathrm{BC}} + \\overline{\\mathrm{AD}}$$ $$u + 8 = 12 + v \\implies u - v = 4$$ 또한 두 대각선의 교점을 $\\mathrm{P}$라 하면 대각선이 직교하므로 네 직각삼각형에 피타고라스 정리를 적용하여 $$\\begin{aligned} \\\\ overline{\\mathrm{AB}}^2 + \\\\ overline{\\mathrm{CD}}^2 &= (\\overline{\\mathrm{AP}}^2 + \\\\ overline{\\mathrm{BP}}^2) + (\\overline{\\mathrm{CP}}^2 + \\\\ overline{\\mathrm{DP}}^2) \\ &= (\\overline{\\mathrm{BP}}^2 + \\\\ overline{\\mathrm{CP}}^2) + (\\overline{\\mathrm{AP}}^2 + \\\\ overline{\\mathrm{DP}}^2) \\ &= \\\\ overline{\\mathrm{BC}}^2 + \\\\ overline{\\mathrm{AD}}^2 \\end{aligned}$$ 따라서 $$u^2 - v^2 = 12^2 - 8^2 = 144 - 64 = 80$$ $(u - v)(u + v) = 80$에 $u - v = 4$를 대입하면 $$4(u + v) = 80 \\implies u + v = 20$$ 따라서 $x + y = 20$이다.",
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
              "x": 0,
              "y": 2.4
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": -2.4
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": -4.2,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 1.8,
              "y": 0
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 1.35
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
          "rightAngles": [
            {
              "vertex": "O",
              "ray1": "A",
              "ray2": "D"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "x"
            },
            {
              "from": "A",
              "to": "D",
              "label": "y"
            },
            {
              "from": "B",
              "to": "C",
              "label": "12"
            },
            {
              "from": "C",
              "to": "D",
              "label": "8"
            }
          ]
        },
        "caption": "원 O에 외접하고 두 대각선이 직교하는 사각형 ABCD",
        "sourceQid": "Q25"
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
              "x": 0,
              "y": 2.4
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": -2.4
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": -4.2,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 1.8,
              "y": 0
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 1.35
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
          "rightAngles": [
            {
              "vertex": "O",
              "ray1": "A",
              "ray2": "D"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "x"
            },
            {
              "from": "A",
              "to": "D",
              "label": "y"
            },
            {
              "from": "B",
              "to": "C",
              "label": "12"
            },
            {
              "from": "C",
              "to": "D",
              "label": "8"
            }
          ]
        },
        "caption": "원 O에 외접하고 두 대각선이 직교하는 사각형 ABCD",
        "sourceQid": "Q25"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접사각형 성질, 직교 대각선 피타고라스 정리, 합차 공식을 동시에 통합한다.",
    "level": "상",
    "primaryMethod": "원 외접 사각형 성질로 u-v=4를 세우고, 대각선 직교 성질로 u^2-v^2=80을 구해 합차 공식으로 u+v를 계산한다.",
    "decisiveStep": "(u-v)(u+v) = 12^2-8^2 = 80에 u-v=4를 대입하여 u+v=20을 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "한 점에서 그은 두 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "외접사각형의 대변 합 성질과 직교 대각선의 제곱합 성질을 합차 공식으로 결합한 문항"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SYNTHESIS",
    "item4slot": {
      "questionUid": "22_동산중_2학기_중간_중3_유사_Q25",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x + y$의 값을 구하여라."
          }
        ],
        "method": [
          {
            "term": "외접",
            "src": "stem",
            "quote": "원 $O$에 외접하고"
          },
          {
            "term": "접선",
            "src": "solution",
            "quote": "마주 보는 두 변의 길이의 합은 서로 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "외접사각형에서 한 꼭짓점에서 그은 두 접선의 길이 합 성질 이용"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "네 직각삼각형에 피타고라스 정리를 적용하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "(u - v)(u + v) = 80",
            "evidenceType": "IMPLIED",
            "justification": "u^2-v^2을 (u-v)(u+v)로 인수분해해 합을 구함"
          }
        ],
        "given": [
          {
            "term": "사각형",
            "src": "stem",
            "quote": "\\square\\mathrm{ABCD}"
          },
          {
            "term": "대각선",
            "src": "stem",
            "quote": "두 대각선이 서로 수직"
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
