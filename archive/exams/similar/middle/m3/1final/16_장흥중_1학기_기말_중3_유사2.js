window.examTitle = "16_장흥중_1학기_기말_중3_유사2";
window.examDisplayTitle = "16_장흥중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "16_장흥중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/16_장흥중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근 조건과 중근의 합",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근"
    ],
    "content": "1. 이차방정식 $x^2 + 10x + 5 - 4k = 0$이 중근 $x = m$을 가질 때, 상수 $k$, $m$에 대하여 $k + m$의 값은? (4점)",
    "choices": [
      "① $-15$",
      "② $-10$",
      "③ $-5$",
      "④ $0$",
      "⑤ $5$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2 + 10x + 5 - 4k = 0$이 중근을 가지려면 상수항이 $x$의 계수의 절반의 제곱과 같아야 하므로\n$$5 - 4k = \\left(\\dfrac{10}{2}\\right)^2 = 25 \\implies -4k = 20 \\implies k = -5$$\n이때 방정식은 $(x + 5)^2 = 0$이므로 중근은 $m = -5$이다.\n따라서 $k + m = -5 + (-5) = -10$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 조건으로 상수 k를 구하고 그때의 중근 m을 구해 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "상수항 $5-4k = 5^2$ 조건으로 $k=-5$를 구하고 $(x+5)^2=0$에서 $m=-5$를 구한다.",
    "decisiveStep": "중근 $m=-5$까지 구하여 $k+m$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근을 가질 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "상수 k와 중근 m의 합을 묻는 2단계 구조로 발전시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2+10x+5-4k=0"
        ],
        "condition": [
          "중근 x=m"
        ],
        "goal": [
          "k+m"
        ],
        "method": [
          "완전제곱식 조건"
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
    "points": 5.0,
    "score": 5.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "유리수 근 조건을 만족하는 최소 자연수와 두 근의 합",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "유리수 근 조건"
    ],
    "content": "2. 이차방정식 $x^2 - 5x - a + 8 = 0$의 해가 모두 유리수가 되도록 하는 가장 작은 자연수 $a$의 값과 그때의 두 근을 모두 더한 값은? (5점)",
    "choices": [
      "① $5$",
      "② $6$",
      "③ $7$",
      "④ $8$",
      "⑤ $9$"
    ],
    "answer": "③",
    "solution": "근의 공식에 의해\n$$x = \\dfrac{5 \\pm \\sqrt{(-5)^2 - 4(-a + 8)}}{2} = \\dfrac{5 \\pm \\sqrt{4a - 7}}{2}$$\n해가 모두 유리수가 되려면 근호 안의 수 $4a - 7$이 $0$ 또는 정수의 제곱이 되어야 한다.\n$4a - 7$은 홀수이므로 가능한 가장 작은 제곱수는 $1$이다.\n$$4a - 7 = 1 \\implies 4a = 8 \\implies a = 2$$\n(참고: $a = 1$이면 $4a - 7 = -3 < 0$이므로 불가능하다.)\n이때 방정식은 $x^2 - 5x + 6 = 0 \\implies (x - 2)(x - 3) = 0$이므로 두 근은 $2$, $3$이다.\n따라서 구하는 합은 $2 + 2 + 3 = 7$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 근 조건으로 최소 자연수 a를 구한 뒤 방정식을 풀어 두 근과 함께 더하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "근호 안 $4a-7$이 홀수 제곱수 $1$이 되는 최소 자연수 $a=2$를 구해 두 근 $2, 3$과 더한다.",
    "decisiveStep": "$4a-7$이 홀수이므로 최소 제곱수가 $1$임을 파악하고 $a=2$와 두 근을 모두 더하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "유리수 근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차항과 상수항을 새로 설계해 a=2와 두 근 2, 3을 도출하도록 했다."
    },
    "crossConceptKeys": [
      "CC_RATIONAL_ROOT_CONDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2-5x-a+8=0"
        ],
        "condition": [
          "유리수 근",
          "최소 자연수 a"
        ],
        "goal": [
          "a와 두 근의 합"
        ],
        "method": [
          "근호 안 제곱수 조건 및 인수분해"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 꼴로 변형하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "완전제곱식"
    ],
    "content": "3. 이차방정식 $3x^2 + 6x - 5 = 0$을 $(x + p)^2 = q$의 꼴로 고칠 때, $q - p$의 값은? (단, $p$, $q$는 상수) (4점)",
    "choices": [
      "① $\\dfrac{11}{3}$",
      "② $\\dfrac{10}{3}$",
      "③ $\\dfrac{8}{3}$",
      "④ $\\dfrac{7}{3}$",
      "⑤ $\\dfrac{5}{3}$"
    ],
    "answer": "⑤",
    "solution": "양변을 $3$으로 나누면\n$$x^2 + 2x - \\dfrac{5}{3} = 0 \\implies x^2 + 2x = \\dfrac{5}{3}$$\n양변에 $1^2 = 1$을 더하면\n$$x^2 + 2x + 1 = \\dfrac{5}{3} + 1 \\implies (x + 1)^2 = \\dfrac{8}{3}$$\n따라서 $p = 1$, $q = \\dfrac{8}{3}$이므로 $q - p = \\dfrac{8}{3} - 1 = \\dfrac{5}{3}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수로 나눈 뒤 완전제곱식 꼴로 고쳐 두 상수의 차를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "양변을 $3$으로 나누고 양변에 $1$을 더해 $(x+1)^2=\\frac{8}{3}$을 얻는다.",
    "decisiveStep": "분수 상수항 이항 후 $1$을 더해 $q=\\frac{8}{3}$을 구하고 $q-p$를 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최고차항 계수를 3으로 바꾸고 목표를 q-p로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "3x^2+6x-5=0"
        ],
        "condition": [
          "(x+p)^2=q 꼴"
        ],
        "goal": [
          "q-p"
        ],
        "method": [
          "양변 나눗셈 후 완전제곱식"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식"
    ],
    "content": "4. 이차방정식 $2x^2 + 5x = 1$을 풀면? (3점)",
    "choices": [
      "① $x = \\dfrac{-5 \\pm \\sqrt{33}}{2}$",
      "② $x = \\dfrac{5 \\pm \\sqrt{17}}{4}$",
      "③ $x = \\dfrac{-5 \\pm \\sqrt{17}}{4}$",
      "④ $x = \\dfrac{-5 \\pm \\sqrt{33}}{4}$",
      "⑤ $x = \\dfrac{5 \\pm \\sqrt{33}}{4}$"
    ],
    "answer": "④",
    "solution": "우변의 $1$을 좌변으로 이항하면 $2x^2 + 5x - 1 = 0$이다.\n근의 공식에 $a = 2$, $b = 5$, $c = -1$을 대입하면\n$$x = \\dfrac{-5 \\pm \\sqrt{5^2 - 4 \\times 2 \\times (-1)}}{2 \\times 2} = \\dfrac{-5 \\pm \\sqrt{25 + 8}}{4} = \\dfrac{-5 \\pm \\sqrt{33}}{4}$$\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 이항해 일반형으로 정리한 뒤 근의 공식으로 해를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2x^2+5x-1=0$으로 정리한 뒤 근의 공식에 대입한다.",
    "decisiveStep": "$-4ac = -4(2)(-1) = +8$의 부호를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 적용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이항 정리 단계를 추가하고 계수 부호를 바꿨다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "2x^2+5x=1"
        ],
        "condition": [],
        "goal": [
          "방정식의 해"
        ],
        "method": [
          "이항 후 근의 공식"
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
    "points": 4.0,
    "score": 4.0,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식 해의 계수 비교",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식"
    ],
    "content": "5. 이차방정식 $5x^2 + 4x - 2 = 0$의 근이 $x = \\dfrac{a \\pm \\sqrt{b}}{5}$일 때, 두 유리수 $a$, $b$에 대하여 $b - a$의 값은? (4점)",
    "choices": [
      "① $12$",
      "② $14$",
      "③ $16$",
      "④ $18$",
      "⑤ $20$"
    ],
    "answer": "③",
    "solution": "근의 공식에 $a = 5$, $b = 4$, $c = -2$를 대입하면\n$$x = \\dfrac{-4 \\pm \\sqrt{4^2 - 4 \\times 5 \\times (-2)}}{2 \\times 5} = \\dfrac{-4 \\pm \\sqrt{56}}{10} = \\dfrac{-4 \\pm 2\\sqrt{14}}{10} = \\dfrac{-2 \\pm \\sqrt{14}}{5}$$\n따라서 $a = -2$, $b = 14$이므로 $b - a = 14 - (-2) = 16$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 해를 구해 약분한 뒤 계수를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "근의 공식을 적용해 약분한 형태 $\\frac{-2\\pm\\sqrt{14}}{5}$와 비교한다.",
    "decisiveStep": "$\\sqrt{56}=2\\sqrt{14}$를 꺼내어 분모·분자를 $2$로 약분하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "a가 음수가 되도록 일차항을 양수로 바꾸고 b-a를 묻도록 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "5x^2+4x-2=0",
          "x=(a±sqrt(b))/5"
        ],
        "condition": [
          "a, b 유리수"
        ],
        "goal": [
          "b-a"
        ],
        "method": [
          "근의 공식 및 약분 비교"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 한 근을 이용한 식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 대입과 차수 낮추기"
    ],
    "content": "6. 이차방정식 $x^2 - 3x + 1 = 0$의 한 근을 $a$라 할 때, $\\dfrac{a^2 - 2}{a - 1}$의 값은? (4점)",
    "choices": [
      "① $-1$",
      "② $1$",
      "③ $2$",
      "④ $3$",
      "⑤ $4$"
    ],
    "answer": "④",
    "solution": "$a$가 이차방정식 $x^2 - 3x + 1 = 0$의 근이므로 $a^2 - 3a + 1 = 0$이다.\n($a = 1$을 대입하면 $1 - 3 + 1 = -1 \\ne 0$이므로 $a \\ne 1$이다.)\n따라서 $a^2 = 3a - 1$이므로 분자에 대입하면\n$$\\dfrac{a^2 - 2}{a - 1} = \\dfrac{(3a - 1) - 2}{a - 1} = \\dfrac{3a - 3}{a - 1} = \\dfrac{3(a - 1)}{a - 1} = 3$$\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근을 대입해 얻은 관계식으로 이차식의 차수를 낮추어 분수식을 약분하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a^2 = 3a-1$을 분자에 대입해 인수 $(a-1)$로 약분한다.",
    "decisiveStep": "$a^2-2 = 3a-3 = 3(a-1)$로 정리해 약분하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "한 근을 이용한 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "방정식과 분자 식을 새로 설계해 약분 결과를 3으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2-3x+1=0",
          "한 근 a"
        ],
        "condition": [],
        "goal": [
          "(a^2-2)/(a-1)"
        ],
        "method": [
          "차수 낮추기 및 약분"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "사진틀의 폭 구하기 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "도형 넓이"
    ],
    "content": "7. 가로의 길이가 $12\\text{ cm}$, 세로의 길이가 $18\\text{ cm}$인 직사각형 모양의 사진이 있다. 사진의 둘레에 폭이 일정하고 넓이가 $136\\text{ cm}^2$인 사진틀을 만들려고 할 때, 사진틀의 폭은 몇 $\\text{cm}$인가? (4점)",
    "choices": [
      "① $2\\text{ cm}$",
      "② $2.5\\text{ cm}$",
      "③ $3\\text{ cm}$",
      "④ $3.5\\text{ cm}$",
      "⑤ $4\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "사진틀의 폭을 $x\\text{ cm}$($x > 0$)라 하면 사진틀을 포함한 전체 직사각형의 가로와 세로의 길이는 각각 $(12 + 2x)\\text{ cm}$, $(18 + 2x)\\text{ cm}$이다.\n사진틀의 넓이가 $136\\text{ cm}^2$이므로\n$$(12 + 2x)(18 + 2x) - 12 \\times 18 = 136$$\n$$216 + 60x + 4x^2 - 216 = 136$$\n$$4x^2 + 60x - 136 = 0 \\implies x^2 + 15x - 34 = 0$$\n$$(x + 17)(x - 2) = 0$$\n$x > 0$이므로 $x = 2$, 즉 사진틀의 폭은 $2\\text{ cm}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "가로 12cm, 세로 18cm 직사각형 사진 둘레에 일정한 폭 x의 사진틀이 둘러진 도형 작도 엔진 연동 대기",
      "diagramType": "photo_frame_border",
      "elements": [
        "내부 직사각형(12x18)",
        "외부 직사각형(폭 x)"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사진 둘레에 일정한 폭의 틀을 둘렀을 때 틀의 넓이로 이차방정식을 세워 푸는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "$(12+2x)(18+2x) - 216 = 136$을 정리해 양의 근을 구한다.",
    "decisiveStep": "폭 $x$가 양쪽에 더해져 가로·세로가 각각 $2x$씩 늘어남을 반영하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "액자·사진틀의 폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "사진 크기(12x18)와 사진틀 넓이(136)를 새로 설계해 폭 2cm를 구하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "사진 12x18",
          "틀 넓이 136"
        ],
        "condition": [
          "일정한 폭 x > 0"
        ],
        "goal": [
          "사진틀의 폭"
        ],
        "method": [
          "넓이 차 방정식"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이등변삼각형의 닮음과 변의 길이 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "삼각형 닮음",
      "활용"
    ],
    "content": "8. $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 6\\text{ cm}$이고 $\\angle\\mathrm{ACB} = 72^\\circ$인 이등변삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{B}$의 이등분선이 $\\overline{\\mathrm{AC}}$와 만나는 점을 $\\mathrm{D}$라 할 때, 선분 $\\mathrm{BC}$의 길이는? (4점)",
    "choices": [
      "① $(3\\sqrt{5} - 2)\\text{ cm}$",
      "② $(6 - 2\\sqrt{5})\\text{ cm}$",
      "③ $(3\\sqrt{5} - 6)\\text{ cm}$",
      "④ $(9 - 3\\sqrt{5})\\text{ cm}$",
      "⑤ $(3\\sqrt{5} - 3)\\text{ cm}$"
    ],
    "answer": "⑤",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{B} = \\angle\\mathrm{C} = 72^\\circ$이므로 $\\angle\\mathrm{A} = 36^\\circ$이다.\n$\\overline{\\mathrm{BD}}$가 $\\angle\\mathrm{B}$의 이등분선이므로 $\\angle\\mathrm{ABD} = \\angle\\mathrm{DBC} = 36^\\circ$이고, $\\angle\\mathrm{BDC} = 180^\\circ - (36^\\circ + 72^\\circ) = 72^\\circ$이다.\n따라서 $\\triangle\\mathrm{ABD}$와 $\\triangle\\mathrm{BCD}$는 모두 이등변삼각형이므로 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BD}} = \\overline{\\mathrm{AD}}$이다.\n$\\overline{\\mathrm{BC}} = x\\text{ cm}$($x > 0$)라 하면 $\\overline{\\mathrm{AD}} = x\\text{ cm}$, $\\overline{\\mathrm{CD}} = (6 - x)\\text{ cm}$이다.\n$\\triangle\\mathrm{ABC} \\sim \\triangle\\mathrm{BCD}$(AA 닮음)이므로\n$$\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = \\overline{\\mathrm{BC}} : \\overline{\\mathrm{CD}} \\implies 6 : x = x : (6 - x)$$\n$$x^2 + 6x - 36 = 0$$\n근의 공식에 의해 $x = -3 \\pm \\sqrt{9 + 36} = -3 \\pm 3\\sqrt{5}$이고, $x > 0$이므로 $\\overline{\\mathrm{BC}} = (-3 + 3\\sqrt{5})\\text{ cm}$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "AB=AC=6cm, 각C=72도인 이등변삼각형과 각B의 이등분선 BD 작도 엔진 연동 대기",
      "diagramType": "isosceles_angle_bisector_72",
      "elements": [
        "이등변삼각형 ABC",
        "이등분선 BD"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각도 추적으로 이등변삼각형과 AA 닮음을 찾아 비례식으로부터 선분 BC의 길이를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{BC}}=\\overline{\\mathrm{BD}}=\\overline{\\mathrm{AD}}=x$로 놓고 닮음비 $6:x=x:(6-x)$를 푼다.",
    "decisiveStep": "구하는 변을 $\\overline{\\mathrm{CD}}$가 아닌 $\\overline{\\mathrm{BC}}=x$로 설정해 이차방정식 $x^2+6x-36=0$을 푸는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "도형 활용",
      "l4": "삼각형 닮음 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "등변 길이를 6cm로 바꾸고 구하는 목표를 CD에서 BC로 전환했다."
    },
    "crossConceptKeys": [
      "CC_GOLDEN_RATIO_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "AB=AC=6cm",
          "각ACB=72도",
          "각B 이등분선 BD"
        ],
        "condition": [],
        "goal": [
          "BC의 길이"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "식 정리를 통한 이차함수 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "9. 다음 <보기>에서 $y$가 $x$에 대한 이차함수인 것을 모두 고른 것은? (3점)\n\n<보기>\nㄱ. $y = 2x - 3$\nㄴ. $y = x(3 - x)$\nㄷ. $y = (x - 2)^2 - x^2$\nㄹ. $y = 2x(x + 1) - x^2$\nㅁ. $y = \\dfrac{3}{x^2} + 1$",
    "choices": [
      "① ㄴ, ㄷ",
      "② ㄱ, ㄴ, ㄹ",
      "③ ㄱ, ㄴ",
      "④ ㄴ, ㄹ",
      "⑤ ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. 일차함수이다.\nㄴ. $y = -x^2 + 3x$ (이차함수)\nㄷ. $y = x^2 - 4x + 4 - x^2 = -4x + 4$ (일차함수)\nㄹ. $y = 2x^2 + 2x - x^2 = x^2 + 2x$ (이차함수)\nㅁ. 분모에 $x^2$이 있으므로 이차함수가 아니다.\n따라서 이차함수인 것은 ㄴ, ㄹ이므로 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 식을 전개해 정리한 뒤 y가 x에 대한 이차식인지 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "괄호를 전개해 $x^2$ 항이 소거되는지, 분모에 $x$가 있는지 확인한다.",
    "decisiveStep": "ㄷ에서 $x^2$이 소거되어 일차함수가 됨을 구분하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 뜻",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "단일 선택을 <보기> 복수 판별 조합 형식으로 발전시켰다."
    },
    "crossConceptKeys": [
      "CC_FUNCTION_DEGREE_CLASSIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "함수식 5개"
        ],
        "condition": [
          "이차함수 모두 고르기"
        ],
        "goal": [
          "이차함수 조합"
        ],
        "method": [
          "전개 후 차수 판별"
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
    "conceptClusterKey": "포물선의 폭과 이차항 계수의 범위",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax² 그래프"
    ],
    "content": "10. 이차함수 $y = ax^2$의 그래프가 위로 볼록하고 이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프보다 폭이 좁을 때, 상수 $a$의 값의 범위는? (단, $\\mathrm{O}$는 원점) (3점)",
    "choices": [
      "① $a > \\dfrac{1}{2}$",
      "② $-\\dfrac{1}{2} < a < 0$",
      "③ $a < -\\dfrac{1}{2}$",
      "④ $a > -\\dfrac{1}{2}$",
      "⑤ $0 < a < \\dfrac{1}{2}$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = ax^2$의 그래프가 위로 볼록하므로 $a < 0$이다.\n또 $y = -\\dfrac{1}{2}x^2$의 그래프보다 폭이 좁으므로 $|a| > \\left|-\\dfrac{1}{2}\\right| = \\dfrac{1}{2}$이다.\n$a < 0$이고 $|a| > \\dfrac{1}{2}$이므로 $a < -\\dfrac{1}{2}$이다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -4,
        4
      ],
      "yRange": [
        -6,
        1
      ],
      "curves": [
        {
          "expr": "-0.5*x^2",
          "label": "y = -(1/2)x^2"
        },
        {
          "expr": "-1.5*x^2",
          "label": "y = ax^2"
        }
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록하고 기준 포물선보다 폭이 좁은 조건을 계수 a의 부등식으로 나타내는 문항이다.",
    "level": "하",
    "primaryMethod": "$a < 0$과 $|a| > \\frac{1}{2}$의 공통 범위를 구한다.",
    "decisiveStep": "음수일 때는 절댓값이 클수록 수가 더 작아지므로 $a < -\\frac{1}{2}$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프의 폭과 a의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록한 포물선의 안쪽에 놓인 경우로 방향과 부등호 방향을 반전했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2",
          "y=-1/2 x^2"
        ],
        "condition": [
          "위로 볼록",
          "폭이 더 좁음"
        ],
        "goal": [
          "a의 범위"
        ],
        "method": [
          "부호 및 절댓값 비교"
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
    "conceptClusterKey": "원점이 꼭짓점인 이차함수 식과 함숫값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax² 그래프"
    ],
    "content": "11. 원점을 꼭짓점으로 하는 이차함수 $y = f(x)$의 그래프가 점 $(3, -3)$을 지날 때, $f(-6)$의 값은? (4점)",
    "choices": [
      "① $-12$",
      "② $-9$",
      "③ $-6$",
      "④ $-4$",
      "⑤ $12$"
    ],
    "answer": "①",
    "solution": "원점을 꼭짓점으로 하므로 $f(x) = ax^2$으로 놓을 수 있다.\n이 그래프가 점 $(3, -3)$을 지나므로\n$$-3 = a(3)^2 = 9a \\implies a = -\\dfrac{1}{3}$$\n따라서 $f(x) = -\\dfrac{1}{3}x^2$이므로\n$$f(-6) = -\\dfrac{1}{3}(-6)^2 = -\\dfrac{1}{3} \\times 36 = -12$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -5,
        5
      ],
      "yRange": [
        -6,
        2
      ],
      "curves": [
        {
          "expr": "-(1/3)*x^2",
          "label": "y = f(x)"
        }
      ],
      "points": [
        [
          3,
          -3,
          "(3, -3)"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 꼭짓점인 포물선이 지나는 점으로 식을 구한 뒤 함숫값을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$f(x)=ax^2$에 $(3, -3)$을 대입해 $a=-\\frac{1}{3}$을 구하고 $x=-6$을 대입한다.",
    "decisiveStep": "$(-6)^2 = 36$에 $-\\frac{1}{3}$을 곱해 $-12$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "식 구하기와 함숫값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록하고 음의 함숫값을 갖는 그래프로 방향을 반전했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (0, 0)",
          "점 (3, -3)"
        ],
        "condition": [],
        "goal": [
          "f(-6)"
        ],
        "method": [
          "y=ax^2 대입"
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
    "conceptClusterKey": "원점이 꼭짓점인 이차함수가 지나는 두 점",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax² 그래프"
    ],
    "content": "12. 원점을 꼭짓점으로 하는 이차함수의 그래프가 두 점 $(2, -8)$과 $(k, -18)$을 지날 때, 음수 $k$의 값은? (4점)",
    "choices": [
      "① $-12$",
      "② $-9$",
      "③ $-6$",
      "④ $-3$",
      "⑤ $9$"
    ],
    "answer": "④",
    "solution": "원점을 꼭짓점으로 하는 이차함수의 식을 $y = ax^2$이라 하자.\n점 $(2, -8)$을 대입하면 $-8 = 4a \\implies a = -2$이므로 $y = -2x^2$이다.\n점 $(k, -18)$을 대입하면\n$$-18 = -2k^2 \\implies k^2 = 9 \\implies k = \\pm 3$$\n$k$는 음수이므로 $k = -3$이다.\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점이 꼭짓점인 이차함수 식을 세우고 음수 조건을 이용해 좌표 k를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=ax^2$에 $(2, -8)$을 대입해 $a=-2$를 구한 뒤 $(k, -18)$을 대입한다.",
    "decisiveStep": "$k^2=9$에서 음수 조건에 따라 $k=-3$을 택하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "그래프 위의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록(-2x^2)과 음수 k 조건으로 방향을 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (0, 0)",
          "점 (2, -8), (k, -18)"
        ],
        "condition": [
          "k < 0"
        ],
        "goal": [
          "음수 k"
        ],
        "method": [
          "좌표 대입"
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
    "conceptClusterKey": "일반형 이차함수 그래프의 성질 종합 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 성질"
    ],
    "content": "13. 이차함수 $y = 3x^2 - 12x + 7$의 그래프에 대한 설명 중 옳은 것을 <보기>에서 모두 고른 것은? (4점)\n\n<보기>\nㄱ. 꼭짓점의 좌표는 $(2, -5)$이다.\nㄴ. $y$축과 점 $(0, -5)$에서 만난다.\nㄷ. 제$3$사분면을 지나지 않는다.\nㄹ. $y = -3(x + 1)^2$의 그래프와 폭이 같다.\nㅁ. $x < 2$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
    "choices": [
      "① ㄱ, ㄷ, ㄹ",
      "② ㄱ, ㄴ, ㄷ",
      "③ ㄱ, ㄷ, ㅁ",
      "④ ㄱ, ㄹ, ㅁ",
      "⑤ ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "주어진 식을 표준형으로 고치면\n$$y = 3(x^2 - 4x + 4 - 4) + 7 = 3(x - 2)^2 - 5$$\nㄱ. 꼭짓점의 좌표는 $(2, -5)$이다. (참)\nㄴ. $y$절편은 $x = 0$일 때 $y = 7$이므로 점 $(0, 7)$에서 만난다. (거짓)\nㄷ. 아래로 볼록하고 축이 $x = 2$, $y$절편이 $7 > 0$이므로 $x < 0$일 때 항상 $y > 7 > 0$이다. 따라서 제$3$사분면을 지나지 않는다. (참)\nㄹ. $x^2$의 계수의 절댓값이 $|3| = |-3| = 3$으로 같으므로 폭이 같다. (참)\nㅁ. 아래로 볼록하므로 $x < 2$일 때 $x$가 증가하면 $y$는 감소한다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ이므로 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 이차함수를 표준형으로 바꾸어 꼭짓점, 절편, 사분면, 폭, 증감을 종합 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=3(x-2)^2-5$로 고쳐 각 보기의 참·거짓을 판별한다.",
    "decisiveStep": "$x<0$일 때 $y>7>0$이므로 제3사분면을 지나지 않음을 판별하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "그래프의 성질 종합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "복수 정답(2개) 형식을 단일 정답 <보기> 조합 형식으로 정제하고 옳은 것 고르기로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "y=3x^2-12x+7",
          "보기 5개"
        ],
        "condition": [
          "옳은 것 모두 고르기"
        ],
        "goal": [
          "참인 보기 조합"
        ],
        "method": [
          "표준형 변형 후 성질 판별"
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
    "conceptClusterKey": "꼭짓점과 지나는 점으로 일반형 계수 합 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차함수의 식 구하기"
    ],
    "content": "14. 이차함수 $y = ax^2 + bx + c$의 그래프가 점 $(-1, -11)$을 지나고 꼭짓점의 좌표가 $(2, 7)$일 때, $a + b + c$의 값은? (4점)",
    "choices": [
      "① $7$",
      "② $5$",
      "③ $3$",
      "④ $-2$",
      "⑤ $-11$"
    ],
    "answer": "②",
    "solution": "꼭짓점이 $(2, 7)$이므로 이차함수의 식을 $y = a(x - 2)^2 + 7$로 놓자.\n이 그래프가 점 $(-1, -11)$을 지나므로 대입하면\n$$-11 = a(-1 - 2)^2 + 7 = 9a + 7 \\implies 9a = -18 \\implies a = -2$$\n따라서 $y = -2(x - 2)^2 + 7 = -2(x^2 - 4x + 4) + 7 = -2x^2 + 8x - 1$이다.\n그러므로 $a = -2$, $b = 8$, $c = -1$이고, $a + b + c = -2 + 8 - 1 = 5$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 지나는 한 점으로 표준형 식을 세워 전개하고 세 계수의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x-2)^2+7$에 $(-1, -11)$을 대입해 $a=-2$를 구한 뒤 전개한다.",
    "decisiveStep": "전개 후 $a+b+c$를 계산(또는 $x=1$ 대입 값 $-2(1-2)^2+7=5$ 확인)하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 식 구하기",
      "l3": "꼭짓점이 주어진 경우",
      "l4": "일반형 계수의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록(-2)인 꼭짓점과 지나는 점으로 수치를 전면 교체했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (2, 7)",
          "점 (-1, -11)"
        ],
        "condition": [
          "y=ax^2+bx+c"
        ],
        "goal": [
          "a+b+c"
        ],
        "method": [
          "꼭짓점형 식 작성 후 전개"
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
    "conceptClusterKey": "이차함수의 최솟값과 축의 방정식",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값"
    ],
    "content": "15. 이차함수 $y = x^2 - ax + 2a - 3$의 최솟값은 $x = 4$일 때 $p$이다. 이때 $a + p$의 값은? (4점)",
    "choices": [
      "① $5$",
      "② $3$",
      "③ $1$",
      "④ $-3$",
      "⑤ $-5$"
    ],
    "answer": "①",
    "solution": "주어진 식을 표준형으로 고치면\n$$y = \\left(x - \\dfrac{a}{2}\\right)^2 - \\dfrac{a^2}{4} + 2a - 3$$\n$x = 4$일 때 최솟값 $p$를 가지므로 $\\dfrac{a}{2} = 4 \\implies a = 8$이다.\n$a = 8$을 대입하면 최솟값은\n$$p = -\\dfrac{8^2}{4} + 2(8) - 3 = -16 + 16 - 3 = -3$$\n따라서 $a + p = 8 + (-3) = 5$이다.\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수가 최솟값을 갖는 x값으로 a를 구하고 최솟값 p를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형에서 축 $\\frac{a}{2}=4$로 $a=8$을 구하고 최솟값 $p$를 구한다.",
    "decisiveStep": "$a=8$을 대입해 최솟값 $p=-3$을 구한 뒤 $a+p$를 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "최댓값과 최솟값",
      "l4": "최솟값 조건 미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록 최댓값에서 아래로 볼록 최솟값으로 방향을 반전하고 a+p를 구하게 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "y=x^2-ax+2a-3",
          "x=4일 때 최솟값 p"
        ],
        "condition": [],
        "goal": [
          "a+p"
        ],
        "method": [
          "표준형 변형 후 계수 비교"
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
    "points": 4.0,
    "solutionImage": "assets/images/16_장흥중_1학기_기말_중3_유사2/q16-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "x축 위 두 교점 A와 B, 꼭짓점 C를 잇는다. C에서 x축으로 내린 점선은 삼각형의 높이이다.",
    "solutionImageCaption": "파란 포물선은 $y=-2x^2+4x+16$입니다. AB는 밑변이고, 꼭짓점에서 내린 점선은 높이입니다.",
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
    "conceptClusterKey": "x축 두 교점과 꼭짓점이 이루는 삼각형 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "삼각형의 넓이"
    ],
    "content": "16. 이차함수 $y = -2x^2 + 4x + 16$의 그래프가 $x$축과 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고 꼭짓점을 $\\mathrm{C}$라 할 때, $\\triangle\\mathrm{ABC}$의 넓이는? (4점)",
    "choices": [
      "① $27$",
      "② $36$",
      "③ $42$",
      "④ $48$",
      "⑤ $54$"
    ],
    "answer": "⑤",
    "solution": "$y = 0$을 대입하여 $x$축과의 교점을 구하면\n$$-2x^2 + 4x + 16 = 0 \\implies x^2 - 2x - 8 = 0 \\implies (x - 4)(x + 2) = 0$$\n따라서 두 교점은 $\\mathrm{A}(-2, 0)$, $\\mathrm{B}(4, 0)$이고, 밑변의 길이는 $\\overline{\\mathrm{AB}} = 4 - (-2) = 6$이다.\n표준형으로 고치면 $y = -2(x - 1)^2 + 18$이므로 꼭짓점 $\\mathrm{C}$의 좌표는 $(1, 18)$이고 삼각형의 높이는 $18$이다.\n그러므로 $\\triangle\\mathrm{ABC}$의 넓이는 $\\dfrac{1}{2} \\times 6 \\times 18 = 54$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선의 x축 교점과 꼭짓점 좌표를 구해 삼각형의 넓이를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=0$을 풀어 $\\overline{\\mathrm{AB}}=6$을 구하고 표준형에서 높이 $18$을 구한다.",
    "decisiveStep": "최고차항 계수 $-2$를 표준형 변형 시 빠뜨리지 않고 꼭짓점 $(1, 18)$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "삼각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록(-2x^2)으로 방향을 바꾸어 꼭짓점이 제1사분면에 놓이도록 했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-2x^2+4x+16"
        ],
        "condition": [
          "x축 교점 A, B",
          "꼭짓점 C"
        ],
        "goal": [
          "삼각형 ABC의 넓이"
        ],
        "method": [
          "x절편과 꼭짓점 구하기"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 이차함수의 최솟값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동",
      "최솟값"
    ],
    "content": "17. 이차함수 $y = 3x^2 + 5$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $-8$만큼 평행이동한 그래프가 나타내는 이차함수의 최솟값은? (4점)",
    "choices": [
      "① $5$",
      "② $3$",
      "③ $0$",
      "④ $-2$",
      "⑤ $-3$"
    ],
    "answer": "⑤",
    "solution": "평행이동한 이차함수의 식은\n$$y = 3(x + 2)^2 + 5 - 8 = 3(x + 2)^2 - 3$$\n아래로 볼록하고 꼭짓점이 $(-2, -3)$이므로 최솟값은 $-3$이다.\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 후 표준형 식을 세워 최솟값을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=3(x+2)^2+5-8$을 정리해 꼭짓점의 $y$좌표를 읽는다.",
    "decisiveStep": "상수항 $5-8=-3$이 최솟값임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "최댓값과 최솟값",
      "l4": "평행이동과 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "아래로 볼록 최솟값 조건과 음의 방향 평행이동으로 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "y=3x^2+5",
          "x축 -2, y축 -8 이동"
        ],
        "condition": [],
        "goal": [
          "최솟값"
        ],
        "method": [
          "평행이동 식 작성"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "제곱근 성질과 이차함수 그래프 개형",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "제곱근 성질",
      "그래프의 부호"
    ],
    "content": "18. $0$이 아닌 두 실수 $a$, $b$에 대하여 $\\sqrt{a^2} = -a$, $\\sqrt{b^2} = -b$가 성립할 때, 다음 중 이차함수 $y = ax^2 + bx$의 그래프에 대한 설명으로 알맞은 것은? (4점)",
    "choices": [
      "① 아래로 볼록하고, 원점과 $x$축의 양의 부분을 지난다.",
      "② 위로 볼록하고, 원점과 $x$축의 양의 부분을 지난다.",
      "③ 위로 볼록하고, 원점과 $x$축의 음의 부분을 지난다.",
      "④ 위로 볼록하고, 원점이 꼭짓점이다.",
      "⑤ 아래로 볼록하고, 원점과 $x$축의 음의 부분을 지난다."
    ],
    "answer": "③",
    "solution": "$0$이 아닌 두 실수 $a$, $b$에 대하여 $\\sqrt{a^2} = -a$이므로 $a < 0$이고, $\\sqrt{b^2} = -b$이므로 $b < 0$이다.\n이차함수 $y = ax^2 + bx = x(ax + b)$에서\n• $a < 0$이므로 포물선은 위로 볼록하다.\n• $y = 0$일 때 $x = 0$ 또는 $x = -\\dfrac{b}{a}$인데, $a < 0$, $b < 0$이므로 $-\\dfrac{b}{a} < 0$이다.\n따라서 그래프는 원점과 $x$축의 음의 부분을 지난다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -4,
        2
      ],
      "yRange": [
        -3,
        3
      ],
      "curves": [
        {
          "expr": "-x^2 - 2*x",
          "label": "y = ax^2 + bx"
        }
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 성질로 a, b의 부호를 구한 뒤 y=ax^2+bx의 볼록 방향과 x절편 위치를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a < 0, b < 0$을 구하고 $y=x(ax+b)$의 $x$절편 $-\\frac{b}{a}$의 부호를 확인한다.",
    "decisiveStep": "$a, b$가 모두 음수일 때 $-\\frac{b}{a} < 0$임을 부호 실수 없이 판단하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "부호와 그래프 개형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "a<0, b<0 조합으로 바꾸고 텍스트 기반 개형 선지로 자족성을 확보했다."
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "sqrt(a^2)=-a",
          "sqrt(b^2)=-b",
          "y=ax^2+bx"
        ],
        "condition": [
          "a != 0, b != 0"
        ],
        "goal": [
          "그래프 개형"
        ],
        "method": [
          "부호 판별 후 절편 확인"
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
    "points": 5.0,
    "solutionImage": "assets/images/16_장흥중_1학기_기말_중3_유사2/q19-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "사다리꼴의 짧은 밑변 AB와 긴 밑변 CD는 수평이며 네 점은 같은 포물선 위에 있다.",
    "solutionImageCaption": "포물선 $y=\\frac{1}{2}(x-2)^2-3$ 위에서 같은 높이의 두 점을 이으면 수평인 밑변이 됩니다.",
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
    "conceptClusterKey": "포물선의 대칭성과 사다리꼴 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "대칭성",
      "사다리꼴 넓이"
    ],
    "content": "19. 이차함수 $y = a(x - 2)^2 - 3$의 그래프 위에 네 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$가 있다. 이 함수의 그래프가 점 $\\mathrm{A}(0, -1)$에서 $y$축과 만나고, 선분 $\\mathrm{AB}$와 선분 $\\mathrm{CD}$는 $x$축에 평행하며 $\\overline{\\mathrm{CD}} = 12$일 때, 사다리꼴 $\\mathrm{ABCD}$의 넓이는? (단, $\\mathrm{O}$는 원점) (5점)",
    "choices": [
      "① $112$",
      "② $128$",
      "③ $144$",
      "④ $160$",
      "⑤ $192$"
    ],
    "answer": "②",
    "solution": "이차함수 $y = a(x - 2)^2 - 3$의 그래프가 점 $\\mathrm{A}(0, -1)$을 지나므로\n$$-1 = a(0 - 2)^2 - 3 \\implies 4a = 2 \\implies a = \\dfrac{1}{2}$$\n따라서 이차함수의 식은 $y = \\dfrac{1}{2}(x - 2)^2 - 3$이고 대칭축은 $x = 2$이다.\n선분 $\\mathrm{AB}$가 $x$축에 평행하므로 점 $\\mathrm{B}$는 점 $\\mathrm{A}(0, -1)$과 축 $x = 2$에 대칭인 점 $(4, -1)$이고, $\\overline{\\mathrm{AB}} = 4$이다.\n또 선분 $\\mathrm{CD}$가 $x$축에 평행하고 $\\overline{\\mathrm{CD}} = 12$이므로, 두 점 $\\mathrm{C}$, $\\mathrm{D}$의 $x$좌표는 축 $x = 2$에서 각각 $6$만큼 떨어진 $2 - 6 = -4$와 $2 + 6 = 8$이다.\n$x = 8$을 대입하면 $y = \\dfrac{1}{2}(8 - 2)^2 - 3 = 18 - 3 = 15$이다.\n사다리꼴 $\\mathrm{ABCD}$의 높이는 $15 - (-1) = 16$이므로 구하는 넓이는\n$$\\dfrac{1}{2} \\times (4 + 12) \\times 16 = 128$$\n정답은 ②이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -6,
        10
      ],
      "yRange": [
        -4,
        17
      ],
      "curves": [
        {
          "expr": "0.5*(x-2)^2 - 3",
          "label": ""
        }
      ],
      "segments": [
        [
          "A",
          "B"
        ],
        [
          "C",
          "D"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 이용해 두 평행 선분의 끝점 좌표를 구하고 사다리꼴의 넓이를 계산하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$a=\\frac{1}{2}$을 구한 뒤 축 $x=2$의 대칭성으로 $\\overline{\\mathrm{AB}}=4$와 $\\mathrm{C, D}$의 $y$좌표 $15$를 찾는다.",
    "decisiveStep": "$\\overline{\\mathrm{CD}}=12$를 축 $x=2$ 좌우로 $6$씩 나누어 $x$좌표 $-4, 8$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "대칭성과 도형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점 (2,-3)과 y절편 (0,-1)으로 새로운 포물선과 사다리꼴 넓이 128을 설계했다."
    },
    "crossConceptKeys": [
      "CC_PARABOLA_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "y=a(x-2)^2-3",
          "A(0,-1)",
          "CD=12"
        ],
        "condition": [
          "AB // CD // x축"
        ],
        "goal": [
          "사다리꼴 ABCD 넓이"
        ],
        "method": [
          "대칭축 활용 좌표 추적"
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
    "points": 5.0,
    "solutionImage": "assets/images/16_장흥중_1학기_기말_중3_유사2/q20-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "위의 파란 포물선과 아래의 주황 직선 사이에서, x좌표가 같은 두 점 P와 Q를 수직으로 연결했다.",
    "solutionImageCaption": "파란 포물선은 $y=x^2-2x+5$, 주황 직선은 $y=2x-3$입니다. PQ는 두 점의 높이 차를 나타냅니다.",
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
    "conceptClusterKey": "포물선과 직선 사이의 수직 선분 길이의 최솟값",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "직선과의 거리"
    ],
    "content": "20. 이차함수 $y = x^2 - 2x + 5$의 그래프 위의 한 점 $\\mathrm{P}$에서 $y$축에 평행한 직선을 그어 직선 $y = 2x - 3$과 만나는 점을 $\\mathrm{Q}$라 할 때, 선분 $\\mathrm{PQ}$의 길이의 최솟값은? (단, $\\mathrm{O}$는 원점) (5점)",
    "choices": [
      "① $3$",
      "② $4$",
      "③ $5$",
      "④ $6$",
      "⑤ $7$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{P}$의 $x$좌표를 $t$라 하면 $\\mathrm{P}(t,\\ t^2 - 2t + 5)$, $\\mathrm{Q}(t,\\ 2t - 3)$이다.\n두 점의 $y$좌표의 차를 계산하면\n$$(t^2 - 2t + 5) - (2t - 3) = t^2 - 4t + 8 = (t - 2)^2 + 4 > 0$$\n따라서 항상 점 $\\mathrm{P}$가 점 $\\mathrm{Q}$보다 위에 있으며, 선분 $\\mathrm{PQ}$의 길이는 $(t - 2)^2 + 4$이다.\n그러므로 $t = 2$일 때 선분 $\\mathrm{PQ}$의 길이의 최솟값은 $4$이다.\n정답은 ②이다.",
    "questionPlan": {
      "mode": "SOURCE_COORDINATE_AXES_v1",
      "axes": true,
      "originLabel": "O",
      "xRange": [
        -1,
        5
      ],
      "yRange": [
        -4,
        12
      ],
      "curves": [
        {
          "expr": "x^2 - 2*x + 5",
          "label": "y = x^2 - 2x + 5"
        }
      ],
      "lines": [
        {
          "expr": "2*x - 3",
          "label": "y = 2x - 3"
        }
      ],
      "segments": [
        [
          "P",
          "Q"
        ]
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선 위 점의 y좌표 차를 이차식으로 나타내고 표준형 변형으로 최솟값을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{\\mathrm{PQ}} = (t^2-2t+5)-(2t-3)$을 표준형 $(t-2)^2+4$로 변형한다.",
    "decisiveStep": "두 식의 차가 항상 양수인 이차식이 됨을 확인하고 꼭짓점의 $y$좌표 $4$를 읽는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "이차함수의 활용",
      "l4": "두 그래프 사이의 수직 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "점 P의 좌표에서 선분 PQ 길이의 최솟값 자체를 구하도록 목표를 전환했다."
    },
    "crossConceptKeys": [
      "CC_VERTICAL_DISTANCE_PARABOLA_LINE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "y=x^2-2x+5",
          "y=2x-3"
        ],
        "condition": [
          "PQ // y축"
        ],
        "goal": [
          "PQ 길이의 최솟값"
        ],
        "method": [
          "y좌표 차의 표준형 변형"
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
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식을 이용한 이차방정식 풀이 과정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "완전제곱식",
      "서술형"
    ],
    "content": "21. 【서술형1】 다음은 완전제곱식을 이용하여 이차방정식 $3x^2 - 6x - 2 = 0$을 푸는 과정이다. (1)~(5)에 알맞은 식이나 수를 적으시오. (5점)\n① 양변을 $x^2$의 계수로 나눈다: (1) $= 0$\n② 좌변의 상수항을 우변으로 이항한다: $x^2 - 2x = \\dfrac{2}{3}$\n③ $x$의 계수의 절반을 제곱한 값을 양변에 더한다: $x^2 - 2x + (2) = \\dfrac{2}{3} + (2)$\n④ 좌변을 완전제곱식으로 나타낸다: $(x - 1)^2 = (3)$\n⑤ 제곱근을 구한다: $x - 1 = (4)$\n⑥ 근을 구한다: $x = (5)$",
    "choices": [],
    "answer": "(1) $x^2 - 2x - \\dfrac{2}{3}$ / (2) $1$ / (3) $\\dfrac{5}{3}$ / (4) $\\pm\\dfrac{\\sqrt{15}}{3}$ / (5) $1 \\pm \\dfrac{\\sqrt{15}}{3}$",
    "solution": "① 양변을 $3$으로 나누면 $x^2 - 2x - \\dfrac{2}{3} = 0$이므로 (1)은 $x^2 - 2x - \\dfrac{2}{3}$이다.\n③ $x$의 계수 $-2$의 절반의 제곱은 $(-1)^2 = 1$이므로 (2)는 $1$이다.\n④ $(x - 1)^2 = \\dfrac{2}{3} + 1 = \\dfrac{5}{3}$이므로 (3)은 $\\dfrac{5}{3}$이다.\n⑤ 제곱근을 구하면 $x - 1 = \\pm\\sqrt{\\dfrac{5}{3}} = \\pm\\dfrac{\\sqrt{15}}{3}$이므로 (4)는 $\\pm\\dfrac{\\sqrt{15}}{3}$이다.\n⑥ $-1$을 이항하면 $x = 1 \\pm \\dfrac{\\sqrt{15}}{3}$이므로 (5)는 $1 \\pm \\dfrac{\\sqrt{15}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 풀이의 각 단계와 분모의 유리화까지 빈칸으로 완성하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "양변을 $3$으로 나누어 완전제곱식으로 변형하고 제곱근의 분모를 유리화한다.",
    "decisiveStep": "$\\sqrt{\\frac{5}{3}} = \\frac{\\sqrt{15}}{3}$으로 유리화하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "완전제곱식 단계 서술"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최고차항 계수를 3으로 바꾸어 분모의 유리화 과정이 포함되도록 발전시켰다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          "3x^2-6x-2=0"
        ],
        "condition": [
          "6단계 빈칸"
        ],
        "goal": [
          "(1)~(5) 채우기"
        ],
        "method": [
          "완전제곱식 풀이"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "수에 관한 이차방정식 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "서술형"
    ],
    "content": "22. 【서술형2】 어떤 수의 제곱의 $5$배에 $3$을 더하면 $17$과 같다. 어떤 수를 모두 구하시오. (4점)",
    "choices": [],
    "answer": "$\\pm\\dfrac{\\sqrt{70}}{5}$",
    "solution": "어떤 수를 $x$라 하면 문제의 조건에 따라\n$$5x^2 + 3 = 17$$\n$$5x^2 = 14 \\implies x^2 = \\dfrac{14}{5}$$\n제곱근을 구하고 분모를 유리화하면\n$$x = \\pm\\sqrt{\\dfrac{14}{5}} = \\pm\\dfrac{\\sqrt{70}}{5}$$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건을 이차방정식으로 세워 제곱근과 유리화로 두 해를 모두 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$5x^2+3=17$을 풀어 $x^2=\\frac{14}{5}$의 제곱근을 유리화한다.",
    "decisiveStep": "양수와 음수 두 해 $\\pm\\frac{\\sqrt{70}}{5}$를 모두 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수 활용",
      "l4": "제곱근 방정식 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "빼기 조건을 더하기 조건으로 바꾸고 수치를 교체했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          "5x^2+3=17"
        ],
        "condition": [
          "모두 구하시오"
        ],
        "goal": [
          "어떤 수 x"
        ],
        "method": [
          "제곱근 풀이 및 유리화"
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
    "points": 6.0,
    "score": 6.0,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "여러 이차함수의 볼록 방향, 폭, 증감 구간",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 성질",
      "서술형"
    ],
    "content": "23. 【서술형3】 다음 보기의 이차함수 식을 보고 물음에 답하시오. (각 2점) (6점)\nㄱ. $y = -3x^2$\nㄴ. $y = \\dfrac{5}{2}(x - 1)^2$\nㄷ. $y = 6x^2 - 1$\nㄹ. $y = -4(x + 3)^2 + 2$\nㅁ. $y = \\dfrac{1}{4}x^2$\nㅂ. $y = -\\dfrac{2}{3}(x - 2)^2 - 1$\n(1) 그래프가 위로 볼록한 것을 모두 찾으시오.\n(2) 그래프의 폭이 좁은 것부터 차례로 기호를 나열하시오.\n(3) ㄹ. $y = -4(x + 3)^2 + 2$에서 $x$의 값이 증가할 때 $y$의 값은 감소하는 $x$의 값의 범위를 구하시오.",
    "choices": [],
    "answer": "(1) ㄱ, ㄹ, ㅂ / (2) ㄷ, ㄹ, ㄱ, ㄴ, ㅂ, ㅁ / (3) $x > -3$",
    "solution": "(1) $x^2$의 계수가 음수인 것은 ㄱ($-3$), ㄹ($-4$), ㅂ($-\\dfrac{2}{3}$)이다.\n(2) $x^2$의 계수의 절댓값이 클수록 그래프의 폭이 좁아진다. 각 식의 $|a|$를 비교하면\n$$6 > 4 > 3 > \\dfrac{5}{2} > \\dfrac{2}{3} > \\dfrac{1}{4}$$\n이므로 폭이 좁은 것부터 나열하면 ㄷ, ㄹ, ㄱ, ㄴ, ㅂ, ㅁ이다.\n(3) $y = -4(x + 3)^2 + 2$는 위로 볼록하고 축이 $x = -3$이므로, $x$가 증가할 때 $y$가 감소하는 범위는 $x > -3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6개 이차함수의 볼록 방향, 폭의 순서, 감소 구간을 서술하는 문항이다.",
    "level": "중",
    "primaryMethod": "계수의 부호로 볼록 방향을, $|a|$의 크기로 폭을, 축 $x=-3$으로 감소 구간을 구한다.",
    "decisiveStep": "폭이 좁은 것부터 나열하므로 $|a|$가 큰 순서(내림차순)로 배열하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "그래프 성질 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "아래로 볼록->위로 볼록, 폭 넓은 순->좁은 순, 증가->감소 구간으로 소문항 3개를 모두 반전했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          "이차함수 6개"
        ],
        "condition": [
          "소문항 3개"
        ],
        "goal": [
          "볼록·폭 순서·감소 범위"
        ],
        "method": [
          "계수 부호 및 절댓값 비교"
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
    "conceptClusterKey": "일반형 이차함수의 표준형 변형과 주요 요소",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "표준형 변형",
      "서술형"
    ],
    "content": "24. 【서술형4】 이차함수 $y = -2x^2 + 12x - 11$에 대하여\n(1) $y = a(x - p)^2 + q$ 꼴로 고치고 (2점),\n(2) 꼭짓점의 좌표 (1점),\n(3) 함숫값($y$)의 범위 (1점),\n(4) $y$절편 (1점)을 각각 구하시오. (5점)",
    "choices": [],
    "answer": "(1) $y = -2(x - 3)^2 + 7$ / (2) $(3, 7)$ / (3) $y \\le 7$ / (4) $-11$",
    "solution": "(1) $y = -2(x^2 - 6x) - 11 = -2(x^2 - 6x + 9 - 9) - 11 = -2(x - 3)^2 + 18 - 11 = -2(x - 3)^2 + 7$\n(2) 꼭짓점의 좌표는 $(3, 7)$이다.\n(3) 위로 볼록하고 최댓값이 $7$이므로 함숫값의 범위는 $y \\le 7$이다.\n(4) $x = 0$일 때 $y = -11$이므로 $y$절편은 $-11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 최고차항 계수의 일반형 이차함수를 표준형으로 고쳐 꼭짓점, 치역, y절편을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$-2$로 묶어 완전제곱식으로 변형한 뒤 꼭짓점, 최댓값 이하 범위, $y$절편을 구한다.",
    "decisiveStep": "$-2 \\times (-9) = +18$을 계산하고 위로 볼록이므로 $y \\le 7$로 적는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²+bx+c의 그래프",
      "l4": "표준형 변형과 치역"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록(-2x^2)으로 방향을 바꾸어 치역이 y<=7이 되도록 전환했다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_16_JH_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          "y=-2x^2+12x-11"
        ],
        "condition": [
          "4개 소문항"
        ],
        "goal": [
          "표준형, 꼭짓점, y범위, y절편"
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
  }
];
