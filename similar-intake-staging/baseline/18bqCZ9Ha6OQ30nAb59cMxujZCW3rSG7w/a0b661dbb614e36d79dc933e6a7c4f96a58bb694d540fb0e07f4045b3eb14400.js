/* 2023학년도 왕운중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "23_왕운중_2학기_중간_중3_유사";
window.examDisplayTitle = "23_왕운중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "23_왕운중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/23_왕운중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "subject": "중3 수학",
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
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $AB=13$, $BC=5$일 때, $\\sin A$의 값은?",
    "choices": [
      "$\\dfrac{5}{12}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{13}{12}$",
      "$\\dfrac{13}{5}$"
    ],
    "answer": "②",
    "solution": "$\\angle C=90^\\circ$이므로 빗변은 $AB=13$이고 각 $A$의 대변은 $BC=5$이다. 따라서 $\\sin A = \\dfrac{BC}{AB} = \\dfrac{5}{13}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, AB=13, BC=5인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=13, BC=5인 직각삼각형 ABC",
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
          "AB": "13",
          "BC": "5"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=13, BC=5인 직각삼각형 ABC",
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
          "AB": "13",
          "BC": "5"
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q01",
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
            "quote": "$AB=13$, $BC=5$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\sin A$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin A = \\dfrac{BC}{AB}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle C=90^\\circ$",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "다음을 계산한 값은? $$\\cos 30^\\circ \\times \\tan 30^\\circ$$",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{6}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{2}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$이므로 $$ \\cos 30^\\circ \\times \\tan 30^\\circ = \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{3}}{3} = \\dfrac{1}{2} $$ 따라서 정답은 ③이다.",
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
      "primaryTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각비",
            "quote": "\\cos 30^\\circ \\times \\tan 30^\\circ",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "quote": "계산한 값은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "대입",
            "quote": "\\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{3}}{3}",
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
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "content": "이차함수 $y=2x^2-8x+3$의 그래프의 꼭짓점의 좌표가 $(p, q)$일 때, $p+q$의 값은?",
    "choices": [
      "$-3$",
      "$-5$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$y = 2(x^2-4x)+3 = 2{(x-2)^2-4}+3 = 2(x-2)^2 - 5$이므로 꼭짓점의 좌표는 $(2, -5)$이다. 따라서 $p=2$, $q=-5$이므로 $p+q = 2 + (-5) = -3$이다. 정답은 ①이다.",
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=2x^2-8x+3$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "quote": "$p+q$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "quote": "꼭짓점의 좌표는 $(2, -5)$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "quote": "2(x-2)^2 - 5",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "$\\angle B=90^\\circ$인 직각삼각형 $ABC$에서 $\\cos A=\\dfrac{3}{7}$일 때, $\\sin A$의 값은?",
    "choices": [
      "$\\dfrac{4}{7}$",
      "$\\dfrac{\\sqrt{10}}{7}$",
      "$\\dfrac{2\\sqrt{10}}{3}$",
      "$\\dfrac{3\\sqrt{10}}{7}$",
      "$\\dfrac{2\\sqrt{10}}{7}$"
    ],
    "answer": "⑤",
    "solution": "예각 $A$에 대하여 $\\sin^2 A + \\cos^2 A = 1$이므로 $$ \\sin^2 A = 1 - \\left(\\dfrac{3}{7}\\right)^2 = 1 - \\dfrac{9}{49} = \\dfrac{40}{49} $$ 따라서 $\\sin A = \\dfrac{\\sqrt{40}}{7} = \\dfrac{2\\sqrt{10}}{7}$이다. 정답은 ⑤이다.",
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q04",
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
            "quote": "$\\cos A=\\dfrac{3}{7}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\sin A$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin^2 A + \\cos^2 A = 1",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "예각",
            "quote": "예각 $A$",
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
    "content": "이차함수 $y=-x^2+4x+a$의 그래프의 꼭짓점이 $x$축 위에 있을 때, 상수 $a$의 값은?",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "$y = -(x^2-4x)+a = -(x-2)^2 + a + 4$이므로 꼭짓점은 $(2, a+4)$이다. 꼭짓점이 $x$축 위에 있으므로 $a+4=0$, 즉 $a=-4$이다. 정답은 ②이다.",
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=-x^2+4x+a$",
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
            "term": "완전제곱식",
            "quote": "-(x-2)^2 + a + 4",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "quote": "꼭짓점이 $x$축 위에",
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
    "content": "이차함수 $y=ax^2+bx+c$의 그래프의 꼭짓점의 좌표가 $(3, 4)$이고 점 $(0, -5)$를 지날 때, $abc$의 값은?",
    "choices": [
      "$-30$",
      "$-15$",
      "$15$",
      "$30$",
      "$20$"
    ],
    "answer": "④",
    "solution": "꼭짓점이 $(3, 4)$이므로 $y = a(x-3)^2 + 4$로 놓고 $(0, -5)$를 대입하면 $$ -5 = 9a + 4 \\implies 9a = -9 \\implies a = -1 $$ 따라서 $y = -(x-3)^2 + 4 = -x^2 + 6x - 5$이므로 $b=6$, $c=-5$이고, $abc = (-1)\\times 6\\times(-5) = 30$이다. 정답은 ④이다.",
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=ax^2+bx+c$",
            "src": "stem"
          },
          {
            "term": "꼭짓점",
            "quote": "꼭짓점의 좌표가 $(3, 4)$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "quote": "$abc$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "-5 = 9a + 4",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "quote": "점 $(0, -5)$",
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
    "content": "이차함수 $y=ax^2+bx+c$의 그래프가 위로 볼록하고 축이 $y$축의 오른쪽에 있으며 $y$절편이 음수일 때, 이차함수 $y=cx^2+ax+b$의 그래프로 알맞은 것은?",
    "choices": [
      "아래로 볼록하고, 축이 $y$축의 왼쪽에 있으며, $y$절편이 양수인 포물선",
      "아래로 볼록하고, 축이 $y$축의 오른쪽에 있으며, $y$절편이 음수인 포물선",
      "위로 볼록하고, 축이 $y$축의 왼쪽에 있으며, $y$절편이 양수인 포물선",
      "위로 볼록하고, 축이 $y$축의 오른쪽에 있으며, $y$절편이 양수인 포물선",
      "위로 볼록하고, 축이 $y$축의 왼쪽에 있으며, $y$절편이 음수인 포물선"
    ],
    "answer": "③",
    "solution": "$y=ax^2+bx+c$에서 위로 볼록하므로 $a<0$, 축 $-\\dfrac{b}{2a}>0$이므로 $b>0$, $y$절편이 음수이므로 $c<0$이다. 따라서 $y=cx^2+ax+b$는 $c<0$이므로 위로 볼록하고, 축 $x=-\\dfrac{a}{2c}<0$이므로 $y$축의 왼쪽에 있으며, $y$절편 $b>0$이므로 양수이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "위로 볼록, 축 x>0, y절편 음수인 포물선 y=ax²+bx+c",
      "plan": {
        "kind": "geometry",
        "caption": "위로 볼록, 축 x>0, y절편 음수인 포물선 y=ax²+bx+c",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "O": [
            80,
            70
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
        "caption": "위로 볼록, 축 x>0, y절편 음수인 포물선 y=ax²+bx+c",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "O": [
            80,
            70
          ]
        },
        "segments": []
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
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q07",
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
            "quote": "$y$절편이 음수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "그래프",
            "quote": "그래프로 알맞은 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "계수",
            "quote": "위로 볼록하므로 $a<0$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "축",
            "quote": "축이 $y$축의 오른쪽",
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
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "content": "다음 삼각비의 값을 크기가 작은 것부터 차례대로 나열할 때, 세 번째로 작은 것은?\n\n\nㄱ. $\\cos 0^\\circ$ ㄴ. $\\sin 35^\\circ$ ㄷ. $\\sin 45^\\circ$ ㄹ. $\\tan 60^\\circ$ ㅁ. $\\sin 0^\\circ$",
    "choices": [
      "ㄷ",
      "ㄱ",
      "ㄴ",
      "ㄹ",
      "ㅁ"
    ],
    "answer": "①",
    "solution": "$\\sin 0^\\circ = 0 < \\sin 35^\\circ < \\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2} < \\cos 0^\\circ = 1 < \\tan 60^\\circ = \\sqrt{3}$이다. 따라서 세 번째로 작은 것은 ㄷ이다. 정답은 ①이다.",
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각비",
            "quote": "삼각비의 값",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "세 번째로 작은 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin 0^\\circ = 0 < \\sin 35^\\circ",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}",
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "content": "[9-10] 다음 삼각비의 표를 보고 물음에 답하시오.\n\n\n각도\n\t$\\sin$\n\t$\\cos$\n\t$\\tan$\n\t$23^\\circ$\n\t$0.3907$\n\t$0.9205$\n\t$0.4245$\n\t$24^\\circ$\n\t$0.4067$\n\t$0.9135$\n\t$0.4452$\n\t$25^\\circ$\n\t$0.4226$\n\t$0.9063$\n\t$0.4663$\n\t\n\n$\\sin 24^\\circ$의 값은?",
    "choices": [
      "$0.3907$",
      "$0.4226$",
      "$0.4452$",
      "$0.4067$",
      "$0.9135$"
    ],
    "answer": "④",
    "solution": "표에서 $24^\\circ$ 행과 $\\sin$ 열이 만나는 값은 $0.4067$이다. 정답은 ④이다.",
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
      "primaryTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각비",
            "quote": "삼각비의 표",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "\\sin 24^\\circ",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "만나는 값은 $0.4067$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "24^\\circ$ 행과 $\\sin$ 열",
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
    "content": "위 9번의 삼각비의 표를 이용하여, $\\angle C=90^\\circ$, $AB=30$, $\\angle B=67^\\circ$인 직각삼각형 $ABC$에서 선분 $BC$의 길이를 구하면?",
    "choices": [
      "$12.101$",
      "$12.678$",
      "$27.189$",
      "$27.615$",
      "$11.721$"
    ],
    "answer": "⑤",
    "solution": "$\\angle A = 90^\\circ - 67^\\circ = 23^\\circ$이고 표에서 $\\sin 23^\\circ = 0.3907$이다. 따라서 $BC = 30\\cos 67^\\circ = 30\\sin 23^\\circ = 30\\times 0.3907 = 11.721$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, AB=30, ∠B=67°인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=30, ∠B=67°인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "B": [
            40,
            140
          ],
          "C": [
            140,
            140
          ],
          "A": [
            140,
            35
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
          "AB": "30",
          "B": "67°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=30, ∠B=67°인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "B": [
            40,
            140
          ],
          "C": [
            140,
            140
          ],
          "A": [
            140,
            35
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
          "AB": "30",
          "B": "67°"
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q10",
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
            "quote": "AB=30",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "선분 $BC$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "30\\sin 23^\\circ = 30\\times 0.3907",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "\\angle B=67^\\circ",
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
    "content": "다음 그림과 같이 $AB=6$, $BC=10$, $\\angle B=60^\\circ$, $\\angle ADC=90^\\circ$, $AD=DC$인 사각형 $ABCD$의 넓이는?",
    "choices": [
      "$19+15\\sqrt{3}$",
      "$19+30\\sqrt{3}$",
      "$38+15\\sqrt{3}$",
      "$15+19\\sqrt{3}$",
      "$19+10\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$A$에서 $BC$에 내린 수선의 발을 $H$라 하면 $AH=6\\sin 60^\\circ=3\\sqrt{3}$, $BH=6\\cos 60^\\circ=3$이므로 $CH=10-3=7$이다. $AC^2 = (3\\sqrt{3})^2 + 7^2 = 27 + 49 = 76$이고 $\\triangle ABC = \\dfrac{1}{2}\\times 10\\times 3\\sqrt{3} = 15\\sqrt{3}$이다. $\\triangle ADC$는 $AD=DC$인 직각이등변삼각형이므로 $2AD^2 = 76 \\implies AD^2 = 38$, $\\triangle ADC = \\dfrac{1}{2}AD^2 = 19$이다. 따라서 사각형 $ABCD$의 넓이는 $19+15\\sqrt{3}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AB=6, BC=10, ∠B=60°, ∠D=90°, AD=DC인 사각형 ABCD",
      "plan": {
        "kind": "geometry",
        "caption": "AB=6, BC=10, ∠B=60°, ∠D=90°, AD=DC인 사각형 ABCD",
        "viewBox": [
          0,
          0,
          260,
          190
        ],
        "vertices": {
          "B": [
            35,
            155
          ],
          "C": [
            225,
            155
          ],
          "A": [
            90,
            60
          ],
          "D": [
            205,
            50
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
          "AB": "6",
          "BC": "10",
          "B": "60°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "AB=6, BC=10, ∠B=60°, ∠D=90°, AD=DC인 사각형 ABCD",
        "viewBox": [
          0,
          0,
          260,
          190
        ],
        "vertices": {
          "B": [
            35,
            155
          ],
          "C": [
            225,
            155
          ],
          "A": [
            90,
            60
          ],
          "D": [
            205,
            50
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
          "AB": "6",
          "BC": "10",
          "B": "60°"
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사각형",
            "quote": "사각형 $ABCD$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$AB=6$, $BC=10$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "사각형 $ABCD$의 넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "수선",
            "quote": "내린 수선의 발을 $H$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle B=60^\\circ$, $\\angle ADC=90^\\circ$",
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "content": "[12-13] 다음 그림과 같이 반지름의 길이가 $1$인 사분원이 있다. $\\sin x^\\circ$의 값과 길이가 같은 선분은?",
    "choices": [
      "$\\overline{OB}$",
      "$\\overline{AB}$",
      "$\\overline{CD}$",
      "$\\overline{OA}$",
      "$\\overline{OD}$"
    ],
    "answer": "②",
    "solution": "$OA=1$이고 $AB \\perp OB$이므로 $\\sin x^\\circ = \\dfrac{\\overline{AB}}{\\overline{OA}} = \\overline{AB}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 1인 사분원에서 ∠AOB=x°, ∠OAB=z°, 접선 CD",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 1인 사분원에서 ∠AOB=x°, ∠OAB=z°, 접선 CD",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "O": [
            40,
            180
          ],
          "B": [
            140,
            180
          ],
          "A": [
            140,
            80
          ],
          "D": [
            180,
            180
          ],
          "C": [
            180,
            40
          ]
        },
        "segments": [
          [
            "O",
            "D"
          ],
          [
            "D",
            "C"
          ],
          [
            "O",
            "C"
          ],
          [
            "A",
            "B"
          ]
        ],
        "arcs": [
          {
            "center": "O",
            "radius": 140,
            "startAngle": 0,
            "endAngle": 90
          }
        ],
        "rightAngles": [
          [
            "O",
            "B",
            "A"
          ],
          [
            "O",
            "D",
            "C"
          ]
        ],
        "labels": {
          "OA": "1",
          "O": "x°",
          "A": "z°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 1인 사분원에서 ∠AOB=x°, ∠OAB=z°, 접선 CD",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "O": [
            40,
            180
          ],
          "B": [
            140,
            180
          ],
          "A": [
            140,
            80
          ],
          "D": [
            180,
            180
          ],
          "C": [
            180,
            40
          ]
        },
        "segments": [
          [
            "O",
            "D"
          ],
          [
            "D",
            "C"
          ],
          [
            "O",
            "C"
          ],
          [
            "A",
            "B"
          ]
        ],
        "arcs": [
          {
            "center": "O",
            "radius": 140,
            "startAngle": 0,
            "endAngle": 90
          }
        ],
        "rightAngles": [
          [
            "O",
            "B",
            "A"
          ],
          [
            "O",
            "D",
            "C"
          ]
        ],
        "labels": {
          "OA": "1",
          "O": "x°",
          "A": "z°"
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사분원",
            "quote": "반지름의 길이가 $1$인 사분원",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "길이가 같은 선분",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin x^\\circ = \\dfrac{\\overline{AB}}{\\overline{OA}}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "\\sin x^\\circ$의 값",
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
    "content": "위 12번 그림에서 $\\cos z^\\circ$의 값과 길이가 같은 선분은?",
    "choices": [
      "$\\overline{OB}$",
      "$\\overline{CD}$",
      "$\\overline{AB}$",
      "$\\overline{OA}$",
      "$\\overline{OD}$"
    ],
    "answer": "③",
    "solution": "$x^\\circ + z^\\circ = 90^\\circ$이므로 $\\cos z^\\circ = \\sin x^\\circ = \\overline{AB}$이다. 정답은 ③이다.",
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각비",
            "quote": "\\cos z^\\circ$의 값",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "길이가 같은 선분",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin x^\\circ = \\overline{AB}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "\\cos z^\\circ = \\sin x^\\circ",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 $\\angle C=90^\\circ$인 직각삼각형 $ABC$에서 $\\overline{AD}=\\overline{CD}$이고 $\\overline{AB}=16,\\mathrm{cm}$, $\\angle A=30^\\circ$일 때, $\\tan\\angle BDC$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{6}$",
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{5\\sqrt{3}}{6}$",
      "$\\dfrac{2\\sqrt{3}}{3}$"
    ],
    "answer": "⑤",
    "solution": "$BC = 16\\sin 30^\\circ = 8,\\mathrm{cm}$, $AC = 16\\cos 30^\\circ = 8\\sqrt{3},\\mathrm{cm}$이다. $AD=CD$이므로 $CD = 4\\sqrt{3},\\mathrm{cm}$이고, 직각삼각형 $BCD$에서 $\\tan\\angle BDC = \\dfrac{8}{4\\sqrt{3}} = \\dfrac{2\\sqrt{3}}{3}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, AD=CD, AB=16cm, ∠A=30°인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AD=CD, AB=16cm, ∠A=30°인 직각삼각형 ABC",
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
            36
          ],
          "D": [
            120,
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
          "AB": "16cm",
          "A": "30°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AD=CD, AB=16cm, ∠A=30°인 직각삼각형 ABC",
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
            36
          ],
          "D": [
            120,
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
          "AB": "16cm",
          "A": "30°"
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q14",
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
            "quote": "$\\overline{AB}=16\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\tan\\angle BDC$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "유리화",
            "quote": "\\dfrac{8}{4\\sqrt{3}} = \\dfrac{2\\sqrt{3}}{3}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle A=30^\\circ$",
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "content": "두 이차함수 $y=x^2-2x-8$, $y=x^2-8x+16$의 그래프가 다음과 같고 두 그래프의 꼭짓점을 각각 $P$, $Q$라 할 때, 두 그래프와 선분 $PQ$ 및 직선 $x=1$로 둘러싸인 색칠한 부분의 넓이는?",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$27$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$P(1, -9)$, $Q(4, 0)$이고 두 그래프의 $y$값의 차는 $(x^2-8x+16)-(x^2-2x-8) = 24-6x$이다. $1 \\le x \\le 4$에서 세로 길이 $24-6x$는 밑변 $4-1=3$, 높이 $24-6(1)=18$인 직각삼각형의 세로 길이와 같으므로 색칠한 부분의 넓이는 $\\dfrac{1}{2}\\times 3\\times 18 = 27$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "두 포물선 y=x²-2x-8(꼭짓점 P(1,-9))과 y=x²-8x+16(꼭짓점 Q(4,0)) 사이의 영역",
      "plan": {
        "kind": "geometry",
        "caption": "두 포물선 y=x²-2x-8(꼭짓점 P(1,-9))과 y=x²-8x+16(꼭짓점 Q(4,0)) 사이의 영역",
        "viewBox": [
          0,
          0,
          240,
          200
        ],
        "vertices": {
          "P": [
            80,
            165
          ],
          "Q": [
            170,
            95
          ]
        },
        "segments": [],
        "labels": {
          "P": "P(1,-9)",
          "Q": "Q(4,0)"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "두 포물선 y=x²-2x-8(꼭짓점 P(1,-9))과 y=x²-8x+16(꼭짓점 Q(4,0)) 사이의 영역",
        "viewBox": [
          0,
          0,
          240,
          200
        ],
        "vertices": {
          "P": [
            80,
            165
          ],
          "Q": [
            170,
            95
          ]
        },
        "segments": [],
        "labels": {
          "P": "P(1,-9)",
          "Q": "Q(4,0)"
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
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "두 이차함수",
            "src": "stem"
          },
          {
            "term": "꼭짓점",
            "quote": "꼭짓점을 각각 $P$, $Q$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "색칠한 부분의 넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "quote": "\\dfrac{1}{2}\\times 3\\times 18 = 27",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "차",
            "quote": "y$값의 차는 $(x^2-8x+16)-(x^2-2x-8) = 24-6x$",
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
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
    "content": "이차함수 $y=ax^2+bx+c$의 그래프가 위로 볼록하고 축의 방정식이 $x=\\dfrac{1}{2}$이며 점 $\\left(\\dfrac{5}{6}, 0\\right)$을 지날 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "$b > 0$",
      "$a+2b+4c < 0$",
      "$c < 0$",
      "$ac > 0$",
      "$a+b+c < 0$"
    ],
    "answer": "②",
    "solution": "다른 한 $x$절편은 $\\dfrac{1}{6}$이므로 $f(x)=a\\left(x-\\dfrac{1}{6}\\right)\\left(x-\\dfrac{5}{6}\\right)$($a<0$)이다. $b=-a>0$, $c=\\dfrac{5a}{36}<0$, $ac>0$, $a+b+c=f(1)=c<0$이므로 ①, ③, ④, ⑤는 옳다. 한편 $a+2b+4c = 4f\\left(\\dfrac{1}{2}\\right) > 0$이므로 ②가 옳지 않다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "위로 볼록, 축 x=1/2, (5/6, 0)을 지나는 포물선",
      "plan": {
        "kind": "geometry",
        "caption": "위로 볼록, 축 x=1/2, (5/6, 0)을 지나는 포물선",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "O": [
            70,
            90
          ],
          "X2": [
            165,
            90
          ]
        },
        "segments": [],
        "labels": {
          "X2": "5/6"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "위로 볼록, 축 x=1/2, (5/6, 0)을 지나는 포물선",
        "viewBox": [
          0,
          0,
          220,
          180
        ],
        "vertices": {
          "O": [
            70,
            90
          ],
          "X2": [
            165,
            90
          ]
        },
        "segments": [],
        "labels": {
          "X2": "5/6"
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
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $y=ax^2+bx+c$",
            "src": "stem"
          },
          {
            "term": "축",
            "quote": "축의 방정식이 $x=\\dfrac{1}{2}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "quote": "옳지 않은 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "함숫값",
            "quote": "4f\\left(\\dfrac{1}{2}\\right) > 0",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "quote": "점 $\\left(\\dfrac{5}{6}, 0\\right)$",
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
    "content": "아래 그림과 같이 지호가 깃대로부터 $15,\\mathrm{m}$ 떨어진 지점에서 깃대의 꼭대기를 올려본 각의 크기가 $34^\\circ$이었다. 지호의 눈높이가 $1.5,\\mathrm{m}$일 때, 깃대의 높이는? (단, $\\sin 34^\\circ=0.56$, $\\cos 34^\\circ=0.83$, $\\tan 34^\\circ=0.67$로 계산한다.)",
    "choices": [
      "$11.55,\\mathrm{m}$",
      "$10.05,\\mathrm{m}$",
      "$9.90,\\mathrm{m}$",
      "$12.45,\\mathrm{m}$",
      "$13.95,\\mathrm{m}$"
    ],
    "answer": "①",
    "solution": "눈높이 위쪽 깃대의 높이는 $15\\tan 34^\\circ = 15\\times 0.67 = 10.05,\\mathrm{m}$이다. 깃대의 전체 높이는 $10.05 + 1.5 = 11.55,\\mathrm{m}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "15m 떨어진 지점에서 눈높이 1.5m, 올려다본 각 34°로 깃대 높이 측정",
      "plan": {
        "kind": "geometry",
        "caption": "15m 떨어진 지점에서 눈높이 1.5m, 올려다본 각 34°로 깃대 높이 측정",
        "viewBox": [
          0,
          0,
          270,
          190
        ],
        "vertices": {
          "P": [
            40,
            140
          ],
          "Q": [
            210,
            140
          ],
          "R": [
            210,
            45
          ]
        },
        "segments": [
          [
            "P",
            "Q"
          ],
          [
            "Q",
            "R"
          ],
          [
            "P",
            "R"
          ]
        ],
        "rightAngles": [
          [
            "P",
            "Q",
            "R"
          ]
        ],
        "labels": {
          "PQ": "15m",
          "P": "34°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "15m 떨어진 지점에서 눈높이 1.5m, 올려다본 각 34°로 깃대 높이 측정",
        "viewBox": [
          0,
          0,
          270,
          190
        ],
        "vertices": {
          "P": [
            40,
            140
          ],
          "Q": [
            210,
            140
          ],
          "R": [
            210,
            45
          ]
        },
        "segments": [
          [
            "P",
            "Q"
          ],
          [
            "Q",
            "R"
          ],
          [
            "P",
            "R"
          ]
        ],
        "rightAngles": [
          [
            "P",
            "Q",
            "R"
          ]
        ],
        "labels": {
          "PQ": "15m",
          "P": "34°"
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q17",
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
            "quote": "$34^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "높이",
            "quote": "깃대의 높이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "10.05 + 1.5 = 11.55",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "높이",
            "quote": "눈높이가 $1.5\\,\\mathrm{m}$",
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
    "content": "다음 그림과 같이 $AB=8$, $AD=10$인 직사각형 $ABCD$에서 $\\overline{AF}$를 접는 선으로 하여 꼭짓점 $D$가 $\\overline{BC}$ 위의 점 $E$에 오도록 접었다. 이때, $\\overline{FC}$의 길이는?",
    "choices": [
      "$2$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{7}{2}$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$AE=AD=10$이므로 직각삼각형 $ABE$에서 $BE = \\sqrt{10^2-8^2} = 6$, 따라서 $EC = 10-6 = 4$이다. $FC=t$라 하면 $FE=FD=8-t$이므로 직각삼각형 $FCE$에서 $$ (8-t)^2 = t^2 + 4^2 \\implies 64 - 16t + t^2 = t^2 + 16 \\implies 16t = 48 \\implies t = 3 $$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AB=8, AD=10인 직사각형 ABCD에서 D가 BC 위의 E에 오도록 접은 선 AF",
      "plan": {
        "kind": "geometry",
        "caption": "AB=8, AD=10인 직사각형 ABCD에서 D가 BC 위의 E에 오도록 접은 선 AF",
        "viewBox": [
          0,
          0,
          260,
          190
        ],
        "vertices": {
          "A": [
            40,
            35
          ],
          "B": [
            40,
            155
          ],
          "C": [
            190,
            155
          ],
          "D": [
            190,
            35
          ],
          "E": [
            130,
            155
          ],
          "F": [
            190,
            110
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
            "F"
          ],
          [
            "A",
            "E"
          ],
          [
            "E",
            "F"
          ]
        ],
        "labels": {
          "AB": "8",
          "AD": "10"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "AB=8, AD=10인 직사각형 ABCD에서 D가 BC 위의 E에 오도록 접은 선 AF",
        "viewBox": [
          0,
          0,
          260,
          190
        ],
        "vertices": {
          "A": [
            40,
            35
          ],
          "B": [
            40,
            155
          ],
          "C": [
            190,
            155
          ],
          "D": [
            190,
            35
          ],
          "E": [
            130,
            155
          ],
          "F": [
            190,
            110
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
            "F"
          ],
          [
            "A",
            "E"
          ],
          [
            "E",
            "F"
          ]
        ],
        "labels": {
          "AB": "8",
          "AD": "10"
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사각형",
            "quote": "직사각형 $ABCD$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$AB=8$, $AD=10$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$\\overline{FC}$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "차",
            "quote": "EC = 10-6 = 4",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $FCE$",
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
    "points": 5,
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
    "content": "이차함수 $f(x)=-x^2+8x-10$에 대하여 $\\dfrac{f(6)-f(0)}{f(8)-f(2)}$의 값은?",
    "choices": [
      "$-3$",
      "$-2$",
      "$0$",
      "$1$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "$f(6)=-36+48-10=2$, $f(0)=-10$, $f(8)=-64+64-10=-10$, $f(2)=-4+16-10=2$이다. 따라서 $\\dfrac{f(6)-f(0)}{f(8)-f(2)} = \\dfrac{2-(-10)}{-10-2} = \\dfrac{12}{-12} = -1$이다. 정답은 ⑤이다.",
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
      "primaryTypeKey": "PT_FUNCTION_VALUE",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $f(x)=-x^2+8x-10$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "차",
            "quote": "\\dfrac{f(6)-f(0)}{f(8)-f(2)}",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "\\dfrac{2-(-10)}{-10-2}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "함숫값",
            "quote": "f(6)=-36+48-10=2",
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
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "content": "정삼각형의 외접원과 내접원의 넓이의 차가 $27\\pi,\\mathrm{cm}^2$일 때, 삼각비를 이용하여 외접원의 반지름의 길이, 내접원의 반지름의 길이, 정삼각형의 넓이를 차례대로 구한 것은?",
    "choices": [
      "$4,\\ 2,\\ 12\\sqrt{3}$",
      "$6,\\ 3,\\ 18\\sqrt{3}$",
      "$6,\\ 3,\\ 27\\sqrt{3}$",
      "$6,\\ 2,\\ 27\\sqrt{3}$",
      "$8,\\ 4,\\ 27\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "외접원의 반지름을 $R$, 내접원의 반지름을 $r$이라 하면 $\\sin 30^\\circ = \\dfrac{r}{R} = \\dfrac{1}{2}$이므로 $R=2r$이다. $\\pi R^2 - \\pi r^2 = 3\\pi r^2 = 27\\pi \\implies r=3,\\mathrm{cm}$, $R=6,\\mathrm{cm}$이다. 정삼각형의 한 변의 길이는 $2\\times 6\\cos 30^\\circ = 6\\sqrt{3},\\mathrm{cm}$이므로 넓이는 $\\dfrac{1}{2}\\times (6\\sqrt{3})^2\\times\\sin 60^\\circ = 27\\sqrt{3},\\mathrm{cm}^2$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중3 수학 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "quote": "정삼각형의 외접원",
            "src": "stem"
          },
          {
            "term": "넓이",
            "quote": "넓이의 차가 $27\\pi\\,\\mathrm{cm}^2$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "정삼각형의 넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin 30^\\circ = \\dfrac{r}{R}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "quote": "R=2r",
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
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
    "content": "[서술형 1] 다음 그림과 같이 $AC=6,\\mathrm{cm}$, $AB=10,\\mathrm{cm}$, $\\angle CAB=120^\\circ$인 $\\triangle ABC$의 넓이를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$15\\sqrt{3},\\mathrm{cm}^2$",
    "solution": "$\\triangle ABC$의 넓이는 $\\dfrac{1}{2}\\times 6\\times 10\\times\\sin(180^\\circ-120^\\circ) = 30\\times\\dfrac{\\sqrt{3}}{2} = 15\\sqrt{3},\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AC=6cm, AB=10cm, ∠CAB=120°인 △ABC",
      "plan": {
        "kind": "geometry",
        "caption": "AC=6cm, AB=10cm, ∠CAB=120°인 △ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            85,
            135
          ],
          "B": [
            220,
            135
          ],
          "C": [
            40,
            50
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
          "AC": "6cm",
          "AB": "10cm",
          "A": "120°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "AC=6cm, AB=10cm, ∠CAB=120°인 △ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            85,
            135
          ],
          "B": [
            220,
            135
          ],
          "C": [
            40,
            50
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
          "AC": "6cm",
          "AB": "10cm",
          "A": "120°"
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "quote": "$\\triangle ABC$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$AC=6\\,\\mathrm{cm}$, $AB=10\\,\\mathrm{cm}$",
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
            "term": "삼각비",
            "quote": "\\sin(180^\\circ-120^\\circ)",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle CAB=120^\\circ$",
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
    "content": "[서술형 2] 세 점 $(0, 1)$, $(1, 4)$, $(2, 5)$를 지나는 포물선을 그래프로 하는 이차함수의 식을 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$y=-x^2+4x+1$",
    "solution": "$y=ax^2+bx+c$에 $(0, 1)$을 대입하면 $c=1$이다. $(1, 4)$, $(2, 5)$를 대입하면 $a+b=3$, $4a+2b=4$($2a+b=2$)이므로 두 식을 연립하면 $a=-1$, $b=4$이다. 따라서 구하는 이차함수의 식은 $y=-x^2+4x+1$이다.",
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
      "primaryTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "quote": "포물선",
            "src": "stem"
          },
          {
            "term": "좌표",
            "quote": "세 점 $(0, 1)$, $(1, 4)$, $(2, 5)$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "이차함수",
            "quote": "이차함수의 식",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "계수",
            "quote": "a=-1$, $b=4$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "대입",
            "quote": "y=ax^2+bx+c$에 $(0, 1)$을 대입",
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
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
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
    "content": "[서술형 3] 아래 그림에서 $B$ 지점에서 나무를 올려다본 각은 $45^\\circ$이고, $C$ 지점에서 나무를 올려다본 각은 $30^\\circ$이다. 두 지점 $B$와 $C$ 사이의 거리가 $30,\\mathrm{m}$일 때, 나무의 높이를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$15(\\sqrt{3}-1),\\mathrm{m}$",
    "solution": "나무의 높이를 $h,\\mathrm{m}$, 나무 밑동에서 $B$까지의 거리를 $x,\\mathrm{m}$라 하면 $\\tan 45^\\circ = \\dfrac{h}{x} = 1$이므로 $x=h$이다. $\\tan 30^\\circ = \\dfrac{h}{30-h} = \\dfrac{1}{\\sqrt{3}}$이므로 $(1+\\sqrt{3})h = 30$, 즉 $h = \\dfrac{30}{\\sqrt{3}+1} = 15(\\sqrt{3}-1),\\mathrm{m}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "30m 떨어진 두 지점 B, C에서 나무 꼭대기를 올려본 각 45°, 30°",
      "plan": {
        "kind": "geometry",
        "caption": "30m 떨어진 두 지점 B, C에서 나무 꼭대기를 올려본 각 45°, 30°",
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
          "C": [
            240,
            145
          ],
          "H": [
            107,
            145
          ],
          "A": [
            107,
            68
          ]
        },
        "segments": [
          [
            "B",
            "C"
          ],
          [
            "A",
            "B"
          ],
          [
            "A",
            "C"
          ],
          [
            "A",
            "H"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "H",
            "C"
          ]
        ],
        "labels": {
          "BC": "30m",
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
        "caption": "30m 떨어진 두 지점 B, C에서 나무 꼭대기를 올려본 각 45°, 30°",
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
          "C": [
            240,
            145
          ],
          "H": [
            107,
            145
          ],
          "A": [
            107,
            68
          ]
        },
        "segments": [
          [
            "B",
            "C"
          ],
          [
            "A",
            "B"
          ],
          [
            "A",
            "C"
          ],
          [
            "A",
            "H"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "H",
            "C"
          ]
        ],
        "labels": {
          "BC": "30m",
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "거리",
            "quote": "거리가 $30\\,\\mathrm{m}$",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "45^\\circ$이고",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "높이",
            "quote": "나무의 높이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "유리화",
            "quote": "\\dfrac{30}{\\sqrt{3}+1} = 15(\\sqrt{3}-1)",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "\\tan 30^\\circ",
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
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "content": "[서술형 4] 다음 그림과 같이 한 모서리의 길이가 $4$인 정육면체 $ABCD-EFGH$에서 모서리 $AD$의 중점을 $M$이라 하자. $\\angle FMG=x^\\circ$일 때, $\\sin x^\\circ$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{4\\sqrt{2}}{9}$",
    "solution": "$AF = DG = 4\\sqrt{2}$, $AM=2$이므로 직각삼각형 $FAM$에서 $FM = \\sqrt{(4\\sqrt{2})^2+2^2} = 6$이고 같은 방법으로 $GM=6$이다. $FG$의 중점을 $N$이라 하면 $MN \\perp FG$, $FN=2$이므로 $MN = \\sqrt{6^2-2^2} = 4\\sqrt{2}$이다. $\\triangle FMG$의 넓이는 $\\dfrac{1}{2}\\times 4\\times 4\\sqrt{2} = 8\\sqrt{2}$이고, 한편 $\\dfrac{1}{2}\\times 6\\times 6\\times\\sin x^\\circ = 18\\sin x^\\circ$이므로 $$ 18\\sin x^\\circ = 8\\sqrt{2} \\implies \\sin x^\\circ = \\dfrac{4\\sqrt{2}}{9} $$ 이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "한 모서리 4인 정육면체와 AD의 중점 M (∠FMG=x°)",
      "plan": {
        "kind": "geometry",
        "caption": "한 모서리 4인 정육면체와 AD의 중점 M (∠FMG=x°)",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "E": [
            40,
            155
          ],
          "F": [
            140,
            155
          ],
          "G": [
            195,
            120
          ],
          "H": [
            95,
            120
          ],
          "A": [
            40,
            65
          ],
          "B": [
            140,
            65
          ],
          "C": [
            195,
            30
          ],
          "D": [
            95,
            30
          ],
          "M": [
            67.5,
            47.5
          ]
        },
        "segments": [
          [
            "E",
            "F"
          ],
          [
            "F",
            "G"
          ],
          [
            "G",
            "H"
          ],
          [
            "H",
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
            "C",
            "D"
          ],
          [
            "D",
            "A"
          ],
          [
            "A",
            "E"
          ],
          [
            "B",
            "F"
          ],
          [
            "C",
            "G"
          ],
          [
            "D",
            "H"
          ],
          [
            "M",
            "F"
          ],
          [
            "M",
            "G"
          ]
        ],
        "labels": {
          "FG": "4",
          "M": "중점"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "한 모서리 4인 정육면체와 AD의 중점 M (∠FMG=x°)",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "E": [
            40,
            155
          ],
          "F": [
            140,
            155
          ],
          "G": [
            195,
            120
          ],
          "H": [
            95,
            120
          ],
          "A": [
            40,
            65
          ],
          "B": [
            140,
            65
          ],
          "C": [
            195,
            30
          ],
          "D": [
            95,
            30
          ],
          "M": [
            67.5,
            47.5
          ]
        },
        "segments": [
          [
            "E",
            "F"
          ],
          [
            "F",
            "G"
          ],
          [
            "G",
            "H"
          ],
          [
            "H",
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
            "C",
            "D"
          ],
          [
            "D",
            "A"
          ],
          [
            "A",
            "E"
          ],
          [
            "B",
            "F"
          ],
          [
            "C",
            "G"
          ],
          [
            "D",
            "H"
          ],
          [
            "M",
            "F"
          ],
          [
            "M",
            "G"
          ]
        ],
        "labels": {
          "FG": "4",
          "M": "중점"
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
      "questionUid": "23_왕운중_2학기_중간_중3_유사_Q24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "중점",
            "quote": "중점을 $M$",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "$\\angle FMG=x^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\sin x^\\circ$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $FAM$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "quote": "$\\triangle FMG$의 넓이",
            "src": "solution"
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
