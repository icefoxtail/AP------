window.examTitle = "16_오성중_1학기_기말_중3_유사2";
window.examDisplayTitle = "16_오성중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "16_오성중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/16_오성중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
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
    "points": 4.3,
    "score": 4.3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATION",
    "conceptClusterKey": "제곱근의 성질과 사칙연산 혼합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "사칙연산"
    ],
    "content": "1. $(-\\sqrt{6})^2 - \\sqrt{(-5)^2} \\times \\sqrt{12} \\div \\sqrt{3}$의 값은? [4.3점]",
    "choices": [
      "① $16$",
      "② $2$",
      "③ $-2$",
      "④ $-3$",
      "⑤ $-4$"
    ],
    "answer": "⑤",
    "solution": "$(-\\sqrt{6})^2 = 6$, $\\sqrt{(-5)^2} = |-5| = 5$, $\\sqrt{12} \\div \\sqrt{3} = \\sqrt{\\dfrac{12}{3}} = \\sqrt{4} = 2$이므로\n$$6 - 5 \\times 2 = 6 - 10 = -4$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 성질과 곱셈·나눗셈을 사칙연산 순서에 맞게 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱과 제곱근을 각각 정리한 뒤 곱셈·나눗셈을 뺄셈보다 먼저 계산한다.",
    "decisiveStep": "$\\sqrt{(-5)^2}=5$로 양수로 꺼내고 $5\\times 2$를 먼저 계산하는 단계",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호의 곱셈과 나눗셈",
      "l4": "혼합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
      "templateKey": null,
      "why": "연산 순서를 바꾸고 (-sqrt(6))^2 항을 도입해 부호 실수를 변별한다."
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "제곱근 혼합식"
        ],
        "condition": [],
        "goal": [
          "식의 값"
        ],
        "method": [
          "제곱근 성질 및 연산 순서"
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
    "points": 4.3,
    "score": 4.3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해를 이용한 두 수의 합 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "식의 값"
    ],
    "content": "2. $a - b = 4$이고 $a(a - 3) - b(b + 3) = 16$일 때, $a + b$의 값은? [4.3점]",
    "choices": [
      "① $4$",
      "② $8$",
      "③ $16$",
      "④ $20$",
      "⑤ $24$"
    ],
    "answer": "③",
    "solution": "주어진 식의 좌변을 전개하여 인수분해하면\n$$a(a - 3) - b(b + 3) = a^2 - 3a - b^2 - 3b = (a^2 - b^2) - 3(a + b)$$\n$$= (a + b)(a - b) - 3(a + b) = (a + b)(a - b - 3)$$\n여기에 $a - b = 4$를 대입하면\n$$(a + b)(4 - 3) = 16 \\implies a + b = 16$$\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 전개해 합차 공식과 공통인수 (a+b)로 인수분해한 뒤 주어진 a-b를 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "좌변을 $(a+b)(a-b-3)$으로 인수분해한 뒤 $a-b=4$를 대입한다.",
    "decisiveStep": "$(a^2-b^2)-3(a+b)$에서 공통인수 $(a+b)$를 묶어내는 단계",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "인수분해를 이용한 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "주어진 값과 구하는 값(a-b와 a+b)의 역할을 맞바꾸었다."
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "a-b=4",
          "a(a-3)-b(b+3)=16"
        ],
        "condition": [],
        "goal": [
          "a+b"
        ],
        "method": [
          "전개 후 인수분해"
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
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "실수의 대소 관계 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의 대소 관계",
      "무리수"
    ],
    "content": "3. 다음 두 실수의 대소 관계가 옳지 않은 것은? [4.5점]",
    "choices": [
      "① $-\\sqrt{20} + 1 < -\\sqrt{5}$",
      "② $(\\sqrt{5} - \\sqrt{3})^2 < 2$",
      "③ $\\sqrt{8} + \\sqrt{6} < \\sqrt{32} + \\sqrt{3}$",
      "④ $-1 - 3\\sqrt{6} > -1 - 4\\sqrt{3}$",
      "⑤ $3 + \\sqrt{11} < \\sqrt{44} + 1$"
    ],
    "answer": "④",
    "solution": "각 부등식의 양변의 차를 구하거나 근호 안의 수를 비교하면 다음과 같다.\n• ①의 부등식은 양변에 $-1$을 곱하면 $\\sqrt{20} - 1 > \\sqrt{5}$와 같다. $\\sqrt{20} - 1 - \\sqrt{5} = 2\\sqrt{5} - 1 - \\sqrt{5} = \\sqrt{5} - 1 > 0$ (참)\n• $(\\sqrt{5} - \\sqrt{3})^2 = 8 - 2\\sqrt{15} = 8 - \\sqrt{60} < 8 - \\sqrt{49} = 1 < 2$ (참)\n• $(3 + \\sqrt{11}) - (\\sqrt{44} + 1) = 3 + \\sqrt{11} - (2\\sqrt{11} + 1) = 2 - \\sqrt{11} = \\sqrt{4} - \\sqrt{11} < 0$ (참)\n• $3\\sqrt{6} = \\sqrt{54} > \\sqrt{48} = 4\\sqrt{3}$이므로 $-3\\sqrt{6} < -4\\sqrt{3}$, 즉 $-1 - 3\\sqrt{6} < -1 - 4\\sqrt{3}$이다. (거짓)\n• $\\sqrt{8} + \\sqrt{6} = 2\\sqrt{2} + \\sqrt{6}$, $\\sqrt{32} + \\sqrt{3} = 4\\sqrt{2} + \\sqrt{3}$에서 $(\\sqrt{6} - \\sqrt{3}) - 2\\sqrt{2} < 0$이다. 실제로 $(\\sqrt{6} - \\sqrt{3})^2 = 9 - 2\\sqrt{18} < 1 < 8 = (2\\sqrt{2})^2$이므로 참이다.\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수가 포함된 다섯 개의 부등식 중 거짓인 것을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "근호 밖의 수를 근호 안으로 넣어 제곱근의 크기를 비교한다.",
    "decisiveStep": "$3\\sqrt{6} > 4\\sqrt{3}$에 음수 부호를 붙일 때 부등호 방향이 반대로 바뀜을 판별하는 단계",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "옳은 것 고르기에서 옳지 않은 것 고르기로 발문 조건을 반전했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "부등식 5개"
        ],
        "condition": [
          "옳지 않은 것"
        ],
        "goal": [
          "거짓인 부등식"
        ],
        "method": [
          "차 계산 및 제곱근 크기 비교"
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
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATION",
    "conceptClusterKey": "정사각형 중점 연결의 규칙성과 제곱근",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "도형 규칙성"
    ],
    "content": "4. 정사각형 모양의 색종이를 각 변의 중점을 연결한 선분을 자르는 선으로 하여 작은 정사각형을 만드는 과정을 반복한다. 처음 정사각형은 0단계이고, 중점을 한 번 연결할 때마다 단계가 하나씩 올라간다. 처음 정사각형의 넓이가 $6$일 때, [5단계]에서 만들어지는 정사각형의 한 변의 길이는? [4.4점]",
    "choices": [
      "① $\\dfrac{\\sqrt{3}}{4}$",
      "② $\\dfrac{\\sqrt{2}}{4}$",
      "③ $\\dfrac{\\sqrt{6}}{8}$",
      "④ $\\dfrac{\\sqrt{3}}{8}$",
      "⑤ $\\dfrac{3}{16}$"
    ],
    "answer": "①",
    "solution": "정사각형의 네 변의 중점을 연결하여 만든 작은 정사각형의 넓이는 원래 정사각형 넓이의 $\\dfrac{1}{2}$이다.\n처음 넓이가 $6$이므로 각 단계의 넓이는 다음과 같다.\n• [1단계]: $6 \\times \\dfrac{1}{2} = 3$\n• [2단계]: $3 \\times \\dfrac{1}{2} = \\dfrac{3}{2}$\n• [3단계]: $\\dfrac{3}{4}$, [4단계]: $\\dfrac{3}{8}$, [5단계]: $\\dfrac{3}{16}$\n따라서 [5단계]에서 만들어지는 정사각형의 한 변의 길이는 $\\sqrt{\\dfrac{3}{16}} = \\dfrac{\\sqrt{3}}{4}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "정사각형의 각 변의 중점을 연결하여 단계별로 내접 정사각형을 만드는 도형 전개도 작도 엔진 연동 대기",
      "diagramType": "nested_midpoint_squares",
      "elements": [
        "초기 정사각형",
        "중점 연결 내접 정사각형 1~3단계"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매 단계 넓이가 절반이 되는 규칙을 이용해 5단계 정사각형의 한 변의 길이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "넓이가 매 단계 $\\frac{1}{2}$배가 됨을 이용해 [5단계] 넓이 $\\frac{3}{16}$에 제곱근을 취한다.",
    "decisiveStep": "[5단계]의 넓이 $\\frac{3}{16}$에서 한 변의 길이 $\\sqrt{\\frac{3}{16}} = \\frac{\\sqrt{3}}{4}$을 구하는 단계",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근의 뜻",
      "l4": "도형과 제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "처음 넓이를 6으로, 목표 단계를 [5단계]로 확장했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "처음 넓이 6",
          "중점 연결 자르기"
        ],
        "condition": [
          "[5단계]"
        ],
        "goal": [
          "한 변의 길이"
        ],
        "method": [
          "넓이 1/2배 규칙 및 제곱근"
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
    "points": 4.2,
    "score": 4.2,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "수의 계산에 알맞은 인수분해 공식 선택",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "수의 계산"
    ],
    "content": "5. 다음 <보기> 중 $103.5^2 - 96.5^2$을 계산할 때 가장 알맞은 인수분해 공식은? (단, $a \\ne b$) [4.2점]\n\n<보기>\nㄱ. $a^2 + 2ab + b^2 = (a + b)^2$\nㄴ. $a^2 - 2ab + b^2 = (a - b)^2$\nㄷ. $a^2 - b^2 = (a + b)(a - b)$\nㄹ. $x^2 + (a + b)x + ab = (x + a)(x + b)$\nㅁ. $acx^2 + (ad + bc)x + bd = (ax + b)(cx + d)$",
    "choices": [
      "① ㄴ",
      "② ㄷ",
      "③ ㅁ",
      "④ ㄱ",
      "⑤ ㄹ"
    ],
    "answer": "②",
    "solution": "$103.5^2 - 96.5^2$은 두 수의 제곱의 차 꼴이므로 $a = 103.5$, $b = 96.5$로 놓으면\n$$a^2 - b^2 = (a + b)(a - b) = (103.5 + 96.5)(103.5 - 96.5) = 200 \\times 7 = 1400$$\n과 같이 합차 공식을 이용하는 것이 가장 알맞다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 수의 제곱의 차 식에 알맞은 합차 공식을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 항의 제곱의 차 형태임을 파악해 합차 공식 ㄷ을 선택한다.",
    "decisiveStep": "$103.5^2 - 96.5^2$이 $a^2 - b^2$ 꼴임을 확인하는 단계",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산과 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "완전제곱식(ㄱ, ㄴ)에서 합차 공식(ㄷ)을 사용하는 수 계산으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "103.5^2 - 96.5^2",
          "공식 5개"
        ],
        "condition": [
          "가장 알맞은 공식"
        ],
        "goal": [
          "합차 공식 선택"
        ],
        "method": [
          "식 구조 매칭"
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
    "points": 4.7,
    "score": 4.7,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT",
    "conceptClusterKey": "제곱수 조건을 만족하는 자연수 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근",
      "제곱수 조건"
    ],
    "content": "6. 자연수 $k$에 대하여 두 정사각형의 넓이가 각각 $61 - k$, $3k$이고 각 변의 길이는 모두 자연수라고 한다. 두 정사각형의 넓이의 합은? [4.7점]",
    "choices": [
      "① $85$",
      "② $91$",
      "③ $97$",
      "④ $103$",
      "⑤ $109$"
    ],
    "answer": "①",
    "solution": "두 정사각형의 한 변의 길이 $\\sqrt{61 - k}$와 $\\sqrt{3k}$가 모두 자연수이므로 $61 - k$와 $3k$는 모두 자연수의 제곱수여야 한다.\n$3k$가 제곱수가 되려면 $k = 3m^2$($m$은 자연수) 꼴이어야 하고, $61 - k > 0$이므로 가능한 $k$는 $3, 12, 27, 48$이다.\n• $k = 3$: $61 - 3 = 58$ (제곱수 아님)\n• $k = 12$: $61 - 12 = 49 = 7^2$, $3k = 36 = 6^2$ (모두 제곱수)\n• $k = 27$: $61 - 27 = 34$ (제곱수 아님)\n• $k = 48$: $61 - 48 = 13$ (제곱수 아님)\n따라서 $k = 12$이고, 두 정사각형의 넓이는 $49$와 $36$이므로 넓이의 합은 $49 + 36 = 85$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수 61-k와 3k가 동시에 자연수의 제곱수가 되도록 하는 k를 구해 넓이의 합을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$3k$가 제곱수인 후보 $k=3m^2$을 차례로 대입해 $61-k$도 제곱수가 되는 $k=12$를 찾는다.",
    "decisiveStep": "$k=12$일 때 두 넓이 $49$와 $36$이 모두 자연수의 제곱수임을 확인하는 단계",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근의 성질",
      "l4": "자연수가 될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "넓이 식을 61-k, 3k로 바꾸고 목표를 넓이의 차에서 넓이의 합으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "넓이 61-k, 3k"
        ],
        "condition": [
          "한 변의 길이 모두 자연수",
          "k는 자연수"
        ],
        "goal": [
          "두 정사각형 넓이의 합"
        ],
        "method": [
          "제곱수 후보 대입"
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
    "points": 4.7,
    "score": 4.7,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "연속한 배수의 제곱의 합 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "수 활용"
    ],
    "content": "7. 두 개의 연속한 $5$의 배수(자연수) 각각의 제곱의 합이 $625$일 때, 두 수의 합은? [4.7점]",
    "choices": [
      "① $50$",
      "② $45$",
      "③ $40$",
      "④ $35$",
      "⑤ $30$"
    ],
    "answer": "④",
    "solution": "연속한 두 $5$의 배수인 자연수를 $5n$, $5(n + 1)$($n$은 자연수)이라 하면\n$$(5n)^2 + \\{5(n + 1)\\}^2 = 625$$\n$$25n^2 + 25(n^2 + 2n + 1) = 625$$\n양변을 $25$로 나누면\n$$2n^2 + 2n + 1 = 25 \\implies 2n^2 + 2n - 24 = 0$$\n$$n^2 + n - 12 = 0 \\implies (n + 4)(n - 3) = 0$$\n$n$은 자연수이므로 $n = 3$이다.\n따라서 두 수는 $15$와 $20$이고, 두 수의 합은 $15 + 20 = 35$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속한 두 5의 배수를 미지수로 놓고 이차방정식을 풀어 두 수의 합을 구하는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "두 수를 $5n, 5(n+1)$로 놓고 양변을 $25$로 나누어 이차방정식을 푼다.",
    "decisiveStep": "자연수 조건으로 $n=3$을 택해 두 수 $15, 20$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수 활용",
      "l4": "배수의 제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "연속한 5의 배수로 바꾸고 구하는 값을 제곱의 차에서 두 수의 합으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "연속한 두 5의 배수",
          "제곱의 합 625"
        ],
        "condition": [
          "자연수"
        ],
        "goal": [
          "두 수의 합"
        ],
        "method": [
          "이차방정식 세우기 및 인수분해"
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
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제한된 범위에서의 이차방정식 해",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "인수분해",
      "해의 범위"
    ],
    "content": "8. $x$가 $-2$ 이상 $5$ 이하의 정수일 때, 이차방정식 $x^2 - 4(x - 1) - 7 = 9$를 만족시키는 $x$의 값은? [4.5점]",
    "choices": [
      "① $6$",
      "② $5$",
      "③ $2$",
      "④ $-1$",
      "⑤ $-2$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하고 우변의 $9$를 이항하여 정리하면\n$$x^2 - 4x + 4 - 7 - 9 = 0 \\implies x^2 - 4x - 12 = 0$$\n인수분해하면 $(x - 6)(x + 2) = 0$이므로\n$$x = 6 \\text{ 또는 } x = -2$$\n이 중 $-2 \\le x \\le 5$인 정수는 $x = -2$뿐이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 정리해 두 근을 구한 뒤 주어진 정수 범위 내의 해만 선택하는 문항이다.",
    "level": "하",
    "primaryMethod": "식을 $x^2-4x-12=0$으로 정리해 인수분해한 뒤 범위 $-2 \\le x \\le 5$에 속하는 근을 택한다.",
    "decisiveStep": "두 근 $6, -2$ 중 경계값 $-2$는 포함되고 $6$은 제외됨을 판별하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "범위 내의 해 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "방정식과 정수 범위 경계를 새롭게 설계해 경계값 포함 여부를 확인하도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2-4(x-1)-7=9"
        ],
        "condition": [
          "-2 <= x <= 5인 정수"
        ],
        "goal": [
          "만족하는 x"
        ],
        "method": [
          "전개 후 인수분해"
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
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 공통근과 나머지 근",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "공통근"
    ],
    "content": "9. 두 이차방정식 $x^2 - x - 6 = 0$과 $(3x - 1)(x + 2) = (x + 2)(x + 4)$의 공통인 근을 $a$, 나머지 두 근을 각각 $b$, $c$($b < c$)라 할 때, $a^2 + 2b - c$의 값은? [4.5점]",
    "choices": [
      "① $2$",
      "② $4$",
      "③ $6$",
      "④ $8$",
      "⑤ $10$"
    ],
    "answer": "③",
    "solution": "첫 번째 방정식 $x^2 - x - 6 = 0$을 인수분해하면 $(x - 3)(x + 2) = 0$이므로 $x = -2$ 또는 $x = 3$이다.\n두 번째 방정식은 모든 항을 좌변으로 이항하여 공통인수 $(x + 2)$로 묶으면\n$$(x + 2)\\{(3x - 1) - (x + 4)\\} = 0 \\implies (x + 2)(2x - 5) = 0$$\n이므로 $x = -2$ 또는 $x = \\dfrac{5}{2}$이다.\n따라서 공통인 근은 $a = -2$이고, 나머지 두 근은 $b < c$이므로 $b = \\dfrac{5}{2}$, $c = 3$이다.\n그러므로\n$$a^2 + 2b - c = (-2)^2 + 2 \\times \\dfrac{5}{2} - 3 = 4 + 5 - 3 = 6$$\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식을 각각 풀어 공통근과 나머지 두 근의 대소를 결정한 뒤 식의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 방정식의 근을 각각 구해 공통근 $a=-2$와 $b=\\frac{5}{2}, c=3$을 찾는다.",
    "decisiveStep": "두 번째 식을 전개하지 않고 공통인수 $(x+2)$로 묶어 빠르게 근을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "두 방정식의 공통근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "공통근이 음수(-2)가 되도록 방정식을 재구성하고 구하는 식을 a^2+2b-c로 바꿨다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "이차방정식 2개"
        ],
        "condition": [
          "공통근 a",
          "나머지 b < c"
        ],
        "goal": [
          "a^2+2b-c"
        ],
        "method": [
          "각 방정식 풀이 후 대입"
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
    "points": 4.7,
    "score": 4.7,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근의 비가 주어진 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "두 근의 비"
    ],
    "content": "10. 이차방정식 $x^2 - (6 - m)x - 6m = 0$의 두 근의 비가 $2 : 3$일 때, 상수 $m$의 값 중 작은 수가 속하는 범위는? [4.7점]",
    "choices": [
      "① $-11 < m < -7$",
      "② $-6 < m < -2$",
      "③ $7 < m < 11$",
      "④ $-15 < m < -12$",
      "⑤ $1 < m < 5$"
    ],
    "answer": "①",
    "solution": "주어진 이차방정식의 좌변을 인수분해하면\n$$(x - 6)(x + m) = 0 \\implies x = 6 \\text{ 또는 } x = -m$$\n두 근의 비가 $2 : 3$이므로 두 가지 경우가 가능하다.\n• $6 : (-m) = 2 : 3$일 때: $-2m = 18 \\implies m = -9$\n• $(-m) : 6 = 2 : 3$일 때: $-3m = 12 \\implies m = -4$\n따라서 가능한 $m$의 값 중 작은 수는 $-9$이고, $-11 < -9 < -7$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 근 6과 -m을 구한 뒤 두 근의 비가 2:3인 두 경우를 모두 풀어 작은 값을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-6)(x+m)=0$의 두 근에 $2:3$ 비례식을 두 순서로 적용해 $m=-9, -4$를 구한다.",
    "decisiveStep": "$6:(-m)=2:3$과 $(-m):6=2:3$ 두 경우를 모두 따져 작은 수 $-9$를 택하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "인수분해를 이용한 풀이",
      "l4": "두 근의 비 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근의 비를 2:3으로 바꾸고 작은 수 m의 범위를 묻도록 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2-(6-m)x-6m=0"
        ],
        "condition": [
          "두 근의 비 2:3"
        ],
        "goal": [
          "m 중 작은 수의 범위"
        ],
        "method": [
          "인수분해 후 비례식"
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
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주사위 눈과 이차방정식의 중근 확률",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "확률"
    ],
    "content": "11. 서로 다른 두 개의 주사위를 동시에 던져서 나온 눈의 수를 각각 $a$, $b$라 할 때, 이차방정식 $x^2 - 2ax + 2a + 3b = 0$이 중근을 가질 확률은? [4.4점]",
    "choices": [
      "① $\\dfrac{1}{36}$",
      "② $\\dfrac{1}{18}$",
      "③ $\\dfrac{1}{12}$",
      "④ $\\dfrac{1}{9}$",
      "⑤ $\\dfrac{1}{6}$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2 - 2ax + 2a + 3b = 0$이 중근을 가지려면 좌변이 완전제곱식 $(x - a)^2$이 되어야 하므로\n$$2a + 3b = a^2 \\implies a(a - 2) = 3b$$\n주사위의 눈 $a, b \\in \\{1, 2, 3, 4, 5, 6\\}$에 대하여 $a$를 차례로 대입하면\n• $a = 1$: $-1 = 3b$ (불가능)\n• $a = 2$: $0 = 3b$ (불가능)\n• $a = 3$: $3 = 3b \\implies b = 1$ (가능)\n• $a = 4$: $8 = 3b$ (불가능)\n• $a = 5$: $15 = 3b \\implies b = 5$ (가능)\n• $a = 6$: $24 = 3b \\implies b = 8$ (주사위 눈 범위 초과)\n따라서 만족하는 순서쌍 $(a, b)$는 $(3, 1)$, $(5, 5)$의 $2$가지이므로 구하는 확률은 $\\dfrac{2}{36} = \\dfrac{1}{18}$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건에서 부정방정식 a(a-2)=3b를 얻고 주사위 눈 범위 내의 순서쌍 개수로 확률을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식 조건 $a^2 = 2a+3b$에 $a=1\\sim 6$을 대입해 가능한 $b$를 찾는다.",
    "decisiveStep": "$a=6$일 때 $b=8$이 되어 주사위 눈의 범위를 벗어남을 제외하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근과 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차항 부호와 상수항 계수를 바꾸어 새로운 순서쌍 (3,1), (5,5)를 찾게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "주사위 두 개 눈 a, b",
          "x^2-2ax+2a+3b=0"
        ],
        "condition": [
          "중근 가질 조건"
        ],
        "goal": [
          "확률"
        ],
        "method": [
          "완전제곱식 조건 후 경우의 수"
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
    "points": 4.4,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축의 방정식과 지나는 점이 주어진 이차함수",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축의 방정식"
    ],
    "content": "12. 이차함수 $y = a(x - p)^2$의 그래프는 축이 직선 $x = -4$이고, 점 $(-2, 2)$를 지난다. 이때 $a + p$의 값은? (단, $a$, $p$는 상수) [4.4점]",
    "choices": [
      "① $-\\dfrac{7}{2}$",
      "② $-3$",
      "③ $0$",
      "④ $\\dfrac{7}{2}$",
      "⑤ $\\dfrac{9}{2}$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = a(x - p)^2$의 그래프의 축의 방정식은 $x = p$이므로 $p = -4$이다.\n따라서 $y = a(x + 4)^2$이고, 이 그래프가 점 $(-2, 2)$를 지나므로 대입하면\n$$2 = a(-2 + 4)^2 = 4a \\implies a = \\dfrac{1}{2}$$\n그러므로 $a + p = \\dfrac{1}{2} + (-4) = -\\dfrac{7}{2}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축의 방정식으로 p를 정하고 지나는 점의 좌표를 대입해 a를 구한 뒤 더하는 문항이다.",
    "level": "하",
    "primaryMethod": "$p=-4$를 대입한 식 $y=a(x+4)^2$에 $(-2, 2)$를 대입해 $a$를 구한다.",
    "decisiveStep": "$a=\\frac{1}{2}$을 구한 뒤 $p=-4$와 더하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²의 그래프",
      "l4": "축과 지나는 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "축의 위치를 음수로 바꾸고 계수 a가 분수가 되도록 설계했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "y=a(x-p)^2",
          "축 x=-4",
          "점 (-2, 2)"
        ],
        "condition": [
          "a, p 상수"
        ],
        "goal": [
          "a+p"
        ],
        "method": [
          "축 대입 후 좌표 대입"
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
    "points": 4.2,
    "score": 4.2,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일차함수와 이차함수 판별 미로",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "13. 민수는 아래 미로의 [1행 1열]에서 출발하여 각 칸의 식이 일차함수이면 아래쪽($\\downarrow$)으로, 이차함수이면 오른쪽($\\rightarrow$)으로 이동하여 도착한 곳을 여행지로 정하려 한다. 민수가 도착하게 되는 여행지는? [4.2점]\n\n<div class=\"ap-table-wrap question-table-wrap\"><table class=\"ap-table question-table\"><tbody><tr><td>$y = 3x - 1$</td><td>$y = x^2 - 1$</td><td>설악산</td></tr><tr><td>$y = x^2 - 2x$</td><td>$y = (x + 1)^2 - x^2$</td><td>지리산</td></tr><tr><td>태백산</td><td>$y = 2x^2 + 3$</td><td>한라산</td></tr></tbody></table></div>",
    "choices": [
      "① 태백산",
      "② 설악산",
      "③ 한라산",
      "④ 지리산",
      "⑤ 북한산"
    ],
    "answer": "③",
    "solution": "출발점 [1행 1열]부터 차례로 함수의 종류를 판별하면 다음과 같다.\n• [1행 1열] $y = 3x - 1$: 일차함수이므로 $\\downarrow$ 이동 $\\to$ [2행 1열]\n• [2행 1열] $y = x^2 - 2x$: 이차함수이므로 $\\rightarrow$ 이동 $\\to$ [2행 2열]\n• [2행 2열] $y = (x + 1)^2 - x^2 = 2x + 1$: $x^2$이 소거되어 일차함수이므로 $\\downarrow$ 이동 $\\to$ [3행 2열]\n• [3행 2열] $y = 2x^2 + 3$: 이차함수이므로 $\\rightarrow$ 이동 $\\to$ [3행 3열]\n따라서 민수가 도착하게 되는 여행지는 한라산이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "원래 미로의 9개 칸을 Archive 표로 표시한다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 칸의 함수가 일차함수인지 이차함수인지 판별해 이동 경로를 추적하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 칸의 식을 정리해 차수를 판별하고 규칙에 따라 이동한다.",
    "decisiveStep": "[2행 2열]에서 $(x+1)^2 - x^2 = 2x+1$이 일차함수임을 놓치지 않는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 뜻",
      "l4": "일차·이차함수 구별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이동 방향 규칙을 반전하고 3x3 미로 표를 발문에 직접 내장해 자족성을 확보했다."
    },
    "crossConceptKeys": [
      "CC_FUNCTION_DEGREE_CLASSIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "3x3 함수 미로 표"
        ],
        "condition": [
          "일차함수: 아래, 이차함수: 오른쪽"
        ],
        "goal": [
          "도착 여행지"
        ],
        "method": [
          "차수 판별 및 경로 추적"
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
    "image": "assets/images/16_오성중_1학기_기말_중3_유사/q14-problem.svg",
    "imageAlt": "직선은 x축과 (3,0)에서, y축과 (0,-6)에서 만난다.",
    "imageScale": 100,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일차함수 계수의 부호와 이차함수의 증가 구간",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "증가와 감소",
      "일차함수"
    ],
    "content": "14. 일차함수 $y = ax + b$의 그래프가 그림과 같이 두 점 $(3, 0)$, $(0, -6)$을 지날 때, 이차함수 $y = b(x - a)^2 + c$의 그래프에서 $x$의 값이 증가할 때 $y$의 값도 증가하는 $x$의 값의 범위는? (단, $a$, $b$, $c$는 상수) [4.6점]",
    "choices": [
      "① $x > -6$",
      "② $x < -6$",
      "③ $x > 2$",
      "④ $x < 2$",
      "⑤ $x < 3$"
    ],
    "answer": "④",
    "solution": "일차함수 $y = ax + b$의 그래프가 점 $(0, -6)$을 지나므로 $b = -6$이다.\n또 점 $(3, 0)$을 지나므로 $0 = 3a - 6 \\implies a = 2$이다.\n이를 이차함수 $y = b(x - a)^2 + c$에 대입하면 $y = -6(x - 2)^2 + c$이다.\n$x^2$의 계수 $-6 < 0$이므로 위로 볼록하고, 축의 방정식은 $x = 2$이다.\n따라서 $x$의 값이 증가할 때 $y$의 값도 증가하는 $x$의 값의 범위는 축의 왼쪽인 $x < 2$이다.\n정답은 ④이다.",
    "questionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/16_오성중_1학기_기말_중3_유사/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수 그래프에서 a, b를 구한 뒤 위로 볼록한 이차함수의 증가 구간을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "두 점 $(3,0), (0,-6)$으로 $a=2, b=-6$을 구하고 $y=-6(x-2)^2+c$의 증가 구간을 구한다.",
    "decisiveStep": "$b=-6 < 0$이므로 위로 볼록해 축 $x=2$의 왼쪽에서 증가함을 판단하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "직선 그래프와 증감 구간"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "우상향 직선(b<0)으로 바꾸고 증가 구간을 묻도록 조건을 반전했다."
    },
    "crossConceptKeys": [
      "CC_LINEAR_SLOPE_INTERCEPT_SIGN"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax+b 그래프: (3,0), (0,-6)"
        ],
        "condition": [
          "y=b(x-a)^2+c",
          "x 증가 시 y 증가"
        ],
        "goal": [
          "x의 범위"
        ],
        "method": [
          "a, b 결정 후 축·볼록 방향 판별"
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
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프 위 점의 좌표 관계와 무리수 범위",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차방정식",
      "무리수 범위"
    ],
    "content": "15. 이차함수 $y = 2x^2 - 3x - 5$의 그래프 위에는 $x$좌표와 $y$좌표의 절댓값이 같고 부호가 반대인 점이 있다. $x > 0$일 때, 이 점의 $x$좌표의 범위는? [4.6점]",
    "choices": [
      "① $0 < x < 1$",
      "② $4 < x < 5$",
      "③ $1 < x < 2$",
      "④ $2 < x < 3$",
      "⑤ $3 < x < 4$"
    ],
    "answer": "④",
    "solution": "$x$좌표와 $y$좌표의 절댓값이 같고 부호가 반대이므로 $y = -x$이다.\n이를 이차함수 식에 대입하면\n$$-x = 2x^2 - 3x - 5 \\implies 2x^2 - 2x - 5 = 0$$\n근의 공식으로 $x$를 구하면\n$$x = \\dfrac{-(-2) \\pm \\sqrt{(-2)^2 - 4 \\times 2 \\times (-5)}}{4} = \\dfrac{2 \\pm \\sqrt{44}}{4} = \\dfrac{1 \\pm \\sqrt{11}}{2}$$\n$x > 0$이므로 $x = \\dfrac{1 + \\sqrt{11}}{2}$이다.\n$3 < \\sqrt{11} < 4$이므로 $4 < 1 + \\sqrt{11} < 5$, 즉 $2 < \\dfrac{1 + \\sqrt{11}}{2} < \\dfrac{5}{2}$이다.\n따라서 $2 < x < 3$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=-x 조건으로 이차방정식을 세워 양의 근을 구한 뒤 무리수의 정수 범위를 추정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-x$를 대입해 $2x^2-2x-5=0$을 풀고 $\\sqrt{11}$의 범위를 이용한다.",
    "decisiveStep": "$3 < \\sqrt{11} < 4$로부터 $2 < \\frac{1+\\sqrt{11}}{2} < 2.5$임을 판정하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프 위의 점",
      "l4": "근의 공식과 범위 추정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "y=x 조건을 y=-x로, 음의 근을 양의 근 x>0으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "y=2x^2-3x-5"
        ],
        "condition": [
          "y=-x",
          "x > 0"
        ],
        "goal": [
          "x의 범위"
        ],
        "method": [
          "대입 후 근의 공식 및 어림"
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
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "일차함수의 곱으로 이루어진 이차함수의 최댓값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "일차함수"
    ],
    "content": "16. 일차함수 $f(x) = 2x + 5$에 대하여 $f(x)f\\left(-\\dfrac{1}{2}x + 1\\right)$의 최댓값 $M$의 범위는? [4.6점]",
    "choices": [
      "① $41 < M < 43$",
      "② $38 < M < 41$",
      "③ $51 < M < 54$",
      "④ $47 < M < 50$",
      "⑤ $44 < M < 46$"
    ],
    "answer": "⑤",
    "solution": "$f\\left(-\\dfrac{1}{2}x + 1\\right) = 2\\left(-\\dfrac{1}{2}x + 1\\right) + 5 = -x + 7$이므로\n$$f(x)f\\left(-\\dfrac{1}{2}x + 1\\right) = (2x + 5)(-x + 7) = -2x^2 + 9x + 35$$\n표준형으로 변형하면\n$$-2\\left(x^2 - \\dfrac{9}{2}x\\right) + 35 = -2\\left(x - \\dfrac{9}{4}\\right)^2 + \\dfrac{81}{8} + 35 = -2\\left(x - \\dfrac{9}{4}\\right)^2 + \\dfrac{361}{8}$$\n따라서 최댓값 $M = \\dfrac{361}{8} = 45.125$이므로 $44 < M < 46$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성된 일차식을 구해 두 식을 곱한 이차식을 표준형으로 고쳐 최댓값의 범위를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(-\\frac{1}{2}x+1) = -x+7$을 구해 곱한 뒤 $-2(x-\\frac{9}{4})^2 + \\frac{361}{8}$로 변형한다.",
    "decisiveStep": "$-2\\left(-\\frac{81}{16}\\right) = +\\frac{81}{8}$을 더해 $\\frac{361}{8}=45.125$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "최댓값과 최솟값",
      "l4": "식의 곱의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차식 평행이동 인자를 추가해 일차항이 남는 완전제곱식 변형을 연습하도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "f(x)=2x+5"
        ],
        "condition": [
          "f(x)f(-1/2 x + 1)"
        ],
        "goal": [
          "최댓값 M의 범위"
        ],
        "method": [
          "전개 후 표준형 변형"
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
    "solutionImage": "assets/images/16_오성중_1학기_기말_중3_유사/q17-solution.svg",
    "solutionImageAlt": "정오각형의 다섯 대각선은 가운데에 작은 정오각형을 만든다.",
    "solutionImageScale": 100,
    "solutionImageCaption": "정오각형의 다섯 대각선은 가운데에 작은 정오각형을 만든다.",
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "정오각형의 대각선과 닮음을 이용한 이차방정식 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "정오각형",
      "닮음"
    ],
    "content": "17. 정오각형의 대각선을 모두 그으면 내부에 작은 정오각형이 생긴다. 내부에 생긴 작은 정오각형의 한 변의 길이가 $4$일 때, 처음 큰 정오각형의 한 변의 길이는? [4.8점]",
    "choices": [
      "① $6 + 2\\sqrt{5}$",
      "② $3 + 3\\sqrt{5}$",
      "③ $6 + \\sqrt{5}$",
      "④ $4 + 2\\sqrt{5}$",
      "⑤ $8 + 2\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "처음 큰 정오각형의 한 변의 길이를 $x$($x > 4$), 대각선의 길이를 $d$라 하자.\n정오각형의 한 내각의 크기는 $108^\\circ$이므로 대각선들이 이루는 각을 추적하면 대각선이 작은 정오각형과 이루는 삼각형은 모두 이등변삼각형이다.\n대각선 하나에서 양 끝의 선분 길이는 각각 $d - x$이고 가운데가 내부 정오각형의 한 변 $4$이므로 $d = 2(d - x) + 4 \\implies d = 2x - 4$이다.\n또한 대각선과 변이 이루는 내각이 $36^\\circ, 72^\\circ, 72^\\circ$인 두 이등변삼각형의 닮음에 의해\n$$d : x = x : (d - x)$$\n여기에 $d = 2x - 4$와 $d - x = x - 4$를 대입하면\n$$(2x - 4) : x = x : (x - 4)$$\n$$x^2 = (2x - 4)(x - 4) = 2x^2 - 12x + 16 \\implies x^2 - 12x + 16 = 0$$\n근의 공식에 의해 $x = \\dfrac{12 \\pm \\sqrt{144 - 64}}{2} = 6 \\pm 2\\sqrt{5}$이다.\n이때 $d - x = x - 4 > 0$이므로 $x > 4$여야 하고, $6 - 2\\sqrt{5} < 4$이므로 $x = 6 + 2\\sqrt{5}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "정오각형의 모든 대각선과 내부 정오각형(한 변 4) 작도 엔진 연동 대기",
      "diagramType": "pentagon_diagonals",
      "elements": [
        "큰 정오각형",
        "5개 대각선",
        "내부 정오각형(변 4)"
      ]
    },
    "solutionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/16_오성중_1학기_기말_중3_유사/q17-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내부 정오각형의 한 변이 주어졌을 때 닮음비를 역으로 세워 큰 정오각형의 한 변을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$d = 2x - 4$ 관계를 구하고 닮음비 $(2x-4):x = x:(x-4)$로 이차방정식을 푼다.",
    "decisiveStep": "내부 정오각형 한 변 $4$로부터 대각선 $d=2x-4$를 도출하고 $x>4$인 근을 택하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "정오각형과 닮음"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "큰 정오각형에서 작은 정오각형을 구하던 문제를 역추적 방향으로 전환했다."
    },
    "crossConceptKeys": [
      "CC_GOLDEN_RATIO_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "내부 정오각형 한 변 4"
        ],
        "condition": [
          "모든 대각선 작도"
        ],
        "goal": [
          "큰 정오각형 한 변 x"
        ],
        "method": [
          "이등변삼각형 닮음 및 이차방정식"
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
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "원뿔의 겉넓이와 이차방정식 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "원뿔 겉넓이"
    ],
    "content": "18. 밑면의 반지름의 길이가 $5$, 모선의 길이가 $12$인 원뿔이 있다. 모선의 길이는 $12$로 유지하고 밑면의 반지름만 $x$만큼 늘여서 겉넓이가 $126\\pi$가 되도록 할 때, 늘인 반지름의 길이 $x$의 범위는? [4.8점]",
    "choices": [
      "① $2 < x < 3$",
      "② $4 < x < 5$",
      "③ $0 < x < 1$",
      "④ $1 < x < 2$",
      "⑤ $3 < x < 4$"
    ],
    "answer": "④",
    "solution": "늘어난 밑면의 반지름의 길이는 $5 + x$($x > 0$)이고 모선의 길이는 $12$이다.\n원뿔의 겉넓이는 (밑넓이) + (옆넓이)이므로\n$$\\pi(5 + x)^2 + \\pi(5 + x) \\times 12 = 126\\pi$$\n양변을 $\\pi$로 나누고 정리하면\n$$(5 + x)(5 + x + 12) = 126 \\implies (x + 5)(x + 17) = 126$$\n$$x^2 + 22x + 85 = 126 \\implies x^2 + 22x - 41 = 0$$\n근의 공식을 적용하면\n$$x = -11 \\pm \\sqrt{121 + 41} = -11 \\pm \\sqrt{162}$$\n$x > 0$이므로 $x = \\sqrt{162} - 11$이다.\n$12^2 = 144 < 162 < 169 = 13^2$이므로 $12 < \\sqrt{162} < 13$, 즉 $1 < x < 2$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원뿔의 겉넓이 공식으로 이차방정식을 세워 무리수 근을 구하고 정수 범위를 추정하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\pi(5+x)^2 + 12\\pi(5+x) = 126\\pi$를 풀어 양의 근 $\\sqrt{162}-11$의 범위를 구한다.",
    "decisiveStep": "$12 < \\sqrt{162} < 13$을 이용해 $1 < x < 2$를 판정하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "입체도형 활용",
      "l4": "원뿔의 겉넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "원뿔의 크기와 목표 겉넓이를 새롭게 설계해 무리수 근의 범위 추정을 요구했다."
    },
    "crossConceptKeys": [
      "CC_CONE_SURFACE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "원뿔 반지름 5, 모선 12",
          "반지름 +x, 겉넓이 126pi"
        ],
        "condition": [
          "x > 0"
        ],
        "goal": [
          "x의 범위"
        ],
        "method": [
          "겉넓이 방정식 및 어림"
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
    "points": 4.6,
    "score": 4.6,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이등변삼각형의 닮음과 이차방정식 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "삼각형 닮음",
      "활용"
    ],
    "content": "19. $\\angle\\mathrm{B} = \\angle\\mathrm{C}$, $\\overline{\\mathrm{BC}} = 4$인 이등변삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B}$의 이등분선이 $\\overline{\\mathrm{AC}}$와 만나는 점을 $\\mathrm{D}$라 하고, $\\angle\\mathrm{A} = \\angle\\mathrm{ABD}$일 때, $\\overline{\\mathrm{AB}}$의 길이 $x$의 범위는? [4.6점]",
    "choices": [
      "① $4 < x < 5$",
      "② $6 < x < 7$",
      "③ $8 < x < 9$",
      "④ $5 < x < 6$",
      "⑤ $7 < x < 8$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{A} = \\angle\\mathrm{ABD} = \\angle\\mathrm{DBC} = \\theta$라 하면 $\\angle\\mathrm{B} = \\angle\\mathrm{C} = 2\\theta$이므로\n$\\theta + 2\\theta + 2\\theta = 180^\\circ \\implies \\theta = 36^\\circ$이다.\n$\\triangle\\mathrm{ABD}$와 $\\triangle\\mathrm{BCD}$는 모두 이등변삼각형이므로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{BD}} = \\overline{\\mathrm{BC}} = 4$이다.\n$\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AB}} = x$($x > 4$)이므로 $\\overline{\\mathrm{CD}} = x - 4$이다.\n$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{BCD}$(AA 닮음)이므로\n$$\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = \\overline{\\mathrm{BC}} : \\overline{\\mathrm{CD}} \\implies x : 4 = 4 : (x - 4)$$\n$$x^2 - 4x - 16 = 0$$\n근의 공식에 의해 $x = 2 \\pm \\sqrt{4 + 16} = 2 \\pm 2\\sqrt{5}$이고, $x > 4$이므로 $x = 2 + \\sqrt{20}$이다.\n$4 < \\sqrt{20} < 5$이므로 $6 < x < 7$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변의 길이가 주어졌을 때 이등변삼각형의 닮음비를 역으로 세워 등변의 길이를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{AD}}=\\overline{\\mathrm{BD}}=\\overline{\\mathrm{BC}}=4$를 구한 뒤 닮음비 $x:4=4:(x-4)$를 푼다.",
    "decisiveStep": "주어진 변을 $\\overline{\\mathrm{AB}}$에서 밑변 $\\overline{\\mathrm{BC}}=4$로 바꾸어 $\\overline{\\mathrm{CD}}=x-4$로 설정하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "삼각형 닮음 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "주어진 변과 구하는 변을 맞바꾸어 역방향 닮음 비례식을 세우게 했다."
    },
    "crossConceptKeys": [
      "CC_GOLDEN_RATIO_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "이등변삼각형 ABC",
          "BC=4",
          "각 B 이등분선 D"
        ],
        "condition": [
          "각A=각ABD"
        ],
        "goal": [
          "AB의 길이 x의 범위"
        ],
        "method": [
          "AA 닮음 및 이차방정식"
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
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직사각형 좌석 배치와 이차방정식 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "수 활용"
    ],
    "content": "20. 강당에 직사각형 모양으로 좌석을 배치하려고 한다. 가로줄의 수와 세로줄의 수의 차가 $5$가 되도록 $300$명을 빈자리 없이 배치할 때, 가로줄의 수와 세로줄의 수의 합은? [4.5점]",
    "choices": [
      "① $39$",
      "② $35$",
      "③ $33$",
      "④ $31$",
      "⑤ $29$"
    ],
    "answer": "②",
    "solution": "가로줄의 수와 세로줄의 수 중 작은 수를 $x$($x$는 자연수)라 하면 큰 수는 $x + 5$이다.\n전체 좌석 수가 $300$이므로\n$$x(x + 5) = 300 \\implies x^2 + 5x - 300 = 0$$\n인수분해하면 $(x - 15)(x + 20) = 0$이고 $x$는 자연수이므로 $x = 15$이다.\n따라서 두 줄의 수는 $15$와 $20$이므로 구하는 합은 $15 + 20 = 35$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로줄과 세로줄의 차와 곱이 주어졌을 때 이차방정식을 세워 두 수의 합을 구하는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "작은 수를 $x$, 큰 수를 $x+5$로 놓고 $x(x+5)=300$을 푼다.",
    "decisiveStep": "$300 = 15 \\times 20$으로 인수분해해 $x=15$를 찾고 합을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수·생활 활용",
      "l4": "좌석 배치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "합이 주어지고 차를 구하던 문제를 차가 주어지고 합을 구하는 문제로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "차가 5",
          "전체 300명"
        ],
        "condition": [
          "자연수"
        ],
        "goal": [
          "가로줄 수 + 세로줄 수"
        ],
        "method": [
          "이차방정식 세우기 및 인수분해"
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
    "points": 4.8,
    "score": 4.8,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "두 물체의 이동 거리와 추월 시간 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "속력과 거리"
    ],
    "content": "21. 자동차 $\\mathrm{A}$가 자동차 $\\mathrm{B}$보다 $10\\text{ m}$ 앞서 고속도로를 달리고 있다. $x$초 후 $\\mathrm{A}$의 이동거리는 $(8x + 2x^2)\\text{ m}$이고, $\\mathrm{B}$의 이동거리는 $(3x + 3x^2)\\text{ m}$이다. $\\mathrm{B}$가 $\\mathrm{A}$를 처음으로 따라잡는 데 걸리는 시간 $x$의 범위는? [4.8점]",
    "choices": [
      "① $4 < x < 5$",
      "② $8 < x < 9$",
      "③ $5 < x < 6$",
      "④ $7 < x < 8$",
      "⑤ $6 < x < 7$"
    ],
    "answer": "⑤",
    "solution": "출발 시 $\\mathrm{A}$가 $\\mathrm{B}$보다 $10\\text{ m}$ 앞서 있으므로 $\\mathrm{B}$가 $\\mathrm{A}$를 따라잡는 순간의 이동거리 관계는\n$$3x + 3x^2 = 10 + 8x + 2x^2$$\n모든 항을 좌변으로 이항하여 정리하면\n$$x^2 - 5x - 10 = 0$$\n근의 공식에 의해 $x = \\dfrac{5 \\pm \\sqrt{25 + 40}}{2} = \\dfrac{5 \\pm \\sqrt{65}}{2}$이고, $x > 0$이므로 $x = \\dfrac{5 + \\sqrt{65}}{2}$이다.\n$8 < \\sqrt{65} < 9$이므로 $13 < 5 + \\sqrt{65} < 14$, 즉 $\\dfrac{13}{2} < x < 7$이다.\n따라서 $6 < x < 7$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "초기 거리 차이를 반영해 위치 일치 방정식을 세우고 무리수 시간의 범위를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$3x+3x^2 = 10+8x+2x^2$을 풀어 양의 근 $\\frac{5+\\sqrt{65}}{2}$의 범위를 구한다.",
    "decisiveStep": "$8 < \\sqrt{65} < 9$로부터 $6.5 < x < 7$임을 확인해 $6 < x < 7$을 고르는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "거리·시간 활용",
      "l4": "추월 시간"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "초기 거리 차이와 이동거리 식을 모두 새롭게 구성했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          "초기 차 10m",
          "A: 8x+2x^2",
          "B: 3x+3x^2"
        ],
        "condition": [
          "x > 0"
        ],
        "goal": [
          "따라잡는 시간 x의 범위"
        ],
        "method": [
          "위치 일치 방정식 및 어림"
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
    "points": 4.9,
    "score": 4.9,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프 위의 점과 삼각형 넓이 활용",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "삼각형의 넓이",
      "좌표와 방정식"
    ],
    "content": "22. 이차함수 $y = x^2 - 6x + 11$의 그래프 위의 두 점 $\\mathrm{B}$, $\\mathrm{C}$에 대하여 점 $\\mathrm{B}(x, y)$는 점 $\\mathrm{C}$보다 꼭짓점과의 거리가 더 가깝고, 점 $\\mathrm{C}$보다 왼쪽에 있다. 양수 $x$에 대하여 점 $\\mathrm{B}$를 지나고 $x$축에 평행한 직선이 $y$축과 만나는 점을 $\\mathrm{A}$라 하자. $\\triangle\\mathrm{ABC}$의 넓이가 $12$, $\\overline{\\mathrm{AB}} = 4$일 때, 점 $\\mathrm{C}$의 $x$좌표 $k$의 값의 범위는? [4.9점]",
    "choices": [
      "① $4 < k < 5$",
      "② $7 < k < 8$",
      "③ $8 < k < 9$",
      "④ $6 < k < 7$",
      "⑤ $5 < k < 6$"
    ],
    "answer": "⑤",
    "solution": "이차함수를 표준형으로 고치면 $y = (x - 3)^2 + 2$이므로 꼭짓점은 $(3, 2)$이다.\n점 $\\mathrm{B}(x, y)$는 $x > 0$이고 $\\overline{\\mathrm{AB}} = 4$이므로 점 $\\mathrm{B}$의 $x$좌표는 $4$이다.\n따라서 점 $\\mathrm{B}$의 좌표는 $(4, (4 - 3)^2 + 2) = (4, 3)$이고, 점 $\\mathrm{A}$의 좌표는 $(0, 3)$이다.\n한편 $\\triangle\\mathrm{ABC} = 12$이고 밑변 $\\overline{\\mathrm{AB}} = 4$이므로 삼각형의 높이는\n$$\\dfrac{1}{2} \\times 4 \\times h = 12 \\implies h = 6$$\n점 $\\mathrm{B}(4, 3)$이 점 $\\mathrm{C}$보다 꼭짓점 $(3, 2)$에 더 가까우므로 점 $\\mathrm{C}$의 $y$좌표는 $3 + 6 = 9$이다. (이차함수의 최솟값이 $2$이므로 $3 - 6 = -3$은 불가능하다.)\n점 $\\mathrm{C}(k, 9)$가 그래프 위의 점이므로\n$$(k - 3)^2 + 2 = 9 \\implies (k - 3)^2 = 7 \\implies k = 3 \\pm \\sqrt{7}$$\n점 $\\mathrm{B}$가 점 $\\mathrm{C}$보다 왼쪽에 있으므로 $k > 4$이다. 따라서 $k = 3 + \\sqrt{7}$이다.\n$2 < \\sqrt{7} < 3$이므로 $5 < 3 + \\sqrt{7} < 6$, 즉 $5 < k < 6$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -1,
        7
      ],
      "yRange": [
        0,
        11
      ],
      "curves": [
        {
          "expr": "(x-3)^2 + 2",
          "label": "y = x^2 - 6x + 11"
        }
      ],
      "points": [
        [
          0,
          3,
          "A"
        ],
        [
          4,
          3,
          "B"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 AB의 길이와 삼각형 넓이로 두 점 B, C의 좌표를 추적해 k의 무리수 범위를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{AB}}=4$로 $\\mathrm{B}(4, 3)$을 확정하고 높이 $6$을 더해 $\\mathrm{C}$의 $y$좌표가 $9$임을 구한다.",
    "decisiveStep": "이차함수의 최솟값이 $2$이므로 $y$좌표가 $3-6=-3$이 될 수 없고 $k>4$ 조건으로 $3+\\sqrt{7}$을 택하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "삼각형 넓이와 그래프 위의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수의 꼭짓점과 선분 길이, 넓이 조건을 모두 새로 설계해 k=3+sqrt(7)을 도출하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_OS_1F_U2_22",
      "format": "객관식",
      "slots": {
        "given": [
          "y=x^2-6x+11",
          "삼각형 ABC 넓이 12",
          "AB=4"
        ],
        "condition": [
          "B가 꼭짓점에 더 가깝고 C보다 왼쪽"
        ],
        "goal": [
          "C의 x좌표 k의 범위"
        ],
        "method": [
          "좌표 확정 후 제곱근 방정식"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
