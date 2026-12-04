/* 2020학년도 매산고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "20_매산고_1학기_중간_고1_유사2";
window.examDisplayTitle = "20_매산고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "20_매산고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/20_매산고_1학기_중간_고1_기출.js",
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "세 다항식 $A=x^3-2x^2+3x-1$, $B=2x^3+x^2-x+4$, $C=-x^3+3x^2+2x-5$에 대하여 $2A-B+C$의 전개식에서 $x^2$의 계수와 상수항의 합은? [3.8점]",
    "choices": [
      "$-17$",
      "$-16$",
      "$-15$",
      "$-14$",
      "$-13$"
    ],
    "answer": "⑤",
    "solution": "$2A-B+C$에서 $x^2$의 계수는 $2(-2)-1+3=-2$이고,\n상수항은 $2(-1)-4+(-5)=-11$이다.\n따라서 구하는 합은 $-2+(-11)=-13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈과 계수 추출 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 계수 합산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 삼차다항식의 일차결합에서 $x^2$의 계수와 상수항을 각각 추출해 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-B+C$에서 $x^2$의 계수와 상수항만 따로 계산해 합산한다.",
    "decisiveStep": "$x^2$의 계수 $-2$와 상수항 $-11$을 더해 $-13$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-B+C$에서 $x^2$의 계수와 상수항만 따로 계산해 합산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=x^3-2x^2+3x-1$,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x^2$의 계수와 상수항의 합은?"
          }
        ],
        "method": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "$2A-B+C$에서 $x^2$의 계수는 $2(-2)-1+3=-2$이고,",
            "evidenceType": "IMPLIED",
            "justification": "필요한 x^2 항의 계수와 상수항만 따로 계산함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수항의 합은?",
            "evidenceType": "IMPLIED",
            "justification": "상수항을 포함해 합을 구함"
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=x^4-2x^2+kx+3$을 $x+1$로 나누었을 때의 나머지가 $6$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $k$는 상수이다.) [3.9점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의해 $P(-1)=1-2-k+3=2-k=6 \\implies k=-4$이다.\n따라서 $P(x)=x^4-2x^2-4x+3$이므로 $x-1$로 나눈 나머지는 $P(1)=1-2-4+3=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 미정계수를 구한 뒤 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$P(-1)=6$으로 $k$를 구한 뒤 $P(1)$을 계산한다.",
    "decisiveStep": "$1-2-k+3=6 \\implies k=-4$에서 $P(1)=1-2-4+3=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-1)=6$으로 $k$를 구한 뒤 $P(1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^4-2x^2+kx+3$을 $x+1$로"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해 $P(-1)=1-2-k+3=2-k=6",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "(단, $k$는 상수이다.)"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2+ax-10$의 그래프와 $x$축의 두 교점의 $x$좌표가 $-2$, $b$일 때, 두 상수 $a$, $b$에 대하여 $a-b$의 값은? [4.0점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$2$",
      "$8$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2+ax-10=0$의 두 근이 $-2$, $b$이므로 근과 계수의 관계에 의해\n$(-2)\\cdot b=-10 \\implies b=5$, $-2+5=-a \\implies a=-3$이다.\n따라서 $a-b=-3-5=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 $x$절편과 근과 계수의 관계 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프와 $x$축의 교점 $x$좌표를 이차방정식의 두 근으로 해석해 계수의 차를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2+ax-10=0$의 두 근이 $-2$, $b$임을 이용해 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$(-2)b=-10 \\implies b=5$, $-2+5=-a \\implies a=-3$이므로 $a-b=-8$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$x^2+ax-10=0$의 두 근이 $-2$, $b$임을 이용해 근과 계수의 관계를 쓴다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax-10$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "$x$축의 두 교점의 $x$좌표가 $-2$, $b$일 때,"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "제곱식"
    ],
    "content": "다음 중 다항식의 인수분해가 옳지 않은 것은? [4.1점]",
    "choices": [
      "$x^3+3x^2y+3xy^2+y^3=(x+y)^3$",
      "$8x^3-27=(2x-3)(4x^2-6x+9)$",
      "$a^2-4b^2+4b-1=(a+2b-1)(a-2b+1)$",
      "$(x+1)(x+2)(x+3)(x+4)+1=(x^2+5x+5)^2$",
      "$x^4+x^2+1=(x^2+x+1)(x^2-x+1)$"
    ],
    "answer": "②",
    "solution": "① $(x+y)^3$ (옳음)\n② $8x^3-27=(2x)^3-3^3=(2x-3)(4x^2+6x+9)$이다. 따라서 ②는 옳지 않다.\n③ $a^2-(2b-1)^2=(a+2b-1)(a-2b+1)$ (옳음)\n④ $(x^2+5x+4)(x^2+5x+6)+1=(x^2+5x+5)^2-1+1=(x^2+5x+5)^2$ (옳음)\n⑤ $(x^2+1)^2-x^2=(x^2+x+1)(x^2-x+1)$ (옳음)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해 공식 판별 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 인수분해 공식과 치환 인수분해에서 부호·계수 오류를 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 선택지의 우변을 전개하거나 좌변을 인수분해해 잘못된 등식을 찾는다.",
    "decisiveStep": "$8x^3-27=(2x-3)(4x^2+6x+9)$이므로 ②번의 가운데 항 부호가 틀리다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "제곱식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "각 선택지의 우변을 전개하거나 좌변을 인수분해해 잘못된 등식을 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식의 인수분해가"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다항식의 인수분해가"
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$8x^3-27=(2x)^3-3^3=(2x-3)(4x^2+6x+9)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 인수분해 공식의 부호를 확인함"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "몫과 나머지"
    ],
    "content": "다항식 $2x^4+3x^2-4$를 $x-1$로 나누었을 때의 몫과 나머지를 각각 $Q(x)$, $R$이라 할 때, 다항식 $2x^4+3x^2-4$를 $3x-3$으로 나누었을 때의 몫과 나머지를 차례대로 나열한 것은? [4.2점]",
    "choices": [
      "$\\dfrac{1}{3}Q(x)$, $R$",
      "$3Q(x)$, $R$",
      "$\\dfrac{1}{3}Q(x)$, $3R$",
      "$Q(x)$, $\\dfrac{1}{3}R$",
      "$3Q(x)$, $\\dfrac{1}{3}R$"
    ],
    "answer": "①",
    "solution": "$2x^4+3x^2-4=(x-1)Q(x)+R=\\dfrac{1}{3}(3x-3)Q(x)+R=(3x-3)\\cdot\\dfrac{1}{3}Q(x)+R$이다.\n따라서 $3x-3$으로 나누었을 때의 몫은 $\\dfrac{1}{3}Q(x)$, 나머지는 $R$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 항등식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수배 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식에서 나누는 일차식이 $3$배 될 때 몫과 나머지의 변화를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$P(x)=(x-1)Q(x)+R$을 $3x-3$으로 묶어 몫과 나머지를 읽는다.",
    "decisiveStep": "$P(x)=(3x-3)\\cdot\\dfrac{1}{3}Q(x)+R$이므로 몫은 $\\dfrac{1}{3}Q(x)$, 나머지는 $R$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$P(x)=(x-1)Q(x)+R$을 $3x-3$으로 묶어 몫과 나머지를 읽는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^4+3x^2-4$를 $x-1$로"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 차례대로 나열한 것은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$2x^4+3x^2-4=(x-1)Q(x)+R",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식에서 제수 3(x-1)을 분리해 몫을 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "solution",
            "quote": "나누었을 때의 몫은 $\\dfrac{1}{3}Q(x)$, 나머지는 $R$이다.",
            "evidenceType": "IMPLIED",
            "justification": "제수가 3배 되면 몫이 1/3배가 됨을 확인함"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "이차함수 $y=x^2+(2k+a-2)x+k^2-b$의 그래프가 실수 $k$의 값에 관계없이 항상 직선 $y=-2x+3$과 접할 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "$x^2+(2k+a-2)x+k^2-b=-2x+3$에서 $x^2+(2k+a)x+k^2-b-3=0$이다.\n항상 접하므로 판별식 $D=(2k+a)^2-4(k^2-b-3)=4ak+a^2+4b+12=0$이 $k$에 대한 항등식이다.\n따라서 $4a=0 \\implies a=0$이고, $a^2+4b+12=0 \\implies b=-3$이다.\n그러므로 $a+b=0+(-3)=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 판별식과 항등식을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 전개와 항등식 계수 비교로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선이 $k$의 값에 관계없이 항상 직선에 접할 조건을 판별식 항등식으로 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "연립방정식 판별식 $D=0$을 $k$에 대한 항등식으로 정리한다.",
    "decisiveStep": "$4ak+a^2+4b+12=0$에서 $a=0$, $b=-3$을 구해 $a+b=-3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "연립방정식 판별식 $D=0$을 $k$에 대한 항등식으로 정리한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+(2k+a-2)x+k^2-b$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(2k+a)^2-4(k^2-b-3)=4ak+a^2+4b+12=0$이",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$k$에 대한 항등식이다.",
            "evidenceType": "NAMED"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2-4x+a=0$의 두 근이 $\\alpha$, $\\beta$이고, 이차방정식 $x^2+bx-12=0$의 두 근이 $\\alpha+\\beta$, $\\alpha\\beta$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "②",
    "solution": "$x^2-4x+a=0$에서 $\\alpha+\\beta=4$, $\\alpha\\beta=a$이다.\n$x^2+bx-12=0$의 두 근이 $4$, $a$이므로 근과 계수의 관계에 의해\n$4\\cdot a=-12 \\implies a=-3$, $4+(-3)=-b \\implies b=-1$이다.\n따라서 $a+b=-3+(-1)=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 연속 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 이차방정식의 두 근의 합과 곱을 근으로 갖는 다른 이차방정식에서 미정계수를 연쇄 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "첫 방정식에서 $\\alpha+\\beta=4$, $\\alpha\\beta=a$를 구해 둘째 방정식의 두 근으로 대입한다.",
    "decisiveStep": "$4a=-12 \\implies a=-3$이고 $4+(-3)=1=-b \\implies b=-1$이므로 $a+b=-4$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "첫 방정식에서 $\\alpha+\\beta=4$, $\\alpha\\beta=a$를 구해 둘째 방정식의 두 근으로 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+a=0$의 두 근이 $\\alpha$, $\\beta$이고,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a$, $b$에 대하여"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "다항식을 일차식으로 나누기"
    ],
    "content": "다항식 $P(x)=2x^3-x^2+4x+3$을 $2x-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(3)+R$의 값은? [4.5점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$x-\\dfrac{1}{2}$에 대해 조립제법을 시행하면 $P(x)=\\left(x-\\dfrac{1}{2}\\right)(2x^2+4)+5=(2x-1)(x^2+2)+5$이다.\n따라서 $Q(x)=x^2+2$, $R=5$이므로 $Q(3)+R=(3^2+2)+5=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 몫 보정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 계수 보정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $2$인 일차식 $2x-1$로 나눈 몫과 나머지를 조립제법 몫 보정으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x-\\dfrac{1}{2}$에 대해 조립제법을 시행한 뒤 몫을 $2$로 나누어 $Q(x)$를 구한다.",
    "decisiveStep": "$Q(x)=x^2+2$, $R=5$를 구해 $Q(3)+R=11+5=16$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$x-\\dfrac{1}{2}$에 대해 조립제법을 시행한 뒤 몫을 $2$로 나누어 $Q(x)$를 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=2x^3-x^2+4x+3$을 $2x-1$로"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$Q(3)+R$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 시행하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R$이라 할 때,"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "등식 $z^2=3+4\\sqrt{2}i$를 만족시키는 복소수 $z$에 대하여 $(z\\overline{z})^2$의 값은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.4점]",
    "choices": [
      "$41$",
      "$39$",
      "$37$",
      "$25$",
      "$17$"
    ],
    "answer": "①",
    "solution": "$z^2=3+4\\sqrt{2}i$의 양변에 켤레복소수를 취하면 $\\overline{z}^2=\\overline{z^2}=3-4\\sqrt{2}i$이다.\n따라서 $(z\\overline{z})^2=z^2\\overline{z}^2=(3+4\\sqrt{2}i)(3-4\\sqrt{2}i)=9+32=41$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수의 성질을 활용하는 순수 복소수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 곱셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 제곱과 켤레복소수의 성질 $(z\\overline{z})^2=z^2\\overline{z^2}$을 이용해 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z^2=3+4\\sqrt{2}i$의 켤레복소수 $\\overline{z}^2=3-4\\sqrt{2}i$를 곱한다.",
    "decisiveStep": "$(z\\overline{z})^2=(3+4\\sqrt{2}i)(3-4\\sqrt{2}i)=9+32=41$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z^2=3+4\\sqrt{2}i$의 켤레복소수 $\\overline{z}^2=3-4\\sqrt{2}i$를 곱한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$(z\\overline{z})^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "양변에 켤레복소수를 취하면 $\\overline{z}^2=\\overline{z^2}=3-4\\sqrt{2}i$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $z^2=3+4\\sqrt{2}i$를 만족시키는"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "삼차방정식 $x^3-5x+7=0$의 세 근을 $\\alpha$, $\\beta$, $\\gamma$라 할 때, $(\\alpha+\\beta)^3+(\\beta+\\gamma)^3+(\\gamma+\\alpha)^3$의 값은? [4.4점]",
    "choices": [
      "$-21$",
      "$-7$",
      "$14$",
      "$21$",
      "$35$"
    ],
    "answer": "④",
    "solution": "삼차방정식의 근과 계수의 관계에서 $\\alpha+\\beta+\\gamma=0$, $\\alpha\\beta\\gamma=-7$이다.\n따라서 $\\alpha+\\beta=-\\gamma$, $\\beta+\\gamma=-\\alpha$, $\\gamma+\\alpha=-\\beta$이다.\n$(\\alpha+\\beta)^3+(\\beta+\\gamma)^3+(\\gamma+\\alpha)^3=-(\\alpha^3+\\beta^3+\\gamma^3)$이고,\n$\\alpha+\\beta+\\gamma=0$일 때 $\\alpha^3+\\beta^3+\\gamma^3=3\\alpha\\beta\\gamma$이므로 구하는 값은 $-3\\alpha\\beta\\gamma=-3\\cdot(-7)=21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근과 계수의 관계와 세제곱 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 합 0 조건과 세제곱 항등식으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 세 근의 합이 $0$임을 이용해 $(\\alpha+\\beta)^3+(\\beta+\\gamma)^3+(\\gamma+\\alpha)^3$을 세 근의 곱으로 계산하는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\alpha+\\beta+\\gamma=0$을 이용해 식을 $-(\\alpha^3+\\beta^3+\\gamma^3)=-3\\alpha\\beta\\gamma$로 변형한다.",
    "decisiveStep": "$\\alpha\\beta\\gamma=-7$이므로 $-3(-7)=21$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "$\\alpha+\\beta+\\gamma=0$을 이용해 식을 $-(\\alpha^3+\\beta^3+\\gamma^3)=-3\\alpha\\beta\\gamma$로 변형한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-5x+7=0$의 세 근을 $\\alpha$, $\\beta$, $\\gamma$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$(\\alpha+\\beta)^3+(\\beta+\\gamma)^3+(\\gamma+\\alpha)^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "삼차방정식의 근과 계수의 관계에서 $\\alpha+\\beta+\\gamma=0$, $\\alpha\\beta\\gamma=-7$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$\\alpha^3+\\beta^3+\\gamma^3=3\\alpha\\beta\\gamma$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세 수의 합이 0일 때 세제곱 합 항등식을 적용함"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "넓이가 $18$인 직각이등변삼각형 $ABC$의 세 변의 길이 $a$, $b$, $c$가 등식 $(a+b-c)(a-b+c)=(b+c-a)(a+b+c)$를 만족시킬 때, $\\dfrac{ab}{c}$의 값은? [4.5점]",
    "choices": [
      "$3\\sqrt{2}$",
      "$6$",
      "$4\\sqrt{2}$",
      "$9$",
      "$6\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "주어진 등식을 합차 공식으로 정리하면\n$a^2-(b-c)^2=(b+c)^2-a^2 \\implies a^2-b^2+2bc-c^2=b^2+2bc+c^2-a^2$이다.\n따라서 $2a^2=2(b^2+c^2) \\implies a^2=b^2+c^2$이므로 빗변의 길이가 $a$이고 다른 두 변이 $b$, $c$인 직각삼각형이다.\n직각이등변삼각형이고 넓이가 $18$이므로 $b=c$, $\\dfrac{1}{2}bc=\\dfrac{1}{2}b^2=18 \\implies b=c=6$, $a=6\\sqrt{2}$이다.\n그러므로 $\\dfrac{ab}{c}=\\dfrac{6\\sqrt{2}\\cdot 6}{6}=6\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 등식 정리와 직각이등변삼각형 넓이를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 전개와 피타고라스 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변 관계식을 합차 공식으로 정리해 빗변을 판별하고, 넓이 조건으로 직각이등변삼각형의 변 길이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "등식의 양변을 합차 공식으로 전개해 $a^2=b^2+c^2$을 얻고 넓이 $18$에서 $b=c=6$을 구한다.",
    "decisiveStep": "$a=6\\sqrt{2}$, $b=c=6$이므로 $\\dfrac{ab}{c}=6\\sqrt{2}$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "등식의 양변을 합차 공식으로 전개해 $a^2=b^2+c^2$을 얻고 넓이 $18$에서 $b=c=6$을 구한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형이다.",
            "evidenceType": "NAMED"
          }
        ],
        "goal": [
          {
            "term": "비",
            "src": "stem",
            "quote": "$\\dfrac{ab}{c}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "주어진 등식을 합차 공식으로 정리하면",
            "evidenceType": "IMPLIED",
            "justification": "양변에 합차 공식을 적용해 피타고라스 관계식을 유도함"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $18$인 직각이등변삼각형 $ABC$의"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "복소수 $z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)에 대하여 $z^2-4z$가 실수일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.6점]\n<보기>\nㄱ. $\\overline{z}^2-4\\overline{z}$는 실수이다.\nㄴ. $z+\\overline{z}=4$\nㄷ. $z\\overline{z}<4$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$z^2-4z=(a+bi)^2-4(a+bi)=(a^2-b^2-4a)+2b(a-2)i$이다.\n$z^2-4z$가 실수이고 $b\\ne 0$이므로 $2b(a-2)=0 \\implies a=2$이다.\nㄱ. $z^2-4z$가 실수이므로 그 켤레복소수 $\\overline{z^2-4z}=\\overline{z}^2-4\\overline{z}$도 실수이다. (참)\nㄴ. $z+\\overline{z}=2a=4$ (참)\nㄷ. $z\\overline{z}=a^2+b^2=4+b^2>4$ ($b\\ne 0$)이므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 실수 조건과 켤레복소수 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수부분 0 조건과 켤레복소수 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2-4z$가 실수인 조건으로 복소수의 실수부분을 구한 뒤 켤레복소수 성질 명제를 판별하는 문항이다.",
    "level": "상",
    "primaryMethod": "$z=a+bi$ ($b\\ne 0$)에 대해 $z^2-4z$의 허수부분 $2b(a-2)=0$에서 $a=2$를 도출한다.",
    "decisiveStep": "$a=2$이므로 ㄱ, ㄴ은 참이고 ㄷ은 $z\\overline{z}=4+b^2>4$이므로 거짓이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z=a+bi$ ($b\\ne 0$)에 대해 $z^2-4z$의 허수부분 $2b(a-2)=0$에서 $a=2$를 도출한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)에 대하여"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "$z^2-4z$가 실수이고 $b\\ne 0$이므로 $2b(a-2)=0",
            "evidenceType": "IMPLIED",
            "justification": "실수 조건에 의해 허수부분=0을 적용함"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{z}$는 $z$의 켤레복소수이다.)"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "이차함수 $y=x^2-2kx+4k+5$의 그래프는 $x$축과 한 점에서 만나고, 이차함수 $y=-x^2+2x+k-2$의 그래프는 $x$축과 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값은? [4.6점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "④",
    "solution": "첫째 이차함수가 $x$축과 한 점에서 만나므로 $\\dfrac{D_1}{4}=(-k)^2-(4k+5)=k^2-4k-5=(k-5)(k+1)=0 \\implies k=-1$ 또는 $k=5$이다.\n둘째 이차함수가 $x$축과 서로 다른 두 점에서 만나므로 $\\dfrac{D_2}{4}=1^2-(-1)(k-2)=k-1>0 \\implies k>1$이다.\n따라서 두 조건을 모두 만족하는 실수 $k$의 값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 $x$축 교점 조건 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 판별식 조건 연립으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 $x$축과의 교점 개수 조건을 판별식 연립으로 풀어 유일한 실수 $k$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "첫 이차함수의 판별식 $D_1/4=0$에서 후보 $k$를 구한 뒤 둘째 이차함수의 $D_2/4>0$으로 걸러낸다.",
    "decisiveStep": "$k^2-4k-5=0$에서 $k=-1, 5$이고 $k-1>0$에서 $k=5$만 남는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "첫 이차함수의 판별식 $D_1/4=0$에서 후보 $k$를 구한 뒤 둘째 이차함수의 $D_2/4>0$으로 걸러낸다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2kx+4k+5$의 그래프는"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D_1}{4}=(-k)^2-(4k+5)=k^2-4k-5=(k-5)(k+1)=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "k-1>0 \\implies k>1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "둘째 이차함수의 두 교점 조건에서 k>1 범위를 구함"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "세 자연수 $a$, $b$, $c$가 등식 $(a^2-9b^2-c^2)c^2=a^2(c^2-a^2+9b^2)$을 만족시킬 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.7점]\n<보기>\nㄱ. $3b+c>a$\nㄴ. $a+3b>c^2$\nㄷ. $a=b+c=10$이면 $bc=16$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "주어진 식을 전개하여 이항하면\n$a^4-c^4-9b^2(a^2+c^2)=(a^2+c^2)(a^2-c^2-9b^2)=0$이다.\n$a, c$가 자연수이므로 $a^2+c^2>0$이고, 따라서 $a^2=(3b)^2+c^2$이다.\n즉, 세 변의 길이가 $a$, $3b$, $c$이고 빗변이 $a$인 직각삼각형이다.\nㄱ. 삼각형의 결정조건에 의해 $3b+c>a$이다. (참)\nㄴ. $a=5$, $b=1$, $c=4$이면 $5^2=3^2+4^2$을 만족하지만 $a+3b=8<16=c^2$이므로 거짓이다.\nㄷ. $a=10$, $c=10-b$를 대입하면 $100=9b^2+(10-b)^2 \\implies 10b(b-2)=0$이다.\n$b$는 자연수이므로 $b=2$, $c=8$이고 $bc=16$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차 다항식 등식 인수분해와 자연수 조건 합답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 반례·방정식 풀이로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차 등식을 인수분해해 피타고라스 관계식 $a^2=(3b)^2+c^2$을 도출하고 자연수 조건으로 세 보기를 판별하는 문항이다.",
    "level": "상",
    "primaryMethod": "등식을 $(a^2+c^2)(a^2-c^2-9b^2)=0$으로 인수분해해 $a^2=(3b)^2+c^2$을 얻는다.",
    "decisiveStep": "ㄱ은 삼각형 결정조건으로 참, ㄴ은 $(a,b,c)=(5,1,4)$ 반례로 거짓, ㄷ은 $b=2, c=8$로 참이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "등식을 $(a^2+c^2)(a^2-c^2-9b^2)=0$으로 인수분해해 $a^2=(3b)^2+c^2$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(a^2-9b^2-c^2)c^2=a^2(c^2-a^2+9b^2)$을 만족시킬 때,"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(a^2+c^2)(a^2-c^2-9b^2)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해해 피타고라스 관계식 a^2=(3b)^2+c^2을 유도함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "세 자연수 $a$, $b$, $c$가"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "서로 같은 복소수"
    ],
    "content": "이차방정식 $x^2+x+1=0$의 두 근 $\\alpha$, $\\beta$에 대하여 이차함수 $f(x)=x^2+px+q$가 $f(\\alpha^2)=3\\alpha$, $f(\\beta^2)=3\\beta$를 만족시킬 때, 두 실수 $p$, $q$에 대하여 $p^2+q^2$의 값은? [4.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$8$",
      "$10$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$\\alpha^2+\\alpha+1=0$이므로 $\\alpha^2=-1-\\alpha$, $\\alpha^3=1$, $\\alpha^4=\\alpha$이다.\n$f(\\alpha^2)=\\alpha^4+p\\alpha^2+q=\\alpha+p(-1-\\alpha)+q=(1-p)\\alpha+(q-p)=3\\alpha$이다.\n따라서 $(p+2)\\alpha+(p-q)=0$이다.\n$\\alpha$는 허수이고 $p$, $q$는 실수이므로 $p+2=0$, $p-q=0$에서 $p=-2$, $q=-2$이다.\n그러므로 $p^2+q^2=(-2)^2+(-2)^2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근의 차수 낮추기와 복소수 상등을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 축소와 실수·허수 계수 비교로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2+x+1=0$의 허근 $\\alpha$의 거듭제곱 차수 축소를 이용해 복소수 상등 조건으로 이차함수의 계수를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\alpha^3=1$, $\\alpha^2=-1-\\alpha$를 $f(\\alpha^2)=3\\alpha$에 대입하고 허수 상등으로 $p, q$를 결정한다.",
    "decisiveStep": "$(1-p)\\alpha+(q-p)=3\\alpha$에서 $p=-2$, $q=-2$를 구해 $p^2+q^2=8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\alpha^3=1$, $\\alpha^2=-1-\\alpha$를 $f(\\alpha^2)=3\\alpha$에 대입하고 허수 상등으로 $p, q$를 결정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+x+1=0$의 두 근 $\\alpha$, $\\beta$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$p^2+q^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$\\alpha^2=-1-\\alpha$, $\\alpha^3=1$, $\\alpha^4=\\alpha$이다.",
            "evidenceType": "IMPLIED",
            "justification": "허근의 주기성으로 4차항을 1차항으로 낮춤"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $p$, $q$에 대하여"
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
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차부등식 $3x^2+(a-2)x+a-2\\le 0$이 해를 갖지 않도록 하는 정수 $a$의 최댓값을 구하시오. [5점]",
    "choices": [],
    "answer": "$13$",
    "solution": "모든 실수 $x$에 대하여 $3x^2+(a-2)x+a-2>0$이 성립해야 한다.\n아래로 볼록하므로 판별식 $D=(a-2)^2-12(a-2)=(a-2)(a-14)<0 \\implies 2<a<14$이다.\n따라서 정수 $a$의 최댓값은 $13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대이차부등식 조건을 판별식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차부등식 $f(x)\\le 0$이 해를 갖지 않을 조건을 판별식 $D<0$으로 푸는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "모든 실수 $x$에 대해 $3x^2+(a-2)x+a-2>0$이 성립하도록 판별식 $D<0$을 푼다.",
    "decisiveStep": "$(a-2)(a-14)<0 \\implies 2<a<14$이므로 정수 $a$의 최댓값은 $13$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "모든 실수 $x$에 대해 $3x^2+(a-2)x+a-2>0$이 성립하도록 판별식 $D<0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_INTEGER",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q16",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "이차부등식 $3x^2+(a-2)x+a-2\\le 0$이"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $a$의 최댓값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(a-2)^2-12(a-2)=(a-2)(a-14)<0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$의 최댓값을"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "최고차항의 계수가 $2$인 삼차다항식 $f(x)$와 최고차항의 계수가 $3$인 이차다항식 $g(x)$가 다음 조건을 만족시킨다.\n(가) 모든 실수 $x$에 대하여 $f(x)+f(-x)=0$이다.\n(나) 모든 실수 $x$에 대하여 $g(x)-g(-x)=0$이다.\n(다) 다항식 $f(x)+g(x)$는 $x-1$로 나누어떨어진다.\n$f(2)+2g(3)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$60$",
    "solution": "조건 (가)에서 $f(-x)=-f(x)$이므로 $f(x)$는 홀수차 항만 존재해 $f(x)=2x^3+ax$라 놓을 수 있다.\n조건 (나)에서 $g(-x)=g(x)$이므로 $g(x)$는 짝수차 항과 상수항만 존재해 $g(x)=3x^2+b$라 놓을 수 있다.\n조건 (다)에서 $f(1)+g(1)=0$이므로 $(2+a)+(3+b)=0 \\implies a+b=-5$이다.\n따라서 $f(2)+2g(3)=(16+2a)+2(27+b)=70+2(a+b)=70+2(-5)=60$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 대칭성과 나머지정리를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 소거와 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기함수·우함수 항등 조건으로 다항식의 차수 항을 제한하고 나머지정리로 함숫값의 일차결합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=2x^3+ax$, $g(x)=3x^2+b$로 설정한 뒤 $f(1)+g(1)=0$을 이용해 $a+b=-5$를 구한다.",
    "decisiveStep": "$f(2)+2g(3)=(16+2a)+2(27+b)=70+2(a+b)=60$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$f(x)=2x^3+ax$, $g(x)=3x^2+b$로 설정한 뒤 $f(1)+g(1)=0$을 이용해 $a+b=-5$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q17",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $2$인 삼차다항식 $f(x)$와"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(2)+2g(3)$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "$f(-x)=-f(x)$이므로 $f(x)$는 홀수차 항만 존재해",
            "evidenceType": "IMPLIED",
            "justification": "기함수·우함수 조건으로 다항식의 항을 결정함"
          }
        ],
        "condition": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "조건 (다)에서 $f(1)+g(1)=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x-1로 나누어떨어짐 조건을 적용함"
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
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "이차함수 $y=\\dfrac{1}{4k}(x-k)^2$의 그래프는 $0$이 아닌 실수 $k$의 값에 관계없이 항상 서로 다른 두 직선 $l$, $m$과 접한다. 두 직선 $l$, $m$과 직선 $x=6$으로 둘러싸인 부분의 넓이를 구하시오. [5점]",
    "choices": [],
    "answer": "$18$",
    "solution": "접하는 직선을 $y=mx+n$이라 놓고 연립하면 $(x-k)^2=4k(mx+n)$,\n즉 $x^2-2k(1+2m)x+k^2-4kn=0$이 중근을 가진다.\n판별식 $\\dfrac{D}{4}=k^2(1+2m)^2-(k^2-4kn)=\\{(1+2m)^2-1\\}k^2+4nk=0$이 $0$이 아닌 모든 실수 $k$에 대해 성립한다.\n따라서 $4n=0 \\implies n=0$이고 $(1+2m)^2=1 \\implies m=0$ 또는 $m=-1$이다.\n즉, 두 직선은 $y=0$과 $y=-x$이다.\n두 직선 $y=0$, $y=-x$와 직선 $x=6$은 세 꼭짓점이 $(0,0)$, $(6,0)$, $(6,-6)$인 직각삼각형을 이루므로 넓이는 $\\dfrac{1}{2}\\times 6\\times 6=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선족의 공통접선과 둘러싸인 도형 넓이 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 항등식과 삼각형 넓이 공식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$가 포함된 이차함수족이 항상 접하는 두 공통접선을 판별식 항등식으로 구해 둘러싸인 넓이를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$y=mx+n$과 연립해 판별식 $D/4=0$을 $k$에 대한 항등식으로 풀어 두 직선 $y=0$, $y=-x$를 구한다.",
    "decisiveStep": "두 직선 $y=0$, $y=-x$와 $x=6$이 만드는 직각삼각형의 넓이 $\\dfrac{1}{2}\\cdot 6\\cdot 6=18$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$y=mx+n$과 연립해 판별식 $D/4=0$을 $k$에 대한 항등식으로 풀어 두 직선 $y=0$, $y=-x$를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q18",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=\\dfrac{1}{4k}(x-k)^2$의 그래프는"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "둘러싸인 부분의 넓이를 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=k^2(1+2m)^2-(k^2-4kn)=\\{(1+2m)^2-1\\}k^2+4nk=0$이",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$0$이 아닌 실수 $k$의 값에 관계없이 항상",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식 조건으로 두 직선을 구함"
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
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "인수 판정"
    ],
    "content": "다항식 $f(x)=x^4+2x^3-9x^2-2x+8$을 $x+a$로 나누었을 때의 몫을 $Q(x)$라 하자. 실수 $a$에 대하여 다항식 $f(x)$가 $x+a$로 나누어떨어질 때, $Q(2a)$의 최댓값과 최솟값의 합을 구하고 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$-170$",
    "solution": "$f(x)$를 인수분해하면 $f(1)=0$, $f(-1)=0$이므로 조립제법에 의해\n$f(x)=(x-1)(x+1)(x^2+2x-8)=(x-1)(x+1)(x-2)(x+4)$이다.\n$f(x)$가 $x+a$로 나누어떨어지므로 $f(-a)=0$, 즉 $a\\in\\{-1, 1, 2, -4\\}$이다.\n또한 $f(x)=(x+a)Q(x)$에 $x=2a$를 대입하면 $f(2a)=3aQ(2a) \\implies Q(2a)=\\dfrac{f(2a)}{3a}$이다.\n(i) $a=-1$일 때: $Q(-2)=\\dfrac{(-3)(-1)(-4)(2)}{-3}=8$\n(ii) $a=1$일 때: $Q(2)=\\dfrac{f(2)}{3}=0$\n(iii) $a=2$일 때: $Q(4)=\\dfrac{3\\cdot 5\\cdot 2\\cdot 8}{6}=40$\n(iv) $a=-4$일 때: $Q(-8)=\\dfrac{(-9)(-7)(-10)(-4)}{-12}=-210$\n따라서 $Q(2a)$의 최댓값은 $40$, 최솟값은 $-210$이므로 합은 $40+(-210)=-170$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차다항식 인수분해와 몫의 함숫값 비교 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 4개 후보 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수분해해 나누어떨어지게 하는 실수 $a$를 모두 찾고 각 몫의 함숫값 $Q(2a)$의 최대·최소를 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=(x-1)(x+1)(x-2)(x+4)$로 인수분해해 $a\\in\\{-1, 1, 2, -4\\}$를 구하고 $Q(2a)$를 비교한다.",
    "decisiveStep": "$a=2$일 때 최댓값 $40$, $a=-4$일 때 최솟값 $-210$을 구해 합 $-170$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(x)=(x-1)(x+1)(x-2)(x+4)$로 인수분해해 $a\\in\\{-1, 1, 2, -4\\}$를 구하고 $Q(2a)$를 비교한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^4+2x^3-9x^2-2x+8$을 $x+a$로"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$Q(2a)$의 최댓값과 최솟값의 합을 구하고"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$f(x)=(x-1)(x+1)(x^2+2x-8)=(x-1)(x+1)(x-2)(x+4)$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$Q(2a)$의 최댓값과 최솟값의 합을"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "근의 조건"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3+3kpx^2+32k^3=0$의 중근을 $\\alpha$, 나머지 한 근을 $\\beta$ ($\\alpha>\\beta$)라 하자. $\\alpha^2+\\beta^2=20$일 때, 다음 물음에 답하고 그 과정을 서술하시오. [총 10점]\n1) $\\alpha$, $\\beta$의 값을 구하시오. [2점]\n2) 두 실수 $k$, $p$의 값을 구하시오. [2점]\n3) 연립부등식 $\\begin{cases}kp(x-\\alpha)(x-\\beta)>0\\\\x^2-2(n+1)x+n^2+2n\\ge 0\\end{cases}$을 만족시키는 정수 $x$가 $4$개가 되도록 하는 모든 정수 $n$의 값의 합을 구하시오. [6점]",
    "choices": [],
    "answer": "1) $\\alpha=4, \\beta=-2$; 2) $k=1, p=-2$; 3) $0$",
    "solution": "1) 삼차방정식 $x^3+3kpx^2+32k^3=0$의 세 근이 $\\alpha$, $\\alpha$, $\\beta$이므로 근과 계수의 관계에서\n$2\\alpha+\\beta=-3kp$, $\\alpha^2+2\\alpha\\beta=0$, $\\alpha^2\\beta=-32k^3$이다.\n만약 $\\alpha=0$이면 $\\alpha^2+\\beta^2=20$에서 $\\beta=\\pm 2\\sqrt{5}$이지만 $k\\ne 0$ (그렇지 않으면 $\\alpha=\\beta=0$)이므로 $\\alpha\\ne 0$이다.\n따라서 $\\alpha+2\\beta=0 \\implies \\alpha=-2\\beta$이고, $\\alpha^2+\\beta^2=5\\beta^2=20 \\implies \\beta=\\pm 2$이다.\n$\\alpha>\\beta$이므로 $\\alpha=4$, $\\beta=-2$이다.\n2) $\\alpha^2\\beta=16\\cdot(-2)=-32=-32k^3 \\implies k^3=1 \\implies k=1$ ($k$는 실수)이다.\n$2\\alpha+\\beta=8-2=6=-3kp=-3p \\implies p=-2$이다.\n3) $kp=-2<0$이므로 첫째 부등식은 $-2(x-4)(x+2)>0 \\implies -2<x<4$이다.\n이 범위의 정수는 $-1, 0, 1, 2, 3$의 $5$개이다.\n둘째 부등식은 $(x-n)(x-n-2)\\ge 0 \\implies x\\le n$ 또는 $x\\ge n+2$이다.\n연립부등식을 만족시키는 정수가 $4$개이려면 $-2<x<4$의 정수 $5$개 중 $n<x<n+2$에 속하는 정수 $x=n+1$이 정확히 $1$개 포함되어야 한다.\n따라서 $n+1\\in\\{-1, 0, 1, 2, 3\\} \\implies n\\in\\{-2, -1, 0, 1, 2\\}$이고, 모든 정수 $n$의 값의 합은 $-2-1+0+1+2=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 중근과 연립이차부등식 정수해 조건을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 부등식 정수해 개수로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 중근 조건으로 근과 계수를 결정한 뒤 연립이차부등식의 정수해 개수 조건으로 매개 정수의 합을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$2\\alpha+\\beta=-3kp$, $\\alpha^2+2\\alpha\\beta=0$, $\\alpha^2\\beta=-32k^3$과 $\\alpha^2+\\beta^2=20$을 연립해 $\\alpha, \\beta, k, p$를 구하고 연립부등식의 정수해를 센다.",
    "decisiveStep": "$\\alpha=4$, $\\beta=-2$, $k=1$, $p=-2$에서 $-2<x<4$와 $x\\le n$ 또는 $x\\ge n+2$의 공통 정수해가 $4$개가 되는 $n=-2,-1,0,1,2$의 합 $0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$2\\alpha+\\beta=-3kp$, $\\alpha^2+2\\alpha\\beta=0$, $\\alpha^2\\beta=-32k^3$과 $\\alpha^2+\\beta^2=20$을 연립해 $\\alpha, \\beta, k, p$를 구하고 연립부등식의 정수해를 센다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "20_매산고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "$x$에 대한 삼차방정식 $x^3+3kpx^2+32k^3=0$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 $n$의 값의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 $\\alpha$,"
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
