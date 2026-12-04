/* 2025학년도 제일고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "25_제일고_1학기_중간_고1_유사2";
window.examDisplayTitle = "25_제일고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "25_제일고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/25_제일고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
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
    "points": 4.0,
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
    "content": "등식 $(a-2)x^2+(b+3)x+(c-1)=3x^2-x+4$가 $x$에 대한 항등식일 때, 상수 $a, b, c$에 대하여 $ab+c$의 값은? (4.0점)",
    "choices": [
      "$-17$",
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$"
    ],
    "answer": "②",
    "solution": "$x$에 대한 항등식이므로 $a-2=3\\implies a=5$, $b+3=-1\\implies b=-4$, $c-1=4\\implies c=5$\n따라서 $ab+c=5(-4)+5=-15$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 계수 비교 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식의 계수 비교로 $a, b, c$를 구한 뒤 $ab+c$를 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "양변의 동류항 계수를 비교해 $a=5, b=-4, c=5$를 구한다.",
    "decisiveStep": "$ab+c=5(-4)+5=-15$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "양변의 동류항 계수를 비교해 $a=5, b=-4, c=5$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$ab+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$x$에 대한 항등식이므로 $a-2=3\\implies a=5$, $b+3=-1\\implies b=-4$, $c-1=4\\implies c=5$",
            "evidenceType": "IMPLIED",
            "justification": "동류항 계수를 비교해 a, b, c를 구함"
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=2x^3-3x^2+kx-5$를 $x+1$로 나누었을 때의 나머지가 $6$일 때, $P(x)$를 $x-2$로 나누었을 때의 나머지는? (단, $k$는 상수) (4.1점)",
    "choices": [
      "$-33$",
      "$-31$",
      "$-29$",
      "$-27$",
      "$-25$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P(-1)=-2-3-k-5=-10-k=6\\implies k=-16$\n따라서 $P(x)=2x^3-3x^2-16x-5$이므로 $x-2$로 나눈 나머지는 $P(2)=16-12-32-5=-33$",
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
    "difficultyReason": "나머지정리로 미정계수 $k$를 역산한 뒤 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$P(-1)=6$에서 $k=-16$을 구하고 $P(2)$를 계산한다.",
    "decisiveStep": "$P(2)=16-12-32-5=-33$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-1)=6$에서 $k=-16$을 구하고 $P(2)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-2$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(-1)=-2-3-k-5=-10-k=6\\implies k=-16$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=2x^3-3x^2+kx-5$"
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
    "points": 4.2,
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
      "다항식을 일차식으로 나누기"
    ],
    "content": "조립제법을 이용하여 다항식 $2x^3+ax^2-3x+5$를 $x+2$로 나누었을 때의 몫과 나머지를 구하는 과정이 다음과 같을 때, $a+b+c$의 값은? (4.2점)<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td>$-2$</td><td>$2$</td><td>$a$</td><td>$-3$</td><td>$5$</td></tr><tr><td></td><td></td><td>$-4$</td><td>$b$</td><td>$2$</td></tr><tr><td></td><td>$2$</td><td>$-1$</td><td>$-1$</td><td>$c$</td></tr></table></div>",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "조립제법 과정에서 $a+(-4)=-1\\implies a=3$, $(-1)\\times(-2)=b\\implies b=2$, $5+2=c\\implies c=7$\n따라서 $a+b+c=3+2+7=12$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 표 빈칸 채우기 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 규칙 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조립제법 과정 표의 빈칸 $a, b, c$를 조립제법 규칙에 따라 채워 합산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$a-4=-1$에서 $a=3$, $(-1)(-2)=b$에서 $b=2$, $5+2=c$에서 $c=7$을 구한다.",
    "decisiveStep": "$a+b+c=3+2+7=12$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$a-4=-1$에서 $a=3$, $(-1)(-2)=b$에서 $b=2$, $5+2=c$에서 $c=7$을 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q03",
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
            "term": "조립제법",
            "src": "stem",
            "quote": "조립제법을 이용하여"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3+ax^2-3x+5$"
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
    "points": 4.3,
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
    "content": "다항식 $x^4+2x^3-7x^2-8x+12$의 인수가 아닌 것은? (4.3점)",
    "choices": [
      "$x-1$",
      "$x+2$",
      "$x+1$",
      "$x-2$",
      "$x+3$"
    ],
    "answer": "③",
    "solution": "$P(x)=x^4+2x^3-7x^2-8x+12$라 하면 $P(1)=1+2-7-8+12=0$, $P(-2)=16-16-28+16+12=0$\n조립제법을 이용하면 $P(x)=(x-1)(x+2)(x^2+x-6)=(x-1)(x+2)(x-2)(x+3)$\n따라서 인수가 아닌 것은 $x+1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차다항식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 조립제법만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수정리와 조립제법으로 완전히 인수분해해 인수가 아닌 일차식을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(1)=0, P(-2)=0$을 이용해 $(x-1)(x+2)(x-2)(x+3)$으로 인수분해한다.",
    "decisiveStep": "인수 $x-1, x+2, x-2, x+3$ 중 보기에 없는 $x+1$이 인수가 아님을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$P(1)=0, P(-2)=0$을 이용해 $(x-1)(x+2)(x-2)(x+3)$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "의 인수가 아닌 것은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 이용하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4+2x^3-7x^2-8x+12$"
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
    "content": "다항식 $P(x)$를 $x-2$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $5$라 하자. $Q(x)$를 $x+1$로 나누었을 때의 나머지가 $3$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? (4.5점)",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "③",
    "solution": "$P(x)=(x-2)Q(x)+5$이고 나머지정리에 의하여 $Q(-1)=3$이므로\n$P(-1)=(-1-2)Q(-1)+5=-3(3)+5=-4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "몫의 나눗셈과 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식 $P(x)=(x-2)Q(x)+5$에 $x=-1$을 대입해 $P(-1)$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$Q(-1)=3$을 나눗셈 항등식 $P(-1)=-3Q(-1)+5$에 대입한다.",
    "decisiveStep": "$P(-1)=-3(3)+5=-4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$Q(-1)=3$을 나눗셈 항등식 $P(-1)=-3Q(-1)+5$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $Q(-1)=3$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-2$로 나누었을 때의 몫을 $Q(x)$"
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
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$x+y=1$, $xy=-1$일 때, $x^5+y^5$의 값은? (4.6점)",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "$x^2+y^2=(x+y)^2-2xy=1-2(-1)=3$\n$x^3+y^3=(x+y)^3-3xy(x+y)=1-3(-1)(1)=4$\n따라서 $x^5+y^5=(x^2+y^2)(x^3+y^3)-x^2y^2(x+y)=3\\times 4-1\\cdot 1=11$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 곱셈공식 5제곱 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y=1, xy=-1$에서 $x^2+y^2$과 $x^3+y^3$을 차례로 구한 뒤 $x^5+y^5$을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x^2+y^2)(x^3+y^3)=x^5+y^5+x^2y^2(x+y)$ 관계식을 이용한다.",
    "decisiveStep": "$3\\times 4-(-1)^2(1)=11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$(x^2+y^2)(x^3+y^3)=x^5+y^5+x^2y^2(x+y)$ 관계식을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^5+y^5$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^5+y^5=(x^2+y^2)(x^3+y^3)-x^2y^2(x+y)=3\\times 4-1\\cdot 1=11$",
            "evidenceType": "IMPLIED",
            "justification": "제곱합과 세제곱합의 곱을 변형해 5제곱합을 구함"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=1$, $xy=-1$일 때"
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
    "points": 4.7,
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
    "content": "다항식 $P(x)=x^{50}+ax+b$가 $(x+1)^2$으로 나누어떨어질 때, 상수 $a, b$에 대하여 $a+b$의 값은? (4.7점)",
    "choices": [
      "$99$",
      "$101$",
      "$103$",
      "$105$",
      "$107$"
    ],
    "answer": "①",
    "solution": "$P(-1)=1-a+b=0\\implies b=a-1$\n$P(x)=(x^{50}-1)+a(x+1)=(x+1)(x^{49}-x^{48}+\\cdots+x-1+a)$\n$P(x)$가 $(x+1)^2$으로 나누어떨어지려면 $x^{49}-x^{48}+\\cdots+x-1+a$도 $x+1$로 나누어떨어져야 하므로\n$x=-1$을 대입하면 $-50+a=0\\implies a=50$, $b=49$\n따라서 $a+b=50+49=99$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차식 완전제곱 인수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 연쇄 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고차다항식 $x^{50}+ax+b$가 $(x+1)^2$으로 나누어떨어질 조건을 $x+1$ 두 번 약분으로 풀어낸다.",
    "level": "중",
    "primaryMethod": "$P(-1)=0$에서 $b=a-1$을 대입해 $(x+1)$로 묶어 낸 몫에 다시 $x=-1$을 대입한다.",
    "decisiveStep": "$-50+a=0$에서 $a=50, b=49$를 구해 $a+b=99$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-1)=0$에서 $b=a-1$을 대입해 $(x+1)$로 묶어 낸 몫에 다시 $x=-1$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q07",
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
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(-1)=1-a+b=0\\implies b=a-1$",
            "evidenceType": "IMPLIED",
            "justification": "x+1로 두 번 나누어떨어지는 조건을 순차 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^{50}+ax+b$"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.8,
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
    "content": "$38^{25}+5$를 $39$로 나누었을 때의 나머지는? (4.8점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$x=38$이라 하면 $39=x+1$이고 다항식 $x^{25}+5$를 $x+1$로 나눈 나머지는 $(-1)^{25}+5=4$이다.\n즉 $x^{25}+5=(x+1)Q(x)+4$에 $x=38$을 대입하면 $38^{25}+5=39Q(38)+4$\n$0\\le 4<39$이므로 구하는 나머지는 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 이용한 수의 나눗셈 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "문자 치환과 나머지정리 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈의 나머지정리를 이용해 $38^{25}+5$를 $39$로 나눈 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$38=x$로 두어 $x^{25}+5$를 $x+1$로 나눈 나머지 $(-1)^{25}+5$를 계산한다.",
    "decisiveStep": "$-1+5=4$가 $0\\le 4<39$를 만족하므로 나머지가 $4$임을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$38=x$로 두어 $x^{25}+5$를 $x+1$로 나눈 나머지 $(-1)^{25}+5$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q08",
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
            "quote": "다항식 $x^{25}+5$를 $x+1$로 나눈 나머지는 $(-1)^{25}+5=4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "38=x로 치환해 x+1로 나눈 나머지를 구함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$38^{25}+5$를"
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
    "points": 4.8,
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
    "content": "이차방정식 $x^2+x+1=0$의 한 허근을 $\\alpha$라 할 때, $\\alpha^7+k\\alpha^2+m=0$을 만족시키는 두 실수 $k, m$에 대하여 $k+m$의 값은? (4.8점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$\\alpha$는 $x^2+x+1=0$의 근이므로 $\\alpha^2+\\alpha+1=0$이고 $\\alpha^3=1$이다.\n$\\alpha^7=(\\alpha^3)^2\\alpha=\\alpha$이므로 주어진 식은 $k\\alpha^2+\\alpha+m=0$\n$\\alpha^2=-\\alpha-1$을 대입하면 $(1-k)\\alpha+(m-k)=0$\n$k, m$이 실수이고 $\\alpha$가 허수이므로 $1-k=0, m-k=0\\implies k=1, m=1$\n따라서 $k+m=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근 $\\alpha$의 주기성과 복소수 상등 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 낮추기와 복소수 상등만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2+x+1=0$의 허근 $\\alpha$의 거듭제곱 $\\alpha^7=\\alpha$를 이용해 실수 계수 $k, m$을 결정한다.",
    "level": "중",
    "primaryMethod": "$\\alpha^3=1$을 이용해 $\\alpha^7=\\alpha$로 낮춘 뒤 복소수 상등으로 $k, m$을 구한다.",
    "decisiveStep": "$k\\alpha^2+\\alpha+m=0$에서 $k=1, m=1$을 구해 $k+m=2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$\\alpha^3=1$을 이용해 $\\alpha^7=\\alpha$로 낮춘 뒤 복소수 상등으로 $k, m$을 구한다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$k+m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\alpha$라 할 때"
          },
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$\\alpha^7=(\\alpha^3)^2\\alpha=\\alpha$이므로",
            "evidenceType": "IMPLIED",
            "justification": "w^3=1을 이용해 7제곱의 차수를 낮춤"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+x+1=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $k, m$에 대하여"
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
      "실수부·허수부"
    ],
    "content": "다음 중 복소수에 대한 설명으로 옳은 것은? (단, $i=\\sqrt{-1}$) (4.0점)",
    "choices": [
      "$0$은 실수이므로 복소수이다.",
      "$3-4i$의 허수부분은 $-4i$이다.",
      "$\\sqrt{-25}$는 실수부분이 $5$인 순허수이다.",
      "$2+i>1+i$이다.",
      "실수 $a, b$에 대하여 $a=0, b=0$이면 $a+bi$는 순허수이다."
    ],
    "answer": "①",
    "solution": "① 모든 실수는 복소수에 포함되므로 $0$도 복소수이다. (참)\n② $3-4i$의 허수부분은 $-4$이다.\n③ $\\sqrt{-25}=5i$는 실수부분이 $0$, 허수부분이 $5$인 순허수이다.\n④ 허수는 대소를 비교할 수 없다.\n⑤ $a=0, b=0$이면 $a+bi=0$이므로 실수이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 개념 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 정의 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 수 체계, 허수부분 정의, 대소 비교 불가, 순허수 조건 중 옳은 명제를 고른다.",
    "level": "하",
    "primaryMethod": "복소수는 실수와 허수를 모두 포함하므로 $0$도 복소수임을 확인하고 나머지 오답 보기를 배제한다.",
    "decisiveStep": "① '$0$은 실수이므로 복소수이다.'만 참임을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "복소수는 실수와 허수를 모두 포함하므로 $0$도 복소수임을 확인하고 나머지 오답 보기를 배제한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수에 대한 설명으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "모든 실수는 복소수에 포함되므로 $0$도 복소수이다.",
            "evidenceType": "IMPLIED",
            "justification": "복소수 체계에서 실수의 포함 관계를 적용함"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "content": "$(5-3i)-(1+i)(3-2i)=a+bi$일 때, 두 실수 $a, b$에 대하여 $a-b$의 값은? (단, $i=\\sqrt{-1}$) (4.1점)",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$4$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$(1+i)(3-2i)=3-2i+3i-2i^2=5+i$\n$(5-3i)-(5+i)=-4i=a+bi$\n따라서 $a=0, b=-4$이므로 $a-b=0-(-4)=4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 사칙연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 후 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 곱셈과 뺄셈 연산을 수행해 $a+bi$로 정리한 뒤 $a-b$를 구한다.",
    "level": "중",
    "primaryMethod": "$(1+i)(3-2i)=5+i$를 계산한 뒤 $(5-3i)-(5+i)$를 정리한다.",
    "decisiveStep": "$-4i$에서 $a=0, b=-4$를 구해 $a-b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$(1+i)(3-2i)=5+i$를 계산한 뒤 $(5-3i)-(5+i)$를 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q11",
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
            "term": "복소수",
            "src": "stem",
            "quote": "=a+bi$일 때"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$(5-3i)-(1+i)(3-2i)=a+bi$일 때"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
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
    "content": "실수 $a$에 대하여 $\\sqrt{\\dfrac{a+4}{a-2}}=-\\dfrac{\\sqrt{a+4}}{\\sqrt{a-2}}$를 만족시키는 모든 정수 $a$의 값의 합은? (4.3점)",
    "choices": [
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$",
      "$-7$"
    ],
    "answer": "④",
    "solution": "주어진 등식이 성립하려면 $a+4>0, a-2<0$이거나 분자가 $0$이고 분모가 $0$이 아니어야 하므로\n$a+4\\ge 0$이고 $a-2<0$, 즉 $-4\\le a<2$이다.\n따라서 정수 $a$는 $-4, -3, -2, -1, 0, 1$이므로 합은 $-4-3-2-1+0+1=-9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 나눗셈 부호 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 경계 판별과 정수 합산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 나눗셈 부호 조건에서 분자 $0$ 포함 경계를 정확히 가려 정수 $a$의 합을 구한다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{\\frac{a+4}{a-2}}=-\\frac{\\sqrt{a+4}}{\\sqrt{a-2}}$가 성립하는 조건 $a+4\\ge 0$이고 $a-2<0$을 푼다.",
    "decisiveStep": "$-4\\le a<2$를 만족하는 정수 $-4, -3, -2, -1, 0, 1$의 합 $-9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\sqrt{\\frac{a+4}{a-2}}=-\\frac{\\sqrt{a+4}}{\\sqrt{a-2}}$가 성립하는 조건 $a+4\\ge 0$이고 $a-2<0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q12",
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
            "term": "음수",
            "src": "solution",
            "quote": "$a+4\\ge 0$이고 $a-2<0$, 즉 $-4\\le a<2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "분모가 음수, 분자가 0 이상일 때 등식이 성립함을 이용함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$에 대하여"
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=f(x)$의 그래프가 아래의 그림과 같을 때, 이차방정식 $f(x-2)=0$의 두 실근의 곱은? (4.4점)",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "그래프에서 $f(x)=0$의 두 실근이 $-1, 4$이므로 $f(x-2)=0$의 두 실근은\n$x-2=-1$ 또는 $x-2=4\\implies x=1$ 또는 $x=6$\n따라서 두 실근의 곱은 $1\\times 6=6$",
    "questionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-3",
          "-4"
        ],
        "domain": [
          -2,
          5
        ],
        "viewport": [
          -3,
          6,
          -7,
          5
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": 0
          },
          {
            "id": "B",
            "x": 4,
            "y": 0
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "x축과 (-1, 0), (4, 0)에서 만나는 이차함수 y=f(x)의 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 근의 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 $x$절편으로부터 평행이동된 방정식 $f(x-2)=0$의 두 실근을 구해 곱을 계산한다.",
    "level": "중",
    "primaryMethod": "$f(x)=0$의 두 근 $-1, 4$로부터 $x-2=-1, 4$를 풀어 두 근 $1, 6$을 구한다.",
    "decisiveStep": "두 실근의 곱 $1\\times 6=6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$f(x)=0$의 두 근 $-1, 4$로부터 $x-2=-1, 4$를 풀어 두 근 $1, 6$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "두 실근의 곱은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "$f(x-2)=0$의 두 실근은",
            "evidenceType": "IMPLIED",
            "justification": "x절편을 +2만큼 평행이동해 두 근을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 실근의 곱은?"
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
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $4x^2-8x-k=0$은 실근을 갖고, $x^2+2kx+k^2-2k-3=0$은 허근을 갖도록 하는 정수 $k$의 개수는? (4.5점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$4x^2-8x-k=0$이 실근을 가지므로 $\\dfrac{D_1}{4}=(-4)^2-4(-k)=16+4k\\ge 0\\implies k\\ge -4$\n$x^2+2kx+k^2-2k-3=0$이 허근을 가지므로 $\\dfrac{D_2}{4}=k^2-(k^2-2k-3)=2k+3<0\\implies k<-\\dfrac{3}{2}$\n따라서 $-4\\le k<-\\dfrac{3}{2}$이므로 정수 $k$는 $-4, -3, -2$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립 판별식 부등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 판별식 부등식 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 실근 조건($D_1\\ge 0$)과 허근 조건($D_2<0$)을 연립해 정수 $k$의 개수를 구한다.",
    "level": "중",
    "primaryMethod": "$\\frac{D_1}{4}=16+4k\\ge 0$과 $\\frac{D_2}{4}=2k+3<0$을 연립한다.",
    "decisiveStep": "$-4\\le k<-\\frac{3}{2}$에서 정수 $k=-4, -3, -2$의 개수 $3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$\\frac{D_1}{4}=16+4k\\ge 0$과 $\\frac{D_2}{4}=2k+3<0$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D_1}{4}=(-4)^2-4(-k)=16+4k\\ge 0\\implies k\\ge -4$",
            "evidenceType": "IMPLIED",
            "justification": "실근과 허근 조건을 판별식 부등식으로 연립함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $4x^2-8x-k=0$은 실근을 갖고"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖고"
          },
          {
            "term": "허근",
            "src": "stem",
            "quote": "허근을 갖도록"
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
    "points": 4.6,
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
    "content": "$i+2i^2+3i^3+4i^4+\\cdots+40i^{40}=a+bi$를 만족시키는 두 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) (4.6점)",
    "choices": [
      "$-40$",
      "$-30$",
      "$-20$",
      "$-10$",
      "$0$"
    ],
    "answer": "⑤",
    "solution": "$k=0, 1, \\dots, 9$에 대하여 연속한 $4$개 항의 합은\n$(4k+1)i+(4k+2)i^2+(4k+3)i^3+(4k+4)i^4=(4k+1)i-(4k+2)-(4k+3)i+(4k+4)=2-2i$\n$40$개 항은 $10$개의 묶음이므로 $10(2-2i)=20-20i=a+bi$\n따라서 $a=20, b=-20$이므로 $a+b=0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 거듭제곱 계수 급수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4개 항 묶음 합 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$i$의 거듭제곱과 자연수 계수의 곱을 $4$개씩 묶어 일정한 값 $2-2i$가 됨을 이용해 $40$항 합을 구한다.",
    "level": "중",
    "primaryMethod": "연속한 $4$개 항의 합 $(4k+1)i-(4k+2)-(4k+3)i+(4k+4)=2-2i$에 $10$묶음을 곱한다.",
    "decisiveStep": "$20-20i$에서 $a=20, b=-20$을 구해 $a+b=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "연속한 $4$개 항의 합 $(4k+1)i-(4k+2)-(4k+3)i+(4k+4)=2-2i$에 $10$묶음을 곱한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q15",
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
            "quote": "연속한 $4$개 항의 합은",
            "evidenceType": "IMPLIED",
            "justification": "i의 4주기성을 이용해 4항씩 묶어 일정한 값을 구함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$i+2i^2+3i^3+4i^4+\\cdots+40i^{40}=a+bi$"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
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
      "접선 조건"
    ],
    "content": "$x$에 대한 이차함수 $y=x^2-4kx+4k^2+6k$의 그래프와 직선 $y=ax+b$가 실수 $k$의 값에 관계없이 항상 접할 때, $a+b$의 값은? (단, $a, b$는 상수) (4.6점)",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "⑤",
    "solution": "$x^2-4kx+4k^2+6k=ax+b\\implies x^2-(4k+a)x+4k^2+6k-b=0$\n항상 접하므로 판별식 $D=(4k+a)^2-4(4k^2+6k-b)=(8a-24)k+(a^2+4b)=0$\n실수 $k$의 값에 관계없이 성립해야 하므로 $8a-24=0\\implies a=3$, $a^2+4b=0\\implies b=-\\dfrac{9}{4}$\n따라서 $a+b=3-\\dfrac{9}{4}=\\dfrac{3}{4}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 조건과 항등식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식의 $k$ 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 접선 조건($D=0$)이 모든 실수 $k$에 대한 항등식이 되도록 직선의 계수 $a, b$를 구한다.",
    "level": "상",
    "primaryMethod": "$x^2-(4k+a)x+4k^2+6k-b=0$의 판별식 $D=(8a-24)k+(a^2+4b)=0$에서 $k$의 항등식 조건을 적용한다.",
    "decisiveStep": "$a=3$, $b=-\\frac{9}{4}$를 구하여 $a+b=\\frac{3}{4}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-(4k+a)x+4k^2+6k-b=0$의 판별식 $D=(8a-24)k+(a^2+4b)=0$에서 $k$의 항등식 조건을 적용한다."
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
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q16",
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
            "quote": "판별식 $D=(4k+a)^2-4(4k^2+6k-b)=(8a-24)k+(a^2+4b)=0$",
            "evidenceType": "NAMED"
          },
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $k$의 값에 관계없이 성립해야 하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식 계수 비교를 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4kx+4k^2+6k$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=ax+b$가"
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
    "variationType": "ADVANCED",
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
    "content": "이차방정식 $x^2-4x+2=0$의 두 근 $\\alpha, \\beta$에 대하여 $f(\\alpha)=f(\\beta)=\\alpha\\beta$, $f(1)=5$를 만족시키는 이차식 $f(x)$에 대하여 $f(5)$의 값은? (4.7점)",
    "choices": [
      "$-23$",
      "$-21$",
      "$-19$",
      "$-17$",
      "$-15$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에서 $\\alpha\\beta=2$이므로 $f(\\alpha)=f(\\beta)=2$\n이차식 $f(x)-2$는 $x^2-4x+2$를 인수로 가지므로 $f(x)=k(x^2-4x+2)+2$ ($k\\ne 0$)\n$f(1)=k(1-4+2)+2=-k+2=5\\implies k=-3$\n따라서 $f(x)=-3(x^2-4x+2)+2$이므로 $f(5)=-3(25-20+2)+2=-19$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 근과 계수의 관계를 이용한 이차식 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 식 설정과 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계 $\\alpha\\beta=2$와 인수정리 $f(x)-2=k(x^2-4x+2)$를 결합해 이차식 $f(x)$를 결정한다.",
    "level": "상",
    "primaryMethod": "$f(\\alpha)=f(\\beta)=2$에서 $f(x)=k(x^2-4x+2)+2$로 두고 $f(1)=5$로 $k=-3$을 구한다.",
    "decisiveStep": "$f(x)=-3(x^2-4x+2)+2$에서 $f(5)=-19$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$f(\\alpha)=f(\\beta)=2$에서 $f(x)=k(x^2-4x+2)+2$로 두고 $f(1)=5$로 $k=-3$을 구한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(5)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $\\alpha\\beta=2$이므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "이차식 $f(x)-2$는 $x^2-4x+2$를 인수로 가지므로",
            "evidenceType": "IMPLIED",
            "justification": "f(x)-2의 두 근이 alpha, beta임을 이용해 식을 세움"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "아래의 그림과 같이 한 변의 길이가 $12$인 정사각형 $ABCD$에서 $\\overline{DE}=9$, $\\overline{DF}=6$이 되도록 두 점 $E, F$를 각각 변 $CD$, 변 $AD$ 위에 잡는다. 선분 $EF$ 위의 한 점 $P$에서 변 $AB$, 변 $BC$에 내린 수선의 발을 각각 $M, N$이라 할 때, 사각형 $PMBN$의 넓이의 최댓값은? (4.8점)",
    "choices": [
      "$72$",
      "$\\dfrac{145}{2}$",
      "$73$",
      "$\\dfrac{147}{2}$",
      "$74$"
    ],
    "answer": "④",
    "solution": "점 $B$를 원점, 변 $BC$를 $x$축, 변 $BA$를 $y$축 위에 놓으면 $E(12, 3), F(6, 12)$이다.\n직선 $EF$의 방정식은 $y-3=\\dfrac{12-3}{6-12}(x-12)=-\\dfrac{3}{2}x+21$ ($6\\le x\\le 12$)\n점 $P(x, y)$에 대하여 사각형 $PMBN$의 넓이 $S=xy=x\\left(-\\dfrac{3}{2}x+21\\right)=-\\dfrac{3}{2}(x-7)^2+\\dfrac{147}{2}$\n꼭짓점의 $x$좌표 $7$이 $6\\le x\\le 12$에 속하므로 최댓값은 $\\dfrac{147}{2}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "spec": "한 변의 길이가 12인 정사각형 ABCD 내부에서 변 CD 위의 점 E(DE=9)와 변 AD 위의 점 F(DF=6)를 선분 EF로 잇고, EF 위의 점 P에서 변 AB, BC에 각각 수선 PM, PN을 내려 직사각형 PMBN을 작도한다(면 채움 없음)."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1.5",
          "21",
          "0"
        ],
        "domain": [
          6,
          12
        ],
        "viewport": [
          5,
          13,
          30,
          80
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            6,
            12
          ]
        },
        "requiredPoints": [
          {
            "id": "A",
            "x": 6,
            "y": 72
          },
          {
            "id": "V",
            "x": 7,
            "y": 73.5
          },
          {
            "id": "B",
            "x": 12,
            "y": 36
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간 [6, 12]에서 넓이 S(x)=-1.5(x-7)^2+73.5는 x=7일 때 최댓값 147/2를 갖는다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형 내부 직선 선분 $EF$ 위의 점 $P$가 만드는 직사각형 $PMBN$의 넓이를 좌표평면 일차함수로 표현해 제한 구간 최댓값을 구한다.",
    "level": "상",
    "primaryMethod": "$B$를 원점으로 두어 직선 $EF$: $y=-\\frac{3}{2}x+21$ ($6\\le x\\le 12$) 위의 점 $(x, y)$에 대해 넓이 $S(x)=xy$의 최댓값을 구한다.",
    "decisiveStep": "꼭짓점 $x=7\\in[6, 12]$에서 최댓값 $\\frac{147}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$B$를 원점으로 두어 직선 $EF$: $y=-\\frac{3}{2}x+21$ ($6\\le x\\le 12$) 위의 점 $(x, y)$에 대해 넓이 $S(x)=xy$의 최댓값을 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "사각형 $PMBN$의 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$S=xy=x\\left(-\\dfrac{3}{2}x+21\\right)=-\\dfrac{3}{2}(x-7)^2+\\dfrac{147}{2}$",
            "evidenceType": "IMPLIED",
            "justification": "넓이 이차함수를 완전제곱식으로 변형해 최댓값을 구함"
          }
        ],
        "given": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "정사각형 $ABCD$에서"
          },
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $PMBN$의 넓이"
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
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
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
      "공통인수 묶기"
    ],
    "content": "[서술형 1] 다항식 $P(x)=x^3+x^2-9x-9$를 인수분해하시오. (4.0점)",
    "choices": [],
    "answer": "$(x+1)(x-3)(x+3)$",
    "solution": "$P(x)=x^2(x+1)-9(x+1)=(x+1)(x^2-9)=(x+1)(x-3)(x+3)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 묶기 삼차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 단계 인수분해만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 두 항씩 묶어 공통인수 $(x+1)$을 끌어낸 뒤 합차공식으로 완전히 인수분해하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2(x+1)-9(x+1)$로 묶고 $x^2-9=(x-3)(x+3)$을 적용한다.",
    "decisiveStep": "$(x+1)(x-3)(x+3)$으로 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "공통인수 묶기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^2(x+1)-9(x+1)$로 묶고 $x^2-9=(x-3)(x+3)$을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "를 인수분해하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "를 인수분해하시오."
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+x^2-9x-9$"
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
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "[서술형 2] 다항식 $P(x)$가 다음 두 조건을 만족시킨다.<br>(가) $P(x)$는 $x+2$로 나누어떨어진다.<br>(나) $P(x)$를 $x^2$으로 나누었을 때의 몫과 나머지는 서로 같다.<br>$P(1)=18$일 때, $P(2)$의 값을 구하시오. (6.0점)",
    "choices": [],
    "answer": "$60$",
    "solution": "조건 (나)에서 $x^2$으로 나눈 나머지는 일차 이하의 다항식이므로 몫도 $ax+b$ 꼴이다.\n$P(x)=x^2(ax+b)+(ax+b)=(ax+b)(x^2+1)$\n조건 (가)에서 $P(-2)=(-2a+b)(5)=0\\implies b=2a$\n$P(1)=(a+2a)(1+1)=6a=18\\implies a=3, b=6$\n따라서 $P(x)=(3x+6)(x^2+1)$이므로 $P(2)=(6+6)(4+1)=60$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 항등식과 인수정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 차수 조건과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$으로 나눈 몫과 나머지가 같다는 조건으로 $P(x)=(ax+b)(x^2+1)$ 꼴을 세우고 인수정리로 결정한다.",
    "level": "상",
    "primaryMethod": "나머지가 일차 이하이므로 몫을 $ax+b$로 두고 $P(-2)=0$과 $P(1)=18$을 적용한다.",
    "decisiveStep": "$b=2a$와 $6a=18$에서 $P(x)=(3x+6)(x^2+1)$을 구해 $P(2)=60$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "나머지가 일차 이하이므로 몫을 $ax+b$로 두고 $P(-2)=0$과 $P(1)=18$을 적용한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$P(2)$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x^2$으로 나누었을 때의 몫과 나머지는 서로 같다."
          },
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "조건 (가)에서 $P(-2)=(-2a+b)(5)=0\\implies b=2a$",
            "evidenceType": "IMPLIED",
            "justification": "x+2로 나누어떨어지는 조건을 P(-2)=0으로 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$가"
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
    "points": 5.0,
    "questionType": "서술형",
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
    "content": "[서술형 3] 복소수 $z=(3x^2-11x-4)+(x^2-16)i$가 $0$이 아닌 실수가 되도록 하는 실수 $x$의 값을 구하시오. (단, $i=\\sqrt{-1}$) (5.0점)",
    "choices": [],
    "answer": "$-4$",
    "solution": "$z$가 $0$이 아닌 실수가 되려면 허수부분이 $0$이고 실수부분이 $0$이 아니어야 한다.\n$x^2-16=0$에서 $x=4$ 또는 $x=-4$\n(i) $x=4$일 때: $3(4)^2-11(4)-4=48-44-4=0$이므로 $z=0$ (모순)\n(ii) $x=-4$일 때: $3(-4)^2-11(-4)-4=48+44-4=88\\ne 0$ (성립)\n따라서 구하는 실수 $x$의 값은 $-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 0이 아닌 실수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 인수분해 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z$가 $0$이 아닌 실수가 되려면 허수부분이 $0$이고 실수부분이 $0$이 아니어야 함을 판별하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "허수부분 $x^2-16=0$의 두 해 $x=\\pm 4$ 중 실수부분 $3x^2-11x-4\\ne 0$을 만족하는 값을 고른다.",
    "decisiveStep": "$x=4$일 때 실수부분이 $0$이 되므로 $x=-4$만 성립함을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "허수부분 $x^2-16=0$의 두 해 $x=\\pm 4$ 중 실수부분 $3x^2-11x-4\\ne 0$을 만족하는 값을 고른다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "허수부분이 $0$이고 실수부분이 $0$이 아니어야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "0이 아닌 실수 조건으로 허수부분=0, 실수부분!=0을 적용함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(3x^2-11x-4)+(x^2-16)i$"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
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
    "content": "[서술형 4] $-1 \\le x \\le 4$에서 이차함수 $f(x)=x^2-4x+a$의 최댓값과 최솟값의 곱이 $-20$일 때, 모든 상수 $a$의 값을 구하시오. (5.0점)",
    "choices": [],
    "answer": "$0, -1$",
    "solution": "$f(x)=x^2-4x+a=(x-2)^2+a-4$\n$-1\\le x\\le 4$에서 꼭짓점 $x=2$가 구간에 포함되므로 최솟값은 $f(2)=a-4$,\n축에서 가장 먼 $x=-1$에서 최댓값은 $f(-1)=1+4+a=a+5$이다.\n최댓값과 최솟값의 곱이 $-20$이므로 $(a-4)(a+5)=-20$\n$a^2+a-20=-20\\implies a(a+1)=0$\n따라서 모든 상수 $a$의 값은 $0, -1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형 후 이차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 $[-1, 4]$에서 이차함수의 최댓값과 최솟값을 상수 $a$의 식으로 구한 뒤 곱 방정식을 푼다.",
    "level": "상",
    "primaryMethod": "$f(x)=(x-2)^2+a-4$에서 최솟값 $a-4$와 최댓값 $a+5$를 구해 $(a-4)(a+5)=-20$을 푼다.",
    "decisiveStep": "$a^2+a=0$에서 $a=0$ 또는 $a=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=(x-2)^2+a-4$에서 최솟값 $a-4$와 최댓값 $a+5$를 구해 $(a-4)(a+5)=-20$을 푼다."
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
      "questionUid": "25_제일고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "모든 상수 $a$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=x^2-4x+a=(x-2)^2+a-4$",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 좌표를 구하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-4x+a$"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$-1 \\le x \\le 4$에서"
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
