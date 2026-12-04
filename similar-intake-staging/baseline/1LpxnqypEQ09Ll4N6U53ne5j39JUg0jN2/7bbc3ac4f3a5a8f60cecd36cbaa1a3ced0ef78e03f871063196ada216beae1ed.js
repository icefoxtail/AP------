/* 2025학년도 강남여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "25_강남여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "25_강남여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "25_강남여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/25_강남여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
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
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "두 다항식 $A=2x^2-x+3$, $B=-x^2+3x-2$에 대하여 등식 $A-2B+X=3x^2-5x+4$를 만족시키는 다항식 $X$의 모든 계수의 합은? (3.0점)",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "$X=(3x^2-5x+4)-(2x^2-x+3)+2(-x^2+3x-2)$\n$=(3-2-2)x^2+(-5+1+6)x+(4-3-4)=-x^2+2x-3$\n따라서 모든 계수의 합은 $-1+2-3=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 등식 $A-2B+X=3x^2-5x+4$에서 미지의 다항식 $X$를 구하고 모든 계수의 합을 계산한다.",
    "level": "하",
    "primaryMethod": "$X=(3x^2-5x+4)-A+2B$를 동류항끼리 정리해 $-x^2+2x-3$을 얻는다.",
    "decisiveStep": "계수의 합 $-1+2-3=-2$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$X=(3x^2-5x+4)-A+2B$를 동류항끼리 정리해 $-x^2+2x-3$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "다항식 $X$의 모든 계수의 합은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2-x+3$, $B=-x^2+3x-2$"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "등식 $A-2B+X=3x^2-5x+4$"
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
    "points": 3.2,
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $f(x)=3x^2-5x+k$를 $x-2$로 나누었을 때의 나머지가 $9$일 때, $f(-1)$의 값은? (단, $k$는 상수) (3.2점)",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "④",
    "solution": "나머지정리에 의하여 $f(2)=3(2)^2-5(2)+k=2+k=9\\implies k=7$\n따라서 $f(x)=3x^2-5x+7$이므로 $f(-1)=3(-1)^2-5(-1)+7=15$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 두 번만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 미정계수 $k$를 역산한 뒤 다른 함숫값 $f(-1)$을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$f(2)=9$에서 $k=7$을 구해 $f(-1)$을 계산한다.",
    "decisiveStep": "$f(-1)=3+5+7=15$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(2)=9$에서 $k=7$을 구해 $f(-1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(-1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $f(2)=3(2)^2-5(2)+k=2+k=9\\implies k=7$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=3x^2-5x+k$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$k$는 상수"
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
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "실수부·허수부"
    ],
    "content": "다음 복소수에서 실수부분과 허수부분이 잘못 연결된 것은? (단, $i=\\sqrt{-1}$) (3.2점)",
    "choices": [
      "$3-5i$ : 실수부분 $3$, 허수부분 $-5$",
      "$\\sqrt{5}$ : 실수부분 $\\sqrt{5}$, 허수부분 $0$",
      "$1-\\sqrt{-4}$ : 실수부분 $1$, 허수부분 $-2i$",
      "$-4i$ : 실수부분 $0$, 허수부분 $-4$",
      "$\\sqrt{2}+3i$ : 실수부분 $\\sqrt{2}$, 허수부분 $3$"
    ],
    "answer": "③",
    "solution": "복소수 $a+bi$ ($a, b$는 실수)에서 실수부분은 $a$, 허수부분은 $b$이다.\n$1-\\sqrt{-4}=1-2i$이므로 실수부분은 $1$, 허수부분은 $-2$이다.\n따라서 잘못 연결된 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수부분과 허수부분 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수부분 정의 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수부분은 $i$를 제외한 실수 계수임을 정확히 판별하는 복소수의 뜻 문항이다.",
    "level": "하",
    "primaryMethod": "$1-\\sqrt{-4}=1-2i$의 허수부분이 $-2i$가 아니라 $-2$임을 판별한다.",
    "decisiveStep": "허수부분에 $i$가 포함된 ③번이 잘못 연결되었음을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$1-\\sqrt{-4}=1-2i$의 허수부분이 $-2i$가 아니라 $-2$임을 판별한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "허수부분",
            "src": "stem",
            "quote": "실수부분과 허수부분이 잘못 연결된 것은?"
          }
        ],
        "method": [
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "실수부분은 $a$, 허수부분은 $b$이다.",
            "evidenceType": "IMPLIED",
            "justification": "복소수 a+bi의 실수부분과 허수부분 정의를 적용함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "다음 복소수에서"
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
    "points": 3.3,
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
      "근의 합·곱"
    ],
    "content": "이차방정식 $2x^2-kx+6=0$의 두 근의 합과 두 근의 곱의 합이 $7$일 때, 상수 $k$의 값은? (3.3점)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "이차방정식 $2x^2-kx+6=0$의 두 근의 합은 $\\dfrac{k}{2}$, 두 근의 곱은 $\\dfrac{6}{2}=3$이다.\n$\\dfrac{k}{2}+3=7\\implies\\dfrac{k}{2}=4\\implies k=8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 합과 곱의 합 조건으로부터 일차항 계수 $k$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "근과 계수의 관계로 합 $\\frac{k}{2}$와 곱 $3$을 구해 $\\frac{k}{2}+3=7$을 푼다.",
    "decisiveStep": "$\\frac{k}{2}=4$에서 $k=8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "근과 계수의 관계로 합 $\\frac{k}{2}$와 곱 $3$을 구해 $\\frac{k}{2}+3=7$을 푼다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "두 근의 합은 $\\dfrac{k}{2}$, 두 근의 곱은 $\\dfrac{6}{2}=3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수의 관계를 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-kx+6=0$"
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
    "points": 3.4,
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
    "content": "다항식 $(x+1)(x-1)(x^2+1)(x^4+1)$을 전개한 식이 $ax^8+b$일 때, 상수 $a, b$에 대하여 $a-b$의 값은? (3.4점)",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$(x+1)(x-1)(x^2+1)(x^4+1)=(x^2-1)(x^2+1)(x^4+1)=(x^4-1)(x^4+1)=x^8-1$\n따라서 $a=1, b=-1$이므로 $a-b=1-(-1)=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식 연쇄 전개 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 적용만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속적인 합차공식 적용으로 다항식을 전개한 뒤 계수 차 $a-b$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "합차공식을 차례로 적용해 $x^8-1$을 얻고 $a=1, b=-1$을 구한다.",
    "decisiveStep": "$a-b=1-(-1)=2$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "합차공식을 차례로 적용해 $x^8-1$을 얻고 $a=1, b=-1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(x+1)(x-1)(x^2+1)(x^4+1)=(x^2-1)(x^2+1)(x^4+1)=(x^4-1)(x^4+1)=x^8-1$",
            "evidenceType": "IMPLIED",
            "justification": "합차공식을 연속 적용해 전개함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x+1)(x-1)(x^2+1)(x^4+1)$"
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
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "서로 같은 복소수"
    ],
    "content": "다음 중 복소수에 대한 설명으로 옳지 않은 것은? (단, $i=\\sqrt{-1}$) (3.5점)",
    "choices": [
      "실수 $a, b$에 대하여 $(a-1)+(b+2)i=0$이면 $a=1, b=-2$이다.",
      "$-3+4i$의 켤레복소수는 $-3-4i$이다.",
      "$(3-2i)(1+i)=5+i$이다.",
      "$\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=-3i$이다.",
      "$\\sqrt{-3}\\sqrt{-12}=6$이다."
    ],
    "answer": "⑤",
    "solution": "①, ②, ③ $(3-2i)(1+i)=3+3i-2i+2=5+i$, ④ $\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=-\\sqrt{-9}=-3i$는 모두 옳다.\n⑤ $\\sqrt{-3}\\sqrt{-12}=-\\sqrt{36}=-6\\ne 6$이므로 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 기본 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 부호 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 상등, 켤레복소수, 곱셈 및 음수의 제곱근 계산 중 잘못된 성질을 가려낸다.",
    "level": "중",
    "primaryMethod": "음수의 제곱근 곱셈 $\\sqrt{-3}\\sqrt{-12}=-\\sqrt{36}=-6$임을 확인한다.",
    "decisiveStep": "⑤의 우변 부호가 $+6$이 아니라 $-6$임을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "음수의 제곱근 곱셈 $\\sqrt{-3}\\sqrt{-12}=-\\sqrt{36}=-6$임을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수에 대한 설명으로 옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "허수",
            "src": "solution",
            "quote": "$\\sqrt{-3}\\sqrt{-12}=-\\sqrt{36}=-6\\ne 6$이므로",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 곱셈에서 음의 부호가 나옴을 확인함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수에 대한 설명으로"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "이차방정식 $x^2-3x+4=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha^2-\\alpha\\beta+\\beta^2$의 값은? (3.6점)",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=4$\n$\\alpha^2-\\alpha\\beta+\\beta^2=(\\alpha+\\beta)^2-3\\alpha\\beta=3^2-3(4)=-3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대칭식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계를 이용해 대칭식 $\\alpha^2-\\alpha\\beta+\\beta^2$의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=3, \\alpha\\beta=4$를 $(\\alpha+\\beta)^2-3\\alpha\\beta$에 대입한다.",
    "decisiveStep": "$3^2-3(4)=-3$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=3, \\alpha\\beta=4$를 $(\\alpha+\\beta)^2-3\\alpha\\beta$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\alpha^2-\\alpha\\beta+\\beta^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=4$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+4=0$의 두 근"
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
    "points": 3.7,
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
    "content": "$-1 \\le x \\le 3$에서 이차함수 $y=-2x^2+8x-3$의 최댓값과 최솟값의 합은? (3.7점)",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$y=-2x^2+8x-3=-2(x-2)^2+5$\n$-1\\le x\\le 3$에서 꼭짓점 $x=2$가 구간에 포함되므로 최댓값은 $5$,\n최솟값은 $x=-1$일 때 $-2(-1-2)^2+5=-13$ ($x=3$일 때 $3$)\n따라서 최댓값과 최솟값의 합은 $5+(-13)=-8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-2",
          "8",
          "-3"
        ],
        "domain": [
          -1,
          3
        ],
        "viewport": [
          -2,
          4,
          -15,
          7
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            -1,
            3
          ]
        },
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": -13
          },
          {
            "id": "V",
            "x": 2,
            "y": 5
          },
          {
            "id": "B",
            "x": 3,
            "y": 3
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간 [-1, 3]에서 x=2일 때 최댓값 5, x=-1일 때 최솟값 -13을 갖는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 $[-1, 3]$에서 위로 볼록한 이차함수의 최댓값과 최솟값의 합을 구한다.",
    "level": "중",
    "primaryMethod": "$y=-2(x-2)^2+5$로 변형하고 꼭짓점 $x=2$와 가장 먼 끝점 $x=-1$의 값을 더한다.",
    "decisiveStep": "최댓값 $5$와 최솟값 $-13$의 합 $-8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-2(x-2)^2+5$로 변형하고 꼭짓점 $x=2$와 가장 먼 끝점 $x=-1$의 값을 더한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-2x^2+8x-3=-2(x-2)^2+5$",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점을 구하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2+8x-3$"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$-1 \\le x \\le 3$에서"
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
    "points": 3.8,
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
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1-i}{1+i}$일 때, $2z^5-3z^4+4z^3-5z^2+6z-7$의 값은? (단, $i=\\sqrt{-1}$) (3.8점)",
    "choices": [
      "$-5+4i$",
      "$-5-2i$",
      "$-5-4i$",
      "$5-4i$",
      "$5+4i$"
    ],
    "answer": "③",
    "solution": "$z=\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$\n$z^2=-1, z^3=i, z^4=1, z^5=-i$이므로\n$2z^5-3z^4+4z^3-5z^2+6z-7=2(-i)-3(1)+4(i)-5(-1)+6(-i)-7=-5-4i$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱 다항식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 거듭제곱 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=\\frac{1-i}{1+i}=-i$로 간단히 한 뒤 $z$의 $5$차 다항식 값을 주기성으로 계산한다.",
    "level": "중",
    "primaryMethod": "$z=-i$와 $z^2=-1, z^3=i, z^4=1, z^5=-i$를 식에 대입한다.",
    "decisiveStep": "실수부 $-3+5-7=-5$, 허수부 $-2+4-6=-4$로부터 $-5-4i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z=-i$와 $z^2=-1, z^3=i, z^4=1, z^5=-i$를 식에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$2z^5-3z^4+4z^3-5z^2+6z-7$의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$z^2=-1, z^3=i, z^4=1, z^5=-i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "z=-i의 거듭제곱 주기를 대입해 정리함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1-i}{1+i}$일 때"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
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
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "$x^2+xy-2y^2+3x+ay+2$가 $x, y$에 대한 두 일차식의 곱으로 인수분해될 때, 모든 정수 $a$의 값의 합은? (3.9점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$x^2+xy-2y^2=(x+2y)(x-y)$이므로 $(x+2y+p)(x-y+q)$ ($p, q$는 정수)로 놓으면\n$x^2+xy-2y^2+(p+q)x+(2q-p)y+pq$\n$pq=2$이고 $p+q=3$이므로 $(p, q)=(1, 2)$ 또는 $(2, 1)$이다.\n(i) $(p, q)=(1, 2)$일 때: $a=2(2)-1=3$\n(ii) $(p, q)=(2, 1)$일 때: $a=2(1)-2=0$\n따라서 모든 정수 $a$의 값의 합은 $3+0=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 이차식의 인수분해 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교와 정수 쌍 분류만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식이 두 일차식의 곱으로 인수분해될 조건을 상수항 약수 분해와 계수 비교로 풀어 가능한 $a$의 합을 구한다.",
    "level": "중",
    "primaryMethod": "$(x+2y+p)(x-y+q)$로 두고 $pq=2, p+q=3$을 만족하는 $(p, q)=(1, 2), (2, 1)$에서 $a=2q-p$를 구한다.",
    "decisiveStep": "$a=3$과 $a=0$의 합 $3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$(x+2y+p)(x-y+q)$로 두고 $pq=2, p+q=3$을 만족하는 $(p, q)=(1, 2), (2, 1)$에서 $a=2q-p$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "두 일차식의 곱으로 인수분해될 때"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$pq=2$이고 $p+q=3$이므로",
            "evidenceType": "IMPLIED",
            "justification": "전개식의 계수를 비교해 상수항 p, q를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x^2+xy-2y^2+3x+ay+2$"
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
    "points": 4.0,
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
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "실수 $a, b$에 대하여 이차방정식 $x^2-2ax+b=0$은 서로 다른 두 허근을 가지고, 이차방정식 $x^2-2bx+a=0$은 서로 다른 두 실근을 가질 때, 이차방정식 $x^2-2(a+1)x+b^2+2b+2=0$의 근을 판별하면? (4.0점)",
    "choices": [
      "서로 다른 두 실근",
      "중근",
      "실근 또는 허근",
      "서로 다른 두 허근",
      "판별할 수 없다."
    ],
    "answer": "④",
    "solution": "$x^2-2ax+b=0$이 서로 다른 두 허근을 가지므로 $a^2-b<0\\implies b>a^2\\ge 0$\n$x^2-2bx+a=0$이 서로 다른 두 실근을 가지므로 $b^2-a>0\\implies b^2>a$\n(i) $a\\le 0$일 때: $b+1>a^2+1$이고 $a^2+1-|a+1|>0$이므로 $b+1>|a+1|$\n(ii) $0<a<1$일 때: $b^2>a>a^2$이고 $b>0$이므로 $b>a\\implies b+1>a+1>0$\n(iii) $a\\ge 1$일 때: $b>a^2\\ge a\\implies b+1>a+1>0$\n따라서 항상 $(a+1)^2<(b+1)^2$이므로 $x^2-2(a+1)x+b^2+2b+2=0$의 판별식은\n$\\dfrac{D}{4}=(a+1)^2-(b+1)^2-1<0$\n그러므로 서로 다른 두 허근을 갖는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연쇄 판별식 부등식 근 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "범위별 부등식 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 판별식 부등식($a^2<b$, $b^2>a$)으로부터 세 번째 이차방정식의 판별식 부호를 엄밀히 판정한다.",
    "level": "중",
    "primaryMethod": "$b>a^2$과 $b^2>a$를 이용해 모든 실수 $a$에 대해 $b+1>|a+1|$임을 보인 뒤 $\\frac{D}{4}=(a+1)^2-(b+1)^2-1<0$을 확인한다.",
    "decisiveStep": "판별식이 항상 음수이므로 서로 다른 두 허근을 가짐을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$b>a^2$과 $b^2>a$를 이용해 모든 실수 $a$에 대해 $b+1>|a+1|$임을 보인 뒤 $\\frac{D}{4}=(a+1)^2-(b+1)^2-1<0$을 확인한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "허근",
            "src": "solution",
            "quote": "그러므로 서로 다른 두 허근을 갖는다.",
            "evidenceType": "IMPLIED",
            "justification": "판별식이 항상 음수이므로 허근을 가짐을 판정함"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식은",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2ax+b=0$"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 두 허근을 가지고"
          },
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 가질 때"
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
    "content": "실수 $k$에 대하여 이차방정식 $x^2-2kx+2k-5=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha^2+\\beta^2$의 최솟값은? (4.2점)",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2k$, $\\alpha\\beta=2k-5$\n(참고로 $\\dfrac{D}{4}=k^2-2k+5=(k-1)^2+4>0$이므로 항상 서로 다른 두 실근을 갖는다.)\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4k^2-2(2k-5)=4k^2-4k+10=(2k-1)^2+9$\n따라서 $k=\\dfrac{1}{2}$일 때 최솟값은 $9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 이차식 최솟값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$를 포함한 이차방정식의 두 근 제곱합을 $k$의 이차식으로 나타내고 실근 조건을 확인해 최솟값을 구한다.",
    "level": "중",
    "primaryMethod": "$\\alpha^2+\\beta^2=4k^2-4k+10=(2k-1)^2+9$로 변형하고 $k=\\frac{1}{2}$일 때 실근 판별식 $D>0$을 확인한다.",
    "decisiveStep": "$k=\\frac{1}{2}$일 때 최솟값 $9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$\\alpha^2+\\beta^2=4k^2-4k+10=(2k-1)^2+9$로 변형하고 $k=\\frac{1}{2}$일 때 실근 판별식 $D>0$을 확인한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2k$, $\\alpha\\beta=2k-5$",
            "evidenceType": "NAMED"
          },
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4k^2-2(2k-5)=4k^2-4k+10=(2k-1)^2+9$",
            "evidenceType": "IMPLIED",
            "justification": "최솟값을 구하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2kx+2k-5=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$에 대하여"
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
    "points": 4.3,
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
    "content": "이차방정식 $x^2-3x+4=0$의 두 근을 $\\alpha, \\beta$라 할 때, $(\\alpha+1)(\\beta+1)$과 $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$를 두 근으로 하는 이차방정식은 $4x^2+ax+b=0$이다. 이때 상수 $a, b$에 대하여 $a+b$의 값은? (4.3점)",
    "choices": [
      "$-27$",
      "$-25$",
      "$-23$",
      "$-21$",
      "$-19$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=4$\n$(\\alpha+1)(\\beta+1)=\\alpha\\beta+(\\alpha+\\beta)+1=4+3+1=8$\n$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}=\\dfrac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\dfrac{9-8}{4}=\\dfrac{1}{4}$\n두 근의 합은 $8+\\dfrac{1}{4}=\\dfrac{33}{4}$, 곱은 $8\\times\\dfrac{1}{4}=2$이므로\n$4\\left(x^2-\\dfrac{33}{4}x+2\\right)=4x^2-33x+8=0$\n따라서 $a=-33, b=8$이므로 $a+b=-25$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "변형된 두 근의 이차방정식 구성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱 계산 후 방정식 구성만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 새로운 두 근 $(\\alpha+1)(\\beta+1)$과 $\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}$를 구해 이차방정식 계수를 결정한다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=3, \\alpha\\beta=4$에서 두 근 $8, \\frac{1}{4}$을 구해 $4x^2-33x+8=0$을 세운다.",
    "decisiveStep": "$a=-33, b=8$에서 $a+b=-25$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=3, \\alpha\\beta=4$에서 두 근 $8, \\frac{1}{4}$을 구해 $4x^2-33x+8=0$을 세운다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q13",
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=4$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+4=0$의 두 근"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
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
    "content": "이차함수 $y=3x^2-5x+k$의 그래프와 직선 $y=x-2k+6$이 만나지 않도록 하는 자연수 $k$의 최솟값은? (4.4점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$3x^2-5x+k=x-2k+6\\implies 3x^2-6x+3k-6=0\\implies x^2-2x+k-2=0$\n만나지 않으므로 판별식 $D$에 대하여 $\\dfrac{D}{4}=(-1)^2-(k-2)=3-k<0\\implies k>3$\n따라서 자연수 $k$의 최솟값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 위치 관계 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "3",
          "-5",
          "4"
        ],
        "domain": [
          -1,
          3
        ],
        "viewport": [
          -1,
          3,
          -3,
          12
        ],
        "requiredPoints": [
          {
            "id": "V",
            "x": 0.833,
            "y": 1.917
          }
        ],
        "overlays": [
          {
            "kind": "line",
            "coefficients": [
              "1",
              "-2"
            ],
            "label": "y=x-2"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "k=4일 때 포물선 y=3x^2-5x+4는 직선 y=x-2와 만나지 않는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선이 만나지 않을 조건($D<0$)을 풀어 자연수 $k$의 최솟값을 구한다.",
    "level": "중",
    "primaryMethod": "$3x^2-5x+k=x-2k+6$을 정리해 $\\frac{D}{4}=3-k<0$을 푼다.",
    "decisiveStep": "$k>3$에서 자연수 $k$의 최솟값 $4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$3x^2-5x+k=x-2k+6$을 정리해 $\\frac{D}{4}=3-k<0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "자연수 $k$의 최솟값은?"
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
            "quote": "이차함수 $y=3x^2-5x+k$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x-2k+6$이"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 최솟값은?"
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
    "points": 4.5,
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $f(x)$를 $x-2$로 나누었을 때의 몫은 $Q_1(x)$, 나머지는 $5$이고, $x-4$로 나누었을 때의 몫은 $Q_2(x)$, 나머지는 $-3$이다. $Q_1(x)+Q_2(x)$를 $x-3$으로 나누었을 때의 나머지는? (4.5점)",
    "choices": [
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=(x-2)Q_1(x)+5$, $f(x)=(x-4)Q_2(x)-3$\n$x=3$을 대입하면 $f(3)=Q_1(3)+5$이고 $f(3)=-Q_2(3)-3$\n따라서 $Q_1(3)+5=-Q_2(3)-3\\implies Q_1(3)+Q_2(3)=-8$\n그러므로 구하는 나머지는 $-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 몫의 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=3$ 대입 등치만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 다항식 $f(x)$의 두 나눗셈 항등식에 $x=3$을 대입해 $Q_1(3)+Q_2(3)$을 직접 소거해 구한다.",
    "level": "중",
    "primaryMethod": "$f(x)=(x-2)Q_1(x)+5=(x-4)Q_2(x)-3$에 $x=3$을 대입한다.",
    "decisiveStep": "$Q_1(3)+5=-Q_2(3)-3$에서 $Q_1(3)+Q_2(3)=-8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(x)=(x-2)Q_1(x)+5=(x-4)Q_2(x)-3$에 $x=3$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q15",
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
            "quote": "$x=3$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x-3으로 나눈 나머지가 Q1(3)+Q2(3)임을 이용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x-2$로 나누었을 때의 몫은 $Q_1(x)$"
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
    "points": 4.6,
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
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "가로의 길이, 세로의 길이, 높이가 각각 $x, x, y$ ($y>x$)인 정사각기둥 $3$개를 각각의 중앙 부분이 겹치면서 서로 수직으로 만나도록 만든 입체도형이 있다. 이 입체도형의 겉넓이를 $x, y$로 나타낸 것은? (4.6점)",
    "choices": [
      "$6x(y-x)$",
      "$6x(y+x)$",
      "$6x(2y+x)$",
      "$6x(2y-x)$",
      "$12x(y-x)$"
    ],
    "answer": "④",
    "solution": "중앙의 한 모서리 길이가 $x$인 정육면체 부분을 중심으로 $6$개 방향으로 길이 $\\dfrac{y-x}{2}$인 정사각기둥 모양이 뻗어 나와 있다.\n한 방향의 겉넓이는 끝면 $x^2$과 옆면 $4\\cdot x\\cdot\\dfrac{y-x}{2}=2x(y-x)$의 합이므로 $2xy-x^2$이다.\n따라서 전체 겉넓이는 $6(2xy-x^2)=6x(2y-x)$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "가로·세로 x, 높이 y (y>x)인 정사각기둥 3개가 중앙에서 서로 수직으로 교차한 3차원 십자형 입체도형을 등각투영(isometric) 선화로 작도하고 x, y 치수를 표시한다(면 채움 없음)."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "6방향 대칭 면 합산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 수직으로 교차하는 세 정사각기둥으로 이루어진 입체의 겉넓이를 돌기 6개의 면 합으로 계산한다.",
    "level": "상",
    "primaryMethod": "중앙 $x\\times x\\times x$ 정육면체의 6면에서 뻗어나간 길이 $\\frac{y-x}{2}$인 $6$개 돌기의 겉넓이를 합산한다.",
    "decisiveStep": "$6\\{x^2+2x(y-x)\\}=6x(2y-x)$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "중앙 $x\\times x\\times x$ 정육면체의 6면에서 뻗어나간 길이 $\\frac{y-x}{2}$인 $6$개 돌기의 겉넓이를 합산한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "이 입체도형의 겉넓이를 $x, y$로 나타낸 것은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "전체 겉넓이는 $6(2xy-x^2)=6x(2y-x)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "6개 대칭 방향의 면적을 합산해 다항식으로 정리함"
          }
        ],
        "given": [
          {
            "term": "정육면체",
            "src": "solution",
            "quote": "한 모서리 길이가 $x$인 정육면체 부분을 중심으로",
            "evidenceType": "IMPLIED",
            "justification": "중앙 교차 영역을 정육면체로 분해함"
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
    "points": 4.7,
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
    "content": "직육면체에서 한 꼭짓점을 공유하는 세 면의 넓이가 각각 $6, 12, 18$일 때, 이 직육면체의 모든 모서리의 길이의 합은? (4.7점)",
    "choices": [
      "$28$",
      "$32$",
      "$36$",
      "$40$",
      "$44$"
    ],
    "answer": "⑤",
    "solution": "직육면체의 가로, 세로, 높이를 $a, b, c$라 하면 $ab=6, bc=12, ca=18$\n세 식을 곱하면 $(abc)^2=6\\times 12\\times 18=36^2\\implies abc=36$\n따라서 $c=\\dfrac{36}{6}=6$, $a=\\dfrac{36}{12}=3$, $b=\\dfrac{36}{18}=2$\n모든 모서리의 길이의 합은 $4(a+b+c)=4(3+2+6)=44$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직육면체 세 면의 넓이와 모서리 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 식의 곱과 나눗셈만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 꼭짓점을 공유하는 세 면의 넓이 곱으로 부피를 구한 뒤 모든 모서리의 길이 합을 계산한다.",
    "level": "중",
    "primaryMethod": "$ab=6, bc=12, ca=18$을 곱해 $abc=36$을 구하고 각 모서리 $a, b, c$를 구해 $4(a+b+c)$를 계산한다.",
    "decisiveStep": "$a=3, b=2, c=6$으로부터 모든 모서리 길이의 합 $4(3+2+6)=44$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$ab=6, bc=12, ca=18$을 곱해 $abc=36$을 구하고 각 모서리 $a, b, c$를 구해 $4(a+b+c)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "모든 모서리의 길이의 합은?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "세 식을 곱하면 $(abc)^2=6\\times 12\\times 18=36^2\\implies abc=36$",
            "evidenceType": "IMPLIED",
            "justification": "세 넓이 식을 곱하여 abc를 구함"
          }
        ],
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "세 면의 넓이가 각각 $6, 12, 18$일 때"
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
    "points": 4.8,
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
      "수치대입법"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $(x^2-x+1)^4=a_0+a_1x+a_2x^2+\\cdots+a_8x^8$이 성립할 때, 다음 조건을 만족시키는 상수 $p, q, r, s, t$에 대하여 $p+q+r+s+t$의 값은? (단, $a_0, a_1, \\dots, a_8$은 상수이다.) (4.8점)<br>(가) $a_0+a_1+a_2+\\cdots+a_8=p$<br>(나) $a_0-a_1+a_2-\\cdots+a_8=q$<br>(다) $a_0+a_2+a_4+a_6+a_8=r$<br>(라) $a_1+a_3+a_5+a_7=s$<br>(마) $a_8-a_0=t$",
    "choices": [
      "$81$",
      "$83$",
      "$85$",
      "$87$",
      "$89$"
    ],
    "answer": "②",
    "solution": "$x=1$을 대입하면 $p=(1-1+1)^4=1$\n$x=-1$을 대입하면 $q=(1+1+1)^4=81$\n$r=\\dfrac{p+q}{2}=\\dfrac{1+81}{2}=41$, $s=\\dfrac{p-q}{2}=\\dfrac{1-81}{2}=-40$\n최고차항의 계수 $a_8=1$, 상수항 $a_0=1^4=1$이므로 $t=a_8-a_0=0$\n따라서 $p+q+r+s+t=1+81+41-40+0=83$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입 및 계수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 합·차 연산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 $x=1, x=-1$ 대입과 최고차항·상수항 비교를 결합해 다섯 상수의 합을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$p=1, q=81$에서 $r=\\frac{p+q}{2}=41, s=\\frac{p-q}{2}=-40$을 구하고 $a_8=a_0=1$로 $t=0$을 얻는다.",
    "decisiveStep": "$p+q+r+s+t=1+81+41-40+0=83$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$p=1, q=81$에서 $r=\\frac{p+q}{2}=41, s=\\frac{p-q}{2}=-40$을 구하고 $a_8=a_0=1$로 $t=0$을 얻는다."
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
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$p+q+r+s+t$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=1$을 대입하면 $p=(1-1+1)^4=1$",
            "evidenceType": "IMPLIED",
            "justification": "x=1, -1을 대입하여 계수들의 합과 교대합을 구함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 등식"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $p, q, r, s, t$에 대하여"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "직각을 낀 두 변의 길이가 $6, 12$인 직각삼각형을 밑면으로 하고 높이가 $15$인 삼각기둥을 두 번 잘라 밑면이 직사각형인 직육면체를 만들 때, 이 직육면체의 부피의 최댓값은? (단, 잘라낸 직육면체의 높이는 $15$이다.) (4.9점)",
    "choices": [
      "$270$",
      "$300$",
      "$330$",
      "$360$",
      "$390$"
    ],
    "answer": "①",
    "solution": "밑면의 직각삼각형에서 직각을 낀 두 변 위에 두 변이 놓인 직사각형의 가로 길이를 $x$ ($0<x<6$), 세로 길이를 $y$라 하면 닮음에 의하여\n$\\dfrac{6-x}{6}=\\dfrac{y}{12}\\implies y=2(6-x)$\n밑면 직사각형의 넓이 $S=xy=2x(6-x)=-2(x-3)^2+18$이므로 $x=3$일 때 최댓값은 $18$이다.\n따라서 직육면체의 부피의 최댓값은 $18\\times 15=270$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "밑면이 직각변 6, 12인 직각삼각형이고 높이가 15인 삼각기둥 내부에, 밑면의 직각변에 두 변이 붙은 직육면체가 내접한 3차원 겨냥도를 작도한다(면 채움 없음)."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "닮음비와 이차함수 최댓값 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각기둥에서 잘라낸 직육면체 부피를 밑면 직사각형 넓이의 최댓값과 높이의 곱으로 구하는 입체 최대·최소 문항이다.",
    "level": "상",
    "primaryMethod": "밑면 직각삼각형에 내접하는 직사각형 넓이 $S(x)=\\frac{12}{6}x(6-x)$의 최댓값 $18$에 높이 $15$를 곱한다.",
    "decisiveStep": "밑면 넓이 최댓값 $18$과 높이 $15$의 곱 $270$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "밑면 직각삼각형에 내접하는 직사각형 넓이 $S(x)=\\frac{12}{6}x(6-x)$의 최댓값 $18$에 높이 $15$를 곱한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "부피의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$S=xy=2x(6-x)=-2(x-3)^2+18$이므로",
            "evidenceType": "IMPLIED",
            "justification": "밑면 넓이를 완전제곱식으로 변형해 최댓값을 구함"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형을 밑면으로 하고"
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "두 다항식 $P(x)=x^2+2ax+(a-2)^2$, $Q(x)=x^2+2(a+2)x+a^2$ ($a$는 실수)에 대하여 &lt;보기&gt;에서 항상 옳은 것만을 있는 대로 고른 것은? (5.0점)<br>&lt;보기&gt;<br>ㄱ. $P(x)=0$이 서로 다른 두 실근을 가지면 $Q(x)=0$도 서로 다른 두 실근을 갖는다.<br>ㄴ. $P(x)=0$이 중근을 가지면 $Q(x)=0$은 서로 다른 두 실근을 갖는다.<br>ㄷ. $Q(x)=0$이 서로 다른 두 허근을 가지면 $P(x)=0$도 서로 다른 두 허근을 갖는다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$P(x)=0$의 판별식 $\\dfrac{D_P}{4}=a^2-(a-2)^2=4a-4=4(a-1)$\n$Q(x)=0$의 판별식 $\\dfrac{D_Q}{4}=(a+2)^2-a^2=4a+4=4(a+1)$\nㄱ. $D_P>0\\implies a>1\\implies a>-1\\implies D_Q>0$ (참)\nㄴ. $D_P=0\\implies a=1\\implies \\dfrac{D_Q}{4}=8>0$ (참)\nㄷ. $D_Q<0\\implies a<-1\\implies a<1\\implies D_P<0$ (참)\n따라서 항상 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 판별식 비교 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D_P, D_Q$의 일차식 비교만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식 $P(x)=0, Q(x)=0$의 판별식 대소 관계($D_Q>D_P$)로부터 실근·중근·허근 함의 명제를 판별한다.",
    "level": "상",
    "primaryMethod": "$\\frac{D_P}{4}=4(a-1)$, $\\frac{D_Q}{4}=4(a+1)$을 구해 $a$의 범위별 함의 관계를 검증한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄷ 모두 항상 성립함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$\\frac{D_P}{4}=4(a-1)$, $\\frac{D_Q}{4}=4(a+1)$을 구해 $a$의 범위별 함의 관계를 검증한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$P(x)=0$의 판별식 $\\dfrac{D_P}{4}=a^2-(a-2)^2=4a-4=4(a-1)$",
            "evidenceType": "NAMED"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$Q(x)=0$의 판별식 $\\dfrac{D_Q}{4}=(a+2)^2-a^2=4a+4=4(a+1)$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $P(x)=x^2+2ax+(a-2)^2$, $Q(x)=x^2+2(a+2)x+a^2$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 가지면"
          },
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 가지면"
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
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "[단답형 1] $x\\ne 0, x\\ne 1$인 모든 실수 $x$에 대하여 등식<br>$\\dfrac{4x-3}{x(x-1)^2}=\\dfrac{a}{(x-1)^2}+\\dfrac{b}{x-1}+\\dfrac{c}{x}$<br>가 항상 성립할 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값을 구하시오. (4.0점)",
    "choices": [],
    "answer": "$1$",
    "solution": "양변에 $x(x-1)^2$을 곱하면 $4x-3=ax+bx(x-1)+c(x-1)^2$\n$x=0$을 대입하면 $-3=c$, $x=1$을 대입하면 $1=a$\n양변의 $x^2$의 계수를 비교하면 $0=b+c\\implies b=3$\n따라서 $a+b+c=1+3+(-3)=1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 항등식 미정계수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 후 수치대입·계수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리식의 항등식 조건을 통분해 분자 다항식의 계수를 비교하여 $a, b, c$를 구한다.",
    "level": "중",
    "primaryMethod": "양변에 $x(x-1)^2$을 곱해 $4x-3=ax+bx(x-1)+c(x-1)^2$의 계수를 비교한다.",
    "decisiveStep": "$c=-3, b=3, a=1$에서 $a+b+c=1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "양변에 $x(x-1)^2$을 곱해 $4x-3=ax+bx(x-1)+c(x-1)^2$의 계수를 비교한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q21",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b+c$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=0$을 대입하면 $-3=c$, $x=1$을 대입하면 $1=a$",
            "evidenceType": "IMPLIED",
            "justification": "분모가 0이 되던 값을 통분 후 대입해 계수를 구함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "가 항상 성립할 때"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b, c$에 대하여"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "실수부·허수부"
    ],
    "content": "[단답형 2] 복소수 $z=a^2(1-i)+4ai-3(3+i)$가 $0$이 아닌 실수가 되도록 하는 실수 $a$의 값을 $p$, 순허수가 되도록 하는 실수 $a$의 값을 $q$라 할 때, $p+q$의 값을 구하시오. (5.0점)",
    "choices": [],
    "answer": "$-2$",
    "solution": "$z=(a^2-9)-(a^2-4a+3)i=(a-3)(a+3)-(a-1)(a-3)i$\n(i) $z$가 $0$이 아닌 실수이려면 허수부분이 $0$이고 실수부분이 $0$이 아니어야 하므로 $p=1$\n(ii) $z$가 순허수이려면 실수부분이 $0$이고 허수부분이 $0$이 아니어야 하므로 $q=-3$\n따라서 $p+q=1+(-3)=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수·순허수 조건 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분·허수부분 인수분해 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z$가 $0$이 아닌 실수가 될 조건과 순허수가 될 조건을 엄밀히 구분해 $p, q$를 구한다.",
    "level": "중",
    "primaryMethod": "$z=(a^2-9)+(-a^2+4a-3)i$로 정리하고 두 조건에서 $0$이 되는 공통근 $a=3$을 제외한다.",
    "decisiveStep": "$p=1, q=-3$을 구해 $p+q=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z=(a^2-9)+(-a^2+4a-3)i$로 정리하고 두 조건에서 $0$이 되는 공통근 $a=3$을 제외한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q22",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$p+q$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "stem",
            "quote": "순허수가 되도록 하는 실수 $a$의 값을 $q$라 할 때"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a^2(1-i)+4ai-3(3+i)$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 실수가 되도록 하는"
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
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "[단답형 3] 계수가 실수인 두 이차방정식 $x^2-4x-k=0$과 $kx^2+2(k-1)x+k=0$ ($k\\ne 0$) 중에서 적어도 한 방정식이 허근을 가질 때, 실수 $k$의 값의 범위를 구하시오. (5.0점)",
    "choices": [],
    "answer": "$k<-4$ 또는 $k>\\dfrac{1}{2}$",
    "solution": "두 이차방정식이 모두 실근을 갖는 조건은\n(i) $x^2-4x-k=0$에서 $\\dfrac{D_1}{4}=4+k\\ge 0\\implies k\\ge -4$\n(ii) $kx^2+2(k-1)x+k=0$에서 $\\dfrac{D_2}{4}=(k-1)^2-k^2=-2k+1\\ge 0\\implies k\\le\\dfrac{1}{2}$\n따라서 모두 실근을 갖는 범위는 $-4\\le k<0$ 또는 $0<k\\le\\dfrac{1}{2}$이므로,\n적어도 한 방정식이 허근을 갖는 실수 $k$의 값의 범위는 $k<-4$ 또는 $k>\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 적어도 하나의 허근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "여사건 판별식 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식 중 적어도 하나가 허근을 가질 조건을 여사건(모두 실근)의 부정을 통해 구한다.",
    "level": "중",
    "primaryMethod": "두 방정식이 모두 실근을 갖는 범위 $-4\\le k\\le\\frac{1}{2}$ ($k\\ne 0$)을 구한 뒤 여집합을 취한다.",
    "decisiveStep": "$k\\ne 0$ 조건을 포함하여 $k<-4$ 또는 $k>\\frac{1}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "두 방정식이 모두 실근을 갖는 범위 $-4\\le k\\le\\frac{1}{2}$ ($k\\ne 0$)을 구한 뒤 여집합을 취한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q23",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $k$의 값의 범위를 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D_1}{4}=4+k\\ge 0\\implies k\\ge -4$",
            "evidenceType": "IMPLIED",
            "justification": "두 방정식이 모두 실근을 가질 판별식 조건을 구함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "두 이차방정식 $x^2-4x-k=0$과 $kx^2+2(k-1)x+k=0$"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "적어도 한 방정식이 허근을 가질 때"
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
    "points": 6.0,
    "questionType": "단답형",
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
    "content": "[단답형 4] 실수 $a$에 대하여 $\\langle a\\rangle$는 $x$에 대한 이차함수 $y=x^2-2ax+a^2+1$의 그래프와 직선 $y=2x-k$가 서로 다른 두 점에서 만나도록 하는 모든 자연수 $k$의 개수이다. $\\dfrac{\\langle 1\\rangle}{\\langle 2\\rangle}+\\dfrac{\\langle 3\\rangle}{\\langle 4\\rangle}$의 값을 구하시오. (6.0점)",
    "choices": [],
    "answer": "$\\dfrac{22}{21}$",
    "solution": "$x^2-2ax+a^2+1=2x-k\\implies x^2-2(a+1)x+a^2+k+1=0$\n서로 다른 두 점에서 만나므로 판별식 $\\dfrac{D}{4}=(a+1)^2-(a^2+k+1)=2a-k>0\\implies k<2a$\n따라서 $\\langle 1\\rangle=1$ ($k=1$), $\\langle 2\\rangle=3$ ($k=1, 2, 3$), $\\langle 3\\rangle=5$ ($k=1, 2, 3, 4, 5$), $\\langle 4\\rangle=7$ ($k=1, \\dots, 7$)\n그러므로 $\\dfrac{\\langle 1\\rangle}{\\langle 2\\rangle}+\\dfrac{\\langle 3\\rangle}{\\langle 4\\rangle}=\\dfrac{1}{3}+\\dfrac{5}{7}=\\dfrac{22}{21}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 교점 조건 개수 함수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식과 자연수 개수 나열만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점 조건으로부터 자연수 $k$의 개수를 $a$의 함수로 정의한 뒤 분수 합을 계산한다.",
    "level": "상",
    "primaryMethod": "$x^2-2ax+a^2+1=2x-k$의 판별식 $\\frac{D}{4}=2a-k>0$에서 $k<2a$를 만족하는 자연수 개수를 구한다.",
    "decisiveStep": "$\\langle 1\\rangle=1, \\langle 2\\rangle=3, \\langle 3\\rangle=5, \\langle 4\\rangle=7$로부터 $\\frac{1}{3}+\\frac{5}{7}=\\frac{22}{21}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-2ax+a^2+1=2x-k$의 판별식 $\\frac{D}{4}=2a-k>0$에서 $k<2a$를 만족하는 자연수 개수를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_강남여고_1학기_중간_고1_유사2_Q24",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\langle 1\\rangle}{\\langle 2\\rangle}+\\dfrac{\\langle 3\\rangle}{\\langle 4\\rangle}$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(a+1)^2-(a^2+k+1)=2a-k>0\\implies k<2a$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2ax+a^2+1$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x-k$가"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $k$의 개수이다."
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
