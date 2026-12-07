window.examTitle = "16_창포중_1학기_기말_중3_유사2";
window.examDisplayTitle = "16_창포중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "16_창포중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/16_창포중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100,
  "generatedAt": "2026-12-05"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수가 되기 위한 이차항 계수 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "1. 함수 $y = ax^2 + 3x - 2x(x - 1) + 5$가 $x$에 대한 이차함수가 되도록 할 때, 다음 중 상수 $a$의 값이 될 수 없는 것은? (3점)",
    "choices": [
      "① $3$",
      "② $2$",
      "③ $1$",
      "④ $0$",
      "⑤ $-2$"
    ],
    "answer": "②",
    "solution": "우변을 전개하여 내림차순으로 정리하면\n$$y = ax^2 + 3x - 2x^2 + 2x + 5 = (a - 2)x^2 + 5x + 5$$\n$x$에 대한 이차함수가 되려면 $x^2$의 계수가 $0$이 아니어야 하므로 $a - 2 \\ne 0$, 즉 $a \\ne 2$이다.\n따라서 $a$의 값이 될 수 없는 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 전개해 x^2의 계수가 0이 되지 않는 조건을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "우변을 $(a-2)x^2+5x+5$로 정리해 $a-2 \\ne 0$을 세운다.",
    "decisiveStep": "전개 시 $-2x^2$ 항과 $ax^2$ 항을 묶어 계수 $a-2$를 얻는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 뜻",
      "l4": "이차함수가 될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "미정계수가 x^2 앞에 놓이도록 식 구조를 변경했다."
    },
    "crossConceptKeys": [
      "CC_FUNCTION_DEGREE_CLASSIFICATION"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2+3x-2x(x-1)+5"
        ],
        "condition": [
          "이차함수"
        ],
        "goal": [
          "a가 될 수 없는 값"
        ],
        "method": [
          "전개 후 이차항 계수 != 0"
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
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선의 폭 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 폭"
    ],
    "content": "2. 다음 <보기>에서 이차함수의 그래프의 폭이 좁은 것부터 순서대로 바르게 나열한 것은? (3점)\n\n<보기>\n가. $y = -\\dfrac{2}{3}x^2$\n나. $y = 5x^2$\n다. $y = -\\dfrac{1}{4}x^2$\n라. $y = -2x^2$",
    "choices": [
      "① 라 - 나 - 가 - 다",
      "② 나 - 라 - 다 - 가",
      "③ 다 - 가 - 라 - 나",
      "④ 나 - 라 - 가 - 다",
      "⑤ 나 - 가 - 라 - 다"
    ],
    "answer": "④",
    "solution": "이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 클수록 폭이 좁아진다.\n각 식의 $|a|$의 값을 비교하면\n$$|5| = 5 > |-2| = 2 > \\left|-\\dfrac{2}{3}\\right| = \\dfrac{2}{3} > \\left|-\\dfrac{1}{4}\\right| = \\dfrac{1}{4}$$\n이므로 폭이 좁은 것부터 차례로 나열하면 나 - 라 - 가 - 다이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수의 절댓값이 클수록 폭이 좁아짐을 이용해 내림차순으로 나열하는 문항이다.",
    "level": "하",
    "primaryMethod": "네 식의 $|a|$ 값을 큰 순서대로 나열한다.",
    "decisiveStep": "폭이 좁은 것부터 나열하므로 $|a|$의 내림차순으로 배열하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "폭이 넓은 순서에서 좁은 순서로 나열 방향을 반전했다."
    },
    "crossConceptKeys": [
      "CC_PARABOLA_WIDTH_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "이차함수 4개"
        ],
        "condition": [
          "폭이 좁은 것부터"
        ],
        "goal": [
          "순서 나열"
        ],
        "method": [
          "|a| 내림차순 비교"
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
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 이차함수의 평행이동",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "3. 이차함수 $y = 3(x + 1)^2 - 2$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 그래프를 나타내는 이차함수의 식은? (3점)",
    "choices": [
      "① $y = 3(x - 1)^2 - 5$",
      "② $y = 3(x + 3)^2 - 5$",
      "③ $y = 3(x - 3)^2 - 5$",
      "④ $y = 3(x + 1)^2 - 5$",
      "⑤ $y = 3(x - 1)^2 + 1$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = 3(x + 1)^2 - 2$의 식에서 $x$ 대신 $x - 2$를 대입하고 우변에 $-3$을 더하면\n$$y = 3\\{(x - 2) + 1\\}^2 - 2 - 3 = 3(x - 1)^2 - 5$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이미 평행이동된 표준형 그래프를 다시 x축, y축 방향으로 평행이동하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x$ 자리에 $x-2$를 넣고 상수항에 $-3$을 더한다.",
    "decisiveStep": "꼭짓점 $(-1, -2)$를 $(+2, -3)$만큼 이동한 $(1, -5)$를 이용해도 동일함을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "원점이 꼭짓점인 식이 아닌 표준형 식을 한 번 더 평행이동하도록 발전시켰다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_TRANSLATION_VECTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "y=3(x+1)^2-2",
          "x축 +2, y축 -3 이동"
        ],
        "condition": [],
        "goal": [
          "평행이동한 식"
        ],
        "method": [
          "x 대신 x-2 대입"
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
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 축과 꼭짓점",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축과 꼭짓점"
    ],
    "content": "4. 이차함수 $y = -2x^2 - 8x - 3$의 그래프의 축의 방정식과 꼭짓점의 좌표는? (3점)",
    "choices": [
      "① $x = 2$, $(-2, 5)$",
      "② $y = -2$, $(-2, 5)$",
      "③ $x = -2$, $(-2, 5)$",
      "④ $x = -2$, $(-2, -3)$",
      "⑤ $x = 2$, $(2, 5)$"
    ],
    "answer": "③",
    "solution": "표준형으로 변형하면\n$$y = -2(x^2 + 4x + 4 - 4) - 3 = -2(x + 2)^2 + 8 - 3 = -2(x + 2)^2 + 5$$\n따라서 축의 방정식은 $x = -2$이고, 꼭짓점의 좌표는 $(-2, 5)$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 이차함수를 표준형으로 고쳐 축의 방정식과 꼭짓점의 좌표를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$-2$로 묶어 완전제곱식으로 변형한 뒤 축과 꼭짓점을 읽는다.",
    "decisiveStep": "$-2 \\times (-4) = +8$을 계산해 꼭짓점의 $y$좌표 $5$를 얻는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "축과 꼭짓점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "표준형이 아닌 일반형을 제시해 완전제곱식 변형을 거치도록 발전시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-2x^2-8x-3"
        ],
        "condition": [],
        "goal": [
          "축의 방정식, 꼭짓점 좌표"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 최댓값과 최솟값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값과 최솟값"
    ],
    "content": "5. 이차함수 $y = \\dfrac{1}{2}x^2 - 2x + 5$의 최댓값과 최솟값은? (3점)",
    "choices": [
      "① 최댓값 : $3$, 최솟값 : 없다",
      "② 최솟값 : $2$, 최댓값 : 없다",
      "③ 최솟값 : $3$, 최댓값 : $5$",
      "④ 최댓값 : $2$, 최솟값 : 없다",
      "⑤ 최솟값 : $3$, 최댓값 : 없다"
    ],
    "answer": "⑤",
    "solution": "표준형으로 변형하면\n$$y = \\dfrac{1}{2}(x^2 - 4x + 4 - 4) + 5 = \\dfrac{1}{2}(x - 2)^2 - 2 + 5 = \\dfrac{1}{2}(x - 2)^2 + 3$$\n$x^2$의 계수가 $\\dfrac{1}{2} > 0$이므로 아래로 볼록하여 최솟값은 $3$이고 최댓값은 없다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 변형해 아래로 볼록일 때 최솟값만 존재함을 판단하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\frac{1}{2}$로 묶어 표준형으로 고친 뒤 볼록 방향을 확인한다.",
    "decisiveStep": "$\\frac{1}{2} \\times (-4) = -2$를 더해 최솟값 $3$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "최댓값과 최솟값",
      "l4": "최댓값·최솟값 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형과 분수 계수를 도입해 표준형 변형을 연습하도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "y=1/2 x^2 - 2x + 5"
        ],
        "condition": [],
        "goal": [
          "최댓값과 최솟값"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax² 그래프의 성질 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 성질"
    ],
    "content": "6. 다음 <보기> 중 $a < 0$일 때 이차함수 $y = ax^2$의 그래프에 대한 설명으로 옳은 것을 모두 고른 것은? (4점)\n\n<보기>\n가. 위로 볼록한 포물선이다.\n나. $y$축에 대하여 대칭이다.\n다. $x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.\n라. $y = -ax^2$의 그래프와 $x$축에 서로 대칭이다.",
    "choices": [
      "① 가, 나, 다, 라",
      "② 가, 나",
      "③ 가, 다",
      "④ 나, 다, 라",
      "⑤ 가, 나, 라"
    ],
    "answer": "⑤",
    "solution": "가. $a < 0$이므로 위로 볼록한 포물선이다. (참)\n나. 축이 $y$축($x = 0$)이므로 $y$축에 대하여 대칭이다. (참)\n다. 위로 볼록하고 축이 $x = 0$이므로 $x > 0$일 때 $x$가 증가하면 $y$는 감소한다. (거짓)\n라. $y = -ax^2$은 $y$의 부호를 바꾼 식이므로 $x$축에 대하여 서로 대칭이다. (참)\n따라서 옳은 것은 가, 나, 라이므로 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a<0 조건이 주어진 기본형 이차함수의 성질을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "$a < 0$의 볼록 방향, 대칭축, 증감, 대칭 이동 성질을 하나씩 확인한다.",
    "decisiveStep": "$a < 0$일 때 $x > 0$에서 감소함을 정확히 구분하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "a<0 부호 조건을 추가해 증감 성질을 판별하도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2",
          "a < 0",
          "보기 4개"
        ],
        "condition": [
          "옳은 것 모두 고르기"
        ],
        "goal": [
          "참인 보기 조합"
        ],
        "method": [
          "성질 판별"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭인 이차함수와 지나는 점",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "대칭이동"
    ],
    "content": "7. 이차함수 $y = ax^2$의 그래프가 이차함수 $y = 4x^2$의 그래프와 $x$축에 서로 대칭이고 점 $(b, -16)$을 지날 때, 두 상수 $a$, $b$에 대하여 $a + b$의 값은? (단, $b > 0$) (4점)",
    "choices": [
      "① $2$",
      "② $-2$",
      "③ $-4$",
      "④ $-6$",
      "⑤ $-8$"
    ],
    "answer": "②",
    "solution": "$y = ax^2$의 그래프가 $y = 4x^2$의 그래프와 $x$축에 서로 대칭이므로 $a = -4$이다.\n따라서 $y = -4x^2$이 점 $(b, -16)$을 지나므로 대입하면\n$$-16 = -4b^2 \\implies b^2 = 4$$\n$b > 0$이므로 $b = 2$이다.\n그러므로 $a + b = -4 + 2 = -2$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 대칭 조건으로 a를 구한 뒤 지나는 점의 x좌표 b를 양수 조건으로 구해 더하는 문항이다.",
    "level": "하",
    "primaryMethod": "$a=-4$를 구해 $y=-4x^2$에 $(b, -16)$을 대입하고 $b>0$을 택한다.",
    "decisiveStep": "미지수가 $y$좌표가 아닌 $x$좌표에 있으므로 제곱근 중 양수 $b=2$를 고르는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "x축 대칭과 지나는 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "미지수 b의 위치를 x좌표로 옮기고 b>0 조건과 합 a+b를 결합했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2",
          "y=4x^2와 x축 대칭",
          "점 (b, -16)"
        ],
        "condition": [
          "b > 0"
        ],
        "goal": [
          "a+b"
        ],
        "method": [
          "대칭 계수 결정 후 대입"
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
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 이차함수가 지나는 사분면",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "지나는 사분면"
    ],
    "content": "8. 이차함수 $y = -\\dfrac{1}{2}(x + 4)^2 + 2$의 그래프가 지나는 사분면을 모두 고른 것은? (4점)",
    "choices": [
      "① 제$1, 2, 4$사분면",
      "② 제$1, 2, 3$사분면",
      "③ 제$1, 3, 4$사분면",
      "④ 제$2, 3, 4$사분면",
      "⑤ 모든 사분면"
    ],
    "answer": "④",
    "solution": "꼭짓점의 좌표는 $(-4, 2)$로 제$2$사분면 위에 있고, $x^2$의 계수가 $-\\dfrac{1}{2} < 0$이므로 위로 볼록하다.\n$y$절편을 구하면 $x = 0$일 때 $y = -\\dfrac{1}{2}(4)^2 + 2 = -8 + 2 = -6 < 0$이다.\n축이 $x = -4$이고 $x > 0$인 구간에서는 계속 감소하므로 $x > 0$일 때 항상 $y < -6 < 0$이다.\n따라서 그래프는 제$1$사분면을 지나지 않고, 제$2$, $3$, $4$사분면을 지난다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선의 꼭짓점과 y절편 부호를 이용해 지나는 사분면을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(-4, 2)$와 $y$절편 $-6 < 0$을 구해 그래프의 개형을 그린다.",
    "decisiveStep": "축이 $x=-4$이고 $y$절편이 음수이므로 제1사분면은 지나지 않음을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "지나는 사분면"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록과 제2사분면 꼭짓점으로 사분면 조합을 바꿨다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-1/2 (x+4)^2+2"
        ],
        "condition": [],
        "goal": [
          "지나는 사분면"
        ],
        "method": [
          "꼭짓점과 y절편 부호 확인"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 이차함수가 지나는 점의 좌표",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "9. 이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $6$만큼 평행이동하면 점 $(k, -2)$를 지난다. 이때 상수 $k$의 값을 모두 구하면? (4점)",
    "choices": [
      "① $-5, 1$",
      "② $-1, 7$",
      "③ $-7, 1$",
      "④ $-1, 5$",
      "⑤ $1, 7$"
    ],
    "answer": "②",
    "solution": "평행이동한 이차함수의 식은\n$$y = -\\dfrac{1}{2}(x - 3)^2 + 6$$\n이 그래프가 점 $(k, -2)$를 지나므로 대입하면\n$$-2 = -\\dfrac{1}{2}(k - 3)^2 + 6 \\implies \\dfrac{1}{2}(k - 3)^2 = 8 \\implies (k - 3)^2 = 16$$\n$$k - 3 = \\pm 4 \\implies k = 7 \\text{ 또는 } k = -1$$\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식에 점을 대입해 제곱근 풀이로 두 k값을 모두 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-\\frac{1}{2}(x-3)^2+6$에 $(k, -2)$를 대입해 $(k-3)^2=16$을 푼다.",
    "decisiveStep": "$k-3 = \\pm 4$의 두 경우를 모두 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "평행이동과 점 대입"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록(-1/2 x^2)과 새로운 평행이동으로 수치를 전면 교체했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-1/2 x^2",
          "x축 3, y축 6 이동",
          "점 (k, -2)"
        ],
        "condition": [],
        "goal": [
          "모든 상수 k"
        ],
        "method": [
          "평행이동 식 대입 후 제곱근 풀이"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "폭과 최댓값이 주어진 이차함수의 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 식 구하기"
    ],
    "content": "10. 이차함수 $y = 3x^2$의 그래프와 폭이 같고, $x = -\\dfrac{1}{3}$일 때 최댓값이 $\\dfrac{7}{3}$인 이차함수의 식은? (4점)",
    "choices": [
      "① $y = -3x^2 + 2x + 2$",
      "② $y = 3x^2 - 2x + 2$",
      "③ $y = -3x^2 - 2x + \\dfrac{7}{3}$",
      "④ $y = -3x^2 - 2x + 2$",
      "⑤ $y = 3x^2 + 2x + \\dfrac{8}{3}$"
    ],
    "answer": "④",
    "solution": "$y = 3x^2$의 그래프와 폭이 같으므로 $x^2$의 계수의 절댓값이 $3$이다.\n또한 최댓값이 존재하므로 위로 볼록해야 하므로 $a = -3$이다.\n꼭짓점의 좌표가 $\\left(-\\dfrac{1}{3},\\ \\dfrac{7}{3}\\right)$이므로 구하는 이차함수의 식은\n$$y = -3\\left(x + \\dfrac{1}{3}\\right)^2 + \\dfrac{7}{3} = -3\\left(x^2 + \\dfrac{2}{3}x + \\dfrac{1}{9}\\right) + \\dfrac{7}{3} = -3x^2 - 2x - \\dfrac{1}{3} + \\dfrac{7}{3} = -3x^2 - 2x + 2$$\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "폭이 같고 최댓값을 갖는 조건으로 계수 a=-3을 정하고 꼭짓점으로부터 일반형 식을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "최댓값이 존재하므로 $a=-3$으로 놓고 $y=-3(x+\\frac{1}{3})^2+\\frac{7}{3}$을 전개한다.",
    "decisiveStep": "폭이 같다는 조건에서 최댓값 조건을 결합해 $a=-3$을 확정하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 식 구하기",
      "l3": "꼭짓점이 주어진 경우",
      "l4": "폭과 최댓값 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최솟값 조건에서 최댓값 조건으로 반전하고 꼭짓점 x좌표를 음수로 바꿨다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "y=3x^2과 폭 같음",
          "x=-1/3에서 최댓값 7/3"
        ],
        "condition": [],
        "goal": [
          "이차함수 식"
        ],
        "method": [
          "볼록 방향 결정 후 표준형 전개"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 y축 위인 그래프에서 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 식 구하기"
    ],
    "content": "11. 이차함수 $y = ax^2 + bx + c$의 그래프가 꼭짓점의 좌표가 $(0, -8)$이고 $x$축과 두 점 $(-2, 0)$, $(2, 0)$에서 만날 때, 이 이차함수의 식은? (단, $\\mathrm{O}$는 원점) (4점)",
    "choices": [
      "① $y = -2x^2 - 8$",
      "② $y = 2x^2 + 8$",
      "③ $y = 2x^2 - 8$",
      "④ $y = \\dfrac{1}{2}x^2 - 8$",
      "⑤ $y = 4x^2 - 8$"
    ],
    "answer": "③",
    "solution": "꼭짓점이 $(0, -8)$이므로 이차함수의 식을 $y = ax^2 - 8$로 놓을 수 있다.\n이 그래프가 점 $(2, 0)$을 지나므로 대입하면\n$$0 = a(2)^2 - 8 \\implies 4a = 8 \\implies a = 2$$\n따라서 구하는 이차함수의 식은 $y = 2x^2 - 8$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -4,
        4
      ],
      "yRange": [
        -10,
        4
      ],
      "curves": [
        {
          "expr": "2*x^2 - 8",
          "label": ""
        }
      ],
      "points": [
        [
          0,
          -8,
          "-8"
        ],
        [
          -2,
          0,
          "-2"
        ],
        [
          2,
          0,
          "2"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축 위 꼭짓점과 x절편으로 이차함수 식을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=ax^2-8$에 $(2, 0)$을 대입해 $a=2$를 구한다.",
    "decisiveStep": "꼭짓점이 $(0, -8)$이므로 $b=0, c=-8$임을 바로 적용하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 식 구하기",
      "l3": "y=ax²+q의 그래프",
      "l4": "그래프 보고 식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "아래로 볼록하고 음의 y절편을 갖는 그래프로 방향을 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (0, -8)",
          "x절편 ±2"
        ],
        "condition": [],
        "goal": [
          "이차함수 식"
        ],
        "method": [
          "y=ax^2-8 대입"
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
    "points": 4.0,
    "solutionImage": "assets/images/16_창포중_1학기_기말_중3_유사2/q12-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "파란 위 포물선과 주황 아래 포물선에서 같은 높이의 두 점 A와 B를 수평선으로 잇고, A에서 아래 포물선 위 C까지 수직선을 그었다.",
    "solutionImageCaption": "파란 곡선은 $y=\\frac{1}{2}x^2$, 주황 곡선은 $y=-\\frac{1}{4}x^2$입니다. AB는 수평이고 AC는 수직입니다.",
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 위의 대칭점과 선분의 길이 비",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "두 포물선",
      "좌표와 길이 비"
    ],
    "content": "12. 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프 위의 점이고, $y$축에 서로 대칭이다. 점 $\\mathrm{A}$에서 $y$축에 평행한 직선을 그어 이차함수 $y = -\\dfrac{1}{4}x^2$의 그래프와 만나는 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = 2 : 3$일 때, 점 $\\mathrm{A}$의 좌표는? (단, 점 $\\mathrm{A}$는 제$1$사분면 위의 점이고, $\\mathrm{O}$는 원점이다.) (4점)",
    "choices": [
      "① $\\mathrm{A}(4, 8)$",
      "② $\\mathrm{A}(2, 2)$",
      "③ $\\mathrm{A}(3, \\dfrac{9}{2})$",
      "④ $\\mathrm{A}(6, 18)$",
      "⑤ $\\mathrm{A}(5, \\dfrac{25}{2})$"
    ],
    "answer": "①",
    "solution": "점 $\\mathrm{A}$의 $x$좌표를 $t$($t > 0$)라 하면\n$$\\mathrm{A}\\left(t,\\ \\dfrac{1}{2}t^2\\right), \\quad \\mathrm{B}\\left(-t,\\ \\dfrac{1}{2}t^2\\right), \\quad \\mathrm{C}\\left(t,\\ -\\dfrac{1}{4}t^2\\right)$$\n이다.\n따라서 $\\overline{\\mathrm{AB}} = 2t$, $\\overline{\\mathrm{AC}} = \\dfrac{1}{2}t^2 - \\left(-\\dfrac{1}{4}t^2\\right) = \\dfrac{3}{4}t^2$이다.\n$\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = 2 : 3$이므로\n$$2t : \\dfrac{3}{4}t^2 = 2 : 3 \\implies \\dfrac{3}{2}t^2 = 6t \\implies t^2 - 4t = 0$$\n$t > 0$이므로 $t = 4$이다.\n그러므로 점 $\\mathrm{A}$의 좌표는 $\\left(4,\\ \\dfrac{1}{2} \\times 4^2\\right) = (4, 8)$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -6,
        6
      ],
      "yRange": [
        -6,
        10
      ],
      "curves": [
        {
          "expr": "0.5*x^2",
          "label": "y = (1/2)x^2"
        },
        {
          "expr": "-0.25*x^2",
          "label": "y = -(1/4)x^2"
        }
      ],
      "segments": [
        [
          "A",
          "B"
        ],
        [
          "A",
          "C"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선 위의 점을 미지수 t로 설정해 선분 길이 비로 방정식을 푸는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\mathrm{A}(t, \\frac{1}{2}t^2)$로 놓고 $\\overline{\\mathrm{AB}}=2t$, $\\overline{\\mathrm{AC}}=\\frac{3}{4}t^2$에 비례식을 적용한다.",
    "decisiveStep": "두 점 $\\mathrm{A, C}$의 $y$좌표 차 $\\frac{3}{4}t^2$으로 비례식을 세워 $t=4$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프 위의 점과 길이 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 포물선 계수와 길이 비를 2:3으로 바꾸어 정수 좌표 (4, 8)을 도출하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "y=1/2 x^2",
          "y=-1/4 x^2",
          "AB:AC=2:3"
        ],
        "condition": [
          "A는 제1사분면",
          "A, B y축 대칭"
        ],
        "goal": [
          "점 A의 좌표"
        ],
        "method": [
          "좌표 미지수 설정 및 비례식"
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
    "points": 5.0,
    "solutionImage": "assets/images/16_창포중_1학기_기말_중3_유사2/q13-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "양의 x절편 A, y절편 B, 꼭짓점 C가 만드는 삼각형을 색칠했다. C에서 x축 위 H로 내린 수선을 점선으로 표시했다.",
    "solutionImageCaption": "점선 CH는 꼭짓점 C에서 x축에 내린 수선입니다.",
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선의 꼭짓점과 절편이 이루는 삼각형 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "삼각형의 넓이"
    ],
    "content": "13. 이차함수 $y = -x^2 + 2x + 8$의 그래프에서 꼭짓점을 $\\mathrm{C}$, $x$축의 양의 부분과 만나는 점을 $\\mathrm{A}$, $y$축과 만나는 점을 $\\mathrm{B}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이는? (단, $\\mathrm{O}$는 원점) (5점)",
    "choices": [
      "① $6$",
      "② $8$",
      "③ $10$",
      "④ $12$",
      "⑤ $14$"
    ],
    "answer": "①",
    "solution": "$y = -x^2 + 2x + 8 = -(x - 1)^2 + 9$이므로 꼭짓점은 $\\mathrm{C}(1, 9)$이다.\n$x = 0$일 때 $y = 8$이므로 $\\mathrm{B}(0, 8)$이다.\n$y = 0$일 때 $x^2 - 2x - 8 = (x - 4)(x + 2) = 0$이므로 $x$축의 양의 부분과의 교점은 $\\mathrm{A}(4, 0)$이다.\n점 $\\mathrm{C}(1, 9)$에서 $x$축에 내린 수선의 발을 $\\mathrm{H}(1, 0)$이라 하면\n$$\\triangle\\mathrm{ABC} = (\\text{사다리꼴 } \\mathrm{OBCH}) + \\triangle\\mathrm{CAH} - \\triangle\\mathrm{OAB}$$\n$$= \\dfrac{1}{2}(8 + 9) \\times 1 + \\dfrac{1}{2} \\times (4 - 1) \\times 9 - \\dfrac{1}{2} \\times 4 \\times 8$$\n$$= \\dfrac{17}{2} + \\dfrac{27}{2} - 16 = 22 - 16 = 6$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -3,
        5
      ],
      "yRange": [
        -2,
        11
      ],
      "curves": [
        {
          "expr": "-x^2 + 2*x + 8",
          "label": ""
        }
      ],
      "points": [
        [
          4,
          0,
          "A"
        ],
        [
          0,
          8,
          "B"
        ],
        [
          1,
          9,
          "C"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선의 꼭짓점과 두 절편을 구한 뒤 사다리꼴과 삼각형으로 분할해 넓이를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "세 점 $\\mathrm{A}(4,0), \\mathrm{B}(0,8), \\mathrm{C}(1,9)$를 구하고 수선의 발 $\\mathrm{H}(1,0)$으로 넓이를 분할한다.",
    "decisiveStep": "사다리꼴 $\\mathrm{OBCH}$와 $\\triangle\\mathrm{CAH}$의 합에서 $\\triangle\\mathrm{OAB}$를 빼는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "꼭짓점과 절편 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록 포물선으로 방향을 바꾸어 꼭짓점 C가 위쪽에 놓이도록 설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-x^2+2x+8",
          "꼭짓점 C",
          "x절편 양수 A",
          "y절편 B"
        ],
        "condition": [],
        "goal": [
          "삼각형 ABC의 넓이"
        ],
        "method": [
          "세 점 좌표 구하기 후 도형 분할"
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
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "일차함수 그래프 위의 내접 직사각형 넓이 최대",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "활용",
      "직사각형 넓이 최댓값"
    ],
    "content": "14. 점 $\\mathrm{P}$는 제$1$사분면 위의 일차함수 $y = -\\dfrac{1}{2}x + 6$의 그래프 위의 점이고, 점 $\\mathrm{P}$에서 $x$축, $y$축에 내린 수선의 발을 각각 $\\mathrm{Q}$, $\\mathrm{R}$이라 하자. 직사각형 $\\mathrm{PQOR}$의 넓이가 최대일 때, 직사각형 $\\mathrm{PQOR}$의 둘레의 길이는? (단, $\\mathrm{O}$는 원점) (5점)",
    "choices": [
      "① $30$",
      "② $27$",
      "③ $24$",
      "④ $21$",
      "⑤ $18$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{P}$의 $x$좌표를 $t$($0 < t < 12$)라 하면 $\\mathrm{P}\\left(t,\\ -\\dfrac{1}{2}t + 6\\right)$이다.\n직사각형 $\\mathrm{PQOR}$의 가로의 길이는 $t$, 세로의 길이는 $-\\dfrac{1}{2}t + 6$이므로 넓이 $S$는\n$$S = t\\left(-\\dfrac{1}{2}t + 6\\right) = -\\dfrac{1}{2}t^2 + 6t = -\\dfrac{1}{2}(t - 6)^2 + 18$$\n따라서 $t = 6$일 때 넓이가 최대이다.\n이때 가로의 길이는 $6$, 세로의 길이는 $-\\dfrac{1}{2}(6) + 6 = 3$이므로 직사각형 $\\mathrm{PQOR}$의 둘레의 길이는\n$$2(6 + 3) = 18$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -1,
        13
      ],
      "yRange": [
        -1,
        7
      ],
      "lines": [
        {
          "expr": "-0.5*x + 6",
          "label": "y = -(1/2)x + 6"
        }
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 위의 점 좌표를 t로 놓고 직사각형 넓이 이차함수의 최댓값 조건으로 둘레를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "넓이 $S = -\\frac{1}{2}(t-6)^2+18$에서 최대가 되는 $t=6$을 구한 뒤 둘레를 계산한다.",
    "decisiveStep": "넓이의 최댓값 $18$이 아니라 그때의 둘레 $2(6+3)=18$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "이차함수의 활용",
      "l4": "직선 위 내접 직사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
      "templateKey": null,
      "why": "분수 기울기 직선 y=-1/2x+6을 도입해 새로운 가로·세로 비율을 설계했다."
    },
    "crossConceptKeys": [
      "CC_LINEAR_GRAPH_RECTANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-1/2 x + 6",
          "내접 직사각형 PQOR"
        ],
        "condition": [
          "넓이 최대"
        ],
        "goal": [
          "직사각형의 둘레"
        ],
        "method": [
          "넓이 이차식 표준형 변형"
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
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "중앙값과 최빈값의 계산",
    "category": "통계",
    "tags": [
      "대푯값",
      "중앙값",
      "최빈값"
    ],
    "content": "15. 다음 $10$개 자료의 중앙값을 $a$, 최빈값을 $b$라 할 때, $a + b$의 값은? (3점)\n[ $8, 12, 10, 15, 10, 13, 11, 10, 14, 16$ ]",
    "choices": [
      "① $20$",
      "② $20.5$",
      "③ $21$",
      "④ $21.5$",
      "⑤ $22$"
    ],
    "answer": "④",
    "solution": "자료를 작은 값부터 순서대로 나열하면\n$$8, 10, 10, 10, 11, 12, 13, 14, 15, 16$$\n자료의 개수가 $10$개(짝수)이므로 중앙값은 가운데 두 값인 $5$번째($11$)와 $6$번째($12$) 값의 평균이다.\n$$a = \\dfrac{11 + 12}{2} = 11.5$$\n가장 많이 나타나는 값은 $10$($3$회)이므로 최빈값 $b = 10$이다.\n따라서 $a + b = 11.5 + 10 = 21.5$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 개 자료의 중앙값과 최빈값을 구해 더하는 문항이다.",
    "level": "하",
    "primaryMethod": "크기순으로 나열해 $5, 6$번째 값의 평균으로 중앙값을 구한다.",
    "decisiveStep": "자료 개수가 $10$개이므로 두 수 $11, 12$의 평균 $11.5$가 중앙값임을 확인하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "중앙값과 최빈값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "홀수 개(9개) 자료를 짝수 개(10개) 자료로 바꾸어 중앙값 평균 계산을 포함시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "10개 자료"
        ],
        "condition": [
          "중앙값 a",
          "최빈값 b"
        ],
        "goal": [
          "a+b"
        ],
        "method": [
          "크기순 정렬 후 평균"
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
    "points": 3.0,
    "score": 3.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "대푯값과 산포도의 뜻과 성질",
    "category": "통계",
    "tags": [
      "대푯값",
      "산포도",
      "개념 판별"
    ],
    "content": "16. 다음 대푯값과 산포도에 관한 설명 중 옳은 것은? (3점)",
    "choices": [
      "① 분산이 클수록 자료는 평균에 고르게 모여 있다.",
      "② 자료에 극단적인 값이 있을 때는 평균이 중앙값보다 대푯값으로 항상 적절하다.",
      "③ 자료의 값 중에서 가장 큰 값이 최빈값이다.",
      "④ 자료를 크기순으로 나열했을 때, 자료 수가 홀수면 가운데 값이, 짝수면 가운데 두 값의 평균이 중앙값이다.",
      "⑤ 편차의 제곱의 평균을 표준편차라고 한다."
    ],
    "answer": "④",
    "solution": "① 분산이 클수록 값들이 평균 주위에서 더 퍼져 있다. ② 극단값이 있으면 평균보다 중앙값이 더 적절할 수 있다. ③ 최빈값은 가장 자주 나오는 값이다. ④ 중앙값은 자료 수가 홀수면 가운데 값, 짝수면 가운데 두 값의 평균이다. ⑤ 편차의 제곱의 평균은 분산이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대푯값과 산포도의 기본 정의 중 옳은 설명을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "최빈값, 분산, 표준편차, 중앙값의 정의를 비교해 참인 문장을 찾는다.",
    "decisiveStep": "분산과 표준편차의 정의 및 산포도 크기의 의미를 정확히 구분하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값과 산포도",
      "l4": "개념 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "옳지 않은 것 고르기에서 옳은 것 고르기로 전환하고 선지 문장을 전면 재구성했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "개념 설명 5개"
        ],
        "condition": [
          "옳은 것 선택"
        ],
        "goal": [
          "참인 진술"
        ],
        "method": [
          "통계 개념 확인"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "평균과 최빈값이 주어진 자료의 분산",
    "category": "통계",
    "tags": [
      "대푯값",
      "산포도",
      "분산"
    ],
    "content": "17. 다음 $6$개 자료의 평균이 $2$이고 유일한 최빈값이 $4$일 때, 이 자료의 분산은? (단, $a$, $b$는 자연수이고 $a < b$이다.) (4점)\n[ $4, -1, b, 2, 0, a$ ]",
    "choices": [
      "① $\\dfrac{10}{3}$",
      "② $\\dfrac{11}{3}$",
      "③ $4$",
      "④ $\\dfrac{13}{3}$",
      "⑤ $\\dfrac{14}{3}$"
    ],
    "answer": "②",
    "solution": "자료 $6$개의 평균이 $2$이므로 자료의 총합은 $6 \\times 2 = 12$이다.\n$$4 + (-1) + b + 2 + 0 + a = 12 \\implies a + b = 7$$\n최빈값이 $4$이고 나머지 수 $4, -1, 2, 0$이 모두 다르므로 $a$와 $b$ 중 적어도 하나는 $4$여야 한다.\n$a, b$는 자연수이고 $a < b$이므로 $b = 4$, $a = 3$이다.\n따라서 $6$개의 자료는 $4, -1, 4, 2, 0, 3$이고, 평균 $2$에 대한 편차는 각각\n$$2, -3, 2, 0, -2, 1$$\n이므로 분산은\n$$\\dfrac{2^2 + (-3)^2 + 2^2 + 0^2 + (-2)^2 + 1^2}{6} = \\dfrac{4 + 9 + 4 + 0 + 4 + 1}{6} = \\dfrac{22}{6} = \\dfrac{11}{3}$$\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균과 최빈값 조건으로 미지수 a, b를 구한 뒤 분산을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "총합 $12$로 $a+b=7$을 구하고 최빈값 $4$와 $a<b$ 조건으로 $a=3, b=4$를 확정한다.",
    "decisiveStep": "$a < b$ 조건에 의해 $(a, b) = (3, 4)$만 가능함을 판단하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "산포도",
      "l4": "평균·최빈값과 분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "자료 수치를 새로 구성하고 분산이 기약분수 11/3이 되도록 설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "6개 자료",
          "평균 2",
          "최빈값 4"
        ],
        "condition": [
          "a < b 자연수"
        ],
        "goal": [
          "분산"
        ],
        "method": [
          "총합·최빈값으로 결정 후 편차 제곱 평균"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "표의 평균과 표준편차 해석",
    "category": "통계",
    "tags": [
      "평균과 표준편차",
      "자료 해석"
    ],
    "content": "18. 다음 표는 학생 수가 각각 $35$명인 $5$개 반의 과학 수행평가 점수의 평균과 표준편차를 나타낸 것이다. <보기>에서 옳은 것을 모두 고른 것은? (4점)\n\n| 반 | 평균(점) | 표준편차(점) |\n| --- | --- | --- |\n| 1반 | 72 | 4.5 |\n| 2반 | 68 | 2.1 |\n| 3반 | 80 | 5.2 |\n| 4반 | 75 | 3.0 |\n| 5반 | 72 | 2.8 |\n\n<보기>\nㄱ. 평균이 가장 높은 반은 $3$반이다.\nㄴ. $1$반의 점수 총합과 $5$반의 점수 총합은 같다.\nㄷ. 성적이 가장 고른 반은 $2$반이다.\nㄹ. $4$반의 분산은 $3$반의 분산보다 크다.\nㅁ. 점수가 가장 높은 학생은 반드시 $3$반에 있다.",
    "choices": [
      "① ㄴ, ㄷ, ㅁ",
      "② ㄱ, ㄷ, ㄹ",
      "③ ㄱ, ㄴ, ㄷ",
      "④ ㄱ, ㄴ",
      "⑤ ㄱ, ㄷ, ㅁ"
    ],
    "answer": "③",
    "solution": "ㄱ. 평균이 $80$점으로 가장 높은 반은 $3$반이다. (참)\nㄴ. $1$반과 $5$반 모두 학생 수가 $35$명이고 평균이 $72$점으로 같으므로 점수 총합도 $35 \\times 72$로 같다. (참)\nㄷ. 표준편차가 $2.1$점으로 가장 작은 $2$반의 성적이 가장 고르다. (참)\nㄹ. $4$반의 표준편차($3.0$)가 $3$반의 표준편차($5.2$)보다 작으므로 분산도 작다. (거짓)\nㅁ. 평균과 표준편차만으로는 개별 최고 점수 학생이 어느 반에 있는지 알 수 없다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 반의 평균과 표준편차를 바탕으로 우수성, 총합, 고른 정도, 분산을 해석하는 문항이다.",
    "level": "중",
    "primaryMethod": "평균으로 우수성과 총합을, 표준편차로 고른 정도와 분산 크기를 판별한다.",
    "decisiveStep": "학생 수가 같고 평균이 같으면 총합도 같음을 확인하고, 최고점 학생 위치는 알 수 없음을 구분하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "자료의 해석",
      "l4": "표의 평균·표준편차 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "과학 수행평가 소재와 총합 일치(ㄴ) 진술을 새롭게 구성했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "5개 반(각 35명) 평균·표준편차"
        ],
        "condition": [
          "옳은 것 모두 고르기"
        ],
        "goal": [
          "참인 보기 조합"
        ],
        "method": [
          "평균·표준편차 해석"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "자료의 대푯값과 산포도 종합 계산",
    "category": "통계",
    "tags": [
      "대푯값",
      "분산",
      "표준편차"
    ],
    "content": "19. 다음은 어느 도서관 $8$곳의 하루 평균 대출 도서 수를 조사한 자료이다. 다음 설명 중 옳지 않은 것은? (4점)\n[ $5, 8, 6, 9, 5, 7, 5, 11$ ]",
    "choices": [
      "① 최빈값은 $5$이다.",
      "② 표준편차는 $\\sqrt{4.25}$이다.",
      "③ 평균은 $7$이다.",
      "④ 중앙값은 $6.5$이다.",
      "⑤ 분산은 $4.5$이다."
    ],
    "answer": "⑤",
    "solution": "자료를 크기순으로 나열하면 $5, 5, 5, 6, 7, 8, 9, 11$이다.\n• 평균: $\\dfrac{5 + 5 + 5 + 6 + 7 + 8 + 9 + 11}{8} = \\dfrac{56}{8} = 7$ (참)\n• 중앙값: $\\dfrac{6 + 7}{2} = 6.5$ (참)\n• 최빈값: $5$ (참)\n• 편차: $-2, -2, -2, -1, 0, 1, 2, 4$이므로 분산은\n$$\\dfrac{(-2)^2 + (-2)^2 + (-2)^2 + (-1)^2 + 0^2 + 1^2 + 2^2 + 4^2}{8} = \\dfrac{34}{8} = 4.25$$\n따라서 분산은 $4.25$이고 표준편차는 $\\sqrt{4.25}$이다.\n그러므로 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8개 자료의 평균, 중앙값, 최빈값, 분산, 표준편차를 모두 계산해 거짓인 선지를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "자료를 정렬해 평균·중앙값·최빈값을 구한 뒤 편차 제곱의 평균으로 분산을 구한다.",
    "decisiveStep": "편차 제곱합 $34$를 $8$로 나눈 값이 $4.5$가 아니라 $4.25$임을 계산하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값과 산포도",
      "l4": "종합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "자료 8개를 새로 설계하고 분산이 소수 4.25가 되도록 구성했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "8개 자료"
        ],
        "condition": [
          "옳지 않은 설명"
        ],
        "goal": [
          "거짓인 선지"
        ],
        "method": [
          "대푯값·산포도 계산"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "변량의 일괄 변화에 따른 평균과 표준편차",
    "category": "통계",
    "tags": [
      "평균",
      "표준편차",
      "변량의 변환"
    ],
    "content": "20. 진수는 $2$회 시험에서 $8$과목 점수의 평균이 $79$점, 표준편차가 $6$점이었다. $1$회 시험에 비해 $2$회 시험에서 $8$과목 점수가 모두 $5$점씩 내려갔다고 할 때, $1$회 시험에서 $8$과목 점수의 평균과 표준편차는? (4점)",
    "choices": [
      "① 평균 : $84$점, 표준편차 : $6$점",
      "② 평균 : $74$점, 표준편차 : $6$점",
      "③ 평균 : $84$점, 표준편차 : $1$점",
      "④ 평균 : $74$점, 표준편차 : $1$점",
      "⑤ 평균 : $84$점, 표준편차 : $11$점"
    ],
    "answer": "①",
    "solution": "$2$회 시험 점수가 $1$회 시험 점수보다 모두 $5$점씩 낮으므로 $1$회 시험 점수는 $2$회 시험 점수보다 모두 $5$점씩 높다.\n모든 변량에 같은 수 $5$를 더하면 평균도 $5$만큼 커지므로 $1$회 시험의 평균은 $79 + 5 = 84$점이다.\n한편 모든 변량에 같은 수를 더하거나 빼도 각 변량과 평균의 차(편차)는 변하지 않으므로 표준편차는 그대로 $6$점이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2회 시험 결과로부터 일괄 변화 전 1회 시험의 평균과 표준편차를 역추적하는 문항이다.",
    "level": "하",
    "primaryMethod": "$1$회 시험 평균은 $79+5$, 표준편차는 변하지 않고 그대로 $6$점임을 적용한다.",
    "decisiveStep": "모든 점수가 같이 이동해도 편차가 불변이므로 표준편차가 그대로임을 판단하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "산포도",
      "l4": "변량 일괄 변화"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "1회에서 2회를 구하던 방향을 2회에서 1회를 역추적하는 방향으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "2회 평균 79, 표준편차 6",
          "모두 5점 하락"
        ],
        "condition": [],
        "goal": [
          "1회 평균과 표준편차"
        ],
        "method": [
          "평균 +5, 표준편차 불변"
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
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "평균, 중앙값, 분산이 주어진 세 자연수 추론",
    "category": "통계",
    "tags": [
      "평균",
      "중앙값",
      "분산"
    ],
    "content": "21. 어떤 세 자연수의 평균이 $7$, 중앙값이 $7$, 분산이 $\\dfrac{32}{3}$이다. 이때 세 자연수 중 가장 큰 수와 가장 작은 수의 곱은? (5점)",
    "choices": [
      "① $24$",
      "② $28$",
      "③ $33$",
      "④ $36$",
      "⑤ $40$"
    ],
    "answer": "③",
    "solution": "세 자연수를 크기순으로 $a \\le b \\le c$라 하자. 중앙값이 $7$이므로 $b = 7$이다.\n평균이 $7$이므로 $a + 7 + c = 21 \\implies a + c = 14$이다.\n따라서 $a = 7 - d$, $c = 7 + d$($d \\ge 0$인 정수)로 놓을 수 있다.\n세 수의 평균이 $7$일 때 편차는 $-d, 0, d$이고 분산이 $\\dfrac{32}{3}$이므로\n$$\\dfrac{(-d)^2 + 0^2 + d^2}{3} = \\dfrac{32}{3} \\implies 2d^2 = 32 \\implies d^2 = 16 \\implies d = 4$$\n따라서 세 자연수는 $3, 7, 11$이므로 가장 큰 수와 가장 작은 수의 곱은 $3 \\times 11 = 33$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 자연수의 평균과 중앙값으로 대칭 구조를 세우고 분산 조건으로 세 수를 구해 곱을 계산하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "세 수를 $7-d, 7, 7+d$로 놓고 분산 $\\frac{2d^2}{3} = \\frac{32}{3}$에서 $d=4$를 구한다.",
    "decisiveStep": "평균과 중앙값이 같으므로 가장 작은 수와 큰 수의 편차 절댓값이 같음을 이용하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값과 산포도",
      "l4": "통계량으로 자료 추론"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평균·중앙값을 7로 바꾸고 목표를 차에서 곱(3x11=33)으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          "세 자연수",
          "평균 7, 중앙값 7, 분산 32/3"
        ],
        "condition": [],
        "goal": [
          "최댓값 × 최솟값"
        ],
        "method": [
          "편차 대칭 설정 후 분산 방정식"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형에서 표준형 변형과 평행이동량",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "서술형"
    ],
    "content": "22. 서술형 1. 이차함수 $y = -3x^2 - 18x - 20$의 그래프는 $y = -3x^2$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 그래프이다. $p$, $q$의 값을 구하시오. (식의 변형 과정을 상세하게 서술하시오.) (4점)",
    "choices": [],
    "answer": "$p = -3$, $q = 7$",
    "solution": "주어진 이차함수를 표준형으로 변형하면\n$$y = -3(x^2 + 6x) - 20 = -3(x^2 + 6x + 9 - 9) - 20 = -3(x + 3)^2 + 27 - 20 = -3(x + 3)^2 + 7$$\n이 식은 $y = -3x^2$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $7$만큼 평행이동한 것이므로 $p = -3$, $q = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수의 일반형 이차함수를 표준형으로 변형해 평행이동량 p, q를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$-3$으로 묶어 완전제곱식으로 변형한 뒤 $y=-3(x-p)^2+q$와 비교한다.",
    "decisiveStep": "$(x+3)^2 = \\{x - (-3)\\}^2$에서 $p = -3$임을 정확히 적는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "평행이동량 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음수 계수(-3)와 음의 x축 이동량(p=-3)으로 부호 실수를 변별하도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          "y=-3x^2-18x-20",
          "y=-3x^2"
        ],
        "condition": [
          "x축 p, y축 q 이동"
        ],
        "goal": [
          "p, q의 값"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
    "score": 5.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "미지수가 포함된 이차함수의 최댓값과 최솟값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값과 최솟값",
      "서술형"
    ],
    "content": "23. 서술형 2. 이차함수 $y = -2x^2 + 4kx - 8k$의 최댓값을 $m$이라 할 때, 다음 물음에 답하시오. (5점)\n(1) $m$을 $k$에 관한 식으로 나타내시오. (3점)\n(2) $m$의 최솟값을 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $m = 2k^2 - 8k$ / (2) $-8$",
    "solution": "(1) 주어진 이차함수를 표준형으로 변형하면\n$$y = -2(x^2 - 2kx + k^2 - k^2) - 8k = -2(x - k)^2 + 2k^2 - 8k$$\n위로 볼록하므로 최댓값은 $m = 2k^2 - 8k$이다.\n(2) $m = 2k^2 - 8k$를 $k$에 대하여 표준형으로 변형하면\n$$m = 2(k^2 - 4k + 4 - 4) = 2(k - 2)^2 - 8$$\n따라서 $m$의 최솟값은 $k = 2$일 때 $-8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 최댓값 m을 k의 식으로 나타낸 뒤 그 식의 최솟값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$-2$로 묶어 최댓값 $m=2k^2-8k$를 구하고 다시 $k$에 대한 표준형으로 변형한다.",
    "decisiveStep": "이차함수의 최댓값의 최솟값을 2단계 표준형 변형으로 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "최댓값과 최솟값",
      "l4": "최댓값의 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최솟값의 최댓값에서 최댓값의 최솟값으로 방향을 반전했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          "y=-2x^2+4kx-8k"
        ],
        "condition": [
          "최댓값 m"
        ],
        "goal": [
          "m의 식, m의 최솟값"
        ],
        "method": [
          "이중 표준형 변형"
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
    "points": 5.0,
    "solutionImage": "assets/images/16_창포중_1학기_기말_중3_유사2/q24-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "원점 O와 x축 위 수선의 발 H, 포물선의 꼭짓점 A를 이은 직각삼각형을 색칠했다.",
    "solutionImageCaption": "OH는 x축 위에 있고 AH는 x축과 수직입니다.",
    "score": 5.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 좌표축이 이루는 직각삼각형 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "삼각형 넓이",
      "서술형"
    ],
    "content": "24. 서술형 3. 이차함수 $y = 3(x - p)^2 - p - 2$의 그래프에서 꼭짓점을 $\\mathrm{A}$라 하고, 점 $\\mathrm{A}$에서 $x$축에 내린 수선의 발을 $\\mathrm{H}$라 하자. $\\triangle\\mathrm{OHA}$의 넓이가 $12$일 때, 다음 물음에 답하시오. (단, 점 $\\mathrm{A}$는 제$4$사분면 위의 점이고, $\\mathrm{O}$는 원점이다.) (5점)\n(1) $p$를 사용하여 $\\overline{\\mathrm{OH}}$와 $\\overline{\\mathrm{AH}}$의 길이를 각각 나타내시오. (2점)\n(2) $\\triangle\\mathrm{OHA}$의 넓이를 이용하여 꼭짓점 $\\mathrm{A}$의 좌표를 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $\\overline{\\mathrm{OH}} = p$, $\\overline{\\mathrm{AH}} = p + 2$ / (2) $(4, -6)$",
    "solution": "(1) 꼭짓점 $\\mathrm{A}$의 좌표는 $(p,\\ -p - 2)$이고 제$4$사분면 위의 점이므로 $p > 0$, $-p - 2 < 0$이다.\n따라서 $\\overline{\\mathrm{OH}} = p$, $\\overline{\\mathrm{AH}} = -(-p - 2) = p + 2$이다.\n(2) $\\triangle\\mathrm{OHA}$의 넓이가 $12$이므로\n$$\\dfrac{1}{2} p(p + 2) = 12 \\implies p^2 + 2p - 24 = 0 \\implies (p + 6)(p - 4) = 0$$\n$p > 0$이므로 $p = 4$이다.\n따라서 꼭짓점 $\\mathrm{A}$의 좌표는 $(4,\\ -4 - 2) = (4, -6)$이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -1,
        8
      ],
      "yRange": [
        -8,
        4
      ],
      "curves": [
        {
          "expr": "3*(x-4)^2 - 6",
          "label": ""
        }
      ],
      "points": [
        [
          4,
          -6,
          "A"
        ],
        [
          4,
          0,
          "H"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면 위 꼭짓점의 좌표로 두 변의 길이를 나타내고 넓이 이차방정식을 풀어 좌표를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "제4사분면 조건으로 $\\overline{\\mathrm{AH}} = p+2$임을 구하고 넓이 식 $\\frac{1}{2}p(p+2)=12$를 푼다.",
    "decisiveStep": "꼭짓점 $y$좌표가 음수이므로 선분 길이 $\\overline{\\mathrm{AH}}$에 부호를 반전해 $p+2$로 쓰는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "꼭짓점과 도형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점 사분면을 제1사분면에서 제4사분면으로 옮겨 선분 길이 부호 처리를 확인하도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          "y=3(x-p)^2-p-2",
          "넓이 12"
        ],
        "condition": [
          "A는 제4사분면"
        ],
        "goal": [
          "OH, AH 길이 및 A 좌표"
        ],
        "method": [
          "선분 길이 표현 및 이차방정식"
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
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "두 자료의 평균·표준편차 계산과 분포 비교",
    "category": "통계",
    "tags": [
      "평균",
      "표준편차",
      "서술형"
    ],
    "content": "25. 서술형 4. 다음은 수연이와 도현이가 $5$회에 걸쳐 받은 줄넘기 수행평가 점수를 조사한 것이다. 다음 물음에 답하시오. (6점)\n• 수연: $7$점, $9$점, $8$점, $8$점, $8$점\n• 도현: $5$점, $11$점, $8$점, $9$점, $7$점\n(1) 두 학생이 받은 점수의 평균과 표준편차를 각각 구하시오. (과정 서술) (4점)\n(2) 두 학생 중에서 점수를 더 고르게 받은 학생을 찾고, 그 이유를 쓰시오. (2점)",
    "choices": [],
    "answer": "(1) 수연: 평균 $8$점, 표준편차 $\\dfrac{\\sqrt{10}}{5}$점 / 도현: 평균 $8$점, 표준편차 $2$점 / (2) 수연, 수연이의 표준편차가 도현이보다 더 작기 때문이다.",
    "solution": "(1) 수연이의 평균은 $\\dfrac{7 + 9 + 8 + 8 + 8}{5} = 8$(점)이고, 편차는 $-1, 1, 0, 0, 0$이다.\n분산은 $\\dfrac{(-1)^2 + 1^2 + 0^2 + 0^2 + 0^2}{5} = \\dfrac{2}{5}$이므로 표준편차는 $\\sqrt{\\dfrac{2}{5}} = \\dfrac{\\sqrt{10}}{5}$(점)이다.\n도현이의 평균은 $\\dfrac{5 + 11 + 8 + 9 + 7}{5} = 8$(점)이고, 편차는 $-3, 3, 0, 1, -1$이다.\n분산은 $\\dfrac{(-3)^2 + 3^2 + 0^2 + 1^2 + (-1)^2}{5} = \\dfrac{20}{5} = 4$이므로 표준편차는 $\\sqrt{4} = 2$(점)이다.\n(2) 더 고르게 받은 학생은 수연이이다. 두 학생의 평균은 같지만 수연이의 표준편차($\\dfrac{\\sqrt{10}}{5}$점)가 도현이의 표준편차($2$점)보다 작기 때문이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5회 점수의 평균과 표준편차를 각각 계산해 어느 학생의 성적이 더 고른지 판단하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "두 학생의 평균을 구하고 편차 제곱의 평균의 양의 제곱근으로 표준편차를 구해 비교한다.",
    "decisiveStep": "표준편차가 작을수록 평균 주위에 고르게 분포함을 근거로 서술하는 단계",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "산포도",
      "l4": "표준편차 계산과 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "4회 점수를 5회 점수로 확장하고 새로운 수치로 유리화가 포함되도록 설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_CP_1F_U2_25",
      "format": "서술형",
      "slots": {
        "given": [
          "수연 5회 점수",
          "도현 5회 점수"
        ],
        "condition": [],
        "goal": [
          "평균·표준편차 및 고른 학생"
        ],
        "method": [
          "평균·분산·표준편차 계산"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
