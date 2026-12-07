/* 2025학년도 매산고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "25_매산고_1학기_중간_고1_유사3";
window.examDisplayTitle = "25_매산고_1학기_중간_고1_유사3";
window.examMeta = {
  "stem": "25_매산고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/25_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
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
    "points": 3.8,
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
      "고차식 전개"
    ],
    "content": "다항식 $(2x-ky+3z)^2$의 전개식에서 $yz$의 계수가 $-24$일 때, $xy$의 계수는? (단, $k$는 상수) (3.8점)",
    "choices": [
      "$-22$",
      "$-20$",
      "$-18$",
      "$-16$",
      "$-14$"
    ],
    "answer": "④",
    "solution": "$yz$항은 $2(-ky)(3z)=-6kyz$이므로 $-6k=-24\\implies k=4$\n$xy$항은 $2(2x)(-ky)=-4kxy$이므로 $xy$의 계수는 $-4(4)=-16$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 항의 완전제곱 전개 계수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부분 항 계수 추출만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 항의 제곱식에서 $yz$의 계수 조건으로 $k$를 역산한 뒤 $xy$의 계수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$yz$의 계수 $-6k=-24$에서 $k=4$를 구하고 $xy$의 계수 $2(2)(-k)$를 계산한다.",
    "decisiveStep": "$xy$의 계수 $-4(4)=-16$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$yz$의 계수 $-6k=-24$에서 $k=4$를 구하고 $xy$의 계수 $2(2)(-k)$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$xy$의 계수는?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "stem",
            "quote": "전개식에서"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(2x-ky+3z)^2$"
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
    "content": "이차방정식 $2x^2-6x+3=0$의 두 근 $\\alpha, \\beta$에 대하여 $\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}$의 값은? (3.9점)",
    "choices": [
      "$2$",
      "$\\dfrac{7}{3}$",
      "$\\dfrac{8}{3}$",
      "$3$",
      "$\\dfrac{10}{3}$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=\\dfrac{3}{2}$\n$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=\\dfrac{9-3}{\\frac{9}{4}}=\\dfrac{8}{3}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 역수 제곱합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 후 대칭식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계를 이용해 역수 제곱의 합 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}$을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=3, \\alpha\\beta=\\frac{3}{2}$을 통분식 $\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}$에 대입한다.",
    "decisiveStep": "$\\frac{9-3}{9/4}=\\frac{8}{3}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=3, \\alpha\\beta=\\frac{3}{2}$을 통분식 $\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=\\dfrac{3}{2}$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-6x+3=0$의 두 근"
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
    "points": 4.0,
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
      "사칙연산"
    ],
    "content": "$\\left(\\dfrac{1+i}{1-i}\\right)^3-2\\left(\\dfrac{1-i}{1+i}\\right)^2=a+bi$일 때, 실수 $a, b$에 대하여 $a-b$의 값은? (단, $i=\\sqrt{-1}$) (4.0점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{1+i}{1-i}=i$, $\\dfrac{1-i}{1+i}=-i$이므로\n$i^3-2(-i)^2=-i-2(-1)=2-i$\n따라서 $a=2, b=-1$이므로 $a-b=2-(-1)=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 나눗셈과 거듭제곱 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 거듭제곱 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 나눗셈을 $i$와 $-i$로 간단히 한 뒤 거듭제곱 차를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{1+i}{1-i}=i$, $\\frac{1-i}{1+i}=-i$로 바꾼 뒤 $i^3-2(-i)^2$을 계산한다.",
    "decisiveStep": "$2-i$에서 $a=2, b=-1$을 구해 $a-b=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\frac{1+i}{1-i}=i$, $\\frac{1-i}{1+i}=-i$로 바꾼 뒤 $i^3-2(-i)^2$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q03",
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
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$i^3-2(-i)^2=-i-2(-1)=2-i$",
            "evidenceType": "IMPLIED",
            "justification": "분수 복소수를 i와 -i로 단순화한 뒤 거듭제곱함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\left(\\dfrac{1+i}{1-i}\\right)^3-2\\left(\\dfrac{1-i}{1+i}\\right)^2=a+bi$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a, b$에 대하여"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "content": "이차함수 $y=x^2-2ax+2a+3$의 그래프가 $x$축과 한 점에서 만나도록 하는 모든 실수 $a$의 값의 합은? (4.0점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "그래프가 $x$축과 한 점에서 만나므로 이차방정식 $x^2-2ax+2a+3=0$의 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-a)^2-(2a+3)=a^2-2a-3=0$\n$(a-3)(a+1)=0$이므로 $a=3$ 또는 $a=-1$\n따라서 모든 실수 $a$의 값의 합은 $3+(-1)=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 x축 접선 판별식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D=0$ 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 $x$축과 접할 조건($D=0$)을 만족하는 모든 실수 $a$의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=a^2-(2a+3)=0$에서 두 실수 $a$의 합을 구한다.",
    "decisiveStep": "$a^2-2a-3=0$의 두 근의 합 $2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "짝수 판별식 $\\frac{D}{4}=a^2-(2a+3)=0$에서 두 실수 $a$의 합을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합은?"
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
            "quote": "이차함수 $y=x^2-2ax+2a+3$의 그래프"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "$x$축과 한 점에서 만나도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고1_유사3/q04-solution.svg",
    "solutionImageCaption": "서로 다른 두 매개값에서 포물선이 각각 x축에 한 번 닿음"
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
    "content": "다항식 $P(x)=ax^3+x^2-3ax+6$이 $x+2$로 나누어떨어질 때, $P(x)$를 $x-1$로 나누었을 때의 몫을 $Q(x)$라 하자. $Q(2)$의 값은? (단, $a$는 상수) (4.1점)",
    "choices": [
      "$23$",
      "$25$",
      "$27$",
      "$29$",
      "$31$"
    ],
    "answer": "①",
    "solution": "인수정리에 의하여 $P(-2)=-8a+4+6a+6=-2a+10=0\\implies a=5$\n$P(x)=5x^3+x^2-15x+6$을 $x-1$로 조립제법하여 나누면\n$5x^3+x^2-15x+6=(x-1)(5x^2+6x-9)-3$\n따라서 $Q(x)=5x^2+6x-9$이므로 $Q(2)=5(4)+6(2)-9=23$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 조립제법 몫 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 조립제법만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 미정계수 $a$를 결정한 뒤 조립제법으로 $x-1$로 나눈 몫 $Q(x)$의 함숫값 $Q(2)$를 구한다.",
    "level": "중",
    "primaryMethod": "$P(-2)=0$에서 $a=5$를 구하고 조립제법으로 $Q(x)=5x^2+6x-9$를 얻는다.",
    "decisiveStep": "$Q(2)=5(4)+6(2)-9=23$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-2)=0$에서 $a=5$를 구하고 조립제법으로 $Q(x)=5x^2+6x-9$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$Q(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의하여 $P(-2)=-8a+4+6a+6=-2a+10=0\\implies a=5$",
            "evidenceType": "NAMED"
          },
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법하여 나누면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=ax^3+x^2-3ax+6$"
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
    "points": 4.1,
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
      "사칙연산"
    ],
    "content": "$\\sqrt{-9}\\sqrt{-16}-\\dfrac{\\sqrt{-12}}{\\sqrt{3}}+\\dfrac{\\sqrt{-45}}{\\sqrt{-5}}+\\dfrac{\\sqrt{24}}{\\sqrt{-6}}=a+bi$일 때, 실수 $a, b$에 대하여 $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$) (4.1점)",
    "choices": [
      "$93$",
      "$95$",
      "$97$",
      "$99$",
      "$101$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{-9}\\sqrt{-16}=-12$, $-\\dfrac{\\sqrt{-12}}{\\sqrt{3}}=-2i$, $\\dfrac{\\sqrt{-45}}{\\sqrt{-5}}=3$, $\\dfrac{\\sqrt{24}}{\\sqrt{-6}}=-\\sqrt{-4}=-2i$\n따라서 준 식$=-12-2i+3-2i=-9-4i$이므로 $a=-9, b=-4$\n$a^2+b^2=(-9)^2+(-4)^2=97$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 사칙연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 부호 규칙 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근의 곱셈과 나눗셈 부호 판정을 모두 적용해 $a+bi$로 정리한 뒤 $a^2+b^2$을 구한다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{-9}\\sqrt{-16}=-12$, $\\frac{\\sqrt{-12}}{\\sqrt{3}}=2i$, $\\frac{\\sqrt{-45}}{\\sqrt{-5}}=3$, $\\frac{\\sqrt{24}}{\\sqrt{-6}}=-2i$로 계산한다.",
    "decisiveStep": "$-9-4i$에서 $a^2+b^2=81+16=97$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\sqrt{-9}\\sqrt{-16}=-12$, $\\frac{\\sqrt{-12}}{\\sqrt{3}}=2i$, $\\frac{\\sqrt{-45}}{\\sqrt{-5}}=3$, $\\frac{\\sqrt{24}}{\\sqrt{-6}}=-2i$로 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "=a+bi$일 때"
          }
        ],
        "given": [
          {
            "term": "허수",
            "src": "stem",
            "quote": "$\\sqrt{-9}\\sqrt{-16}-\\dfrac{\\sqrt{-12}}{\\sqrt{3}}+\\dfrac{\\sqrt{-45}}{\\sqrt{-5}}+\\dfrac{\\sqrt{24}}{\\sqrt{-6}}=a+bi$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a, b$에 대하여"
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
    "points": 4.2,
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
    "content": "$x$에 대한 이차방정식 $f(x)=0$의 두 근의 합이 $16$일 때, $x$에 대한 이차방정식 $f(3x-7)=0$의 두 근의 합은? (4.2점)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=0$의 두 근을 $\\alpha, \\beta$라 하면 $\\alpha+\\beta=16$이다.\n$f(3x-7)=0$에서 $3x-7=\\alpha$ 또는 $3x-7=\\beta$이므로 두 근은 $x=\\dfrac{\\alpha+7}{3}, \\dfrac{\\beta+7}{3}$이다.\n따라서 두 근의 합은 $\\dfrac{\\alpha+7}{3}+\\dfrac{\\beta+7}{3}=\\dfrac{\\alpha+\\beta+14}{3}=\\dfrac{16+14}{3}=10$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 이차방정식의 두 근의 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 근의 합 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 $f(x)=0$의 두 근의 합으로부터 일차식 대입 방정식 $f(3x-7)=0$의 두 근의 합을 구한다.",
    "level": "중",
    "primaryMethod": "$f(x)=0$의 두 근을 $\\alpha, \\beta$라 두어 $f(3x-7)=0$의 두 근 $\\frac{\\alpha+7}{3}, \\frac{\\beta+7}{3}$을 더한다.",
    "decisiveStep": "$\\frac{\\alpha+\\beta+14}{3}=\\frac{16+14}{3}=10$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$f(x)=0$의 두 근을 $\\alpha, \\beta$라 두어 $f(3x-7)=0$의 두 근 $\\frac{\\alpha+7}{3}, \\frac{\\beta+7}{3}$을 더한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$f(3x-7)=0$의 두 근의 합은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$3x-7=\\alpha$ 또는 $3x-7=\\beta$이므로",
            "evidenceType": "IMPLIED",
            "justification": "f(3x-7)=0의 근을 원래 두 근의 일차식으로 표현함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $f(x)=0$의 두 근의 합이 $16$일 때"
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
    "points": 4.3,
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
    "content": "$0 \\le x \\le 4$에서 이차함수 $f(x)=-x^2+2ax-5$의 최댓값을 $g(a)$라 할 때, $g(-1)+g(2)+g(6)$의 값은? (4.3점)",
    "choices": [
      "$19$",
      "$21$",
      "$23$",
      "$25$",
      "$27$"
    ],
    "answer": "②",
    "solution": "$f(x)=-(x-a)^2+a^2-5$의 축은 $x=a$이다.\n(i) $a=-1$일 때: 구간 $[0, 4]$에서 감소하므로 $g(-1)=f(0)=-5$\n(ii) $a=2$일 때: 축이 $[0, 4]$에 포함되므로 $g(2)=f(2)=2^2-5=-1$\n(iii) $a=6$일 때: 구간 $[0, 4]$에서 증가하므로 $g(6)=f(4)=-16+48-5=27$\n따라서 $g(-1)+g(2)+g(6)=-5+(-1)+27=21$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 축 이차함수 최댓값 합 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "4",
          "-5"
        ],
        "domain": [
          0,
          4
        ],
        "viewport": [
          -1,
          5,
          -7,
          2
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            0,
            4
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 2,
            "y": -1
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "a=2일 때 구간 [0, 4]에서 꼭짓점 x=2의 함숫값 -1이 최댓값이 된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=a$의 위치가 구간 $[0, 4]$의 왼쪽, 내부, 오른쪽에 각각 놓일 때의 최댓값 $g(-1), g(2), g(6)$을 합산한다.",
    "level": "중",
    "primaryMethod": "$f(x)=-(x-a)^2+a^2-5$의 축 $x=a$를 구간 $[0, 4]$와 비교해 $g(-1)=f(0)$, $g(2)=f(2)$, $g(6)=f(4)$를 구한다.",
    "decisiveStep": "$-5+(-1)+27=21$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=-(x-a)^2+a^2-5$의 축 $x=a$를 구간 $[0, 4]$와 비교해 $g(-1)=f(0)$, $g(2)=f(2)$, $g(6)=f(4)$를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$g(-1)+g(2)+g(6)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=-(x-a)^2+a^2-5$의 축은 $x=a$이다.",
            "evidenceType": "IMPLIED",
            "justification": "축의 위치를 구간 [0, 4]와 비교하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-x^2+2ax-5$의 최댓값을 $g(a)$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$0 \\le x \\le 4$에서"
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
    "points": 4.4,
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
    "content": "인수분해를 이용하여 $\\dfrac{700\\times 690+21}{561}$의 값을 구하면? (4.4점)",
    "choices": [
      "$861$",
      "$871$",
      "$881$",
      "$891$",
      "$901$"
    ],
    "answer": "①",
    "solution": "$x=700$이라 하면 분자는 $x(x-10)+21=x^2-10x+21=(x-3)(x-7)=697\\times 693$\n$697=17\\times 41$, $693=33\\times 21$이고 분모 $561=17\\times 33$이므로\n$\\dfrac{697\\times 693}{561}=\\dfrac{(17\\times 41)\\times(33\\times 21)}{17\\times 33}=41\\times 21=861$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해를 이용한 수의 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 인수분해와 약분만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수의 곱과 합을 문자 치환 후 이차식 인수분해로 두 수의 곱으로 바꾸어 분모와 약분하는 문항이다.",
    "level": "중",
    "primaryMethod": "$700=x$로 두어 $x(x-10)+21=(x-3)(x-7)=697\\times 693$으로 인수분해한 뒤 $561=17\\times 33$과 약분한다.",
    "decisiveStep": "$41\\times 21=861$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$700=x$로 두어 $x(x-10)+21=(x-3)(x-7)=697\\times 693$으로 인수분해한 뒤 $561=17\\times 33$과 약분한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해를 이용하여"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "분모 $561=17\\times 33$이므로",
            "evidenceType": "IMPLIED",
            "justification": "분자와 분모의 공통 소인수를 약분함"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "이차함수 $y=x^2-6x$의 그래프와 직선 $y=-2x+k$가 서로 다른 두 점에서 만날 때, 두 교점의 $x$좌표의 차의 제곱을 $f(k)$, 곱을 $g(k)$라 하자. $\\{g(k)\\}^2=f(0)\\times f(12)$를 만족시키는 양수 $k$의 값은? (4.5점)",
    "choices": [
      "$16$",
      "$20$",
      "$24$",
      "$28$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "$x^2-6x=-2x+k\\implies x^2-4x-k=0$ ($\n\\dfrac{D}{4}=4+k>0\\implies k>-4$)\n두 근의 합이 $4$, 곱이 $g(k)=-k$이므로 두 근의 차의 제곱은 $f(k)=4^2-4(-k)=4k+16$\n$f(0)=16$, $f(12)=48+16=64$이므로\n$\\{g(k)\\}^2=k^2=16\\times 64=1024$\n$k>0$이므로 $k=32$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선 교점의 근과 계수 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차의 제곱 공식과 일차식 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점의 차의 제곱 $f(k)$와 곱 $g(k)$를 $k$의 식으로 나타내고 방정식을 풀어 양수 $k$를 구한다.",
    "level": "중",
    "primaryMethod": "$x^2-4x-k=0$에서 $f(k)=16+4k$, $g(k)=-k$를 구해 $k^2=16\\times 64$를 푼다.",
    "decisiveStep": "$k^2=1024$에서 양수 $k=32$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-4x-k=0$에서 $f(k)=16+4k$, $g(k)=-k$를 구해 $k^2=16\\times 64$를 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "두 근의 합이 $4$, 곱이 $g(k)=-k$이므로",
            "evidenceType": "IMPLIED",
            "justification": "연립 이차방정식의 두 근의 합과 곱을 이용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6x$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=-2x+k$가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점에서 만날 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고1_유사3/q10-solution.svg",
    "solutionImageCaption": "k=32에서 두 교점의 x좌표와 그 가로 간격"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "윗면이 개방된 원통형 용기에 높이가 $h$인 지점까지 물이 채워져 있다. 구멍의 높이를 $a$, 구멍으로부터 물이 바닥에 떨어지는 지점까지의 수평거리를 $b$라 하면 $b^2=4a(h-a)$ ($0<a<h$)가 성립한다. $h=12$일 때, 수평거리 $b$의 최댓값과 그때의 구멍의 높이 $a$의 값의 합은? (단, $b>0$) (4.6점)",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$h=12$일 때 $b^2=4a(12-a)=-4(a-6)^2+144$\n$0<a<12$이므로 $a=6$일 때 $b^2$의 최댓값은 $144$, 즉 $b$의 최댓값은 $12$이다.\n따라서 구하는 합은 $12+6=18$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식 관계가 명시된 실생활 이차함수 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 이차관계식 $b^2=4a(h-a)$에서 $b$의 최댓값과 그때의 구멍 높이 $a$를 함께 구해 합산한다.",
    "level": "중",
    "primaryMethod": "$b^2=-4(a-6)^2+144$로부터 $a=6$일 때 $b$의 최댓값 $12$를 구한다.",
    "decisiveStep": "$a+b=6+12=18$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$b^2=-4(a-6)^2+144$로부터 $a=6$일 때 $b$의 최댓값 $12$를 구한다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "수평거리 $b$의 최댓값과 그때의 구멍의 높이 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$b^2=4a(12-a)=-4(a-6)^2+144$",
            "evidenceType": "IMPLIED",
            "justification": "최댓값을 구하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "$b^2=4a(h-a)$ ($0<a<h$)가 성립한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/25_매산고_1학기_중간_고1_유사3/q11-problem.svg",
    "imageAlt": "윗면을 닫지 않은 원통형 용기를 옆에서 본 모식도이다. 수면 높이는 12이고 옆면 구멍의 지면으로부터 높이는 a, 구멍 아래 지면에서 낙하지점까지의 수평거리는 b이다. a와 b의 길이는 예시 배치이며 실제 최적 높이와 수평거리는 표시하지 않는다.",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고1_유사3/q11-solution.svg",
    "solutionImageCaption": "구멍 높이 a에 대한 수평거리 제곱의 최댓값"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "이차함수 $f(x)=-x^2+ax+b$가 다음 조건을 만족시킬 때, $a \\le x \\le b$에서 함수 $f(x)$의 최댓값과 최솟값의 차는? (단, $a, b$는 상수이다.) (4.7점)<br>(가) $f(-1)=f(5)$<br>(나) 함수 $f(x)$의 최댓값은 $9$이다.",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 축의 방정식은 $x=\\dfrac{-1+5}{2}=2$이므로 $\\dfrac{a}{2}=2\\implies a=4$\n조건 (나)에서 $f(2)=-4+8+b=9\\implies b=5$\n따라서 $f(x)=-x^2+4x+5$이고, 구간 $[4, 5]$는 축 $x=2$의 오른쪽에 있으므로 감소한다.\n최댓값은 $f(4)=-16+16+5=5$, 최솟값은 $f(5)=-25+20+5=0$\n그러므로 최댓값과 최솟값의 차는 $5-0=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 대칭성과 구간 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "4",
          "5"
        ],
        "domain": [
          4,
          5
        ],
        "viewport": [
          1,
          6,
          -2,
          11
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            4,
            5
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 2,
            "y": 9
          },
          {
            "id": "A",
            "x": 4,
            "y": 5
          },
          {
            "id": "B",
            "x": 5,
            "y": 0
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "a=4, b=5일 때 구간 [4, 5]에서 최댓값 f(4)=5, 최솟값 f(5)=0을 갖는다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 조건 $f(-1)=f(5)$와 전체 최댓값 $9$로부터 이차함수를 결정한 뒤 구간 $[a, b]$에서의 최댓값·최솟값 차를 구한다.",
    "level": "상",
    "primaryMethod": "축 $x=2$에서 $a=4$, $f(2)=9$에서 $b=5$를 구해 $[4, 5]$에서의 $f(4)-f(5)$를 계산한다.",
    "decisiveStep": "$f(4)=5$, $f(5)=0$으로부터 차 $5-0=5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "축 $x=2$에서 $a=4$, $f(2)=9$에서 $b=5$를 구해 $[4, 5]$에서의 $f(4)-f(5)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차는?"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차는?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-x^2+ax+b$"
          }
        ],
        "given": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(-1)=f(5)$"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$a \\le x \\le b$에서"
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
    "points": 4.7,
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
    "content": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 $z+\\overline{z}=1$, $z\\overline{z}=1$이 성립할 때, $z+z^2+\\cdots+z^{2026}+z^{2027}$의 값은? (4.7점)",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "④",
    "solution": "$z, \\overline{z}$는 이차방정식 $t^2-t+1=0$의 두 근이므로 $z^2-z+1=0$, 즉 $z^3=-1, z^6=1$이다.\n따라서 연속한 $6$개 항의 합 $z+z^2+z^3+z^4+z^5+z^6=(z+z^2+z^3)(1+z^3)=0$이다.\n$2027=6\\times 337+5$이므로 구하는 합은\n$z+z^2+z^3+z^4+z^5=-z^6=-1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 6주기성 고차 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "6주기 합 소거 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z+\\overline{z}=1, z\\overline{z}=1$로부터 $z$가 $z^3=-1, z^6=1$의 $6$주기성을 가짐을 이끌어내어 $2027$항 합을 구한다.",
    "level": "상",
    "primaryMethod": "$z^2-z+1=0$에서 $z^3=-1$과 연속 $6$항의 합 $0$을 도출해 $2027=6\\times 337+5$를 적용한다.",
    "decisiveStep": "$z+z^2+z^3+z^4+z^5=-z^6=-1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$z^2-z+1=0$에서 $z^3=-1$과 연속 $6$항의 합 $0$을 도출해 $2027=6\\times 337+5$를 적용한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$z+z^2+\\cdots+z^{2026}+z^{2027}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "연속한 $6$개 항의 합 $z+z^2+z^3+z^4+z^5+z^6=(z+z^2+z^3)(1+z^3)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "z^6=1의 6주기성을 이용해 6항씩 소거함"
          }
        ],
        "given": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여"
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
    "points": 4.8,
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "인수 판정"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $p(x)$가 최고차항의 계수가 $1$인 서로 다른 두 이차다항식 $A(x), B(x)$로 나누어떨어진다. $A(x)+B(x)$가 $(x-2)^2$으로 나누어떨어지고 $A(-1)=0$일 때, $p(3)$의 값은? (4.8점)",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "삼차다항식 $p(x)$가 서로 다른 두 이차다항식 $A(x), B(x)$로 나누어떨어지므로\n$p(x)=(x-k)(x-\\alpha)(x-\\beta)$, $A(x)=(x-k)(x-\\alpha)$, $B(x)=(x-k)(x-\\beta)$ ($\\alpha\\ne\\beta$)라 할 수 있다.\n$A(x)+B(x)=(x-k)(2x-\\alpha-\\beta)$가 $(x-2)^2$으로 나누어떨어지므로 $k=2$이고 $\\alpha+\\beta=4$이다.\n$A(-1)=0$이고 $-1\\ne 2$이므로 $\\alpha=-1$, 따라서 $\\beta=5$이다.\n그러므로 $p(x)=(x-2)(x+1)(x-5)$이고 $p(3)=(3-2)(3+1)(3-5)=-8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식과 이차 약수의 공약수 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통 일차인수 설정과 인수정리만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식 $p(x)$의 서로 다른 두 이차 약수 $A(x), B(x)$의 공통인수를 $A(x)+B(x)$ 조건으로 추론하는 문항이다.",
    "level": "상",
    "primaryMethod": "$A(x)=(x-k)(x-\\alpha), B(x)=(x-k)(x-\\beta)$로 두고 $(x-k)(2x-\\alpha-\\beta)$가 $(x-2)^2$으로 나누어떨어짐을 이용한다.",
    "decisiveStep": "$k=2, \\alpha=-1, \\beta=5$로부터 $p(x)=(x-2)(x+1)(x-5)$를 구해 $p(3)=-8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$A(x)=(x-k)(x-\\alpha), B(x)=(x-k)(x-\\beta)$로 두고 $(x-k)(2x-\\alpha-\\beta)$가 $(x-2)^2$으로 나누어떨어짐을 이용한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$p(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$A(x)+B(x)=(x-k)(2x-\\alpha-\\beta)$가 $(x-2)^2$으로 나누어떨어지므로",
            "evidenceType": "IMPLIED",
            "justification": "두 이차 약수의 공통인수와 합 인수를 이용해 k와 근의 합을 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 삼차다항식 $p(x)$가"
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
    "points": 4.9,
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
    "content": "두 실수 $a, b$ ($b>0$)에 대하여 함수<br>$f(x)=\\begin{cases} x^2+ax+b & (x\\le 0) \\\\ -x^2+ax-b & (x>0) \\end{cases}$<br>가 다음 조건을 만족시킬 때, $a+b$의 값은? (4.9점)<br>(가) $x$에 대한 방정식 $f(x)=x+t$의 서로 다른 실근의 개수가 $3$이 되도록 하는 실수 $t$의 개수는 $1$이다.<br>(나) (가)의 방정식의 서로 다른 실근의 합은 $-2$이다.",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$d=a-1$이라 놓고 $F(x)=f(x)-x$라 하자. $d\\le0$이면 각 반직선에서 $F$가 단조여서 $F(x)=t$는 최대 두 근을 갖는다. 따라서 $d>0$이다.\n$x\\ne0$에서 $F(-x)=-F(x)$이고 $F(0)=b$이다. 따라서 $t\\ne\\pm b$이면 $t$와 $-t$에서 실근의 개수가 같고, 특히 $t=0$이면 근이 짝을 이룬다. 세 근을 주는 $t$가 하나뿐이므로 그 값은 $b$ 또는 $-b$이다.\n$t=-b$일 때 오른쪽의 양의 근은 $x=d$이다. 세 근이라면 왼쪽 이차방정식의 두 근도 모두 있어 그 합이 $-d$이므로 세 근의 합은 $0$이다. 조건 (나)와 달라 $t=-b$는 제외된다.\n$t=b$이면 왼쪽에 $x=0,-d$의 두 근이 있다. 오른쪽에서 양의 근을 정확히 하나 갖으려면 $x^2-dx+2b=0$이 중근을 가져야 하므로 $d^2=8b$, 양의 근은 $d/2$이다. 세 근의 합 $-d/2=-2$에서 $d=4$, 따라서 $a=5$, $b=2$이다.\n이때 $t<-b$와 $t>b$에는 각각 한 근, $-b<t<b$에는 네 근, $t=-b$에는 두 근, $t=b$에는 세 근이 있으므로 조건 (가)도 성립한다. 따라서 $a+b=7$이다.",
    "questionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "pieces": [
          {
            "domain": [
              -5,
              0
            ],
            "coefficients": [
              "1",
              "5",
              "2"
            ]
          },
          {
            "domain": [
              0,
              5
            ],
            "coefficients": [
              "-1",
              "5",
              "-2"
            ]
          }
        ],
        "viewport": [
          -5,
          5,
          -6,
          8
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 0,
            "y": 2
          },
          {
            "id": "B",
            "x": 0,
            "y": -2
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간별 불연속 이차함수 y=f(x)의 그래프"
    },
    "solutionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "pieces": [
          {
            "domain": [
              -5,
              0
            ],
            "coefficients": [
              "1",
              "5",
              "2"
            ]
          },
          {
            "domain": [
              0,
              5
            ],
            "coefficients": [
              "-1",
              "5",
              "-2"
            ]
          }
        ],
        "viewport": [
          -5,
          5,
          -6,
          8
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 0,
            "y": 2
          },
          {
            "id": "B",
            "x": -4,
            "y": -2
          },
          {
            "id": "T",
            "x": 2,
            "y": 4
          }
        ],
        "overlays": [
          {
            "kind": "line",
            "coefficients": [
              "1",
              "2"
            ],
            "label": "y=x+2"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "a=5, b=2, t=2일 때 직선 y=x+2와 서로 다른 세 점 (-4,-2), (0,2), (2,4)에서 만난다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "불연속 구간별 이차함수 $f(x)$와 직선 $y=x+t$의 실근 개수가 $3$이 되는 $t$가 유일할 조건을 양쪽 접선과 경계값으로 결정한다.",
    "level": "상",
    "primaryMethod": "양쪽 포물선의 접선 절편 $t_1=b-\\frac{(a-1)^2}{4}$, $t_2=\\frac{(a-1)^2}{4}-b$에서 $t_2=b$일 때만 $t=b$가 유일해짐을 밝힌다.",
    "decisiveStep": "세 실근의 합 $-\\frac{a-1}{2}=-2$에서 $a=5, b=2$를 구해 $a+b=7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "양쪽 포물선의 접선 절편 $t_1=b-\\frac{(a-1)^2}{4}$, $t_2=\\frac{(a-1)^2}{4}-b$에서 $t_2=b$일 때만 $t=b$가 유일해짐을 밝힌다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q15",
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
            "term": "판별식",
            "src": "solution",
            "quote": "접선 절편은 $t_1=b-\\dfrac{(a-1)^2}{4}$이고",
            "evidenceType": "IMPLIED",
            "justification": "양쪽 이차함수와 직선의 접선 조건을 판별식으로 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "$f(x)=\\begin{cases} x^2+ax+b & (x\\le 0) \\\\ -x^2+ax-b & (x>0) \\end{cases}$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수가 $3$이 되도록"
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
    "points": 5.0,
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "[단답형 1] 다항식 $P(x)=x^3-2x^2+5x+3$을 $x^2-4x+3$으로 나누었을 때의 나머지를 $R(x)$라 하자. $R(4)$의 값을 구하시오. (5.0점)",
    "choices": [],
    "answer": "$37$",
    "solution": "$x^2-4x+3=(x-1)(x-3)$이므로 나머지 $R(x)=ax+b$에 대하여\n$R(1)=P(1)=1-2+5+3=7\\implies a+b=7$\n$R(3)=P(3)=27-18+15+3=27\\implies 3a+b=27$\n두 식을 빼면 $2a=20\\implies a=10, b=-3$\n따라서 $R(x)=10x-3$이므로 $R(4)=40-3=37$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식으로 나눈 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 근 대입 연립만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 인수분해되는 이차식으로 나눈 나머지를 나머지정리 연립방정식으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$R(x)=ax+b$로 두고 $x=1, 3$을 대입해 $a, b$를 구한다.",
    "decisiveStep": "$R(x)=10x-3$을 구해 $R(4)=37$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$R(x)=ax+b$로 두고 $x=1, 3$을 대입해 $a, b$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q16",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(4)$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$R(1)=P(1)=1-2+5+3=7\\implies a+b=7$",
            "evidenceType": "IMPLIED",
            "justification": "인수 x-1, x-3의 근을 대입해 R(x)를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3-2x^2+5x+3$"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고1_유사3/q16-solution.svg",
    "solutionImageCaption": "나머지 일차식은 두 입력에서 원래 함수와 값이 같음"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "content": "[단답형 2] 이차방정식 $x^2+2ax+b=0$은 중근을 갖고, 이차방정식 $x^2+10x+b=0$은 서로 다른 두 실근을 갖도록 하는 두 자연수 $a, b$의 순서쌍의 개수를 $m$, 가능한 $b$의 값의 총합을 $n$이라 할 때, $m+n$의 값을 구하시오. (5.0점)",
    "choices": [],
    "answer": "$34$",
    "solution": "$x^2+2ax+b=0$이 중근을 가지므로 $\\dfrac{D_1}{4}=a^2-b=0\\implies b=a^2$\n$x^2+10x+b=0$이 서로 다른 두 실근을 가지므로 $\\dfrac{D_2}{4}=25-b>0\\implies b<25$\n$a, b$는 자연수이고 $a^2<25$이므로 $a\\in\\{1, 2, 3, 4\\}$\n따라서 순서쌍 $(a, b)$는 $(1, 1), (2, 4), (3, 9), (4, 16)$의 $m=4$개이고,\n$n=1+4+9+16=30$이므로 $m+n=4+30=34$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 판별식 자연수 해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 연립과 자연수 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건과 서로 다른 두 실근 조건을 동시에 만족하는 자연수 순서쌍 $(a, b)$를 모두 찾아 개수와 합을 구한다.",
    "level": "중",
    "primaryMethod": "$b=a^2$과 $b<25$를 만족하는 자연수 $a=1, 2, 3, 4$를 구한다.",
    "decisiveStep": "$m=4$, $n=1+4+9+16=30$으로부터 $m+n=34$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$b=a^2$과 $b<25$를 만족하는 자연수 $a=1, 2, 3, 4$를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q17",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$m+n$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D_1}{4}=a^2-b=0\\implies b=a^2$",
            "evidenceType": "IMPLIED",
            "justification": "두 방정식의 판별식 조건을 연립함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+2ax+b=0$은 중근을 갖고"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자연수 $a, b$의 순서쌍"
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
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "[단답형 3] 양수 $m$에 대하여 이차함수 $y=-x^2+m$의 그래프와 직선 $y=2x$가 서로 다른 두 점 $A, B$에서 만난다. 두 점 $A, B$에서 $x$축에 내린 수선의 발을 각각 $C, D$라 하자. 삼각형 $AOC$와 삼각형 $BOD$의 넓이의 합이 $10$일 때, 상수 $m$의 값을 구하시오. (단, $O$는 원점이다.) (5.0점)",
    "choices": [],
    "answer": "$3$",
    "solution": "$-x^2+m=2x\\implies x^2+2x-m=0$의 두 실근을 $\\alpha, \\beta$라 하면 $\\alpha+\\beta=-2, \\alpha\\beta=-m$\n두 점 $A, B$의 좌표는 $(\\alpha, 2\\alpha), (\\beta, 2\\beta)$이므로\n$\\triangle AOC+\\triangle BOD=\\dfrac{1}{2}|\\alpha|\\cdot|2\\alpha|+\\dfrac{1}{2}|\\beta|\\cdot|2\\beta|=\\alpha^2+\\beta^2$\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(-2)^2-2(-m)=4+2m=10\\implies m=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선 교점 삼각형 넓이 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "0",
          "3"
        ],
        "domain": [
          -4,
          2
        ],
        "viewport": [
          -4,
          3,
          -7,
          4
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": -3,
            "y": -6
          },
          {
            "id": "B",
            "x": 1,
            "y": 2
          }
        ],
        "overlays": [
          {
            "kind": "line",
            "coefficients": [
              "2",
              "0"
            ],
            "label": "y=2x"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "m=3일 때 교점은 (-3, -6)과 (1, 2)이며 두 삼각형 넓이 합은 9+1=10이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 원점을 지나는 직선의 교점이 만드는 두 직각삼각형 넓이 합을 근과 계수의 관계로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "교점의 $x$좌표 $\\alpha, \\beta$에 대해 두 삼각형 넓이의 합이 $\\alpha^2+\\beta^2$임을 보이고 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$4+2m=10$에서 $m=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "교점의 $x$좌표 $\\alpha, \\beta$에 대해 두 삼각형 넓이의 합이 $\\alpha^2+\\beta^2$임을 보이고 근과 계수의 관계를 적용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q18",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $m$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(-2)^2-2(-m)=4+2m=10\\implies m=3$",
            "evidenceType": "IMPLIED",
            "justification": "두 교점 x좌표의 제곱합을 근과 계수의 관계로 계산함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+m$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x$가"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $m$에 대하여"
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "[서술형 1] 서로 다른 두 복소수 $\\alpha, \\beta$가 다음 조건을 만족시킨다.<br>(가) $\\alpha^2+\\beta^2-\\alpha-\\beta+2=0$<br>(나) $2$ 이상의 모든 자연수 $n$에 대하여 $\\alpha^{n+1}+\\beta^{n+1}-\\alpha^n-\\beta^n+\\alpha^{n-1}+\\beta^{n-1}=0$<br>이때 $\\alpha, \\beta$의 값과 $(\\alpha+\\alpha^2+\\cdots+\\alpha^{2025})+(\\beta+\\beta^2+\\cdots+\\beta^{2025})$의 값을 구하는 과정을 서술하시오. (10.0점)",
    "choices": [],
    "answer": "$\\alpha, \\beta=\\dfrac{1\\pm\\sqrt{3}i}{2}$, 값 $-2$",
    "solution": "$A=\\alpha^2-\\alpha+1$, $B=\\beta^2-\\beta+1$이라 하면 조건 (가)에서 $A+B=0$이고, 조건 (나)에 $n=2, 3$을 대입하면\n$\\alpha A+\\beta B=0$, $\\alpha^2 A+\\beta^2 B=0$\n만약 $\\alpha=0$이면 $A=1$, $\\beta B=0$에서 $B=0$이 되어 $A+B=1\\ne 0$ (모순). 같은 이유로 $\\beta\\ne 0$이다.\n$\\alpha(\\alpha A+\\beta B)-(\\alpha^2 A+\\beta^2 B)=\\beta(\\alpha-\\beta)B=0$이고 $\\alpha\\ne\\beta, \\beta\\ne 0$이므로 $B=0, A=0$이다.\n따라서 $\\alpha, \\beta$는 $x^2-x+1=0$의 두 근 $\\dfrac{1\\pm\\sqrt{3}i}{2}$이다.\n이때 $\\alpha^3=\\beta^3=-1, \\alpha^6=\\beta^6=1$이므로 연속한 $6$개 항의 합은 $0$이고, $2025=6\\times 337+3$이므로\n구하는 합은 $(\\alpha+\\beta)+(\\alpha^2+\\beta^2)+(\\alpha^3+\\beta^3)=1+(-1)+(-2)=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 점화식과 주기성 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립 소거와 6주기 합 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점화식 형태의 복소수 조건식에서 $\\alpha, \\beta$가 $x^2-x+1=0$의 두 근임을 연립으로 증명하고 $2025$항의 합을 구한다.",
    "level": "상",
    "primaryMethod": "$A=\\alpha^2-\\alpha+1, B=\\beta^2-\\beta+1$로 치환하여 $n=2, 3$의 식으로부터 $A=B=0$을 도출한다.",
    "decisiveStep": "$\\alpha, \\beta=\\frac{1\\pm\\sqrt{3}i}{2}$를 구하고 $2025=6\\times 337+3$으로 합 $-2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$A=\\alpha^2-\\alpha+1, B=\\beta^2-\\beta+1$로 치환하여 $n=2, 3$의 식으로부터 $A=B=0$을 도출한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\alpha, \\beta$의 값과"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$\\alpha^3=\\beta^3=-1, \\alpha^6=\\beta^6=1$이므로 연속한 $6$개 항의 합은 $0$이고",
            "evidenceType": "IMPLIED",
            "justification": "6주기성을 이용해 2025항의 합을 3항의 합으로 축약함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "서로 다른 두 복소수 $\\alpha, \\beta$가"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$2$ 이상의 모든 자연수 $n$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산고_1학기_중간_고1_유사3/q19-solution.svg",
    "solutionImageCaption": "여섯 점이 원을 돌며 서로 반대편의 항끼리 소거"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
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
    "content": "[서술형 2] 이차함수 $y=ax^2+bx+c$의 그래프와 직선 $y=6mx-3m^2+2m$이 실수 $m$의 값에 관계없이 항상 접할 때, 상수 $a, b, c$의 값을 구하는 과정을 서술하시오. (10.0점)",
    "choices": [],
    "answer": "$a=3, b=2, c=\\dfrac{1}{3}$",
    "solution": "$ax^2+bx+c=6mx-3m^2+2m\\implies ax^2+(b-6m)x+c+3m^2-2m=0$\n항상 접하므로 판별식 $D=(b-6m)^2-4a(c+3m^2-2m)=0$\n$m$에 대하여 내림차순으로 정리하면\n$(36-12a)m^2+(8a-12b)m+(b^2-4ac)=0$\n이 등식이 실수 $m$의 값에 관계없이 성립해야 하므로\n$36-12a=0\\implies a=3$\n$8a-12b=0\\implies 24-12b=0\\implies b=2$\n$b^2-4ac=0\\implies 4-12c=0\\implies c=\\dfrac{1}{3}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 직선과 포물선의 접선 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식의 $m$ 내림차순 항등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 매개변수 직선의 접선 조건($D=0$)이 모든 실수 $m$에 대한 항등식이 되도록 계수를 결정한다.",
    "level": "상",
    "primaryMethod": "$ax^2+(b-6m)x+(c+3m^2-2m)=0$의 판별식 $D=0$을 $m$에 대해 정리해 각 계수를 $0$으로 둔다.",
    "decisiveStep": "$36-12a=0, 8a-12b=0, b^2-4ac=0$에서 $a=3, b=2, c=\\frac{1}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$ax^2+(b-6m)x+(c+3m^2-2m)=0$의 판별식 $D=0$을 $m$에 대해 정리해 각 계수를 $0$으로 둔다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_매산고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b, c$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(b-6m)^2-4a(c+3m^2-2m)=0$",
            "evidenceType": "NAMED"
          },
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $m$의 값에 관계없이 성립해야 하므로",
            "evidenceType": "IMPLIED",
            "justification": "m에 대한 항등식 계수 비교를 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=ax^2+bx+c$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=6mx-3m^2+2m$"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "항상 접할 때"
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
