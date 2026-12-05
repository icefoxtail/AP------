/* 2021학년도 풍덕중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "21_풍덕중_1학기_기말_중3_유사2";
window.examDisplayTitle = "21_풍덕중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "21_풍덕중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/21_풍덕중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식 판별"
    ],
    "content": "다음 중 $x$에 대한 이차방정식이 **아닌** 것은? [3점]",
    "choices": [
      "$3x^2 - 5x = 1$",
      "$x(x - 2) = (x + 1)^2$",
      "$2x^2 + 3 = x - x^2$",
      "$x^3 + 2x^2 = x(x^2 - 1)$",
      "$(2x - 1)(x + 3) = 0$"
    ],
    "answer": "②",
    "solution": "각 식을 전개하여 한쪽으로 이항하면\n① $3x^2 - 5x - 1 = 0$ (이차방정식)\n② $x^2 - 2x = x^2 + 2x + 1 \\implies 4x + 1 = 0$ (일차방정식)\n③ $3x^2 - x + 3 = 0$ (이차방정식)\n④ $x^3 + 2x^2 = x^3 - x \\implies 2x^2 + x = 0$ (이차방정식)\n⑤ $2x^2 + 5x - 3 = 0$ (이차방정식)\n따라서 이차방정식이 아닌 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "전개·이항 후 최고차항 $x^2$이 소거되는 식을 찾는다.",
    "level": "하",
    "primaryMethod": "각 보기를 좌변으로 이항하여 $x^2$항이 남는지 확인한다.",
    "decisiveStep": "②에서 양변의 $x^2$이 소거되어 일차방정식이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식이 아닌 것 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 등식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식이 아닌 것"
          }
        ],
        "method": [
          {
            "term": "전개·이항"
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
    "conceptClusterKey": "주어진 범위에서 이차방정식의 해 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "$-3,-2,-1,0,1,2$ 중 이차방정식 $x^2-2x-8=0$의 해가 되는 수는? [3점]",
    "choices": [
      "$x = -2$ 또는 $x = 4$",
      "$x = 4$",
      "$x = 2$",
      "$x = -4$ 또는 $x = 2$",
      "$x = -2$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 2x - 8 = (x - 4)(x + 2) = 0$이므로 $x = 4$ 또는 $x = -2$이다.\n주어진 $x$의 값 $-3, -2, -1, 0, 1, 2$ 중에서 방정식의 해가 되는 것은 $x = -2$뿐이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 근을 구한 뒤 주어진 집합에 속하는 해만 선택한다.",
    "level": "하",
    "primaryMethod": "$(x-4)(x+2)=0$에서 구한 두 근 중 주어진 집합에 속하는 근만 고른다.",
    "decisiveStep": "$4$가 주어진 $x$의 범위 밖에 있어 제외하고 $x=-2$만 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "해의 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제한된 집합에서 이차방정식 해 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x∈{-3,-2,-1,0,1,2}, x^2-2x-8=0"
          }
        ],
        "goal": [
          {
            "term": "방정식의 해"
          }
        ],
        "method": [
          {
            "term": "인수분해·범위 확인"
          }
        ],
        "condition": [
          {
            "term": "집합 제한"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 갖는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "다음 이차방정식 중에서 중근을 갖는 것은? [3점]",
    "choices": [
      "$x^2 = 16$",
      "$4x^2 - 25 = 0$",
      "$(x - 1)(x - 5) = 5$",
      "$(x + 2)^2 = 9$",
      "$x(x - 8) + 16 = 0$"
    ],
    "answer": "⑤",
    "solution": "⑤ $x(x - 8) + 16 = x^2 - 8x + 16 = (x - 4)^2 = 0$이므로 중근 $x = 4$를 갖는다.\n나머지는 모두 서로 다른 두 근을 갖는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개·정리 후 $(x-p)^2=0$ 꼴이 되는 식을 찾는다.",
    "level": "하",
    "primaryMethod": "식을 전개해 좌변이 완전제곱식이고 우변이 $0$인 것을 고른다.",
    "decisiveStep": "⑤를 전개해 $x^2-8x+16=(x-4)^2=0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 개수·판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "전개 후 중근을 갖는 이차방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "중근을 갖는 식"
          }
        ],
        "method": [
          {
            "term": "전개·완전제곱식"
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
    "conceptClusterKey": "완전제곱식 꼴 변형",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $2x^2 + 12x - 5 = 3$을 $(x + a)^2 = b$의 꼴로 변형할 때, 두 상수 $a, b$에 대하여 $a + b$의 값은? [3점]",
    "choices": [
      "$7$",
      "$16$",
      "$10$",
      "$13$",
      "$19$"
    ],
    "answer": "②",
    "solution": "$2x^2 + 12x - 5 = 3 \\implies 2x^2 + 12x = 8 \\implies x^2 + 6x = 4$\n양변에 $\\left(\\dfrac{6}{2}\\right)^2 = 9$를 더하면\n$x^2 + 6x + 9 = 4 + 9 \\implies (x + 3)^2 = 13$\n따라서 $a = 3$, $b = 13$이므로 $a + b = 3 + 13 = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "이차항 계수 $2$로 나눈 뒤 완전제곱식으로 변형하여 $a+b$를 구한다.",
    "level": "하",
    "primaryMethod": "상수항을 이항하고 $2$로 나눈 뒤 반의 제곱 $9$를 양변에 더한다.",
    "decisiveStep": "$x^2+6x=4$의 양변에 $9$를 더해 $b=13$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근·완전제곱식을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "이차항 계수 2인 식의 완전제곱식 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2+12x-5=3"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 변형"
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
    "conceptClusterKey": "근의 공식을 이용한 풀이",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $2x^2 - 6x + 1 = 0$을 근의 공식을 이용하여 바르게 푼 것은? [3점]",
    "choices": [
      "$x = \\dfrac{3 \\pm \\sqrt{11}}{2}$",
      "$x = \\dfrac{3 \\pm \\sqrt{7}}{2}$",
      "$x = \\dfrac{-3 \\pm \\sqrt{7}}{2}$",
      "$x = \\dfrac{6 \\pm \\sqrt{7}}{2}$",
      "$x = \\dfrac{3 \\pm \\sqrt{7}}{4}$"
    ],
    "answer": "②",
    "solution": "이차방정식 $2x^2 - 6x + 1 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{6 \\pm \\sqrt{(-6)^2 - 4 \\cdot 2 \\cdot 1}}{2 \\cdot 2} = \\dfrac{6 \\pm \\sqrt{28}}{4} = \\dfrac{6 \\pm 2\\sqrt{7}}{4} = \\dfrac{3 \\pm \\sqrt{7}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 적용 후 $\\sqrt{28}=2\\sqrt{7}$을 꺼내 $2$로 약분한다.",
    "level": "하",
    "primaryMethod": "근의 공식에 계수를 대입하고 근호 밖으로 $2$를 꺼내어 약분한다.",
    "decisiveStep": "분자·분모를 $2$로 약분해 $\\frac{3\\pm\\sqrt{7}}{2}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 적용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근의 공식 적용과 기약분수 약분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-6x+1=0"
          }
        ],
        "goal": [
          {
            "term": "방정식의 해"
          }
        ],
        "method": [
          {
            "term": "근의 공식"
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
    "conceptClusterKey": "이차함수의 실생활 함숫값 차",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "함숫값"
    ],
    "content": "$15\\text{ m}$ 높이의 다이빙대에서 도약한 선수의 $t$초 후의 높이를 $h\\text{ m}$라 하면 $h = -5t^2 + 8t + 15$인 관계가 성립한다. 도약한 지 $1$초 후의 선수의 높이는 도약한 지 $0.2$초 후의 선수의 높이보다 몇 $\\text{m}$ 더 높은가? [3점]",
    "choices": [
      "$1.2\\text{ m}$",
      "$1.4\\text{ m}$",
      "$1.5\\text{ m}$",
      "$1.6\\text{ m}$",
      "$1.8\\text{ m}$"
    ],
    "answer": "④",
    "solution": "$t = 1$일 때의 높이는 $h = -5(1)^2 + 8(1) + 15 = -5 + 8 + 15 = 18\\text{ m}$이다.\n$t = 0.2$일 때의 높이는 $h = -5(0.2)^2 + 8(0.2) + 15 = -0.2 + 1.6 + 15 = 16.4\\text{ m}$이다.\n따라서 높이의 차는 $18 - 16.4 = 1.6\\text{ m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$t=1$과 $t=0.2$에서의 함숫값을 각각 계산해 차를 구한다.",
    "level": "하",
    "primaryMethod": "식에 $t=1$과 $t=0.2$를 각각 대입해 두 높이의 차를 계산한다.",
    "decisiveStep": "$0.2^2=0.04$에 $-5$를 곱해 $-0.2$를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "함숫값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "실생활 이차함수에서 두 시각의 함숫값 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "h=-5t^2+8t+15, t=1, t=0.2"
          }
        ],
        "goal": [
          {
            "term": "두 높이의 차"
          }
        ],
        "method": [
          {
            "term": "대입·뺄셈"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "아래로 볼록하고 폭이 가장 넓은 그래프",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프의 폭"
    ],
    "content": "다음 이차함수의 그래프 중에서 **아래로 볼록**하면서 폭이 **가장 넓은** 것은? [3점]",
    "choices": [
      "$y = -\\dfrac{1}{5}x^2$",
      "$y = 3x^2$",
      "$y = \\dfrac{2}{3}x^2$",
      "$y = -\\dfrac{3}{4}x^2$",
      "$y = \\dfrac{1}{4}x^2$"
    ],
    "answer": "⑤",
    "solution": "아래로 볼록하려면 $x^2$의 계수 $a > 0$이어야 하므로 ①, ④는 제외된다.\n②, ③, ⑤의 계수는 각각 $3$, $\\dfrac{2}{3}$, $\\dfrac{1}{4}$이고, $|a|$의 값이 작을수록 폭이 넓으므로 ⑤의 폭이 가장 넓다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 계수 중에서 절댓값이 가장 작은 식을 찾는다.",
    "level": "하",
    "primaryMethod": "$a>0$인 식들 중에서 $|a|$가 최소인 식을 고른다.",
    "decisiveStep": "①의 $-\\frac{1}{5}$은 절댓값이 더 작지만 위로 볼록이므로 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "아래로 볼록하고 폭이 가장 넓은 그래프 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 y=ax^2 식"
          }
        ],
        "goal": [
          {
            "term": "아래로 볼록하고 폭이 가장 넓은 것"
          }
        ],
        "method": [
          {
            "term": "부호·절댓값 비교"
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
    "conceptClusterKey": "두 근의 비가 주어진 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "비례식"
    ],
    "content": "이차방정식 $x^2 - (a + 4)x + 4a = 0$의 두 해의 비가 $1 : 2$일 때, 모든 수 $a$의 값의 합은? (단, $a \\ne 0$) [4점]",
    "choices": [
      "$6$",
      "$8$",
      "$2$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$x^2 - (a + 4)x + 4a = (x - a)(x - 4) = 0$이므로 두 해는 $a$와 $4$이다.\n두 해의 비가 $1 : 2$이므로\n(1) $a : 4 = 1 : 2$일 때, $2a = 4 \\implies a = 2$\n(2) $4 : a = 1 : 2$일 때, $a = 8$\n따라서 모든 수 $a$의 값의 합은 $2 + 8 = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 해 $a, 4$를 구하고 비의 순서에 따른 두 가지 경우를 모두 찾는다.",
    "level": "중",
    "primaryMethod": "$(x-a)(x-4)=0$에서 두 해 $a, 4$의 비 $a:4=1:2$와 $4:a=1:2$를 각각 푼다.",
    "decisiveStep": "$a$와 $4$ 중 어느 것이 작은 근인지 정해지지 않았으므로 두 경우를 모두 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "근의 조건과 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "인수분해형 방정식에서 두 해의 비 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-(a+4)x+4a=0, 두 해의 비 1:2"
          }
        ],
        "goal": [
          {
            "term": "모든 a의 합"
          }
        ],
        "method": [
          {
            "term": "인수분해·비례식 경우 나누기"
          }
        ],
        "condition": [
          {
            "term": "a≠0"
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
    "conceptClusterKey": "이등변삼각형과 닮음을 이용한 선분 길이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "닮음"
    ],
    "content": "$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 4\\text{ cm}$이고 $\\angle\\mathrm{BAC} = 36^\\circ$인 이등변삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B}$의 이등분선과 $\\overline{\\mathrm{AC}}$의 교점을 $\\mathrm{D}$라 할 때, $\\overline{\\mathrm{DC}}$의 길이는? [4점]",
    "choices": [
      "$(-2 + 2\\sqrt{5})\\text{ cm}$",
      "$(2 + 2\\sqrt{5})\\text{ cm}$",
      "$(4 - 2\\sqrt{5})\\text{ cm}$",
      "$(6 - 2\\sqrt{5})\\text{ cm}$",
      "$(6 + 2\\sqrt{5})\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = \\angle\\mathrm{C} = 72^\\circ$이고 $\\mathrm{BD}$가 $\\angle\\mathrm{B}$의 이등분선이므로 $\\angle\\mathrm{ABD} = \\angle\\mathrm{CBD} = 36^\\circ$, $\\angle\\mathrm{BDC} = 72^\\circ$이다.\n따라서 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}} = \\overline{\\mathrm{BC}} = x\\text{ cm}$라 하면 $\\overline{\\mathrm{DC}} = (4 - x)\\text{ cm}$이다.\n$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{BCD}$ (AA 닮음)이므로\n$4 : x = x : (4 - x) \\implies x^2 + 4x - 16 = 0$\n근의 공식으로 풀면 $x = -2 \\pm 2\\sqrt{5}$이고 $x > 0$이므로 $x = -2 + 2\\sqrt{5}$이다.\n그러므로 $\\overline{\\mathrm{DC}} = 4 - (-2 + 2\\sqrt{5}) = (6 - 2\\sqrt{5})\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "AB=AC=4cm, 꼭지각 36° 이등변삼각형 ABC와 ∠B 이등분선 BD 작도 엔진 연동 대기",
      "diagramType": "isosceles_36_bisector_dc",
      "elements": [
        "이등변삼각형 ABC (AB=AC=4, ∠A=36°)",
        "∠B의 이등분선 BD"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닮음비로 $x=\\overline{\\mathrm{BC}}$를 구한 뒤 $\\overline{\\mathrm{DC}}=4-x$까지 계산해야 한다.",
    "level": "중",
    "primaryMethod": "$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{BCD}$ 비례식으로 $x$를 구한 뒤 $4-x$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{BC}}=x$가 아니라 $\\overline{\\mathrm{DC}}=4-x$를 구하는 마지막 뺄셈 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "도형·닮음 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "36°-72°-72° 이등변삼각형에서 DC 길이 구하기"
    },
    "crossConceptKeys": [
      "M2-06-SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "AB=AC=4, ∠A=36°, ∠B 이등분선 BD"
          }
        ],
        "goal": [
          {
            "term": "DC의 길이"
          }
        ],
        "method": [
          {
            "term": "AA닮음·근의 공식"
          }
        ],
        "condition": [
          {
            "term": "길이 양수"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수가 아닌 것 판별 (보기 조합)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "다음 〈보기〉 중에서 $y$가 $x$에 대한 이차함수가 **아닌** 것만을 있는 대로 고른 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 밑면의 반지름의 길이가 $x\\text{ cm}$, 높이가 $x\\text{ cm}$인 원기둥의 부피 $y\\text{ cm}^3$<br>\nㄴ. 가로의 길이가 $(x+3)\\text{ cm}$, 세로의 길이가 $(x-1)\\text{ cm}$인 직사각형의 넓이 $y\\text{ cm}^2$<br>\nㄷ. 한 변의 길이가 $x\\text{ cm}$인 정오각형의 둘레의 길이 $y\\text{ cm}$<br>\nㄹ. $x$명의 사람이 서로 한 번씩 악수할 때의 총 악수 횟수 $y$회\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄹ"
    ],
    "answer": "③",
    "solution": "각 상황을 $x, y$의 관계식으로 나타내면\nㄱ. $y = \\pi x^2 \\cdot x = \\pi x^3$ (삼차함수)\nㄴ. $y = (x + 3)(x - 1) = x^2 + 2x - 3$ (이차함수)\nㄷ. $y = 5x$ (일차함수)\nㄹ. $y = \\dfrac{x(x - 1)}{2} = \\dfrac{1}{2}x^2 - \\dfrac{1}{2}x$ (이차함수)\n따라서 이차함수가 아닌 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "네 가지 상황을 관계식으로 세워 삼차식(ㄱ)과 일차식(ㄷ)을 가려낸다.",
    "level": "중",
    "primaryMethod": "각 보기의 관계식을 세워 $x$에 대한 이차식이 아닌 것을 고른다.",
    "decisiveStep": "원기둥의 부피에서 높이가 $x$이므로 $\\pi x^3$(삼차)임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "〈보기〉 중 이차함수가 아닌 것 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4개의 도형·실생활 상황"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "세 반원의 넓이 관계를 이용한 지름 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "원의 넓이"
    ],
    "content": "선분 $\\mathrm{AB}$를 지름으로 하는 큰 반원이 있다. 선분 $\\mathrm{AB}$ 내부의 점을 $\\mathrm{C}$라 하자. 큰 반원과 같은 쪽에 선분 $\\mathrm{AC}$와 선분 $\\mathrm{CB}$를 각각 지름으로 하는 두 반원이 접해 있다. 큰 반원의 지름 $\\overline{\\mathrm{AB}}$의 길이가 $14\\text{ cm}$이고, 큰 반원에서 두 작은 반원을 제외한 색칠한 부분의 넓이가 $12\\pi\\text{ cm}^2$일 때, $\\overline{\\mathrm{AC}}$의 길이는? (단, $\\overline{\\mathrm{AC}} > \\overline{\\mathrm{BC}}$이다.) [4점]",
    "choices": [
      "$8\\text{ cm}$",
      "$6\\text{ cm}$",
      "$9\\text{ cm}$",
      "$10\\text{ cm}$",
      "$7\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "$\\overline{\\mathrm{AC}} = x\\text{ cm}$라 하면 $\\overline{\\mathrm{BC}} = (14 - x)\\text{ cm}$이다.\n각 반원의 반지름은 $7\\text{ cm}$, $\\dfrac{x}{2}\\text{ cm}$, $\\dfrac{14 - x}{2}\\text{ cm}$이므로 색칠한 부분의 넓이는\n$\\dfrac{1}{2}\\pi \\cdot 7^2 - \\dfrac{1}{2}\\pi\\left(\\dfrac{x}{2}\\right)^2 - \\dfrac{1}{2}\\pi\\left(\\dfrac{14 - x}{2}\\right)^2 = 12\\pi$\n양변을 $\\pi$로 나누고 $8$을 곱하면\n$196 - x^2 - (196 - 28x + x^2) = 96 \\implies -2x^2 + 28x = 96 \\implies x^2 - 14x + 48 = 0$\n$(x - 8)(x - 6) = 0$이므로 $x = 8$ 또는 $x = 6$이다.\n$\\overline{\\mathrm{AC}} > \\overline{\\mathrm{BC}}$이므로 $\\overline{\\mathrm{AC}} = 8\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "지름 AB=14cm인 큰 반원 내부에 지름 AC, CB인 두 반원이 접하고 나머지 부분이 색칠된 도형 작도 엔진 연동 대기",
      "diagramType": "three_semicircles_arbelos",
      "elements": [
        "큰 반원 (지름 AB=14)",
        "작은 반원 2개 (지름 AC, CB)",
        "아르벨로스 색칠 영역"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 반원의 지름 관계를 미지수 $x$로 두어 넓이 방정식을 세우고 대소 조건으로 긴 선분을 선택한다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{AC}}=x, \\overline{\\mathrm{BC}}=14-x$로 두고 반원 넓이 차 방정식을 푼다.",
    "decisiveStep": "$\\overline{\\mathrm{AC}} > \\overline{\\mathrm{BC}}$ 조건으로 두 근 $6, 8$ 중 $8\\text{ cm}$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "도형·넓이 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "세 반원 도형의 넓이 이차방정식 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "AB=14, 색칠 넓이 12π"
          }
        ],
        "goal": [
          {
            "term": "AC의 길이"
          }
        ],
        "method": [
          {
            "term": "반원 넓이 식·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "AC>BC"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 갖기 위한 모든 상수 k의 합",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 + (2k - 1)x + 15 = -10$이 중근을 가질 때, 모든 상수 $k$의 값의 합은? [4점]",
    "choices": [
      "$1$",
      "$\\dfrac{11}{2}$",
      "$-\\dfrac{9}{2}$",
      "$2$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$x^2 + (2k - 1)x + 25 = 0$이 중근을 가지려면 좌변이 $(x + 5)^2$ 또는 $(x - 5)^2$이어야 한다.\n따라서 $2k - 1 = 10$ 또는 $2k - 1 = -10$이다.\n$k = \\dfrac{11}{2}$ 또는 $k = -\\dfrac{9}{2}$이므로 모든 $k$의 값의 합은 $\\dfrac{11}{2} + \\left(-\\dfrac{9}{2}\\right) = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $25$의 제곱근 부호 두 가지($\\pm 10$)를 모두 고려해 $k$의 합을 구한다.",
    "level": "중",
    "primaryMethod": "$x^2+(2k-1)x+25=0$에서 $2k-1=\\pm 10$을 각각 풀어 더한다.",
    "decisiveStep": "$2k-1=-10$인 경우를 빠뜨리지 않고 두 $k$ 값을 모두 합산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 개수·판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "일차항에 미지수가 있는 식의 중근 조건 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+(2k-1)x+15=-10"
          }
        ],
        "goal": [
          {
            "term": "모든 k의 합"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 조건"
          }
        ],
        "condition": [
          {
            "term": "중근"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "일차항 계수와 상수항 교환 방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "계수 착오"
    ],
    "content": "이차방정식 $x^2 - (k + 1)x + k = 0$의 일차항의 계수와 상수항을 서로 바꾸어 풀었더니 한 해가 $x = -6$이었다. 이때 처음 이차방정식의 해를 바르게 구한 것은? (단, $k$는 상수이다.) [4점]",
    "choices": [
      "$x = -1$ 또는 $x = 5$",
      "$x = 1$ 또는 $x = -5$",
      "$x = 1$ 또는 $x = 5$",
      "$x = -1$ 또는 $x = -5$",
      "$x = 1$ 또는 $x = 6$"
    ],
    "answer": "③",
    "solution": "일차항의 계수와 상수항을 서로 바꾸어 만든 이차방정식은\n$x^2 + kx - (k + 1) = 0$\n한 해가 $x = -6$이므로 대입하면\n$(-6)^2 + k(-6) - k - 1 = 0 \\implies 35 - 7k = 0 \\implies k = 5$\n$k = 5$를 처음 이차방정식에 대입하면 $x^2 - 6x + 5 = (x - 1)(x - 5) = 0$이므로\n처음 이차방정식의 해는 $x = 1$ 또는 $x = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 바꾼 식에 $x=-6$을 대입해 $k$를 구하고 처음 방정식을 푼다.",
    "level": "중",
    "primaryMethod": "바꾼 식 $x^2+kx-(k+1)=0$에 $x=-6$을 대입해 $k=5$를 구한 뒤 처음 식을 푼다.",
    "decisiveStep": "일차항 계수 $-(k+1)$의 부호를 유지한 채 상수항과 교환하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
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
      "questionUid": "PENDING_21_PD_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-(k+1)x+k=0, 교환 시 한 해 -6"
          }
        ],
        "goal": [
          {
            "term": "처음 방정식의 해"
          }
        ],
        "method": [
          {
            "term": "계수 교환·대입·인수분해"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 활용 (경기 수)",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "경기 수"
    ],
    "content": "어느 테니스 대회에서 참가한 모든 선수가 서로 다른 모든 선수와 **두 번씩** 경기를 치렀더니 총 $110$경기가 치러졌다. 이 대회에 참가한 선수는 모두 몇 명인가? [4점]",
    "choices": [
      "$10$명",
      "$11$명",
      "$12$명",
      "$13$명",
      "$22$명"
    ],
    "answer": "②",
    "solution": "참가한 선수를 $x$명이라 하면 각 선수가 자기 자신을 제외한 $(x - 1)$명과 두 번씩 경기를 치르므로 총 경기 수는\n$x(x - 1) = 110 \\implies x^2 - x - 110 = 0$\n$(x - 11)(x + 10) = 0$이므로 $x = 11$ 또는 $x = -10$이다.\n$x$는 자연수이므로 참가한 선수는 모두 $11$명이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 두 번씩 경기를 치르므로 $\\frac{x(x-1)}{2}$가 아니라 $x(x-1)=110$임을 세운다.",
    "level": "중",
    "primaryMethod": "참가 인원을 $x$명으로 두고 $x(x-1)=110$을 세워 인수분해한다.",
    "decisiveStep": "한 번씩 치르는 리그전($\\div 2$)과 달리 두 번씩 치르므로 $\\div 2$가 없음을 구분하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "경기·악수 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "서로 두 번씩 경기할 때 참가자 수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "서로 두 번씩 경기, 총 110경기"
          }
        ],
        "goal": [
          {
            "term": "참가 선수 수"
          }
        ],
        "method": [
          {
            "term": "이차방정식 세우기"
          }
        ],
        "condition": [
          {
            "term": "자연수"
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
    "conceptClusterKey": "그래프의 꼭짓점과 축의 대칭성",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "대칭축"
    ],
    "content": "꼭짓점의 좌표가 $(2, -8)$이고 원점 $(0, 0)$을 지나는 이차함수 $y = ax^2 + bx + c$의 그래프가 $x$축과 만나는 원점이 아닌 점의 좌표는? [4점]",
    "choices": [
      "$(2, 0)$",
      "$(3, 0)$",
      "$(-2, 0)$",
      "$(8, 0)$",
      "$(4, 0)$"
    ],
    "answer": "⑤",
    "solution": "꼭짓점이 $(2, -8)$이므로 그래프의 축의 방정식은 $x = 2$이다.\n$x$축과 만나는 두 점은 직선 $x = 2$에 대하여 대칭이고 한 교점이 원점 $(0, 0)$이므로,\n다른 한 교점의 좌표는 $(4, 0)$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "꼭짓점이 (2,-8)이고 원점 (0,0)을 지나는 아래로 볼록 포물선 작도 엔진 연동 대기",
      "diagramType": "parabola_vertex_origin_sym",
      "elements": [
        "x축, y축, 원점 O",
        "꼭짓점 (2,-8)",
        "아래로 볼록 포물선"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 축에 대한 대칭성을 이용해 원점의 대칭점을 구한다.",
    "level": "하",
    "primaryMethod": "축 $x=2$에 대하여 $(0, 0)$과 대칭인 점을 구한다.",
    "decisiveStep": "꼭짓점의 $x$좌표 $2$가 두 $x$절편의 중점임을 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "대칭축의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점과 원점을 지나는 포물선의 다른 x절편"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점 (2,-8), 원점 (0,0) 지남"
          }
        ],
        "goal": [
          {
            "term": "다른 x축 교점"
          }
        ],
        "method": [
          {
            "term": "대칭축 성질"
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
    "conceptClusterKey": "표준형 그래프가 지나는 사분면",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "사분면"
    ],
    "content": "이차함수 $y = \\dfrac{1}{2}(x + 2)^2 - 1$의 그래프가 지나는 사분면을 모두 고른 것은? [4점]",
    "choices": [
      "제$1$사분면, 제$2$사분면",
      "제$3$사분면, 제$4$사분면",
      "제$1$사분면, 제$2$사분면, 제$3$사분면",
      "제$2$사분면, 제$3$사분면, 제$4$사분면",
      "제$1$사분면, 제$3$사분면, 제$4$사분면"
    ],
    "answer": "③",
    "solution": "$y = \\dfrac{1}{2}(x + 2)^2 - 1$은 아래로 볼록하고 꼭짓점이 $(-2, -1)$로 제$3$사분면 위에 있다.\n또한 $x = 0$일 때 $y = \\dfrac{1}{2}(2)^2 - 1 = 1 > 0$이므로 $y$절편이 양수이다.\n따라서 $x > 0$일 때는 항상 $y > 1 > 0$이므로 제$4$사분면을 지나지 않고, 제$1, 2, 3$사분면을 지난다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 위치, 볼록 방향, $y$절편 부호를 종합해 지나는 사분면을 판별한다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(-2,-1)$, 아래로 볼록, $y$절편 $1>0$으로 그래프 개형을 그려 사분면을 확인한다.",
    "decisiveStep": "$y$절편이 양수이고 축이 $x=-2<0$이므로 제4사분면을 지나지 않음을 판단하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "사분면 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "표준형 이차함수 그래프가 지나는 사분면"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=(1/2)(x+2)^2-1"
          }
        ],
        "goal": [
          {
            "term": "지나는 사분면"
          }
        ],
        "method": [
          {
            "term": "개형·y절편 판별"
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
    "conceptClusterKey": "일반형 이차함수의 그래프 성질",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "표준형 변환"
    ],
    "content": "다음 중에서 이차함수 $y = -2x^2 - 8x - 5$의 그래프에 대한 설명으로 옳지 **않은** 것은? [4점]",
    "choices": [
      "꼭짓점의 좌표는 $(-2, 3)$이다.",
      "$y$축과 만나는 점의 좌표는 $(0, -5)$이다.",
      "제$1$사분면을 지난다.",
      "축의 방정식은 $x = -2$이다.",
      "$x > -2$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "③",
    "solution": "$y = -2x^2 - 8x - 5 = -2(x^2 + 4x + 4) + 8 - 5 = -2(x + 2)^2 + 3$\n① 꼭짓점의 좌표는 $(-2, 3)$이다. (참)\n② $y$축과의 교점은 $(0, -5)$이다. (참)\n③ 위로 볼록하고 꼭짓점이 $(-2, 3)$이며 $y$절편이 $-5 < 0$이므로 $x > 0$일 때 항상 $y < -5 < 0$이다. 즉 제$1$사분면을 지나지 않는다. (거짓)\n④ 축의 방정식은 $x = -2$이다. (참)\n⑤ 위로 볼록하고 축이 $x = -2$이므로 $x > -2$일 때 $x$가 증가하면 $y$는 감소한다. (참)\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변형 후 꼭짓점, $y$절편, 사분면, 축, 증감 구간을 모두 검증한다.",
    "level": "중",
    "primaryMethod": "$-2(x+2)^2+3$으로 변형한 뒤 $y$절편 $-5$와 볼록 방향으로 제1사분면 통과 여부를 판별한다.",
    "decisiveStep": "$x>0$에서 $y < -5 < 0$이므로 제$1$사분면을 지나지 않음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수 그래프의 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2-8x-5"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 설명"
          }
        ],
        "method": [
          {
            "term": "표준형 변형·사분면 판별"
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
    "conceptClusterKey": "조건을 만족하는 이차함수 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "평행이동"
    ],
    "content": "다음 조건을 모두 만족시키는 포물선을 그래프로 하는 이차함수의 식을 바르게 구한 것은? [4점]\n\n<table style=\"border: 1px solid #000; width: 100%; padding: 10px;\"><tr><td>$\\bullet$ 그래프를 $x$축에 대하여 대칭이동한 후 평행이동하면 이차함수 $y = 2x^2 + 3$의 그래프와 포개어진다.<br>$\\bullet$ $x < -1$이면 $x$의 값이 증가할 때 $y$의 값도 증가하고, $x > -1$이면 $x$의 값이 증가할 때 $y$의 값은 감소한다.<br>$\\bullet$ 점 $(1, -3)$을 지난다.</td></tr></table>",
    "choices": [
      "$y = 2(x + 1)^2 - 11$",
      "$y = -2(x - 1)^2 - 3$",
      "$y = -2(x + 1)^2 - 5$",
      "$y = -2(x + 1)^2 + 5$",
      "$y = 2(x + 1)^2 + 5$"
    ],
    "answer": "④",
    "solution": "첫 번째 조건에서 $x$축 대칭이동 후 평행이동하여 $y = 2x^2 + 3$과 포개어지므로 구하는 이차함수의 $x^2$의 계수는 $-2$이다.\n두 번째 조건에서 $x < -1$일 때 증가하고 $x > -1$일 때 감소하므로 축의 방정식은 $x = -1$이다.\n따라서 식을 $y = -2(x + 1)^2 + q$라 두고 점 $(1, -3)$을 대입하면\n$-3 = -2(1 + 1)^2 + q = -8 + q \\implies q = 5$\n그러므로 구하는 이차함수의 식은 $y = -2(x + 1)^2 + 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭·평행이동 조건으로 $a$를, 증감 조건으로 축 $x=-1$을 정한 뒤 점을 대입해 $q$를 구한다.",
    "level": "중",
    "primaryMethod": "$a=-2$, 축 $x=-1$로 $y=-2(x+1)^2+q$를 세우고 $(1,-3)$을 대입한다.",
    "decisiveStep": "$x$축 대칭이동 후 평행이동하여 $y=2x^2+3$과 포개어지므로 $a=-2$임을 파악하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 식 구하기",
      "l4": "조건이 주어진 이차함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "대칭·증감·점 조건을 이용한 이차함수 식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x축 대칭+평행이동 y=2x^2+3, 축 x=-1, 점 (1,-3)"
          }
        ],
        "goal": [
          {
            "term": "이차함수의 식"
          }
        ],
        "method": [
          {
            "term": "표준형 설정·대입"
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
    "conceptClusterKey": "포물선 위의 사각형 넓이 (도형 분할)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "도형의 넓이"
    ],
    "content": "이차함수 $y = -x^2 + 4x + 5$의 그래프가 $y$축과 만나는 점을 $\\mathrm{A}$, 꼭짓점을 $\\mathrm{B}$, $x$축의 양의 부분과 만나는 점을 $\\mathrm{C}$라 할 때, 사각형 $\\mathrm{OABC}$의 넓이는? (단, $\\mathrm{O}$는 원점이다.) [5점]",
    "choices": [
      "$\\dfrac{55}{2}$",
      "$26$",
      "$28$",
      "$\\dfrac{57}{2}$",
      "$29$"
    ],
    "answer": "①",
    "solution": "$y = -x^2 + 4x + 5 = -(x - 2)^2 + 9$이므로 꼭짓점은 $\\mathrm{B}(2, 9)$이고, $y$축과의 교점은 $\\mathrm{A}(0, 5)$이다.\n$y = 0$을 대입하면 $x^2 - 4x - 5 = (x - 5)(x + 1) = 0$이므로 $x$축의 양의 부분과 만나는 점은 $\\mathrm{C}(5, 0)$이다.\n점 $\\mathrm{B}(2, 9)$에서 $x$축에 내린 수선의 발을 $\\mathrm{H}(2, 0)$이라 하면\n사각형 $\\mathrm{OABC}$의 넓이는 사다리꼴 $\\mathrm{OABH}$와 $\\triangle\\mathrm{BHC}$의 넓이의 합과 같으므로\n$\\square\\mathrm{OABC} = \\dfrac{1}{2}(5 + 9) \\times 2 + \\dfrac{1}{2} \\times (5 - 2) \\times 9 = 14 + \\dfrac{27}{2} = \\dfrac{55}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "y=-x^2+4x+5 그래프 위 y절편 A(0,5), 꼭짓점 B(2,9), x절편 C(5,0)와 원점 O로 이루어진 □OABC 작도 엔진 연동 대기",
      "diagramType": "parabola_quadrilateral_oabc",
      "elements": [
        "x축, y축, 원점 O",
        "포물선 y=-x^2+4x+5",
        "사각형 OABC"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점, $y$절편, 양의 $x$절편을 모두 구한 뒤 사각형을 사다리꼴과 삼각형으로 분할해 넓이를 구한다.",
    "level": "상",
    "primaryMethod": "$\\mathrm{A}(0,5), \\mathrm{B}(2,9), \\mathrm{C}(5,0)$을 구하고 $\\mathrm{H}(2,0)$을 잡아 사다리꼴과 삼각형으로 나눈다.",
    "decisiveStep": "사각형 $\\mathrm{OABC}$를 $\\square\\mathrm{OABH}+\\triangle\\mathrm{BHC}$로 분할해 넓이를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 절편과 꼭짓점이 이루는 사각형 넓이"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+4x+5, y절편 A, 꼭짓점 B, 양의 x절편 C"
          }
        ],
        "goal": [
          {
            "term": "사각형 OABC의 넓이"
          }
        ],
        "method": [
          {
            "term": "표준형·x절편·도형 분할"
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
    "conceptClusterKey": "포물선에 내접하는 직사각형의 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "도형의 활용"
    ],
    "content": "직사각형 $\\mathrm{ABCD}$의 두 꼭짓점 $\\mathrm{A, D}$가 이차함수 $y = -x^2 + 10x$의 그래프 위에 있으며 $x$축보다 위에 있다. 두 꼭짓점 $\\mathrm{B, C}$가 $x$축 위에 있다. 직사각형 $\\mathrm{ABCD}$의 둘레의 길이가 $44$일 때, 이 직사각형 $\\mathrm{ABCD}$의 넓이는? (단, 점 $\\mathrm{A}$는 점 $\\mathrm{D}$의 왼쪽에 있고, 점 $\\mathrm{A}$의 $x$좌표는 $5$보다 작다.) [5점]",
    "choices": [
      "$84$",
      "$90$",
      "$96$",
      "$100$",
      "$108$"
    ],
    "answer": "③",
    "solution": "$y = -x^2 + 10x = -(x - 5)^2 + 25$이므로 축의 방정식은 $x = 5$이다.\n두 점 $\\mathrm{B, C}$는 축 $x = 5$에 대하여 대칭이므로 $\\mathrm{B}(5 - t, 0)$, $\\mathrm{C}(5 + t, 0)$ ($0 < t < 5$)라 하자.\n그러면 가로의 길이는 $\\overline{\\mathrm{BC}} = 2t$이고, 점 $\\mathrm{A}(5 - t, 25 - t^2)$에서 세로의 길이는 $\\overline{\\mathrm{AB}} = 25 - t^2$이다.\n둘레의 길이가 $44$이므로\n$2\\{2t + (25 - t^2)\\} = 44 \\implies 2t + 25 - t^2 = 22 \\implies t^2 - 2t - 3 = 0$\n$(t - 3)(t + 1) = 0$이고 $0 < t < 5$이므로 $t = 3$이다.\n따라서 가로는 $2 \\cdot 3 = 6$, 세로는 $25 - 3^2 = 16$이므로 넓이는 $6 \\times 16 = 96$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "위로 볼록 포물선 y=-x^2+10x와 내접 직사각형 ABCD 작도 엔진 연동 대기",
      "diagramType": "parabola_inscribed_rectangle",
      "elements": [
        "x축, y축, 원점 O",
        "포물선 y=-x^2+10x",
        "내접 직사각형 ABCD"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 대칭축 $x=5$를 기준으로 직사각형의 가로·세로를 미지수 $t$로 나타내어 둘레 방정식을 풀고 넓이까지 구한다.",
    "level": "상",
    "primaryMethod": "축 $x=5$에 대칭으로 $\\mathrm{B}(5-t,0), \\mathrm{C}(5+t,0)$을 잡아 둘레 방정식을 푼다.",
    "decisiveStep": "가로 $2t$, 세로 $25-t^2$으로 $t=3$을 구한 뒤 넓이 $6\\times 16=96$까지 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 내접 도형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선에 내접하는 직사각형의 둘레 조건으로 넓이 구하기"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+10x 위 A,D, x축 위 B,C, 둘레 44"
          }
        ],
        "goal": [
          {
            "term": "직사각형 ABCD의 넓이"
          }
        ],
        "method": [
          {
            "term": "대칭축 좌표 설정·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "0<t<5"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "모든 사분면을 지나고 꼭짓점이 직선 위에 있을 조건",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "사분면"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{2}x^2 + kx + k$의 그래프가 모든 사분면을 지나고 꼭짓점이 직선 $2x - y = -4$ 위에 있을 때, 상수 $k$의 값은? [5점]",
    "choices": [
      "$4$",
      "$-2$",
      "$2$",
      "$-4$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$y = -\\dfrac{1}{2}x^2 + kx + k = -\\dfrac{1}{2}(x - k)^2 + \\dfrac{1}{2}k^2 + k$\n따라서 꼭짓점의 좌표는 $\\left(k, \\dfrac{1}{2}k^2 + k\\right)$이다.\n꼭짓점이 직선 $2x - y = -4$ 위에 있으므로 대입하면\n$2k - \\left(\\dfrac{1}{2}k^2 + k\\right) = -4 \\implies -\\dfrac{1}{2}k^2 + k + 4 = 0 \\implies k^2 - 2k - 8 = 0$\n$(k - 4)(k + 2) = 0$이므로 $k = 4$ 또는 $k = -2$이다.\n$k = -2$이면 $y = -\\dfrac{1}{2}(x + 2)^2$으로 꼭짓점이 $(-2, 0)$이고 위로 볼록하여 제$1, 2$사분면을 지나지 않는다.\n$k = 4$이면 $y = -\\dfrac{1}{2}(x - 4)^2 + 12$로 $y$절편이 $4 > 0$이고 위로 볼록하므로 제$1, 2, 3, 4$사분면을 모두 지난다.\n따라서 $k = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 위 꼭짓점 조건으로 얻은 두 $k$ 값 중 모든 사분면을 지나는 경우만 골라내야 한다.",
    "level": "상",
    "primaryMethod": "표준형으로 꼭짓점을 구해 직선에 대입하여 $k=4, -2$를 구하고 사분면 조건을 검증한다.",
    "decisiveStep": "$k=-2$일 때 $x$축에 접해 제$1, 2$사분면을 지나지 않음을 판별해 $k=4$를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "사분면과 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직선 위 꼭짓점 조건과 모든 사분면 통과 조건 결합"
    },
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION",
      "M2-03-LINEAR_FUNC"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-(1/2)x^2+kx+k, 직선 2x-y=-4 위 꼭짓점, 모든 사분면 통과"
          }
        ],
        "goal": [
          {
            "term": "상수 k"
          }
        ],
        "method": [
          {
            "term": "표준형·직선 대입·사분면 검증"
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
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "직사각형 위 동점이 만드는 삼각형 넓이 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "동점",
      "서술형"
    ],
    "content": "[서술형 1] $\\overline{\\mathrm{AB}} = 18\\text{ cm}$, $\\overline{\\mathrm{BC}} = 24\\text{ cm}$인 직사각형 $\\mathrm{ABCD}$에서 점 $\\mathrm{P}$는 점 $\\mathrm{A}$를 출발하여 변 $\\mathrm{AB}$를 따라 점 $\\mathrm{B}$까지 매초 $2\\text{ cm}$의 속력으로 이동하고, 점 $\\mathrm{Q}$는 점 $\\mathrm{B}$를 출발하여 변 $\\mathrm{BC}$를 따라 점 $\\mathrm{C}$까지 매초 $4\\text{ cm}$의 속력으로 이동한다. 두 점 $\\mathrm{P, Q}$가 동시에 출발하여 모두 이동하는 동안, $\\triangle\\mathrm{PBQ}$의 넓이가 $56\\text{ cm}^2$가 되는 것은 몇 초 후인지 구하시오. [7점]<br><br><table style=\"border: 1px solid #000; width: 100%; border-collapse: collapse; text-align: center;\"><tr style=\"background: #f0f0f0;\"><th style=\"border: 1px solid #000; padding: 5px;\">채점기준</th><th style=\"border: 1px solid #000; padding: 5px;\">배점</th></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">$x$초 후의 $\\overline{\\mathrm{PB}}, \\overline{\\mathrm{BQ}}$의 길이를 적으면</td><td style=\"border: 1px solid #000; padding: 5px;\">2점</td></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">문제 뜻에 맞는 이차방정식을 세우면</td><td style=\"border: 1px solid #000; padding: 5px;\">2점</td></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">이차방정식을 옳게 풀면</td><td style=\"border: 1px solid #000; padding: 5px;\">2점</td></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">문제의 뜻에 맞는 $x$값을 구하면</td><td style=\"border: 1px solid #000; padding: 5px;\">1점</td></tr></table>",
    "choices": [],
    "answer": "$2$초 후",
    "solution": "출발한 지 $x$초 후라 하면 $\\overline{\\mathrm{AP}} = 2x\\text{ cm}$이므로 $\\overline{\\mathrm{PB}} = (18 - 2x)\\text{ cm}$이고, $\\overline{\\mathrm{BQ}} = 4x\\text{ cm}$이다.\n점 $\\mathrm{P}$는 $9$초, 점 $\\mathrm{Q}$는 $6$초 동안 이동하므로 $0 < x < 6$이다.\n$\\triangle\\mathrm{PBQ}$의 넓이가 $56\\text{ cm}^2$이므로\n$\\dfrac{1}{2}(18 - 2x)(4x) = 56 \\implies 2x(18 - 2x) = 56 \\implies 4x(9 - x) = 56$\n$x(9 - x) = 14 \\implies x^2 - 9x + 14 = (x - 2)(x - 7) = 0$\n$x = 2$ 또는 $x = 7$이고 $0 < x < 6$이므로 구하는 시간은 $2$초 후이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "직사각형 ABCD (AB=18, BC=24) 변 위 동점 P, Q와 삼각형 PBQ 작도 엔진 연동 대기",
      "diagramType": "rectangle_moving_points_triangle",
      "elements": [
        "직사각형 ABCD (AB=18, BC=24)",
        "변 AB 위 점 P(화살표 A→B)",
        "변 BC 위 점 Q(화살표 B→C)",
        "삼각형 PBQ"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점의 이동 거리로 삼각형의 밑변과 높이를 표현하고 두 변의 길이 범위 $0<x<6$으로 유효한 해만 고른다.",
    "level": "중",
    "primaryMethod": "$\\overline{\\mathrm{PB}}=18-2x, \\overline{\\mathrm{BQ}}=4x$로 넓이 방정식을 풀고 $0<x<6$으로 $x=2$를 선택한다.",
    "decisiveStep": "점 $\\mathrm{Q}$가 $\\mathrm{C}$에 도달하는 $6$초를 초과하는 $x=7$을 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·도형·실생활 활용",
      "l4": "동점과 도형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직사각형 변 위 동점의 삼각형 넓이 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "AB=18, BC=24, P 속력 2, Q 속력 4, 넓이 56"
          }
        ],
        "goal": [
          {
            "term": "넓이가 56이 되는 시간"
          }
        ],
        "method": [
          {
            "term": "동점 거리 표현·이차방정식"
          }
        ],
        "condition": [
          {
            "term": "0<x<6"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "대칭이동 후 평행이동한 이차함수의 계수 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "대칭이동",
      "평행이동",
      "서술형"
    ],
    "content": "[서술형 2] 이차함수 $y = 2(x + 1)^2$의 그래프를 $x$축에 대하여 대칭이동한 다음, $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $6$만큼 평행이동한 그래프가 두 점 $(0, 4)$, $(3, b)$를 지날 때, 상수 $a, b$의 값을 각각 구하시오. (단, $a > 0$이다.) [6점]<br><br><table style=\"border: 1px solid #000; width: 100%; border-collapse: collapse; text-align: center;\"><tr style=\"background: #f0f0f0;\"><th style=\"border: 1px solid #000; padding: 5px;\">채점기준</th><th style=\"border: 1px solid #000; padding: 5px;\">배점</th></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">대칭이동한 식을 옳게 적으면</td><td style=\"border: 1px solid #000; padding: 5px;\">1점</td></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">평행이동한 식을 옳게 적으면</td><td style=\"border: 1px solid #000; padding: 5px;\">1점</td></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">지나는 점을 대입하여 $a$ 값을 옳게 구하면</td><td style=\"border: 1px solid #000; padding: 5px;\">2점</td></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">지나는 점을 대입하여 $b$ 값을 옳게 구하면</td><td style=\"border: 1px solid #000; padding: 5px;\">2점</td></tr></table>",
    "choices": [],
    "answer": "$a = 2, \\ b = -2$",
    "solution": "$y = 2(x + 1)^2$을 $x$축에 대하여 대칭이동한 식은 $y = -2(x + 1)^2$이다.\n이를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $6$만큼 평행이동한 식은\n$y = -2(x + 1 - a)^2 + 6$\n점 $(0, 4)$를 지나므로 대입하면\n$4 = -2(1 - a)^2 + 6 \\implies 2(1 - a)^2 = 2 \\implies (1 - a)^2 = 1$\n$1 - a = \\pm 1$에서 $a = 0$ 또는 $a = 2$이고, $a > 0$이므로 $a = 2$이다.\n따라서 식은 $y = -2(x - 1)^2 + 6$이고, 점 $(3, b)$를 대입하면\n$b = -2(3 - 1)^2 + 6 = -8 + 6 = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭이동 후 평행이동하는 순서대로 식을 세워 두 점을 대입한다.",
    "level": "중",
    "primaryMethod": "$y=-2(x+1)^2$을 평행이동한 식에 $(0, 4)$를 대입해 $a=2$를 구하고 $(3, b)$를 대입한다.",
    "decisiveStep": "대칭이동 후 평행이동할 때 $y$축 이동량 $+6$의 부호가 유지됨을 정확히 적용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "대칭이동·평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "대칭이동 후 평행이동한 이차함수 미정계수 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=2(x+1)^2, x축 대칭 후 평행이동 (a, 6), 점 (0,4), (3,b)"
          }
        ],
        "goal": [
          {
            "term": "a, b의 값"
          }
        ],
        "method": [
          {
            "term": "대칭·평행이동·대입"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 교점과 꼭짓점이 이루는 삼각형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "도형의 넓이",
      "서술형"
    ],
    "content": "[서술형 3] 이차함수 $y = -\\dfrac{1}{3}x^2 + ax$의 그래프의 꼭짓점을 $\\mathrm{P}$라 하고, 포물선이 $x$축과 만나는 두 점을 각각 $\\mathrm{A, O}$라 할 때, 점 $\\mathrm{A}$의 좌표는 $(-6, 0)$이다. 아래 물음에 답하시오. (단, $\\mathrm{O}$는 원점이다.) [7점]<br><br>(1) 수 $a$의 값을 구하시오.<br>(2) 삼각형 $\\mathrm{OPA}$의 넓이를 구하시오.<br><br><table style=\"border: 1px solid #000; width: 100%; border-collapse: collapse; text-align: center;\"><tr style=\"background: #f0f0f0;\"><th style=\"border: 1px solid #000; padding: 5px;\">채점 기준</th><th style=\"border: 1px solid #000; padding: 5px;\">배점</th></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">(1) $a$의 값을 구한 경우 (구하는 과정 필요)</td><td style=\"border: 1px solid #000; padding: 5px;\">2점</td></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">식을 변형하여 꼭짓점 $\\mathrm{P}$의 좌표를 구하면</td><td style=\"border: 1px solid #000; padding: 5px;\">2점</td></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">(2) 삼각형 $\\mathrm{OPA}$의 넓이를 구하는 식을 바르게 적으면</td><td style=\"border: 1px solid #000; padding: 5px;\">2점</td></tr><tr><td style=\"border: 1px solid #000; text-align: left; padding: 5px;\">삼각형 $\\mathrm{OPA}$의 넓이를 구한 경우</td><td style=\"border: 1px solid #000; padding: 5px;\">1점</td></tr></table>",
    "choices": [],
    "answer": "(1) $a = -2$; (2) $9$",
    "solution": "(1) 그래프가 점 $\\mathrm{A}(-6, 0)$을 지나므로 대입하면\n$0 = -\\dfrac{1}{3}(-6)^2 + a(-6) = -12 - 6a \\implies 6a = -12 \\implies a = -2$\n(2) $y = -\\dfrac{1}{3}x^2 - 2x = -\\dfrac{1}{3}(x^2 + 6x + 9) + 3 = -\\dfrac{1}{3}(x + 3)^2 + 3$\n따라서 꼭짓점의 좌표는 $\\mathrm{P}(-3, 3)$이다.\n$\\triangle\\mathrm{OPA}$에서 밑변 $\\overline{\\mathrm{OA}} = 6$, 높이는 점 $\\mathrm{P}$의 $y$좌표 $3$이므로 넓이는 $\\dfrac{1}{2} \\times 6 \\times 3 = 9$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "위로 볼록 포물선 y=-(1/3)x^2-2x와 x축 교점 A(-6,0), O(0,0), 꼭짓점 P(-3,3) 작도 엔진 연동 대기",
      "diagramType": "parabola_triangle_opa",
      "elements": [
        "x축, y축, 원점 O",
        "포물선 y=-(1/3)x^2+ax",
        "점 A(-6,0), 꼭짓점 P"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 교점 대입으로 $a$를 구하고 표준형 변환으로 꼭짓점 $\\mathrm{P}$를 찾아 삼각형 넓이를 계산한다.",
    "level": "중",
    "primaryMethod": "$(-6, 0)$ 대입으로 $a=-2$를 구한 뒤 표준형에서 꼭짓점 $\\mathrm{P}(-3, 3)$을 구해 넓이를 계산한다.",
    "decisiveStep": "음의 분수 계수 $-\\frac{1}{3}$로 묶어 완전제곱식으로 변형할 때 상수항 $+3$을 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x절편 대입 후 꼭짓점과 원점이 이루는 삼각형 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_21_PD_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-(1/3)x^2+ax, x축 교점 A(-6,0), 원점 O, 꼭짓점 P"
          }
        ],
        "goal": [
          {
            "term": "a의 값, △OPA의 넓이"
          }
        ],
        "method": [
          {
            "term": "대입·표준형·삼각형 넓이"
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
