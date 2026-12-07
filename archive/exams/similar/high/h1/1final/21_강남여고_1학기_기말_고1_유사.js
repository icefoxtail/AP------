/* 2021학년도 강남여고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_강남여고_1학기_기말_고1_유사";
window.examDisplayTitle = "2021학년도 강남여고 1학년 1학기 기말고사 유사";
window.examMeta = {
  "stem": "21_강남여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/21_강남여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 27,
  "totalScore": 100.0,
  "generatedAt": "2026-12-05"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "연립일차부등식",
      "정수"
    ],
    "content": "연립부등식 $3x-5\\le 2x-1<4x+3$을 만족시키는 모든 정수 $x$의 값의 합은? [2.5점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "주어진 연립부등식은 $\\begin{cases} 3x-5\\le 2x-1 \\\\ 2x-1<4x+3 \\end{cases}$이다.\n첫째 부등식에서 $x\\le 4$이고, 둘째 부등식에서 $-4<2x$, 즉 $x>-2$이다.\n따라서 해는 $-2<x\\le 4$이므로 정수 $x$는 $-1, 0, 1, 2, 3, 4$이고 그 합은 $-1+0+1+2+3+4=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식의 해에 속하는 정수의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 부등식의 공통 범위와 정수 합 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수의 개수 대신 모든 정수의 합을 구하도록 목표를 전환하고 양 끝 경계 부호를 조정했다.",
    "level": "하",
    "primaryMethod": "$3x-5\\le 2x-1$과 $2x-1<4x+3$을 연립해 $-2<x\\le 4$를 구한 뒤 정수들의 합을 계산한다.",
    "decisiveStep": "왼쪽 경계 $-2<x$에 등호가 없으므로 $-2$를 제외하고 $-1$부터 $4$까지 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "연립일차부등식",
      "l4": "A<=B<C 꼴 정수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CHAIN_LINEAR_INEQ",
      "templateKey": "TPL_HALF_OPEN_INT_SUM",
      "why": "연립일차부등식 정수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 2.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "이차부등식",
      "정수"
    ],
    "content": "부등식 $(x-3)(x+2)<6$을 만족시키는 모든 정수 $x$의 개수는? [2.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "주어진 부등식을 전개하여 정리하면 $x^2-x-6<6 \\implies x^2-x-12=(x-4)(x+3)<0$이다.\n따라서 해는 $-3<x<4$이므로 정수 $x$는 $-2, -1, 0, 1, 2, 3$의 $6$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "전개 및 이항 후 인수분해로 이차부등식의 정수 해 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 인수분해와 정수 개수 세기만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 해의 합 대신 개수를 구하도록 목표를 전환하고 식의 계수를 새로 구성했다.",
    "level": "하",
    "primaryMethod": "좌변을 전개해 $x^2-x-12=(x-4)(x+3)<0$으로 인수분해한 뒤 $-3<x<4$의 정수를 센다.",
    "decisiveStep": "양 끝 $-3$과 $4$가 제외되므로 정수 개수가 $6$개임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식 풀이",
      "l4": "전개형 이차부등식 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPAND_QUAD_INEQ",
      "templateKey": "TPL_INT_COUNT_OPEN",
      "why": "전개형 이차부등식 정수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-4)(x+3)<0",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $(x-3)(x+2)<6$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          }
        ]
      }
    },
    "hold": ""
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "중점",
      "무게중심",
      "거리"
    ],
    "content": "삼각형 $ABC$에서 점 $A$의 좌표가 $(-1, 5)$, 변 $AC$의 중점 $M$의 좌표가 $(1, 3)$, 삼각형 $ABC$의 무게중심 $G$의 좌표가 $(3, 3)$일 때, 선분 $BC$의 길이는? [3.0점]",
    "choices": [
      "$\\sqrt{5}$",
      "$3$",
      "$\\sqrt{10}$",
      "$4$",
      "$2\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "점 $C$의 좌표를 $(x_C, y_C)$라 하면 변 $AC$의 중점이 $M(1, 3)$이므로\n$\\dfrac{-1+x_C}{2}=1$, $\\dfrac{5+y_C}{2}=3 \\implies C(3, 1)$이다.\n점 $B$의 좌표를 $(x_B, y_B)$라 하면 무게중심이 $G(3, 3)$이므로\n$\\dfrac{-1+x_B+3}{3}=3$, $\\dfrac{5+y_B+1}{3}=3 \\implies B(7, 3)$이다.\n따라서 선분 $BC$의 길이는 $\\overline{BC}=\\sqrt{(7-3)^2+(3-1)^2}=\\sqrt{16+4}=2\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중점과 무게중심 좌표로부터 나머지 꼭짓점을 구해 두 점 거리를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점·무게중심 역산 및 두 점 거리 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점과 $B$ 사이의 거리 $\\overline{OB}$ 대신 변 $BC$의 길이 $\\overline{BC}$를 구하도록 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "중점 $M(1, 3)$으로 $C(3, 1)$을, 무게중심 $G(3, 3)$으로 $B(7, 3)$을 역산한 뒤 $\\overline{BC}$를 구한다.",
    "decisiveStep": "$B(7, 3)$과 $C(3, 1)$의 두 점 사이 거리를 계산해 $2\\sqrt{5}$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "중점과 무게중심으로 변 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CENTROID_MIDPT_SIDE",
      "templateKey": "TPL_FIND_BC_LENGTH",
      "why": "중점·무게중심으로 변 BC 길이"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "길이는?"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점 $M$",
            "evidenceType": "DIRECT"
          },
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심 $G$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$에서"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "도형의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "접선",
      "수직"
    ],
    "content": "원 $(x-1)^2+(y+1)^2=5$에 접하고 직선 $x+2y-3=0$에 수직인 접선의 $y$절편 중 양수인 값은? [3.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$\\sqrt{5}$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "직선 $x+2y-3=0$의 기울기가 $-\\dfrac{1}{2}$이므로 수직인 접선의 기울기는 $2$이다.\n접선의 방정식을 $y=2x+n$, 즉 $2x-y+n=0$이라 하면 원 중심 $(1, -1)$까지의 거리가 반지름 $\\sqrt{5}$와 같으므로\n$\\dfrac{|2(1)-(-1)+n|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5} \\implies |n+3|=5$\n따라서 $n=2$ 또는 $n=-8$이므로 양수인 $y$절편은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 원에 접하고 주어진 직선에 수직인 접선의 y절편을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 기울기 도출 및 중심-직선 거리 공식만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심 원을 평행이동된 원 $(x-1)^2+(y+1)^2=5$로 확장해 중심-직선 거리 공식을 사용하도록 변형했다.",
    "level": "하",
    "primaryMethod": "수직 직선의 기울기 $2$로 $2x-y+n=0$을 세우고 원 중심 $(1, -1)$까지의 거리가 $\\sqrt{5}$임을 푼다.",
    "decisiveStep": "$|n+3|=5$에서 양수 $n=2$를 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "수직 조건 접선 y절편"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PERP_CIRCLE_TANGENT",
      "templateKey": "TPL_SHIFTED_CIRCLE_POS_Y_INT",
      "why": "평행이동 원 수직 접선 양수 y절편"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선의 $y$절편"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리가",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+1)^2=5$"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $x+2y-3=0$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수인"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "축에 동시에 접하는 원"
    ],
    "content": "중심이 제$2$사분면 위에 있고 $x$축과 $y$축에 동시에 접하는 원의 넓이가 $16\\pi$일 때, 이 원의 방정식이 $x^2+y^2+ax+by+c=0$이다. $a+b+c$의 값은? [3.0점]",
    "choices": [
      "$16$",
      "$8$",
      "$0$",
      "$-8$",
      "$-16$"
    ],
    "answer": "①",
    "solution": "원의 넓이가 $16\\pi$이므로 반지름의 길이는 $r=4$이다.\n중심이 제$2$사분면 위에 있고 $x$축, $y$축에 동시에 접하므로 중심의 좌표는 $(-4, 4)$이다.\n원의 방정식은 $(x+4)^2+(y-4)^2=16$, 즉 $x^2+y^2+8x-8y+16=0$이다.\n따라서 $a=8, b=-8, c=16$이므로 $a+b+c=8-8+16=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제2사분면에서 두 축에 접하고 넓이가 주어진 원의 일반형 계수 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심 좌표 결정 및 전개 계수 비교만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면과 둘레 조건을 제2사분면과 넓이 $16\\pi$ 조건으로 바꾸어 부호 처리를 전환했다.",
    "level": "하",
    "primaryMethod": "넓이 $16\\pi$에서 반지름 $4$와 제$2$사분면 중심 $(-4, 4)$를 구해 일반형으로 전개한다.",
    "decisiveStep": "제$2$사분면 중심의 부호가 $(-4, 4)$임을 정확히 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "축에 접하는 원",
      "l4": "제2사분면 두 축 접원 일반형 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUADRANT_AXES_CIRCLE",
      "templateKey": "TPL_Q2_AREA_GENERAL_SUM",
      "why": "2사분면 두 축 접원 일반형 계수 합"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $16\\pi$"
          }
        ],
        "method": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원의 방정식이",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립부등식",
    "tags": [
      "방정식과 부등식",
      "절댓값",
      "연립이차부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases} |x+1|\\le 5 \\\\ x^2-5x-6\\le 0 \\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [3.0점]",
    "choices": [
      "$6$",
      "$9$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": "②",
    "solution": "첫째 부등식 $|x+1|\\le 5$에서 $-5\\le x+1\\le 5$, 즉 $-6\\le x\\le 4$이다.\n둘째 부등식 $(x-6)(x+1)\\le 0$에서 $-1\\le x\\le 6$이다.\n두 부등식의 공통 범위는 $-1\\le x\\le 4$이므로 정수 $x$는 $-1, 0, 1, 2, 3, 4$이다.\n따라서 구하는 합은 $-1+0+1+2+3+4=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 부등식과 이차부등식의 연립부등식 정수 해의 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 부등식 풀이 및 교집합 정수 합 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 정수 $-1$이 포함되도록 절댓값과 이차부등식의 경계를 새로 설계했다.",
    "level": "하",
    "primaryMethod": "$-6\\le x\\le 4$와 $-1\\le x\\le 6$의 공통 범위 $-1\\le x\\le 4$에 속한 정수를 더한다.",
    "decisiveStep": "음수 경계 $-1$을 포함해 $-1$부터 $4$까지 빠짐없이 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "절댓값과 이차부등식 연립 정수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_AND_QUAD_SYSTEM",
      "templateKey": "TPL_CLOSED_INT_SUM_NEG1",
      "why": "절댓값·이차부등식 연립 정수 합"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.0,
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
    "category": "방정식과 부등식 > 근과 계수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-2x+3=0$의 두 허근을 $\\alpha, \\beta$라 할 때, $\\alpha^3+\\beta^3$의 값은? [3.0점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$10$",
      "$26$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-2x+3=0$의 두 근이 $\\alpha, \\beta$이므로 근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=3$이다.\n따라서 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=2^3-3\\cdot 3\\cdot 2=8-18=-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 계수의 관계와 세제곱 합 곱셈 공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 대입만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha^2+\\beta^2$ 대신 $\\alpha^3+\\beta^3$의 값을 구하도록 차수를 확장하고 계수를 새로 구성했다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=2, \\alpha\\beta=3$을 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다.",
    "decisiveStep": "세제곱 합 공식의 $-3\\alpha\\beta(\\alpha+\\beta)$ 항의 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "세제곱 합 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_VIETA_CUBIC_SUM",
      "templateKey": "TPL_ALPHA3_BETA3_EVAL",
      "why": "근과 계수의 관계 세제곱 합"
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
            "quote": "이차방정식 $x^2-2x+3=0$"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "두 허근을 $\\alpha, \\beta$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "방정식과 부등식 > 연립이차방정식",
    "tags": [
      "방정식과 부등식",
      "연립방정식",
      "인수분해",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases} x^2-3xy+2y^2=0 \\\\ x^2+xy+y^2=21 \\end{cases}$의 해를 $x=a, y=b$라 할 때, $a+b$의 최댓값은? [3.3점]",
    "choices": [
      "$\\sqrt{21}$",
      "$3\\sqrt{3}$",
      "$2\\sqrt{7}$",
      "$4\\sqrt{3}$",
      "$7$"
    ],
    "answer": "③",
    "solution": "첫째 식을 인수분해하면 $(x-y)(x-2y)=0$이므로 $x=y$ 또는 $x=2y$이다.\n(i) $x=y$일 때: $3y^2=21 \\implies y^2=7$이므로 $y=\\pm\\sqrt{7}$이다. 이때 $a+b=\\pm 2\\sqrt{7}$이다.\n(ii) $x=2y$일 때: $4y^2+2y^2+y^2=7y^2=21 \\implies y^2=3$이므로 $y=\\pm\\sqrt{3}$이다. 이때 $a+b=\\pm 3\\sqrt{3}$이다.\n$2\\sqrt{7}=\\sqrt{28}>\\sqrt{27}=3\\sqrt{3}$이므로 $a+b$의 최댓값은 $2\\sqrt{7}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동차 연립이차방정식의 해 중 합의 최댓값을 무리수 대소 비교로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 경우 대입 풀이 및 제곱근 크기 비교만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 갈래에서 나온 $2\\sqrt{7}$과 $3\\sqrt{3}$의 대소 비교($\\sqrt{28}>\\sqrt{27}$)가 핵심이 되도록 식을 재설계했다.",
    "level": "중",
    "primaryMethod": "첫째 식에서 $x=y, x=2y$를 둘째 식에 대입해 얻은 $2\\sqrt{7}$과 $3\\sqrt{3}$을 비교한다.",
    "decisiveStep": "$2\\sqrt{7}=\\sqrt{28}$과 $3\\sqrt{3}=\\sqrt{27}$을 근호 안으로 넣어 최댓값을 정확히 비교한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "동차 연립이차방정식 해 합 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_HOMOG_SYS_MAX_SUM",
      "templateKey": "TPL_SQRT28_VS_SQRT27",
      "why": "연립이차방정식 해 합 무리수 비교"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 부등식",
    "tags": [
      "방정식과 부등식",
      "절댓값",
      "부등식",
      "정수"
    ],
    "content": "부등식 $|2x-1|+|x+2|\\le 6$을 만족시키는 정수 $x$의 개수는? [3.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "④",
    "solution": "(i) $x<-2$일 때: $-(2x-1)-(x+2)\\le 6 \\implies -3x-1\\le 6 \\implies x\\ge -\\dfrac{7}{3}$이므로 $-\\dfrac{7}{3}\\le x<-2$이다. (정수 없음)\n(ii) $-2\\le x<\\dfrac{1}{2}$일 때: $-(2x-1)+(x+2)\\le 6 \\implies -x+3\\le 6 \\implies x\\ge -3$이므로 $-2\\le x<\\dfrac{1}{2}$이다. (정수: $-2, -1, 0$)\n(iii) $x\\ge \\dfrac{1}{2}$일 때: $(2x-1)+(x+2)\\le 6 \\implies 3x+1\\le 6 \\implies x\\le \\dfrac{5}{3}$이므로 $\\dfrac{1}{2}\\le x\\le \\dfrac{5}{3}$이다. (정수: $1$)\n따라서 만족시키는 정수 $x$는 $-2, -1, 0, 1$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계수가 다른 두 절댓값 항의 합 부등식의 정수 해 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 구간 분류 및 정수 개수 세기만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 $1$인 대칭형에서 계수가 $2$와 $1$인 비대칭 절댓값 부등식으로 구조를 발전시켰다.",
    "level": "하",
    "primaryMethod": "$x=-2, \\dfrac{1}{2}$을 기준으로 세 구간으로 나누어 각 구간의 정수를 센다.",
    "decisiveStep": "첫째 구간 $-\\dfrac{7}{3}\\le x<-2$에는 정수가 포함되지 않음을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "절댓값을 포함한 부등식",
      "l4": "비대칭 절댓값 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ASYM_ABS_INT_COUNT",
      "templateKey": "TPL_THREE_INTERVAL_COUNT4",
      "why": "비대칭 절댓값 부등식 정수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수는?"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|2x-1|+|x+2|\\le 6$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "방정식과 부등식",
      "연립이차부등식",
      "매개변수"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-x-2>0 \\\\ x^2-(a-3)x-3a\\le 0 \\end{cases}$의 해가 $-3\\le x<-1$일 때, 실수 $a$의 최솟값은? [3.4점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "④",
    "solution": "첫째 부등식 $(x+1)(x-2)>0$에서 $x<-1$ 또는 $x>2$이다.\n둘째 부등식은 $(x+3)(x-a)\\le 0$이다.\n연립부등식의 해가 $-3\\le x<-1$이 되려면 $a>-3$이고 구간 $[-3, a]$가 $x<-1$ 또는 $x>2$와 만나는 부분이 $[-3, -1)$뿐이어야 하므로 $-1\\le a\\le 2$이다.\n따라서 실수 $a$의 최솟값은 $-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차부등식의 주어진 해로부터 매개변수의 최솟값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 교집합 경계 등호 판정만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해의 구간을 오른쪽에서 왼쪽($-3\\le x<-1$)으로 전환하고 실수 $a$의 최솟값을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "첫째 해 $x<-1$ 또는 $x>2$와 둘째 해 $[-3, a]$의 교집합이 $[-3, -1)$이 되도록 $-1\\le a\\le 2$를 세운다.",
    "decisiveStep": "$a=-1$일 때도 $[-3, -1]$과의 교집합이 $[-3, -1)$이 되어 등호가 성립함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "해가 주어진 연립부등식 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_GIVEN_HALF_OPEN_MIN",
      "templateKey": "TPL_LEFT_BRANCH_MIN_NEG1",
      "why": "연립부등식 왼쪽 해 최솟값"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값은?"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 $-3\\le x<-1$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "이차부등식",
      "해가 없음",
      "판별식"
    ],
    "content": "$x$에 대한 이차부등식 $(k+2)x^2-2x+k-1\\ge 0$이 해를 갖지 않도록 하는 정수 $k$의 최댓값은? [3.5점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "②",
    "solution": "이차부등식이므로 $k+2\\ne 0$이다.\n$(k+2)x^2-2x+k-1\\ge 0$이 해를 갖지 않으려면 위로 볼록($k+2<0$, 즉 $k<-2$)이고 판별식 $\\dfrac{D}{4}<0$이어야 한다.\n$\\dfrac{D}{4}=(-1)^2-(k+2)(k-1)=1-(k^2+k-2)=-k^2-k+3<0$, 즉 $k^2+k-3>0$이다.\n$k<-2$인 정수 $k=-3$을 대입하면 $(-3)^2+(-3)-3=3>0$으로 성립한다.\n따라서 정수 $k$의 최댓값은 $-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식이 해를 갖지 않을 조건을 최고차항 부호와 판별식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "위로 볼록 조건과 판별식 부등식 확인만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호를 $>0$에서 $\\ge 0$으로 바꾸어 판별식 경계 등호가 빠지도록 조건을 조정했다.",
    "level": "중",
    "primaryMethod": "최고차항 계수 $k+2<0$과 판별식 $D/4<0$을 동시에 만족하는 정수 $k$의 최댓값을 구한다.",
    "decisiveStep": "부등호가 $\\ge 0$이므로 $D=0$이면 해가 $1$개 존재하게 되어 반드시 $D<0$이어야 함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식의 해의 조건",
      "l4": "해를 갖지 않는 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NO_SOL_QUAD_INEQ",
      "templateKey": "TPL_GE_ZERO_NO_SOL_MAX_INT",
      "why": "ge 0 해가 없는 이차부등식 최댓값"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $(k+2)x^2-2x+k-1\\ge 0$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.6,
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
    "category": "방정식과 부등식 > 복소수",
    "tags": [
      "방정식과 부등식",
      "복소수",
      "음수의 제곱근"
    ],
    "content": "등식 $\\dfrac{a}{1+i}+\\dfrac{b}{1-i}=-10-6i$를 만족시키는 두 실수 $a, b$에 대하여 $\\sqrt{a}\\sqrt{b}$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$8$",
      "$4$",
      "$-8$",
      "$-12$",
      "$-16$"
    ],
    "answer": "③",
    "solution": "좌변을 분모의 실수화를 통해 정리하면\n$\\dfrac{a(1-i)+b(1+i)}{(1+i)(1-i)}=\\dfrac{a+b}{2}+\\dfrac{b-a}{2}i=-10-6i$이다.\n$a, b$가 실수이므로 $\\dfrac{a+b}{2}=-10$, $\\dfrac{b-a}{2}=-6$, 즉 $a+b=-20$, $b-a=-12$이다.\n두 식을 연립하면 $2b=-32$에서 $b=-16$, $a=-4$이다.\n$a<0, b<0$이므로 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}=-\\sqrt{(-4)(-16)}=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 조건으로 음수 실수 a, b를 구해 음수 제곱근 곱을 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 실수화 연립방정식과 음수 제곱근 성질 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변 복소수 값을 재설계하여 $a=-4, b=-16$에서 $\\sqrt{a}\\sqrt{b}=-8$이 도출되도록 변형했다.",
    "level": "중",
    "primaryMethod": "분모 실수화 후 복소수 상등으로 $a=-4, b=-16$을 구하고 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$를 적용한다.",
    "decisiveStep": "$a<0, b<0$이므로 $\\sqrt{a}\\sqrt{b}$ 앞에 음의 부호($-$)가 붙음을 정확히 처리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산과 음수의 제곱근",
      "l4": "복소수 상등과 음수 제곱근 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPLEX_EQ_NEG_SQRT",
      "templateKey": "TPL_CONJ_FRAC_SUM_NEG_PROD",
      "why": "복소수 상등 음수 제곱근 곱"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a, b$",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "도형의 방정식 > 직선의 방정식과 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "수직",
      "점과 직선 사이의 거리"
    ],
    "content": "직선 $x+2y-4=0$에 수직이고 점 $(1, -3)$으로부터의 거리가 $\\sqrt{5}$인 두 직선의 $y$절편의 합은? [3.6점]",
    "choices": [
      "$10$",
      "$5$",
      "$0$",
      "$-5$",
      "$-10$"
    ],
    "answer": "⑤",
    "solution": "직선 $x+2y-4=0$의 기울기가 $-\\dfrac{1}{2}$이므로 이에 수직인 직선의 기울기는 $2$이다.\n구하는 직선을 $2x-y+k=0$이라 하면 점 $(1, -3)$에서의 거리가 $\\sqrt{5}$이므로\n$\\dfrac{|2(1)-(-3)+k|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5} \\implies |k+5|=5$\n따라서 $k=0$ 또는 $k=-10$이므로 두 직선의 $y$절편은 $0$과 $-10$이고, 그 합은 $-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직인 직선 중 정점으로부터 일정 거리에 있는 두 직선의 y절편 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점-직선 거리 공식과 절댓값 방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건을 수직 조건으로 전환하고 두 $y$절편의 차 대신 합을 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "기울기 $2$인 직선 $2x-y+k=0$과 점 $(1, -3)$ 사이의 거리가 $\\sqrt{5}$임을 푼다.",
    "decisiveStep": "$2x-y+k=0$에서 $y=2x+k$이므로 $k$ 자체가 $y$절편임을 바로 사용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "수직 직선 일정 거리 y절편 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PERP_DIST_TWO_LINES",
      "templateKey": "TPL_Y_INT_SUM_CONST_DIST",
      "why": "수직 직선 거리 조건 y절편 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "합은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리가 $\\sqrt{5}$인",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $x+2y-4=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "수직선",
      "내분점",
      "외분점",
      "대소 비교"
    ],
    "content": "수직선 위의 두 점 $A(a)$, $B(b)$ ($a<b$)에 대하여 $x_1=\\dfrac{2a+3b}{5}$, $x_2=\\dfrac{a+b}{2}$, $x_3=2a-b$일 때, $x_1, x_2, x_3$의 대소 관계를 바르게 나타낸 것은? [3.6점]",
    "choices": [
      "$x_1<x_2<x_3$",
      "$x_3<x_2<x_1$",
      "$x_2<x_1<x_3$",
      "$x_3<x_1<x_2$",
      "$x_2<x_3<x_1$"
    ],
    "answer": "②",
    "solution": "$a<b$이므로:\n$x_1=\\dfrac{3b+2a}{3+2}$는 선분 $AB$를 $3:2$로 내분하는 점의 좌표이므로 중점 $x_2=\\dfrac{a+b}{2}$보다 $B$에 가까워 $x_2<x_1<b$이다.\n$x_3=\\dfrac{1\\cdot b-2\\cdot a}{1-2}=2a-b$는 선분 $AB$를 $1:2$로 외분하는 점의 좌표로 $A(a)$의 왼쪽에 있으므로 $x_3<a<x_2$이다.\n따라서 대소 관계는 $x_3<x_2<x_1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 위 내분점, 중점, 외분점 식의 기하학적 위치로 대소를 비교하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분비와 외분비의 위치 판별만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분점을 $A$의 왼쪽($1:2$ 외분점 $2a-b$)에 배치하고 중점과 $3:2$ 내분점을 비교하도록 재구성했다.",
    "level": "중",
    "primaryMethod": "$x_1$을 $3:2$ 내분점, $x_2$를 중점, $x_3$을 $1:2$ 외분점으로 해석해 위치를 비교한다.",
    "decisiveStep": "$2a-b=a-(b-a)<a$이므로 $x_3$이 가장 작음을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "내분점과 외분점",
      "l4": "수직선 내분·중점·외분 대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NUM_LINE_DIV_ORDER",
      "templateKey": "TPL_EXT_LEFT_MID_INT",
      "why": "수직선 외분·중점·내분 대소 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $A(a)$, $B(b)$"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          },
          {
            "term": "외분",
            "src": "solution",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "도형의 방정식 > 원과 좌표축의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "축과의 교점"
    ],
    "content": "원 $x^2+y^2-4x+6y=a-9$가 $x$축과 만나지 않고 $y$축과 서로 다른 두 점에서 만나도록 하는 실수 $a$의 값의 범위는? [3.7점]",
    "choices": [
      "$0\\le a<5$",
      "$0<a<5$",
      "$0<a\\le 5$",
      "$-4<a<5$",
      "$a>0$"
    ],
    "answer": "②",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x-2)^2+(y+3)^2=a+4$이다.\n원의 중심은 $(2, -3)$이고 반지름의 길이는 $r=\\sqrt{a+4}$ ($a>-4$)이다.\n(i) $x$축과 만나지 않으려면 중심의 $y$좌표의 절댓값이 반지름보다 커야 하므로 $|-3|>\\sqrt{a+4} \\implies a+4<9 \\implies a<5$이다.\n(ii) $y$축과 서로 다른 두 점에서 만나려면 중심의 $x$좌표의 절댓값이 반지름보다 작아야 하므로 $|2|<\\sqrt{a+4} \\implies a+4>4 \\implies a>0$이다.\n(i), (ii)에 의하여 실수 $a$의 값의 범위는 $0<a<5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원이 x축과 만나지 않고 y축과 두 점에서 만날 반지름 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변형 후 중심 좌표 절댓값과 반지름 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축·$y$축과의 만남 여부를 서로 반대로 뒤집고, '서로 다른 두 점' 조건으로 등호 제외를 판정하도록 변형했다.",
    "level": "중",
    "primaryMethod": "표준형 $(x-2)^2+(y+3)^2=a+4$에서 $2<\\sqrt{a+4}<3$을 연립한다.",
    "decisiveStep": "'서로 다른 두 점'이므로 $r>|2|$에 등호가 들어가지 않음을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 좌표축의 위치 관계",
      "l4": "한 축 불교점·다른 축 두 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_AXIS_INTERSECT",
      "templateKey": "TPL_NO_X_TWO_Y_RANGE",
      "why": "x축 불교점 y축 두 교점 범위"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "표준형",
            "src": "solution",
            "quote": "표준형으로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2-4x+6y=a-9$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$"
          }
        ]
      }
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
    "category": "방정식과 부등식 > 이차함수와 이차부등식",
    "tags": [
      "방정식과 부등식",
      "이차함수",
      "이차부등식",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2+ax+b$의 그래프를 갑은 일차항의 계수를 잘못 보고 $x$축과 두 점 $(-4, 0)$, $(4, 0)$에서 만나는 포물선 $g_1$을 그렸고, 을은 상수항을 잘못 보고 $g_2(-1)=g_2(7)$을 만족시키는 포물선 $g_2$를 그렸다. 부등식 $x^2+ax+b\\le 0$을 만족시키는 정수 $x$의 개수는? [4.0점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "④",
    "solution": "갑은 상수항 $b$를 바르게 보았으므로 두 $x$절편 $-4, 4$의 곱에 의하여 $b=(-4)\\times 4=-16$이다.\n을은 일차항의 계수 $a$를 바르게 보았고, $g_2(-1)=g_2(7)$이므로 대칭축은 $x=\\dfrac{-1+7}{2}=3$이다.\n따라서 $-\\dfrac{a}{2}=3$에서 $a=-6$이다.\n주어진 부등식은 $x^2-6x-16=(x+2)(x-8)\\le 0$이므로 $-2\\le x\\le 8$이다.\n만족시키는 정수 $x$는 $-2, -1, 0, \\dots, 8$의 $11$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "잘못 본 계수 조건을 x절편과 대칭축 조건으로 완결 기술해 이차부등식을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 복원과 이차부등식 인수분해만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식을 $\\le 0$으로 바꾸고 대칭축 조건을 $g_2(-1)=g_2(7)$로 새로 구성해 양 끝 포함 정수 개수를 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "갑의 $x$절편 곱으로 $b=-16$을, 을의 대칭축 $x=3$으로 $a=-6$을 복원해 $(x+2)(x-8)\\le 0$을 푼다.",
    "decisiveStep": "부등호가 $\\le 0$이므로 양 끝 $-2$와 $8$을 포함해 $8-(-2)+1=11$개임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "근과 계수의 관계와 축",
      "l4": "잘못 본 계수 복원 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MISREAD_COEFF_QUAD_INEQ",
      "templateKey": "TPL_X_INT_AND_SYM_AXIS_LE0",
      "why": "잘못 본 계수 복원 le 0 정수 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수는?"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $x^2+ax+b\\le 0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax+b$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 이동 > 대칭이동과 원의 최단거리",
    "tags": [
      "도형의 방정식",
      "대칭이동",
      "원의 방정식",
      "최단거리"
    ],
    "content": "좌표평면 위에 점 $A(2, 1)$과 원 $C: (x-4)^2+(y-9)^2=9$가 있다. $y$축 위의 점 $Q$와 원 $C$ 위의 점 $P$에 대하여 $\\overline{AQ}+\\overline{QP}$의 최솟값과 그때의 점 $Q$의 $y$좌표를 바르게 짝지은 것은? [4.0점]",
    "choices": [
      "$7,\\ \\dfrac{11}{3}$",
      "$10,\\ \\dfrac{11}{3}$",
      "$7,\\ \\dfrac{10}{3}$",
      "$8,\\ \\dfrac{11}{3}$",
      "$7,\\ \\dfrac{13}{3}$"
    ],
    "answer": "①",
    "solution": "점 $A(2, 1)$을 $y$축에 대하여 대칭이동한 점은 $A'(-2, 1)$이다.\n원 $C$의 중심을 $C_0(4, 9)$라 하면 반지름의 길이는 $r=3$이다.\n$\\overline{AQ}+\\overline{QP}=\\overline{A'Q}+\\overline{QP}\\ge \\overline{A'C_0}-r$이므로\n$\\overline{A'C_0}=\\sqrt{(4-(-2))^2+(9-1)^2}=\\sqrt{36+64}=10$에서 최솟값은 $10-3=7$이다.\n최소가 되는 점 $Q$는 두 점 $A'(-2, 1)$과 $C_0(4, 9)$를 지나는 직선과 $y$축의 교점이다.\n직선 $A'C_0$의 방정식은 $y-1=\\dfrac{9-1}{4-(-2)}(x+2)$, 즉 $y=\\dfrac{4}{3}(x+2)+1$이므로 $x=0$을 대입하면 $y=\\dfrac{11}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축 반사 최단거리와 원의 반지름 차감 및 교점 y좌표를 구하는 문항이다."
    },
    "solutionImage": "assets/images/21_강남여고_1학기_기말_고1_유사/q17-solution.svg",
    "solutionImageAlt": "A를 y축에 대칭이동한 A′에서 시작해 y축의 점 Q와 원 위의 점 P를 지나 중심 C까지 한 직선이 이어진다. 그림의 중심점은 해설의 C₀를 나타낸다.",
    "solutionImageCaption": "대칭점 A′에서 원의 중심까지 이으면 Q와 P를 지난다.",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/21_강남여고_1학기_기말_고1_유사/q17-solution.plan.json",
      "reason": "A를 y축에 대칭이동한 A′에서 시작해 y축의 점 Q와 원 위의 점 P를 지나 중심 C까지 한 직선이 이어진다. 그림의 중심점은 해설의 C₀를 나타낸다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반사 축을 $x$축에서 $y$축으로 바꾸고 원의 위치와 반지름을 새로 설계해 $y$절편까지 구하도록 심화했다.",
    "level": "상",
    "primaryMethod": "$A(2, 1)$을 $y$축 대칭한 $A'(-2, 1)$에서 원 중심 $C_0(4, 9)$까지의 거리에서 반지름 $3$을 뺀다.",
    "decisiveStep": "직선 $A'C_0$의 방정식에 $x=0$을 대입해 반사점 $Q$의 $y$좌표 $\\dfrac{11}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동을 이용한 최단거리",
      "l4": "대칭점-원 최단거리와 반사점 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REFLECT_CIRCLE_MIN_DIST",
      "templateKey": "TPL_Y_AXIS_REFLECT_CIRCLE_PT",
      "why": "y축 반사 원 위 점 최단거리와 Q 좌표"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값과"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "대칭이동한",
            "evidenceType": "DIRECT"
          },
          {
            "term": "직선",
            "src": "solution",
            "quote": "직선 $A'C_0$의",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $C: (x-4)^2+(y-9)^2=9$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-11-EQUATION_APPLICATION",
    "category": "도형의 방정식 > 원의 대칭",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "수직이등분선",
      "직선의 방정식"
    ],
    "content": "두 원 $(x+3)^2+(y-2)^2=4$, $(x-1)^2+(y-6)^2=4$가 직선 $l$에 대하여 서로 대칭일 때, 직선 $l$의 $x$절편은? [3.8점]",
    "choices": [
      "$-3$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "두 원의 중심은 각각 $C_1(-3, 2)$, $C_2(1, 6)$이다.\n두 원이 직선 $l$에 대하여 서로 대칭이므로 직선 $l$은 선분 $C_1C_2$의 수직이등분선이다.\n선분 $C_1C_2$의 중점은 $\\left(\\dfrac{-3+1}{2}, \\dfrac{2+6}{2}\\right)=(-1, 4)$이고, 기울기는 $\\dfrac{6-2}{1-(-3)}=1$이다.\n따라서 직선 $l$의 기울기는 $-1$이므로 방정식은 $y-4=-(x+1)$, 즉 $y=-x+3$이다.\n$y=0$을 대입하면 $x=3$이므로 $x$절편은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원의 대칭축 직선을 두 중심의 수직이등분선으로 구해 x절편을 찾는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점과 수직 기울기 직선 방정식 및 x절편 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 직선의 방정식 자체를 묻던 것에서 직선 $l$의 $x$절편을 구하도록 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "두 중심 $(-3, 2), (1, 6)$의 수직이등분선 $y=-x+3$을 구한 뒤 $y=0$을 대입한다.",
    "decisiveStep": "두 원의 반지름이 같을 때 대칭축이 두 중심을 잇는 선분의 수직이등분선임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원의 대칭",
      "l4": "두 원 대칭축 직선의 절편"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_CIRCLES_SYMMETRY_LINE",
      "templateKey": "TPL_PERP_BISECTOR_X_INT",
      "why": "두 원 대칭축 직선 x절편"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l$의 $x$절편은?"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점은",
            "evidenceType": "DIRECT"
          },
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "두 원"
          }
        ],
        "condition": []
      }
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
    "category": "방정식과 부등식 > 이차함수와 방정식",
    "tags": [
      "방정식과 부등식",
      "이차함수",
      "최댓값",
      "최솟값",
      "실근의 개수"
    ],
    "content": "$-1\\le x\\le 2$에서 이차함수 $y=x^2-2x+3$의 최댓값을 $M$, 최솟값을 $m$이라 하자. 위로 볼록하고 꼭짓점의 $y$좌표가 $6$인 이차함수 $y=f(x)$에 대하여 방정식 $\\{f(x)\\}^2-(M+m)f(x)+Mm=0$의 서로 다른 실근의 개수는? [4.0점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$y=x^2-2x+3=(x-1)^2+2$이므로 $-1\\le x\\le 2$에서 최솟값은 $x=1$일 때 $m=2$, 최댓값은 $x=-1$일 때 $M=6$이다.\n주어진 방정식은 $\\{f(x)-M\\}\\{f(x)-m\\}=0$, 즉 $\\{f(x)-6\\}\\{f(x)-2\\}=0$이므로 $f(x)=6$ 또는 $f(x)=2$이다.\n$y=f(x)$는 위로 볼록하고 꼭짓점의 $y$좌표가 $6$이므로:\n$f(x)=6$은 꼭짓점에서 $1$개의 실근을 갖고, $f(x)=2$ ($<6$)는 서로 다른 $2$개의 실근을 갖는다.\n따라서 구하는 서로 다른 실근의 개수는 $1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최대·최소값과 위로 볼록 이차함수의 꼭짓점 y좌표 조건으로 실근 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 인수분해와 함숫값별 교점 개수 합산만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록을 위로 볼록으로 바꾸고, 한 값이 꼭짓점 $y$좌표 $M=6$과 일치해 중근 $1$개와 두 실근 $2$개를 합해 $3$개가 되도록 설계했다.",
    "level": "상",
    "primaryMethod": "$M=6, m=2$를 구한 뒤 $(f(x)-6)(f(x)-2)=0$에서 꼭짓점 $y$좌표 $6$과 비교해 교점 개수를 센다.",
    "decisiveStep": "$f(x)=6$이 꼭짓점에 접하여 실근 $1$개, $f(x)=2$가 $2$개를 가짐을 구분한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식의 실근의 개수",
      "l4": "합성 꼴 방정식 실근 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FX_QUAD_ROOT_COUNT",
      "templateKey": "TPL_TANGENT_VERTEX_COUNT3",
      "why": "이차함수 방정식 실근 3개"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수는?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+3$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근의 개수"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.0,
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
    "category": "방정식과 부등식 > 근과 계수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "근과 계수의 관계",
      "곱셈 공식"
    ],
    "content": "이차방정식 $x^2-3x+1=0$의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha^4+\\beta^4$의 값은? [4.0점]",
    "choices": [
      "$43$",
      "$45$",
      "$47$",
      "$49$",
      "$51$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=1$이다.\n먼저 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=3^2-2(1)=7$이다.\n따라서 $\\alpha^4+\\beta^4=(\\alpha^2+\\beta^2)^2-2(\\alpha\\beta)^2=7^2-2(1)^2=49-2=47$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근의 4제곱 합을 곱셈 공식 변형으로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2제곱 합을 거쳐 4제곱 합을 계산하는 식 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 $x^2-3x+1=0$으로 바꾸고 $\\alpha^2+\\beta^2$에서 $\\alpha^4+\\beta^4$을 두 단계로 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=3, \\alpha\\beta=1$로부터 $\\alpha^2+\\beta^2=7$을 구한 뒤 제곱해 $\\alpha^4+\\beta^4$을 계산한다.",
    "decisiveStep": "$(\\alpha^2+\\beta^2)^2$에서 $2(\\alpha\\beta)^2=2$를 빼는 것을 잊지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "네제곱 합 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_VIETA_FOURTH_POWER",
      "templateKey": "TPL_ALPHA4_BETA4_EVAL",
      "why": "근과 계수의 관계 네제곱 합"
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
            "quote": "이차방정식 $x^2-3x+1=0$"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에",
            "evidenceType": "NAMED"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "도형의 방정식 > 정점을 지나는 직선",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "정점",
      "절편",
      "거리"
    ],
    "content": "$m$이 음이 아닌 실수일 때, 직선 $l: (m+2)x+(2m-1)y-5m-5=0$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.0점]<br><div class='note-box'>ㄱ. 직선 $l$은 $m$의 값에 관계없이 항상 점 $(3, 1)$을 지난다.<br>ㄴ. 원점과 직선 $l$ 사이의 거리의 최댓값은 $\\sqrt{10}$이다.<br>ㄷ. 직선 $l$의 $x$절편의 최솟값은 $\\dfrac{5}{2}$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "직선 $l$을 $m$에 대하여 정리하면 $m(x+2y-5)+(2x-y-5)=0$이다.\nㄱ. $x+2y-5=0$과 $2x-y-5=0$을 연립하면 $x=3, y=1$이므로 직선 $l$은 항상 점 $P(3, 1)$을 지난다. (참)\nㄴ. 원점 $O$에서 직선 $l$까지의 거리는 선분 $OP$에 수직일 때 최대이며, 그때 직선의 기울기는 $-3$이다. $-\\dfrac{m+2}{2m-1}=-3$을 풀면 $m=1\\ge 0$이 존재하므로 최댓값은 $\\overline{OP}=\\sqrt{3^2+1^2}=\\sqrt{10}$이다. (참)\nㄷ. $y=0$을 대입하면 $x=\\dfrac{5m+5}{m+2}=5-\\dfrac{5}{m+2}$이다. $m\\ge 0$이므로 $m=0$일 때 $x$절편의 최솟값은 $5-\\dfrac{5}{2}=\\dfrac{5}{2}$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "m>=0 제한 조건이 있는 직선의 정점, 최대 거리 달성 여부, x절편 최솟값을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점 도출, m>=0 수직 조건 확인 및 유리식 범위 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값 $\\sqrt{10}$이 $m=1\\ge 0$에서 실제로 달성되는지 검증하고, $x$절편의 최솟값을 유리식 단조성으로 판별하도록 심화했다.",
    "level": "상",
    "primaryMethod": "정점 $P(3, 1)$을 구한 뒤 ㄴ의 수직 조건 $m=1\\ge 0$ 존재 여부와 ㄷ의 $5-\\dfrac{5}{m+2}$ 최솟값을 판별한다.",
    "decisiveStep": "$m\\ge 0$ 제한에서도 $m=1$이 포함되어 원점 최대 거리 $\\sqrt{10}$이 달성됨을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "정점을 지나는 직선",
      "l4": "m>=0 제한 직선 성질 보기 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PENCIL_LINE_RESTRICTED_M",
      "templateKey": "TPL_NONNEG_M_THREE_TF",
      "why": "m>=0 제한 정점 직선 보기 판별"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리의 최댓값은"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l:"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수일 때"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "도형의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "접선",
      "수열적 곱"
    ],
    "content": "$3$ 이상의 자연수 $n$에 대하여 점 $(0, n)$에서 원 $x^2+y^2=1$에 그은 접선 중 제$1$사분면에서 원과 접하는 접점의 좌표를 $(x_n, y_n)$이라 하자. 이때 $x_3\\times x_4\\times x_5\\times\\cdots\\times x_{24}$의 값은? [4.0점]",
    "choices": [
      "$1$",
      "$\\dfrac{11}{12}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "③",
    "solution": "원 $x^2+y^2=1$ 위의 접점 $(x_n, y_n)$ ($x_n>0, y_n>0$)에서의 접선의 방정식은 $x_n x+y_n y=1$이다.\n이 직선이 점 $(0, n)$을 지나므로 $n y_n=1$, 즉 $y_n=\\dfrac{1}{n}$이다.\n$x_n^2+y_n^2=1$이고 $x_n>0$이므로 $x_n=\\sqrt{1-\\dfrac{1}{n^2}}=\\sqrt{\\dfrac{(n-1)(n+1)}{n^2}}$이다.\n따라서\n$x_3\\times x_4\\times\\cdots\\times x_{24}=\\sqrt{\\dfrac{2\\cdot 4}{3^2}\\cdot\\dfrac{3\\cdot 5}{4^2}\\cdot\\dfrac{4\\cdot 6}{5^2}\\cdots\\dfrac{23\\cdot 25}{24^2}}=\\sqrt{\\dfrac{2}{3}\\cdot\\dfrac{25}{24}}=\\sqrt{\\dfrac{25}{36}}=\\dfrac{5}{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축 위 점에서 원에 그은 접점의 x좌표들을 연쇄 약분하여 곱하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 방정식에서 y_n=1/n 도출 및 연쇄 약분 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 위치를 $x$축에서 $y$축 위 $(0, n)$으로 바꾸어 $x_n$을 구하게 하고, $n=3$부터 $24$까지의 연쇄 약분으로 유리수 $\\dfrac{5}{6}$가 나오도록 심화했다.",
    "level": "상",
    "primaryMethod": "접선 $x_n x+y_n y=1$에 $(0, n)$을 대입해 $x_n=\\sqrt{\\dfrac{(n-1)(n+1)}{n^2}}$을 얻고 연쇄 약분한다.",
    "decisiveStep": "근호 안의 분수들이 앞뒤로 약분되어 처음 $\\dfrac{2}{3}$와 마지막 $\\dfrac{25}{24}$만 남음을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점 좌표의 연쇄 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_PT_TELESCOPING",
      "templateKey": "TPL_Y_AXIS_PT_PROD_3_TO_24",
      "why": "y축 점 접점 x좌표 연쇄 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접점",
            "src": "stem",
            "quote": "접점의 좌표를"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선 중",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=1$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "도형의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "직각이등변삼각형",
      "현"
    ],
    "content": "원 $x^2+y^2-6y=0$과 직선 $y=mx-3$의 두 교점 $A, B$와 원의 중심 $C$에 대하여 삼각형 $CAB$가 $\\angle ACB=90^\\circ$인 직각이등변삼각형이 되도록 하는 상수 $m$에 대하여 $m^2$의 값은? [4.0점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "원 $x^2+(y-3)^2=9$의 중심은 $C(0, 3)$, 반지름의 길이는 $r=3$이다.\n$\\triangle CAB$가 $\\overline{CA}=\\overline{CB}=3$이고 $\\angle ACB=90^\\circ$인 직각이등변삼각형이므로 중심 $C$에서 직선 $mx-y-3=0$까지의 거리 $d$는 $d=\\dfrac{3}{\\sqrt{2}}$이다.\n따라서 $\\dfrac{|0-3-3|}{\\sqrt{m^2+1}}=\\dfrac{3}{\\sqrt{2}} \\implies \\dfrac{6}{\\sqrt{m^2+1}}=\\dfrac{3}{\\sqrt{2}}$이다.\n양변을 정리하면 $\\sqrt{m^2+1}=2\\sqrt{2}$, 즉 $m^2+1=8$이므로 $m^2=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선의 두 교점과 원 중심으로 이루어진 직각이등변삼각형 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리와 반지름의 비율 1:sqrt(2) 등식만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형 조건을 $\\angle ACB=90^\\circ$인 직각이등변삼각형으로 전환해 중심-직선 거리 $d=\\dfrac{r}{\\sqrt{2}}$를 이용하도록 심화했다.",
    "level": "상",
    "primaryMethod": "직각이등변삼각형 $CAB$의 높이 $d=\\dfrac{3}{\\sqrt{2}}$와 중심 $(0, 3)$에서 직선까지의 거리를 같다고 둔다.",
    "decisiveStep": "$\\angle ACB=90^\\circ$이고 $\\overline{CA}=\\overline{CB}=3$이므로 빗변 $AB$까지의 높이가 $\\dfrac{3}{\\sqrt{2}}$임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "현과 원 중심 직각이등변삼각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CHORD_RIGHT_ISOSCELES",
      "templateKey": "TPL_DIST_R_OVER_SQRT2_M2",
      "why": "원 현 직각이등변삼각형 m^2"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2-6y=0$"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리 $d$는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=mx-3$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $m$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "도형의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "서술형",
      "직선의 방정식",
      "평행",
      "수직"
    ],
    "content": "직선 $ax+2y+4=0$이 직선 $(b-3)x-2y+7=0$과 평행하고 직선 $bx+2y-1=0$에 수직일 때, 두 상수 $a, b$에 대하여 $a^3+b^3$의 값을 구하시오. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$63$",
    "solution": "직선 $ax+2y+4=0$이 직선 $(b-3)x-2y+7=0$과 평행하므로\n$\\dfrac{a}{b-3}=\\dfrac{2}{-2}=-1\\ne \\dfrac{4}{7}$에서 $a=3-b$, 즉 $a+b=3$이다.\n또한 직선 $ax+2y+4=0$이 직선 $bx+2y-1=0$에 수직이므로\n$a\\cdot b+2\\cdot 2=0$, 즉 $ab=-4$이다.\n따라서 $a^3+b^3=(a+b)^3-3ab(a+b)=3^3-3(-4)(3)=27+36=63$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행 조건과 수직 조건에서 합과 곱을 구해 세제곱 합을 계산하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비 평행 조건, 수직 내적 0 및 곱셈 공식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개별 $a, b$를 구하지 않고 평행에서 $a+b=3$, 수직에서 $ab=-4$를 바로 얻어 곱셈 공식으로 $a^3+b^3$을 계산하도록 변형했다.",
    "level": "중",
    "primaryMethod": "평행 조건에서 $a+b=3$, 수직 조건에서 $ab=-4$를 구해 $(a+b)^3-3ab(a+b)$를 계산한다.",
    "decisiveStep": "상수항 비 $\\dfrac{4}{7}\\ne -1$이므로 두 직선이 일치하지 않고 평행함을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행·수직 조건 세제곱 합 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARALLEL_PERP_CUBE_SUM",
      "templateKey": "TPL_AB_SUM_PROD_A3_B3",
      "why": "직선 평행·수직 a^3+b^3 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $ax+2y+4=0$"
          }
        ],
        "method": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행하고",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "서술형",
      "평행사변형",
      "외분점"
    ],
    "content": "네 점 $O(0, 0), A(-2, 5), B(4, 7), C(a, b)$에 대하여 두 선분 $OA, AB$를 이웃하는 두 변으로 하는 평행사변형 $OABC$를 그렸다. 선분 $BC$를 $1:2$로 외분하는 점의 좌표를 구하시오. (단, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$(2, 12)$",
    "solution": "평행사변형 $OABC$에서 두 대각선 $OB$와 $AC$의 중점이 일치하므로\n$\\left(\\dfrac{0+4}{2}, \\dfrac{0+7}{2}\\right)=\\left(\\dfrac{-2+a}{2}, \\dfrac{5+b}{2}\\right)$\n따라서 $-2+a=4$, $5+b=7$이므로 $C(6, 2)$이다.\n선분 $BC$를 $1:2$로 외분하는 점의 좌표는\n$\\left(\\dfrac{1\\cdot 6-2\\cdot 4}{1-2}, \\dfrac{1\\cdot 2-2\\cdot 7}{1-2}\\right)=\\left(\\dfrac{-2}{-1}, \\dfrac{-12}{-1}\\right)=(2, 12)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행사변형 꼭짓점 좌표를 구한 뒤 두 점의 외분점을 계산하는 서술형 문항이다."
    },
    "solutionImage": "assets/images/21_강남여고_1학기_기말_고1_유사/q25-solution.svg",
    "solutionImageAlt": "평행사변형 OABC의 변 CB를 B 지나 연장하면 선분 BC를 1 대 2로 외분하는 점 D가 놓인다.",
    "solutionImageCaption": "외분점 D는 B 바깥쪽에 놓인다.",
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/21_강남여고_1학기_기말_고1_유사/q25-solution.plan.json",
      "reason": "평행사변형 OABC의 변 CB를 B 지나 연장하면 선분 BC를 1 대 2로 외분하는 점 D가 놓인다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2:1$ 내분점 대신 $1:2$ 외분점 좌표를 구하도록 방향을 전환하고 정수 좌표가 나오도록 꼭짓점을 배치했다.",
    "level": "중",
    "primaryMethod": "대각선 $OB, AC$의 중점 일치로 $C(6, 2)$를 구한 뒤 $BC$의 $1:2$ 외분점을 계산한다.",
    "decisiveStep": "$1:2$ 외분 분모 $1-2=-1$의 부호를 정확히 계산해 $(2, 12)$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "평행사변형과 외분점",
      "l4": "평행사변형 꼭짓점 및 외분점 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARALLELOGRAM_EXT_DIV",
      "templateKey": "TPL_BC_1_TO_2_EXT_PT",
      "why": "평행사변형 꼭짓점과 1:2 외분점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "좌표를 구하시오"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점이",
            "evidenceType": "DIRECT"
          },
          {
            "term": "외분",
            "src": "stem",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "평행사변형",
            "src": "stem",
            "quote": "평행사변형 $OABC$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 원의 이동과 현",
    "tags": [
      "서술형",
      "음수의 제곱근",
      "복소수",
      "원의 평행이동",
      "현의 길이"
    ],
    "content": "다음 두 조건을 모두 만족시키는 $0$이 아닌 두 실수 $a, b$가 있다. 원 $x^2+y^2=25$를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 원이 $x$축에 의하여 잘리는 현의 길이를 구하시오. (단, 풀이과정을 자세히 쓰시오.) [5점]<br><div class='note-box'>(가) $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$<br>(나) 복소수 $z=(a+b+2)+(a-b)i$에 대하여 $z^2=-16$이다. (단, $i=\\sqrt{-1}$)</div>",
    "choices": [],
    "answer": "$8$",
    "solution": "조건 (가)에서 $a>0$, $b<0$이다.\n조건 (나)에서 $z^2=-16<0$이므로 $z$는 순허수이며 허수부분은 $\\pm 4$이다.\n즉 $a+b+2=0$이고 $a-b=4$ 또는 $a-b=-4$이다.\n$a>0, b<0$이므로 $a-b>0$, 즉 $a-b=4$이다.\n$a+b=-2$와 $a-b=4$를 연립하면 $a=1$, $b=-3$이다.\n원 $x^2+y^2=25$를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 원의 방정식은 $(x-1)^2+(y+3)^2=25$이다.\n이 원이 $x$축($y=0$)과 만나는 점의 $x$좌표는 $(x-1)^2+9=25 \\implies (x-1)^2=16$에서 $x=-3$ 또는 $x=5$이다.\n따라서 잘리는 현의 길이는 $5-(-3)=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수 제곱근·복소수 조건으로 평행이동량을 구하고 x축 위 현의 길이를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정, 연립방정식 및 y=0 대입 현의 길이 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 원이 잘리는 축을 $y$축에서 $x$축으로 바꾸고 복소수 조건의 상수항을 새로 설계해 $a=1, b=-3$을 구하도록 변형했다.",
    "level": "상",
    "primaryMethod": "음수 제곱근 부호 조건($a>0, b<0$)과 순허수 조건으로 $a=1, b=-3$을 구한 뒤 $y=0$을 대입한다.",
    "decisiveStep": "$z^2=-16$이므로 실수부분이 $0$이고 허수부분이 $\\pm 4$임을 이용해 $a>0, b<0$에 맞는 $a-b=4$를 택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 좌표축의 교점",
      "l4": "복소수 조건 결합 원 평행이동 현 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPLEX_SHIFT_CIRCLE_CHORD",
      "templateKey": "TPL_X_AXIS_CHORD_LEN_8",
      "why": "음수 제곱근 복소수 조건 원 x축 현 길이"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "길이를 구하시오"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동한 원",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=25$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a, b$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 27,
    "sourceQid": "27",
    "sourceQuestionNo": "27",
    "displayNo": "27",
    "sourceOrdinal": 27,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "도형의 방정식 > 원과 삼각형의 넓이",
    "tags": [
      "서술형",
      "원의 방정식",
      "삼각형 넓이",
      "점과 직선 사이의 거리",
      "자연수"
    ],
    "content": "두 점 $A(-2, -1)$, $B(2, 1)$과 원 $C: (x-1)^2+(y-4)^2=4$ 위의 점 $P$에 대하여 삼각형 $PAB$의 넓이가 자연수가 되는 점 $P$의 개수를 구하시오. (단, $\\sqrt{5}=2.23$으로 계산하고, 풀이과정을 자세히 쓰시오.) [5점]",
    "choices": [],
    "answer": "$18$",
    "solution": "두 점 $A(-2, -1), B(2, 1)$ 사이의 거리는 $\\overline{AB}=\\sqrt{4^2+2^2}=2\\sqrt{5}$이고, 직선 $AB$의 방정식은 $x-2y=0$이다.\n원 $C$의 중심 $(1, 4)$에서 직선 $x-2y=0$까지의 거리는 $d=\\dfrac{|1-2(4)|}{\\sqrt{1^2+(-2)^2}}=\\dfrac{7}{\\sqrt{5}}$이고 반지름은 $r=2$이다.\n점 $P$에서 직선 $AB$까지의 거리를 $h$라 하면 $\\dfrac{7}{\\sqrt{5}}-2\\le h\\le \\dfrac{7}{\\sqrt{5}}+2$이다.\n삼각형 $PAB$의 넓이 $S=\\dfrac{1}{2}\\times 2\\sqrt{5}\\times h=\\sqrt{5}h$의 범위는\n$7-2\\sqrt{5}\\le S\\le 7+2\\sqrt{5}$\n$\\sqrt{5}=2.23$을 대입하면 $7-4.46=2.54\\le S\\le 7+4.46=11.46$이다.\n넓이 $S$가 될 수 있는 자연수는 $3, 4, 5, 6, 7, 8, 9, 10, 11$의 $9$가지이며, 각 값은 최솟값과 최댓값 사이에 있으므로 원 $C$ 위에 각각 $2$개씩의 점 $P$가 존재한다.\n따라서 구하는 점 $P$의 개수는 $9\\times 2=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위의 동점과 두 정점으로 이루어진 삼각형 넓이가 자연수가 되는 점의 개수를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리, 넓이 범위 도출 및 대칭점 2개씩 카운트만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 $AB$와 원의 중심·반지름을 새로 구성해 넓이 범위 $2.54\\le S\\le 11.46$ 내 $9$개의 자연수마다 점이 $2$개씩 존재함을 논증하도록 심화했다.",
    "level": "최상",
    "primaryMethod": "원 중심 $(1, 4)$에서 직선 $AB$까지의 거리 $\\dfrac{7}{\\sqrt{5}}$에 $\\pm 2$를 더해 넓이 범위를 구하고 자연수마다 $2$개씩 센다.",
    "decisiveStep": "자연수 $3\\sim 11$이 모두 엄격히 최솟값($2.54$)과 최댓값($11.46$) 사이에 있어 양쪽 원호에 $2$개씩 존재함을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 거리 활용",
      "l4": "삼각형 넓이 자연수 조건 점 개수 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TRI_NATURAL_AREA_CNT",
      "templateKey": "TPL_9_NAT_VALS_18_PTS",
      "why": "원 위 점 삼각형 넓이 자연수 개수"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수를 구하시오"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $C: (x-1)^2+(y-4)^2=4$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수가"
          }
        ]
      }
    },
    "hold": ""
  }
];
