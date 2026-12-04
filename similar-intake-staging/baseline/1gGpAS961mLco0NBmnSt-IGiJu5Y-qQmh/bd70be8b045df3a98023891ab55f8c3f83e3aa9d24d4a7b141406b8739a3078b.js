/* 2022학년도 팔마중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "22_팔마중_2학기_중간_중3_유사";
window.examDisplayTitle = "22_팔마중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "22_팔마중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/22_팔마중_2학기_중간_중3_수학.js",
  "examFolder": "2mid",
  "grade": "중3",
  "subject": "중3",
  "curriculum": "2015",
  "questionCount": 25,
  "totalScore": 100.0,
  "generatedAt": "2026-11-19"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_RATIO_DEF",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "오른쪽 직각삼각형 $\\text{ABC}$에서 $\\angle\\text{C}=90^\\circ$, $\\overline{\\text{AB}}=5$, $\\overline{\\text{BC}}=2$일 때, $\\cos A \\times \\tan B$의 값은?",
    "choices": [
      "$\\frac{2}{5}$",
      "$\\frac{4}{5}$",
      "$\\frac{21}{10}$",
      "$\\frac{\\sqrt{21}}{5}$",
      "$\\frac{2\\sqrt{21}}{5}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\text{ABC}$에서 $\\angle\\text{C}=90^\\circ$이므로 빗변은 $\\overline{\\text{AB}}=5$이다. $$\\begin{aligned} \\\\ overline{\\text{AC}} &= \\\\ sqrt{\\overline{\\text{AB}}^2 - \\\\ overline{\\text{BC}}^2} \\ &= \\\\ sqrt{5^2 - 2^2} = \\\\ sqrt{21} \\end{aligned}$$ 따라서 $\\cos A = \\frac{\\overline{\\text{AC}}}{\\overline{\\text{AB}}} = \\frac{\\sqrt{21}}{5}$, $\\tan B = \\frac{\\overline{\\text{AC}}}{\\overline{\\text{BC}}} = \\frac{\\sqrt{21}}{2}$이므로 $$\\cos A \\times \\tan B = \\frac{\\sqrt{21}}{5} \\times \\frac{\\sqrt{21}}{2} = \\frac{21}{10}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "rightAngle": "C"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "5"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "2"
          }
        ],
        "sourceQid": "Q01"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "rightAngle": "C"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "5"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "2"
          }
        ],
        "sourceQid": "Q01"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리와 삼각비의 기본 정의를 순서대로 적용한다.",
    "level": "중",
    "primaryMethod": "피타고라스 정리로 나머지 변 AC=√21을 구한 뒤 cos A와 tan B의 정의에 대입해 곱한다.",
    "decisiveStep": "AC=√(5²-2²)=√21을 구해 (√21/5)×(√21/2)=21/10으로 정리한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "직각삼각형에서 두 변이 주어졌을 때 삼각비의 곱을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "\\cos A \\times \\tan B"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "\\sqrt{\\overline{\\text{AB}}^2 - \\overline{\\text{BC}}^2}"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos A"
          },
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan B"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\text{ABC}$"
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
    "conceptClusterKey": "M3_TRIG_RATIO_SIDE_FROM_RATIO",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "직각삼각형의 변"
    ],
    "content": "오른쪽 직각삼각형 $\\text{ABC}$에서 $\\angle\\text{B}=90^\\circ$, $\\overline{\\text{BC}}=6$이고 $\\tan A = \\frac{3}{5}$일 때, $\\overline{\\text{AC}}$의 길이는?",
    "choices": [
      "$8$",
      "$2\\sqrt{34}$",
      "$10$",
      "$4\\sqrt{10}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "직각삼각형 $\\text{ABC}$에서 $\\angle\\text{B}=90^\\circ$, $\\overline{\\text{BC}}=6$이다. $$\\tan A = \\frac{\\overline{\\text{BC}}}{\\overline{\\text{AB}}} = \\frac{6}{\\overline{\\text{AB}}} = \\frac{3}{5} \\implies \\overline{\\text{AB}} = 10$$ 피타고라스 정리에 의해 $$\\overline{\\text{AC}} = \\sqrt{\\overline{\\text{AB}}^2 + \\overline{\\text{BC}}^2} = \\sqrt{10^2 + 6^2} = \\sqrt{136} = 2\\sqrt{34}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "rightAngle": "B"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "6"
          }
        ],
        "sourceQid": "Q02"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "rightAngle": "B"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "6"
          }
        ],
        "sourceQid": "Q02"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 비율식에서 한 변을 구하고 피타고라스 정리를 바로 적용한다.",
    "level": "중",
    "primaryMethod": "tan A=BC/AB=3/5로부터 AB=10을 구하고 피타고라스 정리로 빗변 AC를 계산한다.",
    "decisiveStep": "6/AB=3/5에서 AB=10을 얻은 뒤 √(10²+6²)=2√34로 빗변을 구한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "직각삼각형의 변"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "탄젠트 값과 한 변의 길이로 빗변의 길이를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{AC}}$의 길이"
          }
        ],
        "method": [
          {
            "term": "탄젠트",
            "src": "stem",
            "quote": "\\tan A = \\frac{3}{5}"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리에 의해"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $\\text{ABC}$"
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
    "conceptClusterKey": "M3_TRIG_SPECIAL_ANGLE_CHAIN",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "각을 이용한 길이"
    ],
    "content": "오른쪽 그림과 같이 $\\angle\\text{A}=\\angle\\text{C}=90^\\circ$이고 $\\angle\\text{ABD}=60^\\circ$, $\\angle\\text{BDC}=45^\\circ$, $\\overline{\\text{AB}}=3\\sqrt{2}$일 때, $\\overline{\\text{AD}} \\times \\overline{\\text{BC}}$의 값은?",
    "choices": [
      "$18\\sqrt{6}$",
      "$9\\sqrt{6}$",
      "$12\\sqrt{3}$",
      "$6\\sqrt{6}$",
      "$18\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "$\\triangle\\text{ABD}$에서 $\\angle\\text{A}=90^\\circ$, $\\angle\\text{ABD}=60^\\circ$이므로 $$\\overline{\\text{AD}} = \\overline{\\text{AB}}\\tan 60^\\circ = 3\\sqrt{2} \\times \\sqrt{3} = 3\\sqrt{6}$$ $$\\overline{\\text{BD}} = \\frac{\\overline{\\text{AB}}}{\\cos 60^\\circ} = 2\\overline{\\text{AB}} = 6\\sqrt{2}$$ $\\triangle\\text{BCD}$에서 $\\angle\\text{C}=90^\\circ$, $\\angle\\text{BDC}=45^\\circ$이므로 $$\\overline{\\text{BC}} = \\overline{\\text{BD}}\\sin 45^\\circ = 6\\sqrt{2} \\times \\frac{\\sqrt{2}}{2} = 6$$ 따라서 $\\overline{\\text{AD}} \\times \\overline{\\text{BC}} = 3\\sqrt{6} \\times 6 = 18\\sqrt{6}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "D"
            ],
            "rightAngle": "A"
          },
          {
            "type": "triangle",
            "vertices": [
              "B",
              "C",
              "D"
            ],
            "rightAngle": "C"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "A",
              "D"
            ],
            "text": "60°"
          },
          {
            "type": "angle",
            "at": "D",
            "arms": [
              "B",
              "C"
            ],
            "text": "45°"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "3√2"
          }
        ],
        "sourceQid": "Q03"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "D"
            ],
            "rightAngle": "A"
          },
          {
            "type": "triangle",
            "vertices": [
              "B",
              "C",
              "D"
            ],
            "rightAngle": "C"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "A",
              "D"
            ],
            "text": "60°"
          },
          {
            "type": "angle",
            "at": "D",
            "arms": [
              "B",
              "C"
            ],
            "text": "45°"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "3√2"
          }
        ],
        "sourceQid": "Q03"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직각삼각형이 공유하는 변 BD를 거쳐 특수각 삼각비를 두 번 적용한다.",
    "level": "중",
    "primaryMethod": "30°-60°-90° 직각삼각형 ABD에서 AD와 BD를 구한 뒤 45°-45°-90° 삼각형 BCD에서 BC를 구한다.",
    "decisiveStep": "공통 빗변 BD=6√2를 매개로 두 특수각 직각삼각형을 연결해 BC=6을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "각을 이용한 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "맞붙은 두 특수각 직각삼각형에서 변의 길이를 연쇄적으로 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{AD}} \\times \\overline{\\text{BC}}"
          }
        ],
        "method": [
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 60^\\circ"
          },
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 45^\\circ"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "\\angle\\text{A}=\\angle\\text{C}=90^\\circ$"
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
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SPECIAL_ANGLE_EVAL",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "다음 중 계산한 값이 가장 큰 것을 고르면?",
    "choices": [
      "$\\cos 60^\\circ - \\sin 30^\\circ$",
      "$\\cos 30^\\circ \\times \\tan 30^\\circ$",
      "$\\tan 60^\\circ \\div \\sin 60^\\circ - \\tan 45^\\circ$",
      "$\\sin 90^\\circ + \\sin 30^\\circ - \\cos 0^\\circ$",
      "$\\sin 45^\\circ \\times \\cos 45^\\circ + 2\\cos 60^\\circ$"
    ],
    "answer": "⑤",
    "solution": "각 보기의 값을 계산하면 다음과 같다. $$\\begin{aligned} \\\\ text{① } &\\cos 60^\\circ - \\\\ sin 30^\\circ = \\\\ frac{1}{2} - \\\\ frac{1}{2} = 0 \\ \\\\ text{② } &\\cos 30^\\circ \\\\ times \\\\ tan 30^\\circ = \\\\ frac{\\sqrt{3}}{2} \\\\ times \\\\ frac{1}{\\sqrt{3}} = \\\\ frac{1}{2} \\ \\\\ text{③ } &\\tan 60^\\circ \\\\ div \\\\ sin 60^\\circ - \\\\ tan 45^\\circ = \\\\ sqrt{3} \\\\ div \\\\ frac{\\sqrt{3}}{2} - 1 = 2 - 1 = 1 \\ \\\\ text{④ } &\\sin 90^\\circ + \\\\ sin 30^\\circ - \\\\ cos 0^\\circ = 1 + \\\\ frac{1}{2} - 1 = \\\\ frac{1}{2} \\ \\\\ text{⑤ } &\\sin 45^\\circ \\\\ times \\\\ cos 45^\\circ + 2\\cos 60^\\circ = \\\\ frac{\\sqrt{2}}{2} \\\\ times \\\\ frac{\\sqrt{2}}{2} + 2 \\\\ times \\\\ frac{1}{2} = \\\\ frac{1}{2} + 1 = \\\\ frac{3}{2} \\end{aligned}$$ 따라서 가장 큰 값은 $\\frac{3}{2}$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "특수각의 삼각비 값을 대입해 단순 사칙연산으로 비교한다.",
    "level": "하",
    "primaryMethod": "0°, 30°, 45°, 60°, 90°의 삼각비 값을 각각 대입해 다섯 식의 크기를 비교한다.",
    "decisiveStep": "⑤의 값이 1/2+1=3/2로 나머지 보기(0, 1/2, 1, 1/2)보다 가장 크다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "특수각 삼각비 사칙연산 결과의 대소를 비교하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "대소비교",
            "src": "stem",
            "quote": "계산한 값이 가장 큰 것"
          }
        ],
        "method": [
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 45^\\circ"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos 60^\\circ"
          },
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 60^\\circ"
          }
        ],
        "given": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "각 보기의 값을 계산하면"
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
    "conceptClusterKey": "M3_TRIG_ANGLE_RATIO_TO_EVAL",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "30°·45°·60°"
    ],
    "content": "삼각형 $\\text{ABC}$의 세 내각의 크기의 비가 $1:2:3$이고, 세 내각 중 두 번째로 큰 내각을 $\\text{B}$라 할 때, $\\sin B \\times \\cos B - \\tan B$의 값은?",
    "choices": [
      "$\\frac{3\\sqrt{3}}{4}$",
      "$-\\frac{\\sqrt{3}}{4}$",
      "$\\frac{5\\sqrt{3}}{4}$",
      "$-\\frac{3\\sqrt{3}}{4}$",
      "$-\\frac{\\sqrt{3}}{2}$"
    ],
    "answer": "④",
    "solution": "삼각형 $\\text{ABC}$의 세 내각의 합은 $180^\\circ$이고 세 내각의 크기의 비가 $1:2:3$이므로 $$B = 180^\\circ \\times \\frac{2}{1+2+3} = 60^\\circ$$ 따라서 $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$, $\\tan 60^\\circ = \\sqrt{3}$이므로 $$\\begin{aligned} \\\\ sin B \\\\ times \\\\ cos B - \\\\ tan B &= \\\\ frac{\\sqrt{3}}{2} \\\\ times \\\\ frac{1}{2} - \\\\ sqrt{3} \\ &= \\\\ frac{\\sqrt{3}}{4} - \\\\ sqrt{3} = -\\frac{3\\sqrt{3}}{4} \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특수각의 삼각비 삼각비·원·이차함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내각 비례배분으로 각 B=60°를 먼저 구한 뒤 특수각 삼각비를 계산한다.",
    "level": "중",
    "primaryMethod": "내각의 합 180°를 비 1:2:3으로 비례배분해 각 B=60°를 구한 뒤 삼각비 식을 계산한다.",
    "decisiveStep": "B=180°×(2/6)=60°임을 찾아 √3/4 - √3 = -3√3/4로 정리한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "30°·45°·60°"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "삼각형 내각의 비에서 특수각을 구해 삼각비 식을 계산하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "\\sin B \\times \\cos B - \\tan B"
          }
        ],
        "method": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "크기의 비가 $1:2:3$"
          },
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 60^\\circ"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos 60^\\circ"
          },
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 60^\\circ"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $\\text{ABC}$"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_UNIT_QUARTER_CIRCLE",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "오른쪽 그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\overline{\\text{AC}}=0.14$이다. 아래 삼각비의 표를 이용하여 $\\overline{\\text{AB}}$의 길이를 $a$, $\\overline{\\text{CD}}$의 길이를 $b$라고 할 때, $a+b$의 값은?\n\n\n각도\n\t사인($\\sin$)\n\t코사인($\\cos$)\n\t탄젠트($\\tan$)\n\t$31^\\circ$\n\t$0.52$\n\t$0.86$\n\t$0.60$\n\t$32^\\circ$\n\t$0.53$\n\t$0.85$\n\t$0.62$\n\t$33^\\circ$\n\t$0.54$\n\t$0.84$\n\t$0.65$\n\t선지\n① $1.12$ ② $1.15$ ③ $1.19$ ④ $1.38$ ⑤ $1.46$",
    "choices": [
      "$1.12$",
      "$1.15$",
      "$1.19$",
      "$1.38$",
      "$1.46$"
    ],
    "answer": "①",
    "solution": "사분원의 반지름의 길이는 $\\overline{\\text{OB}}=\\overline{\\text{OC}}=1$이고 $\\overline{\\text{AC}}=0.14$이므로 $$\\overline{\\text{OA}} = \\overline{\\text{OC}} - \\overline{\\text{AC}} = 1 - 0.14 = 0.86$$ 직각삼각형 $\\text{OAB}$에서 $\\angle\\text{AOB}=x^\\circ$라 하면 $\\cos x^\\circ = \\frac{\\overline{\\text{OA}}}{\\overline{\\text{OB}}} = 0.86$이므로 표에서 $x=31$이다. 따라서 $$a = \\overline{\\text{AB}} = \\sin 31^\\circ = 0.52, \\quad b = \\overline{\\text{CD}} = \\tan 31^\\circ = 0.60$$ 그러므로 $a+b = 0.52 + 0.60 = 1.12$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "quarterCircle",
            "center": "O",
            "radius": 1,
            "arcPoints": [
              "C",
              "D"
            ]
          },
          {
            "type": "point",
            "id": "B",
            "on": "arc"
          },
          {
            "type": "segment",
            "from": "B",
            "to": "A",
            "perpendicularTo": "OC"
          },
          {
            "type": "segment",
            "from": "D",
            "to": "C",
            "perpendicularTo": "OC"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "0.14"
          }
        ],
        "sourceQid": "Q06"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "quarterCircle",
            "center": "O",
            "radius": 1,
            "arcPoints": [
              "C",
              "D"
            ]
          },
          {
            "type": "point",
            "id": "B",
            "on": "arc"
          },
          {
            "type": "segment",
            "from": "B",
            "to": "A",
            "perpendicularTo": "OC"
          },
          {
            "type": "segment",
            "from": "D",
            "to": "C",
            "perpendicularTo": "OC"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "0.14"
          }
        ],
        "sourceQid": "Q06"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원에서 OA가 코사인 값임을 파악해 표에서 각도를 역으로 찾아야 한다.",
    "level": "중",
    "primaryMethod": "OA=1-AC=0.86으로부터 cos x°=0.86인 각 x=31°를 표에서 찾고 sin 31°와 tan 31°를 더한다.",
    "decisiveStep": "OA=1-0.14=0.86이 cos 31°임을 표에서 읽어 a=0.52, b=0.60을 구한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "단위사분원의 선분 길이와 삼각비 표를 연결해 각과 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos x^\\circ = \\frac{\\overline{\\text{OA}}}{\\overline{\\text{OB}}} = 0.86"
          },
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 31^\\circ = 0.52"
          },
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 31^\\circ = 0.60"
          }
        ],
        "given": [
          {
            "term": "반지름",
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
    "conceptClusterKey": "M3_TRIG_CUBE_DIAGONAL",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "오른쪽 그림과 같이 한 모서리의 길이가 $6$인 정육면체에서 $\\angle\\text{CEG}=x^\\circ$라 할 때, $\\sin x^\\circ \\div \\cos x^\\circ$의 값은?",
    "choices": [
      "$\\frac{\\sqrt{3}}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{\\sqrt{2}}{2}$",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "밑면 $\\text{EFGH}$는 한 변의 길이가 $6$인 정사각형이므로 $$\\overline{\\text{EG}} = \\sqrt{6^2 + 6^2} = 6\\sqrt{2}$$ 또 $\\overline{\\text{CG}} \\perp \\overline{\\text{EG}}$이고 $\\overline{\\text{CG}}=6$이므로 직각삼각형 $\\text{CEG}$에서 $$\\sin x^\\circ \\div \\cos x^\\circ = \\tan x^\\circ = \\frac{\\overline{\\text{CG}}}{\\overline{\\text{EG}}} = \\frac{6}{6\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "cube",
            "verticesTop": [
              "A",
              "B",
              "C",
              "D"
            ],
            "verticesBottom": [
              "E",
              "F",
              "G",
              "H"
            ],
            "edge": "6"
          },
          {
            "type": "segment",
            "from": "C",
            "to": "E"
          },
          {
            "type": "segment",
            "from": "E",
            "to": "G"
          },
          {
            "type": "angle",
            "at": "E",
            "arms": [
              "C",
              "G"
            ],
            "text": "x°"
          }
        ],
        "sourceQid": "Q07"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "cube",
            "verticesTop": [
              "A",
              "B",
              "C",
              "D"
            ],
            "verticesBottom": [
              "E",
              "F",
              "G",
              "H"
            ],
            "edge": "6"
          },
          {
            "type": "segment",
            "from": "C",
            "to": "E"
          },
          {
            "type": "segment",
            "from": "E",
            "to": "G"
          },
          {
            "type": "angle",
            "at": "E",
            "arms": [
              "C",
              "G"
            ],
            "text": "x°"
          }
        ],
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "입체도형에서 직각삼각형 CEG를 찾아 면대각선 EG=6√2를 구한 뒤 탄젠트를 계산한다.",
    "level": "중",
    "primaryMethod": "밑면 대각선 EG=6√2를 구하고 sin x°÷cos x°=tan x°=CG/EG를 계산한다.",
    "decisiveStep": "sin x°÷cos x°=tan x°=6/(6√2)=√2/2임을 이용한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "정육면체의 공간대각선이 이루는 각의 삼각비를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "\\sin x^\\circ \\div \\cos x^\\circ"
          }
        ],
        "method": [
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan x^\\circ = \\frac{\\overline{\\text{CG}}}{\\overline{\\text{EG}}}"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "\\sqrt{6^2 + 6^2}"
          }
        ],
        "given": [
          {
            "term": "정육면체",
            "src": "stem",
            "quote": "정육면체에서"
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
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_APP_TWO_SIDES_ANGLE",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "높이·거리"
    ],
    "content": "오른쪽 그림은 어느 공원에 있는 호수의 양 끝 지점 $\\text{P}$, $\\text{Q}$ 사이의 거리를 구하기 위하여 거리와 각을 측정하여 나타낸 것이다. $\\overline{\\text{OP}}=10\\text{ m}$, $\\overline{\\text{OQ}}=14\\text{ m}$이고 $\\angle\\text{O}=60^\\circ$일 때, 두 지점 $\\text{P}$, $\\text{Q}$ 사이의 거리는?",
    "choices": [
      "$2\\sqrt{31}\\text{ m}$",
      "$2\\sqrt{35}\\text{ m}$",
      "$4\\sqrt{10}\\text{ m}$",
      "$6\\sqrt{5}\\text{ m}$",
      "$2\\sqrt{39}\\text{ m}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\text{Q}$에서 변 $\\text{OP}$에 내린 수선의 발을 $\\text{H}$라 하자. 직각삼각형 $\\text{OQH}$에서 $\\angle\\text{O}=60^\\circ$, $\\overline{\\text{OQ}}=14\\text{ m}$이므로 $$\\overline{\\text{OH}} = 14\\cos 60^\\circ = 14 \\times \\frac{1}{2} = 7\\text{ (m)}$$ $$\\overline{\\text{QH}} = 14\\sin 60^\\circ = 14 \\times \\frac{\\sqrt{3}}{2} = 7\\sqrt{3}\\text{ (m)}$$ $\\overline{\\text{OP}}=10\\text{ m}$이므로 $\\overline{\\text{PH}} = 10 - 7 = 3\\text{ (m)}$이다. 직각삼각형 $\\text{PHQ}$에서 $$\\overline{\\text{PQ}} = \\sqrt{\\overline{\\text{PH}}^2 + \\overline{\\text{QH}}^2} = \\sqrt{3^2 + (7\\sqrt{3})^2} = \\sqrt{9 + 147} = \\sqrt{156} = 2\\sqrt{39}\\text{ (m)}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "O",
              "P",
              "Q"
            ]
          },
          {
            "type": "label",
            "target": "OP",
            "text": "10 m"
          },
          {
            "type": "label",
            "target": "OQ",
            "text": "14 m"
          },
          {
            "type": "angle",
            "at": "O",
            "arms": [
              "P",
              "Q"
            ],
            "text": "60°"
          }
        ],
        "sourceQid": "Q08"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "O",
              "P",
              "Q"
            ]
          },
          {
            "type": "label",
            "target": "OP",
            "text": "10 m"
          },
          {
            "type": "label",
            "target": "OQ",
            "text": "14 m"
          },
          {
            "type": "angle",
            "at": "O",
            "arms": [
              "P",
              "Q"
            ],
            "text": "60°"
          }
        ],
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선 보조선을 그어 두 직각삼각형으로 분할해 계산해야 한다.",
    "level": "중",
    "primaryMethod": "Q에서 OP에 수선 QH를 내려 OH=7, QH=7√3을 구한 뒤 PHQ에서 피타고라스 정리로 PQ를 구한다.",
    "decisiveStep": "수선의 발 H에 대해 PH=10-7=3, QH=7√3을 얻어 √(9+147)=2√39를 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "높이·거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "두 변과 끼인각 60°가 주어졌을 때 수선을 내려 대변의 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_TRIG_MEASUREMENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "사이의 거리"
          }
        ],
        "method": [
          {
            "term": "수선의발",
            "src": "solution",
            "quote": "수선의 발을 $\\text{H}$"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "14\\cos 60^\\circ"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "\\sqrt{\\overline{\\text{PH}}^2 + \\overline{\\text{QH}}^2}"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "solution",
            "quote": "\\angle\\text{O}=60^\\circ$"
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
    "conceptClusterKey": "M3_TRIG_APP_ASA_ALTITUDE",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "높이·거리"
    ],
    "content": "오른쪽 그림은 강의 양쪽에 있는 두 지점 $\\text{A}$, $\\text{B}$ 사이의 거리를 구하기 위하여 거리와 각을 측량하여 나타낸 그림이다. $\\angle\\text{A}=60^\\circ$, $\\angle\\text{B}=75^\\circ$이고 $\\overline{\\text{BC}}=60\\text{ m}$일 때, 두 지점 $\\text{A}$, $\\text{B}$ 사이의 거리는?",
    "choices": [
      "$20\\sqrt{3}\\text{ m}$",
      "$20\\sqrt{6}\\text{ m}$",
      "$30\\sqrt{2}\\text{ m}$",
      "$30\\sqrt{3}\\text{ m}$",
      "$30\\sqrt{6}\\text{ m}$"
    ],
    "answer": "②",
    "solution": "$\\triangle\\text{ABC}$에서 $\\angle\\text{C} = 180^\\circ - (60^\\circ + 75^\\circ) = 45^\\circ$이다. 꼭짓점 $\\text{B}$에서 변 $\\text{AC}$에 내린 수선의 발을 $\\text{D}$라 하면 직각삼각형 $\\text{BCD}$에서 $\\angle\\text{C}=45^\\circ$, $\\overline{\\text{BC}}=60\\text{ m}$이므로 $$\\overline{\\text{BD}} = 60\\sin 45^\\circ = 60 \\times \\frac{\\sqrt{2}}{2} = 30\\sqrt{2}\\text{ (m)}$$ 직각삼각형 $\\text{ABD}$에서 $\\angle\\text{A}=60^\\circ$이므로 $$\\overline{\\text{AB}} = \\frac{\\overline{\\text{BD}}}{\\sin 60^\\circ} = \\frac{30\\sqrt{2}}{\\frac{\\sqrt{3}}{2}} = \\frac{60\\sqrt{2}}{\\sqrt{3}} = 20\\sqrt{6}\\text{ (m)}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "B",
              "C"
            ],
            "text": "60°"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "A",
              "C"
            ],
            "text": "75°"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "60 m"
          }
        ],
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "B",
              "C"
            ],
            "text": "60°"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "A",
              "C"
            ],
            "text": "75°"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "60 m"
          }
        ],
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "75°의 대변 쪽으로 수선을 내려 특수각 45°와 60°를 분리해야 한다.",
    "level": "중",
    "primaryMethod": "∠C=45°를 구한 뒤 B에서 AC에 수선 BD를 내려 특수각 45°와 60°로 AB를 구한다.",
    "decisiveStep": "BD=60 sin 45°=30√2를 구한 뒤 AB=BD/sin 60°=20√6으로 연결한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "높이·거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "75°를 포함하는 삼각형에서 수선을 내려 45°·60° 직각삼각형으로 분할하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_TRIG_MEASUREMENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "사이의 거리"
          }
        ],
        "method": [
          {
            "term": "수선의발",
            "src": "solution",
            "quote": "수선의 발을 $\\text{D}$"
          },
          {
            "term": "사인",
            "src": "solution",
            "quote": "60\\sin 45^\\circ"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "solution",
            "quote": "\\triangle\\text{ABC}$에서 $\\angle\\text{C}"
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
    "conceptClusterKey": "M3_TRIG_APP_HEIGHT_TWO_ANGLES",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "앙각·부각"
    ],
    "content": "오른쪽 그림과 같이 $120\\text{ m}$ 떨어진 두 지점 $\\text{A}$와 $\\text{B}$에서 이 건물의 꼭대기 $\\text{D}$ 지점을 올려다본 각의 크기가 각각 $45^\\circ$, $60^\\circ$이다. 이 건물의 높이 $\\overline{\\text{CD}}$의 길이는?",
    "choices": [
      "$60(3-\\sqrt{3})\\text{ m}$",
      "$60(1+\\sqrt{3})\\text{ m}$",
      "$120(\\sqrt{3}-1)\\text{ m}$",
      "$60(3+\\sqrt{3})\\text{ m}$",
      "$120(3+\\sqrt{3})\\text{ m}$"
    ],
    "answer": "④",
    "solution": "건물의 높이 $\\overline{\\text{CD}} = h\\text{ m}$, $\\overline{\\text{BC}} = x\\text{ m}$라 하면 $\\overline{\\text{AC}} = x + 120$이다. 직각삼각형 $\\text{BCD}$에서 $\\angle\\text{DBC}=60^\\circ$이므로 $$\\tan 60^\\circ = \\frac{h}{x} \\implies h = \\sqrt{3}x$$ 직각삼각형 $\\text{ACD}$에서 $\\angle\\text{DAC}=45^\\circ$이므로 $$\\tan 45^\\circ = \\frac{h}{x+120} = 1 \\implies h = x + 120$$ 따라서 $\\sqrt{3}x = x + 120$이므로 $(\\sqrt{3}-1)x = 120$이고 $$x = \\frac{120}{\\sqrt{3}-1} = \\frac{120(\\sqrt{3}+1)}{2} = 60(\\sqrt{3}+1)$$ 그러므로 $$h = x + 120 = 60(\\sqrt{3}+1) + 120 = 60(3+\\sqrt{3})\\text{ (m)}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "C",
              "D"
            ],
            "rightAngle": "C"
          },
          {
            "type": "point",
            "id": "B",
            "on": "AC"
          },
          {
            "type": "segment",
            "from": "B",
            "to": "D"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "120 m"
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "C",
              "D"
            ],
            "text": "45°"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "C",
              "D"
            ],
            "text": "60°"
          }
        ],
        "sourceQid": "Q10"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "C",
              "D"
            ],
            "rightAngle": "C"
          },
          {
            "type": "point",
            "id": "B",
            "on": "AC"
          },
          {
            "type": "segment",
            "from": "B",
            "to": "D"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "120 m"
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "C",
              "D"
            ],
            "text": "45°"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "C",
              "D"
            ],
            "text": "60°"
          }
        ],
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직각삼각형에서 높이에 대한 일차방정식을 세우고 분모 유리화를 수행한다.",
    "level": "중",
    "primaryMethod": "높이 h와 BC=x에 대해 h=√3 x와 h=x+120을 연립하여 유리화로 h를 구한다.",
    "decisiveStep": "(√3-1)x=120에서 x=60(√3+1)을 구해 h=60(3+√3)을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "앙각·부각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "두 관측점의 앙각으로 건물의 높이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_ELEVATION_ANGLE",
      "CC_DENOMINATOR_RATIONALIZATION_CONJUGATE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "높이 $\\overline{\\text{CD}}$의 길이"
          }
        ],
        "method": [
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 60^\\circ = \\frac{h}{x}"
          },
          {
            "term": "방정식",
            "src": "solution",
            "quote": "\\sqrt{3}x = x + 120"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $\\text{BCD}$"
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
    "conceptClusterKey": "M3_TRIG_QUAD_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "다각형의 길이·넓이"
    ],
    "content": "오른쪽 사각형 $\\text{ABCD}$에서 $\\overline{\\text{AC}}=10\\text{ cm}$, $\\overline{\\text{BD}}=6\\sqrt{3}\\text{ cm}$이고 두 대각선 $\\overline{\\text{AC}}$와 $\\overline{\\text{BD}}$가 이루는 각의 크기가 $60^\\circ$일 때, $\\square\\text{ABCD}$의 넓이는?",
    "choices": [
      "$15\\sqrt{3}\\text{ cm}^2$",
      "$45\\text{ cm}^2$",
      "$30\\sqrt{3}\\text{ cm}^2$",
      "$60\\text{ cm}^2$",
      "$90\\text{ cm}^2$"
    ],
    "answer": "②",
    "solution": "두 대각선의 길이가 각각 $10\\text{ cm}$, $6\\sqrt{3}\\text{ cm}$이고 두 대각선이 이루는 예각의 크기가 $60^\\circ$이므로 $$\\begin{aligned} \\\\ square\\text{ABCD} &= \\\\ frac{1}{2} \\\\ times \\\\ overline{\\text{AC}} \\\\ times \\\\ overline{\\text{BD}} \\\\ times \\\\ sin 60^\\circ \\ &= \\\\ frac{1}{2} \\\\ times 10 \\\\ times 6\\sqrt{3} \\\\ times \\\\ frac{\\sqrt{3}}{2} \\ &= 45\\text{ (cm}^2\\text{)} \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "quadrilateral",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ],
            "diagonals": true
          },
          {
            "type": "label",
            "target": "AC",
            "text": "10 cm"
          },
          {
            "type": "label",
            "target": "BD",
            "text": "6√3 cm"
          },
          {
            "type": "angle",
            "at": "O",
            "arms": [
              "A",
              "D"
            ],
            "text": "60°"
          }
        ],
        "sourceQid": "Q11"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "quadrilateral",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ],
            "diagonals": true
          },
          {
            "type": "label",
            "target": "AC",
            "text": "10 cm"
          },
          {
            "type": "label",
            "target": "BD",
            "text": "6√3 cm"
          },
          {
            "type": "angle",
            "at": "O",
            "arms": [
              "A",
              "D"
            ],
            "text": "60°"
          }
        ],
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선을 이용한 사각형 넓이 공식에 값을 바로 대입한다.",
    "level": "하",
    "primaryMethod": "사각형의 두 대각선 길이와 교각을 이용한 넓이 공식 1/2×AC×BD×sin 60°에 대입한다.",
    "decisiveStep": "(1/2)×10×6√3×(√3/2)=45를 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "두 대각선과 교각으로 사각형의 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_QUADRILATERAL_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "\\square\\text{ABCD}$의 넓이"
          }
        ],
        "method": [
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 60^\\circ"
          }
        ],
        "given": [
          {
            "term": "대각선",
            "src": "stem",
            "quote": "두 대각선"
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
    "conceptClusterKey": "M3_TRIG_SQUARE_ISOSCELES_CONG",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "보조선 활용"
    ],
    "content": "오른쪽 그림에서 $\\square\\text{ABCD}$는 정사각형이고, $\\triangle\\text{EBF}$는 $\\overline{\\text{BE}}=\\overline{\\text{BF}}$인 이등변삼각형이다. 점 $\\text{E}$, $\\text{F}$가 각각 변 $\\text{AD}$, $\\text{CD}$ 위에 있고 $\\angle\\text{EBF}=30^\\circ$, $\\triangle\\text{EBF}$의 넓이가 $3\\text{ cm}^2$일 때, 정사각형 $\\text{ABCD}$의 넓이는?",
    "choices": [
      "$6\\text{ cm}^2$",
      "$\\frac{15}{2}\\text{ cm}^2$",
      "$8\\text{ cm}^2$",
      "$\\frac{17}{2}\\text{ cm}^2$",
      "$9\\text{ cm}^2$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\text{BE}}=\\overline{\\text{BF}}=t$라 하면 $\\triangle\\text{EBF}$의 넓이가 $3\\text{ cm}^2$이므로 $$\\frac{1}{2} t^2 \\sin 30^\\circ = 3 \\implies \\frac{1}{4}t^2 = 3 \\implies t^2 = 12$$ 정사각형 $\\text{ABCD}$에서 $\\overline{\\text{BA}}=\\overline{\\text{BC}}$, $\\angle\\text{A}=\\angle\\text{C}=90^\\circ$이고 $\\overline{\\text{BE}}=\\overline{\\text{BF}}$이므로 $\\triangle\\text{ABE} \\equiv \\triangle\\text{CBF}$ ($\\text{RHS}$ 합동)이다. 따라서 $\\angle\\text{ABE} = \\angle\\text{CBF} = \\frac{90^\\circ - 30^\\circ}{2} = 30^\\circ$이다. 직각삼각형 $\\text{ABE}$에서 $\\overline{\\text{AB}} = t\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}t$이므로 정사각형 $\\text{ABCD}$의 넓이는 $$\\overline{\\text{AB}}^2 = \\left(\\frac{\\sqrt{3}}{2}t\\right)^2 = \\frac{3}{4}t^2 = \\frac{3}{4} \\times 12 = 9\\text{ (cm}^2\\text{)}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "square",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ]
          },
          {
            "type": "point",
            "id": "E",
            "on": "AD"
          },
          {
            "type": "point",
            "id": "F",
            "on": "CD"
          },
          {
            "type": "triangle",
            "vertices": [
              "E",
              "B",
              "F"
            ]
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "E",
              "F"
            ],
            "text": "30°"
          }
        ],
        "sourceQid": "Q12"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "square",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ]
          },
          {
            "type": "point",
            "id": "E",
            "on": "AD"
          },
          {
            "type": "point",
            "id": "F",
            "on": "CD"
          },
          {
            "type": "triangle",
            "vertices": [
              "E",
              "B",
              "F"
            ]
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "E",
              "F"
            ],
            "text": "30°"
          }
        ],
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형 넓이 식과 직각삼각형 합동을 결합해 정사각형 변의 제곱을 구해야 한다.",
    "level": "상",
    "primaryMethod": "△EBF 넓이에서 BE²=12를 구하고, △ABE≡△CBF 합동으로 ∠ABE=30°를 찾아 AB²=3/4 BE²를 계산한다.",
    "decisiveStep": "RHS 합동으로 ∠ABE=(90°-30°)/2=30°임을 밝히고 AB²=(√3/2 t)²=3/4×12=9를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "보조선 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "정사각형 내부의 이등변삼각형에서 합동과 삼각비를 결합해 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_CONGRUENCE_RHS",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "정사각형 $\\text{ABCD}$의 넓이"
          }
        ],
        "method": [
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\frac{1}{2} t^2 \\sin 30^\\circ"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "t\\cos 30^\\circ"
          }
        ],
        "given": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "$\\square\\text{ABCD}$는 정사각형"
          },
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "$\\triangle\\text{EBF}$는 $\\overline{\\text{BE}}=\\overline{\\text{BF}}$인 이등변삼각형"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_EQUAL_CHORD_DIST",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심거리와 현의 길이"
    ],
    "content": "오른쪽 그림과 같이 원 $\\text{O}$는 $\\triangle\\text{ABC}$의 외접원이고 $\\overline{\\text{OD}}\\perp\\overline{\\text{AB}}$, $\\overline{\\text{OE}}\\perp\\overline{\\text{BC}}$, $\\overline{\\text{OF}}\\perp\\overline{\\text{CA}}$, $\\overline{\\text{OD}}=\\overline{\\text{OE}}=\\overline{\\text{OF}}$이다. $\\overline{\\text{AD}}=5\\text{ cm}$일 때, $\\triangle\\text{ABC}$의 둘레의 길이는?",
    "choices": [
      "$30\\text{ cm}$",
      "$15\\text{ cm}$",
      "$20\\text{ cm}$",
      "$25\\text{ cm}$",
      "$45\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "원의 중심 $\\text{O}$에서 세 현 $\\text{AB}$, $\\text{BC}$, $\\text{CA}$까지의 거리가 $\\overline{\\text{OD}}=\\overline{\\text{OE}}=\\overline{\\text{OF}}$로 같으므로 세 현의 길이는 모두 같다. $$\\overline{\\text{AB}} = \\overline{\\text{BC}} = \\overline{\\text{CA}}$$ 또 중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\text{AB}} = 2\\overline{\\text{AD}} = 2 \\times 5 = 10\\text{ (cm)}$이다. 따라서 $\\triangle\\text{ABC}$의 둘레의 길이는 $3 \\times 10 = 30\\text{ (cm)}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O"
          },
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "inscribedIn": "O"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "AB",
            "foot": "D"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "BC",
            "foot": "E"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "CA",
            "foot": "F"
          },
          {
            "type": "label",
            "target": "AD",
            "text": "5 cm"
          }
        ],
        "sourceQid": "Q13"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O"
          },
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "inscribedIn": "O"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "AB",
            "foot": "D"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "BC",
            "foot": "E"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "CA",
            "foot": "F"
          },
          {
            "type": "label",
            "target": "AD",
            "text": "5 cm"
          }
        ],
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 수직이등분선과 중심거리 성질을 바로 적용한다.",
    "level": "하",
    "primaryMethod": "중심에서 같은 거리에 있는 세 현의 길이가 같고 수선이 현을 이등분함을 이용해 둘레를 구한다.",
    "decisiveStep": "AB=2×AD=10이고 AB=BC=CA이므로 둘레는 30 cm이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심거리와 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "중심에서의 거리가 같은 세 현으로 삼각형의 둘레를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "둘레의 길이"
          }
        ],
        "method": [
          {
            "term": "수선",
            "src": "solution",
            "quote": "수선은 현을 이등분"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $\\text{O}$"
          },
          {
            "term": "현",
            "src": "solution",
            "quote": "세 현 $\\text{AB}$, $\\text{BC}$, $\\text{CA}$"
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
    "conceptClusterKey": "M3_CIRCLE_CHORD_LEN_AND_DIST",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심에서 현에 내린 수선"
    ],
    "content": "오른쪽 두 원에서 중심 $\\text{O}$로부터 현까지의 거리가 같거나 수선이 주어질 때, 왼쪽 원은 반지름의 길이가 $10\\text{ cm}$, 중심에서 현까지의 거리가 $6\\text{ cm}$일 때 현의 길이가 $x\\text{ cm}$이고, 오른쪽 원은 중심에서 두 현까지의 거리가 같고 한 현의 절반의 길이가 $5\\text{ cm}$일 때 다른 현의 길이가 $y\\text{ cm}$이다. $x+y$의 값은?",
    "choices": [
      "$21$",
      "$24$",
      "$26$",
      "$28$",
      "$32$"
    ],
    "answer": "③",
    "solution": "왼쪽 원에서 원의 중심에서 현에 내린 수선은 현을 이등분하므로 $$\\frac{x}{2} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8 \\implies x = 16$$ 오른쪽 원에서 윗현의 길이는 $2 \\times 5 = 10$이고, 중심에서 두 현까지의 거리가 같으므로 두 현의 길이도 같다. 따라서 $y = 10$이다. 그러므로 $x + y = 16 + 10 = 26$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O1",
            "radius": "10",
            "chord": "x",
            "distance": "6"
          },
          {
            "type": "circle",
            "center": "O2",
            "chord1Half": "5",
            "chord2": "y",
            "equalDistance": true
          }
        ],
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O1",
            "radius": "10",
            "chord": "x",
            "distance": "6"
          },
          {
            "type": "circle",
            "center": "O2",
            "chord1Half": "5",
            "chord2": "y",
            "equalDistance": true
          }
        ],
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 중심과 현의 기본 성질 두 가지를 각각 바로 계산한다.",
    "level": "하",
    "primaryMethod": "왼쪽 원은 피타고라스 정리로 x=16을 구하고, 오른쪽 원은 등거리 현의 성질로 y=10을 구해 더한다.",
    "decisiveStep": "x/2=√(10²-6²)=8에서 x=16, y=2×5=10을 각각 구한다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심에서 현에 내린 수선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "반지름과 중심거리로 현의 길이를 구하는 기본 문항"
    },
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$x+y$의 값"
          }
        ],
        "method": [
          {
            "term": "수선",
            "src": "solution",
            "quote": "수선은 현을 이등분"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "두 원에서"
          },
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $10\\text{ cm}$"
          },
          {
            "term": "현",
            "src": "stem",
            "quote": "현의 길이"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_CHORD_ISOSCELES_ANGLE",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심거리와 현의 길이"
    ],
    "content": "오른쪽 원 $\\text{O}$ 위의 세 점 $\\text{A}$, $\\text{B}$, $\\text{C}$에 대하여 $\\overline{\\text{OM}} \\perp \\overline{\\text{AB}}$, $\\overline{\\text{ON}} \\perp \\overline{\\text{BC}}$이고 $\\overline{\\text{OM}}=\\overline{\\text{ON}}$이다. $\\angle\\text{MON}=124^\\circ$일 때, $\\angle\\text{ACB}$의 크기는?",
    "choices": [
      "$56^\\circ$",
      "$58^\\circ$",
      "$60^\\circ$",
      "$62^\\circ$",
      "$64^\\circ$"
    ],
    "answer": "④",
    "solution": "원 $\\text{O}$의 중심에서 두 현 $\\text{AB}$, $\\text{BC}$까지의 거리가 $\\overline{\\text{OM}}=\\overline{\\text{ON}}$으로 같으므로 $\\overline{\\text{AB}}=\\overline{\\text{BC}}$이다. 사각형 $\\text{OMBN}$에서 $\\angle\\text{OMB}=\\angle\\text{ONB}=90^\\circ$, $\\angle\\text{MON}=124^\\circ$이므로 $$\\angle\\text{ABC} = 360^\\circ - (90^\\circ + 90^\\circ + 124^\\circ) = 56^\\circ$$ $\\triangle\\text{ABC}$는 $\\overline{\\text{AB}}=\\overline{\\text{BC}}$인 이등변삼각형이므로 $$\\angle\\text{ACB} = \\frac{180^\\circ - 56^\\circ}{2} = 62^\\circ$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O"
          },
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "inscribedIn": "O"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "AB",
            "foot": "M"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "BC",
            "foot": "N"
          },
          {
            "type": "angle",
            "at": "O",
            "arms": [
              "M",
              "N"
            ],
            "text": "124°"
          }
        ],
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O"
          },
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "inscribedIn": "O"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "AB",
            "foot": "M"
          },
          {
            "type": "perpendicular",
            "from": "O",
            "to": "BC",
            "foot": "N"
          },
          {
            "type": "angle",
            "at": "O",
            "arms": [
              "M",
              "N"
            ],
            "text": "124°"
          }
        ],
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 길이 상등, 사각형 내각합, 이등변삼각형 성질을 연결한다.",
    "level": "중",
    "primaryMethod": "OM=ON에서 AB=BC를 얻고 사각형 OMBN 내각합으로 ∠ABC=56°를 구한 뒤 이등변삼각형의 밑각을 구한다.",
    "decisiveStep": "∠ABC=180°-124°=56°이고 AB=BC이므로 ∠ACB=(180°-56°)/2=62°이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심거리와 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "중심에서 같은 거리에 있는 두 현이 이루는 이등변삼각형의 각을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "\\angle\\text{ACB}$의 크기"
          }
        ],
        "method": [
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "이등변삼각형이므로"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $\\text{O}$"
          },
          {
            "term": "현",
            "src": "solution",
            "quote": "두 현 $\\text{AB}$, $\\text{BC}$"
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
    "conceptClusterKey": "M3_CIRCLE_FOLDED_CHORD",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심에서 현에 내린 수선"
    ],
    "content": "오른쪽 그림은 반지름의 길이가 $10\\text{ cm}$인 원 $\\text{O}$에서 $\\overline{\\text{AB}}$를 접는 선으로 하여 $\\overgroup{\\text{AB}}$가 원의 중심 $\\text{O}$를 지나도록 접은 것이다. $\\overline{\\text{AB}}$의 길이는?",
    "choices": [
      "$5\\sqrt{3}\\text{ cm}$",
      "$10\\sqrt{3}\\text{ cm}$",
      "$10\\text{ cm}$",
      "$15\\text{ cm}$",
      "$20\\text{ cm}$"
    ],
    "answer": "②",
    "solution": "원 $\\text{O}$의 중심 $\\text{O}$에서 현 $\\text{AB}$에 내린 수선의 발을 $\\text{M}$, $\\overline{\\text{OM}}$의 연장선이 원과 만나는 점을 $\\text{C}$라 하자. $\\overgroup{\\text{AB}}$가 점 $\\text{O}$를 지나도록 접었으므로 $\\overline{\\text{OM}} = \\overline{\\text{MC}} = \\frac{10}{2} = 5\\text{ (cm)}$이다. 직각삼각형 $\\text{OAM}$에서 $\\overline{\\text{OA}}=10\\text{ cm}$, $\\overline{\\text{OM}}=5\\text{ cm}$이므로 $$\\overline{\\text{AM}} = \\sqrt{10^2 - 5^2} = \\sqrt{75} = 5\\sqrt{3}\\text{ (cm)}$$ 따라서 $\\overline{\\text{AB}} = 2\\overline{\\text{AM}} = 10\\sqrt{3}\\text{ (cm)}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O",
            "radius": "10 cm"
          },
          {
            "type": "chord",
            "from": "A",
            "to": "B"
          },
          {
            "type": "foldedArc",
            "chord": "AB",
            "passesThrough": "O"
          }
        ],
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O",
            "radius": "10 cm"
          },
          {
            "type": "chord",
            "from": "A",
            "to": "B"
          },
          {
            "type": "foldedArc",
            "chord": "AB",
            "passesThrough": "O"
          }
        ],
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접기 조건에서 현까지의 거리가 반지름의 1/2임을 추론한 뒤 피타고라스 정리를 쓴다.",
    "level": "중",
    "primaryMethod": "접힌 대칭성으로 중심에서 현 AB까지의 거리가 반지름의 절반 5 cm임을 구하고 피타고라스 정리로 AB를 구한다.",
    "decisiveStep": "OM=10/2=5 cm이므로 반현 AM=√(10²-5²)=5√3 cm, AB=10√3 cm이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심에서 현에 내린 수선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "원호를 중심을 지나도록 접었을 때 접는 선(현)의 길이를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{AB}}$의 길이"
          }
        ],
        "method": [
          {
            "term": "수선",
            "src": "solution",
            "quote": "수선의 발을 $\\text{M}$"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "\\sqrt{10^2 - 5^2}"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $\\text{O}$"
          },
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $10\\text{ cm}$"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_INCIRCLE_TANGENT",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "오른쪽 그림에서 원 $\\text{O}$는 $\\triangle\\text{ABC}$의 내접원이고, 세 점 $\\text{D}$, $\\text{E}$, $\\text{F}$는 각각 변 $\\text{AB}$, $\\text{BC}$, $\\text{CA}$ 위의 접점이다. $\\overline{\\text{AD}}=4$, $\\overline{\\text{BD}}=8$, $\\overline{\\text{AC}}=11$일 때, $x=\\overline{\\text{BC}}$의 값은?",
    "choices": [
      "$15$",
      "$11$",
      "$12$",
      "$14$",
      "$19$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $$\\overline{\\text{AF}} = \\overline{\\text{AD}} = 4$$ $\\overline{\\text{AC}} = 11$이므로 $\\overline{\\text{CF}} = 11 - 4 = 7$이고, $\\overline{\\text{CE}} = \\overline{\\text{CF}} = 7$이다. 또 $\\overline{\\text{BE}} = \\overline{\\text{BD}} = 8$이므로 $$x = \\overline{\\text{BC}} = \\overline{\\text{BE}} + \\overline{\\text{CE}} = 8 + 7 = 15$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "type": "incircle",
            "center": "O",
            "touchPoints": {
              "AB": "D",
              "BC": "E",
              "CA": "F"
            }
          },
          {
            "type": "label",
            "target": "AD",
            "text": "4"
          },
          {
            "type": "label",
            "target": "BD",
            "text": "8"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "11"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "x"
          }
        ],
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "type": "incircle",
            "center": "O",
            "touchPoints": {
              "AB": "D",
              "BC": "E",
              "CA": "F"
            }
          },
          {
            "type": "label",
            "target": "AD",
            "text": "4"
          },
          {
            "type": "label",
            "target": "BD",
            "text": "8"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "11"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "x"
          }
        ],
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이의 상등을 순차적으로 적용해 바로 덧셈한다.",
    "level": "하",
    "primaryMethod": "각 꼭짓점에서 내접원에 그은 두 접선의 길이가 같음을 이용해 CE=7, BE=8을 구해 더한다.",
    "decisiveStep": "AF=AD=4에서 CF=11-4=7=CE를 구하고 BE=BD=8과 더한다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "삼각형 내접원의 접선 길이 성질로 한 변의 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_INSCRIBED_CIRCLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$x=\\overline{\\text{BC}}$의 값"
          }
        ],
        "method": [
          {
            "term": "접선의길이",
            "src": "solution",
            "quote": "두 접선의 길이는 같으므로"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $\\text{O}$"
          },
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "$\\triangle\\text{ABC}$"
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
    "conceptClusterKey": "M3_CIRCLE_TRUNCATED_TANGENT_PERIM",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "오른쪽 그림에서 원 $\\text{O}$는 $\\triangle\\text{ABC}$의 내접원이고, $\\overline{\\text{PQ}}$는 변 $\\text{AB}$ 위의 점 $\\text{P}$와 변 $\\text{BC}$ 위의 점 $\\text{Q}$를 잇는 원 $\\text{O}$의 접선이다. $\\overline{\\text{AB}}=8\\text{ cm}$, $\\overline{\\text{BC}}=9\\text{ cm}$, $\\overline{\\text{CA}}=11\\text{ cm}$일 때, $\\triangle\\text{PBQ}$의 둘레의 길이는?",
    "choices": [
      "$4\\text{ cm}$",
      "$5\\text{ cm}$",
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "원 $\\text{O}$가 $\\overline{\\text{AB}}$, $\\overline{\\text{BC}}$, $\\overline{\\text{CA}}$와 접하는 점을 각각 $\\text{E}$, $\\text{F}$, $\\text{G}$라 하면 $\\overline{\\text{BE}}=\\overline{\\text{BF}}$이다. $$\\overline{\\text{BE}} = \\frac{\\overline{\\text{AB}} + \\overline{\\text{BC}} - \\overline{\\text{CA}}}{2} = \\frac{8 + 9 - 11}{2} = 3\\text{ (cm)}$$ $\\overline{\\text{PQ}}$와 원 $\\text{O}$의 접점을 $\\text{T}$라 하면 $\\overline{\\text{PE}}=\\overline{\\text{PT}}$, $\\overline{\\text{QF}}=\\overline{\\text{QT}}$이므로 $$\\begin{aligned} (\\triangle\\text{PBQ}\\text{의 둘레}) &= \\\\ overline{\\text{BP}} + \\\\ overline{\\text{PQ}} + \\\\ overline{\\text{BQ}} \\ &= \\\\ overline{\\text{BP}} + \\\\ overline{\\text{PT}} + \\\\ overline{\\text{QT}} + \\\\ overline{\\text{BQ}} \\ &= (\\overline{\\text{BP}} + \\\\ overline{\\text{PE}}) + (\\overline{\\text{QF}} + \\\\ overline{\\text{BQ}}) \\ &= \\\\ overline{\\text{BE}} + \\\\ overline{\\text{BF}} = 3 + 3 = 6\\text{ (cm)} \\end{aligned}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "type": "incircle",
            "center": "O",
            "touchPoints": {
              "AB": "E",
              "BC": "F",
              "CA": "G"
            }
          },
          {
            "type": "tangent",
            "from": "P",
            "to": "Q",
            "touch": "T",
            "onSides": [
              "AB",
              "BC"
            ]
          },
          {
            "type": "label",
            "target": "AB",
            "text": "8 cm"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "9 cm"
          },
          {
            "type": "label",
            "target": "CA",
            "text": "11 cm"
          }
        ],
        "sourceQid": "Q18"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "type": "incircle",
            "center": "O",
            "touchPoints": {
              "AB": "E",
              "BC": "F",
              "CA": "G"
            }
          },
          {
            "type": "tangent",
            "from": "P",
            "to": "Q",
            "touch": "T",
            "onSides": [
              "AB",
              "BC"
            ]
          },
          {
            "type": "label",
            "target": "AB",
            "text": "8 cm"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "9 cm"
          },
          {
            "type": "label",
            "target": "CA",
            "text": "11 cm"
          }
        ],
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "PQ를 두 접선 PE, QF로 분할 치환해 BE+BF로 연결해야 한다.",
    "level": "중",
    "primaryMethod": "접선 PQ를 접점 T에서 꺾어 △PBQ의 둘레를 BE+BF=2BE로 치환한 뒤 세 변의 길이로 BE를 구한다.",
    "decisiveStep": "BE=(8+9-11)/2=3임을 구하고 둘레=2BE=6을 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "내접원의 접선으로 잘린 삼각형의 둘레를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_TRIANGLE_INSCRIBED_CIRCLE_PERIMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "\\triangle\\text{PBQ}$의 둘레"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "원 $\\text{O}$의 접선"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "\\triangle\\text{ABC}"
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
    "conceptClusterKey": "M3_CIRCLE_CIRCUMSCRIBED_TRAP",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "오른쪽 그림과 같이 $\\square\\text{ABCD}$는 원 $\\text{O}$에 외접하고 $\\angle\\text{C}=\\angle\\text{D}=90^\\circ$, $\\overline{\\text{BC}}=9$, $\\overline{\\text{CD}}=6$일 때, $\\overline{\\text{AB}}$의 길이는?",
    "choices": [
      "$6$",
      "$\\frac{13}{2}$",
      "$7$",
      "$\\frac{15}{2}$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$\\overline{\\text{AD}}=y$라 하자. 사각형 $\\text{ABCD}$가 원 $\\text{O}$에 외접하므로 $$\\overline{\\text{AB}} + \\overline{\\text{CD}} = \\overline{\\text{BC}} + \\overline{\\text{AD}} \\implies \\overline{\\text{AB}} + 6 = 9 + y \\implies \\overline{\\text{AB}} = y + 3$$ 점 $\\text{A}$에서 변 $\\text{BC}$에 내린 수선의 발을 $\\text{H}$라 하면 $\\overline{\\text{AH}}=\\overline{\\text{CD}}=6$, $\\overline{\\text{BH}} = 9 - y$이다. 직각삼각형 $\\text{ABH}$에서 피타고라스 정리에 의해 $$\\begin{aligned} (y+3)^2 &= (9-y)^2 + 6^2 \\ y^2 + 6y + 9 &= y^2 - 18y + 81 + 36 \\ 24y &= 108 \\\\ implies y = \\\\ frac{9}{2} \\end{aligned}$$ 따라서 $\\overline{\\text{AB}} = \\frac{9}{2} + 3 = \\frac{15}{2}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "trapezoid",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ],
            "rightAngles": [
              "C",
              "D"
            ]
          },
          {
            "type": "incircle",
            "center": "O"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "9"
          },
          {
            "type": "label",
            "target": "CD",
            "text": "6"
          }
        ],
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "trapezoid",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ],
            "rightAngles": [
              "C",
              "D"
            ]
          },
          {
            "type": "incircle",
            "center": "O"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "9"
          },
          {
            "type": "label",
            "target": "CD",
            "text": "6"
          }
        ],
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접사각형 성질과 피타고라스 정리를 연립해 일차방정식으로 푼다.",
    "level": "중",
    "primaryMethod": "외접사각형의 대변 합 성질로 AB=y+3을 세우고, 수선 AH=6을 내려 피타고라스 정리로 y를 푼다.",
    "decisiveStep": "(y+3)²=(9-y)²+6²을 풀어 y=9/2, AB=15/2를 구한다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "직각사다리꼴에 내접하는 원에서 빗변의 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCUMSCRIBED_POLYGON",
      "CC_LINEAR_EQUATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{AB}}$의 길이"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리에 의해"
          },
          {
            "term": "수선의발",
            "src": "solution",
            "quote": "수선의 발을 $\\text{H}$"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $\\text{O}$에 외접"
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
    "conceptClusterKey": "M3_CIRCLE_CHORD_MIDPOINT_AREA",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심에서 현에 내린 수선"
    ],
    "content": "오른쪽 그림과 같이 반지름의 길이가 $8$인 원 $\\text{O}$에서 $\\overline{\\text{OA}}=\\overline{\\text{AB}}=\\overline{\\text{BC}}=8$이고, 점 $\\text{P}$, $\\text{Q}$가 각각 $\\overline{\\text{AB}}$, $\\overline{\\text{BC}}$의 중점일 때, $\\triangle\\text{OPQ}$의 넓이는?",
    "choices": [
      "$6\\sqrt{3}$",
      "$8\\sqrt{3}$",
      "$12$",
      "$16$",
      "$12\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\text{OA}}=\\overline{\\text{OB}}=\\overline{\\text{OC}}=8$이므로 $\\triangle\\text{OAB}$와 $\\triangle\\text{OBC}$는 모두 한 변의 길이가 $8$인 정삼각형이다. 점 $\\text{P}$, $\\text{Q}$는 각각 현 $\\text{AB}$, $\\text{BC}$의 중점이므로 $\\overline{\\text{OP}} \\perp \\overline{\\text{AB}}$, $\\overline{\\text{OQ}} \\perp \\overline{\\text{BC}}$이고 $$\\overline{\\text{OP}} = \\overline{\\text{OQ}} = \\frac{\\sqrt{3}}{2} \\times 8 = 4\\sqrt{3}$$ 또한 $\\angle\\text{POB} = \\angle\\text{QOB} = 30^\\circ$이므로 $\\angle\\text{POQ} = 60^\\circ$이다. 따라서 $\\triangle\\text{OPQ}$의 넓이는 $$\\frac{1}{2} \\times \\overline{\\text{OP}} \\times \\overline{\\text{OQ}} \\times \\sin 60^\\circ = \\frac{1}{2} \\times 4\\sqrt{3} \\times 4\\sqrt{3} \\times \\frac{\\sqrt{3}}{2} = 12\\sqrt{3}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O",
            "radius": "8"
          },
          {
            "type": "chord",
            "from": "A",
            "to": "B",
            "length": "8",
            "midpoint": "P"
          },
          {
            "type": "chord",
            "from": "B",
            "to": "C",
            "length": "8",
            "midpoint": "Q"
          },
          {
            "type": "triangle",
            "vertices": [
              "O",
              "P",
              "Q"
            ]
          }
        ],
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O",
            "radius": "8"
          },
          {
            "type": "chord",
            "from": "A",
            "to": "B",
            "length": "8",
            "midpoint": "P"
          },
          {
            "type": "chord",
            "from": "B",
            "to": "C",
            "length": "8",
            "midpoint": "Q"
          },
          {
            "type": "triangle",
            "vertices": [
              "O",
              "P",
              "Q"
            ]
          }
        ],
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형 성질로 변과 각을 찾고 삼각비 넓이 공식을 결합한다.",
    "level": "중",
    "primaryMethod": "△OAB와 △OBC가 정삼각형이므로 OP=OQ=4√3, ∠POQ=60°임을 찾아 삼각비로 넓이를 구한다.",
    "decisiveStep": "정삼각형의 높이 OP=OQ=4√3과 끼인각 60°로 (1/2)(4√3)² sin 60°=12√3을 계산한다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심에서 현에 내린 수선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "반지름과 길이가 같은 두 현의 중점이 이루는 삼각형의 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "\\triangle\\text{OPQ}$의 넓이"
          }
        ],
        "method": [
          {
            "term": "정삼각형",
            "src": "solution",
            "quote": "정삼각형이다"
          },
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 60^\\circ"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $\\text{O}$"
          },
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $8$"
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
    "conceptClusterKey": "M3_CIRCLE_TWO_CIRCLES_TANGENT_CHORD",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접점의 반지름과 접선"
    ],
    "content": "오른쪽 그림과 같이 길이가 $36$인 선분 $\\text{AB}$의 중점 $\\text{C}$에 대하여 $\\overline{\\text{AC}}$와 $\\overline{\\text{CB}}$를 각각 지름으로 하는 두 원 $\\text{O}$, $\\text{O}'$이 있다. $\\overline{\\text{AP}}$가 원 $\\text{O}'$의 접선이고(단, $\\text{P}$는 접점), $\\overline{\\text{AP}}$와 원 $\\text{O}$의 교점을 $\\text{Q}$라고 할 때, $\\triangle\\text{AOQ}$의 넓이는?",
    "choices": [
      "$12\\sqrt{2}$",
      "$18\\sqrt{2}$",
      "$18\\sqrt{3}$",
      "$24\\sqrt{2}$",
      "$27\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\text{AC}}=\\overline{\\text{CB}}=18$이므로 두 원 $\\text{O}$, $\\text{O}'$의 반지름의 길이는 $9$이다. 따라서 $\\overline{\\text{AO}}=9$, $\\overline{\\text{AO}'}=18+9=27$, $\\overline{\\text{O}'\\text{P}}=9$이다. $\\overline{\\text{AP}}$가 원 $\\text{O}'$의 접선이므로 $\\overline{\\text{O}'\\text{P}} \\perp \\overline{\\text{AP}}$이다. $\\angle\\text{O}'\\text{AP}=\\theta$라 하면 직각삼각형 $\\text{AO}'\\text{P}$에서 $$\\sin\\theta = \\frac{\\overline{\\text{O}'\\text{P}}}{\\overline{\\text{AO}'}} = \\frac{9}{27} = \\frac{1}{3}, \\quad \\cos\\theta = \\sqrt{1 - \\left(\\frac{1}{3}\\right)^2} = \\frac{2\\sqrt{2}}{3}$$ 원 $\\text{O}$의 중심 $\\text{O}$에서 현 $\\text{AQ}$에 내린 수선의 발을 $\\text{H}$라 하면 $$\\overline{\\text{AH}} = \\overline{\\text{OA}}\\cos\\theta = 9 \\times \\frac{2\\sqrt{2}}{3} = 6\\sqrt{2} \\implies \\overline{\\text{AQ}} = 2\\overline{\\text{AH}} = 12\\sqrt{2}$$ 따라서 $\\triangle\\text{AOQ}$의 넓이는 $$\\frac{1}{2} \\times \\overline{\\text{OA}} \\times \\overline{\\text{AQ}} \\times \\sin\\theta = \\frac{1}{2} \\times 9 \\times 12\\sqrt{2} \\times \\frac{1}{3} = 18\\sqrt{2}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "segment",
            "from": "A",
            "to": "B",
            "length": "36",
            "midpoint": "C"
          },
          {
            "type": "circle",
            "center": "O",
            "diameter": "AC"
          },
          {
            "type": "circle",
            "center": "O'",
            "diameter": "CB"
          },
          {
            "type": "tangent",
            "from": "A",
            "toCircle": "O'",
            "touch": "P",
            "intersectsOAt": "Q"
          }
        ],
        "sourceQid": "Q21"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "segment",
            "from": "A",
            "to": "B",
            "length": "36",
            "midpoint": "C"
          },
          {
            "type": "circle",
            "center": "O",
            "diameter": "AC"
          },
          {
            "type": "circle",
            "center": "O'",
            "diameter": "CB"
          },
          {
            "type": "tangent",
            "from": "A",
            "toCircle": "O'",
            "touch": "P",
            "intersectsOAt": "Q"
          }
        ],
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 반지름 관계, 접선의 수직 조건, 삼각비와 현의 이등분을 모두 통합해야 한다.",
    "level": "상",
    "primaryMethod": "접선 O'P⊥AP에서 sin θ=1/3, cos θ=2√2/3을 구하고 현 AQ=2·OA cos θ로 △AOQ 넓이를 구한다.",
    "decisiveStep": "sin θ=9/27=1/3로부터 AQ=12√2를 구해 넓이=(1/2)×9×12√2×(1/3)=18√2를 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접점의 반지름과 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "외접하는 두 원 중 한 원의 접선이 다른 원과 만드는 현과 삼각형 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_TRIG_RATIO",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q21",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "\\triangle\\text{AOQ}$의 넓이"
          }
        ],
        "method": [
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin\\theta"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos\\theta"
          },
          {
            "term": "수선의발",
            "src": "solution",
            "quote": "수선의 발을 $\\text{H}$"
          }
        ],
        "given": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "각각 지름으로 하는 두 원"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "원 $\\text{O}'$의 접선"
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
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_TWO_RIGHT_TRIANGLES",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "각을 이용한 길이"
    ],
    "content": "오른쪽 그림과 같이 $\\triangle\\text{ABC}$의 꼭짓점 $\\text{A}$에서 $\\overline{\\text{BC}}$에 내린 수선의 발을 $\\text{H}$라 할 때, $\\overline{\\text{AB}}=6$, $\\angle\\text{ABH}=30^\\circ$, $\\angle\\text{ACH}=60^\\circ$이다. $\\overline{\\text{AC}}$의 길이를 구하려고 한다.\n\n\n(1) $\\triangle\\text{ABH}$에서 $\\overline{\\text{AH}}$의 길이를 삼각비를 이용하여 풀이 과정을 자세히 쓰고 답을 구하시오. (2점) (2) $\\triangle\\text{ACH}$에서 $\\overline{\\text{AC}}$의 길이를 삼각비를 이용하여 풀이 과정을 자세히 쓰고 답을 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $3$; (2) $2\\sqrt{3}$",
    "solution": "(1) 직각삼각형 $\\text{ABH}$에서 $\\angle\\text{ABH}=30^\\circ$, $\\overline{\\text{AB}}=6$이므로 $$\\sin 30^\\circ = \\frac{\\overline{\\text{AH}}}{\\overline{\\text{AB}}} \\implies \\overline{\\text{AH}} = 6 \\sin 30^\\circ = 6 \\times \\frac{1}{2} = 3$$ (2) 직각삼각형 $\\text{ACH}$에서 $\\angle\\text{ACH}=60^\\circ$, $\\overline{\\text{AH}}=3$이므로 $$\\sin 60^\\circ = \\frac{\\overline{\\text{AH}}}{\\overline{\\text{AC}}} \\implies \\overline{\\text{AC}} = \\frac{3}{\\sin 60^\\circ} = \\frac{3}{\\frac{\\sqrt{3}}{2}} = 2\\sqrt{3}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "type": "perpendicular",
            "from": "A",
            "to": "BC",
            "foot": "H"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "6"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "A",
              "H"
            ],
            "text": "30°"
          },
          {
            "type": "angle",
            "at": "C",
            "arms": [
              "A",
              "H"
            ],
            "text": "60°"
          }
        ],
        "sourceQid": "Q22"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "type": "perpendicular",
            "from": "A",
            "to": "BC",
            "foot": "H"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "6"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "A",
              "H"
            ],
            "text": "30°"
          },
          {
            "type": "angle",
            "at": "C",
            "arms": [
              "A",
              "H"
            ],
            "text": "60°"
          }
        ],
        "sourceQid": "Q22"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소문항 안내에 따라 특수각 사인 정의를 두 번 바로 적용한다.",
    "level": "하",
    "primaryMethod": "△ABH에서 sin 30°로 높이 AH=3을 구하고, △ACH에서 sin 60°로 AC=2√3을 구한다.",
    "decisiveStep": "AH=6 sin 30°=3, AC=3/sin 60°=2√3을 단계별로 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "각을 이용한 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "높이를 공유하는 두 특수각 직각삼각형에서 변의 길이를 단계적으로 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q22",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{AC}}$의 길이"
          }
        ],
        "method": [
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 30^\\circ"
          },
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "삼각비를 이용하여"
          }
        ],
        "given": [
          {
            "term": "수선의발",
            "src": "stem",
            "quote": "수선의 발을 $\\text{H}$"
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
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SPECIAL_ANGLE_SOLVE_X",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "$\\cos 30^\\circ \\times \\tan x^\\circ = \\tan 45^\\circ - \\cos 60^\\circ$일 때, $\\sin x^\\circ \\times \\cos x^\\circ$의 값을 구하려고 한다. (단, $0^\\circ \\le x^\\circ < 90^\\circ$)\n\n\n(1) $\\cos 30^\\circ \\times \\tan x^\\circ = \\tan 45^\\circ - \\cos 60^\\circ$에서 $x$의 값을 구하는 과정을 자세히 서술하고 답을 구하시오. (4점) (2) 위 (1)에서 구한 $x$ 값을 이용하여 $\\sin x^\\circ \\times \\cos x^\\circ$의 값을 구하는 과정을 자세히 서술하고 답을 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $x=30$; (2) $\\frac{\\sqrt{3}}{4}$",
    "solution": "(1) $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, $\\tan 45^\\circ = 1$, $\\cos 60^\\circ = \\frac{1}{2}$이므로 $$\\frac{\\sqrt{3}}{2}\\tan x^\\circ = 1 - \\frac{1}{2} = \\frac{1}{2}$$ $$\\tan x^\\circ = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$$ $0^\\circ \\le x^\\circ < 90^\\circ$이므로 $x = 30$이다. (2) $x=30$을 대입하면 $$\\sin 30^\\circ \\times \\cos 30^\\circ = \\frac{1}{2} \\times \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}}{4}$$",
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
    "difficultyReason": "특수각 값을 대입해 탄젠트 값을 구하고 해당 예각을 바로 찾는다.",
    "level": "하",
    "primaryMethod": "특수각 삼각비 값을 대입해 tan x°=√3/3을 얻어 x=30을 찾고 sin 30°×cos 30°를 계산한다.",
    "decisiveStep": "(√3/2)tan x°=1/2에서 tan x°=√3/3, 즉 x=30을 구한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "특수각 삼각비 방정식에서 각 x를 구한 뒤 다른 삼각비 곱을 계산하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q23",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "\\sin x^\\circ \\times \\cos x^\\circ"
          }
        ],
        "method": [
          {
            "term": "코사인",
            "src": "stem",
            "quote": "\\cos 30^\\circ"
          },
          {
            "term": "탄젠트",
            "src": "stem",
            "quote": "\\tan x^\\circ"
          },
          {
            "term": "사인",
            "src": "stem",
            "quote": "\\sin x^\\circ"
          }
        ],
        "given": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "\\cos 30^\\circ \\times \\tan x^\\circ = \\tan 45^\\circ - \\cos 60^\\circ"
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
    "conceptClusterKey": "M3_TRIG_TAPE_FOLD_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "삼각형의 높이·넓이"
    ],
    "content": "오른쪽 그림과 같이 폭이 $4\\text{ cm}$인 종이 테이프를 $\\overline{\\text{AC}}$를 접는 선으로 하여 접었다. $\\angle\\text{ABC}=45^\\circ$일 때, $\\triangle\\text{ABC}$의 넓이를 구하려고 한다.\n\n\n(1) $\\angle\\text{ACB}$의 크기를 구하는 과정을 자세히 서술하고 답을 구하시오. (2점) (2) $\\triangle\\text{ABC}$의 넓이를 구하는 과정을 자세히 서술하고 답을 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $67.5^\\circ$; (2) $8\\sqrt{2},\\text{cm}^2$",
    "solution": "(1) 종이 테이프의 위쪽 가장자리와 아래쪽 가장자리는 서로 평행하므로 엇각의 크기가 같다. 또한 접은 각의 크기가 같으므로 $\\angle\\text{BAC}=\\angle\\text{ACB}$이다. $\\triangle\\text{ABC}$에서 $\\angle\\text{ABC}=45^\\circ$이므로 $$\\angle\\text{ACB} = \\frac{180^\\circ - 45^\\circ}{2} = 67.5^\\circ$$ (2) 꼭짓점 $\\text{A}$에서 변 $\\text{BC}$에 내린 수선의 발을 $\\text{H}$라 하면 $\\overline{\\text{AH}}$는 테이프의 폭이므로 $\\overline{\\text{AH}}=4\\text{ cm}$이다. 직각삼각형 $\\text{ABH}$에서 $\\angle\\text{ABH}=45^\\circ$이므로 $$\\overline{\\text{AB}} = \\frac{\\overline{\\text{AH}}}{\\sin 45^\\circ} = \\frac{4}{\\frac{\\sqrt{2}}{2}} = 4\\sqrt{2}\\text{ (cm)}$$ (1)에서 $\\angle\\text{BAC}=\\angle\\text{ACB}$이므로 $\\triangle\\text{ABC}$는 $\\overline{\\text{BC}}=\\overline{\\text{AB}}=4\\sqrt{2}\\text{ cm}$인 이등변삼각형이다. 따라서 $\\triangle\\text{ABC}$의 넓이는 $$\\frac{1}{2} \\times \\overline{\\text{BC}} \\times \\overline{\\text{AH}} = \\frac{1}{2} \\times 4\\sqrt{2} \\times 4 = 8\\sqrt{2}\\text{ (cm}^2\\text{)}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "tapeFold",
            "width": "4 cm",
            "foldLine": "AC",
            "angleABC": "45°"
          }
        ],
        "sourceQid": "Q24"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "tapeFold",
            "width": "4 cm",
            "foldLine": "AC",
            "angleABC": "45°"
          }
        ],
        "sourceQid": "Q24"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접기와 엇각 성질로 이등변삼각형을 유도한 뒤 삼각비로 밑변을 구한다.",
    "level": "중",
    "primaryMethod": "접기·평행선 엇각으로 △ABC가 이등변삼각형임을 보이고 테이프 폭 4 cm와 sin 45°로 밑변을 구한다.",
    "decisiveStep": "BC=AB=4/sin 45°=4√2임을 구해 넓이=(1/2)×4√2×4=8√2를 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "삼각형의 높이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "종이 테이프 접기에서 이등변삼각형 성질과 삼각비를 결합해 넓이를 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q24",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "\\triangle\\text{ABC}$의 넓이"
          }
        ],
        "method": [
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 45^\\circ"
          },
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "이등변삼각형이다"
          }
        ],
        "given": [
          {
            "term": "수선의발",
            "src": "solution",
            "quote": "수선의 발을 $\\text{H}$"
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
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_BROKEN_PLATE_RADIUS",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "현의 수직이등분선과 중심"
    ],
    "content": "오른쪽 그림은 원 모양의 접시를 떨어뜨려 깨진 조각들이다.\n\n\n(1) 깨진 접시의 원의 중심을 찾으려고 한다. 사용한 원의 성질을 한 문장으로 서술하시오. (2점) (2) 깨진 접시의 조각에서 현 $\\text{AB}$의 길이가 $24\\text{ cm}$이고, 현 $\\text{AB}$의 중점 $\\text{M}$을 지나고 현 $\\text{AB}$에 수직인 직선이 원호와 만나는 점을 $\\text{C}$라 할 때 $\\overline{\\text{CM}}=6\\text{ cm}$이다. 이 접시의 반지름의 길이를 구하는 과정을 자세히 서술하고 답을 구하시오. (3점)",
    "choices": [],
    "answer": "(1) 원의 중심은 서로 다른 두 현의 수직이등분선의 교점이다.; (2) $15,\\text{cm}$",
    "solution": "(1) 원의 중심은 현의 수직이등분선 위에 있으므로, 서로 다른 두 현의 수직이등분선의 교점이 원의 중심이다. (2) 접시의 반지름의 길이를 $r\\text{ cm}$라 하자. 점 $\\text{M}$은 현 $\\text{AB}$의 중점이므로 $\\overline{\\text{AM}} = \\frac{24}{2} = 12\\text{ (cm)}$이고, $\\overline{\\text{OM}} = r - 6\\text{ (cm)}$이다. 직각삼각형 $\\text{OMA}$에서 피타고라스 정리에 의해 $$\\begin{aligned} r^2 &= (r - 6)^2 + 12^2 \\ r^2 &= r^2 - 12r + 36 + 144 \\ 12r &= 180 \\\\ implies r = 15 \\end{aligned}$$ 따라서 접시의 반지름의 길이는 $15\\text{ cm}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "brokenPlateArc",
            "chord": "AB",
            "length": "24 cm",
            "midpoint": "M",
            "sagitta": "CM",
            "sagittaLength": "6 cm"
          }
        ],
        "sourceQid": "Q25"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 및 그래프 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "brokenPlateArc",
            "chord": "AB",
            "length": "24 cm",
            "midpoint": "M",
            "sagitta": "CM",
            "sagittaLength": "6 cm"
          }
        ],
        "sourceQid": "Q25"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 r을 미지수로 두고 피타고라스 정리로 이차항을 소거해 일차방정식을 푼다.",
    "level": "중",
    "primaryMethod": "두 현의 수직이등분선 교점으로 중심을 찾고, r²=(r-6)²+12²을 풀어 반지름 r=15를 구한다.",
    "decisiveStep": "OM=r-6, AM=12에 피타고라스 정리를 적용해 12r=180, r=15를 구한다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "현의 수직이등분선과 중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "깨진 원판의 현과 활꼴 높이로 원래 원의 반지름을 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_CENTER_CONSTRUCTION",
      "CC_CIRCLE_CHORD_PERP_BISECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마중_2학기_중간_중3_유사_Q25",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이"
          }
        ],
        "method": [
          {
            "term": "수직이등분선",
            "src": "solution",
            "quote": "현의 수직이등분선"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리에 의해"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 모양의 접시"
          },
          {
            "term": "현",
            "src": "stem",
            "quote": "현 $\\text{AB}$"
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
