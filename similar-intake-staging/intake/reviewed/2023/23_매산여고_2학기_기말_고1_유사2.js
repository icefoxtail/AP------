/* 2023학년도 매산여고 고1 2학기 기말고사 유사시험지 */
window.examTitle = "23_매산여고_2학기_기말_고1_유사";
window.examDisplayTitle = "23_매산여고_2학기_기말_고1_유사";
window.examMeta = {
  "stem": "23_매산여고_2학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/2final/23_매산여고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "subject": "고1",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-11-16"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "",
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "두 함수 $f(x) = 4x - 3$, $g(x) = 2x + 5$에 대하여 $(g \\circ f)(2)$의 값을 구하면? [3.7점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "④",
    "solution": "$f(2) = 4(2) - 3 = 5$ $(g \\circ f)(2) = g(f(2)) = g(5) = 2(5) + 5 = 15$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수의 함숫값을 차례로 대입하여 계산하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차함수에 수치를 순서대로 대입하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "안쪽 함수 $f(2)=5$를 구한 뒤 $g(5)=15$를 계산한다.",
    "decisiveStep": "$f(2)=5$를 $g(x)=2x+5$에 대입해 $15$를 얻는다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "합성함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_EVALUATION",
      "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
      "why": "high1.json H1-RPM-102(DIRECT_ACTIVE): 합성함수/합성함수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          "일차함수",
          "합성함수"
        ],
        "goal": [
          "함숫값"
        ],
        "method": [
          "합성함수",
          "대입"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "",
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "함수 $f(x) = 8x$에 대하여 $f^1 = f$, $f^2 = f \\circ f$, $f^3 = f \\circ f \\circ f$, $\\cdots$로 정의할 때, $f^5(-4)$의 값을 구하면? [3.8점]",
    "choices": [
      "$-2^{15}$",
      "$-2^{16}$",
      "$-2^{17}$",
      "$-2^{18}$",
      "$-2^{19}$"
    ],
    "answer": "③",
    "solution": "$f^n(x) = 8^n x$ $f^5(-4) = 8^5 \\cdot (-4) = (2^3)^5 \\cdot (-2^2) = -2^{15 + 2} = -2^{17}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭합성의 일반식과 지수법칙으로 계산하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비례함수 반복 합성의 일반식을 바로 세워 지수로 정리하는 문항이다.",
    "level": "하",
    "primaryMethod": "반복 합성의 규칙 $f^n(x)=8^n x$를 찾고 밑을 $2$로 통일해 지수법칙으로 정리한다.",
    "decisiveStep": "$8^5 \\cdot (-4) = -2^{15} \\cdot 2^2 = -2^{17}$을 계산한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "합성함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_EVALUATION",
      "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
      "why": "high1.json H1-RPM-102(DIRECT_ACTIVE): 합성함수/합성함수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          "일차함수",
          "합성함수"
        ],
        "goal": [
          "함숫값"
        ],
        "method": [
          "합성함수",
          "지수법칙"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "",
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "다음 그림은 직선 $y = x$와 $x \\ge 0$에서 정의된 두 함수 $y = f(x)$, $y = g(x)$의 그래프를 나타낸 것이다. 두 함수 $f, g$의 역함수가 존재하고 그림에서 $f(s) = r$, $g(s) = t$일 때, $(f \\circ g^{-1})^{-1}(r) + (f \\circ g^{-1})(t)$의 값을 구하면? (단, $0 < p < q < r < s < t$이고 모든 점선은 $x$축 또는 $y$축에 평행하다.) [3.9점]",
    "choices": [
      "$t + r$",
      "$t + s$",
      "$r + p$",
      "$s + q$",
      "$p + q$"
    ],
    "answer": "①",
    "solution": "$(f \\circ g^{-1})^{-1} = g \\circ f^{-1}$이므로 $(f \\circ g^{-1})^{-1}(r) = (g \\circ f^{-1})(r) = g(f^{-1}(r))$ $f(s) = r$이므로 $f^{-1}(r) = s \\implies g(s) = t$ 또 $g(s) = t$이므로 $g^{-1}(t) = s \\implies (f \\circ g^{-1})(t) = f(s) = r$ $\\therefore (f \\circ g^{-1})^{-1}(r) + (f \\circ g^{-1})(t) = t + r$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "임의의 단조함수 두 개와 y=x 보조선·점선 좌표 대응을 함께 그리는 일반 추상 그래프 모드가 지원되지 않는다.",
      "constructionSpec": {
        "reason": "임의의 단조함수 두 개와 y=x 보조선·점선 좌표 대응을 함께 그리는 일반 추상 그래프 모드가 지원되지 않는다.",
        "sourceQid": "Q03"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수의 역함수 성질과 그림의 함숫값 대응으로 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 역함수 공식과 그래프 좌표 읽기를 결합한 표준 문항이다.",
    "level": "중",
    "primaryMethod": "합성함수의 역함수 $(f\\circ g^{-1})^{-1}=g\\circ f^{-1}$을 적용한 뒤 그래프에서 $f(s)=r, g(s)=t$를 읽어 값을 구한다.",
    "decisiveStep": "$f^{-1}(r)=s$와 $g^{-1}(t)=s$를 대입해 $g(s)+f(s)=t+r$을 얻는다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "합성함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_EVALUATION",
      "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
      "why": "high1.json H1-RPM-102(DIRECT_ACTIVE): 합성함수/합성함수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          "그래프",
          "합성함수",
          "역함수"
        ],
        "goal": [
          "합"
        ],
        "method": [
          "합성함수",
          "역함수"
        ],
        "condition": [
          "구간"
        ]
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "",
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "정의역·공역·치역"
    ],
    "content": "집합 $A = {x \\mid -4 \\le x \\le 4}$에 대하여 함수 $f: A \\to A$, $f(x) = kx + 2$가 정의되도록 하는 상수 $k$의 값의 범위가 $a \\le k \\le b$일 때, $b - a$의 값을 구하면? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "②",
    "solution": "$-4 \\le x \\le 4$에서 $f(x) = kx + 2$의 함숫값의 범위는 $[2 - 4|k|,; 2 + 4|k|]$이다. $f: A \\to A$가 정의되려면 치역이 공역 $A = [-4, 4]$에 포함되어야 하므로 $2 - 4|k| \\ge -4$이고 $2 + 4|k| \\le 4$ $|k| \\le \\dfrac{3}{2}$이고 $|k| \\le \\dfrac{1}{2}$이므로 $-\\dfrac{1}{2} \\le k \\le \\dfrac{1}{2}$ 따라서 $a = -\\dfrac{1}{2}$, $b = \\dfrac{1}{2}$이므로 $b - a = 1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 함수 정의 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "2-4|k|≥-4와 2+4|k|≤4의 공통 범위는 -1/2≤k≤1/2이다.",
      "constructionSpec": {
        "capability": "number-line-figure-v1",
        "numberLine": {
          "rows": [
            {
              "kind": "SET",
              "label": "하한",
              "segments": [
                [
                  {
                    "value": "-3/2",
                    "state": "CLOSED"
                  },
                  {
                    "value": "3/2",
                    "state": "CLOSED"
                  }
                ]
              ]
            },
            {
              "kind": "SET",
              "label": "상한",
              "segments": [
                [
                  {
                    "value": "-1/2",
                    "state": "CLOSED"
                  },
                  {
                    "value": "1/2",
                    "state": "CLOSED"
                  }
                ]
              ]
            },
            {
              "kind": "RESULT",
              "label": "공통"
            }
          ]
        },
        "caption": "2-4|k|≥-4와 2+4|k|≤4의 공통 범위는 -1/2≤k≤1/2이다.",
        "sourceQid": "Q04"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수가 자기 자신으로의 함수로 정의될 조건을 양 끝값 부등식으로 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "구간 $[-4,4]$에서 일차함수 $kx+2$의 최솟값·최댓값이 $[-4,4]$ 안에 들도록 부등식 $2+4|k|\\le 4$를 푼다.",
    "decisiveStep": "상한 조건 $2+4|k|\\le 4$에서 $|k|\\le \\frac{1}{2}$을 구해 $b-a=1$을 얻는다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 뜻",
      "l4": "정의역·공역·치역"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
      "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION",
      "why": "high1.json H1-RPM-101(DIRECT_ACTIVE): 함수의 뜻/정의역·공역·치역"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          "집합",
          "일차함수"
        ],
        "goal": [
          "차"
        ],
        "method": [
          "치역",
          "일차부등식"
        ],
        "condition": [
          "구간"
        ]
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "기본 그래프"
    ],
    "content": "$x \\ne 0$, $x \\ne -2$, $x \\ne -3$인 모든 실수 $x$에 대하여 $\\dfrac{-2x + 6}{x(x + 2)(x + 3)} = \\dfrac{a}{x^2 + 2x} + \\dfrac{b}{x^2 + 5x + 6}$가 성립할 때, $a + b$의 값을 구하면? (단, $a, b$는 상수이다.) [3.8점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "$x^2 + 2x = x(x + 2)$, $x^2 + 5x + 6 = (x + 2)(x + 3)$이므로 우변을 통분하면 $\\dfrac{a(x + 3) + bx}{x(x + 2)(x + 3)} = \\dfrac{(a + b)x + 3a}{x(x + 2)(x + 3)}$ 분자의 계수를 비교하면 $a + b = -2$, $3a = 6 \\implies a = 2$, $b = -4$ $\\therefore a + b = -2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리식의 통분과 항등식 계수비교 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 인수분해·통분 후 항등식 계수비교를 적용하는 기본 유리식 문항이다.",
    "level": "하",
    "primaryMethod": "우변 두 분수의 분모를 인수분해하여 통분한 뒤 분자의 일차식 계수를 좌변과 비교한다.",
    "decisiveStep": "통분한 분자 $(a+b)x+3a$와 $-2x+6$을 비교해 $a+b=-2$를 바로 얻는다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
      "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
      "why": "high1.json H1-RPM-108(DIRECT_ACTIVE): 유리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          "유리식",
          "항등식"
        ],
        "goal": [
          "합"
        ],
        "method": [
          "통분",
          "인수분해",
          "계수비교"
        ],
        "condition": [
          "실수"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "유리함수 $f(x) = \\dfrac{3x + 1}{x - k}$의 그래프의 두 점근선의 교점을 $\\mathrm{A}$라 하고, 역함수 $f^{-1}(x)$의 두 점근선의 교점을 $\\mathrm{B}$라고 하자. 점 $\\mathrm{A}$에서 직선 $y = x - 2$에 이르는 거리가 $3\\sqrt{2}$일 때, $\\overline{\\mathrm{AB}}$의 값을 구하면? (단, $k > 5$) [3.8점]",
    "choices": [
      "$5\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$7\\sqrt{2}$",
      "$8\\sqrt{2}$",
      "$9\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "$f(x) = \\dfrac{3(x - k) + 3k + 1}{x - k} = 3 + \\dfrac{3k + 1}{x - k}$이므로 점근선의 교점은 $\\mathrm{A}(k, 3)$이다. 역함수 $f^{-1}(x)$의 점근선의 교점은 $\\mathrm{A}$를 직선 $y = x$에 대하여 대칭이동한 $\\mathrm{B}(3, k)$이다. 점 $\\mathrm{A}(k, 3)$에서 직선 $x - y - 2 = 0$까지의 거리는 $\\dfrac{|k - 3 - 2|}{\\sqrt{1^2 + (-1)^2}} = \\dfrac{|k - 5|}{\\sqrt{2}} = 3\\sqrt{2}$ $k > 5$이므로 $k - 5 = 6 \\implies k = 11$ $\\therefore \\overline{\\mathrm{AB}} = \\sqrt{(11 - 3)^2 + (3 - 11)^2} = \\sqrt{64 + 64} = 8\\sqrt{2}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 유리함수 대칭 중심과 점과 직선 사이 거리 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "k=11일 때 점근선 교점 A(11,3)과 역함수의 점근선 교점 B(3,11) 사이의 거리는 8√2이다.",
      "constructionSpec": {
        "capability": "construction-spike-v1",
        "mathPlan": {
          "nodes": [
            {
              "id": "A",
              "kind": "SOURCE_POINT",
              "x": "11",
              "y": "3"
            },
            {
              "id": "B",
              "kind": "SOURCE_POINT",
              "x": "3",
              "y": "11"
            }
          ]
        },
        "caption": "k=11일 때 점근선 교점 A(11,3)과 역함수의 점근선 교점 B(3,11) 사이의 거리는 8√2이다.",
        "sourceQid": "Q06"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수 점근선 교점의 $y=x$ 대칭성과 점과 직선 사이의 거리를 결합한 표준 문항이다.",
    "level": "중",
    "primaryMethod": "유리함수의 점근선 교점 $\\mathrm{A}(k,3)$과 역함수 교점 $\\mathrm{B}(3,k)$를 구한 뒤 점과 직선 사이 거리 공식으로 $k$를 정한다.",
    "decisiveStep": "$\\frac{|k-5|}{\\sqrt{2}}=3\\sqrt{2}$ ($k>5$)에서 $k=11$을 구해 $\\overline{\\mathrm{AB}}=8\\sqrt{2}$를 계산한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "high1.json H1-RPM-115(DIRECT_ACTIVE): 무리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          "유리함수",
          "역함수",
          "직선"
        ],
        "goal": [
          "선분",
          "길이"
        ],
        "method": [
          "점근선",
          "대칭이동",
          "점과직선사이의거리"
        ],
        "condition": [
          "구간"
        ]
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "유리함수 > 점근선과 위치",
    "tags": [
      "함수",
      "유리함수",
      "점근선과 위치",
      "그래프의 사분면"
    ],
    "content": "함수 $y = \\dfrac{3x - 2 + k}{x - 2}$의 그래프가 좌표평면의 모든 사분면을 지나도록 하는 정수 $k$의 최솟값을 구하면? [3.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$y = \\dfrac{3(x - 2) + k + 4}{x - 2} = 3 + \\dfrac{k + 4}{x - 2}$ 점근선이 $x = 2$, $y = 3$이므로 • $k + 4 = 0$이면 상수함수 $y = 3$이 되어 제3, 4사분면을 지나지 않는다. • $k + 4 < 0$이면 $x < 2$에서 $y > 3$이므로 제3, 4사분면을 지나지 않는다. • $k + 4 > 0$이면 $x > 2$에서 제1사분면을 지나고, $x < 2$에서 $x \\to 2^-$일 때 $y \\to -\\infty$이므로 제4사분면을 지난다. 또한 $x < 0$에서 $y > 0$인 점은 $x \\to -\\infty$일 때 $y \\to 3$이므로 제2사분면을 항상 지난다. 따라서 제3사분면을 지나려면 $y$절편이 양수여야 한다. $x = 0$일 때 $y = \\dfrac{k - 2}{-2} > 0$은 아니며(잠깐: $x < 0$에서 $y < 0$이 되려면 $x$-절편이 음수여야 함!), 즉 $3x - 2 + k = 0$의 근 $x = \\dfrac{2 - k}{3} < 0$이어야 하므로 $2 - k < 0 \\implies k > 2$ 따라서 구하는 정수 $k$의 최솟값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 유리함수 사분면 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "k=3일 때 y=(3x+1)/(x-2)의 그래프는 x절편이 -1/3<0이므로 제1, 2, 3, 4사분면을 모두 지난다.",
      "constructionSpec": {
        "capability": "rational-spike-v1",
        "graphPlan": {
          "family": "rational",
          "numerator": [
            "1",
            "3"
          ],
          "denominator": [
            "-2",
            "1"
          ],
          "sourceDomain": {
            "kind": "ALL_REALS"
          },
          "domain": [
            -4,
            6
          ],
          "viewport": [
            -4,
            6,
            -4,
            8
          ]
        },
        "caption": "k=3일 때 y=(3x+1)/(x-2)의 그래프는 x절편이 -1/3<0이므로 제1, 2, 3, 4사분면을 모두 지난다.",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수가 네 사분면을 모두 지나기 위한 분자 부호와 절편 조건을 함께 따지는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "표준형 $3+\\frac{k+4}{x-2}$에서 $k+4>0$ 조건을 먼저 잡고, 제3사분면을 지나기 위해 $x$절편 $\\frac{2-k}{3}<0$임을 판정한다.",
    "decisiveStep": "제3사분면 통과 조건으로 $x$절편 $\\frac{2-k}{3}<0$에서 $k>2$, 즉 최소 정수 $3$을 얻는다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "점근선과 위치",
      "l4": "그래프의 사분면"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
      "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT",
      "why": "high1.json H1-RPM-111(DIRECT_ACTIVE): 점근선과 위치/그래프의 사분면"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          "유리함수"
        ],
        "goal": [
          "매개변수",
          "최솟값"
        ],
        "method": [
          "점근선",
          "절편"
        ],
        "condition": [
          "정수"
        ]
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "함수 $y = \\sqrt{6 - 3x} + 2$에 대하여 보기에서 옳은 것만을 있는 대로 모두 고르면? [3.9점]\n\n\nㄱ. 그래프는 함수 $y = -\\sqrt{3x - 6} - 2$의 그래프와 $x$축에 대하여 대칭이다. ㄴ. $y = \\sqrt{-3x}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이다. ㄷ. 제$1$, $2$, $4$사분면을 지나는 곡선이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$y = \\sqrt{-3(x - 2)} + 2$ ㄱ. $y = -\\sqrt{3x - 6} - 2$를 $x$축에 대하여 대칭이동하면 $y = \\sqrt{3x - 6} + 2$이므로 주어진 함수와 다르다. (거짓) ㄴ. $y = \\sqrt{-3x}$를 $x$축 방향으로 $2$, $y$축 방향으로 $2$만큼 평행이동하면 $y = \\sqrt{-3(x - 2)} + 2 = \\sqrt{6 - 3x} + 2$이다. (참) ㄷ. 치역이 ${y \\mid y \\ge 2}$이므로 제$4$사분면을 지나지 않는다. (거짓)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 무리함수 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "시작점이 (2,2)이고 x≤2, y≥2인 무리함수 y=√(6-3x)+2의 그래프이다.",
      "constructionSpec": {
        "capability": "sqrt-affine-spike-v1",
        "graphPlan": {
          "family": "sqrt-affine",
          "radicand": [
            "6",
            "-3"
          ],
          "amplitude": "1",
          "sign": 1,
          "offset": "2",
          "sourceDomain": {
            "kind": "NATURAL_SQRT_AFFINE"
          },
          "domain": [
            -4,
            2
          ],
          "viewport": [
            -4,
            4,
            -1,
            7
          ]
        },
        "caption": "시작점이 (2,2)이고 x≤2, y≥2인 무리함수 y=√(6-3x)+2의 그래프이다.",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 평행·대칭이동과 치역(사분면)을 확인하는 표준 성질 판별 문항이다.",
    "level": "중",
    "primaryMethod": "무리함수 $y=\\sqrt{-3(x-2)}+2$의 대칭이동, 평행이동, 치역을 각각 식으로 판별한다.",
    "decisiveStep": "치역 $y \\ge 2$와 $x$축 대칭식 비교를 통해 ㄴ만 참임을 확정한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "high1.json H1-RPM-115(DIRECT_ACTIVE): 무리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          "무리함수"
        ],
        "goal": [
          "판정"
        ],
        "method": [
          "대칭이동",
          "평행이동",
          "치역"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "평행이동"
    ],
    "content": "두 함수 $f(x) = \\sqrt{x + 2}$, $g(x) = -\\dfrac{3x}{x + 2}$의 그래프와 $x = 0$, $x = 7$로 둘러싸인 영역의 내부 또는 그 경계에 포함되고 $x$좌표와 $y$좌표가 모두 정수인 점의 개수를 구하면? [4.2점]",
    "choices": [
      "$30$",
      "$31$",
      "$32$",
      "$33$",
      "$34$"
    ],
    "answer": "⑤",
    "solution": "$0 \\le x \\le 7$에서 위쪽 경계는 $f(x) = \\sqrt{x + 2} > 0$, 아래쪽 경계는 $g(x) = -\\dfrac{3x}{x + 2} \\le 0$이다. 정수 $x = 0, 1, \\ldots, 7$마다 $g(x) \\le y \\le f(x)$를 만족하는 정수 $y$의 개수를 세면 • $x = 0$: $0 \\le y \\le \\sqrt{2} \\implies y = 0, 1$ ($2$개) • $x = 1$: $-1 \\le y \\le \\sqrt{3} \\implies y = -1, 0, 1$ ($3$개) • $x = 2$: $-1.5 \\le y \\le 2 \\implies y = -1, 0, 1, 2$ ($4$개) • $x = 3$: $-1.8 \\le y \\le \\sqrt{5} \\implies y = -1, 0, 1, 2$ ($4$개) • $x = 4$: $-2 \\le y \\le \\sqrt{6} \\implies y = -2, -1, 0, 1, 2$ ($5$개) • $x = 5$: $-\\dfrac{15}{7} \\le y \\le \\sqrt{7} \\implies y = -2, -1, 0, 1, 2$ ($5$개) • $x = 6$: $-2.25 \\le y \\le \\sqrt{8} \\implies y = -2, -1, 0, 1, 2$ ($5$개) • $x = 7$: $-\\dfrac{7}{3} \\le y \\le 3 \\implies y = -2, -1, 0, 1, 2, 3$ ($6$개) $\\therefore 2 + 3 + 4 + 4 + 5 + 5 + 5 + 6 = 34$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 두 곡선 사이 격자점 개수 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "0≤x≤7에서 y=√(x+2)와 y=-3x/(x+2) 사이의 정수 격자점을 세는 영역이다.",
      "constructionSpec": {
        "capability": "multi-curve-figure-v1",
        "graphPlan": {
          "family": "multi-curve",
          "curves": [
            {
              "id": "f",
              "kind": "SQRT",
              "radicand": [
                "2",
                "1"
              ],
              "amplitude": "1",
              "sign": 1,
              "offset": "0",
              "domain": [
                "0",
                "7"
              ]
            },
            {
              "id": "g",
              "kind": "RATIONAL",
              "numerator": [
                "0",
                "-3"
              ],
              "denominator": [
                "2",
                "1"
              ],
              "domain": [
                "0",
                "7"
              ]
            }
          ],
          "overlays": {
            "lines": [
              {
                "id": "x0",
                "x": "0"
              },
              {
                "id": "x7",
                "x": "7"
              }
            ]
          },
          "axisTickValues": {
            "x": [
              "0",
              "7"
            ],
            "y": [
              "-2",
              "3"
            ]
          }
        },
        "caption": "0≤x≤7에서 y=√(x+2)와 y=-3x/(x+2) 사이의 정수 격자점을 세는 영역이다.",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리·유리 곡선 사이의 격자점을 세로선 $x=0\\sim 7$마다 경계값 포함 여부를 따져 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=0$부터 $7$까지 각 정수 $x$에 대해 $g(x) \\le y \\le f(x)$인 정수 $y$의 개수를 제곱근·분수 어림으로 세어 더한다.",
    "decisiveStep": "각 정수 $x=0\\sim 7$의 정수 $y$ 개수 $2,3,4,4,5,5,5,6$을 빠짐없이 합산한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": "TPL_GRAPH_AREA_BY_SYMMETRY",
      "why": "high1.json H1-RPM-276(DIRECT_ACTIVE): 무리함수의 그래프/평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          "무리함수",
          "유리함수"
        ],
        "goal": [
          "격자점",
          "개수"
        ],
        "method": [
          "대소비교",
          "부등식"
        ],
        "condition": [
          "정수",
          "구간"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "",
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "단계별 선택"
    ],
    "content": "등산로 입구에서 폭포까지의 구간과 폭포에서 정상까지의 구간은 폭포에서만 만난다. 등산로 입구에서 폭포까지 가는 길은 $5$가지, 폭포에서 산의 정상까지 가는 길은 $4$가지일 때, 아래 조건의 $P + Q$의 값을 구하면? (단, 같은 지점은 두 번 지나지 않는다.) [3.7점]\n\n\n가. 등산로 입구에서 출발하여 폭포를 거쳐 산의 정상까지 가는 모든 방법의 수는 $P$이다. 나. 등산로 입구에서 폭포까지 또는 폭포에서 정상까지 가는 모든 방법의 수는 $Q$이다.",
    "choices": [
      "$24$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "③",
    "solution": "입구 → 폭포 → 정상은 두 사건이 잇달아 일어나므로 곱의 법칙에 의해 $P = 5 \\times 4 = 20$ 입구 → 폭포 또는 폭포 → 정상은 합의 법칙에 의해 $Q = 5 + 4 = 9$ $\\therefore P + Q = 20 + 9 = 29$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "등산로 입구-폭포-정상 경로 도식은 SVG 엔진 지원 대상이 아니다.",
      "constructionSpec": {
        "reason": "등산로 입구-폭포-정상 경로 도식은 SVG 엔진 지원 대상이 아니다.",
        "sourceQid": "Q10"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합의 법칙과 곱의 법칙을 구분해 더하는 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 법칙과 곱의 법칙의 적용 상황을 구분하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "연속 경로에는 곱의 법칙($P=5\\times 4$), 선택 경로에는 합의 법칙($Q=5+4$)을 적용한다.",
    "decisiveStep": "$P=20$과 $Q=9$를 구별해 $P+Q=29$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "단계별 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-123(DIRECT_ACTIVE): 합·곱의 법칙/단계별 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          "경로"
        ],
        "goal": [
          "개수",
          "합"
        ],
        "method": [
          "곱의법칙",
          "합의법칙"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "",
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "다음 보기에서 $P + Q + R$의 값을 구하면? [3.9점]\n\n\nㄱ. $x, y$가 자연수일 때, 부등식 $4 \\le x + y \\le 5$를 만족시키는 순서쌍 $(x, y)$의 개수는 $P$이다. ㄴ. $6$개의 숫자 $0, 1, 2, 3, 4, 5$ 중에서 서로 다른 $3$개를 택하여 세 자리의 자연수를 만들 때, $400$보다 큰 수를 만드는 모든 경우의 수는 $Q$이다. ㄷ. 서로 다른 음료 $6$잔 중에서, 순서를 생각하지 않고 $2$잔을 택하는 모든 경우의 수는 $R$이다.",
    "choices": [
      "$62$",
      "$63$",
      "$64$",
      "$65$",
      "$66$"
    ],
    "answer": "①",
    "solution": "ㄱ. $x + y = 4$인 자연수 순서쌍은 $(1,3),(2,2),(3,1)$의 $3$개, $x + y = 5$는 $(1,4),(2,3),(3,2),(4,1)$의 $4$개이므로 $P = 3 + 4 = 7$ ㄴ. 백의 자리 숫자는 $4$ 또는 $5$ ($2$가지)이고, 십의 자리와 일의 자리는 남은 $5$개 중 $2$개를 나열하므로 $Q = 2 \\times {}_5P_2 = 2 \\times 20 = 40$ ㄷ. $R = {}_6C_2 = \\dfrac{6 \\times 5}{2} = 15$ $\\therefore P + Q + R = 7 + 40 + 15 = 62$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순서쌍 세기, 순열, 조합 세 소문항을 독립 계산하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 순서쌍, 자릿수 제한 순열, 기본 조합 세 개념을 독립 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "자연수 순서쌍 나열($P=7$), 백의 자리 제한 자릿수 순열($Q=40$), 조합($R=15$)을 각각 계산해 더한다.",
    "decisiveStep": "$400$보다 큰 세 자리 수에서 백의 자리를 $4, 5$로 고정해 $2\\times {}_5P_2=40$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
      "why": "high1.json H1-RPM-277(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          "자연수",
          "부등식",
          "순열",
          "조합"
        ],
        "goal": [
          "개수",
          "합"
        ],
        "method": [
          "순열",
          "조합"
        ],
        "condition": [
          "자연수",
          "구간"
        ]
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "",
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "수리탐구반 학생 $9$명, 과학탐구반 학생 $6$명이 있다. 이 중에서 대표 학생 $3$명을 뽑는 모든 경우의 수를 구하면? [3.8점]",
    "choices": [
      "$2730$",
      "$1365$",
      "$910$",
      "$455$",
      "$364$"
    ],
    "answer": "④",
    "solution": "전체 학생 수는 $9 + 6 = 15$명이므로 대표 $3$명을 뽑는 경우의 수는 ${}_{15}C_3 = \\dfrac{15 \\times 14 \\times 13}{3 \\times 2 \\times 1} = 455$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "전체 학생 수에서 대표를 뽑는 조합 계산 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반 구분 없이 전체 인원에서 대표를 뽑는 단순 조합 문항이다.",
    "level": "하",
    "primaryMethod": "두 동아리 학생을 합한 전체 $15$명 중 대표 $3$명을 순서 없이 뽑는 조합 ${}_{15}C_3$을 계산한다.",
    "decisiveStep": "${}_{15}C_3 = 455$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-128(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          "조합"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "조합"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "",
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "다음 (가), (나)의 등식에서 $M + N$의 값을 구하면? [3.8점]\n\n\n(가) ${}_{25}\\mathrm{P}_{7} = M \\times {}_{24}\\mathrm{P}_{6}$ (나) $N \\times {}_{16}\\mathrm{C}_{8} = 16 \\times {}_{15}\\mathrm{C}_{7}$",
    "choices": [
      "$32$",
      "$33$",
      "$34$",
      "$35$",
      "$36$"
    ],
    "answer": "②",
    "solution": "(가) ${}_{25}\\mathrm{P}_{7} = 25 \\times {}_{24}\\mathrm{P}_{6}$이므로 $M = 25$ (나) ${}_{16}\\mathrm{C}_{8} = \\dfrac{16!}{8!,8!} = \\dfrac{16}{8} \\cdot \\dfrac{15!}{7!,8!} = 2 \\times {}_{15}\\mathrm{C}_{7}$이므로 $N \\times 2{}_{15}\\mathrm{C}_{7} = 16 \\times {}_{15}\\mathrm{C}_{7} \\implies N = 8$ $\\therefore M + N = 25 + 8 = 33$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 조합의 성질을 이용한 항등식 계산이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열과 조합의 팩토리얼 정의에서 파생되는 항등 관계식을 직접 적용하는 문항이다.",
    "level": "하",
    "primaryMethod": "순열 점화식 ${}_nP_r = n\\cdot {}_{n-1}P_{r-1}$과 조합 성질 $r\\cdot {}_nC_r = n\\cdot {}_{n-1}C_{r-1}$을 적용한다.",
    "decisiveStep": "${}_{16}C_8 = 2\\cdot {}_{15}C_7$에서 $N=8$을 바로 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
      "why": "high1.json H1-RPM-277(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          "순열",
          "조합"
        ],
        "goal": [
          "미지수",
          "합"
        ],
        "method": [
          "순열",
          "조합",
          "팩토리얼"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "",
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "색깔이 있는 연필 $9$개 중에서 $4$개를 골라 한 친구에게 주려고 한다. 이 연필 $9$개 중에서 $2$개만 같은 색일 때, 같은 색인 연필을 둘 다 주거나 둘 다 주지 않는 모든 경우의 수를 구하면? [3.9점]",
    "choices": [
      "$42$",
      "$49$",
      "$56$",
      "$63$",
      "$70$"
    ],
    "answer": "③",
    "solution": "같은 색 연필 $2$개 이외의 서로 다른 연필은 $7$개이다. (1) 같은 색 연필 $2$개를 모두 주는 경우: 나머지 $7$개 중 $2$개를 고르므로 ${}_7C_2 = 21$ (2) 같은 색 연필 $2$개를 모두 주지 않는 경우: 나머지 $7$개 중 $4$개를 고르므로 ${}_7C_4 = 35$ $\\therefore 21 + 35 = 56$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특정 2개를 모두 포함하거나 모두 제외하는 조합 계산이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 원소를 함께 포함하거나 함께 제외하는 조합의 기본 분류 문항이다.",
    "level": "중",
    "primaryMethod": "특정 같은 색 $2$개를 모두 선택하는 경우(${}_7C_2$)와 모두 선택하지 않는 경우(${}_7C_4$)로 나누어 더한다.",
    "decisiveStep": "두 배반 경우의 수 ${}_7C_2=21$과 ${}_7C_4=35$를 합산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-128(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          "조합"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "조합",
          "경우분류"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "",
    "category": "조합 > 조합의 활용",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 활용",
      "선택 조건"
    ],
    "content": "남학생과 여학생을 합하여 모두 $15$명인 동아리에서 대표 $3$명을 뽑을 때, 적어도 $1$명이 여학생인 모든 경우의 수는 $371$이다. 이 동아리의 남학생은 몇 명인지 구하면? [4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "전체 $15$명 중 $3$명을 뽑는 경우의 수는 ${}_{15}C_3 = \\dfrac{15 \\times 14 \\times 13}{6} = 455$ 남학생 수를 $m$명이라 하면 여학생이 한 명도 뽑히지 않는(남학생만 $3$명 뽑는) 경우의 수는 ${}_mC_3 = 455 - 371 = 84$ $\\dfrac{m(m - 1)(m - 2)}{6} = 84 \\implies m(m - 1)(m - 2) = 504 = 9 \\times 8 \\times 7$ $\\therefore m = 9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여사건과 조합 방정식으로 남학생 수를 구하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적어도 1명 조건을 여사건으로 바꾸어 미지수 $m$을 역산하는 표준 조합 문항이다.",
    "level": "중",
    "primaryMethod": "전체 ${}_{15}C_3$에서 여사건(남학생만 $3$명) ${}_mC_3$을 뺀 값이 $371$임을 이용해 ${}_mC_3=84$를 푼다.",
    "decisiveStep": "${}_mC_3=84$에서 연속한 세 정수의 곱 $m(m-1)(m-2)=504$를 풀어 $m=9$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 활용",
      "l4": "선택 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-130(DIRECT_ACTIVE): 조합의 활용/선택 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          "조합"
        ],
        "goal": [
          "미지수",
          "개수"
        ],
        "method": [
          "여사건",
          "조합"
        ],
        "condition": [
          "자연수"
        ]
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "",
    "category": "무리함수 > 무리함수의 활용",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 활용",
      "무리함수의 교점"
    ],
    "content": "좌표평면 위의 두 곡선 $y = -\\sqrt{kx + 4k} + 6$, $y = \\sqrt{-kx + 4k} - 6$이 서로 다른 두 점에서 만나도록 하는 $k$의 최댓값을 구하면? (단, $k$는 $0$이 아닌 실수이다.) [4.2점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "①",
    "solution": "두 곡선이 동시에 정의되려면 $kx + 4k \\ge 0$이고 $-kx + 4k \\ge 0$이어야 한다. 만약 $k < 0$이면 $x \\le -4$이면서 $x \\ge 4$가 되어 공통 정의역이 공집합이므로 $k > 0$이고 $-4 \\le x \\le 4$이다. $u = \\sqrt{k(x + 4)} \\ge 0$, $v = \\sqrt{k(4 - x)} \\ge 0$으로 놓으면 교점에서 $6 - u = v - 6 \\implies u + v = 12$, 그리고 $u^2 + v^2 = k(x + 4) + k(4 - x) = 8k$ $(u + v)^2 = u^2 + v^2 + 2uv \\implies 144 = 8k + 2uv \\implies 8k = 144 - 2uv$ 서로 다른 두 교점을 가지려면 $u \\ne v$ ($x \\ne 0$)이어야 하고, $uv \\ge 0$이므로 $0 \\le uv < 36$ $\\therefore 72 < 8k \\le 144 \\implies 9 < k \\le 18$ ($k = 18$일 때 $uv = 0$, 즉 $(-4, 6)$과 $(4, -6)$의 서로 다른 두 점에서 만난다.) 따라서 $k$의 최댓값은 $18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 두 무리함수의 교점 개수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "k=18일 때 두 무리함수는 양 끝점 (-4,6)과 (4,-6)에서 만나 서로 다른 두 교점을 갖는다.",
      "constructionSpec": {
        "capability": "multi-curve-figure-v1",
        "graphPlan": {
          "family": "multi-curve",
          "curves": [
            {
              "id": "f",
              "kind": "SQRT",
              "radicand": [
                "72",
                "18"
              ],
              "amplitude": "1",
              "sign": -1,
              "offset": "6",
              "domain": [
                "-4",
                "4"
              ]
            },
            {
              "id": "g",
              "kind": "SQRT",
              "radicand": [
                "72",
                "-18"
              ],
              "amplitude": "1",
              "sign": 1,
              "offset": "-6",
              "domain": [
                "-4",
                "4"
              ]
            }
          ],
          "overlays": {
            "points": [
              {
                "id": "P",
                "x": "-4",
                "y": "6",
                "label": "P"
              },
              {
                "id": "Q",
                "x": "4",
                "y": "-6",
                "label": "Q"
              }
            ]
          },
          "axisTickValues": {
            "x": [
              "-4",
              "4"
            ],
            "y": [
              "-6",
              "6"
            ]
          }
        },
        "caption": "k=18일 때 두 무리함수는 양 끝점 (-4,6)과 (4,-6)에서 만나 서로 다른 두 교점을 갖는다.",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리함수의 교점을 치환 $u+v=12, u^2+v^2=8k$의 대칭식 부등식으로 재해석하는 준고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 근호를 $u, v \\ge 0$으로 치환해 $u+v=12$와 $u^2+v^2=8k$를 얻고, 서로 다른 두 교점 조건 $0 \\le uv < 36$으로 $k$의 최댓값을 구한다.",
    "decisiveStep": "$8k = 144 - 2uv$에서 $uv=0$일 때 $k=18$이 최대이며 실제로 두 끝점 $(-4,6),(4,-6)$에서 만남을 확인한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 활용",
      "l4": "무리함수의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high1.json H1-RPM-121(DIRECT_ACTIVE): 무리함수의 활용/무리함수의 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          "무리함수"
        ],
        "goal": [
          "매개변수",
          "최댓값"
        ],
        "method": [
          "치환",
          "대칭식",
          "부등식"
        ],
        "condition": [
          "구간",
          "실수"
        ]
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "",
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "특정 조건 배열"
    ],
    "content": "그림과 같이 세 분단, 세 줄의 좌석($3 \\times 3$ 격자)에 다음 조건 (가), (나)를 모두 만족시키도록 남학생 $3$명과 여학생 $2$명의 좌석을 배정하는 모든 경우의 수를 구하면? [4.3점]\n\n\n(가) 같은 줄에서는 남학생과 여학생이 서로 이웃하지 않도록 배정한다. (나) $3$분단의 첫째 줄은 공석이다.",
    "choices": [
      "$1440$",
      "$1632$",
      "$1728$",
      "$1920$",
      "$2064$"
    ],
    "answer": "②",
    "solution": "남학생(B) $3$명, 여학생(G) $2$명, 공석(E) $3$개를 $1$째 줄 $2$칸, $2$째 줄 $3$칸, $3$째 줄 $3$칸(총 $8$칸)에 같은 줄에서 B와 G가 이웃하지 않게 놓는 배치 수에 $3! \\times 2! = 12$를 곱한다. • 첫째 줄이 (B, B)인 경우($1$가지): 남은 줄 $6$칸에 B $1$, G $2$, E $3$ 배치.\n\n\n* 한 줄에 B $1$, G $1$이 공석 E를 사이에 두고 들어가는 경우: (B, E, G) 또는 (G, E, B)를 둘째/셋째 줄에 놓고 남은 G $1$을 다른 줄 $3$자리 중 하나에 배치 $\\implies 2 \\times 2 \\times 3 = 12$가지 (단, (B,E,G)가 아닌 B $1$·G $2$ 단독 줄은 불가).\n* B $1$과 G $2$가 서로 다른 줄에 들어가는 경우: B 위치 $2 \\times 3 = 6$가지마다 남은 줄에 G $2$ 배치 ${}_3C_2 = 3$가지 $\\implies 6 \\times 3 = 18$가지. 소계 $12 + 18 = 30$가지. • 첫째 줄이 (G, G)인 경우($1$가지): 남은 줄 $6$칸에 B $3$, G $0$, E $3$ 배치 $\\implies {}_6C_3 = 20$가지. • 첫째 줄이 (B, E) 또는 (E, B)인 경우($2$가지): 남은 줄 $6$칸에 B $2$, G $2$, E $2$를 조건에 맞게 배치하면 각 $22$가지씩 $2 \\times 22 = 44$가지. • 첫째 줄이 (G, E) 또는 (E, G)인 경우($2$가지): 남은 줄 $6$칸에 B $3$, G $1$, E $2$를 조건에 맞게 배치하면 각 $18$가지씩 $2 \\times 18 = 36$가지. • 첫째 줄이 (E, E)인 경우($1$가지): 남은 줄 $6$칸에 B $3$, G $2$, E $1$ 배치. E가 $1$개뿐이므로 B와 G가 같은 줄에 들어갈 수 없고, 따라서 B $3$명이 한 줄, G $2$명이 다른 한 줄에 들어가야 하므로 $2 \\times {}_3C_2 = 6$가지. 총 자리 배치 수는 $30 + 20 + 44 + 36 + 6 = 136$가지이므로 $\\therefore 136 \\times 3! \\times 2! = 136 \\times 12 = 1632$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "3분단 3줄(3x3) 좌석 중 3분단 1째 줄 공석 표시 도식은 SVG 엔진 지원 대상이 아니다.",
      "constructionSpec": {
        "reason": "3분단 3줄(3x3) 좌석 중 3분단 1째 줄 공석 표시 도식은 SVG 엔진 지원 대상이 아니다.",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "줄별 남녀 비이웃 조건을 성별 자리 배치 패턴으로 분류한 뒤 학생 순열을 곱해 구한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌석 배치 제약을 동류 패턴 수(136)와 순열(3!2!)로 분리하여 빠짐없이 경우 분류해야 하는 준고난도 문항이다.",
    "level": "상",
    "primaryMethod": "먼저 남학생(B)·여학생(G)·공석(E)의 구분 없는 허용 좌석 배치 패턴 $136$가지를 첫째 줄 모양에 따라 분류해 센 뒤 $3!\\times 2!$를 곱한다.",
    "decisiveStep": "첫째 줄의 5가지 모양((B,B),(G,G),(B,E),(G,E),(E,E))별로 남은 2줄 허용 배치를 세어 총 $136$가지를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "특정 조건 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-125(DIRECT_ACTIVE): 순열/특정 조건 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          "순열"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "경우분류",
          "순열",
          "조합"
        ],
        "condition": [
          "이웃하지않음"
        ]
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "무리함수 > 정의역과 치역",
    "tags": [
      "함수",
      "무리함수",
      "정의역과 치역",
      "그래프 위치"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)$가 다음과 같다.\n\n\n$$f(x) = \\begin{cases} -\\sqrt{2x + b} + 4 & (x \\ge 1) \\\\ \\dfrac{2x + a}{x - 2} & (x < 1) \\end{cases}$$\n\n\n실수 $t$에 대하여 방정식 $f(x) = t$의 실근의 개수를 $g(t)$라 할 때, 두 함수 $f(x), g(t)$가 다음 조건 (가), (나)를 모두 만족시킨다.\n\n\n(가) 함수 $f(x)$의 치역은 ${y \\mid y \\le 3}$이다. (나) $t \\le 1$인 모든 실수 $t$에 대하여 $g(t) = 1$이다.\n\n\n실수 $a$의 값이 최소일 때, 방정식 $|f(x)| = 3$의 모든 실근의 합을 구하면? (단, $b$는 상수이다.) [4.4점]",
    "choices": [
      "$24$",
      "$25$",
      "$26$",
      "$27$",
      "$28$"
    ],
    "answer": "③",
    "solution": "$x \\ge 1$에서 $f(x) = 4 - \\sqrt{2x + b}$가 정의되려면 $2 + b \\ge 0 \\implies b \\ge -2$이고, 이 구간에서 $f$는 감소하므로 치역은 $(-\\infty, 4 - \\sqrt{2 + b}]$이다. 만약 $x < 1$의 치역이 $(-\\infty, 3]$의 최댓값 $3$을 만든다면, $f(x) = 2 + \\dfrac{a + 4}{x - 2}$에서 $x < 1$일 때 • $a + 4 > 0$이면 $f(x) < 2$이므로 최댓값 $3$을 만들지 못한다. • $a + 4 < 0$이면 $x \\to 1^-$에서 $f(x) < -a - 2$로 열린 끝이라 $3$을 포함할 수 없다. 따라서 치역의 최댓값 $3$은 반드시 오른쪽 가지에서 나와야 하므로 $4 - \\sqrt{2 + b} = 3 \\implies b = -1$이다. 이제 $x \\ge 1$에서 모든 $t \\le 3$에 대해 실근이 이미 $1$개씩 존재하므로, 조건 (나)에 의해 $x < 1$에서는 $t \\le 1$인 실근이 없어야 하고 (가)에 의해 $f(x) \\le 3$이어야 한다. • $a + 4 \\ge 0$이면 $x < 1$에서 $f(1^-) = -a - 2 \\ge 1 \\implies a \\le -3$ (즉 $-4 \\le a \\le -3$). • $a + 4 < 0$이면 $x < 1$에서 $f(x) > 2$이므로 $t \\le 1$에서 해가 없고, $f(1^-) = -a - 2 \\le 3 \\implies a \\ge -5$ (즉 $-5 \\le a < -4$). 따라서 $-5 \\le a \\le -3$이고 $a$의 최솟값은 $a = -5$이다. $a = -5, b = -1$일 때, $x < 1$에서는 $2 < f(x) < 3$이므로 $|f(x)| = 3$의 해가 없다. $x \\ge 1$에서는 $4 - \\sqrt{2x - 1} = 3 \\implies x = 1$, $4 - \\sqrt{2x - 1} = -3 \\implies \\sqrt{2x - 1} = 7 \\implies x = 25$. $\\therefore 1 + 25 = 26$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 조각함수 치역 및 방정식 실근 개수 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "a=-5, b=-1일 때 x<1에서는 2<f(x)<3이고 x≥1에서는 f(x)≤3으로 치역과 교점 조건을 만족한다.",
      "constructionSpec": {
        "capability": "multi-curve-figure-v1",
        "graphPlan": {
          "family": "multi-curve",
          "curves": [
            {
              "id": "fR",
              "kind": "SQRT",
              "radicand": [
                "-1",
                "2"
              ],
              "amplitude": "1",
              "sign": -1,
              "offset": "4",
              "domain": [
                "1",
                "6"
              ]
            },
            {
              "id": "fL",
              "kind": "RATIONAL",
              "numerator": [
                "-5",
                "2"
              ],
              "denominator": [
                "-2",
                "1"
              ],
              "domain": [
                "-4",
                "1"
              ]
            }
          ],
          "overlays": {
            "lines": [
              {
                "id": "y3",
                "slope": "0",
                "intercept": "3"
              },
              {
                "id": "y1",
                "slope": "0",
                "intercept": "1"
              }
            ]
          },
          "axisTickValues": {
            "x": [
              "1"
            ],
            "y": [
              "1",
              "2",
              "3"
            ]
          }
        },
        "caption": "a=-5, b=-1일 때 x<1에서는 2<f(x)<3이고 x≥1에서는 f(x)≤3으로 치역과 교점 조건을 만족한다.",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각함수의 치역 닫힘 조건과 수평선 교점 개수 조건을 결합하여 두 매개변수를 결정하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "치역의 최댓값 $3$이 열린 구간 $x<1$에서 나올 수 없음을 보여 $b=-1$을 정한 뒤, $t\\le 1$에서 근이 1개인 $a$의 범위 $-5\\le a\\le -3$을 구한다.",
    "decisiveStep": "$a=-5$일 때 $x<1$의 치역이 $(2,3)$임을 확인해 $|f(x)|=3$의 근 $x=1, 25$를 구한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "정의역과 치역",
      "l4": "그래프 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "high1.json H1-RPM-275(DIRECT_ACTIVE): 정의역과 치역/그래프 위치"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          "조각함수",
          "무리함수",
          "유리함수"
        ],
        "goal": [
          "해",
          "합"
        ],
        "method": [
          "치역",
          "경우분류",
          "교점"
        ],
        "condition": [
          "실수",
          "구간"
        ]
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
    "points": 4.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "",
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "대응과 함수"
    ],
    "content": "[단답형 1] 실수 전체의 집합에서 정의된 함수\n\n\n$$f(x) = \\begin{cases} -3ax & (x \\ge 0) \\\\ (a + 8)x & (x < 0) \\end{cases}$$\n\n\n가 일대일대응이 되도록 하는 정수 $a$의 개수를 구하여 단답형 답안지에 적으시오. [4점] (부분점수 없음)",
    "choices": [],
    "answer": "$7$",
    "solution": "두 일차함수가 원점 $(0, 0)$에서 만나므로 실수 전체에서 일대일대응이 되려면 두 직선의 기울기의 부호가 같아야 한다. $(-3a)(a + 8) > 0 \\implies a(a + 8) < 0 \\implies -8 < a < 0$ 이를 만족하는 정수 $a$는 $-7, -6, -5, -4, -3, -2, -1$이므로 모두 $7$개다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 조각 일차함수 일대일대응 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "기울기의 곱 (-3a)(a+8)>0을 만족하는 범위 -8<a<0 안의 정수는 7개이다.",
      "constructionSpec": {
        "capability": "number-line-figure-v1",
        "numberLine": {
          "rows": [
            {
              "kind": "SET",
              "label": "a의 범위",
              "segments": [
                [
                  {
                    "value": "-8",
                    "state": "OPEN"
                  },
                  {
                    "value": "0",
                    "state": "OPEN"
                  }
                ]
              ],
              "integerPoints": true
            }
          ]
        },
        "caption": "기울기의 곱 (-3a)(a+8)>0을 만족하는 범위 -8<a<0 안의 정수는 7개이다.",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 기준 두 일차식의 일대일대응 조건을 기울기 곱 부등식으로 해결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "원점에서 만나는 두 반직선이 일대일대응이 되기 위한 두 기울기의 동부호 조건 $(-3a)(a+8)>0$을 푼다.",
    "decisiveStep": "$-8<a<0$ 안의 정수 개수를 세어 $7$을 얻는다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 뜻",
      "l4": "대응과 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
      "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING",
      "why": "high1.json H1-RPM-100(DIRECT_ACTIVE): 함수의 뜻/대응과 함수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          "조각함수",
          "일차함수"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "일대일대응",
          "이차부등식"
        ],
        "condition": [
          "실수",
          "정수"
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
    "points": 4.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "",
    "category": "집합의 뜻과 포함 관계 > 집합과 원소",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합과 원소",
      "유한집합 원소 개수"
    ],
    "content": "[단답형 2] 집합 $X =\\{0, 1, 2, 3, 4\\}$에 대하여 함수 $f: X \\to X$ 중 다음 조건 (가), (나)를 모두 만족시키는 함수 $f$의 개수를 구하여 단답형 답안지에 적으시오. [4점] (부분점수 없음)\n\n\n(가) 집합 $X$의 임의의 서로 다른 두 원소 $x_1, x_2$에 대하여 $x_1 x_2 \\ne 0$이면 $f(x_1) f(x_2) = 0$이다. (나) 함수 $f$의 치역의 원소의 개수는 $2$ 이상이다.",
    "choices": [],
    "answer": "$84$",
    "solution": "조건 (가)는 $f(1), f(2), f(3), f(4)$ 중에서 $0$이 아닌 함숫값이 많아야 $1$개뿐이라는 뜻이다. (1) $f(1) = f(2) = f(3) = f(4) = 0$인 경우: 조건 (나)를 만족하려면 $f(0) \\in\\{1, 2, 3, 4\\}$여야 하므로 $4$가지. (2) $f(1), f(2), f(3), f(4)$ 중 정확히 $1$개만 $0$이 아닌 경우: $0$이 아닌 원소의 위치 선택 $4$가지, 그 함숫값($1,2,3,4$) $4$가지, $f(0)$의 값($0,1,2,3,4$) $5$가지이므로 $4 \\times 4 \\times 5 = 80$가지. $\\therefore 4 + 80 = 84$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함숫값의 0 여부로 경우를 나누어 세는 유한집합 함수 개수 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱이 0인 조건을 함숫값의 비영 개수 분류로 전환하고 상수함수 배제 조건을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "조건 (가)를 '$f(1)\\sim f(4)$ 중 $0$이 아닌 값이 최대 $1$개'로 해석하고, $0$개일 때와 $1$개일 때로 나누어 치역 크기 $\\ge 2$ 조건을 반영한다.",
    "decisiveStep": "모두 $0$인 $4$가지와 정확히 $1$개만 $0$이 아닌 $4\\times 4\\times 5=80$가지를 합산한다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합과 원소",
      "l4": "유한집합 원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_CARDINALITY",
      "templateKey": "TPL_SET_CARDINALITY_DIRECT",
      "why": "high1.json H1-RPM-081(DIRECT_ACTIVE): 집합과 원소/유한집합 원소 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          "집합",
          "함수"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "경우분류",
          "곱의법칙"
        ],
        "condition": [
          "치역"
        ]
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
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "",
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "정의역 조건"
    ],
    "content": "[서술형 1] 두 함수 $f, g$에 대하여 $g(x) = \\dfrac{3}{2}x + 5$, $(f \\circ g)(x) = x$일 때, $f(2)$의 값을 구하고, 그 과정을 서술하시오. [7점] (부분점수 있음)",
    "choices": [],
    "answer": "$-2$",
    "solution": "$(f \\circ g)(x) = x$이므로 $f$는 $g$의 역함수, 즉 $f(2) = g^{-1}(2)$이다. $g(x) = 2$라 하면 $\\dfrac{3}{2}x + 5 = 2 \\implies \\dfrac{3}{2}x = -3 \\implies x = -2$ $\\therefore f(2) = -2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 정의를 이용해 함숫값을 구하는 기본 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 항등함수 조건에서 역함수 관계를 읽어 일차방정식으로 바로 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(f\\circ g)(x)=x$에서 $f=g^{-1}$임을 알고 $g(x)=2$를 만족하는 $x$를 구한다.",
    "decisiveStep": "$\\frac{3}{2}x+5=2$에서 $x=-2$를 구해 $f(2)=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "정의역 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_PROPERTIES",
      "templateKey": "TPL_COMPOSITION_RELATION_CONDITION",
      "why": "high1.json H1-RPM-103(DIRECT_ACTIVE): 합성함수/정의역 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          "일차함수",
          "합성함수"
        ],
        "goal": [
          "함숫값"
        ],
        "method": [
          "역함수",
          "일차방정식"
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
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "무리함수 > 정의역과 치역",
    "tags": [
      "함수",
      "무리함수",
      "정의역과 치역",
      "정의역 조건"
    ],
    "content": "[서술형 2] 함수 $f(x) = \\dfrac{ax + 2}{cx + b}$의 그래프의 두 점근선의 교점의 좌표가 $(-1, -2)$이고, $f(0) = 2$일 때, 다음 물음에 답하시오. (단, $a, b, c$는 상수이다.) [7점] (부분점수 있음)\n\n\n1. 함수 $g(x) = \\sqrt{ax + b} + c$의 정의역과 치역을 구하시오. [4점]\n2. 함수 $g(x)$의 역함수를 구하시오. [3점]",
    "choices": [],
    "answer": "(1) 정의역 ${x \\mid x \\le \\dfrac{1}{2}}$, 치역 ${y \\mid y \\ge 1}$ / (2) $g^{-1}(x) = \\dfrac{1 - (x - 1)^2}{2}$ $(x \\ge 1)$",
    "solution": "$f(0) = \\dfrac{2}{b} = 2 \\implies b = 1$ $f(x) = \\dfrac{ax + 2}{cx + 1}$의 점근선은 $x = -\\dfrac{1}{c}$, $y = \\dfrac{a}{c}$이므로 $-\\dfrac{1}{c} = -1 \\implies c = 1$, $\\dfrac{a}{c} = -2 \\implies a = -2$\n\n\n1. $g(x) = \\sqrt{-2x + 1} + 1$에서 $-2x + 1 \\ge 0 \\implies x \\le \\dfrac{1}{2}$ 따라서 정의역은 $\\left\\{x ,\\middle|, x \\le \\dfrac{1}{2}\\right\\}$, 치역은 ${y \\mid y \\ge 1}$이다.\n2. $y = \\sqrt{-2x + 1} + 1$에서 $y - 1 = \\sqrt{-2x + 1}$ ($y \\ge 1$) 양변을 제곱하면 $(y - 1)^2 = -2x + 1 \\implies x = \\dfrac{1 - (y - 1)^2}{2}$ $x$와 $y$를 바꾸면 $g^{-1}(x) = \\dfrac{1 - (x - 1)^2}{2}$ $(x \\ge 1)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 유리함수 점근선·무리함수 역함수 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "a=-2, b=1, c=1일 때 g(x)=√(-2x+1)+1의 정의역은 x≤1/2, 치역은 y≥1이다.",
      "constructionSpec": {
        "capability": "sqrt-affine-spike-v1",
        "graphPlan": {
          "family": "sqrt-affine",
          "radicand": [
            "1",
            "-2"
          ],
          "amplitude": "1",
          "sign": 1,
          "offset": "1",
          "sourceDomain": {
            "kind": "NATURAL_SQRT_AFFINE"
          },
          "domain": [
            -4,
            1
          ],
          "viewport": [
            -4,
            2,
            0,
            5
          ]
        },
        "caption": "a=-2, b=1, c=1일 때 g(x)=√(-2x+1)+1의 정의역은 x≤1/2, 치역은 y≥1이다.",
        "sourceQid": "Q22"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수 계수 결정과 무리함수의 정의역·치역·역함수 구하기를 순차 연결한 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "유리함수의 점근선 교점 $(-1,-2)$와 $f(0)=2$로 $a,b,c$를 구한 뒤 무리함수 $g(x)$의 정의역·치역과 역함수를 구한다.",
    "decisiveStep": "$g(x)=\\sqrt{-2x+1}+1$의 치역 $y\\ge 1$을 역함수의 정의역 $x\\ge 1$로 명시해 역함수를 구한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "정의역과 치역",
      "l4": "정의역 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
      "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT",
      "why": "high1.json H1-RPM-117(DIRECT_ACTIVE): 정의역과 치역/정의역 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          "유리함수",
          "무리함수"
        ],
        "goal": [
          "정의역",
          "치역",
          "역함수"
        ],
        "method": [
          "점근선",
          "역함수"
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
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "",
    "category": "조합 > 조합의 활용",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 활용",
      "선택 조건"
    ],
    "content": "[서술형 3] $1$부터 $n$까지의 자연수가 하나씩 적혀 있는 $n$개의 공이 들어 있는 주머니에서 임의로 네 개의 공을 동시에 꺼낼 때, 꺼낸 공에 적혀 있는 네 수 중 어느 두 수도 연속되지 않는 모든 경우의 수를 구하고, 그 과정을 서술하시오. (단, $n \\ge 7$이다.) [7점] (부분점수 있음)",
    "choices": [],
    "answer": "${}_{n-3}C_4$",
    "solution": "꺼낸 네 수를 크기순으로 $1 \\le a < b < c < d \\le n$이라 하면, 어느 두 수도 연속되지 않으므로 $b \\ge a + 2$, $c \\ge b + 2$, $d \\ge c + 2$ $a' = a$, $b' = b - 1$, $c' = c - 2$, $d' = d - 3$으로 놓으면 $1 \\le a' < b' < c' < d' \\le n - 3$ 역으로 $1$부터 $n - 3$까지의 자연수 중 서로 다른 $4$개 $a' < b' < c' < d'$를 택하면 조건을 만족하는 $(a, b, c, d)$가 유일하게 대응된다. 따라서 구하는 경우의 수는 ${}_{n - 3}C_4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "비연속 수 선택을 좌표 평행이동으로 일반 조합으로 환원하는 추론 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비연속 정수 선택 조건을 평행이동 치환으로 단순 조합 문제로 재해석하는 표준 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "비연속 조건 $b\\ge a+2, c\\ge b+2, d\\ge c+2$를 $b'=b-1, c'=c-2, d'=d-3$ 치환으로 $1\\le a'<b'<c'<d'\\le n-3$의 조합으로 바꾼다.",
    "decisiveStep": "이웃 금지 $3$개의 간격을 빼서 ${}_{n-3}C_4$로 일대일대응시킨다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 활용",
      "l4": "선택 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-130(DIRECT_ACTIVE): 조합의 활용/선택 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_기말_고1_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [
          "자연수",
          "조합"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "치환",
          "조합"
        ],
        "condition": [
          "이웃하지않음",
          "구간"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
