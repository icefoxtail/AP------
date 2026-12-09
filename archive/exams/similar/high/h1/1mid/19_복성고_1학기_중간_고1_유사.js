/* 2019학년도 복성고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "19_복성고_1학기_중간_고1_유사2";
window.examDisplayTitle = "19_복성고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "19_복성고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/19_복성고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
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
    "points": 3.1,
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
      "나머지정리",
      "나머지"
    ],
    "content": "$35^{1001}$을 $36$으로 나누었을 때의 나머지를 구하면? [3.1점]",
    "choices": [
      "$35$",
      "$34$",
      "$17$",
      "$5$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$x=35$라 하면 $36=x+1$이다. 다항식 $x^{1001}$을 $x+1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 하면\n$$x^{1001}=(x+1)Q(x)+R$$\n양변에 $x=-1$을 대입하면 $R=(-1)^{1001}=-1$이다.\n따라서 $x=35$를 대입하면\n$$35^{1001}=36Q(35)-1=36\\{Q(35)-1\\}+35$$\n나머지는 $0$ 이상 $36$ 미만의 정수여야 하므로 구하는 나머지는 $35$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수의 거듭제곱 나눗셈을 다항식 나머지정리로 치환하여 음수 나머지를 양수로 보정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 치환과 나머지정리 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 나머지 $-1$을 제수 $36$으로 보정해 $35$를 얻어야 하는 문항이다.",
    "level": "하",
    "primaryMethod": "$35=x$로 치환해 $x^{1001}$을 $x+1$로 나눈 나머지 $-1$을 구한 뒤, $36-1=35$로 보정한다.",
    "decisiveStep": "나머지정리에서 나온 $-1$은 자연수 나눗셈의 나머지가 될 수 없으므로 제수 $36$을 더해 $35$로 고친다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-009(DIRECT_ACTIVE): 나머지정리를 이용한 큰 수 거듭제곱 음수 나머지 보정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지를 구하면?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "다항식 $x^{1001}$을 $x+1$로 나누었을 때의",
            "evidenceType": "IMPLIED",
            "justification": "정수 나눗셈을 다항식 나머지정리로 치환해 품"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "35^{1001}"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "35=x로 치환해 나머지정리로 -1을 구하고 36을 더해 양수 나머지로 보정함"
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
    "points": 3.2,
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
    "content": "$\\dfrac{2021^3+1}{2021\\times 2020+1}$을 계산하면? [3.2점]",
    "choices": [
      "$2019$",
      "$2020$",
      "$2021$",
      "$2022$",
      "$2023$"
    ],
    "answer": "④",
    "solution": "$x=2021$이라 하면 $2020=x-1$이므로\n$$\\dfrac{x^3+1}{x(x-1)+1}=\\dfrac{(x+1)(x^2-x+1)}{x^2-x+1}=x+1$$\n따라서 구하는 값은 $2021+1=2022$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "큰 수의 세제곱 합 분수식을 문자로 치환한 뒤 인수분해와 약분으로 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 세제곱의 합 인수분해 약분만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 차 공식을 세제곱의 합 공식 구조로 전환한 수의 계산 문항이다.",
    "level": "하",
    "primaryMethod": "$2021=x$로 치환하여 분자 $x^3+1$을 인수분해한 뒤 분모 $x^2-x+1$과 약분한다.",
    "decisiveStep": "세제곱의 합 공식 $x^3+1=(x+1)(x^2-x+1)$을 이용해 분모를 소거한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "합과 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-016(DIRECT_ACTIVE): 치환 후 세제곱의 합 인수분해 약분 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "\\dfrac{(x+1)(x^2-x+1)}{x^2-x+1}=x+1",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 인수분해 공식으로 분모와 약분함"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "$x=2021$이라 하면 $2020=x-1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "큰 수를 문자 x로 치환해 다항식으로 정리함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "2021^3+1"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "2021을 x로 치환한 뒤 세제곱의 합 인수분해 공식으로 약분해 계산함"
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
    "points": 3.3,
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
      "거듭제곱"
    ],
    "content": "$\\left(\\dfrac{1-i}{1+i}\\right)^{2019}-\\left(\\dfrac{1+i}{1-i}\\right)^{2019}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [3.3점]",
    "choices": [
      "$-2$",
      "$-2i$",
      "$0$",
      "$2$",
      "$2i$"
    ],
    "answer": "⑤",
    "solution": "분모를 실수화하면 $\\dfrac{1-i}{1+i}=-i$, $\\dfrac{1+i}{1-i}=i$이다.\n$2019=4\\times 504+3$이므로\n$$(-i)^{2019}-i^{2019}=(-i)^3-i^3=i-(-i)=2i$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 분수식을 실수화한 뒤 i의 거듭제곱 주기 4를 적용해 차를 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 주기 4 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 지수 합을 홀수 지수($2019$)의 차로 바꾸어 순허수 결과가 나오도록 한 문항이다.",
    "level": "하",
    "primaryMethod": "$\\dfrac{1-i}{1+i}=-i$, $\\dfrac{1+i}{1-i}=i$로 고친 뒤 $2019\\equiv 3\\pmod 4$를 적용해 뺄셈을 계산한다.",
    "decisiveStep": "$(-i)^3=i$와 $-i^3=-(-i)=+i$의 부호가 합쳐져 $2i$가 됨을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): i의 거듭제곱 주기 4를 이용한 홀수 지수 차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "\\left(\\dfrac{1-i}{1+i}\\right)^{2019}-\\left(\\dfrac{1+i}{1-i}\\right)^{2019}"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "분모를 실수화하면",
            "evidenceType": "IMPLIED",
            "justification": "분모를 실수화해 -i와 i의 거듭제곱으로 단순화함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "분모 실수화 후 주기 4를 적용해 (-i)^3 - i^3을 계산함"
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
    "points": 3.4,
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
    "content": "방정식 $x^3=-1$의 한 허근이 $\\omega$일 때, 다음 중 옳은 것을 고르면? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [3.4점]",
    "choices": [
      "$\\omega^2+\\omega+1=0$",
      "$\\omega+\\dfrac{1}{\\omega}=-1$",
      "$\\omega^{10}+\\dfrac{1}{\\omega^{10}}=-1$",
      "$\\omega^6=-1$",
      "$1+\\omega+\\omega^2+\\cdots+\\omega^{12}=0$"
    ],
    "answer": "③",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 허근이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$, $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\n① $\\omega^2+\\omega+1=2\\omega\\ne 0$ (거짓)\n② $\\omega+\\dfrac{1}{\\omega}=\\omega+\\overline{\\omega}=1$ (거짓)\n③ $\\omega^{10}=(\\omega^3)^3\\omega=-\\omega$이고 $\\dfrac{1}{\\omega}=\\overline{\\omega}$이므로 $\\omega^{10}+\\dfrac{1}{\\omega^{10}}=-\\omega-\\overline{\\omega}=-(\\omega+\\overline{\\omega})=-1$ (참)\n④ $\\omega^6=(\\omega^3)^2=1$ (거짓)\n⑤ 연속한 $6$개 항의 합이 $0$이므로 $1+\\omega+\\cdots+\\omega^{12}=\\omega^{12}=1$ (거짓)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3=-1의 허근 ω와 켤레복소수 성질의 진위를 판별하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허근 성질과 주기 6 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$ 대신 $x^3=-1$의 허근 $\\omega$에 대해 옳은 식을 고르도록 전환한 문항이다.",
    "level": "중하",
    "primaryMethod": "$\\omega^3=-1$, $\\omega^2-\\omega+1=0$, $\\omega+\\overline{\\omega}=1$을 이용해 각 선택지의 성립 여부를 판별한다.",
    "decisiveStep": "$x^3=1$의 허근 성질과 부호를 혼동하기 쉬운 $\\omega^2+\\omega+1=0$, $\\omega+\\overline{\\omega}=-1$을 걸러낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): x^3=-1 허근 성질 진위 판별"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "\\overline{\\omega}$는 $\\omega$의 켤레복소수이다."
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "\\overline{\\omega}$는 $\\omega$의 켤레복소수이다."
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "x^3+1=(x+1)(x^2-x+1)=0",
            "evidenceType": "IMPLIED",
            "justification": "인수분해해 얻은 이차방정식에서 근과 계수의 관계를 구함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x^3=-1 허근의 기본 관계식과 주기 6을 이용해 옳은 진술을 찾음"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "다항식",
      "동류항"
    ],
    "content": "세 다항식 $A=x^3+2x^2-x+3$, $B=2x^3-x^2+3x-1$, $C=-x^3+x^2-2x+2$에 대하여 $2A-(B-2C)$를 계산하면? [3.5점]",
    "choices": [
      "$-2x^3+5x^2-9x+11$",
      "$-2x^3+7x^2-x+11$",
      "$2x^3+7x^2-9x+7$",
      "$-2x^3+7x^2-9x+11$",
      "$-2x^3+7x^2-9x+7$"
    ],
    "answer": "④",
    "solution": "$2A-(B-2C)=2A-B+2C$이므로\n$$2(x^3+2x^2-x+3)-(2x^3-x^2+3x-1)+2(-x^3+x^2-2x+2)$$\n$$=(2-2-2)x^3+(4+1+2)x^2+(-2-3-4)x+(6+1+4)=-2x^3+7x^2-9x+11$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 삼차다항식의 상수배와 괄호 풀기, 동류항 정리를 수행하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분배법칙과 동류항 계수 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수배와 이중 괄호가 포함된 세 다항식의 덧셈·뺄셈 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-(B-2C)=2A-B+2C$로 괄호를 먼저 푼 뒤 차수별 동류항 계수를 모은다.",
    "decisiveStep": "$-(B-2C)=-B+2C$에서 부호 전환과 상수배 $2$를 동시에 놓치지 않는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-002(DIRECT_ACTIVE): 세 다항식 2A-(B-2C) 동류항 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=x^3+2x^2-x+3$"
          }
        ],
        "method": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "(2-2-2)x^3+(4+1+2)x^2+(-2-3-4)x+(6+1+4)",
            "evidenceType": "IMPLIED",
            "justification": "차수별 동류항 계수를 모아 합산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=x^3+2x^2-x+3$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "2A-B+2C로 괄호를 푼 뒤 차수별 동류항 계수를 정리함"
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "곱셈공식"
    ],
    "content": "$x+y=4$, $x^3+y^3=28$일 때, $x^2+y^2$의 값을 구하면? [3.6점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "곱셈 공식의 변형에 의하여\n$$x^3+y^3=(x+y)^3-3xy(x+y)$$\n$x+y=4$, $x^3+y^3=28$을 대입하면\n$$28=4^3-3xy\\cdot 4=64-12xy \\implies 12xy=36 \\implies xy=3$$\n따라서\n$$x^2+y^2=(x+y)^2-2xy=4^2-2\\cdot 3=16-6=10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합과 세제곱의 합으로부터 곱을 역산해 제곱의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차와 제곱의 합에서 세제곱 차를 구하던 방향을 합과 세제곱 합에서 제곱 합을 역산하는 방향으로 전환한 문항이다.",
    "level": "하",
    "primaryMethod": "$x^3+y^3=(x+y)^3-3xy(x+y)$에서 $xy=3$을 구한 뒤 $x^2+y^2=(x+y)^2-2xy$를 계산한다.",
    "decisiveStep": "세제곱의 합 식에서 $xy$를 먼저 역산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 합과 세제곱의 합에서 곱 역산 후 제곱 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈 공식의 변형에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "세제곱의 합과 제곱의 합 곱셈공식 변형을 적용함"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "x^2+y^2=(x+y)^2-2xy",
            "evidenceType": "IMPLIED",
            "justification": "구한 xy를 제곱의 합 공식에 대입함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$x+y=4$, $x^3+y^3=28$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "주어진 두 관계식을 대입함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "세제곱의 합 공식으로 xy를 구한 뒤 제곱의 합을 계산함"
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
    "points": 3.7,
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
      "삼차방정식",
      "켤레복소수"
    ],
    "content": "실수 $a$, $b$에 대하여 삼차방정식 $x^3-3x^2+ax+b=0$의 한 근이 $1-2i$이고 나머지 두 근을 $\\alpha$, $\\beta$라 할 때, $a+b+\\alpha\\beta$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$3+2i$",
      "$3-2i$",
      "$1+2i$",
      "$5+2i$",
      "$1-2i$"
    ],
    "answer": "①",
    "solution": "삼차방정식의 계수가 모두 실수이므로 한 근이 $1-2i$이면 그 켤레복소수 $1+2i$도 근이다.\n나머지 한 실근을 $\\gamma$라 하면 삼차방정식의 근과 계수의 관계에 의하여\n$$(1-2i)+(1+2i)+\\gamma=3 \\implies 2+\\gamma=3 \\implies \\gamma=1$$\n따라서 세 근은 $1-2i$, $1+2i$, $1$이고, $\\{\\alpha, \\beta\\}=\\{1+2i, 1\\}$이다.\n그러므로\n$$a=(1-2i)(1+2i)+(1-2i)\\cdot 1+(1+2i)\\cdot 1=5+2=7$$\n$$b=-(1-2i)(1+2i)\\cdot 1=-5$$\n$$\\alpha\\beta=(1+2i)\\cdot 1=1+2i$$\n따라서 $a+b+\\alpha\\beta=7-5+(1+2i)=3+2i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 삼차방정식의 켤레근 성질로 세 근을 모두 구해 계수와 두 근의 곱을 합산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 성질과 삼차방정식의 근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 두 근의 합 대신 나머지 두 근의 곱 $\\alpha\\beta$를 더하도록 목표를 변형한 문항이다.",
    "level": "중",
    "primaryMethod": "실계수 조건에서 켤레근 $1+2i$를 찾고 세 근의 합 $3$에서 실근 $1$을 구한 뒤 $a, b, \\alpha\\beta$를 계산한다.",
    "decisiveStep": "나머지 두 근 중 하나가 켤레근 $1+2i$이고 다른 하나가 실근 $1$이므로 $\\alpha\\beta=1+2i$임을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039(DIRECT_ACTIVE): 실계수 삼차방정식 켤레근과 근과 계수의 관계 결합"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "그 켤레복소수 $1+2i$도 근이다.",
            "evidenceType": "IMPLIED",
            "justification": "실계수 삼차방정식의 켤레근 성질을 적용함"
          }
        ],
        "method": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$에 대하여"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "실계수 켤레근 성질과 근과 계수의 관계로 세 근과 계수 a, b를 구함"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식",
    "tags": [
      "중근",
      "판별식",
      "항등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k-a)x+k^2+8k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 두 실수 $a$, $b$에 대하여 $ab$의 값을 구하면? [3.8점]",
    "choices": [
      "$-96$",
      "$-64$",
      "$-16$",
      "$16$",
      "$64$"
    ],
    "answer": "②",
    "solution": "이차방정식이 중근을 가지므로 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(k-a)^2-(k^2+8k+b)=k^2-2ak+a^2-k^2-8k-b=-2(a+4)k+(a^2-b)=0$$\n이 등식이 실수 $k$의 값에 관계없이 항상 성립하므로\n$$a+4=0,\\quad a^2-b=0$$\n따라서 $a=-4$, $b=(-4)^2=16$이므로 $ab=(-4)\\cdot 16=-64$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 판별식을 k에 대한 항등식으로 풀어 두 실수 a, b의 곱을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식과 항등식 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 미지수 $a$ 결정에서 두 미지수 $a, b$의 곱을 구하도록 확장한 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 $\\dfrac{D}{4}=0$을 $k$에 대해 정리한 뒤 항등식 계수 비교로 $a=-4, b=16$을 구한다.",
    "decisiveStep": "두 미지수 $a, b$를 동시에 결정하기 위해 $k$의 계수와 상수항을 모두 $0$으로 놓는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 중근 판별식 k-항등식으로 두 실수 곱 ab 계산"
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "항상 중근을 가질 때"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "중근 조건으로 짝수 판별식을 0으로 둠"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "이 등식이 실수 $k$의 값에 관계없이 항상 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식 계수 비교를 적용함"
          }
        ]
      },
      "reasons": {
        "method": "판별식 D/4=0을 k에 관한 항등식으로 풀어 a, b를 구함"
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
    "points": 3.9,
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
      "인수정리"
    ],
    "content": "$x^3$의 계수가 $1$인 삼차식 $f(x)$가 $f(0)=10$, $f(-1)=f(1)=f(2)=a$를 만족시킬 때, 실수 $a$의 값은? (단, $a\\ne 0$) [3.9점]",
    "choices": [
      "$8$",
      "$6$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$f(-1)=f(1)=f(2)=a$이므로 다항식 $f(x)-a$는 $-1, 1, 2$를 근으로 가진다.\n$f(x)$의 최고차항 계수가 $1$이므로\n$$f(x)-a=(x+1)(x-1)(x-2)$$\n양변에 $x=0$을 대입하면\n$$f(0)-a=(0+1)(0-1)(0-2)=2$$\n$f(0)=10$이므로 $10-a=2$에서 $a=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 함숫값이 같은 삼차다항식 f(x)-a를 인수분해 꼴로 세워 상수 a를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 식 구성과 x=0 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 근을 $-1, 1, 2$로 바꾸어 $f(0)=10$ 조건으로 상수 $a$를 구하게 한 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)-a=(x+1)(x-1)(x-2)$를 세운 뒤 $x=0$을 대입해 $10-a=2$에서 $a=8$을 구한다.",
    "decisiveStep": "근에 음수 $-1$이 포함되어 있으므로 $(x+1)$ 인수의 부호를 정확히 세운다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-011(DIRECT_ACTIVE): 세 함숫값이 같은 삼차다항식 인수정리 구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "다항식 $f(x)-a$는 $-1, 1, 2$를 근으로 가진다.",
            "evidenceType": "IMPLIED",
            "justification": "세 함숫값이 같음을 이용해 f(x)-a의 인수를 설정함"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "f(x)-a=(x+1)(x-1)(x-2)",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 세 일차인수의 곱을 세움"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값은?"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "f(x)-a의 세 일차인수를 세우고 x=0을 대입해 a를 구함"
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "직육면체",
      "곱셈공식"
    ],
    "content": "직육면체 모양의 상자에서 공간대각선의 길이가 $7\\,\\mathrm{cm}$이고 겉넓이가 $32\\,\\mathrm{cm}^2$일 때, 이 상자의 모든 모서리의 길이의 합은? [4점]",
    "choices": [
      "$24\\,\\mathrm{cm}$",
      "$28\\,\\mathrm{cm}$",
      "$32\\,\\mathrm{cm}$",
      "$34\\,\\mathrm{cm}$",
      "$36\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "직육면체의 가로, 세로, 높이를 각각 $a, b, c$라 하면\n대각선 $AG$의 길이가 $7$이므로 $a^2+b^2+c^2=7^2=49$이고,\n겉넓이가 $32$이므로 $2(ab+bc+ca)=32$이다.\n곱셈 공식에 의하여\n$$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)=49+32=81$$\n$a+b+c>0$이므로 $a+b+c=9$이다.\n따라서 모든 모서리의 길이의 합은 $4(a+b+c)=4\\cdot 9=36\\,(\\mathrm{cm})$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "공간대각선 AG가 표시된 3차원 직육면체 상자 도형이 필요함",
      "constructionSpec": {
        "kind": "cuboid_3d",
        "vertices": [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H"
        ],
        "visibleEdges": "solid",
        "hiddenEdges": "dashed",
        "highlightSegment": {
          "from": "A",
          "to": "G",
          "style": "solid_accent",
          "label": "7"
        },
        "edgeLabels": {
          "AB": "a",
          "BC": "b",
          "CG": "c"
        },
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각선 제곱과 겉넓이에 곱셈 공식을 적용해 모서리 합을 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 길이를 구하던 문제를 대각선 길이와 겉넓이에서 모서리 합을 역산하는 문제로 전환한 문항이다.",
    "level": "중하",
    "primaryMethod": "$a^2+b^2+c^2=49$와 $2(ab+bc+ca)=32$를 $(a+b+c)^2$ 공식에 대입해 $a+b+c=9$를 구한 뒤 $4$배 한다.",
    "decisiveStep": "구하는 값이 $a+b+c$가 아니라 모든 모서리의 길이의 합 $4(a+b+c)$임에 주의한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 대각선과 겉넓이 조건에서 모든 모서리의 합 역산"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "직육면체",
            "src": "stem",
            "quote": "직육면체 모양의 상자에서"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈 공식에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "세 항의 합의 제곱 공식을 적용해 a+b+c를 구함"
          }
        ],
        "given": [
          {
            "term": "대각선",
            "src": "stem",
            "quote": "대각선 $AG$의 길이가 $7\\,\\mathrm{cm}$이고"
          }
        ],
        "condition": [
          {
            "term": "겉넓이",
            "src": "stem",
            "quote": "겉넓이가 $32\\,\\mathrm{cm}^2$일 때"
          }
        ]
      },
      "reasons": {
        "method": "대각선 제곱과 겉넓이에 곱셈공식을 적용해 a+b+c를 구한 뒤 4배 함"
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
    "points": 4,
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
    "content": "등식 $(3x^2-2x-2)^5=a_0+a_1x+a_2x^2+\\cdots+a_{10}x^{10}$이 $x$에 대한 항등식일 때, $a_1+a_3+a_5+a_7+a_9$의 값은? [4점]",
    "choices": [
      "$-244$",
      "$-243$",
      "$-122$",
      "$-121$",
      "$122$"
    ],
    "answer": "③",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로\n$x=1$을 대입하면 $(3-2-2)^5=(-1)^5=-1=a_0+a_1+a_2+\\cdots+a_{10}$\n$x=-1$을 대입하면 $(3+2-2)^5=3^5=243=a_0-a_1+a_2-\\cdots+a_{10}$\n첫 번째 식에서 두 번째 식을 빼면\n$$2(a_1+a_3+a_5+a_7+a_9)=-1-243=-244$$\n따라서 $a_1+a_3+a_5+a_7+a_9=-122$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 항등식에 x=1과 x=-1을 대입해 홀수차 계수의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법과 두 식의 차 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수차 계수의 합을 홀수차 계수의 합으로 전환해 부호와 뺄셈 처리를 묻는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$과 $x=-1$을 대입해 얻은 두 식을 변끼리 빼서 홀수차 계수의 합을 구한다.",
    "decisiveStep": "두 식을 더하는 것이 아니라 빼야 홀수차 계수 $2(a_1+a_3+\\cdots+a_9)$가 남는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): 전개 항등식에서 x=±1 대입으로 홀수차 계수 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "항등식에 x=1과 x=-1을 수치대입해 홀수차 계수를 분리함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "등식 $(3x^2-2x-2)^5=a_0+a_1x+a_2x^2+\\cdots+a_{10}x^{10}$이"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x=1과 x=-1을 대입한 두 식을 빼서 홀수차 계수의 합을 구함"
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
    "points": 4.1,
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
    "content": "$0$이 아닌 복소수 $z$가 $\\dfrac{\\overline{z}}{z}+\\dfrac{z}{\\overline{z}}=-2$를 만족시킬 때, <보기>에서 항상 실수인 것만을 있는 대로 고른 것은? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.1점]\n<보기>\nㄱ. $z+\\overline{z}$\nㄴ. $z^2+(\\overline{z})^2$\nㄷ. $\\dfrac{z+1}{\\overline{z}-1}$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$\\dfrac{\\overline{z}}{z}+\\dfrac{z}{\\overline{z}}=-2$의 양변에 $z\\overline{z}$를 곱하면\n$$(\\overline{z})^2+z^2+2z\\overline{z}=0 \\implies (z+\\overline{z})^2=0 \\implies z+\\overline{z}=0$$\n즉 $\\overline{z}=-z$이므로 $z=bi$ ($b$는 $0$이 아닌 실수)인 순허수이다.\nㄱ. $z+\\overline{z}=0$이므로 실수이다. (참)\nㄴ. $z^2+(\\overline{z})^2=(bi)^2+(-bi)^2=-2b^2$이므로 실수이다. (참)\nㄷ. $\\dfrac{z+1}{\\overline{z}-1}=\\dfrac{bi+1}{-bi-1}=-1$이므로 실수이다. (참)\n따라서 항상 실수인 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 조건식에서 순허수 조건 z+z̄=0을 이끌어내어 각 식이 항상 실수인지 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 정리와 z=bi 대입 검증만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건식의 우변을 $-2$로 바꾸어 실수 조건($z=\\overline{z}$)이 아닌 순허수 조건($\\overline{z}=-z$)을 도출하게 한 문항이다.",
    "level": "중상",
    "primaryMethod": "$\\dfrac{\\overline{z}}{z}+\\dfrac{z}{\\overline{z}}=-2$에서 $(z+\\overline{z})^2=0$, 즉 $z=bi$ ($b\\ne 0$)임을 구해 각 보기를 판정한다.",
    "decisiveStep": "$\\overline{z}=-z$이므로 $\\dfrac{z+1}{\\overline{z}-1}=\\dfrac{z+1}{-z-1}=-1$로 약분되어 실수가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-024(DIRECT_ACTIVE): 순허수 조건 z+z̄=0 도출 후 실수 판별"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "항상 실수인 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "\\overline{z}$는 $z$의 켤레복소수이다."
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 복소수 $z$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "조건식을 통분해 z+z̄=0(순허수)을 얻은 뒤 각 보기의 실수 여부를 판별함"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "곱셈공식"
    ],
    "content": "$x+y+z=3$, $xy+yz+zx=2$, $xyz=-4$일 때, $(x+y)(y+z)(z+x)$의 값은? [4.2점]",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$4$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$x+y+z=3$에서 $x+y=3-z$, $y+z=3-x$, $z+x=3-y$이므로\n$$(x+y)(y+z)(z+x)=(3-z)(3-x)(3-y)$$\n$$=3^3-(x+y+z)\\cdot 3^2+(xy+yz+zx)\\cdot 3-xyz$$\n$$=27-3\\cdot 9+2\\cdot 3-(-4)=27-27+6+4=10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 수의 합·둘씩 곱의 합·곱이 주어졌을 때 (x+y)(y+z)(z+x)의 값을 곱셈 공식으로 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합 조건 치환과 세 일차식 전개 공식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱의 합 대신 $xy+yz+zx$를 직접 제시하고 세 수의 합과 곱의 부호 조합을 새롭게 구성한 문항이다.",
    "level": "중",
    "primaryMethod": "$x+y=3-z$ 등을 대입해 $(3-x)(3-y)(3-z)$로 바꾼 뒤 전개 공식에 합·곱을 대입한다.",
    "decisiveStep": "$(x+y)(y+z)(z+x)=(x+y+z)(xy+yz+zx)-xyz$ 항등식을 이용하면 $3\\cdot 2-(-4)=10$으로 바로 구할 수 있다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 세 문자 대칭식 (x+y)(y+z)(z+x) 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(3-z)(3-x)(3-y)",
            "evidenceType": "IMPLIED",
            "justification": "x+y+z=3을 이용해 세 일차식 곱으로 치환 후 전개 공식을 적용함"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "3^3-(x+y+z)\\cdot 3^2+(xy+yz+zx)\\cdot 3-xyz",
            "evidenceType": "IMPLIED",
            "justification": "대칭식 전개 공식에 주어진 값을 대입함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$x+y+z=3$에서",
            "evidenceType": "IMPLIED",
            "justification": "주어진 세 대칭식 조건을 대입함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x+y=3-z 등으로 치환해 (3-x)(3-y)(3-z) 전개 공식으로 계산함"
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
      "곱셈공식"
    ],
    "content": "$0$이 아닌 두 복소수 $a$, $b$에 대하여 $N(a, b)=\\dfrac{a}{b}+\\dfrac{b}{a}$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.3점]\n<보기>\nㄱ. $N(1-i, 1+i)=0$\nㄴ. $N(a, b)=2$이면 $a=b$이다.\nㄷ. $N(a, b)=-1$이면 $N(a^2, b^2)=1$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\dfrac{1-i}{1+i}=-i$, $\\dfrac{1+i}{1-i}=i$이므로 $N(1-i, 1+i)=-i+i=0$이다. (참)\nㄴ. $\\dfrac{a}{b}+\\dfrac{b}{a}=2$에서 $a^2+b^2=2ab \\implies (a-b)^2=0$이므로 $a=b$이다. (참)\nㄷ. $N(a, b)=\\dfrac{a}{b}+\\dfrac{b}{a}=-1$이면\n$$N(a^2, b^2)=\\left(\\dfrac{a}{b}\\right)^2+\\left(\\dfrac{b}{a}\\right)^2=\\left(\\dfrac{a}{b}+\\dfrac{b}{a}\\right)^2-2=(-1)^2-2=-1\\ne 1$$ (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 비의 합으로 정의된 함수 N(a,b)에 대해 곱셈 공식 변형으로 명제의 참·거짓을 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분수식 정리와 곱셈 공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "보기 ㄱ, ㄴ, ㄷ의 진술을 새롭게 구성해 곱셈 공식 변형과 완전제곱 판별을 묻는 문항이다.",
    "level": "중상",
    "primaryMethod": "$N(a, b)=\\dfrac{a}{b}+\\dfrac{b}{a}$를 완전제곱식 $(a-b)^2=0$과 제곱의 합 공식 $t^2-2$에 대입해 각 보기를 판정한다.",
    "decisiveStep": "ㄷ에서 $N(a^2, b^2)=N(a, b)^2-2=-1$이므로 $+1$이 아님을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-023(DIRECT_ACTIVE): 복소수 비의 합 함수 N(a,b) 진위 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 두 복소수 $a$, $b$에 대하여"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "\\left(\\dfrac{a}{b}+\\dfrac{b}{a}\\right)^2-2",
            "evidenceType": "IMPLIED",
            "justification": "역수 비의 제곱 합을 곱셈공식 변형으로 계산함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 두 복소수 $a$, $b$에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "N(a,b) 정의를 완전제곱식과 곱셈공식 변형에 적용해 참·거짓을 판정함"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "삼각형"
    ],
    "content": "넓이가 $50\\pi$인 원 $O$에 내접하는 삼각형 $ABC$의 세 변의 길이 $\\overline{BC}=a$, $\\overline{CA}=b$, $\\overline{AB}=c$가 다음 조건을 만족시킬 때, 삼각형 $ABC$의 넓이는? [4.4점]\n(가) $a^3-a^2b+ac^2-bc^2=ab^2-b^3$\n(나) $a\\ne b$이고 $c=2a$이다.",
    "choices": [
      "$20$",
      "$25$",
      "$30$",
      "$40$",
      "$50$"
    ],
    "answer": "④",
    "solution": "조건 (가)의 식을 정리해 인수분해하면\n$$a^3-a^2b+ac^2-bc^2-ab^2+b^3=(a-b)a^2+(a-b)c^2-(a-b)b^2=(a-b)(a^2+c^2-b^2)=0$$\n조건 (나)에서 $a\\ne b$이므로 $a^2+c^2=b^2$이다.\n즉 삼각형 $ABC$는 $\\angle B=90^\\circ$이고 빗변이 $AC$($=b$)인 직각삼각형이다.\n원 $O$의 넓이가 $50\\pi$이므로 반지름 $R$은 $\\pi R^2=50\\pi \\implies R=5\\sqrt{2}$이고,\n직각삼각형이 원에 내접하므로 빗변 $b=2R=10\\sqrt{2}$이다.\n$c=2a$를 $a^2+c^2=b^2$에 대입하면\n$$a^2+(2a)^2=(10\\sqrt{2})^2 \\implies 5a^2=200 \\implies a^2=40$$\n따라서 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}ac=\\dfrac{1}{2}a(2a)=a^2=40$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 O에 내접하며 각 B가 직각인 삼각형 ABC와 세 변의 길이 a, b, c가 표시된 기하 도형이 필요함",
      "constructionSpec": {
        "kind": "circle_inscribed_right_triangle",
        "circle": {
          "center": [
            0,
            0
          ],
          "radius": 5
        },
        "vertices": {
          "A": [
            -3.16,
            3.87
          ],
          "B": [
            -3.16,
            -3.87
          ],
          "C": [
            3.16,
            -3.87
          ]
        },
        "rightAngleAt": "B",
        "edgeLabels": {
          "BC": "a",
          "CA": "b",
          "AB": "c"
        },
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼차 인수분해로 직각삼각형 조건을 도출하고 외접원 지름과 피타고라스 정리로 넓이를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 식과 원의 넓이, 변의 비 조건을 결합해 직각삼각형의 넓이를 구하는 기하·대수 통합 심화 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)를 $(a-b)(a^2+c^2-b^2)=0$으로 인수분해하고 $a\\ne b$로 직각삼각형을 판별한 뒤 외접원 지름 $b=2R$을 적용한다.",
    "decisiveStep": "조건 (가)에서 이등변 조건 $a=b$가 배제되어 $b$가 빗변인 직각삼각형임이 확정된다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-014(DIRECT_ACTIVE): 삼각형 변 길이 인수분해 후 원 내접 직각삼각형 넓이 계산"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조건 (가)의 식을 정리해 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "세 변의 관계식을 공통인수 (a-b)로 묶어 인수분해함"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "원 $O$에 내접하는 삼각형 $ABC$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "관계식을 인수분해해 b가 빗변인 직각삼각형임을 밝히고 외접원 지름으로 넓이를 구함"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식",
    "tags": [
      "이차함수",
      "중근",
      "판별식"
    ],
    "content": "최고차항의 계수가 $1$이고 꼭짓점의 좌표가 $(2, 1)$인 이차함수 $y=f(t)$에 대하여 $x$에 대한 이차방정식 $x^2-(f(t)-2)x+f(t)+1=0$이 중근을 갖도록 하는 서로 다른 실수 $t$의 개수는? [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$x$에 대한 이차방정식이 중근을 가지므로 판별식 $D=0$이어야 한다.\n$$D=(f(t)-2)^2-4(f(t)+1)=f(t)^2-8f(t)=f(t)(f(t)-8)=0$$\n따라서 $f(t)=0$ 또는 $f(t)=8$이다.\n한편 $f(t)=(t-2)^2+1$이므로 모든 실수 $t$에 대하여 $f(t)\\ge 1$이다.\n그러므로 방정식 $f(t)=0$을 만족시키는 실수 $t$는 존재하지 않고($0$개),\n방정식 $f(t)=8$, 즉 $(t-2)^2=7$을 만족시키는 실수 $t$는 서로 다른 $2$개이다.\n따라서 구하는 실수 $t$의 개수는 $2$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "꼭짓점이 (2, 1)이고 아래로 볼록한 이차함수 y=f(t)의 좌표평면 그래프가 필요함",
      "constructionSpec": {
        "kind": "parabola_vertex_t",
        "xRange": [
          -1,
          5
        ],
        "yRange": [
          -1,
          10
        ],
        "curve": {
          "expr": "(t-2)^2 + 1",
          "label": "y = f(t)"
        },
        "vertex": {
          "t": 2,
          "y": 1,
          "label": "(2,1)"
        },
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중근 판별식을 f(t)에 대한 방정식으로 푼 뒤 그래프의 치역 f(t)>=1과 교점 개수를 세는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 그래프 대신 꼭짓점 $(2,1)$인 아래로 볼록 포물선과 $f(t)=0, 8$의 교점 개수를 판별하게 한 문항이다.",
    "level": "중상",
    "primaryMethod": "판별식 $D=f(t)\\{f(t)-8\\}=0$에서 $f(t)=0$ 또는 $f(t)=8$을 얻고, $f(t)\\ge 1$인 그래프와의 교점 개수를 센다.",
    "decisiveStep": "아래로 볼록 포물선의 최솟값이 $1$이므로 $f(t)=0$은 해가 없음을 정확히 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 중근 판별식과 이차함수 그래프 치역 교점 개수 판별"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "이차방정식 $x^2-\\{f(t)-2\\}x+f(t)+1=0$이 중근을 갖도록"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "중근 조건으로 판별식 D=0을 세워 f(t)의 값을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(t)$의 그래프가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "중근 판별식으로 f(t)=0, 8을 구한 뒤 치역 f(t)>=1과 교점 개수를 셈"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 17,
    "solutionImage": "assets/images/19_복성고_1학기_중간_고1_유사/q17-solution.svg",
    "solutionImageAlt": "조건을 만족하는 아래로 열린 포물선과 직선이 x=0에서 접한다.",
    "solutionImageCaption": "조건을 만족하는 아래로 열린 포물선과 직선이 x=0에서 접한다.",
    "solutionImageScale": 100,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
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
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축",
      "최댓값"
    ],
    "content": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때, 함수 $y=f(x)$의 그래프와 $x$축의 두 교점의 좌표를 $(a, 0)$, $(b, 0)$이라 하자. $ab$의 값은? [4.6점]\n(가) 모든 실수 $x$에 대하여 $f(1-x)=f(1+x)$이다.\n(나) $0\\le x\\le 4$에서 함수 $f(x)$의 최댓값은 $6$, 최솟값은 $-12$이다.\n(다) 이차함수 $y=f(x)$의 그래프와 직선 $y=4x+4$는 접한다.",
    "choices": [
      "$-4$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "조건 (가)에 의하여 대칭축이 $x=1$이므로 $f(x)=p(x-1)^2+q$ ($p\\ne 0$)라 하자.\n(i) $p>0$일 때: 구간 $0\\le x\\le 4$에서 최솟값은 $f(1)=q=-12$이고 최댓값은 $f(4)=9p-12=6$이므로 $p=2$이다.\n이때 $f(x)=2x^2-4x-10$과 직선 $y=4x+4$를 연립하면 $2x^2-8x-14=0$으로 판별식 $\\dfrac{D}{4}=16+28>0$이므로 접하지 않는다.\n(ii) $p<0$일 때: 구간 $0\\le x\\le 4$에서 최댓값은 $f(1)=q=6$이고 최솟값은 $f(4)=9p+6=-12$이므로 $p=-2$이다.\n이때 $f(x)=-2(x-1)^2+6=-2x^2+4x+4$와 직선 $y=4x+4$를 연립하면 $-2x^2=0$으로 중근을 가지므로 조건 (다)를 만족시킨다.\n따라서 $f(x)=-2x^2+4x+4=0$, 즉 $x^2-2x-2=0$의 두 근이 $a, b$이므로 근과 계수의 관계에 의하여 $ab=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축·구간 최대·최소·접선 조건으로 이차함수를 결정한 뒤 두 x절편의 곱을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 경우 분류와 판별식 검증, 근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 포물선($p=-2$)이 접선 조건을 만족하도록 설계해 $x$절편 곱 $ab$를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "축 $x=1$에서 $p>0, p<0$ 두 경우를 구한 뒤 직선 $y=4x+4$와 접하는 $p=-2$를 확정해 두 근의 곱 $ab$를 구한다.",
    "decisiveStep": "두 근을 근의 공식으로 구하지 않고 $f(x)=0$의 근과 계수의 관계로 $ab=-2$를 바로 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 축·구간 최대·최소·접선 조건 결합 후 x절편 곱 계산"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT",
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
            "quote": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "대칭축이 $x=1$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "대칭 조건 f(1-x)=f(1+x)에서 축을 구함"
          }
        ],
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "$x$축의 두 교점의 좌표를 $(a, 0)$, $(b, 0)$이라 하자."
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은 $6$, 최솟값은 $-12$이다."
          }
        ]
      },
      "reasons": {
        "method": "대칭축과 구간 최대·최소로 두 후보를 구하고 접선 조건으로 확정한 뒤 x절편 곱을 구함"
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
      "다항식",
      "항등식"
    ],
    "content": "다항식 $P(x)$가 모든 실수 $x$에 대하여 $P(x+1)-P(x)=2x+3$을 만족시키고 $x-2$로 나누어떨어질 때, 방정식 $P(3x)=0$을 만족시키는 모든 근의 합은? [4.7점]",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{3}$",
      "$0$",
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "$P(x)$가 상수이면 $P(x+1)-P(x)=0$이므로 조건을 만족하지 않는다.\n$P(x)$의 차수를 $n\\ge1$, 최고차항을 $Ax^n$ ($A\\ne0$)이라 하자.\n$(x+1)^n$은 $n$개의 $(x+1)$을 곱한 식이다.\n이 곱에서 $1$을 한 번, $x$를 $n-1$번 선택하는 방법은 $n$가지이므로 $x^{n-1}$의 계수는 $n$이다.\n따라서 $A\\{(x+1)^n-x^n\\}$의 최고차항은 $nAx^{n-1}$이다.\n$P(x)$의 더 낮은 차수 항에서 생기는 차는 차수가 $n-2$ 이하이므로 이 항을 없애지 못한다.\n$P(x+1)-P(x)$의 차수가 $1$이므로 $n-1=1$, 즉 $n=2$이다.\n$P(x)=ax^2+bx+c$ ($a\\ne 0$)라 하면\n$P(x+1)-P(x)=a(2x+1)+b=2ax+(a+b)=2x+3$\n계수를 비교하면 $2a=2$, $a+b=3$이므로 $a=1$, $b=2$이다.\n또한 $P(x)$가 $x-2$로 나누어떨어지므로 $P(2)=4+4+c=0 \\implies c=-8$이다.\n따라서 $P(x)=x^2+2x-8=0$의 두 근의 합이 $-2$이므로, $P(3x)=0$의 모든 근의 합은 $\\dfrac{-2}{3}=-\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 차분 항등식에서 P(x)의 차수와 계수를 구한 뒤 인수정리와 근 변환으로 모든 근의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 계수 비교와 근의 합 변환만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차분식 $2x+3$과 $P(2)=0$, $P(3x)=0$의 근 변환을 결합한 문항이다.",
    "level": "중상",
    "primaryMethod": "$P(x+1)-P(x)=2x+3$에서 $P(x)$를 이차식으로 놓고 계수 비교로 $a, b$를, $P(2)=0$으로 $c$를 구한 뒤 $3x$ 근의 합을 구한다.",
    "decisiveStep": "$P(3x)=0$의 두 근이 $P(x)=0$의 두 근의 $\\dfrac{1}{3}$배임을 이용한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-007(DIRECT_ACTIVE): 차분 항등식 계수 비교 후 P(3x)=0 근의 합 계산"
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$가 모든 실수 $x$에 대하여"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "계수를 비교하면 $2a=2$, $a+b=3$이므로",
            "evidenceType": "IMPLIED",
            "justification": "차분 항등식의 계수 비교로 이차식 계수를 구함"
          }
        ],
        "given": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$P(x)$가 $x-2$로 나누어떨어지므로",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 상수항을 구함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "차분 항등식 계수 비교와 P(2)=0으로 P(x)를 구한 뒤 P(3x)=0 근의 합을 계산함"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "인수정리"
    ],
    "content": "자연수 $n$에 대하여 다항식 $f(x)=x^{3n}+3nx^{2n}+(2n-7)x^n-n^2$이 $x^2-1$로 나누어떨어지도록 하는 모든 자연수 $n$의 값의 합은? [4.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$f(x)$가 $x^2-1=(x-1)(x+1)$로 나누어떨어지므로 $f(1)=0$이고 $f(-1)=0$이어야 한다.\n먼저 $f(1)=0$에서\n$$1+3n+(2n-7)-n^2=-n^2+5n-6=-(n-2)(n-3)=0$$\n따라서 $n=2$ 또는 $n=3$이다.\n(i) $n=2$일 때: $n$이 짝수이므로 $(-1)^{3n}=1, (-1)^{2n}=1, (-1)^n=1$이 되어 $f(-1)=f(1)=0$이다.\n(ii) $n=3$일 때: $f(-1)=(-1)^9+9(-1)^6+(-1)(-1)^3-9=-1+9+1-9=0$이다.\n따라서 $n=2, 3$ 모두 조건을 만족시키므로 모든 자연수 $n$의 값의 합은 $2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 지수를 포함한 다항식이 x^2-1로 나누어떨어질 조건을 f(1)=0, f(-1)=0과 n의 홀짝성으로 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 연립과 홀짝성 검증만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(1)=0$의 두 해 $n=2, 3$에 대하여 $n$의 기우성별로 $f(-1)=0$을 검증하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(1)=0$에서 $n=2, 3$을 먼저 구하고, 각 값에 대해 $n$의 홀짝성을 반영해 $f(-1)=0$이 성립하는지 확인한다.",
    "decisiveStep": "$n=3$처럼 홀수일 때도 $f(-1)=0$이 우연히 성립할 수 있으므로 반드시 직접 대입해 검증한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-012(DIRECT_ACTIVE): 지수에 자연수 n이 포함된 다항식의 x^2-1 인수정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^{3n}+3nx^{2n}+(2n-7)x^n-n^2$이"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "x^2-1=(x-1)(x+1)$로 나누어떨어지므로 $f(1)=0$이고 $f(-1)=0$이어야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "x^2-1 인수정리로 두 조건 f(1)=0, f(-1)=0을 세움"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "자연수 $n$에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "f(1)=0으로 n 후보를 구하고 홀짝성을 반영해 f(-1)=0을 검증함"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수",
    "tags": [
      "복소수",
      "실수",
      "곱셈공식"
    ],
    "content": "두 실수 $x$, $y$가 등식 $x(x+2i)+y(y+2i)+2xyi=25+10i$를 만족시킬 때, $x+y$의 최댓값을 구하면? (단, $i=\\sqrt{-1}$) [4.9점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "좌변을 실수부분과 허수부분으로 정리하면\n$$(x^2+y^2)+2(x+y+xy)i=25+10i$$\n$x, y$가 실수이므로\n$$x^2+y^2=25,\\quad x+y+xy=5$$\n$t=x+y$라 하면 $xy=5-t$이고, $(x+y)^2=x^2+y^2+2xy$에 대입하면\n$$t^2=25+2(5-t) \\implies t^2+2t-35=0 \\implies (t+7)(t-5)=0$$\n따라서 $t=5$ 또는 $t=-7$이다.\n($t=5$일 때 $xy=0$으로 $(5, 0)$, $t=-7$일 때 $xy=12$로 $(-3, -4)$인 실수 $x, y$가 실제로 존재한다.)\n그러므로 $x+y$의 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 조건으로 얻은 두 실수 관계식에 대칭식 변형을 적용해 x+y의 최댓값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 비교와 이차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 대신 $x+y$의 최댓값을 구하도록 식과 부호를 재구성한 문항이다.",
    "level": "중상",
    "primaryMethod": "실수부와 허수부 비교로 $x^2+y^2=25, x+y+xy=5$를 얻은 뒤 $t=x+y$에 대한 이차방정식을 푼다.",
    "decisiveStep": "두 실수 $x, y$가 실제로 존재하는지 판별식으로 확인하여 $t=5$가 유효함을 검증한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-022(DIRECT_ACTIVE): 복소수 상등 비교 후 대칭식 이차방정식으로 최댓값 계산"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $x$, $y$가"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(x+y)^2=x^2+y^2+2xy",
            "evidenceType": "IMPLIED",
            "justification": "대칭식 곱셈공식 변형으로 x+y에 대한 이차방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "복소수 상등 조건으로 두 관계식을 세운 뒤 t=x+y 이차방정식을 풀어 최댓값을 구함"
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식",
    "tags": [
      "복소수",
      "이차방정식",
      "실수"
    ],
    "content": "이차방정식 $2x^2+(a^2+i)x-b^2+6b=0$의 한 근이 $-1-i$일 때, 실수 $a$, $b$에 대하여 $a^2+b^2$의 최솟값을 구하시오. (단, $i=\\sqrt{-1}$) [6점]",
    "choices": [],
    "answer": "$19-6\\sqrt{7}$",
    "solution": "한 근이 $-1-i$이므로 $x=-1-i$를 대입하면\n$$2(-1-i)^2+(a^2+i)(-1-i)-b^2+6b=0$$\n$(-1-i)^2=2i$이므로 정리하면\n$$4i+(-a^2+1)+(-a^2-1)i-b^2+6b=0$$\n$$(-a^2+1-b^2+6b)+(3-a^2)i=0$$\n$a, b$가 실수이므로\n$$3-a^2=0 \\implies a^2=3$$\n$$-3+1-b^2+6b=0 \\implies b^2-6b+2=0$$\n이 이차방정식의 두 근은 $b=3\\pm\\sqrt{7}$이다.\n$a^2=3$으로 일정하므로 $a^2+b^2$이 최소가 되려면 $b^2$이 최소여야 한다.\n$|3-\\sqrt{7}|<|3+\\sqrt{7}|$이므로 $b=3-\\sqrt{7}$일 때 $b^2=(3-\\sqrt{7})^2=16-6\\sqrt{7}$로 최소이다.\n따라서 $a^2+b^2$의 최솟값은 $3+(16-6\\sqrt{7})=19-6\\sqrt{7}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소계수 이차방정식에 허근을 대입해 복소수 상등 조건으로 두 실수의 식의 최솟값을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 대입 정리와 복소수 상등 조건만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2-b^2$의 최댓값 대신 $a^2+b^2$의 최솟값을 구하도록 목표를 전환한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x=-1-i$를 대입한 뒤 실수부와 허수부가 모두 $0$임을 이용해 $a^2=3$과 $b=3\\pm\\sqrt{7}$을 구하고 $b^2$이 작은 쪽을 택한다.",
    "decisiveStep": "복소계수 이차방정식이므로 켤레근 성질을 쓸 수 없고 반드시 주어진 근 $-1-i$를 직접 대입해야 한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-031(DIRECT_ACTIVE): 복소계수 이차방정식 근 대입 후 a^2+b^2 최솟값"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$에 대하여 $a^2+b^2$의 최솟값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "(-a^2+1-b^2+6b)+(3-a^2)i=0",
            "evidenceType": "IMPLIED",
            "justification": "복소수 상등 조건으로 실수부와 허수부를 0으로 놓음"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2+(a^2+i)x-b^2+6b=0$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "주어진 허근을 직접 대입해 실수부=0, 허수부=0으로 a^2과 b를 구한 뒤 최솟값을 계산함"
      },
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
    "questionType": "서술형",
    "layoutTag": "subjective",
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
    "content": "다항식 $P(x)$를 $(x+1)^2$으로 나누었을 때의 나머지는 $2x+1$이고, $x-2$로 나누었을 때의 나머지는 $14$이다. $P(x)$를 $(x+1)^2(x-2)$로 나누었을 때의 나머지를 구하시오. [7점]",
    "choices": [],
    "answer": "$x^2+4x+2$",
    "solution": "다항식 $P(x)$를 삼차식 $(x+1)^2(x-2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)$라 하면 $R(x)$는 이차 이하의 다항식이다.\n그런데 $P(x)$를 $(x+1)^2$으로 나누었을 때의 나머지가 $2x+1$이므로 $R(x)$를 $(x+1)^2$으로 나누었을 때의 나머지도 $2x+1$이어야 한다.\n따라서 상수 $a$에 대하여\n$$R(x)=a(x+1)^2+2x+1$$\n으로 놓을 수 있다.\n$P(x)$를 $x-2$로 나누었을 때의 나머지가 $14$이므로 $P(2)=R(2)=14$이다.\n$$R(2)=a(2+1)^2+2(2)+1=9a+5=14 \\implies 9a=9 \\implies a=1$$\n따라서 구하는 나머지는\n$$R(x)=(x+1)^2+2x+1=x^2+4x+2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 (x+1)^2(x-2)로 나눈 나머지를 a(x+1)^2+2x+1로 설정해 나머지정리로 결정하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 식 설정과 수치대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수를 $(x+1)^2(x-2)$로 바꾸고 정수 계수 나머지가 나오도록 구성한 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$R(x)=a(x+1)^2+2x+1$로 두고 $R(2)=14$를 대입해 $a=1$을 구한 뒤 전개한다.",
    "decisiveStep": "이차식 $(x+1)^2$에 대한 나머지 조건으로 미지수 $3$개짜리 이차 나머지를 미지수 $1$개로 줄인다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(DIRECT_ACTIVE): (x+1)^2(x-2) 삼차식 나눗셈 나머지 결정"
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
            "quote": "나누었을 때의 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "P(2)=R(2)=14$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x-2로 나눈 나머지정리로 상수 a를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $(x+1)^2$으로 나누었을 때의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "R(x)=a(x+1)^2+2x+1로 세우고 R(2)=14를 대입해 나머지를 확정함"
      },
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "이차방정식",
      "판별식"
    ],
    "content": "다음 조건을 만족시키는 $25$ 이하의 자연수 $m$의 값을 구하시오. [7점]\n(가) 임의의 자연수 $n$에 대하여 다항식 $2m^2+mn+12m+4n+16$의 값은 $10$의 배수이다.\n(나) 이차방정식 $x^2-mx+36=0$은 서로 다른 두 실근을 갖는다.",
    "choices": [],
    "answer": "$16$",
    "solution": "조건 (가)의 다항식을 $n$에 대하여 내림차순으로 정리해 인수분해하면\n$$2m^2+12m+16+n(m+4)=2(m^2+6m+8)+n(m+4)=2(m+2)(m+4)+n(m+4)=(m+4)(2m+n+4)$$\n이 값이 임의의 자연수 $n$에 대하여 항상 $10$의 배수여야 한다.\n만약 $m+4$가 $10$의 배수가 아니면, $2m+n+4$가 $2$와 $5$의 배수가 모두 아니도록 자연수 $n$을 잡을 수 있으므로(예: $2m+n+4\\equiv 1\\pmod{10}$) 모순이다.\n따라서 $m+4$는 $10$의 배수여야 하고, $m\\le 25$인 자연수이므로 $m=6$ 또는 $m=16$이다.\n조건 (나)에서 이차방정식 $x^2-mx+36=0$이 서로 다른 두 실근을 가지므로 판별식 $D>0$이어야 한다.\n$$D=m^2-144>0 \\implies m>12$$\n따라서 조건을 만족시키는 자연수 $m$의 값은 $16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 인수분해와 임의의 자연수 n에 대한 배수 조건, 이차방정식 판별식을 결합한 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 배수성 논증, 판별식 부등식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 $m+4$ 인수를 분리하고 $n$의 임의성을 이용해 배수 조건을 푼 뒤 판별식으로 $m$을 확정하는 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)의 식을 $(m+4)(2m+n+4)$로 인수분해해 $m+4$가 $10$의 배수임을 밝히고, 조건 (나)의 판별식 $m^2-144>0$으로 $m=16$을 확정한다.",
    "decisiveStep": "임의의 자연수 $n$에 대하여 성립하므로 $2m+n+4$가 아닌 $m+4$ 자체가 $10$의 배수여야 함을 논증한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 다항식 인수분해 배수 조건과 판별식 D>0 결합"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 갖는다."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "내림차순으로 정리해 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "n에 대해 정리해 공통인수 (m+4)로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "서로 다른 두 실근 조건으로 판별식 D>0을 적용함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "다항식을 (m+4)(2m+n+4)로 인수분해해 배수 조건을 얻고 판별식 D>0으로 m을 확정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
