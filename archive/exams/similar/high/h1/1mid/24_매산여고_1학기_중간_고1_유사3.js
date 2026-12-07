window.examTitle = "24_매산여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "24_매산여고_1학기_중간_고1_유사3";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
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
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "두 다항식 $A=2x^3-x^2+3x-1$, $B=x^3+2x^2-x+2$에 대하여 $2A-3B$를 계산하면? [3.5점]",
    "choices": [
      "$x^3-8x^2+3x-8$",
      "$x^3+4x^2+9x-8$",
      "$x^3-8x^2+9x+4$",
      "$x^3-4x^2+3x-4$",
      "$x^3-8x^2+9x-8$"
    ],
    "answer": "⑤",
    "solution": "$2A-3B=2(2x^3-x^2+3x-1)-3(x^3+2x^2-x+2)$\n$=(4x^3-2x^2+6x-2)-(3x^3+6x^2-3x+6)=x^3-8x^2+9x-8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식과 이차다항식의 일차결합 $2A-3B$를 동류항끼리 모아서 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-3B$에서 분배법칙을 적용한 뒤 차수별 동류항을 정리한다.",
    "decisiveStep": "$(4x^3-2x^2+6x-2)-(3x^3+6x^2-3x+6)=x^3-8x^2+9x-8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2A-3B$에서 분배법칙을 적용한 뒤 차수별 동류항을 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$2A-3B$를 계산하면?"
          }
        ],
        "method": [
          {
            "term": "분배법칙",
            "src": "solution",
            "quote": "$=(4x^3-2x^2+6x-2)-(3x^3+6x^2-3x+6)=x^3-8x^2+9x-8$",
            "evidenceType": "IMPLIED",
            "justification": "분배법칙으로 전개한 뒤 동류항끼리 계산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-x^2+3x-1$, $B=x^3+2x^2-x+2$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-x^2+3x-1$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-002",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "다항식 $P(x)=2x^3-5x+k$를 $x+2$로 나누었을 때의 나머지가 $-1$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $k$는 상수) [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "나머지정리에 의하여 $P(-2)=-1$이므로\n$P(-2)=2(-2)^3-5(-2)+k=-16+10+k=-6+k=-1\\implies k=5$\n따라서 $P(x)=2x^3-5x+5$이므로 $x-1$로 나누었을 때의 나머지는\n$P(1)=2(1)^3-5(1)+5=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 2단계 적용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 두 번만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 상수항 $k$를 역산한 뒤 다른 일차식으로 나눈 나머지를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$P(-2)=-1$에서 $k=5$를 구하고 $P(1)$을 계산한다.",
    "decisiveStep": "$P(1)=2-5+5=2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-2)=-1$에서 $k=5$를 구하고 $P(1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q02",
      "format": "객관식",
      "slots": {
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
            "quote": "나머지정리에 의하여 $P(-2)=-1$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=2x^3-5x+k$를"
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
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "rpmPrimaryRecordId": "H1-RPM-009",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "wide",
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
    "content": "<보기>에서 인수분해가 바른 것만을 있는 대로 고른 것은? [3.7점]<br><div class='box'><br><보기><br>ㄱ. $(x-2y+1)(x-2y-4)-6=(x-2y+2)(x-2y-5)$<br>ㄴ. $27x^3-8=(3x-2)(9x^2-6x+4)$<br>ㄷ. $x^3-2x^2-x+2=(x-2)(x-1)(x+1)$<br></div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $x-2y=t$라 하면 $(t+1)(t-4)-6=t^2-3t-10=(t+2)(t-5)=(x-2y+2)(x-2y-5)$ (참)\nㄴ. $27x^3-8=(3x)^3-2^3=(3x-2)(9x^2+6x+4)$이므로 우변의 $-6x$가 틀렸다. (거짓)\nㄷ. $x^3-2x^2-x+2=x^2(x-2)-(x-2)=(x-2)(x^2-1)=(x-2)(x-1)(x+1)$ (참)\n따라서 바른 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식 진위 판별 합답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 보기 전개·인수분해 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 인수분해, 세제곱 차 공식, 조립제법(부분묶기)의 옳고 그름을 보기에서 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "ㄱ은 $x-2y=t$ 치환, ㄴ은 $a^3-b^3$ 공식 부호 확인, ㄷ은 공통인수 $(x-2)$ 묶기로 판별한다.",
    "decisiveStep": "ㄴ의 우변 일차항 부호가 $+6x$가 아니라 $-6x$여서 거짓임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "제곱식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "ㄱ은 $x-2y=t$ 치환, ㄴ은 $a^3-b^3$ 공식 부호 확인, ㄷ은 공통인수 $(x-2)$ 묶기로 판별한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해가 바른 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x-2y=t$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분을 치환하여 이차식 인수분해로 판별함"
          }
        ],
        "given": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "<보기>에서 인수분해가"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해가 바른 것만을"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "rpmPrimaryRecordId": "H1-RPM-015",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "다음 중 다항식 $x^4-2x^3-3x^2+4x+4$의 인수가 아닌 것은? [3.7점]",
    "choices": [
      "$x-1$",
      "$x+1$",
      "$x-2$",
      "$x^2-x-2$",
      "$x^2+2x+1$"
    ],
    "answer": "①",
    "solution": "$P(x)=x^4-2x^3-3x^2+4x+4$라 하면 $P(-1)=1+2-3-4+4=0$, $P(2)=16-16-12+8+4=0$이다.\n조립제법을 적용하면\n$P(x)=(x+1)(x-2)(x^2-x-2)=(x+1)^2(x-2)^2$\n따라서 $x+1, x-2, x^2-x-2, x^2+2x+1$은 모두 인수이고, $P(1)=1-2-3+4+4=4\\ne 0$이므로 인수가 아닌 것은 $x-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고차다항식 인수분해 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해 후 보기 대조만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수정리와 조립제법으로 $(x+1)^2(x-2)^2$으로 완전 인수분해한 뒤 인수가 아닌 것을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-1$과 $x=2$에서 $0$이 됨을 찾아 조립제법으로 인수분해한다.",
    "decisiveStep": "$(x+1)^2(x-2)^2$에 $x-1$이 포함되지 않음을 판별한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x=-1$과 $x=2$에서 $0$이 됨을 찾아 조립제법으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수가 아닌 것은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 적용하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4-2x^3-3x^2+4x+4$의"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수가 아닌 것은?"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "rpmPrimaryRecordId": "H1-RPM-014",
    "subUnit": "인수분해",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.9,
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
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "몫과 나머지"
    ],
    "content": "다음 등식이 $x$에 대한 항등식일 때, $f(1)+g(0)$의 값은? [3.9점]<br><div class='box'><br>$4x^3+2x^2+6x-1=\\left(x-\\dfrac{1}{2}\\right)f(x)+3=(2x-1)g(x)+3$<br></div>",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "③",
    "solution": "양변에서 $3$을 빼면 $4x^3+2x^2+6x-4=\\left(x-\\dfrac{1}{2}\\right)f(x)=(2x-1)g(x)$이다.\n$4x^3+2x^2+6x-4$를 $2x-1$로 나누면 몫은 $g(x)=2x^2+2x+4$이다.\n또한 $(2x-1)g(x)=\\left(x-\\dfrac{1}{2}\\right)\\cdot 2g(x)$이므로 $f(x)=2g(x)=4x^2+4x+8$이다.\n따라서 $f(1)=4+4+8=16$, $g(0)=4$이므로 $f(1)+g(0)=16+4=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈의 몫 변환 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 후 $f(x)=2g(x)$ 관계 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식의 계수 $2$배 관계 $(x-\\frac{1}{2})$과 $(2x-1)$로 나눈 두 몫 $f(x), g(x)$ 사이의 관계를 이용해 $f(1)+g(0)$을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$4x^3+2x^2+6x-4=(2x-1)(2x^2+2x+4)=(x-\\frac{1}{2})(4x^2+4x+8)$로 몫을 구한다.",
    "decisiveStep": "$f(1)=16$, $g(0)=4$에서 $f(1)+g(0)=20$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$4x^3+2x^2+6x-4=(2x-1)(2x^2+2x+4)=(x-\\frac{1}{2})(4x^2+4x+8)$로 몫을 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$f(1)+g(0)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "$4x^3+2x^2+6x-4$를 $2x-1$로 나누면 몫은 $g(x)=2x^2+2x+4$이다.",
            "evidenceType": "IMPLIED",
            "justification": "직접 나눗셈으로 g(x)를 구하고 x-1/2 나눗셈의 몫이 2g(x)임을 이용함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "다음 등식이 $x$에 대한 항등식일 때"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$4x^3+2x^2+6x-1=\\left(x-\\dfrac{1}{2}\\right)f(x)+3=(2x-1)g(x)+3$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_SCALE",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "subUnit": "다항식의 나눗셈",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "다음에서 $A+B$의 값은? [4.0점]<br><div class='box'><br>(가) $x^2-3x-1=0$일 때, 식 $x^2+\\dfrac{1}{x^2}$의 값은 $A$이다.<br>(나) $x=2-\\sqrt{3}$, $y=2+\\sqrt{3}$일 때, 식 $x^3-y^3$의 값은 $B$이다.<br></div>",
    "choices": [
      "$5-30\\sqrt{3}$",
      "$7-30\\sqrt{3}$",
      "$9-30\\sqrt{3}$",
      "$11-30\\sqrt{3}$",
      "$13-30\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "(가) $x=0$은 근이 아니므로 양변을 $x$로 나누면 $x-\\dfrac{1}{x}=3$이다.\n따라서 $A=x^2+\\dfrac{1}{x^2}=\\left(x-\\dfrac{1}{x}\\right)^2+2=3^2+2=11$이다.\n(나) $x-y=(2-\\sqrt{3})-(2+\\sqrt{3})=-2\\sqrt{3}$, $xy=(2-\\sqrt{3})(2+\\sqrt{3})=1$이므로\n$B=x^3-y^3=(x-y)^3+3xy(x-y)=(-2\\sqrt{3})^3+3(1)(-2\\sqrt{3})=-24\\sqrt{3}-6\\sqrt{3}=-30\\sqrt{3}$\n따라서 $A+B=11-30\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 제곱합과 세제곱 차 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식에서 $x-\\frac{1}{x}=3$을 도출해 $x^2+\\frac{1}{x^2}$을 구하고, 켤레 무리수의 차와 곱으로 $x^3-y^3$을 계산해 더하는 문항이다.",
    "level": "중",
    "primaryMethod": "(가)에서 $x-\\frac{1}{x}=3$을 제곱해 $A=11$을 구하고 (나)에서 $x-y=-2\\sqrt{3}, xy=1$로 $B=-30\\sqrt{3}$을 구한다.",
    "decisiveStep": "$A+B=11-30\\sqrt{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "(가)에서 $x-\\frac{1}{x}=3$을 제곱해 $A=11$을 구하고 (나)에서 $x-y=-2\\sqrt{3}, xy=1$로 $B=-30\\sqrt{3}$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$A+B$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$B=x^3-y^3=(x-y)^3+3xy(x-y)=(-2\\sqrt{3})^3+3(1)(-2\\sqrt{3})=-24\\sqrt{3}-6\\sqrt{3}=-30\\sqrt{3}$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 곱셈 공식을 변형하여 값을 계산함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$x^2-3x-1=0$일 때"
          }
        ],
        "condition": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "식 $x^2+\\dfrac{1}{x^2}$의 값은 $A$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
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
      "실수부·허수부"
    ],
    "content": "복소수 $z=(x^2-3x-4)+(x^2-1)i$가 실수가 되도록 하는 모든 실수 $x$의 값의 합을 $a$, 순허수가 되도록 하는 실수 $x$의 값을 $b$라 할 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$x$가 실수이므로 $z$의 실수부분은 $x^2-3x-4$, 허수부분은 $x^2-1$이다.\n$z$가 실수가 되려면 $x^2-1=0\\implies x=\\pm 1$이므로 $a=1+(-1)=0$이다.\n$z$가 순허수가 되려면 $x^2-3x-4=0$이고 $x^2-1\\ne 0$이어야 한다.\n$(x-4)(x+1)=0$에서 $x=4$ 또는 $x=-1$이지만 $x=-1$이면 $x^2-1=0$이므로 $b=4$이다.\n따라서 $a+b=0+4=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수·순허수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 인수분해와 $z\\ne 0$ 경계 확인으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식이 실수부·허수부에 들어간 복소수 $z$가 실수가 될 조건과 순허수가 될 조건($0$ 제외)을 각각 풀어 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "실수 조건 $x^2-1=0$에서 $a=0$, 순허수 조건 $x^2-3x-4=0$ 및 $x^2-1\\ne 0$에서 $b=4$를 구한다.",
    "decisiveStep": "순허수 판정 시 $x=-1$이면 $z=0$이 되므로 제외하고 $b=4$만 택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "실수 조건 $x^2-1=0$에서 $a=0$, 순허수 조건 $x^2-3x-4=0$ 및 $x^2-1\\ne 0$에서 $b=4$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "$z$가 순허수가 되려면 $x^2-3x-4=0$이고 $x^2-1\\ne 0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(x^2-3x-4)+(x^2-1)i$가"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수가 되도록 하는 모든 실수 $x$의 값의 합을 $a$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-021",
    "subUnit": "복소수의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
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
    "content": "두 복소수 $\\alpha=2-i$, $\\beta=1+3i$에 대하여 $(\\alpha+\\bar{\\beta})(\\bar{\\alpha}+\\beta)$의 값은? (단, $i=\\sqrt{-1}$이고, $\\bar{\\alpha}, \\bar{\\beta}$는 각각 $\\alpha, \\beta$의 켤레복소수이다.) [3.8점]",
    "choices": [
      "$16$",
      "$19$",
      "$22$",
      "$25$",
      "$28$"
    ],
    "answer": "④",
    "solution": "$\\bar{\\alpha}=2+i$, $\\bar{\\beta}=1-3i$이므로\n$\\alpha+\\bar{\\beta}=(2-i)+(1-3i)=3-4i$\n$\\bar{\\alpha}+\\beta=(2+i)+(1+3i)=3+4i$\n따라서 $(\\alpha+\\bar{\\beta})(\\bar{\\alpha}+\\beta)=(3-4i)(3+4i)=3^2+4^2=9+16=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 사칙연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 대입과 합차 공식 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 복소수 $\\alpha, \\beta$에 대하여 $\\alpha+\\bar{\\beta}$와 그 켤레복소수 $\\bar{\\alpha}+\\beta$의 곱이 실수부 제곱과 허수부 제곱의 합임을 이용해 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\bar{\\beta}=3-4i$와 $\\bar{\\alpha}+\\beta=3+4i$를 구해 곱한다.",
    "decisiveStep": "$(3-4i)(3+4i)=9+16=25$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$\\alpha+\\bar{\\beta}=3-4i$와 $\\bar{\\alpha}+\\beta=3+4i$를 구해 곱한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$(\\alpha+\\bar{\\beta})(\\bar{\\alpha}+\\beta)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$\\bar{\\alpha}=2+i$, $\\bar{\\beta}=1-3i$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "두 복소수 $\\alpha=2-i$, $\\beta=1+3i$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{\\alpha}, \\bar{\\beta}$는 각각 $\\alpha, \\beta$의 켤레복소수이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
    "rpmPrimaryRecordId": "H1-RPM-024",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "수치대입법"
    ],
    "content": "이차식 $f(x)$가 모든 실수 $x$에 대하여 $(x-2)^2f(x)=x^4-3x^3+2x^2+px+q$를 만족시킬 때, 두 상수 $p, q$에 대하여 $p+q+f(2)$의 값은? [4.0점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "주어진 항등식의 양변에 $x=2$를 대입하면\n$0=16-24+8+2p+q\\implies 2p+q=0\\implies q=-2p$\n우변을 정리하면\n$x^2(x-1)(x-2)+p(x-2)=(x-2)\\{x^2(x-1)+p\\}=(x-2)^2f(x)$\n양변을 $x-2$로 나누면 $x^2(x-1)+p=(x-2)f(x)$이다.\n다시 양변에 $x=2$를 대입하면 $4(1)+p=0\\implies p=-4$, $q=8$이다.\n따라서 $x^3-x^2-4=(x-2)(x^2+x+2)$이므로 $f(x)=x^2+x+2$이다.\n$f(2)=4+2+2=8$이므로 $p+q+f(2)=-4+8+8=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 인수 항등식 미정계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2단계 수치대입과 조립제법만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식의 우변이 $(x-2)^2$을 인수로 가질 조건으로 $p, q$를 먼저 구한 뒤 몫인 이차식 $f(x)$를 결정하여 $f(2)$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=2$ 대입으로 $q=-2p$를 얻고 $(x-2)$를 묶어 약분한 뒤 다시 $x=2$를 대입해 $p=-4, q=8$을 구한다.",
    "decisiveStep": "$(x-2)^2(x^2+x+2)$에서 $f(2)=8$을 구해 $p+q+f(2)=12$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=2$ 대입으로 $q=-2p$를 얻고 $(x-2)$를 묶어 약분한 뒤 다시 $x=2$를 대입해 $p=-4, q=8$을 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$p+q+f(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식의 양변에 $x=2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=2를 두 번 대입해 제곱 인수 조건으로 p, q를 결정함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 $(x-2)^2f(x)=x^4-3x^3+2x^2+px+q$를 만족시킬 때"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "두 상수 $p, q$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-008",
    "subUnit": "항등식과 계수비교",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.6,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "이차함수 $y=x^2-2x+k$의 그래프가 $x$축과 만나지 않고, 직선 $y=4x-2$와는 서로 다른 두 점에서 만나도록 하는 모든 정수 $k$의 값의 합은? [3.6점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "(1) $x$축과 만나지 않으므로 이차방정식 $x^2-2x+k=0$의 판별식 $\\dfrac{D_1}{4}=1-k<0\\implies k>1$\n(2) 직선 $y=4x-2$와 서로 다른 두 점에서 만나므로 방정식 $x^2-2x+k=4x-2$, 즉 $x^2-6x+k+2=0$의 판별식 $\\dfrac{D_2}{4}=9-(k+2)=7-k>0\\implies k<7$\n따라서 $1 < k < 7$을 만족시키는 정수 $k$는 $2, 3, 4, 5, 6$이므로 그 합은 $2+3+4+5+6=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 $x$축·직선 위치 관계 판별식 문항이다."
    },
    "solutionPlan": {
      "kind": "polynomial-spike-v1",
      "title": "k=4일 때 포물선 y=x²-2x+4와 직선 y=4x-2의 위치 관계",
      "width": 360,
      "height": 240,
      "domain": [
        -1,
        7
      ],
      "range": [
        -3,
        25
      ],
      "functions": [
        {
          "expr": "x^2 - 2*x + 4",
          "label": "y=x²-2x+4",
          "color": "#2563eb"
        },
        {
          "expr": "4*x - 2",
          "label": "y=4x-2",
          "color": "#dc2626"
        }
      ],
      "points": [
        {
          "x": 1.268,
          "y": 3.072,
          "label": "교점1"
        },
        {
          "x": 4.732,
          "y": 16.928,
          "label": "교점2"
        }
      ],
      "axes": true,
      "grid": true
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 $x$축과 만나지 않을 조건($D_1<0$)과 직선과 서로 다른 두 점에서 만날 조건($D_2>0$)을 연립해 정수 $k$의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-2x+k=0$의 판별식 $D_1<0$과 $x^2-6x+k+2=0$의 판별식 $D_2>0$을 연립한다.",
    "decisiveStep": "$1<k<7$을 만족하는 정수 $k=2, 3, 4, 5, 6$의 합 $20$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$x^2-2x+k=0$의 판별식 $D_1<0$과 $x^2-6x+k+2=0$의 판별식 $D_2>0$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 $k$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D_1}{4}=1-k<0\\implies k>1$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+k$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점에서 만나도록 하는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-034",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$-1 \\le x \\le 4$에서 이차함수 $y=-x^2+2x+k$의 최솟값이 $-3$일 때, 이 범위에서 이차함수의 최댓값은? (단, $k$는 상수) [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$y=-x^2+2x+k=-(x-1)^2+k+1$\n$-1 \\le x \\le 4$에서 꼭짓점 $x=1$로부터 가장 멀리 떨어진 끝점은 $x=4$이므로 최솟값은\n$-(4-1)^2+k+1=k-8=-3\\implies k=5$\n꼭짓점 $x=1$이 주어진 범위에 포함되므로 최댓값은 $k+1=5+1=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변형 후 양 끝점·꼭짓점 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 위로 볼록한 이차함수의 최솟값이 주어졌을 때 $k$를 역산해 꼭짓점에서 최댓값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=-(x-1)^2+k+1$에서 축에서 가장 먼 $x=4$에서의 함숫값 $k-8=-3$으로 $k=5$를 구한다.",
    "decisiveStep": "꼭짓점 $x=1$에서 최댓값 $k+1=6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-(x-1)^2+k+1$에서 축에서 가장 먼 $x=4$에서의 함숫값 $k-8=-3$으로 $k=5$를 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이차함수의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-x^2+2x+k=-(x-1)^2+k+1$",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점과 축으로부터의 거리를 비교함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+2x+k$의 최솟값이 $-3$일 때"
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
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "두 복소수 $a, b$가 $(a+2)^2+(b+5)^2=13$, $a+b=\\sqrt{13}$을 만족시킬 때, $(a+2)(b+5)=m+n\\sqrt{13}$이라 하자. 두 유리수 $m, n$에 대하여 $m+n$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{63}{2}$",
      "$\\dfrac{65}{2}$",
      "$\\dfrac{67}{2}$",
      "$\\dfrac{69}{2}$",
      "$\\dfrac{71}{2}$"
    ],
    "answer": "①",
    "solution": "$X=a+2$, $Y=b+5$라 하면 $X^2+Y^2=13$이고 $X+Y=a+b+7=7+\\sqrt{13}$이다.\n$2XY=(X+Y)^2-(X^2+Y^2)=(7+\\sqrt{13})^2-13=(49+14\\sqrt{13}+13)-13=49+14\\sqrt{13}$\n따라서 $XY=\\dfrac{49}{2}+7\\sqrt{13}=m+n\\sqrt{13}$이다.\n$m, n$이 유리수이므로 $m=\\dfrac{49}{2}$, $n=7$이고, $m+n=\\dfrac{49}{2}+7=\\dfrac{63}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 곱셈 공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 치환 후 제곱 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수가 더해진 두 수 $a+2, b+5$를 치환해 합과 제곱합으로부터 곱 $(a+2)(b+5)$를 구하고 무리수 계수를 분리하는 문항이다.",
    "level": "중",
    "primaryMethod": "$X=a+2, Y=b+5$로 놓아 $X+Y=7+\\sqrt{13}$과 $X^2+Y^2=13$에서 $XY$를 구한다.",
    "decisiveStep": "$2XY=(7+\\sqrt{13})^2-13=49+14\\sqrt{13}$에서 $m=\\frac{49}{2}, n=7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$X=a+2, Y=b+5$로 놓아 $X+Y=7+\\sqrt{13}$과 $X^2+Y^2=13$에서 $XY$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$m+n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$X=a+2$, $Y=b+5$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "a+2와 b+5를 각각 치환해 합과 제곱합 공식을 적용함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "두 복소수 $a, b$가"
          }
        ],
        "condition": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "두 유리수 $m, n$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003",
    "subUnit": "다항식의 기본 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "이차방정식 $x^2+mx+n=0$의 두 근을 $\\alpha, \\beta$ ($\\alpha < \\beta$)라 하면 이차방정식 $2x^2+mx-1=0$의 두 근은 $\\alpha+2, -\\dfrac{1}{\\beta}$이다. 두 실수 $m, n$에 대하여 $m+n$의 값은? [4.2점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "첫 번째 방정식에서 $\\alpha+\\beta=-m$, $\\alpha\\beta=n$이다.\n두 번째 방정식에서 근과 계수의 관계에 의하여\n$(\\alpha+2)\\left(-\\dfrac{1}{\\beta}\\right)=-\\dfrac{1}{2}\\implies \\beta=2\\alpha+4$\n또한 두 근의 합에서 $(\\alpha+2)-\\dfrac{1}{\\beta}=-\\dfrac{m}{2}=\\dfrac{\\alpha+\\beta}{2}$이다.\n$\n\\beta=2\\alpha+4$를 대입하면 $\\alpha+2-\\dfrac{1}{2\\alpha+4}=\\dfrac{3\\alpha+4}{2}$\n양변에 $2$를 곱하여 정리하면 $2\\alpha+4-\\dfrac{1}{\\alpha+2}=3\\alpha+4\\implies \\alpha(\\alpha+2)+1=0\\implies (\\alpha+1)^2=0$\n따라서 $\\alpha=-1$, $\\beta=2$이고, $m=-(-1+2)=-1$, $n=(-1)(2)=-2$이므로 $m+n=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식 근과 계수의 관계 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 연립으로 완전제곱식을 도출해 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 근과 계수의 관계를 연립해 $\\beta=2\\alpha+4$를 얻고 $\\alpha$에 대한 완전제곱식 $(\\alpha+1)^2=0$으로 두 근을 확정하는 문항이다.",
    "level": "상",
    "primaryMethod": "두 번째 방정식의 두 근의 곱에서 $\\beta=2\\alpha+4$를 구해 두 근의 합 식에 대입한다.",
    "decisiveStep": "$\\alpha^2+2\\alpha+1=0\\implies \\alpha=-1, \\beta=2$를 구해 $m=-1, n=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "두 번째 방정식의 두 근의 곱에서 $\\beta=2\\alpha+4$를 구해 두 근의 합 식에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$m+n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "두 번째 방정식에서 근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+mx+n=0$의 두 근을 $\\alpha, \\beta$ ($\\alpha < \\beta$)라 하면"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $m, n$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-029",
    "subUnit": "근과 계수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식의 근과 계수",
    "standardUnitOrder": 6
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "다항식 $f(x)$를 $x^2-x+1$로 나누었을 때의 몫이 $Q_1(x)$, 나머지가 $3x-2$이고, $Q_1(x)$를 $x^2+x+1$로 나누었을 때의 몫이 $(x+1)Q_2(x)$, 나머지가 $x+4$이다. $f(x)$를 $x^3+1$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(1)$의 값은? [4.3점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "주어진 조건을 나눗셈 항등식으로 나타내면\n$f(x)=(x^2-x+1)Q_1(x)+3x-2$\n$Q_1(x)=(x^2+x+1)(x+1)Q_2(x)+x+4$\n둘째 식을 첫째 식에 대입하면 $(x^2-x+1)(x+1)=x^3+1$이므로\n$f(x)=(x^3+1)(x^2+x+1)Q_2(x)+(x^2-x+1)(x+4)+3x-2$\n$(x^2-x+1)(x+4)+3x-2=x^3+3x^2-3x+4+3x-2=x^3+3x^2+2=(x^3+1)+3x^2+1$\n따라서 $f(x)$를 $x^3+1$로 나누었을 때의 나머지는 $R(x)=3x^2+1$이므로 $R(1)=3(1)^2+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이중 나눗셈과 $x^3+1$ 나머지 정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식 대입과 $x^3+1$ 묶기만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈의 몫 $Q_1(x)$를 다시 $x^2+x+1$로 나눈 식을 대입해 $(x-1)(x^2+x+1)$이 아니라 $(x+1)(x^2-x+1)=x^3+1$을 묶어내어 나머지를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$Q_1(x)$ 식을 대입해 $(x^3+1)(x^2+x+1)Q_2(x)$를 분리하고 남는 삼차식을 $x^3+1$로 나눈다.",
    "decisiveStep": "$(x^2-x+1)(x+4)+3x-2=(x^3+1)+3x^2+1$에서 $R(x)=3x^2+1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$Q_1(x)$ 식을 대입해 $(x^3+1)(x^2+x+1)Q_2(x)$를 분리하고 남는 삼차식을 $x^3+1$로 나눈다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "주어진 조건을 나눗셈 항등식으로 나타내면",
            "evidenceType": "IMPLIED",
            "justification": "몫의 나눗셈 식을 대입해 x^3+1 인수를 분리하고 나머지를 정리함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2-x+1$로 나누었을 때의 몫이 $Q_1(x)$, 나머지가 $3x-2$이고"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_NESTED_DIVISION",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "함수 $f(x)=\\begin{cases} x^2+2x-2 & (-2 \\le x \\le 0) \\\\ x^2-2x-2 & (0 < x \\le 2) \\end{cases}$에 대하여 함수 $y=\\{f(x)\\}^2+4f(x)+1$의 최댓값과 최솟값의 합은? [4.1점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "②",
    "solution": "(i) $-2 \\le x \\le 0$에서 $f(x)=(x+1)^2-3$이므로 $x=-1$일 때 최솟값 $-3$, $x=-2, 0$일 때 최댓값 $-2$를 갖는다.\n(ii) $0 < x \\le 2$에서 $f(x)=(x-1)^2-3$이므로 $x=1$일 때 최솟값 $-3$, $x=2$일 때 최댓값 $-2$를 갖는다.\n따라서 $f(x)=t$라 놓으면 $t$의 범위는 $-3 \\le t \\le -2$이다.\n$y=t^2+4t+1=(t+2)^2-3$은 $-3 \\le t \\le -2$에서\n$t=-2$일 때 최솟값 $-3$, $t=-3$일 때 최댓값 $(-3+2)^2-3=-2$를 갖는다.\n따라서 최댓값과 최솟값의 합은 $-2+(-3)=-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 이차함수와 치환 합성함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치역 도출 후 제한 구간 이차함수 최대·최소 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별로 정의된 이차함수 $f(x)$의 치역 $[-3, -2]$를 먼저 구한 뒤, 이를 치환한 합성 이차함수 $y=t^2+4t+1$의 최댓값과 최솟값의 합을 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$-2\\le x\\le 2$에서 $f(x)$의 치역 $-3\\le t\\le -2$를 구하고 $y=(t+2)^2-3$의 최대·최소를 판정한다.",
    "decisiveStep": "$-3\\le t\\le -2$에서 최솟값 $-3$ ($t=-2$)과 최댓값 $-2$ ($t=-3$)의 합 $-5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$-2\\le x\\le 2$에서 $f(x)$의 치역 $-3\\le t\\le -2$를 구하고 $y=(t+2)^2-3$의 최대·최소를 판정한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$f(x)=t$라 놓으면 $t$의 범위는 $-3 \\le t \\le -2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "구간별 이차함수의 치역을 t의 범위로 치환해 합성함수의 최대·최소를 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $f(x)=\\begin{cases} x^2+2x-2 & (-2 \\le x \\le 0) \\\\ x^2-2x-2 & (0 < x \\le 2) \\end{cases}$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "(-2 \\le x \\le 0)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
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
      "인수분해형"
    ],
    "content": "$x$에 대한 사차방정식 $x^4-(2a+3)x^2+a^2+3a-4=0$의 서로 다른 실근의 개수를 $f(a)$라 할 때, $f(-3)+f(1)+f(2)$의 값은? [4.0점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$a^2+3a-4=(a+4)(a-1)$이므로 주어진 사차방정식을 인수분해하면\n$\\{x^2-(a+4)\\}\\{x^2-(a-1)\\}=0$\n(i) $a=-3$일 때: $(x^2-1)(x^2+4)=0$에서 실근은 $\\pm 1$로 $f(-3)=2$\n(ii) $a=1$일 때: $(x^2-5)x^2=0$에서 실근은 $0, \\pm\\sqrt{5}$로 $f(1)=3$\n(iii) $a=2$일 때: $(x^2-6)(x^2-1)=0$에서 실근은 $\\pm 1, \\pm\\sqrt{6}$으로 $f(2)=4$\n따라서 $f(-3)+f(1)+f(2)=2+3+4=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차방정식 매개변수별 실근 개수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 각 $a$ 대입 판정만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 $a$에 대해 인수분해되는 복이차방정식을 $(x^2-(a+4))(x^2-(a-1))=0$으로 분해한 뒤 $a$ 값에 따른 서로 다른 실근 개수 $f(a)$를 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "복이차방정식을 $\\{x^2-(a+4)\\}\\{x^2-(a-1)\\}=0$으로 인수분해해 각 $a$에서의 실근 개수를 센다.",
    "decisiveStep": "$f(-3)=2$, $f(1)=3$ ($x=0$ 포함), $f(2)=4$의 합 $9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "복이차방정식을 $\\{x^2-(a+4)\\}\\{x^2-(a-1)\\}=0$으로 인수분해해 각 $a$에서의 실근 개수를 센다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$f(-3)+f(1)+f(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "주어진 사차방정식을 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "$x$에 대한 사차방정식 $x^4-(2a+3)x^2+a^2+3a-4=0$의"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수를 $f(a)$라 할 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "실수가 아닌 복소수 $z$에 대하여 $z+\\dfrac{1}{z}$와 $\\dfrac{z^2}{z-2}$가 모두 실수일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\bar{z}$는 $z$의 켤레복소수이다.) [4.4점]<br><div class='box'><br><보기><br>ㄱ. $z\\bar{z}=1$<br>ㄴ. $z+\\bar{z}=2$<br>ㄷ. $\\dfrac{z^2}{z-2}=\\dfrac{1}{2}$<br></div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$z$가 실수가 아니므로 $z\\ne \\bar{z}$이다.\n$z+\\dfrac{1}{z}$가 실수이므로 $z+\\dfrac{1}{z}=\\bar{z}+\\dfrac{1}{\\bar{z}}\\implies (z-\\bar{z})\\left(1-\\dfrac{1}{z\\bar{z}}\\right)=0$\n$z\\ne \\bar{z}$이므로 $z\\bar{z}=1$이다. (ㄱ 참)\n또한 $\\dfrac{z^2}{z-2}$가 실수이므로 $\\dfrac{z^2}{z-2}=\\dfrac{\\bar{z}^2}{\\bar{z}-2}\\implies z^2(\\bar{z}-2)=\\bar{z}^2(z-2)$\n$z\\bar{z}(z-\\bar{z})-2(z^2-\\bar{z}^2)=(z-\\bar{z})\\{z\\bar{z}-2(z+\\bar{z})\\}=0$\n$z\\ne \\bar{z}$이고 $z\\bar{z}=1$이므로 $1-2(z+\\bar{z})=0\\implies z+\\bar{z}=\\dfrac{1}{2}$이다. (ㄴ 거짓)\n근과 계수의 관계에 의하여 $z, \\bar{z}$는 $t^2-\\dfrac{1}{2}t+1=0$, 즉 $2t^2-t+2=0$의 두 근이다.\n따라서 $2z^2-z+2=0\\implies 2z^2=z-2$이므로 $\\dfrac{z^2}{z-2}=\\dfrac{1}{2}$이다. (ㄷ 참)\n그러므로 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수 조건과 켤레복소수 성질 합답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$\\alpha=\\bar{\\alpha}$ 조건 정리와 이차방정식 작성만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수가 아닌 복소수 $z$에 대해 두 유리식 $z+\\frac{1}{z}$와 $\\frac{z^2}{z-2}$의 실수 조건($\\alpha=\\bar{\\alpha}$)으로부터 $z\\bar{z}=1$과 $z+\\bar{z}=\\frac{1}{2}$을 도출해 보기들을 판정하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$z+\\frac{1}{z}=\\bar{z}+\\frac{1}{\\bar{z}}$에서 $z\\bar{z}=1$을 얻고, $\\frac{z^2}{z-2}=\\frac{\\bar{z}^2}{\\bar{z}-2}$에서 $z+\\bar{z}=\\frac{1}{2}$을 도출한다.",
    "decisiveStep": "$2z^2-z+2=0$에서 $2z^2=z-2$이므로 $\\frac{z^2}{z-2}=\\frac{1}{2}$이 참임을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z+\\frac{1}{z}=\\bar{z}+\\frac{1}{\\bar{z}}$에서 $z\\bar{z}=1$을 얻고, $\\frac{z^2}{z-2}=\\frac{\\bar{z}^2}{\\bar{z}-2}$에서 $z+\\bar{z}=\\frac{1}{2}$을 도출한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$z+\\dfrac{1}{z}=\\bar{z}+\\dfrac{1}{\\bar{z}}\\implies (z-\\bar{z})\\left(1-\\dfrac{1}{z\\bar{z}}\\right)=0$",
            "evidenceType": "IMPLIED",
            "justification": "복소수가 실수일 조건(자기 자신과 켤레복소수가 같음)을 적용함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "실수가 아닌 복소수 $z$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$z+\\dfrac{1}{z}$와 $\\dfrac{z^2}{z-2}$가 모두 실수일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-024",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$-1 \\le x \\le 1$에서 이차함수 $y=x^2-6ax$의 최솟값이 $-2$일 때, 모든 실수 $a$의 값의 곱은? [4.5점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "$y=x^2-6ax=(x-3a)^2-9a^2$의 그래프는 아래로 볼록하고 축은 $x=3a$이다.\n(i) $3a < -1$ ($a < -\\dfrac{1}{3}$)일 때: $x=-1$에서 최솟값 $1+6a=-2\\implies a=-\\dfrac{1}{2}$ (성립)\n(ii) $-1 \\le 3a \\le 1$ ($-\\dfrac{1}{3} \\le a \\le \\dfrac{1}{3}$)일 때: $x=3a$에서 최솟값 $-9a^2=-2\\implies a^2=\\dfrac{2}{9}>\\dfrac{1}{9}$ (범위 밖, 불성립)\n(iii) $3a > 1$ ($a > \\dfrac{1}{3}$)일 때: $x=1$에서 최솟값 $1-6a=-2\\implies a=\\dfrac{1}{2}$ (성립)\n따라서 모든 실수 $a$의 값은 $-\\dfrac{1}{2}, \\dfrac{1}{2}$이므로 곱은 $-\\dfrac{1}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 축을 포함한 제한 구간 이차함수 최솟값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축의 위치 3경우 분류와 범위 검산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 $x=3a$의 위치에 따라 구간 $[-1, 1]$에서 이차함수의 최솟값이 발생하는 지점을 세 구간으로 나누어 판별하는 문항이다.",
    "level": "상",
    "primaryMethod": "$3a < -1$, $-1 \\le 3a \\le 1$, $3a > 1$의 세 경우로 나누어 최솟값 $-2$ 조건을 푼다.",
    "decisiveStep": "꼭짓점 경우는 $a^2=\\frac{2}{9}$가 범위 밖이라 제외되고 양 끝점에서 $a=\\pm\\frac{1}{2}$만 성립한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$3a < -1$, $-1 \\le 3a \\le 1$, $3a > 1$의 세 경우로 나누어 최솟값 $-2$ 조건을 푼다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축은 $x=3a$이다.",
            "evidenceType": "IMPLIED",
            "justification": "축 x=3a의 위치에 따라 3가지 경우로 나누어 최솟값을 계산함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6ax$의 최솟값이 $-2$일 때"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$-1 \\le x \\le 1$에서"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "wide",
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
      "인수분해형"
    ],
    "content": "[단답형 1] 삼차방정식 $x^3+(3a-1)x^2-2ax-a=0$이 중근과 다른 한 실근을 갖도록 하는 모든 실수 $a$의 값의 합을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$\\dfrac{7}{36}$",
    "solution": "주어진 삼차방정식에 $x=1$을 대입하면 $1+3a-1-2a-a=0$이므로 인수분해하면\n$(x-1)(x^2+3ax+a)=0$\n중근과 다른 한 실근을 가지려면 다음 두 가지 경우가 가능하다.\n(i) $x^2+3ax+a=0$이 $x\\ne 1$인 중근을 가질 때:\n$D=9a^2-4a=a(9a-4)=0\\implies a=0$ (중근 $x=0\\ne 1$) 또는 $a=\\dfrac{4}{9}$ (중근 $x=-\\dfrac{2}{3}\\ne 1$)\n(ii) $x^2+3ax+a=0$이 $x=1$과 다른 한 실근을 가질 때:\n$1+3a+a=0\\implies a=-\\dfrac{1}{4}$ (이때 다른 근은 $-\\dfrac{1}{4}\\ne 1$)\n따라서 모든 실수 $a$의 값의 합은 $0+\\dfrac{4}{9}-\\dfrac{1}{4}=\\dfrac{7}{36}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 중근 조건 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 두 경우 분류 및 판별식 풀이로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 $(x-1)(x^2+3ax+a)=0$으로 인수분해한 뒤 이차식이 $x\\ne 1$인 중근을 갖는 경우와 $x=1$을 근으로 갖는 경우를 모두 찾아 서로 다른 실근 $2$개 조건을 만족하는 $a$를 구하는 고난도 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "$(x-1)(x^2+3ax+a)=0$으로 인수분해해 $D=0$ 경우와 $x=1$ 근 경우로 분류한다.",
    "decisiveStep": "$a=0, \\frac{4}{9}$와 $a=-\\frac{1}{4}$을 모두 구해 합 $\\frac{7}{36}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$(x-1)(x^2+3ax+a)=0$으로 인수분해해 $D=0$ 경우와 $x=1$ 근 경우로 분류한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q19",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "인수분해하면\n$(x-1)(x^2+3ax+a)=0$",
            "evidenceType": "IMPLIED",
            "justification": "x=1을 근으로 찾아 인수분해한 뒤 중근 조건을 분류함"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+(3a-1)x^2-2ax-a=0$이"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근과 다른 한 실근을 갖도록 하는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "[단답형 2] 두 복소수 $z_1=\\dfrac{-1+\\sqrt{3}i}{2}$, $z_2=\\dfrac{1+i}{\\sqrt{2}}$에 대하여 $z_1^n=1$이고 $z_2^n=-1$을 만족시키는 $250$ 이하의 자연수 $n$의 개수를 구하시오. (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$z_1^2=\\dfrac{-1-\\sqrt{3}i}{2}$, $z_1^3=1$이므로 $z_1^n=1$이 되려면 $n$은 $3$의 배수여야 한다.\n또한 $z_2^2=i$, $z_2^4=-1$, $z_2^8=1$이므로 $z_2^n=-1$이 되려면 $n=8m+4$ ($m$은 음이 아닌 정수) 꼴이어야 한다.\n$8m+4$가 $3$의 배수가 되려면 $m=1, 4, 7, \\dots$ 즉 $n=12, 36, 60, \\dots$으로 $n=24k+12$ ($k$는 음이 아닌 정수) 꼴이다.\n$24k+12 \\le 250\\implies 24k \\le 238\\implies k=0, 1, 2, \\dots, 9$\n따라서 구하는 자연수 $n$의 개수는 $10$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 복소수 거듭제곱 주기 결합 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 주기 조건을 합동식으로 결합해 개수를 세는 것으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기가 $3$인 복소수 $z_1$의 $1$ 조건과 주기가 $8$인 복소수 $z_2$의 $-1$ 조건을 동시에 만족시키는 $250$ 이하의 자연수 $n$의 개수를 세는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$z_1^3=1$에서 $3\\mid n$, $z_2^4=-1$에서 $n\\equiv 4\\pmod 8$을 결합해 $n=24k+12$ 꼴을 구한다.",
    "decisiveStep": "$24k+12\\le 250$을 만족하는 음이 아닌 정수 $k=0, 1, \\dots, 9$의 개수 $10$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z_1^3=1$에서 $3\\mid n$, $z_2^4=-1$에서 $n\\equiv 4\\pmod 8$을 결합해 $n=24k+12$ 꼴을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q20",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $n$의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$z_1^3=1$이므로 $z_1^n=1$이 되려면 $n$은 $3$의 배수여야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "z1의 주기 3과 z2의 주기 8 조건을 결합해 공배수 주기 24를 도출함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "두 복소수 $z_1=\\dfrac{-1+\\sqrt{3}i}{2}$, $z_2=\\dfrac{1+i}{\\sqrt{2}}$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$250$ 이하의 자연수 $n$의 개수를 구하시오."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "wide",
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
      "고차식 조건"
    ],
    "content": "[서술형 1] 다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지가 $11$이고, $x+1$로 나누었을 때의 나머지가 $2$이다. $P(x)$를 $(x-2)(x+1)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)$라 할 때, $R(-3)$의 값을 구하는 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$-4$",
    "solution": "나머지정리에 의하여 $P(2)=11$, $P(-1)=2$이다.\n$P(x)$를 이차식 $(x-2)(x+1)$로 나누었을 때의 나머지 $R(x)$는 일차 이하의 다항식이므로 $R(x)=ax+b$ ($a, b$는 상수)라 하자.\n$P(x)=(x-2)(x+1)Q(x)+ax+b$\n$P(2)=2a+b=11$, $P(-1)=-a+b=2$\n두 식을 빼면 $3a=9\\implies a=3$, $b=2+3=5$이므로 $R(x)=3x+5$이다.\n따라서 $R(-3)=3(-3)+5=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 나눗셈 나머지정리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차 나머지 설정 후 연립일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식으로 나눈 나머지 조건으로 이차식 나눗셈의 일차 나머지 $R(x)$를 구한 뒤 $R(-3)$을 계산하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$P(2)=11, P(-1)=2$를 $R(x)=ax+b$에 대입해 연립한다.",
    "decisiveStep": "$R(x)=3x+5$를 구해 $R(-3)=-4$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(2)=11, P(-1)=2$를 $R(x)=ax+b$에 대입해 연립한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(-3)$의 값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(2)=11$, $P(-1)=2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지가 $11$이고"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "subUnit": "나머지정리와 인수정리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "항등식과 나머지정리",
    "standardUnitOrder": 2
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "wide",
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
    "content": "[서술형 2] 이차함수 $y=x^2+ax-2a-5$의 그래프는 실수 $a$의 값에 관계없이 항상 점 $P$를 지난다. 다음 물음에 답하시오. [7.0점]<br><br>(1) 점 $P$의 좌표를 구하는 과정을 서술하시오.<br>(2) 점 $P$가 이 이차함수의 꼭짓점일 때, 이 이차함수의 그래프의 $x$절편을 모두 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "(1) $(2, -1)$ (2) $1, 3$",
    "solution": "(1) 주어진 식을 $a$에 대하여 정리하면 $(x-2)a+(x^2-5-y)=0$이다.\n실수 $a$의 값에 관계없이 항상 성립하므로 $x-2=0$, $x^2-5-y=0$이다.\n따라서 $x=2$, $y=2^2-5=-1$이므로 점 $P$의 좌표는 $(2, -1)$이다.\n(2) 점 $P(2, -1)$이 꼭짓점이므로 이차함수는 $y=(x-2)^2-1=x^2-4x+3$이다.\n$x$절편은 $y=0$일 때의 $x$값이므로 $(x-1)(x-3)=0\\implies x=1$ 또는 $x=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나는 이차함수 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a$에 대한 항등식 정리와 이차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $a$에 대한 항등식 정리로 정점 $P$의 좌표를 구하고, $P$가 꼭짓점일 때의 이차함수식을 세워 $x$절편을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-2)a+(x^2-5-y)=0$에서 $P(2, -1)$을 구하고 $y=(x-2)^2-1$의 $x$절편을 구한다.",
    "decisiveStep": "$(x-2)^2-1=(x-1)(x-3)=0$에서 $x$절편 $1, 3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$(x-2)a+(x^2-5-y)=0$에서 $P(2, -1)$을 구하고 $y=(x-2)^2-1$의 $x$절편을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "점 $P$의 좌표를 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $a$의 값에 관계없이 항상 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "a에 대해 내림차순 정리하여 항등식 계수 비교로 정점을 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax-2a-5$의 그래프는"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "점 $P$가 이 이차함수의 꼭짓점일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
    "rpmPrimaryRecordId": "H1-RPM-034",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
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
      "교점 개수"
    ],
    "content": "[서술형 3] 함수 $f(x)=\\begin{cases} x^2+2x & (x \\le -1) \\\\ -x^2+2x+3 & (x > -1) \\end{cases}$의 그래프와 직선 $y=mx+3m-1$이 서로 다른 세 점에서 만나도록 하는 상수 $m$의 값의 범위를 구하는 과정을 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$m < -8$ 또는 $\\dfrac{1}{2} < m < 8-2\\sqrt{11}$",
    "solution": "직선 $y=m(x+3)-1$은 $m$의 값에 관계없이 항상 점 $P(-3, -1)$을 지난다.\n(1) 직선이 왼쪽 포물선 $y=x^2+2x$ ($x \\le -1$)와 접할 때:\n$x^2+2x=mx+3m-1\\implies x^2+(2-m)x-(3m-1)=0$\n판별식 $D_1=(2-m)^2+4(3m-1)=m^2+8m=0\\implies m=0$ 또는 $m=-8$\n$m=-8$일 때 접점은 $x=-5\\le -1$이므로, $m<-8$일 때 왼쪽 포물선과 서로 다른 두 점에서 만나고 오른쪽 포물선과 한 점에서 만나 총 세 점에서 만난다.\n(2) 직선이 오른쪽 포물선 $y=-x^2+2x+3$ ($x > -1$)의 경계점 $(-1, 0)$을 지날 때:\n$0=-m+3m-1\\implies m=\\dfrac{1}{2}$\n(3) 직선이 오른쪽 포물선과 $x>-1$에서 접할 때:\n$-x^2+2x+3=mx+3m-1\\implies x^2+(m-2)x+3m-4=0$\n판별식 $D_2=(m-2)^2-4(3m-4)=m^2-16m+20=0\\implies m=8\\pm 2\\sqrt{11}$\n$m=8-2\\sqrt{11}$일 때 접점은 $x=\\dfrac{2-(8-2\\sqrt{11})}{2}=-3+\\sqrt{11}>-1$이다.\n따라서 $\\dfrac{1}{2} < m < 8-2\\sqrt{11}$일 때 오른쪽 포물선과 두 점, 왼쪽 포물선과 한 점에서 만나 총 세 점에서 만난다.\n그러므로 구하는 상수 $m$의 값의 범위는 $m < -8$ 또는 $\\dfrac{1}{2} < m < 8-2\\sqrt{11}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 이차함수와 정점 통과 직선의 교점 개수 서술형 문항이다."
    },
    "solutionPlan": null,
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 $x=-1$에서 불연속인 구간별 이차함수와 정점 $(-3, -1)$을 지나는 직선 $y=mx+3m-1$의 교점이 3개가 되는 기울기 $m$의 범위를 두 포물선 각각의 접선과 경계점 통과 기울기로 구하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "정점 $(-3, -1)$에서 왼쪽 포물선 접선($m=-8$), 오른쪽 경계점 $(-1, 0)$ 통과 기울기($m=\\frac{1}{2}$), 오른쪽 포물선 접선($m=8-2\\sqrt{11}$)을 구한다.",
    "decisiveStep": "왼쪽 2점+오른쪽 1점 구간 $m<-8$과 왼쪽 1점+오른쪽 2점 구간 $\\frac{1}{2}<m<8-2\\sqrt{11}$을 종합한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "정점 $(-3, -1)$에서 왼쪽 포물선 접선($m=-8$), 오른쪽 경계점 $(-1, 0)$ 통과 기울기($m=\\frac{1}{2}$), 오른쪽 포물선 접선($m=8-2\\sqrt{11}$)을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_EXACT_INTERSECTION_COUNT",
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_중간_고1_유사3_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "상수 $m$의 값의 범위를 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D_1=(2-m)^2+4(3m-1)=m^2+8m=0\\implies m=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $f(x)=\\begin{cases} x^2+2x & (x \\le -1) \\\\ -x^2+2x+3 & (x > -1) \\end{cases}$의 그래프와"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 세 점에서 만나도록 하는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-035",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  }
];
