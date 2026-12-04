/* 2026학년도 효천고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_효천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "26_효천고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "26_효천고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/26_효천고_1학기_중간_고1_기출c.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 26,
  "totalScore": 100,
  "generatedAt": "2026-11-28"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$x+y=4$, $x^3+y^3=28$일 때, $xy$의 값은? (3.0점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로\n$28=4^3-3xy(4)=64-12xy$\n$12xy=36$이므로 $xy=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입과 일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 합 $x+y$와 세제곱의 합 $x^3+y^3$으로부터 곱 $xy$를 역산하는 곱셈공식 변형 문항이다.",
    "level": "하",
    "primaryMethod": "$x^3+y^3=(x+y)^3-3xy(x+y)$에 $x+y=4$, $x^3+y^3=28$을 대입한다.",
    "decisiveStep": "$28=64-12xy$에서 $xy=3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3+y^3=(x+y)^3-3xy(x+y)$에 $x+y=4$, $x^3+y^3=28$을 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$xy$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 공식에 대입하여 xy를 구함"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=4$, $x^3+y^3=28$일 때"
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
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "몫과 나머지"
    ],
    "content": "다항식 $2x^2+ax+b$를 $x-2$로 나누었을 때의 몫이 $2x+5$이고 나머지가 $7$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? (3.0점)",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$2x^2+ax+b=(x-2)(2x+5)+7=2x^2+x-10+7=2x^2+x-3$\n따라서 $a=1$, $b=-3$이므로 $a+b=1+(-3)=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 및 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈의 몫과 나머지가 주어졌을 때 항등식을 전개하여 원래 다항식의 미정계수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$2x^2+ax+b=(x-2)(2x+5)+7$을 전개해 계수를 비교한다.",
    "decisiveStep": "$2x^2+x-3$에서 $a=1, b=-3$을 구해 $a+b=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$2x^2+ax+b=(x-2)(2x+5)+7$을 전개해 계수를 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x-2$로 나누었을 때의 몫이 $2x+5$이고 나머지가 $7$일 때"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^2+ax+b$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$에 대하여"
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
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "다음 복소수 중 $0$이 아니면서 그 켤레복소수가 자기 자신의 $-1$배와 같은 것은? (3.0점)",
    "choices": [
      "$2+i$",
      "$3-\\sqrt{2}$",
      "$0$",
      "$1+\\sqrt{-4}$",
      "$\\sqrt{-9}$"
    ],
    "answer": "⑤",
    "solution": "복소수 $z=a+bi$ ($a, b$는 실수)에 대하여 $\\overline{z}=-z$이면 $a-bi=-a-bi\\implies 2a=0\\implies a=0$\n$z\\ne 0$이므로 $z$는 순허수여야 한다.\n선택지 중 $\\sqrt{-9}=3i$만 순허수이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순허수의 켤레복소수 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분이 0인 복소수 판별만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수가 자기 자신의 $-1$배와 같은 $0$이 아닌 복소수가 순허수임을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\overline{z}=-z$ ($z\\ne 0$)인 순허수를 선택지에서 고른다.",
    "decisiveStep": "$\\sqrt{-9}=3i$만 순허수임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$\\overline{z}=-z$ ($z\\ne 0$)인 순허수를 선택지에서 고른다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "$z$는 순허수여야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "켤레복소수가 -z와 같고 0이 아닌 복소수는 순허수임"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "그 켤레복소수가 자기 자신의 $-1$배와 같은"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "다음 복소수 중"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "삼차방정식 $ax^3+bx^2+cx+8=0$의 두 근이 $2, 1-\\sqrt{3}$일 때, 유리수 $a, b, c$에 대하여 $a+b+c$의 값은? (3.5점)",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$a, b, c$가 유리수이고 한 근이 $1-\\sqrt{3}$이므로 $1+\\sqrt{3}$도 근이다.\n세 근이 $2, 1-\\sqrt{3}, 1+\\sqrt{3}$인 삼차방정식은\n$a(x-2)\\{x^2-2x-2\\}=a(x^3-4x^2+2x+4)=0$\n상수항을 비교하면 $4a=8\\implies a=2$\n따라서 $2x^3-8x^2+4x+8=0$이므로 $a=2, b=-8, c=4$\n$a+b+c=2-8+4=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리계수 삼차방정식의 켤레근 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 전개와 상수항 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리계수 삼차방정식의 무리수 켤레근 성질을 이용해 나머지 한 근과 모든 계수를 결정한다.",
    "level": "중",
    "primaryMethod": "$1-\\sqrt{3}$이 근이므로 $1+\\sqrt{3}$도 근임을 이용해 $a(x-2)(x^2-2x-2)=0$의 상수항을 $8$과 비교한다.",
    "decisiveStep": "$4a=8$에서 $a=2, b=-8, c=4$를 구해 $a+b+c=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$1-\\sqrt{3}$이 근이므로 $1+\\sqrt{3}$도 근임을 이용해 $a(x-2)(x^2-2x-2)=0$의 상수항을 $8$과 비교한다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "세 근이 $2, 1-\\sqrt{3}, 1+\\sqrt{3}$인 삼차방정식은",
            "evidenceType": "IMPLIED",
            "justification": "유리계수 방정식의 켤레근 성질로 세 근을 구해 인수형으로 세움"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $ax^3+bx^2+cx+8=0$"
          }
        ],
        "condition": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "유리수 $a, b, c$에 대하여"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "수의 계산"
    ],
    "content": "$\\dfrac{2025^3-1}{2025\\times 2026+1}$의 값은? (3.5점)",
    "choices": [
      "$2021$",
      "$2022$",
      "$2023$",
      "$2024$",
      "$2025$"
    ],
    "answer": "④",
    "solution": "$x=2025$라 하면 $2026=x+1$이므로\n$\\dfrac{x^3-1}{x(x+1)+1}=\\dfrac{(x-1)(x^2+x+1)}{x^2+x+1}=x-1=2025-1=2024$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해를 이용한 수의 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "문자 치환과 약분만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수의 거듭제곱 식을 문자 치환과 세제곱의 차 인수분해 공식으로 약분해 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2025=x$로 치환하여 $\\frac{x^3-1}{x(x+1)+1}=x-1$로 약분한다.",
    "decisiveStep": "$2025-1=2024$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$2025=x$로 치환하여 $\\frac{x^3-1}{x(x+1)+1}=x-1$로 약분한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$\\dfrac{x^3-1}{x(x+1)+1}=\\dfrac{(x-1)(x^2+x+1)}{x^2+x+1}=x-1=2025-1=2024$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 공식을 이용해 분모와 약분함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$\\dfrac{2025^3-1}{2025\\times 2026+1}$"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "두 다항식 $f(x), g(x)$가 다음 조건을 만족시킨다.<br>(가) $f(x)-g(x)=2$<br>(나) $\\{f(x)\\}^2-\\{g(x)\\}^2=4x^2-4x+8$<br>다항식 $f(x)g(x)$를 $x-2$로 나누었을 때의 나머지는? (3.5점)",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "③",
    "solution": "조건 (가), (나)에서 $f(x)+g(x)=\\dfrac{4x^2-4x+8}{2}=2x^2-2x+4$\n$x=2$를 대입하면 $f(2)+g(2)=2(4)-2(2)+4=8$, $f(2)-g(2)=2$\n따라서 $f(2)g(2)=\\dfrac{\\{f(2)+g(2)\\}^2-\\{f(2)-g(2)\\}^2}{4}=\\dfrac{8^2-2^2}{4}=15$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식과 나머지정리 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "함숫값 합과 차 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 차와 제곱의 차를 합차공식으로 연결한 뒤 나머지정리로 $f(2)g(2)$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(f(x)-g(x))(f(x)+g(x))=4x^2-4x+8$에서 $f(x)+g(x)$를 구한 뒤 $x=2$를 대입한다.",
    "decisiveStep": "$f(2)+g(2)=8$, $f(2)-g(2)=2$로부터 $f(2)g(2)=15$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$(f(x)-g(x))(f(x)+g(x))=4x^2-4x+8$에서 $f(x)+g(x)$를 구한 뒤 $x=2$를 대입한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$x=2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x-2로 나눈 나머지가 f(2)g(2)임을 이용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $f(x), g(x)$가"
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "두 다항식 $P(x)=x^4-2x^3+2x^2-2x+1$, $Q(x)=x^4-3x^2-4$를 각각 인수분해하였을 때, 공통인 인수로 옳은 것은? (3.6점)",
    "choices": [
      "$x-1$",
      "$x^2+1$",
      "$x+1$",
      "$x-2$",
      "$x+2$"
    ],
    "answer": "②",
    "solution": "$P(x)=(x^4+2x^2+1)-2x(x^2+1)=(x^2+1)^2-2x(x^2+1)=(x^2+1)(x-1)^2$\n$Q(x)=(x^2-4)(x^2+1)=(x-2)(x+2)(x^2+1)$\n따라서 공통인 인수는 $x^2+1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차다항식 인수분해 공통인수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 다항식의 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상반방정식 꼴 사차식과 복이차식을 각각 인수분해해 공통인 이차 인수를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=(x^2+1)^2-2x(x^2+1)=(x^2+1)(x-1)^2$, $Q(x)=(x^2-4)(x^2+1)$로 인수분해한다.",
    "decisiveStep": "두 다항식의 공통인수 $x^2+1$을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$P(x)=(x^2+1)^2-2x(x^2+1)=(x^2+1)(x-1)^2$, $Q(x)=(x^2-4)(x^2+1)$로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "공통인 인수로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "각각 인수분해하였을 때"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $P(x)=x^4-2x^3+2x^2-2x+1$, $Q(x)=x^4-3x^2-4$"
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "수치대입법"
    ],
    "content": "실수 $a_0, a_1, \\dots, a_8$에 대하여 등식 $x^8=a_0(x-1)^8+a_1(x-1)^7+\\cdots+a_7(x-1)+a_8$이 $x$에 대한 항등식일 때, $a_1+a_3+a_5+a_7$의 값은? (3.6점)",
    "choices": [
      "$2^4$",
      "$2^5$",
      "$2^6$",
      "$2^7$",
      "$2^8$"
    ],
    "answer": "④",
    "solution": "주어진 항등식에 $x=2$를 대입하면 $2^8=a_0+a_1+a_2+\\cdots+a_7+a_8$\n$x=0$을 대입하면 $0=a_0-a_1+a_2-\\cdots-a_7+a_8$\n두 식을 변끼리 빼면 $2^8=2(a_1+a_3+a_5+a_7)$\n따라서 $a_1+a_3+a_5+a_7=2^7$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입 계수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=2, 0$ 대입 후 차 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-1)$의 내림차순 항등식에 $x=2$와 $x=0$을 대입해 홀수 번째 계수들의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=2$ 대입식에서 $x=0$ 대입식을 빼어 $2(a_1+a_3+a_5+a_7)=2^8$을 얻는다.",
    "decisiveStep": "$a_1+a_3+a_5+a_7=2^7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=2$ 대입식에서 $x=0$ 대입식을 빼어 $2(a_1+a_3+a_5+a_7)=2^8$을 얻는다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$a_1+a_3+a_5+a_7$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x-1이 1과 -1이 되는 x=2, x=0을 대입함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a_0, a_1, \\dots, a_8$에 대하여"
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2-3x+5$의 그래프와 직선 $y=x+k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위는? (3.6점)",
    "choices": [
      "$k>1$",
      "$k\\ge 1$",
      "$k<1$",
      "$k\\le 1$",
      "$k>2$"
    ],
    "answer": "①",
    "solution": "$x^2-3x+5=x+k\\implies x^2-4x+5-k=0$\n서로 다른 두 점에서 만나므로 판별식 $D$에 대하여 $\\dfrac{D}{4}=(-2)^2-(5-k)=k-1>0$\n따라서 $k>1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 위치 관계 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-3",
          "5"
        ],
        "domain": [
          -1,
          5
        ],
        "viewport": [
          -1,
          5,
          0,
          12
        ],
        "requiredPoints": [
          {
            "id": "V",
            "x": 1.5,
            "y": 2.75
          }
        ],
        "overlays": [
          {
            "kind": "line",
            "coefficients": [
              "1",
              "1"
            ],
            "label": "y=x+1 (접선)"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "접선 y=x+1보다 위쪽에 있을 때(k>1) 서로 다른 두 점에서 만난다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프와 직선이 서로 다른 두 점에서 만날 조건($D>0$)으로 실수 $k$의 범위를 구한다.",
    "level": "중",
    "primaryMethod": "$x^2-3x+5=x+k$의 판별식 $\\frac{D}{4}=4-(5-k)>0$을 푼다.",
    "decisiveStep": "$k-1>0$에서 $k>1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-3x+5=x+k$의 판별식 $\\frac{D}{4}=4-(5-k)>0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $k$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D$에 대하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-3x+5$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x+k$가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점에서 만나도록"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "최고차항의 계수가 양수인 다항식 $P(x)$가 모든 실수 $x$에 대하여 $\\{P(x)\\}^2=x^4+4x^3+x^2-4x+1-2xP(x)$를 만족시킬 때, $P(3)$의 값은? (3.8점)",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "①",
    "solution": "양변에 $2xP(x)+x^2$을 더하면 $\\{P(x)+x\\}^2=x^4+4x^3+2x^2-4x+1=(x^2+2x-1)^2$\n$P(x)$의 최고차항의 계수가 양수이므로 $P(x)+x=x^2+2x-1\\implies P(x)=x^2+x-1$\n따라서 $P(3)=3^2+3-1=11$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 완전제곱 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 제곱 항등식을 $\\{P(x)+x\\}^2=(x^2+2x-1)^2$으로 변형해 $P(x)$를 구한 뒤 함숫값 $P(3)$을 계산한다.",
    "level": "중",
    "primaryMethod": "양변에 $2xP(x)+x^2$을 더해 완전제곱식 항등식으로 정리하고 최고차항 양수 조건으로 $P(x)$를 구한다.",
    "decisiveStep": "$P(x)=x^2+x-1$을 구하여 $P(3)=11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "양변에 $2xP(x)+x^2$을 더해 완전제곱식 항등식으로 정리하고 최고차항 양수 조건으로 $P(x)$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$P(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$\\{P(x)+x\\}^2=x^4+4x^3+2x^2-4x+1=(x^2+2x-1)^2$",
            "evidenceType": "IMPLIED",
            "justification": "양변에 x^2을 더해 완전제곱식 항등식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 양수인 다항식 $P(x)$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "최고차항의 계수가 양수인"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "방정식 $(x^2-3x)(x^2-5x+4)=40$의 한 허근을 $\\omega$라 할 때, $\\omega^2-4\\omega+10$의 값은? (3.8점)",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$(x^2-3x)(x^2-5x+4)=x(x-3)(x-1)(x-4)=(x^2-4x)(x^2-4x+3)=40$\n$t=x^2-4x$라 하면 $t^2+3t-40=(t+8)(t-5)=0\\implies t=-8$ 또는 $t=5$\n$x^2-4x=5$는 $x=-1, 5$의 실근을 갖고, $x^2-4x=-8$, 즉 $x^2-4x+8=0$은 $\\dfrac{D}{4}=4-8=-4<0$이므로 허근을 갖는다.\n따라서 $\\omega^2-4\\omega=-8$이므로 $\\omega^2-4\\omega+10=-8+10=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식 치환과 허근 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 재배열 치환과 판별식 확인만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 곱을 인수분해·재배열해 공통 부분 $x^2-4x$를 만든 뒤 허근 $\\omega$가 속한 방정식을 판별한다.",
    "level": "중",
    "primaryMethod": "$x(x-3)(x-1)(x-4)=(x^2-4x)(x^2-4x+3)=40$으로 치환해 $x^2-4x=-8$과 $5$를 얻는다.",
    "decisiveStep": "허근 $\\omega$는 $x^2-4x+8=0$의 근이므로 $\\omega^2-4\\omega+10=2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "$x(x-3)(x-1)(x-4)=(x^2-4x)(x^2-4x+3)=40$으로 치환해 $x^2-4x=-8$과 $5$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\omega^2-4\\omega+10$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2-4x$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "인수를 재배열해 공통 부분 x^2-4x를 치환함"
          }
        ],
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "방정식 $(x^2-3x)(x^2-5x+4)=40$"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$라 할 때"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $3x^2-6x+2=0$의 두 근을 $\\alpha, \\beta$라 할 때, $x^2$의 계수가 $4$이고 $\\dfrac{1}{\\alpha^2}, \\dfrac{1}{\\beta^2}$을 두 근으로 하는 이차방정식은? (3.8점)",
    "choices": [
      "$4x^2-12x+9=0$",
      "$4x^2+12x+9=0$",
      "$4x^2-18x+9=0$",
      "$4x^2+24x+9=0$",
      "$4x^2-24x+9=0$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{2}{3}$\n$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=\\dfrac{4-\\frac{4}{3}}{\\frac{4}{9}}=6$, $\\dfrac{1}{\\alpha^2\\beta^2}=\\dfrac{9}{4}$\n따라서 구하는 이차방정식은 $4\\left(x^2-6x+\\dfrac{9}{4}\\right)=0$, 즉 $4x^2-24x+9=0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 이차방정식 구성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 제곱의 합과 곱 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계를 바탕으로 역수 제곱근 $\\frac{1}{\\alpha^2}, \\frac{1}{\\beta^2}$을 두 근으로 하는 이차방정식을 세운다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=2, \\alpha\\beta=\\frac{2}{3}$에서 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}=6$과 $\\frac{1}{\\alpha^2\\beta^2}=\\frac{9}{4}$를 계산한다.",
    "decisiveStep": "$x^2$의 계수가 $4$이므로 $4x^2-24x+9=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=2, \\alpha\\beta=\\frac{2}{3}$에서 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}=6$과 $\\frac{1}{\\alpha^2\\beta^2}=\\frac{9}{4}$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "두 근으로 하는 이차방정식은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=\\dfrac{2}{3}$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $3x^2-6x+2=0$의 두 근"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, &lt;보기&gt;에서 옳은 것의 개수는? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) (3.8점)<br>&lt;보기&gt;<br>ㄱ. $\\omega^3=-1$ &nbsp;&nbsp; ㄴ. $\\omega^2-\\omega+1=0$ &nbsp;&nbsp; ㄷ. $\\omega+\\overline{\\omega}=-1$<br>ㄹ. $\\omega\\overline{\\omega}=1$ &nbsp;&nbsp; ㅁ. $\\dfrac{1}{\\omega}+\\dfrac{1}{\\overline{\\omega}}=1$ &nbsp;&nbsp; ㅂ. $\\omega^{10}+\\omega^5+1=0$",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "④",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 허근이므로 ㄱ. $\\omega^3=-1$ (참), ㄴ. $\\omega^2-\\omega+1=0$ (참).\n$x^2-x+1=0$의 두 근이 $\\omega, \\overline{\\omega}$이므로 ㄷ. $\\omega+\\overline{\\omega}=1\\ne -1$ (거짓), ㄹ. $\\omega\\overline{\\omega}=1$ (참).\nㅁ. $\\dfrac{1}{\\omega}+\\dfrac{1}{\\overline{\\omega}}=\\dfrac{\\omega+\\overline{\\omega}}{\\omega\\overline{\\omega}}=1$ (참).\nㅂ. $\\omega^{10}+\\omega^5+1=-\\omega-\\omega^2+1=-\\omega-(\\omega-1)+1=2-2\\omega\\ne 0$ (거짓).\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ, ㅁ의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 $\\omega$ 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 근과 계수의 관계 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식 $x^3=-1$의 허근 $\\omega$와 켤레근 $\\overline{\\omega}$의 성질 6가지의 참·거짓을 판별한다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=-1$과 $\\omega^2-\\omega+1=0$의 근과 계수의 관계 $\\omega+\\overline{\\omega}=1, \\omega\\overline{\\omega}=1$로 각 명제를 검증한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄹ, ㅁ의 $4$개가 옳고 ㄷ, ㅂ은 거짓임을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\omega^3=-1$과 $\\omega^2-\\omega+1=0$의 근과 계수의 관계 $\\omega+\\overline{\\omega}=1, \\omega\\overline{\\omega}=1$로 각 명제를 검증한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "옳은 것의 개수는?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$x^2-x+1=0$의 두 근이 $\\omega, \\overline{\\omega}$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 근과 계수의 관계로 합과 곱을 구함"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "$0$이 아닌 복소수 $z$에 대하여 다음 두 조건을 모두 만족시키는 두 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) (3.8점)<br>(가) $z-2$는 이차방정식 $x^2-ax+4=0$의 한 근이다.<br>(나) $z-2i$는 이차방정식 $x^2-bx+4=0$의 한 근이다.",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$z=x+yi$ ($x, y$는 실수)라 하면 $z-2=(x-2)+yi$, $z-2i=x+(y-2)i$이다.\n만약 $y=0$이면 $z=x\\ne 0$이고 $z-2i=x-2i$는 허근이므로 $x^2+4=4\\implies x=0$ (모순).\n만약 $x=0$이면 $z=yi$ ($y\\ne 0$)이고 $z-2=-2+yi$는 허근이므로 $(-2)^2+y^2=4\\implies y=0$ (모순).\n따라서 $x\\ne 0, y\\ne 0$이므로 두 수 모두 각 실계수 방정식의 허근이거나 하나가 실근이어야 하는데, $y=2$일 때 $x=2$로 $(x-2)^2+2^2=4$를 만족해 $z=2+2i$이다.\n(일반적으로 $y\\ne 0$이면 $(x-2)^2+y^2=4$이고, $x=2$ 또는 $y\\ne 2$일 때 $x^2+(y-2)^2=4$를 연립하면 $x=y=2$)\n$z-2=2i$가 $t^2-at+4=0$의 근이므로 $a=0$, $z-2i=2$가 $t^2-bt+4=0$의 근이므로 $4-2b+4=0\\implies b=4$\n따라서 $a+b=0+4=4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 켤레근 조건 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분·허수부분 조건 연립만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=x+yi$가 두 실계수 이차방정식의 근 조건을 만족할 때 실수/허수 근 경우를 가려내어 $z$와 계수를 결정한다.",
    "level": "상",
    "primaryMethod": "$z$의 실수부분·허수부분이 $0$일 수 없음을 보인 뒤 두 켤레근의 곱 $(x-2)^2+y^2=4$와 $x^2+(y-2)^2=4$를 연립한다.",
    "decisiveStep": "$z=2+2i$에서 $z-2=2i$ ($a=0$), $z-2i=2$ ($b=4$)를 구해 $a+b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$z$의 실수부분·허수부분이 $0$일 수 없음을 보인 뒤 두 켤레근의 곱 $(x-2)^2+y^2=4$와 $x^2+(y-2)^2=4$를 연립한다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "두 수 모두 각 실계수 방정식의 허근이거나",
            "evidenceType": "IMPLIED",
            "justification": "실계수 이차방정식의 켤레근 곱 성질을 이용함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 복소수 $z$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a, b$에 대하여"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "아래의 그림과 같이 이차함수 $y=f(x)$의 그래프가 $x$축과 두 점 $(2, 0), (5, 0)$에서 만날 때, $x$에 대한 이차방정식 $f(x+a)=0$의 서로 다른 두 실근의 곱이 $a^2-4$가 되도록 하는 상수 $a$의 값은? (4.0점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$f(x)=0$의 두 근이 $2, 5$이므로 $f(x+a)=0$은 $x+a=2$ 또는 $x+a=5$, 즉 $x=2-a$ 또는 $x=5-a$를 두 근으로 갖는다.\n두 근의 곱이 $a^2-4$이므로 $(2-a)(5-a)=a^2-4$\n$a^2-7a+10=a^2-4\\implies 7a=14\\implies a=2$",
    "questionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-7",
          "10"
        ],
        "domain": [
          0,
          7
        ],
        "viewport": [
          0,
          7,
          -3,
          6
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 2,
            "y": 0
          },
          {
            "id": "B",
            "x": 5,
            "y": 0
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "x축과 (2, 0), (5, 0)에서 만나는 이차함수 y=f(x)의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 근의 곱 일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 $x$절편으로부터 평행이동된 방정식 $f(x+a)=0$의 두 근을 구하고 근의 곱 조건으로 $a$를 결정한다.",
    "level": "중",
    "primaryMethod": "$f(x)=0$의 두 근이 $2, 5$이므로 $f(x+a)=0$의 두 근 $2-a, 5-a$의 곱을 $a^2-4$와 같게 둔다.",
    "decisiveStep": "$(2-a)(5-a)=a^2-4$에서 $7a=14$를 풀어 $a=2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$f(x)=0$의 두 근이 $2, 5$이므로 $f(x+a)=0$의 두 근 $2-a, 5-a$의 곱을 $a^2-4$와 같게 둔다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "$f(x+a)=0$은 $x+a=2$ 또는 $x+a=5$",
            "evidenceType": "IMPLIED",
            "justification": "그래프의 x절편을 평행이동해 두 근을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 그래프"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근의 곱이 $a^2-4$"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "다항식 $f(x)$가 모든 실수 $x$에 대하여 등식 $f(x)f(-x)=f(x^2)$을 만족시킬 때, &lt;보기&gt;에서 옳은 것의 개수는? (4.2점)<br>&lt;보기&gt;<br>ㄱ. $f(0)=0$ 또는 $f(0)=1$이다.<br>ㄴ. $f(2)=0$이면 $f(4)=0$이다.<br>ㄷ. $f(1)\\ne 0$이면 $f(-1)=1$이다.<br>ㄹ. 차수가 $2$이고 최고차항의 계수가 $1$인 $f(x)$의 개수는 $4$이다.<br>ㅁ. 차수가 $3$이고 최고차항의 계수가 $1$인 $f(x)$는 없다.",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $x=0$을 대입하면 $\\{f(0)\\}^2=f(0)\\implies f(0)=0$ 또는 $f(0)=1$ (참)\nㄴ. $x=2$를 대입하면 $f(2)f(-2)=f(4)$이므로 $f(2)=0$이면 $f(4)=0$ (참)\nㄷ. $x=1$을 대입하면 $f(1)f(-1)=f(1)$이고 $f(1)\\ne 0$이므로 $f(-1)=1$ (참)\nㄹ. $f(x)=x^2+ax+b$라 하면 $(x^2+ax+b)(x^2-ax+b)=x^4+(2b-a^2)x^2+b^2=x^4+ax^2+b$에서 $b^2=b\\implies b=0, 1$\n$b=0$이면 $-a^2=a\\implies a=0, -1$ ($2$개), $b=1$이면 $2-a^2=a\\implies a=1, -2$ ($2$개)로 총 $4$개 (참)\nㅁ. $f(x)=x^3+\\cdots$이면 $f(x)f(-x)$의 최고차항은 $-x^6$, $f(x^2)$의 최고차항은 $x^6$이므로 모순 (참)\n따라서 옳은 것은 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식 진위 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 차수·계수 비교만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수방정식 형태의 다항식 항등식 $f(x)f(-x)=f(x^2)$에서 값 대입과 차수·계수 비교로 5개 명제를 모두 검증한다.",
    "level": "상",
    "primaryMethod": "$x=0, 1, 2$를 대입하고 이차·삼차다항식의 계수를 비교해 ㄱ~ㅁ의 참·거짓을 판별한다.",
    "decisiveStep": "이차다항식 $4$개 존재와 삼차다항식 $0$개를 포함해 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ 모두 참($5$개)임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$x=0, 1, 2$를 대입하고 이차·삼차다항식의 계수를 비교해 ㄱ~ㅁ의 참·거짓을 판별한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "옳은 것의 개수는?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$b^2=b\\implies b=0, 1$",
            "evidenceType": "IMPLIED",
            "justification": "양변의 동차항 계수를 비교해 이차다항식 개수를 셈"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$가 모든 실수 $x$에 대하여"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "이차함수 $f(x)=-(x-2)^2+5$ ($k \\le x \\le k+2$)의 최댓값이 $4$, 최솟값이 $-4$가 되도록 하는 모든 실수 $k$의 값의 합은? (4.2점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "꼭짓점 $x=2$가 구간 $[k, k+2]$에 포함되면 최댓값이 $5$이므로 $x=2$는 구간 밖에 있어야 한다.\n(i) $k+2<2$, 즉 $k<0$일 때: 구간에서 증가하므로 최댓값은 $f(k+2)=-k^2+5=4\\implies k=-1$ ($k<0$ 성립), 이때 최솟값은 $f(-1)=-(-3)^2+5=-4$ (성립).\n(ii) $k>2$일 때: 구간에서 감소하므로 최댓값은 $f(k)=-(k-2)^2+5=4\\implies k=3$ ($k>2$ 성립), 이때 최솟값은 $f(5)=-(3)^2+5=-4$ (성립).\n따라서 모든 $k$의 값의 합은 $-1+3=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 구간 이차함수 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "4",
          "1"
        ],
        "domain": [
          -1,
          5
        ],
        "viewport": [
          -2,
          6,
          -5,
          6
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": -4
          },
          {
            "id": "V",
            "x": 2,
            "y": 5
          },
          {
            "id": "B",
            "x": 5,
            "y": -4
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간 [-1, 1]과 [3, 5]에서 최댓값 4, 최솟값 -4를 갖는다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 함숫값보다 작은 최댓값 $4$가 주어졌을 때 축 $x=2$가 구간 바깥(좌·우)에 있음을 분류해 $k$를 구한다.",
    "level": "상",
    "primaryMethod": "꼭짓점 $x=2$가 구간에 포함되면 최댓값이 $5$이므로 $k+2<2$와 $k>2$ 두 경우로 나눈다.",
    "decisiveStep": "$k=-1$과 $k=3$에서 모두 최솟값 $-4$가 일치함을 확인해 합 $2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "꼭짓점 $x=2$가 구간에 포함되면 최댓값이 $5$이므로 $k+2<2$와 $k>2$ 두 경우로 나눈다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-(x-2)^2+5$"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $4$"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $-4$가 되도록"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$k \\le x \\le k+2$"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "최고차항의 계수가 $1$인 이차함수 $y=f(x)$의 그래프가 $x$축과 두 점 $A(2, 0)$, $B(a, 0)$ ($a>2$)에서 만난다. 이차함수의 그래프의 꼭짓점을 $P$, 점 $A$를 지나고 직선 $PB$에 평행한 직선이 $y=f(x)$의 그래프와 만나는 점 중 $A$가 아닌 점을 $Q$, 점 $Q$에서 $x$축에 내린 수선의 발을 $R$이라 하자. 직선 $PB$의 기울기를 $m$이라 할 때, &lt;보기&gt;에서 옳은 것만 있는 대로 고른 것은? (4.3점)<br>&lt;보기&gt;<br>ㄱ. $f(5)=15-3a$<br>ㄴ. 두 점 $Q, R$의 $x$좌표는 $m+a$이다.<br>ㄷ. 삼각형 $BQR$의 넓이가 $\\dfrac{3}{2}$일 때, $m=2$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$f(x)=(x-2)(x-a)$이므로 꼭짓점 $P\\left(\\dfrac{a+2}{2}, -\\left(\\dfrac{a-2}{2}\\right)^2\\right)$\nㄱ. $f(5)=(5-2)(5-a)=15-3a$ (참)\nㄴ. 직선 $PB$의 기울기 $m=\\dfrac{\\left(\\frac{a-2}{2}\\right)^2}{\\frac{a-2}{2}}=\\dfrac{a-2}{2}$ ($a=2m+2$)\n직선 $AQ$의 방정식은 $y=m(x-2)$이므로 $(x-2)(x-a)=m(x-2)\\implies x=m+a$ ($x\\ne 2$)\n따라서 두 점 $Q, R$의 $x$좌표는 $m+a$이다. (참)\nㄷ. $\\overline{BR}=(m+a)-a=m$, $\\overline{QR}=m(m+a-2)=3m^2$이므로 $\\triangle BQR=\\dfrac{1}{2}\\cdot m\\cdot 3m^2=\\dfrac{3}{2}m^3$\n넓이가 $\\dfrac{3}{2}$이면 $m^3=1\\implies m=1\\ne 2$ (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 평행한 직선, 삼각형 넓이 종합 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표와 기울기 관계식 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 꼭짓점 $P$와 $x$절편 $B$를 잇는 직선에 평행한 직선과의 교점 $Q$ 좌표 및 삼각형 $BQR$ 넓이를 식으로 세워 검증한다.",
    "level": "상",
    "primaryMethod": "기울기 $m=\\frac{a-2}{2}$를 유도하고 $f(x)=m(x-2)$로 $Q$의 $x$좌표 $m+a$를 구해 $\\triangle BQR=\\frac{3}{2}m^3$을 얻는다.",
    "decisiveStep": "$\\frac{3}{2}m^3=\\frac{3}{2}$이면 $m=1$이므로 ㄷ은 거짓이고 ㄱ, ㄴ만 옳음을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "기울기 $m=\\frac{a-2}{2}$를 유도하고 $f(x)=m(x-2)$로 $Q$의 $x$좌표 $m+a$를 구해 $\\triangle BQR=\\frac{3}{2}m^3$을 얻는다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $BQR$의 넓이가"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "$(x-2)(x-a)=m(x-2)\\implies x=m+a$",
            "evidenceType": "IMPLIED",
            "justification": "이차함수와 직선을 연립해 교점 Q의 좌표를 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 이차함수 $y=f(x)$의 그래프"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "직선 $PB$에 평행한 직선이"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "인수 판정"
    ],
    "content": "[단답형 1] 다항식 $P(x)=3x^3-2x^2+kx-5$가 $x+1$로 나누어떨어질 때, 실수 $k$의 값을 구하시오. (3.0점)",
    "choices": [],
    "answer": "$-10$",
    "solution": "인수정리에 의하여 $P(-1)=0$이므로\n$3(-1)^3-2(-1)^2+k(-1)-5=-3-2-k-5=0\\implies k=-10$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식이 일차식 $x+1$로 나누어떨어질 때 인수정리 $P(-1)=0$으로 계수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$P(-1)=0$을 대입해 $k$를 구한다.",
    "decisiveStep": "$-3-2-k-5=0$에서 $k=-10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-1)=0$을 대입해 $k$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q19",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의하여 $P(-1)=0$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=3x^3-2x^2+kx-5$"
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
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "다항식을 일차식으로 나누기"
    ],
    "content": "[단답형 2] 다항식 $3x^4-2x^3+6x^2-7x+4$를 $3x-2$로 나누었을 때, 몫과 나머지를 조립제법을 이용하여 구하고자 한다.<br>(1) 조립제법에서 나누는 수 자리에 들어갈 알맞은 수를 구하시오. (1.0점)<br>(2) 다항식 $3x^4-2x^3+6x^2-7x+4$를 $3x-2$로 나누었을 때의 몫을 구하시오. (3.0점)",
    "choices": [],
    "answer": "(1) $\\dfrac{2}{3}$ (2) $x^3+2x-1$",
    "solution": "(1) $3x-2=0$에서 $x=\\dfrac{2}{3}$이므로 나누는 수 자리에 들어갈 수는 $\\dfrac{2}{3}$이다.\n(2) $x-\\dfrac{2}{3}$로 나눈 조립제법을 계산하면 $3x^4-2x^3+6x^2-7x+4=\\left(x-\\dfrac{2}{3}\\right)(3x^3+6x-3)+2=(3x-2)(x^3+2x-1)+2$\n따라서 $3x-2$로 나눈 몫은 $x^3+2x-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법을 이용한 일차식 나눗셈 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 후 일차항 계수 $3$으로 나누기만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항의 계수가 $1$이 아닌 일차식 $3x-2$로 나눌 때 조립제법의 수치와 실제 몫의 차이를 구별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=\\frac{2}{3}$로 조립제법을 실행한 뒤 얻은 몫 $3x^3+6x-3$을 $3$으로 나눈다.",
    "decisiveStep": "조립제법 기준수 $\\frac{2}{3}$와 실제 몫 $x^3+2x-1$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$x=\\frac{2}{3}$로 조립제법을 실행한 뒤 얻은 몫 $3x^3+6x-3$을 $3$으로 나눈다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q20",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "나누었을 때의 몫을 구하시오."
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "stem",
            "quote": "조립제법을 이용하여 구하고자 한다."
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $3x^4-2x^3+6x^2-7x+4$"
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
    "points": 3.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "[단답형 3] 허수단위 $i(=\\sqrt{-1})$에 대하여 $\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\dfrac{1}{i^3}+\\cdots+\\dfrac{1}{i^{2025}}$의 값을 구하시오. (3.0점)",
    "choices": [],
    "answer": "$-i$",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^4}=1$이므로 연속한 네 항의 합은 $0$이다.\n$2025=4\\times 506+1$이므로 구하는 합은 $\\dfrac{1}{i}=-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 역수 거듭제곱의 주기성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 합 소거만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수단위 역수 $\\frac{1}{i}$의 거듭제곱의 $4$주기성을 이용해 $2025$항의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{i}+\\frac{1}{i^2}+\\frac{1}{i^3}+\\frac{1}{i^4}=0$의 $4$주기성을 적용한다.",
    "decisiveStep": "$2025=4\\times 506+1$이므로 첫 항 $\\frac{1}{i}=-i$만 남는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\frac{1}{i}+\\frac{1}{i^2}+\\frac{1}{i^3}+\\frac{1}{i^4}=0$의 $4$주기성을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q21",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "연속한 네 항의 합은 $0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "i 거듭제곱 역수의 4주기성을 이용해 소거함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\dfrac{1}{i^3}+\\cdots+\\dfrac{1}{i^{2025}}$"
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
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "여러 가지 방정식",
      "연립방정식",
      "이차식이 포함된 연립방정식"
    ],
    "content": "[단답형 4] 연립이차방정식 $\\begin{cases} a^2+2ab-3b^2=0 \\\\ a^2+b^2=40 \\end{cases}$의 해를 순서쌍 $(a, b)$로 모두 나타내시오. (4.0점, 순서쌍 $1$개당 $1$점)",
    "choices": [],
    "answer": "$(-6, 2)$, $(6, -2)$, $(2\\sqrt{5}, 2\\sqrt{5})$, $(-2\\sqrt{5}, -2\\sqrt{5})$",
    "solution": "$a^2+2ab-3b^2=(a+3b)(a-b)=0$이므로 $a=-3b$ 또는 $a=b$\n(i) $a=-3b$일 때: $9b^2+b^2=40\\implies b^2=4\\implies b=\\pm 2$, 따라서 $(-6, 2)$, $(6, -2)$\n(ii) $a=b$일 때: $b^2+b^2=40\\implies b^2=20\\implies b=\\pm 2\\sqrt{5}$, 따라서 $(2\\sqrt{5}, 2\\sqrt{5})$, $(-2\\sqrt{5}, -2\\sqrt{5})$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동차식 인수분해형 연립이차방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 대입 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 $0$인 동차 이차식을 인수분해해 일차식 두 개를 얻고 원 방정식과 연립해 $4$개의 해를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a^2+2ab-3b^2=(a+3b)(a-b)=0$에서 $a=-3b$와 $a=b$를 각각 $a^2+b^2=40$에 대입한다.",
    "decisiveStep": "$(-6, 2), (6, -2), (2\\sqrt{5}, 2\\sqrt{5}), (-2\\sqrt{5}, -2\\sqrt{5})$ $4$쌍을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "$a^2+2ab-3b^2=(a+3b)(a-b)=0$에서 $a=-3b$와 $a=b$를 각각 $a^2+b^2=40$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q22",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해를 순서쌍 $(a, b)$로 모두 나타내시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$a^2+2ab-3b^2=(a+3b)(a-b)=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "첫 번째 식을 인수분해하여 두 일차식을 얻음"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립이차방정식 $\\begin{cases} a^2+2ab-3b^2=0 \\\\ a^2+b^2=40 \\end{cases}$"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "[서술형 1] 다항식 $P(x)$를 $x+2$로 나누었을 때의 나머지가 $1$이고, $x-1$로 나누었을 때의 나머지가 $7$이다. $P(x)$를 $(x+2)(x-1)$로 나누었을 때의 나머지를 구하는 과정을 서술하시오. (5.0점)",
    "choices": [],
    "answer": "$2x+5$",
    "solution": "나머지정리에 의하여 $P(-2)=1$, $P(1)=7$\n$P(x)$를 이차식 $(x+2)(x-1)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $ax+b$라 하면\n$P(x)=(x+2)(x-1)Q(x)+ax+b$\n$x=-2$를 대입하면 $-2a+b=1$\n$x=1$을 대입하면 $a+b=7$\n두 식을 빼면 $3a=6\\implies a=2$, $b=5$\n따라서 구하는 나머지는 $2x+5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차식 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 일차식으로 나눈 나머지가 주어졌을 때 그 곱인 이차식으로 나눈 나머지를 미정계수로 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "나머지를 $ax+b$로 두고 $P(-2)=1, P(1)=7$을 연립해 $a, b$를 구한다.",
    "decisiveStep": "$-2a+b=1$, $a+b=7$을 풀어 $2x+5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "나머지를 $ax+b$로 두고 $P(-2)=1, P(1)=7$을 연립해 $a, b$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(-2)=1$, $P(1)=7$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x+2$로 나누었을 때의 나머지가 $1$이고"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "[서술형 2] 다항식 $f(x)=x^4+ax^3-3x^2+x+b$는 $x+1, x-2$와 최고차항의 계수가 $1$인 두 일차식 $g(x), h(x)$를 인수로 갖는다. $g(x)-h(x)=2$가 성립할 때, $\\dfrac{g(b)\\times h(a)}{f(0)}$의 값을 구하는 과정을 서술하시오. (단, $a, b$는 상수이다.) (5.0점)",
    "choices": [],
    "answer": "$-3$",
    "solution": "$g(x)-h(x)=2$이고 최고차항의 계수가 $1$인 두 일차식이므로 $h(x)=x+p$, $g(x)=x+p+2$라 둘 수 있다.\n$f(x)=(x+1)(x-2)(x+p)(x+p+2)=(x^2-x-2)\\{x^2+(2p+2)x+p(p+2)\\}$\n전개식에서 $x$항의 계수가 $1$이므로 $-p(p+2)-2(2p+2)=1\\implies p^2+6p+5=0\\implies p=-1$ 또는 $p=-5$\n(i) $p=-5$이면 $x^2$항의 계수는 $15+8-2=21\\ne -3$이므로 모순이다.\n(ii) $p=-1$이면 $x^2$항의 계수는 $-1+0-2=-3$으로 성립한다.\n따라서 $f(x)=(x^2-x-2)(x^2-1)=x^4-x^3-3x^2+x+2$이므로 $a=-1$, $b=2$, $f(0)=2$, $g(x)=x+1$, $h(x)=x-1$\n그러므로 $\\dfrac{g(b)\\times h(a)}{f(0)}=\\dfrac{g(2)\\times h(-1)}{2}=\\dfrac{3\\times(-2)}{2}=-3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차식 인수분해와 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식의 인수 조건과 두 일차인수의 차 조건 $g(x)-h(x)=2$를 결합해 모든 인수와 미정계수를 결정한다.",
    "level": "상",
    "primaryMethod": "$g(x)=x+p+2, h(x)=x+p$로 두고 $(x^2-x-2)(x^2+(2p+2)x+p(p+2))$의 $x$항, $x^2$항 계수를 비교한다.",
    "decisiveStep": "$p=-1$에서 $f(x)=x^4-x^3-3x^2+x+2$를 구해 $\\frac{g(2)\\times h(-1)}{f(0)}=-3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$g(x)=x+p+2, h(x)=x+p$로 두고 $(x^2-x-2)(x^2+(2p+2)x+p(p+2))$의 $x$항, $x^2$항 계수를 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q24",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{g(b)\\times h(a)}{f(0)}$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "전개식에서 $x$항의 계수가 $1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x항과 x^2항의 계수를 비교하여 p를 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^4+ax^3-3x^2+x+b$"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수로 갖는다."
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
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "[서술형 3] 이차함수 $y=x^2-6kx+a$의 그래프와 직선 $y=2bx-9k^2+12k$가 실수 $k$의 값에 관계없이 항상 한 점에서 만날 때, 실수 $a+b$의 값을 구하는 과정을 서술하시오. (단, $a, b$는 상수이다.) (5.0점)",
    "choices": [],
    "answer": "$2$",
    "solution": "$x^2-6kx+a=2bx-9k^2+12k\\implies x^2-2(3k+b)x+9k^2-12k+a=0$\n항상 한 점에서 만나므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(3k+b)^2-(9k^2-12k+a)=(6b+12)k+(b^2-a)=0$\n이 등식이 실수 $k$의 값에 관계없이 성립해야 하므로 $6b+12=0$, $b^2-a=0$\n따라서 $b=-2$, $a=4$이므로 $a+b=4+(-2)=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 조건과 항등식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D=0$의 $k$ 항등식 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 접선 조건($D=0$)이 모든 실수 $k$에 대한 항등식이 되도록 미정계수 $a, b$를 결정한다.",
    "level": "상",
    "primaryMethod": "연립한 이차방정식의 판별식 $\\frac{D}{4}=(6b+12)k+(b^2-a)=0$이 $k$에 대한 항등식임을 이용한다.",
    "decisiveStep": "$6b+12=0$과 $b^2-a=0$에서 $b=-2, a=4$를 구해 $a+b=2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "연립한 이차방정식의 판별식 $\\frac{D}{4}=(6b+12)k+(b^2-a)=0$이 $k$에 대한 항등식임을 이용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q25",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "실수 $a+b$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D$에 대하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $k$의 값에 관계없이 성립해야 하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식 조건을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6kx+a$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2bx-9k^2+12k$가"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "항상 한 점에서 만날 때"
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
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "[서술형 4] 두 이차함수 $f(x)=-(x-1)^2$, $g(x)=x^2-5$에 대하여 함수 $h(x)$를<br>$h(x)=\\begin{cases} f(x) & (x\\le -1 \\text{ 또는 } x\\ge 2) \\\\ g(x) & (-1<x<2) \\end{cases}$<br>라 하자. 직선 $y=mx-6$과 함수 $y=h(x)$의 그래프가 서로 다른 세 점에서 만나도록 하는 모든 실수 $m$의 값의 합을 구하는 과정을 서술하시오. (5.0점)",
    "choices": [],
    "answer": "$\\dfrac{9}{2}$",
    "solution": "두 이차함수의 교점은 $(-1, -4)$와 $(2, -1)$이고 직선 $y=mx-6$은 항상 점 $(0, -6)$을 지난다.\n(i) 직선 $y=mx-6$이 $y=g(x)$에 접할 때: $x^2-5=mx-6\\implies x^2-mx+1=0$\n$D=m^2-4=0\\implies m=\\pm 2$\n$m=2$이면 접점 $x=1\\in(-1, 2)$이고 $-(x-1)^2=2x-6\\implies x=\\pm\\sqrt{5}$ ($-\\sqrt{5}<-1, \\sqrt{5}>2$)이므로 교점이 $3$개이다.\n$m=-2$이면 접점이 경계 $(-1, -4)$와 겹쳐 $-(x-1)^2=-2x-6\\implies x=-1, 5$로 교점이 $2$개이다.\n(ii) 직선이 경계점 $(2, -1)$을 지날 때: $2m-6=-1\\implies m=\\dfrac{5}{2}$\n$-1<x<2$에서 $x^2-5=\\dfrac{5}{2}x-6\\implies x=\\dfrac{1}{2}$, $x\\le -1$에서 $-(x-1)^2=\\dfrac{5}{2}x-6$의 음근 $1$개와 $x=2$까지 교점이 $3$개이다.\n(iii) $f(x)$에 접하는 경우: $-(x-1)^2=mx-6\\implies x^2+(m-2)x-5=0$은 항상 $D>0$이므로 접할 수 없다.\n따라서 모든 실수 $m$의 값의 합은 $2+\\dfrac{5}{2}=\\dfrac{9}{2}$",
    "questionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "pieces": [
          {
            "domain": [
              -4,
              -1
            ],
            "coefficients": [
              "-1",
              "2",
              "-1"
            ]
          },
          {
            "domain": [
              -1,
              2
            ],
            "coefficients": [
              "1",
              "0",
              "-5"
            ]
          },
          {
            "domain": [
              2,
              4
            ],
            "coefficients": [
              "-1",
              "2",
              "-1"
            ]
          }
        ],
        "viewport": [
          -4,
          4,
          -8,
          2
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": -4
          },
          {
            "id": "B",
            "x": 2,
            "y": -1
          },
          {
            "id": "V",
            "x": 0,
            "y": -5
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간별 이차함수 y=h(x)의 그래프"
    },
    "solutionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "pieces": [
          {
            "domain": [
              -4,
              -1
            ],
            "coefficients": [
              "-1",
              "2",
              "-1"
            ]
          },
          {
            "domain": [
              -1,
              2
            ],
            "coefficients": [
              "1",
              "0",
              "-5"
            ]
          },
          {
            "domain": [
              2,
              4
            ],
            "coefficients": [
              "-1",
              "2",
              "-1"
            ]
          }
        ],
        "viewport": [
          -4,
          4,
          -8,
          2
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": -4
          },
          {
            "id": "B",
            "x": 2,
            "y": -1
          },
          {
            "id": "V",
            "x": 0,
            "y": -5
          }
        ],
        "overlays": [
          {
            "kind": "line",
            "coefficients": [
              "2",
              "-6"
            ],
            "label": "m=2"
          },
          {
            "kind": "line",
            "coefficients": [
              "2.5",
              "-6"
            ],
            "label": "m=5/2"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "m=2(접선)와 m=5/2(경계점 통과)일 때 서로 다른 세 점에서 만난다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별로 정의된 이차함수 $h(x)$와 회전 직선 $y=mx-6$이 서로 다른 세 점에서 만나는 모든 기울기 $m$을 접선·경계점 분석으로 구한다.",
    "level": "상",
    "primaryMethod": "$g(x)$와의 접선($m=\\pm 2$)과 두 경계점 $(-1, -4), (2, -1)$을 지날 때의 교점 개수를 구간별로 확인한다.",
    "decisiveStep": "$m=2$와 $m=\\frac{5}{2}$일 때만 서로 다른 세 점에서 만나므로 합 $\\frac{9}{2}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$g(x)$와의 접선($m=\\pm 2$)과 두 경계점 $(-1, -4), (2, -1)$을 지날 때의 교점 개수를 구간별로 확인한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_효천고_1학기_중간_고1_유사2_Q26",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $m$의 값의 합을 구하는"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$D=m^2-4=0\\implies m=\\pm 2$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $f(x)=-(x-1)^2$, $g(x)=x^2-5$"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=mx-6$과"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "두 이차함수의 교점은 $(-1, -4)$와 $(2, -1)$이고",
            "evidenceType": "IMPLIED",
            "justification": "경계점에서의 연속 교점을 확인해 구간별 교점 수를 셈"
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
