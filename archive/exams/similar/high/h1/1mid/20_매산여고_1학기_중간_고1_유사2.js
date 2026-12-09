/* 2020학년도 매산여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "20_매산여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "20_매산여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "20_매산여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/20_매산여고_1학기_중간_고1_기출.js",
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
    "points": 3.8,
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
    "content": "다항식 $P(x)=3x^3-5x^2+ax+b$를 $x-2$로 나누었을 때의 몫이 $3x^2+x+5$이고 나머지가 $7$일 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [3.8점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$P(x)=(x-2)(3x^2+x+5)+7=3x^3-5x^2+3x-10+7=3x^3-5x^2+3x-3$이다.\n따라서 $a=3$, $b=-3$이므로 $a+b=3+(-3)=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 항등식 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수 비교로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 일차식으로 나눈 몫과 나머지가 주어졌을 때 나눗셈 항등식을 전개해 미정계수를 역산하는 문항이다.",
    "primaryMethod": "$P(x)=(x-2)(3x^2+x+5)+7$을 전개해 $x$의 계수와 상수항을 구한다.",
    "decisiveStep": "$3x^3-5x^2+3x-3$에서 $a=3$, $b=-3$을 구해 $a+b=0$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$P(x)=(x-2)(3x^2+x+5)+7$을 전개해 $x$의 계수와 상수항을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=3x^3-5x^2+ax+b$를 $x-2$로"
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
            "term": "항등식",
            "src": "solution",
            "quote": "$P(x)=(x-2)(3x^2+x+5)+7=3x^3-5x^2+3x-10+7=3x^3-5x^2+3x-3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식을 전개해 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $7$일 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
    "rpmPrimaryRecordId": "H1-RPM-005"
  },
  {
    "id": 2,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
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
    "content": "두 다항식 $f(x)$, $g(x)$를 $x+2$로 나누었을 때의 나머지가 각각 $3$, $-4$일 때, 다항식 $(2x+1)f(x)-g(x)$를 $x+2$로 나누었을 때의 나머지는? [3.6점]",
    "choices": [
      "$-13$",
      "$-9$",
      "$-7$",
      "$-5$",
      "$5$"
    ],
    "answer": "④",
    "solution": "나머지정리에 의해 $f(-2)=3$, $g(-2)=-4$이다.\n구하는 나머지는 $x=-2$를 대입한 값인 $(2(-2)+1)f(-2)-g(-2)=-3\\cdot 3-(-4)=-5$이다.",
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
    "difficultyReason": "두 다항식의 나머지 조건을 일차식 곱이 포함된 결합식에 적용해 나머지를 구하는 문항이다.",
    "primaryMethod": "$f(-2)=3$, $g(-2)=-4$를 $(2x+1)f(x)-g(x)$에 $x=-2$를 대입해 구한다.",
    "decisiveStep": "$(-3)\\cdot 3-(-4)=-9+4=-5$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(-2)=3$, $g(-2)=-4$를 $(2x+1)f(x)-g(x)$에 $x=-2$를 대입해 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $f(x)$, $g(x)$를 $x+2$로"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+2$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해 $f(-2)=3$, $g(-2)=-4$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "함숫값",
            "src": "solution",
            "quote": "구하는 나머지는 $x=-2$를 대입한 값인",
            "evidenceType": "IMPLIED",
            "justification": "결합 다항식에 x=-2를 대입해 나머지를 구함"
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
    "points": 3.4,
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
    "content": "다항식 $2x^3-x^2+x+7$을 다항식 $A$로 나누었더니 몫이 $2x+3$이고 나머지가 $x-2$이었다. 다항식 $A$에 대하여 $A(2)$의 값은? [3.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$2x^3-x^2+x+7=A(2x+3)+(x-2)$에서 $A(2x+3)=2x^3-x^2+9$이다.\n$2x^3-x^2+9$를 $2x+3$으로 나누면 $A=x^2-2x+3$이다.\n따라서 $A(2)=2^2-2\\cdot 2+3=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식과 다항식 나눗셈 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 이항과 직접 나눗셈으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식에서 나머지를 이항한 뒤 몫으로 나누어 제수 $A$를 구하고 함숫값을 계산하는 문항이다.",
    "primaryMethod": "$(2x^3-x^2+x+7)-(x-2)=2x^3-x^2+9$를 $2x+3$으로 나누어 $A$를 구한다.",
    "decisiveStep": "$A=x^2-2x+3$을 구해 $A(2)=4-4+3=3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$(2x^3-x^2+x+7)-(x-2)=2x^3-x^2+9$를 $2x+3$으로 나누어 $A$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3-x^2+x+7$을 다항식 $A$로"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$A(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$2x^3-x^2+x+7=A(2x+3)+(x-2)$에서",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식을 세워 나머지를 이항한 뒤 몫으로 나눔"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $x-2$이었다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
    "rpmPrimaryRecordId": "H1-RPM-006"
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
    "content": "$2x-y=3$을 만족시키는 모든 실수 $x$, $y$에 대하여 등식 $ax^2+by^2+cx-18=0$이 성립할 때, 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.3점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$y=2x-3$을 대입하면 $ax^2+b(2x-3)^2+cx-18=0$,\n즉 $(a+4b)x^2+(c-12b)x+(9b-18)=0$이 $x$에 대한 항등식이다.\n따라서 $9b-18=0 \\implies b=2$, $c-12b=0 \\implies c=24$, $a+4b=0 \\implies a=-8$이다.\n그러므로 $a+b+c=-8+2+24=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 항등식의 계수비교법 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "문자 소거와 계수 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 관계식을 만족하는 모든 실수에 대한 이차 항등식에서 한 문자를 소거해 계수를 구하는 문항이다.",
    "primaryMethod": "$y=2x-3$을 대입해 $x$에 대한 항등식으로 정리한 뒤 모든 계수를 $0$으로 둔다.",
    "decisiveStep": "$9b-18=0 \\implies b=2$, $c=12b=24$, $a=-4b=-8$에서 $a+b+c=18$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$y=2x-3$을 대입해 $x$에 대한 항등식으로 정리한 뒤 모든 계수를 $0$으로 둔다."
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
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "이 $x$에 대한 항등식이다.",
            "evidenceType": "NAMED"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "소거",
            "src": "solution",
            "quote": "$y=2x-3$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "관계식 y=2x-3을 대입해 y를 소거함"
          }
        ],
        "condition": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "따라서 $9b-18=0",
            "evidenceType": "IMPLIED",
            "justification": "모든 차수의 계수가 0임을 적용함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "rpmPrimaryRecordId": "H1-RPM-007"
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
      "사칙연산"
    ],
    "content": "$\\sqrt{-12}\\left(\\sqrt{3}+\\dfrac{1}{\\sqrt{-3}}\\right)+\\dfrac{5-\\sqrt{-25}}{1-\\sqrt{-4}}=a+bi$일 때, 두 실수 $a$, $b$에 대하여 $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$) [4.1점]",
    "choices": [
      "$68$",
      "$74$",
      "$80$",
      "$82$",
      "$85$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{-12}\\left(\\sqrt{3}+\\dfrac{1}{\\sqrt{3}i}\\right)=2\\sqrt{3}i\\left(\\sqrt{3}+\\dfrac{1}{\\sqrt{3}i}\\right)=6i+2=2+6i$이다.\n또한 $\\dfrac{5-\\sqrt{-25}}{1-\\sqrt{-4}}=\\dfrac{5-5i}{1-2i}=\\dfrac{5(1-i)(1+2i)}{1+4}=3+i$이다.\n두 식을 더하면 $(2+6i)+(3+i)=5+7i=a+bi$이므로 $a=5$, $b=7$이다.\n따라서 $a^2+b^2=5^2+7^2=74$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근과 복소수 사칙연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 변환과 실수화로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근이 포함된 복소수 식을 실수화하여 $a+bi$ 꼴로 정리하는 문항이다.",
    "primaryMethod": "$\\sqrt{-12}=2\\sqrt{3}i$, $\\sqrt{-25}=5i$, $\\sqrt{-4}=2i$로 바꾸어 전개 및 실수화한다.",
    "decisiveStep": "$(2+6i)+(3+i)=5+7i$에서 $a^2+b^2=25+49=74$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\sqrt{-12}=2\\sqrt{3}i$, $\\sqrt{-25}=5i$, $\\sqrt{-4}=2i$로 바꾸어 전개 및 실수화한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "=a+bi$일 때,",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 식의 결과를 복소수 a+bi로 나타냄"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$\\dfrac{5-\\sqrt{-25}}{1-\\sqrt{-4}}=\\dfrac{5-5i}{1-2i}=\\dfrac{5(1-i)(1+2i)}{1+4}=3+i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 분모를 실수화함"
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
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-023"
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
    "content": "삼각형 $ABC$의 세 변의 길이를 $a$, $b$, $c$라 하자. 등식 $a^3+a^2b+ab^2-c^3-c^2b-cb^2=0$이 성립할 때, 삼각형 $ABC$는 어떤 삼각형인가? [4.1점]",
    "choices": [
      "$a=c$인 이등변삼각형",
      "$a=b$인 이등변삼각형",
      "$b=c$인 이등변삼각형",
      "정삼각형",
      "빗변이 $c$인 직각삼각형"
    ],
    "answer": "①",
    "solution": "주어진 식을 정리하면 $(a^3-c^3)+b(a^2-c^2)+b^2(a-c)=0$,\n즉 $(a-c)(a^2+ac+c^2+ab+bc+b^2)=0$이다.\n$a, b, c>0$이므로 $a^2+ac+c^2+ab+bc+b^2>0$이고, 따라서 $a-c=0 \\implies a=c$인 이등변삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차 다항식 인수분해를 이용한 삼각형 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 묶기와 양수 조건 판별로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 세 변의 삼차 대칭 관계식을 인수분해해 이등변삼각형임을 판별하는 문항이다.",
    "primaryMethod": "$(a^3-c^3)+b(a^2-c^2)+b^2(a-c)=0$을 $(a-c)$로 묶어 인수분해한다.",
    "decisiveStep": "$(a-c)(a^2+ac+c^2+ab+bc+b^2)=0$에서 $a=c$인 이등변삼각형임을 판정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$(a^3-c^3)+b(a^2-c^2)+b^2(a-c)=0$을 $(a-c)$로 묶어 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $a^3+a^2b+ab^2-c^3-c^2b-cb^2=0$이 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "삼각형 $ABC$는 어떤 삼각형인가?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "즉 $(a-c)(a^2+ac+c^2+ab+bc+b^2)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "공통인수 (a-c)로 묶어 인수분해함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "즉 $(a-c)(a^2+ac+c^2+ab+bc+b^2)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차 인수가 양수이므로 a-c=0임을 판정함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-020"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "복소수 조건"
    ],
    "content": "실수 $x$, $y$에 대하여 $(3+i)x+(1-2i)y=10+8i$가 성립할 때, $\\dfrac{\\sqrt{y}}{\\sqrt{x}}+\\sqrt{x}\\sqrt{-y}$의 값은? (단, $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$2\\sqrt{2}-\\dfrac{\\sqrt{2}}{2}i$",
      "$-2\\sqrt{2}+\\dfrac{\\sqrt{2}}{2}i$",
      "$\\sqrt{2}+\\dfrac{\\sqrt{2}}{2}i$",
      "$2\\sqrt{2}+\\dfrac{\\sqrt{2}}{2}i$",
      "$2\\sqrt{2}+\\sqrt{2}i$"
    ],
    "answer": "④",
    "solution": "좌변을 정리하면 $(3x+y)+(x-2y)i=10+8i$이다.\n$x$, $y$가 실수이므로 $3x+y=10$, $x-2y=8$을 연립하면 $x=4$, $y=-2$이다.\n따라서 $\\dfrac{\\sqrt{-2}}{\\sqrt{4}}+\\sqrt{4}\\sqrt{2}=\\dfrac{\\sqrt{2}i}{2}+2\\sqrt{2}=2\\sqrt{2}+\\dfrac{\\sqrt{2}}{2}i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등과 음수의 제곱근 계산을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 풀이와 허수단위 변환으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 상등 조건으로 구한 두 실수의 부호에 맞추어 음수의 제곱근 식을 계산하는 문항이다.",
    "primaryMethod": "실수부분과 허수부분 비교로 $x=4$, $y=-2$를 구하고 $\\sqrt{-2}=\\sqrt{2}i$를 적용한다.",
    "decisiveStep": "$\\dfrac{\\sqrt{-2}}{\\sqrt{4}}+\\sqrt{4}\\sqrt{2}=\\dfrac{\\sqrt{2}}{2}i+2\\sqrt{2}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "실수부분과 허수부분 비교로 $x=4$, $y=-2$를 구하고 $\\sqrt{-2}=\\sqrt{2}i$를 적용한다."
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$(3+i)x+(1-2i)y=10+8i$가 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "=2\\sqrt{2}+\\dfrac{\\sqrt{2}}{2}i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 식의 값을 복소수로 구함"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$3x+y=10$, $x-2y=8$을 연립하면",
            "evidenceType": "IMPLIED",
            "justification": "실수부분과 허수부분을 비교해 연립방정식을 세움"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$, $y$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-026"
  },
  {
    "id": 8,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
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
      "근의 합·곱"
    ],
    "content": "이차방정식 $3x^2-(k+6)x+2k=0$의 두 근의 비가 $1:2$일 때, 모든 실수 $k$의 값의 합은? [3.8점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "두 근을 $\\alpha$, $2\\alpha$ ($\\alpha\\ne 0$)라 하면 근과 계수의 관계에 의해\n$\\alpha+2\\alpha=3\\alpha=\\dfrac{k+6}{3} \\implies k=9\\alpha-6$, $\\alpha\\cdot 2\\alpha=2\\alpha^2=\\dfrac{2k}{3} \\implies k=3\\alpha^2$이다.\n따라서 $3\\alpha^2=9\\alpha-6 \\implies \\alpha^2-3\\alpha+2=0 \\implies \\alpha=1$ 또는 $\\alpha=2$이다.\n$\\alpha=1$일 때 $k=3$, $\\alpha=2$일 때 $k=12$이므로 모든 실수 $k$의 값의 합은 $3+12=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 비와 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 설정과 이차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 비가 $1:2$일 때 근과 계수의 관계로 가능한 모든 실수 계수의 합을 구하는 문항이다.",
    "primaryMethod": "두 근을 $\\alpha$, $2\\alpha$로 놓고 합과 곱의 관계식에서 $\\alpha$에 대한 이차방정식을 푼다.",
    "decisiveStep": "$\\alpha^2-3\\alpha+2=0$에서 $\\alpha=1, 2$일 때 $k=3, 12$이므로 합은 $15$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "두 근을 $\\alpha$, $2\\alpha$로 놓고 합과 곱의 관계식에서 $\\alpha$에 대한 이차방정식을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $3x^2-(k+6)x+2k=0$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합은?"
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
            "term": "비",
            "src": "stem",
            "quote": "두 근의 비가 $1:2$일 때,"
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
    "points": 4.5,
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
    "content": "두 복소수 $z_1$, $z_2$와 그 켤레복소수 $\\overline{z_1}$, $\\overline{z_2}$에 대하여 다음 <보기> 중 항상 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [4.5점]\n<보기>\nㄱ. $z_1\\overline{z_1}=0$이면 $z_1=0$이다.\nㄴ. $z_1+\\overline{z_2}$가 실수이면 $z_1=z_2$이다.\nㄷ. $z_1-\\overline{z_1}=0$이면 $z_1$은 실수이다.\nㄹ. $z_1^2+z_2^2=0$이면 $z_1=0$, $z_2=0$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "$z_1=a+bi$ ($a, b$는 실수)라 하자.\nㄱ. $z_1\\overline{z_1}=a^2+b^2=0 \\implies a=b=0 \\implies z_1=0$ (참)\nㄴ. $z_1=1+i$, $z_2=2+i$이면 $z_1+\\overline{z_2}=3$으로 실수이지만 $z_1\\ne z_2$이다. (거짓)\nㄷ. $z_1-\\overline{z_1}=2bi=0 \\implies b=0$이므로 $z_1$은 실수이다. (참)\nㄹ. $z_1=1$, $z_2=i$이면 $z_1^2+z_2^2=1-1=0$이지만 $z_1\\ne 0$, $z_2\\ne 0$이다. (거짓)\n따라서 항상 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 켤레복소수 성질 합답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성질 증명과 반례 제시로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수와 켤레복소수에 관한 네 가지 명제의 참·거짓을 성질과 반례로 판별하는 문항이다.",
    "primaryMethod": "ㄱ과 ㄷ은 $z=a+bi$ 대입으로 증명하고, ㄴ과 ㄹ은 반례를 찾아 거짓임을 밝힌다.",
    "decisiveStep": "ㄱ, ㄷ은 참이고 ㄴ(예: $z_1=1+i, z_2=2+i$), ㄹ(예: $z_1=1, z_2=i$)은 거짓이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "ㄱ과 ㄷ은 $z=a+bi$ 대입으로 증명하고, ㄴ과 ㄹ은 반례를 찾아 거짓임을 밝힌다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "두 복소수 $z_1$, $z_2$와"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "항상 옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "그 켤레복소수 $\\overline{z_1}$, $\\overline{z_2}$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "이므로 $z_1$은 실수이다.",
            "evidenceType": "NAMED"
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
    "rpmPrimaryRecordId": "H1-RPM-024"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.6,
    "questionType": "객관식",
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
    "content": "$x$에 대한 이차방정식 $x^2+2(k-a)x+bk^2-4k+c=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 세 실수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "항상 중근을 가지므로 판별식 $\\dfrac{D}{4}=(k-a)^2-(bk^2-4k+c)=0$이다.\n정리하면 $(1-b)k^2+(-2a+4)k+(a^2-c)=0$이 $k$에 대한 항등식이다.\n따라서 $1-b=0 \\implies b=1$, $-2a+4=0 \\implies a=2$, $a^2-c=0 \\implies c=4$이다.\n그러므로 $a+b+c=2+1+4=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 조건과 항등식을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 전개와 항등식 계수 비교로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 $k$에 관계없이 항상 중근을 가질 조건을 판별식 항등식으로 풀어 세 실수를 구하는 문항이다.",
    "primaryMethod": "판별식 $D/4=0$을 $k$에 대한 내림차순 항등식으로 정리한다.",
    "decisiveStep": "$(1-b)k^2+(-2a+4)k+(a^2-c)=0$에서 $b=1, a=2, c=4$를 구해 $a+b+c=7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D/4=0$을 $k$에 대한 내림차순 항등식으로 정리한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2+2(k-a)x+bk^2-4k+c=0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k-a)^2-(bk^2-4k+c)=0$이다.",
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
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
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
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2-4x+9$의 그래프가 직선 $y=-2x+k$보다 항상 위쪽에 있도록 하는 자연수 $k$의 최댓값은? [4.2점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "모든 실수 $x$에 대하여 $x^2-4x+9>-2x+k$, 즉 $x^2-2x+9-k>0$이 성립해야 한다.\n판별식 $\\dfrac{D}{4}=(-1)^2-(9-k)=k-8<0 \\implies k<8$이다.\n따라서 자연수 $k$의 최댓값은 $7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 위치관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 직선보다 항상 위쪽에 있을 조건을 판별식 $D<0$으로 풀어 자연수 최댓값을 구하는 문항이다.",
    "primaryMethod": "모든 실수 $x$에 대해 $x^2-4x+9>-2x+k$가 성립하도록 판별식 $D/4<0$을 푼다.",
    "decisiveStep": "$x^2-2x+9-k>0$에서 $1-(9-k)=k-8<0 \\implies k<8$이므로 최대 자연수는 $7$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "모든 실수 $x$에 대해 $x^2-4x+9>-2x+k$가 성립하도록 판별식 $D/4<0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+9$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "자연수 $k$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-1)^2-(9-k)=k-8<0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $k$의 최댓값은?"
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
    "rpmPrimaryRecordId": "H1-RPM-035"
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
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "이차방정식 $3x^2-ax+5b=0$이 중근을 가질 때, $a$의 값이 최소가 되게 하는 자연수 $b$와 그때의 $a$에 대하여 $a+b$의 값은? (단, $a$, $b$는 자연수이다.) [4.1점]",
    "choices": [
      "$45$",
      "$40$",
      "$35$",
      "$30$",
      "$25$"
    ],
    "answer": "①",
    "solution": "중근을 가지므로 판별식 $D=a^2-60b=0 \\implies a^2=2^2\\cdot 3\\cdot 5\\cdot b$이다.\n$a$, $b$가 자연수이므로 $a^2$이 제곱수가 되려면 $b$는 $15\\times(\\text{자연수})^2$ 꼴이어야 한다.\n$a$가 최소가 되려면 $b=15$이고, 이때 $a^2=2^2\\cdot 15^2 \\implies a=30$이다.\n따라서 $a+b=30+15=45$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 소인수분해 자연수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱수 조건 판별로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건 판별식과 자연수 조건을 결합해 소인수분해로 최소 자연수를 결정하는 문항이다.",
    "primaryMethod": "판별식 $a^2=60b=2^2\\cdot 3\\cdot 5\\cdot b$에서 $a$가 최소가 되는 자연수 $b$를 구한다.",
    "decisiveStep": "$b=15$, $a=30$이 최소이므로 $a+b=45$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $a^2=60b=2^2\\cdot 3\\cdot 5\\cdot b$에서 $a$가 최소가 되는 자연수 $b$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $3x^2-ax+5b=0$이"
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
            "quote": "판별식 $D=a^2-60b=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $b$와"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 13,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "이차방정식 $x^2-2x-4=0$의 두 실근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{3\\alpha}{\\alpha^2-4\\alpha-2}+\\dfrac{3\\beta}{\\beta^2-4\\beta-2}$의 값은? [4.5점]",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "$\\alpha^2-2\\alpha-4=0$에서 $\\alpha^2=2\\alpha+4$이므로 $\\alpha^2-4\\alpha-2=-2\\alpha+2=-2(\\alpha-1)$이다.\n마찬가지로 $\\beta^2-4\\beta-2=-2(\\beta-1)$이다.\n근과 계수의 관계에서 $\\alpha+\\beta=2$, $\\alpha\\beta=-4$이므로\n$\\dfrac{3\\alpha}{-2(\\alpha-1)}+\\dfrac{3\\beta}{-2(\\beta-1)}=-\\dfrac{3}{2}\\cdot\\dfrac{\\alpha(\\beta-1)+\\beta(\\alpha-1)}{(\\alpha-1)(\\beta-1)}=-\\dfrac{3}{2}\\cdot\\dfrac{2\\alpha\\beta-(\\alpha+\\beta)}{\\alpha\\beta-(\\alpha+\\beta)+1}$\n$=-\\dfrac{3}{2}\\cdot\\dfrac{-8-2}{-4-2+1}=-\\dfrac{3}{2}\\cdot 2=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "차수 내림과 근과 계수의 관계 분수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 축소와 통분으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 근의 대입으로 분모 차수를 낮춘 뒤 근과 계수의 관계로 대칭 분수식의 합을 계산하는 문항이다.",
    "primaryMethod": "$\\alpha^2=2\\alpha+4$를 분모에 대입해 $-2(\\alpha-1)$로 줄인 뒤 통분한다.",
    "decisiveStep": "$-\\dfrac{3}{2}\\cdot\\dfrac{2\\alpha\\beta-(\\alpha+\\beta)}{\\alpha\\beta-(\\alpha+\\beta)+1}=-\\dfrac{3}{2}\\cdot\\dfrac{-10}{-5}=-3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha^2=2\\alpha+4$를 분모에 대입해 $-2(\\alpha-1)$로 줄인 뒤 통분한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2x-4=0$의 두 실근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{3\\alpha}{\\alpha^2-4\\alpha-2}+\\dfrac{3\\beta}{\\beta^2-4\\beta-2}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $\\alpha+\\beta=2$, $\\alpha\\beta=-4$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$\\alpha^2-4\\alpha-2=-2\\alpha+2=-2(\\alpha-1)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "방정식을 이용해 분모의 이차식을 일차식으로 차수 내림함"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "조건식 활용"
    ],
    "content": "두 직각변의 길이가 $16,8$인 직각삼각형이 있다. 직각 꼭짓점을 공유하고 두 변이 각각 두 직각변에 놓이며 맞은편 꼭짓점이 빗변 위에 있는 직사각형을 만든다. 이 직사각형의 넓이가 최대일 때 둘레의 길이는? [4.3점]",
    "choices": [
      "$20$",
      "$24$",
      "$28$",
      "$32$",
      "$36$"
    ],
    "answer": "②",
    "solution": "밑변의 길이가 $16$, 높이가 $8$인 직각삼각형에서 밑변 위에 놓인 직사각형의 가로 길이를 $x$, 높이를 $y$ ($0<x<16$, $0<y<8$)라 하자.\n직사각형 위쪽에 남은 직각삼각형의 가로는 $x$, 높이는 $8-y$이다. 원래 삼각형과의 닮음에 의해 $\\dfrac{x}{16}=\\dfrac{8-y}{8} \\implies y=8-\\dfrac{1}{2}x$이다.\n직사각형의 넓이 $S$는 $S=xy=x\\left(8-\\dfrac{1}{2}x\\right)=-\\dfrac{1}{2}(x-8)^2+32$이다.\n따라서 $x=8$일 때 넓이가 최대이고, 이때 $y=4$이므로 둘레의 길이는 $2(8+4)=24$이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 닮음과 이차함수 최댓값으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에 내접하는 직사각형의 넓이가 최대일 때의 가로와 세로 길이를 구해 둘레를 계산하는 문항이다.",
    "primaryMethod": "닮음비로 가로 $x$와 세로 $y$의 관계식 $y=8-\\dfrac{1}{2}x$를 세워 넓이 이차함수의 최댓값 위치를 찾는다.",
    "decisiveStep": "$S=-\\dfrac{1}{2}(x-8)^2+32$에서 $x=8$, $y=4$일 때 최대이므로 둘레는 $2(8+4)=24$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "닮음비로 가로 $x$와 세로 $y$의 관계식 $y=8-\\dfrac{1}{2}x$를 세워 넓이 이차함수의 최댓값 위치를 찾는다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $ABC$에 내접하는"
          }
        ],
        "goal": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "이 직사각형의 둘레의 길이는?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-\\dfrac{1}{2}(x-8)^2+32$이다.",
            "evidenceType": "IMPLIED",
            "justification": "넓이를 x에 대한 이차함수로 나타내 완전제곱식으로 변형함"
          }
        ],
        "condition": [
          {
            "term": "비",
            "src": "solution",
            "quote": "삼각형의 닮음에 의해",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.9,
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
      "x축과의 교점"
    ],
    "content": "이차함수 $y=x^2-5x+2a-1$의 그래프가 $x$축과 만나도록 하는 자연수 $a$의 개수는? [3.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-5x+2a-1=0$이 실근을 가져야 하므로\n판별식 $D=(-5)^2-4(2a-1)=29-8a\\ge 0 \\implies a\\le\\dfrac{29}{8}$이다.\n따라서 자연수 $a$는 $1, 2, 3$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 $x$축의 교점 조건 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프가 $x$축과 만날 조건을 판별식 $D\\ge 0$으로 풀어 자연수 개수를 세는 문항이다.",
    "primaryMethod": "판별식 $D=(-5)^2-4(2a-1)\\ge 0$을 푼다.",
    "decisiveStep": "$29-8a\\ge 0 \\implies a\\le\\dfrac{29}{8}$이므로 자연수 $a$는 $1, 2, 3$의 $3$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "판별식 $D=(-5)^2-4(2a-1)\\ge 0$을 푼다."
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
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-5x+2a-1$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $a$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(-5)^2-4(2a-1)=29-8a\\ge 0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "이 실근을 가져야 하므로",
            "evidenceType": "NAMED"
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
    "rpmPrimaryRecordId": "H1-RPM-033"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.1,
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
      "교점 개수"
    ],
    "content": "이차함수 $y=2x^2+mx-3$의 그래프와 직선 $y=x+n$의 두 교점의 $x$좌표가 각각 $-2$, $1$일 때, 두 실수 $m$, $n$에 대하여 $m+n$의 값은? [4.1점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$2x^2+mx-3=x+n$에서 $2x^2+(m-1)x-3-n=0$의 두 근이 $-2$, $1$이다.\n근과 계수의 관계에 의해\n$-2+1=-\\dfrac{m-1}{2} \\implies m=3$, $(-2)\\cdot 1=\\dfrac{-3-n}{2} \\implies n=1$이다.\n따라서 $m+n=3+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 교점 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 두 교점의 $x$좌표를 연립이차방정식의 두 근으로 두고 계수를 구하는 문항이다.",
    "primaryMethod": "$2x^2+(m-1)x-3-n=0$의 두 근이 $-2$, $1$임을 이용해 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$-\\dfrac{m-1}{2}=-1 \\implies m=3$, $\\dfrac{-3-n}{2}=-2 \\implies n=1$이므로 $m+n=4$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$2x^2+(m-1)x-3-n=0$의 두 근이 $-2$, $1$임을 이용해 근과 계수의 관계를 쓴다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2+mx-3$의 그래프와 직선 $y=x+n$의"
          }
        ],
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
            "quote": "근과 계수의 관계에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 교점의 $x$좌표가 각각 $-2$, $1$일 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-035"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "$-1\\le x\\le 4$일 때, 이차함수 $y=x^2-2x+a$의 최솟값은 $3$이다. 이 범위에서 이 이차함수의 최댓값은? (단, $a$는 실수이다.) [4.3점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$y=(x-1)^2+a-1$이고 대칭축 $x=1$이 구간 $-1\\le x\\le 4$에 포함된다.\n따라서 $x=1$일 때 최솟값 $a-1=3 \\implies a=4$이다.\n축에서 가장 먼 경계는 $x=4$이므로 최댓값은 $(4-1)^2+4-1=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수의 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 정리와 경계 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한 구간에서 아래로 볼록한 이차함수의 최솟값으로 상수를 정한 뒤 최댓값을 구하는 문항이다.",
    "primaryMethod": "$y=(x-1)^2+a-1$에서 $x=1$일 때 최솟값 $3$으로 $a=4$를 구하고 $x=4$에서 최댓값을 구한다.",
    "decisiveStep": "$a-1=3 \\implies a=4$이고 $x=4$일 때 최댓값 $(4-1)^2+3=12$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=(x-1)^2+a-1$에서 $x=1$일 때 최솟값 $3$으로 $a=4$를 구하고 $x=4$에서 최댓값을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+a$의"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이 이차함수의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=(x-1)^2+a-1$이고",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점과 양 끝점을 비교함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값은 $3$이다."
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
    "rpmPrimaryRecordId": "H1-RPM-037"
  },
  {
    "id": 18,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "서술형",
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
    "content": "다항식 $P(x)$를 $x-2$로 나누었을 때의 나머지가 $7$이고, $x+3$으로 나누었을 때의 나머지가 $-8$이다. $P(x)$를 $(x-2)(x+3)$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(1)$의 값을 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$R(x)=ax+b$라 하면 나머지정리에 의해 $P(2)=R(2)=2a+b=7$, $P(-3)=R(-3)=-3a+b=-8$이다.\n두 식을 빼면 $5a=15 \\implies a=3$, $b=1$이므로 $R(x)=3x+1$이다.\n따라서 $R(1)=3\\cdot 1+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 나눗셈의 나머지정리 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식으로 나눈 나머지로 이차식 나눗셈의 나머지 $R(x)$를 구해 함숫값 $R(1)$을 계산하는 서술형 문항이다.",
    "primaryMethod": "$R(x)=ax+b$로 놓고 $R(2)=7$, $R(-3)=-8$을 연립한다.",
    "decisiveStep": "$a=3$, $b=1$을 구해 $R(1)=3+1=4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$R(x)=ax+b$로 놓고 $R(2)=7$, $R(-3)=-8$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q18",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-2$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(1)$의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해 $P(2)=R(2)=2a+b=7$,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때,"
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
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "어느 직육면체의 모든 모서리의 길이의 합이 $40$이고 겉넓이가 $52$일 때, 이 직육면체의 대각선의 길이를 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$4\\sqrt{3}$",
    "solution": "직육면체의 가로, 세로, 높이를 $a$, $b$, $c$라 하면\n$4(a+b+c)=40 \\implies a+b+c=10$이고, 겉넓이가 $52$이므로 $2(ab+bc+ca)=52$이다.\n$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=10^2-52=48$이다.\n따라서 직육면체의 대각선의 길이는 $\\sqrt{a^2+b^2+c^2}=\\sqrt{48}=4\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형을 이용한 직육면체 대각선 길이 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼변수 제곱합 공식으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 모서리 합과 겉넓이 조건에 곱셈공식 변형을 적용해 대각선의 길이를 구하는 서술형 문항이다.",
    "primaryMethod": "$a+b+c=10$, $2(ab+bc+ca)=52$를 $(a+b+c)^2-2(ab+bc+ca)$에 대입한다.",
    "decisiveStep": "$a^2+b^2+c^2=100-52=48$에서 대각선의 길이 $\\sqrt{48}=4\\sqrt{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$a+b+c=10$, $2(ab+bc+ca)=52$를 $(a+b+c)^2-2(ab+bc+ca)$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 모서리의 길이의 합이 $40$이고"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "solution",
            "quote": "$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=10^2-52=48$이다.",
            "evidenceType": "IMPLIED",
            "justification": "대각선 길이의 제곱인 세 변 제곱합을 구함"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=10^2-52=48$이다.",
            "evidenceType": "IMPLIED",
            "justification": "삼변수 합의 제곱 공식을 변형해 적용함"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "겉넓이가 $52$일 때,",
            "evidenceType": "IMPLIED",
            "justification": "직육면체 겉넓이 관계식을 세움"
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
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "stack",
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
    "content": "허수 $z$에 대하여 $z+\\dfrac{9}{z}$가 실수일 때, $z+\\dfrac{9}{z}+(z-1)(\\overline{z}-1)$의 값을 구하고 그 과정을 서술하시오. (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [7점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$z+\\dfrac{9}{z}$가 실수이므로 그 켤레복소수와 같다.\n$z+\\dfrac{9}{z}=\\overline{z}+\\dfrac{9}{\\overline{z}} \\implies (z-\\overline{z})\\left(1-\\dfrac{9}{z\\overline{z}}\\right)=0$이다.\n$z$가 허수이므로 $z-\\overline{z}\\ne 0$이고, 따라서 $z\\overline{z}=9$이다.\n즉, $\\dfrac{9}{z}=\\overline{z}$이므로\n$z+\\dfrac{9}{z}+(z-1)(\\overline{z}-1)=(z+\\overline{z})+\\{z\\overline{z}-(z+\\overline{z})+1\\}=z\\overline{z}+1=9+1=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 성질을 이용한 복소수 대칭식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수 조건 변형과 켤레복소수 대입으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수 $z$에 대해 $z+\\dfrac{9}{z}$가 실수인 조건으로부터 $z\\overline{z}=9$를 유도하고 대칭식의 값을 구하는 서술형 문항이다.",
    "primaryMethod": "$z+\\dfrac{9}{z}=\\overline{z}+\\dfrac{9}{\\overline{z}}$를 정리해 $z\\overline{z}=9$를 구하고 식에 대입한다.",
    "decisiveStep": "$z+\\overline{z}$가 서로 소거되어 $z\\overline{z}+1=9+1=10$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z+\\dfrac{9}{z}=\\overline{z}+\\dfrac{9}{\\overline{z}}$를 정리해 $z\\overline{z}=9$를 구하고 식에 대입한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "허수 $z$에 대하여 $z+\\dfrac{9}{z}$가 실수일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$z+\\dfrac{9}{z}+(z-1)(\\overline{z}-1)$의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "이므로 그 켤레복소수와 같다.",
            "evidenceType": "IMPLIED",
            "justification": "실수의 켤레복소수는 자기 자신과 같음을 적용함"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "$z\\overline{z}=9$이다.",
            "evidenceType": "IMPLIED",
            "justification": "허수 조건으로 z와 켤레복소수의 곱이 9임을 도출함"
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
    "rpmPrimaryRecordId": "H1-RPM-024"
  },
  {
    "id": 21,
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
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
      "미정계수 결정"
    ],
    "content": "$a$, $b$가 정수이고 $n$이 $100$ 이하의 자연수일 때, 다항식 $x^3-(ab+9)x+n$ 중에서 $(x-3)(x+a)(x-b)$의 꼴로 인수분해되는 서로 다른 다항식의 개수를 구하고 그 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$(x-3)(x+a)(x-b)=(x-3)\\{x^2+(a-b)x-ab\\}=x^3+(a-b-3)x^2-\\{ab+3(a-b)\\}x+3ab$이다.\n$x^2$의 계수가 $0$이므로 $a-b-3=0 \\implies a=b+3$이다.\n(이때 $x$의 계수는 $-\\{ab+9\\}$로 일치한다.)\n상수항은 $n=3ab=3b(b+3)$이고 $1\\le 3b(b+3)\\le 100$이므로 $1\\le b(b+3)\\le 33$이다.\n정수 $b$에 대하여 $b=1, 2, 3, 4$일 때 $n$은 각각 $12, 30, 54, 84$이고,\n$b=-4, -5, -6, -7$일 때도 $(a, b)=(-1,-4), (-2,-5), (-3,-6), (-4,-7)$로 $ab$와 $n$이 동일하게 $12, 30, 54, 84$가 된다.\n따라서 조건을 만족시키는 서로 다른 다항식의 개수는 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 계수비교와 부정방정식 개수 카운팅 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 계수 비교와 중복 제거 카운팅으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 인수분해 항등식에서 $x^2$ 계수가 $0$인 조건을 이용해 $100$ 이하 자연수 $n$에 대응하는 서로 다른 다항식 개수를 세는 서술형 문항이다.",
    "primaryMethod": "$(x-3)(x+a)(x-b)$를 전개해 $a=b+3$, $n=3b(b+3)$을 얻고 $1\\le 3b(b+3)\\le 100$인 서로 다른 $n$을 센다.",
    "decisiveStep": "$b=1, 2, 3, 4$ (및 대칭 쌍 $b=-4, -5, -6, -7$)에 대해 서로 다른 다항식은 $n=12, 30, 54, 84$의 $4$개이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$(x-3)(x+a)(x-b)$를 전개해 $a=b+3$, $n=3b(b+3)$을 얻고 $1\\le 3b(b+3)\\le 100$인 서로 다른 $n$을 센다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3-(ab+9)x+n$ 중에서"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "서로 다른 다항식의 개수를 구하고"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$x^2$의 계수가 $0$이므로 $a-b-3=0",
            "evidenceType": "IMPLIED",
            "justification": "전개식의 x^2 계수와 상수항을 비교해 n=3b(b+3)을 유도함"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "$a$, $b$가 정수이고"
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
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
      "조건식 활용"
    ],
    "content": "폭이 $16\\text{ cm}$인 철판의 양 가장자리에서 같은 폭을 각각 위로 직각으로 접어 윗면이 열린 직사각형 단면의 물받이를 만들려고 한다. 단면의 넓이가 최대가 되도록 할 때의 물받이의 높이와 그때의 단면의 넓이를 각각 구하고, 그 과정을 서술하시오. (단, 철판의 두께는 생각하지 않는다.) [6점]",
    "choices": [],
    "answer": "높이 $4\\text{ cm}$, 넓이 $32\\text{ cm}^2$",
    "solution": "물받이의 높이를 $x\\text{ cm}$ ($0<x<8$)라 하면 밑면의 길이는 $(16-2x)\\text{ cm}$이다.\n단면의 넓이 $S$는 $S=x(16-2x)=-2x^2+16x=-2(x-4)^2+32$이다.\n$0<x<8$에서 $x=4$일 때 단면의 넓이가 최대이므로\n물받이의 높이는 $4\\text{ cm}$, 그때의 단면의 넓이는 $32\\text{ cm}^2$이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 완전제곱식 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 철판의 양쪽을 직각으로 접어 만든 물받이 단면 넓이의 최댓값과 그때의 높이를 구하는 서술형 문항이다.",
    "primaryMethod": "높이를 $x\\text{ cm}$ ($0<x<8$)로 두어 단면의 넓이 $S=x(16-2x)$를 완전제곱식으로 정리한다.",
    "decisiveStep": "$S=-2(x-4)^2+32$에서 높이 $4\\text{ cm}$, 최대 넓이 $32\\text{ cm}^2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "높이를 $x\\text{ cm}$ ($0<x<8$)로 두어 단면의 넓이 $S=x(16-2x)$를 완전제곱식으로 정리한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "20_매산여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "단면이 직사각형 모양인 물받이를 만들려고 한다."
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "단면의 넓이가 최대가 되도록 할 때의"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-2(x-4)^2+32$이다.",
            "evidenceType": "IMPLIED",
            "justification": "단면 넓이를 완전제곱식으로 변형해 최댓값 위치를 구함"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "그때의 단면의 넓이를 각각 구하고,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038"
  }
];
