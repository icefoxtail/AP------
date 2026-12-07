window.examTitle = "21_왕의중_1학기_기말_중3_유사2";

window.examDisplayTitle = "21_왕의중_1학기_기말_중3_유사2";

window.examMeta = {
  "stem": "21_왕의중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/21_왕의중_1학기_기말_중3_수학_기출.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-12-03"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 일반형 정리와 계수 연산",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "일반형"
    ],
    "content": "이차방정식 $(2x - 1)(x + 3) = 3x(x - 2) + 5$에서 양변을 전개한 후 이항하여 동류항을 정리한 결과가 $ax^2 + bx + c = 0$ ($a > 0$)의 꼴일 때, 상수 $a, b, c$에 대하여 $a - b + c$의 값은? [3점]",
    "choices": [
      "$20$",
      "$18$",
      "$12$",
      "$-2$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "양변을 전개하면 $2x^2 + 5x - 3 = 3x^2 - 6x + 5$이다.\n$a > 0$이므로 모든 항을 우변으로 이항하여 정리하면\n$x^2 - 11x + 8 = 0$\n따라서 $a = 1, b = -11, c = 8$이므로 $a - b + c = 1 - (-11) + 8 = 20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 전개하고 $a>0$ 조건에 맞게 이항한 뒤 $a-b+c$를 계산한다.",
    "level": "하",
    "primaryMethod": "좌변과 우변을 전개하여 $x^2$ 계수가 양수가 되도록 이항해 계수를 비교한다.",
    "decisiveStep": "$b=-11$의 부호에 주의해 $a-b+c=1-(-11)+8=20$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 일반형 정리 후 계수 연산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x-1)(x+3)=3x(x-2)+5"
          }
        ],
        "goal": [
          {
            "term": "a-b+c"
          }
        ],
        "method": [
          {
            "term": "전개·이항"
          }
        ],
        "condition": [
          {
            "term": "a>0"
          }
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 해 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "대입"
    ],
    "content": "다음 중 $[~]$ 안의 수가 주어진 이차방정식의 해가 <strong>아닌</strong> 것은? [3점]",
    "choices": [
      "$2x^2 - 5x - 3 = 0\\ [3]$",
      "$(x + 4)(x - 1) = 0\\ [-4]$",
      "$x^2 - 7x + 12 = 0\\ [4]$",
      "$(x - 2)^2 - 9 = 0\\ [-1]$",
      "$3x^2 + 2x - 1 = 0\\ [1]$"
    ],
    "answer": "⑤",
    "solution": "각 방정식에 $[~]$ 안의 수를 대입하면\n① $2 \\cdot 3^2 - 5 \\cdot 3 - 3 = 18 - 15 - 3 = 0$ (해이다.)\n② $(-4 + 4)(-4 - 1) = 0$ (해이다.)\n③ $4^2 - 7 \\cdot 4 + 12 = 16 - 28 + 12 = 0$ (해이다.)\n④ $(-1 - 2)^2 - 9 = 9 - 9 = 0$ (해이다.)\n⑤ $3 \\cdot 1^2 + 2 \\cdot 1 - 1 = 4 \\ne 0$ (해가 아니다.)\n따라서 해가 아닌 것은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대괄호 안의 수를 대입해 등식이 거짓이 되는 것을 고른다.",
    "level": "하",
    "primaryMethod": "각 선지의 $x$에 대괄호 안의 수를 대입해 $0$이 되지 않는 식을 찾는다.",
    "decisiveStep": "⑤에 $x=1$을 대입할 때 좌변이 $4 \\ne 0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해의 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "주어진 수가 이차방정식의 해가 아닌 것 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차방정식과 수"
          }
        ],
        "goal": [
          {
            "term": "해가 아닌 것"
          }
        ],
        "method": [
          {
            "term": "대입"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "함숫값 조건으로 상수항 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "함숫값"
    ],
    "content": "이차함수 $f(x) = -2x^2 + 5x + a$에서 $f(-2) = -11$일 때, $f(1)$의 값은? (단, $a$는 상수이다.) [3점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$f(-2) = -2(-2)^2 + 5(-2) + a = -8 - 10 + a = a - 18$이다.\n$a - 18 = -11$이므로 $a = 7$이다.\n따라서 $f(x) = -2x^2 + 5x + 7$이므로 $f(1) = -2 + 5 + 7 = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(-2)=-11$로 $a$를 구한 뒤 $f(1)$을 계산하는 2단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-2$를 대입해 $a=7$을 구하고 $x=1$을 대입해 $f(1)$을 구한다.",
    "decisiveStep": "$a$ 값($7$)에서 멈추지 않고 $f(1)=10$까지 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "함숫값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "함숫값으로 상수 결정 후 다른 함숫값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-2x^2+5x+a, f(-2)=-11"
          }
        ],
        "goal": [
          {
            "term": "f(1)"
          }
        ],
        "method": [
          {
            "term": "대입"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수가 아닌 것 판별 (보기 조합형)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "다음 〈보기〉 중 $y$가 $x$에 대한 이차함수가 <strong>아닌</strong> 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 한 변의 길이가 $(x+2)\\text{ cm}$인 정사각형의 둘레의 길이 $y\\text{ cm}$<br>\nㄴ. 밑면의 반지름의 길이가 $x\\text{ cm}$이고 높이가 $9\\text{ cm}$인 원기둥의 부피 $y\\text{ cm}^3$<br>\nㄷ. 넓이가 $60\\text{ cm}^2$이고 가로의 길이가 $x\\text{ cm}$인 직사각형의 세로의 길이 $y\\text{ cm}$<br>\nㄹ. $x$각형의 대각선의 총 개수 $y$개 (단, $x \\ge 4$)<br>\nㅁ. 한 모서리의 길이가 $x\\text{ cm}$인 정육면체의 겉넓이 $y\\text{ cm}^2$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㅁ",
      "ㄴ, ㄹ, ㅁ"
    ],
    "answer": "②",
    "solution": "각 상황을 $x, y$의 관계식으로 나타내면 다음과 같다.\nㄱ. $y = 4(x + 2) = 4x + 8$ (일차함수)\nㄴ. $y = 9\\pi x^2$ (이차함수)\nㄷ. $y = \\dfrac{60}{x}$ (분모에 $x$가 있으므로 이차함수가 아니다.)\nㄹ. $y = \\dfrac{x(x - 3)}{2} = \\dfrac{1}{2}x^2 - \\dfrac{3}{2}x$ (이차함수)\nㅁ. $y = 6x^2$ (이차함수)\n따라서 이차함수가 아닌 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "다섯 가지 도형·실생활 상황을 식으로 세워 이차함수가 아닌 것만 가려낸다.",
    "level": "하",
    "primaryMethod": "각 문장을 $y$와 $x$의 관계식으로 나타내어 이차다항식이 아닌 것을 고른다.",
    "decisiveStep": "정사각형의 둘레(일차)와 반비례 관계 $\\frac{60}{x}$를 정확히 가려내는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "〈보기〉 조합형 이차함수가 아닌 것 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 도형·실생활 관계"
          }
        ],
        "goal": [
          {
            "term": "이차함수가 아닌 것"
          }
        ],
        "method": [
          {
            "term": "관계식 세우기"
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
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 가지는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "다음 이차방정식 중 중근을 가지는 것은? [4점]",
    "choices": [
      "$4x^2 = 16$",
      "$(x - 3)^2 = 9$",
      "$x^2 - 6x - 9 = 0$",
      "$(x - 2)(x - 4) + 1 = 0$",
      "$2x^2 - 4x + 4 = 0$"
    ],
    "answer": "④",
    "solution": "각 방정식을 정리하면 다음과 같다.\n① $x^2 = 4 \\implies x = \\pm 2$ (서로 다른 두 근)\n② $x - 3 = \\pm 3 \\implies x = 0$ 또는 $x = 6$ (서로 다른 두 근)\n③ $(x - 3)^2 = 18$ (서로 다른 두 근)\n④ $x^2 - 6x + 8 + 1 = x^2 - 6x + 9 = (x - 3)^2 = 0$ (중근 $x = 3$)\n⑤ $x^2 - 2x + 2 = (x - 1)^2 + 1 = 0$ (해가 없다.)\n따라서 중근을 가지는 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개·정리 후 완전제곱식 $(x-p)^2=0$ 꼴이 되는 식을 찾는다.",
    "level": "중",
    "primaryMethod": "각 식을 전개하여 우변이 $0$인 완전제곱식이 되는 식을 고른다.",
    "decisiveStep": "④ $(x-2)(x-4)+1$을 전개해 $x^2-6x+9=(x-3)^2=0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 개수·판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "전개 후 중근을 가지는 이차방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "중근을 가지는 식"
          }
        ],
        "method": [
          {
            "term": "전개·완전제곱식 판별"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근 꼴 방정식의 계수 역추적",
    "category": "이차방정식",
    "tags": [
      "제곱근",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $2(x + p)^2 = q$의 해가 $x = 3 \\pm \\sqrt{7}$일 때, 두 유리수 $p, q$에 대하여 $p + q$의 값은? (단, $q > 0$이다.) [4점]",
    "choices": [
      "$4$",
      "$8$",
      "$11$",
      "$14$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$2(x + p)^2 = q$에서 $(x + p)^2 = \\dfrac{q}{2}$이므로 $x = -p \\pm \\sqrt{\\dfrac{q}{2}}$이다.\n주어진 해 $x = 3 \\pm \\sqrt{7}$과 비교하면 $-p = 3 \\implies p = -3$이고, $\\dfrac{q}{2} = 7 \\implies q = 14$이다.\n따라서 $p + q = -3 + 14 = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $2$로 나눈 뒤 무리근의 형태를 비교하여 $p, q$를 구한다.",
    "level": "중",
    "primaryMethod": "$(x+p)^2=\\frac{q}{2}$에서 $x=-p\\pm\\sqrt{\\frac{q}{2}}$와 $3\\pm\\sqrt{7}$을 비교한다.",
    "decisiveStep": "$-p=3$의 부호와 $\\frac{q}{2}=7$에서 $q=14$를 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "제곱근 이용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "계수가 있는 완전제곱식 해로부터 p, q 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2(x+p)^2=q, 해 3±√7"
          }
        ],
        "goal": [
          {
            "term": "p+q"
          }
        ],
        "method": [
          {
            "term": "제곱근 비교"
          }
        ],
        "condition": [
          {
            "term": "q>0"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어진 이차방정식의 계수와 다른 근",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $2x^2 + ax - 12 = 0$의 한 근이 $x = 4$이고 다른 한 근이 $x = b$일 때, $ab$의 값은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$-10$",
      "$-\\dfrac{15}{2}$",
      "$\\dfrac{15}{2}$",
      "$10$",
      "$\\dfrac{25}{2}$"
    ],
    "answer": "③",
    "solution": "$x = 4$를 $2x^2 + ax - 12 = 0$에 대입하면 $2 \\cdot 16 + 4a - 12 = 0 \\implies 4a + 20 = 0 \\implies a = -5$이다.\n$a = -5$를 대입하면 $2x^2 - 5x - 12 = (2x + 3)(x - 4) = 0$이므로 다른 한 근은 $b = -\\dfrac{3}{2}$이다.\n따라서 $ab = (-5)\\left(-\\dfrac{3}{2}\\right) = \\dfrac{15}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근 대입으로 $a$를 구한 뒤 인수분해로 다른 한 근 $b$를 찾아 곱한다.",
    "level": "중",
    "primaryMethod": "$x=4$를 대입해 $a=-5$를 구하고 $(2x+3)(x-4)=0$에서 $b=-\\frac{3}{2}$을 구한다.",
    "decisiveStep": "음수 두 개의 곱 $ab=(-5)\\left(-\\frac{3}{2}\\right)=\\frac{15}{2}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해가 주어진 이차방정식의 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "한 근 대입 후 다른 근과의 곱 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+ax-12=0, 두 근 4, b"
          }
        ],
        "goal": [
          {
            "term": "ab"
          }
        ],
        "method": [
          {
            "term": "대입·인수분해"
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
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "유리수 해를 갖기 위한 자연수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "제곱수 조건"
    ],
    "content": "이차방정식 $x^2 + 6x + a - 3 = 0$의 해가 모두 유리수가 되도록 하는 모든 자연수 $a$의 값들의 합은? [5점]",
    "choices": [
      "$22$",
      "$26$",
      "$30$",
      "$31$",
      "$34$"
    ],
    "answer": "⑤",
    "solution": "$x^2 + 6x + a - 3 = 0$을 완전제곱식 꼴로 변형하면\n$(x + 3)^2 = 9 - (a - 3) = 12 - a \\implies x = -3 \\pm \\sqrt{12 - a}$\n해가 모두 유리수가 되려면 $12 - a$가 $0$ 또는 제곱수이어야 하므로\n$12 - a = 0, 1, 4, 9$\n이때 $a = 12, 11, 8, 3$이고 모두 자연수이므로 구하는 합은\n$12 + 11 + 8 + 3 = 34$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식으로 변형해 근호 안 $12-a$가 $0$ 또는 제곱수가 되는 자연수 $a$를 모두 찾는다.",
    "level": "중",
    "primaryMethod": "$(x+3)^2=12-a$에서 $12-a$가 $0$ 또는 제곱수가 되는 자연수 $a$를 구해 더한다.",
    "decisiveStep": "$12-a=0$인 경우($a=12$, 중근 $x=-3$)를 빠뜨리지 않고 합산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "해의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "유리근을 갖도록 하는 자연수 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+6x+a-3=0"
          }
        ],
        "goal": [
          {
            "term": "자연수 a의 합"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·제곱수 조건"
          }
        ],
        "condition": [
          {
            "term": "해 모두 유리수"
          }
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정수인 두 근을 갖기 위한 계수 개수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "정수 조건"
    ],
    "content": "이차방정식 $x^2 - 2x - a = 0$이 정수인 두 근을 가질 때, $1 < a < 50$을 만족하는 정수 $a$의 개수는? [5점]",
    "choices": [
      "$5$개",
      "$6$개",
      "$7$개",
      "$8$개",
      "$9$개"
    ],
    "answer": "②",
    "solution": "$x^2 - 2x - a = 0$을 완전제곱식 꼴로 변형하면\n$(x - 1)^2 = a + 1 \\implies x = 1 \\pm \\sqrt{a + 1}$\n두 근이 모두 정수가 되려면 $a + 1$이 $0$ 이상의 제곱수이어야 한다.\n$1 < a < 50$에서 $2 < a + 1 < 51$이므로 가능한 제곱수 $a + 1$의 값은\n$4, 9, 16, 25, 36, 49$\n따라서 가능한 정수 $a$는 $3, 8, 15, 24, 35, 48$의 $6$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-1)^2=a+1$에서 $a+1$이 제곱수이면서 $2 < a+1 < 51$을 만족하는 개수를 센다.",
    "level": "상",
    "primaryMethod": "완전제곱식 $(x-1)^2=a+1$에서 $2<a+1<51$ 범위 내의 제곱수 개수를 센다.",
    "decisiveStep": "부등호 $1<a<50$을 $2<a+1<51$로 변환해 $a+1=4$부터 $49$까지 $6$개를 세는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "해의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "정수 근 조건을 만족하는 범위 내 정수 계수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-2x-a=0, 1<a<50"
          }
        ],
        "goal": [
          {
            "term": "정수 a의 개수"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·제곱수 개수"
          }
        ],
        "condition": [
          {
            "term": "두 근 모두 정수"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "변의 길이가 변하는 직사각형의 넓이 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형의 넓이"
    ],
    "content": "가로의 길이가 $14\\text{ cm}$, 세로의 길이가 $20\\text{ cm}$인 직사각형에서 가로의 길이는 매초 $2\\text{ cm}$씩 늘어나고, 세로의 길이는 매초 $1\\text{ cm}$씩 줄어들고 있다. 이 직사각형의 넓이가 $220\\text{ cm}^2$가 되는 것은 몇 초 후인가? (단, $0 < t < 20$) [4점]",
    "choices": [
      "$12$초 후",
      "$13$초 후",
      "$14$초 후",
      "$15$초 후",
      "$16$초 후"
    ],
    "answer": "④",
    "solution": "$t$초 후의 가로의 길이는 $(14 + 2t)\\text{ cm}$, 세로의 길이는 $(20 - t)\\text{ cm}$이다.\n넓이가 $220\\text{ cm}^2$이므로\n$(14 + 2t)(20 - t) = 220 \\implies 280 + 26t - 2t^2 = 220 \\implies 2t^2 - 26t - 60 = 0$\n양변을 $2$로 나누면 $t^2 - 13t - 30 = (t - 15)(t + 2) = 0$이므로 $t = 15$ 또는 $t = -2$이다.\n$0 < t < 20$이므로 $15$초 후이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$t$초 후의 가로·세로 길이를 식으로 세워 넓이 방정식을 풀고 양수 해를 선택한다.",
    "level": "중",
    "primaryMethod": "$(14+2t)(20-t)=220$을 전개·정리해 인수분해하고 $0<t<20$인 해를 구한다.",
    "decisiveStep": "음수 해 $t=-2$를 제외하고 $t=15$초를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "도형·넓이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "매초 변하는 직사각형의 넓이 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "14cm×20cm, 가로 +2t, 세로 -t, 넓이 220"
          }
        ],
        "goal": [
          {
            "term": "시간 t"
          }
        ],
        "method": [
          {
            "term": "이차방정식 세우기"
          }
        ],
        "condition": [
          {
            "term": "0<t<20"
          }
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 감소 구간",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "증가와 감소"
    ],
    "content": "이차함수 $y = \\dfrac{7}{3}x^2$의 그래프에서 $x$의 값이 증가할 때, $y$의 값은 감소하는 $x$의 값의 범위는? [3점]",
    "choices": [
      "$x < 0$",
      "$x > 0$",
      "$x < \\dfrac{7}{3}$",
      "$x > \\dfrac{7}{3}$",
      "$x < -\\dfrac{7}{3}$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = \\dfrac{7}{3}x^2$은 $\\dfrac{7}{3} > 0$이므로 아래로 볼록하고 축의 방정식은 $x = 0$이다.\n따라서 $x$의 값이 증가할 때 $y$의 값이 감소하는 $x$의 값의 범위는 $x < 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 $y=ax^2$ 그래프에서 축 $x=0$의 왼쪽 구간이 감소 구간임을 확인한다.",
    "level": "하",
    "primaryMethod": "$a=\\frac{7}{3}>0$과 축 $x=0$에서 감소 구간 $x<0$을 구한다.",
    "decisiveStep": "아래로 볼록이므로 $x>0$(증가)이 아닌 $x<0$(감소)을 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "증가·감소 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 y=ax^2의 감소 구간 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(7/3)x^2"
          }
        ],
        "goal": [
          {
            "term": "감소하는 x의 범위"
          }
        ],
        "method": [
          {
            "term": "볼록 방향·축 판별"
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
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프가 y축에서 가장 먼 이차함수",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 폭"
    ],
    "content": "다음 이차함수 중 그 그래프가 $y$축에서 가장 먼 것은? [3점]",
    "choices": [
      "$y = \\dfrac{1}{3}x^2$",
      "$y = -\\dfrac{2}{3}x^2$",
      "$y = \\dfrac{4}{5}x^2$",
      "$y = -2x^2$",
      "$y = \\dfrac{5}{2}x^2$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 작을수록 폭이 넓어져 $y$축에서 멀어진다.\n각 보기의 $|a|$의 값은 ① $\\dfrac{1}{3}$, ② $\\dfrac{2}{3}$, ③ $\\dfrac{4}{5}$, ④ $2$, ⑤ $\\dfrac{5}{2}$이다.\n$|a|$의 값이 가장 작은 것은 ①이므로 $y$축에서 가장 먼 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|a|$가 작을수록 폭이 넓어져 $y$축에서 멀어진다는 성질을 적용한다.",
    "level": "하",
    "primaryMethod": "다섯 식의 이차항 계수의 절댓값 $|a|$ 중 가장 작은 것을 고른다.",
    "decisiveStep": "'$y$축에서 가장 멀다'는 표현이 폭이 가장 넓음($|a|$ 최소)과 같음을 연결하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y축에서 가장 먼 이차함수 그래프 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 y=ax^2 식"
          }
        ],
        "goal": [
          {
            "term": "y축에서 가장 먼 그래프"
          }
        ],
        "method": [
          {
            "term": "|a| 최솟값 비교"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭 그래프와 사분면 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "대칭이동"
    ],
    "content": "이차함수 $y = -\\dfrac{5}{4}x^2$의 그래프와 $x$축에 대하여 서로 대칭인 이차함수의 그래프가 제$2$사분면 위의 점 $(k, 20)$을 지날 때, $k$의 값은? [4점]",
    "choices": [
      "$4$",
      "$2$",
      "$-2$",
      "$-4$",
      "$-16$"
    ],
    "answer": "④",
    "solution": "$y = -\\dfrac{5}{4}x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = \\dfrac{5}{4}x^2$이다.\n점 $(k, 20)$을 대입하면 $20 = \\dfrac{5}{4}k^2 \\implies k^2 = 16 \\implies k = \\pm 4$이다.\n점 $(k, 20)$이 제$2$사분면 위의 점이므로 $k < 0$, 즉 $k = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭 식에 점을 대입하고 제$2$사분면 조건으로 $k$의 부호를 확정한다.",
    "level": "중",
    "primaryMethod": "$x$축 대칭 식 $y=\\frac{5}{4}x^2$에 $(k, 20)$을 대입하고 $k<0$을 선택한다.",
    "decisiveStep": "제$2$사분면 위의 점이라는 조건에서 $k=-4$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 대칭 포물선 위의 제2사분면 점 x좌표"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-(5/4)x^2, x축 대칭, 제2사분면 점 (k,20)"
          }
        ],
        "goal": [
          {
            "term": "k의 값"
          }
        ],
        "method": [
          {
            "term": "대칭이동·대입"
          }
        ],
        "condition": [
          {
            "term": "제2사분면"
          }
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2+q 그래프의 성질",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "평행이동"
    ],
    "content": "다음 중 이차함수 $y = -3x^2 + 6$의 그래프에 대한 설명으로 <strong>옳은</strong> 것은? [4점]",
    "choices": [
      "꼭짓점의 좌표는 $(6, 0)$이다.",
      "일차함수 $y = 2x + 6$의 그래프와 $y$축 위에서 만난다.",
      "아래로 볼록한 포물선이다.",
      "$y = -3x^2$의 그래프를 $x$축의 방향으로 $6$만큼 평행이동한 것이다.",
      "$y = 2x^2$의 그래프보다 폭이 넓다."
    ],
    "answer": "②",
    "solution": "① (보기는 거짓) 실제로 꼭짓점의 좌표는 $(0, 6)$이다.\n② 두 그래프 모두 $y$축과의 교점이 $(0, 6)$이므로 $y$축 위에서 만난다. (참)\n③ (보기는 거짓) 실제로 $a = -3 < 0$이므로 위로 볼록한 포물선이다.\n④ (보기는 거짓) 실제로 $y = -3x^2$의 그래프를 $y$축의 방향으로 $6$만큼 평행이동한 것이다.\n⑤ (보기는 거짓) 실제로 $|-3| > |2|$이므로 $y = 2x^2$의 그래프보다 폭이 좁다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "$y=-3x^2+6$의 꼭짓점, $y$절편, 볼록 방향, 평행이동, 폭을 모두 점검한다.",
    "level": "하",
    "primaryMethod": "각 선지의 성질을 확인하고 일차함수와의 $y$축 교점 일치 여부를 판별한다.",
    "decisiveStep": "두 함수의 $x=0$ 함숫값이 모두 $6$이어서 $y$축 위 $(0, 6)$에서 만남을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+q의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 y=ax^2+q의 성질과 y절편"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-3x^2+6"
          }
        ],
        "goal": [
          {
            "term": "옳은 설명"
          }
        ],
        "method": [
          {
            "term": "성질 판별"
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
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동 전후 식의 이동량 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "평행이동",
      "이차함수 그래프"
    ],
    "content": "이차함수 $y = -2(x - 1)^2 + 3$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하였더니 $y = -2(x + 3)^2 - 1$의 그래프와 일치하였다. 이때 $m + n$의 값은? [4점]",
    "choices": [
      "$8$",
      "$0$",
      "$-2$",
      "$-4$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "$y = -2(x - 1)^2 + 3$의 꼭짓점 $(1, 3)$을 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하면 $(1 + m, 3 + n)$이다.\n이는 $y = -2(x + 3)^2 - 1$의 꼭짓점 $(-3, -1)$과 같으므로\n$1 + m = -3 \\implies m = -4$, $3 + n = -1 \\implies n = -4$이다.\n따라서 $m + n = -4 + (-4) = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 전후의 꼭짓점 좌표를 비교해 $m, n$을 구하고 더한다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(1, 3)$이 $(-3, -1)$로 이동하므로 $1+m=-3, 3+n=-1$을 푼다.",
    "decisiveStep": "부호 실수 없이 $m=-4, n=-4$를 구해 합 $-8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "표준형 간 평행이동량 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2(x-1)^2+3 -> y=-2(x+3)^2-1"
          }
        ],
        "goal": [
          {
            "term": "m+n"
          }
        ],
        "method": [
          {
            "term": "꼭짓점 좌표 비교"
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
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일차함수 절편으로 이차함수의 꼭짓점과 개형 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "일차함수"
    ],
    "content": "일차함수 $y = ax + b$의 그래프가 두 점 $(-2, 0)$과 $(0, 4)$를 지날 때, 이차함수 $y = a(x - b)^2$의 그래프에 대한 설명으로 <strong>옳은</strong> 것은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "꼭짓점이 $(-4, 0)$이고 아래로 볼록하다.",
      "꼭짓점이 $(4, 0)$이고 위로 볼록하다.",
      "꼭짓점이 $(4, 0)$이고 아래로 볼록하다.",
      "꼭짓점이 $(0, 4)$이고 아래로 볼록하다.",
      "꼭짓점이 $(0, -4)$이고 위로 볼록하다."
    ],
    "answer": "③",
    "solution": "일차함수 $y = ax + b$가 $(0, 4)$를 지나므로 $b = 4$이다.\n또 $(-2, 0)$을 지나므로 $0 = -2a + 4 \\implies a = 2$이다.\n따라서 이차함수는 $y = 2(x - 4)^2$이고, 꼭짓점의 좌표는 $(4, 0)$이며 $2 > 0$이므로 아래로 볼록하다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수의 두 점으로 $a, b$를 먼저 구한 뒤 이차함수 표준형의 꼭짓점과 볼록 방향을 읽는다.",
    "level": "중",
    "primaryMethod": "$(-2,0), (0,4)$로 $a=2, b=4$를 구하고 $y=2(x-4)^2$의 꼭짓점과 개형을 판별한다.",
    "decisiveStep": "꼭짓점 $(b, 0)=(4, 0)$의 부호와 $a=2>0$(아래로 볼록)을 정확히 연결하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2의 그래프",
      "l4": "꼭짓점과 개형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차함수 조건으로 이차함수 꼭짓점과 개형 구하기"
    },
    "crossConceptKeys": [
      "M2-03-LINEAR_FUNC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax+b가 (-2,0), (0,4) 지남, y=a(x-b)^2"
          }
        ],
        "goal": [
          {
            "term": "꼭짓점과 볼록 방향"
          }
        ],
        "method": [
          {
            "term": "일차함수 계수·이차함수 개형"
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
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 직선 위에 있을 상수 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "표준형 변환"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}x^2 - 4x + k + 3$의 그래프의 꼭짓점이 직선 $y = 2x - 1$ 위에 있을 때, 상수 $k$의 값은? [5점]",
    "choices": [
      "$12$",
      "$10$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$y = \\dfrac{1}{2}x^2 - 4x + k + 3 = \\dfrac{1}{2}(x^2 - 8x + 16) - 8 + k + 3 = \\dfrac{1}{2}(x - 4)^2 + k - 5$\n따라서 꼭짓점의 좌표는 $(4, k - 5)$이다.\n이 점이 직선 $y = 2x - 1$ 위에 있으므로 대입하면\n$k - 5 = 2 \\cdot 4 - 1 = 7 \\implies k = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 고쳐 꼭짓점을 $k$로 나타낸 뒤 직선의 방정식에 대입한다.",
    "level": "중",
    "primaryMethod": "식을 $\\frac{1}{2}(x-4)^2+k-5$로 변형하고 $(4, k-5)$를 $y=2x-1$에 대입한다.",
    "decisiveStep": "괄호 밖 상수항을 계산할 때 $-\\frac{1}{2}\\cdot 16 = -8$을 정확히 빼는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "꼭짓점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수의 꼭짓점이 직선 위에 있을 조건"
    },
    "crossConceptKeys": [
      "M2-03-LINEAR_FUNC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(1/2)x^2-4x+k+3, 직선 y=2x-1"
          }
        ],
        "goal": [
          {
            "term": "상수 k"
          }
        ],
        "method": [
          {
            "term": "표준형 변형·대입"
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
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수의 꼭짓점 일치 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "꼭짓점"
    ],
    "content": "이차함수 $y = 2x^2 - 8x + a$의 그래프와 이차함수 $y = -\\dfrac{1}{2}x^2 + bx + 1$의 그래프의 꼭짓점이 일치할 때, 상수 $a, b$에 대하여 $a + b$의 값은? [5점]",
    "choices": [
      "$15$",
      "$13$",
      "$11$",
      "$9$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$y = 2x^2 - 8x + a = 2(x - 2)^2 + a - 8$이므로 첫 번째 그래프의 꼭짓점은 $(2, a - 8)$이다.\n두 번째 그래프의 꼭짓점도 $(2, a - 8)$이어야 하므로 $x^2$의 계수가 $-\\dfrac{1}{2}$이고 꼭짓점의 $x$좌표가 $2$인 식을 세우면\n$y = -\\dfrac{1}{2}(x - 2)^2 + q = -\\dfrac{1}{2}x^2 + 2x - 2 + q$\n상수항이 $1$이므로 $-2 + q = 1 \\implies q = 3$이고, $x$의 계수는 $b = 2$이다.\n두 꼭짓점의 $y$좌표가 같으므로 $a - 8 = 3 \\implies a = 11$이다.\n따라서 $a + b = 11 + 2 = 13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일반형 이차함수의 꼭짓점을 일치시키기 위해 첫 식의 축 $x=2$로 두 번째 식의 $b$와 꼭짓점 $y$좌표를 정한 뒤 $a$를 구한다.",
    "level": "상",
    "primaryMethod": "첫 식의 꼭짓점 $(2, a-8)$과 두 번째 식의 표준형 $-\\frac{1}{2}(x-2)^2+q$를 비교해 $b, q, a$를 구한다.",
    "decisiveStep": "$-2+q=1$에서 꼭짓점 $y$좌표 $q=3$을 먼저 구하고 $a-8=3$으로 연결하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "꼭짓점 일치"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "서로 다른 이차항 계수를 가진 두 이차함수의 꼭짓점 일치"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-8x+a, y=-(1/2)x^2+bx+1, 꼭짓점 일치"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "표준형 변형·계수 비교"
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
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편으로 계수 및 함숫값 부호 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "계수의 부호"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점은 $\\left(-\\dfrac{1}{2}, -\\dfrac{5}{2}\\right)$이고 $y$축과의 교점은 $(0, -2)$이다. 다음 중 옳지 <strong>않은</strong> 것은? (단, $a, b, c$는 상수이다.) [5점]",
    "choices": [
      "$ab > 0$",
      "$ac < 0$",
      "$a - b + c > 0$",
      "$\\dfrac{b}{c} < 0$",
      "$4a + 2b + c > 0$"
    ],
    "answer": "③",
    "solution": "꼭짓점이 $\\left(-\\dfrac{1}{2}, -\\dfrac{5}{2}\\right)$이므로 $y = a\\left(x + \\dfrac{1}{2}\\right)^2 - \\dfrac{5}{2}$라 하자.\n점 $(0, -2)$를 지나므로 $-2 = \\dfrac{1}{4}a - \\dfrac{5}{2} \\implies \\dfrac{1}{4}a = \\dfrac{1}{2} \\implies a = 2$이다.\n전개하면 $y = 2\\left(x^2 + x + \\dfrac{1}{4}\\right) - \\dfrac{5}{2} = 2x^2 + 2x - 2$이므로 $a = 2, b = 2, c = -2$이다.\n① $ab = 4 > 0$ (참)\n② $ac = -4 < 0$ (참)\n③ $a - b + c = 2 - 2 - 2 = -2 < 0$이므로 $a - b + c > 0$은 거짓이다.\n④ $\\dfrac{b}{c} = -1 < 0$ (참)\n⑤ $4a + 2b + c = 8 + 4 - 2 = 10 > 0$ (참)\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 $y$절편으로 $a, b, c$의 실제 값을 구한 뒤 계수 및 함숫값 부등식의 참·거짓을 판별한다.",
    "level": "상",
    "primaryMethod": "표준형 $a(x+\\frac{1}{2})^2-\\frac{5}{2}$에 $(0,-2)$를 대입해 $a=2, b=2, c=-2$를 구하고 각 선지를 확인한다.",
    "decisiveStep": "$x=-1$에서의 함숫값 $a-b+c=-2<0$임을 확인해 ③을 가려내는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "계수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점·y절편으로 식 복원 후 계수 및 함숫값 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (-1/2, -5/2), y절편 (0, -2)"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 부등식"
          }
        ],
        "method": [
          {
            "term": "표준형 식 복원·부호 판별"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점·y절편·원점이 이루는 삼각형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "도형의 넓이"
    ],
    "content": "이차함수 $y = -x^2 + 4x + 5$의 그래프의 꼭짓점을 $\\mathrm{A}$, $y$축과의 교점을 $\\mathrm{B}$, 원점을 $\\mathrm{O}$라 할 때, $\\triangle\\mathrm{ABO}$의 넓이는? [4점]",
    "choices": [
      "$14$",
      "$10$",
      "$9$",
      "$\\dfrac{15}{2}$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$y = -x^2 + 4x + 5 = -(x^2 - 4x + 4) + 4 + 5 = -(x - 2)^2 + 9$\n따라서 꼭짓점은 $\\mathrm{A}(2, 9)$이고, $y$축과의 교점은 $\\mathrm{B}(0, 5)$이다.\n$\\triangle\\mathrm{ABO}$에서 밑변 $\\overline{\\mathrm{OB}} = 5$, 높이는 점 $\\mathrm{A}$의 $x$좌표의 절댓값 $2$이므로\n넓이는 $\\dfrac{1}{2} \\times 5 \\times 2 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형으로 꼭짓점 $\\mathrm{A}$를 구하고 $y$절편 $\\mathrm{B}$와 원점 $\\mathrm{O}$가 이루는 삼각형 넓이를 계산한다.",
    "level": "중",
    "primaryMethod": "$y=-(x-2)^2+9$에서 $\\mathrm{A}(2,9), \\mathrm{B}(0,5)$를 구해 $\\frac{1}{2}\\cdot\\overline{\\mathrm{OB}}\\cdot|x_A|$를 계산한다.",
    "decisiveStep": "높이가 점 $\\mathrm{A}$의 $y$좌표($9$)가 아니라 $x$좌표($2$)임을 정확히 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 꼭짓점·y절편·원점 삼각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+4x+5, 꼭짓점 A, y절편 B, 원점 O"
          }
        ],
        "goal": [
          {
            "term": "△ABO의 넓이"
          }
        ],
        "method": [
          {
            "term": "표준형·삼각형 넓이"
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
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "소수 계수 이차방정식의 인수분해 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "인수분해",
      "서술형"
    ],
    "content": "서술형 1. 이차방정식 $0.6x^2 + 0.1x = 0.2$를 인수분해를 이용하여 풀고, 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$x = \\dfrac{1}{2}$ 또는 $x = -\\dfrac{2}{3}$",
    "solution": "양변에 $10$을 곱하면 $6x^2 + x = 2$, 좌변으로 이항하면 $6x^2 + x - 2 = 0$이다.\n좌변을 인수분해하면 $(2x - 1)(3x + 2) = 0$이므로\n$2x - 1 = 0$ 또는 $3x + 2 = 0$\n따라서 $x = \\dfrac{1}{2}$ 또는 $x = -\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "소수 계수에 $10$을 곱해 정수 계수로 만든 뒤 인수분해하여 두 근을 구한다.",
    "level": "하",
    "primaryMethod": "양변에 $10$을 곱해 $6x^2+x-2=0$으로 만들고 $(2x-1)(3x+2)=0$으로 푼다.",
    "decisiveStep": "이차항 계수 $6$을 $2\\times 3$으로 쪼개어 일차항 $+x$가 되도록 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "복잡한 이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "소수 계수 이차방정식 인수분해 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "0.6x^2+0.1x=0.2"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "정수화·인수분해"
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
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "일차항 계수와 상수항을 바꾸어 푼 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "근의 공식",
      "서술형"
    ],
    "content": "서술형 2. 이차방정식 $x^2 + 3ax + (a - 1) = 0$에서 $x$의 계수와 상수항을 서로 바꾸어 풀었더니 한 근이 $x = -1$이었다. 이때 처음 이차방정식의 해를 구하시오. (단, $a$는 상수이다.) [6점]",
    "choices": [],
    "answer": "$x = \\dfrac{3 \\pm \\sqrt{17}}{2}$",
    "solution": "$x$의 계수와 상수항을 서로 바꾼 이차방정식은 $x^2 + (a - 1)x + 3a = 0$이다.\n한 근이 $x = -1$이므로 대입하면\n$(-1)^2 + (a - 1)(-1) + 3a = 0 \\implies 1 - a + 1 + 3a = 0 \\implies 2a + 2 = 0 \\implies a = -1$\n$a = -1$을 처음 이차방정식에 대입하면 $x^2 - 3x - 2 = 0$이다.\n근의 공식을 적용하면 $x = \\dfrac{3 \\pm \\sqrt{(-3)^2 - 4 \\cdot 1 \\cdot (-2)}}{2} = \\dfrac{3 \\pm \\sqrt{17}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 바꾼 식에 $-1$을 대입해 $a$를 구하고 처음 식에 대입해 근의 공식으로 해를 구한다.",
    "level": "중",
    "primaryMethod": "바꾼 식 $x^2+(a-1)x+3a=0$에 $x=-1$을 대입해 $a=-1$을 구한 뒤 근의 공식을 쓴다.",
    "decisiveStep": "$-(a-1) = -a+1$ 부호 실수 없이 $a=-1$을 구해 근의 공식을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "계수 착오"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "계수·상수항 교환 방정식에서 원 방정식 해 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x^2+3ax+(a-1)=0, 계수 교환 시 근 -1"
          }
        ],
        "goal": [
          {
            "term": "처음 방정식의 해"
          }
        ],
        "method": [
          {
            "term": "대입·근의 공식"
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
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "세 절편이 주어진 이차함수 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "서술형"
    ],
    "content": "서술형 3. $x$축과 두 점 $(-3, 0)$, $(1, 0)$에서 만나고 $y$축과 점 $(0, 6)$에서 만나는 이차함수의 그래프의 식을 $y = ax^2 + bx + c$의 꼴로 구하고 그 과정을 쓰시오. [5점]",
    "choices": [],
    "answer": "$y = -2x^2 - 4x + 6$",
    "solution": "$x$축과 두 점 $(-3, 0), (1, 0)$에서 만나므로 이차함수의 식을 $y = a(x + 3)(x - 1)$이라 하자.\n$y$축과 점 $(0, 6)$에서 만나므로 대입하면 $6 = a \\cdot 3 \\cdot (-1) = -3a \\implies a = -2$이다.\n따라서 구하는 이차함수의 식은\n$y = -2(x + 3)(x - 1) = -2(x^2 + 2x - 3) = -2x^2 - 4x + 6$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "x축 교점 (-3,0), (1,0)과 y축 교점 (0,6)을 지나는 위로 볼록 포물선 작도 엔진 연동 대기",
      "diagramType": "parabola_three_intercepts",
      "elements": [
        "x축, y축, 원점 O",
        "점 (-3,0), (1,0), (0,6)",
        "위로 볼록 포물선"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 교점 두 개로 인수분해 꼴 식을 세우고 $y$절편으로 $a$를 구해 일반형으로 전개한다.",
    "level": "중",
    "primaryMethod": "$y=a(x+3)(x-1)$에 $(0, 6)$을 대입해 $a=-2$를 구하고 전개한다.",
    "decisiveStep": "일반형 $y=ax^2+bx+c$의 꼴로 끝까지 전개하여 답하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "x절편과 한 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x절편과 y절편으로 이차함수 일반형 구하기 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x축 교점 (-3,0), (1,0), y축 교점 (0,6)"
          }
        ],
        "goal": [
          {
            "term": "y=ax^2+bx+c 꼴의 식"
          }
        ],
        "method": [
          {
            "term": "인수분해 꼴·전개"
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
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 두 교점 사이의 거리와 미정계수",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "x축과의 교점",
      "서술형"
    ],
    "content": "서술형 4. 이차함수 $y = 2x^2 - 12x + k$의 그래프가 $x$축과 만나는 두 점을 각각 $\\mathrm{A, B}$라 하자. $\\overline{\\mathrm{AB}} = 6$일 때, 상수 $k$의 값을 구하시오. (단, 점 $\\mathrm{A}$는 점 $\\mathrm{B}$보다 왼쪽에 있다.) [5점]",
    "choices": [],
    "answer": "$k = 0$",
    "solution": "$y = 2x^2 - 12x + k = 2(x - 3)^2 + k - 18$이므로 그래프의 축의 방정식은 $x = 3$이다.\n$x$축과 만나는 두 점 $\\mathrm{A, B}$는 직선 $x = 3$에 대하여 대칭이고 $\\overline{\\mathrm{AB}} = 6$이므로,\n점 $\\mathrm{A}$의 $x$좌표는 $3 - 3 = 0$, 점 $\\mathrm{B}$의 $x$좌표는 $3 + 3 = 6$이다.\n즉, 점 $\\mathrm{A}(0, 0)$을 지나므로 $y = 2x^2 - 12x + k$에 $x = 0, y = 0$을 대입하면 $k = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축의 방정식 $x=3$에 대한 대칭성과 선분 길이 $6$을 결합해 두 $x$절편을 직접 구하고 $k$를 찾는다.",
    "level": "상",
    "primaryMethod": "축 $x=3$으로부터 좌우로 $\\frac{6}{2}=3$만큼 떨어진 두 교점 $(0, 0), (6, 0)$을 구해 대입한다.",
    "decisiveStep": "포물선의 대칭성을 이용해 $x$절편 좌표를 바로 결정하고 대입하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "x절편과 대칭성"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 x절편 사이 거리 조건으로 상수항 구하기"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_WE_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-12x+k, x축 교점 A, B, AB=6"
          }
        ],
        "goal": [
          {
            "term": "상수 k"
          }
        ],
        "method": [
          {
            "term": "축 대칭성·대입"
          }
        ],
        "condition": [
          {
            "term": "A가 B보다 왼쪽"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
