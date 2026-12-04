/* 2026학년도 매산여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_매산여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "26_매산여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "26_매산여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/26_매산여고_1학기_중간_고1_기출_c.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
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
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "두 다항식 $A=x^3+kx^2-3x+2$, $B=x^3-2x^2+2x-1$에 대하여 $2A-3B$에서 $x^2$의 계수와 $x$의 계수가 서로 같을 때, 상수 $k$의 값은? (3.4점)",
    "choices": [
      "$-12$",
      "$-11$",
      "$-10$",
      "$-9$",
      "$-8$"
    ],
    "answer": "④",
    "solution": "$2A-3B=2(x^3+kx^2-3x+2)-3(x^3-2x^2+2x-1)$\n$=-x^3+(2k+6)x^2-12x+7$\n$x^2$의 계수와 $x$의 계수가 같으므로 $2k+6=-12$\n따라서 $2k=-18$이므로 $k=-9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 후 동류항 계수 등치만으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 $2A-3B$의 이차항과 일차항의 계수를 비교해 미정계수 $k$를 구하는 기본 연산 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-3B$를 전개해 $x^2$의 계수 $2k+6$과 $x$의 계수 $-12$를 같게 둔다.",
    "decisiveStep": "$2k+6=-12$에서 $k=-9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-3B$를 전개해 $x^2$의 계수 $2k+6$과 $x$의 계수 $-12$를 같게 둔다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수와 $x$의 계수가 서로 같을 때, 상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=x^3+kx^2-3x+2$"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$x^2$의 계수와 $x$의 계수가 같으므로 $2k+6=-12$",
            "evidenceType": "IMPLIED",
            "justification": "2A-3B의 이차항과 일차항 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$B=x^3-2x^2+2x-1$에 대하여"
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
    "content": "$(x^2+ax-2)(3x^2-2x+5)$를 전개한 식에서 $x^3$의 계수가 $7$일 때, 상수 $a$의 값은? (3.8점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$(x^2+ax-2)(3x^2-2x+5)$의 전개식에서 $x^3$항은\n$x^2\\cdot(-2x)+ax\\cdot 3x^2=(3a-2)x^3$\n$x^3$의 계수가 $7$이므로 $3a-2=7$\n따라서 $a=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 곱셈 전개 계수 추출 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x^3$항만 선택적으로 계산하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 곱에서 $x^3$항만 골라내어 주어진 계수 $7$로부터 상수 $a$를 역산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$(x^2+ax-2)(3x^2-2x+5)$의 전개식에서 $x^3$의 계수 $3a-2$를 $7$과 같게 둔다.",
    "decisiveStep": "$3a-2=7$에서 $a=3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$(x^2+ax-2)(3x^2-2x+5)$의 전개식에서 $x^3$의 계수 $3a-2$를 $7$과 같게 둔다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^3$의 계수가 $7$일 때, 상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "stem",
            "quote": "전개한 식에서"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$x^3$의 계수가 $7$이므로 $3a-2=7$",
            "evidenceType": "IMPLIED",
            "justification": "x^3항의 계수를 7과 비교해 a를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$(x^2+ax-2)(3x^2-2x+5)$"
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
    "points": 3.4,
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
    "content": "다항식 $P(x)=2x^3-3x^2+x-5$를 $x-1$로 나누었을 때의 나머지를 $R_1$, $x+1$로 나누었을 때의 나머지를 $R_2$라 할 때, $R_1-R_2$의 값은? (3.4점)",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여\n$R_1=P(1)=2-3+1-5=-5$\n$R_2=P(-1)=-2-3-1-5=-11$\n따라서 $R_1-R_2=-5-(-11)=6$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 수치대입 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "함숫값 두 개를 대입해 차를 구하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리를 두 번 적용하여 두 일차식으로 나눈 나머지의 차 $R_1-R_2$를 구한다.",
    "level": "하",
    "primaryMethod": "나머지정리로 $R_1=P(1)$과 $R_2=P(-1)$을 각각 계산한 뒤 차를 구한다.",
    "decisiveStep": "$R_1=-5$, $R_2=-11$로부터 $R_1-R_2=6$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "나머지정리로 $R_1=P(1)$과 $R_2=P(-1)$을 각각 계산한 뒤 차를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$R_1-R_2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=2x^3-3x^2+x-5$"
          },
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지를 $R_1$"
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
    "points": 3.8,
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
      "서로 같은 복소수"
    ],
    "content": "등식 $(1+i)x+(1-2i)y=\\overline{7+2i}$를 만족시키는 실수 $x, y$에 대하여 $x^2+y^2$의 값은? (단, $i=\\sqrt{-1}$) (3.8점)",
    "choices": [
      "$25$",
      "$26$",
      "$27$",
      "$28$",
      "$29$"
    ],
    "answer": "①",
    "solution": "$\\overline{7+2i}=7-2i$이고 좌변을 정리하면 $(x+y)+(x-2y)i=7-2i$\n$x, y$가 실수이므로 $x+y=7$, $x-2y=-2$\n두 식을 빼면 $3y=9\\implies y=3$, $x=4$\n따라서 $x^2+y^2=4^2+3^2=25$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 및 켤레복소수 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 비교 연립으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 상등과 켤레복소수를 결합하여 실수 $x, y$의 제곱합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "좌변을 실수부와 허수부로 정리하고 $\\overline{7+2i}=7-2i$와 비교해 연립방정식을 푼다.",
    "decisiveStep": "$x+y=7$, $x-2y=-2$에서 $x=4, y=3$을 구해 $x^2+y^2=25$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "좌변을 실수부와 허수부로 정리하고 $\\overline{7+2i}=7-2i$와 비교해 연립방정식을 푼다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$x^2+y^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "등식 $(1+i)x+(1-2i)y=\\overline{7+2i}$"
          },
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "$(x+y)+(x-2y)i=7-2i$",
            "evidenceType": "IMPLIED",
            "justification": "실수부와 허수부를 각각 비교해 연립방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "등식 $(1+i)x+(1-2i)y=\\overline{7+2i}$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "만족시키는 실수 $x, y$"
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
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "복소수 $z=\\dfrac{4+2i}{1-i}+1-4i$에 대하여 $\\overline{z}=a+bi$일 때, 실수 $a, b$에 대하여 $a+2b$의 값은? (단, $i=\\sqrt{-1}$) (3.8점)",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{4+2i}{1-i}=\\dfrac{(4+2i)(1+i)}{(1-i)(1+i)}=\\dfrac{2+6i}{2}=1+3i$\n$z=(1+3i)+(1-4i)=2-i$\n따라서 $\\overline{z}=2+i$이므로 $a=2$, $b=1$\n$a+2b=2+2(1)=4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 사칙연산 및 켤레복소수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 켤레 변환만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 나눗셈 후 켤레복소수 $\\overline{z}$의 실수부와 허수부로부터 $a+2b$를 구한다.",
    "level": "중",
    "primaryMethod": "분모 $1-i$를 실수화하여 $z=2-i$를 구한 뒤 켤레복소수 $\\overline{z}=2+i$를 얻는다.",
    "decisiveStep": "$a=2, b=1$에서 $a+2b=4$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "분모 $1-i$를 실수화하여 $z=2-i$를 구한 뒤 켤레복소수 $\\overline{z}=2+i$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+2b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{z}=a+bi$일 때"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{4+2i}{1-i}+1-4i$"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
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
    "content": "$x$에 대한 이차함수 $y=x^2-2kx+3k+10$의 그래프가 $x$축과 한 점에서 만나도록 하는 모든 실수 $k$의 값의 곱은? (3.8점)",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "그래프가 $x$축과 한 점에서 만나므로 이차방정식 $x^2-2kx+3k+10=0$의 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-k)^2-(3k+10)=k^2-3k-10=0$\n$(k-5)(k+2)=0$이므로 $k=5$ 또는 $k=-2$\n따라서 모든 실수 $k$의 값의 곱은 $5\\times(-2)=-10$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 그래프와 x축 접선 판별식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 $D=0$ 방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 $x$축에 접할 조건으로부터 이차방정식의 두 실수 $k$의 곱을 구한다.",
    "level": "중",
    "primaryMethod": "이차방정식 $x^2-2kx+3k+10=0$의 판별식 $\\frac{D}{4}=0$을 세운다.",
    "decisiveStep": "$k^2-3k-10=0$의 두 근의 곱 $-10$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "이차방정식 $x^2-2kx+3k+10=0$의 판별식 $\\frac{D}{4}=0$을 세운다."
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
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 곱은?"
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
            "quote": "이차함수 $y=x^2-2kx+3k+10$"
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
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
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
    "content": "$1 \\le x \\le 4$에서 이차함수 $y=-x^2+6x-4$의 최댓값과 최솟값의 차는? (3.8점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$y=-x^2+6x-4=-(x-3)^2+5$\n$1\\le x\\le 4$에서 꼭짓점의 $x$좌표 $3$이 구간에 포함되므로\n$x=3$일 때 최댓값은 $5$, $x=1$일 때 최솟값은 $-(1-3)^2+5=1$ ($x=4$일 때 $4$)\n따라서 최댓값과 최솟값의 차는 $5-1=4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서의 이차함수 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "6",
          "-4"
        ],
        "domain": [
          1,
          4
        ],
        "viewport": [
          0,
          5,
          -1,
          7
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            1,
            4
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 3,
            "y": 5
          },
          {
            "id": "A",
            "x": 1,
            "y": 1
          },
          {
            "id": "B",
            "x": 4,
            "y": 4
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간 [1, 4]에서 x=3일 때 최댓값 5, x=1일 때 최솟값 1을 갖는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 $[1, 4]$에서 위로 볼록한 이차함수의 최댓값과 최솟값의 차를 구한다.",
    "level": "중",
    "primaryMethod": "$y=-(x-3)^2+5$로 변형해 꼭짓점 $x=3$과 양 끝점의 함숫값을 비교한다.",
    "decisiveStep": "최댓값 $5$와 최솟값 $1$의 차 $5-1=4$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-(x-3)^2+5$로 변형해 꼭짓점 $x=3$과 양 끝점의 함숫값을 비교한다."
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
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q07",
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
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-x^2+6x-4=-(x-3)^2+5$",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 좌표를 구하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+6x-4$"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$1 \\le x \\le 4$에서"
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
      "곱셈공식"
    ],
    "content": "$x=\\dfrac{1}{\\sqrt{5}-2}$, $y=\\dfrac{1}{\\sqrt{5}+2}$일 때, $x^3-y^3$의 값은? (3.8점)",
    "choices": [
      "$72$",
      "$76$",
      "$80$",
      "$84$",
      "$88$"
    ],
    "answer": "②",
    "solution": "분모를 유리화하면 $x=\\sqrt{5}+2$, $y=\\sqrt{5}-2$\n$x-y=4$, $xy=(\\sqrt{5}+2)(\\sqrt{5}-2)=1$이므로\n$x^3-y^3=(x-y)^3+3xy(x-y)=4^3+3\\cdot 1\\cdot 4=64+12=76$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화와 세제곱 차 공식 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화 후 $x-y$와 $xy$를 이용해 $x^3-y^3$을 계산하는 곱셈공식 변형 문항이다.",
    "level": "중",
    "primaryMethod": "$x=\\sqrt{5}+2$, $y=\\sqrt{5}-2$로 유리화한 뒤 $(x-y)^3+3xy(x-y)$를 계산한다.",
    "decisiveStep": "$x-y=4, xy=1$을 대입해 $64+12=76$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x=\\sqrt{5}+2$, $y=\\sqrt{5}-2$로 유리화한 뒤 $(x-y)^3+3xy(x-y)$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^3-y^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "유리화",
            "src": "solution",
            "quote": "분모를 유리화하면 $x=\\sqrt{5}+2$, $y=\\sqrt{5}-2$",
            "evidenceType": "IMPLIED",
            "justification": "분모를 유리화하여 차와 곱을 간단히 구함"
          },
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3-y^3=(x-y)^3+3xy(x-y)=4^3+3\\cdot 1\\cdot 4=64+12=76$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 차 공식을 변형해 대입함"
          }
        ],
        "given": [
          {
            "term": "무리수",
            "src": "stem",
            "quote": "$x=\\dfrac{1}{\\sqrt{5}-2}$, $y=\\dfrac{1}{\\sqrt{5}+2}$일 때"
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
      "미정계수 결정"
    ],
    "content": "다항식 $P(x)=x^3+ax^2+bx-4$를 $x^2-2x-3$으로 나누었을 때의 나머지가 $3x+5$일 때, 실수 $a, b$에 대하여 $2a+b$의 값은? (3.9점)",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$P(x)=(x-3)(x+1)Q(x)+3x+5$라 하면\n$P(3)=27+9a+3b-4=14\\implies 3a+b=-3$\n$P(-1)=-1+a-b-4=2\\implies a-b=7$\n두 식을 더하면 $4a=4\\implies a=1$, $b=-6$\n따라서 $2a+b=2(1)-6=-4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 연립방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 근 $3, -1$ 대입 후 연립으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식 $x^2-2x-3$으로 나눈 일차식 나머지 조건으로부터 미정계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-2x-3=(x-3)(x+1)$을 이용해 $P(3)=14$, $P(-1)=2$를 연립한다.",
    "decisiveStep": "$3a+b=-3$, $a-b=7$을 연립해 $a=1, b=-6$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x^2-2x-3=(x-3)(x+1)$을 이용해 $P(3)=14$, $P(-1)=2$를 연립한다."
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
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$2a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$P(x)=(x-3)(x+1)Q(x)+3x+5$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식에 두 근 3, -1을 대입함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2+bx-4$"
          },
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $3x+5$일 때"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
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
    "content": "다항식 $x^3+ax^2+bx+9$가 $(x-3)^2$으로 나누어떨어질 때, 상수 $a, b$에 대하여 $a+b$의 값은? (4.0점)",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "④",
    "solution": "$x^3+ax^2+bx+9=(x-3)^2(x+c)$라 하면\n$(x^2-6x+9)(x+c)=x^3+(c-6)x^2+(9-6c)x+9c$\n상수항을 비교하면 $9c=9\\implies c=1$\n따라서 $a=1-6=-5$, $b=9-6(1)=3$이므로 $a+b=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 미정계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 계수 비교만으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식이 완전제곱식 $(x-3)^2$을 인수로 가질 조건을 항등식으로 풀어 계수 합을 구한다.",
    "level": "중",
    "primaryMethod": "$x^3+ax^2+bx+9=(x-3)^2(x+c)$로 두고 상수항과 계수를 비교한다.",
    "decisiveStep": "$9c=9$에서 $c=1$을 구해 $a=-5, b=3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^3+ax^2+bx+9=(x-3)^2(x+c)$로 두고 상수항과 계수를 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "stem",
            "quote": "$(x-3)^2$으로 나누어떨어질 때"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "상수항을 비교하면 $9c=9\\implies c=1$",
            "evidenceType": "IMPLIED",
            "justification": "몫을 x+c로 두고 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3+ax^2+bx+9$"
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
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-4x+3k-5=0$이 실근을 갖도록 하는 자연수 $k$의 개수는? (3.8점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "이차방정식이 실근을 가지므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-2)^2-(3k-5)=9-3k\\ge 0\\implies k\\le 3$\n따라서 자연수 $k$는 $1, 2, 3$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 실근 조건 판별식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 실근을 가질 조건($D\\ge 0$)을 만족하는 자연수 $k$의 개수를 구한다.",
    "level": "중",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=4-(3k-5)\\ge 0$을 풀어 자연수 $k$의 범위를 구한다.",
    "decisiveStep": "$k\\le 3$에서 자연수 $k=1, 2, 3$의 개수 $3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "짝수 판별식 $\\frac{D}{4}=4-(3k-5)\\ge 0$을 풀어 자연수 $k$의 범위를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 개수는?"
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
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+3k-5=0$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖도록 하는"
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
    "points": 4.0,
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
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "인수분해·근의 공식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2kax+(a^2+1)k+b-3=0$이 실수 $k$의 값에 관계없이 항상 $1$을 근으로 가질 때, 두 상수 $a, b$에 대하여 $a+b$의 값은? (4.0점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$x=1$을 대입하면 $1-2ka+(a^2+1)k+b-3=0$\n$k$에 대하여 정리하면 $(a^2-2a+1)k+(b-2)=0$, 즉 $(a-1)^2k+(b-2)=0$\n실수 $k$의 값에 관계없이 성립하므로 $(a-1)^2=0$, $b-2=0$\n따라서 $a=1, b=2$이므로 $a+b=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식과 이차방정식의 근 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근 대입 후 $k$에 대한 항등식 계수 비교로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정 근 $x=1$을 대입한 뒤 실수 $k$에 대한 항등식 조건으로 $a, b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$을 대입해 $k$에 대하여 내림차순 정리하고 $k$의 계수와 상수항을 $0$으로 둔다.",
    "decisiveStep": "$(a-1)^2k+(b-2)=0$에서 $a=1, b=2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "인수분해·근의 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=1$을 대입해 $k$에 대하여 내림차순 정리하고 $k$의 계수와 상수항을 $0$으로 둔다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q12",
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
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $k$의 값에 관계없이 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식 조건을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2kax+(a^2+1)k+b-3=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값에 관계없이"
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
    "points": 3.8,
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
    "content": "이차함수 $y=x^2-3x+k$의 그래프와 직선 $y=x+2$가 만나지 않도록 하는 자연수 $k$의 최솟값은? (3.8점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$x^2-3x+k=x+2\\implies x^2-4x+k-2=0$\n그래프가 직선과 만나지 않으므로 판별식 $D$에 대하여\n$\\dfrac{D}{4}=(-2)^2-(k-2)=6-k<0\\implies k>6$\n따라서 자연수 $k$의 최솟값은 $7$이다.",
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
          "7"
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
            "y": 4.75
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
      "caption": "k=7일 때 포물선 y=x^2-3x+7은 직선 y=x+2의 위쪽에 있어 만나지 않는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선이 만나지 않을 조건($D<0$)으로 자연수 $k$의 최솟값을 구한다.",
    "level": "중",
    "primaryMethod": "$x^2-3x+k=x+2$의 판별식 $\\frac{D}{4}=6-k<0$을 푼다.",
    "decisiveStep": "$k>6$에서 자연수 $k$의 최솟값 $7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-3x+k=x+2$의 판별식 $\\frac{D}{4}=6-k<0$을 푼다."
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
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q13",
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
            "quote": "이차함수 $y=x^2-3x+k$"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x+2$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 최솟값"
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
    "points": 4.0,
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
    "content": "실수 $t$에 대하여 $t \\le x \\le t+3$에서 이차함수 $f(x)=-x^2+4x+3$의 최댓값을 $g(t)$라 할 때, 방정식 $g(t)=7$을 만족시키는 실수 $t$의 값의 범위는? (4.0점)",
    "choices": [
      "$-1 \\le t \\le 2$",
      "$-1 < t < 2$",
      "$t \\le -1$",
      "$t \\ge 2$",
      "$-2 \\le t \\le 1$"
    ],
    "answer": "①",
    "solution": "$f(x)=-x^2+4x+3=-(x-2)^2+7$\n이차함수 $f(x)$의 최댓값은 $x=2$일 때 $7$이므로 $g(t)=7$이 되려면 꼭짓점 $x=2$가 구간 $[t, t+3]$에 포함되어야 한다.\n$t\\le 2\\le t+3$\n따라서 $-1\\le t\\le 2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 구간에서의 이차함수 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "4",
          "3"
        ],
        "domain": [
          -1,
          5
        ],
        "viewport": [
          -2,
          6,
          -2,
          9
        ],
        "requiredPoints": [
          {
            "id": "V",
            "x": 2,
            "y": 7
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "꼭짓점 x=2가 구간 [t, t+3]에 포함될 때 최댓값 g(t)=7이 된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "움직이는 구간 $[t, t+3]$에서 위로 볼록한 이차함수의 최댓값이 꼭짓점 함숫값 $7$이 되는 조건을 구한다.",
    "level": "중",
    "primaryMethod": "$f(x)=-(x-2)^2+7$의 최댓값이 $7$이 되려면 꼭짓점 $x=2$가 $[t, t+3]$에 속해야 한다.",
    "decisiveStep": "$t\\le 2\\le t+3$에서 $-1\\le t\\le 2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=-(x-2)^2+7$의 최댓값이 $7$이 되려면 꼭짓점 $x=2$가 $[t, t+3]$에 속해야 한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $t$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=-x^2+4x+3=-(x-2)^2+7$",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 좌표를 구해 구간 포함 조건을 세움"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-x^2+4x+3$"
          },
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $g(t)$라 할 때"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$t \\le x \\le t+3$에서"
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
      "고차식 조건"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $P(x)$를 $x^2-9$로 나누었을 때의 몫과 나머지는 서로 같다. $(x+3)P(x)$가 $x^2-9$로 나누어떨어질 때, $P(4)$의 값은? (4.5점)",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$P(x)$가 최고차항의 계수가 $1$인 삼차다항식이므로 $x^2-9$로 나눈 몫을 $x+a$라 하면 나머지도 $x+a$이다.\n$P(x)=(x^2-9)(x+a)+(x+a)=(x+a)(x^2-8)$\n$(x+3)P(x)$가 $x^2-9=(x-3)(x+3)$으로 나누어떨어지려면 $P(x)$가 $x-3$으로 나누어떨어져야 하므로 $P(3)=0$\n$(3+a)(9-8)=0\\implies a=-3$\n따라서 $P(x)=(x-3)(x^2-8)$이므로 $P(4)=(4-3)(16-8)=8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식의 나눗셈 항등식과 인수정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 인수분해와 인수정리 적용으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫과 나머지가 같다는 조건과 $(x+3)P(x)$의 나눗셈 조건을 결합해 삼차다항식 $P(x)$를 결정한다.",
    "level": "상",
    "primaryMethod": "$P(x)=(x^2-9)(x+a)+(x+a)=(x+a)(x^2-8)$로 인수분해하고 $x-3$ 인수 조건을 적용한다.",
    "decisiveStep": "$P(3)=0$에서 $a=-3$을 구해 $P(4)=8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(x)=(x^2-9)(x+a)+(x+a)=(x+a)(x^2-8)$로 인수분해하고 $x-3$ 인수 조건을 적용한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$P(4)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x^2-9$로 나누었을 때의 몫과 나머지는 서로 같다"
          },
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(3)=0$",
            "evidenceType": "IMPLIED",
            "justification": "(x+3)P(x)가 x^2-9로 나누어떨어지므로 P(3)=0임"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 삼차다항식 $P(x)$"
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
      "고차식 조건"
    ],
    "content": "다항식 $f(x)$를 $(x-1)^3$으로 나누었을 때의 나머지는 $x^2+3x+1$이고, $(x+1)^2$으로 나누었을 때의 나머지는 $2x+5$이다. $f(x)$를 $(x-1)^2(x+1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(3)$의 값은? (4.5점)",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=(x-1)^3Q_1(x)+x^2+3x+1=(x-1)^3Q_1(x)+(x-1)^2+5x$이므로 $f(x)$를 $(x-1)^2$으로 나눈 나머지는 $5x$이다.\n따라서 $R(x)=c(x-1)^2+5x$라 둘 수 있다.\n한편 $f(x)$를 $(x+1)^2$으로 나눈 나머지가 $2x+5$이므로 $f(-1)=2(-1)+5=3$\n$R(-1)=f(-1)=3$이므로 $c(-2)^2+5(-1)=3\\implies 4c=8\\implies c=2$\n그러므로 $R(x)=2(x-1)^2+5x$이고 $R(3)=2(2)^2+15=23$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차 다항식의 나눗셈 나머지 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 변형과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식 $(x-1)^3$으로 나눈 나머지에서 $(x-1)^2$으로 나눈 나머지를 끌어내어 삼차 나눗셈의 나머지를 결정한다.",
    "level": "상",
    "primaryMethod": "$x^2+3x+1=(x-1)^2+5x$를 이용해 $R(x)=c(x-1)^2+5x$로 두고 $R(-1)=f(-1)=3$을 대입한다.",
    "decisiveStep": "$4c-5=3$에서 $c=2$를 구해 $R(3)=23$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$x^2+3x+1=(x-1)^2+5x$를 이용해 $R(x)=c(x-1)^2+5x$로 두고 $R(-1)=f(-1)=3$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$R(-1)=f(-1)=3$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x=-1을 대입하여 미정계수 c를 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $(x-1)^3$으로 나누었을 때의 나머지"
          },
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$(x+1)^2$으로 나누었을 때의 나머지는 $2x+5$"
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
    "points": 4.4,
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
    "content": "자연수 $n$에 대하여 $z_n=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2n}-\\dfrac{n}{\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2n}}$이라 할 때, $z_1+z_2+\\cdots+z_{40}=a+bi$를 만족시키는 두 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) (4.4점)",
    "choices": [
      "$-48$",
      "$-46$",
      "$-44$",
      "$-42$",
      "$-40$"
    ],
    "answer": "⑤",
    "solution": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=\\dfrac{1+2i-1}{2}=i$이므로 $z_n=i^n-\\dfrac{n}{i^n}=i^n-n(-i)^n$\n$n=4k+1, 4k+2, 4k+3, 4k+4$ ($k\\ge 0$인 정수)에 대하여\n$z_{4k+1}=i-(4k+1)(-i)=(4k+2)i$\n$z_{4k+2}=-1-(4k+2)(-1)=4k+1$\n$z_{4k+3}=-i-(4k+3)i=-(4k+4)i$\n$z_{4k+4}=1-(4k+4)(1)=-(4k+3)$\n따라서 $z_{4k+1}+z_{4k+2}+z_{4k+3}+z_{4k+4}=-2-2i$\n$40$개 항은 $10$개의 묶음이므로 $z_1+z_2+\\cdots+z_{40}=10(-2-2i)=-20-20i$\n$a=-20$, $b=-20$이므로 $a+b=-40$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 주기성 수열 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4개 항 묶음 합 규칙 도출로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\left(\\frac{1+i}{\\sqrt{2}}\\right)^2=i$의 $4$주기성을 이용해 $40$항까지의 복소수 합을 계산한다.",
    "level": "상",
    "primaryMethod": "$z_n=i^n-\\frac{n}{i^n}=i^n-n(-i)^n$으로 정리하고 연속한 $4$개 항의 합이 $-2-2i$로 일정함을 이용한다.",
    "decisiveStep": "매 $4$개 항의 합이 $-2-2i$이므로 $40$항의 합은 $10(-2-2i)=-20-20i$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z_n=i^n-\\frac{n}{i^n}=i^n-n(-i)^n$으로 정리하고 연속한 $4$개 항의 합이 $-2-2i$로 일정함을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q17",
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
            "term": "주기",
            "src": "solution",
            "quote": "$z_{4k+1}+z_{4k+2}+z_{4k+3}+z_{4k+4}=-2-2i$",
            "evidenceType": "IMPLIED",
            "justification": "4를 주기로 묶어 합이 일정함을 이용함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$z_n=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2n}-\\dfrac{n}{\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2n}}$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$에 대하여"
          },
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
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
    "content": "이차방정식 $x^2-4x+2=0$의 두 근 $\\alpha, \\beta$에 대하여 이차식 $f(x)$가 $f(\\alpha)=\\alpha+2\\beta$, $f(\\beta)=\\beta+2\\alpha$, $f(1)=4$를 만족시킬 때, $f(3)$의 값은? (4.5점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$\n$f(\\alpha)=(\\alpha+\\beta)+\\beta=4+(4-\\alpha)=8-\\alpha$\n같은 방법으로 $f(\\beta)=8-\\beta$\n따라서 이차식 $f(x)-(8-x)$는 $x^2-4x+2$를 인수로 가지므로\n$f(x)=k(x^2-4x+2)+8-x$ ($k\\ne 0$)\n$f(1)=k(1-4+2)+7=-k+7=4\\implies k=3$\n그러므로 $f(x)=3(x^2-4x+2)+8-x=3x^2-13x+14$\n따라서 $f(3)=27-39+14=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 인수정리를 이용한 이차식 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 한 문자 소거와 인수정리 식으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계 $\\alpha+\\beta=4$를 이용해 $f(\\alpha)=\\alpha+2\\beta$를 한 문자 식 $8-\\alpha$로 통일한 뒤 이차식을 결정한다.",
    "level": "상",
    "primaryMethod": "$\\alpha+\\beta=4$에서 $f(\\alpha)=8-\\alpha$, $f(\\beta)=8-\\beta$를 얻어 $f(x)-(8-x)=k(x^2-4x+2)$로 둔다.",
    "decisiveStep": "$f(1)=4$로부터 $k=3$을 구해 $f(3)=2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=4$에서 $f(\\alpha)=8-\\alpha$, $f(\\beta)=8-\\beta$를 얻어 $f(x)-(8-x)=k(x^2-4x+2)$로 둔다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$",
            "evidenceType": "NAMED"
          },
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "이차식 $f(x)-(8-x)$는 $x^2-4x+2$를 인수로 가지므로",
            "evidenceType": "IMPLIED",
            "justification": "두 근을 대입해 0이 되는 이차식을 인수분해 형태로 세움"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근 $\\alpha, \\beta$"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "좌표평면에서 직선 $y=t$가 두 이차함수 $y=x^2-4x+5$, $y=-x^2+2x+7$의 그래프와 만나는 서로 다른 점의 개수가 $4$가 되도록 하는 모든 정수 $t$의 값의 합은? (4.5점)",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "④",
    "solution": "$y=x^2-4x+5=(x-2)^2+1$의 최솟값은 $1$, $y=-x^2+2x+7=-(x-1)^2+8$의 최댓값은 $8$이다.\n따라서 직선 $y=t$가 두 이차함수와 각각 서로 다른 두 점에서 만나려면 $1<t<8$이어야 한다.\n두 이차함수의 교점은 $x^2-4x+5=-x^2+2x+7\\implies x^2-3x-1=0$에서 $x=\\dfrac{3\\pm\\sqrt{13}}{2}$이고,\n이때 $y$좌표는 $x^2=3x+1$이므로 $y=(3x+1)-4x+5=6-x=\\dfrac{9\\mp\\sqrt{13}}{2}$이다.\n$3<\\sqrt{13}<4$이므로 두 교점의 $y$좌표는 정수가 아니다.\n따라서 $1<t<8$인 모든 정수 $t=2, 3, 4, 5, 6, 7$에서 서로 다른 교점의 개수가 $4$이므로 합은 $2+3+4+5+6+7=27$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수와 직선의 교점 개수 조건 문항이다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-4",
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
          9
        ],
        "requiredPoints": [
          {
            "id": "V1",
            "x": 2,
            "y": 1
          },
          {
            "id": "V2",
            "x": 1,
            "y": 8
          }
        ],
        "overlays": [
          {
            "kind": "polynomial",
            "coefficients": [
              "-1",
              "2",
              "7"
            ]
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "y=1과 y=8 사이에서 두 교점의 y좌표를 제외한 정수 t=2,...,7일 때 교점이 4개이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 꼭짓점 함숫값과 두 교점의 $y$좌표를 비교해 직선 $y=t$와의 교점이 $4$개가 되는 정수 $t$를 모두 찾는다.",
    "level": "상",
    "primaryMethod": "두 포물선의 최솟값 $1$, 최댓값 $8$ 사이에서 두 교점의 $y$좌표 $\\frac{9\\pm\\sqrt{13}}{2}$가 정수가 아님을 판정한다.",
    "decisiveStep": "$1<t<8$인 정수 $t=2,3,4,5,6,7$에서 교점이 $4$개임을 확인해 합 $27$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "두 포물선의 최솟값 $1$, 최댓값 $8$ 사이에서 두 교점의 $y$좌표 $\\frac{9\\pm\\sqrt{13}}{2}$가 정수가 아님을 판정한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 점의 개수가 $4$가 되도록 하는 모든 정수 $t$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $y=x^2-4x+5$, $y=-x^2+2x+7$"
          },
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "$x^2-4x+5=-x^2+2x+7\\implies x^2-3x-1=0$",
            "evidenceType": "IMPLIED",
            "justification": "두 포물선의 교점 좌표를 연립해 구함"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=t$가"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $t$의 값의 합"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "실수 $a$에 대하여 이차함수 $f(x)=-(x-a)^2+10$이 다음 조건 (가), (나)를 만족시킨다.<div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td style=\"text-align:left;\">(가) $0 \\le x \\le 12$에서 함수 $f(x)$의 최댓값은 $10$이다.</td></tr><tr><td style=\"text-align:left;\">(나) $0 \\le x \\le 6$에서 함수 $f(x)$의 최솟값과 $6 \\le x \\le 12$에서 함수 $f(x)$의 최댓값은 같다.</td></tr></table></div>$f(0)$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? (4.5점)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의하여 꼭짓점의 $x$좌표 $a$가 구간 $[0, 12]$에 속해야 하므로 $0\\le a\\le 12$\n(i) $0\\le a\\le 6$일 때: $6\\le x\\le 12$에서 $f(x)$는 감소하므로 최댓값은 $f(6)$이다.\n이때 $0\\le a\\le 3$이면 $0\\le x\\le 6$에서의 최솟값도 $f(6)$이므로 조건 (나)를 만족시킨다.\n반면 $3<a\\le 6$이면 $0\\le x\\le 6$에서의 최솟값이 $f(0)<f(6)$이므로 조건 (나)에 모순이다.\n(ii) $6<a\\le 12$일 때: $6\\le x\\le 12$에서의 최댓값은 $f(a)=10$이고, $0\\le x\\le 6$에서의 최솟값은 $f(0)<10$이므로 모순이다.\n따라서 $0\\le a\\le 3$이고, $f(0)=-a^2+10$이므로\n$a=0$일 때 최댓값 $M=10$, $a=3$일 때 최솟값 $m=1$\n따라서 $M-m=10-1=9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "축의 위치에 따른 구간별 최대·최소 조건 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "4",
          "6"
        ],
        "domain": [
          0,
          12
        ],
        "viewport": [
          -1,
          13,
          -6,
          12
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            0,
            12
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 2,
            "y": 10
          },
          {
            "id": "M",
            "x": 6,
            "y": -6
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "0<=a<=3일 때 [0, 6]의 최솟값과 [6, 12]의 최댓값이 모두 f(6)으로 일치한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=a$의 위치에 따라 두 구간 $[0, 6]$과 $[6, 12]$에서의 최솟값·최댓값 일치 여부를 케이스 분류해 $a$의 범위를 결정한다.",
    "level": "상",
    "primaryMethod": "조건 (가)에서 $0\\le a\\le 12$를 구하고, $0\\le a\\le 3$, $3<a\\le 6$, $6<a\\le 12$로 나누어 조건 (나)를 검증한다.",
    "decisiveStep": "$0\\le a\\le 3$일 때만 두 값이 $f(6)$으로 일치함을 밝혀 $M=10, m=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "조건 (가)에서 $0\\le a\\le 12$를 구하고, $0\\le a\\le 3$, $3<a\\le 6$, $6<a\\le 12$로 나누어 조건 (나)를 검증한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$f(0)$의 최댓값을 $M$"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$이라 할 때, $M-m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-(x-a)^2+10$"
          }
        ],
        "given": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$0 \\le x \\le 12$에서"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$에 대하여"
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
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "[주관식1 (서술형)] [6점] (부분점수 있음)<br>이차방정식 $x^2-6x+4=0$의 두 근을 $\\alpha, \\beta$라 할 때, 다음을 구하는 풀이 과정과 답을 자세히 서술하시오.<br>(1) 두 근의 합 $\\alpha+\\beta$와 두 근의 곱 $\\alpha\\beta$를 각각 구하시오. (2점)<br>(2) 두 수 $\\dfrac{1}{\\alpha^2-4\\alpha+1}$, $\\dfrac{1}{\\beta^2-4\\beta+1}$을 근으로 하고, $x^2$의 계수가 $11$인 이차방정식을 구하시오. (4점)",
    "choices": [],
    "answer": "(1) $\\alpha+\\beta=6$, $\\alpha\\beta=4$ (2) $11x^2+6x-1=0$",
    "solution": "(1) 이차방정식 $x^2-6x+4=0$의 근과 계수의 관계에 의하여\n$\\alpha+\\beta=6$, $\\alpha\\beta=4$\n(2) $\\alpha, \\beta$가 $x^2-6x+4=0$의 근이므로 $\\alpha^2=6\\alpha-4$, $\\beta^2=6\\beta-4$\n따라서 $\\alpha^2-4\\alpha+1=(6\\alpha-4)-4\\alpha+1=2\\alpha-3$, 마찬가지로 $\\beta^2-4\\beta+1=2\\beta-3$\n두 수 $p=\\dfrac{1}{2\\alpha-3}$, $q=\\dfrac{1}{2\\beta-3}$에 대하여\n$(2\\alpha-3)(2\\beta-3)=4\\alpha\\beta-6(\\alpha+\\beta)+9=16-36+9=-11$\n$p+q=\\dfrac{(2\\beta-3)+(2\\alpha-3)}{(2\\alpha-3)(2\\beta-3)}=\\dfrac{2(\\alpha+\\beta)-6}{-11}=\\dfrac{12-6}{-11}=-\\dfrac{6}{11}$\n$pq=\\dfrac{1}{-11}=-\\dfrac{1}{11}$\n$x^2$의 계수가 $11$인 이차방정식은 $11\\left(x^2+\\dfrac{6}{11}x-\\dfrac{1}{11}\\right)=0$\n따라서 $11x^2+6x-1=0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 이차방정식 구성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 낮추기와 대칭식 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계와 이차방정식 대입 차수 낮추기를 결합해 변형된 두 근의 이차방정식을 구성하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha^2-6\\alpha+4=0$을 이용해 $\\alpha^2-4\\alpha+1=2\\alpha-3$으로 차수를 낮춘 뒤 두 근의 합과 곱을 구한다.",
    "decisiveStep": "두 근의 합 $-\\frac{6}{11}$과 곱 $-\\frac{1}{11}$로부터 $11x^2+6x-1=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha^2-6\\alpha+4=0$을 이용해 $\\alpha^2-4\\alpha+1=2\\alpha-3$으로 차수를 낮춘 뒤 두 근의 합과 곱을 구한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2$의 계수가 $11$인 이차방정식을 구하시오."
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-6x+4=0$의 두 근을 $\\alpha, \\beta$라 할 때"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "[주관식2 (서술형)] [7점] (부분점수 있음)<br>아래의 그림과 같이 $\\angle A=90^\\circ$이고 $\\overline{AB}=\\overline{AC}=10$인 직각이등변삼각형 $ABC$가 있다. 변 $AB$의 양 끝점을 제외한 점 $P$에서 변 $BC$에 내린 수선의 발을 $Q$라 하고, 점 $P$를 지나고 변 $BC$와 평행한 직선이 변 $AC$와 만나는 점을 $R$이라 할 때, 사각형 $PQCR$의 넓이가 $28$이 되도록 하는 선분 $AP$의 길이의 합을 구하는 풀이 과정과 답을 자세히 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{20}{3}$",
    "solution": "$\\overline{AP}=x$ ($0<x<10$)라 하면 $\\overline{PR}\\parallel\\overline{BC}$이고 $\\angle A=90^\\circ$이므로 삼각형 $APR$는 직각이등변삼각형이 되어 $\\overline{PR}=\\sqrt{2}x$\n또 $\\overline{PB}=10-x$이고 $\\angle B=45^\\circ$이므로 직각이등변삼각형 $PBQ$에서 $\\overline{PQ}=\\overline{BQ}=\\dfrac{10-x}{\\sqrt{2}}$\n$\\overline{BC}=10\\sqrt{2}$이므로 $\\overline{QC}=10\\sqrt{2}-\\dfrac{10-x}{\\sqrt{2}}=\\dfrac{10+x}{\\sqrt{2}}$\n사다리꼴 $PQCR$의 넓이는\n$\\dfrac{1}{2}(\\overline{PR}+\\overline{QC})\\cdot\\overline{PQ}=\\dfrac{1}{2}\\left(\\sqrt{2}x+\\dfrac{10+x}{\\sqrt{2}}\\right)\\cdot\\dfrac{10-x}{\\sqrt{2}}=\\dfrac{1}{4}(3x+10)(10-x)$\n넓이가 $28$이므로 $(3x+10)(10-x)=112$\n$-3x^2+20x+100=112\\implies 3x^2-20x+12=0$\n$(3x-2)(x-6)=0$이므로 $x=\\dfrac{2}{3}$ 또는 $x=6$\n두 값 모두 $0<x<10$을 만족시키므로 구하는 선분 $AP$의 길이의 합은 $\\dfrac{2}{3}+6=\\dfrac{20}{3}$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "직각이등변삼각형 ABC(꼭짓점 A(0,10), B(0,0) 또는 A가 위쪽 직각 꼭짓점, ∠A=90° 직각 표식, AB=AC=10 라벨) 내부에 AB 위의 점 P, BC 위의 수선의 발 Q(∠PQB=90° 직각 표식), P를 지나고 BC와 평행한 직선과 AC의 교점 R(평행 기호 표시)을 작도하고 사각형 PQCR의 윤곽선을 실선으로 표시(면 채움 없음)."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "발문 도형에 AP=x, PB=10-x, PR=sqrt(2)x, PQ=BQ=(10-x)/sqrt(2), QC=(10+x)/sqrt(2) 길이 라벨 및 보조선(높이 PQ)을 추가 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각이등변삼각형 내부 사다리꼴 넓이 식을 세운 뒤 주어진 넓이 $28$을 만족하는 선분 길이를 역산하는 도형 결합 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{AP}=x$ ($0<x<10$)로 두고 사다리꼴 $PQCR$의 윗변, 아랫변, 높이를 $x$로 표현해 넓이 방정식을 세운다.",
    "decisiveStep": "$\\frac{1}{4}(3x+10)(10-x)=28$에서 $3x^2-20x+12=0$을 풀어 $x=\\frac{2}{3}, 6$의 합 $\\frac{20}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$\\overline{AP}=x$ ($0<x<10$)로 두고 사다리꼴 $PQCR$의 윗변, 아랫변, 높이를 $x$로 표현해 넓이 방정식을 세운다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "선분 $AP$의 길이의 합을 구하는"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "$-3x^2+20x+100=112\\implies 3x^2-20x+12=0$",
            "evidenceType": "IMPLIED",
            "justification": "사다리꼴 넓이 식을 28과 같게 두어 이차방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각이등변삼각형 $ABC$가 있다"
          },
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $PQCR$의 넓이가 $28$이 되도록"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "변 $BC$와 평행한 직선"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "[주관식 3 (서술형)] [7점] (부분점수 있음)<br>최고차항의 계수가 $1$인 삼차다항식 $f(x)$와 모든 항의 계수가 실수인 두 다항식 $P(x), Q(x)$가 다음 조건을 만족시킨다.<div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td style=\"text-align:left;\">(가) $f(x)$를 $P(x)$로 나누었을 때의 몫은 $Q(x)$이고 나머지는 $P(x)-\\{Q(x)\\}^2$이다.</td></tr><tr><td style=\"text-align:left;\">(나) $f(x)$를 $Q(x)$로 나누었을 때의 몫은 $P(x)$이고 나머지는 $P(x)-\\{Q(x)\\}^2$이다.</td></tr></table></div>$P(0)=3, Q(0)=1$일 때, $f(2)$의 값을 구하는 풀이 과정과 답을 자세히 서술하시오.",
    "choices": [],
    "answer": "$35$",
    "solution": "조건 (가), (나)에 의하여 $f(x)=P(x)Q(x)+P(x)-\\{Q(x)\\}^2$이고, 나머지 $R(x)=P(x)-\\{Q(x)\\}^2$의 차수는 $P(x)$의 차수보다 작고 $Q(x)$의 차수보다도 작아야 한다.\n$f(x)$가 삼차다항식이므로 $\\deg P(x)+\\deg Q(x)=3$이고, $P(x), Q(x)$가 상수이면 나머지 차수 조건을 만족할 수 없으므로 차수의 쌍은 $(1, 2)$ 또는 $(2, 1)$이다.\n만약 $\\deg P(x)=1$, $\\deg Q(x)=2$이면 $\\deg(P(x)-\\{Q(x)\\}^2)=4\\ge \\deg P(x)$가 되어 모순이다.\n따라서 $\\deg P(x)=2$, $\\deg Q(x)=1$이다.\n이때 $\\deg(P(x)-\\{Q(x)\\}^2)<\\deg Q(x)=1$이므로 $P(x)-\\{Q(x)\\}^2=c$ ($c$는 상수)이다.\n$f(x)$의 최고차항의 계수가 $1$이고 $Q(0)=1$이므로 $Q(x)=kx+1$ ($k\\ne 0$), $P(x)=\\dfrac{1}{k}x^2+bx+3$ ($P(0)=3$)이라 둘 수 있다.\n$P(x)-\\{Q(x)\\}^2=\\left(\\dfrac{1}{k}-k^2\\right)x^2+(b-2k)x+2=c$가 상수이므로\n$\\dfrac{1}{k}-k^2=0\\implies k^3=1\\implies k=1$ ($k$는 실수), $b-2k=0\\implies b=2$, $c=2$\n따라서 $Q(x)=x+1$, $P(x)=x^2+2x+3$이고 $f(x)=(x^2+2x+3)(x+1)+2$\n그러므로 $f(2)=(4+4+3)(2+1)+2=35$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈과 차수 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 부등식과 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지의 차수 조건으로부터 $P(x), Q(x)$의 차수를 결정하고 $P(x)-\\{Q(x)\\}^2$이 상수임을 이끌어내는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "차수 부등식으로 $\\deg P=2$, $\\deg Q=1$을 확정하고 $P(x)-\\{Q(x)\\}^2=c$로부터 $P(x), Q(x)$를 구한다.",
    "decisiveStep": "$Q(x)=x+1$, $P(x)=x^2+2x+3$, $c=2$를 구해 $f(2)=35$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "차수 부등식으로 $\\deg P=2$, $\\deg Q=1$을 확정하고 $P(x)-\\{Q(x)\\}^2=c$로부터 $P(x), Q(x)$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산여고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(2)$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$f(x)$를 $P(x)$로 나누었을 때의 몫은 $Q(x)$"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$\\dfrac{1}{k}-k^2=0\\implies k^3=1\\implies k=1$",
            "evidenceType": "IMPLIED",
            "justification": "이차항과 일차항 계수가 0이 되도록 k, b를 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 삼차다항식 $f(x)$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 항의 계수가 실수인"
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
