/* 2019학년도 순천고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "19_순천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "19_순천고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "19_순천고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/19_순천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "generatedAt": "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "켤레복소수"
    ],
    "content": "실수 $a$, $b$에 대하여 이차방정식 $x^2+ax+b=0$의 한 근이 $2-\\sqrt{2}i$일 때, $a^2+b^2$의 값을 구하면? (단, $i=\\sqrt{-1}$) (3.9점)",
    "choices": [
      "$20$",
      "$52$",
      "$36$",
      "$40$",
      "$64$"
    ],
    "answer": "②",
    "solution": "계수가 모두 실수이므로 한 근이 $2-\\sqrt{2}i$이면 그 켤레복소수 $2+\\sqrt{2}i$도 근이다.\n근과 계수의 관계에 의하여\n$$-a=(2-\\sqrt{2}i)+(2+\\sqrt{2}i)=4 \\implies a=-4$$\n$$b=(2-\\sqrt{2}i)(2+\\sqrt{2}i)=4+2=6$$\n따라서 $a^2+b^2=(-4)^2+6^2=16+36=52$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 이차방정식의 켤레근 성질로 계수를 구해 제곱의 합을 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근과 근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $a+b$ 계산을 $a^2+b^2$으로 바꾼 실계수 켤레근 기본 문항이다.",
    "level": "하",
    "primaryMethod": "실계수 조건에서 켤레근 $2+\\sqrt{2}i$를 찾고 합과 곱으로 $a=-4, b=6$을 구한 뒤 $a^2+b^2$을 계산한다.",
    "decisiveStep": "$(2-\\sqrt{2}i)(2+\\sqrt{2}i)=2^2+(\\sqrt{2})^2=6$임을 부호 실수 없이 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "high1.json H1-RPM-031(DIRECT_ACTIVE): 실계수 이차방정식 켤레근으로 a^2+b^2 계산"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$에 대하여"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "그 켤레복소수 $2+\\sqrt{2}i$도 근이다.",
            "evidenceType": "IMPLIED",
            "justification": "실계수 이차방정식의 켤레근 성질을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+ax+b=0$의 한 근이"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "실계수 켤레근과 근과 계수의 관계로 a, b를 구해 제곱의 합을 계산함"
      },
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$-1\\le x\\le 4$에서 이차함수 $y=2x^2-8x+5$의 최댓값과 최솟값의 차를 구하면? (3.9점)",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$20$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$y=2x^2-8x+5=2(x-2)^2-3$에서 축 $x=2$가 구간 $-1\\le x\\le 4$에 포함된다.\n아래로 볼록하므로 $x=2$일 때 최솟값은 $-3$이다.\n축 $x=2$로부터 더 멀리 떨어진 경계값 $x=-1$에서 최댓값을 가지므로\n최댓값은 $2(-1-2)^2-3=18-3=15$이다.\n따라서 최댓값과 최솟값의 차는 $15-(-3)=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간에서 아래로 볼록 이차함수의 최댓값과 최솟값의 차를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 구간 양 끝점 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항을 양수로 반전시키고 최댓값과 최솟값의 차를 구하도록 목표를 전환한 문항이다.",
    "level": "하",
    "primaryMethod": "표준형 $2(x-2)^2-3$에서 꼭짓점 최솟값 $-3$과 가장 먼 끝점 $x=-1$의 최댓값 $15$의 차를 구한다.",
    "decisiveStep": "축 $x=2$에서 $x=-1$까지의 거리가 $3$, $x=4$까지의 거리가 $2$이므로 $x=-1$에서 최대임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 제한 구간 아래로 볼록 이차함수 최대·최소 차"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차를 구하면?"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축 $x=2$가 구간 $-1\\le x\\le 4$에 포함된다.",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축 위치와 끝점 거리 비교로 최대·최소를 판정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2-8x+5$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차를 구하면?"
          }
        ]
      },
      "reasons": {
        "method": "표준형으로 꼭짓점 최솟값과 경계 최댓값을 구해 차를 계산함"
      },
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용",
    "tags": [
      "이차함수",
      "최솟값"
    ],
    "content": "이차함수 $y=x^2-2ax+b$가 $x=-3$일 때 최솟값 $-4$를 가진다. 이때 두 상수 $a$, $b$에 대하여 $a-b$의 값을 구하면? (3.9점)",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-2$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$y=x^2-2ax+b=(x-a)^2+b-a^2$이므로 $x=a$일 때 최솟값 $b-a^2$을 가진다.\n$x=-3$일 때 최솟값 $-4$를 가지므로\n$$a=-3,\\quad b-(-3)^2=-4 \\implies b-9=-4 \\implies b=5$$\n따라서 $a-b=-3-5=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "아래로 볼록 이차함수의 최솟값 조건으로 두 상수를 구해 차를 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 대입 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록·최댓값 조건을 아래로 볼록·최솟값 조건으로 바꾸고 $a-b$를 구하게 한 문항이다.",
    "level": "하",
    "primaryMethod": "표준형 $(x-a)^2+b-a^2$에서 $a=-3$과 $b-a^2=-4$를 연립해 $b=5$를 구한다.",
    "decisiveStep": "$(x-a)^2$ 꼴의 축이 $x=a$임을 정확히 맞춰 $a=-3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 최솟값 지점과 값으로 이차함수 계수 결정"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$x=-3$일 때 최솟값 $-4$를 가진다."
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2ax+b$가"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2ax+b$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "표준형 변환 후 축과 최솟값 조건으로 a, b를 구해 a-b를 계산함"
      },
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식",
    "tags": [
      "사차방정식",
      "인수분해"
    ],
    "content": "사차방정식 $x^4-2x^3+3x^2+ax+b=0$의 두 근이 $x=-1$, $x=2$일 때, 나머지 두 근의 곱은? (단, $a$, $b$는 상수) (4.1점)",
    "choices": [
      "$-4$",
      "$-2$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": "④",
    "solution": "두 근이 $-1$, $2$이므로 각각 대입하면\n$x=-1$: $1+2+3-a+b=0 \\implies a-b=6$\n$x=2$: $16-16+12+2a+b=0 \\implies 2a+b=-12$\n두 식을 더하면 $3a=-6$이므로 $a=-2$, $b=-8$이다.\n사차방정식 $x^4-2x^3+3x^2-2x-8=0$의 네 근의 곱이 $-8$이므로,\n나머지 두 근의 곱은 $\\dfrac{-8}{(-1)\\cdot 2}=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식의 두 근을 대입해 상수항을 구한 뒤 근과 계수의 관계로 나머지 두 근의 곱을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 연립과 네 근의 곱 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 두 근의 합에서 곱으로 목표를 전환해 $a, b$ 연립 계산을 요구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 근 $-1, 2$를 대입해 $a=-2, b=-8$을 구하고, 네 근의 곱 $-8$에서 나머지 두 근의 곱을 구한다.",
    "decisiveStep": "나머지 두 근의 합이 아니라 곱을 묻고 있으므로 상수항 $b$까지 반드시 구해야 한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039(DIRECT_ACTIVE): 사차방정식 두 근 대입 후 나머지 두 근의 곱 계산"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "나머지 두 근의 곱은 $\\dfrac{-8}{(-1)\\cdot 2}=4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "나머지 이차인수의 두 근의 곱을 네 근의 곱 관계로 구함"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "사차방정식 $x^4-2x^3+3x^2-2x-8=0$의",
            "evidenceType": "IMPLIED",
            "justification": "대입 연립으로 상수항 b를 구해 사차방정식을 완성함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "두 근이 $-1$, $2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "주어진 두 근을 사차방정식에 대입함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 근 -1, 2를 대입해 b=-8을 구하고 네 근의 곱으로 나머지 두 근의 곱을 구함"
      },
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식",
    "tags": [
      "연립방정식",
      "판별식",
      "정수"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=4\\\\x^2+y^2=2a+2\\end{cases}$가 서로 다른 두 쌍의 실수해를 갖도록 하는 정수 $a$의 최솟값은? (4.1점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$x+y=4$에서 $y=4-x$를 두 번째 식에 대입하면\n$$x^2+(4-x)^2=2a+2 \\implies 2x^2-8x+14-2a=0 \\implies x^2-4x+7-a=0$$\n서로 다른 두 쌍의 실수해를 가지려면 이 이차방정식이 서로 다른 두 실근을 가져야 하므로 판별식 $D>0$이어야 한다.\n$$\\dfrac{D}{4}=(-2)^2-(7-a)=4-7+a=a-3>0 \\implies a>3$$\n따라서 정수 $a$의 최솟값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식이 서로 다른 두 쌍의 실수해를 가질 조건을 판별식 D>0으로 풀어 정수 최솟값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거와 짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오직 한 쌍의 해 조건($D=0$)을 서로 다른 두 쌍의 해 조건($D>0$)의 정수 최솟값으로 전환한 문항이다.",
    "level": "중하",
    "primaryMethod": "$y=4-x$를 대입한 $x^2-4x+7-a=0$의 판별식 $\\dfrac{D}{4}=a-3>0$에서 정수 최솟값 $4$를 구한다.",
    "decisiveStep": "서로 다른 두 쌍의 해 조건이므로 $D\\ge 0$이 아니라 $D>0$을 적용해 $a=3$을 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-041(DIRECT_ACTIVE): 연립이차방정식의 두 실수해 조건 D>0 정수 최솟값"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "서로 다른 두 실근 조건으로 판별식 D/4>0을 적용함"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x+y=4\\\\x^2+y^2=2a+2\\end{cases}$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "대입 소거 후 이차방정식 판별식 D/4>0을 풀어 정수 최솟값을 구함"
      },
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "연립부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases}4x\\ge x-3\\\\2x+5>3x+a\\end{cases}$를 만족시키는 정수 $x$가 정확히 $2$개가 되도록 하는 정수 $a$의 값은? (4.3점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "첫 번째 부등식 $4x\\ge x-3$에서 $3x\\ge -3 \\implies x\\ge -1$이다.\n두 번째 부등식 $2x+5>3x+a$에서 $x<5-a$이다.\n따라서 연립부등식의 해는 $-1\\le x<5-a$이다.\n이 범위에 속하는 정수 $x$가 정확히 $2$개이려면 $x=-1, 0$만 포함되어야 하므로\n$$0<5-a\\le 1 \\implies -5<-a\\le -4 \\implies 4\\le a<5$$\n따라서 정수 $a$의 값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식의 해 범위에 포함되는 정수해 개수가 2개가 되도록 상수 범위를 정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 풀이와 경계 등호 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 없을 조건 대신 정수해가 정확히 $2$개가 되도록 하는 정수 $a$를 구하게 한 문항이다.",
    "level": "중",
    "primaryMethod": "연립부등식을 $-1\\le x<5-a$로 정리한 뒤 정수 $-1, 0$만 들어가도록 $0<5-a\\le 1$을 푼다.",
    "decisiveStep": "열린 경계 $x<5-a$이므로 $5-a=1$일 때 정수 $1$은 제외되고 $0$까지만 포함됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046(DIRECT_ACTIVE): 연립일차부등식 정수해 2개 조건 경계 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$가 정확히 $2$개가 되도록"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}4x\\ge x-3\\\\2x+5>3x+a\\end{cases}$를"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "solution",
            "quote": "정수 $x$가 정확히 $2$개이려면 $x=-1, 0$만 포함되어야 하므로",
            "evidenceType": "EXPLICIT",
            "justification": "-1<=x<5-a에서 -1과 0만 포함되는 경계 부등식을 세움"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립부등식 해 -1<=x<5-a에서 정수 -1, 0만 들어가도록 경계 부등식을 세움"
      },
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수의 관계",
    "tags": [
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-5x+10$의 그래프와 직선 $y=-x+k$가 만나지 않도록 하는 자연수 $k$의 개수를 구하면? (4.3점)",
    "choices": [
      "$5$",
      "$3$",
      "$4$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "이차함수와 직선의 방정식을 연립하면\n$$x^2-5x+10=-x+k \\implies x^2-4x+10-k=0$$\n두 그래프가 만나지 않으려면 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(-2)^2-(10-k)=4-10+k=k-6<0 \\implies k<6$$\n따라서 자연수 $k$는 $1, 2, 3, 4, 5$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선이 만나지 않을 조건을 판별식 D<0으로 풀어 자연수 개수를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적어도 한 점에서 만날 조건을 만나지 않을 조건($D<0$)의 자연수 개수로 바꾼 문항이다.",
    "level": "하",
    "primaryMethod": "연립방정식 $x^2-4x+10-k=0$의 판별식 $\\dfrac{D}{4}=k-6<0$에서 자연수 $k$의 개수를 센다.",
    "decisiveStep": "만나지 않을 조건이므로 $k=6$을 제외하여 자연수가 $5$개임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 포물선과 직선의 교점 부재 조건 D<0 자연수 개수"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-5x+10$의 그래프와"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "두 그래프가 만나지 않으므로 판별식 D/4<0을 적용함"
          }
        ],
        "given": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "그래프와 직선 $y=-x+k$가 만나지 않도록"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립방정식 판별식 D/4<0을 풀어 자연수 k의 개수를 셈"
      },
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $w=1+3i$에 대하여 $z=\\dfrac{w+1}{w-2}$일 때, $\\overline{z}z=\\dfrac{\\alpha}{\\beta}$ ($\\alpha, \\beta$는 서로소인 자연수)이다. $\\alpha+\\beta$의 값은? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) (4.3점)",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "④",
    "solution": "$w=1+3i$를 대입하면\n$$z=\\dfrac{(1+3i)+1}{(1+3i)-2}=\\dfrac{2+3i}{-1+3i}=\\dfrac{(2+3i)(-1-3i)}{(-1)^2+3^2}=\\dfrac{7-9i}{10}$$\n따라서 $\\overline{z}=\\dfrac{7+9i}{10}$이므로\n$$\\overline{z}z=\\dfrac{7^2+9^2}{10^2}=\\dfrac{49+81}{100}=\\dfrac{130}{100}=\\dfrac{13}{10}$$\n$13$과 $10$은 서로소이므로 $\\alpha=13$, $\\beta=10$이고 $\\alpha+\\beta=23$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 분수식을 실수화하여 켤레복소수와의 곱을 기약분수로 나타내는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 나눗셈 실수화와 켤레곱 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모와 분자의 $w$ 식을 바꾸고 기약분수 약분 과정이 포함되도록 구성한 문항이다.",
    "level": "중",
    "primaryMethod": "$w=1+3i$를 대입해 분모를 실수화한 뒤 $z\\overline{z}$를 계산하고 약분하여 기약분수를 얻는다.",
    "decisiveStep": "약분 전 $\\dfrac{130}{100}$을 기약분수 $\\dfrac{13}{10}$으로 반드시 약분해야 $\\alpha+\\beta$를 정확히 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-024(DIRECT_ACTIVE): 복소수 분수식 정리 후 z z̄ 기약분수 계산"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "\\overline{z}$는 $z$의 켤레복소수이다."
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $w=1+3i$에 대하여"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$이고"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "w를 대입해 실수화한 뒤 z z̄를 구하고 기약분수로 약분함"
      },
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
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "나머지"
    ],
    "content": "$x$에 대한 다항식 $f(x)$를 $x-2$로 나눈 몫과 나머지가 $Q(x)$와 $3$이고, $Q(x)$를 $x+1$로 나눈 몫과 나머지가 $x-1$, $2$일 때, $f(x)$를 $x^2-4$로 나눈 몫과 나머지의 합을 $h(x)$라 하자. $h(3)$의 값은? (4.5점)",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "두 나눗셈 조건에 의하여\n$$Q(x)=(x+1)(x-1)+2=x^2+1$$\n$$f(x)=(x-2)Q(x)+3=(x-2)(x^2+1)+3=x^3-2x^2+x+1$$\n이제 $f(x)$를 $x^2-4$로 나누면\n$$x^3-2x^2+x+1=(x^2-4)(x-2)+(5x-7)$$\n이므로 몫은 $x-2$, 나머지는 $5x-7$이다.\n따라서 $h(x)=(x-2)+(5x-7)=6x-9$이고, $h(3)=6\\cdot 3-9=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연쇄 나눗셈 조건으로 삼차다항식 f(x)를 복원한 뒤 x^2-4로 나눈 몫과 나머지의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 검산식 전개와 직접 나눗셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $x^2-4$로 바꾸고 연쇄 나눗셈 조건으로부터 $h(3)$을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$Q(x)=x^2+1$을 $f(x)=(x-2)Q(x)+3$에 대입해 $f(x)$를 구한 뒤 $x^2-4$로 나누어 몫과 나머지를 구한다.",
    "decisiveStep": "$f(x)$를 전개해 $x^2-4$로 나눈 몫과 나머지를 모두 구해 더해야 한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-006(DIRECT_ACTIVE): 연쇄 나눗셈으로 다항식 복원 후 이차식 나눗셈 몫+나머지 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나눈 몫과 나머지의 합을 $h(x)$라 하자."
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$에 대한 다항식 $f(x)$를"
          }
        ],
        "given": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지가 $Q(x)$와 $3$이고"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연쇄 나눗셈 항등식으로 f(x)를 구한 뒤 x^2-4로 나누어 몫과 나머지의 합을 계산함"
      },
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "실수",
      "절댓값"
    ],
    "content": "실수 $x$가 $\\sqrt{x-2}\\sqrt{x-4}=-\\sqrt{(x-2)(x-4)}$, $\\dfrac{\\sqrt{x+2}}{\\sqrt{x-3}}=-\\sqrt{\\dfrac{x+2}{x-3}}$을 동시에 만족시킬 때, $\\sqrt{(x+2)^2}+|x-3|$을 간단히 하면? (단, $x\\ne -2, 2, 3, 4$) (4.5점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "주어진 조건 $x\\ne -2, 2, 3, 4$에서\n$\\sqrt{x-2}\\sqrt{x-4}=-\\sqrt{(x-2)(x-4)}$이므로 $x-2<0$이고 $x-4<0$, 즉 $x<2$이다.\n또 $\\dfrac{\\sqrt{x+2}}{\\sqrt{x-3}}=-\\sqrt{\\dfrac{x+2}{x-3}}$이므로 $x+2>0$이고 $x-3<0$, 즉 $-2<x<3$이다.\n두 조건을 동시에 만족시키는 $x$의 범위는 $-2<x<2$이다.\n이 범위에서 $x+2>0$, $x-3<0$이므로\n$$\\sqrt{(x+2)^2}+|x-3|=|x+2|+|x-3|=(x+2)-(x-3)=5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 곱셈·나눗셈 성질 두 개를 연립해 x의 범위를 구한 뒤 절댓값 식을 간단히 하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 범위 연립과 절댓값 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근호 조건의 교집합 $-2<x<2$ 위에서 식의 부호를 판정해 상수값을 얻는 문항이다.",
    "level": "중",
    "primaryMethod": "첫 번째 식에서 $x<2$, 두 번째 식에서 $-2<x<3$을 얻어 공통 범위 $-2<x<2$에서 절댓값의 부호를 판정한다.",
    "decisiveStep": "두 번째 나눗셈 식에서 분자는 양수, 분모는 음수임을 정확히 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): 음수 제곱근 곱셈·나눗셈 조건 연립 후 절댓값 정리"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$가"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "\\sqrt{(x+2)^2}+|x-3|=|x+2|+|x-3|",
            "evidenceType": "IMPLIED",
            "justification": "제곱근 안의 완전제곱을 절댓값으로 바꾸어 부호를 판정함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 음수 제곱근 조건을 연립해 x의 범위를 구하고 절댓값을 풀어 간단히 함"
      },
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수의 관계",
    "tags": [
      "이차함수",
      "중근"
    ],
    "content": "이차함수 $y=2x^2+ax+b$의 그래프가 직선 $y=3x-1$과 점 $(1, 2)$에서 접할 때, 두 실수 $a$, $b$에 대하여 $ab$의 값을 구하면? (4.7점)",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "이차함수 $y=2x^2+ax+b$와 직선 $y=3x-1$이 점 $(1, 2)$에서 접하므로\n방정식 $2x^2+ax+b-(3x-1)=0$은 중근 $x=1$을 가진다.\n$x^2$의 계수가 $2$이므로\n$$2x^2+(a-3)x+(b+1)=2(x-1)^2=2x^2-4x+2$$\n양변의 계수를 비교하면 $a-3=-4$, $b+1=2$이므로 $a=-1$, $b=1$이다.\n따라서 $ab=(-1)\\cdot 1=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수가 2인 포물선과 직선의 접점 좌표로부터 중근 항등식을 세워 계수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중근 식 설정과 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수를 $2$로 두고 접점 $(1, 2)$ 조건으로 $ab$를 구하게 한 문항이다.",
    "level": "중",
    "primaryMethod": "$2x^2+(a-3)x+(b+1)=2(x-1)^2$ 항등식의 계수를 비교해 $a=-1, b=1$을 구한다.",
    "decisiveStep": "이차항 계수가 $2$이므로 중근 $(x-1)^2$ 앞에 반드시 $2$를 곱해 비교한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 접점 좌표로 중근 식 구성 및 계수 곱 계산"
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2+ax+b$의 그래프가"
          }
        ],
        "method": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "방정식 $2x^2+ax+b-(3x-1)=0$은 중근 $x=1$을 가진다.",
            "evidenceType": "EXPLICIT",
            "justification": "점 (1, 2)에서 접하므로 연립방정식이 중근 x=1을 가짐을 이용함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a$, $b$에 대하여 $ab$의 값을 구하면?"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "접점 x=1에서의 중근 조건으로 항등식을 세워 a, b를 구함"
      },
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수의 관계",
    "tags": [
      "이차함수",
      "판별식",
      "항등식"
    ],
    "content": "실수 $a$의 값에 관계없이 이차함수 $y=-x^2+2ax-a^2+4a$의 그래프와 항상 접하는 직선 $y=mx+n$이 있다. 두 실수 $m$, $n$에 대하여 $m+n$의 값을 구하면? (4.7점)",
    "choices": [
      "$4$",
      "$8$",
      "$6$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "이차함수와 직선의 방정식을 연립하면\n$$-x^2+2ax-a^2+4a=mx+n \\implies x^2+(m-2a)x+(a^2-4a+n)=0$$\n접하므로 판별식 $D=0$이어야 한다.\n$$D=(m-2a)^2-4(a^2-4a+n)=m^2-4ma+4a^2-4a^2+16a-4n=(16-4m)a+(m^2-4n)=0$$\n이 등식이 실수 $a$의 값에 관계없이 항상 성립하므로\n$$16-4m=0,\\quad m^2-4n=0$$\n따라서 $m=4$, $n=\\dfrac{16}{4}=4$이므로 $m+n=4+4=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수를 포함한 포물선과 항상 접하는 공통접선을 판별식과 항등식으로 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 전개와 a에 대한 항등식 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 매개변수 포물선으로 방향을 바꾸어 공통접선의 기울기와 절편 합을 구하게 한 문항이다.",
    "level": "중상",
    "primaryMethod": "연립방정식의 판별식 $D=0$을 $a$에 대해 정리한 뒤 $a$의 계수와 상수항을 모두 $0$으로 놓아 $m, n$을 구한다.",
    "decisiveStep": "판별식에서 $4a^2$ 항이 서로 소거되어 $a$에 대한 일차 항등식이 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 위로 볼록 매개변수 포물선 공통접선 결정"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+2ax-a^2+4a$의 그래프와"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "접하므로 판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "포물선과 직선이 항상 접하므로 판별식 D=0을 세움"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "이 등식이 실수 $a$의 값에 관계없이 항상 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "a에 대한 항등식 조건으로 계수를 0으로 놓음"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립방정식 판별식 D=0을 a에 관한 항등식으로 풀어 m, n을 구함"
      },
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "곱셈공식"
    ],
    "content": "$a$, $b$가 양수일 때, $27a^3-54ab+27b^3=-8$을 만족시키는 $a$, $b$에 대하여 $a+b$의 값을 구하면? (4.7점)",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{5}{3}$",
      "$\\dfrac{4}{3}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "주어진 식을 이항하여 $A=3a$, $B=3b$, $C=2$로 보면\n$$(3a)^3+(3b)^3+2^3-3(3a)(3b)(2)=0$$\n인수분해 공식 $A^3+B^3+C^3-3ABC=\\dfrac{1}{2}(A+B+C)\\{(A-B)^2+(B-C)^2+(C-A)^2\\}$에 의하여\n$$\\dfrac{1}{2}(3a+3b+2)\\{(3a-3b)^2+(3b-2)^2+(2-3a)^2\\}=0$$\n$a>0, b>0$이므로 $3a+3b+2>0$이다.\n따라서 $(3a-3b)^2+(3b-2)^2+(2-3a)^2=0$이어야 하고, $a, b$가 실수이므로\n$$3a=3b=2 \\implies a=b=\\dfrac{2}{3}$$\n그러므로 $a+b=\\dfrac{2}{3}+\\dfrac{2}{3}=\\dfrac{4}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 항의 세제곱 합 인수분해 공식을 이용해 양수 조건에서 a=b 값을 결정하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A^3+B^3+C^3-3ABC 인수분해 공식 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 $-8$($=-(2)^3$)로 바꾸어 $(3a)^3+(3b)^3+2^3-3(3a)(3b)(2)=0$ 구조를 파악하게 한 문항이다.",
    "level": "중상",
    "primaryMethod": "식을 $(3a)^3+(3b)^3+2^3-3(3a)(3b)(2)=0$ 꼴로 보고 세제곱 합 인수분해 공식을 적용한다.",
    "decisiveStep": "$A+B+C=3a+3b+2>0$이므로 $(3a-3b)^2+(3b-2)^2+(2-3a)^2=0$에서 $3a=3b=2$가 성립한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-017(DIRECT_ACTIVE): A^3+B^3+C^3-3ABC 인수분해를 이용한 양수해 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "인수분해 공식 $A^3+B^3+C^3-3ABC=\\dfrac{1}{2}(A+B+C)\\{(A-B)^2+(B-C)^2+(C-A)^2\\}$에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "세 수의 세제곱 합 인수분해 공식을 적용함"
          }
        ],
        "method": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$a, b$가 실수이므로",
            "evidenceType": "EXPLICIT",
            "justification": "실수 제곱의 합이 0이면 각 항이 0임을 이용함"
          }
        ],
        "given": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(3a)^3+(3b)^3+2^3-3(3a)(3b)(2)=0",
            "evidenceType": "IMPLIED",
            "justification": "주어진 식을 세 수의 세제곱과 곱 형태로 정리함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "식을 A^3+B^3+C^3-3ABC=0 꼴로 정리해 인수분해 공식으로 a, b를 구함"
      },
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리",
    "tags": [
      "항등식"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $x^{24}+1=a_0+a_1(x-1)+a_2(x-1)^2+\\cdots+a_{24}(x-1)^{24}$이 성립할 때, $a_1+a_3+a_5+\\cdots+a_{23}$의 값은? (4.7점)",
    "choices": [
      "$2^{22}$",
      "$2^{23}+1$",
      "$2^{23}$",
      "$2^{24}$",
      "$2^{24}-1$"
    ],
    "answer": "③",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로\n$x=2$를 대입하면 $2^{24}+1=a_0+a_1+a_2+\\cdots+a_{24}$\n$x=0$을 대입하면 $0^{24}+1=1=a_0-a_1+a_2-\\cdots+a_{24}$\n첫 번째 식에서 두 번째 식을 빼면\n$$2(a_1+a_3+a_5+\\cdots+a_{23})=(2^{24}+1)-1=2^{24}$$\n따라서 $a_1+a_3+a_5+\\cdots+a_{23}=2^{23}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x-1의 거듭제곱 전개 항등식에 x=2와 x=0을 대입해 홀수차 계수의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법과 두 식의 뺄셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수차 계수 합을 홀수차 계수 합으로 바꾸어 뺄셈 수치대입을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=2$와 $x=0$을 대입한 두 식을 변끼리 빼서 홀수차 계수의 합 $2^{23}$을 구한다.",
    "decisiveStep": "짝수차 계수 합이 아니라 홀수차 계수 합이므로 두 식을 더하지 않고 뺀다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): (x-1) 전개 항등식에서 x=2, 0 대입으로 홀수차 계수 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "주어진 등식이 $x$에 대한 항등식이므로",
            "evidenceType": "EXPLICIT",
            "justification": "항등식에 x=2와 x=0을 대입해 계수를 분리함"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$x=2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "거듭제곱 밑이 ±1이 되는 x값을 수치대입함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x=2와 x=0을 대입한 두 식을 빼서 홀수차 계수 합을 구함"
      },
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "이차방정식"
    ],
    "content": "이차함수 $y=x^2-kx+6$의 그래프와 $x$축이 서로 다른 두 점 $A$, $B$에서 만난다. $\\overline{AB}=2\\sqrt{3}$일 때, 양수 $k$의 값을 구하면? (4.7점)",
    "choices": [
      "$6$",
      "$4$",
      "$5$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "두 점 $A, B$의 $x$좌표를 $\\alpha, \\beta$라 하면 $\\alpha, \\beta$는 이차방정식 $x^2-kx+6=0$의 두 실근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=k$, $\\alpha\\beta=6$이다.\n$\\overline{AB}=|\\alpha-\\beta|=2\\sqrt{3}$이므로 양변을 제곱하면\n$$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=k^2-24=(2\\sqrt{3})^2=12$$\n따라서 $k^2=36$이고 $k>0$이므로 $k=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선의 두 x절편 사이 거리를 근과 계수의 관계로 풀어 양수 계수를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 두 근의 차 제곱 공식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항과 선분 길이를 바꾸어 근과 계수의 관계로 양수 $k$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$|\\alpha-\\beta|^2=(\\alpha+\\beta)^2-4\\alpha\\beta=k^2-24$가 $(2\\sqrt{3})^2=12$와 같음을 풀어 양수 $k$를 구한다.",
    "decisiveStep": "두 근의 차의 제곱 공식과 양수 조건 $k>0$을 정확히 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): 포물선 x절편 거리 조건으로 계수 k 결정"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-kx+6$의 그래프와"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta",
            "evidenceType": "IMPLIED",
            "justification": "두 근의 차의 제곱 공식을 이용해 k의 방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "이차방정식 $x^2-kx+6=0$의 두 실근이다.",
            "evidenceType": "IMPLIED",
            "justification": "x축과의 두 교점을 이차방정식의 두 실근으로 해석함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 x절편 거리의 제곱에 근과 계수의 관계를 적용해 양수 k를 구함"
      },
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용",
    "tags": [
      "이차함수",
      "직사각형",
      "최댓값"
    ],
    "content": "오른쪽 그림과 같이 $x$축 위의 두 점 $A$, $B$와 이차함수 $y=-x^2+10x$의 그래프 위의 두 점 $C$, $D$를 꼭짓점으로 하는 직사각형 $ABCD$의 둘레의 길이가 최대가 될 때, 직사각형 $ABCD$의 넓이를 구하면? (단, 두 점 $C$, $D$는 제$1$사분면 위의 점이다.) (4.9점)",
    "choices": [
      "$36$",
      "$42$",
      "$48$",
      "$50$",
      "$54$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=-x^2+10x=-(x-5)^2+25$의 그래프의 대칭축은 $x=5$이다.\n점 $A$의 좌표를 $(a, 0)$ ($0<a<5$)라 하면 대칭성에 의하여 점 $B$의 좌표는 $(10-a, 0)$이고,\n점 $D$의 좌표는 $(a, -a^2+10a)$이다.\n따라서 직사각형 $ABCD$의 가로 길이는 $(10-a)-a=10-2a$, 세로 길이는 $-a^2+10a$이므로\n둘레의 길이 $L$은\n$$L=2\\{(10-2a)+(-a^2+10a)\\}=-2a^2+16a+20=-2(a-4)^2+52$$\n$0<a<5$에서 둘레의 길이 $L$은 $a=4$일 때 최대이다.\n이때 직사각형 $ABCD$의 가로 길이는 $10-2\\cdot 4=2$, 세로 길이는 $-4^2+10\\cdot 4=24$이므로\n구하는 직사각형 $ABCD$의 넓이는 $2\\times 24=48$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y=-x^2+10x와 x축 사이에 내접하는 직사각형 ABCD를 나타내는 좌표평면 도형이 필요함",
      "constructionSpec": {
        "kind": "parabola_inscribed_rectangle",
        "xRange": [
          -1,
          11
        ],
        "yRange": [
          -2,
          28
        ],
        "curve": {
          "expr": "-x^2 + 10*x",
          "label": "y = -x^2+10x"
        },
        "rectangle": {
          "A": [
            4,
            0
          ],
          "B": [
            6,
            0
          ],
          "C": [
            6,
            24
          ],
          "D": [
            4,
            24
          ]
        },
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 대칭성으로 내접 직사각형 둘레를 이차함수로 표현해 최대가 되는 좌표에서 넓이를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 축과 폭을 바꾸고 둘레가 최대일 때의 넓이를 정밀하게 계산하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "점 $A(a, 0)$ ($0<a<5$)로 두고 대칭축 $x=5$를 이용해 둘레 $L=-2(a-4)^2+52$가 최대인 $a=4$에서 넓이를 구한다.",
    "decisiveStep": "둘레의 최댓값 $52$ 자체가 아니라 둘레가 최대가 되는 순간의 $a=4$를 대입해 넓이를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 포물선 내접 직사각형 둘레 최대 순간의 넓이 계산"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $ABCD$의 넓이를 구하면?"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "그래프의 대칭축은 $x=5$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축 x=5를 기준으로 직사각형의 가로 길이를 표현함"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "둘레의 길이 $L$은 $a=4$일 때 최대이다.",
            "evidenceType": "IMPLIED",
            "justification": "둘레 이차함수의 완전제곱식에서 최대 지점 a=4를 구함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "포물선 대칭성으로 둘레 이차함수를 세워 최대 지점 a=4에서 넓이를 계산함"
      },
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "나머지정리",
      "나머지"
    ],
    "content": "다항식 $f(x)$를 $x^2+x+1$과 $x-1$로 나눈 나머지가 각각 $2x+3$, $8$일 때, $f(x)$를 $x^3-1$로 나눈 나머지를 $R(x)$라 하자. $R(3)$의 값은? (4.9점)",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "⑤",
    "solution": "$x^3-1=(x-1)(x^2+x+1)$이므로 $f(x)$를 $x^3-1$로 나눈 몫을 $Q(x)$, 나머지를 $R(x)$라 하면 $R(x)$는 이차 이하의 다항식이다.\n그런데 $f(x)$를 $x^2+x+1$로 나눈 나머지가 $2x+3$이므로 $R(x)$를 $x^2+x+1$로 나눈 나머지도 $2x+3$이어야 한다.\n따라서 상수 $a$에 대하여\n$$R(x)=a(x^2+x+1)+2x+3$$\n$f(x)$를 $x-1$로 나눈 나머지가 $8$이므로 $f(1)=R(1)=8$이다.\n$$R(1)=a(1+1+1)+2(1)+3=3a+5=8 \\implies 3a=3 \\implies a=1$$\n그러므로 $R(x)=(x^2+x+1)+2x+3=x^2+3x+4$이고,\n$R(3)=3^2+3\\cdot 3+4=9+9+4=22$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 x^3-1로 나눈 나머지를 이차 인수 x^2+x+1의 나머지 조건으로 설정해 결정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 식 설정과 수치대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $x^3+1$에서 $x^3-1=(x-1)(x^2+x+1)$로 전환한 나머지정리 문항이다.",
    "level": "중상",
    "primaryMethod": "$R(x)=a(x^2+x+1)+2x+3$으로 놓고 $R(1)=8$을 대입해 $a=1$을 구한 뒤 $R(3)$을 계산한다.",
    "decisiveStep": "$x^3-1=(x-1)(x^2+x+1)$ 구조를 이용해 이차 나머지의 미지수를 $1$개로 줄인다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(DIRECT_ACTIVE): x^3-1 삼차식 나눗셈 나머지 R(x) 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나눈 나머지를 $R(x)$라 하자."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "f(1)=R(1)=8$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x-1로 나눈 나머지정리로 상수 a를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2+x+1$과 $x-1$로 나눈"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "R(x)=a(x^2+x+1)+2x+3으로 두고 R(1)=8로 a를 결정해 R(3)을 구함"
      },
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수의 관계",
    "tags": [
      "이차함수",
      "판별식"
    ],
    "content": "오른쪽 그림과 같이 폭이 $8\\,\\mathrm{m}$이고 높이가 $16\\,\\mathrm{m}$인 포물선 모양의 조형물이 있다. 이 조형물이 지면과 만나는 두 지점을 각각 $A$, $B$라 하고, $A$지점에서 높이가 $25\\,\\mathrm{m}$인 조명이 지면과 수직으로 설치되어 있을 때, 이 조명의 불빛에 의하여 생기는 조형물의 그림자의 끝을 $C$라 하자. 이때 두 지점 $A$, $C$ 사이의 거리는? (단, 조형물의 두께는 무시한다.) (4.9점)",
    "choices": [
      "$\\dfrac{25}{2}$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "지점 $A$를 원점 $(0, 0)$, 지면을 $x$축으로 잡으면 $B$의 좌표는 $(8, 0)$이고 꼭짓점은 $(4, 16)$이다.\n따라서 포물선의 방정식은\n$$y=a(x-4)^2+16$$\n점 $(0, 0)$을 지나므로 $16a+16=0 \\implies a=-1$이다.\n즉 포물선의 식은 $y=-(x-4)^2+16=-x^2+8x$이다.\n조명의 위치는 $(0, 25)$이고 불빛이 포물선에 접하는 직선을 $y=mx+25$라 하면\n$$-x^2+8x=mx+25 \\implies x^2+(m-8)x+25=0$$\n접하므로 판별식 $D=(m-8)^2-100=0$에서 $m-8=\\pm 10$, 즉 $m=-2$ 또는 $m=18$이다.\n접점의 $x$좌표 $\\dfrac{8-m}{2}$가 조형물 위($0<x<8$)에 있어야 하므로 $m=-2$이다. (이때 접점은 $(5, 15)$)\n따라서 접선의 방정식은 $y=-2x+25$이고, 그림자 끝 $C$는 $y=0$일 때이므로\n$$-2x+25=0 \\implies x=\\dfrac{25}{2}$$\n그러므로 두 지점 $A$, $C$ 사이의 거리는 $\\dfrac{25}{2}\\,\\mathrm{m}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "폭 8m, 높이 16m인 포물선 조형물과 A지점의 높이 25m 조명에서 출발해 포물선에 접하며 지면 C에 닿는 빛의 직선 도식이 필요함",
      "constructionSpec": {
        "kind": "parabola_lighting_shadow",
        "xRange": [
          -1,
          14
        ],
        "yRange": [
          -2,
          27
        ],
        "curve": {
          "expr": "-x^2 + 8*x",
          "domain": [
            0,
            8
          ]
        },
        "pole": {
          "from": [
            0,
            0
          ],
          "to": [
            0,
            25
          ],
          "label": "25"
        },
        "tangentRay": {
          "from": [
            0,
            25
          ],
          "to": [
            12.5,
            0
          ],
          "touch": [
            5,
            15
          ],
          "style": "dashed"
        },
        "points": [
          {
            "x": 0,
            "y": 0,
            "label": "A"
          },
          {
            "x": 8,
            "y": 0,
            "label": "B"
          },
          {
            "x": 12.5,
            "y": 0,
            "label": "C"
          }
        ],
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표축 설정 후 포물선 식 작성과 접선 판별식, x절편 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표 도입, 포물선 식 복원, 접선 판별식과 접점 유효 범위 확인까지 모두 결합한 실생활 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$A(0,0), B(8,0)$으로 좌표화해 포물선 $y=-x^2+8x$를 구하고, $(0, 25)$를 지나는 접선 $y=mx+25$의 $x$절편을 구한다.",
    "decisiveStep": "두 기울기 후보 $m=-2, 18$ 중 접점이 포물선 아치($0<x<8$) 위에 놓이는 $m=-2$만 선택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 포물선 조형물과 조명 접선 그림자 끝 좌표 계산"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "따라서 포물선의 방정식은",
            "evidenceType": "IMPLIED",
            "justification": "포물선 아치를 이차함수 식으로 모델링함"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "접하므로 판별식 $D=(m-8)^2-100=0$에서",
            "evidenceType": "EXPLICIT",
            "justification": "빛의 직선이 포물선에 접할 조건으로 판별식 D=0을 사용함"
          }
        ],
        "given": [
          {
            "term": "축",
            "src": "solution",
            "quote": "지점 $A$를 원점 $(0, 0)$, 지면을 $x$축으로 잡으면",
            "evidenceType": "IMPLIED",
            "justification": "좌표축을 설정해 조형물과 조명을 좌표화함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "포물선 아치를 좌표화해 식을 세우고 (0,25)에서 그은 접선의 x절편을 구함"
      },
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 방정식",
    "tags": [
      "연립방정식",
      "연립부등식"
    ],
    "content": "[서술형1] 연립방정식 $\\begin{cases}3x+y=7a-7\\\\2x-y=3a-8\\end{cases}$의 해의 순서쌍 $(x, y)$를 좌표로 하는 점이 좌표평면의 제$2$사분면 위에 있을 때, 실수 $a$의 값의 범위를 구하시오. (6점)",
    "choices": [],
    "answer": "$-2<a<\\dfrac{3}{2}$",
    "solution": "주어진 두 식을 변끼리 더하면\n$$5x=10a-15 \\implies x=2a-3$$\n이를 첫 번째 식에 대입하면\n$$y=(7a-7)-3(2a-3)=7a-7-6a+9=a+2$$\n점 $(x, y)$가 제$2$사분면 위에 있으므로 $x<0$이고 $y>0$이어야 한다.\n$$2a-3<0 \\implies a<\\dfrac{3}{2}$$\n$$a+2>0 \\implies a>-2$$\n따라서 구하는 실수 $a$의 값의 범위는 $-2<a<\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 연립일차방정식의 해를 구해 제2사분면 부호 조건을 연립부등식으로 푸는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "가감법과 연립일차부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면 조건을 제2사분면($x<0, y>0$) 조건으로 바꾼 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "연립방정식을 풀어 $x=2a-3, y=a+2$를 구한 뒤 제$2$사분면 조건 $x<0, y>0$을 연립한다.",
    "decisiveStep": "제$2$사분면 위의 점이므로 축 위의 점을 제외해 등호 없이 $x<0, y>0$을 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-045(DIRECT_ACTIVE): 연립방정식 해의 제2사분면 위치 조건 연립부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "구하는 실수 $a$의 값의 범위는 $-2<a<\\dfrac{3}{2}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "사분면 부호 조건을 연립일차부등식으로 풀어 범위를 구함"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}3x+y=7a-7\\\\2x-y=3a-8\\end{cases}$의"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값의 범위를 구하시오."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립방정식을 a로 푼 뒤 제2사분면 부호 조건 x<0, y>0을 연립함"
      },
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용",
    "tags": [
      "이차함수",
      "최솟값",
      "교점"
    ],
    "content": "[서술형2] 최고차항의 계수가 $a$ ($a<0$)인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, 함수 $f(x)$를 구하시오. (7점)\n(가) 직선 $y=-2ax-9$와 함수 $y=f(x)$의 그래프가 만나는 두 점의 $x$좌표는 $1$과 $3$이다.\n(나) $1\\le x\\le 3$에서 $f(x)$의 최솟값은 $-5$이다.",
    "choices": [],
    "answer": "$f(x)=-2x^2+12x-15$",
    "solution": "조건 (가)에 의하여 방정식 $f(x)-(-2ax-9)=0$의 두 근이 $1$과 $3$이고 $f(x)$의 최고차항 계수가 $a$이므로\n$$f(x)+2ax+9=a(x-1)(x-3)=a(x^2-4x+3)$$\n따라서\n$$f(x)=ax^2-6ax+3a-9=a(x-3)^2-6a-9$$\n$a<0$이므로 위로 볼록하고 축이 $x=3$이다. 구간 $1\\le x\\le 3$에서 $f(x)$는 증가하므로 최솟값은 $x=1$일 때 나타난다.\n조건 (나)에 의하여\n$$f(1)=a(1-3)^2-6a-9=4a-6a-9=-2a-9=-5$$\n따라서 $-2a=4$이므로 $a=-2$이다.\n그러므로 구하는 이차함수는 $f(x)=-2x^2+12x-15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과의 교점 조건으로 이차함수를 인수형으로 세운 뒤 위로 볼록 구간 최솟값으로 계수를 확정하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차의 함수 작성과 표준형 변형, 구간 최솟값 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 $[1, 3]$의 오른쪽 끝점 $x=3$이 대칭축이 되도록 설계해 $f(1)$에서 최솟값을 구하게 한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)+2ax+9=a(x-1)(x-3)$에서 축 $x=3$을 구하고 $a<0$의 구간 $[1, 3]$ 최솟값 $f(1)=-5$로 $a$를 결정한다.",
    "decisiveStep": "위로 볼록($a<0$)하고 축이 $x=3$이므로 구간 $[1, 3]$의 최솟값이 꼭짓점이 아닌 $x=1$에서 나온다는 점을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 교점 조건으로 이차함수 작성 후 위로 볼록 구간 최솟값 결정"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 다음 조건을 만족시킬 때"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "위로 볼록하고 축이 $x=3$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "표준형에서 대칭축을 구해 구간 단조성과 최솟값 위치를 판정함"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$f(x)$의 최솟값은 $-5$이다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 함수의 차로 f(x)를 세우고 위로 볼록 대칭축 x=3을 확인해 f(1)=-5로 a를 구함"
      },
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "직선의 방정식",
    "tags": [
      "인수분해",
      "삼각형",
      "최댓값"
    ],
    "content": "[서술형3] 임의의 실수 $k$에 대하여 직선 $y=kx-2k$가 등식 $\\{f(x)\\}^3=x^2f(x)+4x^2+12x+8$을 만족시키는 최고차항의 계수가 양수인 다항함수 $y=f(x)$의 그래프와 제$2$사분면 또는 그 경계에서 만나면서 움직일 때, 두 그래프 $y=kx-2k$, $y=f(x)$와 $x$축으로 둘러싸인 삼각형의 넓이의 최댓값을 구하시오. (7점)",
    "choices": [],
    "answer": "$4$",
    "solution": "주어진 등식 $\\{f(x)\\}^3-x^2f(x)-4x^2-12x-8=0$에서 $(x+2)^3=x^3+6x^2+12x+8$임을 이용하면\n$$\\{f(x)\\}^3-(x+2)^3-x^2\\{f(x)-(x+2)\\}=0$$\n$$\\{f(x)-(x+2)\\}\\left[\\{f(x)\\}^2+(x+2)f(x)+(x+2)^2-x^2\\right]=0$$\n$$\\{f(x)-(x+2)\\}\\left[\\{f(x)\\}^2+(x+2)f(x)+4x+4\\right]=0$$\n최고차항의 계수가 양수인 다항함수이므로 $f(x)=x+2$이다. (이차방정식 $\\{f(x)\\}^2+(x+2)f(x)+4x+4=0$의 판별식은 $(x+2)^2-4(4x+4)=x^2-12x-12$로 완전제곱식이 아니므로 다항함수 해가 없다.)\n한편 직선 $y=kx-2k=k(x-2)$는 $k$의 값에 관계없이 항상 점 $(2, 0)$을 지난다.\n직선 $y=x+2$는 $x$축과 점 $(-2, 0)$에서 만나고 $y$축과 점 $(0, 2)$에서 만난다.\n직선 $y=k(x-2)$가 $y=x+2$와 제$2$사분면 또는 그 경계에서 만나는 교점을 $P(x_P, y_P)$라 하면 $-2\\le x_P\\le 0$, $0\\le y_P\\le 2$이다.\n두 그래프와 $x$축으로 둘러싸인 삼각형의 밑변은 $(-2, 0)$과 $(2, 0)$을 잇는 길이 $4$인 선분이고, 높이는 $y_P$이다.\n따라서 삼각형의 넓이는 $\\dfrac{1}{2}\\times 4\\times y_P=2y_P$이며, $y_P$가 최대인 점 $P(0, 2)$일 때 넓이의 최댓값은 $2\\times 2=4$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 y=x+2와 정점 (2, 0)을 지나는 직선 y=k(x-2)가 제2사분면 경계에서 만나며 x축과 이루는 삼각형 영역을 나타내는 좌표평면 도식이 필요함",
      "constructionSpec": {
        "kind": "piecewise_line_triangle_max_area",
        "xRange": [
          -3,
          4
        ],
        "yRange": [
          -1,
          4
        ],
        "lines": [
          {
            "expr": "x + 2",
            "label": "y = x+2"
          },
          {
            "expr": "-x + 2",
            "style": "dashed",
            "label": "y = -x+2 (최대)"
          }
        ],
        "points": [
          {
            "x": -2,
            "y": 0,
            "label": "(-2,0)"
          },
          {
            "x": 2,
            "y": 0,
            "label": "(2,0)"
          },
          {
            "x": 0,
            "y": 2,
            "label": "(0,2)"
          }
        ],
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 인수분해로 f(x)=x+2를 구하고 정점을 지나는 직선과 x축이 이루는 삼각형 넓이 최댓값을 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항방정식 인수분해로 직선 $f(x)=x+2$를 복원하고 정점 $(2, 0)$을 지나는 직선과 $x$축이 이루는 삼각형의 최대 넓이를 구하는 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "등식을 $\\{f(x)-(x+2)\\}[\\cdots]=0$으로 인수분해해 $f(x)=x+2$를 구하고, 정점 $(2,0)$과 $(-2,0)$을 밑변으로 삼각형 높이의 최댓값을 구한다.",
    "decisiveStep": "직선 $y=kx-2k$가 $k$에 관계없이 항상 점 $(2, 0)$을 지남을 파악해 밑변 길이가 $4$로 고정됨을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039(DIRECT_ACTIVE): 삼차 다항방정식 인수분해와 정점 직선 삼각형 넓이 최댓값"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형의 넓이의 최댓값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "\\{f(x)-(x+2)\\}\\left[\\{f(x)\\}^2+(x+2)f(x)+4x+4\\right]=0",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 공식을 적용해 f(x)-(x+2) 인수를 분리함"
          }
        ],
        "given": [
          {
            "term": "축",
            "src": "stem",
            "quote": "$x$축으로 둘러싸인"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "삼차 다항방정식을 인수분해해 f(x)=x+2를 얻고 정점 (2,0)으로 고정된 밑변과 최대 높이를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
