/* 2022학년도 연향중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "22_연향중_2학기_중간_중3_유사";
window.examDisplayTitle = "22_연향중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "22_연향중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/22_연향중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "subject": "중3",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100.0,
  "generatedAt": "2026-11-19"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_DEF_COS_TAN",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "다음 그림의 직각삼각형 $\\mathrm{ABC}$에서 $\\cos A$, $\\tan A$의 값을 각각 구하면?",
    "choices": [
      "$\\cos A = \\dfrac{8}{17}$, $\\tan A = \\dfrac{8}{15}$",
      "$\\cos A = \\dfrac{15}{17}$, $\\tan A = \\dfrac{8}{17}$",
      "$\\cos A = \\dfrac{15}{17}$, $\\tan A = \\dfrac{8}{15}$",
      "$\\cos A = \\dfrac{8}{17}$, $\\tan A = \\dfrac{15}{8}$",
      "$\\cos A = \\dfrac{17}{15}$, $\\tan A = \\dfrac{8}{17}$"
    ],
    "answer": "③",
    "solution": "그림에서 $\\angle B = 90^\\circ$이므로 빗변은 $\\overline{\\mathrm{AC}} = 17$이다. $\\angle A$의 이웃변은 $\\overline{\\mathrm{AB}} = 15$, 대변은 $\\overline{\\mathrm{BC}} = 8$이므로 $$\\cos A = \\frac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\frac{15}{17}, \\quad \\tan A = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AB}}} = \\frac{8}{15}$$ 따라서 정답은 ③이다.",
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
              "x": 15,
              "y": 0
            }
          },
          {
            "id": "C",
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
              "label": "15"
            },
            {
              "from": "B",
              "to": "C",
              "label": "8"
            },
            {
              "from": "A",
              "to": "C",
              "label": "17"
            }
          ]
        },
        "caption": "세 변이 15, 8, 17이고 각 B가 직각인 직각삼각형 ABC",
        "sourceQid": "Q01"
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
              "x": 15,
              "y": 0
            }
          },
          {
            "id": "C",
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
              "label": "15"
            },
            {
              "from": "B",
              "to": "C",
              "label": "8"
            },
            {
              "from": "A",
              "to": "C",
              "label": "17"
            }
          ]
        },
        "caption": "세 변이 15, 8, 17이고 각 B가 직각인 직각삼각형 ABC",
        "sourceQid": "Q01"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 세 변 길이로부터 코사인과 탄젠트 정의를 바로 적용한다.",
    "level": "하",
    "primaryMethod": "8-15-17 직각삼각형에서 빗변 AC=17과 ∠A의 이웃변 AB=15, 대변 BC=8로 cos A와 tan A를 구한다.",
    "decisiveStep": "cos A = 15/17, tan A = 8/15를 순서대로 읽는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "세 변이 주어진 직각삼각형에서 cos A와 tan A를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "$\\cos A$, $\\tan A$의 값을"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          }
        ],
        "given": [
          {
            "term": "길이",
            "src": "solution",
            "quote": "\\overline{\\mathrm{AC}} = 17"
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
    "conceptClusterKey": "M3_TRIG_SPECIAL_0_90",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "다음을 계산하면? $$\\sin 90^\\circ \\times \\tan 30^\\circ - \\cos 90^\\circ \\times \\sin 60^\\circ$$",
    "choices": [
      "$0$",
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$\\sin 90^\\circ = 1$, $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$, $\\cos 90^\\circ = 0$, $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$이므로 $$1 \\times \\frac{\\sqrt{3}}{3} - 0 \\times \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}}{3}$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "특수각 삼각비 값을 대입해 한 줄로 계산한다.",
    "level": "하",
    "primaryMethod": "90°, 30°, 60°의 삼각비 값을 대입하여 곱셈과 뺄셈을 계산한다.",
    "decisiveStep": "1×(√3/3) - 0×(√3/2) = √3/3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE",
      "why": "특수각과 90도 삼각비 값을 대입해 식을 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "solution",
            "quote": "\\frac{\\sqrt{3}}{3}"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\sin 90^\\circ = 1$, $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}",
            "evidenceType": "IMPLIED",
            "justification": "특수각의 삼각비 값을 대입함"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\sin 90^\\circ \\times \\tan 30^\\circ"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_ALTITUDE_ANGLE_SHIFT",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "다음 그림에서 $\\angle A = 90^\\circ$, $\\overline{\\mathrm{AB}} = 12$, $\\overline{\\mathrm{AC}} = 5$, $\\overline{\\mathrm{BC}} = 13$이고 $\\overline{\\mathrm{AH}} \\perp \\overline{\\mathrm{BC}}$이다. $\\angle\\mathrm{CAH} = x$라 할 때, $\\tan x$의 값은?",
    "choices": [
      "$\\dfrac{5}{12}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{12}{5}$",
      "$\\dfrac{13}{12}$"
    ],
    "answer": "①",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle A = 90^\\circ$이고 $\\overline{\\mathrm{AH}} \\perp \\overline{\\mathrm{BC}}$이므로 $$\\angle\\mathrm{CAH} + \\angle\\mathrm{BAH} = 90^\\circ, \\quad \\angle B + \\angle\\mathrm{BAH} = 90^\\circ$$ 따라서 $x = \\angle\\mathrm{CAH} = \\angle B$이다. 직각삼각형 $\\mathrm{ABC}$에서 $$\\tan x = \\tan B = \\frac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}} = \\frac{5}{12}$$ 따라서 정답은 ①이다.",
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
              "x": 12,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5
            }
          },
          {
            "id": "BC_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "H",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "A",
              "BC_line"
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
            "id": "AH",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "H"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "A",
              "ray1": "C",
              "ray2": "B"
            },
            {
              "vertex": "H",
              "ray1": "A",
              "ray2": "C"
            }
          ],
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "H",
              "ray2": "C",
              "label": "x"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "12"
            },
            {
              "from": "A",
              "to": "C",
              "label": "5"
            },
            {
              "from": "B",
              "to": "C",
              "label": "13"
            }
          ]
        },
        "caption": "직각삼각형 ABC에서 빗변 BC에 내린 수선 AH와 각 CAH=x",
        "sourceQid": "Q03"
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
              "x": 12,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5
            }
          },
          {
            "id": "BC_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "H",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "A",
              "BC_line"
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
            "id": "AH",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "H"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "A",
              "ray1": "C",
              "ray2": "B"
            },
            {
              "vertex": "H",
              "ray1": "A",
              "ray2": "C"
            }
          ],
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "H",
              "ray2": "C",
              "label": "x"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "12"
            },
            {
              "from": "A",
              "to": "C",
              "label": "5"
            },
            {
              "from": "B",
              "to": "C",
              "label": "13"
            }
          ]
        },
        "caption": "직각삼각형 ABC에서 빗변 BC에 내린 수선 AH와 각 CAH=x",
        "sourceQid": "Q03"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선으로 나뉜 두 직각삼각형에서 같은 크기의 각 ∠B를 찾아 탄젠트를 읽는다.",
    "level": "중",
    "primaryMethod": "직각삼각형 ABC의 수선 AH에 의해 ∠CAH = ∠B임을 파악하고 tan B = AC/AB를 계산한다.",
    "decisiveStep": "x = ∠CAH = ∠B이므로 tan x = 5/12를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "직각삼각형의 빗변에 내린 수선으로 생긴 닮음각의 삼각비를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "$\\tan x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{ABC}$에서",
            "evidenceType": "NAMED"
          },
          {
            "term": "각",
            "src": "solution",
            "quote": "x = \\angle\\mathrm{CAH} = \\angle B",
            "evidenceType": "IMPLIED",
            "justification": "여각 관계를 이용해 x와 같은 각 B를 찾음"
          }
        ],
        "given": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\mathrm{AB}} = 12"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_TAN_IDENTITY",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "$\\sin A = \\dfrac{5}{13}$일 때, $\\cos A \\times \\tan A$의 값은? (단, $0^\\circ < A < 90^\\circ$)",
    "choices": [
      "$\\dfrac{60}{169}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{13}{12}$"
    ],
    "answer": "④",
    "solution": "$\\tan A = \\dfrac{\\sin A}{\\cos A}$이므로 $$\\cos A \\times \\tan A = \\cos A \\times \\frac{\\sin A}{\\cos A} = \\sin A = \\frac{5}{13}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "tan A = sin A / cos A 관계식을 바로 대입해 약분한다.",
    "level": "하",
    "primaryMethod": "삼각비의 관계 tan A = sin A / cos A를 대입해 cos A를 약분한다.",
    "decisiveStep": "cos A × (sin A / cos A) = sin A = 5/13을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "tan A = sin A / cos A 항등식으로 식을 간단히 하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q04",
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
            "quote": "\\tan A = \\dfrac{\\sin A}{\\cos A}",
            "evidenceType": "IMPLIED",
            "justification": "삼각비 사이의 관계식 적용"
          }
        ],
        "given": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0^\\circ < A < 90^\\circ"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_QUADRANT_SEG_CHECK",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "아래 그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\angle\\mathrm{CAB} = x$, $\\angle\\mathrm{ACB} = y$, $\\angle\\mathrm{AED} = z$일 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "$\\sin x = \\overline{\\mathrm{BC}}$",
      "$\\tan x = \\overline{\\mathrm{DE}}$",
      "$\\sin y = \\overline{\\mathrm{AB}}$",
      "$\\cos z = \\overline{\\mathrm{BC}}$",
      "$\\tan z = \\overline{\\mathrm{DE}}$"
    ],
    "answer": "⑤",
    "solution": "사분원의 반지름이 $1$이므로 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AD}} = 1$이다. 직각삼각형 $\\mathrm{ABC}$에서 $\\sin x = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\overline{\\mathrm{BC}}$, $\\sin y = \\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{AC}}} = \\overline{\\mathrm{AB}}$이다. 직각삼각형 $\\mathrm{ADE}$에서 $\\tan x = \\dfrac{\\overline{\\mathrm{DE}}}{\\overline{\\mathrm{AD}}} = \\overline{\\mathrm{DE}}$이다. 또한 $x + z = 90^\\circ$이므로 $\\cos z = \\sin x = \\overline{\\mathrm{BC}}$이다. 그러나 $\\tan z = \\dfrac{\\overline{\\mathrm{AD}}}{\\overline{\\mathrm{DE}}} = \\dfrac{1}{\\overline{\\mathrm{DE}}}$이므로 $\\overline{\\mathrm{DE}}$가 아니다. 따라서 옳지 않은 것은 ⑤이다.",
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
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 0
            }
          },
          {
            "id": "F",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "r": 4,
              "deg": 35
            }
          },
          {
            "id": "AD_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "A",
              "D"
            ]
          },
          {
            "id": "B",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "C",
              "AD_line"
            ]
          },
          {
            "id": "E",
            "op": "POLAR_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "r": 4.88,
              "deg": 35
            }
          },
          {
            "id": "AE",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "E"
            ]
          },
          {
            "id": "AD",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "D"
            ]
          },
          {
            "id": "AF",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "F"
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
            "id": "DE",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "E"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "A",
              "radius": 4,
              "startDeg": 0,
              "endDeg": 90
            }
          ],
          "rightAngles": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A"
            },
            {
              "vertex": "D",
              "ray1": "E",
              "ray2": "A"
            }
          ],
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "D",
              "ray2": "C",
              "label": "x"
            },
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "y"
            },
            {
              "vertex": "E",
              "ray1": "A",
              "ray2": "D",
              "label": "z"
            }
          ]
        },
        "caption": "반지름이 1인 사분원 A에서 각 x, y, z와 선분 BC, AB, DE",
        "sourceQid": "Q05"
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
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 0
            }
          },
          {
            "id": "F",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "r": 4,
              "deg": 35
            }
          },
          {
            "id": "AD_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "A",
              "D"
            ]
          },
          {
            "id": "B",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "C",
              "AD_line"
            ]
          },
          {
            "id": "E",
            "op": "POLAR_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "r": 4.88,
              "deg": 35
            }
          },
          {
            "id": "AE",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "E"
            ]
          },
          {
            "id": "AD",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "D"
            ]
          },
          {
            "id": "AF",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "F"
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
            "id": "DE",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "E"
            ]
          }
        ],
        "planeMarks": {
          "arcs": [
            {
              "center": "A",
              "radius": 4,
              "startDeg": 0,
              "endDeg": 90
            }
          ],
          "rightAngles": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "A"
            },
            {
              "vertex": "D",
              "ray1": "E",
              "ray2": "A"
            }
          ],
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "D",
              "ray2": "C",
              "label": "x"
            },
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "y"
            },
            {
              "vertex": "E",
              "ray1": "A",
              "ray2": "D",
              "label": "z"
            }
          ]
        },
        "caption": "반지름이 1인 사분원 A에서 각 x, y, z와 선분 BC, AB, DE",
        "sourceQid": "Q05"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원 내 두 직각삼각형과 여각 관계를 함께 판별한다.",
    "level": "중",
    "primaryMethod": "반지름 1인 사분원에서 AC=AD=1과 여각 관계 x+z=90°를 이용해 다섯 삼각비의 선분 대응을 판별한다.",
    "decisiveStep": "tan z = AD/DE = 1/DE이므로 DE라고 한 ⑤가 틀리다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "반지름 1인 사분원에서 세 각의 삼각비를 선분 길이로 대응시키는 문항"
    },
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_ANGLE_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q05",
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
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{ADE}$에서",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\tan z = \\dfrac{\\overline{\\mathrm{AD}}}{\\overline{\\mathrm{DE}}} = \\dfrac{1}{\\overline{\\mathrm{DE}}}",
            "evidenceType": "IMPLIED",
            "justification": "탄젠트 정의 적용"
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "M3_TRIG_SPECIAL_CALC_ERR",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "다음 중 계산이 옳지 않은 것은?",
    "choices": [
      "$\\sin 30^\\circ + \\cos 60^\\circ = 1$",
      "$\\cos 30^\\circ - \\cos 45^\\circ = \\dfrac{\\sqrt{3}-\\sqrt{2}}{2}$",
      "$\\tan 30^\\circ \\times \\tan 60^\\circ + \\sin 30^\\circ = \\dfrac{1}{2}$",
      "$\\sin 60^\\circ \\times \\cos 0^\\circ = \\dfrac{\\sqrt{3}}{2}$",
      "$\\sin 45^\\circ + \\cos 90^\\circ - \\sin 0^\\circ = \\dfrac{\\sqrt{2}}{2}$"
    ],
    "answer": "③",
    "solution": "① $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$ (참) ② $\\dfrac{\\sqrt{3}}{2} - \\dfrac{\\sqrt{2}}{2} = \\dfrac{\\sqrt{3}-\\sqrt{2}}{2}$ (참) ③ $\\dfrac{\\sqrt{3}}{3} \\times \\sqrt{3} + \\dfrac{1}{2} = 1 + \\dfrac{1}{2} = \\dfrac{3}{2} \\ne \\dfrac{1}{2}$ (거짓) ④ $\\dfrac{\\sqrt{3}}{2} \\times 1 = \\dfrac{\\sqrt{3}}{2}$ (참) ⑤ $\\dfrac{\\sqrt{2}}{2} + 0 - 0 = \\dfrac{\\sqrt{2}}{2}$ (참) 따라서 정답은 ③이다.",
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
    "difficultyReason": "특수각 값을 대입하여 다섯 식의 계산 결과만 확인한다.",
    "level": "하",
    "primaryMethod": "다섯 보기의 특수각 삼각비 값을 각각 대입해 사칙연산 결과가 일치하는지 검증한다.",
    "decisiveStep": "③에서 tan 30°×tan 60° = 1이므로 1 + 1/2 = 3/2이 되어 1/2과 다르다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE",
      "why": "특수각 삼각비의 혼합 계산 등식 중 거짓인 것을 찾는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "계산이 옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "1 + \\dfrac{1}{2} = \\dfrac{3}{2}",
            "evidenceType": "IMPLIED",
            "justification": "특수각 삼각비 값을 대입해 계산함"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "1 + \\dfrac{1}{2}"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_APPROX_PERIMETER",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "각을 이용한 길이"
    ],
    "content": "오른쪽 그림과 같이 $\\angle B = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 8$, $\\angle A = 35^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 둘레의 길이는? (단, $\\sin 35^\\circ = 0.57$, $\\cos 35^\\circ = 0.82$로 계산한다.)",
    "choices": [
      "$19.11$",
      "$19.12$",
      "$19.13$",
      "$20.11$",
      "$20.12$"
    ],
    "answer": "②",
    "solution": "$\\angle B = 90^\\circ$이고 빗변 $\\overline{\\mathrm{AC}} = 8$이므로 $$\\overline{\\mathrm{AB}} = 8\\cos 35^\\circ = 8 \\times 0.82 = 6.56$$ $$\\overline{\\mathrm{BC}} = 8\\sin 35^\\circ = 8 \\times 0.57 = 4.56$$ 따라서 $\\triangle\\mathrm{ABC}$의 둘레의 길이는 $$8 + 6.56 + 4.56 = 19.12$$ 따라서 정답은 ②이다.",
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
              "x": 6.56,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4.56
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
              "label": "35°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "C",
              "label": "8"
            }
          ]
        },
        "caption": "빗변 AC=8, 각 A=35도, 각 B=90도인 직각삼각형 ABC",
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
              "x": 6.56,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4.56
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
              "label": "35°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "C",
              "label": "8"
            }
          ]
        },
        "caption": "빗변 AC=8, 각 A=35도, 각 B=90도인 직각삼각형 ABC",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 소수 근삿값으로 두 변의 길이를 곱해 둘레를 합산한다.",
    "level": "하",
    "primaryMethod": "빗변 8과 35도의 사인·코사인 어림값을 이용해 두 직각변 AB, BC를 구하고 세 변을 더한다.",
    "decisiveStep": "8 + 8(0.82) + 8(0.57) = 8 + 6.56 + 4.56 = 19.12를 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "각을 이용한 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "빗변과 예각의 삼각비 어림값으로 직각삼각형 둘레를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "$\\triangle\\mathrm{ABC}$의 둘레의 길이는?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "8\\cos 35^\\circ = 8 \\times 0.82 = 6.56",
            "evidenceType": "IMPLIED",
            "justification": "코사인과 사인 어림값으로 두 직각변 계산"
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
            "quote": "\\angle A = 35^\\circ"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_BROKEN_POLE",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "높이·거리"
    ],
    "content": "지면에 수직으로 서 있던 나무가 오른쪽 그림과 같이 부러져 꼭대기 부분이 지면과 $30^\\circ$의 각을 이루었다. 나무의 밑동에서 꼭대기가 닿은 지점까지의 수평 거리가 $12\\text{ m}$일 때, 부러지기 전 나무의 높이는?",
    "choices": [
      "$12\\sqrt{2}\\text{ m}$",
      "$12\\sqrt{3}\\text{ m}$",
      "$24\\text{ m}$",
      "$24\\sqrt{2}\\text{ m}$",
      "$24\\sqrt{3}\\text{ m}$"
    ],
    "answer": "②",
    "solution": "지면에 남아 있는 수직 부분의 길이를 $h_1$, 부러져서 기울어진 윗부분의 길이를 $h_2$라 하자. 수평 거리가 $12\\text{ m}$이고 지면과 이루는 각이 $30^\\circ$이므로 $$h_1 = 12\\tan 30^\\circ = 12 \\times \\frac{\\sqrt{3}}{3} = 4\\sqrt{3}\\text{ m}$$ $$h_2 = \\frac{12}{\\cos 30^\\circ} = \\frac{12}{\\frac{\\sqrt{3}}{2}} = 8\\sqrt{3}\\text{ m}$$ 따라서 부러지기 전 나무의 높이는 $$h_1 + h_2 = 4\\sqrt{3} + 8\\sqrt{3} = 12\\sqrt{3}\\text{ m}$$ 따라서 정답은 ②이다.",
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
              "x": 6,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 3.464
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
              "ray1": "A",
              "ray2": "C"
            }
          ],
          "angleArcs": [
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "30°"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "12 m"
            }
          ]
        },
        "caption": "밑변 12m, 지면과의 각 30도를 이루며 부러진 나무의 직각삼각형",
        "sourceQid": "Q08"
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
              "x": 6,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 3.464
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
              "ray1": "A",
              "ray2": "C"
            }
          ],
          "angleArcs": [
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "30°"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "12 m"
            }
          ]
        },
        "caption": "밑변 12m, 지면과의 각 30도를 이루며 부러진 나무의 직각삼각형",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 높이와 기울어진 빗변 길이를 각각 삼각비로 구해 합산한다.",
    "level": "중",
    "primaryMethod": "남은 수직 높이 12tan 30°와 부러진 빗변 길이 12/cos 30°를 각각 구해 더한다.",
    "decisiveStep": "4√3 + 8√3 = 12√3을 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "높이·거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "부러진 나무의 직각삼각형에서 높이와 빗변의 합을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "높이",
            "src": "stem",
            "quote": "나무의 높이는?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "12\\tan 30^\\circ",
            "evidenceType": "IMPLIED",
            "justification": "30도 탄젠트와 코사인으로 높이와 빗변을 각각 계산함"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "수평 거리가 $12\\text{ m}$"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "30^\\circ$의 각을"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": "부러진 나무의 원래 높이"
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_105_SPLIT_SIDE",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "보조선 활용"
    ],
    "content": "오른쪽 그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 14$, $\\angle B = 105^\\circ$, $\\angle C = 45^\\circ$일 때, $\\overline{\\mathrm{BC}}$의 길이는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$7\\sqrt{2}$",
      "$7\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "삼각형의 세 내각의 합은 $180^\\circ$이므로 $$\\angle A = 180^\\circ - 105^\\circ - 45^\\circ = 30^\\circ$$ 점 $\\mathrm{B}$에서 $\\overline{\\mathrm{AC}}$에 내린 수선의 발을 $\\mathrm{D}$라 하자. 직각삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{AB}} = 14$, $\\angle A = 30^\\circ$이므로 $$\\overline{\\mathrm{BD}} = 14\\sin 30^\\circ = 14 \\times \\frac{1}{2} = 7$$ 직각삼각형 $\\mathrm{BCD}$에서 $\\angle C = 45^\\circ$이므로 $$\\overline{\\mathrm{BC}} = \\frac{\\overline{\\mathrm{BD}}}{\\sin 45^\\circ} = 7\\sqrt{2}$$ 따라서 정답은 ④이다.",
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
              "x": 4.95,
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
              "r": 7,
              "deg": 105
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
              "label": "105°"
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
              "from": "A",
              "to": "B",
              "label": "14"
            }
          ]
        },
        "caption": "AB=14, 각 B=105도, 각 C=45도인 삼각형 ABC",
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
              "x": 4.95,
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
              "r": 7,
              "deg": 105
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
              "label": "105°"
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
              "from": "A",
              "to": "B",
              "label": "14"
            }
          ]
        },
        "caption": "AB=14, 각 B=105도, 각 C=45도인 삼각형 ABC",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내각의 합으로 30°를 먼저 찾고 둔각 꼭짓점에서 수선을 내리는 보조선 전략을 쓴다.",
    "level": "상",
    "primaryMethod": "∠A=30°를 구하고 B에서 AC에 수선 BD를 내려 30°·45° 두 직각삼각형으로 분할해 BC를 구한다.",
    "decisiveStep": "BD = 14sin 30° = 7로부터 BC = 7√2를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "보조선 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE",
      "why": "둔각 105도를 수선으로 분할해 두 특수각 직각삼각형으로 변 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q09",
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
            "quote": "내린 수선의 발을 $\\mathrm{D}$라 하자",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 B에서 변 AC에 수선 보조선을 내려 분할함"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "14\\sin 30^\\circ",
            "evidenceType": "IMPLIED",
            "justification": "30도와 45도 특수각 삼각비 적용"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle B = 105^\\circ$, $\\angle C = 45^\\circ$"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_TOWER_HEIGHT_VAL",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "높이·거리"
    ],
    "content": "오른쪽 그림과 같이 $8\\text{ m}$ 떨어진 두 지점 $\\mathrm{B, C}$에서 탑의 꼭대기 $\\mathrm{A}$를 올려다본 각의 크기가 각각 $60^\\circ$, $45^\\circ$일 때, 탑의 높이는?",
    "choices": [
      "$4(\\sqrt{3}-\\sqrt{2})\\text{ m}$",
      "$4(\\sqrt{2}-1)\\text{ m}$",
      "$4(2-\\sqrt{2})\\text{ m}$",
      "$4(\\sqrt{3}-1)\\text{ m}$",
      "$4(3-\\sqrt{3})\\text{ m}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{D}$, 탑의 높이를 $h\\text{ m}$라 하자. 직각삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{BD}} = \\dfrac{h}{\\tan 60^\\circ} = \\dfrac{h}{\\sqrt{3}}$이고, 직각삼각형 $\\mathrm{ACD}$에서 $\\overline{\\mathrm{CD}} = \\dfrac{h}{\\tan 45^\\circ} = h$이다. $\\overline{\\mathrm{BD}} + \\overline{\\mathrm{CD}} = 8$이므로 $$\\left(\\frac{1}{\\sqrt{3}} + 1\\right)h = 8 \\implies \\frac{1 + \\sqrt{3}}{\\sqrt{3}}h = 8$$ 따라서 $$h = \\frac{8\\sqrt{3}}{\\sqrt{3} + 1} = \\frac{8\\sqrt{3}(\\sqrt{3} - 1)}{3 - 1} = 4(3 - \\sqrt{3})\\text{ m}$$ 따라서 정답은 ⑤이다.",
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
              "x": 2.93,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 8,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 2.93,
              "y": 5.07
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
              "label": "8 m"
            }
          ]
        },
        "caption": "8m 떨어진 두 지점 B, C에서 탑 꼭대기 A를 올려다본 각 60도와 45도",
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
              "x": 2.93,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 8,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 2.93,
              "y": 5.07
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
              "label": "8 m"
            }
          ]
        },
        "caption": "8m 떨어진 두 지점 B, C에서 탑 꼭대기 A를 올려다본 각 60도와 45도",
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 높이 방정식을 세우고 켤레 무리수를 곱해 분모를 유리화한다.",
    "level": "상",
    "primaryMethod": "높이 h로 두 밑변 BD=h/√3, CD=h를 구해 합 8 방정식을 풀고 분모를 유리화한다.",
    "decisiveStep": "h = 8√3/(√3+1)을 유리화하여 4(3-√3)을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "높이·거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_SHARED_HEIGHT",
      "why": "두 관측점의 앙각으로 탑의 높이를 구하고 유리화하는 문항"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION_CONJUGATE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "높이",
            "src": "stem",
            "quote": "탑의 높이는?"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\dfrac{h}{\\tan 60^\\circ} = \\dfrac{h}{\\sqrt{3}}",
            "evidenceType": "IMPLIED",
            "justification": "60도와 45도 탄젠트로 밑변 두 조각을 높이 h로 표현"
          },
          {
            "term": "유리화",
            "src": "solution",
            "quote": "\\frac{8\\sqrt{3}(\\sqrt{3} - 1)}{3 - 1}",
            "evidenceType": "IMPLIED",
            "justification": "분모에 √3-1을 곱해 유리화함"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "8\\text{ m}$ 떨어진"
          },
          {
            "term": "각",
            "src": "stem",
            "quote": "각각 $60^\\circ$, $45^\\circ$"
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_ISOS_75_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "삼각형의 높이·넓이"
    ],
    "content": "오른쪽 그림과 같이 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 10\\text{ cm}$, $\\angle B = 75^\\circ$인 이등변삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$25$",
      "$25\\sqrt{2}$",
      "$25\\sqrt{3}$",
      "$50$",
      "$50\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 10$인 이등변삼각형이므로 $\\angle C = \\angle B = 75^\\circ$이다. 따라서 꼭지각 $\\angle A = 180^\\circ - 75^\\circ \\times 2 = 30^\\circ$이다. 그러므로 $\\triangle\\mathrm{ABC}$의 넓이는 $$\\frac{1}{2} \\times 10 \\times 10 \\times \\sin 30^\\circ = 50 \\times \\frac{1}{2} = 25\\text{ cm}^2$$ 따라서 정답은 ①이다.",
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
              "x": 5,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "r": 5,
              "deg": 30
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
              "label": "75°"
            }
          ],
          "equalSegments": [
            [
              [
                "A",
                "B"
              ],
              [
                "A",
                "C"
              ]
            ]
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "10 cm"
            }
          ]
        },
        "caption": "AB=AC=10cm, 밑각 B=75도인 이등변삼각형 ABC",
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
              "x": 5,
              "y": 0
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "r": 5,
              "deg": 30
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
              "label": "75°"
            }
          ],
          "equalSegments": [
            [
              [
                "A",
                "B"
              ],
              [
                "A",
                "C"
              ]
            ]
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "10 cm"
            }
          ]
        },
        "caption": "AB=AC=10cm, 밑각 B=75도인 이등변삼각형 ABC",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형 성질로 꼭지각 30°를 찾은 뒤 사인 넓이 공식을 쓴다.",
    "level": "중",
    "primaryMethod": "이등변삼각형 밑각 75°로부터 꼭지각 30°를 구하고 삼각비 넓이 공식을 적용한다.",
    "decisiveStep": "∠A = 30°를 구해 (1/2)×10×10×sin 30° = 25를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 높이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "이등변삼각형의 꼭지각을 구해 삼각비 넓이 공식으로 넓이를 계산하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q11",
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
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "이등변삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "50 \\times \\frac{1}{2} = 25",
            "evidenceType": "IMPLIED",
            "justification": "꼭지각 30도의 사인을 이용해 넓이 계산"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle B = 75^\\circ$"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_PARALLELOGRAM_MID",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "다각형의 길이·넓이"
    ],
    "content": "오른쪽 그림과 같은 평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{BC}}$의 중점을 $\\mathrm{M}$이라 하자. $\\overline{\\mathrm{AB}} = 6\\text{ cm}$, $\\overline{\\mathrm{AD}} = 8\\text{ cm}$, $\\angle D = 60^\\circ$일 때, $\\triangle\\mathrm{AMC}$의 넓이는?",
    "choices": [
      "$3\\sqrt{3}\\text{ cm}^2$",
      "$4\\sqrt{3}\\text{ cm}^2$",
      "$6\\sqrt{3}\\text{ cm}^2$",
      "$12\\sqrt{3}\\text{ cm}^2$",
      "$24\\sqrt{3}\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AD}} = 8\\text{ cm}$이고 점 $\\mathrm{M}$이 $\\overline{\\mathrm{BC}}$의 중점이므로 $\\overline{\\mathrm{MC}} = 4\\text{ cm}$이다. 또한 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AB}} = 6\\text{ cm}$, $\\angle D = 60^\\circ$이므로 평행사변형의 높이는 $$6\\sin 60^\\circ = 6 \\times \\frac{\\sqrt{3}}{2} = 3\\sqrt{3}\\text{ cm}$$ 따라서 $\\triangle\\mathrm{AMC}$의 넓이는 $$\\frac{1}{2} \\times 4 \\times 3\\sqrt{3} = 6\\sqrt{3}\\text{ cm}^2$$ 따라서 정답은 ③이다.",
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
              "x": 8,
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
              "deg": 60
            }
          },
          {
            "id": "D",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": 8,
              "dy": 0
            }
          },
          {
            "id": "M",
            "op": "MIDPOINT",
            "inputs": [
              "B",
              "C"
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
            "id": "AM",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "M"
            ]
          },
          {
            "id": "AC",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "C"
            ]
          }
        ],
        "planeMarks": {
          "angleArcs": [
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
              "from": "A",
              "to": "D",
              "label": "8 cm"
            }
          ]
        },
        "caption": "변 BC의 중점 M과 각 D=60도, AB=6cm, AD=8cm인 평행사변형 ABCD",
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
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 8,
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
              "deg": 60
            }
          },
          {
            "id": "D",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": 8,
              "dy": 0
            }
          },
          {
            "id": "M",
            "op": "MIDPOINT",
            "inputs": [
              "B",
              "C"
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
            "id": "AM",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "M"
            ]
          },
          {
            "id": "AC",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "C"
            ]
          }
        ],
        "planeMarks": {
          "angleArcs": [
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
              "from": "A",
              "to": "D",
              "label": "8 cm"
            }
          ]
        },
        "caption": "변 BC의 중점 M과 각 D=60도, AB=6cm, AD=8cm인 평행사변형 ABCD",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점으로 밑변을 반분하고 평행사변형 높이를 삼각비로 구해 넓이를 계산한다.",
    "level": "중",
    "primaryMethod": "평행사변형의 높이 6sin 60° = 3√3을 구하고, 중점 조건으로 밑변 MC=4를 얻어 △AMC 넓이를 계산한다.",
    "decisiveStep": "MC = 4와 높이 3√3으로부터 넓이 (1/2)×4×3√3 = 6√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "평행사변형의 높이와 변의 중점을 이용해 내부 삼각형의 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_PARALLELOGRAM_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "$\\triangle\\mathrm{AMC}$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "평행사변형",
            "src": "stem",
            "quote": "평행사변형 $\\mathrm{ABCD}$"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "6\\sin 60^\\circ",
            "evidenceType": "IMPLIED",
            "justification": "60도 사인으로 평행사변형 높이를 계산함"
          }
        ],
        "given": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점을 $\\mathrm{M}$"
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
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_CHORD_THEOREM_CHECK",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "현의 수직이등분선과 중심"
    ],
    "content": "다음 원과 현에 관한 설명 중 옳지 않은 것은?",
    "choices": [
      "원에서 현의 수직이등분선은 그 원의 중심을 지난다.",
      "원의 중심에서 현에 내린 수선은 그 현을 이등분한다.",
      "원 밖의 한 점에서 그 원에 그은 두 접선의 길이는 같다.",
      "한 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 같다.",
      "원에서 현의 이등분선은 항상 그 원의 중심을 지난다."
    ],
    "answer": "⑤",
    "solution": "원의 중심을 지나는 것은 현의 '수직이등분선'이며, 수직이 아닌 단순 이등분선은 원의 중심을 지나지 않는다. 따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 중심과 현 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 수직이등분선 정리에서 수직 조건의 필요성을 바로 판별한다.",
    "level": "하",
    "primaryMethod": "원의 현과 수직이등분선·접선 정리를 대조하여 수직 조건이 빠진 진술을 가려낸다.",
    "decisiveStep": "현의 수직이등분선이 중심을 지나는 것이므로 단순 이등분선이라 한 ⑤가 거짓이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "현의 수직이등분선과 중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "원의 현과 접선의 기본 성질에 관한 참·거짓을 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q13",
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
            "term": "수직이등분선",
            "src": "solution",
            "quote": "현의 '수직이등분선'이며",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원과 현에 관한"
          },
          {
            "term": "현",
            "src": "stem",
            "quote": "원과 현에 관한"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_CHORD_RADIUS",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심에서 현에 내린 수선"
    ],
    "content": "다음 그림에서 원 $O$의 중심에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 할 때, $\\overline{\\mathrm{OM}} = 8\\text{ cm}$, $\\overline{\\mathrm{AB}} = 30\\text{ cm}$이다. 반지름 $x$의 값은?",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "③",
    "solution": "원의 중심에서 현에 내린 수선은 그 현을 이등분하므로 $\\overline{\\mathrm{AM}} = \\dfrac{30}{2} = 15\\text{ cm}$이다. 직각삼각형 $\\mathrm{OAM}$에서 피타고라스 정리에 의해 $$x = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$$ 따라서 정답은 ③이다.",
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
            "op": "MIDPOINT",
            "inputs": [
              "A",
              "B"
            ]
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
              "label": "8 cm"
            },
            {
              "from": "O",
              "to": "A",
              "label": "x cm"
            },
            {
              "from": "A",
              "to": "B",
              "label": "30 cm"
            }
          ]
        },
        "caption": "현의 길이 30cm, 중심거리 8cm, 반지름 x인 원 O",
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
            "op": "MIDPOINT",
            "inputs": [
              "A",
              "B"
            ]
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
              "label": "8 cm"
            },
            {
              "from": "O",
              "to": "A",
              "label": "x cm"
            },
            {
              "from": "A",
              "to": "B",
              "label": "30 cm"
            }
          ]
        },
        "caption": "현의 길이 30cm, 중심거리 8cm, 반지름 x인 원 O",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 이등분과 8-15-17 직각삼각형 피타고라스 정리를 바로 적용한다.",
    "level": "하",
    "primaryMethod": "현 AB를 수선 OM으로 이등분해 AM=15를 구하고, 직각삼각형 OAM에서 8-15-17 피타고라스 정리로 반지름 x를 구한다.",
    "decisiveStep": "√(8^2+15^2) = √289 = 17을 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심에서 현에 내린 수선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "현의 길이와 중심거리로 반지름을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "반지름 $x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "현",
            "src": "solution",
            "quote": "현을 이등분하므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "\\sqrt{8^2 + 15^2}",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형 OAM에서 피타고라스 정리 적용"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$의 중심"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_EQUAL_DIST_CHORDS",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심거리와 현의 길이"
    ],
    "content": "다음 그림과 같이 원 $O$의 중심에서 두 현 $\\mathrm{AB}$, $\\mathrm{AC}$까지의 거리가 같고 $\\angle B = 65^\\circ$일 때, $\\triangle\\mathrm{ABC}$에서 $\\angle A$의 크기는?",
    "choices": [
      "$40^\\circ$",
      "$50^\\circ$",
      "$55^\\circ$",
      "$60^\\circ$",
      "$65^\\circ$"
    ],
    "answer": "②",
    "solution": "한 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이다. 따라서 $\\triangle\\mathrm{ABC}$는 이등변삼각형이므로 $\\angle C = \\angle B = 65^\\circ$이다. 그러므로 $$\\angle A = 180^\\circ - 65^\\circ - 65^\\circ = 50^\\circ$$ 따라서 정답은 ②이다.",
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
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 90
            }
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 230
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 310
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3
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
              "label": "65°"
            }
          ]
        },
        "caption": "원 O에 내접하고 중심에서 두 현 AB, AC까지의 거리가 같은 삼각형 ABC",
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
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 90
            }
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 230
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 310
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3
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
              "label": "65°"
            }
          ]
        },
        "caption": "원 O에 내접하고 중심에서 두 현 AB, AC까지의 거리가 같은 삼각형 ABC",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심거리와 현의 길이 성질로 이등변삼각형을 판정한 뒤 내각의 합을 적용한다.",
    "level": "중",
    "primaryMethod": "중심에서 같은 거리에 있는 두 현 AB=AC가 같음을 이용해 이등변삼각형의 꼭지각 ∠A를 구한다.",
    "decisiveStep": "AB=AC이므로 ∠C=∠B=65°이고 ∠A = 180°-130° = 50°이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심거리와 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "중심거리 같은 두 현이 만드는 이등변삼각형의 각을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "$\\angle A$의 크기는?"
          }
        ],
        "method": [
          {
            "term": "현",
            "src": "solution",
            "quote": "두 현의 길이는 같으므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "이등변삼각형이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$의 중심"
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
    "wide": true,
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_CHORD_RHS_PROOF",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심거리와 현의 길이"
    ],
    "content": "오른쪽 그림과 같이 원 $\\mathrm{O}$의 중심에서 두 현 $\\overline{\\mathrm{AB}}$와 $\\overline{\\mathrm{CD}}$에 내린 수선의 발을 각각 $\\mathrm{M}$과 $\\mathrm{N}$이라 하자. 다음은 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이면 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$임을 보이는 과정이다.\n\n\n원의 중심에서 현에 내린 수선은 그 현을 이등분하므로 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{CN}} = \\dfrac{1}{2}\\overline{\\mathrm{CD}}$이다. 그런데 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이므로 (㉮) $= \\overline{\\mathrm{CN}}$이다. 두 직각삼각형 $\\mathrm{OAM}$과 $\\mathrm{OCN}$에서 $\\overline{\\mathrm{OA}}$와 $\\overline{\\mathrm{OC}}$는 원의 (㉯)이므로 $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}}$, (㉮) $= \\overline{\\mathrm{CN}}$이므로 $\\triangle\\mathrm{OAM} \\equiv \\triangle\\mathrm{OCN}$ ((㉰) 합동) 따라서 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이다.\n\n\n빈칸 ㉮, ㉯, ㉰에 들어갈 알맞은 것끼리 짝지어진 것은?",
    "choices": [
      "㉮: $\\overline{\\mathrm{AM}}$, ㉯: 반지름, ㉰: $\\mathrm{RHS}$",
      "㉮: $\\overline{\\mathrm{AM}}$, ㉯: 현, ㉰: $\\mathrm{SAS}$",
      "㉮: $\\overline{\\mathrm{OM}}$, ㉯: 반지름, ㉰: $\\mathrm{RHS}$",
      "㉮: $\\overline{\\mathrm{OM}}$, ㉯: 지름, ㉰: $\\mathrm{ASA}$",
      "㉮: $\\overline{\\mathrm{AB}}$, ㉯: 반지름, ㉰: $\\mathrm{SAS}$"
    ],
    "answer": "①",
    "solution": "현의 이등분 성질에 의해 $\\overline{\\mathrm{AM}} = \\dfrac{1}{2}\\overline{\\mathrm{AB}} = \\dfrac{1}{2}\\overline{\\mathrm{CD}} = \\overline{\\mathrm{CN}}$이므로 ㉮는 $\\overline{\\mathrm{AM}}$이다. $\\overline{\\mathrm{OA}}$와 $\\overline{\\mathrm{OC}}$는 원의 반지름이므로 ㉯는 반지름이다. 두 직각삼각형 $\\mathrm{OAM}$과 $\\mathrm{OCN}$에서 빗변의 길이($\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}}$)와 다른 한 변의 길이($\\overline{\\mathrm{AM}} = \\overline{\\mathrm{CN}}$)가 각각 같으므로 $\\mathrm{RHS}$ 합동이다. 따라서 정답은 ①이다.",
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
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 150
            }
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 230
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 310
            }
          },
          {
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 30
            }
          },
          {
            "id": "M",
            "op": "MIDPOINT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "N",
            "op": "MIDPOINT",
            "inputs": [
              "C",
              "D"
            ]
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3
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
            "id": "OC",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "C"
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
              "ray2": "C"
            }
          ]
        },
        "caption": "원 O의 중심에서 길이가 같은 두 현 AB, CD에 내린 수선 OM, ON",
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
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 150
            }
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 230
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 310
            }
          },
          {
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3,
              "deg": 30
            }
          },
          {
            "id": "M",
            "op": "MIDPOINT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "N",
            "op": "MIDPOINT",
            "inputs": [
              "C",
              "D"
            ]
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3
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
            "id": "OC",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "C"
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
              "ray2": "C"
            }
          ]
        },
        "caption": "원 O의 중심에서 길이가 같은 두 현 AB, CD에 내린 수선 OM, ON",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증명 흐름에서 대응 선분, 반지름, RHS 합동 조건을 빈칸으로 채운다.",
    "level": "중",
    "primaryMethod": "길이가 같은 두 현의 절반 AM=CN, 반지름 OA=OC, 직각 조건으로 △OAM≡△OCN (RHS 합동)을 완성한다.",
    "decisiveStep": "직각삼각형에서 빗변(반지름)과 한 변(AM=CN)이 같아 RHS 합동이 성립한다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심거리와 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "길이가 같은 두 현의 중심거리가 같음을 직각삼각형 합동으로 증명하는 빈칸 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_CONGRUENCE_RHS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "증명",
            "src": "stem",
            "quote": "빈칸 ㉮, ㉯, ㉰에 들어갈"
          }
        ],
        "method": [
          {
            "term": "합동",
            "src": "solution",
            "quote": "\\mathrm{RHS}$ 합동이다",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "현",
            "src": "stem",
            "quote": "두 현 $\\overline{\\mathrm{AB}}$와 $\\overline{\\mathrm{CD}}$"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $\\mathrm{O}$의 중심"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_INSCRIBED_CUT_PERIM",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "아래 그림에서 원 $O$는 $\\triangle\\mathrm{ABC}$의 내접원이고 $\\overline{\\mathrm{DE}}$는 원 $O$에 접한다. $\\overline{\\mathrm{AB}} = 8\\text{ cm}$, $\\overline{\\mathrm{AC}} = 5\\text{ cm}$, $\\overline{\\mathrm{BC}} = 7\\text{ cm}$일 때, $\\triangle\\mathrm{BED}$의 둘레의 길이는?",
    "choices": [
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$9\\text{ cm}$",
      "$10\\text{ cm}$",
      "$12\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "원 $O$가 $\\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{CA}}$와 접하는 점을 각각 $\\mathrm{P, Q, R}$이라 하고, $\\overline{\\mathrm{BP}} = \\overline{\\mathrm{BQ}} = b$라 하자. 원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{AP}} = \\overline{\\mathrm{AR}} = 8 - b$, $\\overline{\\mathrm{CQ}} = \\overline{\\mathrm{CR}} = 7 - b$이다. $\\overline{\\mathrm{AC}} = (8 - b) + (7 - b) = 5$이므로 $2b = 10$이다. 또한 $\\overline{\\mathrm{DE}}$와 원 $O$의 접점을 $\\mathrm{X}$라 하면 $\\overline{\\mathrm{DX}} = \\overline{\\mathrm{DP}}$, $\\overline{\\mathrm{EX}} = \\overline{\\mathrm{EQ}}$이므로 $\\triangle\\mathrm{BED}$의 둘레의 길이는 $$\\overline{\\mathrm{BD}} + \\overline{\\mathrm{BE}} + \\overline{\\mathrm{DE}} = (\\overline{\\mathrm{BD}} + \\overline{\\mathrm{DP}}) + (\\overline{\\mathrm{BE}} + \\overline{\\mathrm{EQ}}) = \\overline{\\mathrm{BP}} + \\overline{\\mathrm{BQ}} = 2b = 10\\text{ cm}$$ 따라서 정답은 ④이다.",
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
              "x": 5.214,
              "y": 4.98
            }
          },
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5,
              "y": 1.732
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 2.6,
              "y": 2.48
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.5,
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
              "r": 1.732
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
            "id": "DE",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "E"
            ]
          }
        ],
        "planeMarks": {
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "8 cm"
            },
            {
              "from": "A",
              "to": "C",
              "label": "5 cm"
            },
            {
              "from": "B",
              "to": "C",
              "label": "7 cm"
            }
          ]
        },
        "caption": "세 변이 8, 5, 7인 삼각형 ABC의 내접원 O와 접선 DE",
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
              "x": 7,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5.214,
              "y": 4.98
            }
          },
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5,
              "y": 1.732
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 2.6,
              "y": 2.48
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.5,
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
              "r": 1.732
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
            "id": "DE",
            "op": "SEGMENT",
            "inputs": [
              "D",
              "E"
            ]
          }
        ],
        "planeMarks": {
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "8 cm"
            },
            {
              "from": "A",
              "to": "C",
              "label": "5 cm"
            },
            {
              "from": "B",
              "to": "C",
              "label": "7 cm"
            }
          ]
        },
        "caption": "세 변이 8, 5, 7인 삼각형 ABC의 내접원 O와 접선 DE",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 DE의 두 조각을 접선 길이 합으로 치환해 2b = AB+BC-AC를 도출해야 한다.",
    "level": "상",
    "primaryMethod": "접선 길이 성질로 △BED의 둘레가 2·BP와 같음을 보이고, 2b = AB+BC-AC = 10을 계산한다.",
    "decisiveStep": "△BED의 둘레 = BP+BQ = AB+BC-AC = 8+7-5 = 10을 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "삼각형의 내접원과 추가 접선이 만드는 작은 삼각형의 둘레를 접선 길이 성질로 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_INSCRIBED_CIRCLE_PERIMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "$\\triangle\\mathrm{BED}$의 둘레의 길이는?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "두 접선의 길이는 같으므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$는 $\\triangle\\mathrm{ABC}$의 내접원"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_TANGENT_CHORD_LEN",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "다음 그림에서 $\\overline{\\mathrm{PA}}$, $\\overline{\\mathrm{PB}}$는 원 $O$의 접선이고 두 점 $\\mathrm{A, B}$는 접점이다. $\\overline{\\mathrm{PA}} = 12\\text{ cm}$, $\\overline{\\mathrm{OA}} = 5\\text{ cm}$일 때, $\\overline{\\mathrm{AB}}$의 길이는?",
    "choices": [
      "$\\dfrac{60}{13}\\text{ cm}$",
      "$6\\text{ cm}$",
      "$8\\text{ cm}$",
      "$\\dfrac{120}{13}\\text{ cm}$",
      "$10\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "접점에서 반지름은 접선에 수직이므로 $\\angle\\mathrm{OAP} = 90^\\circ$이다. 직각삼각형 $\\mathrm{OAP}$에서 $$\\overline{\\mathrm{OP}} = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = 13\\text{ cm}$$ $\\overline{\\mathrm{OP}}$와 $\\overline{\\mathrm{AB}}$의 교점을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{OP}} \\perp \\overline{\\mathrm{AB}}$이고 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}}$이다. 직각삼각형 $\\mathrm{OAP}$의 넓이를 두 가지 방법으로 구하면 $$\\frac{1}{2} \\times 5 \\times 12 = \\frac{1}{2} \\times 13 \\times \\overline{\\mathrm{AM}} \\implies \\overline{\\mathrm{AM}} = \\frac{60}{13}\\text{ cm}$$ 따라서 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AM}} = \\dfrac{120}{13}\\text{ cm}$이다. 정답은 ④이다.",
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
            "id": "P",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6.5,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0.96,
              "y": 2.31
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0.96,
              "y": -2.31
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 2.5
            }
          },
          {
            "id": "PA",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "A"
            ]
          },
          {
            "id": "PB",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "B"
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
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "A",
              "ray1": "O",
              "ray2": "P"
            }
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "A",
              "label": "5 cm"
            },
            {
              "from": "P",
              "to": "A",
              "label": "12 cm"
            }
          ]
        },
        "caption": "원 O의 외부 점 P에서 그은 두 접선 PA, PB와 접점 현 AB",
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
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "P",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6.5,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0.96,
              "y": 2.31
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0.96,
              "y": -2.31
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 2.5
            }
          },
          {
            "id": "PA",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "A"
            ]
          },
          {
            "id": "PB",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "B"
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
            "id": "AB",
            "op": "SEGMENT",
            "inputs": [
              "A",
              "B"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "A",
              "ray1": "O",
              "ray2": "P"
            }
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "A",
              "label": "5 cm"
            },
            {
              "from": "P",
              "to": "A",
              "label": "12 cm"
            }
          ]
        },
        "caption": "원 O의 외부 점 P에서 그은 두 접선 PA, PB와 접점 현 AB",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 수직으로 OP를 구한 뒤 OP⊥AB와 직각삼각형 넓이 등식을 연결한다.",
    "level": "상",
    "primaryMethod": "직각삼각형 OAP에서 OP=13을 구하고, OP⊥AB를 이용해 넓이 등식으로 반현 AM=60/13을 구해 2배한다.",
    "decisiveStep": "5×12 = 13×AM에서 AM=60/13을 얻어 AB = 120/13을 구한다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "외부점에서 그은 두 접선의 접점을 잇는 현 AB의 길이를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{AB}}$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "원 $O$의 접선"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{OAP}$의 넓이를",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "접점",
            "src": "stem",
            "quote": "두 점 $\\mathrm{A, B}$는 접점"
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
    "conceptClusterKey": "M3_TRIG_INTERSECT_HEIGHT",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "높이·거리"
    ],
    "content": "【서술형 1】 다음 그림과 같이 $\\angle C = 90^\\circ$인 두 직각삼각형 $\\mathrm{ABC}$와 $\\mathrm{DBC}$에서 $\\angle\\mathrm{ACB} = 45^\\circ$, $\\angle\\mathrm{BDC} = 60^\\circ$, $\\overline{\\mathrm{CD}} = 8$이고, $\\overline{\\mathrm{AC}}$와 $\\overline{\\mathrm{BD}}$의 교점 $\\mathrm{E}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{EH}}$의 길이를 삼각비를 이용하여 구하여라.",
    "choices": [],
    "answer": "$12 - 4\\sqrt{3}$",
    "solution": "직각삼각형 $\\mathrm{DBC}$에서 $\\angle C = 90^\\circ$, $\\angle\\mathrm{BDC} = 60^\\circ$, $\\overline{\\mathrm{CD}} = 8$이므로 $$\\overline{\\mathrm{BC}} = 8\\tan 60^\\circ = 8\\sqrt{3}$$ 점 $\\mathrm{E}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발이 $\\mathrm{H}$이고 $\\angle\\mathrm{ECH} = 45^\\circ$이므로 직각삼각형 $\\mathrm{ECH}$에서 $$\\overline{\\mathrm{CH}} = \\frac{\\overline{\\mathrm{EH}}}{\\tan 45^\\circ} = \\overline{\\mathrm{EH}}$$ 또한 $\\angle\\mathrm{EBH} = \\angle\\mathrm{DBC} = 30^\\circ$이므로 직각삼각형 $\\mathrm{BEH}$에서 $$\\overline{\\mathrm{BH}} = \\frac{\\overline{\\mathrm{EH}}}{\\tan 30^\\circ} = \\sqrt{3},\\overline{\\mathrm{EH}}$$ 따라서 $\\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = \\overline{\\mathrm{BC}}$이므로 $$(\\sqrt{3} + 1),\\overline{\\mathrm{EH}} = 8\\sqrt{3}$$ $$\\overline{\\mathrm{EH}} = \\frac{8\\sqrt{3}}{\\sqrt{3} + 1} = \\frac{8\\sqrt{3}(\\sqrt{3} - 1)}{3 - 1} = 4\\sqrt{3}(\\sqrt{3} - 1) = 12 - 4\\sqrt{3}$$",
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
              "x": -6.928,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": -6.928,
              "y": 6.928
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
            "id": "E",
            "op": "INTERSECTION",
            "inputs": [
              "AC_line",
              "BD_line"
            ]
          },
          {
            "id": "BC_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "H",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "E",
              "BC_line"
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
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "D"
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
            "id": "EH",
            "op": "SEGMENT",
            "inputs": [
              "E",
              "H"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "C",
              "ray1": "D",
              "ray2": "B"
            },
            {
              "vertex": "H",
              "ray1": "E",
              "ray2": "C"
            }
          ],
          "angleArcs": [
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "45°"
            },
            {
              "vertex": "D",
              "ray1": "B",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "C",
              "to": "D",
              "label": "8"
            }
          ]
        },
        "caption": "교점 E에서 밑변 BC에 수선 EH를 내린 두 직각삼각형 ABC, DBC",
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
              "x": -6.928,
              "y": 0
            }
          },
          {
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": -6.928,
              "y": 6.928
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
            "id": "E",
            "op": "INTERSECTION",
            "inputs": [
              "AC_line",
              "BD_line"
            ]
          },
          {
            "id": "BC_line",
            "op": "LINE_THROUGH",
            "inputs": [
              "B",
              "C"
            ]
          },
          {
            "id": "H",
            "op": "PERPENDICULAR_FOOT",
            "inputs": [
              "E",
              "BC_line"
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
            "id": "CD",
            "op": "SEGMENT",
            "inputs": [
              "C",
              "D"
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
            "id": "EH",
            "op": "SEGMENT",
            "inputs": [
              "E",
              "H"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "C",
              "ray1": "D",
              "ray2": "B"
            },
            {
              "vertex": "H",
              "ray1": "E",
              "ray2": "C"
            }
          ],
          "angleArcs": [
            {
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "45°"
            },
            {
              "vertex": "D",
              "ray1": "B",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "C",
              "to": "D",
              "label": "8"
            }
          ]
        },
        "caption": "교점 E에서 밑변 BC에 수선 EH를 내린 두 직각삼각형 ABC, DBC",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변 BC를 먼저 구한 뒤 교점 수선 EH에 대한 방정식과 분모 유리화를 연쇄 수행한다.",
    "level": "상",
    "primaryMethod": "△DBC에서 BC=8√3을 구한 뒤, 45°·30° 직각삼각형으로 CH, BH를 EH로 나타내어 방정식을 풀고 유리화한다.",
    "decisiveStep": "(√3+1)EH = 8√3에서 EH = 12 - 4√3을 구한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "높이·거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_SHARED_HEIGHT",
      "why": "두 직각삼각형의 빗변 교점 높이를 삼각비와 유리화로 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION_CONJUGATE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q19",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{EH}}$의 길이를"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "8\\tan 60^\\circ = 8\\sqrt{3}",
            "evidenceType": "IMPLIED",
            "justification": "60도, 45도, 30도 탄젠트를 연쇄 적용함"
          },
          {
            "term": "유리화",
            "src": "solution",
            "quote": "\\frac{8\\sqrt{3}(\\sqrt{3} - 1)}{3 - 1}",
            "evidenceType": "IMPLIED",
            "justification": "분모에 √3-1을 곱해 유리화함"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "두 직각삼각형 $\\mathrm{ABC}$와 $\\mathrm{DBC}$"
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
    "conceptClusterKey": "M3_TRIG_30_THIRD_SIDE",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "피타고라스 결합"
    ],
    "content": "【서술형 2】 다음 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 6\\text{ cm}$, $\\overline{\\mathrm{BC}} = 8\\sqrt{3}\\text{ cm}$, $\\angle B = 30^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이를 구하시오.",
    "choices": [],
    "answer": "$2\\sqrt{21}\\text{ cm}$",
    "solution": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{H}$라 하자. 직각삼각형 $\\mathrm{ABH}$에서 $\\overline{\\mathrm{AB}} = 6$, $\\angle B = 30^\\circ$이므로 $$\\overline{\\mathrm{AH}} = 6\\sin 30^\\circ = 3\\text{ cm}, \\quad \\overline{\\mathrm{BH}} = 6\\cos 30^\\circ = 3\\sqrt{3}\\text{ cm}$$ 따라서 $\\overline{\\mathrm{HC}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{BH}} = 8\\sqrt{3} - 3\\sqrt{3} = 5\\sqrt{3}\\text{ cm}$이다. 직각삼각형 $\\mathrm{AHC}$에서 피타고라스 정리에 의해 $$\\overline{\\mathrm{AC}} = \\sqrt{3^2 + (5\\sqrt{3})^2} = \\sqrt{9 + 75} = \\sqrt{84} = 2\\sqrt{21}\\text{ cm}$$",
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
              "r": 3,
              "deg": 30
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
              "label": "30°"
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
              "label": "8√3 cm"
            }
          ]
        },
        "caption": "AB=6cm, BC=8√3 cm, 각 B=30도인 삼각형 ABC",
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
              "r": 3,
              "deg": 30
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
              "label": "30°"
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
              "label": "8√3 cm"
            }
          ]
        },
        "caption": "AB=6cm, BC=8√3 cm, 각 B=30도인 삼각형 ABC",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선 보조선, 30도 삼각비, 피타고라스 정리를 차례로 결합한다.",
    "level": "중",
    "primaryMethod": "A에서 BC에 수선 AH를 내려 AH=3, BH=3√3을 구하고 HC=5√3으로부터 직각삼각형 AHC에 피타고라스 정리를 적용한다.",
    "decisiveStep": "HC = 5√3을 구해 AC = √(3^2+(5√3)^2) = 2√21을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "피타고라스 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE",
      "why": "두 변과 끼인각 30도인 삼각형에서 수선과 피타고라스 정리로 제3변을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q20",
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
            "justification": "꼭짓점 A에서 변 BC에 수선 보조선을 내려 두 직각삼각형으로 분할함"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "6\\sin 30^\\circ = 3",
            "evidenceType": "IMPLIED",
            "justification": "30도 특수각 삼각비 적용"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle B = 30^\\circ$"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_RIGHT_TRI_INRADIUS",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "【서술형 3】 다음 그림에서 원 $O$는 $\\angle A = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$의 내접원이고, 세 점 $\\mathrm{D, E, F}$는 접점이다. $\\overline{\\mathrm{BE}} = 4\\text{ cm}$, $\\overline{\\mathrm{CE}} = 6\\text{ cm}$일 때, $\\triangle\\mathrm{ABC}$의 내접원의 넓이를 구하여라.",
    "choices": [],
    "answer": "$4\\pi\\text{ cm}^2$",
    "solution": "내접원 $O$의 반지름의 길이를 $r\\text{ cm}$이라 하면 $\\angle A = 90^\\circ$이고 $\\overline{\\mathrm{OD}} \\perp \\overline{\\mathrm{AB}}$, $\\overline{\\mathrm{OF}} \\perp \\overline{\\mathrm{AC}}$이므로 $\\square\\mathrm{ADOF}$는 정사각형이다. 따라서 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AF}} = r$이다. 원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{BE}} = 4$, $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{CE}} = 6$이다. 즉 $\\overline{\\mathrm{AB}} = r + 4$, $\\overline{\\mathrm{AC}} = r + 6$, $\\overline{\\mathrm{BC}} = 4 + 6 = 10$이다. 직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해 $$\\begin{aligned} (r + 4)^2 + (r + 6)^2 &= 10^2 \\ 2r^2 + 20r + 52 &= 100 \\ r^2 + 10r - 24 &= 0 \\ (r + 12)(r - 2) &= 0 \\end{aligned}$$ $r > 0$이므로 $r = 2\\text{ cm}$이다. 따라서 내접원의 넓이는 $\\pi \\times 2^2 = 4\\pi\\text{ cm}^2$이다.",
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
              "x": 0,
              "y": 3
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 0
            }
          },
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 1,
              "y": 1
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 1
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
              "vertex": "A",
              "ray1": "B",
              "ray2": "C"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "10 cm"
            }
          ]
        },
        "caption": "각 A가 직각인 직각삼각형 ABC의 내접원 O와 빗변 접점 E로 나뉜 길이 4cm, 6cm",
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
              "x": 0,
              "y": 3
            }
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 4,
              "y": 0
            }
          },
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 1,
              "y": 1
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 1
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
              "vertex": "A",
              "ray1": "B",
              "ray2": "C"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "10 cm"
            }
          ]
        },
        "caption": "각 A가 직각인 직각삼각형 ABC의 내접원 O와 빗변 접점 E로 나뉜 길이 4cm, 6cm",
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이 성질과 정사각형 ADOF를 이용해 이차방정식을 세우고 반지름을 구한다.",
    "level": "중",
    "primaryMethod": "접선 길이 성질로 AB=r+4, AC=r+6을 두고 피타고라스 정리 이차방정식으로 내접원 반지름 r=2를 구한다.",
    "decisiveStep": "(r+4)^2+(r+6)^2=10^2에서 r=2를 구해 넓이 4π를 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "직각삼각형 내접원의 접점 분할 길이로 반지름과 원의 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_TRINOMIAL_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_연향중_2학기_중간_중3_유사_Q21",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "내접원의 넓이를 구하여라"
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
            "term": "정사각형",
            "src": "solution",
            "quote": "\\square\\mathrm{ADOF}$는 정사각형이다",
            "evidenceType": "NAMED"
          },
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "(r + 12)(r - 2) &= 0",
            "evidenceType": "IMPLIED",
            "justification": "피타고라스 정리로 얻은 이차방정식을 인수분해해 반지름을 구함"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "내접원이고"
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
