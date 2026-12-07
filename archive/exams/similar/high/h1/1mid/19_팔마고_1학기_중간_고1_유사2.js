/* 2019학년도 팔마고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "19_팔마고_1학기_중간_고1_유사2";
window.examDisplayTitle = "19_팔마고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "19_팔마고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/2019/19_팔마고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": null,
    "category": "다항식의 연산",
    "tags": [
      "객관식",
      "다항식"
    ],
    "content": "세 다항식 $A=x^3+2x^2-x+3$, $B=2x^2-3x+1$, $C=x^3-x^2+4x-2$에 대하여 다항식 $(A+2B)-(3B-C)$에서 $x^2$의 계수와 $x$의 계수의 합을 구하면? [3.8점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "주어진 식을 먼저 간단히 정리하면\n$$(A+2B)-(3B-C)=A-B+C$$\n이다.\n$A, B, C$를 대입하면\n$$A-B+C=(x^3+2x^2-x+3)-(2x^2-3x+1)+(x^3-x^2+4x-2)=2x^3-x^2+6x$$\n이므로 $x^2$의 계수는 $-1$, $x$의 계수는 $6$이다.\n따라서 구하는 합은 $-1+6=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈을 정리해 계수의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 식을 $A-B+C$로 정리한 뒤 $x^2$과 $x$의 계수의 합을 구하게 한 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$(A+2B)-(3B-C)$를 $A-B+C$로 간소화한 뒤 $x^2$과 $x$의 계수의 합을 구한다.",
    "decisiveStep": "괄호를 먼저 정리해 $A-B+C=2x^3-x^2+6x$를 얻어 두 계수를 더한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "차수·계수 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-001(DIRECT_ACTIVE): 다항식 식 정리 후 계수의 합 계산"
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
            "quote": "$x^2$의 계수와 $x$의 계수의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "사칙연산",
            "src": "solution",
            "quote": "주어진 식을 먼저 간단히 정리하면",
            "evidenceType": "IMPLIED",
            "justification": "다항식의 덧셈과 뺄셈으로 동류항을 정리함"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": null,
    "category": "곱셈 공식",
    "tags": [
      "객관식",
      "다항식",
      "곱셈공식"
    ],
    "content": "실수 $x$에 대하여 $(x-2)(x+2)(x^2+4)(x^4+16)=644$가 성립할 때, $x^4$의 값을 구하면? [3.9점]",
    "choices": [
      "$18$",
      "$20$",
      "$24$",
      "$25$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "합차 공식을 차례로 적용하면\n$$(x-2)(x+2)(x^2+4)(x^4+16)=(x^2-4)(x^2+4)(x^4+16)=(x^4-16)(x^4+16)=x^8-256$$\n이다.\n$x^8-256=644$이므로 $x^8=900$이다.\n$x$는 실수이므로 $x^4>0$이고, 따라서 $x^4=30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식을 연속 적용해 $x^4$의 값을 역으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연쇄 합차 공식 전개와 제곱근 판정만으로 이루어진 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^4$이 주어진 식의 값을 묻던 구조를 역전시켜 전개 결과로부터 $x^4$을 역산하게 한 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "합차 공식을 세 번 연속 적용해 $x^8-256=644$를 얻고 $x^4>0$ 조건으로 $x^4=30$을 구한다.",
    "decisiveStep": "연쇄 합차 공식으로 $x^8=900$을 구한 뒤 실수 $x$에 대해 $x^4>0$임을 이용한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 합차 공식 역방향 $x^4$ 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$x^4$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "합차 공식을 차례로 적용하면",
            "evidenceType": "EXPLICIT",
            "justification": "합차 공식을 연속 적용해 x^8-256으로 축약함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "stem",
            "quote": "$(x-2)(x+2)(x^2+4)(x^4+16)=644$"
          }
        ]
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
    "conceptClusterKey": null,
    "category": "인수분해",
    "tags": [
      "객관식",
      "인수분해"
    ],
    "content": "$\\dfrac{31^3+19^3}{31^2-31\\times 19+19^2}-\\dfrac{31^3-19^3}{31^2+31\\times 19+19^2}$의 값을 구하면? [4점]",
    "choices": [
      "$24$",
      "$38$",
      "$50$",
      "$62$",
      "$76$"
    ],
    "answer": "②",
    "solution": "세제곱의 합과 차 공식 $a^3+b^3=(a+b)(a^2-ab+b^2)$, $a^3-b^3=(a-b)(a^2+ab+b^2)$을 각각 적용하면\n$$\\frac{31^3+19^3}{31^2-31\\times 19+19^2}=31+19=50$$\n$$\\frac{31^3-19^3}{31^2+31\\times 19+19^2}=31-19=12$$\n이다.\n따라서 구하는 값은 $50-12=38$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 합과 차 인수분해 공식을 이용한 수의 계산 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 약분 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 차 공식 단일 분수 계산을 합·차 두 분수의 차 계산으로 확장한 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "세제곱 합·차 인수분해 공식으로 두 분수식을 각각 약분하여 $50-12=38$을 계산한다.",
    "decisiveStep": "두 항을 각각 $31+19$와 $31-19$로 약분한 뒤 차를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-018(DIRECT_ACTIVE): 세제곱 합·차 공식 결합 수 계산"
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
            "quote": "구하는 값은 $50-12=38$이다."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "세제곱의 합과 차 공식 $a^3+b^3=(a+b)(a^2-ab+b^2)$, $a^3-b^3=(a-b)(a^2+ab+b^2)$을 각각 적용하면",
            "evidenceType": "IMPLIED",
            "justification": "a^3+b^3과 a^3-b^3 인수분해 공식으로 분모를 약분함"
          }
        ],
        "given": [
          {
            "term": "곱셈공식",
            "src": "stem",
            "quote": "$\\dfrac{31^3+19^3}{31^2-31\\times 19+19^2}-\\dfrac{31^3-19^3}{31^2+31\\times 19+19^2}$"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 $z+\\overline{z}=0$을 만족시키는 것만을 <보기>에서 있는 대로 고른 것은? [4.1점]\n<보기>\nㄱ. $-4i$   ㄴ. $(1+i)^2$   ㄷ. $0$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$z=a+bi$ ($a, b$는 실수)라 하면 $\\overline{z}=a-bi$이므로\n$$z+\\overline{z}=2a=0 \\implies a=0$$\n즉, $z$의 실수부분이 $0$이어야 한다.\nㄱ. $-4i$는 실수부분이 $0$이므로 성립한다.\nㄴ. $(1+i)^2=1+2i+i^2=2i$이므로 실수부분이 $0$이어서 성립한다.\nㄷ. $0$은 $0+0i$로 실수부분이 $0$이므로 성립한다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "<보기>가 발문에 텍스트로 포함되어 켤레복소수 조건을 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분이 0인지 판별하는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=\\overline{z}$ 조건을 $z+\\overline{z}=0$으로 바꾸고 $(1+i)^2$과 $0$ 경계를 포함해 판별하게 한 문항이다.",
    "level": "하",
    "primaryMethod": "$z+\\overline{z}=0$이 실수부분이 $0$임과 동치임을 이용해 순허수와 $0$을 모두 고른다.",
    "decisiveStep": "$z=a+bi$에서 $2a=0$임을 확인하고 $0$도 실수부분이 $0$임을 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-024(DIRECT_ACTIVE): z+bar(z)=0 조건 만족 복소수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수 $\\overline{z}$에 대하여 $z+\\overline{z}=0$을 만족시키는 것만을"
          }
        ],
        "method": [
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "$z$의 실수부분이 $0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "z+bar(z)=2a=0에서 실수부분 a=0 조건 도출"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$와"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": null,
    "category": "이차방정식의 판별식",
    "tags": [
      "객관식",
      "이차방정식",
      "판별식"
    ],
    "content": "이차방정식 $x^2-2(k-1)x+k^2-3=0$이 서로 다른 두 허근을 갖도록 하는 정수 $k$의 최솟값을 구하면? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "이차방정식이 서로 다른 두 허근을 가지려면 판별식 $D<0$이어야 한다.\n$$\\frac{D}{4}=(k-1)^2-(k^2-3)=k^2-2k+1-k^2+3=-2k+4<0$$\n따라서 $k>2$이므로 이를 만족시키는 정수 $k$의 최솟값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식 부등식으로 정수 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산과 일차부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개 방정식 중 허근을 고르는 문항을 미정계수 $k$가 포함된 판별식 부등식 최솟값 문항으로 발전시켰다.",
    "level": "중하",
    "primaryMethod": "서로 다른 두 허근 조건 $\\frac{D}{4}<0$을 세워 $k>2$에서 정수 $k$의 최솟값 $3$을 구한다.",
    "decisiveStep": "짝수 판별식 $\\frac{D}{4}=-2k+4<0$에서 $k>2$를 얻고 등호 미포함에 유의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 판별식",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 허근 조건 D<0을 만족하는 최소 정수 k 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 최솟값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "서로 다른 두 허근 조건 D/4<0 적용"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k-1)x+k^2-3=0$이"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 두 허근을 갖도록"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": null,
    "category": "근과 계수의 관계",
    "tags": [
      "객관식",
      "이차방정식",
      "근과계수의관계"
    ],
    "content": "이차방정식 $x^2-3x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값을 구하면? [4.2점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=3$이다.\n따라서\n$$\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}=\\frac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\frac{3^2-2\\cdot 3}{3}=\\frac{3}{3}=1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계를 이용해 대칭식의 값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 곱셈공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 역수 합 $\\frac{1}{\\alpha}+\\frac{1}{\\beta}$를 $\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}$로 변형해 곱셈공식 변형을 결합했다.",
    "level": "중하",
    "primaryMethod": "통분 후 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$로 변형해 근과 계수의 관계를 대입한다.",
    "decisiveStep": "근의 합 $3$과 곱 $3$을 $\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}$에 대입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_BINDING_GAP): 근과 계수의 관계를 이용한 분수 대칭식 계산"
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
            "quote": "\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}=\\frac{\\alpha^2+\\beta^2}{\\alpha\\beta}"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=3$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "근과 계수의 관계로 합과 곱을 구함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "이차함수와 이차방정식",
    "tags": [
      "객관식",
      "이차함수",
      "이차방정식"
    ],
    "content": "이차함수 $y=x^2-4x+k$의 그래프가 $x$축과 서로 다른 두 점 $A$, $B$에서 만날 때, $\\overline{AB}=6$이 되도록 하는 상수 $k$의 값을 구하면? [4.2점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$3$",
      "$5$"
    ],
    "answer": "①",
    "solution": "두 교점의 $x$좌표를 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)라 하면 $\\alpha$, $\\beta$는 이차방정식 $x^2-4x+k=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=k$이다.\n$\\overline{AB}=\\beta-\\alpha=6$이므로 양변을 제곱하면\n$$(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=16-4k=36$$\n따라서 $-4k=20$이므로 $k=-5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 그래프와 x축의 두 교점 사이 거리로부터 상수 k를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 차 제곱 공식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 좌표 $a, a+3$에서 $a+k$를 묻던 형태를 선분 길이 $\\overline{AB}=6$ 조건에서 $k$를 역산하도록 바꾸었다.",
    "level": "중하",
    "primaryMethod": "$\\overline{AB}=\\beta-\\alpha=6$을 $(\\alpha+\\beta)^2-4\\alpha\\beta=36$으로 바꾸어 $k$를 구한다.",
    "decisiveStep": "두 교점의 거리 $6$을 제곱해 $16-4k=36$을 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 x축",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): x축 교점 사이 거리 조건으로 상수 k 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "두 교점의 $x$좌표를 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)라 하면"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=k$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "근과 계수의 관계와 두 근의 차 제곱을 이용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+k$의 그래프가 $x$축과"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": null,
    "category": "근과 계수의 관계",
    "tags": [
      "객관식",
      "이차방정식",
      "근과계수의관계"
    ],
    "content": "이차방정식 $x^2-3x-2=0$의 두 실근을 $\\alpha$, $\\beta$라 할 때, $(\\alpha^2-2\\alpha-1)(\\beta^2-2\\beta-1)$의 값을 구하면? [4.3점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$\\alpha$, $\\beta$는 $x^2-3x-2=0$의 근이므로 $\\alpha^2-3\\alpha-2=0$, $\\beta^2-3\\beta-2=0$이다.\n따라서\n$$\\alpha^2-2\\alpha-1=(\\alpha^2-3\\alpha-2)+(\\alpha+1)=\\alpha+1$$\n$$\\beta^2-2\\beta-1=(\\beta^2-3\\beta-2)+(\\beta+1)=\\beta+1$$\n이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=-2$이므로\n$$(\\alpha^2-2\\alpha-1)(\\beta^2-2\\beta-1)=(\\alpha+1)(\\beta+1)=\\alpha\\beta+(\\alpha+\\beta)+1=-2+3+1=2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 차수 낮추기와 근과 계수의 관계를 결합한 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 낮추기와 곱셈 전개만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 합 형태를 두 이차식의 곱 형태로 바꾸어 차수 낮추기 후 전개하게 한 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha^2-3\\alpha-2=0$을 이용해 이차식을 일차식 $\\alpha+1$, $\\beta+1$로 차수를 낮춘 뒤 곱한다.",
    "decisiveStep": "$\\alpha^2-2\\alpha-1=\\alpha+1$로 차수를 낮춰 $(\\alpha+1)(\\beta+1)$을 전개한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_BINDING_GAP): 근 대입 차수 낮추기 후 일차식 곱 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 실근을 $\\alpha$, $\\beta$라 할 때"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=-2$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "차수를 일차로 낮춘 뒤 합과 곱을 대입함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x-2=0$의"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": null,
    "category": "다항식의 나눗셈",
    "tags": [
      "객관식",
      "다항식",
      "나머지"
    ],
    "content": "다항식 $P(x)$를 $x-\\dfrac{1}{2}$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 하자. 다항식 $xP(x)$를 $2x-1$로 나누었을 때의 몫과 나머지를 구하면? [4.3점]",
    "choices": [
      "몫: $\\dfrac{1}{2}xQ(x)+R$, 나머지: $R$",
      "몫: $\\dfrac{1}{2}xQ(x)+R$, 나머지: $\\dfrac{1}{2}R$",
      "몫: $2xQ(x)+\\dfrac{1}{2}R$, 나머지: $\\dfrac{1}{2}R$",
      "몫: $\\dfrac{1}{2}xQ(x)+\\dfrac{1}{2}R$, 나머지: $\\dfrac{1}{2}R$",
      "몫: $xQ(x)+R$, 나머지: $2R$"
    ],
    "answer": "④",
    "solution": "나눗셈의 검산식에 의하여\n$$P(x)=\\left(x-\\frac{1}{2}\\right)Q(x)+R=\\frac{1}{2}(2x-1)Q(x)+R$$\n이다.\n양변에 $x$를 곱하면\n$$xP(x)=\\frac{1}{2}x(2x-1)Q(x)+Rx$$\n이고, $Rx$를 $2x-1$로 나누면 $Rx=(2x-1)\\cdot\\frac{1}{2}R+\\frac{1}{2}R$이므로\n$$xP(x)=(2x-1)\\left\\{\\frac{1}{2}xQ(x)+\\frac{1}{2}R\\right\\}+\\frac{1}{2}R$$\n이다.\n따라서 몫은 $\\dfrac{1}{2}xQ(x)+\\dfrac{1}{2}R$, 나머지는 $\\dfrac{1}{2}R$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈 검산식 변형으로 몫과 나머지를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $P(x)$ 나눗셈에서 $xP(x)$로 피제식을 확장해 일차항 $Rx$의 추가 나눗셈을 요구하는 문항이다.",
    "level": "중",
    "primaryMethod": "검산식 $P(x)=\\frac{1}{2}(2x-1)Q(x)+R$의 양변에 $x$를 곱한 뒤 $Rx$를 $2x-1$로 한 번 더 나눈다.",
    "decisiveStep": "$Rx$가 $2x-1$보다 차수가 낮지 않으므로 $Rx=(2x-1)\\cdot\\frac{1}{2}R+\\frac{1}{2}R$로 재정리한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-005(DIRECT_ACTIVE): xP(x)를 2x-1로 나눈 몫과 나머지 변형"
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
            "quote": "나누었을 때의 몫과 나머지를 구하면?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "P(x)=\\left(x-\\frac{1}{2}\\right)Q(x)+R=\\frac{1}{2}(2x-1)Q(x)+R",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식 양변에 x를 곱한 뒤 일차항 Rx를 다시 나눔"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-\\dfrac{1}{2}$로 나누었을 때의"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": null,
    "category": "항등식",
    "tags": [
      "객관식",
      "항등식",
      "수치대입법"
    ],
    "content": "등식 $x^3+2x^2-5x+4=a(x+1)^3+b(x+1)^2+c(x+1)+d$가 $x$에 대한 항등식이 되도록 상수 $a$, $b$, $c$, $d$를 정할 때, $a-b+c-d$의 값을 구하면? [4.4점]",
    "choices": [
      "$-14$",
      "$-10$",
      "$-6$",
      "$6$",
      "$14$"
    ],
    "answer": "①",
    "solution": "주어진 등식은 $x$에 대한 항등식이므로 양변에 $x=-2$를 대입하면 $x+1=-1$이 되어\n$$(-2)^3+2(-2)^2-5(-2)+4=a(-1)^3+b(-1)^2+c(-1)+d$$\n$$-8+8+10+4=-a+b-c+d$$\n$$-a+b-c+d=14$$\n이다.\n따라서 구하는 값은 $a-b+c-d=-14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식에서 수치대입법으로 계수의 교대합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=-2 수치대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연조립제법으로 계수를 하나씩 구해 선형결합하던 문제를 $x=-2$ 수치대입으로 $a-b+c-d$를 바로 구하게 전환했다.",
    "level": "중",
    "primaryMethod": "$(x+1)$의 거듭제곱 꼴 항등식에서 $x+1=-1$, 즉 $x=-2$를 대입해 $-a+b-c+d=14$를 얻는다.",
    "decisiveStep": "조립제법으로 $a, b, c, d$를 일일이 구하지 않고 $x=-2$를 대입해 부호를 반전한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리와 인수분해",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): (x+1) 거듭제곱 항등식에서 x=-2 수치대입"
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
            "quote": "$a-b+c-d$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=-2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x+1=-1이 되는 x=-2를 대입하여 -a+b-c+d를 구함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식이 되도록"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": null,
    "category": "복소수의 거듭제곱",
    "tags": [
      "객관식",
      "복소수",
      "거듭제곱"
    ],
    "content": "$z=\\dfrac{1+i}{\\sqrt{2}}$일 때, $z^{12}+2z^{10}-z^8+3z^4+2z^2$의 값을 $a+bi$라 하자. $a+b$의 값을 구하면? (단, $a$, $b$는 실수이고, $i=\\sqrt{-1}$이다.) [4.4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$3$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$z=\\dfrac{1+i}{\\sqrt{2}}$를 제곱하면\n$$z^2=\\frac{1+2i-1}{2}=i$$\n이므로 $z^4=i^2=-1$, $z^8=(-1)^2=1$, $z^{10}=z^8\\cdot z^2=i$, $z^{12}=z^8\\cdot z^4=-1$이다.\n따라서\n$$z^{12}+2z^{10}-z^8+3z^4+2z^2=-1+2i-1+3(-1)+2i=-5+4i$$\n이므로 $a=-5$, $b=4$이고 $a+b=-5+4=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 주기성을 이용해 식의 값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "z^2=i 도출 및 주기성 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=\\frac{1-i}{1+i}=-i$ 형태를 $z=\\frac{1+i}{\\sqrt{2}}$($z^2=i$) 형태로 발전시켜 거듭제곱 주기를 판단하게 했다.",
    "level": "중",
    "primaryMethod": "$z^2=i$임을 먼저 구하고 $z^4=-1, z^8=1$의 주기성을 이용해 각 항을 간단히 한다.",
    "decisiveStep": "$z^2=i$로 고차항을 $1, -1, i$로 환원한 뒤 실수부분과 허수부분을 정리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): z=(1+i)/sqrt(2)의 거듭제곱 주기성 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "따라서\n$$z^{12}+2z^{10}-z^8+3z^4+2z^2=-1+2i-1+3(-1)+2i=-5+4i$$"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$z^4=i^2=-1$, $z^8=(-1)^2=1$",
            "evidenceType": "IMPLIED",
            "justification": "z^2=i로부터 4제곱, 8제곱의 주기성을 도출함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$z=\\dfrac{1+i}{\\sqrt{2}}$일 때"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-025"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": null,
    "category": "판별식과 항등식",
    "tags": [
      "객관식",
      "이차방정식",
      "판별식",
      "항등식"
    ],
    "content": "이차방정식 $x^2+2(k+a)x+k^2+6k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 갖도록 하는 실수 $a$, $b$에 대하여 $a+b$의 값을 구하면? [4.5점]",
    "choices": [
      "$9$",
      "$12$",
      "$15$",
      "$18$",
      "$21$"
    ],
    "answer": "②",
    "solution": "이차방정식이 항상 중근을 가지려면 판별식 $D=0$이어야 한다.\n$$\\frac{D}{4}=(k+a)^2-(k^2+6k+b)=k^2+2ak+a^2-k^2-6k-b=(2a-6)k+(a^2-b)=0$$\n이 식이 실수 $k$에 대한 항등식이므로\n$$2a-6=0, \\quad a^2-b=0$$\n따라서 $a=3$, $b=9$이고 $a+b=3+9=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 중근 조건과 k에 대한 항등식 조건을 결합한 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 정리와 항등식 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 표현을 이차방정식의 중근 조건으로 표현 형식을 전환한 문항이다.",
    "level": "중",
    "primaryMethod": "중근 조건 $\\frac{D}{4}=0$을 $k$에 관해 정리한 뒤 $k$의 계수와 상수항이 모두 $0$임을 이용한다.",
    "decisiveStep": "$(2a-6)k+(a^2-b)=0$이 $k$에 대한 항등식이므로 $a=3, b=9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 판별식",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): k 값에 관계없이 중근 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "항상 중근을 갖도록 하는"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "중근 조건 D/4=0을 k에 대한 항등식으로 해석함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값에 관계없이"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "이 식이 실수 $k$에 대한 항등식이므로"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_PARAMETER_IDENTITY",
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": null,
    "category": "고차식의 인수분해",
    "tags": [
      "객관식",
      "인수분해"
    ],
    "content": "이차항의 계수가 $1$인 두 이차다항식 $A(x)$, $B(x)$의 곱이 $x^4-3x^3-3x^2+11x-6$이다. $A(x)$가 완전제곱식일 때, $B(2)$의 값을 구하면? [4.5점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$P(x)=x^4-3x^3-3x^2+11x-6$이라 하면 $P(1)=1-3-3+11-6=0$이고 $P(-2)=16+24-12-22-6=0$이다.\n조립제법을 두 번 적용하면\n$$P(x)=(x-1)(x+2)(x^2-4x+3)=(x-1)^2(x+2)(x-3)$$\n이다.\n$A(x)$는 이차항의 계수가 $1$인 완전제곱식이므로 $A(x)=(x-1)^2$이고, 따라서 $B(x)=(x+2)(x-3)=x^2-x-6$이다.\n구하는 값은 $B(2)=4-2-6=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차다항식을 인수정리와 조립제법으로 인수분해해 B(2)를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해와 함숫값 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$B(x)$ 식 자체를 고르던 문항을 $B(2)$ 함숫값 계산으로 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "인수정리와 조립제법으로 사차식을 인수분해해 완전제곱 인수를 $A(x)$로 분리한 뒤 $B(2)$를 계산한다.",
    "decisiveStep": "$(x-1)^2(x+2)(x-3)$으로 인수분해해 $B(x)=x^2-x-6$을 특정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해",
      "l4": "공통인수 묶기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-013(DIRECT_ACTIVE): 사차식 인수분해 후 완전제곱식 분리 및 함숫값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "완전제곱식",
            "src": "stem",
            "quote": "$A(x)$가 완전제곱식일 때"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$P(x)=(x-1)(x+2)(x^2-4x+3)=(x-1)^2(x+2)(x-3)$",
            "evidenceType": "IMPLIED",
            "justification": "인수정리와 조립제법으로 사차다항식을 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 이차다항식 $A(x)$, $B(x)$의 곱이"
          }
        ],
        "condition": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 두 번 적용하면"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "이차함수의 그래프와 직선",
    "tags": [
      "객관식",
      "이차함수",
      "직선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-2ax+a^2-3$의 그래프와 직선 $y=2x-a$가 서로 다른 두 점에서 만나고, 두 교점의 $x$좌표를 $\\alpha$, $\\beta$라 할 때 $\\alpha^2+\\beta^2=30$이다. 상수 $a$의 값을 구하면? [4.6점]",
    "choices": [
      "$-5$",
      "$-2$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "두 그래프의 교점의 $x$좌표는 방정식 $x^2-2ax+a^2-3=2x-a$, 즉\n$$x^2-2(a+1)x+a^2+a-3=0$$\n의 두 근이다.\n서로 다른 두 점에서 만나려면 판별식 $\\frac{D}{4}=(a+1)^2-(a^2+a-3)=a+4>0$이어야 하므로 $a>-4$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2(a+1)$, $\\alpha\\beta=a^2+a-3$이므로\n$$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4(a+1)^2-2(a^2+a-3)=2a^2+6a+10=30$$\n$2a^2+6a-20=0$, $a^2+3a-10=0$, $(a+5)(a-2)=0$에서 $a=-5$ 또는 $a=2$이다.\n$a>-4$이므로 구하는 값은 $a=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 교점 조건과 판별식 경계를 결합한 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 판별식 부등식 확인만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 교점 $x$좌표의 곱 조건을 제곱합 $\\alpha^2+\\beta^2=30$과 판별식 $D>0$ 거르기 조건으로 발전시켰다.",
    "level": "중상",
    "primaryMethod": "교점 방정식에서 $\\alpha^2+\\beta^2=30$을 세워 $a$의 후보를 구한 뒤 서로 다른 두 점 조건 $D>0$으로 거른다.",
    "decisiveStep": "판별식 $\\frac{D}{4}=a+4>0$ 조건으로 허근이 되는 $a=-5$를 제외하고 $a=2$를 택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 교점 x좌표 제곱합과 판별식 D>0 조건 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 교점의 $x$좌표를 $\\alpha$, $\\beta$라 할 때"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2(a+1)$, $\\alpha\\beta=a^2+a-3$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "교점 방정식에 근과 계수의 관계를 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2ax+a^2-3$의 그래프와 직선 $y=2x-a$가"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\frac{D}{4}=(a+1)^2-(a^2+a-3)=a+4>0$이어야 하므로"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": null,
    "category": "곱셈 공식의 변형",
    "tags": [
      "객관식",
      "다항식",
      "곱셈공식",
      "역수"
    ],
    "content": "$x^2-3x-1=0$ ($x>3$)일 때, $x^3-\\dfrac{1}{x^3}+2\\left(x^2+\\dfrac{1}{x^2}\\right)-5\\left(x-\\dfrac{1}{x}\\right)$의 값을 구하면? [5.1점]",
    "choices": [
      "$43$",
      "$47$",
      "$51$",
      "$55$",
      "$59$"
    ],
    "answer": "①",
    "solution": "$x>3$이므로 $x\\ne 0$이다. $x^2-3x-1=0$의 양변을 $x$로 나누면\n$$x-3-\\frac{1}{x}=0 \\implies x-\\frac{1}{x}=3$$\n이다.\n따라서\n$$x^2+\\frac{1}{x^2}=\\left(x-\\frac{1}{x}\\right)^2+2=3^2+2=11$$\n$$x^3-\\frac{1}{x^3}=\\left(x-\\frac{1}{x}\\right)^3+3\\left(x-\\frac{1}{x}\\right)=3^3+3\\cdot 3=36$$\n이므로 구하는 식의 값은\n$$36+2(11)-5(3)=36+22-15=43$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식을 x로 나누어 x-1/x를 구한 뒤 대칭식을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모 계수가 $2, 4, 8$이던 구조를 $x-\\frac{1}{x}$ 기반의 세제곱 차·제곱합 혼합 대칭식으로 변형한 심화 문항이다.",
    "level": "중상",
    "primaryMethod": "양변을 $x$로 나누어 $x-\\frac{1}{x}=3$을 구한 뒤 제곱합과 세제곱 차 공식을 차례로 적용한다.",
    "decisiveStep": "$x-\\frac{1}{x}=3$으로부터 $x^2+\\frac{1}{x^2}=11$과 $x^3-\\frac{1}{x^3}=36$을 연쇄 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 역수 차를 이용한 고차 대칭식 값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "역수",
            "src": "solution",
            "quote": "x-\\frac{1}{x}=3"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "x^3-\\frac{1}{x^3}=\\left(x-\\frac{1}{x}\\right)^3+3\\left(x-\\frac{1}{x}\\right)=3^3+3\\cdot 3=36",
            "evidenceType": "IMPLIED",
            "justification": "x-1/x의 세제곱 차 변형 공식을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2-3x-1=0$ ($x>3$)일 때"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": null,
    "category": "항등식과 계수의 합",
    "tags": [
      "객관식",
      "항등식",
      "수치대입법"
    ],
    "content": "$(x^2+2x-2)^4=a_0+a_1x+a_2x^2+\\cdots+a_8x^8$이 $x$에 대한 항등식일 때, $a_1+a_3+a_5+a_7$의 값을 구하면? (단, $a_0, a_1, \\ldots, a_8$은 상수이다.) [5.1점]",
    "choices": [
      "$-80$",
      "$-60$",
      "$-50$",
      "$-41$",
      "$-40$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식을 $P(x)=(x^2+2x-2)^4=a_0+a_1x+a_2x^2+\\cdots+a_8x^8$이라 하자.\n$x=1$을 대입하면\n$$P(1)=(1+2-2)^4=1=a_0+a_1+a_2+\\cdots+a_8$$\n$x=-1$을 대입하면\n$$P(-1)=(1-2-2)^4=(-3)^4=81=a_0-a_1+a_2-\\cdots+a_8$$\n두 식을 변끼리 빼면\n$$P(1)-P(-1)=1-81=-80=2(a_1+a_3+a_5+a_7)$$\n따라서 구하는 값은 $a_1+a_3+a_5+a_7=-40$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식에 x=1과 x=-1을 대입해 홀수 차수 계수의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법과 두 식의 차 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 차수 계수 합(상수항 제외)을 묻던 문제를 홀수 차수 계수의 합으로 목표를 전환한 문항이다.",
    "level": "중상",
    "primaryMethod": "$x=1$과 $x=-1$을 대입한 두 식을 빼서 $a_1+a_3+a_5+a_7=\\frac{P(1)-P(-1)}{2}$를 계산한다.",
    "decisiveStep": "$P(1)=1$, $P(-1)=81$의 차를 $2$로 나누어 홀수 차수 계수의 합 $-40$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리와 인수분해",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): P(1)-P(-1)로 홀수 차수 계수 합 계산"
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
            "quote": "$a_1+a_3+a_5+a_7$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1과 x=-1을 대입해 홀수항 계수를 분리함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": null,
    "category": "나머지정리",
    "tags": [
      "객관식",
      "나머지정리",
      "나머지"
    ],
    "content": "다항식 $P(x)$를 $(x-1)^2$으로 나누었을 때의 나머지는 $3x+1$이고, $x+2$로 나누었을 때의 나머지는 $13$이다. $P(x)$를 $(x-1)^2(x+2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값을 구하면? [5.2점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "④",
    "solution": "$P(x)$를 삼차식 $(x-1)^2(x+2)$로 나누었을 때의 몫을 $Q(x)$, 나머지 $R(x)$를 $ax^2+bx+c$라 하면\n$$P(x)=(x-1)^2(x+2)Q(x)+R(x)$$\n$P(x)$를 $(x-1)^2$으로 나누었을 때의 나머지가 $3x+1$이므로 $R(x)$를 $(x-1)^2$으로 나누었을 때의 나머지도 $3x+1$이다.\n따라서 $R(x)=a(x-1)^2+3x+1$로 놓을 수 있다.\n한편 $P(-2)=13$이므로\n$$R(-2)=a(-3)^2+3(-2)+1=9a-5=13 \\implies 9a=18 \\implies a=2$$\n그러므로 $R(x)=2(x-1)^2+3x+1=2x^2-x+3$이고, $R(2)=2(4)-2+3=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식으로 나눈 나머지를 이차식 나눗셈 나머지 조건으로 설정해 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 식 설정과 수치대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본처럼 $R(1)$이 바로 주어지던 허점을 보완해 미정계수 $a$를 반드시 구해야 풀리는 $R(2)$로 개선했다.",
    "level": "중상",
    "primaryMethod": "나머지 $R(x)=a(x-1)^2+3x+1$로 둔 뒤 $P(-2)=13$을 대입해 $a=2$를 구하고 $R(2)$를 계산한다.",
    "decisiveStep": "$(x-1)^2$으로 나눈 나머지 형태를 이용해 $R(x)$의 미지수를 $a$ 하나로 줄인다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리와 인수분해",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(FAMILY_ACTIVE): (x-1)^2(x+2)로 나눈 나머지 R(x) 결정 후 R(2) 계산"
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
            "quote": "나머지를 $R(x)$라 할 때, $R(2)$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "한편 $P(-2)=13$이므로",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리로 P(-2)=R(-2)=13을 적용함"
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
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "이차함수의 그래프와 최솟값",
    "tags": [
      "객관식",
      "이차함수",
      "최솟값",
      "교점"
    ],
    "content": "이차함수 $y=2x^2+ax+b$의 그래프가 $x$축과 서로 다른 두 점 $A$, $B$에서 만난다. $\\overline{AB}=3$일 때, 이 이차함수의 최솟값을 구하면? (단, $a$, $b$는 상수이다.) [5.2점]",
    "choices": [
      "$-9$",
      "$-6$",
      "$-\\dfrac{9}{2}$",
      "$-3$",
      "$-\\dfrac{3}{2}$"
    ],
    "answer": "③",
    "solution": "이차방정식 $2x^2+ax+b=0$의 두 실근을 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)라 하면 $\\overline{AB}=\\beta-\\alpha=3$이다.\n이차함수의 그래프의 대칭축은 $x=\\frac{\\alpha+\\beta}{2}$이므로\n$$y=2(x-\\alpha)(x-\\beta)$$\n에 $x=\\frac{\\alpha+\\beta}{2}$를 대입하면 최솟값은\n$$2\\left(\\frac{\\alpha+\\beta}{2}-\\alpha\\right)\\left(\\frac{\\alpha+\\beta}{2}-\\beta\\right)=2\\left(\\frac{\\beta-\\alpha}{2}\\right)\\left(-\\frac{\\beta-\\alpha}{2}\\right)=-\\frac{1}{2}(\\beta-\\alpha)^2$$\n이다.\n$\\beta-\\alpha=3$이므로 구하는 최솟값은 $-\\dfrac{1}{2}\\cdot 3^2=-\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 x축 교점 거리로부터 최고차항 계수 2인 이차함수의 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수형 이차함수 식과 대칭축 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수를 $1$에서 $2$로 바꾸고 대칭축 대입으로 최솟값을 묻게 발전시킨 심화 문항이다.",
    "level": "상",
    "primaryMethod": "이차함수를 $y=2(x-\\alpha)(x-\\beta)$로 놓고 대칭축 $x=\\frac{\\alpha+\\beta}{2}$를 대입해 최솟값 $-\\frac{1}{2}(\\beta-\\alpha)^2$을 유도한다.",
    "decisiveStep": "최고차항 계수 $2$와 두 근의 차 $\\beta-\\alpha=3$을 $-\\frac{1}{2}(\\beta-\\alpha)^2$에 대입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 x축",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): 최고차항 계수 2인 이차함수의 x축 절편 거리와 최솟값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이 이차함수의 최솟값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "이차함수의 그래프의 대칭축은 $x=\\frac{\\alpha+\\beta}{2}$이므로",
            "evidenceType": "IMPLIED",
            "justification": "인수형 식에 대칭축 좌표를 대입해 최솟값을 유도함"
          }
        ],
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "$x$축과 서로 다른 두 점 $A$, $B$에서 만난다."
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_ROOT_VERTEX",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": null,
    "category": "나머지정리와 다항식 결정",
    "tags": [
      "서술형",
      "다항식",
      "나머지정리",
      "인수분해"
    ],
    "content": "[서술형1] 최고차항의 계수가 양수인 다항식 $f(x)$가 모든 실수 $x$에 대하여 $\\{f(x)\\}^2=(3x+1)f(x)+3x+2$를 만족시킬 때, $\\{f(x)\\}^3$을 $x^2-1$로 나눈 나머지를 구하시오. (풀이 과정을 자세히 쓰시오.) [7점]",
    "choices": [],
    "answer": "$63x+62$",
    "solution": "주어진 등식을 이항하여 정리하면\n$$\\{f(x)\\}^2-(3x+1)f(x)-(3x+2)=0$$\n좌변을 $f(x)$에 대한 이차식으로 보고 인수분해하면\n$$\\{f(x)-(3x+2)\\}\\{f(x)+1\\}=0$$\n이다. 모든 실수 $x$에 대하여 성립하므로 $f(x)=3x+2$ 또는 $f(x)=-1$인데, $f(x)$의 최고차항의 계수가 양수이므로\n$$f(x)=3x+2$$\n이다.\n이제 $\\{f(x)\\}^3$을 $x^2-1$로 나눈 몫을 $Q(x)$, 나머지를 $ax+b$ ($a, b$는 상수)라 하면\n$$\\{f(x)\\}^3=(x^2-1)Q(x)+ax+b$$\n양변에 $x=1$을 대입하면 $a+b=\\{f(1)\\}^3=5^3=125$\n양변에 $x=-1$을 대입하면 $-a+b=\\{f(-1)\\}^3=(-1)^3=-1$\n두 식을 연립하여 풀면 $2b=124$에서 $b=62$, $a=63$이다.\n따라서 구하는 나머지는 $63x+62$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식 인수분해와 나머지정리를 결합한 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 수치대입 연립방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나누는 식을 $x^2+x$에서 $x^2-1$로, $f(x)$ 방정식을 $3x+2$와 $-1$ 인수로 재설계한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "주어진 식을 $f(x)$에 대해 인수분해해 최고차항 양수 조건으로 $f(x)=3x+2$를 결정한 뒤 $x=\\pm 1$을 대입한다.",
    "decisiveStep": "$\\{f(x)-(3x+2)\\}\\{f(x)+1\\}=0$으로 인수분해한 뒤 $x=1, -1$을 대입해 $a, b$를 연립한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리와 인수분해",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(FAMILY_ACTIVE): f(x) 결정 후 {f(x)}^3을 x^2-1로 나눈 나머지"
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
            "quote": "나눈 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "좌변을 $f(x)$에 대한 이차식으로 보고 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "f(x)에 대한 이차식을 인수분해해 f(x)=3x+2를 구함"
          }
        ],
        "given": [
          {
            "term": "최고차항",
            "src": "stem",
            "quote": "최고차항의 계수가 양수인 다항식 $f(x)$가"
          }
        ],
        "condition": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "양변에 $x=1$을 대입하면"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "복소수의 제곱과 부호",
    "tags": [
      "서술형",
      "복소수",
      "음수",
      "실수"
    ],
    "content": "[서술형2] 복소수 $z$에 대하여 $z^2=-1+i$일 때, $\\left(z^3-\\dfrac{k}{z}\\right)^2$이 음의 실수가 되도록 하는 실수 $k$의 값을 구하시오. (단, $i=\\sqrt{-1}$이다.) [7점]",
    "choices": [],
    "answer": "$-2-2\\sqrt{2}$",
    "solution": "$z^2=-1+i$이므로 $z^4=(-1+i)^2=1-2i-1=-2i$이다.\n주어진 식을 정리하면\n$$\\left(z^3-\\frac{k}{z}\\right)^2=\\frac{(z^4-k)^2}{z^2}=\\frac{(-2i-k)^2}{-1+i}=\\frac{k^2-4+4ki}{-1+i}$$\n분모와 분자에 $-1-i$를 곱해 분모를 실수화하면\n$$\\frac{(k^2-4+4ki)(-1-i)}{(-1)^2-i^2}=\\frac{(-k^2+4k+4)+(-k^2-4k+4)i}{2}$$\n$\\left(z^3-\\dfrac{k}{z}\\right)^2<0$이 되려면 이 값이 음의 실수이어야 하므로 허수부분은 $0$, 실수부분은 음수이어야 한다.\n허수부분 조건에서 $-k^2-4k+4=0$, 즉 $k^2+4k-4=0$이므로\n$$k=-2\\pm 2\\sqrt{2}$$\n한편 실수부분 조건에서 $-k^2+4k+4<0$, 즉 $k^2-4k-4>0$이어야 한다.\n(i) $k=-2+2\\sqrt{2}$일 때: $k^2-4k-4=(k^2+4k-4)-8k=-8(-2+2\\sqrt{2})=16-16\\sqrt{2}<0$이므로 조건을 만족하지 않는다.\n(ii) $k=-2-2\\sqrt{2}$일 때: $k^2-4k-4=-8(-2-2\\sqrt{2})=16+16\\sqrt{2}>0$이므로 조건을 만족한다.\n따라서 구하는 실수 $k$의 값은 $-2-2\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 제곱식이 음의 실수가 될 조건을 분모 실수화로 판별하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 나눗셈 실수화와 실수부·허수부 부호 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2=1+i$를 $z^2=-1+i$로 바꾸어 실수부분 부호 판별 방향을 반전시킨 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\frac{(z^4-k)^2}{z^2}$을 실수화한 뒤 허수부분 $=0$과 실수부분 $<0$ 조건을 동시에 만족하는 $k$를 구한다.",
    "decisiveStep": "허수부분 $=0$에서 얻은 두 후보 $k=-2\\pm 2\\sqrt{2}$ 중 $-k^2+4k+4<0$을 만족하는 음수 근을 가려낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 조건",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): 복소수 제곱 < 0 조건 만족 실수 k 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "음수",
            "src": "solution",
            "quote": "실수부분은 음수이어야 한다."
          }
        ],
        "method": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "허수부분은 $0$, 실수부분은 음수이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "복소수 제곱<0 조건을 허수부분=0과 실수부분<0으로 분리함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$에 대하여 $z^2=-1+i$일 때"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "성립하도록 하는 실수 $k$의 값을 구하시오."
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-026"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": null,
    "category": "근과 계수의 관계와 이차식 작성",
    "tags": [
      "서술형",
      "이차방정식",
      "근과계수의관계"
    ],
    "content": "[서술형3] 이차방정식 $x^2-3x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 이차식 $f(x)$가 $f(\\alpha)=\\beta$, $f(\\beta)=\\alpha$, $f(0)=11$을 만족시킨다. 이차식 $f(x)$를 구하시오. (풀이 과정을 자세히 쓰시오.) [6점]",
    "choices": [],
    "answer": "$2x^2-7x+11$",
    "solution": "이차방정식 $x^2-3x+4=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=3$이므로\n$$\\beta=3-\\alpha, \\quad \\alpha=3-\\beta$$\n이다. 따라서 주어진 조건 $f(\\alpha)=\\beta$, $f(\\beta)=\\alpha$는\n$$f(\\alpha)=3-\\alpha, \\quad f(\\beta)=3-\\beta$$\n즉, 방정식 $f(x)+x-3=0$의 두 근이 $\\alpha$, $\\beta$임을 뜻한다.\n$f(x)$는 이차식이고 $\\alpha$, $\\beta$는 $x^2-3x+4=0$의 두 근이므로 최고차항의 계수를 $a$ ($a\\ne 0$)라 하면\n$$f(x)+x-3=a(x^2-3x+4)$$\n$$f(x)=a(x^2-3x+4)-x+3$$\n$f(0)=11$이므로 $4a+3=11$에서 $4a=8$, 즉 $a=2$이다.\n따라서 구하는 이차식은\n$$f(x)=2(x^2-3x+4)-x+3=2x^2-7x+11$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근과 인수정리를 이용해 이차식 f(x)를 결정하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계로 대칭 조건을 x의 식 f(x)+x-3=0으로 바꾸어 푸는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(\\alpha)=f(\\beta)=\\alpha+\\beta$ 상수 조건을 $f(\\alpha)=\\beta$, $f(\\beta)=\\alpha$ 대칭 교환 조건으로 발전시켰다.",
    "level": "중상",
    "primaryMethod": "$\\alpha+\\beta=3$을 이용해 $f(\\alpha)=3-\\alpha$, $f(\\beta)=3-\\beta$로 바꾼 뒤 $f(x)+x-3=a(x^2-3x+4)$를 세운다.",
    "decisiveStep": "$f(\\alpha)=\\beta$를 $f(\\alpha)+\\alpha-3=0$ 형태로 한 문자 식으로 통일한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_BINDING_GAP): f(alpha)=beta 조건을 이용한 이차식 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "alpha+beta=3으로 한 문자 조건식 f(x)+x-3=0을 구성함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "구하는 이차식은"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_MULTI_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION"
  }
];
