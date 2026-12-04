/* 2026학년도 매산고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_매산고_1학기_중간_고1_유사2";
window.examDisplayTitle = "26_매산고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "26_매산고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/26_매산고_1학기_중간_고1_기출c.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100.0,
  "generatedAt": "2026-11-27"
};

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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "객관식",
      "다항식의 연산",
      "CONFIRMATION"
    ],
    "content": "다항식 $A=2x^2-3x+1$, $B=x^3+ax-4$에 대하여 $2A-B$에서 $x$의 계수가 $-9$일 때, 상수 $a$의 값은? (3.5점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$2A-B=2(2x^2-3x+1)-(x^3+ax-4)$\n$=-x^3+4x^2+(-6-a)x+6$\n$x$의 계수가 $-9$이므로 $-6-a=-9$\n따라서 $a=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개식에서 일차항 계수를 뽑는 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 $2A-B$의 일차항 계수를 구해 주어진 계수 $-9$와 등치시키는 기본 연산 문항이다.",
    "level": "하",
    "primaryMethod": "$2A-B$에서 $x$의 계수 $-6-a$를 $-9$와 같게 두어 $a$를 구한다.",
    "decisiveStep": "$-6-a=-9$에서 $a=3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-135 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q1",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x$의 계수가 $-9$일 때, 상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $A=2x^2-3x+1$"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$x$의 계수가 $-9$이므로 $-6-a=-9$",
            "evidenceType": "IMPLIED",
            "justification": "2A-B의 x항 계수와 -9를 비교해 a를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$B=x^3+ax-4$에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$2A-B$에서 $x$의 계수 $-6-a$를 $-9$와 같게 두어 $a$를 구한다."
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
    "points": 3.5,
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
    "category": "다항식의 연산",
    "tags": [
      "객관식",
      "다항식의 연산",
      "CONFIRMATION"
    ],
    "content": "등식 $ax^2+bx+c=(3x-1)(x+2)-4$가 실수 $x$에 대한 항등식일 때, 상수 $a, b, c$에 대하여 $a-b+c$의 값은? (3.5점)",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변에 $x=-1$을 대입하면\n$a(-1)^2+b(-1)+c=(3(-1)-1)(-1+2)-4$\n$a-b+c=(-4)(1)-4=-8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 수치대입법 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 계산만으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 $x=-1$을 대입해 $a-b+c$의 값을 한 번에 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 항등식의 양변에 $x=-1$을 대입하여 $a-b+c$를 바로 계산한다.",
    "decisiveStep": "$x=-1$ 대입으로 $a-b+c=(-4)(1)-4=-8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-139 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q2",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a-b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=-1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=-1을 대입하여 a-b+c를 직접 구함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "실수 $x$에 대한 항등식일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "주어진 항등식의 양변에 $x=-1$을 대입하여 $a-b+c$를 바로 계산한다."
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
    "points": 3.5,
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
    "category": "인수분해",
    "tags": [
      "객관식",
      "인수분해",
      "CONFIRMATION"
    ],
    "content": "다항식 $64x^3+125y^3$을 인수분해하면 $(4x+5y)(ax^2+bxy+cy^2)$일 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? (3.5점)",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "④",
    "solution": "$64x^3+125y^3=(4x)^3+(5y)^3$\n$=(4x+5y)(16x^2-20xy+25y^2)$\n따라서 $a=16$, $b=-20$, $c=25$이므로\n$a+b+c=16-20+25=21$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 합 인수분해 공식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 합 공식 $A^3+B^3$으로 인수분해한 뒤 이차식 인수의 계수 합을 구한다.",
    "level": "하",
    "primaryMethod": "$(4x)^3+(5y)^3=(4x+5y)(16x^2-20xy+25y^2)$으로 인수분해해 계수를 비교한다.",
    "decisiveStep": "$a=16, b=-20, c=25$를 구하여 $a+b+c=21$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-150 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q3",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하면 $(4x+5y)(ax^2+bxy+cy^2)$일 때"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $64x^3+125y^3$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$(4x)^3+(5y)^3=(4x+5y)(16x^2-20xy+25y^2)$으로 인수분해해 계수를 비교한다."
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "$0\\le x\\le 4$에서 이차함수 $y=-x^2+6x-2$의 최댓값과 최솟값의 차는? (3.5점)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$y=-x^2+6x-2=-(x-3)^2+7$\n꼭짓점의 $x$좌표 $3$이 구간 $0\\le x\\le 4$에 포함되므로\n$x=3$일 때 최댓값은 $7$\n구간의 양 끝에서 함숫값을 비교하면\n$x=0$일 때 $y=-2$, $x=4$일 때 $y=-16+24-2=6$\n따라서 최솟값은 $-2$이므로 최댓값과 최솟값의 차는 $7-(-2)=9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서의 이차함수 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-2",
          "6",
          "-1"
        ],
        "domain": [
          0,
          4
        ],
        "viewport": [
          -1,
          5,
          -4,
          9
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            0,
            4
          ]
        },
        "requiredPoints": [
          {
            "id": "V",
            "x": 3,
            "y": 7
          },
          {
            "id": "A",
            "x": 0,
            "y": -2
          },
          {
            "id": "B",
            "x": 4,
            "y": 6
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "구간 [0, 4]에서 x=3일 때 최댓값 7, x=0일 때 최솟값 -2를 갖는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 $[0, 4]$에 꼭짓점 $x=3$이 포함됨을 확인해 최댓값 $7$과 최솟값 $-2$의 차를 구한다.",
    "level": "중",
    "primaryMethod": "$y=-(x-3)^2+7$로 변형해 꼭짓점과 양 끝점 함숫값을 비교한다.",
    "decisiveStep": "최댓값 $7$과 최솟값 $-2$의 차 $7-(-2)=9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절대부등식",
      "l4": "산술·기하평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
      "templateKey": "TPL_AMGM_MINIMUM",
      "why": "high1.json H1-RPM-182 직접 매핑"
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
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q4",
      "format": "단일 정답",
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
            "quote": "$y=-x^2+6x-2=-(x-3)^2+7$",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점과 양 끝점 값을 비교함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+6x-2$"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$0\\le x\\le 4$에서"
          }
        ]
      },
      "reasons": {
        "method": "$y=-(x-3)^2+7$로 변형해 꼭짓점과 양 끝점 함숫값을 비교한다."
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
    "points": 4.2,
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
    "category": "항등식과 나머지정리",
    "tags": [
      "객관식",
      "항등식과 나머지정리",
      "CONFIRMATION"
    ],
    "content": "다항식 $p(x)=3x^3+6x^2-3x+5$를 $3x+3$으로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(-1)-R$의 값은? (4.2점)",
    "choices": [
      "$-21$",
      "$-19$",
      "$-17$",
      "$-15$",
      "$-13$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $R=p(-1)=3(-1)^3+6(-1)^2-3(-1)+5=11$\n$p(x)-11=3x^3+6x^2-3x-6=3(x^3+2x^2-x-2)$\n$=3(x+1)(x^2+x-2)=(3x+3)(x^2+x-2)$\n따라서 $Q(x)=x^2+x-2$이므로 $Q(-1)=1-1-2=-2$\n$Q(-1)-R=-2-11=-13$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈과 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지와 몫을 식 변형으로 구하는 과정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식의 최고차항 계수가 $3$인 나눗셈에서 나머지 $R=p(-1)$과 몫 $Q(x)$를 정확히 분리해야 한다.",
    "level": "중",
    "primaryMethod": "$p(x)=(3x+3)Q(x)+R$에서 $R=p(-1)=11$을 구하고 $p(x)-11$을 $3x+3$으로 나눈다.",
    "decisiveStep": "$Q(x)=x^2+x-2$를 구해 $Q(-1)-R=-2-11=-13$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-142 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q5",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$Q(-1)-R$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $R=p(-1)=3(-1)^3+6(-1)^2-3(-1)+5=11$",
            "evidenceType": "NAMED"
          },
          {
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "$=3(x+1)(x^2+x-2)=(3x+3)(x^2+x-2)$",
            "evidenceType": "IMPLIED",
            "justification": "p(x)-R을 3x+3으로 묶어 몫 Q(x)를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $p(x)=3x^3+6x^2-3x+5$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$p(x)=(3x+3)Q(x)+R$에서 $R=p(-1)=11$을 구하고 $p(x)-11$을 $3x+3$으로 나눈다."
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리",
    "tags": [
      "객관식",
      "항등식과 나머지정리",
      "CONFIRMATION"
    ],
    "content": "$(2026-3)(2026^2+12)$를 $2029$로 나누었을 때의 나머지는? (4.2점)",
    "choices": [
      "$1901$",
      "$1903$",
      "$1905$",
      "$1907$",
      "$1909$"
    ],
    "answer": "②",
    "solution": "$2029=x$로 놓으면 $2026=x-3$이므로\n$(2026-3)(2026^2+12)=(x-6)\\{(x-3)^2+12\\}$\n이 다항식을 $x$로 나누었을 때의 몫을 $Q(x)$, 상수항을 $r$이라 하면\n$x=0$을 대입할 때 $r=(-6)(9+12)=-126$\n따라서 $(x-6)\\{(x-3)^2+12\\}=xQ(x)-126$\n$x=2029$를 대입하면\n$(2026-3)(2026^2+12)=2029Q(2029)-126=2029\\{Q(2029)-1\\}+1903$\n$0\\le 1903<2029$이므로 구하는 나머지는 $1903$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수 나눗셈에 나머지정리를 응용하는 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 음의 나머지 보정 과정만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수 나눗셈을 문자 치환 후 나머지정리로 계산하고 음의 나머지를 양의 나머지로 보정해야 한다.",
    "level": "중",
    "primaryMethod": "$2029=x$로 치환하여 $(x-6)\\{(x-3)^2+12\\}$를 $x$로 나눈 나머지를 구한다.",
    "decisiveStep": "$x=0$ 대입 값 $-126$에 나누는 수 $2029$를 더해 나머지 $1903$을 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-142 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q6",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$2029$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$2029=x$로 놓으면",
            "evidenceType": "NAMED"
          },
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$x=0$을 대입할 때 $r=(-6)(9+12)=-126$",
            "evidenceType": "IMPLIED",
            "justification": "x=0 대입으로 상수항을 구한 뒤 2029를 더해 양의 나머지로 바꿈"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$(2026-3)(2026^2+12)$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$2029=x$로 치환하여 $(x-6)\\{(x-3)^2+12\\}$를 $x$로 나눈 나머지를 구한다."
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
    "category": "인수분해",
    "tags": [
      "객관식",
      "인수분해",
      "CONFIRMATION"
    ],
    "content": "다항식 $p(x)=x^3+ax^2+2x-12$가 최고차항의 계수가 $1$이고 차수가 $1$ 이상인 두 실계수 다항식 $f(x)$, $g(x)$의 곱으로 인수분해되고 $f(2)=0$일 때, $f(-1)+g(-1)$의 값은? (단, $a$는 상수이다.) (4.3점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$p(x)=f(x)g(x)$이고 $f(2)=0$이므로 $p(2)=0$\n$8+4a+4-12=0\\implies 4a=0\\implies a=0$\n$p(x)=x^3+2x-12=(x-2)(x^2+2x+6)$\n이때 $x^2+2x+6=0$의 판별식 $\\frac{D}{4}=1-6=-5<0$이므로 $x^2+2x+6$은 실계수 일차식의 곱으로 인수분해되지 않는다.\n따라서 두 다항식은 $x-2$와 $x^2+2x+6$이므로\n$f(-1)+g(-1)=(-1-2)+(1-2+6)=-3+5=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식의 인수정리와 실계수 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 판별식 확인만으로 풀이가 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(2)=0$ 조건으로 미정계수 $a=0$을 확정한 뒤 이차 인수의 실수 범위 기약성을 확인해야 한다.",
    "level": "중",
    "primaryMethod": "$p(2)=0$에서 $a=0$을 구하고 $p(x)=(x-2)(x^2+2x+6)$으로 인수분해한다.",
    "decisiveStep": "$x^2+2x+6$이 실수 범위에서 인수분해되지 않음을 확인해 $f(-1)+g(-1)=2$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "high1.json H1-RPM-151 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q7",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(-1)+g(-1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$p(2)=0$",
            "evidenceType": "IMPLIED",
            "justification": "f(2)=0을 이용해 p(2)=0에서 미정계수 a를 구함"
          },
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "두 실계수 다항식 $f(x)$, $g(x)$의 곱으로 인수분해되고"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $p(x)=x^3+ax^2+2x-12$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$p(2)=0$에서 $a=0$을 구하고 $p(x)=(x-2)(x^2+2x+6)$으로 인수분해한다."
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
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "CONFIRMATION"
    ],
    "content": "서로 다른 복소수 $z_1, z_2$에 대하여 다음 중 옳은 것만을 있는 대로 고른 것은? (4.6점)<br><보기><br>ㄱ. $z_1+\\overline{z_1}$과 $z_1\\overline{z_1}$은 모두 실수이다.<br>ㄴ. $(z_1-\\overline{z_2})(\\overline{z_1}-z_2)$는 실수이다.<br>ㄷ. $z_1$이 허수이고 $z_1+z_2$와 $z_1z_2$가 모두 실수이면 $z_1=\\overline{z_2}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $z_1=a+bi$ ($a,b$는 실수)라 하면 $z_1+\\overline{z_1}=2a$, $z_1\\overline{z_1}=a^2+b^2$이므로 모두 실수이다. (참)\nㄴ. $\\overline{(z_1-\\overline{z_2})(\\overline{z_1}-z_2)}=(\\overline{z_1}-z_2)(z_1-\\overline{z_2})=(z_1-\\overline{z_2})(\\overline{z_1}-z_2)$이므로 켤레복소수가 자기 자신과 같아 실수이다. (참)\nㄷ. $z_1+z_2=p$, $z_1z_2=q$ ($p,q$는 실수)라 하면 $z_1, z_2$는 실계수 이차방정식 $x^2-px+q=0$의 두 근이다. $z_1$이 허수이므로 다른 한 근 $z_2$는 $\\overline{z_1}$과 같다. 따라서 $z_1=\\overline{z_2}$이다. (참)\n이상에서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 켤레복소수의 연산 성질 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레 취하기와 실계수 방정식 논증만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수의 합·곱·대칭식과 허수 조건을 결합한 켤레근 성질의 참·거짓을 엄밀히 판별해야 한다.",
    "level": "상",
    "primaryMethod": "켤레복소수 성질 $\\overline{z}=z \\iff z\\in\\mathbb{R}$와 실계수 이차방정식의 켤레근 성질로 ㄱ, ㄴ, ㄷ을 판정한다.",
    "decisiveStep": "ㄷ에서 $z_1$이 허수라는 조건 덕분에 $z_1, z_2$가 실계수 이차방정식의 켤레근임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-158 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q8",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "서로 다른 복소수 $z_1, z_2$에 대하여"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "켤레복소수가 자기 자신과 같아 실수이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "허수",
            "src": "stem",
            "quote": "$z_1$이 허수이고"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$z_1+z_2$와 $z_1z_2$가 모두 실수이면"
          }
        ]
      },
      "reasons": {
        "method": "켤레복소수 성질 $\\overline{z}=z \\iff z\\in\\mathbb{R}$와 실계수 이차방정식의 켤레근 성질로 ㄱ, ㄴ, ㄷ을 판정한다."
      },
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
    "points": 4.2,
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
    "category": "이차방정식",
    "tags": [
      "객관식",
      "이차방정식",
      "CONFIRMATION"
    ],
    "content": "$0$이 아닌 두 실수 $a, b$에 대하여 $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$가 성립할 때, 항상 서로 다른 두 실근을 갖는 이차방정식인 것만을 보기에서 있는 대로 고른 것은? (4.2점)<br><보기><br>ㄱ. $ax^2+x+b=0$<br>ㄴ. $x^2+ax-b=0$<br>ㄷ. $ax^2-bx+b=0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$a\\neq 0, b\\neq 0$이고 $\\frac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\frac{a}{b}}$이므로 $a>0$, $b<0$이다. 따라서 $ab<0$이다.\nㄱ. $D=1^2-4ab=1-4ab>0$ (항상 서로 다른 두 실근)\nㄴ. $D=a^2-4(-b)=a^2+4b$ (예: $a=1, b=-1$일 때 $D=-3<0$이므로 항상 성립하지 않음)\nㄷ. $D=(-b)^2-4ab=b^2-4ab>0$ (항상 서로 다른 두 실근)\n따라서 항상 서로 다른 두 실근을 갖는 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 성질과 판별식 부호 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 결정과 판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 나눗셈 성질에서 $a>0, b<0$ 부호를 결정한 뒤 각 이차방정식의 판별식 부호를 판정한다.",
    "level": "중",
    "primaryMethod": "$\\frac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\frac{a}{b}}$에서 $a>0, b<0$임을 구하고 각 방정식의 $D$ 부호를 조사한다.",
    "decisiveStep": "ㄱ($D=1-4ab>0$)과 ㄷ($D=b^2-4ab>0$)만 항상 양수임을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-163 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q9",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "항상 서로 다른 두 실근을 갖는 이차방정식"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$D=1^2-4ab=1-4ab>0$",
            "evidenceType": "IMPLIED",
            "justification": "a>0, b<0 부호 조건을 이용해 각 방정식의 판별식 부호를 판정함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식인 것만을"
          }
        ],
        "condition": [
          {
            "term": "음수",
            "src": "solution",
            "quote": "$a>0$, $b<0$이다."
          }
        ]
      },
      "reasons": {
        "method": "$\\frac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\frac{a}{b}}$에서 $a>0, b<0$임을 구하고 각 방정식의 $D$ 부호를 조사한다."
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "$x$에 대한 이차함수 $y=x^2-2(m+1)x+m^2+5m-2$의 그래프가 $x$축과 만나지 않도록 하는 실수 $m$의 값의 범위가 $m>k$일 때, $k$의 값은? (3.5점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "이차함수의 그래프가 $x$축과 만나지 않으므로 이차방정식 $x^2-2(m+1)x+m^2+5m-2=0$의 판별식 $D<0$이어야 한다.\n$\\frac{D}{4}=(m+1)^2-(m^2+5m-2)=-3m+3<0$\n$m>1$\n따라서 $k=1$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $m$의 범위를 구하는 대수 문항이다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "12",
          "-6",
          "1"
        ],
        "domain": [
          0,
          6
        ],
        "viewport": [
          0,
          6,
          -1,
          13
        ],
        "requiredPoints": [
          {
            "id": "V",
            "x": 3,
            "y": 3
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "m=2일 때 y=x^2-6x+12의 꼭짓점이 (3, 3)으로 x축 위에 떠 있어 만나지 않는다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축과 만나지 않을 조건 $D<0$을 풀어 일차부등식의 경곗값 $k$를 구한다.",
    "level": "중",
    "primaryMethod": "$x^2-2(m+1)x+m^2+5m-2=0$의 판별식 $D/4<0$을 푼다.",
    "decisiveStep": "$(m+1)^2-(m^2+5m-2)=-3m+3<0$에서 $m>1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q10",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $m$의 값의 범위가 $m>k$일 때"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2(m+1)x+m^2+5m-2$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$x^2-2(m+1)x+m^2+5m-2=0$의 판별식 $D/4<0$을 푼다."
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "이차함수 $y=x^2+kx+6$의 그래프와 직선 $y=2x-3$이 접하도록 하는 모든 실수 $k$의 값의 제곱의 합은? (4.2점)",
    "choices": [
      "$80$",
      "$84$",
      "$88$",
      "$92$",
      "$96$"
    ],
    "answer": "①",
    "solution": "$x^2+kx+6=2x-3$에서 $x^2+(k-2)x+9=0$\n그래프와 직선이 접하므로 판별식 $D=0$이어야 한다.\n$D=(k-2)^2-36=0\\implies k-2=\\pm 6$\n따라서 $k=8$ 또는 $k=-4$이므로 제곱의 합은 $8^2+(-4)^2=64+16=80$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접하는 조건의 매개변수 $k$를 구하는 문항이다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "6",
          "8",
          "1"
        ],
        "domain": [
          -6,
          0
        ],
        "viewport": [
          -6,
          0,
          -12,
          4
        ],
        "referenceLines": [
          {
            "id": "l",
            "slope": "2",
            "intercept": "-3",
            "intersectionX": [
              "-3"
            ]
          }
        ],
        "requiredPoints": [
          {
            "id": "T",
            "x": -3,
            "y": -9
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "k=8일 때 y=x^2+8x+6과 직선 y=2x-3이 점 (-3, -9)에서 접한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선이 접할 조건 $D=0$에서 두 $k$값을 구한 뒤 제곱의 합을 계산한다.",
    "level": "중",
    "primaryMethod": "$x^2+kx+6=2x-3$의 판별식 $D=(k-2)^2-36=0$을 푼다.",
    "decisiveStep": "$k=8, -4$를 구해 $8^2+(-4)^2=80$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178 직접 매핑"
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
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q11",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 제곱의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+kx+6$"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x-3$"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접하도록 하는"
          }
        ]
      },
      "reasons": {
        "method": "$x^2+kx+6=2x-3$의 판별식 $D=(k-2)^2-36=0$을 푼다."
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
    "points": 4.8,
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
    "category": "복소수",
    "tags": [
      "객관식",
      "복소수",
      "CONFIRMATION"
    ],
    "content": "복소수 $z=x^2(1+i)-x(3-i)+(1-5i)$에 대하여 $z^2$이 순허수가 되도록 하는 모든 실수 $x$의 값의 합은? (단, $i=\\sqrt{-1}$이다.) (4.8점)",
    "choices": [
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$z=(x^2-3x+1)+(x^2+x-5)i$\n$z^2$이 순허수이려면 실수부분과 허수부분의 절댓값이 같고 $0$이 아니어야 한다.\n(i) $x^2-3x+1=x^2+x-5$일 때: $4x=6$이므로 $x=\\frac{3}{2}$ (실수부분 $-\\frac{5}{4}\\neq 0$)\n(ii) $x^2-3x+1=-(x^2+x-5)$일 때: $2x^2-2x-4=0\\implies (x-2)(x+1)=0$이므로 $x=2$ 또는 $x=-1$ ($x=2$일 때 $-1\\neq 0$, $x=-1$일 때 $5\\neq 0$)\n따라서 모든 실수 $x$의 값의 합은 $\\frac{3}{2}+2+(-1)=\\frac{5}{2}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 제곱이 순허수가 될 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부분과 허수부분 절댓값 등치 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2$이 순허수일 조건 $|\\text{Re}(z)|=|\\text{Im}(z)|\\neq 0$을 두 부호 경우로 나누어 해의 합을 구한다.",
    "level": "상",
    "primaryMethod": "$z=(x^2-3x+1)+(x^2+x-5)i$로 정리한 뒤 $x^2-3x+1=\\pm(x^2+x-5)$를 푼다.",
    "decisiveStep": "$x=\\frac{3}{2}, 2, -1$ 모두 실수·허수부분이 $0$이 아님을 확인해 합 $\\frac{5}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-157 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q12",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "stem",
            "quote": "$z^2$이 순허수가 되도록"
          },
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "실수부분과 허수부분의 절댓값이 같고"
          },
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "실수부분과 허수부분의 절댓값이 같고"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=x^2(1+i)-x(3-i)+(1-5i)$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$z=(x^2-3x+1)+(x^2+x-5)i$로 정리한 뒤 $x^2-3x+1=\\pm(x^2+x-5)$를 푼다."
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
    "points": 4.8,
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
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차방정식과 이차함수",
      "CONFIRMATION"
    ],
    "content": "등식 $(p+2qi)^2=32i$를 만족시키는 두 실수 $p, q$는 $x$에 대한 이차방정식 $x^2+ax+b=0$의 두 실근이다. 두 상수 $a, b$에 대하여 $a^2+b^2$의 값은? (단, $p>0$이고 $i=\\sqrt{-1}$이다.) (4.8점)",
    "choices": [
      "$88$",
      "$92$",
      "$96$",
      "$100$",
      "$104$"
    ],
    "answer": "④",
    "solution": "$(p+2qi)^2=(p^2-4q^2)+4pqi=32i$이므로\n$p^2-4q^2=0$, $4pq=32\\implies pq=8$\n$p>0$이고 $pq>0$이므로 $q>0$이고 $p=2q$\n$2q^2=8\\implies q=2$, $p=4$\n$p, q$가 $x^2+ax+b=0$의 두 근이므로 근과 계수의 관계에 의하여\n$a=-(4+2)=-6$, $b=4\\cdot 2=8$\n따라서 $a^2+b^2=(-6)^2+8^2=36+64=100$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등과 근과 계수의 관계 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립 계산과 계수 결정만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 제곱 등식에서 $p, q$를 먼저 구한 뒤 이차방정식 계수 $a, b$를 근과 계수의 관계로 연결한다.",
    "level": "상",
    "primaryMethod": "$(p+2qi)^2=32i$에서 $p^2-4q^2=0, 4pq=32$를 풀어 $p=4, q=2$를 얻는다.",
    "decisiveStep": "$a=-(4+2)=-6$, $b=4\\cdot 2=8$에서 $a^2+b^2=100$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-168 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q13",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$a^2+b^2$의 값은?"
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
            "term": "복소수",
            "src": "stem",
            "quote": "등식 $(p+2qi)^2=32i$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $p, q$"
          }
        ]
      },
      "reasons": {
        "method": "$(p+2qi)^2=32i$에서 $p^2-4q^2=0, 4pq=32$를 풀어 $p=4, q=2$를 얻는다."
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "이차함수 $y=x^2-2ax+20-3a^2$의 그래프가 $x$축과 서로 다른 두 점 $(\\alpha, 0)$, $(\\beta, 0)$에서 만날 때, $\\alpha^2+\\beta^2$의 최솟값은? (단, $a$는 자연수이다.) (4.2점)",
    "choices": [
      "$40$",
      "$44$",
      "$48$",
      "$50$",
      "$54$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-2ax+20-3a^2=0$이 서로 다른 두 실근 $\\alpha, \\beta$를 가지므로\n$\\frac{D}{4}=a^2-(20-3a^2)=4a^2-20>0\\implies a^2>5$\n$a$는 자연수이므로 $a\\ge 3$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2a$, $\\alpha\\beta=20-3a^2$이므로\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4a^2-2(20-3a^2)=10a^2-40$\n$a\\ge 3$이므로 $a=3$일 때 최솟값은 $10\\cdot 3^2-40=50$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 조건과 판별식을 결합한 이차방정식 문항이다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-7",
          "-6",
          "1"
        ],
        "domain": [
          -2,
          8
        ],
        "viewport": [
          -2,
          8,
          -17,
          10
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": 0
          },
          {
            "id": "B",
            "x": 7,
            "y": 0
          },
          {
            "id": "V",
            "x": 3,
            "y": -16
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "a=3일 때 y=x^2-6x-7이 x축과 (-1, 0), (7, 0)에서 만나며 제곱합은 50이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 점 조건 $D>0$으로 자연수 $a$의 하한($a\\ge 3$)을 먼저 구해야 $\\alpha^2+\\beta^2$의 최솟값이 결정된다.",
    "level": "중",
    "primaryMethod": "$D/4=4a^2-20>0$에서 자연수 $a\\ge 3$을 구하고 $\\alpha^2+\\beta^2=10a^2-40$에 대입한다.",
    "decisiveStep": "$a=3$일 때 $\\alpha^2+\\beta^2=10(9)-40=50$이 최솟값임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q14",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\frac{D}{4}=a^2-(20-3a^2)=4a^2-20>0\\implies a^2>5$",
            "evidenceType": "IMPLIED",
            "justification": "서로 다른 두 실근 조건으로 자연수 a의 범위를 제한함"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2ax+20-3a^2$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$a$는 자연수이다."
          }
        ]
      },
      "reasons": {
        "method": "$D/4=4a^2-20>0$에서 자연수 $a\\ge 3$을 구하고 $\\alpha^2+\\beta^2=10a^2-40$에 대입한다."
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "여러 가지 부등식",
      "CONFIRMATION"
    ],
    "content": "실수 $a, b, m, n$에 대하여 두 함수 $f(x)=-2x^2+ax+b$, $g(x)=mx+n$의 그래프가 그림과 같을 때, 이차함수 $y=f(x)$의 그래프와 직선 $y=g(x)$의 교점의 $x$좌표는 $1, 4$이다. 이차함수 $f(x)-g(x)$는 $x=\\alpha$일 때 최댓값 $\\beta$를 갖는다. 상수 $\\alpha, \\beta$에 대하여 $2\\alpha+2\\beta$의 값은? (4.2점)",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "이차함수 $f(x)-g(x)$의 최고차항의 계수는 $-2$이고 방정식 $f(x)-g(x)=0$의 두 근이 $1, 4$이므로\n$f(x)-g(x)=-2(x-1)(x-4)=-2(x^2-5x+4)$\n$=-2\\left(x-\\frac{5}{2}\\right)^2+\\frac{9}{2}$\n따라서 $\\alpha=\\frac{5}{2}$, $\\beta=\\frac{9}{2}$이므로\n$2\\alpha+2\\beta=5+9=14$",
    "questionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-7",
          "11",
          "-2"
        ],
        "domain": [
          -0.5,
          5
        ],
        "viewport": [
          -0.5,
          5,
          -5,
          10
        ],
        "referenceLines": [
          {
            "id": "g",
            "slope": "1",
            "intercept": "1",
            "label": "y=g(x)",
            "intersectionX": [
              "1",
              "4"
            ]
          }
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 1,
            "y": 2
          },
          {
            "id": "B",
            "x": 4,
            "y": 5
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "이차함수 y=f(x)와 직선 y=g(x)의 교점의 x좌표가 1, 4이다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-8",
          "10",
          "-2"
        ],
        "domain": [
          0,
          5
        ],
        "viewport": [
          0,
          5,
          -3,
          6
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": 1,
            "y": 0
          },
          {
            "id": "B",
            "x": 4,
            "y": 0
          },
          {
            "id": "V",
            "x": "5/2",
            "y": "9/2"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "차의 함수 f(x)-g(x)=-2(x-1)(x-4)는 x=5/2에서 최댓값 9/2를 갖는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 그래프의 교점 $x$좌표 $1, 4$로 차의 이차함수를 세워 꼭짓점 좌표를 구한다.",
    "level": "중",
    "primaryMethod": "$f(x)-g(x)=-2(x-1)(x-4)=-2(x^2-5x+4)$로 식을 세운 뒤 완전제곱식으로 $\\alpha, \\beta$를 구한다.",
    "decisiveStep": "$f(x)-g(x)=-2\\left(x-\\frac{5}{2}\\right)^2+\\frac{9}{2}$에서 $2\\alpha+2\\beta=5+9=14$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-181 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q15",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$x=\\alpha$일 때 최댓값 $\\beta$를 갖는다."
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "$f(x)-g(x)=-2(x-1)(x-4)=-2(x^2-5x+4)$",
            "evidenceType": "IMPLIED",
            "justification": "교점의 x좌표 1, 4를 근으로 해 차의 함수를 인수형으로 작성함"
          }
        ],
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점의 $x$좌표는 $1, 4$이다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$f(x)-g(x)=-2(x-1)(x-4)=-2(x^2-5x+4)$로 식을 세운 뒤 완전제곱식으로 $\\alpha, \\beta$를 구한다."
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
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "단답형",
      "다항식의 연산",
      "CONFIRMATION"
    ],
    "content": "$x^2+\\dfrac{1}{x^2}=7$이고 $x>0$일 때, $x^3+\\dfrac{1}{x^3}$의 값을 구하시오. (4점)",
    "choices": [],
    "answer": "18",
    "solution": "$\\left(x+\\frac{1}{x}\\right)^2=x^2+\\frac{1}{x^2}+2=7+2=9$\n$x>0$이므로 $x+\\frac{1}{x}=3$\n따라서 $x^3+\\frac{1}{x^3}=\\left(x+\\frac{1}{x}\\right)^3-3\\left(x+\\frac{1}{x}\\right)=3^3-3\\cdot 3=18$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 단답형 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 대칭식 변형만으로 풀이가 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2+\\frac{1}{x^2}=7$과 $x>0$에서 $x+\\frac{1}{x}=3$을 먼저 구한 뒤 세제곱 합을 계산한다.",
    "level": "중",
    "primaryMethod": "$\\left(x+\\frac{1}{x}\\right)^2=x^2+\\frac{1}{x^2}+2$에서 $x+\\frac{1}{x}=3$을 구해 $x^3+\\frac{1}{x^3}$을 계산한다.",
    "decisiveStep": "$x+\\frac{1}{x}=3$을 구해 $3^3-3\\cdot 3=18$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-137 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q16",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^3+\\dfrac{1}{x^3}$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$\\left(x+\\frac{1}{x}\\right)^2=x^2+\\frac{1}{x^2}+2=7+2=9$",
            "evidenceType": "IMPLIED",
            "justification": "제곱합에서 x+1/x를 역산한 뒤 세제곱 합 공식에 대입함"
          }
        ],
        "given": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^2+\\dfrac{1}{x^2}=7$이고"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "solution",
            "quote": "$x>0$이므로"
          }
        ]
      },
      "reasons": {
        "method": "$\\left(x+\\frac{1}{x}\\right)^2=x^2+\\frac{1}{x^2}+2$에서 $x+\\frac{1}{x}=3$을 구해 $x^3+\\frac{1}{x^3}$을 계산한다."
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
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "단답형",
      "복소수",
      "CONFIRMATION"
    ],
    "content": "자연수 $n$에 대하여 $p(n)=\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)^{n+1}+\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)^n$이 실수가 되게 하는 $40$ 이하의 자연수 $n$의 개수를 구하시오. (단, $i=\\sqrt{-1}$이다.) (5점)",
    "choices": [],
    "answer": "14",
    "solution": "$\\omega=\\frac{-1+\\sqrt{3}i}{2}$라 하면 $\\omega^2+\\omega+1=0$이고 $\\omega^3=1$이다.\n$p(n)=\\omega^{n+1}+\\omega^n=\\omega^n(\\omega+1)$\n(i) $n=3k-2$ ($k$는 자연수)일 때: $\\omega^n=\\omega$이므로 $p(n)=\\omega(\\omega+1)=\\omega^2+\\omega=-1$ (실수)\n(ii) $n=3k-1$일 때: $\\omega^n=\\omega^2$이므로 $p(n)=\\omega^2(\\omega+1)=1+\\omega^2=-\\omega$ (허수)\n(iii) $n=3k$일 때: $\\omega^n=1$이므로 $p(n)=\\omega+1$ (허수)\n따라서 $n=3k-2$ 꼴일 때만 실수이므로 $1\\le 3k-2\\le 40$에서 $1\\le k\\le 14$, 총 $14$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 $\\omega$의 주기성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 3에 따른 나머지 분류만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\omega=\\frac{-1+\\sqrt{3}i}{2}$의 주기 $3$과 $\\omega^2+\\omega+1=0$을 이용해 $p(n)$이 실수가 되는 $n\\pmod 3$을 판별한다.",
    "level": "상",
    "primaryMethod": "$\\omega^3=1, \\omega^2+\\omega+1=0$을 이용해 $n=3k-2, 3k-1, 3k$의 세 경우를 판정한다.",
    "decisiveStep": "$n\\equiv 1\\pmod 3$일 때만 $p(n)=\\omega^2+\\omega=-1$로 실수가 되어 $40$ 이하 $14$개를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-159 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q17",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "허근",
            "src": "solution",
            "quote": "$\\omega^2+\\omega+1=0$이고 $\\omega^3=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "삼차방정식 허근 ω의 성질과 주기 3으로 실수 여부를 판정함"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "$n=3k-2$ 꼴일 때만 실수이므로",
            "evidenceType": "IMPLIED",
            "justification": "3으로 나눈 나머지에 따라 경우를 나눔"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$p(n)=\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)^{n+1}+\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)^n$이"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수가 되게 하는"
          }
        ]
      },
      "reasons": {
        "method": "$\\omega^3=1, \\omega^2+\\omega+1=0$을 이용해 $n=3k-2, 3k-1, 3k$의 세 경우를 판정한다."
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
    "points": 5.8,
    "questionType": "단답형",
    "layoutTag": "short",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "단답형",
      "여러 가지 부등식",
      "ADVANCED"
    ],
    "content": "좌표평면에서 직선 $y=t$가 두 이차함수 $y=x^2+1$, $y=-x^2+4x+3$의 그래프와 만날 때, 서로 다른 교점의 개수가 $4$가 되도록 하는 모든 실수 $t$의 값의 범위를 구하시오. (5.8점)",
    "choices": [],
    "answer": "$1 < t < 4-2\\sqrt{2}$ 또는 $4-2\\sqrt{2} < t < 4+2\\sqrt{2}$ 또는 $4+2\\sqrt{2} < t < 7$",
    "solution": "$y=x^2+1$의 최솟값은 $1$이므로 $y=t$와 서로 다른 두 점에서 만나려면 $t>1$\n$y=-x^2+4x+3=-(x-2)^2+7$의 최댓값은 $7$이므로 $y=t$와 서로 다른 두 점에서 만나려면 $t<7$\n한편 두 이차함수의 교점 위를 $y=t$가 지나면 교점이 겹쳐 서로 다른 교점의 개수가 $3$이 된다.\n$x^2+1=-x^2+4x+3\\implies x^2-2x-1=0\\implies x=1\\pm\\sqrt{2}$\n이때 $y$좌표는 $(1\\pm\\sqrt{2})^2+1=4\\pm 2\\sqrt{2}$이고 모두 $(1, 7)$에 속한다.\n따라서 구하는 $t$의 범위는 $1<t<4-2\\sqrt{2}$ 또는 $4-2\\sqrt{2}<t<4+2\\sqrt{2}$ 또는 $4+2\\sqrt{2}<t<7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수평선 $y=t$에 따른 교점 개수 범위를 구하는 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "piecewise-polynomial-spike-v1",
      "graphPlan": {
        "family": "piecewise-polynomial",
        "functionName": "f",
        "pieces": [
          {
            "coefficients": [
              "1",
              "0",
              "1"
            ]
          }
        ],
        "sourceDomain": {
          "kind": "ALL_REALS"
        },
        "referenceCurves": [
          {
            "id": "g",
            "name": "g",
            "coefficients": [
              "3",
              "4",
              "-1"
            ],
            "intersectionX": [
              "1-sqrt(2)",
              "1+sqrt(2)"
            ]
          }
        ],
        "requiredPoints": [
          {
            "id": "A",
            "x": "1-sqrt(2)",
            "y": "4-2*sqrt(2)"
          },
          {
            "id": "B",
            "x": "1+sqrt(2)",
            "y": "4+2*sqrt(2)"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "두 포물선의 교점 y좌표 4-2√2, 4+2√2를 (1, 7)에서 제외해야 교점이 4개이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선이 각각 수평선 $y=t$와 $2$점씩 만나는 범위 $(1, 7)$에서 두 포물선 자체의 교점 $y$좌표 $4\\pm 2\\sqrt{2}$를 제외해야 한다.",
    "level": "상",
    "primaryMethod": "각 이차함수가 $y=t$와 두 점에서 만날 조건 $1<t<7$을 구하고 두 포물선 교점의 $y$좌표를 제외한다.",
    "decisiveStep": "$x^2+1=-x^2+4x+3$의 근 $x=1\\pm\\sqrt{2}$의 $y$좌표 $4\\pm 2\\sqrt{2}$를 구해 범위에서 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-181 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q18",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 교점의 개수가 $4$가 되도록 하는"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $y=x^2+1$, $y=-x^2+4x+3$"
          },
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "$x^2+1=-x^2+4x+3\\implies x^2-2x-1=0\\implies x=1\\pm\\sqrt{2}$",
            "evidenceType": "IMPLIED",
            "justification": "두 포물선의 교점 y좌표를 이차방정식으로 구해 제외함"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=t$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "각 이차함수가 $y=t$와 두 점에서 만날 조건 $1<t<7$을 구하고 두 포물선 교점의 $y$좌표를 제외한다."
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
    "points": 12.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리",
    "tags": [
      "서술형",
      "항등식과 나머지정리",
      "ADVANCED"
    ],
    "content": "모든 항의 계수가 실수인 삼차다항식 $f(x)$가 다음 조건을 만족시킨다.<br>(가) $f\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)=6+6\\sqrt{3}i$<br>(나) 다항식 $f(x)-2x-3$을 $x$, $x-1$, $x-2$로 각각 나누었을 때의 나머지는 모두 같다.<br>$f(x)$를 $x-3$으로 나누었을 때의 나머지를 구하는 과정을 서술하시오. (단, $i=\\sqrt{-1}$) (12점)",
    "choices": [],
    "answer": "22",
    "solution": "조건 (나)에서 공통 나머지를 $k$ ($k$는 실수)라 하면\n$f(x)-2x-3=ax(x-1)(x-2)+k$ ($a\\neq 0$인 실수)\n$\\omega=\\frac{-1+\\sqrt{3}i}{2}$라 하면 $\\omega^2+\\omega+1=0$, $\\omega^3=1$이다.\n$\\omega(\\omega-1)(\\omega-2)=\\omega^3-3\\omega^2+2\\omega=1-3(-\\omega-1)+2\\omega=4+5\\omega=\\frac{3+5\\sqrt{3}i}{2}$\n조건 (가)에서 $f(\\omega)-2\\omega-3=(6+6\\sqrt{3}i)-(-1+\\sqrt{3}i)-3=4+5\\sqrt{3}i$\n따라서 $a\\cdot\\frac{3+5\\sqrt{3}i}{2}+k=4+5\\sqrt{3}i$\n$a, k$가 실수이므로 허수부분에서 $\\frac{5}{2}a=5\\implies a=2$\n실수부분에서 $\\frac{3}{2}\\cdot 2+k=4\\implies k=1$\n그러므로 $f(x)=2x(x-1)(x-2)+2x+4$이고\n$f(3)=2\\cdot 3\\cdot 2\\cdot 1+6+4=22$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 나머지 조건과 복소수 대입 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 복소수 상등 계산만으로 풀이가 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지가 같은 조건에서 삼차식을 $ax(x-1)(x-2)+2x+3+k$로 세우고 허수 $\\omega$ 대입 후 복소수 상등으로 $a, k$를 구한다.",
    "level": "상",
    "primaryMethod": "$f(x)-2x-3=ax(x-1)(x-2)+k$로 두고 $\\omega$를 대입해 실수·허수부분을 비교한다.",
    "decisiveStep": "$\\omega(\\omega-1)(\\omega-2)=\\frac{3+5\\sqrt{3}i}{2}$를 계산해 $a=2, k=1$을 구하고 $f(3)=22$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-142 직접 매핑"
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q19",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-3$으로 나누었을 때의 나머지를 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "조건 (나)에서 공통 나머지를 $k$",
            "evidenceType": "IMPLIED",
            "justification": "공통 나머지 k와 인수정리로 삼차식 형태를 구성함"
          },
          {
            "term": "복소수",
            "src": "solution",
            "quote": "$a, k$가 실수이므로 허수부분에서",
            "evidenceType": "IMPLIED",
            "justification": "ω 대입 후 복소수 상등 조건으로 a, k를 결정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $f(x)$"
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
      "reasons": {
        "method": "$f(x)-2x-3=ax(x-1)(x-2)+k$로 두고 $\\omega$를 대입해 실수·허수부분을 비교한다."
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
    "points": 12.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "서술형",
      "여러 가지 부등식",
      "ADVANCED"
    ],
    "content": "최고차항의 계수가 $1$인 이차함수 $f(x)$가 있다. $x$에 대한 방정식 $$f(x)\\left(f(x)+\\dfrac{1}{3}f(t)\\right)=0$$의 서로 다른 실근의 개수가 $3$이 되도록 하는 모든 실수 $t$의 값이 $-1, 7$일 때, $f(8)$의 값을 구하는 과정을 서술하시오. (12점)",
    "choices": [],
    "answer": "21",
    "solution": "$f(x)=(x-p)^2+q$라 하자.\n방정식 $f(x)\\left(f(x)+\\frac{1}{3}f(t)\\right)=0$은 $f(x)=0$ 또는 $f(x)=-\\frac{1}{3}f(t)$이다.\n만약 $q>0$이면 $f(x)=0$의 실근이 없어 총 실근은 최대 $2$개이다.\n만약 $q=0$이면 $f(x)=0$의 실근은 $x=p$ ($1$개)이고 $t\\neq p$인 모든 $t$에 대해 $-\\frac{1}{3}f(t)<0$이 되어 실근이 $1$개가 된다($3$개 불가능).\n따라서 $q<0$이어야 하며, $f(x)=0$은 서로 다른 두 실근을 갖는다.\n이때 전체 실근이 $3$개가 되려면 $f(x)=-\\frac{1}{3}f(t)$가 중근 $x=p$를 가져야 하므로 $-\\frac{1}{3}f(t)=q$, 즉 $f(t)=-3q$이어야 한다.\n$f(t)=-3q$의 두 근이 $-1, 7$이므로 대칭축 $p=\\frac{-1+7}{2}=3$이고\n$(7-3)^2+q=-3q\\implies 16=-4q\\implies q=-4$\n따라서 $f(x)=(x-3)^2-4$이므로 $f(8)=(8-3)^2-4=21$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 $t$에 따른 실근 개수 조건 추론 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "5",
          "-6",
          "1"
        ],
        "domain": [
          -2,
          8
        ],
        "viewport": [
          -2,
          8,
          -6,
          15
        ],
        "referenceLines": [
          {
            "id": "l1",
            "y": -4
          },
          {
            "id": "l2",
            "y": 12
          }
        ],
        "requiredPoints": [
          {
            "id": "V",
            "x": 3,
            "y": -4
          },
          {
            "id": "A",
            "x": -1,
            "y": 12
          },
          {
            "id": "B",
            "x": 7,
            "y": 12
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "f(x)=(x-3)^2-4에서 f(t)=12를 만족하는 t=-1, 7일 때 y=-(1/3)f(t)=-4가 꼭짓점에 접해 총 3실근을 갖는다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식 $f(x)\\{f(x)+\\frac{1}{3}f(t)\\}=0$의 실근 개수가 $3$이 되는 유일한 구조($q<0$이고 $f(t)=-3q$)를 추론해 꼭짓점을 확정한다.",
    "level": "상",
    "primaryMethod": "$f(x)=(x-p)^2+q$에서 $f(x)=0$과 $f(x)=-\\frac{1}{3}f(t)$의 근의 개수 조합을 경우 분기한다.",
    "decisiveStep": "$q<0$일 때 $f(t)=-3q$의 두 근이 $-1, 7$이므로 $p=3$, $q=-4$를 구해 $f(8)=21$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178 직접 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "26_매산고_1학기_중간_고1_유사2#q20",
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(8)$의 값을 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 있다."
          },
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수가 $3$이 되도록"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "방정식 $f(x)\\left(f(x)+\\frac{1}{3}f(t)\\right)=0$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "$f(x)=(x-p)^2+q$에서 $f(x)=0$과 $f(x)=-\\frac{1}{3}f(t)$의 근의 개수 조합을 경우 분기한다."
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
