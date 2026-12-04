/* 2023학년도 동산중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "23_동산중_2학기_중간_중3_유사";
window.examDisplayTitle = "23_동산중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "23_동산중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/23_동산중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "subject": "중3 수학",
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
    "points": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "category": "중3 수학",
    "tags": [],
    "content": "이차함수 $y=3x^2$의 그래프를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 그래프의 꼭짓점의 좌표를 $(a, b)$라 할 때, $a+b$의 값은?",
    "choices": [
      "$-9$",
      "$-1$",
      "$1$",
      "$9$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$y=3x^2$의 꼭짓점은 $(0, 0)$이므로 평행이동한 그래프의 꼭짓점의 좌표는 $(4, -5)$이다. 따라서 $a=4$, $b=-5$이므로 $a+b = 4 + (-5) = -1$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중3 수학 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=3x^2$",
            "src": "stem"
          },
          {
            "term": "평행이동",
            "quote": "평행이동한 그래프",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "quote": "$a+b$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "a+b = 4 + (-5) = -1",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "quote": "꼭짓점의 좌표",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림은 이차함수 $y=ax^2$의 그래프를 $x$축의 방향으로 평행이동하여 꼭짓점이 $(3, 0)$이고 점 $(0, 3)$을 지나도록 그린 것이다. 상수 $a$의 값은?",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "꼭짓점이 $(3, 0)$이므로 식을 $y=a(x-3)^2$으로 놓을 수 있다. 점 $(0, 3)$을 지나므로 $3 = a(0-3)^2 = 9a \\implies a = \\dfrac{1}{3}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "꼭짓점 (3, 0)이고 (0, 3)을 지나는 포물선 y=a(x-3)²",
      "plan": {
        "kind": "geometry",
        "caption": "꼭짓점 (3, 0)이고 (0, 3)을 지나는 포물선 y=a(x-3)²",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "V": [
            140,
            140
          ],
          "Y": [
            80,
            80
          ]
        },
        "segments": [],
        "labels": {
          "V": "(3,0)",
          "Y": "(0,3)"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "꼭짓점 (3, 0)이고 (0, 3)을 지나는 포물선 y=a(x-3)²",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "V": [
            140,
            140
          ],
          "Y": [
            80,
            80
          ]
        },
        "segments": [],
        "labels": {
          "V": "(3,0)",
          "Y": "(0,3)"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=ax^2$",
            "src": "stem"
          },
          {
            "term": "꼭짓점",
            "quote": "꼭짓점이 $(3, 0)$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "quote": "상수 $a$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "3 = a(0-3)^2 = 9a",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "quote": "점 $(0, 3)$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "category": "중3 수학",
    "tags": [],
    "content": "이차함수 $y=-x^2+4x-7$의 그래프에 대한 설명으로 옳은 것은?",
    "choices": [
      "직선 $x=-2$를 축으로 한다.",
      "아래로 볼록한 포물선이다.",
      "꼭짓점의 좌표는 $(2, -7)$이다.",
      "$y=-x^2$의 그래프를 $x$축으로 $-2$만큼, $y$축으로 $-3$만큼 평행이동한 것이다.",
      "$x<2$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "⑤",
    "solution": "$y = -(x^2-4x)-7 = -(x-2)^2 - 3$이므로 축은 $x=2$, 꼭짓점은 $(2, -3)$이고 위로 볼록하다. 따라서 $x<2$일 때 $x$가 증가하면 $y$도 증가하므로 옳은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중3 수학 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=-x^2+4x-7$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "그래프",
            "quote": "옳은 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "축",
            "quote": "축은 $x=2$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "quote": "-(x-2)^2 - 3",
            "src": "solution"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "category": "중3 수학",
    "tags": [],
    "content": "이차함수 $y=a(x-p)^2+q$의 그래프가 꼭짓점이 $(2, -3)$이고 점 $(0, 3)$을 지날 때, $4a+p+q$의 값은?",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "꼭짓점이 $(2, -3)$이므로 $p=2$, $q=-3$이고 $y=a(x-2)^2-3$이다. 점 $(0, 3)$을 지나므로 $3 = 4a - 3 \\implies a = \\dfrac{3}{2}$이다. 따라서 $4a + p + q = 4\\times\\dfrac{3}{2} + 2 + (-3) = 6 + 2 - 3 = 5$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "꼭짓점 (2, -3)이고 (0, 3)을 지나는 포물선",
      "plan": {
        "kind": "geometry",
        "caption": "꼭짓점 (2, -3)이고 (0, 3)을 지나는 포물선",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "V": [
            130,
            135
          ],
          "Y": [
            80,
            65
          ]
        },
        "segments": [],
        "labels": {
          "V": "(2,-3)",
          "Y": "(0,3)"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "꼭짓점 (2, -3)이고 (0, 3)을 지나는 포물선",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "V": [
            130,
            135
          ],
          "Y": [
            80,
            65
          ]
        },
        "segments": [],
        "labels": {
          "V": "(2,-3)",
          "Y": "(0,3)"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=a(x-p)^2+q$",
            "src": "stem"
          },
          {
            "term": "꼭짓점",
            "quote": "꼭짓점이 $(2, -3)$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "quote": "$4a+p+q$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "4a + p + q",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "quote": "점 $(0, 3)$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 $x$축과 두 점 $(1, 0)$, $(3, 0)$에서 만나고 $y$절편이 $6$인 이차함수의 식을 $y=ax^2+bx+c$라 할 때, $a+b+c$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$0$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$x$절편이 $1$, $3$이므로 $y=k(x-1)(x-3)$으로 놓을 수 있다. $y$절편이 $6$이므로 $6 = k(-1)(-3) = 3k \\implies k=2$이다. 따라서 $y = 2(x^2-4x+3) = 2x^2-8x+6$이므로 $a=2, b=-8, c=6$이고 $a+b+c = 2-8+6 = 0$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "x절편 1, 3이고 y절편 6인 포물선",
      "plan": {
        "kind": "geometry",
        "caption": "x절편 1, 3이고 y절편 6인 포물선",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "X1": [
            105,
            130
          ],
          "X2": [
            165,
            130
          ],
          "Y": [
            75,
            45
          ]
        },
        "segments": [],
        "labels": {
          "X1": "1",
          "X2": "3",
          "Y": "6"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "x절편 1, 3이고 y절편 6인 포물선",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "X1": [
            105,
            130
          ],
          "X2": [
            165,
            130
          ],
          "Y": [
            75,
            45
          ]
        },
        "segments": [],
        "labels": {
          "X1": "1",
          "X2": "3",
          "Y": "6"
        }
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수의 식",
            "src": "stem"
          },
          {
            "term": "절편",
            "quote": "$y$절편이 $6$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "quote": "$a+b+c$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "a+b+c = 2-8+6 = 0",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "두 점 $(1, 0)$, $(3, 0)$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "category": "중3 수학",
    "tags": [],
    "content": "이차함수 $y=-x^2+2x+8$의 그래프가 $x$축과 만나는 두 점을 $A$, $B$, $y$축과 만나는 점을 $C$라 할 때, $\\triangle ABC$의 넓이는?",
    "choices": [
      "$24$",
      "$12$",
      "$18$",
      "$36$",
      "$48$"
    ],
    "answer": "①",
    "solution": "$-x^2+2x+8 = -(x-4)(x+2) = 0$에서 $x=-2, 4$이므로 $AB = 4 - (-2) = 6$이다. $y$절편이 $8$이므로 $C(0, 8)$이고, 따라서 $\\triangle ABC$의 넓이는 $\\dfrac{1}{2}\\times 6\\times 8 = 24$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "y=-x²+2x+8의 x절편 A(-2,0), B(4,0)와 y절편 C(0,8)",
      "plan": {
        "kind": "geometry",
        "caption": "y=-x²+2x+8의 x절편 A(-2,0), B(4,0)와 y절편 C(0,8)",
        "viewBox": [
          0,
          0,
          240,
          180
        ],
        "vertices": {
          "A": [
            60,
            140
          ],
          "B": [
            180,
            140
          ],
          "C": [
            100,
            45
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "A"
          ]
        ],
        "labels": {
          "A": "A(-2,0)",
          "B": "B(4,0)",
          "C": "C(0,8)"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "y=-x²+2x+8의 x절편 A(-2,0), B(4,0)와 y절편 C(0,8)",
        "viewBox": [
          0,
          0,
          240,
          180
        ],
        "vertices": {
          "A": [
            60,
            140
          ],
          "B": [
            180,
            140
          ],
          "C": [
            100,
            45
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "A"
          ]
        ],
        "labels": {
          "A": "A(-2,0)",
          "B": "B(4,0)",
          "C": "C(0,8)"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=-x^2+2x+8$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "$\\triangle ABC$의 넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "절편",
            "quote": "$y$절편이 $8$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "$y$축과 만나는 점",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "category": "중3 수학",
    "tags": [],
    "content": "이차함수 $y=ax^2+bx+c$의 그래프가 위로 볼록하고 $y$절편이 양수이며, $x=-1$에서 $y>0$, $x=\\dfrac{1}{2}$에서 $y<0$일 때, 다음 중 옳은 것은?",
    "choices": [
      "$ac > 0$",
      "$a+2b+4c < 0$",
      "$a-b+c < 0$",
      "$a+b+c > 0$",
      "$a-2b+4c < 0$"
    ],
    "answer": "②",
    "solution": "$f(x)=ax^2+bx+c$라 하면 $f\\left(\\dfrac{1}{2}\\right) = \\dfrac{1}{4}a + \\dfrac{1}{2}b + c < 0$이다. 양변에 $4$를 곱하면 $a + 2b + 4c < 0$이므로 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "위로 볼록하고 y절편 양수, f(-1)>0, f(1/2)<0인 포물선",
      "plan": {
        "kind": "geometry",
        "caption": "위로 볼록하고 y절편 양수, f(-1)>0, f(1/2)<0인 포물선",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "O": [
            110,
            120
          ]
        },
        "segments": []
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "위로 볼록하고 y절편 양수, f(-1)>0, f(1/2)<0인 포물선",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "O": [
            110,
            120
          ]
        },
        "segments": []
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=ax^2+bx+c$",
            "src": "stem"
          },
          {
            "term": "절편",
            "quote": "$y$절편이 양수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "quote": "옳은 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "곱",
            "quote": "양변에 $4$를 곱하면",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "함숫값",
            "quote": "f\\left(\\dfrac{1}{2}\\right)",
            "src": "solution"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "$\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\cos A=\\dfrac{2}{3}$, $AB=6,\\mathrm{cm}$일 때, $\\tan A$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{5}}{3}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{\\sqrt{5}}{2}$",
      "$\\dfrac{3\\sqrt{5}}{5}$",
      "$2\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "$\\cos A = \\dfrac{AC}{6} = \\dfrac{2}{3}$이므로 $AC = 4,\\mathrm{cm}$이다. 피타고라스 정리에 의해 $BC = \\sqrt{6^2 - 4^2} = \\sqrt{20} = 2\\sqrt{5},\\mathrm{cm}$이다. 따라서 $\\tan A = \\dfrac{BC}{AC} = \\dfrac{2\\sqrt{5}}{4} = \\dfrac{\\sqrt{5}}{2}$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, cos A=2/3, AB=6cm인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, cos A=2/3, AB=6cm인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            30,
            140
          ],
          "C": [
            180,
            140
          ],
          "B": [
            180,
            40
          ]
        },
        "segments": [
          [
            "A",
            "C"
          ],
          [
            "C",
            "B"
          ],
          [
            "A",
            "B"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ]
        ],
        "labels": {
          "AB": "6cm"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, cos A=2/3, AB=6cm인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            30,
            140
          ],
          "C": [
            180,
            140
          ],
          "B": [
            180,
            40
          ]
        },
        "segments": [
          [
            "A",
            "C"
          ],
          [
            "C",
            "B"
          ],
          [
            "A",
            "B"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ]
        ],
        "labels": {
          "AB": "6cm"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "삼각비",
            "quote": "$\\cos A=\\dfrac{2}{3}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\tan A$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\tan A = \\dfrac{BC}{AC}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "길이",
            "quote": "$AB=6\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "$\\angle C=90^\\circ$, $BC=8$, $AC=4$인 직각삼각형 $ABC$에서 점 $D$는 $BC$ 위에 있고 $DE \\perp AB$이다. $\\angle BDE=x$일 때, $\\sin x \\tan x$의 값은?",
    "choices": [
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{3\\sqrt{5}}{5}$",
      "$\\sqrt{5}$",
      "$2$",
      "$\\dfrac{4\\sqrt{5}}{5}$"
    ],
    "answer": "⑤",
    "solution": "$\\triangle BDE \\sim \\triangle BAC$이므로 $x = \\angle A$이다. $AB = \\sqrt{8^2+4^2} = 4\\sqrt{5}$이므로 $\\sin x = \\dfrac{8}{4\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5}$, $\\tan x = \\dfrac{8}{4} = 2$이다. 따라서 $\\sin x \\tan x = \\dfrac{2\\sqrt{5}}{5}\\times 2 = \\dfrac{4\\sqrt{5}}{5}$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, BC=8, AC=4인 직각삼각형 ABC와 수선 DE (∠BDE=x)",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, BC=8, AC=4인 직각삼각형 ABC와 수선 DE (∠BDE=x)",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "C": [
            40,
            140
          ],
          "B": [
            220,
            140
          ],
          "A": [
            40,
            50
          ],
          "D": [
            140,
            140
          ],
          "E": [
            156,
            108
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "A"
          ],
          [
            "D",
            "E"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ],
          [
            "D",
            "E",
            "B"
          ]
        ],
        "labels": {
          "BC": "8",
          "AC": "4",
          "x": "∠BDE"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, BC=8, AC=4인 직각삼각형 ABC와 수선 DE (∠BDE=x)",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "C": [
            40,
            140
          ],
          "B": [
            220,
            140
          ],
          "A": [
            40,
            50
          ],
          "D": [
            140,
            140
          ],
          "E": [
            156,
            108
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "A"
          ],
          [
            "D",
            "E"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ],
          [
            "D",
            "E",
            "B"
          ]
        ],
        "labels": {
          "BC": "8",
          "AC": "4",
          "x": "∠BDE"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$BC=8$, $AC=4$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "quote": "$\\sin x \\tan x$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin x \\tan x = \\dfrac{2\\sqrt{5}}{5}\\times 2",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "닮음",
            "quote": "\\triangle BDE \\sim \\triangle BAC",
            "src": "solution"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "$AC=5$, $BC=10$, $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $CD \\perp AB$이고 $\\angle ACD=x$, $\\angle DCB=y$일 때, $\\sin x + \\sin y$의 값은?",
    "choices": [
      "$\\dfrac{3\\sqrt{5}}{5}$",
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{4\\sqrt{5}}{5}$",
      "$\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "$x = \\angle B$, $y = \\angle A$이고 $AB = \\sqrt{5^2+10^2} = 5\\sqrt{5}$이다. $\\sin x = \\dfrac{5}{5\\sqrt{5}} = \\dfrac{\\sqrt{5}}{5}$, $\\sin y = \\dfrac{10}{5\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5}$이므로 $$ \\sin x + \\sin y = \\dfrac{3\\sqrt{5}}{5} $$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, AC=5, BC=10인 직각삼각형 ABC와 수선 CD (∠ACD=x, ∠DCB=y)",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AC=5, BC=10인 직각삼각형 ABC와 수선 CD (∠ACD=x, ∠DCB=y)",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            30,
            140
          ],
          "B": [
            230,
            140
          ],
          "C": [
            70,
            60
          ],
          "D": [
            70,
            140
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "A",
            "C"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "D"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ],
          [
            "C",
            "D",
            "B"
          ]
        ],
        "labels": {
          "AC": "5",
          "BC": "10"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AC=5, BC=10인 직각삼각형 ABC와 수선 CD (∠ACD=x, ∠DCB=y)",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            30,
            140
          ],
          "B": [
            230,
            140
          ],
          "C": [
            70,
            60
          ],
          "D": [
            70,
            140
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "A",
            "C"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "D"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ],
          [
            "C",
            "D",
            "B"
          ]
        ],
        "labels": {
          "AC": "5",
          "BC": "10"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$AC=5$, $BC=10$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "quote": "$\\sin x + \\sin y$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "\\sin x + \\sin y = \\dfrac{3\\sqrt{5}}{5}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle ACD=x$, $\\angle DCB=y$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 중 계산의 결과가 옳은 것은?",
    "choices": [
      "$\\cos 45^\\circ - \\sin 30^\\circ + \\tan 45^\\circ = \\dfrac{2+\\sqrt{2}}{4}$",
      "$\\sin 60^\\circ + \\cos 30^\\circ = \\tan 30^\\circ$",
      "$\\tan 0^\\circ + \\sin 90^\\circ = 0$",
      "$\\sin 30^\\circ - \\cos 60^\\circ \\sin 45^\\circ = \\dfrac{2-\\sqrt{2}}{4}$",
      "$(\\cos 0^\\circ \\sin 0^\\circ) + (\\cos 90^\\circ \\sin 90^\\circ) = 2$"
    ],
    "answer": "④",
    "solution": "④ $\\sin 30^\\circ - \\cos 60^\\circ \\sin 45^\\circ = \\dfrac{1}{2} - \\dfrac{1}{2}\\times\\dfrac{\\sqrt{2}}{2} = \\dfrac{2-\\sqrt{2}}{4}$이므로 옳다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중3 수학 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각비",
            "quote": "\\sin 30^\\circ - \\cos 60^\\circ \\sin 45^\\circ",
            "src": "solution"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "계산의 결과가 옳은 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "차",
            "quote": "\\dfrac{2-\\sqrt{2}}{4}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "대입",
            "quote": "\\dfrac{1}{2} - \\dfrac{1}{2}\\times\\dfrac{\\sqrt{2}}{2}",
            "src": "solution"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 $AD \\perp BC$, $\\angle ABD=45^\\circ$, $\\angle ACD=30^\\circ$, $AD=6,\\mathrm{cm}$인 $\\triangle ABC$에 대하여 옳은 것을 모두 고른 것은?\n\n\nㄱ. $\\triangle ABD$는 직각이등변삼각형이다. ㄴ. $BC=6+6\\sqrt{3},\\mathrm{cm}$이다. ㄷ. $AC=12\\sqrt{3},\\mathrm{cm}$이다. ㄹ. $\\triangle ABC$의 넓이는 $18\\sqrt{3},\\mathrm{cm}^2$이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $\\angle ADB=90^\\circ$, $\\angle ABD=45^\\circ$이므로 $\\triangle ABD$는 직각이등변삼각형이고 $BD=6,\\mathrm{cm}$이다. (참) ㄴ. $DC = \\dfrac{6}{\\tan 30^\\circ} = 6\\sqrt{3},\\mathrm{cm}$이므로 $BC = 6 + 6\\sqrt{3},\\mathrm{cm}$이다. (참) ㄷ. $AC = \\dfrac{6}{\\sin 30^\\circ} = 12,\\mathrm{cm}$이다. (거짓) ㄹ. 넓이는 $\\dfrac{1}{2}(6+6\\sqrt{3})\\times 6 = 18(1+\\sqrt{3}),\\mathrm{cm}^2$이다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AD⊥BC, ∠ABD=45°, ∠ACD=30°, AD=6cm인 △ABC",
      "plan": {
        "kind": "geometry",
        "caption": "AD⊥BC, ∠ABD=45°, ∠ACD=30°, AD=6cm인 △ABC",
        "viewBox": [
          0,
          0,
          270,
          180
        ],
        "vertices": {
          "B": [
            30,
            145
          ],
          "D": [
            110,
            145
          ],
          "C": [
            248,
            145
          ],
          "A": [
            110,
            65
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "A",
            "C"
          ],
          [
            "A",
            "D"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "D",
            "C"
          ]
        ],
        "labels": {
          "AD": "6cm",
          "B": "45°",
          "C": "30°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "AD⊥BC, ∠ABD=45°, ∠ACD=30°, AD=6cm인 △ABC",
        "viewBox": [
          0,
          0,
          270,
          180
        ],
        "vertices": {
          "B": [
            30,
            145
          ],
          "D": [
            110,
            145
          ],
          "C": [
            248,
            145
          ],
          "A": [
            110,
            65
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "A",
            "C"
          ],
          [
            "A",
            "D"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "D",
            "C"
          ]
        ],
        "labels": {
          "AD": "6cm",
          "B": "45°",
          "C": "30°"
        }
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "quote": "$\\triangle ABC$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$AD=6\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "옳은 것을 모두 고른 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이등변삼각형",
            "quote": "직각이등변삼각형이고 $BD=6\\,\\mathrm{cm}$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle ABD=45^\\circ$, $\\angle ACD=30^\\circ$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 반지름의 길이가 $3$인 사분원에서 $\\angle CAB=x$($0^\\circ < x < 90^\\circ$)이고 $DP \\perp AP$일 때, 선분 $DP$의 길이를 나타낸 것은?",
    "choices": [
      "$3\\sin x$",
      "$3\\cos x$",
      "$\\dfrac{1}{3}\\sin x$",
      "$\\dfrac{1}{3}\\tan x$",
      "$3\\tan x$"
    ],
    "answer": "⑤",
    "solution": "사분원의 반지름이 $AP=3$이고 $DP \\perp AP$이므로 직각삼각형 $ADP$에서 $$ \\tan x = \\dfrac{DP}{AP} = \\dfrac{DP}{3} \\implies DP = 3\\tan x $$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 3인 사분원에서 ∠CAB=x, DP⊥AP",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 3인 사분원에서 ∠CAB=x, DP⊥AP",
        "viewBox": [
          0,
          0,
          220,
          220
        ],
        "vertices": {
          "A": [
            40,
            180
          ],
          "P": [
            180,
            180
          ],
          "D": [
            180,
            60
          ]
        },
        "segments": [
          [
            "A",
            "P"
          ],
          [
            "P",
            "D"
          ],
          [
            "A",
            "D"
          ]
        ],
        "arcs": [
          {
            "center": "A",
            "radius": 140,
            "startAngle": 0,
            "endAngle": 90
          }
        ],
        "rightAngles": [
          [
            "A",
            "P",
            "D"
          ]
        ],
        "labels": {
          "AP": "3",
          "A": "x"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 3인 사분원에서 ∠CAB=x, DP⊥AP",
        "viewBox": [
          0,
          0,
          220,
          220
        ],
        "vertices": {
          "A": [
            40,
            180
          ],
          "P": [
            180,
            180
          ],
          "D": [
            180,
            60
          ]
        },
        "segments": [
          [
            "A",
            "P"
          ],
          [
            "P",
            "D"
          ],
          [
            "A",
            "D"
          ]
        ],
        "arcs": [
          {
            "center": "A",
            "radius": 140,
            "startAngle": 0,
            "endAngle": 90
          }
        ],
        "rightAngles": [
          [
            "A",
            "P",
            "D"
          ]
        ],
        "labels": {
          "AP": "3",
          "A": "x"
        }
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사분원",
            "quote": "반지름의 길이가 $3$인 사분원",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "$\\angle CAB=x$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "선분 $DP$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\tan x = \\dfrac{DP}{AP}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "예각",
            "quote": "0^\\circ < x < 90^\\circ",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "삼각형의 세 내각의 크기의 비가 $3:4:5$이고 가장 작은 각의 크기를 $A$라 할 때, $\\dfrac{\\tan A\\cos A + \\sin A}{\\cos A}$의 값은?",
    "choices": [
      "$2$",
      "$1$",
      "$\\sqrt{2}$",
      "$\\dfrac{2\\sqrt{3}}{3}$",
      "$2\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$A = 180^\\circ \\times \\dfrac{3}{3+4+5} = 45^\\circ$이다. $\\tan A\\cos A = \\sin A$이므로 $$ \\dfrac{\\tan A\\cos A + \\sin A}{\\cos A} = \\dfrac{2\\sin A}{\\cos A} = 2\\tan A = 2\\tan 45^\\circ = 2 $$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중3 수학 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "quote": "삼각형의 세 내각",
            "src": "stem"
          },
          {
            "term": "내각",
            "quote": "세 내각의 크기의 비가 $3:4:5$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "\\dfrac{\\tan A\\cos A + \\sin A}{\\cos A}",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "2\\tan 45^\\circ = 2",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "A = 180^\\circ \\times \\dfrac{3}{3+4+5} = 45^\\circ",
            "src": "solution"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 $\\angle C=90^\\circ$, $BC=10$, $\\angle ABC=42^\\circ$인 직각삼각형 $ABC$에서 $AB=x$, $AC=y$일 때, $x$, $y$를 옳게 나타낸 것은?",
    "choices": [
      "$x=10\\cos 42^\\circ,\\ y=10\\sin 42^\\circ$",
      "$x=\\dfrac{10}{\\sin 42^\\circ},\\ y=10\\cos 42^\\circ$",
      "$x=\\dfrac{10}{\\cos 42^\\circ},\\ y=10\\tan 42^\\circ$",
      "$x=\\dfrac{10}{\\cos 42^\\circ},\\ y=\\dfrac{10}{\\tan 42^\\circ}$",
      "$x=10\\sin 42^\\circ,\\ y=\\dfrac{10}{\\cos 42^\\circ}$"
    ],
    "answer": "③",
    "solution": "$\\cos 42^\\circ = \\dfrac{10}{x}$이므로 $x = \\dfrac{10}{\\cos 42^\\circ}$이고, $\\tan 42^\\circ = \\dfrac{y}{10}$이므로 $y = 10\\tan 42^\\circ$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, BC=10, ∠ABC=42°, AB=x, AC=y인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, BC=10, ∠ABC=42°, AB=x, AC=y인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "B": [
            30,
            140
          ],
          "C": [
            210,
            140
          ],
          "A": [
            210,
            45
          ]
        },
        "segments": [
          [
            "B",
            "C"
          ],
          [
            "C",
            "A"
          ],
          [
            "B",
            "A"
          ]
        ],
        "rightAngles": [
          [
            "B",
            "C",
            "A"
          ]
        ],
        "labels": {
          "BC": "10",
          "AB": "x",
          "AC": "y",
          "B": "42°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, BC=10, ∠ABC=42°, AB=x, AC=y인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "B": [
            30,
            140
          ],
          "C": [
            210,
            140
          ],
          "A": [
            210,
            45
          ]
        },
        "segments": [
          [
            "B",
            "C"
          ],
          [
            "C",
            "A"
          ],
          [
            "B",
            "A"
          ]
        ],
        "rightAngles": [
          [
            "B",
            "C",
            "A"
          ]
        ],
        "labels": {
          "BC": "10",
          "AB": "x",
          "AC": "y",
          "B": "42°"
        }
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$BC=10$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$x$, $y$를 옳게 나타낸 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\cos 42^\\circ = \\dfrac{10}{x}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle ABC=42^\\circ$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "$\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\angle A$의 크기와 $AB=c$를 알고 있을 때, 옳은 것만을 있는 대로 고른 것은?\n\n\nㄱ. $AC = c\\sin A$ ㄴ. $BC = c\\tan A$ ㄷ. $\\triangle ABC$의 둘레는 $c + c\\sin A + c\\cos A$이다. ㄹ. $\\triangle ABC$의 넓이는 $\\dfrac{1}{2}c\\cos A$이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "$AC = c\\cos A$, $BC = c\\sin A$이므로 ㄱ, ㄴ은 옳지 않다. 둘레는 $c + c\\sin A + c\\cos A$이므로 ㄷ은 옳다. 넓이는 $\\dfrac{1}{2}c^2\\sin A\\cos A$이므로 ㄹ은 옳지 않다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, AB=c인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=c인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            30,
            140
          ],
          "C": [
            210,
            140
          ],
          "B": [
            210,
            45
          ]
        },
        "segments": [
          [
            "A",
            "C"
          ],
          [
            "C",
            "B"
          ],
          [
            "A",
            "B"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ]
        ],
        "labels": {
          "AB": "c"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=c인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            30,
            140
          ],
          "C": [
            210,
            140
          ],
          "B": [
            210,
            45
          ]
        },
        "segments": [
          [
            "A",
            "C"
          ],
          [
            "C",
            "B"
          ],
          [
            "A",
            "B"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ]
        ],
        "labels": {
          "AB": "c"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$AB=c$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "옳은 것만을 있는 대로 고른 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "AC = c\\cos A",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle A$의 크기",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 두 삼각형 ㄱ, ㄴ의 넓이를 옳게 짝지은 것은? ㄱ. 두 변의 길이가 $6$, $8$이고 그 끼인각의 크기가 $60^\\circ$인 삼각형 ㄴ. 두 변의 길이가 $4$, $3\\sqrt{2}$이고 그 끼인각의 크기가 $135^\\circ$인 삼각형",
    "choices": [
      "ㄱ: $12$, ㄴ: $6$",
      "ㄱ: $12\\sqrt{3}$, ㄴ: $3\\sqrt{2}$",
      "ㄱ: $24\\sqrt{3}$, ㄴ: $6$",
      "ㄱ: $12\\sqrt{3}$, ㄴ: $6$",
      "ㄱ: $12\\sqrt{3}$, ㄴ: $3$"
    ],
    "answer": "④",
    "solution": "ㄱ의 넓이: $\\dfrac{1}{2}\\times 6\\times 8\\times\\sin 60^\\circ = 24\\times\\dfrac{\\sqrt{3}}{2} = 12\\sqrt{3}$ ㄴ의 넓이: $\\dfrac{1}{2}\\times 4\\times 3\\sqrt{2}\\times\\sin(180^\\circ-135^\\circ) = 6\\sqrt{2}\\times\\dfrac{\\sqrt{2}}{2} = 6$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "끼인각이 60°(변 6, 8)인 삼각형 ㄱ과 135°(변 4, 3√2)인 삼각형 ㄴ",
      "plan": {
        "kind": "geometry",
        "caption": "끼인각이 60°(변 6, 8)인 삼각형 ㄱ과 135°(변 4, 3√2)인 삼각형 ㄴ",
        "viewBox": [
          0,
          0,
          270,
          150
        ],
        "vertices": {
          "A": [
            20,
            120
          ],
          "B": [
            110,
            120
          ],
          "C": [
            60,
            40
          ],
          "D": [
            175,
            120
          ],
          "E": [
            250,
            120
          ],
          "F": [
            145,
            55
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "A"
          ],
          [
            "D",
            "E"
          ],
          [
            "E",
            "F"
          ],
          [
            "F",
            "D"
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "끼인각이 60°(변 6, 8)인 삼각형 ㄱ과 135°(변 4, 3√2)인 삼각형 ㄴ",
        "viewBox": [
          0,
          0,
          270,
          150
        ],
        "vertices": {
          "A": [
            20,
            120
          ],
          "B": [
            110,
            120
          ],
          "C": [
            60,
            40
          ],
          "D": [
            175,
            120
          ],
          "E": [
            250,
            120
          ],
          "F": [
            145,
            55
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "A"
          ],
          [
            "D",
            "E"
          ],
          [
            "E",
            "F"
          ],
          [
            "F",
            "D"
          ]
        ]
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "quote": "두 삼각형",
            "src": "stem"
          },
          {
            "term": "변",
            "quote": "두 변의 길이",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "넓이를 옳게 짝지은 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin 60^\\circ",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "끼인각의 크기",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "두 지점 $A$, $B$ 사이의 거리를 구하기 위하여 $A$ 지점에서 $120,\\mathrm{m}$ 떨어진 곳에 $\\angle BAC=90^\\circ$가 되도록 $C$ 지점을 정하였다. $\\angle ACB=30^\\circ$일 때, 두 지점 $A$, $B$ 사이의 거리는?",
    "choices": [
      "$40\\sqrt{3},\\mathrm{m}$",
      "$30\\sqrt{3},\\mathrm{m}$",
      "$60,\\mathrm{m}$",
      "$60\\sqrt{3},\\mathrm{m}$",
      "$40\\sqrt{2},\\mathrm{m}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $ABC$에서 $AC=120,\\mathrm{m}$, $\\angle C=30^\\circ$이므로 $$ AB = AC\\tan 30^\\circ = 120\\times\\dfrac{\\sqrt{3}}{3} = 40\\sqrt{3},\\mathrm{m} $$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠BAC=90°, AC=120m, ∠ACB=30°인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠BAC=90°, AC=120m, ∠ACB=30°인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "C": [
            30,
            140
          ],
          "A": [
            210,
            140
          ],
          "B": [
            210,
            36
          ]
        },
        "segments": [
          [
            "C",
            "A"
          ],
          [
            "A",
            "B"
          ],
          [
            "C",
            "B"
          ]
        ],
        "rightAngles": [
          [
            "C",
            "A",
            "B"
          ]
        ],
        "labels": {
          "AC": "120m",
          "C": "30°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠BAC=90°, AC=120m, ∠ACB=30°인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "C": [
            30,
            140
          ],
          "A": [
            210,
            140
          ],
          "B": [
            210,
            36
          ]
        },
        "segments": [
          [
            "C",
            "A"
          ],
          [
            "A",
            "B"
          ],
          [
            "C",
            "B"
          ]
        ],
        "rightAngles": [
          [
            "C",
            "A",
            "B"
          ]
        ],
        "labels": {
          "AC": "120m",
          "C": "30°"
        }
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "quote": "$120\\,\\mathrm{m}$ 떨어진",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "$\\angle ACB=30^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "quote": "$A$, $B$ 사이의 거리",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "AC\\tan 30^\\circ",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $ABC$",
            "src": "solution"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "평행사변형 $ABCD$의 두 대각선의 교점이 $O$이고 $BO=8,\\mathrm{cm}$, $CO=6,\\mathrm{cm}$이며 두 대각선이 이루는 각의 크기가 $150^\\circ$일 때, 평행사변형 $ABCD$의 넓이는?",
    "choices": [
      "$24,\\mathrm{cm}^2$",
      "$48,\\mathrm{cm}^2$",
      "$48\\sqrt{3},\\mathrm{cm}^2$",
      "$96,\\mathrm{cm}^2$",
      "$24\\sqrt{3},\\mathrm{cm}^2$"
    ],
    "answer": "②",
    "solution": "$AO=CO=6,\\mathrm{cm}$, $BO=DO=8,\\mathrm{cm}$이고 네 삼각형의 넓이가 모두 같으므로 $$ \\triangle AOB = \\dfrac{1}{2}\\times 6\\times 8\\times\\sin(180^\\circ-150^\\circ) = 24\\times\\dfrac{1}{2} = 12,\\mathrm{cm}^2 $$ 따라서 평행사변형 $ABCD$의 넓이는 $12\\times 4 = 48,\\mathrm{cm}^2$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "대각선 교점 O, BO=8cm, CO=6cm, 대각선 각 150°인 평행사변형 ABCD",
      "plan": {
        "kind": "geometry",
        "caption": "대각선 교점 O, BO=8cm, CO=6cm, 대각선 각 150°인 평행사변형 ABCD",
        "viewBox": [
          0,
          0,
          260,
          160
        ],
        "vertices": {
          "A": [
            60,
            40
          ],
          "D": [
            220,
            40
          ],
          "B": [
            30,
            130
          ],
          "C": [
            190,
            130
          ],
          "O": [
            125,
            85
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "D"
          ],
          [
            "D",
            "A"
          ],
          [
            "A",
            "C"
          ],
          [
            "B",
            "D"
          ]
        ],
        "labels": {
          "BO": "8cm",
          "CO": "6cm",
          "O": "150°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "대각선 교점 O, BO=8cm, CO=6cm, 대각선 각 150°인 평행사변형 ABCD",
        "viewBox": [
          0,
          0,
          260,
          160
        ],
        "vertices": {
          "A": [
            60,
            40
          ],
          "D": [
            220,
            40
          ],
          "B": [
            30,
            130
          ],
          "C": [
            190,
            130
          ],
          "O": [
            125,
            85
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "D"
          ],
          [
            "D",
            "A"
          ],
          [
            "A",
            "C"
          ],
          [
            "B",
            "D"
          ]
        ],
        "labels": {
          "BO": "8cm",
          "CO": "6cm",
          "O": "150°"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사각형",
            "quote": "평행사변형 $ABCD$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$BO=8\\,\\mathrm{cm}$, $CO=6\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "평행사변형 $ABCD$의 넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "교점",
            "quote": "교점이 $O$",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "각의 크기가 $150^\\circ$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "두 대각선이 이루는 각의 크기가 $60^\\circ$이고 $AC=12,\\mathrm{cm}$, $BD=x,\\mathrm{cm}$인 사각형 $ABCD$의 넓이가 $48\\sqrt{3},\\mathrm{cm}^2$일 때, $x$의 값은?",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "③",
    "solution": "사각형 $ABCD$의 넓이는 $\\dfrac{1}{2}\\times AC\\times BD\\times\\sin 60^\\circ$이므로 $$ \\dfrac{1}{2}\\times 12\\times x\\times\\dfrac{\\sqrt{3}}{2} = 48\\sqrt{3} \\implies 3\\sqrt{3}x = 48\\sqrt{3} \\implies x = 16 $$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "두 대각선 AC=12cm, BD=x cm가 60°로 만나는 사각형 ABCD",
      "plan": {
        "kind": "geometry",
        "caption": "두 대각선 AC=12cm, BD=x cm가 60°로 만나는 사각형 ABCD",
        "viewBox": [
          0,
          0,
          240,
          180
        ],
        "vertices": {
          "A": [
            50,
            50
          ],
          "B": [
            40,
            140
          ],
          "C": [
            190,
            130
          ],
          "D": [
            170,
            35
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "D"
          ],
          [
            "D",
            "A"
          ],
          [
            "A",
            "C"
          ],
          [
            "B",
            "D"
          ]
        ],
        "labels": {
          "AC": "12cm",
          "BD": "x"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "두 대각선 AC=12cm, BD=x cm가 60°로 만나는 사각형 ABCD",
        "viewBox": [
          0,
          0,
          240,
          180
        ],
        "vertices": {
          "A": [
            50,
            50
          ],
          "B": [
            40,
            140
          ],
          "C": [
            190,
            130
          ],
          "D": [
            170,
            35
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "D"
          ],
          [
            "D",
            "A"
          ],
          [
            "A",
            "C"
          ],
          [
            "B",
            "D"
          ]
        ],
        "labels": {
          "AC": "12cm",
          "BD": "x"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사각형",
            "quote": "사각형 $ABCD$",
            "src": "stem"
          },
          {
            "term": "넓이",
            "quote": "넓이가 $48\\sqrt{3}\\,\\mathrm{cm}^2$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$x$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin 60^\\circ",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "각의 크기가 $60^\\circ$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 건물에서 $15,\\mathrm{m}$ 떨어진 지점에서 지호가 건물의 꼭대기를 올려본 각의 크기가 $50^\\circ$이다. 지호의 눈높이가 $1.6,\\mathrm{m}$일 때, 건물의 높이는? (단, $\\sin 50^\\circ=0.77$, $\\cos 50^\\circ=0.64$, $\\tan 50^\\circ=1.19$로 계산한다.)",
    "choices": [
      "$11.20,\\mathrm{m}$",
      "$13.15,\\mathrm{m}$",
      "$17.85,\\mathrm{m}$",
      "$19.45,\\mathrm{m}$",
      "$20.05,\\mathrm{m}$"
    ],
    "answer": "④",
    "solution": "눈높이에서 건물 꼭대기까지의 높이는 $15\\tan 50^\\circ = 15\\times 1.19 = 17.85,\\mathrm{m}$이다. 지호의 눈높이 $1.6,\\mathrm{m}$를 더하면 건물의 높이는 $17.85 + 1.6 = 19.45,\\mathrm{m}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "15m 떨어진 지점에서 눈높이 1.6m, 올려다본 각 50°로 건물 높이 측정",
      "plan": {
        "kind": "geometry",
        "caption": "15m 떨어진 지점에서 눈높이 1.6m, 올려다본 각 50°로 건물 높이 측정",
        "viewBox": [
          0,
          0,
          270,
          190
        ],
        "vertices": {
          "B": [
            40,
            140
          ],
          "A": [
            210,
            140
          ],
          "C": [
            210,
            35
          ]
        },
        "segments": [
          [
            "B",
            "A"
          ],
          [
            "A",
            "C"
          ],
          [
            "B",
            "C"
          ]
        ],
        "rightAngles": [
          [
            "B",
            "A",
            "C"
          ]
        ],
        "labels": {
          "BA": "15m",
          "B": "50°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "15m 떨어진 지점에서 눈높이 1.6m, 올려다본 각 50°로 건물 높이 측정",
        "viewBox": [
          0,
          0,
          270,
          190
        ],
        "vertices": {
          "B": [
            40,
            140
          ],
          "A": [
            210,
            140
          ],
          "C": [
            210,
            35
          ]
        },
        "segments": [
          [
            "B",
            "A"
          ],
          [
            "A",
            "C"
          ],
          [
            "B",
            "C"
          ]
        ],
        "rightAngles": [
          [
            "B",
            "A",
            "C"
          ]
        ],
        "labels": {
          "BA": "15m",
          "B": "50°"
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "quote": "$15\\,\\mathrm{m}$ 떨어진",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "$50^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "높이",
            "quote": "건물의 높이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "17.85 + 1.6 = 19.45",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "높이",
            "quote": "눈높이가 $1.6\\,\\mathrm{m}$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 한 변의 길이가 $6,\\mathrm{cm}$인 정사각형 $ABCD$를 꼭짓점 $A$를 중심으로 $30^\\circ$만큼 반시계 방향으로 회전시켜 정사각형 $AB'C'D'$을 만들었다. 두 정사각형이 겹치는 부분의 넓이는?",
    "choices": [
      "$6\\sqrt{3},\\mathrm{cm}^2$",
      "$8\\sqrt{3},\\mathrm{cm}^2$",
      "$9\\sqrt{3},\\mathrm{cm}^2$",
      "$10\\sqrt{3},\\mathrm{cm}^2$",
      "$12\\sqrt{3},\\mathrm{cm}^2$"
    ],
    "answer": "⑤",
    "solution": "변 $DC$와 회전된 변 $B'C'$의 교점을 $X$라 하면 겹치는 부분은 사각형 $ADXB'$이다. $AB'=6,\\mathrm{cm}$이고 $\\angle BAB'=30^\\circ$이므로 $B'$에서 $AD$까지의 거리는 $6\\cos 30^\\circ = 3\\sqrt{3},\\mathrm{cm}$이고, $\\triangle ADB' = \\dfrac{1}{2}\\times 6\\times 3\\sqrt{3} = 9\\sqrt{3},\\mathrm{cm}^2$이다. 또 $B'$에서 $AB$까지의 거리는 $6\\sin 30^\\circ = 3,\\mathrm{cm}$이므로 $B'$에서 $DC$까지의 거리는 $6-3=3,\\mathrm{cm}$이다. 직각삼각형 $ADX$에서 $\\angle DAX=30^\\circ$이므로 $DX = 6\\tan 30^\\circ = 2\\sqrt{3},\\mathrm{cm}$이고, $\\triangle DXB' = \\dfrac{1}{2}\\times 2\\sqrt{3}\\times 3 = 3\\sqrt{3},\\mathrm{cm}^2$이다. 따라서 겹치는 부분의 넓이는 $9\\sqrt{3} + 3\\sqrt{3} = 12\\sqrt{3},\\mathrm{cm}^2$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "한 변 6cm인 정사각형 ABCD를 A를 중심으로 30° 회전한 정사각형 AB'C'D'과의 겹침",
      "plan": {
        "kind": "geometry",
        "caption": "한 변 6cm인 정사각형 ABCD를 A를 중심으로 30° 회전한 정사각형 AB'C'D'과의 겹침",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "A": [
            60,
            175
          ],
          "B": [
            180,
            175
          ],
          "C": [
            180,
            55
          ],
          "D": [
            60,
            55
          ],
          "B2": [
            164,
            115
          ],
          "X": [
            129,
            55
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "D"
          ],
          [
            "D",
            "A"
          ],
          [
            "A",
            "B2"
          ],
          [
            "B2",
            "X"
          ]
        ],
        "labels": {
          "AD": "6cm",
          "A": "30°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "한 변 6cm인 정사각형 ABCD를 A를 중심으로 30° 회전한 정사각형 AB'C'D'과의 겹침",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "A": [
            60,
            175
          ],
          "B": [
            180,
            175
          ],
          "C": [
            180,
            55
          ],
          "D": [
            60,
            55
          ],
          "B2": [
            164,
            115
          ],
          "X": [
            129,
            55
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "D"
          ],
          [
            "D",
            "A"
          ],
          [
            "A",
            "B2"
          ],
          [
            "B2",
            "X"
          ]
        ],
        "labels": {
          "AD": "6cm",
          "A": "30°"
        }
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q22",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정사각형",
            "quote": "정사각형 $ABCD$",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "$30^\\circ$만큼",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "겹치는 부분의 넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "9\\sqrt{3} + 3\\sqrt{3} = 12\\sqrt{3}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "길이",
            "quote": "한 변의 길이가 $6\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "category": "중3 수학",
    "tags": [],
    "content": "[서술형 1] 이차함수 $y=2x^2-8x-10$의 그래프의 축의 방정식이 $x=a$이고 꼭짓점의 좌표가 $(b, c)$일 때, $a+b+c$의 값을 구하시오.",
    "choices": [],
    "answer": "$-14$",
    "solution": "$y = 2(x^2-4x) - 10 = 2(x-2)^2 - 18$이므로 축의 방정식은 $x=2$($a=2$), 꼭짓점의 좌표는 $(2, -18)$($b=2, c=-18$)이다. 따라서 $a+b+c = 2 + 2 - 18 = -14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중3 수학 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=2x^2-8x-10$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "quote": "$a+b+c$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "a+b+c = 2 + 2 - 18 = -14",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "축",
            "quote": "축의 방정식",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "[서술형 2] 다음 그림과 같이 $\\angle C=90^\\circ$, $\\angle A=60^\\circ$, $AB=10$인 직각삼각형 $ABC$에서 점 $D$가 변 $AC$의 중점일 때, $BD$의 길이를 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{5\\sqrt{13}}{2}$",
    "solution": "$AB=10$, $\\angle A=60^\\circ$이므로 $AC = 10\\cos 60^\\circ = 5$, $BC = 10\\sin 60^\\circ = 5\\sqrt{3}$이다. 점 $D$는 $AC$의 중점이므로 $CD = \\dfrac{5}{2}$이다. 직각삼각형 $BCD$에서 $$ BD = \\sqrt{(5\\sqrt{3})^2 + \\left(\\dfrac{5}{2}\\right)^2} = \\sqrt{75 + \\dfrac{25}{4}} = \\sqrt{\\dfrac{325}{4}} = \\dfrac{5\\sqrt{13}}{2} $$ 이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, ∠A=60°, AB=10인 직각삼각형 ABC와 AC의 중점 D",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, ∠A=60°, AB=10인 직각삼각형 ABC와 AC의 중점 D",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            40,
            140
          ],
          "C": [
            140,
            140
          ],
          "B": [
            140,
            35
          ],
          "D": [
            90,
            140
          ]
        },
        "segments": [
          [
            "A",
            "C"
          ],
          [
            "C",
            "B"
          ],
          [
            "A",
            "B"
          ],
          [
            "B",
            "D"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ]
        ],
        "labels": {
          "AB": "10",
          "A": "60°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, ∠A=60°, AB=10인 직각삼각형 ABC와 AC의 중점 D",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            40,
            140
          ],
          "C": [
            140,
            140
          ],
          "B": [
            140,
            35
          ],
          "D": [
            90,
            140
          ]
        },
        "segments": [
          [
            "A",
            "C"
          ],
          [
            "C",
            "B"
          ],
          [
            "A",
            "B"
          ],
          [
            "B",
            "D"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ]
        ],
        "labels": {
          "AB": "10",
          "A": "60°"
        }
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "중점",
            "quote": "변 $AC$의 중점",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$BD$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $BCD$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle A=60^\\circ$",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "[서술형 3] 다음 그림과 같이 두 직각삼각형 $ABC$($\\angle ABC=90^\\circ, \\angle ACB=60^\\circ$)와 $ADE$($\\angle ADE=90^\\circ, \\angle AED=45^\\circ$)가 겹쳐져 있다. $AE=AC=4,\\mathrm{cm}$일 때, 겹쳐진 부분인 $\\triangle ADF$의 넓이를 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{4\\sqrt{3}}{3},\\mathrm{cm}^2$",
    "solution": "직각삼각형 $ADE$에서 $AD = AE\\sin 45^\\circ = 4\\times\\dfrac{\\sqrt{2}}{2} = 2\\sqrt{2},\\mathrm{cm}$이다. 직각삼각형 $ABC$에서 $\\angle A = 90^\\circ - 60^\\circ = 30^\\circ$이므로 직각삼각형 $ADF$에서 $DF = AD\\tan 30^\\circ = \\dfrac{2\\sqrt{6}}{3},\\mathrm{cm}$이다. 따라서 $\\triangle ADF$의 넓이는 $\\dfrac{1}{2}\\times 2\\sqrt{2}\\times\\dfrac{2\\sqrt{6}}{3} = \\dfrac{4\\sqrt{3}}{3},\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "겹쳐진 직각삼각형 ABC(∠ACB=60°)와 ADE(∠AED=45°), AE=AC=4cm",
      "plan": {
        "kind": "geometry",
        "caption": "겹쳐진 직각삼각형 ABC(∠ACB=60°)와 ADE(∠AED=45°), AE=AC=4cm",
        "viewBox": [
          0,
          0,
          260,
          190
        ],
        "vertices": {
          "A": [
            40,
            155
          ],
          "D": [
            155,
            155
          ],
          "E": [
            155,
            40
          ],
          "B": [
            139,
            98
          ],
          "C": [
            180,
            122
          ],
          "F": [
            155,
            89
          ]
        },
        "segments": [
          [
            "A",
            "D"
          ],
          [
            "D",
            "E"
          ],
          [
            "A",
            "E"
          ],
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "A",
            "C"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "D",
            "E"
          ],
          [
            "A",
            "B",
            "C"
          ]
        ],
        "labels": {
          "AE": "4cm",
          "AC": "4cm"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "겹쳐진 직각삼각형 ABC(∠ACB=60°)와 ADE(∠AED=45°), AE=AC=4cm",
        "viewBox": [
          0,
          0,
          260,
          190
        ],
        "vertices": {
          "A": [
            40,
            155
          ],
          "D": [
            155,
            155
          ],
          "E": [
            155,
            40
          ],
          "B": [
            139,
            98
          ],
          "C": [
            180,
            122
          ],
          "F": [
            155,
            89
          ]
        },
        "segments": [
          [
            "A",
            "D"
          ],
          [
            "D",
            "E"
          ],
          [
            "A",
            "E"
          ],
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "A",
            "C"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "D",
            "E"
          ],
          [
            "A",
            "B",
            "C"
          ]
        ],
        "labels": {
          "AE": "4cm",
          "AC": "4cm"
        }
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "",
    "level": "중",
    "primaryMethod": "",
    "decisiveStep": "",
    "rpm": {},
    "ptTplCandidate": {
      "primaryTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_동산중_2학기_중간_중3_유사_Q25",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "두 직각삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$AE=AC=4\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "$\\triangle ADF$의 넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "AE\\sin 45^\\circ",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "\\angle ACB=60^\\circ",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": false
  }
];
