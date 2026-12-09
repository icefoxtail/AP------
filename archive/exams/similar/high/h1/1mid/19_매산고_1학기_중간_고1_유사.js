/* 2019학년도 매산고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "19_매산고_1학기_중간_고1_유사2";
window.examDisplayTitle = "19_매산고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "19_매산고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/19_매산고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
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
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "복소수"
    ],
    "content": "$(3-2i)(2+i)-(1+i)^2$을 계산하면? (단, $i=\\sqrt{-1}$) [3.9점]",
    "choices": [
      "$8-3i$",
      "$8+3i$",
      "$6-3i$",
      "$8-i$",
      "$4-3i$"
    ],
    "answer": "①",
    "solution": "$(3-2i)(2+i)=6+3i-4i-2i^2=8-i$이고 $(1+i)^2=1+2i+i^2=2i$이므로\n$$(3-2i)(2+i)-(1+i)^2=(8-i)-2i=8-3i$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 곱셈과 제곱을 전개해 차를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 i^2=-1 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 곱셈에 $(1+i)^2$의 뺄셈을 결합한 복소수 기본 연산 문항이다.",
    "level": "하",
    "primaryMethod": "$(3-2i)(2+i)=8-i$와 $(1+i)^2=2i$를 각각 전개한 뒤 뺄셈을 계산한다.",
    "decisiveStep": "$i^2=-1$을 부호 실수 없이 대입해 실수부와 허수부를 정리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-023(DIRECT_ACTIVE): 복소수의 곱셈·제곱 혼합 연산"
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
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "(3-2i)(2+i)=6+3i-4i-2i^2=8-i",
            "evidenceType": "IMPLIED",
            "justification": "복소수 사칙연산으로 실수부와 허수부를 정리함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(3-2i)(2+i)-(1+i)^2$을 계산하면?"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "각 복소수 항을 전개하고 i^2=-1을 적용해 실수부와 허수부를 계산함"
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
    "content": "등식 $3x^2-2x+4=a(x+1)^2+b(x+1)+c$가 $x$에 대한 항등식일 때, 세 상수 $a$, $b$, $c$에 대하여 $a-b+c$의 값을 구하면? [4점]",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "③",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변에 $x=-2$를 대입하면\n$$3(-2)^2-2(-2)+4=a(-2+1)^2+b(-2+1)+c$$\n$$12+4+4=a-b+c \\implies a-b+c=20$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x+1의 내림차순 항등식에 적절한 수를 대입해 a-b+c의 값을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a+b+c$ 대신 $a-b+c$를 묻고 $(x+1)$ 기준으로 바꾸어 수치대입법($x=-2$)의 효율을 묻는 문항이다.",
    "level": "중하",
    "primaryMethod": "$x+1=-1$이 되는 $x=-2$를 항등식의 양변에 대입하여 $a-b+c$를 바로 구한다.",
    "decisiveStep": "$a, b, c$를 각각 구하지 않고 $x=-2$ 대입으로 $a-b+c$를 한 번에 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): 항등식 수치대입법으로 a-b+c 계산"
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
            "quote": "양변에 $x=-2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "항등식 성질을 이용해 x=-2를 수치대입함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "등식 $3x^2-2x+4=a(x+1)^2+b(x+1)+c$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x+1=-1이 되는 x=-2를 대입해 a-b+c의 값을 구함"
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
    "points": 4,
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
    "content": "다항식 $P(x)=x^3-kx^2+2x+4$가 $x+1$로 나누어떨어질 때, 이 다항식을 $x-2$로 나누었을 때의 나머지를 구하면? (단, $k$는 상수) [4점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$P(x)$가 $x+1$로 나누어떨어지므로 인수정리에 의하여 $P(-1)=0$이다.\n$$P(-1)=-1-k-2+4=1-k=0 \\implies k=1$$\n따라서 $P(x)=x^3-x^2+2x+4$이고, $x-2$로 나누었을 때의 나머지는\n$$P(2)=2^3-2^2+2\\cdot 2+4=8-4+4+4=12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리로 삼차식의 계수를 확정한 뒤 나머지정리로 다른 일차식 나눗셈 나머지를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 나머지정리 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식으로 차수를 높이고 인수정리로 $k$를 구한 뒤 $x-2$로 나눈 나머지까지 구하게 한 문항이다.",
    "level": "하",
    "primaryMethod": "$P(-1)=0$에서 $k=1$을 구한 뒤 $P(2)$를 계산해 나머지를 구한다.",
    "decisiveStep": "상수 $k$를 구하는 데서 멈추지 않고 $P(2)$의 값을 계산해 답을 낸다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-012(DIRECT_ACTIVE): 인수정리로 미정계수 결정 후 나머지정리 적용"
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
            "quote": "나누었을 때의 나머지를 구하면?"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "인수정리에 의하여 $P(-1)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x+1로 나누어떨어지는 조건에 인수정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3-kx^2+2x+4$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "인수정리로 k=1을 구한 뒤 나머지정리로 P(2)를 계산함"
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "곱셈공식"
    ],
    "content": "$x-y=2$, $x^3-y^3=26$일 때, $x^2+y^2$의 값을 구하시오. [4.1점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "곱셈 공식의 변형에 의하여\n$$x^3-y^3=(x-y)^3+3xy(x-y)$$\n$x-y=2$, $x^3-y^3=26$을 대입하면\n$$26=2^3+3xy\\cdot 2=8+6xy \\implies 6xy=18 \\implies xy=3$$\n따라서\n$$x^2+y^2=(x-y)^2+2xy=2^2+2\\cdot 3=4+6=10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 수의 차와 세제곱의 차로부터 곱을 역산한 뒤 제곱의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 두 번 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 곱에서 세제곱의 합을 구하는 순방향을 차와 세제곱의 차에서 $x^2+y^2$을 역산하는 방향으로 전환한 문항이다.",
    "level": "중하",
    "primaryMethod": "$x^3-y^3=(x-y)^3+3xy(x-y)$에서 $xy=3$을 역산한 뒤 $x^2+y^2=(x-y)^2+2xy$를 계산한다.",
    "decisiveStep": "세제곱의 차에서 $xy$를 먼저 구한 뒤 제곱의 합으로 연결한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 차와 세제곱 차에서 곱 역산 후 제곱 합 계산"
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
            "justification": "세제곱의 차 공식에서 xy를 역산하고 제곱의 합 공식을 적용함"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "x^2+y^2=(x-y)^2+2xy",
            "evidenceType": "IMPLIED",
            "justification": "차와 곱으로 제곱의 합을 계산함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$x-y=2$, $x^3-y^3=26$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "주어진 두 관계식을 대입해 xy를 구함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "세제곱의 차 곱셈공식에서 xy를 구한 뒤 제곱의 합을 계산함"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "판별식",
      "정수"
    ],
    "content": "이차함수 $y=x^2-3x+a$의 그래프와 직선 $y=x-2$가 만나지 않도록 하는 정수 $a$의 최솟값을 구하시오. [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "이차함수와 직선의 방정식을 연립하면\n$$x^2-3x+a=x-2 \\implies x^2-4x+a+2=0$$\n두 그래프가 만나지 않으려면 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(-2)^2-(a+2)=4-a-2=2-a<0 \\implies a>2$$\n따라서 정수 $a$의 최솟값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선이 만나지 않을 조건을 판별식으로 풀어 정수 최솟값을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "만날 조건($D\\ge 0$) 범위를 만나지 않을 조건($D<0$)의 정수 최솟값으로 바꾼 문항이다.",
    "level": "하",
    "primaryMethod": "연립방정식 $x^2-4x+a+2=0$의 판별식 $\\dfrac{D}{4}=2-a<0$에서 정수 $a$의 최솟값 $3$을 구한다.",
    "decisiveStep": "만나지 않을 조건이므로 $D\\le 0$이 아니라 $D<0$을 적용해 $a=2$를 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 포물선과 직선의 교점 부재 조건 D<0 정수 최솟값"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$의 최솟값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "두 그래프가 만나지 않으므로 판별식 D<0을 사용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-3x+a$의 그래프와"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립방정식 판별식 D/4<0을 풀어 정수 a의 최솟값을 구함"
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
    "points": 4.2,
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
      "최댓값",
      "최솟값"
    ],
    "content": "$-2\\le x\\le 3$일 때, 이차함수 $f(x)=2x^2-4x+3$의 최댓값과 최솟값의 차를 구하면? [4.2점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$f(x)=2(x-1)^2+1$에서 축 $x=1$이 구간 $-2\\le x\\le 3$에 포함된다.\n아래로 볼록한 그래프이므로 $x=1$일 때 최솟값은 $f(1)=1$이다.\n축 $x=1$로부터 더 멀리 떨어진 경계값 $x=-2$에서 최댓값을 가지므로\n최댓값은 $f(-2)=2(-2-1)^2+1=19$이다.\n따라서 최댓값과 최솟값의 차는 $19-1=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간에서 아래로 볼록 이차함수의 최댓값과 최솟값의 차를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 구간 경계값 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $2$인 아래로 볼록 이차함수에서 최댓값과 최솟값의 차를 구하도록 바꾼 문항이다.",
    "level": "중하",
    "primaryMethod": "$f(x)=2(x-1)^2+1$에서 꼭짓점 최솟값 $f(1)=1$과 가장 먼 끝점 최댓값 $f(-2)=19$의 차를 구한다.",
    "decisiveStep": "합이 아니라 차를 구해야 하며 $x=3$보다 $x=-2$가 축 $x=1$에서 더 멀다는 점을 확인한다.",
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
            "quote": "축 $x=1$이 구간 $-2\\le x\\le 3$에 포함된다.",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축의 구간 포함 여부로 최솟값과 최댓값 위치를 판정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=2x^2-4x+3$의"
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
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별식",
      "실근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k+1)x+k^2+4k-5=0$이 서로 다른 두 실근을 갖도록 하는 자연수 $k$의 개수를 구하시오. [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "서로 다른 두 실근을 가지려면 판별식 $D>0$이어야 한다.\n$$\\dfrac{D}{4}=(k+1)^2-(k^2+4k-5)=k^2+2k+1-k^2-4k+5=-2k+6>0$$\n따라서 $k<3$이므로 자연수 $k$는 $1, 2$의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서로 다른 두 실근 조건의 판별식 부등식에서 자연수 개수를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 조건을 서로 다른 두 실근 조건($D>0$)으로 바꾼 문항이다.",
    "level": "하",
    "primaryMethod": "$\\dfrac{D}{4}=-2k+6>0$에서 $k<3$을 구하고 자연수 $1, 2$를 센다.",
    "decisiveStep": "서로 다른 두 실근이므로 $k=3$은 제외되어 자연수가 $2$개뿐임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 서로 다른 두 실근 판별식 자연수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근을 갖도록 하는"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "서로 다른 두 실근 조건으로 D>0을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "짝수 판별식 D/4>0을 풀어 자연수 k의 개수를 셈"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차함수",
      "실근"
    ],
    "content": "그림과 같이 이차함수 $y=f(x)$의 그래프의 $x$절편이 $\\alpha$, $\\beta$이고 $\\alpha+\\beta=6$, $\\alpha\\beta=5$일 때, 방정식 $f(3x-1)=0$의 두 실근의 곱을 구하면? [4.4점]",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{11}{9}$",
      "$\\dfrac{4}{3}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$f(x)=0$의 두 근이 $\\alpha, \\beta$이므로 $f(3x-1)=0$의 두 근은\n$$3x-1=\\alpha \\text{ 또는 } 3x-1=\\beta \\implies x=\\dfrac{\\alpha+1}{3},\\; \\dfrac{\\beta+1}{3}$$\n따라서 두 실근의 곱은\n$$\\dfrac{\\alpha+1}{3}\\cdot\\dfrac{\\beta+1}{3}=\\dfrac{\\alpha\\beta+(\\alpha+\\beta)+1}{9}=\\dfrac{5+6+1}{9}=\\dfrac{12}{9}=\\dfrac{4}{3}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "x축과 두 점 α, β에서 만나는 아래로 볼록한 이차함수 y=f(x)의 개형 그래프가 필요함",
      "constructionSpec": {
        "kind": "parabola_x_intercepts",
        "xRange": [
          -1,
          7
        ],
        "yRange": [
          -5,
          6
        ],
        "curve": {
          "expr": "(x-1)*(x-5)",
          "label": "y = f(x)"
        },
        "xIntercepts": [
          {
            "x": 1,
            "label": "α"
          },
          {
            "x": 5,
            "label": "β"
          }
        ],
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합성 방정식 f(3x-1)=0의 두 근을 구해 곱의 식에 합과 곱을 대입하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 방정식 $f(3x-1)=0$에서 두 근의 합 대신 두 근의 곱을 구하도록 목표를 전환한 문항이다.",
    "level": "중",
    "primaryMethod": "$f(3x-1)=0$의 두 근 $\\dfrac{\\alpha+1}{3}, \\dfrac{\\beta+1}{3}$의 곱을 전개해 $\\alpha+\\beta=6, \\alpha\\beta=5$를 대입한다.",
    "decisiveStep": "두 근의 합이 아니라 곱을 묻고 있으므로 $(\\alpha+1)(\\beta+1)=\\alpha\\beta+\\alpha+\\beta+1$을 전개해 대입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_ACTIVE): f(3x-1)=0의 두 실근의 곱 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "방정식 $f(3x-1)=0$의 두 실근의 곱을 구하면?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 그래프의 $x$절편이"
          }
        ],
        "given": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "f(3x-1)=0$의 두 근은",
            "evidenceType": "IMPLIED",
            "justification": "f(x)=0의 근을 치환해 f(3x-1)=0의 두 근을 구함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "3x-1=α, β로 두 근을 표현한 뒤 곱을 전개해 α+β와 αβ를 대입함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/19_매산고_1학기_중간_고1_유사/q08-problem.svg",
    "imageAlt": "이차함수 y=f(x)의 그래프가 x축과 α, β에서 만나는 개형이다.",
    "imageCaption": "이차함수 y=f(x)의 그래프가 x축과 α, β에서 만나는 개형이다."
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
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "곱셈공식"
    ],
    "content": "지민이와 서준이는 이차방정식 $x^2+ax+b=0$ ($a$, $b$는 실수)을 푸는데, 지민이는 상수항을 잘못 보고 풀어 두 근 $2+3i$, $2-3i$를 얻었고, 서준이는 $x$의 계수를 잘못 보고 풀어 두 근 $-1+\\sqrt{5}$, $-1-\\sqrt{5}$를 얻었다. 처음 이차방정식 $x^2+ax+b=0$의 두 근의 제곱의 합은? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$16$",
      "$24$",
      "$26$",
      "$28$",
      "$32$"
    ],
    "answer": "②",
    "solution": "지민이는 일차항 계수 $a$를 바르게 보았으므로 근과 계수의 관계에 의하여\n$$-a=(2+3i)+(2-3i)=4 \\implies a=-4$$\n서준이는 상수항 $b$를 바르게 보았으므로 근과 계수의 관계에 의하여\n$$b=(-1+\\sqrt{5})(-1-\\sqrt{5})=1-5=-4$$\n따라서 처음 이차방정식은 $x^2-4x-4=0$이고, 두 근을 $\\alpha, \\beta$라 하면 $\\alpha+\\beta=4$, $\\alpha\\beta=-4$이다.\n그러므로 두 근의 제곱의 합은\n$$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4^2-2(-4)=16+8=24$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "잘못 보고 푼 두 근에서 올바른 계수를 복원한 뒤 원래 방정식의 두 근의 제곱의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 곱셈 공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a, b$를 두 근으로 하는 방정식 작성 대신 원래 방정식의 두 근 제곱의 합을 구하도록 목표를 전환한 문항이다.",
    "level": "중",
    "primaryMethod": "지민이의 두 근 합에서 $a=-4$, 서준이의 두 근 곱에서 $b=-4$를 복원해 $\\alpha^2+\\beta^2$을 구한다.",
    "decisiveStep": "두 계수 $a, b$를 복원하는 데서 멈추지 않고 원래 방정식 두 근의 제곱의 합까지 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_ACTIVE): 계수 오인 풀이 복원 후 원래 방정식 두 근 제곱 합"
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
            "term": "이차방정식",
            "src": "stem",
            "quote": "처음 이차방정식 $x^2+ax+b=0$의 두 근의 제곱의 합은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta",
            "evidenceType": "IMPLIED",
            "justification": "복원한 방정식의 근과 계수의 관계와 곱셈공식으로 제곱의 합을 구함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "($a$, $b$는 실수)"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 학생이 바르게 본 계수를 각각 합과 곱으로 복원한 뒤 제곱의 합을 구함"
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
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $z=a+bi$ ($a$, $b$는 실수)에 대하여 $T(z)=a+b$라 할 때, <보기>에서 옳은 것의 개수를 구하시오. (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [4.5점]\n<보기>\nㄱ. $T(z)+T(\\overline{z})=2a$\nㄴ. $T(-iz)=b-a$\nㄷ. $T(z+\\overline{z})=T(z)+T(\\overline{z})$\nㄹ. $z\\overline{z}=1$이면 $T\\left(\\dfrac{1}{z}\\right)=T(\\overline{z})$",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$z=a+bi$에 대하여 $\\overline{z}=a-bi$이므로 $T(z)=a+b$, $T(\\overline{z})=a-b$이다.\nㄱ. $T(z)+T(\\overline{z})=(a+b)+(a-b)=2a$이다. (참)\nㄴ. $-iz=-i(a+bi)=b-ai$이므로 $T(-iz)=b-a$이다. (참)\nㄷ. $z+\\overline{z}=2a$이므로 $T(z+\\overline{z})=2a=T(z)+T(\\overline{z})$이다. (참)\nㄹ. $z\\overline{z}=1$이면 $\\dfrac{1}{z}=\\dfrac{\\overline{z}}{z\\overline{z}}=\\overline{z}$이므로 $T\\left(\\dfrac{1}{z}\\right)=T(\\overline{z})$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㄹ의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수부와 허수부의 합으로 정의된 함수 T(z)에 대해 켤레복소수·역수 성질을 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 계산과 대입 검증만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수부·허수부 단독 함수 대신 두 성분의 합 $T(z)=a+b$를 정의해 참·거짓을 판별하게 한 문항이다.",
    "level": "중상",
    "primaryMethod": "$T(z)=a+b$의 정의에 따라 $\\overline{z}, -iz, z+\\overline{z}, \\dfrac{1}{z}$의 실수부와 허수부를 각각 구해 대입한다.",
    "decisiveStep": "$T(-iz)=T(b-ai)=b-a$의 부호와 $z\\overline{z}=1\\implies \\dfrac{1}{z}=\\overline{z}$ 성질을 정확히 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-021(DIRECT_ACTIVE): 실수부+허수부 함수 T(z)의 복소수 연산 성질 판정"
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
            "term": "켤레복소수",
            "src": "stem",
            "quote": "\\overline{z}$는 $z$의 켤레복소수이다."
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "($a$, $b$는 실수, $z\\ne 0$)에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "T(z)=a+b 정의에 따라 각 복소수 식의 실수부와 허수부를 계산해 판정함"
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
      "복소수",
      "거듭제곱"
    ],
    "content": "양수 $a_1$, $a_2$, $a_3$, $\\cdots$, $a_{2018}$에 대하여 $a_1a_2a_3\\cdots a_{2018}=81$일 때, $\\sqrt{-a_1}\\sqrt{-a_2}\\sqrt{-a_3}\\cdots\\sqrt{-a_{2018}}$의 값을 구하시오. [4.5점]",
    "choices": [
      "$-81$",
      "$-9$",
      "$-9i$",
      "$9$",
      "$9i$"
    ],
    "answer": "②",
    "solution": "모든 $a_k>0$에 대하여 $\\sqrt{-a_k}=\\sqrt{a_k}\\,i$이므로\n$$\\sqrt{-a_1}\\sqrt{-a_2}\\cdots\\sqrt{-a_{2018}}=(\\sqrt{a_1}\\sqrt{a_2}\\cdots\\sqrt{a_{2018}})\\cdot i^{2018}$$\n여기서 $\\sqrt{a_1a_2\\cdots a_{2018}}=\\sqrt{81}=9$이고,\n$2018=4\\times 504+2$이므로 $i^{2018}=i^2=-1$이다.\n따라서 구하는 값은 $9\\cdot(-1)=-9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2018개의 음수 제곱근의 곱을 √(a_k)i로 분리하고 i의 거듭제곱 주기성을 적용해 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음수 제곱근 분리와 i^2018=-1 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 개($2019$, $2021$)에서 짝수 개($2018$)로 바꾸어 실수 부호가 음수가 되도록 설계한 문항이다.",
    "level": "중",
    "primaryMethod": "각 항을 $\\sqrt{a_k}\\,i$로 분리하여 $\\sqrt{a_1\\cdots a_{2018}}\\cdot i^{2018}$을 계산한다.",
    "decisiveStep": "항의 개수가 $2018=4\\times 504+2$개이므로 $i^{2018}=-1$이 되어 실수 음수가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): 다수 음수 제곱근 곱의 i 주기성 계산"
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
            "term": "거듭제곱",
            "src": "solution",
            "quote": "i^{2018}=i^2=-1",
            "evidenceType": "IMPLIED",
            "justification": "i의 거듭제곱 주기 4로 2018제곱의 값을 구함"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "\\sqrt{-a_k}=\\sqrt{a_k}\\,i",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i로 분리함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "모든 $a_k>0$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "양수 조건을 이용해 근호 곱을 합침"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "음수 제곱근을 √a_k i로 분리하고 i^2018=-1을 계산함"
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
    "points": 4.6,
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
      "인수정리",
      "나머지정리"
    ],
    "content": "$x^4$의 계수가 $1$인 사차다항식 $P(x)$에 대하여 $P(1)=2$, $P(2)=4$, $P(3)=6$, $P(4)=8$일 때, $P(x)$를 $x+1$로 나눈 나머지를 구하시오. [4.6점]",
    "choices": [
      "$118$",
      "$120$",
      "$122$",
      "$124$",
      "$126$"
    ],
    "answer": "①",
    "solution": "주어진 조건은 $k=1, 2, 3, 4$에 대하여 $P(k)-2k=0$을 뜻한다.\n$P(x)-2x$는 최고차항 계수가 $1$인 사차다항식이고 $1, 2, 3, 4$를 근으로 가지므로\n$$P(x)-2x=(x-1)(x-2)(x-3)(x-4)$$\n따라서 $P(x)=(x-1)(x-2)(x-3)(x-4)+2x$이고,\n$x+1$로 나눈 나머지는\n$$P(-1)=(-2)(-3)(-4)(-5)+2(-1)=120-2=118$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "규칙성을 갖는 네 함숫값 조건으로 사차다항식 P(x)-2x를 인수분해 꼴로 세운 뒤 나머지를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 식 작성과 수치대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 규칙을 $5-k$에서 $2k$로 바꾸어 $P(x)-2x$ 구조를 세우게 한 문항이다.",
    "level": "중상",
    "primaryMethod": "$P(k)=2k$ 규칙에서 $P(x)-2x=(x-1)(x-2)(x-3)(x-4)$를 세운 뒤 $P(-1)$을 계산한다.",
    "decisiveStep": "$P(x)$에 $+2x$를 다시 더해준 뒤 $x=-1$을 대입해야 $120$이 아닌 $118$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-011(DIRECT_ACTIVE): 규칙적 함숫값 P(k)=2k로 사차다항식 구성 후 나머지 계산"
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
            "quote": "$P(x)$를 $x+1$로 나눈 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "P(x)-2x=(x-1)(x-2)(x-3)(x-4)",
            "evidenceType": "IMPLIED",
            "justification": "네 근 1, 2, 3, 4에 대응하는 일차인수의 곱으로 다항식을 구성함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x^4$의 계수가 $1$인 사차다항식 $P(x)$에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "P(k)=2k에서 P(x)-2x의 인수를 세우고 x=-1을 대입함"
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
    "points": 4.6,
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
    "content": "다항식 $P(x)$를 $(x-1)^2$으로 나누었을 때의 나머지는 $3x-1$이고, $x+2$로 나누었을 때의 나머지는 $11$이다. $P(x)$를 $(x-1)^2(x+2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값을 구하면? [4.6점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$P(x)$를 삼차식 $(x-1)^2(x+2)$로 나누었을 때의 몫을 $Q(x)$라 하면 $R(x)$는 이차 이하의 다항식이다.\n그런데 $P(x)$를 $(x-1)^2$으로 나눈 나머지가 $3x-1$이므로 $R(x)$를 $(x-1)^2$으로 나눈 나머지도 $3x-1$이어야 한다.\n따라서 $R(x)=a(x-1)^2+3x-1$ ($a$는 상수)로 놓을 수 있다.\n$P(x)$를 $x+2$로 나눈 나머지가 $11$이므로 $P(-2)=R(-2)=11$이다.\n$$R(-2)=a(-2-1)^2+3(-2)-1=9a-7=11 \\implies 9a=18 \\implies a=2$$\n그러므로 $R(x)=2(x-1)^2+3x-1$이고, $R(3)=2(3-1)^2+3(3)-1=8+9-1=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 완전제곱식과 일차식의 곱으로 나눈 삼차식 나눗셈의 나머지를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 식 설정과 나머지정리 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수의 인수를 $(x-1)^2(x+2)$로 바꾸어 미지수 $a$를 구한 뒤 $R(3)$을 계산하는 문항이다.",
    "level": "중상",
    "primaryMethod": "$R(x)=a(x-1)^2+3x-1$로 설정한 뒤 $R(-2)=11$을 대입해 $a=2$를 구하고 $R(3)$을 계산한다.",
    "decisiveStep": "삼차식 나눗셈의 이차 나머지 $ax^2+bx+c$를 $(x-1)^2$ 나머지 조건을 이용해 미지수 $1$개로 줄인다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(DIRECT_ACTIVE): (x-1)^2(x+2) 나눗셈 나머지 R(x) 결정"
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
            "quote": "나머지를 $R(x)$라 할 때, $R(3)$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "P(-2)=R(-2)=11$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x+2로 나눈 나머지정리로 상수 a를 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $(x-1)^2$으로 나누었을 때의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "R(x)=a(x-1)^2+3x-1로 두고 R(-2)=11로 a를 구함"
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
    "content": "등식 $x^4-3x^2+2x+1=a(x-1)^4+b(x-1)^3+c(x-1)^2+d(x-1)+e$가 $x$의 값에 관계없이 항상 성립할 때, $b+d$의 값을 구하면? (단, $a, b, c, d, e$는 상수) [4.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 $x-1=1$, 즉 $x=2$를 대입하면\n$$2^4-3\\cdot 2^2+2\\cdot 2+1=a+b+c+d+e \\implies a+b+c+d+e=16-12+4+1=9$$\n또 $x-1=-1$, 즉 $x=0$을 대입하면\n$$0^4-3\\cdot 0^2+2\\cdot 0+1=a-b+c-d+e \\implies a-b+c-d+e=1$$\n두 식을 변끼리 빼면\n$$2(b+d)=9-1=8 \\implies b+d=4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x-1의 거듭제곱 전개 항등식에서 x=2와 x=0을 대입해 홀수차 계수의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법과 두 식의 뺄셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 교대합 대신 $x=2, 0$ 두 번의 수치대입을 연립해 홀수차 계수 합 $b+d$를 구하게 한 문항이다.",
    "level": "중상",
    "primaryMethod": "$x=2$와 $x=0$을 각각 대입해 $a+b+c+d+e=9$와 $a-b+c-d+e=1$을 얻은 뒤 빼서 $b+d$를 구한다.",
    "decisiveStep": "연립 조립제법 대신 $x-1=\\pm 1$이 되는 $x=2, 0$을 대입해 홀수차 계수 합만 빠르게 분리한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): (x-1) 전개 항등식에서 x=2, x=0 대입으로 홀수차 계수 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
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
            "justification": "항등식에 x=2와 x=0을 대입해 계수 합을 구함"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$x-1=1$, 즉 $x=2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "거듭제곱 밑이 ±1이 되는 값을 수치대입함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$의 값에 관계없이 항상 성립할 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x=2와 x=0을 대입한 두 식을 빼서 b+d를 구함"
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
    "points": 4.8,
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
      "최댓값",
      "최솟값"
    ],
    "content": "함수 $f(x)=ax+1$과 이차함수 $g(x)=px^2+qx+2$ ($p<0$)가 다음 조건을 만족시킨다.\n(가) 두 함수 $y=f(x)$, $y=g(x)$의 그래프의 교점의 $x$좌표는 $-1$과 $2$이다.\n(나) 이차함수 $g(x)$는 $x=\\dfrac{1}{2}$에서 최댓값을 가진다.\n$-1\\le x\\le 2$에서 함수 $g(x)$의 최댓값과 최솟값의 합을 구하면? (단, $a, p, q$는 상수) [4.8점]",
    "choices": [
      "$\\dfrac{17}{8}$",
      "$\\dfrac{19}{8}$",
      "$\\dfrac{21}{8}$",
      "$\\dfrac{23}{8}$",
      "$\\dfrac{25}{8}$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의하여 방정식 $g(x)-f(x)=0$의 두 근이 $-1$과 $2$이므로\n$$px^2+(q-a)x+1=p(x+1)(x-2)=px^2-px-2p$$\n상수항을 비교하면 $-2p=1$이므로 $p=-\\dfrac{1}{2}$이다.\n조건 (나)에 의하여 $g(x)=-\\dfrac{1}{2}x^2+qx+2$의 축이 $x=\\dfrac{1}{2}$이므로\n$$-\\dfrac{q}{2p}=\\dfrac{1}{2} \\implies q=-p=\\dfrac{1}{2}$$\n일차항을 비교하면 $q-a=-p$이므로 $a=q+p=0$이다. 이는 발문의 함수 $f(x)=ax+1$에서 허용된다.\n따라서 $g(x)=-\\dfrac{1}{2}x^2+\\dfrac{1}{2}x+2=-\\dfrac{1}{2}\\left(x-\\dfrac{1}{2}\\right)^2+\\dfrac{17}{8}$이다.\n$-1\\le x\\le 2$에서 최댓값은 $g\\left(\\dfrac{1}{2}\\right)=\\dfrac{17}{8}$이고,\n양 끝점 $x=-1$, $x=2$는 축 $x=\\dfrac{1}{2}$로부터 같은 거리 $\\dfrac{3}{2}$만큼 떨어져 있으므로 최솟값은 $g(-1)=g(2)=1$이다.\n그러므로 최댓값과 최솟값의 합은 $\\dfrac{17}{8}+1=\\dfrac{25}{8}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교점 조건과 대칭축 조건으로 이차함수의 계수를 확정한 뒤 제한 구간 최대·최소 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 계수 비교와 표준형 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$p$를 미리 주지 않고 상수항 비교로 직접 구하게 하여 구조적 완성도를 높인 문항이다.",
    "level": "중상",
    "primaryMethod": "$g(x)-f(x)=p(x+1)(x-2)$의 상수항 비교로 $p=-\\dfrac{1}{2}$을 구하고 축 $x=\\dfrac{1}{2}$에서 $q$를 확정해 최대·최소를 구한다.",
    "decisiveStep": "상수항 $2-1=1$과 $-2p$를 비교하여 $p$의 값을 직접 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 교점 조건 상수항 비교 및 대칭축 조건으로 이차함수 결정"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "그래프의 교점의 $x$좌표는 $-1$과 $2$이다."
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $g(x)=px^2+qx+2$ ($p<0$)가"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합을 구하면?"
          }
        ]
      },
      "reasons": {
        "method": "두 함수의 차의 상수항 비교로 p를 구하고 대칭축으로 q를 확정해 최대·최소 합을 구함"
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
    "points": 5,
    "questionType": "단답형",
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
      "나머지",
      "인수정리"
    ],
    "content": "두 삼차다항식 $P(x)=2x^3+p_1x^2+p_2x+p_3$와 $Q(x)=-2x^3+q_1x^2+q_2x+q_3$를 각각 $x^2+3$으로 나누었을 때의 나머지가 같고, $P(1)=Q(1)$을 만족시킨다. 이때 $P(3)-Q(3)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$96$",
    "solution": "$P(x)$와 $Q(x)$를 $x^2+3$으로 나누었을 때의 나머지가 같으므로 $P(x)-Q(x)$는 $x^2+3$으로 나누어떨어진다.\n또한 $P(1)=Q(1)$에서 $P(1)-Q(1)=0$이므로 $P(x)-Q(x)$는 $x-1$도 인수로 가진다.\n$P(x)-Q(x)$는 최고차항이 $2x^3-(-2x^3)=4x^3$인 삼차다항식이므로\n$$P(x)-Q(x)=4(x^2+3)(x-1)$$\n따라서 $P(3)-Q(3)=4(3^2+3)(3-1)=4\\cdot 12\\cdot 2=96$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 삼차다항식의 차 P(x)-Q(x)의 인수를 구해 식을 완전히 결정한 뒤 함숫값을 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 차와 인수정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $2, -2$인 두 삼차식의 차에 이차·일차 인수를 결합한 단답형 문항이다.",
    "level": "중상",
    "primaryMethod": "$P(x)-Q(x)$가 $x^2+3$과 $x-1$로 모두 나누어떨어지고 최고차항 계수가 $4$임을 이용해 $4(x^2+3)(x-1)$을 세운다.",
    "decisiveStep": "두 다항식의 각 계수를 구할 필요 없이 차 $P(x)-Q(x)$를 하나의 다항식으로 다룬다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-011(DIRECT_ACTIVE): 두 삼차식 차 P(x)-Q(x)의 인수 결정을 통한 함숫값 계산"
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
            "quote": "두 삼차다항식 $P(x)=2x^3+p_1x^2+p_2x+p_3$와"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "P(x)-Q(x)$는 $x-1$도 인수로 가진다.",
            "evidenceType": "EXPLICIT",
            "justification": "나머지가 같음과 P(1)=Q(1) 조건으로 차의 다항식 인수를 결정함"
          }
        ],
        "given": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지가 같고"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "차의 다항식 P(x)-Q(x)의 세 인수와 최고차항 계수를 확정해 P(3)-Q(3)을 구함"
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "$2019$개의 복소수 $z_1$, $z_2$, $z_3$, $\\cdots$, $z_{2019}$가 다음을 만족시킨다. [5점]\n(가) $z_1=1+2i$\n(나) $(1-z_1)z_2=(1-z_2)z_3=\\cdots=(1-z_{2018})z_{2019}=1$\n복소수 $z_{2019}$의 허수부분을 기약분수 $\\dfrac{q}{p}$ ($p>0$)로 나타낼 때, $p+q$의 값을 구하시오. (단, $i=\\sqrt{-1}$)",
    "choices": [],
    "answer": "$7$",
    "solution": "조건 (나)에 의하여 $z_{k+1}=\\dfrac{1}{1-z_k}$이므로 차례로 구하면\n$z_2=\\dfrac{1}{1-(1+2i)}=\\dfrac{1}{-2i}=\\dfrac{i}{2}$\n$z_3=\\dfrac{1}{1-\\frac{i}{2}}=\\dfrac{2}{2-i}=\\dfrac{2(2+i)}{5}=\\dfrac{4}{5}+\\dfrac{2}{5}i$\n$z_4=\\dfrac{1}{1-\\left(\\frac{4}{5}+\\frac{2}{5}i\\right)}=\\dfrac{5}{1-2i}=\\dfrac{5(1+2i)}{5}=1+2i=z_1$\n따라서 수열 $z_n$은 주기 $3$으로 반복된다.\n$2019=3\\times 673$이므로 $z_{2019}=z_3=\\dfrac{4}{5}+\\dfrac{2}{5}i$이다.\n허수부분이 $\\dfrac{2}{5}$이므로 $p=5$, $q=2$이고 $p+q=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 점화식의 주기 3 순환성을 찾아 2019번째 복소수의 허수부분을 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 나눗셈 실수화와 주기 3 확인만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항 번호를 $2019$(3의 배수)로 맞추어 $z_3$이 나오게 하고 허수부분을 묻는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$z_2, z_3, z_4$를 차례로 계산해 $z_4=z_1$인 주기 $3$을 밝히고 $2019=3\\times 673$을 적용한다.",
    "decisiveStep": "$z_4=z_1$ 순환 주기가 $3$임을 확인하고 실수부분이 아니라 허수부분 $\\dfrac{2}{5}$를 읽는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-023(DIRECT_ACTIVE): 복소수 점화식 주기 3 순환 후 허수부 기약분수 계산"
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
            "quote": "복소수 $z_{2019}$의 허수부분을"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "수열 $z_n$은 주기 $3$으로 반복된다.",
            "evidenceType": "IMPLIED",
            "justification": "복소수 역수 실수화 반복으로 주기 3을 확인함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$2019$개의 복소수 $z_1$, $z_2$, $z_3$, $\\cdots$, $z_{2019}$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "z_2, z_3, z_4를 계산해 주기 3을 찾고 z_2019=z_3의 허수부분을 구함"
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "항등식"
    ],
    "content": "다음 두 조건을 모두 만족시키는 이차함수 $y=f(x)$에 대하여 $f(7)+f(-7)$의 값을 구하시오. [5점]\n(가) $f(x)$의 최솟값이 양수이다.\n(나) 모든 실수 $x$에 대하여 $f(x^2)=f(x)f(-x)$이다.",
    "choices": [],
    "answer": "$100$",
    "solution": "$f(x)=ax^2+bx+c$ ($a\\ne 0$)라 하자. 조건 (가)에 의하여 최솟값이 존재하므로 $a>0$이다.\n조건 (나)의 양변을 전개하면\n좌변: $f(x^2)=ax^4+bx^2+c$\n우변: $f(x)f(-x)=(ax^2+bx+c)(ax^2-bx+c)=(ax^2+c)^2-b^2x^2=a^2x^4+(2ac-b^2)x^2+c^2$\n항등식의 계수를 비교하면 $a=a^2$, $b=2ac-b^2$, $c=c^2$이다.\n$a>0$이므로 $a=1$이고, 최솟값이 양수이므로 $c>0$이어서 $c=1$이다.\n$b=2-b^2$에서 $b^2+b-2=(b+2)(b-1)=0$이므로 $b=1$ 또는 $b=-2$이다.\n$b=-2$이면 $f(x)=x^2-2x+1=(x-1)^2$의 최솟값이 $0$이 되어 조건 (가)에 모순이다.\n따라서 $b=1$이고 $f(x)=x^2+x+1$이다.\n그러므로 $f(7)+f(-7)=(49+7+1)+(49-7+1)=57+43=100$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수 항등식 f(x^2)=f(x)f(-x)의 계수 비교와 최솟값 양수 조건으로 이차함수를 결정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사차항등식 계수 비교와 최솟값 모순 배제만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 계수 비교로 결정된 $f(x)=x^2+x+1$에 대하여 $f(7)+f(-7)$의 대칭 합을 구하도록 확장한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=ax^2+bx+c$를 $f(x^2)=f(x)f(-x)$에 대입해 계수를 비교하고 최솟값이 양수인 경우만 남긴다.",
    "decisiveStep": "$b=-2$일 때 최솟값이 $0$이 되어 양수 조건에 위배됨을 반드시 걸러낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 함수 방정식 f(x^2)=f(x)f(-x)와 최솟값 조건으로 f(x) 결정"
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER",
      "CC_COEFFICIENT_COMPARISON",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$에 대하여"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "항등식의 계수를 비교하면",
            "evidenceType": "EXPLICIT",
            "justification": "f(x^2)=f(x)f(-x) 항등식의 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$f(x)$의 최솟값이 양수이다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "사차항등식 계수 비교와 최솟값 양수 조건으로 f(x)를 확정하고 f(7)+f(-7)을 계산함"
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
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "<서술형 1> 다음 두 조건을 모두 만족시키는 복소수가 존재한다고 하자. 이 두 조건을 만족시키는 복소수 $z$에 대하여 $z^{15}+(\\overline{z})^{15}$이 될 수 있는 서로 다른 값들의 총합을 $s$라 할 때, $-100s$의 값을 구하시오. (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [10점]\n(가) $z^{15}\\ne 1$\n(나) $z^{75}=1$",
    "choices": [],
    "answer": "$100$",
    "solution": "조건을 만족시키는 복소수가 존재하므로 그중 하나를 $z$라 하자.\n$z^{75}=1$의 켤레를 취하면 $(\\overline z)^{75}=1$이다.\n$z\\overline z$는 음이 아닌 실수이고 $(z\\overline z)^{75}=1$이므로 $z\\overline z=1$이다.\n따라서 $\\overline z=\\dfrac1z$이다.\n$w=z^{15}$라 놓으면 $w^5=1$, $w\\ne1$이다.\n$(w-1)(w^4+w^3+w^2+w+1)=0$이므로 $w^4+w^3+w^2+w+1=0$이다.\n$w\\ne0$이므로 $w^2$으로 나누면 $w^2+w+1+\\dfrac1w+\\dfrac1{w^2}=0$이다.\n$t=w+\\dfrac1w=z^{15}+(\\overline z)^{15}$라 놓으면 $w^2+\\dfrac1{w^2}=t^2-2$이다.\n따라서 $t^2+t-1=0$이다.\n이 방정식의 서로 다른 두 근이 모두 실현되는지도 확인하자.\n$z^2$도 $(z^2)^{75}=1$을 만족한다.\n만일 $(z^2)^{15}=w^2=1$이면 $w=w^5/(w^2)^2=1$이 되어 모순이다.\n따라서 $z^2$ 역시 주어진 두 조건을 만족한다.\n$z^2$에 대응하는 값은 $t_2=w^2+\\dfrac1{w^2}=t^2-2=-t-1$이다.\n만일 $t_2=t$이면 $t=-\\dfrac12$인데, 이는 $t^2+t-1=0$을 만족하지 않는다.\n그러므로 서로 다른 두 값 $t,t_2$가 모두 실현된다.\n가능한 값은 이차방정식의 두 근뿐이므로 그 총합은 $s=-1$이다.\n따라서 $-100s=100$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "w^5=1의 허근 성질과 상반방정식 치환을 결합해 w+w̄의 서로 다른 값들의 총합을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상반방정식 변형과 근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$w^5=1$ 구조의 상반방정식 $t^2+t-1=0$으로 서로 다른 두 값의 총합을 엄밀히 구하는 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$w=z^{15}$로 치환해 $w^4+w^3+w^2+w+1=0$을 얻고, $\\overline{w}=\\dfrac{1}{w}$임을 이용해 상반방정식 $t^2+t-1=0$을 세운다.",
    "decisiveStep": "조건을 만족하는 z 하나와 z²가 서로 다른 두 t값을 만들므로 t²+t−1=0의 두 근이 모두 실현된다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-024(DIRECT_ACTIVE): z^75=1 조건에서 상반방정식과 켤레복소수 합 도출"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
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
            "term": "이차방정식",
            "src": "solution",
            "quote": "t^2+t-1=0",
            "evidenceType": "IMPLIED",
            "justification": "상반방정식을 t=w+1/w에 대한 이차방정식으로 변환함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "w=z^15로 치환해 상반방정식 t^2+t-1=0을 세우고 근과 계수의 관계로 총합을 구함"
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
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "subjective",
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
      "인수정리",
      "정수"
    ],
    "content": "<서술형 2> 모든 항의 계수가 정수인 $n$차 다항식 $f(x)$가 $f(6)=77$이고 다음 조건을 만족시킨다. [10점]\n(가) $4$ 이하의 서로 다른 자연수 $k_1$, $k_2$에 대하여 $n_{k_1}\\ne n_{k_2}$이다.\n(나) 자연수 $n_k$는 $6$보다 작다. (단, $k$는 $4$ 이하의 자연수이다.)\n(다) $f(n_k)=5$ (단, $k$는 $4$ 이하의 자연수이다.)\n위 조건을 만족시키는 $n$의 최솟값을 $a$라 하고, $n=a$일 때 다항식 $f(x)$의 상수항을 포함한 모든 항의 계수들의 합을 $b$라 할 때, $10a+b$의 값을 구하시오.",
    "choices": [],
    "answer": "$117$",
    "solution": "조건 (가), (다)에 의하여 다항식 $f(x)-5$는 서로 다른 $4$개의 수 $n_1, n_2, n_3, n_4$를 근으로 가지므로\n$$f(x)-5=(x-n_1)(x-n_2)(x-n_3)(x-n_4)Q(x)$$\n($Q(x)$는 정수 계수 다항식)로 놓을 수 있다.\n따라서 $n$의 최솟값은 $Q(x)$가 상수 $c$ ($c$는 $0$이 아닌 정수)일 때의 차수 $a=4$이다.\n$n=4$일 때 $x=6$을 대입하면\n$$f(6)-5=77-5=72=c(6-n_1)(6-n_2)(6-n_3)(6-n_4)$$\n조건 (나)에서 $1\\le n_k\\le 5$인 서로 다른 네 자연수이므로 $6-n_k$는 집합 $\\{1, 2, 3, 4, 5\\}$의 서로 다른 네 원소이다.\n이 네 수의 곱은 $72$의 약수여야 하는데 $1\\cdot 2\\cdot 3\\cdot 5=30$, $1\\cdot 2\\cdot 4\\cdot 5=40$, $1\\cdot 3\\cdot 4\\cdot 5=60$, $2\\cdot 3\\cdot 4\\cdot 5=120$은 모두 $72$의 약수가 아니고,\n$1\\cdot 2\\cdot 3\\cdot 4=24$만 $72$의 약수이므로 $c=3$, $\\{n_1, n_2, n_3, n_4\\}=\\{2, 3, 4, 5\\}$이다.\n따라서 $f(x)=3(x-2)(x-3)(x-4)(x-5)+5$이다.\n모든 항의 계수들의 합 $b$는 $f(1)$과 같으므로\n$$b=f(1)=3(-1)(-2)(-3)(-4)+5=72+5=77$$\n그러므로 $10a+b=10\\cdot 4+77=117$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 계수 다항식의 네 함숫값 조건과 약수·배수 성질로 차수와 식을 유일하게 결정해 계수 합을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 식 구성과 72의 약수 분해, f(1) 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 자연수 상한을 $6$, 함숫값 차이를 $72$로 바꾸어 정수 인수 조합의 유일성을 직접 증명하게 한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)-5=c\\prod_{k=1}^4(x-n_k)$를 세우고 $72$의 약수가 되는 서로 다른 네 자연수 곱으로 $n_k$와 $c$를 유일하게 결정한다.",
    "decisiveStep": "집합 $\\{1,2,3,4,5\\}$에서 뽑은 네 수의 곱 중 $72$의 약수가 되는 조합이 $\\{1,2,3,4\\}$뿐임을 밝힌다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-012(DIRECT_ACTIVE): 정수 계수 다항식 인수정리와 약수 조건으로 다항식 유일 결정"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "모든 항의 계수가 정수인 $n$차 다항식 $f(x)$가"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "서로 다른 $4$개의 수 $n_1, n_2, n_3, n_4$를 근으로 가지므로",
            "evidenceType": "IMPLIED",
            "justification": "f(n_k)=5 조건으로 f(x)-5의 일차인수 네 개를 구성함"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 항의 계수가 정수인"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "f(x)-5의 네 일차인수를 세우고 72의 약수 조건으로 계수 c와 근을 유일하게 확정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
