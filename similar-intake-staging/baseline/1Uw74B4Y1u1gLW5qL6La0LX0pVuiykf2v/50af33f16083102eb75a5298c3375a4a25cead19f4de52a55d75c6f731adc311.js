/* 2023학년도 연향중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "23_연향중_2학기_중간_중3_유사";
window.examDisplayTitle = "23_연향중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "23_연향중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/23_연향중_2학기_중간_중3_수학.js",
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
    "content": "다음 직각삼각형 $ABC$($\\angle C=90^\\circ, AB=c, BC=a, AC=b$)에서 삼각비의 값으로 옳은 것은?",
    "choices": [
      "$\\sin A=\\dfrac{b}{c}$",
      "$\\sin B=\\dfrac{a}{c}$",
      "$\\cos A=\\dfrac{b}{c}$",
      "$\\cos B=\\dfrac{b}{c}$",
      "$\\tan A=\\dfrac{b}{a}$"
    ],
    "answer": "③",
    "solution": "$\\angle C=90^\\circ$이므로 빗변은 $AB=c$이고, 각 $A$에 이웃한 변은 $AC=b$이다. 따라서 $\\cos A = \\dfrac{b}{c}$이므로 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, AB=c, BC=a, AC=b인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=c, BC=a, AC=b인 직각삼각형 ABC",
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
          "AB": "c",
          "BC": "a",
          "AC": "b"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=c, BC=a, AC=b인 직각삼각형 ABC",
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
          "AB": "c",
          "BC": "a",
          "AC": "b"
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q01",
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
            "quote": "삼각비의 값",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "옳은 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\cos A = \\dfrac{b}{c}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "\\angle C=90^\\circ",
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
    "content": "예각 $A$에 대하여 $\\tan A=\\dfrac{5}{12}$일 때, $\\sin A+\\cos A$의 값은?",
    "choices": [
      "$\\dfrac{17}{13}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{12}{13}$",
      "$\\dfrac{7}{13}$",
      "$\\dfrac{19}{13}$"
    ],
    "answer": "①",
    "solution": "$\\tan A=\\dfrac{5}{12}$이므로 빗변의 비는 $\\sqrt{5^2+12^2}=13$이다. 따라서 $\\sin A=\\dfrac{5}{13}$, $\\cos A=\\dfrac{12}{13}$이므로 $\\sin A+\\cos A=\\dfrac{17}{13}$이다. 정답은 ①이다.",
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q02",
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
            "quote": "$\\tan A=\\dfrac{5}{12}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "quote": "\\sin A+\\cos A",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "\\sin A+\\cos A=\\dfrac{17}{13}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "\\sin A=\\dfrac{5}{13}",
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
    "content": "다음 그림과 같이 $\\angle ACB=90^\\circ$인 직각삼각형 $ABC$에서 $CD \\perp AB$이고 $\\overline{AD}=9$, $\\overline{DB}=16$일 때, $\\cos A$의 값은?",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "④",
    "solution": "$\\triangle ACD \\sim \\triangle CBD$이므로 $CD^2 = AD\\times DB = 9\\times 16 = 144 \\implies CD=12$이다. $AB = 9+16 = 25$, $AC = \\sqrt{9^2+12^2} = 15$이므로 $\\cos A = \\dfrac{AC}{AB} = \\dfrac{15}{25} = \\dfrac{3}{5}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠ACB=90°, CD⊥AB, AD=9, DB=16인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠ACB=90°, CD⊥AB, AD=9, DB=16인 직각삼각형 ABC",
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
          "D": [
            102,
            140
          ],
          "C": [
            102,
            44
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
          "AD": "9",
          "DB": "16"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠ACB=90°, CD⊥AB, AD=9, DB=16인 직각삼각형 ABC",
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
          "D": [
            102,
            140
          ],
          "C": [
            102,
            44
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
          "AD": "9",
          "DB": "16"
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q03",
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
            "quote": "$\\overline{AD}=9$, $\\overline{DB}=16$",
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
            "quote": "\\cos A = \\dfrac{AC}{AB}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "닮음",
            "quote": "\\triangle ACD \\sim \\triangle CBD",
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
    "content": "다음 직각삼각형 $ABC$($\\angle C=90^\\circ, BC=5, \\angle B=60^\\circ$)에서 $AC$의 길이 $x$는?",
    "choices": [
      "$5$",
      "$5\\sqrt{3}$",
      "$5\\sqrt{2}$",
      "$\\dfrac{5\\sqrt{3}}{3}$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$\\tan 60^\\circ = \\dfrac{x}{5} = \\sqrt{3}$이므로 $x = 5\\sqrt{3}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, BC=5, ∠B=60°, AC=x인 직각삼각형 ABC",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, BC=5, ∠B=60°, AC=x인 직각삼각형 ABC",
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
            150,
            140
          ],
          "A": [
            150,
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
          "BC": "5",
          "AC": "x",
          "B": "60°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, BC=5, ∠B=60°, AC=x인 직각삼각형 ABC",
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
            150,
            140
          ],
          "A": [
            150,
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
          "BC": "5",
          "AC": "x",
          "B": "60°"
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q04",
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
            "quote": "BC=5",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$AC$의 길이 $x$",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\tan 60^\\circ = \\dfrac{x}{5}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "\\angle B=60^\\circ",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3-05-TRIG_RATIO",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 중 삼각비의 값이 가장 큰 것은?",
    "choices": [
      "$\\sin 30^\\circ$",
      "$\\cos 60^\\circ$",
      "$\\cos 30^\\circ$",
      "$\\tan 30^\\circ$",
      "$\\tan 60^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\sin 30^\\circ=\\cos 60^\\circ=\\dfrac{1}{2}$, $\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$, $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$, $\\tan 60^\\circ=\\sqrt{3}$이다. 따라서 가장 큰 값은 $\\tan 60^\\circ$이므로 정답은 ⑤이다.",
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q05",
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
            "quote": "가장 큰 것은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "가장 큰 값은 $\\tan 60^\\circ$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "\\tan 60^\\circ=\\sqrt{3}",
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
    "content": "$\\sin 60^\\circ \\times \\cos 90^\\circ + \\cos 30^\\circ \\times \\sin 90^\\circ$의 값은?",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$1$",
      "$\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "$\\cos 90^\\circ=0$, $\\sin 90^\\circ=1$, $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$이므로 $$ \\dfrac{\\sqrt{3}}{2}\\times 0 + \\dfrac{\\sqrt{3}}{2}\\times 1 = \\dfrac{\\sqrt{3}}{2} $$ 정답은 ③이다.",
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각비",
            "quote": "\\sin 60^\\circ \\times \\cos 90^\\circ",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "quote": "값은",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "곱",
            "quote": "\\dfrac{\\sqrt{3}}{2}\\times 1 = \\dfrac{\\sqrt{3}}{2}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "\\cos 90^\\circ=0",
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
    "content": "아래 그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\sin 40^\\circ \\approx 0.64$, $\\cos 40^\\circ \\approx 0.77$일 때, $\\tan 40^\\circ$의 값에 가장 가까운 것은?",
    "choices": [
      "$0.83$",
      "$0.64$",
      "$0.77$",
      "$0.91$",
      "$1.20$"
    ],
    "answer": "①",
    "solution": "$\\tan 40^\\circ = \\dfrac{\\sin 40^\\circ}{\\cos 40^\\circ} \\approx \\dfrac{0.64}{0.77} \\approx 0.831$이므로 가장 가까운 것은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 1인 사분원에서 40°의 삼각비",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 1인 사분원에서 40°의 삼각비",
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
          "A": [
            180,
            180
          ],
          "B": [
            40,
            40
          ],
          "P": [
            147,
            90
          ]
        },
        "segments": [
          [
            "O",
            "A"
          ],
          [
            "O",
            "B"
          ],
          [
            "O",
            "P"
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
        "labels": {
          "O": "40°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 1인 사분원에서 40°의 삼각비",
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
          "A": [
            180,
            180
          ],
          "B": [
            40,
            40
          ],
          "P": [
            147,
            90
          ]
        },
        "segments": [
          [
            "O",
            "A"
          ],
          [
            "O",
            "B"
          ],
          [
            "O",
            "P"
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
        "labels": {
          "O": "40°"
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q07",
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
            "term": "삼각비",
            "quote": "\\tan 40^\\circ",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\tan 40^\\circ = \\dfrac{\\sin 40^\\circ}{\\cos 40^\\circ}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "삼각비",
            "quote": "$\\sin 40^\\circ \\approx 0.64$, $\\cos 40^\\circ \\approx 0.77$",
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
    "content": "다음 삼각비의 표를 이용하여 $\\cos 24^\\circ$의 값을 구하면?\n\n\n각도\n\t$\\sin$\n\t$\\cos$\n\t$\\tan$\n\t$24^\\circ$\n\t$0.4067$\n\t$0.9135$\n\t$0.4452$\n\t$25^\\circ$\n\t$0.4226$\n\t$0.9063$\n\t$0.4663$\n\t$26^\\circ$\n\t$0.4384$\n\t$0.8988$\n\t$0.4877$\n\t선지\n① $0.4067$ ② $0.4452$ ③ $0.9063$ ④ $0.9135$ ⑤ $0.8988$",
    "choices": [
      "$0.4067$",
      "$0.4452$",
      "$0.9063$",
      "$0.9135$",
      "$0.8988$"
    ],
    "answer": "④",
    "solution": "표에서 $24^\\circ$ 행과 $\\cos$ 열이 만나는 값은 $0.9135$이다. 정답은 ④이다.",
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q08",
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
            "quote": "\\cos 24^\\circ",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "만나는 값은 $0.9135$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "24^\\circ$ 행과 $\\cos$ 열",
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
    "content": "다음 그림과 같이 $\\triangle ABC$에서 $\\overline{AB}=8$, $\\overline{BC}=10$, $\\angle B=60^\\circ$이고 꼭짓점 $A$에서 $\\overline{BC}$에 내린 수선의 발을 $D$라 할 때, $\\overline{AC}$의 길이는?",
    "choices": [
      "$2\\sqrt{17}$",
      "$2\\sqrt{19}$",
      "$4\\sqrt{5}$",
      "$6\\sqrt{2}$",
      "$2\\sqrt{21}$"
    ],
    "answer": "⑤",
    "solution": "직각삼각형 $ABD$에서 $BD = 8\\cos 60^\\circ = 4$, $AD = 8\\sin 60^\\circ = 4\\sqrt{3}$이다. $DC = 10 - 4 = 6$이므로 직각삼각형 $ADC$에서 $$ AC = \\sqrt{(4\\sqrt{3})^2 + 6^2} = \\sqrt{48 + 36} = \\sqrt{84} = 2\\sqrt{21} $$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AB=8, BC=10, ∠B=60°인 △ABC와 수선 AD",
      "plan": {
        "kind": "geometry",
        "caption": "AB=8, BC=10, ∠B=60°인 △ABC와 수선 AD",
        "viewBox": [
          0,
          0,
          260,
          180
        ],
        "vertices": {
          "B": [
            35,
            145
          ],
          "D": [
            107,
            145
          ],
          "C": [
            225,
            145
          ],
          "A": [
            107,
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
          "AB": "8",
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
        "caption": "AB=8, BC=10, ∠B=60°인 △ABC와 수선 AD",
        "viewBox": [
          0,
          0,
          260,
          180
        ],
        "vertices": {
          "B": [
            35,
            145
          ],
          "D": [
            107,
            145
          ],
          "C": [
            225,
            145
          ],
          "A": [
            107,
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
          "AB": "8",
          "BC": "10",
          "B": "60°"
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q09",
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
            "quote": "$\\overline{AB}=8$, $\\overline{BC}=10$",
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
            "quote": "직각삼각형 $ADC$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle B=60^\\circ$",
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
    "content": "다음 일차함수의 그래프가 $x$축의 양의 방향과 이루는 각도가 $60^\\circ$이고 $x$절편이 $-4$일 때, 이 일차함수의 식은?",
    "choices": [
      "$y=\\sqrt{3}x-4\\sqrt{3}$",
      "$y=\\sqrt{3}x+4\\sqrt{3}$",
      "$y=\\dfrac{\\sqrt{3}}{3}x+4\\sqrt{3}$",
      "$y=\\dfrac{\\sqrt{3}}{3}x+\\dfrac{4\\sqrt{3}}{3}$",
      "$y=-\\sqrt{3}x+4\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "기울기는 $\\tan 60^\\circ = \\sqrt{3}$이고 $x$절편이 $-4$이므로 $$ y = \\sqrt{3}(x+4) = \\sqrt{3}x + 4\\sqrt{3} $$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "x절편이 -4이고 x축 양의 방향과 60°를 이루는 직선",
      "plan": {
        "kind": "geometry",
        "caption": "x절편이 -4이고 x축 양의 방향과 60°를 이루는 직선",
        "viewBox": [
          0,
          0,
          220,
          200
        ],
        "vertices": {
          "O": [
            130,
            140
          ],
          "A": [
            60,
            140
          ],
          "B": [
            130,
            40
          ]
        },
        "segments": [
          [
            "A",
            "O"
          ],
          [
            "O",
            "B"
          ],
          [
            "A",
            "B"
          ]
        ],
        "labels": {
          "A": "-4"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "x절편이 -4이고 x축 양의 방향과 60°를 이루는 직선",
        "viewBox": [
          0,
          0,
          220,
          200
        ],
        "vertices": {
          "O": [
            130,
            140
          ],
          "A": [
            60,
            140
          ],
          "B": [
            130,
            40
          ]
        },
        "segments": [
          [
            "A",
            "O"
          ],
          [
            "O",
            "B"
          ],
          [
            "A",
            "B"
          ]
        ],
        "labels": {
          "A": "-4"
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일차함수",
            "quote": "일차함수의 그래프",
            "src": "stem"
          },
          {
            "term": "절편",
            "quote": "$x$절편이 $-4$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "일차함수",
            "quote": "일차함수의 식",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "\\tan 60^\\circ = \\sqrt{3}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "각도가 $60^\\circ$",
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 $\\overline{AB}=5,\\mathrm{cm}$, $\\overline{AC}=4,\\mathrm{cm}$, $\\angle BAC=120^\\circ$인 $\\triangle ABC$의 넓이는?",
    "choices": [
      "$5\\sqrt{3},\\mathrm{cm}^2$",
      "$5,\\mathrm{cm}^2$",
      "$\\dfrac{5\\sqrt{3}}{2},\\mathrm{cm}^2$",
      "$10,\\mathrm{cm}^2$",
      "$10\\sqrt{3},\\mathrm{cm}^2$"
    ],
    "answer": "①",
    "solution": "$\\triangle ABC$의 넓이는 $\\dfrac{1}{2}\\times 5\\times 4\\times\\sin(180^\\circ-120^\\circ) = 10\\times\\dfrac{\\sqrt{3}}{2} = 5\\sqrt{3},\\mathrm{cm}^2$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "AB=5cm, AC=4cm, ∠BAC=120°인 △ABC",
      "plan": {
        "kind": "geometry",
        "caption": "AB=5cm, AC=4cm, ∠BAC=120°인 △ABC",
        "viewBox": [
          0,
          0,
          250,
          170
        ],
        "vertices": {
          "A": [
            90,
            135
          ],
          "B": [
            210,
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
          "AB": "5cm",
          "AC": "4cm",
          "A": "120°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "AB=5cm, AC=4cm, ∠BAC=120°인 △ABC",
        "viewBox": [
          0,
          0,
          250,
          170
        ],
        "vertices": {
          "A": [
            90,
            135
          ],
          "B": [
            210,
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
          "AB": "5cm",
          "AC": "4cm",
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q11",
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
            "quote": "$\\overline{AB}=5\\,\\mathrm{cm}$, $\\overline{AC}=4\\,\\mathrm{cm}$",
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
            "quote": "$\\angle BAC=120^\\circ$",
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
    "content": "다음 그림과 같이 $20,\\mathrm{m}$ 떨어진 두 지점 $A$, $B$에서 건물의 꼭대기를 올려본각의 크기가 각각 $30^\\circ$, $45^\\circ$일 때, 이 건물의 높이는?",
    "choices": [
      "$10\\sqrt{3},\\mathrm{m}$",
      "$(10\\sqrt{3}-10),\\mathrm{m}$",
      "$(10+10\\sqrt{3}),\\mathrm{m}$",
      "$20\\sqrt{3},\\mathrm{m}$",
      "$(20+20\\sqrt{3}),\\mathrm{m}$"
    ],
    "answer": "③",
    "solution": "건물의 발을 $C$, 높이를 $h,\\mathrm{m}$라 하고 $BC=x$라 하면 $\\tan 45^\\circ = \\dfrac{h}{x} = 1$이므로 $x=h$이다. $\\tan 30^\\circ = \\dfrac{h}{h+20} = \\dfrac{1}{\\sqrt{3}}$이므로 $\\sqrt{3}h = h + 20$, 즉 $h = \\dfrac{20}{\\sqrt{3}-1} = (10+10\\sqrt{3}),\\mathrm{m}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "20m 떨어진 두 지점 A, B에서 건물 꼭대기 D를 올려본 각 30°, 45°",
      "plan": {
        "kind": "geometry",
        "caption": "20m 떨어진 두 지점 A, B에서 건물 꼭대기 D를 올려본 각 30°, 45°",
        "viewBox": [
          0,
          0,
          270,
          180
        ],
        "vertices": {
          "A": [
            30,
            145
          ],
          "B": [
            135,
            145
          ],
          "C": [
            230,
            145
          ],
          "D": [
            230,
            50
          ]
        },
        "segments": [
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
            "D"
          ]
        ],
        "labels": {
          "AB": "20m",
          "A": "30°",
          "B": "45°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "20m 떨어진 두 지점 A, B에서 건물 꼭대기 D를 올려본 각 30°, 45°",
        "viewBox": [
          0,
          0,
          270,
          180
        ],
        "vertices": {
          "A": [
            30,
            145
          ],
          "B": [
            135,
            145
          ],
          "C": [
            230,
            145
          ],
          "D": [
            230,
            50
          ]
        },
        "segments": [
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
            "D"
          ]
        ],
        "labels": {
          "AB": "20m",
          "A": "30°",
          "B": "45°"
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거리",
            "quote": "$20\\,\\mathrm{m}$ 떨어진",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "각각 $30^\\circ$, $45^\\circ$",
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
            "term": "유리화",
            "quote": "\\dfrac{20}{\\sqrt{3}-1} = (10+10\\sqrt{3})",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "높이",
            "quote": "높이를 $h\\,\\mathrm{m}$",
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 사각형 $ABCD$의 두 대각선의 길이가 각각 $6,\\mathrm{cm}$, $7,\\mathrm{cm}$이고 두 대각선이 이루는 각의 크기가 $60^\\circ$일 때, 사각형 $ABCD$의 넓이는?",
    "choices": [
      "$21,\\mathrm{cm}^2$",
      "$\\dfrac{21\\sqrt{2}}{2},\\mathrm{cm}^2$",
      "$21\\sqrt{3},\\mathrm{cm}^2$",
      "$\\dfrac{21\\sqrt{3}}{2},\\mathrm{cm}^2$",
      "$42\\sqrt{3},\\mathrm{cm}^2$"
    ],
    "answer": "④",
    "solution": "사각형 $ABCD$의 넓이는 $\\dfrac{1}{2}\\times 6\\times 7\\times\\sin 60^\\circ = 21\\times\\dfrac{\\sqrt{3}}{2} = \\dfrac{21\\sqrt{3}}{2},\\mathrm{cm}^2$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "대각선 길이 6cm, 7cm, 이루는 각 60°인 사각형 ABCD",
      "plan": {
        "kind": "geometry",
        "caption": "대각선 길이 6cm, 7cm, 이루는 각 60°인 사각형 ABCD",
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
        ]
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "대각선 길이 6cm, 7cm, 이루는 각 60°인 사각형 ABCD",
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q13",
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
            "quote": "각각 $6\\,\\mathrm{cm}$, $7\\,\\mathrm{cm}$",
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "content": "다음 그림과 같이 밑면이 한 변의 길이가 $6,\\mathrm{cm}$인 정사각형 $ABCD$이고 $\\angle OAH=60^\\circ$인 정사각뿔 $O-ABCD$의 부피는? (단, $H$는 꼭짓점 $O$에서 밑면에 내린 수선의 발이다.)",
    "choices": [
      "$18\\sqrt{6},\\mathrm{cm}^3$",
      "$36\\sqrt{6},\\mathrm{cm}^3$",
      "$36\\sqrt{3},\\mathrm{cm}^3$",
      "$54\\sqrt{2},\\mathrm{cm}^3$",
      "$72\\sqrt{6},\\mathrm{cm}^3$"
    ],
    "answer": "②",
    "solution": "밑면 정사각형의 대각선의 길이는 $6\\sqrt{2},\\mathrm{cm}$이므로 $AH = 3\\sqrt{2},\\mathrm{cm}$이다. 직각삼각형 $OAH$에서 $OH = 3\\sqrt{2}\\tan 60^\\circ = 3\\sqrt{6},\\mathrm{cm}$이다. 따라서 정사각뿔의 부피는 $\\dfrac{1}{3}\\times 6^2\\times 3\\sqrt{6} = 36\\sqrt{6},\\mathrm{cm}^3$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "밑면 한 변 6cm, ∠OAH=60°인 정사각뿔 O-ABCD",
      "plan": {
        "kind": "geometry",
        "caption": "밑면 한 변 6cm, ∠OAH=60°인 정사각뿔 O-ABCD",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "O": [
            120,
            30
          ],
          "A": [
            45,
            175
          ],
          "B": [
            145,
            175
          ],
          "C": [
            195,
            130
          ],
          "D": [
            95,
            130
          ],
          "H": [
            120,
            152.5
          ]
        },
        "segments": [
          [
            "O",
            "A"
          ],
          [
            "O",
            "B"
          ],
          [
            "O",
            "C"
          ],
          [
            "O",
            "D"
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
            "O",
            "H"
          ],
          [
            "A",
            "H"
          ]
        ],
        "rightAngles": [
          [
            "O",
            "H",
            "A"
          ]
        ],
        "labels": {
          "AB": "6cm",
          "A": "60°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "밑면 한 변 6cm, ∠OAH=60°인 정사각뿔 O-ABCD",
        "viewBox": [
          0,
          0,
          240,
          220
        ],
        "vertices": {
          "O": [
            120,
            30
          ],
          "A": [
            45,
            175
          ],
          "B": [
            145,
            175
          ],
          "C": [
            195,
            130
          ],
          "D": [
            95,
            130
          ],
          "H": [
            120,
            152.5
          ]
        },
        "segments": [
          [
            "O",
            "A"
          ],
          [
            "O",
            "B"
          ],
          [
            "O",
            "C"
          ],
          [
            "O",
            "D"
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
            "O",
            "H"
          ],
          [
            "A",
            "H"
          ]
        ],
        "rightAngles": [
          [
            "O",
            "H",
            "A"
          ]
        ],
        "labels": {
          "AB": "6cm",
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q14",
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
            "quote": "$\\angle OAH=60^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "정사각뿔 $O-ABCD$의 부피",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼각비",
            "quote": "3\\sqrt{2}\\tan 60^\\circ",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "수선",
            "quote": "내린 수선의 발",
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3-06-CIRCLE_LINE",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림의 원 $O$에서 $\\overline{AB}=12$, $\\overline{AB}\\perp\\overline{OM}$, $\\overline{CD}\\perp\\overline{ON}$이고 $\\overline{ON}=\\overline{OM}=6$일 때, 반지름의 길이 $x$($\\overline{OA}$)의 값은?",
    "choices": [
      "$6$",
      "$4\\sqrt{3}$",
      "$8$",
      "$6\\sqrt{3}$",
      "$6\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "$M$은 현 $AB$의 중점이므로 $AM=6$이다. 직각삼각형 $OMA$에서 $x = OA = \\sqrt{6^2+6^2} = 6\\sqrt{2}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "원 O에서 AB=12, OM=ON=6, OA=x",
      "plan": {
        "kind": "geometry",
        "caption": "원 O에서 AB=12, OM=ON=6, OA=x",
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
          "M": [
            110,
            166
          ],
          "A": [
            54,
            166
          ],
          "B": [
            166,
            166
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "O",
            "M"
          ],
          [
            "O",
            "A"
          ]
        ],
        "rightAngles": [
          [
            "O",
            "M",
            "A"
          ]
        ],
        "labels": {
          "AB": "12",
          "OM": "6",
          "OA": "x"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "원 O에서 AB=12, OM=ON=6, OA=x",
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
          "M": [
            110,
            166
          ],
          "A": [
            54,
            166
          ],
          "B": [
            166,
            166
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "O",
            "M"
          ],
          [
            "O",
            "A"
          ]
        ],
        "rightAngles": [
          [
            "O",
            "M",
            "A"
          ]
        ],
        "labels": {
          "AB": "12",
          "OM": "6",
          "OA": "x"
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
      "primaryTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원",
            "quote": "원 $O$",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$\\overline{AB}=12$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "quote": "반지름의 길이 $x$",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $OMA$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "수선",
            "quote": "\\overline{AB}\\perp\\overline{OM}",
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "M3-06-CIRCLE_PROPERTY",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림에서 원 $O$는 $\\triangle ABC$의 내접원이고 세 점 $D$, $E$, $F$는 각각 변 $AB$, $BC$, $CA$와의 접점이다. $\\overline{AB}=8,\\mathrm{cm}$, $\\overline{AC}=7,\\mathrm{cm}$, $\\overline{AD}=3,\\mathrm{cm}$일 때, $\\overline{BC}$의 길이는?",
    "choices": [
      "$9,\\mathrm{cm}$",
      "$7,\\mathrm{cm}$",
      "$8,\\mathrm{cm}$",
      "$10,\\mathrm{cm}$",
      "$11,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "$AF = AD = 3,\\mathrm{cm}$이므로 $BD = 8-3 = 5,\\mathrm{cm}$, $CF = 7-3 = 4,\\mathrm{cm}$이다. 따라서 $BE = BD = 5,\\mathrm{cm}$, $CE = CF = 4,\\mathrm{cm}$이므로 $\\overline{BC} = 5 + 4 = 9,\\mathrm{cm}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "△ABC의 내접원 O (AB=8cm, AC=7cm, AD=3cm)",
      "plan": {
        "kind": "geometry",
        "caption": "△ABC의 내접원 O (AB=8cm, AC=7cm, AD=3cm)",
        "viewBox": [
          0,
          0,
          240,
          200
        ],
        "circles": [
          {
            "center": "O",
            "radius": 45
          }
        ],
        "vertices": {
          "O": [
            120,
            125
          ],
          "A": [
            110,
            35
          ],
          "B": [
            40,
            170
          ],
          "C": [
            205,
            170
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
          "AB": "8cm",
          "AC": "7cm",
          "AD": "3cm"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "△ABC의 내접원 O (AB=8cm, AC=7cm, AD=3cm)",
        "viewBox": [
          0,
          0,
          240,
          200
        ],
        "circles": [
          {
            "center": "O",
            "radius": 45
          }
        ],
        "vertices": {
          "O": [
            120,
            125
          ],
          "A": [
            110,
            35
          ],
          "B": [
            40,
            170
          ],
          "C": [
            205,
            170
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
          "AB": "8cm",
          "AC": "7cm",
          "AD": "3cm"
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
      "primaryTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접점",
            "quote": "접점이다",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$\\overline{AB}=8\\,\\mathrm{cm}$, $\\overline{AC}=7\\,\\mathrm{cm}$, $\\overline{AD}=3\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$\\overline{BC}$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "차",
            "quote": "8-3 = 5",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "합",
            "quote": "\\overline{BC} = 5 + 4 = 9\\,\\mathrm{cm}",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3-06-CIRCLE_LINE",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림과 같이 반지름의 길이가 $8$인 원 $O$의 원주 위의 한 점이 원의 중심 $O$에 겹쳐지도록 현 $AB$를 접는 선으로 하여 접었을 때, $\\overline{AB}$의 길이는?",
    "choices": [
      "$4\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$8\\sqrt{3}$",
      "$10\\sqrt{3}$",
      "$12\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "중심 $O$에서 현 $AB$까지의 거리는 반지름의 절반인 $4$이다. 현의 절반의 길이는 $\\sqrt{8^2 - 4^2} = 4\\sqrt{3}$이므로 $\\overline{AB} = 8\\sqrt{3}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 8인 원 O의 원주 위의 점이 중심 O에 겹치도록 접은 현 AB",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 8인 원 O의 원주 위의 점이 중심 O에 겹치도록 접은 현 AB",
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
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 8인 원 O의 원주 위의 점이 중심 O에 겹치도록 접은 현 AB",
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
          ]
        },
        "segments": [
          [
            "A",
            "B"
          ]
        ]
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
      "primaryTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "반지름",
            "quote": "반지름의 길이가 $8$",
            "src": "stem"
          },
          {
            "term": "현",
            "quote": "현 $AB$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$\\overline{AB}$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "quote": "반지름의 절반인 $4$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "중심 $O$에서 현 $AB$까지의 거리",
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
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3-06-CIRCLE_LINE",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림의 원 $O$에서 $\\overline{AB}\\perp\\overline{ON}$, $\\overline{AC}\\perp\\overline{OM}$이고 $\\overline{OM}=\\overline{ON}$이다. $\\angle C=62^\\circ$일 때, $\\angle MON$의 크기는?",
    "choices": [
      "$118^\\circ$",
      "$124^\\circ$",
      "$120^\\circ$",
      "$128^\\circ$",
      "$132^\\circ$"
    ],
    "answer": "②",
    "solution": "중심에서 두 현까지의 거리가 같으므로 $AB=AC$이고 $\\angle B=\\angle C=62^\\circ$, $\\angle A = 180^\\circ - 124^\\circ = 56^\\circ$이다. 사각형 $AMON$에서 $\\angle MON = 360^\\circ - 90^\\circ - 90^\\circ - 56^\\circ = 124^\\circ$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "원 O에서 OM=ON, ∠C=62°일 때 ∠MON",
      "plan": {
        "kind": "geometry",
        "caption": "원 O에서 OM=ON, ∠C=62°일 때 ∠MON",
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
            110,
            30
          ],
          "B": [
            50,
            163
          ],
          "C": [
            170,
            163
          ],
          "N": [
            80,
            96.5
          ],
          "M": [
            140,
            96.5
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
            "O",
            "M"
          ],
          [
            "O",
            "N"
          ]
        ],
        "rightAngles": [
          [
            "O",
            "N",
            "A"
          ],
          [
            "O",
            "M",
            "A"
          ]
        ],
        "labels": {
          "C": "62°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "원 O에서 OM=ON, ∠C=62°일 때 ∠MON",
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
            110,
            30
          ],
          "B": [
            50,
            163
          ],
          "C": [
            170,
            163
          ],
          "N": [
            80,
            96.5
          ],
          "M": [
            140,
            96.5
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
            "O",
            "M"
          ],
          [
            "O",
            "N"
          ]
        ],
        "rightAngles": [
          [
            "O",
            "N",
            "A"
          ],
          [
            "O",
            "M",
            "A"
          ]
        ],
        "labels": {
          "C": "62°"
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
      "primaryTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원",
            "quote": "원 $O$",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "$\\angle C=62^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "각",
            "quote": "$\\angle MON$의 크기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "사각형",
            "quote": "사각형 $AMON$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "두 현까지의 거리가 같으므로",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "M3-06-CIRCLE_PROPERTY",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림에서 원 $I$는 직각삼각형 $ABC$($\\angle C=90^\\circ$)의 내접원이고 $\\overline{AB}=15,\\mathrm{cm}$, $\\overline{BC}=12,\\mathrm{cm}$일 때, 원 $I$의 넓이는?",
    "choices": [
      "$3\\pi,\\mathrm{cm}^2$",
      "$4\\pi,\\mathrm{cm}^2$",
      "$6\\pi,\\mathrm{cm}^2$",
      "$9\\pi,\\mathrm{cm}^2$",
      "$12\\pi,\\mathrm{cm}^2$"
    ],
    "answer": "④",
    "solution": "$AC = \\sqrt{15^2 - 12^2} = 9,\\mathrm{cm}$이고 $\\triangle ABC$의 넓이는 $\\dfrac{1}{2}\\times 9\\times 12 = 54,\\mathrm{cm}^2$이다. 내접원의 반지름을 $r,\\mathrm{cm}$라 하면 $\\dfrac{1}{2}r(9+12+15) = 54 \\implies 18r = 54 \\implies r = 3,\\mathrm{cm}$이다. 따라서 원 $I$의 넓이는 $\\pi\\times 3^2 = 9\\pi,\\mathrm{cm}^2$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "∠C=90°, AB=15cm, BC=12cm인 직각삼각형 ABC의 내접원 I",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=15cm, BC=12cm인 직각삼각형 ABC의 내접원 I",
        "viewBox": [
          0,
          0,
          240,
          190
        ],
        "circles": [
          {
            "center": "I",
            "radius": 36
          }
        ],
        "vertices": {
          "C": [
            45,
            155
          ],
          "B": [
            189,
            155
          ],
          "A": [
            45,
            47
          ],
          "I": [
            81,
            119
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
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ]
        ],
        "labels": {
          "AB": "15cm",
          "BC": "12cm"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "∠C=90°, AB=15cm, BC=12cm인 직각삼각형 ABC의 내접원 I",
        "viewBox": [
          0,
          0,
          240,
          190
        ],
        "circles": [
          {
            "center": "I",
            "radius": 36
          }
        ],
        "vertices": {
          "C": [
            45,
            155
          ],
          "B": [
            189,
            155
          ],
          "A": [
            45,
            47
          ],
          "I": [
            81,
            119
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
        "rightAngles": [
          [
            "A",
            "C",
            "B"
          ]
        ],
        "labels": {
          "AB": "15cm",
          "BC": "12cm"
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
      "primaryTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q19",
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
            "quote": "$\\overline{AB}=15\\,\\mathrm{cm}$, $\\overline{BC}=12\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "원 $I$의 넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "quote": "넓이는 $\\dfrac{1}{2}\\times 9\\times 12 = 54\\,\\mathrm{cm}^2$",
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "M3-06-CIRCLE_PROPERTY",
    "category": "중3 수학",
    "tags": [],
    "content": "다음 그림에서 $\\overline{AD}$, $\\overline{CD}$, $\\overline{BC}$는 지름이 $AB$인 반원 $O$의 접선이고 세 점 $A$, $E$, $B$는 접점이다. $\\overline{AD}=9,\\mathrm{cm}$, $\\overline{CD}=15,\\mathrm{cm}$일 때, $\\overline{AB}$의 길이는?",
    "choices": [
      "$6\\sqrt{2},\\mathrm{cm}$",
      "$6\\sqrt{3},\\mathrm{cm}$",
      "$12,\\mathrm{cm}$",
      "$6\\sqrt{5},\\mathrm{cm}$",
      "$6\\sqrt{6},\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "$DE = DA = 9,\\mathrm{cm}$이므로 $CE = 15 - 9 = 6,\\mathrm{cm}$이고 $CB = CE = 6,\\mathrm{cm}$이다. 두 수직변의 길이 차는 $9 - 6 = 3,\\mathrm{cm}$이므로 피타고라스 정리에 의해 $$ AB = \\sqrt{15^2 - 3^2} = \\sqrt{216} = 6\\sqrt{6},\\mathrm{cm} $$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "지름 AB인 반원 O의 접선 AD=9cm, CD=15cm, BC",
      "plan": {
        "kind": "geometry",
        "caption": "지름 AB인 반원 O의 접선 AD=9cm, CD=15cm, BC",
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
          "B": [
            220,
            155
          ],
          "O": [
            130,
            155
          ],
          "D": [
            40,
            50
          ],
          "C": [
            220,
            85
          ]
        },
        "segments": [
          [
            "A",
            "B"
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
            "D",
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
        "rightAngles": [
          [
            "D",
            "A",
            "B"
          ],
          [
            "C",
            "B",
            "A"
          ]
        ],
        "labels": {
          "AD": "9cm",
          "CD": "15cm"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "지름 AB인 반원 O의 접선 AD=9cm, CD=15cm, BC",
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
          "B": [
            220,
            155
          ],
          "O": [
            130,
            155
          ],
          "D": [
            40,
            50
          ],
          "C": [
            220,
            85
          ]
        },
        "segments": [
          [
            "A",
            "B"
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
            "D",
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
        "rightAngles": [
          [
            "D",
            "A",
            "B"
          ],
          [
            "C",
            "B",
            "A"
          ]
        ],
        "labels": {
          "AD": "9cm",
          "CD": "15cm"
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
      "primaryTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "quote": "반원 $O$의 접선",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$\\overline{AD}=9\\,\\mathrm{cm}$, $\\overline{CD}=15\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$\\overline{AB}$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "차",
            "quote": "길이 차는 $9 - 6 = 3\\,\\mathrm{cm}$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "지름",
            "quote": "지름이 $AB$인 반원",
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
    "content": "[서술형 1] 다음 그림에서 민수가 연을 올려본각의 크기는 $37^\\circ$이고, 민수의 손에서 연까지의 거리는 $40,\\mathrm{m}$이다. 지면에서 민수의 손까지의 높이가 $1.5,\\mathrm{m}$일 때, 지면에서 연까지의 높이는 몇 $\\mathrm{m}$인지 구하고 그 과정을 서술하시오. (단, $\\sin 37^\\circ=0.60$, $\\cos 37^\\circ=0.80$, $\\tan 37^\\circ=0.75$로 계산한다.)",
    "choices": [],
    "answer": "$25.5,\\mathrm{m}$",
    "solution": "손높이에서 연까지의 수직 높이는 $40\\sin 37^\\circ = 40\\times 0.60 = 24,\\mathrm{m}$이다. 지면에서 손까지의 높이 $1.5,\\mathrm{m}$를 더하면 $24 + 1.5 = 25.5,\\mathrm{m}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "올려본 각 37°, 연줄 거리 40m, 손 높이 1.5m",
      "plan": {
        "kind": "geometry",
        "caption": "올려본 각 37°, 연줄 거리 40m, 손 높이 1.5m",
        "viewBox": [
          0,
          0,
          260,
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
          "K": [
            210,
            35
          ]
        },
        "segments": [
          [
            "P",
            "Q"
          ],
          [
            "Q",
            "K"
          ],
          [
            "P",
            "K"
          ]
        ],
        "rightAngles": [
          [
            "P",
            "Q",
            "K"
          ]
        ],
        "labels": {
          "PK": "40m",
          "P": "37°"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "올려본 각 37°, 연줄 거리 40m, 손 높이 1.5m",
        "viewBox": [
          0,
          0,
          260,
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
          "K": [
            210,
            35
          ]
        },
        "segments": [
          [
            "P",
            "Q"
          ],
          [
            "Q",
            "K"
          ],
          [
            "P",
            "K"
          ]
        ],
        "rightAngles": [
          [
            "P",
            "Q",
            "K"
          ]
        ],
        "labels": {
          "PK": "40m",
          "P": "37°"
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "거리",
            "quote": "거리는 $40\\,\\mathrm{m}$",
            "src": "stem"
          },
          {
            "term": "각",
            "quote": "크기는 $37^\\circ$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "높이",
            "quote": "연까지의 높이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "24 + 1.5 = 25.5",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "높이",
            "quote": "높이가 $1.5\\,\\mathrm{m}$",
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3-05-TRIG_RATIO_APPLICATION",
    "category": "중3 수학",
    "tags": [],
    "content": "[서술형 2] 다음 그림과 같이 세로의 길이가 $6,\\mathrm{cm}$인 직사각형 모양의 종이를 $\\overline{AC}$를 접는 선으로 하여 접었더니 $\\overline{AC}=10,\\mathrm{cm}$이었다. $\\angle ABD=a$라 할 때, $\\sin a$의 값을 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{24}{25}$",
    "solution": "$\\triangle ABC$는 $AB=BC=x$인 이등변삼각형이다. $A$에서 아래쪽 변에 내린 수선의 발을 $H$라 하면 $AH=6$, $AC=10$이므로 $HC=\\sqrt{10^2-6^2}=8,\\mathrm{cm}$이다. $BH=8-x$이므로 직각삼각형 $ABH$에서 $x^2 = 6^2 + (8-x)^2 \\implies 16x = 100 \\implies x = \\dfrac{25}{4},\\mathrm{cm}$이다. 따라서 $\\sin a = \\dfrac{AH}{AB} = \\dfrac{6}{25/4} = \\dfrac{24}{25}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "세로 6cm 직사각형 종이를 AC=10cm로 접었을 때 ∠ABD=a",
      "plan": {
        "kind": "geometry",
        "caption": "세로 6cm 직사각형 종이를 AC=10cm로 접었을 때 ∠ABD=a",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            50,
            40
          ],
          "B": [
            135,
            130
          ],
          "C": [
            220,
            130
          ],
          "H": [
            50,
            130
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
          "AH": "6cm",
          "AC": "10cm"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "세로 6cm 직사각형 종이를 AC=10cm로 접었을 때 ∠ABD=a",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "A": [
            50,
            40
          ],
          "B": [
            135,
            130
          ],
          "C": [
            220,
            130
          ],
          "H": [
            50,
            130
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
          "AH": "6cm",
          "AC": "10cm"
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
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "사각형",
            "quote": "직사각형 모양",
            "src": "stem"
          },
          {
            "term": "길이",
            "quote": "$\\overline{AC}=10\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "quote": "$\\sin a$의 값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형 $ABH$",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "각",
            "quote": "$\\angle ABD=a$",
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
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "M3-06-CIRCLE_PROPERTY",
    "category": "중3 수학",
    "tags": [],
    "content": "[서술형 3] 다음 그림과 같이 원 $P$와 반원 $Q$가 외접하고, 원 $P$가 반원 $O$의 내부에 내접하고 있다. 원 $P$의 지름의 길이가 $10$일 때, $\\overline{PQ}$의 길이를 구하고 그 과정을 서술하시오. (단, $OP \\perp OQ$이다.)",
    "choices": [],
    "answer": "$\\dfrac{25}{3}$",
    "solution": "$OP=5$이고 반원 $O$의 반지름은 $10$이다. 반원 $Q$의 반지름을 $r$이라 하면 $OQ=10-r$, $PQ=5+r$이다. $OP \\perp OQ$이므로 $(5+r)^2 = 5^2 + (10-r)^2 \\implies 25+10r+r^2 = 125-20r+r^2 \\implies 30r = 100 \\implies r = \\dfrac{10}{3}$이다. 따라서 $\\overline{PQ} = 5 + \\dfrac{10}{3} = \\dfrac{25}{3}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반원 O에 내접하는 원 P(지름 10)와 외접하는 반원 Q",
      "plan": {
        "kind": "geometry",
        "caption": "반원 O에 내접하는 원 P(지름 10)와 외접하는 반원 Q",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "O": [
            130,
            140
          ],
          "P": [
            130,
            95
          ],
          "Q": [
            190,
            140
          ]
        },
        "segments": [
          [
            "O",
            "P"
          ],
          [
            "O",
            "Q"
          ],
          [
            "P",
            "Q"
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
        "rightAngles": [
          [
            "P",
            "O",
            "Q"
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반원 O에 내접하는 원 P(지름 10)와 외접하는 반원 Q",
        "viewBox": [
          0,
          0,
          260,
          170
        ],
        "vertices": {
          "O": [
            130,
            140
          ],
          "P": [
            130,
            95
          ],
          "Q": [
            190,
            140
          ]
        },
        "segments": [
          [
            "O",
            "P"
          ],
          [
            "O",
            "Q"
          ],
          [
            "P",
            "Q"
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
        "rightAngles": [
          [
            "P",
            "O",
            "Q"
          ]
        ]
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
      "primaryTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "원",
            "quote": "원 $P$",
            "src": "stem"
          },
          {
            "term": "지름",
            "quote": "지름의 길이가 $10$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "$\\overline{PQ}$의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합",
            "quote": "5 + \\dfrac{10}{3} = \\dfrac{25}{3}",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "quote": "반원 $O$의 반지름은 $10$",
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
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "중3 수학",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_PROPERTY",
    "conceptClusterKey": "M3-06-CIRCLE_PROPERTY",
    "category": "중3 수학",
    "tags": [],
    "content": "[서술형 4] 다음 그림과 같이 밑면인 원의 반지름의 길이가 $6,\\mathrm{cm}$인 원기둥을 실로 감아 점 $P$의 위치에서 팽팽하게 들어 올렸다. 점 $P$와 원기둥 사이의 최단 거리가 $6,\\mathrm{cm}$일 때, 실의 길이를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$(12\\sqrt{3}+8\\pi),\\mathrm{cm}$",
    "solution": "단면 원의 중심을 $O$라 하면 $OP = 6+6 = 12,\\mathrm{cm}$이고 접점 $T$에 대하여 $OT \\perp PT$이다. $PT = \\sqrt{12^2-6^2} = 6\\sqrt{3},\\mathrm{cm}$이므로 두 접선 부분의 합은 $12\\sqrt{3},\\mathrm{cm}$이다. $\\cos\\angle TOP = \\dfrac{6}{12} = \\dfrac{1}{2}$이므로 $\\angle TOP = 60^\\circ$이고 실이 감긴 큰 호의 중심각은 $360^\\circ - 120^\\circ = 240^\\circ$이다. 큰 호의 길이는 $2\\pi\\times 6\\times\\dfrac{240^\\circ}{360^\\circ} = 8\\pi,\\mathrm{cm}$이므로 실의 길이는 $(12\\sqrt{3}+8\\pi),\\mathrm{cm}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "반지름 6cm인 원기둥에 감은 실과 최단거리 6cm인 점 P",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 6cm인 원기둥에 감은 실과 최단거리 6cm인 점 P",
        "viewBox": [
          0,
          0,
          240,
          200
        ],
        "circles": [
          {
            "center": "O",
            "radius": 50
          }
        ],
        "vertices": {
          "O": [
            110,
            120
          ],
          "P": [
            110,
            20
          ],
          "T1": [
            66.7,
            95
          ],
          "T2": [
            153.3,
            95
          ]
        },
        "segments": [
          [
            "P",
            "T1"
          ],
          [
            "P",
            "T2"
          ],
          [
            "O",
            "T1"
          ],
          [
            "O",
            "T2"
          ],
          [
            "O",
            "P"
          ]
        ],
        "rightAngles": [
          [
            "O",
            "T1",
            "P"
          ],
          [
            "O",
            "T2",
            "P"
          ]
        ],
        "labels": {
          "OT1": "6cm"
        }
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "해설의 도형·보조선 및 수치 관계 설명은 발문 도형과 연동된다.",
      "plan": {
        "kind": "geometry",
        "caption": "반지름 6cm인 원기둥에 감은 실과 최단거리 6cm인 점 P",
        "viewBox": [
          0,
          0,
          240,
          200
        ],
        "circles": [
          {
            "center": "O",
            "radius": 50
          }
        ],
        "vertices": {
          "O": [
            110,
            120
          ],
          "P": [
            110,
            20
          ],
          "T1": [
            66.7,
            95
          ],
          "T2": [
            153.3,
            95
          ]
        },
        "segments": [
          [
            "P",
            "T1"
          ],
          [
            "P",
            "T2"
          ],
          [
            "O",
            "T1"
          ],
          [
            "O",
            "T2"
          ],
          [
            "O",
            "P"
          ]
        ],
        "rightAngles": [
          [
            "O",
            "T1",
            "P"
          ],
          [
            "O",
            "T2",
            "P"
          ]
        ],
        "labels": {
          "OT1": "6cm"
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
      "primaryTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "confidence": 0.92
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_연향중_2학기_중간_중3_유사_Q24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "반지름",
            "quote": "반지름의 길이가 $6\\,\\mathrm{cm}$",
            "src": "stem"
          },
          {
            "term": "거리",
            "quote": "최단 거리가 $6\\,\\mathrm{cm}$",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "길이",
            "quote": "실의 길이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "호",
            "quote": "큰 호의 길이는",
            "src": "solution"
          }
        ],
        "condition": [
          {
            "term": "중심각",
            "quote": "큰 호의 중심각은 $360^\\circ - 120^\\circ = 240^\\circ$",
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
