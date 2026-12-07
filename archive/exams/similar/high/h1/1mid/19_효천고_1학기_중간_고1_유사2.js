/* 2019학년도 효천고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "19_효천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "19_효천고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "19_효천고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/2019/19_효천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "객관식",
      "다항식"
    ],
    "content": "세 다항식 $A=x^2-3x+2$, $B=2x^2+x-4$, $C=3x^2-ax+b$에 대하여 $2A-B+C=3x^2-2x+9$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하면? [3점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$2A-B+C=2(x^2-3x+2)-(2x^2+x-4)+(3x^2-ax+b)=3x^2-(a+7)x+(b+8)$이다.\n이 식이 $3x^2-2x+9$와 같으므로\n$$a+7=2, \\quad b+8=9$$\n따라서 $a=-5$, $b=1$이고 $a+b=-5+1=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈 결과로부터 미정계수의 합을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리와 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 식 정리를 넘어 결과식과 비교해 $C$의 미정계수를 역산하게 한 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-B+C$를 동류항끼리 정리한 뒤 $3x^2-2x+9$와 계수를 비교해 $a, b$를 구한다.",
    "decisiveStep": "일차항 계수 $-(a+7)=-2$와 상수항 $b+8=9$에서 $a=-5, b=1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "차수·계수 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-001(DIRECT_ACTIVE): 다항식 연산 결과로부터 미정계수 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $a$, $b$에 대하여 $a+b$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "$2A-B+C=2(x^2-3x+2)-(2x^2+x-4)+(3x^2-ax+b)=3x^2-(a+7)x+(b+8)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "동류항을 정리해 양변 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=x^2-3x+2$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "rpmPrimaryRecordId": "H1-RPM-001"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식",
    "tags": [
      "객관식",
      "다항식",
      "곱셈공식"
    ],
    "content": "두 상수 $a$, $b$에 대하여 $(x+a)(x^2-3x+9)=x^3+27$이고 $(2x-b)^3=8x^3-12x^2+6x-1$이 성립할 때, $a+b$의 값을 구하면? [3점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "곱셈 공식 $(x+a)(x^2-ax+a^2)=x^3+a^3$에서 $a=3$이다.\n또 $(2x-b)^3=8x^3-12bx^2+6b^2x-b^3=8x^3-12x^2+6x-1$이므로 $b=1$이다.\n따라서 $a+b=3+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 전개를 이용해 미정계수의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 전개식을 고르던 문항을 두 세제곱 공식의 미정계수 합 계산으로 전환한 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "세제곱 합 공식과 세제곱 차 공식을 적용해 계수를 비교하여 $a=3, b=1$을 구한다.",
    "decisiveStep": "$a^3=27$에서 $a=3$, $-b^3=-1$에서 $b=1$을 구해 합한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 곱셈공식 계수 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "두 상수 $a$, $b$에 대하여"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈 공식 $(x+a)(x^2-ax+a^2)=x^3+a^3$에서 $a=3$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "세제곱 곱셈공식 비교로 a, b 결정"
          }
        ],
        "given": [
          {
            "term": "전개",
            "src": "solution",
            "quote": "$(2x-b)^3=8x^3-12bx^2+6b^2x-b^3=8x^3-12x^2+6x-1$이므로"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형",
    "tags": [
      "객관식",
      "곱셈공식"
    ],
    "content": "$a-b=4$, $a^3-b^3=100$일 때, $ab$의 값을 구하면? [3.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "곱셈 공식의 변형에 의하여\n$$a^3-b^3=(a-b)^3+3ab(a-b)$$\n이므로 $100=4^3+3ab\\cdot 4=64+12ab$이다.\n따라서 $12ab=36$이므로 $ab=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 차 곱셈공식 변형을 이용해 ab를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 곱에서 세제곱 합을 구하던 문제를 차와 세제곱 차에서 곱을 역산하는 구조로 전환했다.",
    "level": "하",
    "primaryMethod": "$a^3-b^3=(a-b)^3+3ab(a-b)$에 $a-b=4, a^3-b^3=100$을 대입해 $ab$를 구한다.",
    "decisiveStep": "$64+12ab=100$에서 일차방정식을 풀어 $ab=3$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): a-b와 a^3-b^3에서 ab 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈 공식의 변형에 의하여"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "$100=4^3+3ab\\cdot 4=64+12ab$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 차 변형 공식에 주어진 값을 대입해 ab를 구함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$a-b=4$, $a^3-b^3=100$일 때"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식",
    "tags": [
      "객관식",
      "항등식"
    ],
    "content": "등식 $(a+2b)x+(2a-b)=5x+5$가 $x$에 대한 항등식일 때, 상수 $a$, $b$에 대하여 $a^2+b^2$의 값을 구하면? [3.3점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$x$에 대한 항등식이므로 양변의 $x$의 계수와 상수항을 비교하면\n$$a+2b=5, \\quad 2a-b=5$$\n두 식을 연립하여 풀면 $4a-2b=10$과 $a+2b=5$를 더해 $5a=15$, 즉 $a=3$, $b=1$이다.\n따라서 $a^2+b^2=3^2+1^2=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차항등식의 계수 비교와 연립방정식으로 a^2+b^2을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교와 연립일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $(a, b)$ 순서쌍 선택을 연립 계수 비교 후 $a^2+b^2$ 계산으로 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "양변의 일차항 계수와 상수항을 비교해 $a+2b=5, 2a-b=5$를 연립한 뒤 $a^2+b^2$을 계산한다.",
    "decisiveStep": "연립방정식으로 $a=3, b=1$을 구해 $a^2+b^2=10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리와 인수분해",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-007(DIRECT_ACTIVE): 항등식 계수 비교 후 a^2+b^2 계산"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "양변의 $x$의 계수와 상수항을 비교하면"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "등식 $(a+2b)x+(2a-b)=5x+5$가 $x$에 대한 항등식일 때",
            "evidenceType": "EXPLICIT",
            "justification": "항등식 계수 비교로 연립방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "두 식을 연립하여 풀면"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-007"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 나눗셈",
    "tags": [
      "객관식",
      "다항식",
      "나머지"
    ],
    "content": "다항식 $f(x)$를 $3x+2$로 나눈 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $f(x)$를 $x+\\dfrac{2}{3}$로 나눈 몫과 나머지를 차례로 나열한 것은? [3.5점]",
    "choices": [
      "$Q(x), R$",
      "$\\dfrac{1}{3}Q(x), R$",
      "$\\dfrac{1}{3}Q(x), \\dfrac{1}{3}R$",
      "$3Q(x), 3R$",
      "$3Q(x), R$"
    ],
    "answer": "⑤",
    "solution": "나눗셈의 검산식에 의하여\n$$f(x)=(3x+2)Q(x)+R=3\\left(x+\\frac{2}{3}\\right)Q(x)+R=\\left(x+\\frac{2}{3}\\right)\\{3Q(x)\\}+R$$\n이다. 따라서 $f(x)$를 $x+\\dfrac{2}{3}$로 나눈 몫은 $3Q(x)$, 나머지는 $R$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식으로 나눈 몫과 나머지의 비례 관계를 역방향으로 묻는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x-a$에서 $kx-ka$로 바꾸던 방향을 반대로 $3x+2$에서 $x+\\frac{2}{3}$로 바꾸어 몫이 $3$배가 됨을 확인하게 했다.",
    "level": "중하",
    "primaryMethod": "$3x+2=3\\left(x+\\frac{2}{3}\\right)$로 묶어 $3$을 $Q(x)$에 결합해 몫 $3Q(x)$와 나머지 $R$을 구한다.",
    "decisiveStep": "나누는 식이 $\\frac{1}{3}$배가 되면 몫은 $3$배가 되고 나머지는 그대로임을 식 변형으로 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-005(DIRECT_ACTIVE): 3x+2에서 x+2/3로의 나눗셈 변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나눈 몫과 나머지를 차례로 나열한 것은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "f(x)=(3x+2)Q(x)+R=3\\left(x+\\frac{2}{3}\\right)Q(x)+R",
            "evidenceType": "IMPLIED",
            "justification": "검산식에서 상수 3을 몫 Q(x)로 이동시킴"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $3x+2$로 나눈 몫을 $Q(x)$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "rpmPrimaryRecordId": "H1-RPM-005"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "음수의 제곱근",
    "tags": [
      "객관식",
      "복소수",
      "제곱근"
    ],
    "content": "$\\sqrt{(-5)^2}-\\sqrt{-3}\\sqrt{-12}+\\dfrac{\\sqrt{8}}{\\sqrt{-2}}+\\dfrac{\\sqrt{-8}}{\\sqrt{2}}$를 간단히 하면? (단, $i=\\sqrt{-1}$이다.) [3.5점]",
    "choices": [
      "$-1$",
      "$1$",
      "$5$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "각 항을 $i$를 이용하여 정리하면\n$$\\sqrt{(-5)^2}=|-5|=5$$\n$$\\sqrt{-3}\\sqrt{-12}=(\\sqrt{3}i)(\\sqrt{12}i)=\\sqrt{36}i^2=-6$$\n$$\\frac{\\sqrt{8}}{\\sqrt{-2}}=\\frac{2\\sqrt{2}}{\\sqrt{2}i}=\\frac{2}{i}=-2i, \\quad \\frac{\\sqrt{-8}}{\\sqrt{2}}=\\frac{2\\sqrt{2}i}{\\sqrt{2}}=2i$$\n따라서 구하는 식의 값은 $5-(-6)+(-2i)+2i=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 성질을 이용해 복소수 식을 간단히 하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근을 i로 변환해 계산하는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 곱셈 앞 부호를 $-$로 바꾸어 부호 실수를 유도하도록 개선한 문항이다.",
    "level": "중하",
    "primaryMethod": "음수의 제곱근을 $\\sqrt{a}i$ 형태로 고쳐 계산하되 $-\\sqrt{-3}\\sqrt{-12}$의 부호에 유의한다.",
    "decisiveStep": "$\\sqrt{-3}\\sqrt{-12}=-6$을 빼므로 $+6$이 되고, 두 분수 항 $-2i+2i$가 소거된다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-023(DIRECT_ACTIVE): 음수의 제곱근 곱셈·나눗셈 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{(-5)^2}=|-5|=5"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "각 항을 $i$를 이용하여 정리하면",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i로 변환해 계산함"
          }
        ],
        "given": [
          {
            "term": "음수",
            "src": "stem",
            "quote": "$\\sqrt{(-5)^2}-\\sqrt{-3}\\sqrt{-12}+\\dfrac{\\sqrt{8}}{\\sqrt{-2}}+\\dfrac{\\sqrt{-8}}{\\sqrt{2}}$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_NEGATIVE_ROOT",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-023"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "근과 계수의 관계",
    "tags": [
      "객관식",
      "이차방정식",
      "근과계수의관계"
    ],
    "content": "$x$에 대한 이차방정식 $2x^2+4x-3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha+1}+\\dfrac{\\alpha}{\\beta+1}$의 값을 구하면? [3.7점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=-2$, $\\alpha\\beta=-\\dfrac{3}{2}$이다.\n통분하면\n$$\\frac{\\beta}{\\alpha+1}+\\frac{\\alpha}{\\beta+1}=\\frac{\\beta(\\beta+1)+\\alpha(\\alpha+1)}{(\\alpha+1)(\\beta+1)}=\\frac{(\\alpha^2+\\beta^2)+(\\alpha+\\beta)}{\\alpha\\beta+(\\alpha+\\beta)+1}$$\n여기서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(-2)^2-2\\left(-\\frac{3}{2}\\right)=7$이므로\n$$\\frac{7+(-2)}{-\\frac{3}{2}+(-2)+1}=\\frac{5}{-\\frac{5}{2}}=-2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계를 이용해 분수 대칭식을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대칭식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $\\alpha^2\\beta+\\alpha\\beta^2$ 계산을 통분이 필요한 분수 대칭식 $\\frac{\\beta}{\\alpha+1}+\\frac{\\alpha}{\\beta+1}$로 발전시켰다.",
    "level": "중",
    "primaryMethod": "주어진 분수식을 통분해 $\\alpha^2+\\beta^2, \\alpha+\\beta, \\alpha\\beta$로 나타낸 뒤 근과 계수의 관계를 대입한다.",
    "decisiveStep": "분자 $\\alpha^2+\\beta^2+\\alpha+\\beta=5$, 분모 $\\alpha\\beta+\\alpha+\\beta+1=-\\frac{5}{2}$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_BINDING_GAP): 근과 계수의 관계 분수 대칭식 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "\\frac{\\beta}{\\alpha+1}+\\frac{\\alpha}{\\beta+1}=\\frac{\\beta(\\beta+1)+\\alpha(\\alpha+1)}{(\\alpha+1)(\\beta+1)}"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=-2$, $\\alpha\\beta=-\\dfrac{3}{2}$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "근과 계수의 관계로 합과 곱을 구해 통분식에 대입함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2+4x-3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-029"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해의 활용",
    "tags": [
      "객관식",
      "인수분해"
    ],
    "content": "$\\dfrac{202^3+1}{202^2-201}+\\dfrac{202^3-1}{202^2+203}$의 값을 구하면? [4점]",
    "choices": [
      "$201$",
      "$202$",
      "$203$",
      "$404$",
      "$406$"
    ],
    "answer": "④",
    "solution": "$x=202$라 하면 $201=x-1$, $203=x+1$이므로\n$$x^2-201=x^2-x+1, \\quad x^2+203=x^2+x+1$$\n이다. 세제곱의 합과 차 공식을 적용하면\n$$\\frac{x^3+1}{x^2-x+1}+\\frac{x^3-1}{x^2+x+1}=(x+1)+(x-1)=2x=2\\times 202=404$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 세제곱 합·차 인수분해 공식을 이용한 수의 계산 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 및 약분만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈 약분으로 $1$이 나오던 구조를 세제곱 합과 차의 덧셈 구조($2x=404$)로 변형했다.",
    "level": "중",
    "primaryMethod": "$202=x$로 치환하고 $201=x-1, 203=x+1$로 나타내어 분모를 $x^2-x+1, x^2+x+1$로 정리한다.",
    "decisiveStep": "두 분수가 각각 $x+1$과 $x-1$로 약분되어 합이 $2x=404$가 된다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-018(DIRECT_ACTIVE): 치환을 이용한 세제곱 합·차 수의 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "약분",
            "src": "solution",
            "quote": "\\frac{x^3+1}{x^2-x+1}+\\frac{x^3-1}{x^2+x+1}=(x+1)+(x-1)=2x"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "세제곱의 합과 차 공식을 적용하면",
            "evidenceType": "IMPLIED",
            "justification": "x^3+1과 x^3-1 인수분해로 분모를 약분함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$\\dfrac{202^3+1}{202^2-201}+\\dfrac{202^3-1}{202^2+203}$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "rpmPrimaryRecordId": "H1-RPM-018"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수의 그래프와 직선",
    "tags": [
      "객관식",
      "이차함수",
      "직선",
      "판별식"
    ],
    "content": "직선 $y=2x+m$이 이차함수 $y=x^2-2x+5$의 그래프와 접할 때, 상수 $m$의 값과 접점의 $x$좌표의 합을 구하면? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-2x+5=2x+m$, 즉 $x^2-4x+5-m=0$이 중근을 가져야 하므로\n$$\\frac{D}{4}=(-2)^2-(5-m)=m-1=0 \\implies m=1$$\n$m=1$을 대입하면 $x^2-4x+4=(x-2)^2=0$이므로 접점의 $x$좌표는 $2$이다.\n따라서 구하는 합은 $1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 접점 조건으로부터 m과 접점 x좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D=0과 중근 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 $k$의 합만 묻던 형태를 상수 $m$과 접점의 $x$좌표를 모두 구해 합하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "연립방정식 $x^2-4x+5-m=0$의 판별식 $D=0$으로 $m=1$을 구하고 그때의 중근 $x=2$를 더한다.",
    "decisiveStep": "중근 조건에서 $m=1$을 얻고 $(x-2)^2=0$에서 접점의 $x$좌표 $2$를 함께 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 접선 조건으로 상수와 접점 좌표 구하기"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x+m$이 이차함수 $y=x^2-2x+5$의 그래프와 접할 때"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\frac{D}{4}=(-2)^2-(5-m)=m-1=0",
            "evidenceType": "IMPLIED",
            "justification": "접할 조건 D/4=0으로 m을 결정하고 중근을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+5$의 그래프와"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "중근을 가져야 하므로"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "복잡한 식의 인수분해",
    "tags": [
      "객관식",
      "인수분해",
      "완전제곱식"
    ],
    "content": "다항식 $(x-1)(x+1)(x+3)(x+5)+k$가 $(x^2+4x+a)^2$으로 인수분해될 때, 두 상수 $a$, $k$에 대하여 $a+k$의 값을 구하면? [4.3점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "③",
    "solution": "상수항의 합이 같도록 두 일차식씩 짝지어 전개하면\n$$\\{(x-1)(x+5)\\}\\{(x+1)(x+3)\\}+k=(x^2+4x-5)(x^2+4x+3)+k$$\n$x^2+4x=t$로 치환하면\n$$(t-5)(t+3)+k=t^2-2t-15+k$$\n이 식이 $(t+a)^2=t^2+2at+a^2$과 같아야 하므로\n$$2a=-2, \\quad -15+k=a^2$$\n따라서 $a=-1$, $k=15+1=16$이고 $a+k=-1+16=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 이용해 사차식이 완전제곱식이 되도록 하는 상수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝지어 전개 후 치환·계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k$만 구하던 문제에 완전제곱식 내부 상수 $a$까지 함께 구해 $a+k$를 계산하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "상수항의 합이 $4$로 같게 짝지어 $t=x^2+4x$로 치환한 뒤 $(t+a)^2$과 계수를 비교한다.",
    "decisiveStep": "$t^2-2t-15+k=(t+a)^2$에서 $a=-1$과 $k=16$을 동시에 결정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해",
      "l4": "공통인수 묶기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-013(DIRECT_ACTIVE): 치환 후 완전제곱식 계수 결정"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "이 식이 $(t+a)^2=t^2+2at+a^2$과 같아야 하므로"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$(x^2+4x+a)^2$으로 인수분해될 때",
            "evidenceType": "EXPLICIT",
            "justification": "공통부분 x^2+4x 치환 후 완전제곱식 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-1)(x+1)(x+3)(x+5)+k$가"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_FACTORIZATION_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-015",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식의 판별식",
    "tags": [
      "객관식",
      "이차방정식",
      "판별식"
    ],
    "content": "이차방정식 $x^2+2(k-1)x+k+5=0$은 중근을 갖고, 이차방정식 $kx^2-4x+2=0$은 허근을 가질 때, 실수 $k$의 값을 구하면? [4.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 이차방정식이 중근을 가지므로\n$$\\frac{D_1}{4}=(k-1)^2-(k+5)=k^2-3k-4=(k-4)(k+1)=0$$\n따라서 $k=4$ 또는 $k=-1$이다.\n두 번째 이차방정식 $kx^2-4x+2=0$이 허근을 가지려면 $k\\ne 0$이고\n$$\\frac{D_2}{4}=(-2)^2-2k=4-2k<0 \\implies k>2$$\n이어야 한다.\n두 조건을 모두 만족시키는 실수 $k$의 값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 판별식 조건을 연립해 실수 k를 결정하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 판별식 계산과 교집합 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째 식을 일차 조건 대신 이차 조건 $(k-4)(k+1)=0$으로 구성해 두 후보 중 허근 조건으로 걸러내게 했다.",
    "level": "중",
    "primaryMethod": "첫째 방정식의 $D_1=0$에서 이차방정식으로 $k$ 후보 둘을 얻고 둘째 방정식의 $D_2<0$으로 $k>2$를 적용한다.",
    "decisiveStep": "$k^2-3k-4=0$의 두 해 $4, -1$ 중 $4-2k<0$을 만족하는 $k=4$를 택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 판별식",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 이차 판별식 D1=0과 일차 판별식 D2<0 결합"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\frac{D_1}{4}=(k-1)^2-(k+5)=k^2-3k-4=(k-4)(k+1)=0",
            "evidenceType": "IMPLIED",
            "justification": "두 방정식에 각각 판별식 조건을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+2(k-1)x+k+5=0$은 중근을 갖고"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "허근을 가질 때"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "켤레근과 근과 계수의 관계",
    "tags": [
      "객관식",
      "이차방정식",
      "복소수",
      "켤레복소수"
    ],
    "content": "이차방정식 $x^2-(m-n)x+m+2n=0$의 한 근이 $1+2i$일 때, 실수 $m$, $n$에 대하여 $m^2+n^2$의 값을 구하면? (단, $i=\\sqrt{-1}$이다.) [4.5점]",
    "choices": [
      "$5$",
      "$8$",
      "$10$",
      "$13$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$m, n$이 실수이므로 계수가 모두 실수이다. 따라서 한 근이 $1+2i$이면 다른 한 근은 켤레복소수 $1-2i$이다.\n근과 계수의 관계에 의하여\n$$m-n=(1+2i)+(1-2i)=2$$\n$$m+2n=(1+2i)(1-2i)=1+4=5$$\n두 식을 빼면 $-3n=-3$이므로 $n=1$, $m=3$이다.\n따라서 $m^2+n^2=3^2+1^2=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 이차방정식의 켤레근 성질과 연립방정식으로 m^2+n^2을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 판정과 근과 계수의 관계 연립만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레근 $1+2i$에 대해 $m-n, m+2n$의 선형 연립방정식을 풀고 $m^2+n^2$을 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "실계수 이차방정식의 켤레근 $1-2i$를 찾아 $m-n=2, m+2n=5$를 연립해 $m, n$을 구한다.",
    "decisiveStep": "두 켤레근의 합 $2$와 곱 $5$로 $m=3, n=1$을 구한 뒤 $m^2+n^2$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "이차방정식의 허근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "high1.json H1-RPM-031(DIRECT_BINDING_GAP): 켤레근과 연립방정식을 결합한 계수 결정"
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
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $m$, $n$에 대하여 $m^2+n^2$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "다른 한 근은 켤레복소수 $1-2i$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "실계수 이차방정식의 켤레근 성질 적용"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-(m-n)x+m+2n=0$의 한 근이 $1+2i$일 때"
          }
        ],
        "condition": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수의 최대·최소 활용",
    "tags": [
      "객관식",
      "이차함수",
      "최솟값"
    ],
    "content": "지면으로부터 $15\\,\\mathrm{m}$의 높이에서 똑바로 위로 던져 올린 공의 $t$초 후의 지면으로부터의 높이를 $h(t)\\,\\mathrm{m}$라 하면 $h(t)=-5t^2+20t+15$인 관계가 성립한다. $1\\le t\\le 4$에서 이 공의 최고 높이와 최저 높이의 합을 구하면? [4.7점]",
    "choices": [
      "$35$",
      "$40$",
      "$45$",
      "$48$",
      "$50$"
    ],
    "answer": "⑤",
    "solution": "$h(t)=-5t^2+20t+15=-5(t-2)^2+35$이다.\n$1\\le t\\le 4$에서 대칭축 $t=2$가 구간에 포함되므로\n최고 높이는 $t=2$일 때 $h(2)=35\\,\\mathrm{m}$이고,\n최저 높이는 대칭축에서 가장 먼 $t=4$일 때 $h(4)=-5(4-2)^2+35=15\\,\\mathrm{m}$이다.\n따라서 최고 높이와 최저 높이의 합은 $35+15=50$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 범위에서 이차함수의 최댓값과 최솟값의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형과 구간 양 끝값 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 꼭짓점 $(a, b)$ 좌표를 묻던 문항에 시간 구간 $1\\le t\\le 4$를 추가해 최대·최소의 합을 구하게 했다.",
    "level": "중",
    "primaryMethod": "$h(t)=-5(t-2)^2+35$로 표준형을 구한 뒤 구간 $[1, 4]$에서 최댓값 $h(2)$와 최솟값 $h(4)$를 더한다.",
    "decisiveStep": "대칭축 $t=2$가 구간 $[1, 4]$ 안에 있으므로 최댓값 $35$, 구간의 먼 끝 $t=4$에서 최솟값 $15$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): 제한 범위 [1, 4]에서의 이차함수 최대·최소 활용"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "최저 높이는 대칭축에서 가장 먼 $t=4$일 때 $h(4)=-5(4-2)^2+35=15\\,\\mathrm{m}$이다."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$h(t)=-5t^2+20t+15=-5(t-2)^2+35$이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차함수를 표준형으로 변형해 대칭축과 구간 양 끝값을 비교함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "대칭축 $t=2$가 구간에 포함되므로"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형",
    "tags": [
      "객관식",
      "다항식",
      "곱셈공식",
      "역수"
    ],
    "content": "$0$이 아닌 세 실수 $a, b, c$에 대하여 $a+b+c=2$, $ab+bc+ca=-1$, $abc=-2$일 때, $\\dfrac{1}{a^2}+\\dfrac{1}{b^2}+\\dfrac{1}{c^2}$의 값을 구하면? [4.7점]",
    "choices": [
      "$\\dfrac{5}{4}$",
      "$\\dfrac{7}{4}$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{11}{4}$",
      "$\\dfrac{13}{4}$"
    ],
    "answer": "③",
    "solution": "주어진 조건에서\n$$\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}=\\frac{ab+bc+ca}{abc}=\\frac{-1}{-2}=\\frac{1}{2}$$\n$$\\frac{1}{ab}+\\frac{1}{bc}+\\frac{1}{ca}=\\frac{a+b+c}{abc}=\\frac{2}{-2}=-1$$\n이다. 따라서 곱셈 공식의 변형에 의하여\n$$\\frac{1}{a^2}+\\frac{1}{b^2}+\\frac{1}{c^2}=\\left(\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}\\right)^2-2\\left(\\frac{1}{ab}+\\frac{1}{bc}+\\frac{1}{ca}\\right)=\\left(\\frac{1}{2}\\right)^2-2(-1)=\\frac{1}{4}+2=\\frac{9}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 수의 기본 대칭식으로부터 역수 제곱의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 세 변수 제곱합 곱셈공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}$가 직접 주어지던 형태를 $ab+bc+ca, abc$에서 스스로 도출하도록 조건을 재설계했다.",
    "level": "중상",
    "primaryMethod": "$\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}$와 $\\frac{1}{ab}+\\frac{1}{bc}+\\frac{1}{ca}$를 먼저 구한 뒤 세 항의 제곱합 변형 공식을 적용한다.",
    "decisiveStep": "역수의 합 $\\frac{1}{2}$과 두 개씩의 곱의 합 $-1$을 $a, b, c$의 대칭식에서 먼저 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 세 실수 대칭식을 이용한 역수 제곱합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "역수",
            "src": "stem",
            "quote": "$\\dfrac{1}{a^2}+\\dfrac{1}{b^2}+\\dfrac{1}{c^2}$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "따라서 곱셈 공식의 변형에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "세 항의 제곱합 곱셈공식 변형을 적용함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 세 실수 $a, b, c$에 대하여"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "고차식의 인수분해",
    "tags": [
      "객관식",
      "인수분해",
      "정수"
    ],
    "content": "다항식 $x^3+ax^2+(2a+8)x+24$가 계수가 모두 정수인 세 일차식의 곱으로 인수분해되도록 하는 정수 $a$의 개수를 구하면? [5.5점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$P(x)=x^3+ax^2+(2a+8)x+24$라 하면 $P(-2)=-8+4a-4a-16+24=0$이므로 $P(x)$는 $x+2$를 인수로 갖는다.\n조립제법을 이용하면\n$$P(x)=(x+2)\\{x^2+(a-2)x+12\\}$$\n이다. $x^2+(a-2)x+12$가 계수가 정수인 두 일차식의 곱 $(x+\\alpha)(x+\\beta)$로 인수분해되려면 정수 $\\alpha, \\beta$가 $\\alpha\\beta=12$, $\\alpha+\\beta=a-2$를 만족해야 한다.\n$\\alpha\\beta=12$인 두 정수의 순서쌍 $\\{\\alpha, \\beta\\}$는 $\\{1, 12\\}, \\{2, 6\\}, \\{3, 4\\}, \\{-1, -12\\}, \\{-2, -6\\}, \\{-3, -4\\}$의 $6$가지이고, 각 경우 $\\alpha+\\beta$의 값은 $\\pm 13, \\pm 8, \\pm 7$로 모두 다르다.\n따라서 구하는 정수 $a=\\alpha+\\beta+2$의 개수는 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식의 인수정리 인수분해와 정수 약수쌍 개수를 결합한 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 약수 순서쌍 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $2$이던 다항식을 $1$로 바꾸고 이차 인수의 상수항을 $12$로 재구성해 약수쌍 분류를 수행하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$P(-2)=0$으로 $x+2$를 묶어 낸 뒤 이차식 $x^2+(a-2)x+12$가 정수 계수로 인수분해되는 $12$의 약수쌍을 센다.",
    "decisiveStep": "$\\alpha\\beta=12$인 정수쌍의 합 $\\alpha+\\beta$가 모두 서로 다른 $6$개임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해",
      "l4": "공통인수 묶기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-013(DIRECT_ACTIVE): 정수 계수 세 일차식 곱 조건의 정수 a 개수"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "세 일차식의 곱으로 인수분해되도록 하는",
            "evidenceType": "IMPLIED",
            "justification": "인수정리와 조립제법 후 이차식의 정수 인수분해 조건 적용"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3+ax^2+(2a+8)x+24$가"
          }
        ],
        "condition": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 이용하면"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수의 성질",
    "tags": [
      "객관식",
      "복소수",
      "켤레복소수"
    ],
    "content": "$0$이 아닌 복소수 $\\alpha$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\alpha}$는 $\\alpha$의 켤레복소수이다.) [5점]\n<보기>\nㄱ. $\\alpha^2=\\overline{\\alpha}^2$이면 $\\alpha$는 실수이다.\nㄴ. $\\alpha+\\overline{\\alpha}=0$이면 $\\alpha^2$은 음의 실수이다.\nㄷ. $\\alpha+\\dfrac{1}{\\alpha}$이 실수이면 $\\alpha$는 실수이거나 $\\alpha\\overline{\\alpha}=1$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$\\alpha=x+yi$ ($x, y$는 실수, $\\alpha\\ne 0$)라 하자.\nㄱ. $\\alpha=i$이면 $\\alpha^2=-1$, $\\overline{\\alpha}^2=(-i)^2=-1$로 같지만 $\\alpha$는 실수가 아니다. (거짓)\nㄴ. $\\alpha+\\overline{\\alpha}=2x=0$에서 $x=0$이고 $\\alpha\\ne 0$이므로 $y\\ne 0$이다. 따라서 $\\alpha=yi$이고 $\\alpha^2=-y^2<0$인 음의 실수이다. (참)\nㄷ. $\\alpha+\\dfrac{1}{\\alpha}$이 실수이면 $\\alpha+\\dfrac{1}{\\alpha}=\\overline{\\alpha+\\dfrac{1}{\\alpha}}=\\overline{\\alpha}+\\dfrac{1}{\\overline{\\alpha}}$이므로\n$$(\\alpha-\\overline{\\alpha})-\\frac{\\alpha-\\overline{\\alpha}}{\\alpha\\overline{\\alpha}}=(\\alpha-\\overline{\\alpha})\\left(1-\\frac{1}{\\alpha\\overline{\\alpha}}\\right)=0$$\n따라서 $\\alpha=\\overline{\\alpha}$($\\alpha$는 실수) 또는 $\\alpha\\overline{\\alpha}=1$이다. (참)\n그러므로 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "<보기>가 발문에 텍스트로 포함되어 켤레복소수 명제의 참·거짓을 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반례 제시 및 켤레복소수 동치 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 3개 명제를 모두 새로운 켤레복소수 명제($\\alpha^2=\\overline{\\alpha}^2$, $\\alpha+\\overline{\\alpha}=0$, $\\alpha+\\frac{1}{\\alpha}\\in\\mathbb{R}$)로 교체했다.",
    "level": "중상",
    "primaryMethod": "ㄱ은 순허수 반례($\\alpha=i$)로 거짓임을 보이고, ㄴ은 $x=0, y\\ne 0$ 조건으로, ㄷ은 $z=\\overline{z}$ 실수 조건으로 증명한다.",
    "decisiveStep": "ㄷ에서 $\\alpha+\\frac{1}{\\alpha}=\\overline{\\alpha}+\\frac{1}{\\overline{\\alpha}}$를 $(\\alpha-\\overline{\\alpha})(1-\\frac{1}{\\alpha\\overline{\\alpha}})=0$으로 인수분해한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-024(DIRECT_ACTIVE): 켤레복소수 성질 명제 진위 판별"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{\\alpha}$는 $\\alpha$의 켤레복소수이다."
          }
        ],
        "method": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "따라서 $\\alpha=\\overline{\\alpha}$($\\alpha$는 실수) 또는 $\\alpha\\overline{\\alpha}=1$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "z=bar(z) 실수 조건으로 ㄷ의 동치 조건을 유도함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 복소수 $\\alpha$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "음수",
            "src": "solution",
            "quote": "$\\alpha^2=-y^2<0$인 음의 실수이다."
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-024"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱과 주기",
    "tags": [
      "객관식",
      "복소수",
      "켤레복소수",
      "거듭제곱"
    ],
    "content": "자연수 $n$과 $0$이 아닌 복소수 $z$에 대하여 $f(n)=\\left\\{\\dfrac{(z-\\overline{z})i-(z+\\overline{z})i^3}{2z}\\right\\}^n$이라 할 때, $f(1)+f(2)+f(3)+\\cdots+f(2019)$의 값을 구하면? (단, $\\overline{z}$는 $z$의 켤레복소수이고, $i=\\sqrt{-1}$이다.) [5.5점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$-i$",
      "$i$"
    ],
    "answer": "①",
    "solution": "$z=a+bi$ ($a, b$는 실수)라 하면 $z+\\overline{z}=2a$, $z-\\overline{z}=2bi$이고 $i^3=-i$이므로\n$$\\frac{(z-\\overline{z})i-(z+\\overline{z})i^3}{2z}=\\frac{2bi\\cdot i-2a(-i)}{2z}=\\frac{-2b+2ai}{2z}=\\frac{2i(a+bi)}{2(a+bi)}=i$$\n이다. 따라서 $f(n)=i^n$이다.\n$i+i^2+i^3+i^4=i-1-i+1=0$이고 $2019=4\\times 504+3$이므로\n$$f(1)+f(2)+\\cdots+f(2019)=i+i^2+i^3=i-1-i=-1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 식을 간단히 해 i의 거듭제곱 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 대입 약분과 4주기 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3의 배수 10개 항 합($0$)을 $f(1)$부터 $f(2019)$까지의 $4$주기 연속 합($-1$)으로 구조 전환한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$z=a+bi$를 대입해 괄호 안의 식이 $i$로 약분됨을 보인 뒤 $i^n$의 $4$주기 합으로 $2019$항을 계산한다.",
    "decisiveStep": "분자 $(z-\\overline{z})i-(z+\\overline{z})i^3=2i(a+bi)=2iz$임을 발견해 $f(n)=i^n$으로 단순화한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): 복소수 식 단순화 후 i^n의 2019항 합 계산"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "따라서 $f(n)=i^n$이다."
          }
        ],
        "method": [
          {
            "term": "약분",
            "src": "solution",
            "quote": "\\frac{2i(a+bi)}{2(a+bi)}=i",
            "evidenceType": "IMPLIED",
            "justification": "z=a+bi 대입 후 분자·분모 공통인수 z를 약분함"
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
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{z}$는 $z$의 켤레복소수이고"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "항상 성립하는 이차부등식",
    "tags": [
      "단답형",
      "이차함수",
      "판별식",
      "정수"
    ],
    "content": "단답형 1. 모든 실수 $x$에 대하여 $-x^2+2kx-3k-4<0$이 항상 성립하도록 하는 정수 $k$의 개수를 구하시오. [4점]",
    "choices": [],
    "answer": "$4$",
    "solution": "주어진 부등식의 양변에 $-1$을 곱하면 모든 실수 $x$에 대하여\n$$x^2-2kx+3k+4>0$$\n이 항상 성립해야 한다. 따라서 이차방정식 $x^2-2kx+3k+4=0$의 판별식 $D<0$이어야 하므로\n$$\\frac{D}{4}=(-k)^2-(3k+4)=k^2-3k-4=(k-4)(k+1)<0$$\n$$-1<k<4$$\n이를 만족시키는 정수 $k$는 $0, 1, 2, 3$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모든 실수 x에 대해 이차부등식이 성립할 판별식 조건으로 정수 개수를 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 반전과 판별식 이차부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 음수 부등식 $-x^2+2kx-3k-4<0$으로 바꾸고 최솟값이 아닌 정수 $k$의 개수를 묻도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "양변에 $-1$을 곱해 $x^2-2kx+3k+4>0$으로 만든 뒤 판별식 $\\frac{D}{4}<0$의 정수 해 개수를 센다.",
    "decisiveStep": "$k^2-3k-4<0$에서 $-1<k<4$를 구하고 경계를 제외한 정수 $0, 1, 2, 3$의 $4$개를 답한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 판별식",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 항상 성립하는 이차부등식 조건의 정수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_EXACT_INT_COUNT",
      "COND_REAL_COEFFICIENT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 하므로",
            "evidenceType": "EXPLICIT",
            "justification": "모든 실수 x에 대해 이차식>0 조건으로 D/4<0 적용"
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
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-052",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 수치대입법",
    "tags": [
      "단답형",
      "항등식",
      "수치대입법"
    ],
    "content": "단답형 2. 다항식 $P(x)$에 대하여 등식 $(x-2)(x^2-5)P(x)=x^4+ax^2+b$가 $x$의 값에 관계없이 항상 성립할 때, $a+b$의 값을 구하시오. (단, $a, b$는 상수이다.) [5점]",
    "choices": [],
    "answer": "$11$",
    "solution": "주어진 등식은 $x$에 대한 항등식이므로\n$x=2$를 대입하면 $0=16+4a+b$\n$x^2=5$를 대입하면 $0=25+5a+b$\n두 식을 연립하여 빼면 $9+a=0$에서 $a=-9$이고, $b=-16-4(-9)=20$이다.\n따라서 $a+b=-9+20=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식에 x=2와 x^2=5를 대입해 미정계수 합을 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법과 연립일차방정식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+1$ 인수를 $x-2$로 바꾸어 $a+b=-1$이 아닌 비자명한 값 $a+b=11$이 나오도록 재설계했다.",
    "level": "중",
    "primaryMethod": "$x=2$와 $x^2=5$를 각각 대입해 $4a+b=-16$, $5a+b=-25$를 연립한다.",
    "decisiveStep": "$x=\\pm\\sqrt{5}$ 대신 $x^2=5$를 통째로 대입해 연립식을 세운다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리와 인수분해",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): (x-2)(x^2-5)P(x) 항등식 수치대입"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "따라서 $a+b=-9+20=11$이다."
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=2$를 대입하면 $0=16+4a+b$",
            "evidenceType": "IMPLIED",
            "justification": "x=2와 x^2=5를 대입해 연립방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "주어진 등식은 $x$에 대한 항등식이므로"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-008"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "치환을 이용한 이차함수의 최대·최소",
    "tags": [
      "서술형",
      "이차함수",
      "최솟값"
    ],
    "content": "서술형 1. $-2\\le x\\le 1$에서 함수 $y=(x^2+2x-1)^2-2(x^2+2x-1)+3$의 최댓값과 최솟값의 합을 구하시오. (풀이 과정을 자세히 쓰시오.) [7점]",
    "choices": [],
    "answer": "$13$",
    "solution": "$x^2+2x-1=t$로 치환하면\n$$t=(x+1)^2-2$$\n$-2\\le x\\le 1$에서 $x=-1$일 때 $t$의 최솟값은 $-2$, $x=1$일 때 $t$의 최댓값은 $1^2+2(1)-1=2$이므로\n$$-2\\le t\\le 2$$\n이다. 이제 주어진 함수는\n$$y=t^2-2t+3=(t-1)^2+2$$\n이고, $-2\\le t\\le 2$에서\n$t=1$일 때 최솟값은 $2$,\n$t=-2$일 때 최댓값은 $(-2-1)^2+2=11$이다.\n따라서 최댓값과 최솟값의 합은 $11+2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분 치환 후 새 변수의 범위를 구해 이차함수의 최대·최소를 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이중 표준형 변환과 범위 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환식 $t$의 대칭축이 구간 내부에 있도록 $[-2, 1]$로 재구성해 범위 산정 실수를 검증하게 한 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$t=x^2+2x-1$의 치역 $-2\\le t\\le 2$를 먼저 구한 뒤 $y=(t-1)^2+2$의 최댓값과 최솟값을 구한다.",
    "decisiveStep": "내부 이차식 $t=(x+1)^2-2$의 꼭짓점 $x=-1$이 $[-2, 1]$에 포함되어 $t$의 최솟값이 $-2$가 됨을 정확히 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): 치환형 사차함수의 제한 범위 최대·최소"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=t^2-2t+3=(t-1)^2+2$",
            "evidenceType": "IMPLIED",
            "justification": "t의 범위를 먼저 구한 뒤 y를 t에 대한 표준형으로 변환함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $y=(x^2+2x-1)^2-2(x^2+2x-1)+3$의"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "복잡한 다항식의 인수분해",
    "tags": [
      "서술형",
      "인수분해",
      "다항식"
    ],
    "content": "서술형 2. 다항식 $(x+y-z)^3-x^3-y^3+z^3$을 인수분해하시오. (풀이 과정을 자세히 쓰시오.) [7점]",
    "choices": [],
    "answer": "$3(x+y)(y-z)(x-z)$",
    "solution": "$(x+y-z)^3-x^3-y^3+z^3=\\{(x+y-z)^3+z^3\\}-(x^3+y^3)$으로 묶어 인수분해하면\n$$(x+y-z)^3+z^3=(x+y)\\{(x+y-z)^2-(x+y-z)z+z^2\\}$$\n$$x^3+y^3=(x+y)(x^2-xy+y^2)$$\n따라서 공통인수 $(x+y)$로 묶으면\n$$(x+y)\\{(x+y)^2-2(x+y)z+z^2-(x+y)z+z^2+z^2-(x^2-xy+y^2)\\}$$\n$$=(x+y)\\{x^2+2xy+y^2-3(x+y)z+3z^2-x^2+xy-y^2\\}$$\n$$=(x+y)(3xy-3xz-3yz+3z^2)=3(x+y)\\{x(y-z)-z(y-z)\\}=3(x+y)(y-z)(x-z)$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 합·차 공식과 공통인수 묶기로 삼변수 다항식을 인수분해하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 공식 적용과 공통인수 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$+z$ 대신 $-z$가 포함된 $(x+y-z)^3-x^3-y^3+z^3$으로 부호 구조를 변형한 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "$(x+y-z)^3+z^3$과 $x^3+y^3$으로 두 쌍을 묶어 공통인수 $(x+y)$를 끌어낸 뒤 내부 이차식을 인수분해한다.",
    "decisiveStep": "공통인수 $(x+y)$를 묶어 낸 뒤 $3(xy-xz-yz+z^2)=3(y-z)(x-z)$로 완전 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해",
      "l4": "공통인수 묶기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-013(DIRECT_ACTIVE): 세 변수 세제곱식의 부호 변형 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하시오."
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(x+y-z)^3+z^3=(x+y)\\{(x+y-z)^2-(x+y-z)z+z^2\\}",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 공식으로 공통인수 (x+y)를 추출함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x+y-z)^3-x^3-y^3+z^3$을"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 복소수 허근 결합",
    "tags": [
      "서술형",
      "다항식",
      "나머지정리",
      "복소수"
    ],
    "content": "서술형 3. 두 이차다항식 $f(x)=x^2+px+q=(x-1)Q_1(x)+2$, $g(x)=x^2+sx+t=(x-2)Q_2(x)+2$에 대하여 이차방정식 $x^2+x+1=0$의 한 근을 $\\omega$라 하자. $Q_1(\\omega^3+2\\omega^2+2\\omega)=3$, $Q_2(2\\omega^3+\\omega^2+\\omega)=4$일 때, $x\\{f(x)+g(x)\\}$를 $x^2-3x+2$로 나눈 몫을 $A(x)$, 나머지를 $B(x)$라 하자. $A(1)+B(0)$의 값을 구하시오. (풀이 과정을 자세히 쓰시오.) [7점]",
    "choices": [],
    "answer": "$-8$",
    "solution": "$x^2+x+1=0$의 한 근 $\\omega$에 대하여 $\\omega^2+\\omega+1=0$이고 $\\omega^3=1$이므로\n$$\\omega^3+2\\omega^2+2\\omega=1+2(\\omega^2+\\omega)=1+2(-1)=-1$$\n$$2\\omega^3+\\omega^2+\\omega=2+(\\omega^2+\\omega)=2+(-1)=1$$\n이다.\n한편 $f(1)=1+p+q=2$에서 $q=1-p$이므로\n$$f(x)-2=x^2+px-p-1=(x-1)(x+p+1) \\implies Q_1(x)=x+p+1$$\n$Q_1(-1)=-1+p+1=3$이므로 $p=3$, $q=-2$, 즉 $f(x)=x^2+3x-2$이다.\n또 $g(2)=4+2s+t=2$에서 $t=-2s-2$이므로\n$$g(x)-2=x^2+sx-2s-4=(x-2)(x+s+2) \\implies Q_2(x)=x+s+2$$\n$Q_2(1)=1+s+2=4$이므로 $s=1$, $t=-4$, 즉 $g(x)=x^2+x-4$이다.\n따라서 $f(x)+g(x)=2x^2+4x-6$이므로\n$$x\\{f(x)+g(x)\\}=2x^3+4x^2-6x$$\n이를 $x^2-3x+2$로 직접 나누면\n$$2x^3+4x^2-6x=(x^2-3x+2)(2x+10)+(20x-20)$$\n이므로 $A(x)=2x+10$, $B(x)=20x-20$이다.\n따라서 $A(1)+B(0)=12+(-20)=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 w의 성질과 나머지정리, 다항식 나눗셈을 결합한 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허근 성질 축약, 인수분해, 다항식 나눗셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 조건을 $x^2+1=0$에서 $x^2+x+1=0$($\\omega^3=1$)으로, 나누는 식을 $x^2-3x+2$로 전면 재설계한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\omega^3=1, \\omega^2+\\omega=-1$로 $Q_1(-1), Q_2(1)$을 구해 $f(x), g(x)$를 결정한 뒤 $x\\{f(x)+g(x)\\}$를 $x^2-3x+2$로 나눈다.",
    "decisiveStep": "$f(x)-2=(x-1)(x+p+1)$과 $g(x)-2=(x-2)(x+s+2)$로 $Q_1, Q_2$를 일차식으로 특정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리와 인수분해",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(FAMILY_ACTIVE): 허근 w 성질과 나머지정리·나눗셈 통합 서술형"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $B(x)$라 하자."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "f(x)-2=x^2+px-p-1=(x-1)(x+p+1)",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리 후 인수분해로 Q1(x), Q2(x)를 구하고 직접 나눗셈 수행"
          }
        ],
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "이차방정식 $x^2+x+1=0$의 한 근을 $\\omega$라 하자."
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION"
  }
];
