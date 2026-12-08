/* 2019학년도 금당고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "19_금당고_1학기_중간_고1_유사2";
window.examDisplayTitle = "19_금당고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "19_금당고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/19_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.9,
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
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": null,
    "category": "다항식의 연산",
    "tags": [
      "다항식",
      "동류항"
    ],
    "content": "두 다항식 $A=x^2-2xy+3y^2$, $B=2x^2+xy-y^2$에 대하여 $2A-3B+C=0$을 만족시키는 다항식 $C$를 구하면? [3.8점]",
    "choices": [
      "$4x^2-xy-9y^2$",
      "$4x^2+7xy+3y^2$",
      "$8x^2+7xy-9y^2$",
      "$4x^2+7xy-9y^2$",
      "$4x^2+3xy-9y^2$"
    ],
    "answer": "④",
    "solution": "$2A-3B+C=0$에서 $C=3B-2A$이므로\n$$C=3(2x^2+xy-y^2)-2(x^2-2xy+3y^2)$$\n$$=6x^2+3xy-3y^2-2x^2+4xy-6y^2=4x^2+7xy-9y^2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 일차 등식에서 미지 다항식을 이항해 동류항을 정리하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이항과 동류항 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $A-B$ 계산을 등식 이항형 $2A-3B+C=0$으로 전환한 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-3B+C=0$을 $C=3B-2A$로 이항한 뒤 $A, B$를 대입해 동류항을 정리한다.",
    "decisiveStep": "$-2A$ 전개 시 $-2(-2xy)=+4xy$와 $-2(3y^2)=-6y^2$의 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-002(DIRECT_ACTIVE): 등식 2A-3B+C=0에서 C=3B-2A 동류항 계산"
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
            "quote": "만족시키는 다항식 $C$를 구하면?"
          }
        ],
        "method": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "6x^2+3xy-3y^2-2x^2+4xy-6y^2=4x^2+7xy-9y^2",
            "evidenceType": "IMPLIED",
            "justification": "상수배 전개 후 문자별 동류항을 합산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=x^2-2xy+3y^2$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "C=3B-2A로 정리한 뒤 대입해 동류항을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "rpmPrimaryRecordId": "H1-RPM-002"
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
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": null,
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "나머지정리",
      "나머지"
    ],
    "content": "다항식 $P(x)=2x^3+ax^2-5x+4$를 $x-2$로 나누었을 때의 나머지가 $14$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지를 구하면? (단, $a$는 상수) [3.8점]",
    "choices": [
      "$4$",
      "$6$",
      "$7$",
      "$8$",
      "$12$"
    ],
    "answer": "④",
    "solution": "나머지정리에 의하여 $P(2)=14$이므로\n$$2\\cdot 2^3+a\\cdot 2^2-5\\cdot 2+4=16+4a-10+4=4a+10=14$$\n따라서 $4a=4$에서 $a=1$이다.\n그러므로 $P(x)=2x^3+x^2-5x+4$이고, $x+1$로 나누었을 때의 나머지는\n$$P(-1)=2(-1)^3+(-1)^2-5(-1)+4=-2+1+5+4=8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리로 미정계수를 구한 뒤 다른 일차식으로 나눈 나머지를 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 두 번 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 나머지 조건으로 미정계수 $a$를 먼저 확정하고 다른 일차식 나머지를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$P(2)=14$에서 $a=1$을 먼저 구한 뒤 $P(-1)$을 계산한다.",
    "decisiveStep": "$x+1$로 나눈 나머지는 $P(1)$이 아니라 $P(-1)$임을 정확히 적용한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-009(DIRECT_ACTIVE): 나머지정리로 미정계수 결정 후 다른 일차식 나머지 계산"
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
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(2)=14$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "일차식으로 나눈 나머지 조건에 나머지정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=2x^3+ax^2-5x+4$를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "나머지정리로 a를 구한 뒤 P(-1)을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "rpmPrimaryRecordId": "H1-RPM-009"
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": null,
    "category": "인수분해",
    "tags": [
      "다항식",
      "인수분해"
    ],
    "content": "다항식 $x^4-17x^2+16$을 인수분해하면 $(x+a)(x+b)(x+c)(x+d)$이다. 네 상수 $a$, $b$, $c$, $d$에 대하여 $(d-a)(c-b)$의 값을 구하면? (단, $a<b<c<d$) [4점]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$x^4-17x^2+16=(x^2-1)(x^2-16)=(x-4)(x-1)(x+1)(x+4)$\n$a<b<c<d$이므로 $a=-4$, $b=-1$, $c=1$, $d=4$이다.\n따라서\n$$(d-a)(c-b)=\\{4-(-4)\\}\\{1-(-1)\\}=8\\cdot 2=16$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식을 네 일차식의 곱으로 인수분해하여 대소 순서에 따라 식의 값을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 인수분해와 대입 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식을 네 일차식의 곱으로 인수분해하고 대소 순서에 따라 차의 곱을 계산하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$x^4-17x^2+16=(x^2-1)(x^2-16)$을 합차 공식으로 완전히 인수분해한 뒤 $a<b<c<d$ 순서로 값을 대응시킨다.",
    "decisiveStep": "$(x+a)$ 꼴의 계수와 $a<b<c<d$ 대소 조건을 정확히 맞춘다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-017(DIRECT_ACTIVE): 복이차식 네 일차인수 분해 후 대소 대응 계산"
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
            "src": "stem",
            "quote": "다항식 $x^4-17x^2+16$을 인수분해하면"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-4)(x-1)(x+1)(x+4)",
            "evidenceType": "IMPLIED",
            "justification": "합차 공식을 두 번 적용해 네 일차식으로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4-17x^2+16$을"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "합차 공식으로 네 일차식으로 인수분해한 뒤 크기 순서대로 대입함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "rpmPrimaryRecordId": "H1-RPM-017"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "복소수",
      "거듭제곱"
    ],
    "content": "$\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\cdots+\\dfrac{8}{i^8}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [
      "$2+2i$",
      "$4-4i$",
      "$4+4i$",
      "$4$",
      "$4i$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^4}=1$이 주기 $4$로 반복되므로\n처음 $4$개 항의 합은\n$$-i-2+3i+4=2+2i$$\n다음 $4$개 항의 합은\n$$-5i-6+7i+8=2+2i$$\n따라서 구하는 값은 $(2+2i)+(2+2i)=4+4i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 역수의 거듭제곱 주기성을 이용해 8개 항의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 4 묶기 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자 거듭제곱 합을 분모 역수 거듭제곱 $8$개 항의 합으로 바꾼 문항이다.",
    "level": "중하",
    "primaryMethod": "$\\dfrac{1}{i}=-i$의 주기 $4$를 이용해 $4$항씩 묶어 각각 $2+2i$임을 구해 합산한다.",
    "decisiveStep": "분모의 $i^k$가 분자 $i^{-k}$와 같아 부호가 $-i, -1, i, 1$ 순으로 반복됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): i의 역수 거듭제곱 주기성을 이용한 8항 합 계산"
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
            "src": "solution",
            "quote": "주기 $4$로 반복되므로",
            "evidenceType": "IMPLIED",
            "justification": "1/i의 거듭제곱 주기 4를 이용해 4개씩 묶어 계산함"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\cdots+\\dfrac{8}{i^8}"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "1/i의 거듭제곱 주기 4를 이용해 4항씩 묶어 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": null,
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별식",
      "정수"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k+1)x+k^2+5k-4=0$이 실근을 갖지 않도록 하는 정수 $k$의 최솟값을 구하면? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "이차방정식이 실근을 갖지 않으려면(허근을 가지려면) 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(k+1)^2-(k^2+5k-4)=k^2+2k+1-k^2-5k+4=-3k+5<0$$\n따라서 $k>\\dfrac{5}{3}$이므로 정수 $k$의 최솟값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식이 실근을 갖지 않을 조건을 판별식 D<0으로 풀어 정수 최솟값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 조건을 만족시키는 자연수 곱에서 정수 최솟값으로 목표를 전환한 문항이다.",
    "level": "하",
    "primaryMethod": "허근 조건 $\\dfrac{D}{4}=-3k+5<0$에서 $k>\\dfrac{5}{3}$를 구해 정수 최솟값 $2$를 구한다.",
    "decisiveStep": "$k>\\dfrac{5}{3}=1.66\\cdots$보다 큰 가장 작은 정수가 $2$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 허근 판별식 D<0으로 정수 최솟값 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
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
            "justification": "실근이 없을 조건으로 판별식 D<0을 적용함"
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
        "method": "짝수 판별식 D/4<0을 풀어 정수 k의 최솟값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": null,
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "곱셈공식"
    ],
    "content": "이차방정식 $x^2-5x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}$의 값을 구하면? [4점]",
    "choices": [
      "$\\dfrac{21}{4}$",
      "$\\dfrac{19}{4}$",
      "$\\dfrac{17}{4}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=2$이다.\n통분하면\n$$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=\\dfrac{5^2-2\\cdot 2}{2^2}=\\dfrac{21}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 역수 제곱의 합을 통분해 근과 계수의 관계로 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대칭식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $\\alpha^2+\\beta^2$ 계산을 역수 제곱의 합 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}$으로 확장한 문항이다.",
    "level": "하",
    "primaryMethod": "분수식을 $\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}$로 통분해 합 $5$, 곱 $2$를 대입한다.",
    "decisiveStep": "분모 $(\\alpha\\beta)^2=4$를 빠뜨리지 않고 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_ACTIVE): 역수 제곱의 합 통분 후 근과 계수의 관계 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+2=0$의 두 근을"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}",
            "evidenceType": "IMPLIED",
            "justification": "분자를 곱셈공식 변형으로 정리해 합과 곱을 대입함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+2=0$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "역수 제곱의 합을 통분한 뒤 근과 계수의 관계로 값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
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
    "conceptClusterKey": null,
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별식",
      "실근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k-2)x+k^2-2k-5=0$이 서로 다른 두 실근을 갖도록 하는 자연수 $k$의 최댓값을 구하면? [3.8점]",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "서로 다른 두 실근을 가지려면 판별식 $D>0$이어야 한다.\n$$\\dfrac{D}{4}=(k-2)^2-(k^2-2k-5)=k^2-4k+4-k^2+2k+5=-2k+9>0$$\n따라서 $k<\\dfrac{9}{2}=4.5$이므로 자연수 $k$의 최댓값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서로 다른 두 실근 판별식에서 자연수 최댓값을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "범위 구하기에서 자연수 $k$의 최댓값 판정으로 목표를 전환한 문항이다.",
    "level": "하",
    "primaryMethod": "$\\dfrac{D}{4}=-2k+9>0$에서 $k<\\dfrac{9}{2}$를 얻고 자연수 최댓값 $4$를 구한다.",
    "decisiveStep": "부등호 방향과 자연수 최댓값 경계 $4.5$를 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 서로 다른 두 실근 판별식 자연수 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
        "method": "짝수 판별식 D/4>0을 풀어 자연수 k의 최댓값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-028"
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
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": null,
    "category": "이차방정식",
    "tags": [
      "중근",
      "판별식",
      "항등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+2(k-a)x+k^2+4k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값을 구하면? [4점]",
    "choices": [
      "$2$",
      "$0$",
      "$-1$",
      "$-2$",
      "$-8$"
    ],
    "answer": "①",
    "solution": "항상 중근을 가지므로 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(k-a)^2-(k^2+4k+b)=k^2-2ak+a^2-k^2-4k-b=-2(a+2)k+(a^2-b)=0$$\n이 등식이 $k$의 값에 관계없이 항상 성립하므로\n$$a+2=0,\\quad a^2-b=0$$\n따라서 $a=-2$, $b=(-2)^2=4$이므로 $a+b=-2+4=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 판별식을 k에 대한 항등식으로 풀어 두 상수를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 항등식 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 미지수 $a$ 결정에서 두 미지수 $a, b$의 합을 구하도록 확장한 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 $\\dfrac{D}{4}=0$을 $k$에 대해 정리한 뒤 항등식 조건 $a+2=0, a^2-b=0$을 푼다.",
    "decisiveStep": "두 상수 $a, b$를 동시에 결정하기 위해 $k$의 계수와 상수항을 모두 $0$으로 놓는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 중근 판별식 k-항등식으로 두 상수 a, b 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
            "quote": "이 등식이 $k$의 값에 관계없이 항상 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식 조건으로 계수를 0으로 놓음"
          }
        ]
      },
      "reasons": {
        "method": "판별식 D/4=0을 k에 관한 항등식으로 풀어 a, b를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_PARAMETER_IDENTITY",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "실근",
      "판별식"
    ],
    "content": "이차방정식 $x^2+8x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\sqrt{\\alpha}}{\\sqrt{\\beta}}+\\dfrac{\\sqrt{\\beta}}{\\sqrt{\\alpha}}+\\sqrt{\\alpha}\\sqrt{\\beta}$의 값을 구하면? (단, $t>0$이면 $\\sqrt{-t}=i\\sqrt t$로 약속한다.) [4.6점]",
    "choices": [
      "$4$",
      "$2$",
      "$0$",
      "$-2$",
      "$-6$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2+8x+4=0$의 판별식은 $\\dfrac{D}{4}=4^2-4=12>0$이므로 $\\alpha, \\beta$는 서로 다른 두 실근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=-8<0$, $\\alpha\\beta=4>0$이므로 $\\alpha<0$, $\\beta<0$이다.\n따라서 $\\dfrac{\\sqrt{\\alpha}}{\\sqrt{\\beta}}=\\dfrac{\\sqrt{-\\alpha}\\,i}{\\sqrt{-\\beta}\\,i}=\\sqrt{\\dfrac{\\alpha}{\\beta}}$, $\\dfrac{\\sqrt{\\beta}}{\\sqrt{\\alpha}}=\\sqrt{\\dfrac{\\beta}{\\alpha}}$이고 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}=-2$이다.\n또한 $-\\alpha>0, -\\beta>0$이므로\n$$\\sqrt{\\dfrac{\\alpha}{\\beta}}+\\sqrt{\\dfrac{\\beta}{\\alpha}}=\\dfrac{-\\alpha-\\beta}{\\sqrt{\\alpha\\beta}}=\\dfrac{-(-8)}{2}=4$$\n그러므로 구하는 값은 $4+(-2)=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근이 모두 음수임을 판별한 뒤 음수의 제곱근 나눗셈·곱셈 성질을 결합해 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음수 근 판정과 제곱근 성질 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 음수 근에 대해 분수 제곱근 합과 곱을 함께 물어 부호 처리 실수를 검증하는 문항이다.",
    "level": "중상",
    "primaryMethod": "$\\alpha<0, \\beta<0$임을 확인하고 $\\dfrac{\\sqrt{\\alpha}}{\\sqrt{\\beta}}=\\sqrt{\\dfrac{\\alpha}{\\beta}}$, $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}$를 구분해 적용한다.",
    "decisiveStep": "$\\sqrt{\\dfrac{\\alpha}{\\beta}}+\\sqrt{\\dfrac{\\beta}{\\alpha}}$의 분자가 $\\alpha+\\beta=-8$이 아니라 $|\\alpha|+|\\beta|=-(\\alpha+\\beta)=8$임에 주의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": null,
      "why": "high1.json H1-RPM-032(DIRECT_ACTIVE): 두 음수 근의 제곱근 나눗셈과 곱셈 성질 결합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "서로 다른 두 실근이다.",
            "evidenceType": "IMPLIED",
            "justification": "판별식 양수로 두 근이 실수임을 확인함"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식은 $\\dfrac{D}{4}=4^2-4=12>0$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "근의 실수 여부를 판별식으로 확인함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+8x+4=0$의 두 근을"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 근이 모두 음수임을 확인하고 음수의 제곱근 나눗셈과 곱셈 성질을 적용함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_NEGATIVE_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": null,
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식"
    ],
    "content": "이차방정식 $2x^2-5x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha+1$, $\\beta+1$을 두 근으로 하고 $x^2$의 계수가 $2$인 이차방정식을 구하면? [3.8점]",
    "choices": [
      "$2x^2+9x+11=0$",
      "$2x^2-9x+9=0$",
      "$2x^2-5x+11=0$",
      "$2x^2-9x+11=0$",
      "$x^2-9x+11=0$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=\\dfrac{5}{2}$, $\\alpha\\beta=2$이다.\n새로운 두 근의 합은 $(\\alpha+1)+(\\beta+1)=\\alpha+\\beta+2=\\dfrac{5}{2}+2=\\dfrac{9}{2}$이고,\n새로운 두 근의 곱은 $(\\alpha+1)(\\beta+1)=\\alpha\\beta+(\\alpha+\\beta)+1=2+\\dfrac{5}{2}+1=\\dfrac{11}{2}$이다.\n따라서 $x^2$의 계수가 $2$인 이차방정식은\n$$2\\left(x^2-\\dfrac{9}{2}x+\\dfrac{11}{2}\\right)=0 \\implies 2x^2-9x+11=0$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 근의 합과 곱을 구해 최고차항 계수가 2인 이차방정식을 세우는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 근을 평행이동 근 $\\alpha+1, \\beta+1$로 전환한 이차방정식 구성 문항이다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=\\dfrac{5}{2}$, $\\alpha\\beta=2$를 이용해 $(\\alpha+1)+(\\beta+1)$과 $(\\alpha+1)(\\beta+1)$을 구한다.",
    "decisiveStep": "최고차항 계수가 $1$이 아니라 $2$이므로 마지막에 $2$를 곱해 정수 계수 방정식을 완성한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_ACTIVE): α+1, β+1을 두 근으로 하는 이차방정식 작성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2$의 계수가 $2$인 이차방정식을 구하면?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수의 관계로 새 두 근의 합과 곱을 구함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-5x+4=0$의 두 근을"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "근과 계수의 관계로 α+1, β+1의 합과 곱을 구해 방정식을 세움"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-030"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "복소수",
      "거듭제곱"
    ],
    "content": "자연수 $n$에 대하여 복소수 $z_n=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^n$이라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [4점]\n<보기>\nㄱ. $z_2=-i$\nㄴ. $z_4+z_8=0$\nㄷ. $z_{n+4}=z_n$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "$z_2=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{1-2i-1}{2}=-i$이다.\n따라서 $z_4=(z_2)^2=(-i)^2=-1$, $z_6=z_4z_2=i$, $z_8=(z_4)^2=1$이다.\nㄱ. $z_2=-i$이므로 옳다. (참)\nㄴ. $z_4+z_8=-1+1=0$이므로 옳다. (참)\nㄷ. $z_{n+4}=z_nz_4=-z_n$이므로 $z_{n+4}\\ne z_n$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 (1-i)/√2의 거듭제곱 주기를 구해 보기 명제의 참·거짓을 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 계산과 주기 8 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 주기가 $8$인 복소수에서 주기 $4$ 함정(ㄷ)을 판별하게 한 문항이다.",
    "level": "중",
    "primaryMethod": "$z_2=-i$, $z_4=-1$, $z_8=1$을 차례로 구해 각 보기의 등식 성립 여부를 확인한다.",
    "decisiveStep": "주기가 $4$가 아니라 $8$이므로 $z_{n+4}=-z_n$임을 정확히 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): (1-i)/√2 거듭제곱 주기 8 합답형 판정"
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
            "quote": "복소수 $z_n=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^n$이라 할 때"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "z_4=(z_2)^2=(-i)^2=-1",
            "evidenceType": "IMPLIED",
            "justification": "거듭제곱을 순차 계산해 주기를 파악함"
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
        "method": "z_2=-i로부터 z_4, z_8을 구해 주기 8을 확인하고 보기의 진위를 판정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": null,
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "실근"
    ],
    "content": "이차방정식 $x^2-2x-4=0$의 두 실근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{3\\beta}{\\alpha^2-2\\alpha-1}+\\dfrac{3\\alpha}{\\beta^2-2\\beta-1}$의 값을 구하면? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$\\alpha, \\beta$가 이차방정식 $x^2-2x-4=0$의 근이므로\n$$\\alpha^2-2\\alpha=4,\\quad \\beta^2-2\\beta=4$$\n따라서 $\\alpha^2-2\\alpha-1=3$, $\\beta^2-2\\beta-1=3$이다.\n또한 근과 계수의 관계에 의하여 $\\alpha+\\beta=2$이므로\n$$\\dfrac{3\\beta}{\\alpha^2-2\\alpha-1}+\\dfrac{3\\alpha}{\\beta^2-2\\beta-1}=\\dfrac{3\\beta}{3}+\\dfrac{3\\alpha}{3}=\\beta+\\alpha=2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근을 대입해 분모의 이차식을 상수로 낮춘 뒤 근과 계수의 관계로 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "방정식 대입 차수 축소와 합 공식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식 대입으로 분모의 이차식을 상수로 단순화해 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha^2-2\\alpha=4$를 분모에 대입해 분모를 상수 $3$으로 줄인 뒤 $\\alpha+\\beta=2$를 구한다.",
    "decisiveStep": "통분으로 복잡하게 풀지 않고 방정식 대입으로 분모 $\\alpha^2-2\\alpha-1$을 즉시 상수 $3$으로 치환한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_ACTIVE): 근의 방정식 대입을 통한 분모 상수화 및 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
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
            "term": "이차방정식",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "분모 상수화 후 근과 계수의 관계로 합을 구함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2x-4=0$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 근을 방정식에 대입해 분모를 상수 3으로 줄인 뒤 근의 합을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-029"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "이차함수",
    "tags": [
      "이차함수",
      "교점"
    ],
    "content": "이차함수 $y=x^2-mx+n$의 그래프와 직선 $y=3x-2$의 두 교점의 $x$좌표가 각각 $-1$, $5$일 때, 두 실수 $m$, $n$에 대하여 $m+n$의 값을 구하면? [4점]",
    "choices": [
      "$6$",
      "$4$",
      "$-4$",
      "$-6$",
      "$-8$"
    ],
    "answer": "④",
    "solution": "두 교점의 $x$좌표 $-1$, $5$는 이차방정식\n$$x^2-mx+n=3x-2 \\implies x^2-(m+3)x+n+2=0$$\n의 두 근이다.\n근과 계수의 관계에 의하여\n$$m+3=-1+5=4 \\implies m=1$$\n$$n+2=(-1)\\cdot 5=-5 \\implies n=-7$$\n따라서 $m+n=1+(-7)=-6$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "아래로 볼록한 포물선 y=x^2-x-7과 직선 y=3x-2가 x=-1, 5에서 만나는 교점이 표시된 좌표평면 그래프가 필요함",
      "constructionSpec": {
        "kind": "parabola_line_intersection",
        "xRange": [
          -3,
          7
        ],
        "yRange": [
          -9,
          15
        ],
        "curve": {
          "expr": "x^2 - x - 7",
          "label": "y = x^2-mx+n"
        },
        "line": {
          "expr": "3*x - 2",
          "label": "y = 3x-2"
        },
        "intersections": [
          {
            "x": -1,
            "y": -5,
            "dropToXAxis": true,
            "xLabel": "-1"
          },
          {
            "x": 5,
            "y": 13,
            "dropToXAxis": true,
            "xLabel": "5"
          }
        ],
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식의 두 근과 근과 계수의 관계만으로 계수를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 교점 좌표를 포함시켜 연립방정식 이항과 근과 계수의 관계 부호 처리를 점검하는 문항이다.",
    "level": "중하",
    "primaryMethod": "연립방정식 $x^2-(m+3)x+n+2=0$의 두 근이 $-1, 5$임을 이용해 근과 계수의 관계로 $m, n$을 구한다.",
    "decisiveStep": "두 교점의 $x$좌표 합과 곱에 근과 계수의 관계를 적용할 때 직선의 항 이항 부호에 유의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 포물선과 직선의 두 교점 x좌표로 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 교점의 $x$좌표가 각각 $-1$, $5$일 때"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "이차방정식\n$$x^2-mx+n=3x-2 \\implies x^2-(m+3)x+n+2=0$$",
            "evidenceType": "IMPLIED",
            "justification": "두 그래프의 교점을 연립이차방정식의 근으로 해석함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-mx+n$의 그래프와"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립이차방정식의 두 근 -1, 5에 근과 계수의 관계를 적용해 m, n을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "rpmPrimaryRecordId": "H1-RPM-035"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": null,
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축",
      "최솟값"
    ],
    "content": "이차함수 $f(x)=-x^2+ax+b$의 그래프는 직선 $x=1$에 대하여 대칭이다. $-2\\le x\\le 2$에서 함수 $f(x)$의 최솟값이 $-5$일 때, $a+b$의 값을 구하면? (단, $a$, $b$는 상수) [4점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$f(x)=-x^2+ax+b$의 그래프가 직선 $x=1$에 대하여 대칭이므로 $\\dfrac{a}{2}=1$, 즉 $a=2$이다.\n따라서 $f(x)=-x^2+2x+b=-(x-1)^2+b+1$이다.\n위로 볼록한 그래프에서 구간 $-2\\le x\\le 2$의 양 끝점 중 축 $x=1$로부터 더 멀리 떨어진 $x=-2$에서 최솟값을 가진다.\n$$f(-2)=-(-2-1)^2+b+1=b-8=-5 \\implies b=3$$\n그러므로 $a+b=2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 조건으로 일차항 계수를 정한 뒤 위로 볼록 포물선의 구간 최솟값으로 상수항을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 계산과 경계 함숫값 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 포물선의 대칭축과 구간 최솟값 조건으로 계수를 구하도록 변형한 문항이다.",
    "level": "중",
    "primaryMethod": "축 $x=\\dfrac{a}{2}=1$에서 $a=2$를 구하고, 축에서 가장 먼 경계 $x=-2$에서 최솟값 $-5$임을 이용해 $b$를 구한다.",
    "decisiveStep": "위로 볼록하므로 구간 내 최솟값은 꼭짓점이 아니라 축에서 가장 먼 끝점 $x=-2$에서 나온다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 대칭축과 위로 볼록 구간 최솟값 조건으로 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "함수 $f(x)$의 최솟값이 $-5$일 때"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축 $x=1$로부터 더 멀리 떨어진 $x=-2$에서 최솟값을 가진다.",
            "evidenceType": "IMPLIED",
            "justification": "대칭축과 구간 끝점 거리를 비교해 최솟값 위치를 찾음"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-x^2+ax+b$의 그래프는"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "대칭축 x=1로 a를 구하고 가장 먼 경계 x=-2에서 최솟값 조건으로 b를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "rpmPrimaryRecordId": "H1-RPM-037"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "이차함수",
    "tags": [
      "이차함수",
      "교점",
      "유리수"
    ],
    "content": "유리수 $a$, $b$에 대하여 두 이차함수 $y=x^2-2x+3$과 $y=-x^2+ax+b$의 그래프가 만나는 두 점을 각각 $P$, $Q$라 하자. 점 $P$의 $x$좌표가 $2+\\sqrt{3}$일 때, $a-b$의 값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "두 이차함수의 교점의 $x$좌표는 방정식\n$$x^2-2x+3=-x^2+ax+b \\implies 2x^2-(a+2)x+(3-b)=0$$\n의 두 실근이다.\n유리수 $a, b$에 대하여 계수가 모두 유리수이므로 한 근이 $2+\\sqrt{3}$이면 다른 한 근은 $2-\\sqrt{3}$이다.\n근과 계수의 관계에 의하여\n두 근의 합: $(2+\\sqrt{3})+(2-\\sqrt{3})=4=\\dfrac{a+2}{2} \\implies a=6$\n두 근의 곱: $(2+\\sqrt{3})(2-\\sqrt{3})=1=\\dfrac{3-b}{2} \\implies b=1$\n따라서 $a-b=6-1=5$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "아래로 볼록한 포물선 y=x^2-2x+3과 위로 볼록한 포물선 y=-x^2+6x+1이 두 점 P, Q에서 만나는 좌표평면 그래프가 필요함",
      "constructionSpec": {
        "kind": "two_parabolas_intersection",
        "xRange": [
          -1,
          6
        ],
        "yRange": [
          -2,
          12
        ],
        "curves": [
          {
            "expr": "x^2 - 2*x + 3",
            "label": "y = x^2-2x+3"
          },
          {
            "expr": "-x^2 + 6*x + 1",
            "label": "y = -x^2+ax+b"
          }
        ],
        "intersections": [
          {
            "x": 0.268,
            "y": 2.536,
            "label": "Q"
          },
          {
            "x": 3.732,
            "y": 9.464,
            "label": "P"
          }
        ],
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리계수 연립이차방정식의 켤레근 성질과 근과 계수의 관계만으로 계수를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 교점 연립방정식에서 켤레근 $2\\pm\\sqrt{3}$으로 $a-b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "연립방정식 $2x^2-(a+2)x+(3-b)=0$의 유리계수 켤레근 $2\\pm\\sqrt{3}$에 근과 계수의 관계를 적용한다.",
    "decisiveStep": "두 이차항을 합칠 때 최고차항 계수가 $2$가 됨을 빠뜨리지 않고 분모에 반영한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 두 포물선 교점의 유리계수 켤레근 성질 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "두 이차함수의 교점의 $x$좌표는",
            "evidenceType": "IMPLIED",
            "justification": "두 포물선의 교점을 연립방정식의 근으로 해석함"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "2x^2-(a+2)x+(3-b)=0",
            "evidenceType": "IMPLIED",
            "justification": "유리계수 이차방정식의 켤레근과 근과 계수의 관계를 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $y=x^2-2x+3$과 $y=-x^2+ax+b$의 그래프가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 포물선을 연립한 유리계수 방정식의 켤레근에 근과 계수의 관계를 적용함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "rpmPrimaryRecordId": "H1-RPM-035"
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
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "복소수 $z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)에 대하여 $(1+i)z=(1-i)\\overline{z}$가 성립할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [4점]\n<보기>\nㄱ. $z+\\overline{z}=2a$\nㄴ. $\\dfrac{z}{\\overline{z}}=-i$\nㄷ. $z^2+(\\overline{z})^2=0$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$(1+i)(a+bi)=(a-b)+(a+b)i$이고 $(1-i)(a-bi)=(a-b)-(a+b)i$이다.\n두 복소수가 같으므로 $a+b=-(a+b)$, 즉 $a+b=0$에서 $b=-a$이다.\n따라서 $z=a(1-i)$, $\\overline{z}=a(1+i)$이다.\nㄱ. $z+\\overline{z}=a(1-i)+a(1+i)=2a$이다. (참)\nㄴ. $\\dfrac{z}{\\overline{z}}=\\dfrac{a(1-i)}{a(1+i)}=\\dfrac{(1-i)^2}{2}=-i$이다. (참)\nㄷ. $z^2+(\\overline{z})^2=a^2(1-i)^2+a^2(1+i)^2=a^2(-2i+2i)=0$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 조건으로 실수부·허수부 관계를 찾고 켤레복소수 성질의 진위를 판정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 전개와 상등 조건 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건식을 $(1+i)z=(1-i)\\overline{z}$로 바꾸어 $b=-a$를 도출하고 켤레복소수 연산을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(1+i)z=(1-i)\\overline{z}$를 전개해 $a+b=0$ ($b=-a$)을 얻은 뒤 $z=a(1-i)$를 각 보기에 대입한다.",
    "decisiveStep": "$a, b$가 $0$이 아닌 실수이므로 $\\dfrac{z}{\\overline{z}}$ 계산 시 $a$가 약분되어 $-i$가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-024(DIRECT_ACTIVE): (1+i)z=(1-i)z̄ 조건에서 실수부·허수부 관계 도출"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
            "quote": "($a$, $b$는 $0$이 아닌 실수)에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "주어진 등식의 실수부·허수부 비교로 b=-a를 구하고 각 보기를 검증함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-024"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차방정식"
    ],
    "content": "이차함수 $f(x)$에 대하여 $x$에 대한 방정식 $f(x)+3x-2=0$의 두 근을 $\\alpha$, $\\beta$라 하자. $\\alpha+\\beta=2$, $\\alpha\\beta=5$이고 $f(1)=7$일 때, $f(3)$의 값을 구하면? [4.2점]",
    "choices": [
      "$5$",
      "$9$",
      "$11$",
      "$13$",
      "$30$"
    ],
    "answer": "②",
    "solution": "$f(x)+3x-2=0$의 두 근이 $\\alpha, \\beta$이고 $\\alpha+\\beta=2$, $\\alpha\\beta=5$이므로 최고차항 계수를 $a$ ($a\\ne 0$)라 하면\n$$f(x)+3x-2=a(x^2-2x+5)$$\n$f(1)=7$이므로 $x=1$을 대입하면\n$$f(1)+3(1)-2=a(1-2+5) \\implies 7+1=4a \\implies a=2$$\n따라서 $f(x)=2(x^2-2x+5)-3x+2=2x^2-7x+12$이다.\n그러므로 $f(3)=2\\cdot 3^2-7\\cdot 3+12=18-21+12=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근 합·곱으로 차의 다항식을 세운 뒤 한 점 함숫값으로 최고차항 계수를 확정해 f(3)을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 작성과 대입 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 차 방정식의 근의 합·곱 및 함숫값으로 $f(x)$를 완전히 복원하는 심화 문항이다.",
    "level": "중상",
    "primaryMethod": "$f(x)+3x-2=a(x^2-2x+5)$로 두고 $f(1)=7$을 대입해 $a=2$를 구한 뒤 $f(3)$을 계산한다.",
    "decisiveStep": "$f(x)$의 최고차항 계수 $a$가 $1$이 아닐 수 있으므로 미지수 $a$를 반드시 도입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): 차의 방정식 근 합·곱으로 이차함수 복원"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$에 대하여"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "f(x)+3x-2=a(x^2-2x+5)",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수의 관계를 이용해 이차식 인수를 구성함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "$f(1)=7$일 때, $f(3)$의 값을 구하면?"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 근의 합·곱으로 f(x)+3x-2를 세우고 f(1)=7로 최고차항 계수를 결정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_MULTI_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": null,
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값"
    ],
    "content": "최고차항의 계수가 양수인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(6)$의 값을 구하면? [4.2점]\n(가) $x$에 대한 방정식 $f(x)=0$의 두 근은 $-1$과 $5$이다.\n(나) $-3\\le x\\le 1$에서 이차함수 $f(x)$의 최솟값은 $-24$이다.",
    "choices": [
      "$21$",
      "$18$",
      "$14$",
      "$7$",
      "$3$"
    ],
    "answer": "①",
    "solution": "조건 (가)에 의하여 $f(x)=a(x+1)(x-5)$ ($a>0$)로 놓을 수 있다.\n축은 $x=\\dfrac{-1+5}{2}=2$이고 아래로 볼록하므로 구간 $-3\\le x\\le 1$에서 $f(x)$는 감소한다.\n따라서 최솟값은 $x=1$일 때 나타나므로 조건 (나)에 의하여\n$$f(1)=a(1+1)(1-5)=-8a=-24 \\implies a=3$$\n그러므로 $f(x)=3(x+1)(x-5)$이고, $f(6)=3(6+1)(6-5)=21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 영점과 최고차항 부호 조건으로 이차함수를 설정한 뒤 축 밖 구간 최솟값으로 계수를 결정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수형 식 작성과 구간 단조성 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값 조건을 최솟값 조건으로 전환하고 최고차항 양수 조건을 명시해 유일성을 확보한 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=a(x+1)(x-5)$ ($a>0$)의 축 $x=2$가 구간 $-3\\le x\\le 1$ 오른쪽에 있으므로 $f(1)=-24$에서 $a$를 구한다.",
    "decisiveStep": "축 $x=2$의 왼쪽 구간 $[-3, 1]$에서 아래로 볼록한 함수가 감소함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 두 영점과 축 밖 구간 최솟값으로 이차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "최고차항의 계수가 양수인 이차함수 $f(x)$가"
          }
        ],
        "method": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이차함수 $f(x)$의 최솟값은 $-24$이다."
          }
        ],
        "given": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축은 $x=\\dfrac{-1+5}{2}=2$이고",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축과 구간 [-3, 1]의 위치 비교로 최솟값 지점을 찾음"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 영점으로 식을 세우고 축 왼쪽 구간의 최솟값 f(1)=-24로 계수를 결정함"
      },
      "steps": [],
      "scenarioNote": ""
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": null,
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "중근",
      "나머지정리"
    ],
    "content": "이차식 $f(x)$와 일차식 $g(x)$가 다음 조건을 만족시킨다.\n(가) 방정식 $f(x)-g(x)=0$이 중근 $-2$를 갖는다.\n(나) 두 다항식 $f(x)$, $g(x)$를 $x-1$로 나누었을 때의 나머지는 각각 $11$, $2$이다.\n다항식 $f(x)-g(x)$를 $x+4$로 나누었을 때의 나머지를 구하면? [4.2점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$f(x)$가 이차식이고 $g(x)$가 일차식이므로 $f(x)-g(x)$는 이차식이다.\n조건 (가)에 의하여 방정식 $f(x)-g(x)=0$이 중근 $-2$를 가지므로 최고차항 계수를 $a$ ($a\\ne 0$)라 하면\n$$f(x)-g(x)=a(x+2)^2$$\n조건 (나)에 의하여 $f(1)=11$, $g(1)=2$이므로 $x=1$을 대입하면\n$$f(1)-g(1)=11-2=9=a(1+2)^2=9a \\implies a=1$$\n따라서 $f(x)-g(x)=(x+2)^2$이고, 이를 $x+4$로 나누었을 때의 나머지는\n$$f(-4)-g(-4)=(-4+2)^2=4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식과 일차식의 차가 중근을 갖는다는 조건과 나머지정리를 결합해 식을 확정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 설정과 나머지정리 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 $-2$와 양수 나머지 조건을 결합해 $f(x)-g(x)$의 식을 확정하는 심화 문항이다.",
    "level": "중상",
    "primaryMethod": "$f(x)-g(x)=a(x+2)^2$으로 놓고 $f(1)-g(1)=9$를 대입해 $a=1$을 구한 뒤 $x=-4$를 대입한다.",
    "decisiveStep": "$f(x)-g(x)$가 이차식이며 중근 $-2$를 가지므로 $(x+2)^2$을 인수로 가짐을 포착한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-012(DIRECT_ACTIVE): 중근 조건과 나머지정리 결합으로 f(x)-g(x) 결정"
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
            "term": "중근",
            "src": "stem",
            "quote": "방정식 $f(x)-g(x)=0$이 중근 $-2$를 갖는다."
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $f(x)$, $g(x)$를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "f(x)-g(x)=a(x+2)^2으로 두고 나머지정리 조건으로 a를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_ROOT_VERTEX",
    "rpmPrimaryRecordId": "H1-RPM-012",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": null,
    "category": "여러 가지 부등식",
    "tags": [
      "연립부등식",
      "부등식"
    ],
    "content": "어느 제과점에서 주문받은 쿠키 전체를 상자에 담기 위해 하루에 $12$상자씩 포장하면 $18$일째에 모두 끝나고, 하루에 $15$상자씩 포장하면 $15$일째에 모두 끝난다. 이 쿠키를 하루에 $16$상자씩 포장하면 며칠째에 모두 끝나는지 구하면? [4.5점]",
    "choices": [
      "$14$일째",
      "$15$일째",
      "$16$일째",
      "$18$일째",
      "$19$일째"
    ],
    "answer": "①",
    "solution": "포장해야 하는 전체 상자의 수를 $N$이라 하자.\n하루에 $12$상자씩 $18$일째에 모두 끝나므로\n$$12\\times 17 < N \\le 12\\times 18 \\implies 204 < N \\le 216$$\n또 하루에 $15$상자씩 $15$일째에 모두 끝나므로\n$$15\\times 14 < N \\le 15\\times 15 \\implies 210 < N \\le 225$$\n두 부등식의 공통 범위는 $210 < N \\le 216$이다.\n각 변을 $16$으로 나누면\n$$\\dfrac{210}{16} < \\dfrac{N}{16} \\le \\dfrac{216}{16} \\implies 13.125 < \\dfrac{N}{16} \\le 13.5$$\n따라서 $13$일 동안 포장한 뒤 남은 양을 $14$일째에 모두 포장하게 되므로 $14$일째에 모두 끝난다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "작업 완료 일수 조건을 연립일차부등식으로 모델링해 새로운 작업 속도의 완료 일수를 구하는 문장제임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립부등식 풀이와 나눗셈 범위 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 실생활 문맥(쿠키 포장)에 완료 일수 연립부등식 모델링을 적용한 문항이다.",
    "level": "중",
    "primaryMethod": "전체 상자 수 $N$에 대해 $204<N\\le 216$과 $210<N\\le 225$의 교집합을 구하고 $16$으로 나눈 범위에서 일수를 판정한다.",
    "decisiveStep": "부등식 범위 $13.125<\\dfrac{N}{16}\\le 13.5$에서 올림하여 $14$일째가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-045(DIRECT_ACTIVE): 작업 완료 일수 연립일차부등식 모델링"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "두 부등식의 공통 범위는 $210 < N \\le 216$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 작업 조건을 연립부등식으로 세워 공통 범위를 구함"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "각 변을 $16$으로 나누면",
            "evidenceType": "IMPLIED",
            "justification": "연립부등식의 각 변을 16으로 나누어 완료 일수를 판정함"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "solution",
            "quote": "전체 상자의 수를 $N$이라 하자.",
            "evidenceType": "IMPLIED",
            "justification": "상자 수 N이 자연수임을 바탕으로 일수를 판정함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 포장 일수 조건을 연립부등식으로 세운 뒤 16으로 나누어 완료 일수를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "rpmPrimaryRecordId": "H1-RPM-046"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": null,
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "교점"
    ],
    "content": "<서술형 1> 최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $10a$의 값을 구하시오. [10점]\n(가) 직선 $y=-4ax-5$와 함수 $y=f(x)$의 그래프가 만나는 두 점의 $x$좌표는 $1$과 $5$이다.\n(나) $1\\le x\\le 5$에서 $f(x)$의 최솟값은 $-19$이다.",
    "choices": [],
    "answer": "$7$",
    "solution": "조건 (가)에 의하여 방정식 $f(x)-(-4ax-5)=0$의 두 근이 $1$과 $5$이므로\n$$f(x)+4ax+5=a(x-1)(x-5)=a(x^2-6x+5)$$\n따라서\n$$f(x)=ax^2-10ax+5a-5=a(x-5)^2-20a-5$$\n$a>0$이고 축 $x=5$가 구간 $1\\le x\\le 5$의 오른쪽 끝점에 속하므로, $1\\le x\\le 5$에서 $f(x)$의 최솟값은 $x=5$일 때 $-20a-5$이다.\n조건 (나)에 의하여\n$$-20a-5=-19 \\implies 20a=14 \\implies a=\\dfrac{7}{10}$$\n따라서 $10a=10\\cdot\\dfrac{7}{10}=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과의 교점 조건으로 이차함수를 세운 뒤 구간 최솟값으로 최고차항 계수를 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차의 함수 작성과 표준형 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 직선 기울기를 음수 $-4a$로 전환해 꼭짓점이 구간 오른쪽 끝점 $x=5$에 위치하도록 설계한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)+4ax+5=a(x-1)(x-5)$를 정리해 축 $x=5$를 찾고 구간 최솟값 $-20a-5=-19$에서 $10a$를 구한다.",
    "decisiveStep": "축이 구간 끝점 $x=5$에 정확히 걸리는 구조임을 표준형 $a(x-5)^2-20a-5$로 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 직선 교점 조건으로 이차함수 작성 후 구간 최솟값으로 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$가"
          }
        ],
        "method": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$f(x)$의 최솟값은 $-19$이다."
          }
        ],
        "given": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축 $x=5$가 구간 $1\\le x\\le 5$의 오른쪽 끝점에 속하므로",
            "evidenceType": "EXPLICIT",
            "justification": "표준형으로 구한 축이 구간의 경계에 속함을 확인해 최솟값을 구함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 함수의 차를 인수형으로 세워 표준형으로 바꾼 뒤 구간 최솟값 조건으로 a를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_MULTI_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "복소수",
      "켤레복소수",
      "이차방정식"
    ],
    "content": "<서술형 2> 실수가 아닌 복소수 $z$에 대하여 $z+\\dfrac{3}{z}=\\dfrac{2}{3}$일 때, $z^3+(\\overline{z})^3=-\\dfrac{q}{p}$이다. $p+q$의 값을 구하시오. (단, $p$, $q$는 서로소인 자연수이고, $\\overline{z}$는 $z$의 켤레복소수이다.) [10점]",
    "choices": [],
    "answer": "$181$",
    "solution": "$z+\\dfrac{3}{z}=\\dfrac{2}{3}$의 양변에 $3z$를 곱하여 정리하면\n$$3z^2-2z+9=0$$\n실계수 이차방정식 $3x^2-2x+9=0$의 판별식은 $\\dfrac{D}{4}=(-1)^2-3\\cdot 9=-26<0$이므로 두 근은 서로 켤레복소수인 허근 $z, \\overline{z}$이다.\n근과 계수의 관계에 의하여\n$$z+\\overline{z}=\\dfrac{2}{3},\\quad z\\overline{z}=3$$\n따라서 곱셈 공식의 변형에 의하여\n$$z^3+(\\overline{z})^3=(z+\\overline{z})^3-3z\\overline{z}(z+\\overline{z})=\\left(\\dfrac{2}{3}\\right)^3-3\\cdot 3\\cdot\\dfrac{2}{3}=\\dfrac{8}{27}-6=-\\dfrac{154}{27}$$\n$27$과 $154$는 서로소이므로 $p=27$, $q=154$이고, $p+q=27+154=181$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 조건식을 실계수 이차방정식으로 변환하여 켤레근 성질과 세제곱의 합을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 변환, 근과 계수의 관계, 곱셈 공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수 근 $z, \\overline{z}$의 합과 곱을 실계수 이차방정식으로부터 이끌어내어 세제곱의 합을 계산하는 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "주어진 식을 $3z^2-2z+9=0$으로 정리한 뒤 실계수 이차방정식의 두 허근 $z, \\overline{z}$에 근과 계수의 관계를 적용한다.",
    "decisiveStep": "판별식 $D<0$으로 실수가 아닌 두 근이 켤레복소수 $z, \\overline{z}$임을 정당화한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "high1.json H1-RPM-031(DIRECT_ACTIVE): 복소수 분수식에서 실계수 이차방정식 켤레근 도출 및 세제곱 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
            "quote": "실계수 이차방정식 $3x^2-2x+9=0$의",
            "evidenceType": "EXPLICIT",
            "justification": "실계수 이차방정식의 두 허근이 서로 켤레복소수임을 적용함"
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
            "term": "곱셈공식",
            "src": "solution",
            "quote": "곱셈 공식의 변형에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "세제곱의 합을 합과 곱으로 변형해 계산함"
          }
        ]
      },
      "reasons": {
        "method": "식을 이차방정식으로 정리해 켤레근 합·곱을 구하고 세제곱의 합을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-031"
  }
];
