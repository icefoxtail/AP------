window.examTitle = "17_경북환호여중_1학기_기말_중3_유사2";
window.examDisplayTitle = "17_경북환호여중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "17_경북환호여중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/17_경북환호여중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 26,
  "totalScore": 100,
  "generatedAt": "2026-12-04"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용(다각형의 대각선과 외각)",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "다각형"
    ],
    "content": "1. 꼭짓점의 개수가 $n$개인 다각형의 대각선의 개수는 $\\dfrac{n(n - 3)}{2}$개이다. 대각선의 개수가 $54$개인 정다각형의 한 외각의 크기는? [3.0점]",
    "choices": [
      "① $24^\\circ$",
      "② $30^\\circ$",
      "③ $36^\\circ$",
      "④ $40^\\circ$",
      "⑤ $45^\\circ$"
    ],
    "answer": "②",
    "solution": "대각선의 개수가 $54$개이므로\n$$\\dfrac{n(n - 3)}{2} = 54 \\implies n^2 - 3n - 108 = 0$$\n$$(n - 12)(n + 9) = 0$$\n$n \\ge 3$이므로 $n = 12$(정십이각형)이다.\n따라서 정십이각형의 한 외각의 크기는 $\\dfrac{360^\\circ}{12} = 30^\\circ$이므로 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 개수로 정다각형의 변의 수 n을 구한 뒤 한 외각의 크기를 구하는 융합 활용 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{n(n-3)}{2}=54$를 풀어 $n=12$를 구하고 $\\frac{360^\\circ}{12}$를 계산한다.",
    "decisiveStep": "$n=12$에서 한 외각의 크기 $30^\\circ$까지 연결해 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "공식 활용",
      "l4": "다각형의 대각선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "다각형의 이름 대신 한 외각의 크기를 묻도록 목표를 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "대각선 공식 n(n-3)/2",
          "대각선 54개"
        ],
        "condition": [
          "정다각형"
        ],
        "goal": [
          "한 외각의 크기"
        ],
        "method": [
          "이차방정식 풀이 후 외각 공식 적용"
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
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "도형 활용(직사각형의 넓이와 둘레)",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "직사각형"
    ],
    "content": "2. 가로의 길이가 세로의 길이보다 $6\\text{ cm}$ 더 긴 직사각형의 넓이가 $135\\text{ cm}^2$일 때, 이 직사각형의 <strong>둘레의 길이</strong>는? [4.0점]",
    "choices": [
      "① $36\\text{ cm}$",
      "② $40\\text{ cm}$",
      "③ $44\\text{ cm}$",
      "④ $48\\text{ cm}$",
      "⑤ $52\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "세로의 길이를 $x\\text{ cm}$ ($x > 0$)라 하면 가로의 길이는 $(x + 6)\\text{ cm}$이다.\n$$x(x + 6) = 135 \\implies x^2 + 6x - 135 = 0$$\n$$(x - 9)(x + 15) = 0$$\n$x > 0$이므로 $x = 9$이다. 즉 세로는 $9\\text{ cm}$, 가로는 $15\\text{ cm}$이다.\n따라서 직사각형의 둘레의 길이는 $2(9 + 15) = 48\\text{ cm}$이므로 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형의 가로·세로 길이 차와 넓이로 변의 길이를 구한 뒤 둘레를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "세로를 $x$로 두어 $x(x+6)=135$를 푼 뒤 $2(x + x+6)$을 계산한다.",
    "decisiveStep": "$x=9$에서 둘레 $2(9+15)=48\\text{ cm}$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "직사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "한 변의 길이 대신 둘레의 길이를 묻도록 목표를 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "가로 = 세로 + 6",
          "넓이 135"
        ],
        "condition": [
          "직사각형"
        ],
        "goal": [
          "둘레의 길이"
        ],
        "method": [
          "이차방정식 풀이 후 둘레 계산"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "실생활·도형 상황에서 이차함수 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "3. 다음 중 $y$가 $x$에 대한 이차함수인 것은? [3.0점]",
    "choices": [
      "① 밑면이 한 변의 길이가 $x\\text{ cm}$인 정사각형이고 높이가 $6\\text{ cm}$인 사각뿔의 부피 $y\\text{ cm}^3$",
      "② 윗변의 길이가 $3\\text{ cm}$, 아랫변의 길이가 $5\\text{ cm}$, 높이가 $x\\text{ cm}$인 사다리꼴의 넓이 $y\\text{ cm}^2$",
      "③ 시속 $x\\text{ km}$의 속력으로 $120\\text{ km}$를 달릴 때 걸린 시간 $y$시간",
      "④ 한 개에 $x$원인 지우개 $15$개를 사고 $10000$원을 냈을 때의 거스름돈 $y$원",
      "⑤ 둘레의 길이가 $30\\text{ cm}$인 직사각형의 가로의 길이 $x\\text{ cm}$에 따른 세로의 길이 $y\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "각 조건을 $x$와 $y$ 사이의 관계식으로 나타내면 다음과 같다.\n① $y = \\dfrac{1}{3} \\times x^2 \\times 6 = 2x^2$ (이차함수)\n② $y = \\dfrac{1}{2}(3 + 5)x = 4x$ (일차함수)\n③ $y = \\dfrac{120}{x}$ (분수식, 이차함수 아님)\n④ $y = 10000 - 15x$ (일차함수)\n⑤ $y = 15 - x$ (일차함수)\n따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 실생활·도형 문장을 식으로 세워 이차함수인 것을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기의 수량을 $x$에 대한 식으로 세워 $y=ax^2+bx+c$ ($a \\ne 0$) 꼴을 찾는다.",
    "decisiveStep": "사각뿔 부피 공식 $y=\\frac{1}{3}\\cdot x^2 \\cdot 6 = 2x^2$이 이차함수임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 뜻",
      "l4": "관계식 세우기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "원·구 대신 사각뿔 부피와 사다리꼴·거스름돈 등 새로운 상황으로 구성한다."
    },
    "crossConceptKeys": [
      "CC_FUNCTION_DEGREE_CLASSIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "5가지 문장형 함수 관계"
        ],
        "condition": [
          "y가 x에 대한 이차함수"
        ],
        "goal": [
          "이차함수인 것 선택"
        ],
        "method": [
          "관계식 세우기"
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
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax² (a<0) 그래프의 기본 성질",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax²의 그래프"
    ],
    "content": "4. 다음 <보기> 중에서 이차함수 $y = ax^2$ ($a < 0$)의 그래프에 대한 설명으로 옳은 것을 모두 고른 것은? [4.0점]\n\n<보기>\n㉠ 꼭짓점은 $(0, 0)$이다.\n㉡ 직선 $x = 0$을 축으로 한다.\n㉢ $y = -ax^2$의 그래프와 $y$축에 대하여 서로 대칭이다.\n㉣ $|a|$의 값이 클수록 그래프의 폭이 좁아진다.\n㉤ $x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.\n㉥ 제$3$사분면과 제$4$사분면을 지난다.",
    "choices": [
      "① ㉠, ㉡, ㉢",
      "② ㉠, ㉡, ㉣, ㉥",
      "③ ㉠, ㉣, ㉤",
      "④ ㉡, ㉣, ㉥",
      "⑤ ㉠, ㉡, ㉢, ㉥"
    ],
    "answer": "②",
    "solution": "이차함수 $y = ax^2$ ($a < 0$)의 그래프는 다음과 같다.\n㉠ 꼭짓점은 원점 $(0, 0)$이다. (참)\n㉡ 축은 $y$축, 즉 직선 $x = 0$이다. (참)\n㉢ $y = -ax^2$의 그래프와는 $x$축에 대하여 서로 대칭이다. (거짓)\n㉣ $|a|$의 값이 클수록 그래프의 폭이 좁아진다. (참)\n㉤ $a < 0$이므로 위로 볼록하여 $x > 0$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓)\n㉥ 위로 볼록하고 꼭짓점이 $(0, 0)$이므로 제$3$사분면과 제$4$사분면을 지난다. (참)\n따라서 옳은 것은 ㉠, ㉡, ㉣, ㉥이므로 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수 y=ax^2 그래프의 꼭짓점, 축, 대칭성, 폭, 증감, 사분면을 종합 점검하는 문항이다.",
    "level": "하",
    "primaryMethod": "$a < 0$ 조건에 유의해 6개 보기의 참·거짓을 각각 판별한다.",
    "decisiveStep": "㉢의 $x$축 대칭과 ㉤의 $x>0$ 감소 방향을 정확히 걸러내는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "성질 종합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "a>0 조건을 a<0으로 반전하고 사분면·증감 보기를 새롭게 배치한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "y = ax^2 (a < 0)"
        ],
        "condition": [
          "보기 6개"
        ],
        "goal": [
          "옳은 것 모두 고르기"
        ],
        "method": [
          "기본형 그래프 성질 점검"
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
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 함숫값 계산",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "함숫값"
    ],
    "content": "5. 이차함수 $f(x) = 2x^2 - 5x + 1$에 대하여 $2f(-1) + f(3)$의 값은? [3.0점]",
    "choices": [
      "① $8$",
      "② $12$",
      "③ $16$",
      "④ $20$",
      "⑤ $24$"
    ],
    "answer": "④",
    "solution": "$f(-1) = 2(-1)^2 - 5(-1) + 1 = 2 + 5 + 1 = 8$\n$f(3) = 2(3)^2 - 5(3) + 1 = 18 - 15 + 1 = 4$\n따라서 $2f(-1) + f(3) = 2 \\times 8 + 4 = 20$이므로 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 함숫값을 구한 뒤 실수배하여 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-1$과 $x=3$을 각각 대입해 $f(-1), f(3)$을 구한다.",
    "decisiveStep": "$f(-1)=8, f(3)=4$를 구해 $2f(-1)+f(3)=20$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "함숫값",
      "l4": "함숫값의 연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "양수 계수 이차함수에서 $2f(-1)+f(3)$ 연산으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "f(x) = 2x^2 - 5x + 1"
        ],
        "condition": [
          "2f(-1) + f(3)"
        ],
        "goal": [
          "식의 값"
        ],
        "method": [
          "대입 및 사칙연산"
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
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 y축 위일 때 이차함수 식과 미지수",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프와 식"
    ],
    "content": "6. 꼭짓점의 좌표가 $(0, 7)$인 이차함수의 그래프가 두 점 $(-2, 3)$, $(4, m)$을 지날 때, 상수 $m$의 값은? [4.0점]",
    "choices": [
      "① $-25$",
      "② $-18$",
      "③ $-13$",
      "④ $-11$",
      "⑤ $-9$"
    ],
    "answer": "⑤",
    "solution": "꼭짓점의 좌표가 $(0, 7)$이므로 이차함수의 식을 $y = ax^2 + 7$이라 놓을 수 있다.\n이 그래프가 점 $(-2, 3)$을 지나므로 대입하면\n$$3 = a(-2)^2 + 7 = 4a + 7 \\implies 4a = -4 \\implies a = -1$$\n따라서 $y = -x^2 + 7$이고, 점 $(4, m)$을 지나므로 대입하면\n$$m = -4^2 + 7 = -16 + 7 = -9$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점이 y축 양의 부분에 있는 이차함수 식을 구하고 다른 점의 y좌표를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=ax^2+7$에 $(-2, 3)$을 대입해 $a$를 구한 뒤 $(4, m)$을 대입한다.",
    "decisiveStep": "$a=-1$을 구하고 $m = -16 + 7 = -9$를 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+q의 그래프",
      "l4": "식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "위로 볼록한 그래프(a=-1)와 양의 y절편으로 방향을 반전한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (0, 7)",
          "점 (-2, 3)",
          "점 (4, m)"
        ],
        "condition": [
          "이차함수 그래프"
        ],
        "goal": [
          "상수 m의 값"
        ],
        "method": [
          "y=ax^2+q 식 세우기"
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
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "볼록 방향과 꼭짓점의 사분면 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "사분면"
    ],
    "content": "7. 다음 이차함수의 그래프 중 아래로 볼록하고, 꼭짓점이 제$4$사분면 위에 있는 것은? [3.0점]",
    "choices": [
      "① $y = -\\dfrac{1}{2}(x - 3)^2 - 2$",
      "② $y = 2(x + 3)^2 - 1$",
      "③ $y = \\dfrac{1}{2}(x - 4)^2 - 3$",
      "④ $y = 3(x - 2)^2$",
      "⑤ $y = (x - 1)^2 + 5$"
    ],
    "answer": "③",
    "solution": "아래로 볼록하려면 $x^2$의 계수가 양수여야 하고, 꼭짓점 $(p, q)$가 제$4$사분면 위에 있으려면 $p > 0$, $q < 0$이어야 한다.\n① $a = -\\dfrac{1}{2} < 0$ (위로 볼록)\n② 꼭짓점 $(-3, -1)$은 제$3$사분면 위\n③ $a = \\dfrac{1}{2} > 0$ (아래로 볼록), 꼭짓점 $(4, -3)$은 제$4$사분면 위\n④ 꼭짓점 $(2, 0)$은 $x$축 위\n⑤ 꼭짓점 $(1, 5)$는 제$1$사분면 위\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에서 볼록 방향과 꼭짓점이 속한 사분면을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "표준형 $y=a(x-p)^2+q$에서 $a>0$, $p>0$, $q<0$인 식을 찾는다.",
    "decisiveStep": "④ $(2, 0)$이 $x$축 위임을 구분하고 ③ $(4, -3)$을 선택하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "사분면 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "위로 볼록·제2사분면 조건을 아래로 볼록·제4사분면 조건으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "이차함수 표준형 5개"
        ],
        "condition": [
          "아래로 볼록, 꼭짓점 제4사분면"
        ],
        "goal": [
          "해당 식 선택"
        ],
        "method": [
          "a, p, q 부호 확인"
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
    "image": "assets/images/17_경북환호여중_1학기_기말_중3_유사2/q08-problem.svg",
    "imageSizeOverride": "tall",
    "imageAlt": "정사각형의 위 꼭짓점 두 개는 포물선 위이고 아래 꼭짓점 두 개는 x축 위이다.",
    "imageScale": 100,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "포물선과 x축 사이에 내접하는 정사각형의 넓이",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "내접 정사각형",
      "넓이"
    ],
    "content": "8. 다음 그림과 같이 이차함수 $y = -x^2 + 24$의 그래프와 $x$축으로 둘러싸인 부분에 내접하는 정사각형 $\\text{ABCD}$가 있다. 두 점 $\\text{A}, \\text{D}$는 포물선 $y = -x^2 + 24$ 위에 있고 두 점 $\\text{B}, \\text{C}$는 $x$축 위에 있을 때, 정사각형 $\\text{ABCD}$의 넓이는? [5.0점]",
    "choices": [
      "① $36$",
      "② $49$",
      "③ $64$",
      "④ $81$",
      "⑤ $100$"
    ],
    "answer": "③",
    "solution": "정사각형 $\\text{ABCD}$의 제$1$사분면 위 꼭짓점 $\\text{D}$의 $x$좌표를 $t$ ($t > 0$)라고 하면 $\\text{C}(t, 0)$, $\\text{D}(t, -t^2 + 24)$이다.\n포물선이 $y$축에 대하여 대칭이므로 가로의 길이 $\\overline{\\text{BC}} = 2t$이고, 세로의 길이 $\\overline{\\text{CD}} = -t^2 + 24$이다.\n$\\square\\text{ABCD}$가 정사각형이므로 가로와 세로의 길이가 같다.\n$$2t = -t^2 + 24 \\implies t^2 + 2t - 24 = 0$$\n$$(t + 6)(t - 4) = 0$$\n$t > 0$이므로 $t = 4$이다.\n따라서 정사각형의 한 변의 길이는 $2t = 8$이므로 넓이는 $8^2 = 64$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사2/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선과 x축 사이에 내접하는 정사각형의 가로=세로 조건으로 이차방정식을 풀어 넓이를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "점 $\\text{C}(t, 0)$을 두고 가로 $2t$와 세로 $-t^2+24$가 같다는 이차방정식을 푼다.",
    "decisiveStep": "$t^2+2t-24=0$에서 $t=4$를 구하고 한 변의 길이 $2t=8$의 제곱 $64$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 도형",
      "l4": "내접 정사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "아래로 볼록 포물선과 수평선 대신 위로 볼록 포물선과 x축 사이 내접 정사각형으로 전환한다."
    },
    "crossConceptKeys": [
      "CC_PARABOLA_AXIS_SYMMETRY",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -x^2 + 24",
          "x축",
          "내접 정사각형 ABCD"
        ],
        "condition": [
          "A, D는 포물선 위, B, C는 x축 위"
        ],
        "goal": [
          "정사각형 ABCD의 넓이"
        ],
        "method": [
          "대칭축 이용 가로=세로 방정식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동량 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "9. 이차함수 $y = \\dfrac{1}{3}(x + 4)^2 - 3$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 이차함수 $y = \\dfrac{1}{3}(x - 1)^2 + 5$의 그래프와 일치하였다. 이때 $2m + n$의 값은? [4.0점]",
    "choices": [
      "① $6$",
      "② $10$",
      "③ $14$",
      "④ $18$",
      "⑤ $22$"
    ],
    "answer": "④",
    "solution": "원래 그래프의 꼭짓점은 $(-4, -3)$이고, 평행이동한 그래프의 꼭짓점은 $(1, 5)$이다.\n따라서\n$$-4 + m = 1 \\implies m = 5$$\n$$-3 + n = 5 \\implies n = 8$$\n그러므로 $2m + n = 2 \\times 5 + 8 = 18$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 표준형의 꼭짓점 좌표를 비교해 평행이동량 m, n을 구하고 2m+n을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "꼭짓점 $(-4, -3)$에서 $(1, 5)$로의 이동량을 계산한다.",
    "decisiveStep": "$m=5, n=8$을 구해 $2m+n=18$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "평행이동",
      "l4": "꼭짓점 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "양수 분수 계수로 바꾸고 $2m+n$ 연산으로 목표를 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "y=1/3(x+4)^2-3",
          "y=1/3(x-1)^2+5"
        ],
        "condition": [
          "x축 m, y축 n 평행이동"
        ],
        "goal": [
          "2m+n의 값"
        ],
        "method": [
          "꼭짓점 좌표 비교"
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
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 폭 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 폭"
    ],
    "content": "10. 다음 이차함수 중 그래프의 폭이 가장 <strong>넓은</strong> 것은? [3.0점]",
    "choices": [
      "① $y = -3x^2 + 2$",
      "② $y = \\dfrac{1}{2}x^2 - 4x + 1$",
      "③ $y = -\\dfrac{1}{4}x^2 + 3x - 5$",
      "④ $y = x^2 - 6x + 2$",
      "⑤ $y = 4x^2 - 1$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = ax^2 + bx + c$의 그래프의 폭은 $|a|$의 값이 작을수록 넓어진다.\n각 식의 $|a|$의 값은 ① $3$, ② $\\dfrac{1}{2}$, ③ $\\dfrac{1}{4}$, ④ $1$, ⑤ $4$이므로 $|a|$가 가장 작은 ③의 그래프의 폭이 가장 넓다. 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^2 계수의 절댓값 크기를 비교해 폭이 가장 넓은 그래프를 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 식의 $x^2$ 계수의 절댓값 $|a|$가 가장 작은 것을 고른다.",
    "decisiveStep": "$|-\\frac{1}{4}| = \\frac{1}{4}$이 가장 작음을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "가장 좁은 것에서 가장 넓은 것 찾기로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "이차함수 식 5개"
        ],
        "condition": [
          "폭이 가장 넓음"
        ],
        "goal": [
          "해당 식 선택"
        ],
        "method": [
          "|a| 크기 비교"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 그래프의 성질과 증감 구간 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 성질",
      "증감 구간"
    ],
    "content": "11. 이차함수 $y = \\dfrac{1}{2}(x - 4)^2 - 6$의 그래프에 대한 다음 설명 중 옳지 않은 것은? [4.0점]",
    "choices": [
      "① $x < 4$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "② 축의 방정식은 $x = 4$이다.",
      "③ $y$축과 만나는 점의 $y$좌표는 $2$이다.",
      "④ $x$축과 서로 다른 두 점에서 만난다.",
      "⑤ 아래로 볼록한 포물선이다."
    ],
    "answer": "①",
    "solution": "이차함수 $y = \\dfrac{1}{2}(x - 4)^2 - 6$은 $\\dfrac{1}{2} > 0$이므로 아래로 볼록하고, 축의 방정식은 $x = 4$, 꼭짓점은 $(4, -6)$이다.\n① 아래로 볼록하므로 축 $x = 4$의 왼쪽인 $x < 4$에서는 $x$의 값이 증가할 때 $y$의 값이 <strong>감소</strong>한다. (거짓)\n② 축의 방정식은 $x = 4$이다. (참)\n③ $x = 0$을 대입하면 $y = \\dfrac{1}{2}(-4)^2 - 6 = 8 - 6 = 2$이다. (참)\n④ 아래로 볼록하고 꼭짓점의 $y$좌표가 $-6 < 0$이므로 $x$축과 서로 다른 두 점에서 만난다. (참)\n⑤ 아래로 볼록한 포물선이다. (참)\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 표준형 그래프의 증감 구간, 축, y절편, x축 교점 개수를 점검하는 문항이다.",
    "level": "하",
    "primaryMethod": "아래로 볼록 방향과 축 $x=4$를 기준으로 증감 구간과 절편을 확인한다.",
    "decisiveStep": "①의 $x<4$에서 아래로 볼록 포물선은 감소해야 함을 짚어내는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "증감과 절편"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_AXIS_AND_MONOTONICITY",
      "templateKey": null,
      "why": "아래로 볼록 함수로 방향을 바꾸어 증감 구간 판별을 묻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "y = 1/2(x-4)^2 - 6"
        ],
        "condition": [
          "그래프 설명 5개"
        ],
        "goal": [
          "옳지 않은 것 선택"
        ],
        "method": [
          "표준형 성질 점검"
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
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "이차함수의 최댓값 활용(공의 높이)",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "활용",
      "최댓값"
    ],
    "content": "12. 지상 $2\\text{ m}$의 높이에서 지면에 수직인 방향으로 초속 $19.6\\text{ m}$로 던진 공의 $x$초 후의 높이 $y\\text{ m}$는 $y = -4.9x^2 + 19.6x + 2$라고 한다. 쏘아 올린 공의 최고 높이는? [4.0점]",
    "choices": [
      "① $15.6\\text{ m}$",
      "② $17.6\\text{ m}$",
      "③ $19.6\\text{ m}$",
      "④ $20.6\\text{ m}$",
      "⑤ $21.6\\text{ m}$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 표준형으로 고치면\n$$y = -4.9(x^2 - 4x + 4 - 4) + 2 = -4.9(x - 2)^2 + 19.6 + 2 = -4.9(x - 2)^2 + 21.6$$\n따라서 $x = 2$초일 때 최고 높이는 $21.6\\text{ m}$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 계수 이차함수를 표준형으로 고쳐 최고 높이를 구하는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "$-4.9$로 묶어 완전제곱식으로 변형한다.",
    "decisiveStep": "$-4.9 \\times (-4) + 2 = 21.6$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "이차함수의 활용",
      "l4": "최고 높이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
      "templateKey": null,
      "why": "초속을 19.6m/s로 변경해 새로운 완전제곱식 변형을 수행한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_APPLIED_MODEL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -4.9x^2 + 19.6x + 2"
        ],
        "condition": [
          "공의 최고 높이"
        ],
        "goal": [
          "최댓값(m)"
        ],
        "method": [
          "표준형 변형"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "점의 사분면 조건을 이용한 이차함수 개형 추론",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면",
      "그래프 개형"
    ],
    "content": "13. 좌표평면 위의 점 $\\text{P}(a, b)$가 제$2$사분면 위에 있을 때, 이차함수 $y = a(x - b)^2$의 그래프에 대한 설명으로 옳은 것은? [4.0점]",
    "choices": [
      "① 아래로 볼록하고 꼭짓점이 $x$축의 양의 부분 위에 있다.",
      "② 위로 볼록하고 꼭짓점이 $x$축의 양의 부분 위에 있다.",
      "③ 위로 볼록하고 꼭짓점이 $x$축의 음의 부분 위에 있다.",
      "④ 아래로 볼록하고 꼭짓점이 $x$축의 음의 부분 위에 있다.",
      "⑤ 위로 볼록하고 제$1$, $2$사분면을 지난다."
    ],
    "answer": "②",
    "solution": "점 $\\text{P}(a, b)$가 제$2$사분면 위에 있으므로 $a < 0$, $b > 0$이다.\n이차함수 $y = a(x - b)^2$의 그래프는 $a < 0$이므로 위로 볼록하고, 꼭짓점의 좌표가 $(b, 0)$이며 $b > 0$이므로 꼭짓점이 $x$축의 양의 부분 위에 있다.\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 P(a, b)의 사분면으로부터 a, b의 부호를 구해 y=a(x-b)^2의 개형을 서술형 보기로 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "제2사분면 조건 $a<0, b>0$을 구한 뒤 볼록 방향과 꼭짓점 $(b, 0)$의 위치를 판단한다.",
    "decisiveStep": "$a<0$(위로 볼록)과 $b>0$(꼭짓점이 $x$축 양의 부분)을 결합해 ②를 고르는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프의 개형",
      "l4": "부호와 개형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
      "templateKey": null,
      "why": "점 P의 사분면을 제2사분면으로 바꾸고 선지를 개형 성질 문장으로 표현 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "P(a, b) 제2사분면 위"
        ],
        "condition": [
          "y = a(x-b)^2"
        ],
        "goal": [
          "옳은 그래프 설명"
        ],
        "method": [
          "a, b 부호 판별 후 개형 추론"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 최댓값의 최솟값(이중 극값)",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "14. 이차함수 $y = -x^2 + 6kx - 12k + 7$의 최댓값을 $M$이라 할 때, $M$의 최솟값은? [5.0점]",
    "choices": [
      "① $1$",
      "② $3$",
      "③ $5$",
      "④ $7$",
      "⑤ $9$"
    ],
    "answer": "②",
    "solution": "주어진 이차함수를 $x$에 대하여 표준형으로 고치면\n$$y = -(x^2 - 6kx + 9k^2) + 9k^2 - 12k + 7 = -(x - 3k)^2 + 9k^2 - 12k + 7$$\n이므로 최댓값 $M$은 $M = 9k^2 - 12k + 7$이다.\n다시 $M$을 $k$에 대하여 표준형으로 고치면\n$$M = 9\\left(k^2 - \\dfrac{4}{3}k + \\dfrac{4}{9}\\right) - 4 + 7 = 9\\left(k - \\dfrac{2}{3}\\right)^2 + 3$$\n따라서 $k = \\dfrac{2}{3}$일 때 $M$의 최솟값은 $3$이므로 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 k를 포함한 이차함수의 최댓값 M을 구한 뒤 다시 k에 대한 이차함수의 최솟값을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$x$에 대해 완전제곱식으로 묶어 $M$을 $k$의 이차식으로 나타낸 후 다시 $k$에 대해 완전제곱식으로 변형한다.",
    "decisiveStep": "$M = 9(k - \\frac{2}{3})^2 + 3$에서 최솟값 $3$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "최댓값과 최솟값",
      "l4": "이중 극값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA",
      "templateKey": null,
      "why": "최솟값의 최댓값 방향을 최댓값의 최솟값 방향으로 반전하고 분수 축 k=2/3을 도입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -x^2 + 6kx - 12k + 7"
        ],
        "condition": [
          "최댓값을 M이라 함"
        ],
        "goal": [
          "M의 최솟값"
        ],
        "method": [
          "x와 k에 대한 2단계 표준형 변형"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "도수표에서의 최빈값 구하기",
    "category": "통계",
    "tags": [
      "대푯값",
      "최빈값"
    ],
    "content": "15. 다음 표는 어느 반 학생 $32$명이 가장 좋아하는 운동 종목을 조사하여 나타낸 것이다. 이 자료의 최빈값은? [3.0점]\n\n| 운동 종목 | 학생 수(명) |\n| :---: | :---: |\n| 축구 | $9$ |\n| 농구 | $6$ |\n| 배드민턴 | $6$ |\n| 수영 | $4$ |\n| 탁구 | $7$ |",
    "choices": [
      "① $6$명",
      "② $9$명",
      "③ 농구",
      "④ 탁구",
      "⑤ 축구"
    ],
    "answer": "⑤",
    "solution": "최빈값은 자료에서 가장 많이 나타나는 값(항목)이다.\n학생 수가 가장 많은 종목은 $9$명이 선택한 '축구'이므로 이 자료의 최빈값은 축구이다.\n(도수 $9$명 자체가 아니라 해당 항목인 '축구'가 최빈값임에 주의한다.)\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "질적 자료의 도수표에서 도수(9명)가 아닌 변량의 값(축구)이 최빈값임을 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "도수가 가장 큰 항목을 찾고 도수 값이 아닌 항목 이름을 선택한다.",
    "decisiveStep": "9명이 아니라 항목명 '축구'가 최빈값임을 구분하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "최빈값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CENTRAL_TENDENCY_MEDIAN_MODE",
      "templateKey": null,
      "why": "과일 소재를 운동 종목 32명 조사로 바꾸어 최빈값 정의를 점검한다."
    },
    "crossConceptKeys": [
      "CC_MODE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "운동 종목별 학생 수 표 (총 32명)"
        ],
        "condition": [
          "최빈값 구하기"
        ],
        "goal": [
          "최빈값 선택"
        ],
        "method": [
          "최대 도수 항목 판별"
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
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "대푯값(평균과 중앙값)의 적절한 선택",
    "category": "통계",
    "tags": [
      "대푯값",
      "평균",
      "중앙값"
    ],
    "content": "16. 다음 자료 중에서 평균보다 <strong>중앙값</strong>을 대푯값으로 사용하는 것이 가장 적절한 것은? [3.0점]",
    "choices": [
      "① $10,\\ 12,\\ 14,\\ 16,\\ 18$",
      "② $5,\\ 6,\\ 7,\\ 8,\\ 9$",
      "③ $40,\\ 40,\\ 40,\\ 40,\\ 40$",
      "④ $21,\\ 22,\\ 23,\\ 24,\\ 25$",
      "⑤ $3,\\ 4,\\ 5,\\ 6,\\ 120$"
    ],
    "answer": "⑤",
    "solution": "자료에 극단적으로 크거나 작은 값이 포함되어 있을 때는 평균이 그 값의 영향을 크게 받으므로 중앙값을 대푯값으로 사용하는 것이 적절하다.\n⑤에는 다른 값들($3, 4, 5, 6$)에 비해 극단적으로 큰 값 $120$이 포함되어 있으므로 평균보다 중앙값이 대푯값으로 적절하다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극단적인 값이 포함된 자료에서는 평균보다 중앙값이 적절함을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "다른 변량들과 동떨어진 극단값이 있는 자료를 찾는다.",
    "decisiveStep": "⑤의 $120$이 극단값임을 확인하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "대푯값의 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평균이 부적절한 것에서 중앙값이 더 적절한 것으로 질문 표현을 전환한다."
    },
    "crossConceptKeys": [
      "CC_MEDIAN",
      "CC_MEAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "5개 수 자료 5쌍"
        ],
        "condition": [
          "평균보다 중앙값이 적절"
        ],
        "goal": [
          "극단값 포함 자료 선택"
        ],
        "method": [
          "극단값 유무 확인"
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
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "짝수 개 자료의 중앙값과 최빈값",
    "category": "통계",
    "tags": [
      "대푯값",
      "중앙값",
      "최빈값"
    ],
    "content": "17. 다음 자료의 중앙값을 $a$, 최빈값을 $b$라고 할 때, $2a - b$의 값은? [4.0점]\n\n$$14,\\ 5,\\ 9,\\ 5,\\ 12,\\ 7,\\ 16,\\ 5$$",
    "choices": [
      "① $7$",
      "② $9$",
      "③ $11$",
      "④ $13$",
      "⑤ $15$"
    ],
    "answer": "③",
    "solution": "자료를 작은 값부터 크기순으로 나열하면\n$$5,\\ 5,\\ 5,\\ 7,\\ 9,\\ 12,\\ 14,\\ 16$$\n자료의 개수가 $8$개(짝수)이므로 중앙값 $a$는 $4$번째 값 $7$과 $5$번째 값 $9$의 평균이다.\n$$a = \\dfrac{7 + 9}{2} = 8$$\n또 가장 많이 나타나는 값은 $5$($3$회)이므로 최빈값은 $b = 5$이다.\n따라서 $2a - b = 2 \\times 8 - 5 = 11$이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 개(8개) 자료를 정렬해 중앙값과 최빈값을 구한 뒤 2a-b를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "오름차순 정렬 후 가운데 두 수 $7, 9$의 평균으로 $a$를 구하고, $b=5$를 대입한다.",
    "decisiveStep": "짝수 개 중앙값 $a=8$과 최빈값 $b=5$로 $2a-b=11$을 계산하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "중앙값과 최빈값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CENTRAL_TENDENCY_MEDIAN_MODE",
      "templateKey": null,
      "why": "홀수 개 자료를 짝수 개 자료로 바꾸고 $2a-b$ 목표로 전환한다."
    },
    "crossConceptKeys": [
      "CC_MEDIAN",
      "CC_MODE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "8개 변량"
        ],
        "condition": [
          "중앙값 a, 최빈값 b"
        ],
        "goal": [
          "2a-b의 값"
        ],
        "method": [
          "크기순 정렬 후 계산"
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
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "대푯값과 산포도의 성질 판별",
    "category": "통계",
    "tags": [
      "대푯값",
      "산포도"
    ],
    "content": "18. 다음 <보기>에서 대푯값과 산포도에 대한 설명으로 옳은 것을 모두 고른 것은? [4.0점]\n\n<보기>\n㉠ 자료의 개수가 짝수이면 중앙값은 한가운데 있는 두 값의 평균이다.\n㉡ 모든 변량에 같은 수를 더하면 평균은 더한 수만큼 변하고 분산은 변하지 않는다.\n㉢ 편차의 제곱의 평균은 표준편차이다.\n㉣ 최빈값은 항상 $1$개만 존재한다.\n㉤ 편차의 총합은 자료의 개수가 많을수록 커진다.",
    "choices": [
      "① ㉠, ㉡",
      "② ㉠, ㉢",
      "③ ㉡, ㉣",
      "④ ㉠, ㉡, ㉤",
      "⑤ ㉢, ㉣, ㉤"
    ],
    "answer": "①",
    "solution": "㉠ 자료의 개수가 짝수일 때 크기순으로 나열한 가운데 두 값의 평균이 중앙값이다. (참)\n㉡ 모든 변량에 같은 수 $c$를 더하면 평균도 $c$만큼 변하지만 각 변량과 평균의 차(편차)는 그대로이므로 분산은 변하지 않는다. (참)\n㉢ 편차의 제곱의 평균은 <strong>분산</strong>이며, 분산의 음이 아닌 제곱근이 표준편차이다. (거짓)\n㉣ 최빈값은 없거나 $2$개 이상 존재할 수도 있다. (거짓)\n㉤ 편차의 총합은 자료의 개수에 관계없이 항상 $0$이다. (거짓)\n따라서 옳은 것은 ㉠, ㉡이므로 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 개 중앙값, 평행이동과 분산 불변성, 분산/표준편차 정의, 최빈값 개수, 편차 합을 종합 점검하는 문항이다.",
    "level": "중",
    "primaryMethod": "대푯값과 산포도의 정의에 따라 각 명제의 반례와 성질을 확인한다.",
    "decisiveStep": "㉡에서 모든 변량에 같은 수를 더해도 편차가 불변이므로 분산이 같음을 확인하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "개념 이해",
      "l4": "성질 참거짓"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_STATISTICS_CONCEPTS_TRUE_FALSE",
      "templateKey": null,
      "why": "변량의 상수 이동 시 분산 불변성 등 새로운 개념 명제를 추가한다."
    },
    "crossConceptKeys": [
      "CC_DEVIATION",
      "CC_SUM_OF_DEVIATIONS_ZERO"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "보기 5개"
        ],
        "condition": [
          "옳은 것 모두 고르기"
        ],
        "goal": [
          "참인 보기 조합"
        ],
        "method": [
          "정의 및 성질 판별"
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
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "편차 표를 이용한 분산·표준편차·변량 해석",
    "category": "통계",
    "tags": [
      "편차",
      "표준편차"
    ],
    "content": "19. 아래의 표는 학생 $5$명의 영어 성적의 편차를 나타낸 것이다. 다음 설명 중 옳지 <strong>않은</strong> 것은? [4.0점]\n\n| 학생 | $\\text{A}$ | $\\text{B}$ | $\\text{C}$ | $\\text{D}$ | $\\text{E}$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| 편차(점) | $3$ | $-3$ | $1$ | $-1$ | $0$ |",
    "choices": [
      "① 표준편차는 $2$점이다.",
      "② $\\text{A}$와 $\\text{B}$의 점수 차는 $6$점이다.",
      "③ $\\text{E}$의 점수는 평균 점수와 같다.",
      "④ 평균 점수가 $80$점이라면 $\\text{D}$의 점수는 $81$점이다.",
      "⑤ 점수가 가장 높은 학생은 $\\text{A}$이다."
    ],
    "answer": "④",
    "solution": "① 분산은 $\\dfrac{3^2 + (-3)^2 + 1^2 + (-1)^2 + 0^2}{5} = \\dfrac{20}{5} = 4$이므로 표준편차는 $\\sqrt{4} = 2$점이다. (참)\n② $\\text{A}$와 $\\text{B}$의 편차 차이는 $3 - (-3) = 6$점이므로 점수 차는 $6$점이다. (참)\n③ $\\text{E}$의 편차가 $0$이므로 평균 점수와 같다. (참)\n④ 평균 점수가 $80$점이고 $\\text{D}$의 편차가 $-1$이므로 $\\text{D}$의 점수는 $80 + (-1) = 79$점이다. (거짓)\n⑤ 편차가 $+3$으로 가장 큰 $\\text{A}$가 가장 높은 점수를 받았다. (참)\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차 표에서 표준편차, 점수 차, 실제 점수, 최고 득점자를 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "분산과 표준편차를 구하고 변량 $=$ 평균 $+$ 편차 관계를 적용한다.",
    "decisiveStep": "$\text{D}$의 편차가 $-1$이므로 $80 - 1 = 79$점임을 확인하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "편차와 산포도",
      "l4": "편차 표 해석"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "분산 대신 표준편차를 묻고 음수 편차 학생의 실제 점수 계산을 점검한다."
    },
    "crossConceptKeys": [
      "CC_DEVIATION",
      "CC_STANDARD_DEVIATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "5명 영어 성적 편차 표"
        ],
        "condition": [
          "옳지 않은 설명 찾기"
        ],
        "goal": [
          "거짓인 보기 선택"
        ],
        "method": [
          "편차 정의 및 표준편차 계산"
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
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "두 집단의 평균·분산·표준편차 비교",
    "category": "통계",
    "tags": [
      "평균",
      "분산",
      "표준편차"
    ],
    "content": "20. 다음 표는 두 카페 $\\text{A}, \\text{B}$의 $5$일 동안 하루 방문객 수를 조사하여 나타낸 것이다. 다음 설명 중 옳은 것은? (단위: 명) [4.0점]\n\n| 일 | $1$ | $2$ | $3$ | $4$ | $5$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| $\\text{A}$카페 | $8$ | $10$ | $9$ | $11$ | $12$ |\n| $\\text{B}$카페 | $6$ | $10$ | $14$ | $7$ | $13$ |",
    "choices": [
      "① 두 카페의 하루 방문객 수의 평균은 서로 같다.",
      "② $\\text{A}$카페의 방문객 수의 분산은 $10$이다.",
      "③ $\\text{B}$카페의 방문객 수의 분산은 $5$이다.",
      "④ $\\text{B}$카페의 방문객 수의 표준편차가 $\\text{A}$카페보다 작다.",
      "⑤ 두 카페 중 방문객 수가 더 고르게 나타난 곳은 $\\text{B}$카페이다."
    ],
    "answer": "①",
    "solution": "$\\text{A}$카페의 평균은 $\\dfrac{8 + 10 + 9 + 11 + 12}{5} = \\dfrac{50}{5} = 10$명이고,\n$\\text{B}$카페의 평균은 $\\dfrac{6 + 10 + 14 + 7 + 13}{5} = \\dfrac{50}{5} = 10$명이다. 따라서 두 카페의 평균은 서로 같다.\n$\\text{A}$카페의 분산은 $\\dfrac{(-2)^2 + 0^2 + (-1)^2 + 1^2 + 2^2}{5} = \\dfrac{10}{5} = 2$이고,\n$\\text{B}$카페의 분산은 $\\dfrac{(-4)^2 + 0^2 + 4^2 + (-3)^2 + 3^2}{5} = \\dfrac{50}{5} = 10$이다.\n따라서 $\\text{A}$카페의 표준편차($\\sqrt{2}$명)가 $\\text{B}$카페($\\sqrt{10}$명)보다 작으므로 $\\text{A}$카페의 방문객 수가 더 고르게 나타났다.\n그러므로 옳은 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집단의 평균과 분산을 직접 계산하여 어느 집단이 더 고른지 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 집단의 평균 $10$을 구하고 각각의 편차 제곱의 평균(분산)을 계산해 비교한다.",
    "decisiveStep": "$\\text{A}$카페 분산 $2$, $\\text{B}$카페 분산 $10$을 구해 각 보기를 판별하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "자료의 비교",
      "l4": "평균과 산포도 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "카페 방문객 수 소재로 바꾸고 평균 일치·분산 비교를 확인한다."
    },
    "crossConceptKeys": [
      "CC_VARIANCE",
      "CC_MEAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "A, B 카페 5일간 방문객 수 표"
        ],
        "condition": [
          "옳은 설명 고르기"
        ],
        "goal": [
          "참인 보기 선택"
        ],
        "method": [
          "평균 및 분산 계산"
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
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "편차의 성질과 표준편차를 이용한 두 미지 편차의 곱",
    "category": "통계",
    "tags": [
      "편차",
      "표준편차",
      "곱셈 공식"
    ],
    "content": "21. 다음은 어느 중학교 야구 선수 $5$명이 지난 대회에서 안타를 친 횟수의 편차이다. 표준편차가 $2\\sqrt{2}$회일 때, $ab$의 값은? (단위: 회) [5.0점]\n\n$$a,\\quad -2,\\quad 1,\\quad -1,\\quad b$$",
    "choices": [
      "① $-30$",
      "② $-20$",
      "③ $-15$",
      "④ $15$",
      "⑤ $30$"
    ],
    "answer": "③",
    "solution": "편차의 총합은 항상 $0$이므로\n$$a + (-2) + 1 + (-1) + b = 0 \\implies a + b = 2$$\n또 표준편차가 $2\\sqrt{2}$회이므로 분산은 $(2\\sqrt{2})^2 = 8$이다. 즉 편차의 제곱의 평균이 $8$이므로\n$$\\dfrac{a^2 + (-2)^2 + 1^2 + (-1)^2 + b^2}{5} = 8$$\n$$a^2 + b^2 + 4 + 1 + 1 = 40 \\implies a^2 + b^2 = 34$$\n곱셈 공식 $(a + b)^2 = a^2 + b^2 + 2ab$에 대입하면\n$$2^2 = 34 + 2ab \\implies 2ab = -30 \\implies ab = -15$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차의 합=0과 분산=표준편차^2으로 a+b와 a^2+b^2을 구한 뒤 곱셈 공식으로 ab를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "편차의 합으로 $a+b=2$, 분산 $8$로 $a^2+b^2=34$를 얻어 $(a+b)^2=a^2+b^2+2ab$에 대입한다.",
    "decisiveStep": "표준편차 $2\\sqrt{2}$를 제곱해 분산 $8$을 얻고 곱셈 공식으로 $ab=-15$를 계산하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "편차와 분산",
      "l4": "곱셈 공식 연계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "표준편차 2√2와 정수 편차 조합(5, -3)을 이루도록 수치를 새로 설계한다."
    },
    "crossConceptKeys": [
      "CC_SUM_OF_DEVIATIONS_ZERO",
      "CC_STANDARD_DEVIATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          "5개 편차 a, -2, 1, -1, b",
          "표준편차 2√2"
        ],
        "condition": [
          "편차의 성질"
        ],
        "goal": [
          "ab의 값"
        ],
        "method": [
          "편차 합=0, 분산=8 및 곱셈 공식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 3,
    "score": 3,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형의 표준형 변형 및 꼭짓점·축 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "표준형",
      "서술형"
    ],
    "content": "서술형 1) 이차함수 $y = 2x^2 + 8x + 3$을 $y = a(x - p)^2 + q$의 꼴로 고치고, 꼭짓점의 좌표와 축의 방정식을 각각 구하여라. [3.0점]",
    "choices": [],
    "answer": "$y = 2(x + 2)^2 - 5$, 꼭짓점 $(-2, -5)$, 축의 방정식 $x = -2$",
    "solution": "주어진 이차함수의 식을 표준형으로 고치면\n$$y = 2(x^2 + 4x) + 3 = 2(x^2 + 4x + 4 - 4) + 3 = 2(x + 2)^2 - 8 + 3 = 2(x + 2)^2 - 5$$\n따라서 꼭짓점의 좌표는 $(-2, -5)$이고, 축의 방정식은 $x = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 2인 일반형을 표준형으로 고치고 꼭짓점과 축을 서술하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2$로 묶어 완전제곱식으로 변형한 뒤 꼭짓점과 축을 읽는다.",
    "decisiveStep": "$2 \\times (-4) + 3 = -5$ 계산 후 꼭짓점 $(-2, -5)$와 축 $x=-2$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "표준형 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "이차항 계수 2를 도입하고 축의 방정식까지 구하도록 확장한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          "y = 2x^2 + 8x + 3"
        ],
        "condition": [
          "서술형"
        ],
        "goal": [
          "표준형, 꼭짓점, 축의 방정식"
        ],
        "method": [
          "완전제곱식 변형"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 23,
    "image": "assets/images/17_경북환호여중_1학기_기말_중3_유사2/q23-problem.svg",
    "imageSizeOverride": "tall",
    "imageAlt": "포물선의 꼭짓점은 (-1, 8)이고 포물선은 (1, 0)을 지난다.",
    "imageScale": 100,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 한 점이 주어진 이차함수 식을 일반형으로 나타내기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프와 식",
      "서술형"
    ],
    "content": "서술형 2) 이차함수 $y = ax^2 + bx + c$의 그래프가 아래 그림과 같이 꼭짓점이 $(-1, 8)$이고 점 $(1, 0)$을 지날 때, 이 이차함수의 식을 구하여라. (단, $y = ax^2 + bx + c$의 꼴로 나타내시오.) [4.0점]",
    "choices": [],
    "answer": "$y = -2x^2 - 4x + 6$",
    "solution": "꼭짓점의 좌표가 $(-1, 8)$이므로 이차함수의 식을 $y = a(x + 1)^2 + 8$로 놓을 수 있다.\n이 그래프가 점 $(1, 0)$을 지나므로 대입하면\n$$0 = a(1 + 1)^2 + 8 = 4a + 8 \\implies 4a = -8 \\implies a = -2$$\n따라서 식을 전개하여 $y = ax^2 + bx + c$의 꼴로 나타내면\n$$y = -2(x + 1)^2 + 8 = -2(x^2 + 2x + 1) + 8 = -2x^2 - 4x + 6$$",
    "questionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사2/q23-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 꼭짓점과 지나는 한 점으로 표준형을 세운 뒤 일반형으로 전개하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(-1, 8)$로 표준형을 세워 $(1, 0)$을 대입해 $a$를 구한 뒤 전개한다.",
    "decisiveStep": "$a=-2$를 구해 $-2x^2-4x+6$으로 전개하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 식",
      "l4": "일반형 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "위로 볼록한 그래프(a=-2)의 식을 일반형으로 구하게 한다."
    },
    "crossConceptKeys": [
      "CC_POINT_ON_CURVE_SUBSTITUTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          "꼭짓점 (-1, 8)",
          "지나는 점 (1, 0)"
        ],
        "condition": [
          "일반형 꼴로 나타냄"
        ],
        "goal": [
          "y=ax^2+bx+c 식"
        ],
        "method": [
          "표준형 결정 후 전개"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "원점이 꼭짓점인 이차함수의 계수와 함숫값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax²의 그래프",
      "서술형"
    ],
    "content": "서술형 3) 이차함수 $y = ax^2$의 그래프가 두 점 $(-4, 8)$, $(6, k)$를 지날 때, 두 상수 $a, k$의 값을 각각 구하여라. [4.0점]",
    "choices": [],
    "answer": "$a = \\dfrac{1}{2},\\ k = 18$",
    "solution": "이차함수 $y = ax^2$의 그래프가 점 $(-4, 8)$을 지나므로 대입하면\n$$8 = a(-4)^2 = 16a \\implies a = \\dfrac{8}{16} = \\dfrac{1}{2}$$\n따라서 식은 $y = \\dfrac{1}{2}x^2$이고, 점 $(6, k)$를 지나므로 대입하면\n$$k = \\dfrac{1}{2} \\times 6^2 = \\dfrac{1}{2} \\times 36 = 18$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=ax^2에 두 점을 차례로 대입해 분수 계수 a와 미지수 k를 구하는 기본 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$(-4, 8)$을 대입해 $a$를 구한 뒤 $(6, k)$를 대입해 $k$를 구한다.",
    "decisiveStep": "$a=\\frac{1}{2}$을 구하고 $k=18$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "양수 분수 계수 $a=1/2$이 나오도록 좌표를 설계한다."
    },
    "crossConceptKeys": [
      "CC_POINT_ON_CURVE_SUBSTITUTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          "y=ax^2",
          "점 (-4, 8)",
          "점 (6, k)"
        ],
        "condition": [
          "서술형"
        ],
        "goal": [
          "a, k의 값"
        ],
        "method": [
          "순차 대입"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "변량의 선형 결합 평균 구하기",
    "category": "통계",
    "tags": [
      "평균",
      "변량의 변환",
      "서술형"
    ],
    "content": "서술형 4) $4$개의 변량 $a, b, c, d$의 평균이 $15$일 때, 다음 $4$개의 변량의 평균을 구하여라. [4.0점]\n\n$$2a - 3,\\quad 2b + 5,\\quad 2c - 1,\\quad 2d + 7$$",
    "choices": [],
    "answer": "$32$",
    "solution": "$4$개의 변량 $a, b, c, d$의 평균이 $15$이므로 총합은\n$$a + b + c + d = 15 \\times 4 = 60$$\n따라서 새로운 $4$개 변량의 총합은\n$$(2a - 3) + (2b + 5) + (2c - 1) + (2d + 7) = 2(a + b + c + d) + (-3 + 5 - 1 + 7)$$\n$$= 2 \\times 60 + 8 = 128$$\n그러므로 구하는 평균은 $\\dfrac{128}{4} = 32$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원래 변량의 총합을 이용해 실수배와 서로 다른 상수가 더해진 4개 변량의 평균을 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$a+b+c+d=60$을 구한 뒤 새 변량들의 합을 정리해 $4$로 나눈다.",
    "decisiveStep": "$2(60) + 8 = 128$을 $4$로 나누어 $32$를 구하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "평균",
      "l4": "변량의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_LINEAR_TRANSFORMATION_STATISTICS",
      "templateKey": null,
      "why": "4개 변량으로 바꾸고 각 변량에 2배와 서로 다른 상수를 더한 평균을 구하게 한다."
    },
    "crossConceptKeys": [
      "CC_MEAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_25",
      "format": "서술형",
      "slots": {
        "given": [
          "a, b, c, d의 평균 15"
        ],
        "condition": [
          "2a-3, 2b+5, 2c-1, 2d+7"
        ],
        "goal": [
          "새 변량의 평균"
        ],
        "method": [
          "총합 이용"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "도수분포표의 미지 도수 결정 및 표준편차 계산",
    "category": "통계",
    "tags": [
      "도수분포표",
      "평균",
      "표준편차",
      "서술형"
    ],
    "content": "서술형 5) 다음 도수분포표는 민수네 모둠 학생 $10$명의 하루 스마트폰 사용 시간을 조사하여 나타낸 것이다. 각 계급의 계급값으로 구한 평균이 $30$분이라고 할 때, 다음 물음에 답하여라. [5.0점]\n\n| 사용 시간(분) | 학생 수(명) |\n| :---: | :---: |\n| 10 이상 20 미만 | $A$ |\n| 20 이상 30 미만 | $3$ |\n| 30 이상 40 미만 | $B$ |\n| 40 이상 50 미만 | $2$ |\n| 합계 | $10$ |\n\n(1) $A$와 $B$의 값을 각각 구하여라. [2.0점]\n(2) 계급값으로 스마트폰 사용 시간의 표준편차를 구하여라. [3.0점]",
    "choices": [],
    "answer": "(1) $A = 2,\\ B = 3$\n(2) $\\sqrt{105}$분",
    "solution": "(1) 전체 학생 수가 $10$명이므로\n$$A + 3 + B + 2 = 10 \\implies A + B = 5 \\quad \\cdots \\text{㉠}$$\n각 계급의 계급값은 차례로 $15, 25, 35, 45$분이고 평균이 $30$분이므로\n$$15A + 25 \\times 3 + 35B + 45 \\times 2 = 30 \\times 10$$\n$$15A + 35B + 165 = 300 \\implies 15A + 35B = 135 \\implies 3A + 7B = 27 \\quad \\cdots \\text{㉡}$$\n㉠에서 $A = 5 - B$를 ㉡에 대입하면 $3(5 - B) + 7B = 27 \\implies 4B = 12 \\implies B = 3$, 따라서 $A = 2$이다.\n(2) 각 계급의 편차(계급값 $-$ 평균)는 차례로 $-15, -5, 5, 15$이므로 분산은\n$$\\text{분산} = \\dfrac{(-15)^2 \\times 2 + (-5)^2 \\times 3 + 5^2 \\times 3 + 15^2 \\times 2}{10} = \\dfrac{450 + 75 + 75 + 450}{10} = \\dfrac{1050}{10} = 105$$\n따라서 표준편차는 $\\sqrt{105}$분이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도수분포표에서 합계와 평균 조건을 연립방정식으로 풀어 미지 도수 A, B를 구하고 표준편차까지 계산하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "합계 방정식과 평균 방정식을 연립해 $A, B$를 구한 뒤 각 계급 편차의 제곱에 도수를 곱해 표준편차를 구한다.",
    "decisiveStep": "$A+B=5$와 $3A+7B=27$을 연립해 $A=2, B=3$을 구하고 $\\sqrt{105}$분을 계산하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "도수분포표의 산포도",
      "l4": "미지 도수와 표준편차"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "스마트폰 사용 시간 소재(10~50분)로 전환해 미지 도수와 표준편차를 구하게 한다."
    },
    "crossConceptKeys": [
      "CC_SYSTEM_OF_EQUATIONS",
      "CC_STANDARD_DEVIATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_GBHH_1F_U2_26",
      "format": "서술형",
      "slots": {
        "given": [
          "사용 시간 도수분포표 (총 10명)",
          "평균 30분"
        ],
        "condition": [
          "소문항 2개"
        ],
        "goal": [
          "A, B 값과 표준편차"
        ],
        "method": [
          "연립일차방정식 풀이 후 분산 계산"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
