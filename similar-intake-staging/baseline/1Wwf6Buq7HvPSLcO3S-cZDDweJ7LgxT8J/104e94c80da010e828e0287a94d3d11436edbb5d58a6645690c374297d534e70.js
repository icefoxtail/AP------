window.examTitle = "17_대구동도중_1학기_기말_중3_유사2";
window.examDisplayTitle = "17_대구동도중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "17_대구동도중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/17_대구동도중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수와 합차 공식을 이용한 인수분해",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "인수 판별"
    ],
    "content": "1. $4x^3y - 4xy^3$의 인수가 **아닌** 것은? [4.0점]",
    "choices": [
      "① $4xy$",
      "② $x - y$",
      "③ $x^2 + y^2$",
      "④ $x(x + y)$",
      "⑤ $2y(x - y)$"
    ],
    "answer": "③",
    "solution": "공통인수 $4xy$로 묶은 뒤 합차 공식을 적용해 인수분해하면\n$$4x^3y - 4xy^3 = 4xy(x^2 - y^2) = 4xy(x - y)(x + y)$$\n따라서 $4xy$, $x - y$, $x(x + y)$, $2y(x - y)$는 모두 인수이지만 $x^2 + y^2$은 인수가 아니다.\n정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수로 묶은 후 합차 공식으로 완전 인수분해하여 인수가 아닌 것을 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "$4xy$로 묶어 $4xy(x-y)(x+y)$로 인수분해한 뒤 각 보기의 인수 여부를 확인한다.",
    "decisiveStep": "합차 공식으로 분해되므로 $x^2+y^2$이 인수가 될 수 없음을 확인하는 단계",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "단순 공통인수 묶기에 합차 공식 인수분해를 결합한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          "4x^3y - 4xy^3"
        ],
        "condition": [
          "인수가 아닌 것"
        ],
        "goal": [
          "인수가 아닌 식 선택"
        ],
        "method": [
          "공통인수 묶기 및 합차 공식"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 공식 적용 참거짓 판별",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "완전제곱식",
      "합차공식"
    ],
    "content": "2. 옳은 것만을 <보기>에서 있는 대로 고른 것은? [4.0점]\n\n<보기>\nㄱ. $x^2 + x + \\dfrac{1}{4} = \\left(x + \\dfrac{1}{2}\\right)^2$\nㄴ. $x^2 - 5x - 24 = (x - 8)(x + 3)$\nㄷ. $-4x^2 + 4x - 1 = -(2x - 1)^2$\nㄹ. $\\dfrac{9}{25}a^2 - \\dfrac{1}{16}b^2 = \\left(\\dfrac{3}{5}a - \\dfrac{1}{4}b\\right)\\left(\\dfrac{3}{5}a - \\dfrac{1}{4}b\\right)$",
    "choices": [
      "① ㄱ, ㄴ",
      "② ㄴ, ㄷ",
      "③ ㄱ, ㄴ, ㄷ",
      "④ ㄱ, ㄷ, ㄹ",
      "⑤ ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\left(x + \\dfrac{1}{2}\\right)^2 = x^2 + x + \\dfrac{1}{4}$ (참)\nㄴ. $(x - 8)(x + 3) = x^2 - 5x - 24$ (참)\nㄷ. $-(2x - 1)^2 = -(4x^2 - 4x + 1) = -4x^2 + 4x - 1$ (참)\nㄹ. $\\dfrac{9}{25}a^2 - \\dfrac{1}{16}b^2 = \\left(\\dfrac{3}{5}a + \\dfrac{1}{4}b\\right)\\left(\\dfrac{3}{5}a - \\dfrac{1}{4}b\\right)$이어야 한다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식, 크로스 인수분해, 음수 부호 묶기, 분수 합차 공식의 정오를 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기의 우변을 전개해 좌변과 일치하는지 확인한다.",
    "decisiveStep": "ㄷ에서 음수 부호로 묶은 완전제곱식이 참이고 ㄹ은 합차 부호가 틀렸음을 구분하는 단계",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "여러 가지 인수분해",
      "l4": "식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음수 묶기 보기를 참으로 바꾸고 합차 공식 부호 오류 보기를 배치한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          "인수분해 등식 4개"
        ],
        "condition": [
          "옳은 것 모두 고르기"
        ],
        "goal": [
          "참인 보기 조합"
        ],
        "method": [
          "우변 전개 비교"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "분모의 유리화와 인수분해를 이용한 식의 값",
    "category": "인수분해",
    "tags": [
      "유리화",
      "인수분해",
      "식의 값"
    ],
    "content": "3. $a = \\dfrac{1 + \\sqrt{2}}{1 - \\sqrt{2}}$, $b = \\dfrac{1 - \\sqrt{2}}{1 + \\sqrt{2}}$일 때, $a^2 - b^2 - 6a + 9$의 값은? [4.0점]",
    "choices": [
      "① $9 + 12\\sqrt{2}$",
      "② $18 + 24\\sqrt{2}$",
      "③ $27 - 36\\sqrt{2}$",
      "④ $27 + 12\\sqrt{2}$",
      "⑤ $27 + 36\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "먼저 $a, b$의 분모를 각각 유리화하면\n$$a = \\dfrac{(1 + \\sqrt{2})^2}{(1 - \\sqrt{2})(1 + \\sqrt{2})} = \\dfrac{3 + 2\\sqrt{2}}{-1} = -3 - 2\\sqrt{2}$$\n$$b = \\dfrac{(1 - \\sqrt{2})^2}{(1 + \\sqrt{2})(1 - \\sqrt{2})} = \\dfrac{3 - 2\\sqrt{2}}{-1} = -3 + 2\\sqrt{2}$$\n따라서 $a + b = -6$, $a - b = -4\\sqrt{2}$이다.\n주어진 식을 인수분해하여 정리하면\n$$a^2 - b^2 - 6a + 9 = (a^2 - 6a + 9) - b^2 = (a - 3)^2 - b^2$$\n$$= (a + b - 3)(a - b - 3) = (-6 - 3)(-4\\sqrt{2} - 3) = (-9)(-4\\sqrt{2} - 3) = 27 + 36\\sqrt{2}$$\n정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 분모를 유리화한 뒤 완전제곱식과 합차 공식을 이용해 식을 인수분해하여 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a, b$를 유리화해 $a+b, a-b$를 구하고 식을 $(a-3)^2 - b^2$으로 인수분해한다.",
    "decisiveStep": "$(a-3)^2-b^2 = (a+b-3)(a-b-3)$에 $a+b=-6, a-b=-4\\sqrt{2}$를 대입하는 단계",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해의 활용",
      "l3": "식의 값",
      "l4": "유리화와 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "유리화 결과를 음수로 바꾸고 항 배치를 -6a+9로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          "a=(1+√2)/(1-√2)",
          "b=(1-√2)/(1+√2)"
        ],
        "condition": [
          "a^2 - b^2 - 6a + 9"
        ],
        "goal": [
          "식의 값"
        ],
        "method": [
          "분모의 유리화 후 인수분해"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "대입을 통한 이차방정식의 해 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "이차방정식의 해"
    ],
    "content": "4. 다음 중 `[ ]` 안의 수가 주어진 이차방정식의 해인 것은? [4.0점]",
    "choices": [
      "① $x^2 + 4x - 5 = 0 \\quad [-1]$",
      "② $(x + 1)^2 - 16 = 0 \\quad [3]$",
      "③ $2x^2 - 5x + 2 = 0 \\quad [-2]$",
      "④ $x^2 - 6x + 8 = 0 \\quad [-2]$",
      "⑤ $3(x - 1)^2 = (x + 2)^2 \\quad [1]$"
    ],
    "answer": "②",
    "solution": "`[ ]` 안의 수를 각 방정식의 $x$에 대입한다.\n① $(-1)^2 + 4(-1) - 5 = 1 - 4 - 5 = -8 \\ne 0$\n② $(3 + 1)^2 - 16 = 16 - 16 = 0$ (해이다)\n③ $2(-2)^2 - 5(-2) + 2 = 8 + 10 + 2 = 20 \\ne 0$\n④ $(-2)^2 - 6(-2) + 8 = 4 + 12 + 8 = 24 \\ne 0$\n⑤ 좌변 $3(1 - 1)^2 = 0$, 우변 $(1 + 2)^2 = 9$이므로 성립하지 않는다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대괄호 안의 수를 대입해 이차방정식의 해 여부를 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 식에 주어진 수를 대입해 등식이 성립하는 것을 찾는다.",
    "decisiveStep": "② $(3+1)^2 - 16 = 0$만 참임을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻과 풀이",
      "l3": "이차방정식의 해",
      "l4": "해 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "양수·음수 함정 대입 보기를 새로 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          "이차방정식과 대입수 5쌍"
        ],
        "condition": [
          "방정식의 해인 것"
        ],
        "goal": [
          "성립하는 보기 선택"
        ],
        "method": [
          "직접 대입"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 해 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식"
    ],
    "content": "5. 이차방정식 $3x^2 - 7x - 2 = 0$의 근이 $x = \\dfrac{A \\pm \\sqrt{B}}{6}$일 때, $A + B$의 값은? (단, $A, B$는 유리수) [4.0점]",
    "choices": [
      "① $80$",
      "② $66$",
      "③ $56$",
      "④ $32$",
      "⑤ $25$"
    ],
    "answer": "①",
    "solution": "이차방정식 $3x^2 - 7x - 2 = 0$에 근의 공식을 적용하면\n$$x = \\dfrac{-(-7) \\pm \\sqrt{(-7)^2 - 4 \\times 3 \\times (-2)}}{2 \\times 3} = \\dfrac{7 \\pm \\sqrt{49 + 24}}{6} = \\dfrac{7 \\pm \\sqrt{73}}{6}$$\n따라서 $A = 7$, $B = 73$이므로 $A + B = 7 + 73 = 80$이다. 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식을 적용해 무리수 근을 구하고 근의 성분의 합을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근의 공식에 $a=3, b=-7, c=-2$를 대입해 근을 구한다.",
    "decisiveStep": "근호 안 $49 - 4(3)(-2) = 73$ 부호 계산을 정확히 수행해 $A+B=80$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 계수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차항 계수 3과 상수항 음수를 도입해 부호 실수 방지 능력을 점검한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          "3x^2 - 7x - 2 = 0"
        ],
        "condition": [
          "x = (A ± √B)/6"
        ],
        "goal": [
          "A+B의 값"
        ],
        "method": [
          "근의 공식 적용"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어졌을 때 미지수 계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 대입"
    ],
    "content": "6. 이차방정식 $2x^2 + 5ax - 3a + 6 = 0$의 한 해가 $x = -3$일 때, 상수 $a$의 값은? [4.0점]",
    "choices": [
      "① $-\\dfrac{4}{3}$",
      "② $\\dfrac{2}{3}$",
      "③ $1$",
      "④ $\\dfrac{4}{3}$",
      "⑤ $2$"
    ],
    "answer": "④",
    "solution": "$x = -3$이 이차방정식의 해이므로 대입하면\n$$2(-3)^2 + 5a(-3) - 3a + 6 = 0$$\n$$18 - 15a - 3a + 6 = 0 \\implies 24 - 18a = 0$$\n$$18a = 24 \\implies a = \\dfrac{24}{18} = \\dfrac{4}{3}$$\n정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 음수 해 x=-3을 대입하여 미지수 a에 대한 일차방정식을 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "방정식에 $x = -3$을 대입해 $a$를 구한다.",
    "decisiveStep": "$-15a - 3a + 24 = 0$에서 $a = \\frac{4}{3}$로 약분하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻과 풀이",
      "l3": "이차방정식의 해",
      "l4": "미지수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "음수 해 x=-3을 대입해 부호 계산을 점검한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          "2x^2 + 5ax - 3a + 6 = 0",
          "한 해 x = -3"
        ],
        "condition": [
          "a는 상수"
        ],
        "goal": [
          "a의 값"
        ],
        "method": [
          "x=-3 대입"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근의 조건을 이용한 이차방정식 계수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "두 근의 조건"
    ],
    "content": "7. 이차방정식 $x^2 + mx + n = 0$의 두 근의 차가 $6$이고, 큰 근이 작은 근의 $\\dfrac{5}{2}$배일 때, 상수 $m, n$에 대하여 $m + 2n$의 값은? (단, 두 근은 모두 양수이다.) [4.0점]",
    "choices": [
      "① $40$",
      "② $66$",
      "③ $74$",
      "④ $80$",
      "⑤ $94$"
    ],
    "answer": "②",
    "solution": "작은 근을 $2k$ ($k > 0$)라 하면 큰 근은 $2k \\times \\dfrac{5}{2} = 5k$이다.\n두 근의 차가 $6$이므로\n$$5k - 2k = 6 \\implies 3k = 6 \\implies k = 2$$\n따라서 두 근은 $4$와 $10$이고, 이차항의 계수가 $1$인 이차방정식은\n$$(x - 4)(x - 10) = 0 \\implies x^2 - 14x + 40 = 0$$\n이므로 $m = -14$, $n = 40$이다.\n그러므로 $m + 2n = -14 + 2 \\times 40 = 66$이다. 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차와 비 조건으로 두 근을 구한 뒤 이차방정식을 세워 계수를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "작은 근을 $2k$, 큰 근을 $5k$로 두어 두 근 $4, 10$을 구하고 $(x-4)(x-10)=0$을 전개한다.",
    "decisiveStep": "$m=-14, n=40$을 구해 $m+2n=66$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식 구하기",
      "l4": "두 근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
      "templateKey": null,
      "why": "양수 두 근 조건을 명시하고 $m+2n$ 계산으로 목표를 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2 + mx + n = 0",
          "두 근의 차 6",
          "큰 근 = 작은 근 × 5/2"
        ],
        "condition": [
          "두 근은 양수"
        ],
        "goal": [
          "m + 2n의 값"
        ],
        "method": [
          "비례식 미지수 설정 후 식 전개"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 풀이와 계수 연계 방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "완전제곱식"
    ],
    "content": "8. 이차방정식 $x^2 - 5x + 2 = 0$을 $(x + a)^2 = b$의 꼴로 나타내어 해를 구하면 $x = \\dfrac{c \\pm \\sqrt{d}}{2}$이다. 이때 이차방정식 $(-2a - 3)x^2 + (4b - d + 5)x - (2c + 2) = 0$의 음수인 해는? (단, $a, b, c, d$는 유리수) [4.0점]",
    "choices": [
      "① $x = -6$",
      "② $x = -5$",
      "③ $x = -4$",
      "④ $x = -3$",
      "⑤ $x = -2$"
    ],
    "answer": "③",
    "solution": "$x^2 - 5x + 2 = 0$을 완전제곱식 꼴로 변형하면\n$$x^2 - 5x + \\dfrac{25}{4} = -2 + \\dfrac{25}{4} \\implies \\left(x - \\dfrac{5}{2}\\right)^2 = \\dfrac{17}{4}$$\n이므로 $a = -\\dfrac{5}{2}$, $b = \\dfrac{17}{4}$이고,\n$$x = \\dfrac{5 \\pm \\sqrt{17}}{2}$$\n이므로 $c = 5$, $d = 17$이다.\n이를 두 번째 이차방정식의 계수에 대입하면\n$$-2a - 3 = 5 - 3 = 2, \\quad 4b - d + 5 = 17 - 17 + 5 = 5, \\quad -(2c + 2) = -12$$\n따라서 $2x^2 + 5x - 12 = 0$이고 인수분해하면 $(2x - 3)(x + 4) = 0$이므로 $x = \\dfrac{3}{2}$ 또는 $x = -4$이다.\n그러므로 음수인 해는 $x = -4$이다. 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 풀이로 얻은 유리수 성분 a, b, c, d를 새로운 이차방정식에 대입해 인수분해로 푸는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식으로 $a, b, c, d$를 구해 두 번째 방정식의 계수를 계산한 뒤 인수분해한다.",
    "decisiveStep": "$2x^2+5x-12=0 \\implies (2x-3)(x+4)=0$에서 음수 근 $x=-4$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "완전제곱식 이용 풀이",
      "l4": "계수 연계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "홀수 일차항 방정식 $x^2-5x+2=0$에서 출발하는 새로운 연계 방정식으로 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2 - 5x + 2 = 0",
          "(x+a)^2=b",
          "x=(c±√d)/2"
        ],
        "condition": [
          "a, b, c, d 유리수"
        ],
        "goal": [
          "두 번째 방정식의 음수 해"
        ],
        "method": [
          "완전제곱식 변형 후 대입·인수분해"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "무리수 근이 주어진 이차방정식의 미지수 결정",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식"
    ],
    "content": "9. 이차방정식 $x^2 + 4x - 3k^2 + 7k = 0$의 한 근이 $-2 + \\sqrt{10}$일 때, 양의 유리수 $k$의 값은? [4.0점]",
    "choices": [
      "① $2$",
      "② $3$",
      "③ $4$",
      "④ $5$",
      "⑤ $6$"
    ],
    "answer": "②",
    "solution": "주어진 이차방정식을 완전제곱식 꼴로 변형하면\n$$(x + 2)^2 = 4 + 3k^2 - 7k$$\n이므로 근은 $x = -2 \\pm \\sqrt{3k^2 - 7k + 4}$이다.\n한 근이 $-2 + \\sqrt{10}$이므로\n$$3k^2 - 7k + 4 = 10 \\implies 3k^2 - 7k - 6 = 0$$\n$$(3k + 2)(k - 3) = 0$$\n$k$는 양의 유리수이므로 $k = 3$이다. 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식으로 변형해 근호 안의 식이 10과 같다는 k의 이차방정식을 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+2)^2 = 3k^2-7k+4$에서 우변이 $10$과 같음을 이용해 $k$에 대한 이차방정식을 푼다.",
    "decisiveStep": "$(3k+2)(k-3)=0$에서 양의 유리수 $k=3$을 선택하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "완전제곱식 이용 풀이",
      "l4": "미지수 k 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
      "templateKey": null,
      "why": "음수 유리수 부분 -2+√10과 3k^2 계수로 변형한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2+4x-3k^2+7k=0",
          "한 근 -2+√10"
        ],
        "condition": [
          "k는 양의 유리수"
        ],
        "goal": [
          "k의 값"
        ],
        "method": [
          "완전제곱식 변형 후 근호 내부 비교"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "치환을 이용한 이차방정식 풀이와 새로운 방정식의 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "치환",
      "두 근의 차"
    ],
    "content": "10. 이차방정식 $\\left(\\dfrac{x}{2} + 1\\right)^2 - 3\\left(\\dfrac{x}{2} + 1\\right) = 14 - 2\\left(-1 - \\dfrac{x}{2}\\right)$의 두 근을 $\\alpha, \\beta$라 할 때, 이차방정식 $x^2 - (\\alpha + 2\\beta + 4)x - 12 = 0$의 두 근의 차는? (단, $\\alpha > \\beta$) [5.0점]",
    "choices": [
      "① $5$",
      "② $6$",
      "③ $7$",
      "④ $8$",
      "⑤ $9$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{x}{2} + 1 = A$로 치환하면 $-1 - \\dfrac{x}{2} = -A$이므로 주어진 방정식은\n$$A^2 - 3A = 14 + 2A \\implies A^2 - 5A - 14 = 0$$\n$$(A - 7)(A + 2) = 0 \\implies A = 7 \\text{ 또는 } A = -2$$\n따라서 $\\dfrac{x}{2} + 1 = 7$에서 $x = 12$, $\\dfrac{x}{2} + 1 = -2$에서 $x = -6$이다.\n$\\alpha > \\beta$이므로 $\\alpha = 12$, $\\beta = -6$이고, $\\alpha + 2\\beta + 4 = 12 + 2(-6) + 4 = 4$이다.\n이를 두 번째 방정식에 대입하면\n$$x^2 - 4x - 12 = 0 \\implies (x - 6)(x + 2) = 0$$\n따라서 두 근은 $6$과 $-2$이므로 두 근의 차는 $6 - (-2) = 8$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분을 치환해 두 근을 구한 뒤 새로운 이차방정식의 두 근의 차를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\\frac{x}{2}+1 = A$로 치환할 때 우변 $-1-\\frac{x}{2}=-A$ 부호 처리에 주의해 $\\alpha, \\beta$를 구한다.",
    "decisiveStep": "$\u0007lpha=12, \beta=-6$을 대입해 $x^2-4x-12=0$의 두 근 $6, -2$의 차 $8$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "복잡한 이차방정식",
      "l4": "치환과 두 근의 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
      "templateKey": null,
      "why": "부호 반전 치환 -1-x/2=-A와 새로운 선형 결합 계수 α+2β+4로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          "치환형 이차방정식",
          "두 근 α>β"
        ],
        "condition": [
          "x^2-(α+2β+4)x-12=0"
        ],
        "goal": [
          "두 근의 차"
        ],
        "method": [
          "치환 풀이 후 대입·인수분해"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "유리수 근을 갖기 위한 자연수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "유리수 근"
    ],
    "content": "11. 이차방정식 $x^2 - 4x + a - 6 = 0$의 근이 모두 유리수가 되도록 하는 모든 자연수 $a$의 값의 합은? [5.0점]",
    "choices": [
      "① $26$",
      "② $22$",
      "③ $20$",
      "④ $16$",
      "⑤ $15$"
    ],
    "answer": "①",
    "solution": "주어진 이차방정식을 완전제곱식 꼴로 고치면\n$$(x - 2)^2 = 4 - a + 6 = 10 - a$$\n근이 모두 유리수가 되려면 $10 - a$가 $0$ 또는 자연수의 제곱(완전제곱수)이어야 한다.\n$a$가 자연수이므로 $10 - a < 10$이고, 가능한 $10 - a$의 값은 $0, 1, 4, 9$이다.\n각각에 대하여 $a = 10, 9, 6, 1$이므로 모든 자연수 $a$의 값의 합은\n$$10 + 9 + 6 + 1 = 26$$\n정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 변형 후 우변이 0 또는 제곱수가 되도록 하는 자연수 a를 모두 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-2)^2 = 10 - a$로 변형해 $10-a$가 $0, 1, 4, 9$가 되는 자연수 $a$를 구한다.",
    "decisiveStep": "$10-a=0$인 경우($a=10$)까지 빠뜨리지 않고 모두 더하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 조건",
      "l4": "유리수 근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "일차항 계수 -4와 상수 10-a로 바꾸어 제곱수 0,1,4,9 모두를 탐색하게 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          "x^2 - 4x + a - 6 = 0"
        ],
        "condition": [
          "근이 모두 유리수",
          "a는 자연수"
        ],
        "goal": [
          "모든 a의 합"
        ],
        "method": [
          "완전제곱식 우변=제곱수(0 포함)"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "연속하는 세 짝수의 제곱 활용",
    "category": "이차방정식 활용",
    "tags": [
      "이차방정식",
      "활용",
      "연속하는 수"
    ],
    "content": "12. 연속하는 세 양의 짝수가 있다. 가장 큰 수의 제곱이 나머지 두 수의 제곱의 합보다 $48$만큼 작을 때, 가장 큰 짝수는? [4.0점]",
    "choices": [
      "① $14$",
      "② $12$",
      "③ $16$",
      "④ $18$",
      "⑤ $20$"
    ],
    "answer": "①",
    "solution": "연속하는 세 양의 짝수를 $x - 2$, $x$, $x + 2$ ($x > 2$)라 하면\n$$(x + 2)^2 = (x - 2)^2 + x^2 - 48$$\n$$x^2 + 4x + 4 = x^2 - 4x + 4 + x^2 - 48$$\n$$x^2 - 8x - 48 = 0 \\implies (x - 12)(x + 4) = 0$$\n$x > 2$이므로 $x = 12$이다.\n따라서 가장 큰 짝수는 $x + 2 = 14$이므로 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속하는 세 짝수를 미지수로 놓고 이차방정식을 세워 푸는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "가운데 짝수를 $x$로 두어 대칭성을 이용해 식을 간단히 정리한다.",
    "decisiveStep": "$x=12$를 구한 뒤 가장 큰 수 $x+2=14$를 답하는 단계",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "수 활용",
      "l4": "연속하는 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "연속하는 세 홀수를 연속하는 세 양의 짝수로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          "연속하는 세 양의 짝수",
          "가장 큰 수 제곱 = 나머지 둘 제곱 합 - 48"
        ],
        "condition": [
          "자연수"
        ],
        "goal": [
          "가장 큰 짝수"
        ],
        "method": [
          "x-2, x, x+2 설정 및 방정식 풀이"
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
    "conceptClusterKey": "기본형 이차함수들의 폭과 대칭성 종합",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax²의 그래프"
    ],
    "content": "13. 다음 이차함수의 그래프에 대한 설명 중 옳지 **않은** 것은? [4.0점]\n\n㉠ $y = 4x^2$ \\quad ㉡ $y = -\\dfrac{1}{3}x^2$ \\quad ㉢ $y = 2x^2$\n㉣ $y = -\\dfrac{1}{2}x^2$ \\quad ㉤ $y = -4x^2$ \\quad ㉥ $y = \\dfrac{1}{2}x^2$",
    "choices": [
      "① ㉢은 ㉠과 ㉥ 사이에 있다.",
      "② ㉠과 ㉤은 $x$축에 대하여 서로 대칭이다.",
      "③ ㉣과 ㉥은 $x$축에 대하여 서로 대칭이다.",
      "④ 아래로 볼록한 포물선은 $3$개이다.",
      "⑤ 폭이 가장 넓은 것은 ㉥이다."
    ],
    "answer": "⑤",
    "solution": "① $a > 0$인 세 그래프에서 $\\dfrac{1}{2} < 2 < 4$이므로 ㉢은 ㉠과 ㉥ 사이에 있다. (참)\n② ㉠ $y = 4x^2$과 ㉤ $y = -4x^2$은 $x$축에 대하여 서로 대칭이다. (참)\n③ ㉣ $y = -\\dfrac{1}{2}x^2$과 ㉥ $y = \\dfrac{1}{2}x^2$은 $x$축에 대하여 서로 대칭이다. (참)\n④ 아래로 볼록한 포물선($a > 0$)은 ㉠, ㉢, ㉥의 $3$개이다. (참)\n⑤ 폭이 가장 넓은 것은 $|a|$의 값이 가장 작은 ㉡($\\left|-\\dfrac{1}{3}\\right| = \\dfrac{1}{3}$)이다. (거짓)\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6개의 y=ax^2 그래프의 폭, 대칭성, 볼록 방향을 종합 비교하는 문항이다.",
    "level": "하",
    "primaryMethod": "계수 $a$의 부호와 절댓값 $|a|$를 비교해 각 보기의 정오를 판별한다.",
    "decisiveStep": "음수 계수 ㉡의 절댓값 $\\frac{1}{3}$이 ㉥의 $\\frac{1}{2}$보다 작아 폭이 가장 넓음을 확인하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=ax²의 그래프",
      "l4": "폭과 대칭성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "폭이 가장 넓은 것 판별 오류로 거짓 보기를 구성한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          "y=ax^2 식 6개"
        ],
        "condition": [
          "옳지 않은 설명"
        ],
        "goal": [
          "거짓 보기 선택"
        ],
        "method": [
          "|a| 크기 및 부호 비교"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "표준형 그래프의 꼭짓점·절편·증감 성질",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 성질"
    ],
    "content": "14. 이차함수 $y = -(x - 4)^2 + 5$의 그래프에 대한 설명 중 옳지 **않은** 것은? [4.0점]",
    "choices": [
      "① 꼭짓점의 좌표는 $(4, 5)$이다.",
      "② $y$축과 만나는 점의 $y$좌표는 $5$이다.",
      "③ 축의 방정식은 $x = 4$이다.",
      "④ $x = 4$일 때 최댓값 $5$를 갖는다.",
      "⑤ $x > 4$일 때, $x$가 증가하면 $y$는 감소한다."
    ],
    "answer": "②",
    "solution": "이차함수 $y = -(x - 4)^2 + 5$는 꼭짓점이 $(4, 5)$, 축이 $x = 4$이며 위로 볼록하다.\n$y$축과 만나는 점의 $y$좌표는 $x = 0$을 대입하면 $y = -(0 - 4)^2 + 5 = -16 + 5 = -11$이다.\n따라서 $y$좌표가 $5$라는 ②는 옳지 않다. 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 표준형에서 꼭짓점의 y좌표와 y절편을 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y$절편을 구하기 위해 $x=0$을 대입해 $-11$임을 확인한다.",
    "decisiveStep": "꼭짓점 $y$좌표 $5$와 $y$절편 $-11$을 혼동하지 않고 거짓을 찾는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "y=a(x-p)²+q의 그래프",
      "l4": "그래프의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_AXIS_AND_MONOTONICITY",
      "templateKey": null,
      "why": "위로 볼록 함수로 방향을 바꾸어 y절편 판별을 묻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -(x-4)^2 + 5"
        ],
        "condition": [
          "옳지 않은 설명"
        ],
        "goal": [
          "거짓 보기 선택"
        ],
        "method": [
          "x=0 대입 및 성질 점검"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동 역추적과 계수 합",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "평행이동"
    ],
    "content": "15. 이차함수 $y = a(x + 1)^2 - 6$의 그래프는 $y = 4(x - b)^2 + c$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다. 이때 상수 $a, b, c$에 대하여 $a + b + c$의 값은? [4.0점]",
    "choices": [
      "① $-8$",
      "② $-6$",
      "③ $-4$",
      "④ $-2$",
      "⑤ $4$"
    ],
    "answer": "③",
    "solution": "평행이동하여 두 그래프가 겹쳐지므로 $a = 4$이다.\n원래 그래프 $y = 4(x - b)^2 + c$의 꼭짓점 $(b, c)$를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동하면 $(-1, -6)$이 되므로\n$$b - 2 = -1 \\implies b = 1$$\n$$c + 3 = -6 \\implies c = -9$$\n따라서 $a + b + c = 4 + 1 + (-9) = -4$이므로 정답은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 후의 식과 원래 식의 미지수를 비교해 이동 전 꼭짓점을 역추적하는 문항이다.",
    "level": "중",
    "primaryMethod": "폭 계수 $a=4$를 구하고 꼭짓점 $(b, c)$의 이동 결과 $(-1, -6)$으로 $b, c$를 구한다.",
    "decisiveStep": "$b-2=-1, c+3=-6$에서 $b=1, c=-9$를 정확히 역산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "평행이동",
      "l4": "역추적"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "양수 계수 4와 음의 x축 이동량 -2로 부호를 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          "y=a(x+1)^2-6",
          "y=4(x-b)^2+c",
          "(-2, 3) 평행이동"
        ],
        "condition": [
          "a, b, c 상수"
        ],
        "goal": [
          "a+b+c의 값"
        ],
        "method": [
          "꼭짓점 이동 역산"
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
    "conceptClusterKey": "꼭짓점과 y절편으로 일반형 계수의 곱 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프와 식"
    ],
    "content": "16. 이차함수 $y = ax^2 + bx + c$의 그래프가 그림과 같이 꼭짓점이 $(2, -3)$이고 $y$축과 점 $(0, 5)$에서 만날 때, $abc$의 값은? (단, $a, b, c$는 상수) [4.0점]",
    "choices": [
      "① $-40$",
      "② $-60$",
      "③ $-72$",
      "④ $-80$",
      "⑤ $80$"
    ],
    "answer": "④",
    "solution": "꼭짓점이 $(2, -3)$이므로 $y = a(x - 2)^2 - 3$이라 놓을 수 있다.\n점 $(0, 5)$를 지나므로 대입하면\n$$5 = a(0 - 2)^2 - 3 = 4a - 3 \\implies 4a = 8 \\implies a = 2$$\n식을 전개하면\n$$y = 2(x - 2)^2 - 3 = 2(x^2 - 4x + 4) - 3 = 2x^2 - 8x + 5$$\n이므로 $a = 2$, $b = -8$, $c = 5$이다.\n따라서 $abc = 2 \\times (-8) \\times 5 = -80$이므로 정답은 ④이다.",
    "questionPlan": {
      "capability": "SOURCE_COORDINATE_AXES_v1",
      "curve": "2*(x-2)^2-3",
      "points": {
        "V": [
          2,
          -3
        ],
        "B": [
          0,
          5
        ]
      },
      "caption": "꼭짓점이 (2, -3)이고 y축과 점 (0, 5)에서 만나는 아래로 볼록한 포물선"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 꼭짓점과 y절편을 읽어 표준형을 세운 뒤 전개하여 abc를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형에 $(0, 5)$를 대입해 $a=2$를 구하고 전개해 $b, c$를 찾는다.",
    "decisiveStep": "$2x^2 - 8x + 5$에서 $abc = -80$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 식",
      "l4": "계수의 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "아래로 볼록한 그래프(꼭짓점 제4사분면)로 방향을 반전한다."
    },
    "crossConceptKeys": [
      "CC_POINT_ON_CURVE_SUBSTITUTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          "꼭짓점 (2, -3)",
          "y절편 (0, 5)"
        ],
        "condition": [
          "y=ax^2+bx+c"
        ],
        "goal": [
          "abc의 값"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "포물선의 대칭성과 도형 성질 종합",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "대칭성",
      "삼각형 넓이"
    ],
    "content": "17. 그림과 같이 이차함수 $y = -x^2 + 6x - 5$의 그래프에서 꼭짓점을 $\\text{A}$, $y$축과의 교점을 $\\text{C}$, $x$축과의 두 교점을 $\\text{B}, \\text{D}$라 하고, 이차함수 그래프 위의 점 $\\text{E}$에 대하여 선분 $\\text{CE}$는 $x$축과 평행할 때, 다음 중 옳은 것은? [4.0점]",
    "choices": [
      "① 함수의 최댓값은 $3$이다.",
      "② $\\overline{\\text{BD}}$의 길이는 $6$이다.",
      "③ 점 $\\text{A}$의 좌표는 $(3, 5)$이다.",
      "④ $\\triangle\\text{ACE}$의 넓이는 $27$이다.",
      "⑤ 축의 방정식은 $x = 6$이다."
    ],
    "answer": "④",
    "solution": "$y = -x^2 + 6x - 5 = -(x - 3)^2 + 4$이므로 꼭짓점 $\\text{A}(3, 4)$, 축의 방정식은 $x = 3$, 최댓값은 $4$이다.\n$y = 0$을 대입하면 $-(x - 1)(x - 5) = 0$이므로 $\\text{B}(1, 0)$, $\\text{D}(5, 0)$이고 $\\overline{\\text{BD}} = 5 - 1 = 4$이다.\n점 $\\text{C}$의 좌표는 $(0, -5)$이고 선분 $\\text{CE}$가 $x$축과 평행하므로 축 $x = 3$에 대한 대칭성에 의해 $\\text{E}(6, -5)$이다.\n따라서 $\\overline{\\text{CE}} = 6$, 높이는 $4 - (-5) = 9$이므로\n$$\\triangle\\text{ACE} = \\dfrac{1}{2} \\times 6 \\times 9 = 27$$\n정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y=-x^2+6x-5의 꼭짓점 A(3,4), x절편 B(1,0), D(5,0), y절편 C(0,-5), 대칭점 E(6,-5) 및 삼각형 ACE 작도 엔진 연동 대기",
      "diagramType": "parabola_triangle_ACE",
      "elements": [
        "포물선 y=-x^2+6x-5",
        "점 A, B, C, D, E",
        "수평 선분 CE",
        "삼각형 ACE"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 꼭짓점, x절편, y절편과 축에 대한 대칭점 E로 이루어지는 삼각형의 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형과 인수분해로 $\\text{A}, \\text{B}, \\text{C}, \\text{D}$를 구하고, 대칭축 $x=3$으로 $\\text{E}(6, -5)$를 찾는다.",
    "decisiveStep": "$\\overline{\\text{CE}}=6$, 높이 $4-(-5)=9$로 $\\triangle\\text{ACE}=27$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 도형",
      "l4": "대칭성과 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_X_INTERCEPTS_DISTANCE",
      "templateKey": null,
      "why": "정수 x절편을 갖는 식 y=-x^2+6x-5로 바꾸어 △ACE 넓이를 묻는다."
    },
    "crossConceptKeys": [
      "CC_PARABOLA_AXIS_SYMMETRY",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -x^2 + 6x - 5",
          "CE // x축"
        ],
        "condition": [
          "A 꼭짓점, C y절편, B·D x절편"
        ],
        "goal": [
          "옳은 설명 고르기"
        ],
        "method": [
          "표준형·x절편·대칭점 계산"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수의 꼭짓점 일치 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점"
    ],
    "content": "18. 이차함수 $y = -3x^2 - 18x - 22$의 그래프와 $y = x^2 + 2px + q$의 그래프의 꼭짓점이 일치할 때, $p + q$의 값은? (단, $p, q$는 상수) [4.0점]",
    "choices": [
      "① $7$",
      "② $11$",
      "③ $13$",
      "④ $15$",
      "⑤ $17$"
    ],
    "answer": "⑤",
    "solution": "먼저 $y = -3x^2 - 18x - 22$를 표준형으로 고치면\n$$y = -3(x^2 + 6x + 9 - 9) - 22 = -3(x + 3)^2 + 27 - 22 = -3(x + 3)^2 + 5$$\n이므로 꼭짓점의 좌표는 $(-3, 5)$이다.\n따라서 $y = x^2 + 2px + q$의 그래프도 꼭짓점이 $(-3, 5)$이고 $x^2$의 계수가 $1$이므로\n$$y = (x + 3)^2 + 5 = x^2 + 6x + 14$$\n그러므로 $2p = 6 \\implies p = 3$, $q = 14$이고, $p + q = 3 + 14 = 17$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 이차함수의 꼭짓점을 구한 뒤 다른 일반형 이차함수의 계수를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$-3$으로 묶어 꼭짓점 $(-3, 5)$를 구하고 $(x+3)^2+5$를 전개해 $p, q$를 비교한다.",
    "decisiveStep": "$2p=6$에서 $p=3$, 상수항 $q=14$를 구해 $p+q=17$을 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "표준형과 일반형",
      "l4": "꼭짓점 일치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "음수 계수 -3과 +2px 항으로 부호를 전환하고 p+q를 묻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          "y=-3x^2-18x-22",
          "y=x^2+2px+q"
        ],
        "condition": [
          "꼭짓점 일치"
        ],
        "goal": [
          "p+q의 값"
        ],
        "method": [
          "표준형 변형 후 전개 계수 비교"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 직선 위에 있을 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "일차함수 연계"
    ],
    "content": "19. 이차함수 $y = 2(x - p)^2 + p^2 - 4$의 그래프의 꼭짓점이 직선 $y = 3x + 6$ 위에 있을 때, 상수 $p$의 값은? (단, $p > 0$) [4.0점]",
    "choices": [
      "① $2$",
      "② $5$",
      "③ $6$",
      "④ $8$",
      "⑤ $10$"
    ],
    "answer": "②",
    "solution": "이차함수 $y = 2(x - p)^2 + p^2 - 4$의 그래프의 꼭짓점의 좌표는 $(p, p^2 - 4)$이다.\n이 꼭짓점이 직선 $y = 3x + 6$ 위에 있으므로 대입하면\n$$p^2 - 4 = 3p + 6 \\implies p^2 - 3p - 10 = 0$$\n$$(p - 5)(p + 2) = 0$$\n$p > 0$이므로 $p = 5$이다. 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형의 꼭짓점 좌표를 직선의 방정식에 대입해 미지수 p에 대한 이차방정식을 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(p, p^2-4)$를 $y=3x+6$에 대입해 $p>0$인 근을 구한다.",
    "decisiveStep": "$p^2-3p-10=0$을 인수분해해 $p=5$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "꼭짓점의 위치",
      "l4": "직선 위의 꼭짓점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "p>0 조건과 정수 해가 나오는 직선으로 전환한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          "y=2(x-p)^2+p^2-4",
          "직선 y=3x+6"
        ],
        "condition": [
          "꼭짓점이 직선 위",
          "p > 0"
        ],
        "goal": [
          "상수 p의 값"
        ],
        "method": [
          "꼭짓점 대입 후 이차방정식 풀이"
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
    "conceptClusterKey": "두 포물선 사이에 내접하는 정사각형의 넓이",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "정사각형",
      "넓이"
    ],
    "content": "20. 그림과 같이 점 $\\text{A}, \\text{B}$는 이차함수 $y = ax^2$의 그래프 위의 점이고, 점 $\\text{C}, \\text{D}$는 이차함수 $y = -x^2$의 그래프 위의 점이다. $\\overline{\\text{BC}}, \\overline{\\text{AD}}$는 $y$축에 평행하고 $\\overline{\\text{AB}}, \\overline{\\text{CD}}$는 $x$축에 평행하며 $\\square\\text{ABCD}$는 정사각형이다. $\\overline{\\text{AD}}$가 $x$축과 만나는 점을 $\\text{E}$라고 하고 $\\overline{\\text{AE}} : \\overline{\\text{ED}} = 2 : 3$일 때, $\\square\\text{ABCD}$의 넓이는? (단, $a > 0$) [5.0점]",
    "choices": [
      "① $\\dfrac{64}{9}$",
      "② $\\dfrac{81}{16}$",
      "③ $\\dfrac{100}{9}$",
      "④ $\\dfrac{144}{25}$",
      "⑤ $\\dfrac{169}{25}$"
    ],
    "answer": "④",
    "solution": "제$1$사분면과 제$4$사분면 쪽에 있는 변 $\\text{AD}$와 $x$축의 교점 $\\text{E}$의 좌표를 $(t, 0)$ ($t > 0$)이라 하자.\n점 $\\text{D}$는 $y = -x^2$ 위의 점이므로 $\\text{D}(t, -t^2)$이고, $\\overline{\\text{ED}} = t^2$이다.\n$\\overline{\\text{AE}} : \\overline{\\text{ED}} = 2 : 3$이므로 $\\overline{\\text{AE}} = \\dfrac{2}{3}t^2$이고, 정사각형의 세로 길이는\n$$\\overline{\\text{AD}} = \\overline{\\text{AE}} + \\overline{\\text{ED}} = \\dfrac{2}{3}t^2 + t^2 = \\dfrac{5}{3}t^2$$\n한편 포물선이 $y$축에 대하여 대칭이므로 정사각형의 가로 길이는 $\\overline{\\text{AB}} = 2t$이다.\n$\\square\\text{ABCD}$가 정사각형이므로\n$$\\dfrac{5}{3}t^2 = 2t \\implies t = \\dfrac{6}{5}\\ (t > 0)$$\n따라서 정사각형의 한 변의 길이는 $2t = \\dfrac{12}{5}$이므로 넓이는 $\\left(\\dfrac{12}{5}\\right)^2 = \\dfrac{144}{25}$이다. 정답은 ④이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 포물선 y=ax^2과 y=-x^2 위에 꼭짓점을 두고 x축과 점 E에서 만나며 AE:ED=2:3인 정사각형 ABCD 작도 엔진 연동 대기",
      "diagramType": "two_parabolas_rectangle_ratio",
      "elements": [
        "y=ax^2 (A, B)",
        "y=-x^2 (C, D)",
        "정사각형 ABCD",
        "x축 교점 E"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축에 대칭인 두 포물선 사이에 걸쳐 있는 정사각형의 내분비 조건으로 좌표를 구하고 넓이를 계산하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$\text{E}(t, 0)$에서 $\\overline{\\text{ED}}=t^2$을 구하고 비 $2:3$으로 세로 길이 $\\frac{5}{3}t^2$을 세워 가로 $2t$와 같게 둔다.",
    "decisiveStep": "$\\frac{5}{3}t^2 = 2t$에서 $t=\\frac{6}{5}$를 구해 한 변 $\\frac{12}{5}$의 제곱 $\\frac{144}{25}$를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 도형",
      "l4": "두 포물선과 정사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "선분 길이의 비를 2:3으로 바꾸어 분수 해와 넓이를 계산하게 한다."
    },
    "crossConceptKeys": [
      "CC_PARABOLA_AXIS_SYMMETRY",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          "A, B는 y=ax^2 위",
          "C, D는 y=-x^2 위",
          "AE : ED = 2 : 3"
        ],
        "condition": [
          "정사각형 ABCD"
        ],
        "goal": [
          "정사각형 ABCD의 넓이"
        ],
        "method": [
          "대칭성 및 길이 비 식 세우기"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "모든 사분면을 지나기 위한 계수 조건",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면 조건"
    ],
    "content": "21. 이차함수 $y = ax^2 + bx + c$는 $x = -2$일 때 최솟값이 $-8$이고 그 그래프가 모든 사분면을 지난다. 이때 상수 $a$의 값의 범위는? [4.0점]",
    "choices": [
      "① $0 < a < 2$",
      "② $a > 2$",
      "③ $0 < a \\le 2$",
      "④ $a \\ge 2$",
      "⑤ $-2 < a < 0$"
    ],
    "answer": "①",
    "solution": "$x = -2$일 때 최솟값이 $-8$이므로 $a > 0$이고 $y = a(x + 2)^2 - 8$이다.\n꼭짓점 $(-2, -8)$이 제$3$사분면에 있고 아래로 볼록하므로 그래프는 항상 제$1, 2, 3$사분면을 지난다.\n따라서 그래프가 제$4$사분면($x > 0, y < 0$)까지 모두 지나려면 $x = 0$일 때의 $y$의 값($y$절편)이 $0$보다 작아야 한다.\n$$a(0 + 2)^2 - 8 < 0 \\implies 4a - 8 < 0 \\implies a < 2$$\n$a > 0$과 공통 범위를 구하면 $0 < a < 2$이다. 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 포물선이 모든 사분면을 지나기 위한 y절편의 경계 부등식을 세우는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "꼭짓점이 제3사분면에 있으므로 제4사분면을 지나려면 $y$절편이 음수($y(0) < 0$)여야 함을 이용한다.",
    "decisiveStep": "$a > 0$과 $4a - 8 < 0$을 결합해 $0 < a < 2$(등호 제외)를 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "그래프의 위치",
      "l4": "사분면 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
      "templateKey": null,
      "why": "최댓값 조건에서 최솟값(-2, -8) 조건으로 방향을 반전한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_21",
      "format": "객관식",
      "slots": {
        "given": [
          "x=-2에서 최솟값 -8"
        ],
        "condition": [
          "모든 사분면을 지남"
        ],
        "goal": [
          "상수 a의 값의 범위"
        ],
        "method": [
          "표준형과 y절편<0 부등식"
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
    "conceptClusterKey": "포물선의 절편과 꼭짓점으로 이루어진 사각형 넓이",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "사각형 넓이"
    ],
    "content": "22. 그림과 같이 이차함수 $y = x^2 + 4x - 5$의 그래프가 $x$축의 음의 부분과 만나는 점을 $\\text{A}$, 꼭짓점을 $\\text{B}$, $y$축과 만나는 점을 $\\text{C}$라고 할 때, 사각형 $\\text{OABC}$의 넓이는? (단, $\\text{O}$는 원점이다.) [4.0점]",
    "choices": [
      "① $\\dfrac{45}{2}$",
      "② $25$",
      "③ $\\dfrac{51}{2}$",
      "④ $27$",
      "⑤ $\\dfrac{55}{2}$"
    ],
    "answer": "⑤",
    "solution": "$y = x^2 + 4x - 5 = (x + 5)(x - 1) = (x + 2)^2 - 9$이므로\n$\\text{A}(-5, 0)$, $\\text{B}(-2, -9)$, $\\text{C}(0, -5)$이다.\n사각형 $\\text{OABC}$의 넓이는 두 삼각형 $\\triangle\\text{OAB}$와 $\\triangle\\text{OBC}$의 넓이의 합과 같다.\n$$\\triangle\\text{OAB} = \\dfrac{1}{2} \\times \\overline{\\text{OA}} \\times 9 = \\dfrac{1}{2} \\times 5 \\times 9 = \\dfrac{45}{2}$$\n$$\\triangle\\text{OBC} = \\dfrac{1}{2} \\times \\overline{\\text{OC}} \\times 2 = \\dfrac{1}{2} \\times 5 \\times 2 = 5$$\n따라서 $\\square\\text{OABC} = \\dfrac{45}{2} + 5 = \\dfrac{55}{2}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "capability": "SOURCE_COORDINATE_AXES_v1",
      "curve": "x^2+4*x-5",
      "points": {
        "A": [
          -5,
          0
        ],
        "B": [
          -2,
          -9
        ],
        "C": [
          0,
          -5
        ]
      },
      "caption": "이차함수 y=x^2+4x-5의 음의 x절편 A, 꼭짓점 B, y절편 C와 원점 O로 이루어진 사각형 OABC"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면에 위치한 사각형 OABC를 두 삼각형으로 분할해 넓이를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x$절편 $\\text{A}$, 꼭짓점 $\\text{B}$, $y$절편 $\\text{C}$를 구한 뒤 $\\triangle\\text{OAB} + \\triangle\\text{OBC}$로 분할한다.",
    "decisiveStep": "$\\overline{\\text{OB}}$로 나누어 $\\frac{45}{2} + 5 = \\frac{55}{2}$를 계산하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "그래프와 도형",
      "l4": "사각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "꼭짓점이 제3사분면에 놓이도록 식을 설계해 볼록 사각형 분할 넓이를 구하게 한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_22",
      "format": "객관식",
      "slots": {
        "given": [
          "y = x^2 + 4x - 5"
        ],
        "condition": [
          "A 음의 x절편, B 꼭짓점, C y절편"
        ],
        "goal": [
          "사각형 OABC의 넓이"
        ],
        "method": [
          "좌표 구하기 및 삼각형 분할"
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
    "conceptClusterKey": "이차함수의 최댓값 활용(물 로켓)",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "활용",
      "최댓값"
    ],
    "content": "23. 지면으로부터 $20\\text{ m}$ 높이의 건물 꼭대기에서 똑바로 위로 쏘아 올린 물 로켓이 $x$초 후에 지면으로부터 $y\\text{ m}$의 높이에 도달한다고 할 때, $y = -5x^2 + 30x + 20$인 관계가 있다고 한다. 이 물 로켓이 가장 높이 올라갈 때까지 걸린 시간(초)과 그때의 최대 높이($\\text{m}$)의 수치의 합은? [4.0점]",
    "choices": [
      "① $68$",
      "② $65$",
      "③ $62$",
      "④ $48$",
      "⑤ $23$"
    ],
    "answer": "①",
    "solution": "주어진 식을 표준형으로 변형하면\n$$y = -5(x^2 - 6x + 9 - 9) + 20 = -5(x - 3)^2 + 45 + 20 = -5(x - 3)^2 + 65$$\n따라서 가장 높이 올라갈 때까지 걸린 시간은 $3$초이고, 그때의 최대 높이는 $65\\text{ m}$이다.\n구하는 합은 $3 + 65 = 68$이므로 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고 높이에 도달한 시간과 그때의 최대 높이를 모두 구해 더하도록 목표를 확장한 활용 문항이다.",
    "level": "중",
    "primaryMethod": "표준형으로 변형해 꼭짓점 $(3, 65)$의 두 좌표를 모두 구한다.",
    "decisiveStep": "$x=3$과 $y=65$를 더해 $68$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "이차함수의 활용",
      "l4": "최댓값과 시간"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
      "templateKey": null,
      "why": "시간만 묻던 원문에서 시간과 최대 높이의 합을 묻도록 목표를 전환한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_APPLIED_MODEL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_23",
      "format": "객관식",
      "slots": {
        "given": [
          "y = -5x^2 + 30x + 20"
        ],
        "condition": [
          "가장 높이 올라갈 때"
        ],
        "goal": [
          "시간과 최대 높이의 합"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "conceptClusterKey": "직사각형 위를 움직이는 두 점이 만드는 삼각형 넓이의 최댓값",
    "category": "이차함수 활용",
    "tags": [
      "이차함수",
      "동점",
      "삼각형 넓이 최댓값"
    ],
    "content": "24. 그림과 같이 $\\overline{\\text{AB}} = 10\\text{ cm}$, $\\overline{\\text{AD}} = 16\\text{ cm}$인 직사각형 $\\text{ABCD}$에서 점 $\\text{P}$는 매초 $1\\text{ cm}$의 속력으로 점 $\\text{A}$에서 점 $\\text{B}$까지 $\\overline{\\text{AB}}$ 위를 움직이고, 점 $\\text{Q}$는 매초 $2\\text{ cm}$의 속력으로 $\\overline{\\text{BE}} = 4\\text{ cm}$인 $\\overline{\\text{BC}}$ 위의 점 $\\text{E}$에서 점 $\\text{C}$까지 $\\overline{\\text{EC}}$ 위를 움직인다. 두 점 $\\text{P}, \\text{Q}$가 동시에 출발할 때, $\\triangle\\text{PBQ}$의 최대 넓이는? (단, 단위는 $\\text{cm}^2$이다.) [5.0점]",
    "choices": [
      "① $20$",
      "② $32$",
      "③ $36$",
      "④ $40$",
      "⑤ $48$"
    ],
    "answer": "③",
    "solution": "두 점 $\\text{P}, \\text{Q}$가 출발한 지 $t$초 후의 선분의 길이를 나타내면\n$$\\overline{\\text{PB}} = 10 - t, \\quad \\overline{\\text{BQ}} = 4 + 2t$$\n(단, $\\overline{\\text{EC}} = 16 - 4 = 12\\text{ cm}$이므로 $0 \\le t \\le 6$이다.)\n따라서 $\\triangle\\text{PBQ}$의 넓이 $S$는\n$$S = \\dfrac{1}{2}(10 - t)(4 + 2t) = (10 - t)(t + 2) = -t^2 + 8t + 20$$\n$$= -(t - 4)^2 + 36$$\n$t = 4$는 범위 $0 \\le t \\le 6$ 안에 있으므로 $t = 4$초일 때 최대 넓이는 $36\\text{ cm}^2$이다. 정답은 ③이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "직사각형 ABCD(가로 16, 세로 10)의 변 AB 위의 점 P와 변 EC(BE=4) 위의 점 Q로 이루어진 삼각형 PBQ 작도 엔진 연동 대기",
      "diagramType": "rectangle_moving_points_triangle",
      "elements": [
        "직사각형 ABCD (16x10)",
        "AB 위 동점 P",
        "BC 위 점 E (BE=4) 및 동점 Q",
        "삼각형 PBQ"
      ]
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형의 두 변 위를 서로 다른 속력으로 움직이는 두 동점이 이루는 직각삼각형 넓이의 최댓값을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$t$초 후 $\\overline{\\text{PB}}=10-t$, $\\overline{\\text{BQ}}=4+2t$로 넓이 이차식을 세워 표준형으로 고친다.",
    "decisiveStep": "속력에 따른 $t$의 범위 $0 \\le t \\le 6$ 안에 꼭짓점 $t=4$가 포함됨을 확인해 최댓값 $36$을 구하는 단계",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 최댓값과 최솟값",
      "l3": "이차함수의 활용",
      "l4": "동점과 넓이 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
      "templateKey": null,
      "why": "직사각형 크기와 초기 거리 BE=4를 새로 설계해 정수 최댓값 36이 나오도록 구성한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_APPLIED_MODEL",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_17_DGDD_1F_U2_24",
      "format": "객관식",
      "slots": {
        "given": [
          "AB=10, AD=16, BE=4",
          "P 1cm/s, Q 2cm/s"
        ],
        "condition": [
          "동시 출발"
        ],
        "goal": [
          "삼각형 PBQ의 최대 넓이"
        ],
        "method": [
          "t에 대한 넓이 이차함수 표준형 변형"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
