/* 2023학년도 풍덕중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "23_풍덕중_2학기_중간_중3_유사";
window.examDisplayTitle = "23_풍덕중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "23_풍덕중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/23_풍덕중_2학기_중간_중3_수학.js",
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
    "content": "다음 그림과 같이 각 $A$가 공통인 두 직각삼각형에서 $\\angle B=90^\\circ$, $\\overline{AB}=5$, $\\overline{BC}=12$일 때, $\\angle ACB=x$에 대하여 $\\sin x \\times \\tan x$의 값은?",
    "choices": [
      "$\\dfrac{5}{13}$",
      "$\\dfrac{25}{156}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{60}{169}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $ABC$에서 $AC = \\sqrt{5^2+12^2} = 13$이다. $\\sin x = \\dfrac{5}{13}$, $\\tan x = \\dfrac{5}{12}$이므로 $\\sin x\\times\\tan x = \\dfrac{5}{13}\\times\\dfrac{5}{12} = \\dfrac{25}{156}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠B=90°, AB=5, BC=12, ∠ACB=x인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠B=90°, AB=5, BC=12, ∠ACB=x인 직각삼각형 ABC",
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
          "B": [
            140,
            140
          ],
          "C": [
            140,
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
            "A",
            "C"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "B",
            "C"
          ]
        ],
        "labels": {
          "AB": "5",
          "BC": "12",
          "C": "x"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠B=90°, AB=5, BC=12, ∠ACB=x인 직각삼각형 ABC",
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
          "B": [
            140,
            140
          ],
          "C": [
            140,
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
            "A",
            "C"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "B",
            "C"
          ]
        ],
        "labels": {
          "AB": "5",
          "BC": "12",
          "C": "x"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "두 직각삼각형",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$\\overline{AB}=5$, $\\overline{BC}=12$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "quote": "$\\sin x \\times \\tan x$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin x\\times\\tan x = \\dfrac{5}{13}\\times\\dfrac{5}{12}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle ACB=x$",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 직각삼각형 $ABC$($\\angle C=90^\\circ, AC=3, BC=x, AB=y$)에서 $\\tan\\alpha = \\dfrac{1}{3}$일 때, $x\\times y$의 값은? (단, $\\angle B=\\alpha$)",
    "choices": [
      "$9\\sqrt{10}$",
      "$18\\sqrt{10}$",
      "$3\\sqrt{10}$",
      "$27\\sqrt{10}$",
      "$90$"
    ],
    "answer": "④",
    "solution": "$\\tan\\alpha = \\dfrac{3}{x} = \\dfrac{1}{3}$이므로 $x=9$이고, $y = \\sqrt{9^2+3^2} = \\sqrt{90} = 3\\sqrt{10}$이다. 따라서 $x\\times y = 9\\times 3\\sqrt{10} = 27\\sqrt{10}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, AC=3, BC=x, AB=y, ∠B=α인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AC=3, BC=x, AB=y, ∠B=α인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          160
        ],
        "vertices": {
          "B": [
            30,
            130
          ],
          "C": [
            210,
            130
          ],
          "A": [
            210,
            65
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
          "AC": "3",
          "BC": "x",
          "AB": "y",
          "B": "α"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AC=3, BC=x, AB=y, ∠B=α인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          160
        ],
        "vertices": {
          "B": [
            30,
            130
          ],
          "C": [
            210,
            130
          ],
          "A": [
            210,
            65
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
          "AC": "3",
          "BC": "x",
          "AB": "y",
          "B": "α"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q02",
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
            "quote": "$\\tan\\alpha = \\dfrac{1}{3}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "quote": "$x\\times y$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "곱",
            "quote": "9\\times 3\\sqrt{10} = 27\\sqrt{10}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle B=\\alpha$",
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
    "content": "예각 $A$에 대하여 $\\tan A = \\dfrac{5}{12}$일 때, $\\cos A$의 값은?",
    "choices": [
      "$\\dfrac{5}{13}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{13}{12}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$\\tan A=\\dfrac{5}{12}$이므로 빗변의 비는 $\\sqrt{5^2+12^2}=13$이다. 따라서 $\\cos A = \\dfrac{12}{13}$이다. 정답은 ③이다.",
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "예각",
            "quote": "예각 $A$",
            "src": "stem"
          },
          {
            "term": "삼각비",
            "quote": "$\\tan A = \\dfrac{5}{12}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\cos A$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\cos A = \\dfrac{12}{13}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "빗변의 비는 $\\sqrt{5^2+12^2}=13$",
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
    "content": "다음 그림과 같이 $\\angle A=90^\\circ$, $\\angle ACG=\\angle ABC$인 두 직각삼각형 $ABC$, $ACG$에서 $\\overline{AC}=12$, $\\overline{BC}=16$이고 $\\angle AGC=x$라 할 때, $\\cos x$의 값은?",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{\\sqrt{7}}{4}$",
      "$\\dfrac{3\\sqrt{7}}{7}$",
      "$\\dfrac{4\\sqrt{7}}{7}$"
    ],
    "answer": "①",
    "solution": "$\\angle ACG = \\angle ABC$이므로 $x = \\angle ACB$이다. 따라서 $\\cos x = \\cos\\angle ACB = \\dfrac{\\overline{AC}}{\\overline{BC}} = \\dfrac{12}{16} = \\dfrac{3}{4}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠A=90°, ∠ACG=∠ABC, AC=12, BC=16, ∠AGC=x",
      "plan": {
        "kind": "geometry",
        "caption": "∠A=90°, ∠ACG=∠ABC, AC=12, BC=16, ∠AGC=x",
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
          "B": [
            220,
            140
          ],
          "C": [
            40,
            45
          ],
          "G": [
            110,
            140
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
            "C",
            "G"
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
          "AC": "12",
          "BC": "16",
          "G": "x"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠A=90°, ∠ACG=∠ABC, AC=12, BC=16, ∠AGC=x",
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
          "B": [
            220,
            140
          ],
          "C": [
            40,
            45
          ],
          "G": [
            110,
            140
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
            "C",
            "G"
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
          "AC": "12",
          "BC": "16",
          "G": "x"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "두 직각삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$\\overline{AC}=12$, $\\overline{BC}=16$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\cos x$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\cos x = \\cos\\angle ACB",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle AGC=x$",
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
    "content": "$0^\\circ < x < 90^\\circ$일 때, 삼각비에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "$x$의 값이 커지면 $\\sin x$의 값도 커진다.",
      "$x$의 값이 커지면 $\\cos x$의 값은 작아진다.",
      "$x$의 값이 $0^\\circ$에 가까워지면 $\\tan x$의 값도 $0$에 가까워진다.",
      "$\\sin x$와 $\\cos x$의 값은 모두 $1$보다 작다.",
      "$\\tan x$의 값은 $1$보다 클 수 없다."
    ],
    "answer": "⑤",
    "solution": "$45^\\circ < x < 90^\\circ$일 때 $\\tan x > \\tan 45^\\circ = 1$이므로 $\\tan x$의 값은 $1$보다 클 수 있다. 따라서 옳지 않은 것은 ⑤이다.",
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "예각",
            "quote": "0^\\circ < x < 90^\\circ$일 때",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "옳지 않은 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\tan x$의 값은 $1$보다 클 수 있다",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "45^\\circ < x < 90^\\circ$일 때 $\\tan x > \\tan 45^\\circ = 1$",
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "content": "다음 그림과 같이 $\\angle A=90^\\circ$인 직각삼각형 $ABC$에서 꼭짓점 $A$에서 $\\overline{BC}$에 내린 수선의 발을 $D$, 점 $D$에서 $\\overline{AB}$에 내린 수선의 발을 $E$라 하자. $\\angle ABC=x$라 할 때, $\\sin x$의 값과 같지 않은 것은?",
    "choices": [
      "$\\dfrac{\\overline{DE}}{\\overline{BD}}$",
      "$\\dfrac{\\overline{DE}}{\\overline{AD}}$",
      "$\\dfrac{\\overline{CD}}{\\overline{AC}}$",
      "$\\dfrac{\\overline{AE}}{\\overline{AD}}$",
      "$\\dfrac{\\overline{AC}}{\\overline{BC}}$"
    ],
    "answer": "②",
    "solution": "$\\angle ABC = \\angle CAD = \\angle ADE = x$이므로 $\\sin x = \\dfrac{\\overline{DE}}{\\overline{BD}} = \\dfrac{\\overline{CD}}{\\overline{AC}} = \\dfrac{\\overline{AE}}{\\overline{AD}} = \\dfrac{\\overline{AC}}{\\overline{BC}}$이다. 반면 $\\dfrac{\\overline{DE}}{\\overline{AD}} = \\cos x$이므로 같지 않은 것은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠A=90°, AD⊥BC, DE⊥AB, ∠ABC=x인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠A=90°, AD⊥BC, DE⊥AB, ∠ABC=x인 직각삼각형 ABC",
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
            230,
            140
          ],
          "A": [
            175,
            48
          ],
          "D": [
            175,
            140
          ],
          "E": [
            125,
            80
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
            "A",
            "D"
          ],
          [
            "D",
            "E"
          ]
        ],
        "rightAngles": [
          [
            "B",
            "A",
            "C"
          ],
          [
            "A",
            "D",
            "C"
          ],
          [
            "D",
            "E",
            "A"
          ]
        ],
        "labels": {
          "B": "x"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠A=90°, AD⊥BC, DE⊥AB, ∠ABC=x인 직각삼각형 ABC",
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
            230,
            140
          ],
          "A": [
            175,
            48
          ],
          "D": [
            175,
            140
          ],
          "E": [
            125,
            80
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
            "A",
            "D"
          ],
          [
            "D",
            "E"
          ]
        ],
        "rightAngles": [
          [
            "B",
            "A",
            "C"
          ],
          [
            "A",
            "D",
            "C"
          ],
          [
            "D",
            "E",
            "A"
          ]
        ],
        "labels": {
          "B": "x"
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
      "primaryTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "수선",
            "quote": "수선의 발을 $D$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\sin x$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\dfrac{\\overline{DE}}{\\overline{AD}} = \\cos x",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle ABC=x$",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 반지름의 길이가 $3$인 사분원에서 $\\angle AOB=x$($AB \\perp OB$)일 때, 선분 $AB$의 길이를 $\\angle x$의 삼각비로 바르게 나타낸 것은?",
    "choices": [
      "$3\\cos x$",
      "$\\dfrac{1}{3}\\sin x$",
      "$3\\sin x$",
      "$3\\tan x$",
      "$\\dfrac{3}{\\sin x}$"
    ],
    "answer": "③",
    "solution": "$\\overline{OA}=3$이므로 직각삼각형 $OAB$에서 $\\sin x = \\dfrac{\\overline{AB}}{3}$, 즉 $\\overline{AB}=3\\sin x$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 3인 사분원과 수선 AB (∠AOB=x)",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 3인 사분원과 수선 AB (∠AOB=x)",
        "viewBox": [
          0,
          0,
          220,
          220
        ],
        "vertices": {
          "O": [
            40,
            180
          ],
          "B": [
            135,
            180
          ],
          "A": [
            135,
            75
          ]
        },
        "segments": [
          [
            "O",
            "B"
          ],
          [
            "A",
            "B"
          ],
          [
            "O",
            "A"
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
          ]
        ],
        "labels": {
          "OA": "3",
          "O": "x"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 3인 사분원과 수선 AB (∠AOB=x)",
        "viewBox": [
          0,
          0,
          220,
          220
        ],
        "vertices": {
          "O": [
            40,
            180
          ],
          "B": [
            135,
            180
          ],
          "A": [
            135,
            75
          ]
        },
        "segments": [
          [
            "O",
            "B"
          ],
          [
            "A",
            "B"
          ],
          [
            "O",
            "A"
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
          ]
        ],
        "labels": {
          "OA": "3",
          "O": "x"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q07",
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
            "quote": "$\\angle AOB=x$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "선분 $AB$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin x = \\dfrac{\\overline{AB}}{3}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $OAB$",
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
    "content": "$\\dfrac{\\sin 3^\\circ}{\\cos 87^\\circ} \\times \\dfrac{\\sin 4^\\circ}{\\cos 86^\\circ} \\times \\tan 42^\\circ \\times \\tan 48^\\circ$의 값은?",
    "choices": [
      "$1$",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$\\cos 87^\\circ = \\sin 3^\\circ$, $\\cos 86^\\circ = \\sin 4^\\circ$, $\\tan 48^\\circ = \\dfrac{1}{\\tan 42^\\circ}$이므로 $$ 1 \\times 1 \\times 1 = 1 $$ 따라서 정답은 ①이다.",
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각비",
            "quote": "\\dfrac{\\sin 3^\\circ}{\\cos 87^\\circ}",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "quote": "값은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "곱",
            "quote": "1 \\times 1 \\times 1 = 1",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "\\cos 87^\\circ = \\sin 3^\\circ",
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
    "content": "다음 그림과 같이 $\\overline{BC}=20$, $\\angle ABC=60^\\circ$, $\\angle ACB=45^\\circ$인 $\\triangle ABC$에서 꼭짓점 $A$에서 $\\overline{BC}$에 내린 수선의 발을 $H$라 할 때, 높이 $\\overline{AH}$의 길이는?",
    "choices": [
      "$10\\sqrt{3}$",
      "$10\\sqrt{3}+10$",
      "$10\\sqrt{3}-10$",
      "$30+10\\sqrt{3}$",
      "$30-10\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{AH}=h$라 하면 $BH=\\dfrac{h}{\\sqrt{3}}$, $HC=h$이므로 $\\dfrac{h}{\\sqrt{3}}+h = 20$이다. $$ h = \\dfrac{20\\sqrt{3}}{\\sqrt{3}+1} = 10\\sqrt{3}(\\sqrt{3}-1) = 30-10\\sqrt{3} $$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "BC=20, ∠ABC=60°, ∠ACB=45°인 △ABC와 높이 AH",
      "plan": {
        "kind": "geometry",
        "caption": "BC=20, ∠ABC=60°, ∠ACB=45°인 △ABC와 높이 AH",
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
            22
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
          "BC": "20",
          "B": "60°",
          "C": "45°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "BC=20, ∠ABC=60°, ∠ACB=45°인 △ABC와 높이 AH",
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
            22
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
          "BC": "20",
          "B": "60°",
          "C": "45°"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q09",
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
            "quote": "$\\overline{BC}=20$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "높이",
            "quote": "높이 $\\overline{AH}$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "유리화",
            "quote": "\\dfrac{20\\sqrt{3}}{\\sqrt{3}+1} = 10\\sqrt{3}(\\sqrt{3}-1)",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle ABC=60^\\circ$, $\\angle ACB=45^\\circ$",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 반지름의 길이가 $10$인 사분원의 반지름 $\\overline{OC}$와 이루는 각이 $x$인 $\\overline{OA}$, $\\overline{OD}$에 대하여 $\\tan x = \\dfrac{3}{4}$일 때, 두 직각삼각형 $OAB$, $OCD$로 만들어진 사다리꼴 $ABCD$의 넓이는?",
    "choices": [
      "$12$",
      "$24$",
      "$\\dfrac{25}{2}$",
      "$\\dfrac{27}{2}$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$OA=OC=10$이고 $\\tan x = \\dfrac{3}{4}$이므로 직각삼각형 $OAB$에서 $AB=6$, $OB=8$이고 $BC=10-8=2$이다. 직각삼각형 $OCD$에서 $CD = 10\\times\\dfrac{3}{4} = \\dfrac{15}{2}$이다. 따라서 사다리꼴 $ABCD$의 넓이는 $\\dfrac{1}{2}\\left(6+\\dfrac{15}{2}\\right)\\times 2 = \\dfrac{27}{2}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 10인 사분원 위의 직각삼각형 OAB, OCD (∠BOC=x, tan x=3/4)",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 10인 사분원 위의 직각삼각형 OAB, OCD (∠BOC=x, tan x=3/4)",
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
            152,
            180
          ],
          "A": [
            152,
            96
          ],
          "C": [
            180,
            180
          ],
          "D": [
            180,
            75
          ]
        },
        "segments": [
          [
            "O",
            "C"
          ],
          [
            "C",
            "D"
          ],
          [
            "O",
            "D"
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
            "C",
            "D"
          ]
        ],
        "labels": {
          "OC": "10",
          "O": "x"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 10인 사분원 위의 직각삼각형 OAB, OCD (∠BOC=x, tan x=3/4)",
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
            152,
            180
          ],
          "A": [
            152,
            96
          ],
          "C": [
            180,
            180
          ],
          "D": [
            180,
            75
          ]
        },
        "segments": [
          [
            "O",
            "C"
          ],
          [
            "C",
            "D"
          ],
          [
            "O",
            "D"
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
            "C",
            "D"
          ]
        ],
        "labels": {
          "OC": "10",
          "O": "x"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사분원",
            "quote": "반지름의 길이가 $10$인 사분원",
            "src": "stem"
          },
          {
            "term": "삼각비",
            "quote": "$\\tan x = \\dfrac{3}{4}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "사다리꼴 $ABCD$의 넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "차",
            "quote": "BC=10-8=2",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "quote": "두 직각삼각형 $OAB$",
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "$\\angle B=90^\\circ$, $\\overline{BC}=a$, $\\angle BCA=x$, $\\angle BAC=y$인 직각삼각형 $ABC$에서 $\\overline{AB}$, $\\overline{AC}$의 길이를 삼각비로 잘못 나타낸 것은?",
    "choices": [
      "$\\overline{AB}=a\\cos x$",
      "$\\overline{AB}=\\dfrac{a}{\\tan y}$",
      "$\\overline{AC}=\\dfrac{a}{\\cos x}$",
      "$\\overline{AC}=\\dfrac{a}{\\sin y}$",
      "$\\overline{AB}=a\\tan x$"
    ],
    "answer": "①",
    "solution": "$\\tan x = \\dfrac{\\overline{AB}}{a}$이므로 $\\overline{AB}=a\\tan x$이고, $\\cos x = \\dfrac{a}{\\overline{AC}}$이므로 $\\overline{AC}=\\dfrac{a}{\\cos x}$이다. 따라서 $\\overline{AB}=a\\cos x$라고 한 ①이 잘못되었다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠B=90°, BC=a, ∠BCA=x, ∠BAC=y인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠B=90°, BC=a, ∠BCA=x, ∠BAC=y인 직각삼각형 ABC",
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
          "B": [
            210,
            140
          ],
          "A": [
            210,
            40
          ]
        },
        "segments": [
          [
            "C",
            "B"
          ],
          [
            "B",
            "A"
          ],
          [
            "C",
            "A"
          ]
        ],
        "rightAngles": [
          [
            "C",
            "B",
            "A"
          ]
        ],
        "labels": {
          "BC": "a",
          "C": "x",
          "A": "y"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠B=90°, BC=a, ∠BCA=x, ∠BAC=y인 직각삼각형 ABC",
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
          "B": [
            210,
            140
          ],
          "A": [
            210,
            40
          ]
        },
        "segments": [
          [
            "C",
            "B"
          ],
          [
            "B",
            "A"
          ],
          [
            "C",
            "A"
          ]
        ],
        "rightAngles": [
          [
            "C",
            "B",
            "A"
          ]
        ],
        "labels": {
          "BC": "a",
          "C": "x",
          "A": "y"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q11",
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
            "quote": "$\\overline{BC}=a$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "잘못 나타낸 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\overline{AB}=a\\tan x",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle BCA=x$, $\\angle BAC=y$",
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
    "content": "다음 그림과 같이 $\\angle BAC=90^\\circ$인 직각삼각형 $ABC$에서 점 $A$로부터 $\\overline{BC}$에 내린 수선의 발을 $H$라 하자. $\\angle CAH=\\angle ABC=a$이고 $\\tan a=\\dfrac{1}{3}$, $\\overline{BC}=20$일 때, $\\triangle ABC$의 둘레의 길이는?",
    "choices": [
      "$20+6\\sqrt{10}$",
      "$20+10\\sqrt{10}$",
      "$18+8\\sqrt{10}$",
      "$24+8\\sqrt{10}$",
      "$20+8\\sqrt{10}$"
    ],
    "answer": "⑤",
    "solution": "$AH=h$라 하면 $BH=3h$, $HC=\\dfrac{h}{3}$이므로 $3h+\\dfrac{h}{3}=20 \\implies \\dfrac{10h}{3}=20 \\implies h=6$이다. 따라서 $BH=18$, $HC=2$이고 $AB = \\sqrt{6^2+18^2} = 6\\sqrt{10}$, $AC = \\sqrt{6^2+2^2} = 2\\sqrt{10}$이다. 그러므로 $\\triangle ABC$의 둘레의 길이는 $20 + 6\\sqrt{10} + 2\\sqrt{10} = 20+8\\sqrt{10}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠BAC=90°, AH⊥BC, ∠CAH=∠ABC=a, BC=20인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠BAC=90°, AH⊥BC, ∠CAH=∠ABC=a, BC=20인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          160
        ],
        "vertices": {
          "B": [
            30,
            130
          ],
          "C": [
            230,
            130
          ],
          "H": [
            210,
            130
          ],
          "A": [
            210,
            70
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
            "H"
          ]
        ],
        "rightAngles": [
          [
            "B",
            "A",
            "C"
          ],
          [
            "A",
            "H",
            "C"
          ]
        ],
        "labels": {
          "BC": "20",
          "B": "a"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠BAC=90°, AH⊥BC, ∠CAH=∠ABC=a, BC=20인 직각삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          160
        ],
        "vertices": {
          "B": [
            30,
            130
          ],
          "C": [
            230,
            130
          ],
          "H": [
            210,
            130
          ],
          "A": [
            210,
            70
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
            "H"
          ]
        ],
        "rightAngles": [
          [
            "B",
            "A",
            "C"
          ],
          [
            "A",
            "H",
            "C"
          ]
        ],
        "labels": {
          "BC": "20",
          "B": "a"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q12",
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
            "quote": "$\\tan a=\\dfrac{1}{3}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$\\triangle ABC$의 둘레의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "20 + 6\\sqrt{10} + 2\\sqrt{10}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "길이",
            "quote": "$\\overline{BC}=20$",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 $\\angle B=90^\\circ, \\angle CAB=45^\\circ$인 직각삼각형 $ABC$와 $\\angle ACD=90^\\circ, \\angle CAD=30^\\circ, \\overline{CD}=2$인 직각삼각형 $ACD$를 붙인 도형에서 $\\sin 15^\\circ$의 값을 계산한 것은?",
    "choices": [
      "$\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}$",
      "$\\dfrac{\\sqrt{6}-\\sqrt{2}}{4}$",
      "$2-\\sqrt{3}$",
      "$2+\\sqrt{3}$",
      "$\\dfrac{\\sqrt{3}-1}{2}$"
    ],
    "answer": "②",
    "solution": "$\\triangle ACD$에서 $AD=4$, $AC=2\\sqrt{3}$이고, $\\triangle ABC$에서 $AB=BC=\\sqrt{6}$이다. $D$에서 직선 $AB$에 내린 수선의 발을 $H$라 하면 $\\angle DAH = 75^\\circ$($\\angle ADH=15^\\circ$)이고, $AH = AB - \\sqrt{2} = \\sqrt{6}-\\sqrt{2}$이므로 $$ \\sin 15^\\circ = \\dfrac{AH}{AD} = \\dfrac{\\sqrt{6}-\\sqrt{2}}{4} $$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "45° 직각삼각형 ABC와 30° 직각삼각형 ACD (CD=2)로 15° 삼각비 유도",
      "plan": {
        "kind": "geometry",
        "caption": "45° 직각삼각형 ABC와 30° 직각삼각형 ACD (CD=2)로 15° 삼각비 유도",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "A": [
            50,
            180
          ],
          "B": [
            170,
            180
          ],
          "C": [
            170,
            60
          ],
          "D": [
            100,
            10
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
            "C",
            "D"
          ],
          [
            "A",
            "D"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "B",
            "C"
          ],
          [
            "A",
            "C",
            "D"
          ]
        ],
        "labels": {
          "CD": "2",
          "A": "45°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "45° 직각삼각형 ABC와 30° 직각삼각형 ACD (CD=2)로 15° 삼각비 유도",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "A": [
            50,
            180
          ],
          "B": [
            170,
            180
          ],
          "C": [
            170,
            60
          ],
          "D": [
            100,
            10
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
            "C",
            "D"
          ],
          [
            "A",
            "D"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "B",
            "C"
          ],
          [
            "A",
            "C",
            "D"
          ]
        ],
        "labels": {
          "CD": "2",
          "A": "45°"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q13",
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
            "quote": "\\overline{CD}=2",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\sin 15^\\circ$의 값",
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
            "quote": "\\angle CAB=45^\\circ",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "민호가 산의 정상을 올려다본 각도를 측정하였더니 멀리 떨어진 지점에서 $18^\\circ$였고, 산을 향해 $400,\\mathrm{m}$ 걸어가서 측정한 각도가 $37^\\circ$였다. 민호의 눈높이가 $1.8,\\mathrm{m}$일 때, 산의 높이는? (단, $\\tan 72^\\circ=3$, $\\tan 37^\\circ=0.75$로 계산한다.)",
    "choices": [
      "$240,\\mathrm{m}$",
      "$241.5,\\mathrm{m}$",
      "$241.8,\\mathrm{m}$",
      "$251.8,\\mathrm{m}$",
      "$321.8,\\mathrm{m}$"
    ],
    "answer": "③",
    "solution": "가까운 지점에서 산까지의 수평 거리를 $x,\\mathrm{m}$, 눈높이 위 산의 높이를 $h,\\mathrm{m}$라 하면 $h=0.75x=\\dfrac{3}{4}x$이다. $\\tan 18^\\circ = \\dfrac{1}{\\tan 72^\\circ} = \\dfrac{1}{3}$이므로 $h = \\dfrac{x+400}{3}$이다. $\\dfrac{3}{4}x = \\dfrac{x+400}{3} \\implies 9x = 4x+1600 \\implies x=320$, $h=240,\\mathrm{m}$이다. 따라서 산의 전체 높이는 $240 + 1.8 = 241.8,\\mathrm{m}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "400m 이동하며 측정한 산 정상의 올려본 각 18°, 37°",
      "plan": {
        "kind": "geometry",
        "caption": "400m 이동하며 측정한 산 정상의 올려본 각 18°, 37°",
        "viewBox": [
          0,
          0,
          270,
          170
        ],
        "vertices": {
          "A": [
            30,
            135
          ],
          "B": [
            130,
            135
          ],
          "H": [
            230,
            135
          ],
          "P": [
            230,
            45
          ]
        },
        "segments": [
          [
            "A",
            "H"
          ],
          [
            "H",
            "P"
          ],
          [
            "A",
            "P"
          ],
          [
            "B",
            "P"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "H",
            "P"
          ]
        ],
        "labels": {
          "AB": "400m",
          "A": "18°",
          "B": "37°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "400m 이동하며 측정한 산 정상의 올려본 각 18°, 37°",
        "viewBox": [
          0,
          0,
          270,
          170
        ],
        "vertices": {
          "A": [
            30,
            135
          ],
          "B": [
            130,
            135
          ],
          "H": [
            230,
            135
          ],
          "P": [
            230,
            45
          ]
        },
        "segments": [
          [
            "A",
            "H"
          ],
          [
            "H",
            "P"
          ],
          [
            "A",
            "P"
          ],
          [
            "B",
            "P"
          ]
        ],
        "rightAngles": [
          [
            "A",
            "H",
            "P"
          ]
        ],
        "labels": {
          "AB": "400m",
          "A": "18°",
          "B": "37°"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "quote": "$400\\,\\mathrm{m}$ 걸어가서",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "$18^\\circ$였고",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "높이",
            "quote": "산의 높이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "240 + 1.8 = 241.8",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "높이",
            "quote": "눈높이가 $1.8\\,\\mathrm{m}$",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "호수 공원을 가로지르는 다리를 만들기 위해 $B$ 지점에서 측량한 결과 $\\overline{AB}=250,\\mathrm{m}$, $\\overline{BC}=350,\\mathrm{m}$, $\\angle ABC=53^\\circ$였다. $\\overline{AC}$의 길이는? (단, $\\cos 53^\\circ=0.6$으로 계산한다.)",
    "choices": [
      "$200\\sqrt{2},\\mathrm{m}$",
      "$200,\\mathrm{m}$",
      "$250,\\mathrm{m}$",
      "$200\\sqrt{3},\\mathrm{m}$",
      "$300,\\mathrm{m}$"
    ],
    "answer": "①",
    "solution": "$A$에서 $BC$에 내린 수선의 발을 $H$라 하면 $BH = 250\\times 0.6 = 150,\\mathrm{m}$, $AH = 250\\times 0.8 = 200,\\mathrm{m}$이다. $HC = 350 - 150 = 200,\\mathrm{m}$이므로 $AC = \\sqrt{200^2+200^2} = 200\\sqrt{2},\\mathrm{m}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AB=250m, BC=350m, ∠ABC=53°인 △ABC",
      "plan": {
        "kind": "geometry",
        "caption": "AB=250m, BC=350m, ∠ABC=53°인 △ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "B": [
            35,
            140
          ],
          "C": [
            230,
            140
          ],
          "A": [
            120,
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
            "A",
            "C"
          ]
        ],
        "labels": {
          "AB": "250m",
          "BC": "350m",
          "B": "53°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "AB=250m, BC=350m, ∠ABC=53°인 △ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "B": [
            35,
            140
          ],
          "C": [
            230,
            140
          ],
          "A": [
            120,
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
            "A",
            "C"
          ]
        ],
        "labels": {
          "AB": "250m",
          "BC": "350m",
          "B": "53°"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "quote": "$\\overline{AB}=250\\,\\mathrm{m}$, $\\overline{BC}=350\\,\\mathrm{m}$",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "$\\angle ABC=53^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$\\overline{AC}$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "quote": "AC = \\sqrt{200^2+200^2} = 200\\sqrt{2}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "수선",
            "quote": "내린 수선의 발을 $H$",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 $\\overline{AB}=\\overline{AC}$, $\\overline{BC}=6$, $\\angle BAC=36^\\circ$인 이등변삼각형 $ABC$를 이용하여 $\\cos 72^\\circ$의 값을 계산한 것은?",
    "choices": [
      "$\\dfrac{1+\\sqrt{5}}{4}$",
      "$\\sqrt{2}-1$",
      "$2-\\sqrt{3}$",
      "$\\dfrac{\\sqrt{5}-1}{4}$",
      "$\\dfrac{\\sqrt{5}-1}{2}$"
    ],
    "answer": "④",
    "solution": "$AB=AC=s$라 하고 $AC$ 위에 $\\angle DBC=36^\\circ$가 되도록 점 $D$를 잡으면 $\\triangle ABC \\sim \\triangle BCD$이다. $\\dfrac{s}{6} = \\dfrac{6}{s-6} \\implies s^2 - 6s - 36 = 0 \\implies s = 3+3\\sqrt{5}$이다. $A$에서 $BC$에 내린 수선은 $BC$를 이등분하므로 $\\cos 72^\\circ = \\dfrac{3}{3+3\\sqrt{5}} = \\dfrac{1}{\\sqrt{5}+1} = \\dfrac{\\sqrt{5}-1}{4}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AB=AC, BC=6, ∠BAC=36°인 이등변삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "AB=AC, BC=6, ∠BAC=36°인 이등변삼각형 ABC",
        "viewBox": [
          0,
          0,
          200,
          220
        ],
        "vertices": {
          "A": [
            100,
            25
          ],
          "B": [
            55,
            195
          ],
          "C": [
            145,
            195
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
          ]
        ],
        "labels": {
          "BC": "6",
          "A": "36°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "AB=AC, BC=6, ∠BAC=36°인 이등변삼각형 ABC",
        "viewBox": [
          0,
          0,
          200,
          220
        ],
        "vertices": {
          "A": [
            100,
            25
          ],
          "B": [
            55,
            195
          ],
          "C": [
            145,
            195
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
          ]
        ],
        "labels": {
          "BC": "6",
          "A": "36°"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이등변삼각형",
            "quote": "이등변삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$\\overline{BC}=6$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\cos 72^\\circ$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "quote": "\\triangle ABC \\sim \\triangle BCD",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle BAC=36^\\circ$",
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
    "content": "$\\angle A : \\angle B : \\angle C = 3 : 5 : 4$, $\\overline{AB}=8$인 $\\triangle ABC$의 외접원의 반지름의 길이는?",
    "choices": [
      "$4\\sqrt{3}$",
      "$4$",
      "$\\dfrac{8\\sqrt{3}}{3}$",
      "$\\dfrac{4\\sqrt{3}}{3}$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$\\angle C = 180^\\circ \\times \\dfrac{4}{3+5+4} = 60^\\circ$이므로 외접원의 중심 $O$에 대하여 $\\angle AOB = 120^\\circ$이다. $O$에서 $AB$에 내린 수선의 발을 $M$이라 하면 $BM=4$, $\\angle BOM=60^\\circ$이므로 $$ R = \\dfrac{4}{\\sin 60^\\circ} = \\dfrac{8\\sqrt{3}}{3} $$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠A:∠B:∠C=3:5:4, AB=8인 △ABC와 외접원 O",
      "plan": {
        "kind": "geometry",
        "caption": "∠A:∠B:∠C=3:5:4, AB=8인 △ABC와 외접원 O",
        "viewBox": [
          0,
          0,
          220,
          220
        ],
        "circles": [
          {
            "center": "O",
            "radius": 80
          }
        ],
        "vertices": {
          "O": [
            110,
            110
          ],
          "A": [
            41,
            150
          ],
          "B": [
            179,
            150
          ],
          "C": [
            135,
            34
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
            "O",
            "A"
          ],
          [
            "O",
            "B"
          ]
        ],
        "labels": {
          "AB": "8"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠A:∠B:∠C=3:5:4, AB=8인 △ABC와 외접원 O",
        "viewBox": [
          0,
          0,
          220,
          220
        ],
        "circles": [
          {
            "center": "O",
            "radius": 80
          }
        ],
        "vertices": {
          "O": [
            110,
            110
          ],
          "A": [
            41,
            150
          ],
          "B": [
            179,
            150
          ],
          "C": [
            135,
            34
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
            "O",
            "A"
          ],
          [
            "O",
            "B"
          ]
        ],
        "labels": {
          "AB": "8"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q17",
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
            "quote": "$\\overline{AB}=8$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "quote": "반지름의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중심각",
            "quote": "\\angle AOB = 120^\\circ",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle A : \\angle B : \\angle C = 3 : 5 : 4$",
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
    "content": "$\\angle B=\\angle C=30^\\circ$, $\\overline{AB}=4$인 $\\triangle ABC$의 내접원의 반지름의 길이는?",
    "choices": [
      "$2\\sqrt{3}-3$",
      "$3\\sqrt{3}-4$",
      "$4\\sqrt{3}-4$",
      "$6-2\\sqrt{3}$",
      "$4\\sqrt{3}-6$"
    ],
    "answer": "⑤",
    "solution": "$AB=AC=4$이고, $A$에서 $BC$에 내린 수선의 발을 $H$라 하면 $AH=4\\sin 30^\\circ=2$, $BH=4\\cos 30^\\circ=2\\sqrt{3}$이다. $BC=4\\sqrt{3}$, $\\triangle ABC = 4\\sqrt{3}$이므로 내접원의 반지름을 $r$이라 하면 $$ \\dfrac{1}{2}r(4+4+4\\sqrt{3}) = 4\\sqrt{3} \\implies r(4+2\\sqrt{3}) = 4\\sqrt{3} \\implies r = \\dfrac{2\\sqrt{3}}{2+\\sqrt{3}} = 4\\sqrt{3}-6 $$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠B=∠C=30°, AB=4인 △ABC와 내접원",
      "plan": {
        "kind": "geometry",
        "caption": "∠B=∠C=30°, AB=4인 △ABC와 내접원",
        "viewBox": [
          0,
          0,
          260,
          150
        ],
        "vertices": {
          "B": [
            30,
            125
          ],
          "C": [
            230,
            125
          ],
          "A": [
            130,
            67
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
          "AB": "4",
          "B": "30°",
          "C": "30°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠B=∠C=30°, AB=4인 △ABC와 내접원",
        "viewBox": [
          0,
          0,
          260,
          150
        ],
        "vertices": {
          "B": [
            30,
            125
          ],
          "C": [
            230,
            125
          ],
          "A": [
            130,
            67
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
          "AB": "4",
          "B": "30°",
          "C": "30°"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q18",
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
            "quote": "$\\overline{AB}=4$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "quote": "반지름의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "유리화",
            "quote": "\\dfrac{2\\sqrt{3}}{2+\\sqrt{3}} = 4\\sqrt{3}-6",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle B=\\angle C=30^\\circ$",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "한 모서리의 길이가 $12$인 정사면체의 부피는?",
    "choices": [
      "$72\\sqrt{2}$",
      "$144\\sqrt{2}$",
      "$108\\sqrt{2}$",
      "$144\\sqrt{3}$",
      "$216\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "밑면 정삼각형의 높이는 $6\\sqrt{3}$, 넓이는 $\\dfrac{1}{2}\\times 12\\times 6\\sqrt{3}=36\\sqrt{3}$이다. 밑면 무게중심 $H$에 대하여 $BH = \\dfrac{2}{3}\\times 6\\sqrt{3}=4\\sqrt{3}$이므로 정사면체의 높이는 $AH = \\sqrt{12^2-(4\\sqrt{3})^2} = 4\\sqrt{6}$이다. 따라서 부피는 $\\dfrac{1}{3}\\times 36\\sqrt{3}\\times 4\\sqrt{6} = 144\\sqrt{2}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "한 모서리 12인 정사면체",
      "plan": {
        "kind": "geometry",
        "caption": "한 모서리 12인 정사면체",
        "viewBox": [
          0,
          0,
          260,
          240
        ],
        "vertices": {
          "A": [
            130,
            30
          ],
          "B": [
            50,
            170
          ],
          "C": [
            155,
            210
          ],
          "D": [
            220,
            155
          ],
          "H": [
            142,
            178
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
            "A",
            "D"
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
            "B",
            "D"
          ],
          [
            "A",
            "H"
          ]
        ],
        "labels": {
          "AB": "12"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "한 모서리 12인 정사면체",
        "viewBox": [
          0,
          0,
          260,
          240
        ],
        "vertices": {
          "A": [
            130,
            30
          ],
          "B": [
            50,
            170
          ],
          "C": [
            155,
            210
          ],
          "D": [
            220,
            155
          ],
          "H": [
            142,
            178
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
            "A",
            "D"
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
            "B",
            "D"
          ],
          [
            "A",
            "H"
          ]
        ],
        "labels": {
          "AB": "12"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정사면체",
            "quote": "정사면체",
            "src": "stem"
          },
          {
            "term": "높이",
            "quote": "정삼각형의 높이",
            "src": "solution"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "부피는",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "곱",
            "quote": "\\dfrac{1}{3}\\times 36\\sqrt{3}\\times 4\\sqrt{6}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "무게중심",
            "quote": "무게중심 $H$",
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
    "content": "$\\overline{AB}=\\overline{AC}=10$, $\\angle CAB=a$($a > 90^\\circ$)인 이등변삼각형 $ABC$에 대하여 $\\tan(a-90^\\circ)=\\dfrac{3}{4}$일 때, $\\cos\\dfrac{a}{2}$의 값은?",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "④",
    "solution": "$C$에서 직선 $AB$의 $A$ 쪽 연장선에 내린 수선의 발을 $H$라 하면 $\\angle CAH = 180^\\circ - a = 90^\\circ - (a-90^\\circ)$이므로 $\\tan\\angle CAH = \\dfrac{4}{3}$이다. $AC=10$이므로 $AH=6$, $CH=8$이고, $HB = 6+10 = 16$이므로 $BC = \\sqrt{16^2+8^2} = 8\\sqrt{5}$이다. $A$에서 $BC$에 내린 수선의 발을 $M$이라 하면 $BM = 4\\sqrt{5}$, $AM = \\sqrt{10^2-(4\\sqrt{5})^2} = 2\\sqrt{5}$이다. 따라서 $\\cos\\dfrac{a}{2} = \\dfrac{AM}{AB} = \\dfrac{2\\sqrt{5}}{10} = \\dfrac{\\sqrt{5}}{5}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AB=AC=10, ∠CAB=a(둔각), tan(a-90°)=3/4인 이등변삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "AB=AC=10, ∠CAB=a(둔각), tan(a-90°)=3/4인 이등변삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            100,
            120
          ],
          "B": [
            220,
            120
          ],
          "C": [
            40,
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
          "AB": "10",
          "AC": "10",
          "A": "a"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "AB=AC=10, ∠CAB=a(둔각), tan(a-90°)=3/4인 이등변삼각형 ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            100,
            120
          ],
          "B": [
            220,
            120
          ],
          "C": [
            40,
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
          "AB": "10",
          "AC": "10",
          "A": "a"
        }
      }
    },
    "difficultyBucket": 5,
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이등변삼각형",
            "quote": "이등변삼각형 $ABC$",
            "src": "stem"
          },
          {
            "term": "삼각비",
            "quote": "$\\tan(a-90^\\circ)=\\dfrac{3}{4}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\cos\\dfrac{a}{2}$의 값",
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
            "term": "길이",
            "quote": "$\\overline{AB}=\\overline{AC}=10$",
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
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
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
    "content": "[서술형 1] $90^\\circ$, $60^\\circ$, $45^\\circ$, $30^\\circ$, $0^\\circ$의 $\\sin$, $\\cos$, $\\tan$ 값을 순서대로 서술하시오.",
    "choices": [],
    "answer": "$\\sin$: $1, \\dfrac{\\sqrt{3}}{2}, \\dfrac{\\sqrt{2}}{2}, \\dfrac{1}{2}, 0$ / $\\cos$: $0, \\dfrac{1}{2}, \\dfrac{\\sqrt{2}}{2}, \\dfrac{\\sqrt{3}}{2}, 1$ / $\\tan$: 없음, $\\sqrt{3}, 1, \\dfrac{\\sqrt{3}}{3}, 0$",
    "solution": "* $\\sin 90^\\circ=1$, $\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$, $\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$, $\\sin 30^\\circ=\\dfrac{1}{2}$, $\\sin 0^\\circ=0$\n* $\\cos 90^\\circ=0$, $\\cos 60^\\circ=\\dfrac{1}{2}$, $\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$, $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$, $\\cos 0^\\circ=1$\n* $\\tan 90^\\circ$는 정할 수 없으며, $\\tan 60^\\circ=\\sqrt{3}$, $\\tan 45^\\circ=1$, $\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$, $\\tan 0^\\circ=0$",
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "각",
            "quote": "$90^\\circ$, $60^\\circ$, $45^\\circ$, $30^\\circ$, $0^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "순서대로 서술하시오",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\sin 90^\\circ=1",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "\\sin$, $\\cos$, $\\tan$ 값",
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
    "content": "[서술형 2] 다음 그림과 같이 $\\overline{AB}=4\\sqrt{5}$, $\\overline{BC}=10\\sqrt{2}$, $\\angle ABC=72^\\circ$인 $\\triangle ABC$에서 $\\overline{AC}$의 길이를 구하는 과정을 서술하시오. (단, $\\tan 18^\\circ = \\dfrac{1}{3}$)",
    "choices": [],
    "answer": "$10\\sqrt{2}$",
    "solution": "$A$에서 $BC$에 내린 수선의 발을 $H$라 하면 $\\angle BAH = 90^\\circ - 72^\\circ = 18^\\circ$이다. $\\tan 18^\\circ = \\dfrac{BH}{AH} = \\dfrac{1}{3}$이므로 $BH:AH:AB = 1:3:\\sqrt{10}$이다. $AB = 4\\sqrt{5} = 2\\sqrt{2}\\times\\sqrt{10}$이므로 $BH = 2\\sqrt{2}$, $AH = 6\\sqrt{2}$이다. $HC = 10\\sqrt{2} - 2\\sqrt{2} = 8\\sqrt{2}$이므로 직각삼각형 $AHC$에서 $AC = \\sqrt{(6\\sqrt{2})^2+(8\\sqrt{2})^2} = 10\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AB=4√5, BC=10√2, ∠ABC=72°인 △ABC",
      "plan": {
        "kind": "geometry",
        "caption": "AB=4√5, BC=10√2, ∠ABC=72°인 △ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "B": [
            35,
            140
          ],
          "C": [
            230,
            140
          ],
          "A": [
            70,
            40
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
          ]
        ],
        "labels": {
          "AB": "4√5",
          "BC": "10√2",
          "B": "72°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "AB=4√5, BC=10√2, ∠ABC=72°인 △ABC",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "B": [
            35,
            140
          ],
          "C": [
            230,
            140
          ],
          "A": [
            70,
            40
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
          ]
        ],
        "labels": {
          "AB": "4√5",
          "BC": "10√2",
          "B": "72°"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q22",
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
            "quote": "$\\overline{AB}=4\\sqrt{5}$, $\\overline{BC}=10\\sqrt{2}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$\\overline{AC}$의 길이",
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
            "quote": "$\\angle ABC=72^\\circ$",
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
    "content": "[서술형 3] 다음 그림과 같이 반지름의 길이가 $8$인 반원 $O$에서 $\\angle CBO=15^\\circ$일 때, 현 $BC$와 호 $BC$로 둘러싸인 활꼴의 넓이 $S$를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{80\\pi}{3}-16$",
    "solution": "$OB=OC=8$이므로 $\\angle BCO = \\angle CBO = 15^\\circ$, 따라서 $\\angle BOC = 150^\\circ$이다. 부채꼴 $BOC$의 넓이는 $\\pi\\times 8^2\\times\\dfrac{150^\\circ}{360^\\circ} = \\dfrac{80\\pi}{3}$이다. $\\triangle BOC$의 넓이는 $\\dfrac{1}{2}\\times 8\\times 8\\sin(180^\\circ-150^\\circ) = 32\\times\\dfrac{1}{2} = 16$이다. 따라서 활꼴의 넓이는 $S = \\dfrac{80\\pi}{3} - 16$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 8인 반원 O에서 ∠CBO=15°인 현 BC와 호 BC의 활꼴",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 8인 반원 O에서 ∠CBO=15°인 현 BC와 호 BC의 활꼴",
        "viewBox": [
          0,
          0,
          260,
          160
        ],
        "vertices": {
          "A": [
            40,
            135
          ],
          "B": [
            220,
            135
          ],
          "O": [
            130,
            135
          ],
          "C": [
            52,
            90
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
            "O",
            "C"
          ]
        ],
        "arcs": [
          {
            "center": "O",
            "radius": 90,
            "startAngle": 0,
            "endAngle": 180
          }
        ],
        "labels": {
          "OB": "8",
          "B": "15°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 8인 반원 O에서 ∠CBO=15°인 현 BC와 호 BC의 활꼴",
        "viewBox": [
          0,
          0,
          260,
          160
        ],
        "vertices": {
          "A": [
            40,
            135
          ],
          "B": [
            220,
            135
          ],
          "O": [
            130,
            135
          ],
          "C": [
            52,
            90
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
            "O",
            "C"
          ]
        ],
        "arcs": [
          {
            "center": "O",
            "radius": 90,
            "startAngle": 0,
            "endAngle": 180
          }
        ],
        "labels": {
          "OB": "8",
          "B": "15°"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "반지름",
            "quote": "반지름의 길이가 $8$",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "$\\angle CBO=15^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "활꼴",
            "quote": "활꼴의 넓이 $S$",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "차",
            "quote": "\\dfrac{80\\pi}{3} - 16",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "부채꼴",
            "quote": "부채꼴 $BOC$의 넓이",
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
    "content": "[서술형 4] 반지름의 길이가 $15,\\mathrm{m}$이고 높이가 $40\\pi,\\mathrm{m}$인 원기둥 모양의 굴뚝을 따라 바닥의 점 $A$에서 꼭대기의 점 $B$까지 한 바퀴 돌아가는 계단을 설치하려고 한다. 계단의 길이를 구하고, 계단이 지면과 이루는 각 $a$의 크기를 $\\tan 53^\\circ \\approx 1.33$을 이용하여 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$50\\pi,\\mathrm{m}$, 약 $53^\\circ$",
    "solution": "원기둥의 전개도에서 밑면의 둘레는 $2\\pi\\times 15 = 30\\pi,\\mathrm{m}$, 높이는 $40\\pi,\\mathrm{m}$이므로 계단의 길이는 $\\sqrt{(30\\pi)^2 + (40\\pi)^2} = 50\\pi,\\mathrm{m}$이다. 또 $\\tan a = \\dfrac{40\\pi}{30\\pi} = \\dfrac{4}{3} \\approx 1.33$이므로 $a \\approx 53^\\circ$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 15m, 높이 40πm인 원기둥을 한 바퀴 도는 계단",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 15m, 높이 40πm인 원기둥을 한 바퀴 도는 계단",
        "viewBox": [
          0,
          0,
          240,
          180
        ],
        "vertices": {
          "A": [
            40,
            145
          ],
          "C": [
            180,
            145
          ],
          "B": [
            180,
            35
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
          "AC": "30πm",
          "BC": "40πm",
          "A": "a"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 15m, 높이 40πm인 원기둥을 한 바퀴 도는 계단",
        "viewBox": [
          0,
          0,
          240,
          180
        ],
        "vertices": {
          "A": [
            40,
            145
          ],
          "C": [
            180,
            145
          ],
          "B": [
            180,
            35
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
          "AC": "30πm",
          "BC": "40πm",
          "A": "a"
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
      "questionUid": "23_풍덕중_2학기_중간_중3_유사_Q24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "반지름",
            "quote": "반지름의 길이가 $15\\,\\mathrm{m}$",
            "src": "stem"
          },
          {
            "term": "높이",
            "quote": "높이가 $40\\pi\\,\\mathrm{m}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "계단의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\tan a = \\dfrac{40\\pi}{30\\pi}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "이루는 각 $a$",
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
