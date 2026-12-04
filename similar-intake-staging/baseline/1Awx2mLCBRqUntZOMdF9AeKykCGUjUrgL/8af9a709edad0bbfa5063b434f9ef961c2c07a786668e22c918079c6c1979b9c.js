/* 2022학년도 이수중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "22_이수중_2학기_중간_중3_유사";
window.examDisplayTitle = "22_이수중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "22_이수중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/22_이수중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "subject": "중3",
  "curriculum": "2015",
  "questionCount": 24,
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
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_PYTH_COS",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "그림과 같이 $\\angle B = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 12$, $\\overline{\\mathrm{BC}} = 5$일 때, $\\cos x$의 값은? (단, $x = \\angle C$)",
    "choices": [
      "$\\dfrac{5}{13}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{12}{5}$",
      "$\\dfrac{13}{5}$"
    ],
    "answer": "①",
    "solution": "$\\angle B = 90^\\circ$이므로 피타고라스 정리에 의해 $$\\overline{\\mathrm{AC}} = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = 13$$ 따라서 $$\\cos x = \\cos C = \\frac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\frac{5}{13}$$ 정답은 ①이다.",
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
              "x": 5,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 12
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
              "from": "B",
              "to": "C",
              "label": "5"
            }
          ]
        },
        "caption": "각 B=90도, AB=12, BC=5, 각 C=x인 직각삼각형 ABC",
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
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 12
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
              "from": "B",
              "to": "C",
              "label": "5"
            }
          ]
        },
        "caption": "각 B=90도, AB=12, BC=5, 각 C=x인 직각삼각형 ABC",
        "sourceQid": "Q01"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 빗변 길이를 먼저 구한 뒤 코사인 정의를 적용한다.",
    "level": "하",
    "primaryMethod": "5-12-13 직각삼각형에서 피타고라스 정리로 빗변 AC=13을 구한 뒤 cos x = BC/AC를 계산한다.",
    "decisiveStep": "AC=13을 구해 cos x = 5/13을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "두 직각변으로부터 빗변을 구해 코사인 값을 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q01",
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
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\mathrm{ABC}$"
          }
        ],
        "given": [
          {
            "term": "길이",
            "src": "solution",
            "quote": "\\sqrt{12^2 + 5^2}"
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
    "conceptClusterKey": "M3_TRIG_PYTH_TAN",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "그림과 같이 $\\angle C = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{5}$, $\\overline{\\mathrm{AC}} = 1$일 때, $\\tan A$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$2$",
      "$\\sqrt{5}$",
      "$4$"
    ],
    "answer": "③",
    "solution": "피타고라스 정리에 의해 $$\\overline{\\mathrm{BC}} = \\sqrt{(\\sqrt{5})^2 - 1^2} = \\sqrt{5 - 1} = 2$$ 따라서 $\\tan A = \\dfrac{\\overline{\\mathrm{BC}}}{\\overline{\\mathrm{AC}}} = \\dfrac{2}{1} = 2$이다. 정답은 ③이다.",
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
              "x": 1,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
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
              "label": "√5"
            },
            {
              "from": "A",
              "to": "C",
              "label": "1"
            }
          ]
        },
        "caption": "각 C=90도, 빗변 AB=√5, AC=1인 직각삼각형 ABC",
        "sourceQid": "Q02"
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
              "x": 1,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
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
              "label": "√5"
            },
            {
              "from": "A",
              "to": "C",
              "label": "1"
            }
          ]
        },
        "caption": "각 C=90도, 빗변 AB=√5, AC=1인 직각삼각형 ABC",
        "sourceQid": "Q02"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 대변을 구한 뒤 탄젠트 정의에 대입한다.",
    "level": "하",
    "primaryMethod": "빗변 √5와 한 변 1에 피타고라스 정리를 적용해 BC=2를 구하고 tan A=BC/AC를 계산한다.",
    "decisiveStep": "BC = √(5-1) = 2로부터 tan A = 2를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "빗변과 한 직각변으로 나머지 변을 구해 탄젠트를 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q02",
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
          }
        ],
        "given": [
          {
            "term": "길이",
            "src": "solution",
            "quote": "\\sqrt{(\\sqrt{5})^2 - 1^2}"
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
    "conceptClusterKey": "M3_TRIG_SPECIAL_ADD_PROD",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "$\\sin 60^\\circ \\times \\cos 60^\\circ + \\tan 30^\\circ \\times \\sin 30^\\circ$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{4}$",
      "$\\dfrac{5\\sqrt{3}}{12}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{7\\sqrt{3}}{12}$",
      "$\\dfrac{3\\sqrt{3}}{4}$"
    ],
    "answer": "②",
    "solution": "특수각의 삼각비 값을 대입하면 $$\\begin{aligned} &\\sin 60^\\circ \\\\ times \\\\ cos 60^\\circ + \\\\ tan 30^\\circ \\\\ times \\\\ sin 30^\\circ \\ &= \\\\ frac{\\sqrt{3}}{2} \\\\ times \\\\ frac{1}{2} + \\\\ frac{\\sqrt{3}}{3} \\\\ times \\\\ frac{1}{2} \\ &= \\\\ frac{\\sqrt{3}}{4} + \\\\ frac{\\sqrt{3}}{6} = \\\\ frac{5\\sqrt{3}}{12} \\end{aligned}$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "특수각 값을 대입해 분수 덧셈을 수행한다.",
    "level": "하",
    "primaryMethod": "30도, 60도 특수각 삼각비 값을 대입하고 분모 12로 통분해 더한다.",
    "decisiveStep": "√3/4 + √3/6 = 5√3/12를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE",
      "why": "특수각 삼각비의 곱의 합을 통분해 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q03",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SPECIAL_TABLE_CHECK",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "다음 중 삼각비의 값이 옳지 않은 것은?",
    "choices": [
      "$\\cos 0^\\circ = 1$",
      "$\\sin 30^\\circ = \\dfrac{1}{2}$",
      "$\\tan 45^\\circ = 1$",
      "$\\sin 90^\\circ = 1$",
      "$\\cos 60^\\circ = \\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "⑤",
    "solution": "$\\cos 60^\\circ = \\dfrac{1}{2}$이므로 $\\dfrac{\\sqrt{3}}{2}$이라 한 ⑤가 옳지 않다. 정답은 ⑤이다.",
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
    "difficultyReason": "특수각 삼각비의 기본값을 직접 확인한다.",
    "level": "하",
    "primaryMethod": "0°, 30°, 45°, 60°, 90°의 기본 삼각비 값을 대조해 잘못된 값을 찾는다.",
    "decisiveStep": "cos 60° = 1/2이므로 √3/2라 한 ⑤가 거짓이다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_SPECIAL_ANGLE",
      "why": "특수각 삼각비의 기본값 중 틀린 보기를 고르는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q04",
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
            "quote": "삼각비의 값이"
          }
        ],
        "given": [
          {
            "term": "값",
            "src": "stem",
            "quote": "삼각비의 값이"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_QUADRANT_DIV_TAN",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "다음 그림은 반지름의 길이가 $1$인 사분원을 좌표평면에 나타낸 것이다. 이를 이용하여 $\\tan 40^\\circ$의 값을 어림하면? (단, $\\cos 40^\\circ = 0.7660$, $\\sin 40^\\circ = 0.6428$)",
    "choices": [
      "$0$",
      "$0.6428$",
      "$0.7660$",
      "$0.8391$",
      "$1$"
    ],
    "answer": "④",
    "solution": "사분원에서 $\\tan 40^\\circ = \\dfrac{\\sin 40^\\circ}{\\cos 40^\\circ}$이므로 $$\\tan 40^\\circ = \\frac{0.6428}{0.7660} \\approx 0.8391$$ 따라서 정답은 ④이다.",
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
              "deg": 40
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
            }
          ],
          "angleArcs": [
            {
              "vertex": "O",
              "ray1": "D",
              "ray2": "A",
              "label": "40°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "0.6428"
            },
            {
              "from": "O",
              "to": "B",
              "label": "0.7660"
            }
          ]
        },
        "caption": "반지름이 1인 사분원에서 중심각 40도의 좌표 (0.7660, 0.6428)",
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
              "deg": 40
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
            }
          ],
          "angleArcs": [
            {
              "vertex": "O",
              "ray1": "D",
              "ray2": "A",
              "label": "40°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "B",
              "label": "0.6428"
            },
            {
              "from": "O",
              "to": "B",
              "label": "0.7660"
            }
          ]
        },
        "caption": "반지름이 1인 사분원에서 중심각 40도의 좌표 (0.7660, 0.6428)",
        "sourceQid": "Q05"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원에서 sin/cos 정의로 소수 나눗셈을 수행한다.",
    "level": "중",
    "primaryMethod": "사분원에서 읽은 sin 40°=0.6428과 cos 40°=0.7660의 비 sin/cos로 tan 40°를 계산한다.",
    "decisiveStep": "0.6428 / 0.7660 ≈ 0.8391을 구한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "반지름 1인 사분원에서 sin과 cos 어림값의 비로 tan 값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "$\\tan 40^\\circ$의 값을"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\tan 40^\\circ = \\dfrac{\\sin 40^\\circ}{\\cos 40^\\circ}",
            "evidenceType": "IMPLIED",
            "justification": "탄젠트를 사인과 코사인의 비로 계산함"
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
    "conceptClusterKey": "M3_TRIG_TABLE_SUM",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "다음 삼각비의 표를 보고, $\\sin 42^\\circ + \\cos 44^\\circ$의 값을 구하면?\n\n\n$$\\begin{array}{|c|c|c|c|} \\\\ hline \\\\ text{각도} & \\\\ text{사인}(\\sin) & \\\\ text{코사인}(\\cos) & \\\\ text{탄젠트}(\\tan) \\ \\\\ hline 41^\\circ & 0.6561 & 0.7547 & 0.8693 \\ \\\\ hline 42^\\circ & 0.6691 & 0.7431 & 0.9004 \\ \\\\ hline 43^\\circ & 0.6820 & 0.7314 & 0.9325 \\ \\\\ hline 44^\\circ & 0.6947 & 0.7193 & 0.9657 \\ \\\\ hline 45^\\circ & 0.7071 & 0.7071 & 1.0000 \\ \\\\ hline \\end{array}$$",
    "choices": [
      "$1.3762$",
      "$1.3884$",
      "$1.4122$",
      "$1.4254$",
      "$1.4378$"
    ],
    "answer": "②",
    "solution": "표에서 $\\sin 42^\\circ = 0.6691$, $\\cos 44^\\circ = 0.7193$이므로 $$\\sin 42^\\circ + \\cos 44^\\circ = 0.6691 + 0.7193 = 1.3884$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "표에서 해당 각도의 사인·코사인 값을 그대로 읽어 더한다.",
    "level": "하",
    "primaryMethod": "삼각비 표에서 sin 42°=0.6691과 cos 44°=0.7193을 읽어 더한다.",
    "decisiveStep": "0.6691 + 0.7193 = 1.3884를 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "삼각비 표에서 두 값을 읽어 합산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "solution",
            "quote": "0.6691 + 0.7193 = 1.3884"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "삼각비의 표를 보고"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\sin 42^\\circ + \\cos 44^\\circ"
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
    "conceptClusterKey": "M3_TRIG_60_TWO_SIDES_SUM",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "직각삼각형의 변"
    ],
    "content": "그림과 같이 $\\angle C = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}} = 6$, $\\angle A = 60^\\circ$, $\\overline{\\mathrm{BC}} = x$, $\\overline{\\mathrm{AB}} = y$일 때, $x + y$의 값은?",
    "choices": [
      "$12+6\\sqrt{3}$",
      "$12+3\\sqrt{3}$",
      "$6+6\\sqrt{3}$",
      "$9+6\\sqrt{3}$",
      "$15+6\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$x = 6\\tan 60^\\circ = 6\\sqrt{3}$, $y = \\dfrac{6}{\\cos 60^\\circ} = 12$이므로 $$x + y = 12 + 6\\sqrt{3}$$ 정답은 ①이다.",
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
              "x": 3,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5.196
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
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "B",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "C",
              "label": "6"
            },
            {
              "from": "B",
              "to": "C",
              "label": "x"
            },
            {
              "from": "A",
              "to": "B",
              "label": "y"
            }
          ]
        },
        "caption": "각 C=90도, AC=6, 각 A=60도, BC=x, AB=y인 직각삼각형 ABC",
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
              "x": 3,
              "y": 0
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 5.196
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
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "B",
              "ray2": "C",
              "label": "60°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "C",
              "label": "6"
            },
            {
              "from": "B",
              "to": "C",
              "label": "x"
            },
            {
              "from": "A",
              "to": "B",
              "label": "y"
            }
          ]
        },
        "caption": "각 C=90도, AC=6, 각 A=60도, BC=x, AB=y인 직각삼각형 ABC",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "60도 특수각 삼각비로 두 변을 구해 바로 더한다.",
    "level": "하",
    "primaryMethod": "60도 직각삼각형에서 tan 60°로 x=6√3, cos 60°로 y=12를 구해 더한다.",
    "decisiveStep": "x=6√3, y=12로부터 x+y=12+6√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "직각삼각형의 변"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "60도 직각삼각형에서 나머지 두 변 길이의 합을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q07",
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
            "term": "삼각비",
            "src": "solution",
            "quote": "6\\tan 60^\\circ = 6\\sqrt{3}",
            "evidenceType": "IMPLIED",
            "justification": "60도 특수각 삼각비 적용"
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
    "conceptClusterKey": "M3_TRIG_SIN_60_SIDE",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "각을 이용한 길이"
    ],
    "content": "그림과 같이 $\\angle C = 90^\\circ$인 직각삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 2\\sqrt{3}\\text{ cm}$, $\\angle B = 60^\\circ$일 때, $\\overline{\\mathrm{AC}}$의 길이는?",
    "choices": [
      "$\\sqrt{3}\\text{ cm}$",
      "$\\dfrac{3}{2}\\text{ cm}$",
      "$2\\text{ cm}$",
      "$\\dfrac{5}{2}\\text{ cm}$",
      "$3\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AC}} = 2\\sqrt{3}\\sin 60^\\circ = 2\\sqrt{3} \\times \\dfrac{\\sqrt{3}}{2} = 3\\text{ cm}$이다. 정답은 ⑤이다.",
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
              "x": 1.732,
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
              "from": "A",
              "to": "B",
              "label": "2√3 cm"
            }
          ]
        },
        "caption": "각 C=90도, 빗변 AB=2√3 cm, 각 B=60도인 직각삼각형 ABC",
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
              "x": 1.732,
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
              "from": "A",
              "to": "B",
              "label": "2√3 cm"
            }
          ]
        },
        "caption": "각 C=90도, 빗변 AB=2√3 cm, 각 B=60도인 직각삼각형 ABC",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변에 sin 60°를 한 번 곱해 바로 구한다.",
    "level": "하",
    "primaryMethod": "빗변 2√3과 각 B=60°에 사인 정의를 적용해 대변 AC를 구한다.",
    "decisiveStep": "2√3 × (√3/2) = 3을 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "각을 이용한 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "빗변과 60도 각으로 대변 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q08",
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
            "quote": "2\\sqrt{3}\\sin 60^\\circ",
            "evidenceType": "IMPLIED",
            "justification": "60도 사인으로 대변 길이 계산"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_OBTUSE_AREA_SIDE",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "삼각형의 높이·넓이"
    ],
    "content": "그림과 같이 $\\overline{\\mathrm{BC}} = 10\\text{ cm}$, $\\angle C = 150^\\circ$이고 넓이가 $20\\sqrt{3}\\text{ cm}^2$인 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AC}}$의 길이는?",
    "choices": [
      "$4\\sqrt{3}\\text{ cm}$",
      "$6\\sqrt{3}\\text{ cm}$",
      "$8\\sqrt{3}\\text{ cm}$",
      "$10\\sqrt{3}\\text{ cm}$",
      "$12\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "$\\angle C = 150^\\circ$는 둔각이므로 $\\triangle\\mathrm{ABC}$의 넓이는 $$\\frac{1}{2} \\times 10 \\times \\overline{\\mathrm{AC}} \\times \\sin(180^\\circ - 150^\\circ) = 5 \\times \\overline{\\mathrm{AC}} \\times \\frac{1}{2} = \\frac{5}{2}\\overline{\\mathrm{AC}}$$ $\\dfrac{5}{2}\\overline{\\mathrm{AC}} = 20\\sqrt{3}$이므로 $\\overline{\\mathrm{AC}} = 8\\sqrt{3}\\text{ cm}$이다. 정답은 ③이다.",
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
              "x": -5,
              "y": 0
            }
          },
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
            "op": "POLAR_POINT",
            "inputs": [
              "C"
            ],
            "args": {
              "r": 6.928,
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
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "150°"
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
        "caption": "BC=10cm, 둔각 C=150도인 삼각형 ABC",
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
              "x": -5,
              "y": 0
            }
          },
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
            "op": "POLAR_POINT",
            "inputs": [
              "C"
            ],
            "args": {
              "r": 6.928,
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
              "vertex": "C",
              "ray1": "A",
              "ray2": "B",
              "label": "150°"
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
        "caption": "BC=10cm, 둔각 C=150도인 삼각형 ABC",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둔각 보각의 사인을 포함한 넓이 식에서 미지 변 길이를 역산한다.",
    "level": "중",
    "primaryMethod": "둔각삼각형 넓이 공식 (1/2)×BC×AC×sin 30° = 20√3을 세워 AC를 역산한다.",
    "decisiveStep": "(5/2)AC = 20√3에서 AC = 8√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 높이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "둔각삼각형의 넓이와 한 변, 둔각으로부터 다른 변을 역산하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q09",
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
            "quote": "\\sin(180^\\circ - 150^\\circ)",
            "evidenceType": "IMPLIED",
            "justification": "둔각삼각형 넓이 공식에 보각의 사인 적용"
          }
        ],
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $20\\sqrt{3}\\text{ cm}^2$"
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
    "conceptClusterKey": "M3_TRIG_POND_75_DIST",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "높이·거리"
    ],
    "content": "연못 가장자리의 두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리를 구하기 위해 바깥쪽 $\\mathrm{C}$ 지점에서 측량하였더니 $\\overline{\\mathrm{AC}} = 12\\text{ m}$, $\\angle\\mathrm{CAB} = 75^\\circ$, $\\angle\\mathrm{ACB} = 60^\\circ$이었다. 두 지점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리는?",
    "choices": [
      "$6\\sqrt{2}\\text{ m}$",
      "$6\\sqrt{3}\\text{ m}$",
      "$6\\sqrt{5}\\text{ m}$",
      "$6\\sqrt{6}\\text{ m}$",
      "$12\\sqrt{2}\\text{ m}$"
    ],
    "answer": "④",
    "solution": "$\\angle B = 180^\\circ - 75^\\circ - 60^\\circ = 45^\\circ$이다. 점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 발을 $\\mathrm{D}$라 하면 직각삼각형 $\\mathrm{ACD}$에서 $$\\overline{\\mathrm{AD}} = 12\\sin 60^\\circ = 6\\sqrt{3}\\text{ m}$$ 직각삼각형 $\\mathrm{ABD}$에서 $\\angle B = 45^\\circ$이므로 $$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}}\\sqrt{2} = 6\\sqrt{6}\\text{ m}$$ 정답은 ④이다.",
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
              "x": 8.196,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5.196,
              "y": 5.196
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
              "from": "A",
              "to": "C",
              "label": "12 m"
            }
          ]
        },
        "caption": "AC=12m, 각 A=75도, 각 C=60도인 측량 삼각형 ABC",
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
            "id": "C",
            "op": "SOURCE_POINT",
            "args": {
              "x": 8.196,
              "y": 0
            }
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 5.196,
              "y": 5.196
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
              "from": "A",
              "to": "C",
              "label": "12 m"
            }
          ]
        },
        "caption": "AC=12m, 각 A=75도, 각 C=60도인 측량 삼각형 ABC",
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45도를 먼저 찾고 수선 보조선으로 60도·45도 특수각 직각삼각형을 연쇄 사용한다.",
    "level": "상",
    "primaryMethod": "∠B=45°를 구한 뒤 A에서 BC에 수선 AD를 내려 60°·45° 두 직각삼각형으로 AB를 계산한다.",
    "decisiveStep": "AD = 6√3으로부터 AB = 6√3×√2 = 6√6을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "높이·거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_CHAINED_MEASURE",
      "why": "75도 각을 수선으로 분할해 두 지점 사이의 거리를 측량하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리는?"
          }
        ],
        "method": [
          {
            "term": "보조선",
            "src": "solution",
            "quote": "내린 수선의 발을 $\\mathrm{D}$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 A에서 BC에 수선을 내려 분할함"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "12\\sin 60^\\circ = 6\\sqrt{3}",
            "evidenceType": "IMPLIED",
            "justification": "60도 사인 적용"
          }
        ],
        "given": [
          {
            "term": "각",
            "src": "stem",
            "quote": "\\angle\\mathrm{CAB} = 75^\\circ"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_ISOS_AREA_SQRT2",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "삼각형의 높이·넓이"
    ],
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 6\\sqrt{2}\\text{ cm}$, $\\angle B = 75^\\circ$인 이등변삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$12\\text{ cm}^2$",
      "$18\\text{ cm}^2$",
      "$18\\sqrt{2}\\text{ cm}^2$",
      "$18\\sqrt{3}\\text{ cm}^2$",
      "$36\\text{ cm}^2$"
    ],
    "answer": "②",
    "solution": "$\\angle C = \\angle B = 75^\\circ$이므로 $\\angle A = 180^\\circ - 150^\\circ = 30^\\circ$이다. 따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $$\\frac{1}{2} \\times 6\\sqrt{2} \\times 6\\sqrt{2} \\times \\sin 30^\\circ = 36 \\times \\frac{1}{2} = 18\\text{ cm}^2$$ 정답은 ②이다.",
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
              "x": 4.24,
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
              "r": 4.24,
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
              "label": "6√2 cm"
            }
          ]
        },
        "caption": "AB=AC=6√2 cm, 각 B=75도인 이등변삼각형 ABC",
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
              "x": 4.24,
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
              "r": 4.24,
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
              "label": "6√2 cm"
            }
          ]
        },
        "caption": "AB=AC=6√2 cm, 각 B=75도인 이등변삼각형 ABC",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형 성질로 꼭지각 30°를 찾고 넓이 공식을 쓴다.",
    "level": "중",
    "primaryMethod": "밑각 75°로 꼭지각 ∠A=30°를 구하고 (1/2)b^2 sin 30° 공식을 적용한다.",
    "decisiveStep": "(1/2)×(6√2)^2×(1/2) = 18을 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 높이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "이등변삼각형 꼭지각 30도를 구해 넓이를 계산하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q11",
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
            "quote": "36 \\times \\frac{1}{2} = 18",
            "evidenceType": "IMPLIED",
            "justification": "30도 사인으로 넓이 계산"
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
    "conceptClusterKey": "M3_TRIG_PARALLELOGRAM_DIAG_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "다각형의 길이·넓이"
    ],
    "content": "그림과 같은 평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AD}} = 8\\text{ cm}$, $\\overline{\\mathrm{BD}} = 10\\text{ cm}$, $\\angle\\mathrm{DBC} = 45^\\circ$일 때, $\\square\\mathrm{ABCD}$의 넓이는?",
    "choices": [
      "$40\\sqrt{2}\\text{ cm}^2$",
      "$40\\sqrt{3}\\text{ cm}^2$",
      "$45\\sqrt{2}\\text{ cm}^2$",
      "$60\\text{ cm}^2$",
      "$80\\sqrt{2}\\text{ cm}^2$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AD}} \\parallel \\overline{\\mathrm{BC}}$이므로 엇각 $\\angle\\mathrm{ADB} = \\angle\\mathrm{DBC} = 45^\\circ$이다. 평행사변형 $\\mathrm{ABCD}$의 넓이는 $\\triangle\\mathrm{ABD}$의 넓이의 $2$배이므로 $$\\square\\mathrm{ABCD} = 2 \\times \\left(\\frac{1}{2} \\times 8 \\times 10 \\times \\sin 45^\\circ\\right) = 80 \\times \\frac{\\sqrt{2}}{2} = 40\\sqrt{2}\\text{ cm}^2$$ 정답은 ①이다.",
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
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "B"
            ],
            "args": {
              "r": 10,
              "deg": 45
            }
          },
          {
            "id": "A",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "D"
            ],
            "args": {
              "dx": -8,
              "dy": 0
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
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "D",
              "label": "45°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "D",
              "label": "8 cm"
            },
            {
              "from": "B",
              "to": "D",
              "label": "10 cm"
            }
          ]
        },
        "caption": "AD=8cm, 대각선 BD=10cm, 각 DBC=45도인 평행사변형 ABCD",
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
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "B"
            ],
            "args": {
              "r": 10,
              "deg": 45
            }
          },
          {
            "id": "A",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "D"
            ],
            "args": {
              "dx": -8,
              "dy": 0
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
          "angleArcs": [
            {
              "vertex": "B",
              "ray1": "C",
              "ray2": "D",
              "label": "45°"
            }
          ],
          "segmentLabels": [
            {
              "from": "A",
              "to": "D",
              "label": "8 cm"
            },
            {
              "from": "B",
              "to": "D",
              "label": "10 cm"
            }
          ]
        },
        "caption": "AD=8cm, 대각선 BD=10cm, 각 DBC=45도인 평행사변형 ABCD",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행선 엇각을 옮겨 삼각형 넓이 공식의 2배로 계산한다.",
    "level": "중",
    "primaryMethod": "평행선 엇각으로 ∠ADB=45°를 구하고 대각선 BD로 나눈 △ABD 넓이의 2배를 계산한다.",
    "decisiveStep": "8×10×sin 45° = 40√2를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "평행사변형의 한 변, 대각선, 엇각으로부터 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_PARALLELOGRAM_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q12",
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
            "term": "평행사변형",
            "src": "stem",
            "quote": "평행사변형 $\\mathrm{ABCD}$"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "80 \\times \\frac{\\sqrt{2}}{2} = 40\\sqrt{2}",
            "evidenceType": "IMPLIED",
            "justification": "45도 사인으로 넓이 계산"
          }
        ],
        "given": [
          {
            "term": "대각선",
            "src": "stem",
            "quote": "\\overline{\\mathrm{BD}} = 10\\text{ cm}"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_RHOMBUS_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "다각형의 길이·넓이"
    ],
    "content": "그림과 같이 한 변의 길이가 $8\\text{ cm}$이고 $\\angle A = 135^\\circ$인 마름모 $\\mathrm{ABCD}$의 넓이는?",
    "choices": [
      "$16\\sqrt{2}\\text{ cm}^2$",
      "$24\\sqrt{2}\\text{ cm}^2$",
      "$32\\text{ cm}^2$",
      "$32\\sqrt{3}\\text{ cm}^2$",
      "$32\\sqrt{2}\\text{ cm}^2$"
    ],
    "answer": "⑤",
    "solution": "마름모의 네 변의 길이는 모두 $8\\text{ cm}$이고 $\\angle A = 135^\\circ$이므로 넓이는 $$8 \\times 8 \\times \\sin(180^\\circ - 135^\\circ) = 64 \\times \\frac{\\sqrt{2}}{2} = 32\\sqrt{2}\\text{ cm}^2$$ 정답은 ⑤이다.",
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
              "x": 4,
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
              "deg": 45
            }
          },
          {
            "id": "D",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": 4,
              "dy": 0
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
              "vertex": "A",
              "ray1": "B",
              "ray2": "D",
              "label": "135°"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "8 cm"
            }
          ]
        },
        "caption": "한 변의 길이가 8cm이고 한 각이 135도인 마름모 ABCD",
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
              "x": 4,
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
              "deg": 45
            }
          },
          {
            "id": "D",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": 4,
              "dy": 0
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
              "vertex": "A",
              "ray1": "B",
              "ray2": "D",
              "label": "135°"
            }
          ],
          "segmentLabels": [
            {
              "from": "B",
              "to": "C",
              "label": "8 cm"
            }
          ]
        },
        "caption": "한 변의 길이가 8cm이고 한 각이 135도인 마름모 ABCD",
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "마름모의 네 변이 같음과 둔각의 보각 사인을 이용해 넓이를 구한다.",
    "level": "하",
    "primaryMethod": "마름모의 이웃한 두 변 8, 8과 둔각 135°의 보각 45°에 평행사변형 넓이 공식을 적용한다.",
    "decisiveStep": "8×8×sin 45° = 32√2를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "한 변과 둔각이 주어진 마름모의 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_PARALLELOGRAM_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q13",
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
            "term": "삼각비",
            "src": "solution",
            "quote": "\\sin(180^\\circ - 135^\\circ)",
            "evidenceType": "IMPLIED",
            "justification": "평행사변형 넓이 공식에 보각의 사인 적용"
          }
        ],
        "given": [
          {
            "term": "마름모",
            "src": "stem",
            "quote": "마름모 $\\mathrm{ABCD}$"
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
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_BASIC_PROPS_CHECK",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "한 점에서 그은 두 접선"
    ],
    "content": "다음 중 한 원에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "원에서 가장 긴 현은 지름이다.",
      "원 위의 한 점을 지나고 그 점을 지나는 반지름에 수직인 직선은 접선이다.",
      "원 밖의 한 점에서 그 원에 그을 수 있는 접선은 무수히 많다.",
      "원의 중심에서 현에 내린 수선은 그 현을 이등분한다.",
      "원의 중심으로부터 같은 거리에 있는 두 현의 길이는 같다."
    ],
    "answer": "③",
    "solution": "원 밖의 한 점에서 그 원에 그을 수 있는 접선은 오직 $2$개뿐이다. 따라서 ③이 옳지 않다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 현과 접선의 기본 정의·성질을 바로 판별한다.",
    "level": "하",
    "primaryMethod": "원의 현과 접선에 관한 기본 성질을 대조하여 접선 개수를 잘못 서술한 보기를 고른다.",
    "decisiveStep": "원 밖의 한 점에서 그을 수 있는 접선은 2개이므로 무수히 많다는 ③이 거짓이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "한 점에서 그은 두 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "원의 현과 접선의 기본 성질 중 거짓인 문장을 찾는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q14",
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
            "term": "접선",
            "src": "solution",
            "quote": "그을 수 있는 접선은 오직 $2$개뿐이다",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "한 원에 대한"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_CHORD_LEN_10_5",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심에서 현에 내린 수선"
    ],
    "content": "그림과 같이 반지름의 길이가 $10$인 원 $O$에서 중심 $O$로부터 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{OC}} = 5$일 때, 현 $\\mathrm{AB}$의 길이 $x$는?",
    "choices": [
      "$5$",
      "$10$",
      "$5\\sqrt{3}$",
      "$10\\sqrt{3}$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{AC}} = \\sqrt{10^2 - 5^2} = \\sqrt{75} = 5\\sqrt{3}$이므로 $x = \\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{AC}} = 10\\sqrt{3}$이다. 정답은 ④이다.",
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
              "x": -3.464,
              "y": -2
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.464,
              "y": -2
            }
          },
          {
            "id": "C",
            "op": "MIDPOINT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 4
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
              "vertex": "C",
              "ray1": "O",
              "ray2": "A"
            }
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "A",
              "label": "10"
            },
            {
              "from": "O",
              "to": "C",
              "label": "5"
            }
          ]
        },
        "caption": "반지름 10, 중심에서 현 AB까지의 거리 OC=5인 원 O",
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
            "op": "SOURCE_POINT",
            "args": {
              "x": -3.464,
              "y": -2
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.464,
              "y": -2
            }
          },
          {
            "id": "C",
            "op": "MIDPOINT",
            "inputs": [
              "A",
              "B"
            ]
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 4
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
              "vertex": "C",
              "ray1": "O",
              "ray2": "A"
            }
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "A",
              "label": "10"
            },
            {
              "from": "O",
              "to": "C",
              "label": "5"
            }
          ]
        },
        "caption": "반지름 10, 중심에서 현 AB까지의 거리 OC=5인 원 O",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에서 반현을 구하고 2배한다.",
    "level": "하",
    "primaryMethod": "직각삼각형 OCA에서 피타고라스 정리로 반현 AC=5√3을 구하고 2배하여 AB를 얻는다.",
    "decisiveStep": "AC = √(10^2-5^2) = 5√3이므로 x = 10√3이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심에서 현에 내린 수선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "반지름과 중심거리로 현의 길이를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "현 $\\mathrm{AB}$의 길이 $x$는?"
          }
        ],
        "method": [
          {
            "term": "현",
            "src": "stem",
            "quote": "현 $\\mathrm{AB}$에 내린 수선"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$에서"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_CHORD_DIST_10_16",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심에서 현에 내린 수선"
    ],
    "content": "그림의 원 $O$는 반지름의 길이가 $10\\text{ cm}$이다. 현 $\\mathrm{AB}$의 길이가 $16\\text{ cm}$일 때, 원의 중심 $O$와 현 $\\mathrm{AB}$ 사이의 거리는?",
    "choices": [
      "$5\\text{ cm}$",
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$",
      "$9\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "중심 $O$에서 현 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{AM}} = 8\\text{ cm}$이다. 따라서 중심과 현 사이의 거리는 $$\\overline{\\mathrm{OM}} = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = 6\\text{ cm}$$ 정답은 ②이다.",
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
              "x": -3.2,
              "y": -2.4
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.2,
              "y": -2.4
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 4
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
            "id": "OA",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "segmentLabels": [
            {
              "from": "O",
              "to": "A",
              "label": "10 cm"
            },
            {
              "from": "A",
              "to": "B",
              "label": "16 cm"
            }
          ]
        },
        "caption": "반지름이 10cm이고 현 AB의 길이가 16cm인 원 O",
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
            "op": "SOURCE_POINT",
            "args": {
              "x": -3.2,
              "y": -2.4
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3.2,
              "y": -2.4
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 4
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
            "id": "OA",
            "op": "SEGMENT",
            "inputs": [
              "O",
              "A"
            ]
          }
        ],
        "planeMarks": {
          "segmentLabels": [
            {
              "from": "O",
              "to": "A",
              "label": "10 cm"
            },
            {
              "from": "A",
              "to": "B",
              "label": "16 cm"
            }
          ]
        },
        "caption": "반지름이 10cm이고 현 AB의 길이가 16cm인 원 O",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현을 반분한 뒤 피타고라스 정리로 중심거리를 계산한다.",
    "level": "하",
    "primaryMethod": "현 AB=16을 수선으로 이등분해 AM=8을 구하고 6-8-10 직각삼각형으로 중심거리 OM=6을 구한다.",
    "decisiveStep": "√(10^2-8^2) = 6을 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심에서 현에 내린 수선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "반지름과 현의 길이로 중심과 현 사이의 거리를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리는?"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "\\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = 6",
            "evidenceType": "IMPLIED",
            "justification": "피타고라스 정리 적용"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$는 반지름의"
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
    "conceptClusterKey": "M3_CIRCLE_TWO_TANGENTS_EQ",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "한 점에서 그은 두 접선"
    ],
    "content": "원 밖의 한 점 $\\mathrm{P}$에서 원 $O$에 그은 한 접선 $\\mathrm{PT}$의 길이가 $15$이고 반지름 $\\overline{\\mathrm{OT}} = 8$일 때, 점 $\\mathrm{P}$에서 원 $O$에 그은 다른 한 접선의 길이는?",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$20$",
      "$23$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점 $\\mathrm{P}$에서 원 $O$에 그은 두 접선의 길이는 서로 같으므로 다른 한 접선의 길이도 $15$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이 상등 성질만으로 답을 바로 구한다.",
    "level": "하",
    "primaryMethod": "원 밖의 한 점에서 원에 그은 두 접선의 길이가 같다는 정리를 바로 적용한다.",
    "decisiveStep": "두 접선의 길이가 같으므로 15이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "한 점에서 그은 두 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "원 밖의 한 점에서 그은 두 접선 길이의 상등 성질을 묻는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "접선의 길이는?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "두 접선의 길이는 서로 같으므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$에 그은"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_INSCRIBED_SEG_LEN",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "그림과 같이 $\\triangle\\mathrm{ABC}$의 내접원이 세 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$와 만나는 점을 각각 $\\mathrm{D, E, F}$라 하자. $\\overline{\\mathrm{AD}} = 4$, $\\overline{\\mathrm{DB}} = 6$, $\\overline{\\mathrm{BC}} = 11$일 때, $\\overline{\\mathrm{AC}}$의 길이 $x$는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BD}} = 6$이므로 $\\overline{\\mathrm{EC}} = 11 - 6 = 5$이다. 또한 $\\overline{\\mathrm{CF}} = \\overline{\\mathrm{CE}} = 5$, $\\overline{\\mathrm{AF}} = \\overline{\\mathrm{AD}} = 4$이므로 $$x = \\overline{\\mathrm{AC}} = 4 + 5 = 9$$ 정답은 ③이다.",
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
              "y": 4
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": -4,
              "y": 0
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
              "x": 0,
              "y": 1.65
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 1.65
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
              "from": "B",
              "to": "C",
              "label": "11"
            },
            {
              "from": "A",
              "to": "C",
              "label": "x"
            }
          ]
        },
        "caption": "삼각형 ABC의 내접원과 세 변의 접점 D, E, F",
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
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "args": {
              "x": -4,
              "y": 0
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
              "x": 0,
              "y": 1.65
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 1.65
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
              "from": "B",
              "to": "C",
              "label": "11"
            },
            {
              "from": "A",
              "to": "C",
              "label": "x"
            }
          ]
        },
        "caption": "삼각형 ABC의 내접원과 세 변의 접점 D, E, F",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 꼭짓점에서 접선 길이를 순차적으로 옮겨 변의 길이를 계산한다.",
    "level": "하",
    "primaryMethod": "내접원의 접선 길이 성질 BE=BD=6, CF=CE=5, AF=AD=4를 차례로 이용해 AC를 구한다.",
    "decisiveStep": "CE=11-6=5, AF=4로부터 AC=4+5=9를 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "삼각형 내접원의 접선 길이 상등으로 세 번째 변 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_INSCRIBED_CIRCLE_PERIMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{AC}}$의 길이 $x$는?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "내접원이 세 변"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "내접원이 세 변"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_CHORD_7_3SQRT2",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심거리와 현의 길이"
    ],
    "content": "그림과 같이 원 $O$의 중심에서 두 현 $\\mathrm{AB}$, $\\mathrm{CD}$에 내린 수선의 발을 각각 $\\mathrm{M, N}$이라 하자. $\\overline{\\mathrm{OA}} = 7\\text{ cm}$, $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}} = 3\\sqrt{2}\\text{ cm}$일 때, $\\overline{\\mathrm{CD}}$의 길이는?",
    "choices": [
      "$2\\sqrt{15}\\text{ cm}$",
      "$4\\sqrt{7}\\text{ cm}$",
      "$2\\sqrt{29}\\text{ cm}$",
      "$2\\sqrt{30}\\text{ cm}$",
      "$2\\sqrt{31}\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $\\mathrm{OMA}$에서 $$\\overline{\\mathrm{AM}} = \\sqrt{7^2 - (3\\sqrt{2})^2} = \\sqrt{49 - 18} = \\sqrt{31}\\text{ cm}$$ 따라서 $\\overline{\\mathrm{AB}} = 2\\sqrt{31}\\text{ cm}$이고, 중심으로부터 같은 거리에 있는 두 현의 길이는 같으므로 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AB}} = 2\\sqrt{31}\\text{ cm}$이다. 정답은 ⑤이다.",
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
              "r": 3.5,
              "deg": 140
            }
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3.5,
              "deg": 240
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3.5,
              "deg": 300
            }
          },
          {
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3.5,
              "deg": 40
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
              "r": 3.5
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
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "A",
              "label": "7 cm"
            }
          ]
        },
        "caption": "중심에서 같은 거리 3√2 cm에 있는 두 현 AB, CD와 반지름 7cm인 원 O",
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
              "r": 3.5,
              "deg": 140
            }
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3.5,
              "deg": 240
            }
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3.5,
              "deg": 300
            }
          },
          {
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 3.5,
              "deg": 40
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
              "r": 3.5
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
          ],
          "segmentLabels": [
            {
              "from": "O",
              "to": "A",
              "label": "7 cm"
            }
          ]
        },
        "caption": "중심에서 같은 거리 3√2 cm에 있는 두 현 AB, CD와 반지름 7cm인 원 O",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 한 현을 구한 뒤 중심거리 상등 성질로 다른 현으로 옮긴다.",
    "level": "중",
    "primaryMethod": "반지름 7과 중심거리 3√2로 현 AB=2√31을 구하고 OM=ON 조건으로 CD=AB를 얻는다.",
    "decisiveStep": "AM = √(49-18) = √31로부터 CD = 2√31을 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심거리와 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "중심거리가 같은 두 현의 성질과 피타고라스 정리로 현 길이를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q19",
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
            "term": "현",
            "src": "solution",
            "quote": "두 현의 길이는 같으므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "\\sqrt{7^2 - (3\\sqrt{2})^2}",
            "evidenceType": "IMPLIED",
            "justification": "피타고라스 정리로 반현 길이 계산"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_CHORD_70_BASE",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심거리와 현의 길이"
    ],
    "content": "그림과 같이 원 $O$의 중심에서 두 현 $\\mathrm{AB}$, $\\mathrm{AC}$에 내린 수선의 발 $\\mathrm{M, N}$에 대하여 $\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이고 $\\angle A = 70^\\circ$일 때, $\\angle B$의 크기는?",
    "choices": [
      "$45^\\circ$",
      "$50^\\circ$",
      "$52^\\circ$",
      "$55^\\circ$",
      "$60^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{ON}}$이므로 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이다. 따라서 $\\triangle\\mathrm{ABC}$는 이등변삼각형이므로 $$\\angle B = \\frac{180^\\circ - 70^\\circ}{2} = 55^\\circ$$ 정답은 ④이다.",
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
              "deg": 200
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
              "deg": 340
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
              "A",
              "C"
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
              "ray2": "A"
            }
          ],
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "B",
              "ray2": "C",
              "label": "70°"
            }
          ]
        },
        "caption": "원 O에서 중심거리가 같은 두 현 AB, AC가 이루는 이등변삼각형 ABC (각 A=70도)",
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
              "deg": 200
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
              "deg": 340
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
              "A",
              "C"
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
              "ray2": "A"
            }
          ],
          "angleArcs": [
            {
              "vertex": "A",
              "ray1": "B",
              "ray2": "C",
              "label": "70°"
            }
          ]
        },
        "caption": "원 O에서 중심거리가 같은 두 현 AB, AC가 이루는 이등변삼각형 ABC (각 A=70도)",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "OM=ON에서 AB=AC를 유도하고 이등변삼각형 밑각을 계산한다.",
    "level": "중",
    "primaryMethod": "OM=ON 조건으로 AB=AC인 이등변삼각형임을 파악하고 밑각 ∠B=(180°-70°)/2를 구한다.",
    "decisiveStep": "(180°-70°)/2 = 55°를 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심거리와 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "중심거리 상등 조건과 이등변삼각형 밑각 계산을 결합한 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "$\\angle B$의 크기는?"
          }
        ],
        "method": [
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "이등변삼각형이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "현",
            "src": "stem",
            "quote": "두 현 $\\mathrm{AB}$, $\\mathrm{AC}$"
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
    "conceptClusterKey": "M3_TRIG_ALTITUDE_AC_45_60",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "보조선 활용"
    ],
    "content": "【서술형 1】 그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\angle B = 45^\\circ$, $\\angle C = 60^\\circ$, $\\overline{\\mathrm{AB}} = 6\\sqrt{2}$이고 $\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$일 때, $\\overline{\\mathrm{AC}}$의 길이를 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "$4\\sqrt{3}$",
    "solution": "직각삼각형 $\\mathrm{ABD}$에서 $\\angle B = 45^\\circ$이므로 $$\\overline{\\mathrm{AD}} = 6\\sqrt{2}\\sin 45^\\circ = 6$$ 직각삼각형 $\\mathrm{ACD}$에서 $\\angle C = 60^\\circ$이므로 $$\\overline{\\mathrm{AC}} = \\frac{6}{\\sin 60^\\circ} = \\frac{6}{\\frac{\\sqrt{3}}{2}} = 4\\sqrt{3}$$",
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
              "label": "6√2"
            }
          ]
        },
        "caption": "AB=6√2, 각 B=45도, 각 C=60도, 수선 AD가 그려진 삼각형 ABC",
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
              "label": "6√2"
            }
          ]
        },
        "caption": "AB=6√2, 각 B=45도, 각 C=60도, 수선 AD가 그려진 삼각형 ABC",
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선이 이미 주어진 두 특수각 직각삼각형에 삼각비를 연쇄 적용한다.",
    "level": "중",
    "primaryMethod": "45도 직각삼각형 ABD에서 높이 AD=6을 구하고 60도 직각삼각형 ACD에서 빗변 AC를 계산한다.",
    "decisiveStep": "AD=6으로부터 AC = 6/sin 60° = 4√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "보조선 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_SHARED_HEIGHT",
      "why": "공통 높이 AD를 거쳐 45도와 60도 직각삼각형의 빗변을 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q21",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{AC}}$의 길이를"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "6\\sqrt{2}\\sin 45^\\circ = 6",
            "evidenceType": "IMPLIED",
            "justification": "45도와 60도 사인을 연쇄 적용함"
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
    "conceptClusterKey": "M3_TRIG_TWO_BUILDINGS_HEIGHT",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "앙각·부각"
    ],
    "content": "【서술형 2】 그림과 같이 $12\\text{ m}$ 떨어진 두 건물 $\\mathrm{A}$, $\\mathrm{B}$가 있다. $\\mathrm{A}$ 건물의 옥상에서 $\\mathrm{B}$ 건물의 꼭대기를 올려다본 각도가 $30^\\circ$이고 밑부분을 내려다본 각도가 $45^\\circ$일 때, $\\mathrm{B}$ 건물의 높이를 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "$(12 + 4\\sqrt{3})\\text{ m}$",
    "solution": "$\\mathrm{A}$ 건물의 높이는 $12\\tan 45^\\circ = 12\\text{ m}$이다. $\\mathrm{A}$ 건물 옥상에서 $\\mathrm{B}$ 건물 꼭대기까지의 높이 차는 $12\\tan 30^\\circ = 4\\sqrt{3}\\text{ m}$이다. 따라서 $\\mathrm{B}$ 건물의 높이는 $(12 + 4\\sqrt{3})\\text{ m}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mode": "PLANE_FIGURE_v1",
        "mathPlan": [
          {
            "id": "P",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
          {
            "id": "Q",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 4
            }
          },
          {
            "id": "R",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 7.464
            }
          },
          {
            "id": "S",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 0
            }
          },
          {
            "id": "T",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "PT",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "T"
            ]
          },
          {
            "id": "RS",
            "op": "SEGMENT",
            "inputs": [
              "R",
              "S"
            ]
          },
          {
            "id": "PQ",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "Q"
            ]
          },
          {
            "id": "PR",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "R"
            ]
          },
          {
            "id": "PS",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "S"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "Q",
              "ray1": "R",
              "ray2": "P"
            }
          ],
          "angleArcs": [
            {
              "vertex": "P",
              "ray1": "Q",
              "ray2": "R",
              "label": "30°"
            },
            {
              "vertex": "P",
              "ray1": "S",
              "ray2": "Q",
              "label": "45°"
            }
          ],
          "segmentLabels": [
            {
              "from": "T",
              "to": "S",
              "label": "12 m"
            }
          ]
        },
        "caption": "12m 떨어진 두 건물 사이에서 올려다본 각 30도와 내려다본 각 45도",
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
            "id": "P",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
          {
            "id": "Q",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 4
            }
          },
          {
            "id": "R",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 7.464
            }
          },
          {
            "id": "S",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 0
            }
          },
          {
            "id": "T",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 0
            }
          },
          {
            "id": "PT",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "T"
            ]
          },
          {
            "id": "RS",
            "op": "SEGMENT",
            "inputs": [
              "R",
              "S"
            ]
          },
          {
            "id": "PQ",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "Q"
            ]
          },
          {
            "id": "PR",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "R"
            ]
          },
          {
            "id": "PS",
            "op": "SEGMENT",
            "inputs": [
              "P",
              "S"
            ]
          }
        ],
        "planeMarks": {
          "rightAngles": [
            {
              "vertex": "Q",
              "ray1": "R",
              "ray2": "P"
            }
          ],
          "angleArcs": [
            {
              "vertex": "P",
              "ray1": "Q",
              "ray2": "R",
              "label": "30°"
            },
            {
              "vertex": "P",
              "ray1": "S",
              "ray2": "Q",
              "label": "45°"
            }
          ],
          "segmentLabels": [
            {
              "from": "T",
              "to": "S",
              "label": "12 m"
            }
          ]
        },
        "caption": "12m 떨어진 두 건물 사이에서 올려다본 각 30도와 내려다본 각 45도",
        "sourceQid": "Q22"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수평거리 12m에 45도와 30도 탄젠트를 각각 적용해 합산한다.",
    "level": "중",
    "primaryMethod": "내려다본 각 45°로 아래 높이 12를 구하고 올려다본 각 30°로 위 높이 4√3을 구해 더한다.",
    "decisiveStep": "12tan 45° + 12tan 30° = 12 + 4√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "앙각·부각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "앙각과 부각을 이용해 마주 본 건물의 전체 높이를 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_ELEVATION_DEPRESSION_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q22",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "높이",
            "src": "stem",
            "quote": "건물의 높이를"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "12\\tan 45^\\circ = 12",
            "evidenceType": "IMPLIED",
            "justification": "부각 45도와 앙각 30도의 탄젠트 적용"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "12\\text{ m}$ 떨어진"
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
    "conceptClusterKey": "M3_TRIG_30_AREA_SURD",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "삼각형의 높이·넓이"
    ],
    "content": "【서술형 3】 그림과 같은 $\\triangle\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\sqrt{15}$, $\\overline{\\mathrm{BC}} = 4$, $\\angle B = 30^\\circ$일 때, $\\triangle\\mathrm{ABC}$의 넓이를 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "$\\sqrt{15}$",
    "solution": "점 $\\mathrm{A}$에서 $\\overline{\\mathrm{BC}}$에 내린 수선의 길이를 $h$라 하면 $h = \\sqrt{15}\\sin 30^\\circ = \\dfrac{\\sqrt{15}}{2}$이다. 따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $$\\frac{1}{2} \\times 4 \\times \\frac{\\sqrt{15}}{2} = \\sqrt{15}$$",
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
              "x": 4,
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
              "r": 3.873,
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
              "label": "√15"
            },
            {
              "from": "B",
              "to": "C",
              "label": "4"
            }
          ]
        },
        "caption": "AB=√15, BC=4, 각 B=30도인 삼각형 ABC",
        "sourceQid": "Q23"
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
              "x": 4,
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
              "r": 3.873,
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
              "label": "√15"
            },
            {
              "from": "B",
              "to": "C",
              "label": "4"
            }
          ]
        },
        "caption": "AB=√15, BC=4, 각 B=30도인 삼각형 ABC",
        "sourceQid": "Q23"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비 넓이 공식을 한 번 적용해 계산한다.",
    "level": "하",
    "primaryMethod": "높이 h=√15 sin 30° = √15/2를 구해 삼각형 넓이 (1/2)×4×h를 계산한다.",
    "decisiveStep": "(1/2)×4×(√15/2) = √15를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 높이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": "TPL_TRIG_APPLICATION_DIRECT_MEASURE",
      "why": "두 변과 30도 끼인각으로 삼각형 넓이를 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q23",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "$\\triangle\\mathrm{ABC}$의 넓이를"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\sqrt{15}\\sin 30^\\circ",
            "evidenceType": "IMPLIED",
            "justification": "30도 사인으로 삼각형 높이를 구함"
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
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "conceptClusterKey": "M3_CIRCLE_RECT_TANGENT_DE",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "【서술형 4】 그림과 같이 원 $O$가 직사각형 $\\mathrm{ABCD}$의 세 변 $\\mathrm{AD, AB, BC}$와 접하고 $\\overline{\\mathrm{DE}}$가 원 $O$의 접선이다. $\\overline{\\mathrm{CD}} = 16\\text{ cm}$, $\\overline{\\mathrm{DE}} = 20\\text{ cm}$일 때, $\\overline{\\mathrm{BE}}$의 길이를 구하는 풀이 과정과 답을 쓰시오.",
    "choices": [],
    "answer": "$12\\text{ cm}$",
    "solution": "원 $O$의 반지름의 길이는 $\\dfrac{16}{2} = 8\\text{ cm}$이다. 직각삼각형 $\\mathrm{DCE}$에서 $$\\overline{\\mathrm{CE}} = \\sqrt{20^2 - 16^2} = \\sqrt{400 - 256} = 12\\text{ cm}$$ 원 $O$가 $\\overline{\\mathrm{AD}}, \\overline{\\mathrm{BC}}, \\overline{\\mathrm{DE}}$와 접하는 점을 각각 $\\mathrm{T, P, F}$라 하면 $\\overline{\\mathrm{AT}} = \\overline{\\mathrm{BP}} = 8\\text{ cm}$이고 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AD}} = k$라 하면 $$\\overline{\\mathrm{DF}} = \\overline{\\mathrm{DT}} = k - 8, \\quad \\overline{\\mathrm{FE}} = 20 - (k - 8) = 28 - k$$ 또한 $\\overline{\\mathrm{EP}} = \\overline{\\mathrm{BE}} - 8 = (k - 12) - 8 = k - 20$이고 $\\overline{\\mathrm{FE}} = \\overline{\\mathrm{EP}}$이므로 $$28 - k = k - 20 \\implies 2k = 48 \\implies k = 24$$ 따라서 $\\overline{\\mathrm{BE}} = 24 - 12 = 12\\text{ cm}$이다.",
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
              "y": 4
            }
          },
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
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 4
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3,
              "y": 0
            }
          },
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 2,
              "y": 2
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 2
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
              "ray1": "D",
              "ray2": "E"
            }
          ],
          "segmentLabels": [
            {
              "from": "C",
              "to": "D",
              "label": "16 cm"
            },
            {
              "from": "D",
              "to": "E",
              "label": "20 cm"
            }
          ]
        },
        "caption": "직사각형 ABCD의 세 변과 접하는 원 O 및 접선 DE",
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
            "id": "A",
            "op": "SOURCE_POINT",
            "args": {
              "x": 0,
              "y": 4
            }
          },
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
            "id": "D",
            "op": "SOURCE_POINT",
            "args": {
              "x": 6,
              "y": 4
            }
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "args": {
              "x": 3,
              "y": 0
            }
          },
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "args": {
              "x": 2,
              "y": 2
            }
          },
          {
            "id": "CIR",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "r": 2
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
              "ray1": "D",
              "ray2": "E"
            }
          ],
          "segmentLabels": [
            {
              "from": "C",
              "to": "D",
              "label": "16 cm"
            },
            {
              "from": "D",
              "to": "E",
              "label": "20 cm"
            }
          ]
        },
        "caption": "직사각형 ABCD의 세 변과 접하는 원 O 및 접선 DE",
        "sourceQid": "Q24"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 CE를 먼저 구하고 두 꼭짓점 D, E에서의 접선 길이를 미지수 k로 연결해 방정식을 푼다.",
    "level": "상",
    "primaryMethod": "직각삼각형 DCE에서 CE=12를 구하고, 접선 길이 상등 DF=DT, FE=EP로 AD=BC=k에 대한 일차방정식을 푼다.",
    "decisiveStep": "28 - k = k - 20에서 k = 24를 구해 BE = 24 - 12 = 12를 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "직사각형 내부의 접하는 원과 대각 접선에서 접선 길이 상등으로 변 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_RECTANGLE_INSCRIBED_CIRCLE_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_이수중_2학기_중간_중3_유사_Q24",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$\\overline{\\mathrm{BE}}$의 길이를"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\mathrm{DCE}$에서",
            "evidenceType": "NAMED"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "원 $O$의 접선"
          }
        ],
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $\\mathrm{ABCD}$"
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
