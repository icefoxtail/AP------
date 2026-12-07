/* 2022학년도 강남여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_강남여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "22_강남여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "22_강남여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/22_강남여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100.0,
  "generatedAt": "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2.6,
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
    "content": "$(2x^3+3x^2-x)-(4x^2-3x+2)$를 계산한 식에서 $x^2$의 계수와 $x$의 계수의 합은? [2.6점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$(2x^3+3x^2-x)-(4x^2-3x+2)=2x^3-x^2+2x-2$이므로 $x^2$의 계수는 $-1$, $x$의 계수는 $2$이다.\n따라서 두 계수의 합은 $-1+2=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 차를 계산해 $x^2$의 계수와 $x$의 계수의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "괄호를 풀어 동류항을 정리한 뒤 $x^2$과 $x$의 계수를 더한다.",
    "decisiveStep": "$2x^3-x^2+2x-2$에서 계수 $-1$과 $2$의 합 $1$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "괄호를 풀어 동류항을 정리한 뒤 $x^2$과 $x$의 계수를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$(2x^3+3x^2-x)-(4x^2-3x+2)$를"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x^2$의 계수와 $x$의 계수의 합은?"
          }
        ],
        "method": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "$x^2$의 계수는 $-1$, $x$의 계수는 $2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수와"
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
    "rpmPrimaryRecordId": "H1-RPM-002"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 2.8,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "공통인수 묶기"
    ],
    "content": "다음 인수분해 공식 중 옳지 않은 것은? [2.8점]",
    "choices": [
      "$a^2-b^2=(a-b)(a+b)$",
      "$a^3-b^3=(a-b)(a^2+ab+b^2)$",
      "$a^3+b^3=(a+b)(a^2+ab+b^2)$",
      "$a^3-3a^2b+3ab^2-b^3=(a-b)^3$",
      "$a^2+b^2+c^2+2ab+2bc+2ca=(a+b+c)^2$"
    ],
    "answer": "③",
    "solution": "$a^3+b^3=(a+b)(a^2-ab+b^2)$이므로 ③은 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대조만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본 인수분해 공식 중 세제곱 합 공식의 가운데 항 부호 오류를 가려내는 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 개의 인수분해 공식을 확인하고 $a^3+b^3$의 부호 오류를 찾는다.",
    "decisiveStep": "$(a+b)(a^2+ab+b^2)$가 아니라 $(a+b)(a^2-ab+b^2)$임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "공통인수 묶기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "다섯 개의 인수분해 공식을 확인하고 $a^3+b^3$의 부호 오류를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다음 인수분해 공식 중"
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
            "term": "공식",
            "src": "stem",
            "quote": "다음 인수분해 공식 중",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해 공식 중"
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
    "rpmPrimaryRecordId": "H1-RPM-013"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.0,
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
    "content": "이차함수 $y=ax^2+bx+c$의 그래프와 $x$축의 위치 관계에 대한 설명 중 옳은 것은? (단, $D=b^2-4ac$) [3.0점]",
    "choices": [
      "$D>0$이면 $x$축과 한 점에서 만난다.",
      "$D=0$이면 $x$축과 만나지 않는다.",
      "$D<0$이면 $x$축과 서로 다른 두 점에서 만난다.",
      "$D\\ge 0$이면 $x$축과 적어도 한 점에서 만난다.",
      "$a>0$이고 $D<0$이면 모든 실수 $x$에 대하여 $y<0$이다."
    ],
    "answer": "④",
    "solution": "$D>0$이면 서로 다른 두 점, $D=0$이면 한 점(접함), $D<0$이면 만나지 않는다.\n따라서 $D\\ge 0$이면 $x$축과 적어도 한 점에서 만나므로 ④가 옳다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 x축 위치 관계 개념 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 성질 대조만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프와 $x$축의 교점 개수 및 판별식 부호의 관계를 판정하는 개념 문항이다.",
    "level": "하",
    "primaryMethod": "판별식 $D>0, D=0, D<0$일 때 $x$축과의 교점 개수를 각각 확인한다.",
    "decisiveStep": "$D\\ge 0$이면 실근이 $1$개 또는 $2$개이므로 $x$축과 적어도 한 점에서 만남을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "판별식 $D>0, D=0, D<0$일 때 $x$축과의 교점 개수를 각각 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=ax^2+bx+c$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "stem",
            "quote": "(단, $D=b^2-4ac$)",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "적어도 한 점에서 만나므로",
            "evidenceType": "IMPLIED",
            "justification": "D>=0일 때 x축과의 교점이 1개 이상임"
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
    "rpmPrimaryRecordId": "H1-RPM-034"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "이차함수 $y=-x^2+4x+1$에 대하여 $0\\le x\\le 3$의 범위에서 최댓값과 최솟값의 차는? [3.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$y=-x^2+4x+1=-(x-2)^2+5$이다.\n$0\\le x\\le 3$에서 축 $x=2$가 구간 안에 있으므로 $x=2$일 때 최댓값 $5$, 축에서 더 먼 $x=0$일 때 최솟값 $1$을 갖는다.\n따라서 최댓값과 최솟값의 차는 $5-1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 제한 구간 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 $0 \\le x \\le 3$에서 위로 볼록한 이차함수의 최댓값과 최솟값의 차를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=-(x-2)^2+5$에서 축 $x=2$일 때 최댓값 $5$, 끝점 $x=0$일 때 최솟값 $1$을 구한다.",
    "decisiveStep": "$5-1=4$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-(x-2)^2+5$에서 축 $x=2$일 때 최댓값 $5$, 끝점 $x=0$일 때 최솟값 $1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+4x+1$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "최댓값과 최솟값의 차는?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-(x-2)^2+5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "표준형 변환으로 꼭짓점과 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$0\\le x\\le 3$의 범위에서"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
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
    "content": "다항식 $P(x)=2x^3-x^2+3x-5$를 $x+1$로 나누었을 때의 나머지는? [3.4점]",
    "choices": [
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$",
      "$-7$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $P(-1)=2(-1)^3-(-1)^2+3(-1)-5=-2-1-3-5=-11$이다.",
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
    "difficultyReason": "삼차다항식을 $x+1$로 나눈 나머지를 나머지정리로 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "나머지정리에 의하여 $P(-1)$을 계산한다.",
    "decisiveStep": "$P(-1)=-2-1-3-5=-11$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "나머지정리에 의하여 $P(-1)$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=2x^3-x^2+3x-5$를"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지는?"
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
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의"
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
    "rpmPrimaryRecordId": "H1-RPM-009"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차방정식 $2x^2-4x+a-3=0$이 중근을 가질 때, 실수 $a$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "중근을 가지므로 판별식 $\\dfrac{D}{4}=(-2)^2-2(a-3)=4-2a+6=10-2a=0$에서 $a=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 중근 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $2$인 이차방정식이 중근을 가질 판별식 조건을 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$D/4=(-2)^2-2(a-3)=0$을 풀어 $a$를 구한다.",
    "decisiveStep": "$10-2a=0 \\implies a=5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$D/4=(-2)^2-2(a-3)=0$을 풀어 $a$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-4x+a-3=0$이"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-2)^2-2(a-3)=4-2a+6=10-2a=0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 가질 때"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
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
    "content": "이차방정식 $x^2-5x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^2-\\alpha\\beta+\\beta^2$의 값은? [3.6점]",
    "choices": [
      "$16$",
      "$18$",
      "$19$",
      "$22$",
      "$25$"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=3$이다.\n따라서 $\\alpha^2-\\alpha\\beta+\\beta^2=(\\alpha+\\beta)^2-3\\alpha\\beta=5^2-3\\cdot 3=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대칭식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 합과 곱을 구한 뒤 $\\alpha^2-\\alpha\\beta+\\beta^2$을 대칭식으로 변형해 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(\\alpha+\\beta)^2-3\\alpha\\beta$에 $\\alpha+\\beta=5, \\alpha\\beta=3$을 대입한다.",
    "decisiveStep": "$5^2-3\\cdot 3=16$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$(\\alpha+\\beta)^2-3\\alpha\\beta$에 $\\alpha+\\beta=5, \\alpha\\beta=3$을 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+3=0$의 두 근을"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\alpha^2-\\alpha\\beta+\\beta^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "=(\\alpha+\\beta)^2-3\\alpha\\beta=",
            "evidenceType": "IMPLIED",
            "justification": "주어진 식을 합과 곱의 대칭식으로 변형함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$\\alpha+\\beta=5$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-029"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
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
    "content": "$x$에 대한 삼차방정식 $x^3-ax^2-x+6=0$의 세 근을 $-1$, $\\alpha$, $\\beta$라 할 때, $a+\\alpha+\\beta$의 값은? (단, $a$는 상수이다.) [3.6점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "②",
    "solution": "한 근이 $-1$이므로 $-1-a+1+6=0 \\implies a=6$이다.\n삼차방정식의 근과 계수의 관계에 의하여 $-1+\\alpha+\\beta=a=6 \\implies \\alpha+\\beta=7$이다.\n따라서 $a+\\alpha+\\beta=6+7=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 한 근 $-1$을 대입해 $a$를 구한 뒤 세 근의 합 관계로 $a+\\alpha+\\beta$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=-1$ 대입으로 $a=6$을 구하고 $-1+\\alpha+\\beta=a$에서 $\\alpha+\\beta=7$을 구한다.",
    "decisiveStep": "$a=6, \\alpha+\\beta=7$에서 $a+\\alpha+\\beta=13$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$x=-1$ 대입으로 $a=6$을 구하고 $-1+\\alpha+\\beta=a$에서 $\\alpha+\\beta=7$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-ax^2-x+6=0$의 세 근을"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+\\alpha+\\beta$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "삼차방정식의 근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$는 상수이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_DEGREE_EQUATION_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "다음 다항식의 인수분해 중 옳은 것은? [3.8점]",
    "choices": [
      "$x^2-6xy+9y^2=(x+3y)^2$",
      "$27x^3-8=(3x-2)(9x^2-6x+4)$",
      "$x^3-2x^2-5x+6=(x-1)(x+2)(x-3)$",
      "$(x+y+1)(x+y-3)+3=(x+y)^2$",
      "$x^4-5x^2+4=(x^2-1)(x^2+4)$"
    ],
    "answer": "③",
    "solution": "① $(x-3y)^2$, ② $(3x-2)(9x^2+6x+4)$, ④ $(x+y)(x+y-2)$, ⑤ $(x^2-1)(x^2-4)$이다.\n③ $(x-1)(x+2)(x-3)=(x-1)(x^2-x-6)=x^3-2x^2-5x+6$이므로 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여러 다항식의 인수분해 결과 중 인수정리·공식 적용이 옳은 것을 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "각 선택지의 우변을 전개하거나 좌변을 인수분해하여 일치 여부를 확인한다.",
    "decisiveStep": "$x^3-2x^2-5x+6=(x-1)(x^2-x-6)=(x-1)(x+2)(x-3)$이 옳음을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "각 선택지의 우변을 전개하거나 좌변을 인수분해하여 일치 여부를 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다음 다항식의 인수분해 중"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해 중",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식의 인수분해 중"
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
    "rpmPrimaryRecordId": "H1-RPM-014"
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
    "content": "등식 $(2x-y)-6i=4+2yi$가 성립할 때, 두 실수 $x$, $y$에 대하여 $xy$의 값은? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$-3$",
      "$-\\dfrac{3}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "②",
    "solution": "복소수가 서로 같을 조건에 의하여 $2x-y=4$, $2y=-6$이다.\n$y=-3$을 대입하면 $2x+3=4 \\implies x=\\dfrac{1}{2}$이므로 $xy=\\dfrac{1}{2}\\cdot(-3)=-\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수가 서로 같을 조건으로 두 실수 $x, y$를 구해 곱 $xy$를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$2x-y=4$, $2y=-6$을 연립해 $y=-3, x=\\frac{1}{2}$을 구한다.",
    "decisiveStep": "$xy=\\frac{1}{2}\\cdot(-3)=-\\frac{3}{2}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$2x-y=4$, $2y=-6$을 연립해 $y=-3, x=\\frac{1}{2}$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(2x-y)-6i=4+2yi$가"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$xy$의 값은?"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "실수부와 허수부를 각각 비교함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $x$, $y$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-022"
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
    "content": "이차함수 $y=x^2+ax+2$의 그래프와 직선 $y=-x+b$가 만나는 두 점의 $x$좌표가 $-2$, $3$일 때, 실수 $a$, $b$에 대하여 $a-b$의 값은? [4.1점]",
    "choices": [
      "$-10$",
      "$-6$",
      "$6$",
      "$10$",
      "$14$"
    ],
    "answer": "①",
    "solution": "두 식을 연립하면 $x^2+(a+1)x+(2-b)=0$이고 두 근이 $-2, 3$이므로\n$-2+3=-(a+1) \\implies a=-2$, $(-2)\\cdot 3=2-b \\implies b=8$이다.\n따라서 $a-b=-2-8=-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선 교점 계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점의 $x$좌표로부터 연립이차방정식의 두 근의 합·곱을 이용해 $a-b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+(a+1)x+(2-b)=0$의 두 근이 $-2, 3$임을 근과 계수의 관계에 적용한다.",
    "decisiveStep": "$a=-2, b=8$을 구해 $a-b=-10$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$x^2+(a+1)x+(2-b)=0$의 두 근이 $-2, 3$임을 근과 계수의 관계에 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax+2$의 그래프와"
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
            "quote": "두 근이 $-2, 3$이므로",
            "evidenceType": "IMPLIED",
            "justification": "연립이차방정식의 두 근의 합과 곱을 이용함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$에 대하여"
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
    "rpmPrimaryRecordId": "H1-RPM-035"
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
    "content": "세 다항식 $A=x^2+xy-2y^2$, $B=2x^2-3xy+y^2$, $C=-x^2+2xy-y^2$에 대하여 $2(A-B)+C$를 계산하면? [4.3점]",
    "choices": [
      "$-3x^2+6xy-7y^2$",
      "$-3x^2+10xy-5y^2$",
      "$-x^2+10xy-7y^2$",
      "$-3x^2+10xy-7y^2$",
      "$3x^2-10xy+7y^2$"
    ],
    "answer": "④",
    "solution": "$A-B=(x^2+xy-2y^2)-(2x^2-3xy+y^2)=-x^2+4xy-3y^2$이므로\n$2(A-B)+C=2(-x^2+4xy-3y^2)+(-x^2+2xy-y^2)=-3x^2+10xy-7y^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 다항식의 덧셈과 뺄셈 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 이차다항식의 선형결합 $2(A-B)+C$를 정확히 계산해 동류항을 정리하는 문항이다.",
    "level": "중",
    "primaryMethod": "$A-B$를 먼저 계산한 뒤 $2$배하여 $C$를 더한다.",
    "decisiveStep": "$2(-x^2+4xy-3y^2)+(-x^2+2xy-y^2)=-3x^2+10xy-7y^2$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$A-B$를 먼저 계산한 뒤 $2$배하여 $C$를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=x^2+xy-2y^2$,"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$2(A-B)+C$를 계산하면?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "=-3x^2+10xy-7y^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "괄호를 풀고 동류항끼리 모아서 정리함"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=x^2+xy-2y^2$,"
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
    "rpmPrimaryRecordId": "H1-RPM-002"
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
    "content": "삼차식 $P(x)$에 대하여 $P(x)+4$는 $(x-1)^2$으로 나누어떨어지고, $5-P(x)$는 $x^2-4$로 나누어떨어진다. 이때 $P(0)$의 값은? [4.4점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$P(x)+4$가 $(x-1)^2$으로 나누어떨어지므로 $P(x)=(x-1)^2(ax+b)-4$ ($a, b$는 상수)라 하자.\n$5-P(x)$가 $x^2-4=(x-2)(x+2)$로 나누어떨어지므로 $P(2)=5$, $P(-2)=5$이다.\n$P(2)=(2-1)^2(2a+b)-4=5 \\implies 2a+b=9$\n$P(-2)=(-2-1)^2(-2a+b)-4=5 \\implies 9(-2a+b)=9 \\implies -2a+b=1$\n두 식을 연립하면 $2b=10 \\implies b=5, a=2$이므로 $P(x)=(x-1)^2(2x+5)-4$이고 $P(0)=1\\cdot 5-4=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 인수정리 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 설정과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식 $P(x)$의 두 인수 조건으로부터 $P(x)=(x-1)^2(ax+b)-4$를 세우고 $x=2, -2$ 대입으로 $P(0)$을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$P(x)=(x-1)^2(ax+b)-4$에 $P(2)=5$, $P(-2)=5$를 대입해 $a, b$를 연립한다.",
    "decisiveStep": "$2a+b=9$, $9(-2a+b)=9$에서 $a=2, b=5$를 구해 $P(0)=1$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(x)=(x-1)^2(ax+b)-4$에 $P(2)=5$, $P(-2)=5$를 대입해 $a, b$를 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차식 $P(x)$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$P(0)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(2)=5$, $P(-2)=5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x^2-4로 나누어떨어지는 조건을 함숫값으로 변환함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$(x-1)^2$으로 나누어떨어지고,"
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
    "rpmPrimaryRecordId": "H1-RPM-010"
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
    "content": "$a$, $b$가 정수이고 $n$이 $60$ 이하의 자연수일 때, 다항식 $x^3+(ab-1)x+n$ 중에서 $(x-1)(x-a)(x-b)$의 꼴로 인수분해되는 다항식의 개수는? [4.5점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$(x-1)(x-a)(x-b)=x^3-(1+a+b)x^2+(a+b+ab)x-ab$이다.\n$x^3+(ab-1)x+n$과 계수를 비교하면 $1+a+b=0 \\implies b=-a-1$이고, $n=-ab=a(a+1)$이다.\n$1\\le a(a+1)\\le 60$을 만족시키는 $n$은 $1\\cdot 2=2, 2\\cdot 3=6, 3\\cdot 4=12, 4\\cdot 5=20, 5\\cdot 6=30, 6\\cdot 7=42, 7\\cdot 8=56$이므로 서로 다른 다항식의 개수는 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 인수분해 개수 카운팅 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수비교와 자연수 범위 나열만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 계수 비교로 $a+b=-1$과 $n=-ab=a(a+1)$을 이끌어낸 뒤 $1 \\le n \\le 60$을 만족하는 다항식 개수를 세는 문항이다.",
    "level": "상",
    "primaryMethod": "$(x-1)(x-a)(x-b)$를 전개해 $x^2$ 계수 $0$에서 $a+b=-1$, 상수항에서 $n=a(a+1)$을 얻는다.",
    "decisiveStep": "$1 \\le a(a+1) \\le 60$인 연속 정수의 곱 $2, 6, 12, 20, 30, 42, 56$의 $7$개를 센다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$(x-1)(x-a)(x-b)$를 전개해 $x^2$ 계수 $0$에서 $a+b=-1$, 상수항에서 $n=a(a+1)$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3+(ab-1)x+n$ 중에서"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "다항식의 개수는?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$n$이 $60$ 이하의 자연수일 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-014"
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
    "content": "복소수 $z=a+bi$ ($a, b$는 실수)에 대하여 $\\dfrac{z-9}{z-1}$의 허수부분이 $1$일 때, $(z-1-4i)\\overline{(z-1-4i)}$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$8$",
      "$12$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$z-1=x+yi$ ($x=a-1, y=b$는 실수)라 하면\n$\\dfrac{z-9}{z-1}=1-\\dfrac{8}{x+yi}=1-\\dfrac{8(x-yi)}{x^2+y^2}=\\left(1-\\dfrac{8x}{x^2+y^2}\\right)+\\dfrac{8y}{x^2+y^2}i$\n허수부분이 $1$이므로 $\\dfrac{8y}{x^2+y^2}=1 \\implies x^2+y^2-8y=0 \\implies x^2+(y-4)^2=16$이다.\n따라서 $(z-1-4i)\\overline{(z-1-4i)}=\\{x+(y-4)i\\}\\{x-(y-4)i\\}=x^2+(y-4)^2=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 분수식과 켤레곱 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 실수화와 식 변형만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 분수식 $\\frac{z-9}{z-1}$의 허수부분 조건으로부터 $(a-1)^2+(b-4)^2=16$을 유도하고 켤레복소수 곱으로 해석하는 문항이다.",
    "level": "상",
    "primaryMethod": "$w=z-1=x+yi$로 두고 $1-\\frac{8}{w}$의 허수부분 $\\frac{8y}{x^2+y^2}=1$을 정리한다.",
    "decisiveStep": "$x^2+(y-4)^2=16$임을 보여 $(z-1-4i)\\overline{(z-1-4i)}=16$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$w=z-1=x+yi$로 두고 $1-\\frac{8}{w}$의 허수부분 $\\frac{8y}{x^2+y^2}=1$을 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$ ($a, b$는 실수)에 대하여"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$(z-1-4i)\\overline{(z-1-4i)}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "유리화",
            "src": "solution",
            "quote": "1-\\dfrac{8(x-yi)}{x^2+y^2}=",
            "evidenceType": "IMPLIED",
            "justification": "분모에 켤레복소수를 곱해 허수부분을 분리함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a, b$는 실수"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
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
      "근으로 방정식 구성"
    ],
    "content": "반지름의 길이가 $r$인 원 $O$에서 선분 $AC$와 원의 두 교점을 $B$, $C$라 하고(단, 네 점은 $A, B, D, C$ 순), 원의 중심 $O$에서 선분 $BC$에 내린 수선의 발을 $D$라 하자. $\\overline{AD}=3r$, $\\overline{OD}=a$일 때, $\\overline{AC}$와 $\\overline{AB}$를 두 근으로 하는 이차방정식은? [4.6점]",
    "choices": [
      "$x^2+6rx+a^2+8r^2=0$",
      "$x^2-6rx+a^2-8r^2=0$",
      "$x^2-6rx-a^2+8r^2=0$",
      "$x^2-6rx+a^2+8r^2=0$",
      "$x^2-3rx+a^2+8r^2=0$"
    ],
    "answer": "④",
    "solution": "원의 중심 $O$에서 현 $BC$에 내린 수선의 발 $D$는 $BC$를 이등분하므로 $\\overline{BD}=\\overline{DC}=\\sqrt{r^2-a^2}$이다.\n따라서 $\\overline{AC}=3r+\\sqrt{r^2-a^2}$, $\\overline{AB}=3r-\\sqrt{r^2-a^2}$이다.\n두 선분 길이의 합은 $6r$, 곱은 $(3r)^2-(r^2-a^2)=a^2+8r^2$이므로 구하는 이차방정식은 $x^2-6rx+a^2+8r^2=0$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_중간_고1_유사2/q16-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_중간_고1_유사2/q16-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 현의 수직이등분선 성질과 피타고라스 정리로 $\\overline{BD}=\\sqrt{r^2-a^2}$을 구한 뒤 $\\overline{AC}, \\overline{AB}$를 두 근으로 하는 이차방정식을 세우는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{BD}=\\overline{DC}=\\sqrt{r^2-a^2}$이므로 $\\overline{AC}=3r+\\sqrt{r^2-a^2}$, $\\overline{AB}=3r-\\sqrt{r^2-a^2}$의 합과 곱을 구한다.",
    "decisiveStep": "합 $6r$과 곱 $9r^2-(r^2-a^2)=a^2+8r^2$으로 $x^2-6rx+a^2+8r^2=0$을 작성한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\overline{BD}=\\overline{DC}=\\sqrt{r^2-a^2}$이므로 $\\overline{AC}=3r+\\sqrt{r^2-a^2}$, $\\overline{AB}=3r-\\sqrt{r^2-a^2}$의 합과 곱을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "반지름의 길이가 $r$인 원 $O$에서"
          },
          {
            "term": "선분",
            "src": "stem",
            "quote": "선분 $BC$에 내린 수선의 발을 $D$라 하자."
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "두 선분 길이의 합은 $6r$,",
            "evidenceType": "IMPLIED",
            "justification": "두 근의 합과 곱으로 이차방정식을 구성함"
          }
        ],
        "condition": [
          {
            "term": "직각",
            "src": "solution",
            "quote": "수선의 발 $D$는",
            "evidenceType": "IMPLIED",
            "justification": "중심에서 현에 내린 수선 조건"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_ROOT_COEFFICIENT_RELATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "image": "assets/images/22_강남여고_1학기_중간_고1_유사2/q16-problem.svg",
    "imageAlt": "A, B, D, C는 한 직선의 그 순서이고, OD는 BC에 수직이다. AD=3r, OD=a, OC=r을 나타낸다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_중간_고1_유사2/q16-problem.plan.json",
    "solutionImage": "assets/images/22_강남여고_1학기_중간_고1_유사2/q16-solution.svg",
    "solutionImageAlt": "D가 현 BC를 이등분한다. 직각삼각형 ODC에서 OC가 빗변이고 OD와 DC가 두 직각변이다.",
    "solutionImageSize": "full"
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
    "wide": true,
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
    "content": "실수 계수를 갖는 사차식 $f(x)$가 다음 조건을 만족시킬 때, $f(3)$의 값은? [4.7점]\n(가) $f(x)$의 최고차항의 계수는 $1$이다.\n(나) $f(x)$의 삼차항의 계수는 $0$이다.\n(다) $1-2i$는 방정식 $f(x)=0$의 한 근이며, 방정식 $f(x)=0$은 실수인 중근을 갖는다. (단, $i=\\sqrt{-1}$)",
    "choices": [
      "$64$",
      "$96$",
      "$128$",
      "$144$",
      "$160$"
    ],
    "answer": "③",
    "solution": "$f(x)$의 계수가 실수이고 한 근이 $1-2i$이므로 $1+2i$도 근이다. 두 근이 $1\\pm 2i$인 이차식은 $x^2-2x+5$이다.\n실수인 중근을 $\\alpha$라 하면 $f(x)=(x^2-2x+5)(x-\\alpha)^2$이다.\n(나)에서 $x^3$의 계수가 $-2\\alpha-2=0$이므로 $\\alpha=-1$이다.\n따라서 $f(x)=(x^2-2x+5)(x+1)^2$이므로 $f(3)=(9-6+5)(3+1)^2=8\\cdot 16=128$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식 켤레근 및 중근 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 구성과 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실계수 사차방정식의 복소수 켤레근과 실수 중근 조건, 삼차항 계수 $0$ 조건을 결합해 $f(x)$를 결정하고 $f(3)$을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=(x^2-2x+5)(x-\\alpha)^2$을 전개한 뒤 $x^3$ 계수 $-2\\alpha-2=0$에서 $\\alpha=-1$을 구한다.",
    "decisiveStep": "$f(x)=(x^2-2x+5)(x+1)^2$을 구해 $f(3)=8\\cdot 16=128$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$f(x)=(x^2-2x+5)(x-\\alpha)^2$을 전개한 뒤 $x^3$ 계수 $-2\\alpha-2=0$에서 $\\alpha=-1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "사차식 $f(x)$가 다음 조건을 만족시킬 때,"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$f(x)=(x^2-2x+5)(x-\\alpha)^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "켤레근 이차식과 중근 완전제곱식으로 사차식을 구성함"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "실수인 중근을 갖는다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-039"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "$x$, $y$에 대한 이차식 $x^2+4xy+3y^2+2ax+2ay+a^2-b^2-c^2$이 $x$, $y$에 대한 두 일차식의 곱으로 인수분해될 때, 양수 $a$, $b$, $c$를 세 변의 길이로 하는 삼각형은 어떤 삼각형인가? [5.0점]",
    "choices": [
      "$a=b$인 이등변삼각형",
      "$b=c$인 이등변삼각형",
      "빗변의 길이가 $b$인 직각삼각형",
      "빗변의 길이가 $a$인 직각삼각형",
      "빗변의 길이가 $c$인 직각삼각형"
    ],
    "answer": "④",
    "solution": "$x$에 대하여 내림차순으로 정리하면 $x^2+2(2y+a)x+(3y^2+2ay+a^2-b^2-c^2)$이다.\n두 일차식의 곱으로 인수분해되려면 $x$에 대한 이차식의 판별식 $\\dfrac{D_x}{4}=(2y+a)^2-(3y^2+2ay+a^2-b^2-c^2)=y^2+2ay+b^2+c^2$이 완전제곱식이어야 한다.\n따라서 $y$에 대한 판별식 $\\dfrac{D_y}{4}=a^2-(b^2+c^2)=0 \\implies a^2=b^2+c^2$이므로 빗변의 길이가 $a$인 직각삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 문자 이차식 인수분해 조건과 삼각형 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이중 판별식 적용만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 문자 이차식이 두 일차식의 곱으로 인수분해될 조건(판별식의 판별식 $=0$)으로부터 $a^2=b^2+c^2$을 이끌어내 삼각형의 꼴을 판정하는 문항이다.",
    "level": "상",
    "primaryMethod": "$x$에 대해 내림차순 정리 후 $D_x/4=y^2+2ay+b^2+c^2$이 완전제곱식이 될 조건 $D_y/4=0$을 적용한다.",
    "decisiveStep": "$a^2-(b^2+c^2)=0 \\implies a^2=b^2+c^2$을 얻어 빗변이 $a$인 직각삼각형임을 판정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x$에 대해 내림차순 정리 후 $D_x/4=y^2+2ay+b^2+c^2$이 완전제곱식이 될 조건 $D_y/4=0$을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$, $y$에 대한 이차식 $x^2+4xy+3y^2+2ax+2ay+a^2-b^2-c^2$이"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "삼각형은 어떤 삼각형인가?"
          }
        ],
        "method": [
          {
            "term": "내림차순",
            "src": "solution",
            "quote": "$x$에 대하여 내림차순으로 정리하면",
            "evidenceType": "NAMED"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D_y}{4}=a^2-(b^2+c^2)=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "두 일차식의 곱으로 인수분해될 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-014"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.1,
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
      "조건식 활용"
    ],
    "content": "평평한 지면 위에 있는 두 지점 $A$, $B$ 사이의 거리는 $10\\text{m}$이다. 두 지점 $A$, $B$에서 각각 $8\\text{m}$, $2\\text{m}$ 떨어진 $C$ 지점에 지면과 수직으로 높이가 $4\\text{m}$인 기둥이 세워져 있다. $A$ 지점에서 쏘아 올린 공이 포물선 모양으로 날아 기둥의 꼭대기에서 지면에 수직으로 $4\\text{m}$ 위인 $P$ 지점을 지나 $B$ 지점에 떨어졌다. 이 공이 가장 높이 올라갔을 때의 지면으로부터의 높이는? (단, 포물선의 축은 지면에 수직이고, 공의 크기와 기둥의 굵기는 생각하지 않는다.) [5.1점]",
    "choices": [
      "$12.5\\text{m}$",
      "$12\\text{m}$",
      "$11.5\\text{m}$",
      "$11\\text{m}$",
      "$10.5\\text{m}$"
    ],
    "answer": "①",
    "solution": "점 $A$를 원점 $(0, 0)$, 지면을 $x$축으로 잡으면 $B(10, 0)$이고 점 $P$의 좌표는 $(8, 4+4)=(8, 8)$이다.\n포물선의 방정식을 $y=ax(x-10)$ ($a<0$)라 하고 $(8, 8)$을 대입하면 $8=a\\cdot 8(-2)=-16a \\implies a=-\\dfrac{1}{2}$이다.\n따라서 $y=-\\dfrac{1}{2}x(x-10)$이므로 $x=5$일 때 최댓값은 $-\\dfrac{1}{2}\\cdot 5(-5)=\\dfrac{25}{2}=12.5\\text{m}$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_중간_고1_유사2/q19-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_중간_고1_유사2/q19-solution.plan.json"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 궤적의 지면 교점 $A(0,0), B(10,0)$과 통과점 $P(8, 8)$로부터 이차함수 식을 세우고 꼭짓점의 높이를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$y=-ax(x-10)$에 $(8, 8)$을 대입해 $a=\\frac{1}{2}$을 구하고 $x=5$에서의 함숫값을 계산한다.",
    "decisiveStep": "$y(5)=-\\frac{1}{2}(5)(-5)=12.5\\text{m}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$y=-ax(x-10)$에 $(8, 8)$을 대입해 $a=\\frac{1}{2}$을 구하고 $x=5$에서의 함숫값을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem",
            "quote": "포물선 모양으로 날아"
          }
        ],
        "goal": [
          {
            "term": "높이",
            "src": "stem",
            "quote": "지면으로부터의 높이는?"
          }
        ],
        "method": [
          {
            "term": "좌표",
            "src": "solution",
            "quote": "점 $A$를 원점 $(0, 0)$,",
            "evidenceType": "IMPLIED",
            "justification": "지면을 x축으로 좌표화하여 이차함수 식을 세움"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "최댓값은 $-\\dfrac{1}{2}\\cdot 5(-5)=\\dfrac{25}{2}=12.5\\text{m}$이다."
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
    "rpmPrimaryRecordId": "H1-RPM-038",
    "image": "assets/images/22_강남여고_1학기_중간_고1_유사2/q19-problem.svg",
    "imageAlt": "A와 B 사이 지면 위 C에 높이 4m의 기둥이 서 있다. 공은 기둥 꼭대기에서 4m 더 위인 P를 지난다. 꼭짓점이나 그 값을 표시하지 않는다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_중간_고1_유사2/q19-problem.plan.json",
    "solutionImage": "assets/images/22_강남여고_1학기_중간_고1_유사2/q19-solution.svg",
    "solutionImageAlt": "A를 원점, B를 (10,0)으로 두면 P는 (8,8)이다. 포물선의 꼭짓점 V는 (5,25/2)이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.2,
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
      "조건식 활용"
    ],
    "content": "두 직선 $l_1: 2x-y+4=0$, $l_2: x+y-4=0$과 $x$축으로 둘러싸인 부분에 직사각형이 있다. 이 직사각형의 한 변은 $x$축 위에 있고 나머지 두 꼭짓점은 각각 직선 $l_1$, $l_2$ 위에 있을 때, 직사각형의 넓이의 최댓값은? [5.2점]<br>※ 그림의 직사각형은 주어진 조건을 만족하는 한 예이다.",
    "choices": [
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "두 직선 $l_1, l_2$의 교점은 $(0, 4)$이고, $x$절편은 각각 $(-2, 0)$, $(4, 0)$이다.\n직사각형의 높이를 $h$ ($0<h<4$)라 하면 직선 $l_1$ 위 꼭짓점의 $x$좌표는 $\\dfrac{h-4}{2}$, 직선 $l_2$ 위 꼭짓점의 $x$좌표는 $4-h$이다.\n따라서 직사각형의 가로 길이는 $(4-h)-\\dfrac{h-4}{2}=6-\\dfrac{3}{2}h$이므로\n넓이 $S=h\\left(6-\\dfrac{3}{2}h\\right)=-\\dfrac{3}{2}(h-2)^2+6$이다.\n$0<h<4$에서 $h=2$일 때 직사각형의 넓이의 최댓값은 $6$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_중간_고1_유사2/q20-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_중간_고1_유사2/q20-solution.plan.json"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선과 $x$축이 이루는 삼각형에 내접하는 직사각형의 가로 길이를 높이 $h$로 표현하여 넓이의 최댓값을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "직사각형의 높이를 $h$로 두어 두 직선 위 꼭짓점의 $x$좌표 차 $6-\\frac{3}{2}h$를 구해 넓이 이차함수를 세운다.",
    "decisiveStep": "$S=h\\left(6-\\frac{3}{2}h\\right)=-\\frac{3}{2}(h-2)^2+6$에서 최댓값 $6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "직사각형의 높이를 $h$로 두어 두 직선 위 꼭짓점의 $x$좌표 차 $6-\\frac{3}{2}h$를 구해 넓이 이차함수를 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선 $l_1: 2x-y+4=0$, $l_2: x+y-4=0$과"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "직사각형의 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-\\dfrac{3}{2}(h-2)^2+6$이다.",
            "evidenceType": "IMPLIED",
            "justification": "넓이 이차함수를 표준형으로 변형해 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "$0<h<4$에서",
            "evidenceType": "IMPLIED",
            "justification": "직사각형 높이의 유효 범위"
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
    "rpmPrimaryRecordId": "H1-RPM-038",
    "image": "assets/images/22_강남여고_1학기_중간_고1_유사2/q20-problem.svg",
    "imageAlt": "주어진 두 직선과 x축에 꼭짓점이 있는 직사각형 한 예이다. 그림에는 최댓값을 만드는 위치나 길이를 표시하지 않는다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_중간_고1_유사2/q20-problem.plan.json",
    "solutionImage": "assets/images/22_강남여고_1학기_중간_고1_유사2/q20-solution.svg",
    "solutionImageAlt": "높이가 2일 때 위 꼭짓점의 x좌표는 −1과 2이다. 가로 길이 3과 높이 2의 곱이 최대 넓이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "미정계수법"
    ],
    "content": "서술형 1. 등식 $5x-1=a(x+1)+b(x-2)$가 $x$에 대한 항등식이 되도록 상수 $a$, $b$의 값을 정할 때, $a^2+b^2$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$13$",
    "solution": "주어진 항등식의 양변에 $x=-1$을 대입하면 $-6=-3b \\implies b=2$이고,\n$x=2$를 대입하면 $9=3a \\implies a=3$이다.\n따라서 $a^2+b^2=3^2+2^2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항등식에 수치대입법을 적용해 미정계수 $a, b$를 구한 뒤 $a^2+b^2$을 계산하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-1$과 $x=2$를 대입해 $b=2, a=3$을 구한다.",
    "decisiveStep": "$a^2+b^2=3^2+2^2=13$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$x=-1$과 $x=2$를 대입해 $b=2, a=3$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $5x-1=a(x+1)+b(x-2)$가"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a^2+b^2$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=-1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=-1과 x=2를 대입하여 미정계수를 구함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식이 되도록"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서로 같은 복소수"
    ],
    "content": "서술형 2. 복소수 $z=a+bi$가 다음 조건을 만족시킬 때, $a^2+b^2+c^2$의 값을 구하시오. (단, $a, b, c$는 실수이고 $i=\\sqrt{-1}$이다.) [5.0점]\n(가) $z-3+2i$는 음의 실수이다.\n(나) $z^2=c+12i$",
    "choices": [],
    "answer": "$38$",
    "solution": "(가)에서 $z-3+2i=(a-3)+(b+2)i$가 음의 실수이므로 $b+2=0 \\implies b=-2$이고 $a-3<0 \\implies a<3$이다.\n(나)에서 $z^2=(a-2i)^2=(a^2-4)-4ai=c+12i$이므로 $-4a=12 \\implies a=-3$ ($a<3$ 만족)이고 $c=a^2-4=9-4=5$이다.\n따라서 $a^2+b^2+c^2=(-3)^2+(-2)^2+5^2=9+4+25=38$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 조건과 상등 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z-3+2i$가 음의 실수라는 조건으로 허수부와 부호를 확정하고 $z^2=c+12i$를 연립해 $a, b, c$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$b=-2, a<3$을 먼저 구하고 $(a-2i)^2=c+12i$의 실수부와 허수부를 비교한다.",
    "decisiveStep": "$-4a=12 \\implies a=-3$, $c=9-4=5$를 구해 $a^2+b^2+c^2=38$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$b=-2, a<3$을 먼저 구하고 $(a-2i)^2=c+12i$의 실수부와 허수부를 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$가 다음 조건을 만족시킬 때,"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a^2+b^2+c^2$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "음의 실수이므로 $b+2=0",
            "evidenceType": "IMPLIED",
            "justification": "음의 실수 조건과 복소수 상등 조건을 연쇄 적용함"
          }
        ],
        "condition": [
          {
            "term": "음수",
            "src": "stem",
            "quote": "음의 실수이다."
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
    "rpmPrimaryRecordId": "H1-RPM-022"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "서술형 3. $x$에 대한 이차방정식 $x^2-2kx+k^2-4k+7=0$의 두 근의 차가 $6$일 때, 상수 $k$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "두 근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여 $\\alpha+\\beta=2k$, $\\alpha\\beta=k^2-4k+7$이다.\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=(2k)^2-4(k^2-4k+7)=16k-28=6^2=36$이므로 $16k=64 \\implies k=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 차와 근과 계수의 관계 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 차가 $6$일 때 근과 계수의 관계 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$를 적용해 $k$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$4k^2-4(k^2-4k+7)=36$을 풀어 $k$를 구한다.",
    "decisiveStep": "$16k-28=36 \\implies 16k=64 \\implies k=4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$4k^2-4(k^2-4k+7)=36$을 풀어 $k$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2kx+k^2-4k+7=0$의 두 근의 차가 $6$일 때"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의 값을 구하시오."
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
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "두 근의 차가 $6$일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-029"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "서술형 4. $x$의 값의 범위가 $-1\\le x\\le a$일 때, 이차함수 $y=x^2-4x+m$의 최댓값은 $10$, 최솟값은 $-6$이다. 이때 실수 $m$, $a$에 대하여 $m+a$의 값을 구하시오. (단, $a>2$) [5.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$y=x^2-4x+m=(x-2)^2+m-4$이고 $a>2$이므로 축 $x=2$가 구간 $-1\\le x\\le a$ 안에 있다.\n따라서 최솟값은 $m-4=-6 \\implies m=-2$이다.\n$x=-1$일 때 함숫값은 $(-1-2)^2-6=3\\neq 10$이므로 최댓값은 $x=a$에서 가진다.\n$(a-2)^2-6=10 \\implies (a-2)^2=16$이고 $a>2$이므로 $a=6$이다.\n그러므로 $m+a=-2+6=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 경계 이차함수 최대·최소 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 경계값 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한 범위 $-1 \\le x \\le a$ ($a>2$)에서 최솟값으로 $m$을 먼저 구하고, 최댓값 위치가 $x=a$임을 확인해 $a$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=(x-2)^2+m-4$에서 최솟값 $m-4=-6$으로 $m=-2$를 구하고 $y(a)=10$에서 $a=6$을 구한다.",
    "decisiveStep": "$y(-1)=3<10$이므로 최댓값이 $x=a$에서 발생함을 확인해 $a=6$을 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=(x-2)^2+m-4$에서 최솟값 $m-4=-6$으로 $m=-2$를 구하고 $y(a)=10$에서 $a=6$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_1학기_중간_고1_유사2_Q24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+m$의 최댓값은 $10$, 최솟값은 $-6$이다."
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$m+a$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(x-2)^2+m-4$이고",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변환해 꼭짓점과 경계값을 비교함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$x$의 값의 범위가 $-1\\le x\\le a$일 때"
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
  }
];
