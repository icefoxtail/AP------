/* 2022학년도 풍덕중 중3 2학기 중간고사 유사시험지 */
window.examTitle = "22_풍덕중_2학기_중간_중3_유사";
window.examDisplayTitle = "22_풍덕중_2학기_중간_중3_유사";
window.examMeta = {
  "stem": "22_풍덕중_2학기_중간_중3_유사",
  "sourceArchiveFile": "original/middle/m3/2mid/22_풍덕중_2학기_중간_중3_수학.js",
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
    "content": "오른쪽 직각삼각형 $\\text{ABC}$에서 $\\angle\\text{B}=90^\\circ$, $\\overline{\\text{AB}}=12$, $\\overline{\\text{BC}}=5$, $\\overline{\\text{AC}}=13$일 때, $\\cos A$의 값은?",
    "choices": [
      "$\\frac{5}{13}$",
      "$\\frac{5}{12}$",
      "$\\frac{12}{5}$",
      "$\\frac{12}{13}$",
      "$\\frac{13}{12}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\text{ABC}$에서 $\\angle\\text{B}=90^\\circ$이므로 빗변은 $\\overline{\\text{AC}}=13$이고, $\\angle\\text{A}$와 이웃한 변은 $\\overline{\\text{AB}}=12$이다. $$\\cos A = \\frac{\\overline{\\text{AB}}}{\\overline{\\text{AC}}} = \\frac{12}{13}$$ 따라서 정답은 ④이다.",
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
            "target": "AB",
            "text": "12"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "5"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "13"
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
            "rightAngle": "B"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "12"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "5"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "13"
          }
        ],
        "sourceQid": "Q01"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 코사인 정의를 바로 적용한다.",
    "level": "하",
    "primaryMethod": "직각삼각형에서 빗변 AC=13과 각 A의 밑변 AB=12의 비로 cos A를 구한다.",
    "decisiveStep": "cos A = AB/AC = 12/13을 바로 읽는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": "TPL_TRIG_RATIO_BASIC_RELATION",
      "why": "세 변이 주어진 직각삼각형에서 코사인 값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "코사인",
            "src": "stem",
            "quote": "\\cos A$의 값"
          }
        ],
        "method": [
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos A = \\frac{\\overline{\\text{AB}}}{\\overline{\\text{AC}}}"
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
    "conceptClusterKey": "M3_TRIG_SPECIAL_ANGLE_EVAL",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "식 $\\tan 60^\\circ \\times \\sin 30^\\circ$의 값을 구하면?",
    "choices": [
      "$\\frac{\\sqrt{3}}{2}$",
      "$0$",
      "$\\frac{1}{2}$",
      "$1$",
      "$\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$\\tan 60^\\circ = \\sqrt{3}$, $\\sin 30^\\circ = \\frac{1}{2}$이므로 $$\\tan 60^\\circ \\times \\sin 30^\\circ = \\sqrt{3} \\times \\frac{1}{2} = \\frac{\\sqrt{3}}{2}$$ 따라서 정답은 ①이다.",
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
    "difficultyReason": "특수각의 삼각비 값을 대입해 한 번 곱한다.",
    "level": "하",
    "primaryMethod": "tan 60°=√3과 sin 30°=1/2를 대입해 곱셈을 계산한다.",
    "decisiveStep": "√3 × (1/2) = √3/2를 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "특수각 60°와 30°의 삼각비 곱을 계산하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "\\tan 60^\\circ \\times \\sin 30^\\circ"
          }
        ],
        "method": [
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 60^\\circ = \\sqrt{3}"
          },
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 30^\\circ = \\frac{1}{2}"
          }
        ],
        "given": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "\\tan 60^\\circ \\times \\sin 30^\\circ"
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
    "variationType": "CONDITION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_BOUNDARY_ANGLES",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "다음 보기 중에서 옳은 것을 모두 찾은 것은?\n\n\n[보기] ㄱ. $\\sin 0^\\circ = 1$ ㄴ. $\\cos 0^\\circ = 1$ ㄷ. $\\tan 0^\\circ = 0$ ㄹ. $\\sin 90^\\circ = 0$ ㅁ. $\\cos 90^\\circ = 0$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ, ㅁ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ, ㅁ",
      "ㄱ, ㄷ, ㅁ"
    ],
    "answer": "②",
    "solution": "$0^\\circ$와 $90^\\circ$의 삼각비의 값은 다음과 같다. $$\\sin 0^\\circ = 0, \\quad \\cos 0^\\circ = 1, \\quad \\tan 0^\\circ = 0, \\quad \\sin 90^\\circ = 1, \\quad \\cos 90^\\circ = 0$$ 따라서 옳은 것은 ㄴ, ㄷ, ㅁ이므로 정답은 ②이다.",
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
    "difficultyReason": "0°와 90°의 삼각비 기본값을 바로 판별한다.",
    "level": "하",
    "primaryMethod": "0°와 90°의 sin, cos, tan 값을 확인해 참인 보기를 모두 고른다.",
    "decisiveStep": "cos 0°=1, tan 0°=0, cos 90°=0이 참이고 나머지 둘은 거짓임을 판별한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "sin·cos·tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "0°와 90°의 삼각비 값을 참·거짓으로 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것을 모두 찾은 것"
          }
        ],
        "method": [
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 0^\\circ = 0"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos 0^\\circ = 1"
          },
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 0^\\circ = 0"
          }
        ],
        "given": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "삼각비의 값"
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
    "conceptClusterKey": "M3_TRIG_45_45_90_SIDES",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "직각삼각형의 변"
    ],
    "content": "오른쪽 직각삼각형 $\\text{ABC}$에서 $\\angle\\text{B}=90^\\circ$, $\\angle\\text{A}=45^\\circ$, $\\overline{\\text{BC}}=7$, $\\overline{\\text{AB}}=x$, $\\overline{\\text{AC}}=y$일 때, $\\angle\\text{A}$의 삼각비를 이용하여 $x+y$의 값을 구한 것은?",
    "choices": [
      "$7$",
      "$14$",
      "$7+7\\sqrt{2}$",
      "$7+7\\sqrt{3}$",
      "$14\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "직각삼각형 $\\text{ABC}$에서 $\\angle\\text{B}=90^\\circ$, $\\angle\\text{A}=45^\\circ$, $\\overline{\\text{BC}}=7$이므로 $$\\tan 45^\\circ = \\frac{\\overline{\\text{BC}}}{\\overline{\\text{AB}}} = \\frac{7}{x} = 1 \\implies x = 7$$ $$\\sin 45^\\circ = \\frac{\\overline{\\text{BC}}}{\\overline{\\text{AC}}} = \\frac{7}{y} = \\frac{\\sqrt{2}}{2} \\implies y = 7\\sqrt{2}$$ 따라서 $x + y = 7 + 7\\sqrt{2}$이다. 정답은 ③이다.",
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
            "type": "angle",
            "at": "A",
            "arms": [
              "B",
              "C"
            ],
            "text": "45°"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "7"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "x"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "y"
          }
        ],
        "sourceQid": "Q04"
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
            "type": "angle",
            "at": "A",
            "arms": [
              "B",
              "C"
            ],
            "text": "45°"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "7"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "x"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "y"
          }
        ],
        "sourceQid": "Q04"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "45°의 삼각비를 이용해 두 변을 바로 구한다.",
    "level": "하",
    "primaryMethod": "tan 45°=7/x에서 x=7을 구하고 sin 45°=7/y에서 y=7√2를 구해 더한다.",
    "decisiveStep": "x=7, y=7√2를 구해 x+y=7+7√2를 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "직각삼각형의 변"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "45° 직각이등변삼각형에서 두 변의 길이 합을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q04",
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
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 45^\\circ"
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "M3_CIRCLE_CHORD_RADIUS_EQ",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심거리와 현의 길이"
    ],
    "content": "오른쪽 원 $\\text{O}$에서 한 현의 길이가 $12\\text{ cm}$이고 원의 중심 $\\text{O}$에서 이 현까지의 거리가 $5\\text{ cm}$일 때, 중심 $\\text{O}$에서 길이가 $10\\text{ cm}$인 다른 현까지의 거리 $x\\text{ cm}$에서 $x$의 값은?",
    "choices": [
      "$4$",
      "$4.5$",
      "$5$",
      "$5.5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "원의 중심에서 현에 내린 수선은 현을 이등분하므로 첫 번째 현의 절반 길이는 $\\frac{12}{2}=6\\text{ cm}$이다. 원의 반지름을 $r\\text{ cm}$라 하면 $$r^2 = 6^2 + 5^2 = 36 + 25 = 61$$ 두 번째 현의 절반 길이는 $\\frac{10}{2}=5\\text{ cm}$이고 중심거리가 $x\\text{ cm}$이므로 $$x^2 + 5^2 = r^2 = 61 \\implies x^2 = 36 \\implies x = 6$$ 따라서 정답은 ⑤이다.",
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
            "type": "chord",
            "length": "12 cm",
            "distance": "5 cm"
          },
          {
            "type": "chord",
            "length": "10 cm",
            "distance": "x cm"
          }
        ],
        "sourceQid": "Q05"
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
            "type": "chord",
            "length": "12 cm",
            "distance": "5 cm"
          },
          {
            "type": "chord",
            "length": "10 cm",
            "distance": "x cm"
          }
        ],
        "sourceQid": "Q05"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현의 수직이등분선과 피타고라스 정리를 두 번 바로 적용한다.",
    "level": "하",
    "primaryMethod": "첫 현으로 r²=6²+5²=61을 구하고 두 번째 현에서 x²+5²=61을 풀어 x=6을 구한다.",
    "decisiveStep": "r²=61을 공유해 x²=61-25=36, 즉 x=6을 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심거리와 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "반지름이 같은 원에서 두 현의 길이와 중심거리를 연결하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$x$의 값"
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
    "content": "오른쪽 원 $\\text{O}$ 밖의 한 점 $\\text{P}$에서 원 $\\text{O}$에 그은 두 접선의 접점을 각각 $\\text{A}$, $\\text{B}$라 하자. $\\overline{\\text{PA}}=8\\text{ cm}$, $\\overline{\\text{PB}}=x\\text{ cm}$일 때, $x$의 값을 구하면?",
    "choices": [
      "$8$",
      "$6$",
      "$7$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "원 밖의 한 점 $\\text{P}$에서 원에 그은 두 접선의 길이는 같으므로 $$x = \\overline{\\text{PB}} = \\overline{\\text{PA}} = 8$$ 따라서 정답은 ①이다.",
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
            "type": "tangentPair",
            "from": "P",
            "touches": [
              "A",
              "B"
            ]
          },
          {
            "type": "label",
            "target": "PA",
            "text": "8 cm"
          },
          {
            "type": "label",
            "target": "PB",
            "text": "x cm"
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
            "type": "circle",
            "center": "O"
          },
          {
            "type": "tangentPair",
            "from": "P",
            "touches": [
              "A",
              "B"
            ]
          },
          {
            "type": "label",
            "target": "PA",
            "text": "8 cm"
          },
          {
            "type": "label",
            "target": "PB",
            "text": "x cm"
          }
        ],
        "sourceQid": "Q06"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선의 길이가 같다는 기본 성질을 한 번에 적용한다.",
    "level": "하",
    "primaryMethod": "원 밖의 한 점에서 원에 그은 두 접선의 길이가 같다는 성질로 x=8을 구한다.",
    "decisiveStep": "PB = PA = 8임을 바로 적용한다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "한 점에서 그은 두 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "한 점에서 그은 두 접선의 길이가 같음을 확인하는 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "접선의길이",
            "src": "solution",
            "quote": "두 접선의 길이는 같으므로"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "두 접선의 접점"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $\\text{O}$"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_COLLINEAR_TANGENTS",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "한 점에서 그은 두 접선"
    ],
    "content": "오른쪽 그림과 같이 선분 $\\text{PQ}$가 점 $\\text{B}$에서 원 $\\text{O}$에 접하고, $\\overline{\\text{PA}}$, $\\overline{\\text{QC}}$도 원 $\\text{O}$의 접선(접점은 각각 $\\text{A}$, $\\text{C}$)일 때, $\\overline{\\text{PA}}=9\\text{ cm}$, $\\overline{\\text{PQ}}=15\\text{ cm}$, $\\overline{\\text{QC}}=x\\text{ cm}$라 하면 $x$의 값은?",
    "choices": [
      "$4$",
      "$4.5$",
      "$5$",
      "$6$",
      "$7.5$"
    ],
    "answer": "④",
    "solution": "점 $\\text{P}$에서 원 $\\text{O}$에 그은 두 접선의 길이가 같으므로 $\\overline{\\text{PB}} = \\overline{\\text{PA}} = 9\\text{ cm}$이다. 세 점 $\\text{P}$, $\\text{B}$, $\\text{Q}$가 이 순서대로 한 직선 위에 있으므로 $$\\overline{\\text{QB}} = \\overline{\\text{PQ}} - \\overline{\\text{PB}} = 15 - 9 = 6\\text{ (cm)}$$ 점 $\\text{Q}$에서 원 $\\text{O}$에 그은 두 접선의 길이도 같으므로 $x = \\overline{\\text{QC}} = \\overline{\\text{QB}} = 6$이다. 정답은 ④이다.",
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
            "type": "tangent",
            "from": "P",
            "to": "Q",
            "touch": "B"
          },
          {
            "type": "tangent",
            "from": "P",
            "touch": "A",
            "label": "9 cm"
          },
          {
            "type": "tangent",
            "from": "Q",
            "touch": "C",
            "label": "x cm"
          },
          {
            "type": "label",
            "target": "PQ",
            "text": "15 cm"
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
            "type": "circle",
            "center": "O"
          },
          {
            "type": "tangent",
            "from": "P",
            "to": "Q",
            "touch": "B"
          },
          {
            "type": "tangent",
            "from": "P",
            "touch": "A",
            "label": "9 cm"
          },
          {
            "type": "tangent",
            "from": "Q",
            "touch": "C",
            "label": "x cm"
          },
          {
            "type": "label",
            "target": "PQ",
            "text": "15 cm"
          }
        ],
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 길이 상등 성질을 두 번 순차적으로 적용한다.",
    "level": "하",
    "primaryMethod": "PB=PA=9를 구한 뒤 QB=15-9=6을 얻고 QC=QB로 x=6을 구한다.",
    "decisiveStep": "QB = PQ - PB = 15 - 9 = 6이므로 QC = QB = 6이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "한 점에서 그은 두 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "공통접선 위 두 점에서 그은 접선의 길이를 연쇄적으로 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$x$의 값"
          }
        ],
        "method": [
          {
            "term": "접선의길이",
            "src": "solution",
            "quote": "두 접선의 길이가 같으므로"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $\\text{O}$"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "원 $\\text{O}$의 접선"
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
    "conceptClusterKey": "M3_TRIG_TWO_RIGHT_TRIANGLES",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "각을 이용한 길이"
    ],
    "content": "오른쪽 그림과 같은 $\\triangle\\text{ABC}$에서 꼭짓점 $\\text{A}$에서 $\\overline{\\text{BC}}$에 내린 수선의 발을 $\\text{H}$라고 하자. $\\overline{\\text{AB}}=8$, $\\angle\\text{B}=60^\\circ$, $\\angle\\text{HAC}=45^\\circ$일 때, $\\overline{\\text{AC}}$의 길이는?",
    "choices": [
      "$4\\sqrt{3}$",
      "$4\\sqrt{6}$",
      "$6\\sqrt{2}$",
      "$6\\sqrt{3}$",
      "$8\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "$\\overline{\\text{AH}} \\perp \\overline{\\text{BC}}$이므로 직각삼각형 $\\text{ABH}$에서 $$\\overline{\\text{AH}} = \\overline{\\text{AB}}\\sin 60^\\circ = 8 \\times \\frac{\\sqrt{3}}{2} = 4\\sqrt{3}$$ 직각삼각형 $\\text{AHC}$에서 $\\angle\\text{HAC}=45^\\circ$이므로 $$\\cos 45^\\circ = \\frac{\\overline{\\text{AH}}}{\\overline{\\text{AC}}} \\implies \\overline{\\text{AC}} = \\frac{4\\sqrt{3}}{\\frac{\\sqrt{2}}{2}} = 4\\sqrt{6}$$ 따라서 정답은 ②이다.",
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
            "text": "8"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "A",
              "H"
            ],
            "text": "60°"
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "H",
              "C"
            ],
            "text": "45°"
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
            "text": "8"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "A",
              "H"
            ],
            "text": "60°"
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "H",
              "C"
            ],
            "text": "45°"
          }
        ],
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선 AH를 매개로 두 특수각 직각삼각형을 연쇄 계산한다.",
    "level": "중",
    "primaryMethod": "△ABH에서 AH=8 sin 60°=4√3을 구하고 △AHC에서 AC=AH/cos 45°=4√6을 구한다.",
    "decisiveStep": "AH=4√3을 구해 AC=4√3/(√2/2)=4√6으로 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "각을 이용한 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "높이 AH를 공유하는 두 직각삼각형에서 빗변 AC를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q08",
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
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 60^\\circ"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos 45^\\circ"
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
    "conceptClusterKey": "M3_TRIG_UNIT_QUARTER_CIRCLE",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\sin 38^\\circ\\approx 0.62$, $\\cos 38^\\circ\\approx 0.79$, $\\tan 38^\\circ\\approx 0.78$일 때, $\\sin 38^\\circ - \\cos 38^\\circ + \\tan 38^\\circ$의 값을 구하면?",
    "choices": [
      "$0.45$",
      "$0.51$",
      "$0.57$",
      "$0.59$",
      "$0.61$"
    ],
    "answer": "⑤",
    "solution": "주어진 사분원의 반지름의 길이가 $1$이므로 사인, 코사인, 탄젠트 값을 나타내는 선분의 길이를 그대로 대입하면 $$\\sin 38^\\circ - \\cos 38^\\circ + \\tan 38^\\circ \\approx 0.62 - 0.79 + 0.78 = 0.61$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "quarterCircle",
            "center": "O",
            "radius": 1
          },
          {
            "type": "angle",
            "at": "O",
            "text": "38°"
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
            "type": "quarterCircle",
            "center": "O",
            "radius": 1
          },
          {
            "type": "angle",
            "at": "O",
            "text": "38°"
          }
        ],
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 세 소수 값을 식에 그대로 대입해 덧셈·뺄셈한다.",
    "level": "하",
    "primaryMethod": "사분원에서 주어진 sin 38°, cos 38°, tan 38°의 소수 근삿값을 식에 대입해 가감한다.",
    "decisiveStep": "0.62 - 0.79 + 0.78 = 0.61을 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "반지름 1인 사분원에서 주어진 삼각비 근삿값의 합차를 계산하는 문항"
    },
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_DECIMAL_ADDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "\\sin 38^\\circ - \\cos 38^\\circ + \\tan 38^\\circ"
          }
        ],
        "method": [
          {
            "term": "사인",
            "src": "stem",
            "quote": "\\sin 38^\\circ"
          },
          {
            "term": "코사인",
            "src": "stem",
            "quote": "\\cos 38^\\circ"
          },
          {
            "term": "탄젠트",
            "src": "stem",
            "quote": "\\tan 38^\\circ"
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
    "conceptClusterKey": "M3_TRIG_PARALLELOGRAM_AREA",
    "category": "삼각비의 활용 > 평면도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "평면도형",
      "다각형의 길이·넓이"
    ],
    "content": "오른쪽 $\\square\\text{ABCD}$에서 $\\angle\\text{A}=\\angle\\text{C}=150^\\circ$, $\\angle\\text{D}=30^\\circ$, $\\overline{\\text{BC}}=8\\text{ cm}$, $\\overline{\\text{AB}}=x\\text{ cm}$이고 $\\square\\text{ABCD}$의 넓이가 $20\\text{ cm}^2$일 때, $x$의 값을 구하면?",
    "choices": [
      "$4$",
      "$\\frac{9}{2}$",
      "$5$",
      "$\\frac{11}{2}$",
      "$6$"
    ],
    "answer": "③",
    "solution": "사각형 $\\text{ABCD}$의 내각의 합은 $360^\\circ$이므로 $$\\angle\\text{B} = 360^\\circ - (150^\\circ + 150^\\circ + 30^\\circ) = 30^\\circ$$ 마주 보는 두 각의 크기가 각각 같으므로 $\\square\\text{ABCD}$는 평행사변형이다. 따라서 넓이는 $$8 \\times x \\times \\sin 30^\\circ = 20 \\implies 8 \\times x \\times \\frac{1}{2} = 20 \\implies 4x = 20 \\implies x = 5$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "parallelogram",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ]
          },
          {
            "type": "angle",
            "at": "A",
            "text": "150°"
          },
          {
            "type": "angle",
            "at": "C",
            "text": "150°"
          },
          {
            "type": "angle",
            "at": "D",
            "text": "30°"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "8 cm"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "x cm"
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
            "type": "parallelogram",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ]
          },
          {
            "type": "angle",
            "at": "A",
            "text": "150°"
          },
          {
            "type": "angle",
            "at": "C",
            "text": "150°"
          },
          {
            "type": "angle",
            "at": "D",
            "text": "30°"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "8 cm"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "x cm"
          }
        ],
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 각의 조건으로 평행사변형임을 확인하고 넓이 식에서 미지수를 구한다.",
    "level": "중",
    "primaryMethod": "∠B=30°를 구해 평행사변형임을 확인한 뒤 넓이 식 8·x sin 30°=20에서 x를 구한다.",
    "decisiveStep": "4x=20에서 x=5를 구한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "평면도형",
      "l4": "다각형의 길이·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "사각형 내각 조건으로 평행사변형임을 판별하고 삼각비 넓이 공식으로 변을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_PARALLELOGRAM_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "$x$의 값"
          }
        ],
        "method": [
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 30^\\circ"
          }
        ],
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $20\\text{ cm}^2$"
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
    "conceptClusterKey": "M3_TRIG_ANGLE_BISECTOR_RATIO",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "각을 이용한 길이"
    ],
    "content": "오른쪽 그림과 같은 직각삼각형 $\\text{ABC}$에서 $\\angle\\text{B}=90^\\circ$, $\\angle\\text{A}=30^\\circ$, $\\overline{\\text{AB}}=6\\sqrt{3}\\text{ cm}$이고 $\\overline{\\text{CD}}$가 $\\angle\\text{C}$의 이등분선일 때, $\\overline{\\text{AD}}$의 길이를 구하면?",
    "choices": [
      "$4\\sqrt{3}\\text{ cm}$",
      "$2\\sqrt{3}\\text{ cm}$",
      "$3\\sqrt{3}\\text{ cm}$",
      "$6\\sqrt{3}-2\\text{ cm}$",
      "$6\\sqrt{3}-\\sqrt{2}\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "직각삼각형 $\\text{ABC}$에서 $\\angle\\text{B}=90^\\circ$, $\\angle\\text{A}=30^\\circ$, $\\overline{\\text{AB}}=6\\sqrt{3}\\text{ cm}$이므로 $$\\overline{\\text{BC}} = \\overline{\\text{AB}}\\tan 30^\\circ = 6\\sqrt{3} \\times \\frac{\\sqrt{3}}{3} = 6\\text{ (cm)}$$ $$\\overline{\\text{AC}} = \\frac{\\overline{\\text{BC}}}{\\sin 30^\\circ} = 2 \\times 6 = 12\\text{ (cm)}$$ $\\overline{\\text{CD}}$가 $\\angle\\text{C}$의 이등분선이므로 각의 이등분선의 성질에 의해 $$\\overline{\\text{AD}} : \\overline{\\text{DB}} = \\overline{\\text{AC}} : \\overline{\\text{BC}} = 12 : 6 = 2 : 1$$ 따라서 $\\overline{\\text{AD}} = \\frac{2}{3}\\overline{\\text{AB}} = \\frac{2}{3} \\times 6\\sqrt{3} = 4\\sqrt{3}\\text{ (cm)}$이다. 정답은 ①이다.",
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
            "type": "angleBisector",
            "from": "C",
            "to": "AB",
            "foot": "D"
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "B",
              "C"
            ],
            "text": "30°"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "6√3 cm"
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
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "rightAngle": "B"
          },
          {
            "type": "angleBisector",
            "from": "C",
            "to": "AB",
            "foot": "D"
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "B",
              "C"
            ],
            "text": "30°"
          },
          {
            "type": "label",
            "target": "AB",
            "text": "6√3 cm"
          }
        ],
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각으로 두 변을 구한 뒤 내각의 이등분선 비례 성질을 결합해야 한다.",
    "level": "중",
    "primaryMethod": "30°-60°-90° 삼각형에서 BC=6, AC=12를 구한 뒤 각의 이등분선 정리로 AD를 비례배분한다.",
    "decisiveStep": "AD:DB=AC:BC=2:1이므로 AD=(2/3)×6√3=4√3 cm이다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "각을 이용한 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "직각삼각형의 삼각비와 각의 이등분선 성질을 결합한 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES",
      "CC_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{AD}}$의 길이"
          }
        ],
        "method": [
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 30^\\circ"
          },
          {
            "term": "이등분선",
            "src": "stem",
            "quote": "이등분선"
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
    "conceptClusterKey": "M3_TRIG_CONE_VOLUME",
    "category": "삼각비 > 삼각비와 길이",
    "tags": [
      "삼각비",
      "삼각비와 길이",
      "각을 이용한 길이"
    ],
    "content": "다음 그림과 같이 모선의 길이가 $8\\text{ cm}$인 원뿔이 있다. 모선과 밑면이 이루는 각의 크기가 $30^\\circ$일 때, 이 원뿔의 부피를 구하면?",
    "choices": [
      "$32\\pi\\text{ cm}^3$",
      "$48\\pi\\text{ cm}^3$",
      "$64\\pi\\text{ cm}^3$",
      "$64\\sqrt{3}\\pi\\text{ cm}^3$",
      "$96\\pi\\text{ cm}^3$"
    ],
    "answer": "③",
    "solution": "원뿔의 높이를 $h\\text{ cm}$, 밑면의 반지름의 길이를 $r\\text{ cm}$라 하면 모선의 길이가 $8\\text{ cm}$, 모선과 밑면이 이루는 각이 $30^\\circ$이므로 $$h = 8\\sin 30^\\circ = 8 \\times \\frac{1}{2} = 4\\text{ (cm)}$$ $$r = 8\\cos 30^\\circ = 8 \\times \\frac{\\sqrt{3}}{2} = 4\\sqrt{3}\\text{ (cm)}$$ 따라서 원뿔의 부피는 $$\\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi (4\\sqrt{3})^2 \\times 4 = \\frac{1}{3}\\pi \\times 48 \\times 4 = 64\\pi\\text{ (cm}^3\\text{)}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "cone",
            "slant": "8 cm",
            "baseAngle": "30°"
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
            "type": "cone",
            "slant": "8 cm",
            "baseAngle": "30°"
          }
        ],
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각비로 높이와 반지름을 모두 구한 뒤 원뿔 부피 공식을 적용한다.",
    "level": "중",
    "primaryMethod": "삼각비로 원뿔의 높이 h=4와 밑면 반지름 r=4√3을 구한 뒤 부피 공식 (1/3)πr²h에 대입한다.",
    "decisiveStep": "r=4√3, h=4를 구해 (1/3)π×48×4=64π를 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비와 길이",
      "l4": "각을 이용한 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "원뿔의 모선과 밑면 각도로 높이와 반지름을 구해 부피를 계산하는 문항"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "사인",
            "src": "solution",
            "quote": "8\\sin 30^\\circ"
          }
        ],
        "method": [
          {
            "term": "코사인",
            "src": "solution",
            "quote": "8\\cos 30^\\circ"
          }
        ],
        "given": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름의 길이"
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
    "conceptClusterKey": "M3_TRIG_15_DEG_FROM_ISOSCELES",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "보조선 활용"
    ],
    "content": "오른쪽 그림과 같이 $\\overline{\\text{AB}}=\\overline{\\text{AC}}=4\\text{ cm}$, $\\angle\\text{BAC}=30^\\circ$인 이등변삼각형 $\\text{ABC}$를 이용하여 $\\tan 15^\\circ$의 값을 구하면?",
    "choices": [
      "$\\sqrt{2}-1$",
      "$2-\\sqrt{3}$",
      "$\\frac{\\sqrt{3}}{2}$",
      "$2-\\sqrt{2}$",
      "$\\sqrt{3}-1$"
    ],
    "answer": "②",
    "solution": "$\\triangle\\text{ABC}$는 $\\overline{\\text{AB}}=\\overline{\\text{AC}}=4\\text{ cm}$인 이등변삼각형이고 $\\angle\\text{BAC}=30^\\circ$이므로 $$\\angle\\text{B} = \\angle\\text{C} = \\frac{180^\\circ - 30^\\circ}{2} = 75^\\circ$$ 꼭짓점 $\\text{C}$에서 변 $\\text{AB}$에 내린 수선의 발을 $\\text{H}$라 하면 직각삼각형 $\\text{AHC}$에서 $$\\overline{\\text{AH}} = 4\\cos 30^\\circ = 2\\sqrt{3}\\text{ (cm)}, \\quad \\overline{\\text{CH}} = 4\\sin 30^\\circ = 2\\text{ (cm)}$$ 따라서 $\\overline{\\text{BH}} = \\overline{\\text{AB}} - \\overline{\\text{AH}} = 4 - 2\\sqrt{3}\\text{ (cm)}$이다. 직각삼각형 $\\text{BCH}$에서 $\\angle\\text{BCH} = 90^\\circ - 75^\\circ = 15^\\circ$이므로 $$\\tan 15^\\circ = \\frac{\\overline{\\text{BH}}}{\\overline{\\text{CH}}} = \\frac{4 - 2\\sqrt{3}}{2} = 2 - \\sqrt{3}$$ 따라서 정답은 ②이다.",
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
            "type": "label",
            "target": "AB",
            "text": "4 cm"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "4 cm"
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "B",
              "C"
            ],
            "text": "30°"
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
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "type": "label",
            "target": "AB",
            "text": "4 cm"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "4 cm"
          },
          {
            "type": "angle",
            "at": "A",
            "arms": [
              "B",
              "C"
            ],
            "text": "30°"
          }
        ],
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수선 보조선을 그어 15° 직각삼각형을 만들어야 한다.",
    "level": "중",
    "primaryMethod": "C에서 AB에 수선 CH를 내려 30°-60°-90° 삼각형으로 AH, CH를 구하고 BH/CH로 tan 15°를 구한다.",
    "decisiveStep": "∠BCH=15°, BH=4-2√3, CH=2에서 tan 15°=(4-2√3)/2=2-√3을 얻는다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "보조선 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "꼭지각이 30°인 이등변삼각형에 수선을 내려 tan 15°를 유도하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "탄젠트",
            "src": "stem",
            "quote": "\\tan 15^\\circ$의 값"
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
            "quote": "4\\cos 30^\\circ"
          },
          {
            "term": "사인",
            "src": "solution",
            "quote": "4\\sin 30^\\circ"
          }
        ],
        "given": [
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "이등변삼각형 $\\text{ABC}$"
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
    "conceptClusterKey": "M3_CIRCLE_RECTANGLE_TANGENT_PERIM",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "다음 그림에서 원 $\\text{O}$는 $\\overline{\\text{AB}}=8\\text{ cm}$, $\\overline{\\text{BC}}=12\\text{ cm}$인 직사각형 $\\text{ABCD}$의 세 변 $\\overline{\\text{AB}}$, $\\overline{\\text{BC}}$, $\\overline{\\text{AD}}$와 선분 $\\overline{\\text{DE}}$에 접하고, 네 점 $\\text{P}$, $\\text{Q}$, $\\text{R}$, $\\text{S}$는 그 접점(차례로 $\\overline{\\text{AD}}$, $\\overline{\\text{AB}}$, $\\overline{\\text{BC}}$, $\\overline{\\text{DE}}$ 위)일 때, $\\triangle\\text{DEC}$의 둘레의 길이를 구하면?",
    "choices": [
      "$20\\text{ cm}$",
      "$21\\text{ cm}$",
      "$22\\text{ cm}$",
      "$23\\text{ cm}$",
      "$24\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "직사각형 $\\text{ABCD}$의 높이 $\\overline{\\text{AB}}=8\\text{ cm}$이므로 내접하는 원 $\\text{O}$의 반지름의 길이는 $4\\text{ cm}$이다. 따라서 $\\overline{\\text{AP}}=\\overline{\\text{AQ}}=4\\text{ cm}$, $\\overline{\\text{BR}}=\\overline{\\text{BQ}}=4\\text{ cm}$이다. $\\overline{\\text{AD}}=12\\text{ cm}$이므로 $\\overline{\\text{DP}}=12-4=8\\text{ (cm)}$이고, 접선의 길이 성질에 의해 $\\overline{\\text{DS}}=\\overline{\\text{DP}}=8\\text{ cm}$, $\\overline{\\text{ES}}=\\overline{\\text{ER}}$이다. 또 $\\overline{\\text{EC}} = \\overline{\\text{BC}} - \\overline{\\text{BR}} - \\overline{\\text{ER}} = 12 - 4 - \\overline{\\text{ER}} = 8 - \\overline{\\text{ER}}$이므로 $$\\begin{aligned} (\\triangle\\text{DEC}\\text{의 둘레}) &= \\\\ overline{\\text{DE}} + \\\\ overline{\\text{EC}} + \\\\ overline{\\text{CD}} \\ &= (8 + \\\\ overline{\\text{ER}}) + (8 - \\\\ overline{\\text{ER}}) + 8 = 24\\text{ (cm)} \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "rectangle",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ],
            "width": "12 cm",
            "height": "8 cm"
          },
          {
            "type": "circle",
            "center": "O",
            "radius": "4 cm",
            "touches": [
              "AB",
              "BC",
              "AD"
            ]
          },
          {
            "type": "segment",
            "from": "D",
            "to": "E",
            "tangentAt": "S",
            "onSide": "BC"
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
            "type": "rectangle",
            "vertices": [
              "A",
              "B",
              "C",
              "D"
            ],
            "width": "12 cm",
            "height": "8 cm"
          },
          {
            "type": "circle",
            "center": "O",
            "radius": "4 cm",
            "touches": [
              "AB",
              "BC",
              "AD"
            ]
          },
          {
            "type": "segment",
            "from": "D",
            "to": "E",
            "tangentAt": "S",
            "onSide": "BC"
          }
        ],
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 길이 상등으로 미지수 ER을 소거해 둘레를 구해야 한다.",
    "level": "중",
    "primaryMethod": "원의 반지름 4 cm로 DP=DS=8을 구하고 ES=ER 소거를 이용해 △DEC 둘레를 구한다.",
    "decisiveStep": "DE=8+ER, EC=8-ER에서 ER이 소거되어 둘레=8+8+8=24 cm가 된다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "직사각형 내부 원의 접선으로 잘린 직각삼각형의 둘레를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_RECTANGLE_INSCRIBED_CIRCLE_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "\\triangle\\text{DEC}$의 둘레"
          }
        ],
        "method": [
          {
            "term": "접선의길이",
            "src": "solution",
            "quote": "접선의 길이 성질"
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
            "src": "solution",
            "quote": "반지름의 길이는 $4\\text{ cm}$"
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
    "conceptClusterKey": "M3_CIRCLE_INCIRCLE_TANGENT",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "오른쪽 그림에서 $\\triangle\\text{ABC}$는 원 $\\text{O}$에 외접하고, 세 점 $\\text{P}$, $\\text{Q}$, $\\text{R}$는 각각 변 $\\text{AB}$, $\\text{BC}$, $\\text{CA}$ 위의 접점이다. $\\overline{\\text{AB}}=9\\text{ cm}$, $\\overline{\\text{CA}}=10\\text{ cm}$, $\\overline{\\text{BC}}=11\\text{ cm}$일 때, $\\overline{\\text{CR}}$의 길이를 구하면?",
    "choices": [
      "$4\\text{ cm}$",
      "$5\\text{ cm}$",
      "$6\\text{ cm}$",
      "$7\\text{ cm}$",
      "$8\\text{ cm}$"
    ],
    "answer": "③",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\text{AP}}=\\overline{\\text{AR}}=u$, $\\overline{\\text{BP}}=\\overline{\\text{BQ}}=v$, $\\overline{\\text{CQ}}=\\overline{\\text{CR}}=w$라 하자. $$u + v = 9, \\quad u + w = 10, \\quad v + w = 11$$ 뒤의 두 식을 더하고 첫 번째 식을 빼면 $$2w = (u + w) + (v + w) - (u + v) = 10 + 11 - 9 = 12 \\implies w = 6$$ 따라서 $\\overline{\\text{CR}}=6\\text{ cm}$이다. 정답은 ③이다.",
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
              "AB": "P",
              "BC": "Q",
              "CA": "R"
            }
          },
          {
            "type": "label",
            "target": "AB",
            "text": "9 cm"
          },
          {
            "type": "label",
            "target": "CA",
            "text": "10 cm"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "11 cm"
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
              "AB": "P",
              "BC": "Q",
              "CA": "R"
            }
          },
          {
            "type": "label",
            "target": "AB",
            "text": "9 cm"
          },
          {
            "type": "label",
            "target": "CA",
            "text": "10 cm"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "11 cm"
          }
        ],
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 접선 변수에 대한 순환 연립방정식을 세워 소거한다.",
    "level": "중",
    "primaryMethod": "세 접선 길이 u, v, w에 대한 연립방정식 u+v=9, u+w=10, v+w=11을 풀어 w를 구한다.",
    "decisiveStep": "2w = 10 + 11 - 9 = 12에서 CR = w = 6을 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "삼각형 세 변의 길이로부터 내접원 접점까지의 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_SYSTEM_OF_EQUATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{CR}}$의 길이"
          }
        ],
        "method": [
          {
            "term": "접선의길이",
            "src": "solution",
            "quote": "두 접선의 길이는 같으므로"
          },
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "u + v = 9"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SPECIAL_ANGLE_EVAL",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$2\\sin 90^\\circ \\times \\tan 30^\\circ = \\frac{2\\sqrt{3}}{3}$",
      "$\\sin 90^\\circ \\times \\cos 60^\\circ \\div \\tan 30^\\circ = \\frac{\\sqrt{3}}{6}$",
      "$(1-\\cos 45^\\circ)(1+\\sin 45^\\circ) = \\frac{1}{2}$",
      "$\\cos 90^\\circ + \\sin 60^\\circ - \\tan 30^\\circ = \\frac{\\sqrt{3}}{6}$",
      "$\\tan 60^\\circ \\times \\sin 30^\\circ + \\cos 60^\\circ \\times \\tan 60^\\circ = \\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "각 보기를 계산하면 다음과 같다. $$\\begin{aligned} \\\\ text{① } &2\\sin 90^\\circ \\\\ times \\\\ tan 30^\\circ = 2 \\\\ times 1 \\\\ times \\\\ frac{\\sqrt{3}}{3} = \\\\ frac{2\\sqrt{3}}{3} \\\\ quad (\\text{참}) \\ \\\\ text{② } &\\sin 90^\\circ \\\\ times \\\\ cos 60^\\circ \\\\ div \\\\ tan 30^\\circ = 1 \\\\ times \\\\ frac{1}{2} \\\\ div \\\\ frac{\\sqrt{3}}{3} = \\\\ frac{\\sqrt{3}}{2} \\\\ ne \\\\ frac{\\sqrt{3}}{6} \\\\ quad (\\text{거짓}) \\ \\\\ text{③ } &(1-\\cos 45^\\circ)(1+\\sin 45^\\circ) = \\\\ left(1-\\frac{\\sqrt{2}}{2}\\right)\\left(1+\\frac{\\sqrt{2}}{2}\\right) = 1 - \\\\ frac{1}{2} = \\\\ frac{1}{2} \\\\ quad (\\text{참}) \\ \\\\ text{④ } &\\cos 90^\\circ + \\\\ sin 60^\\circ - \\\\ tan 30^\\circ = 0 + \\\\ frac{\\sqrt{3}}{2} - \\\\ frac{\\sqrt{3}}{3} = \\\\ frac{\\sqrt{3}}{6} \\\\ quad (\\text{참}) \\ \\\\ text{⑤ } &\\tan 60^\\circ \\\\ times \\\\ sin 30^\\circ + \\\\ cos 60^\\circ \\\\ times \\\\ tan 60^\\circ = \\\\ frac{\\sqrt{3}}{2} + \\\\ frac{\\sqrt{3}}{2} = \\\\ sqrt{3} \\\\ quad (\\text{참}) \\end{aligned}$$ 따라서 옳지 않은 것은 ②이다.",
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
    "difficultyReason": "특수각의 삼각비 값을 대입해 다섯 식의 등호 성립 여부를 확인한다.",
    "level": "하",
    "primaryMethod": "다섯 등식에 특수각 삼각비 값을 대입해 계산 결과가 틀린 등식을 찾는다.",
    "decisiveStep": "②의 좌변은 (1/2)÷(√3/3)=√3/2이므로 우변 √3/6과 다르다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "특수각 삼각비 혼합 계산 등식의 참·거짓을 판별하는 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q16",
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
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 90^\\circ"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos 60^\\circ"
          },
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 30^\\circ"
          }
        ],
        "given": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "각 보기를 계산하면"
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
    "subUnitKey": "M3-05-TRIG_RATIO",
    "conceptClusterKey": "M3_TRIG_SIMILAR_TRIANGLE_ANGLE",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "sin·cos·tan"
    ],
    "content": "오른쪽 그림과 같은 직각삼각형 $\\text{ABC}$에서 $\\angle\\text{C}=90^\\circ$, $\\overline{\\text{AC}}=12$, $\\overline{\\text{BC}}=5$일 때, $\\overline{\\text{AC}}$ 위의 한 점 $\\text{D}$에서 $\\overline{\\text{AB}}$에 내린 수선의 발을 $\\text{E}$라고 하자. $\\angle\\text{ADE}=x^\\circ$일 때, $\\cos x^\\circ$의 값을 구하면?",
    "choices": [
      "$\\frac{5}{12}$",
      "$\\frac{12}{13}$",
      "$\\frac{8}{13}$",
      "$\\frac{5}{13}$",
      "$\\frac{12}{5}$"
    ],
    "answer": "④",
    "solution": "직각삼각형 $\\text{ABC}$에서 $\\angle\\text{C}=90^\\circ$, $\\overline{\\text{AC}}=12$, $\\overline{\\text{BC}}=5$이므로 $$\\overline{\\text{AB}} = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13$$ 직각삼각형 $\\text{ADE}$에서 $\\angle\\text{AED}=90^\\circ$이고 $\\angle\\text{A}$를 공유하므로 $\\triangle\\text{ADE} \\sim \\triangle\\text{ABC}$이다. 따라서 $\\angle\\text{ADE} = \\angle\\text{B} = x^\\circ$이므로 $$\\cos x^\\circ = \\cos B = \\frac{\\overline{\\text{BC}}}{\\overline{\\text{AB}}} = \\frac{5}{13}$$ 따라서 정답은 ④이다.",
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
            "type": "point",
            "id": "D",
            "on": "AC"
          },
          {
            "type": "perpendicular",
            "from": "D",
            "to": "AB",
            "foot": "E"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "12"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "5"
          },
          {
            "type": "angle",
            "at": "D",
            "arms": [
              "A",
              "E"
            ],
            "text": "x°"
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
            ],
            "rightAngle": "C"
          },
          {
            "type": "point",
            "id": "D",
            "on": "AC"
          },
          {
            "type": "perpendicular",
            "from": "D",
            "to": "AB",
            "foot": "E"
          },
          {
            "type": "label",
            "target": "AC",
            "text": "12"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "5"
          },
          {
            "type": "angle",
            "at": "D",
            "arms": [
              "A",
              "E"
            ],
            "text": "x°"
          }
        ],
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "AA 닮음으로 ∠ADE=∠B임을 찾아 큰 삼각형에서 코사인을 읽는다.",
    "level": "중",
    "primaryMethod": "피타고라스 정리로 AB=13을 구하고 △ADE∽△ABC 닮음으로 ∠ADE=∠B임을 이용해 cos B를 구한다.",
    "decisiveStep": "∠ADE=∠B=x°이므로 cos x° = BC/AB = 5/13이다.",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "코사인",
            "src": "stem",
            "quote": "\\cos x^\\circ$의 값"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "\\triangle\\text{ADE} \\sim \\triangle\\text{ABC}"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "\\sqrt{12^2 + 5^2}"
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
    "conceptClusterKey": "M3_CIRCLE_FOLDED_CHORD",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심에서 현에 내린 수선"
    ],
    "content": "오른쪽 그림과 같이 반지름의 길이가 $8\\text{ cm}$인 원 모양의 종이를 $\\overline{\\text{AB}}$를 접는 선으로 하여 $\\overgroup{\\text{AB}}$가 원의 중심 $\\text{O}$를 지나도록 접었을 때, $\\overline{\\text{AB}}$의 길이를 구하면?",
    "choices": [
      "$8\\sqrt{3}\\text{ cm}$",
      "$4\\sqrt{3}\\text{ cm}$",
      "$6\\sqrt{2}\\text{ cm}$",
      "$8\\sqrt{2}\\text{ cm}$",
      "$12\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "원 $\\text{O}$의 중심 $\\text{O}$에서 현 $\\text{AB}$에 내린 수선의 발을 $\\text{M}$이라 하면 접기 성질에 의해 중심 $\\text{O}$에서 현 $\\text{AB}$까지의 거리는 반지름의 절반이므로 $\\overline{\\text{OM}} = \\frac{8}{2} = 4\\text{ (cm)}$이다. 직각삼각형 $\\text{OAM}$에서 $\\overline{\\text{OA}}=8\\text{ cm}$, $\\overline{\\text{OM}}=4\\text{ cm}$이므로 $$\\overline{\\text{AM}} = \\sqrt{8^2 - 4^2} = \\sqrt{48} = 4\\sqrt{3}\\text{ (cm)}$$ 따라서 $\\overline{\\text{AB}} = 2\\overline{\\text{AM}} = 8\\sqrt{3}\\text{ (cm)}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O",
            "radius": "8 cm"
          },
          {
            "type": "foldedArc",
            "chord": "AB",
            "passesThrough": "O"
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
            "type": "circle",
            "center": "O",
            "radius": "8 cm"
          },
          {
            "type": "foldedArc",
            "chord": "AB",
            "passesThrough": "O"
          }
        ],
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접기 조건으로 중심거리가 반지름의 절반임을 파악한 뒤 피타고라스 정리를 적용한다.",
    "level": "중",
    "primaryMethod": "접기 대칭으로 중심거리 OM=4 cm를 구하고 피타고라스 정리로 AB=2AM=8√3 cm를 구한다.",
    "decisiveStep": "OM=8/2=4이므로 AM=√(64-16)=4√3, AB=8√3 cm이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심에서 현에 내린 수선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "원호를 중심을 지나도록 접었을 때 현의 길이를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q18",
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
            "term": "수선의발",
            "src": "solution",
            "quote": "수선의 발을 $\\text{M}$"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "\\sqrt{8^2 - 4^2}"
          }
        ],
        "given": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $8\\text{ cm}$"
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
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_MAX_TRIANGLE_AREA",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심에서 현에 내린 수선"
    ],
    "content": "오른쪽 그림과 같이 반지름의 길이가 $7\\text{ cm}$인 원 $\\text{O}$에서 길이가 $10\\text{ cm}$인 현 $\\overline{\\text{AB}}$와 원 위를 움직이는 점 $\\text{P}$에 대하여 $\\triangle\\text{ABP}$의 넓이의 최댓값을 구하면?",
    "choices": [
      "$5(7+\\sqrt{6})\\text{ cm}^2$",
      "$5(5+2\\sqrt{6})\\text{ cm}^2$",
      "$5(7+2\\sqrt{6})\\text{ cm}^2$",
      "$10(7+2\\sqrt{6})\\text{ cm}^2$",
      "$5(7+4\\sqrt{6})\\text{ cm}^2$"
    ],
    "answer": "③",
    "solution": "원 $\\text{O}$의 중심 $\\text{O}$에서 현 $\\text{AB}$에 내린 수선의 발을 $\\text{M}$이라 하면 $\\overline{\\text{AM}} = \\frac{10}{2} = 5\\text{ (cm)}$이다. 직각삼각형 $\\text{OAM}$에서 중심거리 $\\overline{\\text{OM}}$은 $$\\overline{\\text{OM}} = \\sqrt{7^2 - 5^2} = \\sqrt{24} = 2\\sqrt{6}\\text{ (cm)}$$ 점 $\\text{P}$에서 현 $\\text{AB}$까지의 거리가 최대일 때는 $\\overline{\\text{OM}}$을 중심 $\\text{O}$ 쪽으로 연장하여 원과 만나는 점에 $\\text{P}$가 있을 때이므로 최대 높이는 $7 + 2\\sqrt{6}\\text{ (cm)}$이다. 따라서 $\\triangle\\text{ABP}$의 넓이의 최댓값은 $$\\frac{1}{2} \\times 10 \\times (7 + 2\\sqrt{6}) = 5(7 + 2\\sqrt{6})\\text{ (cm}^2\\text{)}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "circle",
            "center": "O",
            "radius": "7 cm"
          },
          {
            "type": "chord",
            "from": "A",
            "to": "B",
            "length": "10 cm"
          },
          {
            "type": "movingPoint",
            "id": "P",
            "on": "circle"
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
            "type": "circle",
            "center": "O",
            "radius": "7 cm"
          },
          {
            "type": "chord",
            "from": "A",
            "to": "B",
            "length": "10 cm"
          },
          {
            "type": "movingPoint",
            "id": "P",
            "on": "circle"
          }
        ],
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심거리 OM을 구한 뒤 최대 높이가 반지름+중심거리임을 파악해야 한다.",
    "level": "상",
    "primaryMethod": "중심에서 현 AB까지의 거리 OM=2√6을 구해 최대 높이 (r+OM)으로 넓이의 최댓값을 구한다.",
    "decisiveStep": "최대 높이가 7+2√6이므로 넓이 최댓값은 (1/2)×10×(7+2√6)=5(7+2√6)이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심에서 현에 내린 수선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "고정된 현과 원 위의 동점이 이루는 삼각형 넓이의 최댓값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이의 최댓값"
          }
        ],
        "method": [
          {
            "term": "수선의발",
            "src": "solution",
            "quote": "수선의 발을 $\\text{M}$"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "\\sqrt{7^2 - 5^2}"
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
            "src": "stem",
            "quote": "현 $\\overline{\\text{AB}}$"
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
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_APP_DEPRESSION_SPEED",
    "category": "삼각비의 활용 > 측정 문제",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "측정 문제",
      "앙각·부각"
    ],
    "content": "한밤중에 파도에 휩쓸려 좌초된 배를 구조하기 위하여 헬리콥터가 출동하였다. 헬리콥터가 좌초된 배에서 나오는 불빛을 처음 관측하였을 때, 배를 내려다본 각의 크기는 $30^\\circ$이었다. 불빛을 처음 관측한 후 수면으로부터 일정한 높이와 시속 $72\\text{ km}$를 유지하면서 불빛을 관측한 쪽으로 직선 경로를 따라가 $3$분 후 다시 불빛을 관측하였고, 이때 배를 내려다본 각의 크기가 $60^\\circ$이었다. 헬리콥터가 좌초된 지점의 상공에 도착하기 위해서는 두 번째로 불빛을 관측한 지점으로부터 몇 초 더 이동해야 하는지 구하면? (단, 배는 좌초된 지점에서 이동하지 않는다.)",
    "choices": [
      "45초",
      "60초",
      "75초",
      "90초",
      "120초"
    ],
    "answer": "④",
    "solution": "헬리콥터의 수면으로부터의 높이를 $h\\text{ km}$라 하면, 처음 관측 지점에서 배까지의 수평 거리는 $\\frac{h}{\\tan 30^\\circ}=\\sqrt{3}h$, 두 번째 관측 지점에서 배까지의 수평 거리는 $\\frac{h}{\\tan 60^\\circ}=\\frac{h}{\\sqrt{3}}$이다. 시속 $72\\text{ km}$는 분속 $\\frac{72}{60}=1.2\\text{ km}$이므로 $3$분 동안 이동한 거리는 $1.2 \\times 3 = 3.6\\text{ km}$이다. $$\\sqrt{3}h - \\frac{h}{\\sqrt{3}} = \\frac{2h}{\\sqrt{3}} = 3.6 \\implies \\frac{h}{\\sqrt{3}} = 1.8\\text{ (km)}$$ 따라서 두 번째 관측 지점에서 배의 상공까지 남은 수평 거리는 $1.8\\text{ km}$이고, 걸리는 시간은 $$\\frac{1.8}{1.2} = 1.5\\text{ (분)} = 90\\text{ (초)}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "depressionAngleDiagram",
            "angles": [
              "30°",
              "60°"
            ],
            "distance": "3.6 km"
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
            "type": "depressionAngleDiagram",
            "angles": [
              "30°",
              "60°"
            ],
            "distance": "3.6 km"
          }
        ],
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "속력 단위 환산과 두 부각에 의한 수평 거리 비례식을 모두 연결해야 한다.",
    "level": "상",
    "primaryMethod": "두 부각 30°, 60°의 수평 거리 차 2h/√3이 3분 이동 거리 3.6 km와 같음을 이용해 남은 거리 1.8 km를 시간으로 환산한다.",
    "decisiveStep": "2h/√3=3.6에서 남은 거리 h/√3=1.8 km를 얻고 분속 1.2 km로 나누어 90초를 구한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "측정 문제",
      "l4": "앙각·부각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "부각과 속력·시간 정보를 결합해 남은 이동 시간을 구하는 실생활 문항"
    },
    "crossConceptKeys": [
      "CC_ELEVATION_DEPRESSION_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "\\tan 30^\\circ"
          }
        ],
        "method": [
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 60^\\circ"
          }
        ],
        "given": [
          {
            "term": "비율",
            "src": "solution",
            "quote": "분속"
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
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-05",
    "subUnitKey": "M3-05-TRIG_RATIO_APPLICATION",
    "conceptClusterKey": "M3_TRIG_CONGRUENT_OVERLAP_SEGMENT",
    "category": "삼각비의 활용 > 복합도형",
    "tags": [
      "삼각비",
      "삼각비의 활용",
      "복합도형",
      "보조선 활용"
    ],
    "content": "다음 그림과 같이 합동인 두 직각삼각형 $\\text{ABC}$와 $\\text{DBC}$의 빗변 $\\text{BC}$를 겹쳐 놓았다. $\\overline{\\text{AC}}$와 $\\overline{\\text{BD}}$의 교점을 $\\text{E}$라 하고 $\\overline{\\text{BC}}=12\\text{ cm}$, $\\angle\\text{DBC}=30^\\circ$일 때, $\\overline{\\text{DE}}$의 길이는?",
    "choices": [
      "$\\sqrt{3}\\text{ cm}$",
      "$2\\sqrt{2}\\text{ cm}$",
      "$\\frac{4\\sqrt{3}}{3}\\text{ cm}$",
      "$4\\sqrt{3}\\text{ cm}$",
      "$2\\sqrt{3}\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "합동인 두 직각삼각형에서 $\\angle\\text{ACB} = \\angle\\text{DBC} = 30^\\circ$이다. 직각삼각형 $\\text{DBC}$에서 $\\overline{\\text{BD}} = \\overline{\\text{BC}}\\cos 30^\\circ = 12 \\times \\frac{\\sqrt{3}}{2} = 6\\sqrt{3}\\text{ (cm)}$이다. 또한 $\\triangle\\text{EBC}$는 $\\angle\\text{EBC}=\\angle\\text{ECB}=30^\\circ$인 이등변삼각형이므로 점 $\\text{E}$에서 $\\overline{\\text{BC}}$에 내린 수선의 발 $\\text{H}$는 $\\overline{\\text{BC}}$의 중점이다. 즉 $\\overline{\\text{BH}} = 6\\text{ cm}$이다. 직각삼각형 $\\text{EBH}$에서 $$\\overline{\\text{BE}} = \\frac{\\overline{\\text{BH}}}{\\cos 30^\\circ} = \\frac{6}{\\frac{\\sqrt{3}}{2}} = 4\\sqrt{3}\\text{ (cm)}$$ 따라서 $\\overline{\\text{DE}} = \\overline{\\text{BD}} - \\overline{\\text{BE}} = 6\\sqrt{3} - 4\\sqrt{3} = 2\\sqrt{3}\\text{ (cm)}$이다. 정답은 ⑤이다.",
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
            "rightAngle": "A"
          },
          {
            "type": "triangle",
            "vertices": [
              "D",
              "B",
              "C"
            ],
            "rightAngle": "D"
          },
          {
            "type": "intersection",
            "segments": [
              "AC",
              "BD"
            ],
            "id": "E"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "12 cm"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "D",
              "C"
            ],
            "text": "30°"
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
            "type": "triangle",
            "vertices": [
              "A",
              "B",
              "C"
            ],
            "rightAngle": "A"
          },
          {
            "type": "triangle",
            "vertices": [
              "D",
              "B",
              "C"
            ],
            "rightAngle": "D"
          },
          {
            "type": "intersection",
            "segments": [
              "AC",
              "BD"
            ],
            "id": "E"
          },
          {
            "type": "label",
            "target": "BC",
            "text": "12 cm"
          },
          {
            "type": "angle",
            "at": "B",
            "arms": [
              "D",
              "C"
            ],
            "text": "30°"
          }
        ],
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "겹친 부분 △EBC가 이등변삼각형임을 파악하고 수선을 내려 BE를 구해야 한다.",
    "level": "상",
    "primaryMethod": "△DBC에서 BD=6√3을 구하고 이등변삼각형 EBC의 수선 EH로 BE=4√3을 구해 차를 계산한다.",
    "decisiveStep": "△EBC가 이등변삼각형이므로 BH=6, BE=4√3을 얻어 DE=6√3-4√3=2√3을 구한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비의 활용",
      "l3": "복합도형",
      "l4": "보조선 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO_APPLICATION",
      "templateKey": null,
      "why": "빗변을 공유하는 두 합동 직각삼각형이 겹칠 때 생기는 선분 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_AUXILIARY_ALTITUDE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q21",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{DE}}$의 길이"
          }
        ],
        "method": [
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos 30^\\circ"
          },
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "이등변삼각형이므로"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "두 직각삼각형"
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
    "conceptClusterKey": "M3_TRIG_SPECIAL_ANGLE_EVAL",
    "category": "삼각비 > 특수각의 삼각비",
    "tags": [
      "삼각비",
      "특수각의 삼각비",
      "특수각 계산"
    ],
    "content": "$\\angle\\text{B}=90^\\circ$인 직각삼각형 $\\text{ABC}$에서 $\\tan A = \\frac{\\sqrt{3}}{3}$일 때, 다음 식의 값을 구하시오.\n\n\n$$\\sqrt{3}\\sin A + \\frac{1 - 2\\cos A}{\\tan A}$$",
    "choices": [],
    "answer": "$\\frac{3\\sqrt{3}}{2} - 3$",
    "solution": "$\\tan A = \\frac{\\sqrt{3}}{3}$이고 $A$는 예각이므로 $A = 30^\\circ$이다. 따라서 $\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$이므로 식에 대입하면 $$\\begin{aligned} \\\\ sqrt{3}\\sin A + \\\\ frac{1 - 2\\cos A}{\\tan A} &= \\\\ sqrt{3} \\\\ times \\\\ frac{1}{2} + \\\\ frac{1 - 2 \\\\ times \\\\ frac{\\sqrt{3}}{2}}{\\frac{\\sqrt{3}}{3}} \\ &= \\\\ frac{\\sqrt{3}}{2} + \\\\ frac{3(1 - \\\\ sqrt{3})}{\\sqrt{3}} \\ &= \\\\ frac{\\sqrt{3}}{2} + \\\\ sqrt{3} - 3 \\ &= \\\\ frac{3\\sqrt{3}}{2} - 3 \\end{aligned}$$",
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
    "difficultyReason": "각 A=30°를 구한 뒤 분수 식의 유리화와 동류항 정리를 수행한다.",
    "level": "중",
    "primaryMethod": "tan A=√3/3에서 A=30°를 구한 뒤 sin 30°, cos 30°, tan 30°를 식에 대입해 유리화한다.",
    "decisiveStep": "A=30°를 대입해 3(1-√3)/√3 = √3 - 3으로 정리한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "특수각의 삼각비",
      "l4": "특수각 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "특수각 삼각비 값에서 각을 찾고 유리식이 포함된 삼각비 식을 계산하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q22",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "식의 값"
          }
        ],
        "method": [
          {
            "term": "탄젠트",
            "src": "stem",
            "quote": "\\tan A = \\frac{\\sqrt{3}}{3}"
          },
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 30^\\circ"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos 30^\\circ"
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
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "conceptClusterKey": "M3_TRIG_UNIT_QUARTER_CIRCLE",
    "category": "삼각비 > 삼각비의 뜻",
    "tags": [
      "삼각비",
      "삼각비의 뜻",
      "삼각비의 관계"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $1$인 사분원에서 $\\overline{\\text{OB}}=0.77$이다. 아래 삼각비의 표를 이용하여 물음에 답하시오.\n\n\n각도\n\t$\\sin$\n\t$\\cos$\n\t$\\tan$\n\t$40^\\circ$\n\t$0.64$\n\t$0.77$\n\t$0.84$\n\t$41^\\circ$\n\t$0.66$\n\t$0.75$\n\t$0.87$\n\t$42^\\circ$\n\t$0.67$\n\t$0.74$\n\t$0.90$\n\t\n\n(1) $\\angle x$의 크기를 구하시오. (2) $\\overline{\\text{AB}}+\\overline{\\text{CD}}$의 값을 구하시오.",
    "choices": [],
    "answer": "(1) $40^\\circ$; (2) $1.48$",
    "solution": "(1) 사분원의 반지름의 길이는 $\\overline{\\text{OA}}=\\overline{\\text{OD}}=1$이다. 직각삼각형 $\\text{OAB}$에서 $$\\cos x = \\frac{\\overline{\\text{OB}}}{\\overline{\\text{OA}}} = \\frac{0.77}{1} = 0.77$$ 삼각비의 표에서 $\\cos 40^\\circ = 0.77$이므로 $\\angle x = 40^\\circ$이다. (2) 표에서 $\\sin 40^\\circ = 0.64$, $\\tan 40^\\circ = 0.84$이므로 $$\\overline{\\text{AB}} = \\overline{\\text{OA}}\\sin 40^\\circ = 0.64, \\quad \\overline{\\text{CD}} = \\overline{\\text{OD}}\\tan 40^\\circ = 0.84$$ 따라서 $\\overline{\\text{AB}} + \\overline{\\text{CD}} = 0.64 + 0.84 = 1.48$이다.",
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
              "D",
              "A"
            ]
          },
          {
            "type": "perpendicular",
            "from": "A",
            "to": "OD",
            "foot": "B"
          },
          {
            "type": "perpendicular",
            "from": "C",
            "to": "OD",
            "foot": "D"
          },
          {
            "type": "label",
            "target": "OB",
            "text": "0.77"
          },
          {
            "type": "angle",
            "at": "O",
            "arms": [
              "A",
              "B"
            ],
            "text": "x"
          }
        ],
        "sourceQid": "Q23"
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
              "D",
              "A"
            ]
          },
          {
            "type": "perpendicular",
            "from": "A",
            "to": "OD",
            "foot": "B"
          },
          {
            "type": "perpendicular",
            "from": "C",
            "to": "OD",
            "foot": "D"
          },
          {
            "type": "label",
            "target": "OB",
            "text": "0.77"
          },
          {
            "type": "angle",
            "at": "O",
            "arms": [
              "A",
              "B"
            ],
            "text": "x"
          }
        ],
        "sourceQid": "Q23"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표에서 코사인 값이 일치하는 각도를 찾아 사인과 탄젠트 값을 더한다.",
    "level": "하",
    "primaryMethod": "cos x=OB=0.77로 표에서 x=40°를 찾고 sin 40°와 tan 40° 값을 읽어 더한다.",
    "decisiveStep": "cos 40°=0.77임을 찾아 AB+CD=0.64+0.84=1.48을 계산한다.",
    "rpm": {
      "majorUnit": "삼각비",
      "midUnit": "삼각비",
      "l3": "삼각비의 뜻",
      "l4": "삼각비의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_RATIO",
      "templateKey": null,
      "why": "사분원과 삼각비 표를 이용해 각도와 두 선분 길이 합을 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_UNIT_QUARTER_CIRCLE",
      "CC_TRIG_TABLE_LOOKUP"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q23",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{AB}}+\\overline{\\text{CD}}$의 값"
          }
        ],
        "method": [
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos x"
          },
          {
            "term": "사인",
            "src": "solution",
            "quote": "\\sin 40^\\circ"
          },
          {
            "term": "탄젠트",
            "src": "solution",
            "quote": "\\tan 40^\\circ"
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
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 8,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_EQUAL_CHORD_CIRCUMCIRCLE",
    "category": "원과 직선 > 원의 중심과 현",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 중심과 현",
      "중심거리와 현의 길이"
    ],
    "content": "다음 그림에서 $\\triangle\\text{ABC}$는 원 $\\text{O}$에 내접하고 $\\overline{\\text{OD}}\\perp\\overline{\\text{AB}}$, $\\overline{\\text{OE}}\\perp\\overline{\\text{BC}}$, $\\overline{\\text{OF}}\\perp\\overline{\\text{CA}}$, $\\overline{\\text{OD}}=\\overline{\\text{OE}}=\\overline{\\text{OF}}$이며 $\\overline{\\text{AB}}=12\\text{ cm}$일 때, 원 $\\text{O}$의 넓이를 구하고자 한다. 아래 물음에 답하시오.\n\n\n(1) $\\triangle\\text{ABC}$는 어떤 삼각형인지 설명하시오. (2점) (2) $\\overline{\\text{AD}}$의 길이를 구하시오. (2점) (3) 원 $\\text{O}$의 반지름의 길이를 구하시오. (2점) (4) 원 $\\text{O}$의 넓이를 구하시오. (2점)",
    "choices": [],
    "answer": "(1) 정삼각형; (2) $6\\text{ cm}$; (3) $4\\sqrt{3}\\text{ cm}$; (4) $48\\pi\\text{ cm}^2$",
    "solution": "(1) 한 원에서 중심으로부터 같은 거리에 있는 현의 길이는 같으므로 $\\overline{\\text{AB}}=\\overline{\\text{BC}}=\\overline{\\text{CA}}$이다. 따라서 $\\triangle\\text{ABC}$는 정삼각형이다. (2) 원의 중심에서 현에 내린 수선은 현을 이등분하므로 $\\overline{\\text{AD}} = \\frac{\\overline{\\text{AB}}}{2} = \\frac{12}{2} = 6\\text{ (cm)}$이다. (3) $\\triangle\\text{AOD} \\equiv \\triangle\\text{AOF}$ ($\\text{RHS}$ 합동)이므로 $\\angle\\text{DAO} = \\frac{60^\\circ}{2} = 30^\\circ$이다. 직각삼각형 $\\text{AOD}$에서 $$\\overline{\\text{AO}} = \\frac{\\overline{\\text{AD}}}{\\cos 30^\\circ} = \\frac{6}{\\frac{\\sqrt{3}}{2}} = 4\\sqrt{3}\\text{ (cm)}$$ (4) 원 $\\text{O}$의 넓이는 $\\pi \\times (4\\sqrt{3})^2 = 48\\pi\\text{ (cm}^2\\text{)}$이다.",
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
            "target": "AB",
            "text": "12 cm"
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
            "target": "AB",
            "text": "12 cm"
          }
        ],
        "sourceQid": "Q24"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소문항 단계에 따라 현의 성질과 특수각 코사인을 순차적으로 적용한다.",
    "level": "중",
    "primaryMethod": "등거리 현 성질로 정삼각형임을 밝히고, 수직이등분선으로 AD=6을 구한 뒤 cos 30°로 반지름과 넓이를 구한다.",
    "decisiveStep": "∠DAO=30°에서 반지름 AO=6/cos 30°=4√3을 구해 넓이 48π를 얻는다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 중심과 현",
      "l4": "중심거리와 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": null,
      "why": "외접원의 중심과 현의 거리 상등으로부터 정삼각형 성질과 외접원 넓이를 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_EQUAL_CHORDS_EQUAL_DISTANCE",
      "CC_SPECIAL_ANGLES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q24",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "원 $\\text{O}$의 넓이"
          }
        ],
        "method": [
          {
            "term": "정삼각형",
            "src": "solution",
            "quote": "정삼각형이다"
          },
          {
            "term": "코사인",
            "src": "solution",
            "quote": "\\cos 30^\\circ"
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
    "id": 25,
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_LINE",
    "conceptClusterKey": "M3_CIRCLE_SEMICIRCLE_TANGENT_TRAP",
    "category": "원과 직선 > 원의 접선",
    "tags": [
      "원의 성질",
      "원과 직선",
      "원의 접선",
      "접선 조건으로 길이 구하기"
    ],
    "content": "다음 그림에서 $\\overline{\\text{AD}}$, $\\overline{\\text{BC}}$, $\\overline{\\text{CD}}$는 지름이 $\\overline{\\text{AB}}$인 반원 $\\text{O}$의 접선이고, 세 점 $\\text{A}$, $\\text{B}$, $\\text{E}$는 그 접점이다. $\\overline{\\text{AD}}=8\\text{ cm}$, $\\overline{\\text{AB}}=12\\text{ cm}$일 때, $\\overline{\\text{CB}}$의 길이를 구하시오.",
    "choices": [],
    "answer": "$\\frac{9}{2}\\text{ cm}$",
    "solution": "원 밖의 한 점에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\text{DE}}=\\overline{\\text{AD}}=8\\text{ cm}$이고, $\\overline{\\text{CB}}=\\overline{\\text{CE}}=x\\text{ cm}$라 하면 $\\overline{\\text{CD}}=8+x\\text{ (cm)}$이다. 점 $\\text{C}$에서 변 $\\text{AD}$에 내린 수선의 발을 $\\text{H}$라 하면 $\\overline{\\text{CH}}=\\overline{\\text{AB}}=12\\text{ cm}$, $\\overline{\\text{DH}}=8-x\\text{ (cm)}$이다. 직각삼각형 $\\text{CHD}$에서 피타고라스 정리에 의해 $$\\begin{aligned} (8 + x)^2 &= 12^2 + (8 - x)^2 \\ 64 + 16x + x^2 &= 144 + 64 - 16x + x^2 \\ 32x &= 144 \\\\ implies x = \\\\ frac{9}{2} \\end{aligned}$$ 따라서 $\\overline{\\text{CB}} = \\frac{9}{2}\\text{ cm}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "발문의 도형·함수 그래프 시각 요소 작도가 필요하다.",
      "constructionSpec": {
        "kind": "geometry",
        "elements": [
          {
            "type": "semicircle",
            "center": "O",
            "diameter": "AB",
            "label": "12 cm"
          },
          {
            "type": "tangent",
            "from": "D",
            "touch": "A",
            "label": "8 cm"
          },
          {
            "type": "tangent",
            "from": "C",
            "touch": "B"
          },
          {
            "type": "tangent",
            "from": "C",
            "to": "D",
            "touch": "E"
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
            "type": "semicircle",
            "center": "O",
            "diameter": "AB",
            "label": "12 cm"
          },
          {
            "type": "tangent",
            "from": "D",
            "touch": "A",
            "label": "8 cm"
          },
          {
            "type": "tangent",
            "from": "C",
            "touch": "B"
          },
          {
            "type": "tangent",
            "from": "C",
            "to": "D",
            "touch": "E"
          }
        ],
        "sourceQid": "Q25"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원 접선 길이 성질과 피타고라스 정리를 결합해 일차방정식을 푼다.",
    "level": "중",
    "primaryMethod": "접선 길이 상등으로 CD=8+x를 두고, 수선 CH=12를 내려 피타고라스 정리 (8+x)²=12²+(8-x)²를 푼다.",
    "decisiveStep": "(8+x)²=144+(8-x)²에서 32x=144, x=9/2를 구한다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원과 직선",
      "l3": "원의 접선",
      "l4": "접선 조건으로 길이 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": null,
      "why": "반원에 외접하는 직각사다리꼴에서 접선의 길이를 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_LINEAR_EQUATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_풍덕중_2학기_중간_중3_유사_Q25",
      "format": "서답형",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "\\overline{\\text{CB}}$의 길이"
          }
        ],
        "method": [
          {
            "term": "접선의길이",
            "src": "solution",
            "quote": "두 접선의 길이는 같으므로"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리에 의해"
          }
        ],
        "given": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "지름이 $\\overline{\\text{AB}}$"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "반원 $\\text{O}$의 접선"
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
